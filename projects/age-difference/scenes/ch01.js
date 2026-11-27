// Chapter ch01: 0 s to 68 s, sentences s1..s22.
// Cover every sentence exactly once, in order. A scene = {from, to, template, headline, p:{...}}. See docs/TEMPLATES.md.
// Cut scenes only where the outline shows a scissors mark.
SCENES.push(
  // s1  Does age difference matter in marriage?
  { from:'s1', to:'s1', template:'title',
    p:{ text:'Does age difference matter in marriage?', at:'s1:does@-0.2' } },

  // s2  A congregation is in uproar because a wife is three months older than her husband.
  // s3  Here's the truth: that's absurd.
  { from:'s2', to:'s3', template:'compare', headline:'A congregation in uproar',
    lead:{ pose:[['s2:wife@-0.2','think'],['s3:absurd@-0.2','point']] },
    p:{ left:{ title:'three months', icon:'hourglass', at:'s2:wife@-0.2' },
        right:{ title:'the truth', stamp:'Absurd.', stampAt:'s3:absurd@-0.2', col:'red', at:'s3@-0.2' } },
    extras:[ { text:'older than her husband', x:450, y:790, size:46, at:'s2:husband@-0.3' } ] },

  // s4  Scripture doesn't prohibit age gaps between consenting adults.
  // s5  In fact, the Bible shows God commanding younger men to marry older widows through levirate marriage.
  { from:'s4', to:'s5', template:'list', headline:'Scripture does not prohibit',
    lead:{ pose:[['s4:scripture@+0.3','think'],['s5:bible@-0.2','point']] },
    p:{ y:340, items:[ { text:'age gaps', at:'s4:age@-0.2', mark:'tick' },
                { text:'consenting adults', at:'s4:consenting@-0.3' },
                { text:'younger men', at:'s5:younger@-0.2' },
                { text:'older widows', at:'s5:widows@-0.2', hl:true },
                { text:'levirate marriage', at:'s5:levirate@-0.2' } ] } },

  // s6  Ruth married the much older Boaz, and their union produced King David's lineage.
  { from:'s6', to:'s6', template:'story', headline:'Ruth and Boaz',
    p:{ people:[ { name:'Ruth', who:'woman', pose:'idle', x:800, face:1, at:'s6:ruth@-0.3' },
                  { name:'Boaz', who:'elder', pose:'idle', x:1240, face:-1, at:'s6:boaz@-0.3' } ] },
    extras:[ { text:'much older', x:1240, y:370, size:44, at:'s6:much@-0.2' },
             { icon:'heart', x:1020, y:620, size:56, at:'s6:union@-0.2' },
             { icon:'crown', x:1680, y:470, size:78, at:'s6:david@-0.2' },
             { text:"David's lineage", x:1680, y:590, size:44, at:'s6:david@-0.1' } ] },

  // s7  Age is not a deal-breaker before God.
  { from:'s7', to:'s7', template:'focus', headline:'Before God',
    lead:{ pose:[['s7:age@+0.3','point']] },
    p:{ icon:'hourglass', at:'s7:age@-0.2', label:'not a deal-breaker', labelAt:'s7:not@-0.3' } },

  // s8  But wisdom matters.
  // s9  Significant age gaps bring real challenges—fertility concerns, differing energy levels, and the risk of early widowhood.
  { from:'s8', to:'s9', template:'list', headline:'But wisdom matters',
    lead:{ pose:[['s8:wisdom@+0.3','think'],['s9:widowhood@-0.3','anx']] },
    p:{ items:[ { text:'fertility concerns', at:'s9:challenges@-0.2' },
                { text:'differing energy levels', at:'s9:differing@-0.2' },
                { text:'the risk of early widowhood', at:'s9:widowhood@-0.2' } ] } },

  // s10  Singles should count these costs before marrying.
  { from:'s10', to:'s10', template:'scale', headline:'Count the costs',
    lead:{ pose:[['s10:count@-0.2','point']] },
    p:{ left:{ label:'these costs', at:'s10:count@-0.2' },
        right:{ label:'marriage', at:'s10:marrying@-0.2' },
        tip:'left', tipAt:'s10:costs@-0.2' } },

  // s11  For the congregation?
  // s12  Stop being nosy.
  { from:'s11', to:'s12', template:'talk', headline:'For the congregation?',
    lead:{ pose:[['s11:congregation@+0.3','shrug'],['s12:stop@-0.2','point']] },
    p:{ bubble:{ kind:'say', at:'s12:stop@-0.3',
                 items:[ { text:'stop being nosy', at:'s12:nosy@-0.3' } ] } } },

  // s13  Three months is nothing.
  { from:'s13', to:'s13', template:'stat', headline:'Three months',
    p:{ big:'nothing', at:'s13:nothing@-0.3' } },

  // s14  If they're making noise about this, they have other issues.
  { from:'s14', to:'s14', template:'chain', headline:'Other issues',
    p:{ nodes:[ { label:'the noise', icon:'microphone', at:'s14:noise@-0.3' },
                { label:'other issues', icon:'question', at:'s14:issues@-0.3' } ] } },

  // s15  Couples should guard their privacy and not broadcast their differences to everyone.
  { from:'s15', to:'s15', template:'compare', headline:'Guard their privacy',
    lead:{ pose:[['s15:guard@+0.3','arms-crossed'],['s15:broadcast@-0.2','point']] },
    p:{ left:{ title:'broadcast', icon:'microphone', col:'red', at:'s15:broadcast@-0.3' },
        right:{ title:'privacy', icon:'lock', col:'blue', at:'s15:guard@-0.3' } } },

  // s16  The bottom line: marry whoever you want, as long as you marry in the Lord.
  { from:'s16', to:'s16', template:'talk', headline:'The bottom line',
    lead:{ pose:[['s16:bottom@+0.3','say'],['s16:lord@-0.3','point']] },
    p:{ bubble:{ kind:'say', at:'s16:long@-0.3',
                 items:[ { icon:'weddingrings', text:'in the Lord', at:'s16:lord@-0.3' } ] } } },

  // s17  Age is important but not a deal-breaker.
  { from:'s17', to:'s17', template:'compare', headline:'Age is important',
    lead:{ pose:[['s17:important@-0.2','think']] },
    p:{ left:{ title:'important', icon:'hourglass', at:'s17:important@-0.3' },
        right:{ title:'not a deal-breaker', icon:'tick', col:'blue', at:'s17:not@-0.3' } } },

  // s18  Every marriage carries its own challenges.
  // s19  God gives grace to overcome them.
  { from:'s18', to:'s19', template:'chain', headline:'Every marriage',
    p:{ nodes:[ { label:'every marriage', at:'s18:every@-0.3' },
                { label:'its own challenges', at:'s18:challenges@-0.3' },
                { label:'grace to overcome', icon:'gift', at:'s19:grace@-0.3' } ] } },

  // s20  Stop fighting over trivial matters.
  // s21  Mind your own business.
  { from:'s20', to:'s21', template:'list', headline:'Trivial matters',
    lead:{ pose:[['s20:fighting@+0.3','stop'],['s21:mind@-0.3','point']] },
    p:{ items:[ { text:'stop fighting', at:'s20:fighting@-0.3', mark:'cross' },
                { text:'trivial matters', at:'s20:trivial@-0.3', mark:'cross' },
                { text:'mind your own business', at:'s21:mind@-0.3', mark:'tick', hl:true } ] } },

  // s22  Let couples build their lives in peace.
  { from:'s22', to:'s22', template:'verdict', headline:'In peace',
    lead:{ slot:'C' },
    p:{ text:'build their lives in peace', y:225, at:'s22:build@-0.3', mark:'tick', markAt:'s22:peace@-0.2',
        family:true, familyAt:'s22:build@-0.2' } }
);
