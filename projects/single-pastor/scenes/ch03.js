// Chapter ch03: 113 s to 177 s, sentences s28..s40.
// Cover every sentence exactly once, in order. A scene = {from, to, template, headline, p:{...}}. See docs/TEMPLATES.md.
// Cut scenes only where the outline shows a scissors mark.
SCENES.push(
  // s28  Starting Assumptions.
  { from:'s28', to:'s28', template:'title',
    p:{ text:'Starting Assumptions', at:'s28:starting' } },

  // s29  It may help to state immediately, out of the box, what my starting assumptions are.
  { from:'s29', to:'s29', template:'talk', headline:'Out of the box',
    lead:{ pose:[['s29','say'],['s29:box','point']] },
    p:{ bubble:{ kind:'say', out:'s30@-0.2',
        items:[ { icon:'question', text:'starting assumptions', at:'s29:immediately@-0.2' } ] } } },

  // s30  First, Scripture alone is the supreme authority for all doctrine and practice.
  { from:'s30', to:'s30', template:'focus', headline:'Scripture alone',
    lead:{ pose:[['s30:alone','point'],['s30:doctrine','front']] },
    p:{ icon:'book', at:'s30:scripture@-0.2', label:'supreme authority', labelAt:'s30:supreme@-0.2' },
    extras:[ { text:'doctrine and practice', x:840, y:770, size:50, at:'s30:doctrine@-0.2' } ] },

  // s31  I don’t care what your so-called man of God says.
  { from:'s31', to:'s31', template:'focus', headline:"I don't care", hi:{ word:'care' },
    lead:{ pose:[['s31','shrug'],['s31:says','stop']] },
    p:{ icon:'microphone', at:'s31:your@-0.3', label:'so-called man of God', labelAt:'s31:man@-0.2',
        cross:true, crossAt:'s31:says@-0.2' } },

  // s32  Yes, even if that man is the Grand Wizard of the Vatican himself.
  { from:'s32', to:'s32', template:'focus', headline:'Even that man',
    lead:{ pose:[['s32','shrug'],['s32:himself','anx']] },
    p:{ icon:'crown', at:'s32:man@-0.15', label:'the Grand Wizard of the Vatican', labelAt:'s32:grand@-0.2' } },

  // s33  To the law and to the testimony ... (Isaiah 8:20).
  { from:'s33', to:'s33', template:'scripture', headline:'To the law',
    lead:{ pose:[['s33:no#1','shrug']] },
    p:{ ref:'Isaiah 8:20', at:'s33:law@-0.3',
        key:[ { text:'to the law and to the testimony', at:'s33:law@-0.3' },
              { text:'no light in them', at:'s33:no#1@-0.2' } ] },
    extras:[ { text:'this word', x:1600, y:700, size:56, at:'s33:speak@-0.25' } ] },

  // s34  Second, only men (qualified men) can serve as pastors.
  { from:'s34', to:'s34', template:'compare', headline:'Second: only men',
    lead:{ pose:[['s34:qualified','point']] },
    p:{ left:{ title:'only men', at:'s34:only@-0.2', icon:'shield' },
        right:{ title:'qualified men', at:'s34:qualified@-0.2', icon:'tick' } } },

  // s35  So Namutebi and Jessica Kayanja should kindly sign out and go home (1 Timothy 2:11-15; see also here).
  // s36  Third, the words bishop, pastor, and elder refer to the same office in Scripture.
  { from:'s35', to:'s36', template:'story', headline:'Kindly sign out',
    lead:{ slot:'R', pose:[['s35:sign','point'],['s35:go','stop'],['s36:same@-0.2','point']] },
    p:{ place:'church', placeX:270, placeSize:200,
        people:[ { name:'Namutebi', who:'woman', pose:'idle', x:840, face:1, at:'s35:namutebi@-0.2' },
                 { name:'Jessica Kayanja', who:'woman', pose:'idle', x:1130, face:1, at:'s35:jessica@-0.1' } ] },
    extras:[ { icon:'house', x:1700, ground:true, size:150, at:'s35:home@-0.3' },
             { text:'bishop', x:740, y:300, size:46, at:'s36:bishop@-0.2' },
             { text:'pastor', x:960, y:300, size:46, at:'s36:pastor@-0.2' },
             { text:'elder', x:1180, y:300, size:46, at:'s36:elder@-0.2' },
             { text:'the same office', x:960, y:210, size:60, hl:true, at:'s36:same@-0.1' },
             { text:'1 Timothy 2:11-15', x:430, y:980, size:38, col:'gray', at:'s35:timothy@-0.2' } ] },

  // s37  Not some complicated hierarchy of church bosses (Acts 20:17, 28; 1 Pet. 5:1-2; see here).
  // s38  Now that we’ve filled up the potholes, let us talk.
  { from:'s37', to:'s38', template:'focus', headline:'Not church bosses',
    lead:{ pose:[['s37','shrug'],['s37:hierarchy','point'],['s37:bosses','stop'],['s38:talk@-0.2','point']] },
    p:{ icon:'church', at:'s37:not@-0.2', label:'hierarchy of church bosses', labelAt:'s37:hierarchy@-0.2',
        cross:true, crossAt:'s37:bosses@-0.3' },
    extras:[ { text:'Acts 20:17, 28', x:930, y:620, size:44, col:'gray', at:'s37:acts@-0.2' },
             { text:'1 Pet. 5:1-2', x:930, y:710, size:44, col:'gray', at:'s37:pet@-0.2' },
             { text:'the same office', x:1370, y:330, size:52, hl:true, at:'s37:28@-0.2' },
             { text:'potholes filled', x:1450, y:240, size:58, hl:true, at:'s38:filled@-0.2' },
             { text:'let us talk', x:1450, y:310, size:72, at:'s38:talk@-0.2' } ] },

  // s39  Do unmarried men qualify to serve as pastors?
  { from:'s39', to:'s39', template:'talk', headline:'Unmarried men',
    lead:{ pose:[['s39','think'],['s39:pastors','shrug']] },
    p:{ bubble:{ kind:'think', at:'s39:unmarried@-0.2',
        items:[ { icon:'question', text:'qualify', at:'s39:qualify@-0.2' } ] } } },

  // s40  The Biblical Qualifications.
  { from:'s40', to:'s40', template:'title',
    p:{ text:'The Biblical Qualifications', at:'s40:the@-0.2' } }
);
