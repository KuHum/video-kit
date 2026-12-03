// Chapter ch08: 421 s to 480 s, sentences s75..s85.
SCENES.push(
  { from:'s75', to:'s76', template:'story', headline:'The tweeting General', lead:false,
    p:{ people:[ { name:'the General', who:'official', pose:'front', x:1100, face:1, at:'s75:tweeting@-0.2' } ] },
    extras:[ { icon:'phone', x:985, y:600, size:55, at:'s75:tweeting@-0.1' },
             { icon:'gun', x:1215, y:600, size:55, at:'s75:tweeting@-0.1' },
             { icon:'cap', x:1400, y:420, size:55, at:'s75:degrees@-0.2' },
             { icon:'book', x:1620, y:600, size:60, at:'s76:book@-0.2' },
             { icon:'xmark', x:1620, y:600, size:50, at:'s76:crooks@-0.2' } ] },

  { from:'s77', to:'s81', template:'compare', headline:'Objection 2',
    lead:{ pose:[ ['s77:objection@-0.2','shrug'], ['s79:real@-0.2','think'], ['s81:everybody@-0.2','point'] ] },
    p:{ left:{ title:'activism', icon:'microphone', sub:'not pastoral work', at:'s77:objection@-0.2' },
        right:{ title:'real pastoral work', icon:'church', sub:'neutral, for all', at:'s77:objection@-0.2' } } },

  { from:'s82', to:'s85', template:'story', headline:'All the prophets', lead:false,
    p:{ people:[
         { who:'elder', pose:'idle', x:260, face:1, at:'s82:prophets@-0.2' },
         { who:'elder', pose:'point', x:520, face:1, at:'s82:prophets@-0.2' },
         { who:'scribe', pose:'idle', x:780, face:1, at:'s82:prophets@-0.2' },
         { who:'elder', pose:'say', x:1040, face:1, at:'s82:prophets@-0.2' },
         { who:'scribe', pose:'point', x:1300, face:1, at:'s82:prophets@-0.2' },
         { who:'elder', pose:'say', x:1560, face:1, at:'s82:prophets@-0.2' } ] },
    extras:[ { text:'truth to power', x:960, y:300, size:44, hl:true, at:'s84:power@-0.2' } ] }
);
