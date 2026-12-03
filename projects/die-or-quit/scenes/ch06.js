// Chapter ch06: 300 s to 363 s, sentences s52..s62.
SCENES.push(
  { from:'s52', to:'s53', template:'story', headline:'Bunyan’s prison', lead:false,
    p:{ people:[ { name:'John Bunyan', who:'scribe', pose:'idle', x:1100, face:-1, at:'s52:bunyan@-0.2' } ] },
    extras:[ { icon:'chains', x:1100, y:700, size:85, at:'s52:bunyan@-0.1' },
             { icon:'face-bunyan', x:1480, y:330, size:95, at:'s52:bunyan@-0.2' },
             { icon:'scrolltext', x:1520, y:650, size:80, at:'s53:grace@-0.2' },
             { text:'Grace Abounding', x:1520, y:790, size:40, at:'s53:grace@-0.1' } ] },

  { from:'s54', to:'s55', template:'quote', headline:'My poor blind child', lead:false,
    p:{ name:'John Bunyan', who:'scribe', pose:'say', at:'s54:separated@-0.2',
        text:'the flesh torn from my bones', textAt:'s54:flesh@-0.2' },
    extras:[ { icon:'heart-crack', x:1600, y:620, size:90, at:'s54:blind@-0.2' },
             { text:'my blind child', x:300, y:760, size:42, at:'s54:blind@-0.2' } ] },

  { from:'s56', to:'s56', template:'scale', headline:'Who carries the worry?',
    lead:{ pose:[ ['s56:god@-0.2','kneel-pray'] ] },
    p:{ left:{ label:'my family', at:'s56:family@-0.2' },
        right:{ label:'God', at:'s56:god@-0.2' },
        tip:'right', tipAt:'s56:god@+0.2' } },

  { from:'s57', to:'s59', template:'quote', headline:'Bunyan concluded', lead:false,
    p:{ name:'John Bunyan', who:'scribe', pose:'say', at:'s57:bunyan@-0.2',
        text:'God in charge of my worries', textAt:'s58:charge@-0.2' },
    extras:[ { icon:'xmark', x:300, y:680, size:50, at:'s59:faith@-0.2' },
             { text:'my faith was false', x:300, y:770, size:42, col:'red', at:'s59:faith@-0.1' } ] },

  { from:'s60', to:'s62', template:'verdict', headline:'Friend',
    p:{ text:'Love Christ more', at:'s61:trust@-0.2', pose:'give',
        family:true, familyAt:'s61:trust@-0.2',
        labels:[ { text:'a better father dead than alive', x:620, at:'s60:father@-0.2' },
                 { text:'than your family', x:1280, at:'s62:love@-0.2' } ] } }
);
