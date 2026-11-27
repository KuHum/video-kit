// Chapter ch05: 245 s to 293 s, sentences s56..s64.
// Cover every sentence exactly once, in order. A scene = {from, to, template, headline, p:{...}}. See docs/TEMPLATES.md.
// Cut scenes only where the outline shows a scissors mark.
SCENES.push(
 // s56 - your own flesh and blood in the house
 { from:'s56', to:'s56', template:'story', headline:'Your own flesh and blood', hi:{ word:'flesh' },
   lead:{ slot:'R', face:-1 },
   p:{ place:'house', placeX:330,
       people:[ { who:'woman', x:830, face:1, at:'s56:flesh@-0.3' },
                { who:'child', x:1040, face:1, at:'s56:blood@-0.3' } ] } },

 // s57 - you would give yourself up for them
 { from:'s57', to:'s57', template:'focus', headline:'Give yourself up',
   lead:{ pose:[['s57:give','point'],['s57:death','front']] },
   p:{ icon:'shield', label:'to the point of death', at:'s57:give@-0.3', labelAt:'s57:point@-0.3' } },

 // s58 - tender, self-sacrificing leadership, ordained for the church
 { from:'s58', to:'s58', template:'chain', headline:'Tender, self-sacrificing leadership',
   p:{ nodes:[ { label:'tender', icon:'heart', at:'s58:tender@-0.3' },
               { label:'self-sacrificing', icon:'gift', at:'s58:self-sacrificing@-0.3' },
               { label:'his church', icon:'church', at:'s58:church@-0.3' } ] } },

 // s59 - the household becomes the church's testimony
 { from:'s59', to:'s59', template:'compare', headline:'What his leadership looks like',
   lead:{ pose:[['s59:gives','point'],['s59:what','think']] },
   p:{ left:{ title:'his household', sub:'governed well', icon:'house', at:'s59:household@-0.3' },
       right:{ title:'a living testimony', sub:'to the church', icon:'church', at:'s59:testimony@-0.3' } } },

 // s60 - the point: purity plus a household
 { from:'s60', to:'s60', template:'list', headline:'The point',
   lead:{ pose:[['s60:phrase','think'],['s60:married','point']] },
   p:{ items:[ { text:'sexual purity', icon:'heart', hl:true, at:'s60:emphasizes@-0.3' },
               { text:'Paul’s expectation', icon:'scroll', at:'s60:expectation@-0.3' },
               { text:'married', icon:'weddingrings', at:'s60:married@-0.3' },
               { text:'managing a household', icon:'house', at:'s60:household@-0.3' } ] } },

 // s61-s63 - an unbendable rule? No. But the biblical preference
 { from:'s61', to:'s63', template:'compare', headline:'An unbendable rule?',
   lead:{ pose:[['s61:allows','think'],['s63:certainly','point']] },
   p:{ left:{ title:'an unbendable rule', at:'s61:unbendable@-0.3', stamp:'No.', stampAt:'s62:no' },
       right:{ title:'the biblical preference', at:'s63:certainly@-0.3', icon:'route' } } },

 // s64 - harder for a man who never ran one
 { from:'s64', to:'s64', template:'list', headline:'A man who has never run one',
   lead:{ pose:[['s64:harder','think'],['s64:man','point']] },
   p:{ items:[ { text:'harder to develop', mark:'cross', at:'s64:develop@-0.3' },
               { text:'harder to verify', mark:'cross', at:'s64:verify@-0.3' } ] } }
);
