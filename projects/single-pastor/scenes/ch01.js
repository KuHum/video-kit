// Chapter ch01: 0 s to 62 s, sentences s1..s13.
// Cover every sentence exactly once, in order. A scene = {from, to, template, headline, p:{...}}. See docs/TEMPLATES.md.
// Cut scenes only where the outline shows a scissors mark.
SCENES.push(
  // s1  Welcome to kutosi.com.
  // s2  Engaging Uganda with Bible truth.
  { from:'s1', to:'s2', template:'talk', headline:'Welcome',
    lead:{ pose:[['s1:welcome','say'],['s2:bible@-0.2','point']] },
    p:{ bubble:{ kind:'say', at:'s1:welcome@-0.2', items:[
         { icon:'scrollopen', text:'Bible truth', at:'s2:bible@-0.2' } ] } },
    extras:[ { text:'Uganda', x:1665, y:350, size:62, hl:true, at:'s2:uganda@-0.2' },
             { img:'logo', x:1460, y:104, w:300, at:'s2:engaging@-0.2' } ] },

  // s3  Why your single pastor is probably a problem.
  // s4  Written and read by Humphrey Kutosi.
  { from:'s3', to:'s4', template:'title',
    p:{ text:'Why Your Single Pastor Is Probably a Problem', sub:'Humphrey Kutosi',
        at:'s3:why', subAt:'s4:written@-0.3' },
    extras:[ { img:'logo', x:1460, y:104, w:300, at:'s3:why' } ] },

  // s5  It’s a question that never seems to die.
  // s6  About three Sundays back, one of our members at church asked me about it.
  { from:'s5', to:'s6', template:'story', headline:'A question that never seems to die', lead:false,
    p:{ people:[ { name:'one of our members', who:'man', pose:'say', x:500, face:1, at:'s6:members@-0.3' },
                  { who:'pastor', pose:'think', x:1500, face:-1, at:'s6:me@-0.3' } ],
        bubble:{ from:0, text:'single pastors', at:'s6:asked@-0.4' } },
    extras:[ { icon:'question', x:290, y:330, size:70, col:'red', at:'s5:never@-0.2' },
             { text:'three Sundays back', x:300, y:770, size:44, col:'gray', at:'s6:three@-0.2' } ] },

  // s7  Then last Friday, as I was going through my twitter feed, I saw a tweet where 40 year old
  //     pop-pastor Isaac Rwomushana said marriage is not really a must for pastors.
  { from:'s7', to:'s7', template:'quote', headline:'Last Friday',
    p:{ name:'Isaac Rwomushana', who:'official', at:'s7:pop-pastor@-0.4',
        text:'marriage is not really a must', textAt:'s7:marriage@-0.5' },
    extras:[ { text:'my twitter feed', x:330, y:750, size:46, col:'gray', at:'s7:twitter@-0.3' },
             { text:'40 year old', x:800, y:750, size:60, at:'s7:40@-0.3' } ] },

  // s8  And that the church should stop pressurizing pastors to be married.
  // s9  He argued singlehood offers an opportunity for self-discovery and spiritual maturity.
  { from:'s8', to:'s9', template:'list', headline:'He argued',
    lead:{ pose:[['s8:stop@-0.3','think'],['s9:singlehood@-0.3','point']] },
    p:{ items:[ { text:'stop pressurizing pastors', at:'s8:stop@-0.3', mark:'cross', icon:'church' },
                { text:'self-discovery', at:'s9:self-discovery@-0.3' },
                { text:'spiritual maturity', at:'s9:spiritual@-0.3', hl:true } ] } },

  // s10  In his view, marriage seems to be overrated and there’s need to “redefine” it.
  { from:'s10', to:'s10', template:'chain', headline:'In his view',
    p:{ nodes:[ { label:'marriage', icon:'weddingrings', at:'s10:marriage@-0.3' },
                { label:'overrated', at:'s10:overrated@-0.3', hl:true },
                { label:'need to “redefine”', at:'s10:need@-0.3' } ] } },

  // s11  Now if you’ve known me for a while, I get goosebumps (or let’s call it a measles rash)
  //      whenever I hear someone talking of redefinitions, especially when it comes to marriage.
  { from:'s11', to:'s11', template:'talk', headline:'I get goosebumps',
    lead:{ pose:[['s11:goosebumps@-0.3','anx'],['s11:redefinitions@-0.3','stop']] },
    p:{ bubble:{ kind:'think', at:'s11:redefinitions@-0.4',
                 items:[ { text:'redefinitions', at:'s11:redefinitions@-0.3' } ] } },
    extras:[ { text:'goosebumps', x:770, y:330, size:64, hl:true, at:'s11:goosebumps@-0.3' },
             { text:'measles rash', x:790, y:450, size:50, col:'gray', at:'s11:measles@-0.3' },
             { icon:'weddingrings', x:960, y:760, size:86, at:'s11:marriage@-0.4' },
             { icon:'xmark', x:960, y:760, size:96, at:'s11:marriage@-0.1' } ] },

  // s12  Redefinitions often lead a parade of termites behind them.
  // s13  But that’s a topic for another day.
  { from:'s12', to:'s13', template:'list', headline:'A parade of termites',
    lead:{ pose:[['s12:termites@-0.3','anx'],['s13:topic@-0.3','shrug']] },
    extras:[ { icon:'ant', x:700, y:845, size:46, at:'s12:termites@-0.3' },
             { icon:'ant', x:820, y:845, size:50, at:'s12:termites@-0.15' },
             { icon:'ant', x:950, y:845, size:54, at:'s12:termites@+0.1' } ],
    p:{ items:[ { text:'redefinitions', at:'s12', mark:'cross' },
                { text:'a parade of termites', at:'s12:termites@-0.3' },
                { text:'a topic for another day', at:'s13:topic@-0.3' } ] } }
);
