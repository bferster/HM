//Vars Starts
LessonDetails = "[CourseDetails]~CourseName,Data Analysis - How Likely!~LessonName,Interpret Data~TotalSection,8[Details_Split][Section1Details]~IR~L2IR01.swf[Details_Split][Section2Details]~RW~L2RW01.swf~L2RW02.swf~L2RW03.swf~L2RW04.swf~L2RW05.swf~L2RW06.swf[Details_Split][Section3Details]~VB~L2VB01.swf~L2VB02.swf~L2VB03.swf~L2VB04.swf~L2VB05.swf~L2VB06.swf~L2VB07.swf~L2VB08.swf~L2VB09.swf~L2VB10.swf~L2VB11.swf[Details_Split][Section4Details]~IN~L2IN01.swf~L2IN02.swf~L2IN03.swf~L2IN04.swf~L2IN05.swf~L2IN06.swf~L2IN07.swf~L2IN08.swf~L2IN09.swf~L2IN10.swf~L2IN11.swf~L2IN12.swf~L2IN13.swf~L2IN14.swf~L2IN15.swf~L2IN16.swf~L2IN17.swf~L2IN18.swf~L2IN19.swf~L2IN20.swf~L2IN21.swf~L2IN22.swf~L2IN23.swf~L2IN24.swf~L2IN25.swf~L2IN26.swf~L2IN27.swf[Details_Split][Section5Details]~TI~L2TI01.swf~L2TI02.swf~L2TI03.swf~L2TI04.swf~L2TI05.swf~L2TI06.swf~L2TI07.swf~L2TI08.swf~L2TI09.swf~L2TI10.swf~L2TI11.swf~L2TI12.swf[Details_Split][Section6Details]~GS~L2GS01.swf~L2GS02.swf~L2GS03.swf[Details_Split][Section7Details]~TS~L2TS01.swf~L2TS02.swf~L2TS03.swf~L2TS04.swf~L2TS05.swf~L2TS06.swf~L2TS07.swf~L2TS08.swf~L2TS09.swf[Details_Split][Section8Details]~FQ~L2FQ01.swf~L2FQ02.swf";
//LessonDetails = "[CourseDetails]~CourseName,Data Analysis - How Likely!~LessonName,Interpret Data~TotalSection,8[Details_Split][Section1Details]~IR~L2IR01.swf[Details_Split][Section2Details]~RW~L2RW01.swf~L2RW02.swf~L2RW03.swf~L2RW04.swf~L2RW05.swf~L2RW06.swf[Details_Split][Section3Details]~VB~L2VB01.swf~L2VB02.swf~L2VB03.swf~L2VB04.swf~L2VB05.swf~L2VB06.swf~L2VB07.swf~L2VB08.swf~L2VB09.swf~L2VB10.swf~L2VB11.swf[Details_Split][Section4Details]~IN~L2IN01.swf~L2IN02.swf~L2IN03.swf~L2IN04.swf~L2IN05.swf~L2IN06.swf~L2IN07.swf~L2IN08.swf~L2IN09.swf~L2IN10.swf~L2IN11.swf~L2IN12.swf~L2IN13.swf~L2IN14.swf~L2IN15.swf~L2IN16.swf~L2IN17.swf~L2IN18.swf~L2IN19.swf~L2IN20.swf~L2IN21.swf~L2IN22.swf~L2IN23.swf~L2IN24.swf~L2IN25.swf~L2IN26.swf~L2IN27.swf[Details_Split][Section5Details]~TI~L2TI01.swf~L2TI02.swf~L2TI03.swf~L2TI04.swf~L2TI05.swf~L2TI06.swf~L2TI07.swf~L2TI08.swf~L2TI09.swf~L2TI10.swf~L2TI11.swf~L2TI12.swf[Details_Split][Section6Details]~GS~L2GS01.swf~L2GS02.swf~L2GS03.swf[Details_Split][Section7Details]~TS~L2TS01.swf~L2TS02.swf~L2TS03.swf~L2TS04.swf~L2TS05.swf~L2TS06.swf~L2TS07.swf~L2TS08.swf~L2TS09.swf[Details_Split][Section8Details]~FQ~L2FQ01.swf~L2FQ02.swf~L2FQ03.swf";
SlideSpaceDetails = "[Section1Details]~IR[Details_Split][Section2Details]~RW[Details_Split][Section3Details]~VB~5~8~11[Details_Split][Section4Details]~IN~3~5~6~7~9~11~12~16~18~22~24[Details_Split][Section5Details]~TI[Details_Split][Section6Details]~GS[Details_Split][Section7Details]~TS[Details_Split][Section8Details]~FQ";
RandomAudioDetails = "[Section1Details]~IR[Details_Split][Section2Details]~RW[Details_Split][Section3Details]~VB[Details_Split][Section4Details]~IN[Details_Split][Section5Details]~TI[Details_Split][Section6Details]~GS[Details_Split][Section7Details]~TS";
BGTextDetails = "[Section1Details]~IR~L2IR01.swf[Details_Split][Section2Details]~RW~L2RW01.swf[Details_Split][Section3Details]~VB~L2VB01.swf[Details_Split][Section4Details]~IN~L2IN01.swf[Details_Split][Section5Details]~TI~L2TI01.swf[Details_Split][Section6Details]~GS~L2GS01.swf[Details_Split][Section7Details]~TS~L2TS01.swf";
//Vars End


function doCreateSlide() {
	for (i=2; i<_global.arrSection1_Details.length; i++) {
		mcName = _global.arrSection1_Details[i].substring(0, _global.arrSection1_Details[i].length-4);
		removeMovieClip(mcName);
	}
	for (i=2; i<_global.arrSection2_Details.length; i++) {
		mcName = _global.arrSection2_Details[i].substring(0, _global.arrSection2_Details[i].length-4);
		removeMovieClip(mcName);
	}
	for (i=2; i<_global.arrSection3_Details.length; i++) {
		mcName = _global.arrSection3_Details[i].substring(0, _global.arrSection3_Details[i].length-4);
		removeMovieClip(mcName);
	}
	for (i=2; i<_global.arrSection4_Details.length; i++) {
		mcName = _global.arrSection4_Details[i].substring(0, _global.arrSection4_Details[i].length-4);
		removeMovieClip(mcName);
	}
	for (i=2; i<_global.arrSection5_Details.length; i++) {
		mcName = _global.arrSection5_Details[i].substring(0, _global.arrSection5_Details[i].length-4);
		removeMovieClip(mcName);
	}
	for (i=2; i<_global.arrSection6_Details.length; i++) {
		mcName = _global.arrSection6_Details[i].substring(0, _global.arrSection6_Details[i].length-4);
		removeMovieClip(mcName);
	}
	for (i=2; i<_global.arrSection7_Details.length; i++) {
		mcName = _global.arrSection7_Details[i].substring(0, _global.arrSection7_Details[i].length-4);
		removeMovieClip(mcName);
	}
	for (i=2; i<_global.arrSection8_Details.length; i++) {
		mcName = _global.arrSection8_Details[i].substring(0, _global.arrSection8_Details[i].length-4);
		removeMovieClip(mcName);
	}
	var flgExists:Boolean;
	flgExists = false;
	var mcName:String;
	var intSlideNum:Number;
	if (_global.sectionNumber == 1) {
		slideName = new Array();
		slideName[0] = "Introduction";
		var slideSpace:Boolean;
		mcX = 15.5;
		intSlideNum = 0;
		for (i=2; i<_global.arrSection1_Details.length; i++) {
			intSlideNum++;
			mcName = _global.arrSection1_Details[i].substring(0, _global.arrSection1_Details[i].length-4);
			duplicateMovieClip("_root.Slide_Source", mcName, intSlideNum);
			eval(mcName).SlideNum.SlideNum.text = slideName[intSlideNum-1];
			if (i == 2) {
				eval(mcName)._x = 15.5;
				eval(mcName)._y = 545.85;
			} else {
				slideSpace = false;
				for (j=2; j<_global.arrSSDSec1_Details.length; j++) {
					if (_global.arrSSDSec1_Details[j] == intSlideNum) {
						slideSpace = true;
					}
				}
				if (slideSpace) {
					mcX = mcX+18;
				} else {
					mcX = mcX+40;
				}
				eval(mcName)._x = mcX;
			}
			eval(mcName).SlideNum._visible = false;
			
		}
		_global.createSlide1 = true;
	}
	
	if (_global.sectionNumber == 2) {
		var slideSpace:Boolean;
		mcX = 15.5;
		intSlideNum = 0;
		slideName = new Array();
		slideName[0] = "Introduction";
		slideName[1] = "Page 1";
		slideName[2] = "Page 2";
		slideName[3] = "Page 3";
		slideName[4] = "Page 4";
		slideName[5] = "Page 5";
					
		intSlideNum = 0;
		for (i=2; i<_global.arrSection2_Details.length; i++) {
			intSlideNum++;	
			mcName = _global.arrSection2_Details[i].substring(0, _global.arrSection2_Details[i].length-4);
			duplicateMovieClip("_root.Slide_Source", mcName, intSlideNum);
			eval(mcName).SlideNum.SlideNum.text = slideName[intSlideNum-1];
			if (i == 2) {
				eval(mcName)._x = 15.5;
				eval(mcName)._y = 545.85;
			} else {
				slideSpace = false;
				for (j=2; j<_global.arrSSDSec2_Details.length; j++) {
					if (_global.arrSSDSec2_Details[j] == intSlideNum) {
						slideSpace = true;
					}
				}
				if (slideSpace) {
					mcX = mcX+18;
				} else {
					mcX = mcX+40;
				}
				eval(mcName)._x = mcX;
			}
			eval(mcName).SlideNum._visible = false;
			
		}
		_global.createSlide2 = true;
		
	}
	
	if (_global.sectionNumber == 3) {
		var slideSpace:Boolean;
		mcX = 15.5;
		intSlideNum = 0;
		slideName = new Array();

		slideName[0] = "Introduction";	

		slideName[1] = "Fraction";	
		
		slideName[2] = "Decimal";
		
		slideName[3] = "Decimal Point";		
		slideName[4] = "Decimal Point";
		
		slideName[5] = "Equivalent";
		
		slideName[6] = "Equivalent Fraction";		
		slideName[7] = "Equivalent Fractions";		
		
		slideName[8] = "Equivalent Decimal";
		
		slideName[9] = "Percent";		
		slideName[10] = "Percent Practice";
						

		intSlideNum = 0;
		for (i=2; i<_global.arrSection3_Details.length; i++) {
			intSlideNum++;
			mcName = _global.arrSection3_Details[i].substring(0, _global.arrSection3_Details[i].length-4);
			duplicateMovieClip("_root.Slide_Source", mcName, intSlideNum);
			eval(mcName).SlideNum.SlideNum.text = slideName[intSlideNum-1];
			if (i == 2) {
				eval(mcName)._x = 15.5;
				eval(mcName)._y = 545.85;
			} else {
				slideSpace = false;
				for (j=2; j<_global.arrSSDSec3_Details.length; j++) {
					if (_global.arrSSDSec3_Details[j] == intSlideNum) {
						slideSpace = true;
					}
				}
				if (slideSpace) {
					mcX = mcX+18;
				} else {
					mcX = mcX+40;
				}
				eval(mcName)._x = mcX;
			}
			eval(mcName).SlideNum._visible = false;

		}
		_global.createSlide3 = true;		

	}
	
	if (_global.sectionNumber == 4) {
			var slideSpace:Boolean;
			mcX = 15.5;
			intSlideNum = 0;
			slideName = new Array();
					slideName[0] = "Introduction";			
			
					slideName[1] = "Fractions";			
					slideName[2] = "Fractions";
					
					slideName[3] = "Naming Fractions";					
					slideName[4] = "Naming Fractions";
					
					slideName[5] = "Naming Fractions Practice";							
					slideName[6] = "Naming Fractions Practice";			
					
					slideName[7] = "Fractions on a Number Line";								
					slideName[8] = "Fractions on a Number Line";
					
					slideName[9] = "Equivalent Fractions";
					
					slideName[10] = "Equivalent Fractions Practice";					
					slideName[11] = "Equivalent Fractions Practice";
					
					slideName[12] = "Decimal";
					
					slideName[13] = "Naming Decimals";
					
					slideName[14] = "Tenths";					
					slideName[15] = "Tenths Practice";	
					
					slideName[16] = "Hundredths";					
					slideName[17] = "Hundredths Practice";	
					
					slideName[18] = "Decimal Practice";	
					
					slideName[19] = "Equivalent Decimals";	
					
					slideName[20] = "Finding Equivalent Decimals with a Calculator";					
					slideName[21] = "Finding Equivalent Decimals with a Calculator Practice";	
					
					slideName[22] = "Percent";					
					slideName[23] = "Percent Practice";	
					
					slideName[24] = "Equivalent Percents, Fractions, Decimal Fractions";	
					
					slideName[25] = "Percent of Whole number";	
					
					slideName[26] = "Equivalent Percents, Fractions, Decimal Fractions Practice";
					
			
			
			if (_global.splitStart==0 || _global.splitEnd==0) {
				intSlideNum = 0;
				for (i=2; i<_global.arrSection4_Details.length; i++) {
					intSlideNum++;
					mcName = _global.arrSection4_Details[i].substring(0, _global.arrSection4_Details[i].length-4);
					duplicateMovieClip("_root.Slide_Source", mcName, intSlideNum);
					eval(mcName).SlideNum.SlideNum.text = slideName[intSlideNum-1];
					if (i == 2) {
						eval(mcName)._x = 15.5;
						eval(mcName)._y = 545.85;
					} else {
						slideSpace = false;
						for (j=2; j<_global.arrSSDSec4_Details.length; j++) {
							if (_global.arrSSDSec4_Details[j] == intSlideNum) {
								slideSpace = true;
							}
						}
						if (slideSpace) {
							mcX = mcX+18;
						} else {
							mcX = mcX+40;
						}
						eval(mcName)._x = mcX;
					}
					eval(mcName).SlideNum._visible = false;
	
				}
				_global.createSlide4 = true;		
			} else {
				intSlideNum = _global.splitStart-2;
				for (i=_global.splitStart; i<=_global.splitEnd; i++) {
					intSlideNum++;
					mcName = _global.arrSection4_Details[i].substring(0, _global.arrSection4_Details[i].length-4);
					duplicateMovieClip("_root.Slide_Source", mcName, intSlideNum);
					eval(mcName).SlideNum.SlideNum.text = slideName[intSlideNum-1];	
					if (i == _global.splitStart) {
						eval(mcName)._x = 15.5;
						eval(mcName)._y = 545.85;
					} else {
						slideSpace = false;
						for (j=2; j<_global.arrSSDSec4_Details.length; j++) {
							if (_global.arrSSDSec4_Details[j] == intSlideNum) {
								slideSpace = true;
							}
						}
						if (slideSpace) {
							mcX = mcX+18;
						} else {
							mcX = mcX+40;
						}
						eval(mcName)._x = mcX;
					}
					eval(mcName).SlideNum._visible = false;
	
				}
				_global.createSlide4 = true;
			}
	}

	
	if (_global.sectionNumber == 5) {
		var slideSpace:Boolean;
		mcX = 15.5;
		intSlideNum = 0;
		slideName = new Array();
		slideName[0] = "Introduction";
		slideName[1] = "Question 1";
		slideName[2] = "Question 2";
		slideName[3] = "Question 3";
		slideName[4] = "Question 4";
		slideName[5] = "Question 5";
		slideName[6] = "Question 6";
		slideName[7] = "Question 7";
		slideName[8] = "Question 8";
		slideName[9] = "Question 9";	
		slideName[10] = "Question 10";
		slideName[11] = "Question 11";

		
		intSlideNum = 0;
		for (i=2; i<_global.arrSection5_Details.length; i++) {
			intSlideNum++;
			mcName = _global.arrSection5_Details[i].substring(0, _global.arrSection5_Details[i].length-4);
			duplicateMovieClip("_root.Slide_Source", mcName, intSlideNum);
			eval(mcName).SlideNum.SlideNum.text = slideName[intSlideNum-1];
			if (i == 2) {
				eval(mcName)._x = 15.5;
				eval(mcName)._y = 545.85;
			} else {
				slideSpace = false;
				for (j=2; j<_global.arrSSDSec5_Details.length; j++) {
					if (_global.arrSSDSec5_Details[j] == intSlideNum) {
						slideSpace = true;
					}
				}
				if (slideSpace) {
					mcX = mcX+18;
				} else {
					mcX = mcX+40;
				}
				eval(mcName)._x = mcX;
			}
			eval(mcName).SlideNum._visible = false;

		}
		_global.createSlide5 = true;
	}
	
	if (_global.sectionNumber == 6) {
		var slideSpace:Boolean;
		mcX = 15.5;
		intSlideNum = 0;
		slideName = new Array();
		slideName[0] = "Introduction";
		slideName[1] = "Game 1";
		slideName[2] = "Game 2";
		
								
		intSlideNum = 0;
		for (i=2; i<_global.arrSection6_Details.length; i++) {
			intSlideNum++;
			mcName = _global.arrSection6_Details[i].substring(0, _global.arrSection6_Details[i].length-4);
			duplicateMovieClip("_root.Slide_Source", mcName, intSlideNum);
			eval(mcName).SlideNum.SlideNum.text = slideName[intSlideNum-1];
			if (i == 2) {
				eval(mcName)._x = 15.5;
				eval(mcName)._y = 545.85;
			} else {
				slideSpace = false;
				for (j=2; j<_global.arrSSDSec6_Details.length; j++) {
					if (_global.arrSSDSec6_Details[j] == intSlideNum) {
						slideSpace = true;
					}
				}
				if (slideSpace) {
					mcX = mcX+18;
				} else {
					mcX = mcX+40;
				}
				eval(mcName)._x = mcX;
			}
			eval(mcName).SlideNum._visible = false;
			
		}
		_global.createSlide6 = true;
	}
	
	if (_global.sectionNumber == 7) {
		var slideSpace:Boolean;
		mcX = 15.5;
		intSlideNum = 0;
		slideName = new Array();
		slideName[0] = "Introduction";
		slideName[1] = "4 - Step Plan";
		slideName[2] = "4 - Step Plan";
		slideName[3] = "4 - Step Plan";
		slideName[4] = "4 - Step Plan";
		slideName[5] = "4 - Step Plan";
		slideName[6] = "Question 1";
		slideName[7] = "Question 2";
		slideName[8] = "Question 3";
		intSlideNum = 0;
		for (i=2; i<_global.arrSection7_Details.length; i++) {
			intSlideNum++;
			mcName = _global.arrSection7_Details[i].substring(0, _global.arrSection7_Details[i].length-4);
			duplicateMovieClip("_root.Slide_Source", mcName, intSlideNum);
			eval(mcName).SlideNum.SlideNum.text = slideName[intSlideNum-1];
			if (i == 2) {
				eval(mcName)._x = 15.5;
				eval(mcName)._y = 545.85;
			} else {
				slideSpace = false;
				for (j=2; j<_global.arrSSDSec7_Details.length; j++) {
					if (_global.arrSSDSec7_Details[j] == intSlideNum) {
						slideSpace = true;
					}
				}
				if (slideSpace) {
					mcX = mcX+18;
				} else {
					mcX = mcX+40;
				}
				eval(mcName)._x = mcX;
			}
			eval(mcName).SlideNum._visible = false;
			
		}
		_global.createSlide7 = true;
	}
	
	if (_global.sectionNumber == 8) {
		var slideSpace:Boolean;
		mcX = 15.5;
		intSlideNum = 0;
		slideName = new Array();
		slideName[0] = "Introduction";
		slideName[1] = "Page 1";		
		slideName[2] = "Page 2";		
		
		for (i=2; i<_global.arrSection8_Details.length; i++) {
			intSlideNum++;
			mcName = _global.arrSection8_Details[i].substring(0, _global.arrSection8_Details[i].length-4);
			duplicateMovieClip("_root.Slide_Source", mcName, intSlideNum);
			eval(mcName).SlideNum.SlideNum.text = slideName[intSlideNum-1];
			if (i == 2) {
				eval(mcName)._x = 15.5;
				eval(mcName)._y = 545.85;
			} else {
				slideSpace = false;
				for (j=2; j<_global.arrSSDSec8_Details.length; j++) {
					if (_global.arrSSDSec8_Details[j] == intSlideNum) {
						slideSpace = true;
					}
				}
				if (slideSpace) {
					mcX = mcX+18;
				} else {
					mcX = mcX+40;
				}
				eval(mcName)._x = mcX;
			}
			eval(mcName).SlideNum._visible = false;
			
		}
		_global.createSlide8 = true;
	}

}

function doPlayPreviousMovie() {
	_root.doStopSpanishAudio();
	_global.Play = true;
	_global.Pause = false;
	_global.CompClick = "";
	_global.quizSection = false;
	_global.needMoreBackURL = "";
	_global.slideNumber--;
	_root.animation_mc.unloadMovie();
	_root.glossary.keyterms.mouse_down._x = _root.glossary.keyterms.x_pos;
	_root.glossary.keyterms.mouse_down._y = _root.glossary.keyterms.y_pos;
	_root.glossary._visible = false;
	_root.calculator._visible = false;
	_root.m_c._visible = false;
	_root.popup.gotoAndStop(1);
	_root.next_mc.gotoAndStop("inactive");
	_root.replay_mc.gotoAndStop("inactive");
	if (_global.sectionNumber == 1) {
		if (_global.slideNumber<2) {
			_global.sectionNumber = 1;
			_global.slideNumber = 2;
		}
		_global.playSwfFileName = _global.tempURL+"/IR/"+_global.arrSection1_Details[_global.slideNumber];
		_root.loadSWFMovie();
	}
	if (_global.sectionNumber == 2) {
		if (_global.slideNumber<2) {
			_global.sectionNumber = 1;
			_global.slideNumber = _global.arrSection1_Details.length-1;
			_global.playSwfFileName = _global.tempURL+"/IR/"+_global.arrSection1_Details[_global.slideNumber];
			_root.doCreateSlide();
			_root.doPutBackAndFinished();
			_root.loadSWFMovie();
		} else {
			_global.playSwfFileName = _global.tempURL+"/RW/"+_global.arrSection2_Details[_global.slideNumber];
			_root.doPutBackAndFinished();
			_root.loadSWFMovie();
		}
	}
	if (_global.sectionNumber == 3) {
		if (_global.slideNumber<2) {
			_global.sectionNumber = 2;
			_global.slideNumber = _global.arrSection2_Details.length-1;
			_global.playSwfFileName = _global.tempURL+"/RW/"+_global.arrSection2_Details[_global.slideNumber];
			_root.doCreateSlide();
			_root.doPutBackAndFinished();
			_root.loadSWFMovie();
		} else {
			_global.playSwfFileName = _global.tempURL+"/VB/"+_global.arrSection3_Details[_global.slideNumber];
			_root.doPutBackAndFinished();
			_root.loadSWFMovie();
		}
	}
	/*if (_global.sectionNumber == 4) {
			if (_global.slideNumber+1==9) {
			_global.splitStart = 2;
			_global.splitEnd = 8;*/
			
			if (_global.sectionNumber == 4) {
				if (_global.slideNumber+1==15) {
				_global.splitStart = 2;
				_global.splitEnd = 14;
			
			_global.playSwfFileName = _global.tempURL+"/IN/"+_global.arrSection4_Details[_global.slideNumber];
			_root.doCreateSlide();
			_root.doPutBackAndFinished();
			_root.loadSWFMovie();			
			
		}	
		if (_global.slideNumber<2) {
			_global.sectionNumber = 3;
			_global.slideNumber = _global.arrSection3_Details.length-1;
			_global.playSwfFileName = _global.tempURL+"/VB/"+_global.arrSection3_Details[_global.slideNumber];
			_root.doCreateSlide();
			_root.doPutBackAndFinished();
			_root.loadSWFMovie();
		} else {
			_global.playSwfFileName = _global.tempURL+"/IN/"+_global.arrSection4_Details[_global.slideNumber];
			_root.doPutBackAndFinished();
			_root.loadSWFMovie();
		}
	}
	if (_global.sectionNumber == 5) {
		if (_global.slideNumber<2) {
			_global.sectionNumber = 4;
			_global.slideNumber = _global.arrSection4_Details.length-1;
			_global.playSwfFileName = _global.tempURL+"/IN/"+_global.arrSection4_Details[_global.slideNumber];
			
			/*_global.splitStart = 9;
			_global.splitEnd = 16;*/
			
			_global.splitStart = 15;
			_global.splitEnd = 28;	
			
			_root.doCreateSlide();
			_root.doPutBackAndFinished();
			_root.loadSWFMovie();
		} else {
			_global.playSwfFileName = _global.tempURL+"/TI/"+_global.arrSection5_Details[_global.slideNumber];
			_root.doPutBackAndFinished();
			_root.loadSWFMovie();
		}
	}
	if (_global.sectionNumber == 6) {
		if (_global.slideNumber<2) {
			_global.sectionNumber = 5;
			_global.slideNumber = _global.arrSection5_Details.length-1;
			_global.playSwfFileName = _global.tempURL+"/TI/"+_global.arrSection5_Details[_global.slideNumber];
			_root.doCreateSlide();
			_root.doPutBackAndFinished();
			_root.loadSWFMovie();
		} else {
			_global.playSwfFileName = _global.tempURL+"/GS/"+_global.arrSection6_Details[_global.slideNumber];
			_root.doPutBackAndFinished();
			_root.loadSWFMovie();
		}
	}
	if (_global.sectionNumber == 7) {
		if (_global.slideNumber<2) {
			_global.sectionNumber = 6;
			_global.slideNumber = _global.arrSection6_Details.length-1;
			_global.playSwfFileName = _global.tempURL+"/GS/"+_global.arrSection6_Details[_global.slideNumber];
			_root.doCreateSlide();
			_root.doPutBackAndFinished();
			_root.loadSWFMovie();
		} else {
			_global.playSwfFileName = _global.tempURL+"/TS/"+_global.arrSection7_Details[_global.slideNumber];
			_root.doPutBackAndFinished();
			_root.loadSWFMovie();
		}
	}
	if (_global.sectionNumber == 8) {
		if (_global.slideNumber<2) {
			_global.sectionNumber = 7;
			_global.slideNumber = _global.arrSection7_Details.length-1;
			_global.playSwfFileName = _global.tempURL+"/TS/"+_global.arrSection7_Details[_global.slideNumber];
			_root.doCreateSlide();
			_root.doPutBackAndFinished();
			_root.loadSWFMovie();
		} else {
			_global.playSwfFileName = _global.tempURL+"/FQ/"+_global.arrSection8_Details[_global.slideNumber];
			_root.doPutBackAndFinished();
			_root.loadSWFMovie();
		}
	}
}
function doPlayNextMovie() {
	_root.doStopSpanishAudio();
	_global.Play = true;
	_global.Pause = false;
	_global.CompClick = "";
	_global.quizSection = false;
	_global.needMoreBackURL = "";
	_global.slideNumber++;
	_root.animation_mc.unloadMovie();
	_root.glossary.keyterms.mouse_down._x = _root.glossary.keyterms.x_pos;
	_root.glossary.keyterms.mouse_down._y = _root.glossary.keyterms.y_pos;
	_root.glossary._visible = false;
	_root.calculator._visible = false;
	_root.m_c._visible = false;
	_root.popup.gotoAndStop(1);
	_root.next.gotoAndStop("inactive");
	_root.replay.gotoAndStop("inactive");
	if (_global.sectionNumber == 1) {
		if (_global.slideNumber>_global.arrSection1_Details.length-1) {
			_global.sectionNumber = 2;
			_global.slideNumber = 2;
			_global.playSwfFileName = _global.tempURL+"/RW/"+_global.arrSection2_Details[_global.slideNumber];
			_root.doCreateSlide();
			_root.doPutBackAndFinished();
			_root.loadSWFMovie();
		} else {
			_global.playSwfFileName = _global.tempURL+"/IR/"+_global.arrSection1_Details[_global.slideNumber];
			_root.doPutBackAndFinished();
			_root.loadSWFMovie();
		}
	}
	if (_global.sectionNumber == 2) {
		if (_global.slideNumber>_global.arrSection2_Details.length-1) {
			_global.sectionNumber = 3;
			_global.slideNumber = 2;
			_global.playSwfFileName = _global.tempURL+"/VB/"+_global.arrSection3_Details[_global.slideNumber];
			_root.doCreateSlide();
			_root.doPutBackAndFinished();
			_root.loadSWFMovie();
		} else {
			_global.playSwfFileName = _global.tempURL+"/RW/"+_global.arrSection2_Details[_global.slideNumber];
			_root.doPutBackAndFinished();
			_root.loadSWFMovie();
		}
	}
	if (_global.sectionNumber == 3) {
		if (_global.slideNumber>_global.arrSection3_Details.length-1) {
			_global.sectionNumber = 4;
			_global.slideNumber = 2;
			_global.playSwfFileName = _global.tempURL+"/IN/"+_global.arrSection4_Details[_global.slideNumber];
			
			/*_global.splitStart = 2;
			_global.splitEnd = 8;	*/
			
			_global.splitStart = 2;
			_global.splitEnd = 14;	
			
			_root.doCreateSlide();
			_root.doPutBackAndFinished();
			_root.loadSWFMovie();
		} else {
			_global.playSwfFileName = _global.tempURL+"/VB/"+_global.arrSection3_Details[_global.slideNumber];
			_root.doPutBackAndFinished();
			_root.loadSWFMovie();
		}
	}
	if (_global.sectionNumber == 4) {
		/*if (_global.slideNumber-1==8) {
			_global.splitStart = 9;
			_global.splitEnd = 16;*/
			
			if (_global.slideNumber-1==14) {
				_global.splitStart = 15;
				_global.splitEnd = 28;
			
			_global.playSwfFileName = _global.tempURL+"/IN/"+_global.arrSection4_Details[_global.slideNumber];
			_root.doCreateSlide();
			_root.doPutBackAndFinished();
			_root.loadSWFMovie();			
			
		}	
		if (_global.slideNumber>_global.arrSection4_Details.length-1) {
			_global.sectionNumber = 5;
			_global.slideNumber = 2;
			_global.playSwfFileName = _global.tempURL+"/TI/"+_global.arrSection5_Details[_global.slideNumber];
			_root.doCreateSlide();
			_root.doPutBackAndFinished();
			_root.loadSWFMovie();
		} else {
			_global.playSwfFileName = _global.tempURL+"/IN/"+_global.arrSection4_Details[_global.slideNumber];
			_root.doPutBackAndFinished();
			_root.loadSWFMovie();
		}
	}
	if (_global.sectionNumber == 5) {
		if (_global.slideNumber>_global.arrSection5_Details.length-1) {
			_global.sectionNumber = 6;
			_global.slideNumber = 2;
			_global.playSwfFileName = _global.tempURL+"/GS/"+_global.arrSection6_Details[_global.slideNumber];
			_root.doCreateSlide();
			_root.doPutBackAndFinished();
			_root.loadSWFMovie();
		} else {
			_global.playSwfFileName = _global.tempURL+"/TI/"+_global.arrSection5_Details[_global.slideNumber];
			_root.doPutBackAndFinished();
			_root.loadSWFMovie();
		}
	}
	if (_global.sectionNumber == 6) {
		if (_global.slideNumber>_global.arrSection6_Details.length-1) {
			_global.sectionNumber = 7;
			_global.slideNumber = 2;
			_global.playSwfFileName = _global.tempURL+"/TS/"+_global.arrSection7_Details[_global.slideNumber];
			_root.doCreateSlide();
			_root.doPutBackAndFinished();
			_root.loadSWFMovie();
		} else {
			_global.playSwfFileName = _global.tempURL+"/GS/"+_global.arrSection6_Details[_global.slideNumber];
			_root.doPutBackAndFinished();
			_root.loadSWFMovie();
		}
	}
	if (_global.sectionNumber == 7) {
		if (_global.slideNumber>_global.arrSection7_Details.length-1) {
			_global.sectionNumber = 8;
			_global.slideNumber = 2;
			_global.playSwfFileName = _global.tempURL+"/FQ/"+_global.arrSection8_Details[_global.slideNumber];
			_root.doCreateSlide();
			_root.doPutBackAndFinished();
			_root.loadSWFMovie();
		} else {
			_global.playSwfFileName = _global.tempURL+"/TS/"+_global.arrSection7_Details[_global.slideNumber];
			_root.doPutBackAndFinished();
			_root.loadSWFMovie();
		}
	}
	if (_global.sectionNumber == 8) {
		if (_global.slideNumber>_global.arrSection8_Details.length-1) {
			_global.sectionNumber = 8;
			_global.slideNumber = _global.arrSection8_Details.length-1;
		}
		_global.playSwfFileName = _global.tempURL+"/FQ/"+_global.arrSection8_Details[_global.slideNumber];
		_root.doPutBackAndFinished();
		_root.loadSWFMovie();
	}
}

function doCheckSpanishAudio() {
	if (_root.dtfSPANISH.text.toUpperCase() == "ON") {
		if(_global.spanSound!=true) {
			if (_global.sectionNumber == 2 || _global.sectionNumber == 3 || _global.sectionNumber == 4 || _global.sectionNumber == 5 || _global.sectionNumber == 6 || _global.sectionNumber == 7) {
				if (_global.playSwfFileName != _global.tempURL+"/RW/L2RW01.swf" && _global.playSwfFileName != _global.tempURL+"/VB/L2VB01.swf" && _global.playSwfFileName != _global.tempURL+"/IN/L2IN01.swf" && _global.playSwfFileName != _global.tempURL+"/GS/L2GS01.swf" && _global.playSwfFileName != _global.tempURL+"/GS/L2GS03.swf" && _global.playSwfFileName != _global.tempURL+"/TI/L2TI01.swf" && _global.playSwfFileName != _global.tempURL+"/TS/L2TS01.swf") {
					_root.SA._visible=true;
					_root.EA._visible=true;
					_root.SA._alpha=100;
					_root.EA._alpha=100;
				} else {
					_root.SA._visible=false;
					_root.EA._visible=false;
					_root.SA._alpha=0;
					_root.EA._alpha=0;			
				}
			} else {
				_root.SA._visible = false;
				_root.EA._visible = false;
				_root.SA._alpha = 0;
				_root.EA._alpha = 0;
			}
		}
	} else {
		_root.SA._visible=false;
		_root.EA._visible=false;
		_root.SA._alpha=0;
		_root.EA._alpha=0;	
	}

}