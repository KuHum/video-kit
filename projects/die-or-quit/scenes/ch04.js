// Chapter ch04: 175 s to 231 s, sentences s31..s38.
SCENES.push(
  { from:'s31', to:'s32', template:'compare', headline:'Christian in name only',
    lead:{ pose:[ ['s31:name@-0.2','think'], ['s32:gospel@-0.2','point'], ['s32:contradiction@-0.2','stop'] ] },
    p:{ left:{ title:'the gospel', icon:'book', at:'s31:name@-0.2' },
        right:{ title:'a contradiction', icon:'xmark', at:'s31:enemies@-0.2' } } },

  { from:'s33', to:'s34', template:'story', headline:'Their god was their belly', lead:false,
    p:{ people:[ { name:'a man', who:'man', pose:'bow', x:900, face:1, at:'s33:god@-0.2' } ] },
    extras:[ { icon:'belly', x:1300, y:640, size:110, at:'s33:belly@-0.2' },
             { text:'their god', x:1300, y:790, size:44, hl:true, at:'s33:god@-0.2' },
             { icon:'flame', x:1480, y:600, size:90, at:'s34:destruction@-0.2' },
             { text:'their end', x:1620, y:700, size:40, col:'red', at:'s34:destruction@-0.1' } ] },

  { from:'s35', to:'s37', template:'scale', headline:'What is our motive?',
    lead:{ pose:[ ['s35:category@-0.2','think'], ['s36:motive@-0.2','point'], ['s37:pleasure@-0.2','think'] ] },
    p:{ left:{ label:'Christ', icon:'cross-red', at:'s35:category@-0.2' },
        right:{ label:'glory', icon:'crown-gold', at:'s35:category@-0.2' },
        tip:'right', tipAt:'s37:glory@+0.2' } },

  { from:'s38', to:'s38', template:'chain', headline:'Safety first', lead:false,
    p:{ nodes:[ { label:'safety', icon:'shield', at:'s38:safety@-0.2' },
                { label:'bold against sin', icon:'lion', at:'s38:bold@-0.2' },
                { label:'justifications', icon:'question', at:'s38:justifications@-0.2' },
                { label:'sword', icon:'sword', at:'s38:sword@-0.2' } ] } }
);
