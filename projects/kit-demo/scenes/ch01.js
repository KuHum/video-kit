/* kit-demo: what changed in the Ink Explainer Kit. One minute, all features on show. */

SCENES.push({ from:'s1', to:'s2', template:'talk', headline:'What changed',
  lead:{ pose:[['s1','idle'],['s1:used','point'],['s2','cele']] },
  p:{ bubble:{ at:'s1', items:[ {text:'still', at:'s1'}, {text:'moved', at:'s2'} ] } } });

SCENES.push({ from:'s3', to:'s3', template:'list', headline:'New poses',
  lead:{ pose:[['s3','sit'],['s3:squat','squat'],['s3:kneel','kneel'],['s3:pray','pray']] },
  p:{ items:[ {text:'sit', at:'s3', mark:'dot'},
              {text:'squat', at:'s3:squat', mark:'dot'},
              {text:'kneel', at:'s3:kneel', mark:'dot'},
              {text:'pray', at:'s3:pray', mark:'dot'} ] } });

SCENES.push({ from:'s4', to:'s4', template:'talk', headline:'Airborne',
  lead:{ pose:[['s4','jump',0.15],['s4:run','run']] },
  p:{ bubble:{ at:'s4', items:[ {text:'leap', at:'s4:leap'}, {text:'run', at:'s4:run'} ] } } });

SCENES.push({ from:'s5', to:'s5', template:'list', headline:'Props',
  lead:{ pose:[['s5','read'],['s5:preach','preach'],['s5:scatter','sow']] },
  p:{ items:[ {text:'read', at:'s5', mark:'dot'},
              {text:'preach', at:'s5:preach', mark:'dot'},
              {text:'scatter', at:'s5:scatter', mark:'dot'} ] } });

SCENES.push({ from:'s6', to:'s7', template:'talk', headline:'Moods',
  lead:{ pose:[['s6','front'],['s7','stop+angry'],['s7:surprised','idle+surprise'],['s7:doubtful','shrug+doubt']] },
  p:{ bubble:{ at:'s6', items:[ {text:'body', at:'s6'},
                                {text:'angry', at:'s7:angry'},
                                {text:'doubt', at:'s7:doubt'} ] } } });

SCENES.push({ from:'s8', to:'s8', template:'talk', headline:'Marks',
  lead:{ pose:[['s8','shrug+doubt+q'],['s8:shouting','idle+surprise+x']] },
  p:{ bubble:{ at:'s8', items:[ {text:'asks', at:'s8:question'}, {text:'shouts', at:'s8:answer'} ] } } });

SCENES.push({ from:'s9', to:'s9', template:'talk', headline:'Now watch him walk',
  lead:{ pose:[['s9','idle']] },
  p:{ bubble:{ at:'s9', out:'s9:watch@+0.45', items:[ {text:'watch', at:'s9'} ] } } });

SCENES.push({ from:'s10', to:'s10', template:'chain',
  p:{ nodes:[ {label:'planted foot', at:'s10:planted'},
              {label:'planned steps', at:'s10:planned'},
              {label:'no skating', at:'s10:skates'} ] } });

SCENES.push({ from:'s11', to:'s11', template:'talk', headline:'The cloth trails',
  lead:{ pose:[['s11','stop'],['s11:tie','idle'],['s11:scarf','point']] },
  p:{ bubble:{ at:'s11', items:[ {text:'the tie', at:'s11:tie'}, {text:'the scarf', at:'s11:scarf'} ] } } });

SCENES.push({ from:'s12', to:'s12', template:'talk', headline:'Anticipation',
  lead:{ pose:[['s12','idle'],['s12:jumps','jump',0.15],['s12:lands','idle',0.5]] },
  p:{ bubble:{ at:'s12', items:[ {text:'crouch', at:'s12:crouches'}, {text:'land', at:'s12:lands'} ] } } });

SCENES.push({ from:'s13', to:'s14', template:'talk', headline:'Alive',
  lead:{ pose:[['s13','idle']] },
  p:{ bubble:{ at:'s13', items:[ {text:'blinks', at:'s13'}, {text:'breathes', at:'s14'} ] } } });

SCENES.push({ from:'s15', to:'s15', template:'talk', headline:'He speaks',
  lead:{ pose:[['s15','say']] },
  p:{ bubble:{ at:'s15', items:[ {text:'words', at:'s15:words'} ] } } });

SCENES.push({ from:'s16', to:'s16', template:'title',
  p:{ text:'Same ink, same paper', sub:'A hundred small decisions', at:'s16', subAt:'s16:decisions' } });
