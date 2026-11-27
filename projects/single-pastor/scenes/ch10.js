// Chapter ch10: 544 s to 608 s, sentences s112..s124.
// Cover every sentence exactly once, in order. A scene = {from, to, template, headline, p:{...}}. See docs/TEMPLATES.md.
// Cut scenes only where the outline shows a scissors mark.
SCENES.push(
  // s112 - Section heading read aloud.
  { from:'s112', to:'s112', template:'title',
    p:{ text:'Are We Slapping the Singles Too Much?' } },

  // s113-s115 - No. Not at all. We are only being real and biblical.
  { from:'s113', to:'s115', template:'compare', headline:'No. Not at all.',
    lead:{ slot:'C', pose:[['s113','shrug'],['s115:real','point']] },
    p:{ left:{ title:'slapping the singles', sub:'too much', at:'s113', stamp:'No.', stampAt:'s113', col:'red' },
        right:{ title:'real and biblical', at:'s115:real', icon:'scrollopen' } } },

  // s116 - Single men in the pastorate: higher risk of reproach to Christ.
  { from:'s116', to:'s116', template:'chain', headline:'A higher risk',
    p:{ nodes:[ { label:'single men', at:'s116:single', icon:'church' },
                { label:'higher risk', at:'s116:higher', icon:'question' },
                { label:'reproach to Christ', at:'s116:reproach', icon:'xmark' } ] } },

  // s117 - Paul foresaw the danger with young, unmarried widows.
  { from:'s117', to:'s117', template:'list', headline:'The danger Paul foresaw',
    lead:{ slot:'L', pose:[['s117:danger','think'],['s117:easily','anx']] },
    p:{ items:[ { text:'unmarried widows', icon:'people', at:'s117:unmarried' },
                { text:'without managing a home', at:'s117:without' },
                { text:'idleness', at:'s117:idleness', mark:'cross' },
                { text:'gossiping', at:'s117:gossiping', mark:'cross' } ] } },

  // s118 - Because of this, Paul instructs them to:
  { from:'s118', to:'s118', template:'talk', headline:'Because of this',
    lead:{ who:'scribe', pose:[['s118','say'],['s118:instructs','point']] },
    p:{ bubble:{ kind:'say', at:'s118', items:[ { icon:'scroll', at:'s118:instructs@-0.1' } ] } } },

  // s119 - Marry, bear children, manage households, no occasion for slander.
  { from:'s119', to:'s119', template:'scripture',
    lead:{ pose:[['s119:give','front']] },
    p:{ icon:'scrollopen', iconSize:145, ref:'1 Timothy 5:13-14', at:'s119',
        key:[ { text:'Marry, bear children', at:'s119:bear' },
              { text:'manage [your] households', at:'s119:manage' },
              { text:'no occasion for slander', at:'s119:no' } ] },
    extras:[ { icon:'shield', x:1705, y:950, size:56, at:'s119:slander' } ] },

  // s120-s121 - Written for young widows; the principle holds for single men.
  { from:'s120', to:'s121', template:'compare', headline:'Written for widows',
    lead:{ slot:'C', pose:[['s120','think'],['s121:principle','point']] },
    p:{ left:{ title:'young widows', sub:'the instruction', at:'s120:young' },
        right:{ title:'single men', sub:'the principle', at:'s121:principle', stamp:'Yes.', stampAt:'s121:holds' } } },

  // s122 - Marriage offered distinct advantages to overcome temptation.
  { from:'s122', to:'s122', template:'focus', headline:'Distinct advantages',
    lead:{ slot:'L', pose:[['s122:understood','think'],['s122:overcome','point']] },
    p:{ icon:'weddingrings', at:'s122:marriage', label:'marriage', labelAt:'s122:marriage' } },

  // s123 - He valued contented singlehood, yet extends the instruction.
  { from:'s123', to:'s123', template:'compare', headline:'He extends it anyway',
    lead:{ slot:'C', pose:[['s123:valued','think'],['s123:everyone','point']] },
    p:{ left:{ title:'contented singlehood', sub:'highly valued', at:'s123:contented', icon:'gift' },
        right:{ title:'the instruction', sub:'to everyone', at:'s123:extends', icon:'scroll' } } },

  // s124 - Each man his own wife, each woman her own husband.
  { from:'s124', to:'s124', template:'scripture',
    p:{ icon:'scrollopen', iconSize:145, ref:'1 Corinthians 7:2', at:'s124',
        key:[ { text:'each man should have his own wife', at:'s124:each' },
              { text:'each woman her own husband', at:'s124:woman' } ] } }
);
