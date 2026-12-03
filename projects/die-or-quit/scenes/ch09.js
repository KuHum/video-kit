// Chapter ch09: 480 s to 546 s, sentences s86..s99.
SCENES.push(
  { from:'s86', to:'s90', template:'compare', headline:'Not every question',
    lead:{ pose:[ ['s86:decision@-0.2','shrug'], ['s87:road@-0.2','think'], ['s90:prudence@-0.2','point'] ] },
    p:{ left:{ title:'prudence', icon:'signpost', sub:'roads, schools', at:'s86:decision@-0.2' },
        right:{ title:'conviction', icon:'gavel', sub:'moral judgments', at:'s86:decision@-0.2' } } },

  { from:'s91', to:'s91', template:'chain', headline:'The rules change', lead:false,
    p:{ nodes:[ { label:'fairness', icon:'gavel', at:'s91:fairness@-0.2' },
                { label:'arbitrary arrest', icon:'lock', at:'s91:judgments@-0.2' },
                { label:'torture', icon:'chains', at:'s91:arrest@-0.2' },
                { label:'abuses', icon:'xmark', at:'s91:imprisonment@-0.2' } ] } },

  { from:'s92', to:'s94', template:'compare', headline:'Truth demands sides',
    lead:{ pose:[ ['s92:stand@-0.2','stop'], ['s94:neutrality@-0.2','point'] ] },
    p:{ left:{ title:'take a stand', icon:'cross-red', stamp:'Yes.', stampAt:'s92:stand@-0.2', at:'s92:stand@-0.2' },
        right:{ title:'neutrality', icon:'handstop', stamp:'No.', stampAt:'s93:sides@-0.2', at:'s92:stand@-0.2' } } },

  { from:'s95', to:'s98', template:'story', headline:'Flee to another city', lead:false,
    p:{ people:[ { name:'a disciple', who:'man', pose:'run+speed', x:1000, face:1, at:'s95:flee@-0.2' } ],
        place:'church', placeX:1650, placeSize:190, placeAt:'s97:city@-0.2' },
    extras:[ { text:'Jerusalem', x:380, y:760, size:44, at:'s98:jerusalem@-0.2' } ] },

  { from:'s99', to:'s99', template:'story', headline:'Paul escaped', lead:false,
    p:{ people:[ { name:'Paul', who:'scribe', pose:'idle', x:1100, face:1, at:'s99:paul@-0.2' } ] },
    extras:[ { arrow:[1280, 500, 1280, 760], at:'s99:lowered@-0.2' },
             { text:'a basket', x:1480, y:700, size:44, at:'s99:basket@-0.2' } ] }
);
