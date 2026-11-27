// Chapter ch06: 293 s to 359 s, sentences s65..s78.
// Cover every sentence exactly once, in order. A scene = {from, to, template, headline, p:{...}}. See docs/TEMPLATES.md.
// Cut scenes only where the outline shows a scissors mark.
SCENES.push(
  // s65  For churches, this means looking for a faithful husband and a godly father.
  { from:'s65', to:'s65', template:'compare', headline:'For churches',
    lead:{pose:[['s65:churches@-0.2','stop'],['s65:husband@-0.2','front']]},
    p:{ left:{ title:'faithful husband', at:'s65:looking@-0.2', icon:'weddingrings' },
        right:{ title:'godly father', at:'s65:godly@-0.2', icon:'heart' } } },

  // s66  The single man should only appear as an outlier.
  { from:'s66', to:'s66', template:'crowd', headline:'only as an outlier',
    lead:{pose:[['s66:should@-0.2','stop'],['s66:outlier@-0.2','shrug']]},
    p:{ n:4, outlier:{ label:'the single man', at:'s66:appear@-0.2' } } },

  // s67  This is not because singleness is sinful.
  // s68  It isn’t.
  { from:'s67', to:'s68', template:'talk', headline:'not because singleness is sinful',
    lead:{pose:[['s67','think'],["s68:isn't@-0.2",'stop']]},
    p:{ bubble:{ kind:'think', at:'s67:because@-0.2', items:[ { text:'singleness', at:'s67:singleness@-0.2' },
                { text:'sinful?', at:'s67:sinful@-0.2' } ] } },
    extras:[ { icon:'xmark', x:1700, y:560, size:120, at:"s68:isn't@-0.2" } ] },

  // s69  But because the evidence Paul had in mind, the household, is in this case missing.
  { from:'s69', to:'s69', template:'focus', headline:'the evidence',
    lead:{pose:[['s69','think'],['s69:household@-0.2','point']]},
    p:{ icon:'house', at:'s69:evidence@-0.2', label:'missing', labelAt:'s69:missing@-0.2',
        cross:true, crossAt:'s69:is@-0.2' } },

  // s70  He must supply other convincing proof that he passed the bar without ever attending God’s official school ...
  { from:'s70', to:'s70', template:'list', headline:'He must supply',
    lead:{pose:[['s70','think'],['s70:passed@-0.2','point']]},
    p:{ items:[ { text:'other convincing proof', at:'s70:proof@-0.2', mark:'dot' },
                { text:'passed the bar', at:'s70:passed@-0.2', mark:'tick' },
                { text:"God's official school", at:'s70:official@-0.2', mark:'cross' } ] } },

  // s71  Most single men will struggle to pass that exam.
  { from:'s71', to:'s71', template:'stat', headline:'most single men',
    p:{ big:'will struggle', at:'s71:will@-0.2', label:'to pass that exam', labelAt:'s71:pass@-0.2' },
    },

  // s72  What about Paul and 1 Corinthians 7?
  { from:'s72', to:'s72', template:'title', p:{ text:'What about Paul and 1 Corinthians 7?' } },

  // s73  Paul was not married, and yet no pastor (married or not) would claim to level up to his faithfulness and fruitfulness.
  { from:'s73', to:'s73', template:'compare', headline:'level up to his faithfulness',
    lead:{pose:[['s73:no#1@-0.2','anx'],['s73:level@-0.2','slump']]},
    p:{ left:{ title:'no pastor', icon:'church', at:'s73:no#1@-0.2' },
        right:{ title:'Paul', icon:'quill', at:'s73:was@-0.2' } } },

  // s74  Does this nullify the expectation or preference for marriage?
  // s75  Not in any way.
  { from:'s74', to:'s75', template:'compare', headline:'Does this nullify?',
    lead:{pose:[['s74','shrug'],['s75:any@-0.2','stop']]},
    p:{ left:{ title:'the expectation', at:'s74:nullify@-0.2', stamp:'No.', stampAt:'s75:any@-0.2' },
        right:{ title:'the preference for marriage', at:'s74:preference@-0.2', icon:'weddingrings' } } },

  // s76  Paul’s singleness was a unique gift from God enabling him to wholeheartedly devote himself to the ministry ...
  { from:'s76', to:'s76', template:'focus', headline:"Paul's singleness",
    lead:{ who:'scribe', pose:[['s76','point'],['s76:wholeheartedly@-0.2','front']] },
    p:{ icon:'gift', at:'s76:unique@-0.2', label:'a unique gift from God', labelAt:'s76:from@-0.2' },
    extras:[ { icon:'church', x:1740, ground:true, size:130, at:'s76:ministry@-0.2' },
             { text:'without distractions', x:900, y:300, size:54, at:'s76:without@-0.2' } ] },

  // s77  He was indeed a sexually pure and competent manager of God’s household.
  { from:'s77', to:'s77', template:'list', headline:'He was indeed',
    lead:{ who:'scribe', pose:[['s77:pure@-0.2','point']] },
    p:{ items:[ { text:'sexually pure', at:'s77:pure@-0.2', mark:'tick' },
                { text:'competent manager', at:'s77:competent@-0.2', mark:'tick' },
                { text:"God's household", at:'s77:household@-0.2', mark:'tick' } ] } },

  // s78  But we must not ignore the fact that Paul himself wrote the qualifications that presume that the pastor ...
  { from:'s78', to:'s78', template:'scripture', headline:'Paul himself wrote',
    lead:{ who:'scribe', pose:[['s78:presume@-0.2','front']] },
    p:{ icon:'scrollopen', iconSize:145, ref:'1 Timothy 3', at:'s78:paul@-0.2',
        key:[ { text:'the husband of one wife', at:'s78:qualifications@-0.2' },
              { text:'manage his own household', at:'s78:running@-0.2' } ] } }
);
