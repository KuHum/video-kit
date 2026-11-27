// Chapter ch07: 359 s to 417 s, sentences s79..s91.
// Cover every sentence exactly once, in order. A scene = {from, to, template, headline, p:{...}}. See docs/TEMPLATES.md.
// Cut scenes only where the outline shows a scissors mark.
SCENES.push(
  // s79 - Paul wished everyone single, but not everyone had the gift.
  { from:'s79', to:'s79', template:'talk', headline:'As single as himself',
    lead:{ who:'scribe', pose:[['s79','think'],['s79:recognized','shrug']] },
    p:{ bubble:{ kind:'think', at:'s79', items:[
         { text:'single', at:'s79:single' },
         { icon:'gift', text:'this gift', at:'s79:gift' } ] } },
    extras:[ { text:'Paul', x:520, y:985, size:44, at:'s79:he' } ] },

  // s80 - God granted him extraordinary self-control.
  { from:'s80', to:'s80', template:'focus', headline:'An extraordinary measure',
    lead:{ who:'scribe', pose:[['s80:god','front'],['s80:remain','point']] },
    p:{ icon:'handstop', at:'s80:extraordinary', label:'self-control', labelAt:'s80:self-control' } },

  // s81-s82 - Not many of us are like Paul; most of us aren't.
  { from:'s81', to:'s82', template:'talk', headline:'Not many of us',
    lead:{ pose:[['s81','think'],['s82:fact','shrug']] },
    p:{ bubble:{ kind:'think', at:'s81', items:[
         { text:'like Paul', at:'s81:like' } ] } },
    extras:[ { text:"most of us aren't", x:1500, y:260, size:56, at:'s82:most@-0.2' } ] },

  // s83-s84 - The general rule: not good to be alone; we struggled while single.
  { from:'s83', to:'s84', template:'compare', headline:'Alone is not good',
    lead:{ slot:'C', pose:[['s83','think'],['s83:alone','shrug'],['s84:struggled','anx']] },
    p:{ left:{ title:'the general rule', sub:'not good to be alone', at:'s83:not' },
        right:{ title:'most of us', sub:'struggled while single', at:'s84:struggled' } },
    extras:[ { text:'Genesis 2:18', x:450, y:566, size:42, col:'gray', at:'s83:genesis' } ] },

  // s85 - Better to marry than to burn with passion.
  { from:'s85', to:'s85', template:'scripture', headline:'Better to marry',
    p:{ icon:'scrollopen', iconSize:145, ref:'1 Corinthians 7:9', at:'s85',
        key:[ { text:'better to marry', at:'s85:better' },
              { text:'burn with passion', at:'s85:burn' } ] } },

  // s86-s87 - Singleness burning with passion is not a gift; it's an affliction.
  { from:'s86', to:'s87', template:'focus', headline:"It's an affliction", lead:false,
    p:{ icon:'gift', at:'s86', cross:true, crossAt:'s86:not',
        label:'an affliction', labelAt:'s86:passion' } },

  // s88-s89 - Not an opportunity to serve God; a constant battle.
  // s90 - The Reformers: fires not put out by clerical vows.
  { from:'s88', to:'s90', template:'scale', headline:'Mere clerical vows', lead:false,
    p:{ left:{ label:'fires', icon:'flame', at:'s90:biological' },
        right:{ label:'vows', icon:'scroll', at:'s90:clerical' },
        tip:'left', tipAt:'s90:extinguished' },
    extras:[ { text:'a constant battle', x:500, y:270, size:56, at:'s89:battle@-0.2' },
             { text:'not an opportunity', x:500, y:370, size:48, col:'red', at:'s88:not@-0.2' },
             { text:'the Reformers', x:1460, y:250, size:52, at:'s90:reformers@-0.2' } ] },

  // s91 - The Westminster Confession wisely warns.
  { from:'s91', to:'s91', template:'focus', headline:'Wisely warns',
    lead:{ pose:[['s91:wisely','point']] },
    p:{ icon:'scroll', at:'s91', label:'Westminster Confession', labelAt:'s91:westminster' } }
);
