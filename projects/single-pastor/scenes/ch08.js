// Chapter ch08: 417 s to 490 s, sentences s92..s101.
// Cover every sentence exactly once, in order. A scene = {from, to, template, headline, p:{...}}. See docs/TEMPLATES.md.
// Cut scenes only where the outline shows a scissors mark.
SCENES.push(
  // s92  No man may vow to do any thing . . . which is not in his own power, and for which they have no promise of abil...
  { from:'s92', to:'s92', template:'compare', headline:'No man may vow',
    lead:{pose:[['s92:may','stop'],['s92:promise','point']]},
    p:{ left:{ title:'in his own power', at:'s92:power@-0.2', stamp:'No.', stampAt:'s92:and', col:'red' },
        right:{ title:'promise of ability', sub:'from God', at:'s92:no#2', stamp:'No.', stampAt:'s92:ability', col:'red' } } },

  // s93  Popish monastical vows of perpetual single life ... are superstitious and sinful snares, in which no Christi...
  { from:'s93', to:'s93', template:'chain', headline:'Superstitious and sinful snares',
    p:{ nodes:[ { label:'perpetual single life', icon:'weddingrings', at:'s93:perpetual' },
                { label:'superstitious', at:'s93:superstitious', hl:true },
                { label:'sinful snares', icon:'hook', at:'s93:snares@-0.15' },
                { label:'entangle himself', at:'s93:entangle' } ] } },

  // s94  (WCF 22.7).
  // s95  Its framers were echoing Martin Luther who adamantly said:
  { from:'s94', to:'s95', template:'story', headline:'Echoing Martin Luther', hi:{word:'Luther', at:'s95:luther'},
    p:{ people:[ { name:'the framers', who:'elder', pose:'point', x:760, face:1, at:'s94:wcf' },
                 { name:'Martin Luther', who:'scribe', pose:'say', x:1280, face:-1, at:'s95:luther' } ] },
    extras:[ { text:'WCF 22.7', x:1560, y:250, size:44, col:'gray', at:'s94:wcf@-0.3' },
             { arrow:[1170,700, 940,700], bend:45, at:'s95:echoing' } ] },

  // s96  For this word which God speaks, “Be fruitful and multiply,” is not a command.
  { from:'s96', to:'s96', template:'quote', headline:'Not a command', hi:{word:'command', at:'s96:command'},
    p:{ name:'Martin Luther', who:'scribe', text:'Be fruitful and multiply', at:'s96:for', textAt:'s96:fruitful@-0.2' } },

  // s97  It is more than a command, namely, a divine law which it is not in our power to block or ignore . . .
  { from:'s97', to:'s97', template:'chain', headline:'More than a command', hi:{word:'command', at:'s97:command'},
    p:{ nodes:[ { label:'more than a command', icon:'scroll', at:'s97:more' },
                { label:'a divine law', icon:'crown', at:'s97:law' },
                { label:'not in our power', at:'s97:our', hl:true } ] },
    extras:[ { text:'block or ignore', x:1500, y:790, size:46, col:'gray', at:'s97:block' } ] },

  // s98  And wherever people try to resist this, it remains irresistible anyway and forces its way out through fornicat...
  { from:'s98', to:'s98', template:'list', headline:'Forces its way out',
    lead:{pose:[['s98:wherever','think'],['s98:forces','anx'],['s98:nature','shrug']]},
    p:{ y:380, items:[ { text:'resist this', at:'s98:resist', mark:'cross' },
                       { text:'irresistible anyway', at:'s98:irresistible', hl:true },
                       { text:'fornication', at:'s98:fornication', mark:'cross' },
                       { text:'adultery', at:'s98:adultery', mark:'cross' },
                       { text:'secret sins', at:'s98:secret', mark:'cross' },
                       { text:'a matter of nature', at:'s98:nature' } ] } },

  // s99  While Luther allowed for the gift of celibacy, he believed that it was extremely rare:
  { from:'s99', to:'s99', template:'compare', headline:'Allowed, but rare',
    lead:{pose:[['s99:allowed@-0.2','point'],['s99:he','think']]},
    p:{ left:{ title:'the gift of celibacy', at:'s99', stamp:'Yes.', stampAt:'s99:allowed@-0.3', col:'blue' },
        right:{ title:'extremely rare', at:'s99:extremely@-0.25', stamp:'Rare.', stampAt:'s99:extremely@-0.1', col:'red' } } },

  // s100  Such persons are rare, not one in a thousand, for they are a special miracle of God.
  { from:'s100', to:'s100', template:'stat', headline:'Such persons are rare', hi:{word:'rare', at:'s100:rare'}, lead:false,
    p:{ big:'not one in a thousand', at:'s100:one@-0.2', label:'special miracle of God', labelAt:'s100:special@-0.2' } },

  // s101  No one should venture on such a life unless he is specifically called by God, like Jeremiah, or unless he find...
  { from:'s101', to:'s101', template:'list', headline:'No one should venture', hi:{word:'venture', at:'s101:venture'},
    lead:{pose:[['s101:venture','stop'],['s101:jeremiah@-0.2','point'],['s101:divine','think'],['s101:place','shrug']]},
    p:{ y:380, items:[ { text:'no one should venture', at:'s101:no', mark:'cross' },
                       { text:'specifically called by God', at:'s101:specifically', mark:'tick', icon:'flame' },
                       { text:'like Jeremiah', at:'s101:jeremiah@-0.2', icon:'scroll' },
                       { text:'grace so powerful', at:'s101:grace' },
                       { text:'“Be fruitful and multiply”', at:'s101:fruitful@-0.2' },
                       { text:'no place in him', at:'s101:place' } ] } }
);
