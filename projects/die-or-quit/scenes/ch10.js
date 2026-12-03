// Chapter ch10: 546 s to 599 s, sentences s100..s110.
SCENES.push(
  { from:'s100', to:'s104', template:'compare', headline:'Why he runs',
    lead:{ pose:[ ['s100:safety@-0.2','think'], ['s101:lives@-0.2','stop'], ['s104:mission@-0.2','point'] ] },
    p:{ left:{ title:'safety', icon:'shield', at:'s100:safety@-0.2' },
        right:{ title:'the mission', icon:'route', at:'s100:safety@-0.2' } },
    extras:[ { text:'not cowards', x:420, y:760, size:40, at:'s102:cowards@-0.2' },
             { text:'not silent', x:420, y:820, size:40, at:'s103:silent@-0.2' },
             { text:'continue the mission', x:1500, y:760, size:40, at:'s104:mission@-0.2' } ] },

  { from:'s105', to:'s106', template:'story', headline:'Whisper?', lead:false,
    p:{ people:[ { who:'man', pose:'say', x:850, face:1, at:'s105:question@-0.2' },
                  { who:'man', pose:'idle', x:1050, face:-1, at:'s105:question@-0.2' } ],
        },
    extras:[ { text:'...', x:980, y:300, size:60, at:'s106:whisper@-0.2' } ] },

  { from:'s107', to:'s108', template:'title',
    p:{ text:'Conclusion', sub:'Are you willing to die?',
        at:'s107:conclusion@-0.2', subAt:'s108:are@-0.2' },
    extras:[ { text:'every preacher', x:700, y:820, size:40, at:'s108:preacher@-0.2' },
             { text:'every Christian', x:1220, y:820, size:40, at:'s108:christian@-0.2' } ] },

  { from:'s109', to:'s110', template:'compare', headline:'The question',
    lead:{ pose:[ ['s109:die@-0.2','stop'], ['s110:cross@-0.2','kneel'] ] },
    p:{ left:{ title:'die', icon:'cross-red', at:'s109:die@-0.2' },
        right:{ title:'quit', icon:'xmark', at:'s109:quit@-0.2' } } }
);
