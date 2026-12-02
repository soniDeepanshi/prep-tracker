(() => {
  const KEY = 'prepTrackerICARChecklistV2';
  const STATUSES = ['Not started', 'Learning', 'Practising', 'Revision required', 'Completed'];
  const DATA = window.ICAR_SYLLABUS;
  const $ = (s, root=document) => root.querySelector(s);
  const $$ = (s, root=document) => [...root.querySelectorAll(s)];
  let activeExam = 'icar';
  let activePaper = 'all';
  let activeStatus = 'all';
  let query = '';
  let progress = readProgress();
  let openSections = new Set([DATA.prelim[0].id]);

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
  function setExam(exam){
    activeExam=exam;
    const labels={icar:'ICAR T-3 / T-4',assistant:'RBI Assistant',gradea:'RBI Grade A'};
    $('#breadcrumb-title').textContent=labels[exam];
    $$('.nav-item,.exam-tab').forEach(b=>{const yes=b.dataset.exam===exam;b.classList.toggle('active',b.classList.contains('nav-item')&&yes);b.classList.toggle('selected',b.classList.contains('exam-tab')&&yes);if(b.classList.contains('exam-tab'))b.setAttribute('aria-selected',String(yes));});
    if(exam==='icar')renderHeader();else renderPlaceholder(exam);
  }
  $$('.nav-item,.exam-tab').forEach(b=>b.addEventListener('click',()=>setExam(b.dataset.exam)));
  document.addEventListener('keydown',e=>{if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'&&activeExam==='icar'){e.preventDefault();$('#topic-search')?.focus();}});
  setExam(activeExam);
})();
