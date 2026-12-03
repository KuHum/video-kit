// Chapter ch02: 57 s to 110 s, sentences s11..s18.
SCENES.push(
  { from:'s11', to:'s12', template:'chain', headline:'The pastoral call', lead:false,
    p:{ nodes:[ { label:'the gospel', icon:'book', at:'s11:gospel@-0.2' },
                { label:'faith in Christ', icon:'cross-red', at:'s12:faith@-0.2' },
                { label:'live for him', icon:'heart', at:'s12:live@-0.2' } ] } },

  { from:'s13', to:'s13', template:'scripture', headline:'Jesus said',
    lead:{ pose:[ ['s13:father@-0.2','read'], ['s13:hate@-0.2','point'], ['s13:cannot@-0.2','stop'] ] },
    p:{ ref:'Luke 14:26-27', at:'s13:jesus@-0.2',
        key:[ { text:'hate his own life', at:'s13:hate@-0.2' },
              { text:'cannot be my disciple', at:'s13:cannot@-0.2' } ] } },

  { from:'s14', to:'s15', template:'compare', headline:'As Tozer observed',
    lead:{ pose:[ ['s14:cross@-0.2','think'], ['s15:crown@-0.2','point'] ] },
    p:{ left:{ title:'the cross', at:'s14:cross@-0.2' },
        right:{ title:'the crown', sub:'circuits, social media', at:'s15:crown@-0.2' } },
    extras:[ { icon:'cross-red', x:450, y:590, size:150, at:'s14:cross@-0.2' },
             { icon:'crown-gold', x:1470, y:590, size:150, at:'s15:crown@-0.2' } ] },

  { from:'s16', to:'s17', template:'story', headline:'The preacher', lead:false,
    p:{ people:[
         { who:'man', pose:'run', x:330, face:1, at:'s16:every@-0.2' },
         { who:'man', pose:'run', x:500, face:1, at:'s16:every@-0.1' },
         { who:'man', pose:'run', x:670, face:1, at:'s16:christian@-0.2' },
         { who:'man', pose:'run', x:840, face:1, at:'s16:christian@-0.1' },
         { who:'man', pose:'run', x:1010, face:1, at:'s16:preacher@-0.2' },
         { name:'the preacher', who:'pastor', pose:'run', x:1260, face:1, at:'s16:preacher@-0.1' } ] } },

  { from:'s18', to:'s18', template:'focus', headline:'Because of us preachers',
    lead:{ pose:[ ['s18:cowardice@-0.2','slump'] ] },
    p:{ icon:'xmark', at:'s18:cowardice@-0.2', label:'cowardice', labelAt:'s18:churches@-0.2' } }
);
