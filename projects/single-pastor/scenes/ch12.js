// Chapter ch12: 668 s to 718 s, sentences s136..s144.
// Cover every sentence exactly once, in order. A scene = {from, to, template, headline, p:{...}}. See docs/TEMPLATES.md.
// Cut scenes only where the outline shows a scissors mark.
SCENES.push(
  { from:'s136', to:'s136', template:'crowd', headline:'Burden of proof',
    lead:{ slot:'R', pose:[ ['s136:capability@-0.2','slump'] ] },
    p:{ n:4,
        outlier:{ label:'single man', at:'s136:single@-0.15' } },
    extras:[ { text:'extraordinary capability', x:900, y:280, size:52, at:'s136:extraordinary@-0.2' } ] },

  { from:'s137', to:'s137', template:'list', headline:'What we assume',
    lead:{ pose:[ ['s137:assume@-0.2','think'], ['s137:gifted@-0.3','point'] ] },
    p:{ items:[ { text:'not good to be alone', at:'s137:alone@-0.25' },
                { text:'like the rest of us', at:'s137:rest@-0.2' },
                { text:'furnishes proof', at:'s137:furnishes@-0.2' },
                { text:'extraordinarily gifted', at:'s137:extraordinarily@-0.2', hl:true } ] } },

  { from:'s138', to:'s138', template:'compare', headline:'Unless he can prove',
    lead:{ pose:[ ['s138:marry@-0.2','point'], ['s138:prove@-0.2','shrug'], ['s138:household@-0.3','think'] ] },
    p:{ left:{ title:'need to marry', sub:'basic training', at:'s138:marry@-0.2' },
        right:{ title:'the equivalent', sub:'outside the household', at:'s138:unless@-0.2' } },
    extras:[ { text:'church leadership', x:450, y:650, size:46, at:'s138:leadership@-0.2' },
             { text:'convincingly', x:1470, y:650, size:44, at:'s138:convincingly@-0.2' },
             { text:'already obtained', x:1470, y:575, size:42, at:'s138:already@-0.15' } ] },

  { from:'s139', to:'s140', template:'focus', headline:'In short',
    lead:{ pose:[ ['s139:church@-0.1','stop'], ['s140:why@-0.2','think'] ] },
    p:{ icon:'church', at:'s139:church@-0.2', label:'extra-careful', labelAt:'s139:extra-careful@-0.15' },
    extras:[ { text:'why?', x:1330, y:285, size:62, hl:true, at:'s140:why@-0.1' } ] },

  { from:'s141', to:'s141', template:'chain', headline:'Ordinarily expects',
    p:{ nodes:[ { label:'the Bible', icon:'scrollopen', at:'s141:bible@-0.2' },
                { label:'husband and father', icon:'weddingrings', at:'s141:husband@-0.2' } ] } },

  { from:'s142', to:'s142', template:'focus', headline:'When the family is missing',
    lead:{ pose:[ ['s142:look@-0.1','point'] ] },
    p:{ icon:'house', at:'s142:family@-0.2', label:'family missing', labelAt:'s142:missing@-0.2' },
    extras:[ { icon:'church', x:1680, ground:true, size:150, at:'s142:church@-0.2' },
             { text:'look harder and longer', x:1560, y:300, size:44, at:'s142:look@-0.1' } ] },

  { from:'s143', to:'s144', template:'compare', headline:'The presumption of marriage',
    lead:{ pose:[ ['s143:exceptions','stop'], ['s143:presumption@-0.2','shrug'], ['s144:conclusion','think'] ] },
    p:{ left:{ title:'made flippantly', at:'s143:exceptions', stamp:'No.', stampAt:'s143:flippantly@-0.1' },
        right:{ title:'a mere suggestion', at:'s143:nor@-0.2', stamp:'No.', stampAt:'s143:suggestion@-0.15' } },
    extras:[ { text:'Conclusion', x:420, y:800, size:68, hl:true, at:'s144:conclusion@-0.1' } ] }
);
