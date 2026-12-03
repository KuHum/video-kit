// Chapter ch05: 231 s to 300 s, sentences s39..s51.
SCENES.push(
  { from:'s39', to:'s40', template:'story', headline:'The archbishop', lead:false,
    p:{ people:[ { name:'Kazimba Mugalu', who:'official', pose:'hold', x:1100, face:1, at:'s39:kazimba@-0.3' } ],
        bubble:{ from:0, text:'the Nathan approach', at:'s39:nathan@-0.2' } },
    extras:[ { icon:'face-kazimba', x:800, y:420, size:120, at:'s39:archbishop@-0.2' },
             { text:'unwise', x:460, y:760, size:44, col:'gray', at:'s40:unwise@-0.2' } ] },

  { from:'s41', to:'s41', template:'compare', headline:'Mocked his predecessor', lead:{ slot:'C' },
    p:{ left:{ title:'mock the memory', icon:'xmark', sub:'Kazimba', at:'s41:mock@-0.2' },
        right:{ title:'die for the truth', icon:'cross-red', sub:'Luwum', at:'s41:predecessor@-0.2' } },
    extras:[ { text:'Janani Luwum', x:1470, y:760, size:40, at:'s41:luwum@-0.2' } ] },

  { from:'s42', to:'s42', template:'story', headline:'The Nathan approach', lead:false,
    p:{ people:[ { name:'Nathan', who:'scribe', pose:'point', x:600, face:1, at:'s42:nathan@-0.2' } ],
        bubble:{ from:0, text:'You are the man', at:'s42:nathan@-0.2' } },
    extras:[ { icon:'king-throne', x:1550, y:660, size:250, at:'s42:nathan@-0.2' } ] },

  { from:'s43', to:'s44', template:'story', headline:'More alive than the living', lead:false,
    p:{ people:[ { name:'Janani Luwum', who:'elder', pose:'stop', x:800, face:1, at:'s43:luwum@-0.2' },
                  { name:'Idi Amin', who:'official', pose:'recoil', x:1250, face:-1, at:'s43:alive@-0.2' } ] },
    extras:[ { icon:'gun', x:1300, y:560, size:55, at:'s44:murderous@-0.1' },
             { icon:'face-amin', x:1600, y:330, size:95, at:'s43:alive@-0.2' } ] },

  { from:'s45', to:'s46', template:'compare', headline:'Two rivals', lead:{ slot:'C' },
    p:{ left:{ title:'self-preservation', at:'s45:self-preservation@-0.2' },
        right:{ title:'family', at:'s46:family@-0.2' } },
    extras:[ { icon:'shield', x:450, y:590, size:140, at:'s45:self-preservation@-0.2' },
             { icon:'house', x:1470, y:590, size:140, at:'s46:family@-0.2' } ] },

  { from:'s47', to:'s47', template:'title',
    p:{ text:'When Family Takes the First Place', at:'s47:family@-0.1' } },

  { from:'s48', to:'s51', template:'story', headline:'First place?', lead:false,
    p:{ place:'house', placeX:300, placeSize:180, placeAt:'s48:families@-0.2',
        people:[ { who:'man', pose:'idle', x:800, face:1, at:'s48:families@-0.2' },
                  { who:'woman', pose:'idle', x:1020, face:-1, at:'s48:families@-0.2' },
                  { who:'child', pose:'idle', x:1210, face:1, at:'s48:families@-0.2' },
                  { who:'child', pose:'idle', x:1350, face:-1, at:'s48:families@-0.2' } ] },
    extras:[ { icon:'question', x:900, y:330, size:55, at:'s51:children@-0.2' } ] }
);
