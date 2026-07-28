// app.js — Core Application Shell
// Shared across all 72 lessons: DB stub, math helpers, and BaseLesson
// (navigation state machine, sidebar/topbar/bottombar chrome, glossary,
// calculator, popup, map). Lesson-specific content lives in lesson#.js.

// ---------------------------------------------------------------------
// DB — stub for the remote database. Every call returns a Promise and
// resolves after a mock network delay. Progress is mirrored to
// localStorage so a reload doesn't lose state during development; swap
// the bodies for real fetch() calls when the backend is ready.
// ---------------------------------------------------------------------
const DB = {
  _delay(min = 250, max = 600) {
    return new Promise(resolve => setTimeout(resolve, min + Math.random() * (max - min)));
  },

  async saveProgress(lessonId, sectionKey, slideIndex) {
    await this._delay();
    const key = `hm_progress_${lessonId}`;
    const data = JSON.parse(localStorage.getItem(key) || '{}');
    data[sectionKey] = slideIndex;
    localStorage.setItem(key, JSON.stringify(data));
    return { ok: true };
  },

  async loadProgress(lessonId) {
    await this._delay();
    const raw = localStorage.getItem(`hm_progress_${lessonId}`);
    return raw ? JSON.parse(raw) : {};
  },

  async saveScore(lessonId, sectionKey, correct, total) {
    await this._delay();
    const key = `hm_score_${lessonId}_${sectionKey}`;
    localStorage.setItem(key, JSON.stringify({ correct, total, at: Date.now() }));
    return { ok: true };
  },

  async getUser() {
    await this._delay(100, 250);
    return { id: 'local-demo-user', displayName: 'Student', spanishAudio: false };
  }
};

// ---------------------------------------------------------------------
// MathUtils — small helpers shared by lesson exercises.
// ---------------------------------------------------------------------
const MathUtils = {
  gcd(a, b) { return b === 0 ? a : MathUtils.gcd(b, a % b); },
  simplifyFraction(num, den) {
    const g = MathUtils.gcd(num, den) || 1;
    return [num / g, den / g];
  },
  fractionsEqual(n1, d1, n2, d2) { return n1 * d2 === n2 * d1; }
};

// ---------------------------------------------------------------------
// BaseLesson — the navigational shell + state machine that every
// lesson[#].js subclass runs inside. Mirrors the section/slide model
// driven by Main.as (doCreateSlide / doPlayNextMovie / doPlayPreviousMovie).
// ---------------------------------------------------------------------
class BaseLesson {
  constructor(config) {
    this.courseName = config.courseName;
    this.lessonName = config.lessonName;
    this.lessonNumber = config.lessonNumber;
    this.lessonId = `lesson${config.lessonNumber}`;
    this.sections = config.sections;
    this.glossaryTerms = config.glossaryTerms || {};
    this.watermarkWords = config.watermarkWords || [];
    this.quoteOfDay = config.quoteOfDay || '';

    this.state = {
      sectionIndex: 0,
      slideIndex: 0,
      language: 'EN',
      visited: new Set(),
      completedSections: new Set(),
      openSubMenus: new Set()
    };
  }

  mount(rootSelector) {
    this.$root = $(rootSelector);
    this._buildShell();
    this._bindEvents();
    DB.getUser().then(() => DB.loadProgress(this.lessonId)).then(progress => {
      this._progress = progress || {};
    });
    this.goTo(0, 0);
    return this;
  }

  // -- DOM construction ---------------------------------------------

  _buildShell() {
    const $stage = $('<div id="app-stage"></div>');

    $stage.append(this._buildTopBar());
    $stage.append(this._buildSidebar());
    $stage.append(this._buildContentArea());
    $stage.append(this._buildBottomBar());
    $stage.append(this._buildGlossaryPanel());
    $stage.append(this._buildCalculator());
    $stage.append(this._buildPopup());
    $stage.append(this._buildMapPanel());

    this.$root.empty().append($stage);
    this.$stage = $stage;
  }

  _buildTopBar() {
    const $bar = $('<div id="top-bar"></div>');
    $bar.append(
      '<div class="help-badge"><span class="hand-icon">✋</span>HELP<br>PROGRAM</div>'
    );
    $bar.append(`<div class="title-row">${this._escape(this.courseName)}</div>`);
    $bar.append(`<div class="subtitle-row" id="topbar-subtitle"></div>`);
    $bar.append('<button class="icon-btn help-btn" title="Help">?</button>');
    $bar.append('<button class="icon-btn close-btn" title="Close">✕</button>');
    this.$topbar = $bar;
    return $bar;
  }

  _buildSidebar() {
    const $sidebar = $('<div id="sidebar"></div>');
    this.sections.forEach((section, i) => {
      const $btn = $(`
        <button class="section-btn" data-section="${i + 1}" data-idx="${i}">
          <span class="section-number">${i + 1}</span>
          <span class="section-label">${this._escape(section.label)}</span>
        </button>
      `);
      $sidebar.append($btn);

      if (section.hasSubMenu) {
        const $sub = $('<div class="sub-menu"></div>');
        section.slides.forEach((slide, si) => {
          if (!slide.subMenuLabel) return;
          $sub.append(
            `<button class="sub-menu-item" data-idx="${i}" data-slide="${si}">${this._escape(slide.subMenuLabel)}</button>`
          );
        });
        $sidebar.append($sub);
      }
    });
    this.$sidebar = $sidebar;
    return $sidebar;
  }

  _buildContentArea() {
    const $area = $('<div id="content-area"></div>');
    const $wrap = $('<div class="content-wrapper"></div>');
    $wrap.append(`
      <div class="content-title-bar">
        <span class="page-title" id="page-title"></span>
        <span class="page-counter" id="page-counter"></span>
      </div>
    `);
    $wrap.append(this._buildWatermark());
    $wrap.append('<div id="slide-frame"></div>');
    $area.append($wrap);
    this.$contentArea = $area;
    return $area;
  }

  _buildWatermark() {
    const $wm = $('<div id="watermark-bg"></div>');
    const positions = [
      [6, 8], [62, 4], [2, 42], [70, 30], [4, 66], [66, 62], [30, 18], [40, 74]
    ];
    this.watermarkWords.forEach((word, i) => {
      const [top, left] = positions[i % positions.length];
      $wm.append(`<span style="top:${top}%;left:${left}%;font-size:${16 + (i % 3) * 6}px;">${this._escape(word)}</span>`);
    });
    if (this.quoteOfDay) {
      $wm.append(`<div class="quote">${this._escape(this.quoteOfDay)}</div>`);
    }
    return $wm;
  }

  _buildBottomBar() {
    const $bar = $('<div id="bottom-bar"></div>');

    const $row1 = $('<div class="bottom-bar-row"></div>');
    $row1.append(`
      <div class="content-tabs">
        <button class="tab-btn" id="btn-map">\u{1F5FA} Map</button>
        <button class="tab-btn" id="btn-keyterms">\u{1F4D6} Key Terms</button>
      </div>
    `);
    $row1.append(`
      <div class="transport-cluster">
        <button class="nav-btn" id="btn-rewind" title="Rewind">⏪</button>
        <button class="nav-btn" id="btn-replay" title="Replay slide">↺</button>
        <button class="nav-btn" id="btn-playpause" title="Play/Pause">⏯</button>
        <button class="nav-btn" id="btn-ff" title="Fast forward">⏩</button>
      </div>
    `);
    $bar.append($row1);

    const $row2 = $('<div class="bottom-bar-row"></div>');
    $row2.append('<span class="status-dot"></span>');
    $row2.append('<button class="nav-btn" id="btn-prev" title="Previous">◀</button>');
    $row2.append('<div id="slide-strip"></div>');
    $row2.append('<button class="nav-btn" id="btn-next" title="Next">▶</button>');
    $row2.append(`
      <div class="lang-controls">
        <button class="lang-btn active" data-lang="EN">EN</button>
        <button class="lang-btn" data-lang="ES">ES</button>
      </div>
    `);
    $row2.append('<div class="bar-divider"></div>');
    $row2.append('<button class="util-btn" id="btn-glossary" title="Glossary">\u{1F4D6}</button>');
    $row2.append('<button class="util-btn" id="btn-calculator" title="Calculator">\u{1F5A9}</button>');
    $bar.append($row2);

    this.$bottombar = $bar;
    return $bar;
  }

  _buildGlossaryPanel() {
    const $panel = $('<div id="glossary-panel"></div>');
    $panel.append(`
      <div class="glossary-header">
        <h3>Key Terms</h3>
        <button class="glossary-close">✕</button>
      </div>
      <div class="glossary-content"></div>
    `);
    const $content = $panel.find('.glossary-content');
    Object.entries(this.glossaryTerms).forEach(([term, def]) => {
      $content.append(`
        <div class="glossary-term" data-term="${this._slug(term)}">
          <div class="term-word">${this._escape(term)}</div>
          <div class="term-definition">${this._escape(def)}</div>
        </div>
      `);
    });
    this.$glossary = $panel;
    return $panel;
  }

  _buildCalculator() {
    const $calc = $(`
      <div id="calculator-widget">
        <div class="calc-header"><span>Calculator</span><button class="calc-close">✕</button></div>
        <div class="calc-display">0</div>
        <div class="calc-buttons">
          <button class="calc-btn special" data-key="clear">C</button>
          <button class="calc-btn special" data-key="backspace">⌫</button>
          <button class="calc-btn special" data-key="percent">%</button>
          <button class="calc-btn op" data-key="/">÷</button>
          <button class="calc-btn num" data-key="7">7</button>
          <button class="calc-btn num" data-key="8">8</button>
          <button class="calc-btn num" data-key="9">9</button>
          <button class="calc-btn op" data-key="*">×</button>
          <button class="calc-btn num" data-key="4">4</button>
          <button class="calc-btn num" data-key="5">5</button>
          <button class="calc-btn num" data-key="6">6</button>
          <button class="calc-btn op" data-key="-">−</button>
          <button class="calc-btn num" data-key="1">1</button>
          <button class="calc-btn num" data-key="2">2</button>
          <button class="calc-btn num" data-key="3">3</button>
          <button class="calc-btn op" data-key="+">+</button>
          <button class="calc-btn num" data-key="0" style="grid-column: span 2;">0</button>
          <button class="calc-btn num" data-key=".">.</button>
          <button class="calc-btn equals" data-key="=">=</button>
        </div>
      </div>
    `);
    this.$calculator = $calc;
    this._calcState = { current: '0', operator: null, previous: null, justEvaluated: false };
    return $calc;
  }

  _buildPopup() {
    const $popup = $(`
      <div id="popup-modal">
        <div class="modal-content">
          <div class="modal-icon"></div>
          <div class="modal-title"></div>
          <div class="modal-message"></div>
          <div class="modal-buttons"></div>
        </div>
      </div>
    `);
    this.$popup = $popup;
    return $popup;
  }

  _buildMapPanel() {
    const $map = $('<div id="map-panel"><button class="map-close">✕</button><h3>Lesson Map</h3></div>');
    this.sections.forEach((section, i) => {
      const $sec = $(`<div class="map-section"><div class="map-section-title">${i + 1}. ${this._escape(section.label)}</div><div class="map-slide-list"></div></div>`);
      const $list = $sec.find('.map-slide-list');
      section.slides.forEach((slide, si) => {
        $list.append(`<button class="map-slide-btn" data-idx="${i}" data-slide="${si}">${this._escape(slide.title)}</button>`);
      });
      $map.append($sec);
    });
    this.$map = $map;
    return $map;
  }

  // -- Event binding ---------------------------------------------------

  _bindEvents() {
    this.$sidebar.on('click', '.section-btn', e => {
      const idx = parseInt($(e.currentTarget).data('idx'), 10);
      if (this.sections[idx].hasSubMenu) this._toggleSubMenu(idx);
      this.goTo(idx, 0);
    });
    this.$sidebar.on('click', '.sub-menu-item', e => {
      e.stopPropagation();
      const idx = parseInt($(e.currentTarget).data('idx'), 10);
      const slide = parseInt($(e.currentTarget).data('slide'), 10);
      this.goTo(idx, slide);
    });

    this.$bottombar.on('click', '#btn-next', () => this.next());
    this.$bottombar.on('click', '#btn-prev', () => this.prev());
    this.$bottombar.on('click', '.slide-indicator', e => {
      const slide = parseInt($(e.currentTarget).data('slide'), 10);
      this.goTo(this.state.sectionIndex, slide);
    });
    this.$bottombar.on('click', '.lang-btn', e => this.setLanguage($(e.currentTarget).data('lang')));
    this.$bottombar.on('click', '#btn-glossary', () => this.toggleGlossary());
    this.$bottombar.on('click', '#btn-keyterms', () => this.toggleGlossary());
    this.$bottombar.on('click', '#btn-calculator', () => this.toggleCalculator());
    this.$bottombar.on('click', '#btn-map', () => this.openMap());
    this.$bottombar.on('click', '#btn-replay', () => this.renderSlide());

    this.$glossary.on('click', '.glossary-close', () => this.closeGlossary());
    this.$map.on('click', '.map-close', () => this.$map.removeClass('open'));
    this.$map.on('click', '.map-slide-btn', e => {
      const idx = parseInt($(e.currentTarget).data('idx'), 10);
      const slide = parseInt($(e.currentTarget).data('slide'), 10);
      this.$map.removeClass('open');
      this.goTo(idx, slide);
    });

    this.$contentArea.on('click', '.term-link', e => {
      this.openGlossary($(e.currentTarget).data('term'));
    });

    this._bindCalculatorEvents();

    this.$topbar.on('click', '.close-btn', () => {
      this.showPopup({
        icon: '❓',
        title: 'Exit Lesson?',
        message: 'Your progress is saved automatically. Are you sure you want to exit?',
        buttons: [
          { label: 'Cancel', cls: 'secondary', onClick: () => this.closePopup() },
          { label: 'Exit', cls: 'primary', onClick: () => this.closePopup() }
        ]
      });
    });
  }

  _bindCalculatorEvents() {
    this.$calculator.on('click', '.calc-close', () => this.closeCalculator());
    this.$calculator.on('click', '.calc-btn', e => this._calcPress($(e.currentTarget).data('key')));
    if (typeof this.$calculator.draggable === 'function') {
      this.$calculator.draggable({ handle: '.calc-header', containment: '#app-stage' });
    }
  }

  // -- Navigation state machine ----------------------------------------

  goTo(sectionIndex, slideIndex) {
    sectionIndex = Math.max(0, Math.min(sectionIndex, this.sections.length - 1));
    const section = this.sections[sectionIndex];
    slideIndex = Math.max(0, Math.min(slideIndex, section.slides.length - 1));

    if (sectionIndex !== this.state.sectionIndex) {
      const prevSection = this.sections[this.state.sectionIndex];
      if (prevSection && this.state.slideIndex === prevSection.slides.length - 1) {
        this.state.completedSections.add(this.state.sectionIndex);
      }
    }

    this.state.sectionIndex = sectionIndex;
    this.state.slideIndex = slideIndex;
    this.state.visited.add(`${sectionIndex}:${slideIndex}`);

    this.closeGlossary();
    this.closeCalculator();
    this.closePopup();

    this._renderAll();
    DB.saveProgress(this.lessonId, section.key, slideIndex);
  }

  next() {
    const section = this.sections[this.state.sectionIndex];
    if (this.state.slideIndex < section.slides.length - 1) {
      this.goTo(this.state.sectionIndex, this.state.slideIndex + 1);
    } else if (this.state.sectionIndex < this.sections.length - 1) {
      this.goTo(this.state.sectionIndex + 1, 0);
    }
  }

  prev() {
    if (this.state.slideIndex > 0) {
      this.goTo(this.state.sectionIndex, this.state.slideIndex - 1);
    } else if (this.state.sectionIndex > 0) {
      const prevSection = this.sections[this.state.sectionIndex - 1];
      this.goTo(this.state.sectionIndex - 1, prevSection.slides.length - 1);
    }
  }

  _toggleSubMenu(idx) {
    const isOpen = this.state.openSubMenus.has(idx);
    if (isOpen) this.state.openSubMenus.delete(idx);
    else this.state.openSubMenus.add(idx);
    this.$sidebar.find(`.sub-menu`).eq(this._subMenuPosition(idx)).toggleClass('open', !isOpen);
  }

  _subMenuPosition(idx) {
    let pos = -1;
    for (let i = 0; i <= idx; i++) if (this.sections[i].hasSubMenu) pos++;
    return pos;
  }

  // -- Rendering ---------------------------------------------------------

  _renderAll() {
    this._renderSidebarState();
    this._renderTopBarState();
    this._renderBottomBarState();
    this.renderSlide();
  }

  _renderSidebarState() {
    this.$sidebar.find('.section-btn').removeClass('active completed');
    this.$sidebar.find(`.section-btn[data-idx="${this.state.sectionIndex}"]`).addClass('active');
    this.state.completedSections.forEach(i => {
      this.$sidebar.find(`.section-btn[data-idx="${i}"]`).addClass('completed');
    });
    this.$sidebar.find('.sub-menu-item').removeClass('active');
    this.$sidebar.find(`.sub-menu-item[data-idx="${this.state.sectionIndex}"][data-slide="${this.state.slideIndex}"]`).addClass('active');
  }

  _renderTopBarState() {
    const section = this.sections[this.state.sectionIndex];
    $('#topbar-subtitle').text(`${this.lessonName} — ${section.label}`);
  }

  _renderBottomBarState() {
    const section = this.sections[this.state.sectionIndex];
    const $strip = this.$bottombar.find('#slide-strip').empty();
    section.slides.forEach((slide, i) => {
      const visited = this.state.visited.has(`${this.state.sectionIndex}:${i}`);
      const $ind = $(`<div class="slide-indicator${i === this.state.slideIndex ? ' active' : ''}${visited ? ' visited' : ''}" data-slide="${i}">${i + 1}</div>`);
      $ind.append(`<div class="slide-tooltip">${this._escape(slide.title)}</div>`);
      $strip.append($ind);
      if (slide.spacerAfter) $strip.append('<div class="slide-spacer"></div>');
    });

    this.$bottombar.find('#btn-prev').toggleClass('inactive', this.state.sectionIndex === 0 && this.state.slideIndex === 0);
    const isLast = this.state.sectionIndex === this.sections.length - 1 && this.state.slideIndex === section.slides.length - 1;
    this.$bottombar.find('#btn-next').toggleClass('inactive', isLast);
  }

  renderSlide() {
    const section = this.sections[this.state.sectionIndex];
    const slide = section.slides[this.state.slideIndex];

    $('#page-title').text(slide.title);
    $('#page-counter').text(`${this.state.slideIndex + 1} / ${section.slides.length}`);

    const $frame = this.$stage.find('#slide-frame').empty().removeClass('content-fade-enter');
    void $frame[0].offsetWidth;
    $frame.addClass('content-fade-enter');

    const api = {
      $: $,
      lesson: this,
      MathUtils,
      openGlossary: term => this.openGlossary(term),
      next: () => this.next(),
      showPopup: opts => this.showPopup(opts)
    };

    if (typeof slide.render === 'function') {
      slide.render($frame[0], api);
    }
  }

  // -- Glossary ------------------------------------------------------

  toggleGlossary() {
    this.$glossary.toggleClass('open');
  }

  openGlossary(term) {
    this.$glossary.addClass('open');
    const slug = this._slug(term);
    this.$glossary.find('.glossary-term').removeClass('highlight');
    const $target = this.$glossary.find(`.glossary-term[data-term="${slug}"]`);
    if ($target.length) {
      $target.addClass('highlight');
      $target[0].scrollIntoView({ block: 'center', behavior: 'smooth' });
    }
  }

  closeGlossary() {
    this.$glossary.removeClass('open');
  }

  // -- Calculator ------------------------------------------------------

  toggleCalculator() {
    this.$calculator.toggleClass('open');
  }

  closeCalculator() {
    this.$calculator.removeClass('open');
  }

  _calcPress(key) {
    const s = this._calcState;
    const isDigit = /^[0-9]$/.test(key);

    if (isDigit) {
      s.current = (s.justEvaluated || s.current === '0') ? key : s.current + key;
      s.justEvaluated = false;
    } else if (key === '.') {
      if (!s.current.includes('.')) s.current += '.';
    } else if (key === 'clear') {
      s.current = '0'; s.operator = null; s.previous = null;
    } else if (key === 'backspace') {
      s.current = s.current.length > 1 ? s.current.slice(0, -1) : '0';
    } else if (key === 'percent') {
      s.current = String(parseFloat(s.current) / 100);
    } else if (['+', '-', '*', '/'].includes(key)) {
      if (s.previous !== null && !s.justEvaluated) this._calcEvaluate();
      s.operator = key;
      s.previous = s.current;
      s.justEvaluated = false;
      s.current = '0';
    } else if (key === '=') {
      this._calcEvaluate();
    }

    this.$calculator.find('.calc-display').text(s.current);
  }

  _calcEvaluate() {
    const s = this._calcState;
    if (s.operator === null || s.previous === null) return;
    const a = parseFloat(s.previous);
    const b = parseFloat(s.current);
    let result = b;
    switch (s.operator) {
      case '+': result = a + b; break;
      case '-': result = a - b; break;
      case '*': result = a * b; break;
      case '/': result = b === 0 ? NaN : a / b; break;
    }
    s.current = String(Math.round(result * 1e8) / 1e8);
    s.operator = null;
    s.previous = null;
    s.justEvaluated = true;
  }

  // -- Language ------------------------------------------------------

  setLanguage(lang) {
    this.state.language = lang;
    this.$bottombar.find('.lang-btn').removeClass('active');
    this.$bottombar.find(`.lang-btn[data-lang="${lang}"]`).addClass('active');
    this.$sidebar.find('.section-btn').each((i, el) => {
      const section = this.sections[i];
      const label = lang === 'ES' && section.labelES ? section.labelES : section.label;
      $(el).find('.section-label').text(label);
    });
  }

  // -- Map ------------------------------------------------------

  openMap() {
    this.$map.addClass('open');
  }

  // -- Popup ------------------------------------------------------

  showPopup({ icon = 'ℹ️', title = '', message = '', buttons = [] }) {
    this.$popup.find('.modal-icon').text(icon);
    this.$popup.find('.modal-title').text(title);
    this.$popup.find('.modal-message').text(message);
    const $btns = this.$popup.find('.modal-buttons').empty();
    buttons.forEach(b => {
      const $btn = $(`<button class="modal-btn ${b.cls || 'secondary'}">${this._escape(b.label)}</button>`);
      $btn.on('click', () => { if (b.onClick) b.onClick(); });
      $btns.append($btn);
    });
    this.$popup.addClass('open');
  }

  closePopup() {
    this.$popup.removeClass('open');
  }

  // -- Utilities ------------------------------------------------------

  _slug(text) {
    return String(text).toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
  }

  _escape(text) {
    return $('<div>').text(String(text)).html();
  }
}
