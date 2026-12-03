// Chapter ch07: 363 s to 421 s, sentences s63..s74.
SCENES.push(
  { from:'s63', to:'s64', template:'title',
    p:{ text:'Answering the Objections', sub:'a few objections',
        at:'s63:answering@-0.2', subAt:'s64:objections@-0.2' } },

  { from:'s65', to:'s67', template:'compare', headline:'Objection 1',
    lead:{ pose:[ ['s65:submit@-0.2','shrug'], ['s66:yes@-0.2','point'], ['s67:red@-0.2','stop'] ] },
    p:{ left:{ title:'submit', icon:'shield', stamp:'Yes.', stampAt:'s66:yes@-0.2', at:'s65:submit@-0.2' },
        right:{ title:'a red line', icon:'handstop', sub:'God or men', at:'s67:red@-0.2' } } },

  { from:'s68', to:'s71', template:'compare', headline:'The frog story',
    lead:{ pose:[ ['s68:frog@-0.2','think'], ['s70:slow@-0.2','anx'] ] },
    p:{ left:{ title:'boiling water', icon:'frog', sub:'jumps out', at:'s69:boiling@-0.2' },
        right:{ title:'slow heat', icon:'flame', sub:'boils to death', at:'s70:slow@-0.2' } } },

  { from:'s72', to:'s74', template:'chain', headline:'It begins slowly', lead:false,
    p:{ nodes:[ { label:'persecution', icon:'flame', at:'s72:persecution@-0.2' },
                { label:'begins slowly', icon:'hourglass', at:'s73:slowly@-0.2' },
                { label:'dark rooms', icon:'lock', at:'s73:hiding@-0.2' },
                { label:'Rwanda', icon:'church', at:'s74:rwanda@-0.2' } ] } }
);
