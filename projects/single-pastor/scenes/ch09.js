// Chapter ch09: 490 s to 544 s, sentences s102..s111.
// Cover every sentence exactly once, in order. A scene = {from, to, template, headline, p:{...}}. See docs/TEMPLATES.md.
// Cut scenes only where the outline shows a scissors mark.
SCENES.push(
  // s102  A pastor who is single and burning is a ticking time bomb.
  { from:'s102', to:'s102', template:'focus', headline:'Ticking time bomb',
    lead:{ pose:[['s102:burning','anx'],['s102:bomb','stop']] },
    p:{ icon:'bomb', at:'s102:single@-0.2', label:'ticking time bomb', labelAt:'s102:ticking@-0.2' },
    extras:[ { icon:'flame', x:950, y:420, size:62, at:'s102:burning@-0.3' } ] },

  // s103  It may already be exploding behind your backs.
  { from:'s103', to:'s103', template:'story', headline:'Already exploding',
    p:{ place:'church', placeX:260, placeSize:200,
        people:[ { who:'man', pose:'idle', x:900, face:-1, at:'s103:it@-0.2' },
                 { who:'woman', pose:'idle', x:1180, face:-1, at:'s103:already@-0.1' } ] },
    extras:[ { icon:'flame', x:1560, y:560, size:105, at:'s103:exploding@-0.3' },
             { text:'behind your backs', x:1500, y:800, size:46, at:'s103:behind@-0.2' } ] },

  // s104  Deactivate the threat and send in the bomb squad, specifically, a hot woman for him to marry.
  { from:'s104', to:'s104', template:'chain', headline:'Send in the bomb squad',
    p:{ nodes:[ { label:'deactivate the threat', at:'s104:deactivate@-0.1' },
                { label:'the bomb squad', icon:'bomb', at:'s104:bomb@-0.2' },
                { label:'a woman to marry', icon:'weddingrings', at:'s104:woman@-0.2' } ] } },

  // s105  Until then, he is unfit for pastoral ministry.
  { from:'s105', to:'s105', template:'stat', headline:'Until then',
    lead:{ slot:'L', pose:[['s105','slump']] },
    p:{ big:'unfit', at:'s105:unfit@-0.2', label:'for pastoral ministry', labelAt:'s105:pastoral@-0.2' } },

  // s106  On the other hand, a man endowed with the gift of contented singlehood is an asset in the ministry.
  { from:'s106', to:'s106', template:'compare', headline:'contented singlehood',
    lead:{ pose:[['s106','think'],['s106:asset','point']] },
    p:{ left:{ title:'a time bomb', icon:'bomb', at:'s106:hand@-0.1', col:'red' },
        right:{ title:'an asset', icon:'gift', at:'s106:gift@-0.2', col:'blue' } } },

  // s107  He can go to places and minister under circumstances where married men ... will dread to tread.
  { from:'s107', to:'s107', template:'compare', headline:'He can go',
    lead:{ pose:[['s107:places','point'],['s107:earthly','anx'],['s107:dread','shrug']] },
    p:{ left:{ title:'places', at:'s107:places@-0.2', sub:'to minister', icon:'door' },
        right:{ title:'married men', at:'s107:married@-0.2', sub:'earthly responsibilities', icon:'house' } },
    extras:[ { text:'dread to tread', x:960, y:250, size:52, hl:true, at:'s107:dread@-0.3' } ] },

  // s108  Only such a man should be entrusted with the pastorate.
  { from:'s108', to:'s108', template:'focus', headline:'Only such a man',
    lead:{ pose:[['s108:entrusted','point']] },
    p:{ icon:'crook', at:'s108:only@-0.1', label:'the pastorate', labelAt:'s108:pastorate@-0.2' } },

  // s109  But even then, the church should exercise careful judgement because most single men ... aren’t really gifted.
  { from:'s109', to:'s109', template:'crowd', headline:'Most single men',
    p:{ n:4, outlier:{ label:'an outlier', at:'s109:really@-0.3' } },
    extras:[ { text:'careful judgement', x:740, y:265, size:50, hl:true, at:'s109:judgement@-0.3' } ] },

  // s110  At best, they are struggling with their sexual appetites.
  { from:'s110', to:'s110', template:'focus', headline:'At best',
    lead:{ pose:[['s110','anx'],['s110:appetites','slump']] },
    p:{ icon:'flame', at:'s110:they@-0.2', label:'struggling', labelAt:'s110:struggling@-0.2' },
    extras:[ { text:'sexual appetites', x:940, y:300, size:48, at:'s110:sexual@-0.3' } ] },

  // s111  And at worst, hell has broken loose and they are doing the darkest things in secret.
  { from:'s111', to:'s111', template:'chain', headline:'At worst',
    p:{ nodes:[ { label:'hell broken loose', icon:'flame', at:'s111:hell@-0.3' },
                { label:'the darkest things', at:'s111:darkest@-0.3' },
                { label:'in secret', at:'s111:secret@-0.3' } ] } }
);
