(() => {
  const KEY = 'prepTrackerICARChecklistV2';
  const STATUSES = ['Not started', 'Learning', 'Practising', 'Revision required', 'Completed'];
  const DATA = window.ICAR_SYLLABUS;
  const RBI = window.RBI_ASSISTANT;
  const GRADEA = window.RBI_GRADE_A;
  const BHEL = window.BHEL_SYLLABUS;
  const COMMON = [
    {id:'common-quant',title:'Quantitative Aptitude · shared question topics',groups:[
      ['ICAR · RBI Assistant · RBI Grade A · BHEL',['Whole numbers and integers','Percentages']],
      ['ICAR · RBI Assistant · RBI Grade A',['Fractions and decimals','Ratio and proportion','Averages','Profit, loss and discount','Simple interest','Compound interest','Partnership','Mixture and alligation','Time and work','Speed, time and distance','Algebraic expressions and equations','Triangles and circles','Area, perimeter and volume','Tables, bar charts and pie charts']],
      ['RBI Assistant · RBI Grade A',['Simplification and approximation','Number series','HCF and LCM','Pipes and cisterns','Trains, boats and streams','Line graphs and caselet data interpretation','Permutation and combination','Probability','Data sufficiency']]
    ]},
    {id:'common-english',title:'English · shared question topics',groups:[
      ['ICAR · RBI Assistant · RBI Grade A · BHEL',['Reading comprehension','Sentence structure and word order','Vocabulary in context','Correct word usage','Sentence completion','Prepositions']],
      ['RBI Assistant · RBI Grade A · BHEL',['Synonyms and antonyms','Sentence rearrangement','Spelling and misspelt words']],
      ['ICAR · RBI Assistant · RBI Grade A',['Subject–verb agreement','Verb forms and tense consistency','Articles and conjunctions','Error detection and correction','Sentence improvement','Paragraph arrangement']]
    ]},
    {id:'common-reasoning',title:'Reasoning · shared question topics',groups:[
      ['RBI Assistant · RBI Grade A · BHEL',['Analogy','Logical reasoning','Data interpretation']],
      ['RBI Assistant · RBI Grade A',['Seating arrangements','Puzzles','Number and letter series','Coding and decoding','Direction sense','Blood relations','Order and ranking','Syllogisms','Inequalities','Statement and conclusion','Statement and assumption','Data sufficiency']],
      ['BHEL · RBI exams',['Venn diagrams','True/false statements from a passage']]
    ]},
    {id:'common-awareness',title:'General awareness · shared question topics',groups:[
      ['ICAR · RBI Assistant · RBI Grade A · BHEL',['Current affairs and current trends','History','Geography','Political topics and general policy','Sports']],
      ['ICAR · RBI Assistant · RBI Grade A',['Economic science and Indian economy','Scientific research and everyday science','Government schemes and policies']],
      ['RBI Assistant · RBI Grade A',['Banking awareness','RBI policies and schemes','Financial awareness']]
    ]},
    {id:'common-computing',title:'Information Technology · shared syllabus topics',groups:[
      ['ICAR Group J · BHEL CS/IT · programming',['Arrays','Objects and classes','Encapsulation and inheritance','Control statements and iteration','Procedures and functions','Pointers']],
      ['ICAR Group J · BHEL CS/IT · data structures',['Arrays and lists','Stacks and queues','Trees and heaps','Graphs','Sorting and searching algorithms']],
      ['ICAR Group J · BHEL CS/IT · operating systems',['Processes and process scheduling','Inter-process communication','Deadlocks','Memory management','Virtual memory','Paging and segmentation','File systems']],
      ['ICAR Group J · BHEL CS/IT · networking',['Network types and topologies','Data transmission','ISO-OSI reference model','TCP/IP reference model','Network security','Authentication and firewalls']],
      ['ICAR Group J · BHEL CS/IT · databases',['Relational databases and data models','Database design','Normalization','Concurrency control','Database security and integrity','Query processing and optimization','SQL','Backup and recovery']],
      ['ICAR Group J · BHEL CS/IT · web technologies',['HTML','CSS','JavaScript','Web security']],
      ['ICAR Group J · BHEL CS/IT · AI',['Artificial intelligence concepts and applications','Machine learning algorithms','Neural networks and deep learning','AI ethics and challenges']]
    ]}
  ];
  const $ = (s, root=document) => root.querySelector(s);
  const $$ = (s, root=document) => [...root.querySelectorAll(s)];
  let activeExam = 'icar';
  let activePaper = 'all';
  let activeRbiStage = 'all';
  let activeStatus = 'all';
  let query = '';
  let progress = readProgress();
  let openSections = new Set([DATA.prelim[0].id]);
  let rbiOpenSections = new Set([RBI.prelim[0].id]);
  let gradeAStage = 'all';
  let bhelScope = 'all';
  let bhelOpenSections = new Set([BHEL.common[0].id]);
  let gradeAOpenSections = new Set([GRADEA.cbt[0].id]);

  function readProgress() {
    try { const v = JSON.parse(localStorage.getItem(KEY) || '{}'); return v && typeof v === 'object' ? v : {}; }
    catch { return {}; }
  }
  const keyFor = (section, group, topic) => `${section.id}::${group}::${topic}`;
  const sections = [...DATA.prelim, ...DATA.mains];
  const topics = sections.flatMap(section => section.groups.flatMap(([group, items]) => items.map(topic => ({section, group, topic, id:keyFor(section, group, topic)}))));
  const statusOf = id => progress[id]?.status || 'Not started';
  const itemsFor = section => topics.filter(x => x.section.id === section.id);
  const countStatus = status => topics.filter(x => statusOf(x.id) === status).length;
  const completed = () => countStatus('Completed');
  const activeCount = () => topics.filter(x => ['Learning','Practising','Revision required'].includes(statusOf(x.id))).length;
  const pct = section => { const list=itemsFor(section); return list.length ? Math.round(list.filter(x=>statusOf(x.id)==='Completed').length/list.length*100) : 0; };
  const badge = status => status.toLowerCase().replace(/[^a-z]+/g,'-').replace(/^-|-$/g,'');
  const safe = s => String(s).replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
  const searchMatch = text => !query || text.toLowerCase().includes(query.toLowerCase());

  function renderHeader() {
    const done = completed();
    $('#page-content').innerHTML = `
      <section class="dashboard">
        <article class="progress-overview"><div class="progress-top"><div><div class="mini-label">ICAR SYLLABUS</div><h2>${done===topics.length?'Every topic checked off':`${done} <span>/ ${topics.length}</span>`}</h2><p>topics completed</p></div><div class="progress-number">${Math.round(done/topics.length*100)}<small>%</small></div></div><div class="progress-track"><i style="width:${Math.round(done/topics.length*100)}%"></i></div><div class="progress-foot"><span>Keep your next step small and specific.</span><span>${activeCount()} in progress</span></div></article>
        <article class="metric"><span>NOT STARTED</span><b>${countStatus('Not started')}</b><small>topics to begin</small></article>
        <article class="metric"><span>REVISION QUEUE</span><b>${countStatus('Revision required')}</b><small>topics to revisit</small></article>
      </section>
      <section class="exam-facts">
        <div class="facts-heading"><div><div class="mini-label">EXAM QUICK VIEW</div><h2>ICAR T-3 / T-4</h2></div><button class="quiet-button" id="reset-progress" type="button">Reset tracker</button></div>
        <div class="facts-grid"><div class="fact"><span>PAPER I · PRELIM</span><b>100 marks</b><small>100 questions · 60 minutes</small></div><div class="fact"><span>PAPER II · MAINS</span><b>300 marks</b><small>100 questions · 120 minutes</small></div><div class="fact"><span>WRONG ANSWER</span><b>−0.25 / −1</b><small>Prelim / Mains respectively</small></div><div class="fact"><span>MAINS GROUP</span><b>J · Information Technology</b><small>10 syllabus sections</small></div></div>
      </section>
      <section class="tracker-section"><div class="tracker-heading"><div><div class="mini-label">YOUR CHECKLIST</div><h2>Pick a topic. Set its status.</h2><p>Short, actionable items split from the official syllabus. No long notification paragraphs.</p></div><div class="status-legend"><span><i class="dot learning"></i>In progress</span><span><i class="dot completed"></i>Done</span></div></div>
      <div class="controls"><label class="search-box"><span>⌕</span><input id="topic-search" type="search" placeholder="Find a topic…" value="${safe(query)}" aria-label="Search syllabus topics"><kbd>⌘ K</kbd></label><label class="filter-control"><span>Status</span><select id="status-filter"><option value="all">All statuses</option>${STATUSES.map(s=>`<option value="${s}" ${activeStatus===s?'selected':''}>${s}</option>`).join('')}</select></label></div>
      <div class="paper-switch"><button class="paper-chip ${activePaper==='all'?'on':''}" data-paper="all">All papers <small>${topics.length}</small></button><button class="paper-chip ${activePaper==='prelim'?'on':''}" data-paper="prelim">Paper I · Preliminary <small>${DATA.prelim.length} subjects</small></button><button class="paper-chip ${activePaper==='mains'?'on':''}" data-paper="mains">Paper II · IT Mains <small>Group J</small></button></div>
      <div class="result-line"><span id="result-count"></span><button id="toggle-sections" class="text-button" type="button">Expand all</button></div><div id="checklist"></div></section>
      <details class="rules-drawer"><summary>Exam rules &amp; source notes</summary><div class="rules-content"><p><b>Paper I:</b> 25 questions each in General Knowledge, General English, Quantitative Aptitude and General Agriculture. Objective multiple-choice; 60 minutes; qualifying. Questions are in English and Hindi except General English. Penalty: 0.25 mark per wrong answer.</p><p><b>Paper II:</b> 100 objective questions, 300 marks, 2 hours, 3 marks each; 1 mark penalty per wrong answer. Domain-specific to the chosen functional group. Selection is based on Mains performance; there is no interview. ASRB sets the Paper I shortlisting ratio. Candidates may apply for one or both posts if eligible, but may select only one functional group/sub-group.</p><p class="source-note">Source: user-supplied ICAR/ASRB notification, Annexure I pages 2–3, Annexure II pages 4–5 and Group J pages 33–35. The printed Mains penalty parenthetical is “0.33‰”; the operative penalty is stated as 1 mark.</p></div></details>`;
    bindControls();
    renderChecklist();
  }

  function renderCommon(){
    const all=COMMON.flatMap(section=>section.groups.flatMap(([group,items])=>items.map(topic=>({section,group,topic,id:keyFor(section,group,topic)}))));
    const done=all.filter(item=>statusOf(item.id)==='Completed').length;
    const active=all.filter(item=>['Learning','Practising','Revision required'].includes(statusOf(item.id))).length;
    const revision=all.filter(item=>statusOf(item.id)==='Revision required').length;
    $('#page-content').innerHTML=`<section class="dashboard"><article class="progress-overview"><div class="progress-top"><div><div class="mini-label">SHARED PREPARATION</div><h2>${done} <span>/ ${all.length}</span></h2><p>common topics completed</p></div><div class="progress-number">${Math.round(done/all.length*100)}<small>%</small></div></div><div class="progress-track"><i style="width:${Math.round(done/all.length*100)}%"></i></div><div class="progress-foot"><span>Progress is saved on this device.</span><span>${active} in progress</span></div></article><article class="metric"><span>NOT STARTED</span><b>${all.length-done-active}</b><small>topics to begin</small></article><article class="metric"><span>REVISION QUEUE</span><b>${revision}</b><small>topics to revisit</small></article></section><section class="tracker-section"><div class="tracker-heading"><div><div class="mini-label">COMMON TOPICS</div><h2>Study the overlap once.</h2><p>This tab lists individual syllabus topics shared by at least two target exams. Each topic group names the exams where it appears; exam-specific topics stay in their own tabs.</p></div><div class="status-legend"><span><i class="dot learning"></i>In progress</span><span><i class="dot completed"></i>Done</span></div></div><div class="controls"><label class="search-box"><span>⌕</span><input id="common-topic-search" type="search" placeholder="Find a common topic…" value="${safe(query)}" aria-label="Search common topics"><kbd>⌘ K</kbd></label><label class="filter-control"><span>Status</span><select id="common-status-filter"><option value="all">All statuses</option>${STATUSES.map(s=>`<option value="${s}" ${activeStatus===s?'selected':''}>${s}</option>`).join('')}</select></label></div><div class="result-line"><span id="common-result-count"></span><button id="common-toggle-sections" class="text-button" type="button">Expand all</button></div><div id="common-checklist"></div></section><details class="rules-drawer"><summary>How topics were matched</summary><div class="rules-content"><p>The listed items are specific topics appearing in the existing exam checklists. Each group names the exams where that topic occurs. Broad section headings alone are not treated as a shared topic.</p></div></details>`;
    const host=$('#common-checklist');let visible=0;
    host.innerHTML=COMMON.map(section=>{const groups=section.groups.map(([group,items])=>{const rows=items.map(topic=>({topic,id:keyFor(section,group,topic)})).filter(x=>searchMatch(`${section.title} ${group} ${x.topic}`)&&(activeStatus==='all'||statusOf(x.id)===activeStatus));if(!rows.length)return '';visible+=rows.length;const count=items.filter(topic=>statusOf(keyFor(section,group,topic))==='Completed').length;return `<details class="topic-group" open><summary><span>${safe(group)}</span><small>${count} / ${items.length}</small></summary><div class="topic-rows">${rows.map(({topic,id})=>`<div class="topic-row ${statusOf(id)==='Completed'?'is-done':''}"><span class="topic-check ${statusOf(id)==='Completed'?'checked':''}">${statusOf(id)==='Completed'?'✓':''}</span><span class="topic-label">${safe(topic)}</span><select class="topic-status ${badge(statusOf(id))}" data-topic-id="${safe(id)}" aria-label="Status for ${safe(topic)}">${STATUSES.map(s=>`<option ${statusOf(id)===s?'selected':''}>${s}</option>`).join('')}</select></div>`).join('')}</div></details>`;}).join('');if(!groups)return '';const sectionDone=all.filter(x=>x.section.id===section.id&&statusOf(x.id)==='Completed').length;return `<details class="syllabus-section" open><summary class="section-summary"><span class="section-no">◎</span><span class="section-title-wrap"><small>SHARED TOPICS</small><b>${safe(section.title)}</b></span><span class="section-progress"><span>${sectionDone}/${all.filter(x=>x.section.id===section.id).length}</span></span><span class="chevron">⌄</span></summary><div class="section-body">${groups}</div></details>`;}).join('');
    $('#common-result-count').textContent=visible?`${visible} topics shown`:'No topics match your filters.';
    $('#common-topic-search').addEventListener('input',e=>{query=e.target.value;renderCommon();});$('#common-status-filter').addEventListener('change',e=>{activeStatus=e.target.value;renderCommon();});
    $('#common-toggle-sections').addEventListener('click',()=>{const nodes=$$('#common-checklist .syllabus-section');const open=nodes.some(node=>!node.open);nodes.forEach(node=>node.open=open);$('#common-toggle-sections').textContent=open?'Collapse all':'Expand all';});
    host.querySelectorAll('.topic-status').forEach(select=>select.addEventListener('change',()=>{progress[select.dataset.topicId]={status:select.value,updatedAt:Date.now()};try{localStorage.setItem(KEY,JSON.stringify(progress));}catch{}renderCommon();}));
  }

  function renderChecklist() {
    const host=$('#checklist');
    const currentlyOpen = new Set($$('#checklist .syllabus-section[open]').map(el=>el.dataset.section));
    if(currentlyOpen.size) openSections = currentlyOpen;
    const currentSections=sections.filter(s=>activePaper==='all'||(activePaper==='prelim'&&DATA.prelim.includes(s))||(activePaper==='mains'&&DATA.mains.includes(s)));
    let visibleCount=0;
    host.innerHTML=currentSections.map((section,si)=>{
      const groupHtml=section.groups.map(([group, items],gi)=>{
        const itemRows=items.map((topic,ti)=>({topic,id:keyFor(section,group,topic)})).filter(x=>searchMatch(`${section.title} ${group} ${x.topic}`)&& (activeStatus==='all'||statusOf(x.id)===activeStatus));
        if(!itemRows.length)return '';
        visibleCount+=itemRows.length;
        const groupIds=items.map(topic=>keyFor(section,group,topic));
        const groupDone=groupIds.filter(id=>statusOf(id)==='Completed').length;
        return `<details class="topic-group" open data-group="${safe(section.id)}-${gi}"><summary><span>${safe(group)}</span><small>${groupDone} / ${items.length}</small></summary><div class="topic-rows">${itemRows.map(({topic,id})=>`<div class="topic-row ${statusOf(id)==='Completed'?'is-done':''}"><span class="topic-check ${statusOf(id)==='Completed'?'checked':''}">${statusOf(id)==='Completed'?'✓':''}</span><span class="topic-label">${safe(topic)}</span><select class="topic-status ${badge(statusOf(id))}" data-topic-id="${safe(id)}" aria-label="Status for ${safe(topic)}">${STATUSES.map(s=>`<option ${statusOf(id)===s?'selected':''}>${s}</option>`).join('')}</select></div>`).join('')}</div></details>`;
      }).join('');
      if(!groupHtml)return '';
      const list=itemsFor(section), done=list.filter(x=>statusOf(x.id)==='Completed').length;
      const stage=DATA.prelim.includes(section)?'PAPER I · PRELIMINARY':'PAPER II · MAINS';
      const p=pct(section);
      return `<details class="syllabus-section" data-section="${safe(section.id)}" ${openSections.has(section.id)||query||activeStatus!=='all'?'open':''}><summary class="section-summary"><span class="section-no">${String(DATA.prelim.includes(section)?DATA.prelim.indexOf(section)+1:DATA.mains.indexOf(section)+1).padStart(2,'0')}</span><span class="section-title-wrap"><small>${stage}</small><b>${safe(section.title)}</b>${section.note?`<em>${safe(section.note)}</em>`:''}</span><span class="section-progress"><span>${done}/${list.length}</span><i><u style="width:${p}%"></u></i></span><span class="chevron">⌄</span></summary><div class="section-body">${groupHtml}</div></details>`;
    }).join('');
    $('#result-count').textContent=visibleCount?`${visibleCount} ${visibleCount===1?'topic':'topics'} shown`:'No topics match your filters. Try a different search or status.';
    const toggle=$('#toggle-sections');
    if(toggle)toggle.textContent=$$('#checklist .syllabus-section').every(x=>x.open)?'Collapse all':'Expand all';
    host.querySelectorAll('.topic-status').forEach(select=>select.addEventListener('change',()=>{
      progress[select.dataset.topicId]={status:select.value,updatedAt:Date.now()};
      try{localStorage.setItem(KEY,JSON.stringify(progress));}catch{}
      $('#save-label').textContent='Just saved';
      renderHeader();
      const p=$('#topic-search'); if(p&&query){p.focus();p.setSelectionRange(query.length,query.length);}
    }));
    host.querySelectorAll('.syllabus-section').forEach(d=>d.addEventListener('toggle',()=>{openSections=new Set($$('#checklist .syllabus-section[open]').map(el=>el.dataset.section));const btn=$('#toggle-sections');if(btn)btn.textContent=$$('#checklist .syllabus-section').every(x=>x.open)?'Collapse all':'Expand all';}));
  }

  function bindControls(){
    $('#topic-search').addEventListener('input',e=>{query=e.target.value;renderChecklist();});
    $('#status-filter').addEventListener('change',e=>{activeStatus=e.target.value;renderChecklist();});
    $$('.paper-chip').forEach(b=>b.addEventListener('click',()=>{activePaper=b.dataset.paper;renderHeader();}));
    $('#toggle-sections').addEventListener('click',()=>{const nodes=$$('#checklist .syllabus-section');const open=nodes.some(x=>!x.open);nodes.forEach(x=>x.open=open);openSections=new Set(open?nodes.map(x=>x.dataset.section):[]);$('#toggle-sections').textContent=open?'Collapse all':'Expand all';});
    $('#reset-progress').addEventListener('click',()=>{if(!confirm('Reset every ICAR topic status on this device?'))return;progress={};localStorage.removeItem(KEY);renderHeader();});
    $('#topic-search').addEventListener('keydown',e=>{if(e.key==='Escape'){query='';e.target.value='';renderChecklist();}});
  }

  function renderPlaceholder(kind){
    const title=kind==='assistant'?'RBI Assistant':'RBI Grade A';
    $('#page-content').innerHTML=`<section class="placeholder"><span class="placeholder-icon">${kind==='assistant'?'◷':'◈'}</span><div class="mini-label">TRACKER RESERVED</div><h2>${title}</h2><p>This tab is ready for a topic-wise tracker when the applicable official notification is selected. Exam pattern and syllabus have been left blank rather than assumed.</p><div class="placeholder-cards"><article><span>EXAM PATTERN</span><b>To be added</b><small>Based on the chosen notification</small></article><article><span>TOPIC CHECKLIST</span><b>To be added</b><small>Actionable topics with status tracking</small></article></div></section>`;
  }
  function renderAssistant(){
    const rbiSections=[...RBI.prelim,...RBI.mains];
    const rbiTopics=rbiSections.flatMap(section=>section.groups.flatMap(([group,items])=>items.map(topic=>({section,group,topic,id:keyFor(section,group,topic)}))));
    const rbiDone=rbiTopics.filter(item=>statusOf(item.id)==='Completed').length;
    const rbiInProgress=rbiTopics.filter(item=>['Learning','Practising','Revision required'].includes(statusOf(item.id))).length;
    const rbiRevision=rbiTopics.filter(item=>statusOf(item.id)==='Revision required').length;
    const rbiNotStarted=rbiTopics.length-rbiDone-rbiInProgress;
    const patternRows=(rows)=>rows.map(([name,questions,marks,minutes])=>`<tr><td>${safe(name)}</td><td>${questions}</td><td>${marks}</td><td>${minutes} min</td></tr>`).join('');
    $('#page-content').innerHTML=`
      <section class="dashboard">
        <article class="progress-overview"><div class="progress-top"><div><div class="mini-label">RBI ASSISTANT PROGRESS</div><h2>${rbiDone===rbiTopics.length?'Every topic checked off':`${rbiDone} <span>/ ${rbiTopics.length}</span>`}</h2><p>practice topics completed</p></div><div class="progress-number">${Math.round(rbiDone/rbiTopics.length*100)}<small>%</small></div></div><div class="progress-track"><i style="width:${Math.round(rbiDone/rbiTopics.length*100)}%"></i></div><div class="progress-foot"><span>Keep your next step small and specific.</span><span>${rbiInProgress} in progress</span></div></article>
        <article class="metric"><span>NOT STARTED</span><b>${rbiNotStarted}</b><small>practice topics to begin</small></article>
        <article class="metric"><span>REVISION QUEUE</span><b>${rbiRevision}</b><small>topics to revisit</small></article>
      </section>
      <section class="exam-facts">
        <div class="facts-heading"><div><div class="mini-label">RBI ASSISTANT · PANEL YEAR 2025</div><h2>Exam pattern at a glance</h2></div><button class="quiet-button" id="rbi-reset-progress" type="button">Reset tracker</button></div>
        <div class="facts-grid"><div class="fact"><span>PRELIMINARY</span><b>100 marks</b><small>100 questions · 60 minutes</small></div><div class="fact"><span>MAIN EXAMINATION</span><b>200 marks</b><small>200 questions · 135 minutes</small></div><div class="fact"><span>WRONG ANSWER</span><b>−0.25 mark</b><small>Deducted in both online tests</small></div><div class="fact"><span>SELECTION</span><b>Prelims → Mains → LPT</b><small>Local language test is mandatory</small></div></div>
        <details class="rbi-pattern-details"><summary>View section-wise questions and timings</summary><div class="rbi-pattern-columns"><div><b>Preliminary Examination</b><table><thead><tr><th>Test</th><th>Q</th><th>Marks</th><th>Time</th></tr></thead><tbody>${patternRows(RBI.pattern.prelim)}<tr class="pattern-total"><td>Total</td><td>100</td><td>100</td><td>60 min</td></tr></tbody></table></div><div><b>Main Examination</b><table><thead><tr><th>Test</th><th>Q</th><th>Marks</th><th>Time</th></tr></thead><tbody>${patternRows(RBI.pattern.mains)}<tr class="pattern-total"><td>Total</td><td>200</td><td>200</td><td>135 min</td></tr></tbody></table></div></div><p class="rbi-source-note">Each test must be qualified separately. The mandatory Language Proficiency Test checks the office’s official/local language. Pattern source: <a href="https://www.rbi.org.in/Scripts/BS_ViewContent.aspx?Id=4912" target="_blank" rel="noreferrer">RBI Assistant Panel Year 2025 official notice</a>. Check a new notice for changes.</p></details>
      </section>
      <section class="tracker-section"><div class="tracker-heading"><div><div class="mini-label">TOPIC CHECKLIST</div><h2>Build coverage one topic at a time.</h2><p>Main-exam topics now follow the reference image you shared, organized under RBI’s five test sections. RBI’s official notice confirms the exam pattern, but does not publish this chapter-wise topic list.</p></div><div class="status-legend"><span><i class="dot learning"></i>In progress</span><span><i class="dot completed"></i>Done</span></div></div>
      <div class="controls"><label class="search-box"><span>⌕</span><input id="rbi-topic-search" type="search" placeholder="Find a topic…" value="${safe(query)}" aria-label="Search RBI Assistant topics"><kbd>⌘ K</kbd></label><label class="filter-control"><span>Status</span><select id="rbi-status-filter"><option value="all">All statuses</option>${STATUSES.map(s=>`<option value="${s}" ${activeStatus===s?'selected':''}>${s}</option>`).join('')}</select></label></div>
      <div class="paper-switch"><button class="paper-chip ${activeRbiStage==='all'?'on':''}" data-rbi-stage="all">All stages <small>${rbiTopics.length}</small></button><button class="paper-chip ${activeRbiStage==='prelim'?'on':''}" data-rbi-stage="prelim">Preliminary <small>${RBI.prelim.length} tests</small></button><button class="paper-chip ${activeRbiStage==='mains'?'on':''}" data-rbi-stage="mains">Main <small>${RBI.mains.length} tests</small></button></div>
      <div class="result-line"><span id="rbi-result-count"></span><button id="rbi-toggle-sections" class="text-button" type="button">Expand all</button></div><div id="rbi-checklist"></div></section>
      <details class="rules-drawer"><summary>About this topic list</summary><div class="rules-content"><p>The Main checklist follows the reference image you shared: English Language, Quantitative Aptitude, Reasoning Ability, Computer Knowledge and General Awareness. The RBI notice specifies the test names, question counts, marks and timings; it does not publish a chapter-by-chapter syllabus. Use this as a topic checklist, not as an official RBI syllabus.</p><p class="source-note">The pattern and negative marking follow the RBI Assistant Panel Year 2025 official notice. Wrong answers lose one-fourth of the marks assigned to that question. Check RBI’s next notice for any changes.</p></div></details>`;
    const host=$('#rbi-checklist');
    host.innerHTML='';
    const visibleSections=activeRbiStage==='prelim'?RBI.prelim:activeRbiStage==='mains'?RBI.mains:rbiSections;
    let visibleCount=0;
    host.innerHTML=visibleSections.map(section=>{
      const groupsHtml=section.groups.map(([group,items],gi)=>{
        const rows=items.map(topic=>({topic,id:keyFor(section,group,topic)})).filter(item=>searchMatch(`${section.title} ${group} ${item.topic}`)&&(activeStatus==='all'||statusOf(item.id)===activeStatus));
        if(!rows.length)return '';
        visibleCount+=rows.length;
        const done=items.filter(topic=>statusOf(keyFor(section,group,topic))==='Completed').length;
        return `<details class="topic-group" open data-group="${safe(section.id)}-${gi}"><summary><span>${safe(group)}</span><small>${done} / ${items.length}</small></summary><div class="topic-rows">${rows.map(({topic,id})=>`<div class="topic-row ${statusOf(id)==='Completed'?'is-done':''}"><span class="topic-check ${statusOf(id)==='Completed'?'checked':''}">${statusOf(id)==='Completed'?'✓':''}</span><span class="topic-label">${safe(topic)}</span><select class="topic-status ${badge(statusOf(id))}" data-topic-id="${safe(id)}" aria-label="Status for ${safe(topic)}">${STATUSES.map(s=>`<option ${statusOf(id)===s?'selected':''}>${s}</option>`).join('')}</select></div>`).join('')}</div></details>`;
      }).join('');
      if(!groupsHtml)return '';
      const sectionTopics=rbiTopics.filter(item=>item.section.id===section.id);
      const done=sectionTopics.filter(item=>statusOf(item.id)==='Completed').length;
      const stage=RBI.prelim.includes(section)?'PRELIMINARY':'MAIN EXAMINATION';
      const index=(RBI.prelim.includes(section)?RBI.prelim:RBI.mains).indexOf(section)+1;
      const pct=sectionTopics.length?Math.round(done/sectionTopics.length*100):0;
      return `<details class="syllabus-section" data-section="${safe(section.id)}" ${rbiOpenSections.has(section.id)||query||activeStatus!=='all'?'open':''}><summary class="section-summary"><span class="section-no">${String(index).padStart(2,'0')}</span><span class="section-title-wrap"><small>${stage}</small><b>${safe(section.title)}</b></span><span class="section-progress"><span>${done}/${sectionTopics.length}</span><i><u style="width:${pct}%"></u></i></span><span class="chevron">⌄</span></summary><div class="section-body">${groupsHtml}</div></details>`;
    }).join('');
    $('#rbi-result-count').textContent=visibleCount?`${visibleCount} ${visibleCount===1?'topic':'topics'} shown`:'No topics match your filters. Try a different search or status.';
    $('#rbi-topic-search').addEventListener('input',e=>{query=e.target.value;renderAssistant();});
    $('#rbi-status-filter').addEventListener('change',e=>{activeStatus=e.target.value;renderAssistant();});
    $$('.paper-chip[data-rbi-stage]').forEach(button=>button.addEventListener('click',()=>{activeRbiStage=button.dataset.rbiStage;renderAssistant();}));
    $('#rbi-toggle-sections').addEventListener('click',()=>{const nodes=$$('#rbi-checklist .syllabus-section');const open=nodes.some(node=>!node.open);nodes.forEach(node=>node.open=open);rbiOpenSections=new Set(open?nodes.map(node=>node.dataset.section):[]);$('#rbi-toggle-sections').textContent=open?'Collapse all':'Expand all';});
    host.querySelectorAll('.topic-status').forEach(select=>select.addEventListener('change',()=>{progress[select.dataset.topicId]={status:select.value,updatedAt:Date.now()};try{localStorage.setItem(KEY,JSON.stringify(progress));}catch{};rbiOpenSections=new Set($$('#rbi-checklist .syllabus-section[open]').map(node=>node.dataset.section));renderAssistant();}));
    host.querySelectorAll('.syllabus-section').forEach(details=>details.addEventListener('toggle',()=>{rbiOpenSections=new Set($$('#rbi-checklist .syllabus-section[open]').map(node=>node.dataset.section));}));
    $('#rbi-reset-progress').addEventListener('click',()=>{if(!confirm('Reset all RBI Assistant topic statuses on this device?'))return;Object.keys(progress).filter(id=>id.startsWith('rbi-')).forEach(id=>delete progress[id]);try{localStorage.setItem(KEY,JSON.stringify(progress));}catch{};renderAssistant();});
  }
  function renderGradeA(){
    const sections=GRADEA.cbt;
    const allTopics=sections.flatMap(section=>section.groups.flatMap(([group,items])=>items.map(topic=>({section,group,topic,id:keyFor(section,group,topic)}))));
    const done=allTopics.filter(item=>statusOf(item.id)==='Completed').length;
    const inProgress=allTopics.filter(item=>['Learning','Practising','Revision required'].includes(statusOf(item.id))).length;
    const revision=allTopics.filter(item=>statusOf(item.id)==='Revision required').length;
    const notStarted=allTopics.length-done-inProgress;
    const cbtSections=sections.filter(section=>section.id.startsWith('gradea-')&&!['gradea-group','gradea-interview'].includes(section.id));
    const interactionSections=sections.filter(section=>['gradea-group','gradea-interview'].includes(section.id));
    const visibleSections=gradeAStage==='cbt'?cbtSections:gradeAStage==='interaction'?interactionSections:sections;
    const stageName=section=>['gradea-group','gradea-interview'].includes(section.id)?'PERSONAL INTERACTION':section.id==='gradea-essay-1'||section.id==='gradea-essay-2'||section.id==='gradea-precis'?'PAPER II · DESCRIPTIVE':'PAPER I · OBJECTIVE';
    const stageTopics=stage=>allTopics.filter(item=>stage==='cbt'?cbtSections.includes(item.section):stage==='interaction'?interactionSections.includes(item.section):true);
    const countDone=items=>items.filter(item=>statusOf(item.id)==='Completed').length;
    const patternRows=GRADEA.pattern.map(([name,questions,marks,minutes])=>`<tr><td>${safe(name)}</td><td>${questions}</td><td>${marks}</td><td>${minutes} min</td></tr>`).join('');
    $('#page-content').innerHTML=`
      <section class="dashboard">
        <article class="progress-overview"><div class="progress-top"><div><div class="mini-label">RBI GRADE A · GENERAL · CSG</div><h2>${done===allTopics.length?'Every step checked off':`${done} <span>/ ${allTopics.length}</span>`}</h2><p>preparation steps completed</p></div><div class="progress-number">${Math.round(done/allTopics.length*100)}<small>%</small></div></div><div class="progress-track"><i style="width:${Math.round(done/allTopics.length*100)}%"></i></div><div class="progress-foot"><span>Progress saved on this device.</span><span>${inProgress} in progress</span></div></article>
        <article class="metric"><span>NOT STARTED</span><b>${notStarted}</b><small>steps to begin</small></article><article class="metric"><span>REVISION QUEUE</span><b>${revision}</b><small>steps to revisit</small></article>
      </section>
      <section class="exam-facts">
        <div class="facts-heading"><div><div class="mini-label">RBI SERVICES BOARD · ADV. NO. RBISB/DA/03/2026-27</div><h2>Grade A (General) · CSG cadre</h2></div><button class="quiet-button" id="gradea-reset-progress" type="button">Reset tracker</button></div>
        <div class="facts-grid"><div class="fact"><span>ONLINE / CBT</span><b>200 marks</b><small>Paper I + Paper II · 180 min</small></div><div class="fact"><span>PAPER I</span><b>170 questions · 170 marks</b><small>4 separately timed objective tests</small></div><div class="fact"><span>PAPER II</span><b>3 questions · 30 marks</b><small>2 essays + 1 précis · 45 min</small></div><div class="fact"><span>FINAL MERIT</span><b>240 marks</b><small>CBT 200 + Group Activities 20 + Interview 20</small></div></div>
        <details class="rbi-pattern-details"><summary>View exact test marks, timings and selection rules</summary><div class="rbi-pattern-columns gradea-pattern-columns"><div><b>Online / Computer Based Test</b><table><thead><tr><th>Test</th><th>Q</th><th>Marks</th><th>Time</th></tr></thead><tbody>${patternRows}<tr class="pattern-total"><td>Total</td><td>173</td><td>200</td><td>180 min</td></tr></tbody></table></div><div class="gradea-rules"><b>Marking and next steps</b><ul><li>Paper I: one-third of the marks assigned to a question is deducted for each wrong answer.</li><li>No negative marking is specified for descriptive Paper II in this notice.</li><li>Paper I is objective type. Minimum marks are required separately in each test and in aggregate.</li><li>Paper II is assessed only for candidates meeting Paper I qualifying requirements and the prescribed cutoff.</li><li>Personal Interaction: two Group Activities (10 marks each) and Interview (20 marks).</li><li>Group Activity includes a structured discussion on a current banking, economy or policy topic and a case-study activity; the group size is around six candidates.</li><li>Personal Interaction may be taken in Hindi or English.</li><li>Exam language: Hindi and English, except English Language papers; typed descriptive answers.</li></ul></div></div><p class="rbi-source-note">The notice schedules the CBT for 18 January 2027. Group Activities and Interview together carry 40 marks. Source: <a href="https://rbidocs.rbi.org.in/rdocs/content/pdfs/DARODR04122026_AP2.pdf" target="_blank" rel="noreferrer">RBI Services Board notification, Appendix II</a>. The notification names test areas and assessment formats but does not provide a chapter-wise syllabus.</p></details>
      </section>
      <section class="tracker-section"><div class="tracker-heading"><div><div class="mini-label">GRADE A PREPARATION CHECKLIST</div><h2>Track the test areas and topic practice.</h2><p>The test areas and pattern follow the RBI Services Board notice. The chapter-level Quant, Reasoning, English and General Awareness lists are a preparation guide transcribed from your supplied Adda247 PDF; they are not official RBI topic-wise weightages.</p></div><div class="status-legend"><span><i class="dot learning"></i>In progress</span><span><i class="dot completed"></i>Done</span></div></div>
        <div class="controls"><label class="search-box"><span>⌕</span><input id="gradea-topic-search" type="search" placeholder="Find a test or task…" value="${safe(query)}" aria-label="Search Grade A checklist"><kbd>⌘ K</kbd></label><label class="filter-control"><span>Status</span><select id="gradea-status-filter"><option value="all">All statuses</option>${STATUSES.map(status=>`<option value="${status}" ${activeStatus===status?'selected':''}>${status}</option>`).join('')}</select></label></div>
        <div class="paper-switch"><button class="paper-chip ${gradeAStage==='all'?'on':''}" data-gradea-stage="all">All steps <small>${allTopics.length}</small></button><button class="paper-chip ${gradeAStage==='cbt'?'on':''}" data-gradea-stage="cbt">CBT <small>${stageTopics('cbt').length}</small></button><button class="paper-chip ${gradeAStage==='interaction'?'on':''}" data-gradea-stage="interaction">Personal Interaction <small>${stageTopics('interaction').length}</small></button></div>
        <div class="result-line"><span id="gradea-result-count"></span><button id="gradea-toggle-sections" class="text-button" type="button">Expand all</button></div><div id="gradea-checklist"></div>
      </section>
      <details class="rules-drawer"><summary>About this Grade A checklist</summary><div class="rules-content"><p>The RBI Services Board notice defines four objective Paper I tests, one descriptive Paper II English test, and Personal Interaction with Group Activities and an Interview. The detailed chapter lists for Quant, Reasoning, English and General Awareness are based on the user-supplied Adda247 “RBI Grade A Syllabus & Exam Pattern” PDF and are intended as preparation coverage. They should not be read as official RBI chapter-wise weightages.</p><p class="source-note">Marks, question counts, durations, negative marking, language and selection details come from RBI Services Board Adv. No. RBISB/DA/03/2026-27, Appendix II. Chapter-topic preparation guide: user-supplied RBI-Grade-A-Syllabus-exam.pdf.</p></div></details>`;
    const host=$('#gradea-checklist');
    const currentOpen=new Set($$('#gradea-checklist .syllabus-section[open]').map(node=>node.dataset.section));
    if(currentOpen.size)gradeAOpenSections=currentOpen;
    let visibleCount=0;
    host.innerHTML=visibleSections.map(section=>{
      const groupsHtml=section.groups.map(([group,items],gi)=>{
        const rows=items.map(topic=>({topic,id:keyFor(section,group,topic)})).filter(item=>searchMatch(`${section.title} ${group} ${item.topic}`)&&(activeStatus==='all'||statusOf(item.id)===activeStatus));
        if(!rows.length)return '';
        visibleCount+=rows.length;
        const groupDone=items.filter(topic=>statusOf(keyFor(section,group,topic))==='Completed').length;
        return `<details class="topic-group" open><summary><span>${safe(group)}</span><small>${groupDone} / ${items.length}</small></summary><div class="topic-rows">${rows.map(({topic,id})=>`<div class="topic-row ${statusOf(id)==='Completed'?'is-done':''}"><span class="topic-check ${statusOf(id)==='Completed'?'checked':''}">${statusOf(id)==='Completed'?'✓':''}</span><span class="topic-label">${safe(topic)}</span><select class="topic-status ${badge(statusOf(id))}" data-topic-id="${safe(id)}" aria-label="Status for ${safe(topic)}">${STATUSES.map(status=>`<option ${statusOf(id)===status?'selected':''}>${status}</option>`).join('')}</select></div>`).join('')}</div></details>`;
      }).join('');
      if(!groupsHtml)return '';
      const sectionItems=allTopics.filter(item=>item.section.id===section.id), sectionDone=countDone(sectionItems), pct=sectionItems.length?Math.round(sectionDone/sectionItems.length*100):0;
      return `<details class="syllabus-section" data-section="${safe(section.id)}" ${gradeAOpenSections.has(section.id)||query||activeStatus!=='all'?'open':''}><summary class="section-summary"><span class="section-no">${String(sections.indexOf(section)+1).padStart(2,'0')}</span><span class="section-title-wrap"><small>${stageName(section)}</small><b>${safe(section.title)}</b><em>${safe(section.meta)}</em></span><span class="section-progress"><span>${sectionDone}/${sectionItems.length}</span><i><u style="width:${pct}%"></u></i></span><span class="chevron">⌄</span></summary><div class="section-body">${groupsHtml}</div></details>`;
    }).join('');
    $('#gradea-result-count').textContent=visibleCount?`${visibleCount} ${visibleCount===1?'step':'steps'} shown`:'No steps match your filters.';
    $('#gradea-topic-search').addEventListener('input',event=>{query=event.target.value;renderGradeA();});
    $('#gradea-status-filter').addEventListener('change',event=>{activeStatus=event.target.value;renderGradeA();});
    $$('[data-gradea-stage]').forEach(button=>button.addEventListener('click',()=>{gradeAStage=button.dataset.gradeaStage;renderGradeA();}));
    $('#gradea-toggle-sections').addEventListener('click',()=>{const nodes=$$('#gradea-checklist .syllabus-section');const open=nodes.some(node=>!node.open);nodes.forEach(node=>node.open=open);gradeAOpenSections=new Set(open?nodes.map(node=>node.dataset.section):[]);$('#gradea-toggle-sections').textContent=open?'Collapse all':'Expand all';});
    host.querySelectorAll('.topic-status').forEach(select=>select.addEventListener('change',()=>{progress[select.dataset.topicId]={status:select.value,updatedAt:Date.now()};try{localStorage.setItem(KEY,JSON.stringify(progress));}catch{};gradeAOpenSections=new Set($$('#gradea-checklist .syllabus-section[open]').map(node=>node.dataset.section));renderGradeA();}));
    host.querySelectorAll('.syllabus-section').forEach(details=>details.addEventListener('toggle',()=>{gradeAOpenSections=new Set($$('#gradea-checklist .syllabus-section[open]').map(node=>node.dataset.section));}));
    $('#gradea-reset-progress').addEventListener('click',()=>{if(!confirm('Reset all RBI Grade A progress saved on this device?'))return;Object.keys(progress).filter(id=>id.startsWith('gradea-')).forEach(id=>delete progress[id]);try{localStorage.setItem(KEY,JSON.stringify(progress));}catch{};renderGradeA();});
  }
  function renderBHEL(){
    const sections=[...BHEL.common,...BHEL.discipline];
    const allTopics=sections.flatMap(section=>section.groups.flatMap(([group,items])=>items.map(topic=>({section,group,topic,id:keyFor(section,group,topic)}))));
    const done=allTopics.filter(item=>statusOf(item.id)==='Completed').length;
    const inProgress=allTopics.filter(item=>['Learning','Practising','Revision required'].includes(statusOf(item.id))).length;
    const revision=allTopics.filter(item=>statusOf(item.id)==='Revision required').length;
    const notStarted=allTopics.length-done-inProgress;
    const visibleSections=bhelScope==='common'?BHEL.common:bhelScope==='discipline'?BHEL.discipline:sections;
    const patternRows=BHEL.pattern.map(([name,questions,marks])=>`<tr><td>${safe(name)}</td><td>${questions}</td><td>${marks}</td></tr>`).join('');
    $('#page-content').innerHTML=`
      <section class="dashboard">
        <article class="progress-overview"><div class="progress-top"><div><div class="mini-label">BHEL CS/IT PROGRESS</div><h2>${done===allTopics.length?'Every topic checked off':`${done} <span>/ ${allTopics.length}</span>`}</h2><p>syllabus items completed</p></div><div class="progress-number">${Math.round(done/allTopics.length*100)}<small>%</small></div></div><div class="progress-track"><i style="width:${Math.round(done/allTopics.length*100)}%"></i></div><div class="progress-foot"><span>Progress is saved on this device.</span><span>${inProgress} in progress</span></div></article>
        <article class="metric"><span>NOT STARTED</span><b>${notStarted}</b><small>items to begin</small></article><article class="metric"><span>REVISION QUEUE</span><b>${revision}</b><small>items to revisit</small></article>
      </section>
      <section class="exam-facts">
        <div class="facts-heading"><div><div class="mini-label">BHEL ENGINEER / EXECUTIVE TRAINEES</div><h2>Exam pattern at a glance</h2></div><button class="quiet-button" id="bhel-reset-progress" type="button">Reset tracker</button></div>
        <div class="facts-grid"><div class="fact"><span>QUESTION PAPER</span><b>240 questions</b><small>Objective type · four options</small></div><div class="fact"><span>TOTAL TIME</span><b>150 minutes</b><small>One overall test duration</small></div><div class="fact"><span>MARKING</span><b>+1 / −0.25</b><small>Per correct / wrong answer</small></div><div class="fact"><span>LANGUAGE</span><b>Hindi &amp; English</b><small>General English is in English only</small></div></div>
        <details class="rbi-pattern-details"><summary>View section-wise questions, marks and test rules</summary><div class="rbi-pattern-columns"><div><b>Engineer / Executive Trainee</b><table><thead><tr><th>Section</th><th>Questions</th><th>Marks</th></tr></thead><tbody>${patternRows}<tr class="pattern-total"><td>Total</td><td>240</td><td>240</td></tr></tbody></table></div><div class="gradea-rules"><b>Rules from the 2026 pattern PDF</b><ul><li>All 240 questions are objective multiple-choice questions with four options numbered (1) to (4).</li><li>The paper is bilingual in Hindi and English. If versions differ, English is authentic.</li><li>General English questions are in English only.</li><li>One mark is awarded per correct answer; one-fourth mark is deducted per wrong answer.</li><li>The paper gives 150 minutes for the full test; the pattern does not list separate section timers.</li></ul></div></div><p class="rbi-source-note">Sources: <a href="https://careers.bhel.in/et_st_2027/ET%20Exam%20Syllabus.pdf" target="_blank" rel="noreferrer">ET Exam Syllabus</a> (common sections and CSE &amp; IT Engineering syllabus, including ten discipline topics) and <a href="https://careers.bhel.in/et_st_2027/BHEL%20Exam%20Pattern_2026.pdf" target="_blank" rel="noreferrer">BHEL Exam Pattern 2026</a> (Engineer/Executive Trainees section).</p></details>
      </section>
      <section class="tracker-section"><div class="tracker-heading"><div><div class="mini-label">TOPIC CHECKLIST</div><h2>Track each syllabus item.</h2><p>Common-test items and all ten CSE &amp; IT discipline topics are split into smaller checkable lines directly from the supplied syllabus.</p></div><div class="status-legend"><span><i class="dot learning"></i>In progress</span><span><i class="dot completed"></i>Done</span></div></div>
        <div class="controls"><label class="search-box"><span>⌕</span><input id="bhel-topic-search" type="search" placeholder="Find a topic…" value="${safe(query)}" aria-label="Search BHEL syllabus topics"><kbd>⌘ K</kbd></label><label class="filter-control"><span>Status</span><select id="bhel-status-filter"><option value="all">All statuses</option>${STATUSES.map(status=>`<option value="${status}" ${activeStatus===status?'selected':''}>${status}</option>`).join('')}</select></label></div>
        <div class="paper-switch"><button class="paper-chip ${bhelScope==='all'?'on':''}" data-bhel-scope="all">All sections <small>${allTopics.length}</small></button><button class="paper-chip ${bhelScope==='common'?'on':''}" data-bhel-scope="common">Common tests <small>${BHEL.common.length}</small></button><button class="paper-chip ${bhelScope==='discipline'?'on':''}" data-bhel-scope="discipline">CSE &amp; IT <small>${BHEL.discipline.length} topics</small></button></div>
        <div class="result-line"><span id="bhel-result-count"></span><button id="bhel-toggle-sections" class="text-button" type="button">Expand all</button></div><div id="bhel-checklist"></div>
      </section>
      <details class="rules-drawer"><summary>About this checklist</summary><div class="rules-content"><p>The CSE &amp; IT checklist follows the ten topic headings in the supplied BHEL ET syllabus. Longer syllabus descriptions have been broken into study-sized checklist items; no additional branch topics have been added. The common-section checklist uses the section labels and breakdowns shown in the same syllabus.</p><p class="source-note">The 2026 pattern PDF also describes Supervisor Trainee vacancies; this tab uses the Engineer/Executive Trainee pattern relevant to the ET syllabus you supplied.</p></div></details>`;
    const host=$('#bhel-checklist');
    const currentOpen=new Set($$('#bhel-checklist .syllabus-section[open]').map(node=>node.dataset.section));
    if(currentOpen.size)bhelOpenSections=currentOpen;
    let visibleCount=0;
    host.innerHTML=visibleSections.map((section,si)=>{
      const groupHtml=section.groups.map(([group,items])=>{
        const rows=items.map(topic=>({topic,id:keyFor(section,group,topic)})).filter(item=>searchMatch(`${section.title} ${group} ${item.topic}`)&&(activeStatus==='all'||statusOf(item.id)===activeStatus));
        if(!rows.length)return '';
        visibleCount+=rows.length;
        const groupDone=items.filter(topic=>statusOf(keyFor(section,group,topic))==='Completed').length;
        return `<details class="topic-group" open><summary><span>${safe(group)}</span><small>${groupDone} / ${items.length}</small></summary><div class="topic-rows">${rows.map(({topic,id})=>`<div class="topic-row ${statusOf(id)==='Completed'?'is-done':''}"><span class="topic-check ${statusOf(id)==='Completed'?'checked':''}">${statusOf(id)==='Completed'?'✓':''}</span><span class="topic-label">${safe(topic)}</span><select class="topic-status ${badge(statusOf(id))}" data-topic-id="${safe(id)}" aria-label="Status for ${safe(topic)}">${STATUSES.map(status=>`<option ${statusOf(id)===status?'selected':''}>${status}</option>`).join('')}</select></div>`).join('')}</div></details>`;
      }).join('');
      if(!groupHtml)return '';
      const sectionItems=allTopics.filter(item=>item.section.id===section.id), sectionDone=sectionItems.filter(item=>statusOf(item.id)==='Completed').length, sectionPct=Math.round(sectionDone/sectionItems.length*100);
      const stage=BHEL.common.includes(section)?'COMMON SECTION · PAPER I':'CSE & IT · DISCIPLINE';
      return `<details class="syllabus-section" data-section="${safe(section.id)}" ${bhelOpenSections.has(section.id)||query||activeStatus!=='all'?'open':''}><summary class="section-summary"><span class="section-no">${String(sections.indexOf(section)+1).padStart(2,'0')}</span><span class="section-title-wrap"><small>${stage}</small><b>${safe(section.title)}</b><em>${safe(section.meta)}</em></span><span class="section-progress"><span>${sectionDone}/${sectionItems.length}</span><i><u style="width:${sectionPct}%"></u></i></span><span class="chevron">⌄</span></summary><div class="section-body">${groupHtml}</div></details>`;
    }).join('');
    $('#bhel-result-count').textContent=visibleCount?`${visibleCount} ${visibleCount===1?'item':'items'} shown`:'No items match your filters.';
    $('#bhel-topic-search').addEventListener('input',event=>{query=event.target.value;renderBHEL();});
    $('#bhel-status-filter').addEventListener('change',event=>{activeStatus=event.target.value;renderBHEL();});
    $$('[data-bhel-scope]').forEach(button=>button.addEventListener('click',()=>{bhelScope=button.dataset.bhelScope;renderBHEL();}));
    $('#bhel-toggle-sections').addEventListener('click',()=>{const nodes=$$('#bhel-checklist .syllabus-section');const open=nodes.some(node=>!node.open);nodes.forEach(node=>node.open=open);bhelOpenSections=new Set(open?nodes.map(node=>node.dataset.section):[]);$('#bhel-toggle-sections').textContent=open?'Collapse all':'Expand all';});
    host.querySelectorAll('.topic-status').forEach(select=>select.addEventListener('change',()=>{progress[select.dataset.topicId]={status:select.value,updatedAt:Date.now()};try{localStorage.setItem(KEY,JSON.stringify(progress));}catch{};bhelOpenSections=new Set($$('#bhel-checklist .syllabus-section[open]').map(node=>node.dataset.section));renderBHEL();}));
    host.querySelectorAll('.syllabus-section').forEach(details=>details.addEventListener('toggle',()=>{bhelOpenSections=new Set($$('#bhel-checklist .syllabus-section[open]').map(node=>node.dataset.section));}));
    $('#bhel-reset-progress').addEventListener('click',()=>{if(!confirm('Reset all BHEL CS/IT topic statuses saved on this device?'))return;Object.keys(progress).filter(id=>id.startsWith('bhel-')).forEach(id=>delete progress[id]);try{localStorage.setItem(KEY,JSON.stringify(progress));}catch{};renderBHEL();});
  }
  function setExam(exam){
    activeExam=exam;
    const labels={icar:'ICAR T-3 / T-4',assistant:'RBI Assistant',gradea:'RBI Grade A',bhel:'BHEL CS/IT',common:'Common Topics'};
    $('#breadcrumb-title').textContent=labels[exam];
    $$('.nav-item,.exam-tab').forEach(b=>{const yes=b.dataset.exam===exam;b.classList.toggle('active',b.classList.contains('nav-item')&&yes);b.classList.toggle('selected',b.classList.contains('exam-tab')&&yes);if(b.classList.contains('exam-tab'))b.setAttribute('aria-selected',String(yes));});
    if(exam==='icar')renderHeader();else if(exam==='assistant')renderAssistant();else if(exam==='gradea')renderGradeA();else if(exam==='bhel')renderBHEL();else renderCommon();
  }
  $$('.nav-item,.exam-tab').forEach(b=>b.addEventListener('click',()=>setExam(b.dataset.exam)));
  document.addEventListener('keydown',e=>{if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'&&activeExam==='icar'){e.preventDefault();$('#topic-search')?.focus();}else if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'&&activeExam==='bhel'){e.preventDefault();$('#bhel-topic-search')?.focus();}});
  setExam(activeExam);
})();
