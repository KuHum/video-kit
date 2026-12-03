// Chapter ch11: 599 s to 646 s, sentences s111..s125.
SCENES.push(
  { from:'s111', to:'s112', template:'focus', headline:'A.W. Tozer', lead:false,
    p:{ icon:'cross-carry', x:1100, size:230, at:'scene',
        label:'take up his cross', labelAt:'s112:christian@-0.2' } },

  { from:'s113', to:'s116', template:'chain', headline:'The Roman cross', lead:false,
    p:{ nodes:[ { label:'said goodbye', icon:'handstop', at:'s113:goodbye@-0.2' },
                { label:'not coming back', icon:'door', at:'s113:friends@-0.2' },
                { label:'not redirected', icon:'route', at:'s114:back@-0.2' },
                { label:'it ended', icon:'cross-red', at:'s115:redirected@-0.2' } ] } },

  { from:'s117', to:'s118', template:'focus', lead:{ pose:[ ['s117:cross@-0.2','bow'] ] },
    p:{ icon:'cross', at:'s117:cross@-0.2', label:'no compromise', labelAt:'s117:compromise@-0.2' } },

  { from:'s119', to:'s120', template:'chain', headline:'', lead:false,
    p:{ nodes:[ { label:'follow Christ', icon:'cross', at:'s119:follow@-0.2' },
                { label:'the same call', icon:'flame', at:'s119:called@-0.2' },
                { label:'die', icon:'cross-red', at:'s119:know@-0.2' } ] },
    extras:[ { img:'logo', pos:'tr', w:300, at:'s119:called@-0.1' } ] },

  { from:'s121', to:'s124', template:'list', headline:'Start carrying',
    lead:{ pose:[ ['s121:thumping@-0.2','stop'], ['s121:carrying@-0.2','carry'],
                  ['s122:embrace@-0.2','hold'], ['s123:follow@-0.2','arms-crossed'] ] },
    p:{ items:[ { text:'stop thumping', at:'s121:thumping@-0.2', mark:'cross' },
                { text:'carry your cross', at:'s121:carrying@-0.2', mark:'tick', hl:true, icon:'cross' },
                { text:'do not be muzzled', at:'s123:follow@-0.2', mark:'cross' } ] },
    extras:[ { img:'logo', pos:'tr', w:300, write:false, at:'s121:stop@-0.2' },
             { icon:'zip-lips', x:1600, y:720, size:130, at:'s123:follow@-0.2' } ] },

  { from:'s125', to:'s125', template:'verdict', headline:'', lead:{ slot:'C' },
    p:{ text:'You either die or quit', at:'s125:you@-0.1', pose:'preach' },
    extras:[ { img:'logo', pos:'tr', w:300, write:false, at:'s125:you@-0.2' } ] }
);
