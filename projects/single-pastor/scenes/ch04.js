// Chapter ch04: 177 s to 245 s, sentences s41..s55.
// Cover every sentence exactly once, in order. A scene = {from, to, template, headline, p:{...}}. See docs/TEMPLATES.md.
// Cut scenes only where the outline shows a scissors mark.
SCENES.push(
 // s41 - the two letters name the qualification
 { from:'s41', to:'s41', template:'scripture', headline:'The pastor described',
   p:{ icon:'scrollopen', iconSize:145, ref:'1 Timothy 3; Titus 1', at:'s41',
       key:[ { text:'the husband of one wife', at:'s41:husband@-0.3' } ] } },

 // s42-s43 - pause; be specific about Paul
 { from:'s42', to:'s43', template:'talk', headline:'What Paul is saying',
   lead:{ pose:[['s42:okay','stop'],['s43:need','point']] },
   p:{ bubble:{ kind:'say', at:'s42:okay@-0.2', out:'s43:here@-0.1',
       items:[ { icon:'question', at:'s42:pause@-0.3' },
               { icon:'scroll', at:'s43:paul@-0.3' } ] } } },

 // s44-s45 - more literally "a one-woman man"; so what is the emphasis?
 { from:'s44', to:'s45', template:'list', headline:'More literally',
   lead:{ pose:[['s44:commentators','think'],['s45:sexual','point']] },
   p:{ items:[ { text:'a one-woman man', icon:'scroll', at:'s44:one-woman@-0.3' },
               { text:'sexual purity', icon:'heart', hl:true, at:'s45:sexual@-0.3' },
               { text:'marital faithfulness', icon:'weddingrings', at:'s45:marital@-0.3' },
               { text:'married or not', mark:'cross', at:'s45:married@-0.3' } ] } },

 // s46 - character weighs more than a certificate
 { from:'s46', to:'s46', template:'compare', headline:'Character, not a certificate', hi:{ word:'Character' },
   lead:{ pose:[['s46:fair','point']] },
   p:{ left:{ title:'character', icon:'heart', at:'s46:character@-0.3' },
       right:{ title:'a certificate', icon:'scroll', at:'s46:marriage@-0.3' } } },

 // s47-s48 - but Paul does not stop at one phrase
 { from:'s47', to:'s48', template:'chain', headline:"Don't stop there",
   p:{ nodes:[ { label:'the phrase', icon:'scrollopen', at:'s47:there@-0.3' },
               { label:'what Paul adds', icon:'scroll', at:'s48:paul@-0.3' } ] } },

 // s49-s50 - the verse he adds: manage your own household
 { from:'s49', to:'s50', template:'scripture', headline:'He must manage his own household',
   lead:{ pose:[['s50:how','think'],['s50:care','point']] },
   p:{ icon:'scrollopen', iconSize:145, ref:'1 Timothy 3:4-5', at:'s49:adds@-0.4',
       key:[ { text:'manage his own household', at:'s50:household@-0.3' },
             { text:'keeping his children submissive', at:'s50:children@-0.3' },
             { text:'care for God’s church', at:'s50:care@-0.3' } ] } },

 // s51-s52 - the citation, then the narrator asks for water
 { from:'s51', to:'s52', template:'stat',
   p:{ big:'1 Timothy 3:4-5', at:'s51', label:'cf. Titus 1:6', labelAt:'s51:cf@-0.3' },
   extras:[ { icon:'glass', x:1660, y:470, size:86, at:'s52:pass@-0.3' },
             { text:'a glass of water', x:960, y:755, size:60, col:'gray', at:'s52:pass@-0.3' } ] },

 // s53 - Paul assumes the normal candidate is married with children
 { from:'s53', to:'s53', template:'story', headline:'The normal candidate',
   lead:{ slot:'L', who:'scribe', pose:[['s53:assuming','think']] },
   p:{ people:[ { who:'man', x:760, face:1, at:'s53:candidate@-0.3' },
                { who:'woman', x:1030, face:-1, at:'s53:married@-0.3' },
                { who:'child', x:1240, face:-1, at:'s53:children@-0.3' } ] },
   extras:[ { text:'Paul', x:520, y:985, size:44, at:'s53:paul' } ] },

 // s54 - the household as proving ground
 { from:'s54', to:'s54', template:'chain', headline:'God’s ordinary proving ground',
   p:{ nodes:[ { label:'the household', icon:'house', at:'s54:household' },
               { label:'pastoral leadership', icon:'church', at:'s54:proving@-0.3' } ] } },

 // s55 - not employees, not volunteers
 { from:'s55', to:'s55', template:'compare', headline:'A family setting',
   lead:{ pose:[['s55:dealing','shrug']] },
   p:{ left:{ title:'employees', at:'s55:employees@-0.3', stamp:'No.', stampAt:'s55:employees@-0.3' },
       right:{ title:'volunteers', at:'s55:volunteers@-0.3', stamp:'No.', stampAt:'s55:volunteers@-0.3' } } }
);
