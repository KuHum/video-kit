// Chapter ch02: 62 s to 113 s, sentences s14..s27.
// Cover every sentence exactly once, in order. A scene = {from, to, template, headline, p:{...}}. See docs/TEMPLATES.md.
// Cut scenes only where the outline shows a scissors mark.
SCENES.push(
  // s14  Let’s get straight to the matter.
  // s15  Your single pastor is probably a problem.
  { from:'s14', to:'s15', template:'stat', headline:'straight to the matter',
    p:{ big:'probably a problem', at:'s15:probably@-0.2', label:'your single pastor', labelAt:'s15:single@-0.2' } },

  // s16  Not automatically.
  // s17  Not always.
  // s18  But probably.
  { from:'s16', to:'s18', template:'list', headline:'Not automatically',
    lead:{pose:[['s16@+0.2','shrug'],['s18:probably@-0.2','point']]},
    p:{ items:[ { text:'automatically', at:'s16:automatically@-0.2', mark:'cross' },
                { text:'always', at:'s17:always@-0.2', mark:'cross' },
                { text:'but probably', at:'s18:probably@-0.2', mark:'tick', hl:true } ] } },

  // s19  And that “probably” is what I’m here to talk about today.
  { from:'s19', to:'s19', template:'talk', headline:"what I'm here to talk about",
    lead:{pose:[['s19','say'],['s19:here@-0.1','point']]},
    p:{ bubble:{ kind:'say', at:'s19:that@-0.2', items:[{ text:'“probably”', at:'s19:probably@-0.2' }] } } },

  // s20  Want to know why?
  // s21  Because marriage for pastors ... is now treated like a non-issue ...
  // s22  But that is a mistake.
  { from:'s20', to:'s22', template:'scale', headline:'treated like a non-issue',
    lead:{pose:[['s20','shrug'],['s21:comments@-0.2','think'],['s22:that@-0.2','point']]},
    p:{ left:{ label:'marriage', icon:'weddingrings', at:'s21:marriage@-0.2' },
        right:{ label:'a non-issue', icon:'xmark', at:'s21:non-issue@-0.2' },
        tip:'right', tipAt:'s21:obsession@-0.2' },
    extras:[{ text:'a mistake', x:960, y:290, size:76, col:'red', at:'s22:mistake@-0.25' }] },

  // s23  In this article, I’m not asking whether a single man can be spiritually mature or fruitful.
  // s24  Nor whether he can serve the church.
  { from:'s23', to:'s24', template:'list', headline:'not asking',
    lead:{pose:[['s23:article@-0.2','think'],['s24:serve@-0.2','point']]},
    p:{ items:[ { text:'spiritually mature', at:'s23:spiritually@-0.2', mark:'cross' },
                { text:'fruitful', at:'s23:fruitful@-0.2', mark:'cross' },
                { text:'serve the church', at:'s24:serve@-0.2', mark:'cross' } ] } },

  // s25  I’m asking: Whom did the apostles expect when they described the kind of man fit to pastor?
  { from:'s25', to:'s25', template:'story', headline:'the kind of man fit to pastor',
    lead:{slot:'L', pose:[['s25:asking@-0.2','think']]},
    p:{ people:[{ name:'the apostles', who:'scribe', pose:'say', x:1580, at:'s25:apostles@-0.3' }],
        bubble:{ from:0, text:'fit to pastor', at:'s25:described@-0.2' } },
    extras:[{ icon:'question', x:520, y:330, size:64, col:'red', at:'s25:expect@-0.2' }] },

  // s26  My point is that they expected a married man with a household.
  { from:'s26', to:'s26', template:'focus', headline:'they expected',
    lead:{pose:[['s26:expected@-0.2','point']]},
    p:{ icon:'house', at:'s26:expected@-0.2', label:'a married man with a household', labelAt:'s26:household@-0.2' } },

  // s27  So when a single man shows up, your church should reach for their glasses and squint a lot harder ...
  { from:'s27', to:'s27', template:'chain', headline:'your church',
    p:{ nodes:[ { label:'a single man', at:'s27:single@-0.2' },
                { label:'reach for their glasses', icon:'glasses', at:'s27:glasses@-0.2' },
                { label:'make sure he qualifies', icon:'tick', at:'s27:make@-0.2' } ] } }
);
