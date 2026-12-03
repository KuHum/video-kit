// Chapter ch01: 0 s to 57 s, sentences s1..s10.
// Image-first cut: title, movie night, Bonhoeffer chain, Moody, the target, the thesis.
SCENES.push(
  { from:'s1', to:'s2', template:'title',
    p:{ text:'Preacher, Die or Quit', sub:'Humphrey Kutosi',
        at:'s1:preacher@-0.1', subAt:'s2:written@-0.2' },
    extras:[ { img:'logo', pos:'tr', w:300, at:'s1:preacher@-0.1' } ] },

  { from:'s3', to:'s5', template:'story', headline:'A Monday evening', lead:false,
    p:{ people:[ { name:'my wife', who:'woman', pose:'sit', x:1120, face:-1, at:'s3:wife@-0.3' },
                  { name:'me', who:'pastor', pose:'sit', x:900, face:-1, at:'s3:watching@-0.3' } ] },
    extras:[ { icon:'sofa', x:1010, y:760, size:170, at:'s3:evening@-0.2' },
             { icon:'tv', x:480, y:690, size:95, at:'s3:movie@-0.2' },
             { text:'Bonhoeffer', x:1580, y:350, size:64, hl:true, at:'s4:bonhoeffer@-0.2' },
             { text:'Pastor, Spy, Assassin', x:1580, y:450, size:42, at:'s4:spy@-0.1' },
             { text:'but I digress', x:1460, y:780, size:40, col:'gray', at:'s5:digress@-0.2' } ] },

  { from:'s6', to:'s6', template:'chain', headline:'The movie remembers', lead:false,
    p:{ nodes:[ { label:'Bonhoeffer', icon:'face-bonhoeffer', at:'s6:bonhoeffer@-0.2' },
                { label:'resisting Hitler', icon:'face-hitler', at:'s6:resisting@-0.2' },
                { label:'gave up his life', icon:'cross', at:'s6:life@-0.2' } ] } },

  { from:'s7', to:'s7', template:'quote', headline:'As D.L. Moody said', lead:false,
    p:{ name:'D.L. Moody', who:'elder', pose:'say', at:'s7:moody@-0.3',
        text:'I like the way I do it better than the way you don’t', textAt:'s7:like@-0.2' } },

  { from:'s8', to:'s8', template:'quote', headline:'You were wonderful, son', lead:false,
    p:{ name:'Bonhoeffer’s mother', who:'woman', pose:'say', at:'s8:mother@-0.3',
        text:'painting a target on your chest', textAt:'s8:painting@-0.3' },
    extras:[ { icon:'target', x:1440, y:590, size:52, at:'s8:target@-0.2' },
             { text:'every sentence', x:300, y:760, size:40, col:'gray', at:'s8:sentence@-0.2' } ] },

  { from:'s9', to:'s9', template:'stat', lead:false,
    p:{ big:'chest riddled with bullets', at:'s9:whether@-0.2', label:'near a pulpit', labelAt:'s9:pulpit@-0.2' },
    extras:[ { icon:'target', x:260, y:300, size:90, at:'s9:unless@-0.2' },
             { text:'for the sake of Christ', x:1480, y:790, size:40, col:'gray', at:'s9:christ@-0.2' } ] },

  { from:'s10', to:'s10', template:'title',
    p:{ text:'The Pastoral Call Is a Call to Die', at:'s10:pastoral@-0.1' } }
);
