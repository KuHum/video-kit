// Chapter ch03: 110 s to 175 s, sentences s19..s30.
SCENES.push(
  { from:'s19', to:'s20', template:'compare', headline:'A safe distance',
    lead:{ pose:[ ['s19:love@-0.2','point'], ['s20:courage@-0.2','think'] ] },
    p:{ left:{ title:'love him more', icon:'heart', at:'s19:love@-0.2' },
        right:{ title:'a safe distance', icon:'glasses', sub:'courage from afar', at:'s19:failed@-0.2' } } },

  { from:'s21', to:'s22', template:'compare', headline:'Mr. Talkative', lead:false,
    p:{ left:{ title:'the lips', at:'s21:talkative@-0.2' },
        right:{ title:'the document', at:'s21:reformed@-0.2' } },
    extras:[ { icon:'lips', x:450, y:590, size:130, at:'s21:talkative@-0.2' },
             { icon:'scrolltext', x:1470, y:590, size:120, at:'s21:reformed@-0.2' },
             { text:'solas, five points, confessions', x:1470, y:780, size:36, at:'s22:confessions@-0.2' } ] },

  { from:'s23', to:'s23', template:'focus', lead:{ pose:[ ['s23:common@-0.2','arms-crossed'] ] },
    p:{ icon:'house', at:'s23:comfortable@-0.2', label:'common lives', labelAt:'s23:seep@-0.2',
        cross:true, crossAt:'s23:common@-0.1' } },

  { from:'s24', to:'s24', template:'title',
    p:{ text:'2 Common Ways We Evade the Cost', at:'s24:common@-0.1' } },

  { from:'s25', to:'s26', template:'talk', headline:'Evaded in our circles',
    lead:{ pose:[ ['s25:call@-0.2','think'], ['s26:two@-0.2','point'] ] },
    p:{ bubble:{ kind:'think', at:'s25:call@-0.3', items:[
         { icon:'cross', text:'the call to die', at:'s25:call@-0.2' },
         { text:'two ways', at:'s26:two@-0.2' } ] } } },

  { from:'s27', to:'s28', template:'focus', headline:'When the Preacher Serves His Belly',
    lead:{ pose:[ ['s27:preacher@-0.2','point'], ['s28:price@-0.2','shrug'] ] },
    p:{ icon:'belly', at:'s27:belly@-0.2', label:'serves his belly', labelAt:'s27:belly@-0.1' },
    extras:[ { icon:'coins', x:800, y:720, size:66, at:'s28:price@-0.2' },
             { text:'a price', x:800, y:820, size:40, at:'s28:price@-0.1' },
             { icon:'coins', x:1600, y:720, size:66, at:'s28:money@-0.2' },
             { text:'money', x:1600, y:820, size:40, at:'s28:money@-0.1' } ] },

  { from:'s29', to:'s30', template:'chain', headline:'Even to our own camp', lead:false,
    p:{ nodes:[ { label:'the cancer', icon:'bug', at:'s29:cancer@-0.2' },
                { label:'our own camp', icon:'church', at:'s29:camp@-0.2' },
                { label:'their theology', icon:'book', at:'s30:theology@-0.2' },
                { label:'not their scars', icon:'heart-crack', at:'s30:scars@-0.2' } ] } }
);
