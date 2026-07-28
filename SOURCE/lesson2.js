// lesson2.js — Lesson content for "Fractions, Decimals, Percents and Concepts"
// (source: Flash/Lesson, originally authored as "L2" in the legacy app).
// IR (Introduction) and VB (Vocabulary) are fully converted from the
// captured Flash reference renders. RW / IN / TI / GS / TS / FQ are wired
// into navigation with placeholder slides pending their own conversion pass.

function term(word, display) {
  return `<span class="term-link" data-term="${word.toLowerCase()}">${display || word}</span>`;
}

function vocabCard(colorClass, bodyHtml, figureHtml) {
  return `
    <div class="vocab-card ${colorClass}">
      <div>${bodyHtml}</div>
      ${figureHtml ? `<div class="vocab-figure">${figureHtml}</div>` : ''}
    </div>
  `;
}

function pie(pct, fillColor, label) {
  return `
    <div class="pie-wrap">
      <div class="pie" style="--pie-pct:${pct}%;--pie-fill:${fillColor};"></div>
      ${label ? `<div class="pie-label">${label}</div>` : ''}
    </div>
  `;
}

function placeValueTable(vals) {
  const v = Object.assign({ hundreds: '', tens: '', ones: '1', tenths: '7', hundredths: '5', thousandths: '' }, vals || {});
  return `
    <table class="place-value-table">
      <tr>
        <th class="grp-ones" colspan="3">Ones</th>
        <th></th>
        <th class="grp-dec" colspan="3">Decimals</th>
      </tr>
      <tr>
        <td class="grp-ones vertical">Hundreds</td>
        <td class="grp-ones vertical">Tens</td>
        <td class="grp-ones vertical">Ones</td>
        <td class="vertical">Decimal Point</td>
        <td class="grp-dec vertical">Tenths</td>
        <td class="grp-dec vertical">Hundredths</td>
        <td class="grp-dec vertical">Thousandths</td>
      </tr>
      <tr>
        <td class="grp-ones digit">${v.hundreds}</td>
        <td class="grp-ones digit">${v.tens}</td>
        <td class="grp-ones digit">${v.ones}</td>
        <td class="digit">.</td>
        <td class="grp-dec digit">${v.tenths}</td>
        <td class="grp-dec digit">${v.hundredths}</td>
        <td class="grp-dec digit">${v.thousandths}</td>
      </tr>
    </table>
  `;
}

function percentGrid(shadedCount, idPrefix) {
  let cells = '';
  for (let i = 0; i < 100; i++) {
    cells += `<div class="cell${i < shadedCount ? ' shaded' : ''}" data-cell="${i}"></div>`;
  }
  return `<div class="percent-grid" id="${idPrefix}-grid">${cells}</div>`;
}

function stripModel(shadedCount, total = 10) {
  let cells = '';
  for (let i = 0; i < total; i++) {
    cells += `<div class="strip-cell${i < shadedCount ? ' shaded' : ''}"></div>`;
  }
  return `<div class="strip-model">${cells}</div>`;
}

function numberLine(markerPct) {
  const marker = markerPct != null ? `<div class="number-line-marker" style="left:${markerPct}%;">\u{1F388}</div>` : '';
  return `
    <div class="number-line-wrap">
      <div class="number-line">
        <span class="nl-end nl-start">0</span>
        <div class="nl-track">${marker}</div>
        <span class="nl-end nl-stop">1</span>
      </div>
    </div>
  `;
}

function circleModel(slices, shaded, fillColor = '#e8891c') {
  const step = 360 / slices;
  const lineWidth = Math.min(1.5, step * 0.08);
  let stops = '';
  for (let i = 0; i < slices; i++) {
    const start = i * step;
    const end = (i + 1) * step;
    const color = i < shaded ? fillColor : '#fff';
    stops += `#1a1a1a ${start}deg ${start + lineWidth}deg, ${color} ${start + lineWidth}deg ${end}deg,`;
  }
  return `<div class="circle-model" style="background: conic-gradient(${stops.slice(0, -1)});"></div>`;
}

function checkAnswerExercise(container, $, { prompt, figureHtml, choices, correctIndex, feedbackId }) {
  const choiceHtml = choices.map((c, i) => `<button class="choice-btn" data-i="${i}">${c}</button>`).join('');
  container.innerHTML = vocabCard('blue',
    prompt,
    figureHtml || ''
  ) + `<div class="choice-row">${choiceHtml}</div><div class="wedge-feedback" id="${feedbackId}"></div>`;

  $(container).find('.choice-btn').on('click', function () {
    const i = parseInt($(this).data('i'), 10);
    $(container).find('.choice-btn').removeClass('correct wrong');
    if (i === correctIndex) {
      $(this).addClass('correct');
      $(`#${feedbackId}`).addClass('success').text('Correct!');
    } else {
      $(this).addClass('wrong');
      $(`#${feedbackId}`).removeClass('success').text('Not quite — try again.');
    }
  });
}

function matchClickExercise(container, $, { instructions, colorClass, leftItems, rightItems, feedbackId }) {
  const leftHtml = leftItems.map(it => `<button class="match-btn" data-side="left" data-id="${it.id}">${it.label}</button>`).join('');
  const rightHtml = rightItems.map(it => `<button class="match-btn" data-side="right" data-id="${it.id}">${it.label}</button>`).join('');
  container.innerHTML = vocabCard(colorClass, instructions,
    `<div class="match-columns"><div class="match-col">${leftHtml}</div><div class="match-col">${rightHtml}</div></div>`
  ) + `<div class="wedge-feedback" id="${feedbackId}"></div>`;

  let selectedLeft = null;
  let matched = 0;
  $(container).find('.match-btn[data-side="left"]').on('click', function () {
    if ($(this).hasClass('matched')) return;
    $(container).find('.match-btn[data-side="left"]').removeClass('selected');
    $(this).addClass('selected');
    selectedLeft = $(this);
  });
  $(container).find('.match-btn[data-side="right"]').on('click', function () {
    if (!selectedLeft || $(this).hasClass('matched')) return;
    if ($(this).data('id') === selectedLeft.data('id')) {
      $(this).addClass('matched correct');
      selectedLeft.addClass('matched correct').removeClass('selected');
      matched++;
      if (matched === leftItems.length) {
        $(`#${feedbackId}`).addClass('success').text('All matched correctly!');
      } else {
        $(`#${feedbackId}`).text(`${matched}/${leftItems.length} matched.`);
      }
    } else {
      $(this).addClass('wrong');
      setTimeout(() => $(this).removeClass('wrong'), 500);
    }
    selectedLeft = null;
  });
}

function fillBlanksExercise(container, $, { instructions, colorClass, bodyHtml, bank, feedbackId }) {
  const bankHtml = bank.map(b => `<button class="bank-chip" data-id="${b.id}">${b.label}</button>`).join('');
  container.innerHTML = vocabCard(colorClass, instructions, `${bodyHtml}<div class="bank-row">${bankHtml}</div>`) + `<div class="wedge-feedback" id="${feedbackId}"></div>`;

  let selected = null;
  let filled = 0;
  const totalBlanks = $(container).find('.blank-cell').length;

  $(container).find('.bank-chip').on('click', function () {
    if ($(this).hasClass('used')) return;
    $(container).find('.bank-chip').removeClass('selected');
    $(this).addClass('selected');
    selected = $(this);
  });
  $(container).find('.blank-cell').on('click', function () {
    if (!selected || $(this).hasClass('filled')) return;
    if ($(this).data('answer') === selected.data('id')) {
      $(this).addClass('filled').text(selected.text());
      selected.addClass('used').prop('disabled', true);
      filled++;
      $(`#${feedbackId}`).toggleClass('success', filled === totalBlanks)
        .text(filled === totalBlanks ? 'All correct!' : `${filled}/${totalBlanks} filled.`);
    } else {
      $(this).addClass('wrong');
      setTimeout(() => $(this).removeClass('wrong'), 500);
    }
    selected = null;
  });
}

function sliderGridExercise(container, $, { instructions, colorClass, target, feedbackId, idPrefix }) {
  container.innerHTML = vocabCard(colorClass, instructions,
    `<div class="exercise-row">
      ${percentGrid(0, idPrefix)}
      <div>
        <div class="percent-boxes"><div class="box">0</div><span>.</span><div class="box" id="${idPrefix}-tens">0</div><div class="box" id="${idPrefix}-ones">0</div></div>
        <div class="percent-slider" id="${idPrefix}-slider"></div>
        <div style="text-align:center;"><button class="done-btn" id="${idPrefix}-done">Done</button></div>
      </div>
    </div>`
  ) + `<div class="wedge-feedback" id="${feedbackId}"></div>`;

  const $cells = $(container).find(`#${idPrefix}-grid .cell`);
  let currentVal = 0;

  function updateGrid(val) {
    currentVal = val;
    $cells.each(function (i) { $(this).toggleClass('shaded', i < val); });
    const str = String(val).padStart(2, '0');
    $(container).find(`#${idPrefix}-tens`).text(str[0]);
    $(container).find(`#${idPrefix}-ones`).text(str[1]);
  }

  $(container).find(`#${idPrefix}-slider`).slider({ min: 0, max: 100, value: 0, slide: (e, ui) => updateGrid(ui.value) });

  $(container).find(`#${idPrefix}-done`).on('click', () => {
    if (currentVal === target) {
      $(`#${feedbackId}`).addClass('success').text(`Correct! ${target}% means ${target} out of 100 squares shaded.`);
    } else {
      $(`#${feedbackId}`).removeClass('success').text(`You shaded ${currentVal}%. Try to match ${target}%.`);
    }
  });
}

function withIntroMovie(movieFile, innerRender) {
  return (container, api) => {
    const $ = api.$;
    container.innerHTML = `
      <div class="in-movie-stage">
        <video class="in-movie-video" src="assets/lesson2/video/${movieFile}.mp4" controls playsinline></video>
        <button class="in-skip-btn">Skip to Activity ▶</button>
      </div>
    `;
    const $video = $(container).find('.in-movie-video')[0];
    const showActivity = () => {
      $video.pause();
      container.innerHTML = '';
      innerRender(container, api);
    };
    $(container).find('.in-skip-btn').on('click', showActivity);
    $video.addEventListener('ended', showActivity);
    $video.play().catch(() => {});
  };
}

function fourStepPlan(revealed) {
  const steps = ['Restate the question.', 'Organize the information.', 'Solve the problem.', 'Check your answer.'];
  const cells = steps.map((s, i) => `<div class="plan-cell${i === revealed - 1 ? ' current' : ''}">${i < revealed ? `${i + 1}. ${s}` : ''}</div>`).join('');
  return `<div class="plan-grid">${cells}</div>`;
}

function testQuestion(container, $, { prompt, choices, correctIndex, feedbackId }) {
  const letters = ['A', 'B', 'C', 'D'];
  const choiceHtml = choices.map((c, i) => `
    <div class="ts-answer" data-i="${i}"><span class="ts-letter">${letters[i]}</span>${c}</div>
  `).join('');
  container.innerHTML = `
    <div class="ts-question">
      <div class="ts-prompt">${prompt}</div>
      <div class="ts-body">
        <div class="plan-grid small">
          ${[1, 2, 3, 4].map(i => `<div class="plan-cell"><textarea class="plan-work" placeholder="${i}. work space"></textarea></div>`).join('')}
        </div>
        <div class="ts-answers">${choiceHtml}</div>
      </div>
      <div class="wedge-feedback" id="${feedbackId}"></div>
    </div>
  `;
  $(container).find('.ts-answer').on('click', function () {
    const i = parseInt($(this).data('i'), 10);
    $(container).find('.ts-answer').removeClass('correct wrong');
    if (i === correctIndex) {
      $(this).addClass('correct');
      $(`#${feedbackId}`).addClass('success').text('Correct!');
    } else {
      $(this).addClass('wrong');
      $(`#${feedbackId}`).removeClass('success').text('Not quite — review your work and try again.');
    }
  });
}

class Lesson2 extends BaseLesson {
  constructor() {
    const glossaryTerms = {
      'Fraction': 'A number that describes part of a whole, part of a group, or part of a number.',
      'Whole': 'One complete thing — all of the parts together.',
      'Group': 'A set of objects being counted or divided together.',
      'Decimal': 'A number written with a decimal point and place values less than one to the right of the point.',
      'Decimal Point': 'A period symbol written between a whole number and a decimal fraction.',
      'Symbol': 'A mark or character that stands for something else, such as the "." in a decimal point.',
      'Whole Number': 'A number with no fractional or decimal part, such as 0, 1, 2, 3…',
      'Decimal Fraction': 'A fraction whose denominator is a power of ten, written using a decimal point.',
      'Place Values': 'The value of a digit based on its position in a number (ones, tenths, hundredths, and so on).',
      'Equivalent': 'Having the same value.',
      'Value': 'The amount that a number represents.',
      'Equivalent Fractions': 'Two or more fractions that are equal to the same quantity.',
      'Equal': 'Having exactly the same amount or value.',
      'Quantity': 'An amount of something that can be measured or counted.',
      'Equivalent Decimals': 'Decimals that name the same number, such as 0.5 and 0.50.',
      'Decimals': 'Numbers written with a decimal point to show parts of a whole in base ten.',
      'Percent': 'The word "percent" means "per 100," or out of 100.',
      'Convert': 'To change a number from one form to another, such as changing a fraction into a decimal or percent.',
      'Point': 'A single exact location, such as a spot marked on a number line.',
      'Tenths': 'The first place to the right of a decimal point, worth one out of ten equal parts.',
      'Hundredths': 'The second place to the right of a decimal point, worth one out of a hundred equal parts.',
      'Power': 'A number multiplied by itself a certain number of times, such as 10 x 10 = a power of 10.',
      'Denominator': 'The bottom number in a fraction — it tells how many equal parts the whole is divided into.',
      'Restate': 'To say the question again in your own words before solving it.',
      'Organize': 'To arrange information in a clear, useful order, such as a list or table.',
      'Information': 'The facts and numbers given in a problem that you need to solve it.',
      'Solve': 'To find the answer to a problem.',
      'Problem': 'A question that requires math thinking to answer.'
    };

    const watermarkWords = ['f(x)=mx+b', 'PENDIENTE', 'forte', 'allegro', 'AXIOM', 'gamma', 'RECÍPROCO'];
    const quoteOfDay = 'Mr. Scott’s Quote of the Day: "Without all the colors, there would be no rainbow." —Desmond Tutu';

    const sections = [
      Lesson2._buildIR(),
      Lesson2._buildRW(),
      Lesson2._buildVB(),
      Lesson2._buildIN(),
      Lesson2._buildTI(),
      Lesson2._buildGS(),
      Lesson2._buildTS(),
      Lesson2._buildFQ()
    ];

    super({
      courseName: 'Numbers Make Sense',
      lessonName: 'Fractions, Decimals, Percents and Concepts',
      lessonNumber: 2,
      sections,
      glossaryTerms,
      watermarkWords,
      quoteOfDay
    });
  }

  // -- Section 1: Introduction ------------------------------------------

  static _buildIR() {
    return {
      key: 'IR',
      label: 'Introduction',
      labelES: 'Introducción',
      hasSubMenu: false,
      slides: [
        {
          title: 'Introduction',
          render(container, api) {
            container.innerHTML = `
              <div class="intro-card">
                <div class="intro-lesson-name">Fractions, Decimals, Percents and Concepts</div>
                <div class="intro-course-name">Numbers Make Sense &middot; Lesson 2</div>
                <button class="start-btn">Start Lesson</button>
              </div>
            `;
            container.querySelector('.start-btn').addEventListener('click', () => api.next());
          }
        }
      ]
    };
  }

  // -- Section 2: Real World Activity (fully converted) --------------------

  static _buildRW() {
    // Original assets: each page is an animated Flash movie carrying its own
    // embedded English narration as a streaming MP3 (SoundStreamBlock tags
    // nested inside a DefineSprite — missed by a flat tag scan, extracted by
    // recursing into sprite bodies). Frames were captured for the movie's
    // full real duration (matching the extracted audio length, up to ~110s)
    // and re-encoded with motion interpolation. Flash/Lesson/SA additionally
    // ships a standalone Spanish narration track, offered here as a toggle.
    function videoScene(file, caption) {
      return (container, api) => {
        const $ = api.$;
        container.innerHTML = `
          <div class="rw-scene-video">
            <video class="rw-video" src="assets/lesson2/video/${file}.mp4" controls playsinline></video>
            ${caption ? `<div class="rw-caption">${caption}</div>` : ''}
            <div class="rw-lang-toggle">
              <button class="rw-lang-btn active" data-lang="en">EN</button>
              <button class="rw-lang-btn" data-lang="es">ES</button>
            </div>
          </div>
        `;
        const $video = $(container).find('.rw-video')[0];
        const spanish = new Audio(`assets/lesson2/audio/${file}_es.mp3`);
        $(container).find('.rw-lang-btn').on('click', function () {
          const lang = $(this).data('lang');
          $(container).find('.rw-lang-btn').removeClass('active');
          $(this).addClass('active');
          if (lang === 'es') {
            $video.muted = true;
            spanish.currentTime = $video.currentTime;
            if (!$video.paused) spanish.play();
          } else {
            spanish.pause();
            $video.muted = false;
          }
        });
        $video.addEventListener('play', () => { if ($video.muted) spanish.play(); });
        $video.addEventListener('pause', () => spanish.pause());
        $video.addEventListener('seeked', () => { spanish.currentTime = $video.currentTime; });
        $video.play().catch(() => {});
      };
    }

    return {
      key: 'RW',
      label: 'Real World Activity',
      labelES: 'Actividad del Real Mundo',
      hasSubMenu: false,
      slides: [
        {
          title: 'Introduction',
          render(container) {
            container.innerHTML = `
              <div class="intro-card">
                <div class="intro-lesson-name" style="font-size:22px;">Fractions, Decimals and Percents Concepts:</div>
                <div class="intro-lesson-name" style="font-size:22px;">Real World Activity</div>
              </div>
            `;
          }
        },
        {
          title: 'Page 1',
          render: videoScene('L2RW02', 'Maya and her friend Mango set off across the hillside on a trek through the mountains.')
        },
        {
          title: 'Page 2',
          render: videoScene('L2RW03', 'They follow a dirt path through the trees, backpacks loaded for the journey ahead.')
        },
        {
          title: 'Page 3',
          render: videoScene('L2RW04', 'Along the way, they meet a woman carrying a basket of fruits and vegetables balanced on her head.')
        },
        {
          title: 'Page 4',
          render: videoScene('L2RW05', 'Further up the trail, they pass a herd of pack donkeys resting and grazing in a grassy field.')
        },
        {
          title: 'Page 5',
          render(container, api) {
            const $ = api.$;
            container.innerHTML = `
              <div class="rw-scene-video">
                <video class="rw-video" src="assets/lesson2/video/L2RW06.mp4" controls playsinline></video>
                <div class="rw-question">
                  Essential Question: How do you ${term('convert')} ${term('fractions')} to ${term('decimals')} and ${term('percent', 'percents')}?
                </div>
                <div class="rw-lang-toggle">
                  <button class="rw-lang-btn active" data-lang="en">EN</button>
                  <button class="rw-lang-btn" data-lang="es">ES</button>
                </div>
              </div>
            `;
            const $video = $(container).find('.rw-video')[0];
            const spanish = new Audio('assets/lesson2/audio/L2RW06_es.mp3');
            $(container).find('.rw-lang-btn').on('click', function () {
              const lang = $(this).data('lang');
              $(container).find('.rw-lang-btn').removeClass('active');
              $(this).addClass('active');
              if (lang === 'es') {
                $video.muted = true;
                spanish.currentTime = $video.currentTime;
                if (!$video.paused) spanish.play();
              } else {
                spanish.pause();
                $video.muted = false;
              }
            });
            $video.addEventListener('play', () => { if ($video.muted) spanish.play(); });
            $video.addEventListener('pause', () => spanish.pause());
            $video.addEventListener('seeked', () => { spanish.currentTime = $video.currentTime; });
            $video.play().catch(() => {});
          }
        }
      ]
    };
  }

  // -- Section 3: Vocabulary (fully converted) ---------------------------

  static _buildVB() {
    const slides = [
      {
        title: 'Introduction',
        render(container) {
          container.innerHTML = `
            <div class="intro-card">
              <div class="intro-lesson-name" style="font-size:22px;">Fractions, Decimals, and Percents Concepts:</div>
              <div class="intro-lesson-name" style="font-size:22px;">Vocabulary</div>
            </div>
          `;
        }
      },
      {
        title: 'Fraction',
        subMenuLabel: '1. Fraction',
        render(container) {
          container.innerHTML = vocabCard(
            'tan',
            `${term('Fractions')} describe part of a ${term('whole')}, part of a ${term('group')}, or part of a number.`,
            pie(40, '#e8891c')
          );
        }
      },
      {
        title: 'Decimal',
        subMenuLabel: '2. Decimal',
        render(container) {
          container.innerHTML = vocabCard(
            'pink',
            `A ${term('decimal')} is a number that is written with a ${term('decimal point', 'decimal point')} and ${term('place values')} less than one to the right of the decimal point.`
          );
        }
      },
      {
        title: 'Decimal Point',
        subMenuLabel: '3. Decimal Point',
        render(container) {
          container.innerHTML = vocabCard(
            'gray',
            `A ${term('decimal point')} is a period ${term('symbol')} written between a ${term('whole number')} and a ${term('decimal fraction')}.`,
            placeValueTable()
          );
        }
      },
      {
        title: 'Decimal Point',
        render(container, api) {
          const $ = api.$;
          container.innerHTML = vocabCard(
            'orange',
            `Click the ${term('decimal point')}.`,
            `<div class="number-display" id="vb05-display">1,998<span class="clickable-char" id="vb05-dot">.</span>75</div>`
          ) + `<div class="wedge-feedback" id="vb05-feedback"></div>`;

          $(container).find('#vb05-dot').on('click', function () {
            $(this).addClass('correct');
            $('#vb05-feedback').addClass('success').text('Correct! That’s the decimal point.');
          });
          $(container).find('.number-display').on('click', function (e) {
            if (e.target.id !== 'vb05-dot') {
              $('#vb05-feedback').text('Not quite — look for the period between the whole number and the decimal fraction.');
            }
          });
        }
      },
      {
        title: 'Equivalent',
        subMenuLabel: '4. Equivalent',
        render(container) {
          container.innerHTML = vocabCard(
            'green',
            `${term('Equivalent')} means having the same ${term('value')}.`,
            pie(50, '#c96f22', '1/2') + pie(50, '#c96f22', '4/8') + pie(50, '#c96f22', '0.5')
          );
        }
      },
      {
        title: 'Equivalent Fraction',
        subMenuLabel: '5. Equivalent Fraction',
        render(container) {
          container.innerHTML = vocabCard(
            'olive',
            `${term('Equivalent fractions')} are two or more ${term('fractions')} that are ${term('equal')} to the same ${term('quantity')}.`,
            pie(50, '#c96f22', '1/2') + pie(50, '#c96f22', '4/8') + pie(50, '#c96f22', '0.5')
          );
        }
      },
      {
        title: 'Equivalent Fractions',
        render(container, api) {
          const $ = api.$;
          const wedgeColors = ['#e74c3c', '#8e44ad', '#27ae60', '#2980b9', '#f1c40f', '#e67e22'];
          let sourceHtml = '<div class="wedge-source-tray">';
          wedgeColors.forEach((c, i) => {
            sourceHtml += `<div class="wedge-piece" data-idx="${i}" style="--pie-fill:${c};"></div>`;
          });
          sourceHtml += '</div>';

          let targetHtml = '<div class="wedge-target">';
          for (let i = 0; i < 6; i++) {
            targetHtml += `<div class="wedge-drop-slot" data-slot="${i}" style="transform: translate(-50%,-50%) rotate(${i * 60}deg);"></div>`;
          }
          targetHtml += '</div>';

          container.innerHTML = vocabCard(
            'olive',
            `Find an ${term('equivalent fraction', 'equivalent fraction')} for 1/2.<br><span class="vocab-instructions">Drag and drop the sixths of the circle on the right to the circle on the left until you make a fraction that equals one-half.</span>`,
            `<div class="wedge-exercise"><div>${targetHtml}<div style="text-align:center;font-weight:700;margin-top:6px;">1/2</div></div>${sourceHtml}</div>`
          ) + `<div class="wedge-feedback" id="vb08-feedback"></div>`;

          let placed = 0;

          $(container).find('.wedge-piece').draggable({
            helper: 'clone',
            revert: 'invalid',
            revertDuration: 200,
            containment: '#app-stage',
            zIndex: 1000,
            start(event, ui) { $(ui.helper).css({ width: 65, height: 65 }); }
          });

          $(container).find('.wedge-target').droppable({
            accept: '.wedge-piece',
            tolerance: 'intersect',
            drop(event, ui) {
              const $piece = ui.draggable;
              if ($piece.hasClass('placed')) return;
              const i = parseInt($piece.data('idx'), 10);
              const slot = $(container).find(`.wedge-drop-slot[data-slot="${placed}"]`);
              slot.addClass('filled').css('--wedge-color', wedgeColors[i]);
              $piece.addClass('placed').css('opacity', '0.25').draggable('disable');
              placed++;
              if (placed === 3) {
                $('#vb08-feedback').addClass('success').text('3/6 = 1/2 — you made an equivalent fraction!');
              } else if (placed > 3 && placed < 6) {
                $('#vb08-feedback').text(`${placed}/6 placed so far — keep going or stop at halfway.`);
              }
            }
          });
        }
      },
      {
        title: 'Equivalent Decimal',
        subMenuLabel: '6. Equivalent Decimal',
        render(container) {
          container.innerHTML = vocabCard(
            'blue',
            `${term('Equivalent decimals')} are ${term('decimals')} that name the same number.`,
            percentGrid(13, 'vb09')
          );
        }
      },
      {
        title: 'Percent',
        subMenuLabel: '7. Percent',
        render(container) {
          container.innerHTML = vocabCard(
            'teal',
            `The word ${term('percent')} means “per 100,” or out of 100.`
          );
        }
      },
      {
        title: 'Percent Practice',
        render(container, api) {
          const $ = api.$;
          const target = 35;
          container.innerHTML = vocabCard(
            'purple',
            `Click and drag the slider to shade squares in the decimal grid until it matches <strong>${target}%</strong>.`,
            `<div class="exercise-row">
              ${percentGrid(0, 'vb11')}
              <div>
                <div class="percent-boxes"><div class="box">0</div><span>.</span><div class="box" id="vb11-tens">0</div><div class="box" id="vb11-ones">0</div></div>
                <div class="percent-slider" id="vb11-slider"></div>
                <div style="text-align:center;"><button class="done-btn" id="vb11-done">Done</button></div>
              </div>
            </div>`
          ) + `<div class="wedge-feedback" id="vb11-feedback"></div>`;

          const $slider = $(container).find('#vb11-slider');
          const $cells = $(container).find('#vb11-grid .cell');
          let currentVal = 0;

          function updateGrid(val) {
            currentVal = val;
            $cells.each(function (i) { $(this).toggleClass('shaded', i < val); });
            const str = String(val).padStart(2, '0');
            $(container).find('#vb11-tens').text(str[0]);
            $(container).find('#vb11-ones').text(str[1]);
          }

          $slider.slider({
            min: 0,
            max: 100,
            value: 0,
            slide: (event, ui) => updateGrid(ui.value)
          });

          $(container).find('#vb11-done').on('click', () => {
            const val = currentVal;
            if (val === target) {
              $('#vb11-feedback').addClass('success').text(`Correct! ${target}% means ${target} out of 100 squares shaded.`);
            } else {
              $('#vb11-feedback').removeClass('success').text(`Not quite — you shaded ${val}%. Try to match ${target}%.`);
            }
          });
        }
      }
    ];

    return { key: 'VB', label: 'Vocabulary', labelES: 'Vocabulario', hasSubMenu: true, slides };
  }

  // -- Section 4: Instruction (fully converted) -----------------------------

  static _buildIN() {
    const slides = [
      {
        title: 'Introduction',
        render(container) {
          container.innerHTML = `
            <div class="intro-card">
              <div class="intro-lesson-name" style="font-size:22px;">Fractions, Decimals, and Percents Concepts:</div>
              <div class="intro-lesson-name" style="font-size:22px;">Instruction</div>
            </div>
          `;
        }
      },
      {
        title: 'Fractions',
        render(container) {
          container.innerHTML = vocabCard('pink', `${term('Fractions')},`);
        }
      },
      {
        title: 'Fractions',
        render(container) {
          container.innerHTML = vocabCard('green', `${term('Fractions')} = <span style="display:inline-block;text-align:center;vertical-align:middle;"><span style="border-bottom:2px solid #1a1a1a;display:block;padding:0 4px;">numerator</span><span style="display:block;padding:0 4px;">denominator</span></span>`);
        }
      },
      {
        title: 'Naming Fractions',
        render(container) {
          container.innerHTML = vocabCard('tan', 'A fraction names part of a whole. The bottom number (denominator) tells how many equal parts. The top number (numerator) tells how many of those parts are being counted.',
            circleModel(6, 0) + `<div style="text-align:center;font-size:22px;font-weight:800;">?<br><span style="border-top:2px solid #1a1a1a;">6</span></div>`);
        }
      },
      {
        title: 'Naming Fractions',
        render(container, api) {
          checkAnswerExercise(container, api.$, {
            prompt: `What fraction is shown when 3 out of 6 parts are shaded?`,
            figureHtml: circleModel(6, 3),
            choices: ['3/6', '1/2 only', '6/3', '3/3'],
            correctIndex: 0,
            feedbackId: 'in04-feedback'
          });
        }
      },
      {
        title: 'Naming Fractions Practice',
        render(container, api) {
          const $ = api.$;
          container.innerHTML = vocabCard('orange',
            `Roll over — or click — each ${term('fraction', 'fraction')} to see its correct representation.`,
            `<div class="rollover-grid" id="in05-grid">
              ${[1, 2, 3].map(n => `<div class="rollover-item" data-frac="${n}/6"><div class="rollover-icon">\u{1F438}</div><div class="rollover-answer">${n}/6</div></div>`).join('')}
            </div>`
          );
          $(container).find('.rollover-item').on('mouseenter click', function () {
            $(this).addClass('revealed');
          });
        }
      },
      {
        title: 'Naming Fractions Practice',
        render(container, api) {
          checkAnswerExercise(container, api.$, {
            prompt: 'Which fraction names the shaded part of this circle?',
            figureHtml: circleModel(8, 3, '#e74c3c'),
            choices: ['3/8', '5/8', '8/3', '3/5'],
            correctIndex: 0,
            feedbackId: 'in07-feedback'
          });
        }
      },
      {
        title: 'Fractions on a Number Line',
        render(container) {
          container.innerHTML = vocabCard('blue', 'A fraction can be shown as a point on a number line between 0 and 1.', numberLine());
        }
      },
      {
        title: 'Fractions on a Number Line',
        render(container, api) {
          const $ = api.$;
          container.innerHTML = vocabCard('teal',
            `Click the ${term('point')} on the number line representing the ${term('fraction')} one-fourth.`,
            numberLine()
          ) + `<div class="wedge-feedback" id="in09-feedback"></div>`;
          $(container).find('.nl-track').on('click', function (e) {
            const rect = this.getBoundingClientRect();
            const pct = (e.clientX - rect.left) / rect.width;
            const $m = $(this).find('.number-line-marker');
            if (!$m.length) $(this).append('<div class="number-line-marker">\u{1F388}</div>');
            $(this).find('.number-line-marker').css('left', `${pct * 100}%`);
            const near = Math.abs(pct - 0.25) < 0.04;
            $('#in09-feedback').toggleClass('success', near).text(near ? 'Correct — that’s 1/4!' : `Close — try landing right on 1/4.`);
          });
        }
      },
      {
        title: 'Equivalent Fractions',
        render(container) {
          container.innerHTML = vocabCard('olive',
            `${term('Equivalent fractions')} are two or more ${term('fractions')} that are equal to the same ${term('quantity')}.`);
        }
      },
      {
        title: 'Equivalent Fractions Practice',
        render(container, api) {
          matchClickExercise(container, api.$, {
            instructions: `Click a ${term('fraction')} on the left, then click its ${term('equivalent fraction')} on the right to balance the scale.`,
            colorClass: 'purple',
            leftItems: [{ id: 'a', label: '1/4' }, { id: 'b', label: '1/2' }, { id: 'c', label: '2/3' }],
            rightItems: [{ id: 'b', label: '4/8' }, { id: 'c', label: '6/9' }, { id: 'a', label: '2/8' }],
            feedbackId: 'in11-feedback'
          });
        }
      },
      {
        title: 'Equivalent Fractions Practice',
        render(container, api) {
          checkAnswerExercise(container, api.$, {
            prompt: 'This pictorial model is shaded to represent a fraction. Which pictorial model shows an equivalent fraction?',
            figureHtml: percentGrid(20, 'in12ref').replace('percent-grid', 'mini-grid'),
            choices: ['1/5', '2/10', '4/5', '1/2'],
            correctIndex: 1,
            feedbackId: 'in12-feedback'
          });
        }
      },
      {
        title: 'Decimal',
        render(container) {
          container.innerHTML = vocabCard('tan',
            `A ${term('decimal')} is a special ${term('fraction')} that has either 10 or a ${term('power', 'power of 10')} equal parts in the whole.`,
            `<div class="side-by-side"><div>${stripModel(1)}<div class="pie-label">10 equal parts</div></div><div>${percentGrid(1, 'in13')}<div class="pie-label">100 equal parts</div></div></div>`
          );
        }
      },
      {
        title: 'Naming Decimals',
        render(container) {
          container.innerHTML = vocabCard('gray', 'Place Value', percentGrid(13, 'in14') + placeValueTable({ tenths: '1', hundredths: '5' }));
        }
      },
      {
        title: 'Tenths',
        render(container) {
          container.innerHTML = vocabCard('blue', `A ${term('decimal')} written in ${term('tenths', 'tenths')} has one digit to the right of the decimal point.`,
            stripModel(7) + placeValueTable({ ones: '0', tenths: '7', hundredths: '' }));
        }
      },
      {
        title: 'Tenths Practice',
        render(container, api) {
          checkAnswerExercise(container, api.$, {
            prompt: `What is the name of this ${term('decimal')}?`,
            figureHtml: stripModel(7),
            choices: ['0.7', '0.07', '7.0', '7/10 only'],
            correctIndex: 0,
            feedbackId: 'in16-feedback'
          });
        }
      },
      {
        title: 'Hundredths',
        render(container) {
          container.innerHTML = vocabCard('green', `A ${term('decimal')} written in ${term('hundredths', 'hundredths')} has two digits to the right of the decimal point.`,
            percentGrid(0, 'in17') + placeValueTable({ ones: '0', tenths: '', hundredths: '' }));
        }
      },
      {
        title: 'Hundredths Practice',
        render(container, api) {
          checkAnswerExercise(container, api.$, {
            prompt: `What is the name of this ${term('decimal')}?`,
            figureHtml: percentGrid(13, 'in18'),
            choices: ['0.13', '1.3', '0.013', '13.0'],
            correctIndex: 0,
            feedbackId: 'in18-feedback'
          });
        }
      },
      {
        title: 'Decimal Practice',
        render(container, api) {
          sliderGridExercise(container, api.$, {
            instructions: `Click and drag the slider so the grid matches the ${term('decimal')} 0.42.`,
            colorClass: 'orange',
            target: 42,
            idPrefix: 'in19',
            feedbackId: 'in19-feedback'
          });
        }
      },
      {
        title: 'Equivalent Decimals',
        render(container) {
          container.innerHTML = vocabCard('pink', `${term('Equivalent decimals')} are ${term('decimals')} that name the same number.`);
        }
      },
      {
        title: 'Finding Equivalent Decimals with a Calculator',
        render(container) {
          container.innerHTML = vocabCard('orange', 'Fractions to Decimals Express',
            `<div class="fd-train">
              <div class="fd-car fd-loco">🚆</div>
              <div class="fd-car">1/4<br>0.25</div>
              <div class="fd-car">1/2<br>0.50</div>
              <div class="fd-car">3/4<br>0.75</div>
            </div>`
          );
        }
      },
      {
        title: 'Finding Equivalent Decimals with a Calculator Practice',
        render(container, api) {
          matchClickExercise(container, api.$, {
            instructions: `Match each ${term('fraction')} to its ${term('equivalent', 'equivalent decimal')}. Not all decimals will be used.`,
            colorClass: 'green',
            leftItems: [{ id: 'a', label: '1/2' }, { id: 'b', label: '1/8' }, { id: 'c', label: '1/5' }, { id: 'd', label: '3/4' }],
            rightItems: [{ id: 'b', label: '0.125' }, { id: 'd', label: '0.75' }, { id: 'x', label: '0.7' }, { id: 'a', label: '0.5' }, { id: 'c', label: '0.2' }, { id: 'y', label: '0.375' }],
            feedbackId: 'in22-feedback'
          });
        }
      },
      {
        title: 'Percent',
        render(container) {
          container.innerHTML = vocabCard('teal', `The word ${term('percent')} means "per hundred," or out of 100.`);
        }
      },
      {
        title: 'Percent Practice',
        render(container, api) {
          sliderGridExercise(container, api.$, {
            instructions: 'Use your mouse to click and drag the slider to shade 25 percent of this grid.',
            colorClass: 'blue',
            target: 25,
            idPrefix: 'in24',
            feedbackId: 'in24-feedback'
          });
        }
      },
      {
        title: 'Equivalent Percents, Fractions, Decimal Fractions',
        render(container) {
          container.innerHTML = vocabCard('purple',
            `We can express a ${term('percent')} as an ${term('equivalent', 'equivalent fraction')} with a ${term('denominator', 'denominator')} of 100.`,
            percentGrid(40, 'in25') + `<div class="pie-label">40% of the figure is shaded.</div>`
          );
        }
      },
      {
        title: 'Percent of Whole Number',
        render(container) {
          container.innerHTML = vocabCard('gray',
            `<strong>Compute a Percent of a Whole Number</strong><br><br>
             Kenneth bought 2 DVDs for a total of $40.00 before tax. Sales tax is 8%.
             How much did Kenneth pay in tax?<br><br>
             <span style="font-weight:600;">8% of $40.00 = 0.08 &times; $40.00 = $3.20</span>`
          );
        }
      },
      {
        title: 'Equivalent Percents, Fractions, Decimal Fractions Practice',
        render(container, api) {
          const $ = api.$;
          const rows = [
            { color: 'Blue', fill: '#2980b9' }, { color: 'Cyan', fill: '#1abc9c' },
            { color: 'Green', fill: '#27ae60' }, { color: 'Magenta', fill: '#c0392b' }
          ];
          const rowsHtml = rows.map((r, i) => `
            <tr>
              <td>${r.color}</td>
              <td><input type="range" min="0" max="100" value="25" class="pct-row-slider" data-row="${i}"></td>
              <td class="pct-cell" id="in27-pct-${i}">25%</td>
              <td class="pct-cell" id="in27-frac-${i}">1/4</td>
              <td class="pct-cell" id="in27-dec-${i}">0.25</td>
            </tr>
          `).join('');
          container.innerHTML = vocabCard('blue',
            'Adjust each slider so the four quadrants add up to 100%.',
            `${circleModel(4, 4, '#2980b9')}
            <table class="place-value-table" style="margin-top:10px;">
              <tr><th>Color</th><th>Slider</th><th>Percent</th><th>Fraction</th><th>Decimal Fraction</th></tr>
              ${rowsHtml}
              <tr><td colspan="2"><strong>Total</strong></td><td colspan="3" id="in27-total">100%</td></tr>
            </table>`
          ) + `<div class="wedge-feedback" id="in27-feedback"></div>`;

          function update() {
            let total = 0;
            $(container).find('.pct-row-slider').each(function (i) {
              const val = parseInt(this.value, 10);
              total += val;
              $(`#in27-pct-${i}`).text(`${val}%`);
              const [n, d] = MathUtils.simplifyFraction(val, 100);
              $(`#in27-frac-${i}`).text(val === 0 ? '0' : `${n}/${d}`);
              $(`#in27-dec-${i}`).text((val / 100).toFixed(2));
            });
            $('#in27-total').text(`${total}%`);
            $('#in27-feedback').toggleClass('success', total === 100).text(total === 100 ? 'Great — the parts add up to 100%!' : `Currently ${total}% — keep adjusting to reach 100%.`);
          }
          $(container).find('.pct-row-slider').on('input', update);
          update();
        }
      }
    ];

    // Each L2IN##.swf begins with a narrated animated intro before its
    // activity; every slide here gets that movie prepended (Skip button or
    // video end reveals the activity already built above).
    slides.forEach((slide, i) => {
      const movieFile = 'L2IN' + String(i + 1).padStart(2, '0');
      slide.render = withIntroMovie(movieFile, slide.render);
    });

    return { key: 'IN', label: 'Instruction', labelES: 'Instrucción', hasSubMenu: false, slides };
  }

  // -- Section 5: Try It (fully converted) ----------------------------------

  static _buildTI() {
    const slides = [
      {
        title: 'Introduction',
        render(container) {
          container.innerHTML = `
            <div class="intro-card">
              <div class="intro-lesson-name" style="font-size:22px;">Fractions, Decimals, and Percent Concepts:</div>
              <div class="intro-lesson-name" style="font-size:22px;">Try It!</div>
            </div>
          `;
        }
      },
      {
        title: 'Question 1',
        render(container, api) {
          matchClickExercise(container, api.$, {
            instructions: 'Match the key terms with their definitions. Click a term, then click its definition.',
            colorClass: 'olive',
            leftItems: [{ id: 'a', label: 'fraction' }, { id: 'b', label: 'equivalent' }, { id: 'c', label: 'decimal' }, { id: 'd', label: 'percent' }],
            rightItems: [
              { id: 'c', label: '"per hundred," or out of 100' },
              { id: 'a', label: 'a number that names part of a whole' },
              { id: 'd', label: 'having the same value' },
              { id: 'b', label: 'special fractions with 10 or a power of 10 parts' }
            ],
            feedbackId: 'ti02-feedback'
          });
        }
      },
      {
        title: 'Question 2',
        render(container, api) {
          checkAnswerExercise(container, api.$, {
            prompt: `1 out of 4 parts are shaded. What ${term('fraction')} is shown?`,
            figureHtml: stripModel(1, 4),
            choices: ['1/4', '4/1', '3/4', '1/3'],
            correctIndex: 0,
            feedbackId: 'ti03-feedback'
          });
        }
      },
      {
        title: 'Question 3',
        render(container, api) {
          checkAnswerExercise(container, api.$, {
            prompt: `Name the ${term('fraction')} shown in the pie chart.`,
            figureHtml: circleModel(8, 8, '#7ec8e3'),
            choices: ['8/8', '0/8', '1/8', '8/1'],
            correctIndex: 0,
            feedbackId: 'ti04-feedback'
          });
        }
      },
      {
        title: 'Question 4',
        render(container, api) {
          checkAnswerExercise(container, api.$, {
            prompt: `What is an ${term('equivalent fraction')} for 2/10?`,
            choices: ['1/5', '2/5', '1/10', '4/10 only'],
            correctIndex: 0,
            feedbackId: 'ti05-feedback'
          });
        }
      },
      {
        title: 'Question 5',
        render(container, api) {
          const $ = api.$;
          container.innerHTML = vocabCard('pink',
            `Click the ${term('point')} on the number line that matches 3/4.`,
            numberLine()
          ) + `<div class="wedge-feedback" id="ti06-feedback"></div>`;
          $(container).find('.nl-track').on('click', function (e) {
            const rect = this.getBoundingClientRect();
            const pct = (e.clientX - rect.left) / rect.width;
            const $t = $(this);
            $t.find('.number-line-marker').remove();
            $t.append('<div class="number-line-marker">\u{1F3AF}</div>');
            $t.find('.number-line-marker').css('left', `${pct * 100}%`);
            const near = Math.abs(pct - 0.75) < 0.04;
            $('#ti06-feedback').toggleClass('success', near).text(near ? 'Correct — that’s 3/4!' : 'Try landing right on 3/4.');
          });
        }
      },
      {
        title: 'Question 6',
        render(container, api) {
          sliderGridExercise(container, api.$, {
            instructions: `Click and drag the slider to shade squares in the ${term('decimal')} grid to create 0.70.`,
            colorClass: 'blue',
            target: 70,
            idPrefix: 'ti07',
            feedbackId: 'ti07-feedback'
          });
        }
      },
      {
        title: 'Question 7',
        render(container, api) {
          checkAnswerExercise(container, api.$, {
            prompt: `Name the ${term('decimal')} shown.`,
            figureHtml: stripModel(4),
            choices: ['0.4', '0.04', '4.0', '40'],
            correctIndex: 0,
            feedbackId: 'ti08-feedback'
          });
        }
      },
      {
        title: 'Question 8',
        render(container, api) {
          const $ = api.$;
          const points = [
            { val: '2.1', pct: 2.1 / 3 * 100 }, { val: '0.8', pct: 0.8 / 3 * 100 }, { val: '1.5', pct: 1.5 / 3 * 100 }
          ];
          container.innerHTML = vocabCard('teal',
            `Click the ${term('point')} on the number line closest to 1.5 (the line spans 0 to 3).`,
            numberLine()
          ) + `<div class="wedge-feedback" id="ti09-feedback"></div>`;
          $(container).find('.nl-end.nl-stop').text('3');
          $(container).find('.nl-track').on('click', function (e) {
            const rect = this.getBoundingClientRect();
            const pct = (e.clientX - rect.left) / rect.width;
            const $t = $(this);
            $t.find('.number-line-marker').remove();
            $t.append('<div class="number-line-marker">\u{1F4CD}</div>');
            $t.find('.number-line-marker').css('left', `${pct * 100}%`);
            const near = Math.abs(pct - 0.5) < 0.04;
            $('#ti09-feedback').toggleClass('success', near).text(near ? 'Correct — that’s 1.5!' : 'Try landing right on 1.5.');
          });
          void points;
        }
      },
      {
        title: 'Question 9',
        render(container, api) {
          matchClickExercise(container, api.$, {
            instructions: 'Match each fraction to its equivalent decimal. Not all decimals will be used.',
            colorClass: 'green',
            leftItems: [{ id: 'a', label: '1/10' }, { id: 'b', label: '1/5' }, { id: 'c', label: '3/4' }, { id: 'd', label: '7/8' }],
            rightItems: [{ id: 'x', label: '0.1' }, { id: 'c', label: '0.75' }, { id: 'y', label: '0.3' }, { id: 'b', label: '0.2' }, { id: 'd', label: '0.875' }, { id: 'a', label: '0.125' }],
            feedbackId: 'ti10-feedback'
          });
        }
      },
      {
        title: 'Question 10',
        render(container, api) {
          sliderGridExercise(container, api.$, {
            instructions: 'Use your mouse to click and drag the slider to shade 75% of this figure.',
            colorClass: 'purple',
            target: 75,
            idPrefix: 'ti11',
            feedbackId: 'ti11-feedback'
          });
        }
      },
      {
        title: 'Question 11',
        render(container, api) {
          const bodyHtml = `
            <table class="place-value-table" style="margin-top:10px;">
              <tr><th>Fraction</th><th>Decimal</th><th>Percent</th></tr>
              <tr><td>3/10</td><td class="blank-cell" data-answer="dec1">?</td><td class="blank-cell" data-answer="pct1">?</td></tr>
              <tr><td class="blank-cell" data-answer="frac2">?</td><td>0.12</td><td class="blank-cell" data-answer="pct2">?</td></tr>
              <tr><td>1/100</td><td class="blank-cell" data-answer="dec3">?</td><td class="blank-cell" data-answer="pct3">?</td></tr>
              <tr><td class="blank-cell" data-answer="frac4">?</td><td class="blank-cell" data-answer="dec4">?</td><td>40%</td></tr>
            </table>
          `;
          fillBlanksExercise(container, api.$, {
            instructions: `Drag and drop the correct ${term('fraction')}, ${term('decimal')}, and ${term('percent')} equivalents onto the table.`,
            colorClass: 'orange',
            bodyHtml,
            bank: [
              { id: 'pct1', label: '30%' }, { id: 'dec1', label: '0.3' },
              { id: 'frac2', label: '3/25' }, { id: 'pct2', label: '12%' },
              { id: 'dec3', label: '0.01' }, { id: 'pct3', label: '1%' },
              { id: 'frac4', label: '2/5' }, { id: 'dec4', label: '0.4' }
            ],
            feedbackId: 'ti12-feedback'
          });
        }
      }
    ];

    slides.forEach((slide, i) => {
      const movieFile = 'L2TI' + String(i + 1).padStart(2, '0');
      slide.render = withIntroMovie(movieFile, slide.render);
    });

    return { key: 'TI', label: 'Try It', labelES: 'Inténtalo', hasSubMenu: false, slides };
  }

  // -- Section 6: Game or Scenario (fully converted) ------------------------

  static _buildGS() {
    const gameState = { level: 2 };
    const pairs = [
      ['6/8', '0.75'], ['5/100', '0.05'], ['2/5', '0.40'],
      ['1/8', '0.125'], ['2/100', '0.02'], ['2/20', '0.10']
    ];

    const slides = [
        {
          title: 'Introduction',
          render(container) {
            container.innerHTML = `
              <div class="intro-card">
                <div class="intro-lesson-name" style="font-size:22px;">Fractions, Decimals, and Percents Concepts:</div>
                <div class="intro-lesson-name" style="font-size:22px;">Game</div>
              </div>
            `;
          }
        },
        {
          title: 'Game 1',
          render(container, api) {
            const $ = api.$;
            container.innerHTML = `
              <div class="game-menu">
                <div class="game-menu-row">
                  <button class="game-btn level-btn ${gameState.level === 1 ? 'active' : ''}" data-level="1">Level 1</button>
                  <button class="game-btn level-btn ${gameState.level === 2 ? 'active' : ''}" data-level="2">Level 2</button>
                  <div class="game-score-box">Score: <span id="gs-score-preview">0</span></div>
                </div>
                <div class="game-menu-row">
                  <button class="game-btn" id="gs-start">Start</button>
                  <button class="game-btn" id="gs-directions">Repeat Directions</button>
                </div>
                <p class="game-directions">
                  Level 1 uses 4 cards (2 matching pairs). Level 2 uses all 12 cards (6 matching pairs).
                  Flip two cards at a time to find fractions, decimals, and their equivalents.
                </p>
              </div>
            `;
            $(container).find('.level-btn').on('click', function () {
              gameState.level = parseInt($(this).data('level'), 10);
              $(container).find('.level-btn').removeClass('active');
              $(this).addClass('active');
            });
            $(container).find('#gs-start').on('click', () => api.next());
          }
        },
        {
          title: 'Game 2',
          render(container, api) {
            const $ = api.$;
            const activePairs = gameState.level === 1 ? pairs.slice(0, 2) : pairs;
            const cards = [];
            activePairs.forEach((p, i) => { cards.push({ pair: i, val: p[0] }, { pair: i, val: p[1] }); });
            for (let i = cards.length - 1; i > 0; i--) {
              const j = Math.floor((i * 9301 + 49297) % (i + 1));
              [cards[i], cards[j]] = [cards[j], cards[i]];
            }

            const cardsHtml = cards.map((c, i) => `
              <div class="match-card" data-idx="${i}" data-pair="${c.pair}">
                <div class="match-card-inner"><div class="match-card-value">${c.val}</div></div>
              </div>
            `).join('');

            container.innerHTML = `
              <div class="game-board">
                <div class="game-board-title">Fractions, Decimals, and Percents Match Game</div>
                <div class="match-grid" style="grid-template-columns: repeat(${gameState.level === 1 ? 2 : 4}, 1fr);">${cardsHtml}</div>
                <div class="game-board-footer">
                  <button class="game-btn" id="gs-restart">Repeat Directions</button>
                  <div class="game-score-box">Score: <span id="gs-score">0</span></div>
                </div>
              </div>
            `;

            let score = 0;
            let flipped = [];
            let lock = false;

            $(container).find('.match-card').on('click', function () {
              if (lock || $(this).hasClass('flipped') || $(this).hasClass('matched')) return;
              $(this).addClass('flipped');
              flipped.push($(this));
              if (flipped.length === 2) {
                lock = true;
                const same = flipped[0].data('pair') === flipped[1].data('pair');
                setTimeout(() => {
                  if (same) {
                    flipped.forEach($c => $c.addClass('matched'));
                    score++;
                    $('#gs-score').text(score);
                  } else {
                    flipped.forEach($c => $c.removeClass('flipped'));
                  }
                  flipped = [];
                  lock = false;
                }, 700);
              }
            });
            $(container).find('#gs-restart').on('click', () => api.lesson.renderSlide());
          }
        }
    ];

    slides.forEach((slide, i) => {
      const movieFile = 'L2GS' + String(i + 1).padStart(2, '0');
      slide.render = withIntroMovie(movieFile, slide.render);
    });

    return { key: 'GS', label: 'Game or Scenario', hasSubMenu: false, slides };
  }

  // -- Section 7: Test (fully converted) -------------------------------------

  static _buildTS() {
    const strategies = ['write an equation and solve it', 'draw a picture', 'look for a pattern', 'systematically guess and check', 'act it out', 'make a table', 'work a simpler problem', 'work backwards'];

    const slides = [
        {
          title: 'Introduction',
          render(container) {
            container.innerHTML = `
              <div class="intro-card">
                <div class="intro-lesson-name" style="font-size:22px;">Fractions, Decimals, and Percent Concepts: Test Skills</div>
              </div>
            `;
          }
        },
        {
          title: '4-Step Plan',
          render(container) {
            container.innerHTML = vocabCard('blue', `① ${term('Restate', 'Restate')} the ${term('question')}.`, fourStepPlan(1));
          }
        },
        {
          title: '4-Step Plan',
          render(container) {
            container.innerHTML = vocabCard('blue', `② ${term('Organize')} the ${term('information')}.`, fourStepPlan(2));
          }
        },
        {
          title: '4-Step Plan',
          render(container) {
            const list = strategies.map(s => `<li>${s}</li>`).join('');
            container.innerHTML = vocabCard('blue',
              `③ ${term('Solve')} the ${term('problem')}.<br><span style="font-weight:700;">Strategies to try:</span><ul class="strategy-list">${list}</ul>`,
              fourStepPlan(3));
          }
        },
        {
          title: '4-Step Plan',
          render(container) {
            container.innerHTML = vocabCard('blue', '④ Check your answer.', fourStepPlan(4));
          }
        },
        {
          title: '4-Step Plan',
          render(container) {
            container.innerHTML = vocabCard('blue', 'Use these four steps whenever you solve a word problem.', fourStepPlan(4));
          }
        },
        {
          title: 'Question 1',
          render(container, api) {
            testQuestion(container, api.$, {
              prompt: `Which decimal fraction is ${term('equivalent')} to the ${term('fraction')} 1/5?`,
              choices: ['0.2', '0.25', '0.4', '0.5'],
              correctIndex: 0,
              feedbackId: 'ts07-feedback'
            });
          }
        },
        {
          title: 'Question 2',
          render(container, api) {
            testQuestion(container, api.$, {
              prompt: 'A car dealer claims that by buying a new car, Taylor will pay 25% less for gas than he pays for gas for his old car. If Taylor currently pays $1,000 a year for gas, how much will he pay for gas with the new car?',
              choices: ['$250', '$750', '$1,025', '$1,250'],
              correctIndex: 1,
              feedbackId: 'ts08-feedback'
            });
          }
        },
        {
          title: 'Question 3',
          render(container, api) {
            testQuestion(container, api.$, {
              prompt: 'Salvatore bought 2 books for a total of $20.00 before tax. Tax on his purchase was 8% of his purchase price. How much did Salvatore pay in total, including tax?',
              choices: ['$20.08', '$20.80', '$21.60', '$21.80'],
              correctIndex: 2,
              feedbackId: 'ts09-feedback'
            });
          }
        }
    ];

    slides.forEach((slide, i) => {
      const movieFile = 'L2TS' + String(i + 1).padStart(2, '0');
      slide.render = withIntroMovie(movieFile, slide.render);
    });

    return { key: 'TS', label: 'Test', slides };
  }

  // -- Section 8: Final Quiz (fully converted) -------------------------------
  // Original assets show this section titled "Final Quiz" (not "Focus
  // Question" as the FQ folder abbreviation suggests), drawing questions
  // from a bank of English/Spanish-narrated audio pairs (Flash/Lesson/FQ/EA,SA).

  static _buildFQ() {
    const quizState = { score: 0, total: 0, done: false };
    const questions = [
      { prompt: 'A pair of jeans has a discount of 25%. The original cost of the jeans is $40. What is the cost of the jeans with the discount, before taxes?', choices: ['$20', '$25', '$30', '$35'], correct: 2 },
      { prompt: 'What is the name for the shaded part of this fraction?', figure: circleModel(5, 2, '#c0392b'), choices: ['1/5', '2/6', '2/5', '3/5'], correct: 2 },
      { prompt: 'Which fraction is equivalent to 0.75?', choices: ['1/4', '3/4', '3/5', '7/5'], correct: 1 },
      { prompt: 'What is 3/10 written as a decimal?', choices: ['0.3', '3.0', '0.03', '30'], correct: 0 },
      { prompt: 'What is 40% written as a fraction in simplest form?', choices: ['4/10', '40/100', '2/5', '4/1'], correct: 2 },
      { prompt: 'Kenji scored 18 out of 20 points on his quiz. What percent did he score?', choices: ['80%', '85%', '90%', '95%'], correct: 2 },
      { prompt: 'Which decimal is equivalent to 1/8?', choices: ['0.8', '0.18', '0.125', '0.108'], correct: 2 },
      { prompt: 'A shirt costs $25. Sales tax is 8%. What is the total cost including tax?', choices: ['$25.08', '$25.80', '$27.00', '$26.00'], correct: 2 }
    ];

    function renderQuestion(container, api, idx) {
      const $ = api.$;
      const q = questions[idx];
      const letters = ['A', 'B', 'C', 'D'];
      container.innerHTML = `
        <div class="ts-question">
          <div class="quiz-header-row">
            <span class="quiz-progress">Question ${idx + 1} / ${questions.length}</span>
            <span class="quiz-score">Score: ${quizState.score}</span>
          </div>
          <div class="ts-prompt">${idx + 1}. ${q.prompt}</div>
          ${q.figure ? `<div class="vocab-figure">${q.figure}</div>` : ''}
          <div class="ts-answers">
            ${q.choices.map((c, i) => `<div class="ts-answer" data-i="${i}"><span class="ts-letter">${letters[i]}</span>${c}</div>`).join('')}
          </div>
          <div class="wedge-feedback" id="fq-feedback"></div>
        </div>
      `;
      let answered = false;
      $(container).find('.ts-answer').on('click', function () {
        if (answered) return;
        answered = true;
        const i = parseInt($(this).data('i'), 10);
        if (i === q.correct) {
          $(this).addClass('correct');
          quizState.score++;
          $('#fq-feedback').addClass('success').text('Correct!');
        } else {
          $(this).addClass('wrong');
          $(container).find(`.ts-answer[data-i="${q.correct}"]`).addClass('correct');
          $('#fq-feedback').removeClass('success').text('Not quite.');
        }
        $(container).find('.quiz-score').text(`Score: ${quizState.score}`);
        setTimeout(() => {
          if (idx + 1 < questions.length) {
            renderQuestion(container, api, idx + 1);
          } else {
            quizState.total = questions.length;
            quizState.done = true;
            api.next();
          }
        }, 1200);
      });
    }

    return {
      key: 'FQ',
      label: 'Final Quiz',
      hasSubMenu: false,
      slides: [
        {
          title: 'Introduction',
          render(container, api) {
            container.innerHTML = `
              <div class="intro-card">
                <div class="intro-lesson-name" style="font-size:26px;">Final Quiz</div>
                <div class="intro-course-name">Fractions, Decimals, Percents and Concepts</div>
                <button class="start-btn">Start Quiz</button>
              </div>
            `;
            quizState.score = 0;
            quizState.done = false;
            container.querySelector('.start-btn').addEventListener('click', () => api.next());
          }
        },
        {
          title: 'Page 1',
          render(container, api) {
            renderQuestion(container, api, 0);
          }
        },
        {
          title: 'Page 2',
          render(container) {
            const pct = quizState.total ? Math.round((quizState.score / quizState.total) * 100) : 0;
            const tier = pct >= 80 ? 'high' : pct >= 60 ? 'medium' : 'low';
            container.innerHTML = `
              <div class="quiz-results">
                <div class="results-score">${quizState.score} / ${quizState.total || questions.length}</div>
                <div class="results-label">${pct}% correct</div>
                <div class="results-bar"><div class="results-bar-fill ${tier}" style="width:${pct}%;"></div></div>
                <div class="placeholder-info">Great work finishing the Fractions, Decimals, Percents and Concepts lesson!</div>
              </div>
            `;
          }
        }
      ]
    };
  }
}
