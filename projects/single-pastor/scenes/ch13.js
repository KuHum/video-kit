// Chapter ch13: 718 s to 785 s, sentences s145..s159.
// Cover every sentence exactly once, in order. A scene = {from, to, template, headline, p:{...}}. See docs/TEMPLATES.md.
// Cut scenes only where the outline shows a scissors mark.
SCENES.push(
  { from:'s145', to:'s146', template:'title',
    p:{ text:'Ordinarily married', sub:'not non-negotiable', at:'scene', subAt:'s146:non-negotiable@-0.25' } },

  { from:'s147', to:'s147', template:'compare', headline:'The focus',
    lead:{ pose:[ ['s147:character@-0.2','think'], ['s147:checkbox@-0.2','stop'] ] },
    p:{ left:{ title:'character', at:'s147:focus@-0.1', icon:'heart' },
        right:{ title:'the marital checkbox', at:'s147:not@-0.1' } },
    extras:[ { icon:'xmark', x:1470, y:565, size:110, at:'s147:checkbox@-0.15' } ] },

  { from:'s148', to:'s148', template:'focus', headline:'Should not ignore',
    lead:{ pose:[ ['s148:ignore@-0.2','point'] ] },
    p:{ icon:'book', at:'s148:fact@-0.2', label:'the biblical expectation', labelAt:'s148:biblical@-0.2' } },

  { from:'s149', to:'s149', template:'chain', headline:'Paul draws a picture',
    p:{ nodes:[ { label:'Titus and Timothy', icon:'scroll', at:'s149:titus@-0.2' },
                { label:'a picture', at:'s149:picture@-0.2' },
                { label:'the workshop', icon:'tools', at:'s149:workshop@-0.2' },
                { label:'marriage', at:'s149:family@-0.2' } ] } },

  { from:'s150', to:'s150', template:'compare', headline:'May still serve',
    lead:{ pose:[ ['s150:character@-0.3','think'], ['s150:serve@-0.2','point'] ] },
    p:{ left:{ title:'a single man', sub:'character proven', at:'s150:single@-0.1' },
        right:{ title:'serve incredibly well', at:'s150:still@-0.2', icon:'tick' } } },

  { from:'s151', to:'s151', template:'story', headline:'A living testament',
    p:{ people:[ { name:'Paul', who:'scribe', pose:'idle', x:1120, at:'s151:paul' } ] } },

  { from:'s152', to:'s152', template:'stat', headline:'These cases',
    p:{ big:'the exception', at:'s152:cases@-0.1', label:'not the rule', labelAt:'s152:not@-0.1' } },

  { from:'s153', to:'s153', template:'list', headline:'Consistently expects',
    lead:{ pose:[ ['s153:husband@-0.3','point'] ] },
    p:{ items:[ { text:'a husband', at:'s153:husband@-0.15', icon:'rings' },
                { text:'a father', at:'s153:father@-0.1' },
                { text:'good manager of his household', at:'s153:manager@-0.2' } ] } },

  { from:'s154', to:'s155', template:'compare', headline:'And so should we',
    hi:{ word:'should' },
    lead:{ pose:[ ['s154:should@-0.1','shrug'], ['s155:normal@-0.2','stop'] ] },
    p:{ left:{ title:'byoya byanswa mentions', at:'s155:byoya@-0.2', stamp:'No.', stampAt:'s155:mentions@-0.2' },
        right:{ title:'the normal means', sub:'by which God trains him', at:'s155:normal@-0.2' } },
    extras:[ { icon:'church', x:1680, ground:true, size:150, at:'s155:oversight@-0.2' } ] },

  { from:'s156', to:'s157', template:'crowd', headline:'Not on your side',
    p:{ n:5,
        outlier:{ label:'single pastor', at:'s156:single@-0.15' } },
    extras:[ { text:'the odds', x:900, y:280, size:56, hl:true, at:'s157:odds@-0.2' } ] },

  { from:'s158', to:'s158', template:'list', headline:'Together with your church',
    lead:{ pose:[ ['s158:church@-0.3','think'], ['s158:digging@-0.2','point'], ['s158:exception@-0.3','stop'] ] },
    p:{ items:[ { text:'you and your church', at:'s158:church@-0.25' },
                { text:'serious digging', at:'s158:digging@-0.2', hl:true, icon:'question' },
                { text:'be dead sure', at:'s158:dead@-0.1' },
                { text:'truly an exception', at:'s158:exception@-0.3' } ] } },

  { from:'s159', to:'s159', template:'verdict', headline:'Honestly speaking',
    p:{ text:'you’re probably a problem', at:'s159:probably@-0.1', pose:'slump', mark:'xmark', markAt:'s159:problem@-0.1' } }
);
