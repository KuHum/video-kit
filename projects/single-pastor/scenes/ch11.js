// Chapter ch11: 608 s to 668 s, sentences s125..s135.
// Cover every sentence exactly once, in order. A scene = {from, to, template, headline, p:{...}}. See docs/TEMPLATES.md.
// Cut scenes only where the outline shows a scissors mark.
SCENES.push(
  // s125  While some may argue that marriage is not a magic shield to sexual immortality (and indeed it isn’t)
  //       it is hard to deny it offers a massive wall of protection.
  { from:'s125', to:'s125', template:'compare', headline:'A magic shield?',
    lead:{ pose:[['s125:some','shrug'],['s125:massive@-0.4','point']] },
    p:{ left:{ title:'a magic shield', at:'s125:marriage@-0.4', stamp:'No.', stampAt:'s125:indeed@-0.3', col:'red' },
        right:{ title:'a massive wall of protection', at:'s125:hard@-0.3', stamp:'Yes.', stampAt:'s125:protection@-0.3', col:'blue' } } },

  // s126  I know that by experience.
  // s127  And the apostle himself confirms it does.
  { from:'s126', to:'s127', template:'list', headline:'Hard to deny',
    lead:{ pose:[['s126:i','say'],['s127:apostle@-0.3','point']] },
    p:{ items:[ { text:'by experience', at:'s126:experience@-0.3' },
                { text:'the apostle confirms', at:'s127:confirms@-0.3', mark:'tick' } ] } },

  // s128  The single person, however, has no lawful outlet for these natural, God-given impulses.
  { from:'s128', to:'s128', template:'focus', headline:'Natural, God-given impulses',
    lead:{ pose:[['s128:single@-0.3','think'],['s128:no@-0.3','slump']] },
    p:{ icon:'flame', at:'s128:natural@-0.3', label:'no lawful outlet', labelAt:'s128:natural@-0.3',
        cross:true, crossAt:'s128:impulses@-0.4' } },

  // s129  So, this is not slapping the singles too much.
  // s130  At least not any harder than Paul did.
  { from:'s129', to:'s130', template:'scale', headline:'No harder than Paul',
    lead:{ pose:[['s129:not@-0.3','shrug'],['s130:paul@-0.3','point']] },
    p:{ left:{ label:'the singles', icon:'heart', at:'s129:singles@-0.3' },
        right:{ label:'Paul', icon:'scroll', at:'s130:paul@-0.3' },
        tip:'level', tipAt:'s130:did@-0.3' } },

  // s131  It’s being in touch with reality and the Bible.
  { from:'s131', to:'s131', template:'compare', headline:'In touch with reality',
    p:{ left:{ title:'reality', icon:'tick', at:'s131:reality@-0.3' },
        right:{ title:'the Bible', icon:'tick', at:'s131:bible@-0.3', col:'blue' } } },

  // s132  Proving Good Household Management.  [section heading]
  { from:'s132', to:'s132', template:'title',
    p:{ text:'Proving Good Household Management', at:'s132:proving' } },

  // s133  Beyond proving sexual purity, an unmarried candidate should also demonstrate in observable
  //       ways that he is able to manage God’s household.
  { from:'s133', to:'s133', template:'list', headline:'Beyond sexual purity',
    p:{ items:[ { text:'sexual purity', at:'s133:purity@-0.3', mark:'tick' },
                { text:'observable ways', at:'s133:observable@-0.3', mark:'dot', hl:true },
                { text:"God's household", at:'s133:household@-0.3', mark:'dot' } ] } },

  // s134  It might be years of faithfully discipling others, or leading ministry teams, or a good track
  //       record of sacrificing himself for the sake of others.
  { from:'s134', to:'s134', template:'list', headline:'It might be years',
    lead:{ pose:[['s134:years@-0.3','think'],['s134:leading@-0.3','point']] },
    p:{ items:[ { text:'discipling others', at:'s134:discipling@-0.3' },
                { text:'leading ministry teams', at:'s134:leading@-0.3' },
                { text:'sacrificing himself', at:'s134:sacrificing@-0.3', hl:true } ] } },

  // s135  The church must be able to see the same qualities in this man that a Christ-glorifying marriage
  //       and household would ordinarily produce.
  { from:'s135', to:'s135', template:'compare', headline:'The same qualities',
    lead:{ pose:[['s135:see@-0.3','point'],['s135:ordinarily@-0.4','idle']] },
    p:{ left:{ title:'the same qualities', icon:'tick', at:'s135:qualities@-0.3' },
        right:{ title:'a Christ-glorifying marriage', sub:'ordinarily produce', icon:'house',
                at:'s135:marriage@-0.4', col:'blue' } } }
);
