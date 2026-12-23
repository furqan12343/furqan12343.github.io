const PROFILE = {
  name: 'Furqan Haider',
  email: 'furqanh375@gmail.com',
  phone: '+92 319 9446366',
  github: 'https://github.com/furqan12343'
};

const projects = [
  {
    id: 'travel', title: 'YOU Travel', subtitle: 'Tour booking and AI chat',
    category: ['web','ai'], type: 'FULL STACK / TRAVEL',
    repo: 'You-Travel-Webiste', ink: '#c4ff5c', glow: 'rgba(153,230,75,.2)',
    summary: 'I co-developed a booking platform for tours in Pakistan. Travelers can request custom trips, and staff can track bookings, messages and revenue.',
    tags: ['React','Node.js','Express','MongoDB','Hugging Face'],
    challenge: 'Travelers need a way to book a tour or request a custom itinerary. Staff need to see those requests alongside the packages and bookings they manage.',
    approach: ['Connected a React interface to an Express REST API backed by MongoDB.',
      'Added separate views for customers to review their trips and staff to manage packages and messages.',
      'Integrated a chat component with the Hugging Face Inference API.'],
    outcome: 'The same application supports the customer booking process and a staff dashboard showing booking totals and revenue.',
    note: 'Team project · 2026'
  },
  {
    id: 'automl', title: 'MALGUARD-X', subtitle: 'Machine learning for malware detection',
    category: ['ai','security'], type: 'APPLIED AI / CYBERSECURITY',
    repo: 'MALGUARD-X-AutoML-Malware-Classification', report: 'blob/main/reports/paper_test_metrics.json',
    ink: '#79dff0', glow: 'rgba(81,200,239,.22)',
    summary: 'Our Windows malware classifier reached 96.22% accuracy on 200,000 test samples from EMBER-2018.',
    tags: ['Python','PyTorch','TensorFlow','AutoML','Optuna'],
    challenge: 'How accurately can a model classify a Windows program using only features of the file, without running it?',
    approach: ['Used 480,000 labeled training samples and a separate validation set of 120,000 files.',
      'Ran 20 architecture search trials and tuned the model with Optuna.',
      'Evaluated the static classifier on a balanced test set. A separate model explored process behavior using a DARTS-based neural network.'],
    outcome: 'The static model classified 192,439 of 200,000 test samples correctly. That is 96.22% accuracy, with 96.35% precision and 96.08% recall.',
    note: 'Team project · May 2026 · EMBER-2018 test set'
  },
  {
    id: 'portal', title: 'Secure Document Exchange', subtitle: 'File sharing for legal teams',
    category: ['web','security'], type: 'FULL STACK / APPLICATION SECURITY',
    repo: 'Secure_legal_Document_Sharing_Portal', ink: '#c9a5ff', glow: 'rgba(175,110,255,.22)',
    summary: 'I built a portal where clients upload case files, assistants request access and lawyers decide who can view each document.',
    tags: ['React','FastAPI','SQLAlchemy','SQLite','JWT'],
    challenge: 'A law firm needs administrators to manage accounts without giving them permission to read client files.',
    approach: ['Built a React interface and a FastAPI backend with four user roles.',
      'Checked access to each document on the server and added a request and approval process.',
      'Added file screening, encrypted storage and audit logs for document access and changes to permissions.'],
    outcome: 'Lawyers can grant access to a specific document. Administrators can review account activity without reading the case files.',
    note: 'Secure software design project · 2026'
  },
  {
    id: 'iris', title: 'IRIS Incident Enrichment', subtitle: 'Case automation for security analysts',
    category: ['automation','security'], type: 'AUTOMATION / SECURITY OPERATIONS',
    ink: '#ffbb78', glow: 'rgba(255,169,104,.19)',
    summary: 'I deployed an integration at CYdea Tech that brings Wazuh alert details directly into the incident records analysts use.',
    tags: ['Wazuh','IRIS','SIEM','Workflow automation'],
    challenge: 'Reviewing a security incident meant working with information spread across the monitoring and case management tools.',
    approach: ['Built an enrichment module for the incident management system.',
      'Linked Wazuh monitoring data to the corresponding incident in IRIS.',
      'Deployed the module for the security operations team at CYdea Tech.'],
    outcome: 'Analysts can check the original alert and review the incident in the same place.',
    note: 'CYdea Tech · SIEM Engineer · May to June 2026'
  },
  {
    id: 'kavelon', title: 'Kavelon', subtitle: 'Risk assessment for banking teams',
    category: ['security'], type: 'BANKING / RISK MANAGEMENT',
    ink: '#f9a6c6', glow: 'rgba(250,140,180,.18)',
    summary: 'I helped HBL Microfinance Bank develop and deploy an application that guides analysts through risk assessments.',
    tags: ['GRC','Risk assessment','Security governance'],
    challenge: 'The bank needed a consistent process for organizing assessments and documenting security risks.',
    approach: ['Worked with the information security team under the supervision of the bank’s Chief Information Security Officer.',
      'Helped translate assessment steps into a workflow analysts could follow in the application.',
      'Contributed to the team’s deployment of Kavelon.'],
    outcome: 'The application gives analysts a repeatable process for assessing and documenting risk.',
    note: 'HBL Microfinance Bank · Information Security Intern · 2026'
  },
  {
    id: 'ntfs', title: 'NTFS File Recovery', subtitle: 'Desktop forensics and automated reporting',
    category: ['forensics','security','automation'], type: 'PYTHON / AUTOMATION',
    ink: '#9baeff', glow: 'rgba(110,135,255,.22)',
    summary: 'I built a desktop tool to inspect disk images, recover deleted files and generate a report of the findings.',
    tags: ['Python','PySide6','NTFS','File recovery'],
    challenge: 'Investigators need to connect the contents of a disk image to the files they recover and document what they found.',
    approach: ['Built a PySide6 interface to examine partitions and NTFS Master File Table records.',
      'Added signature-based file recovery and a hex viewer for closer inspection.',
      'Automated reporting of recovery findings.'],
    outcome: 'The tool combines file recovery, inspection and documentation in one desktop application.',
    note: 'Digital forensics project · 2026'
  },
  {
    id: 'stego', title: 'Steganography Utility', subtitle: 'A Python tool for forensics labs',
    category: ['forensics','security'], type: 'PYTHON / DIGITAL FORENSICS',
    ink: '#7bddb8', glow: 'rgba(116,212,173,.2)',
    summary: 'During a remote internship at PKCERT, I built a Python utility that hides and recovers messages for forensic exercises.',
    tags: ['Python','Digital forensics','Data extraction'],
    challenge: 'How can trainees study concealed information when the message is not visible in the original file viewer?',
    approach: ['Implemented message embedding and extraction in one utility.',
      'Demonstrated the process during my internship with the Labs Directorate.'],
    outcome: 'A trainee can hide a message in a file, extract it and compare it with the original.',
    note: 'National CERT · Remote internship · August 2026'
  }
];

const experience = [
  {date:'SEP 2026 — PRESENT',role:'Database Lab Demonstrator',company:'FAST-NUCES Islamabad',description:'I lead weekly undergraduate labs, guiding students through SQL exercises and helping them debug queries that return unexpected results.'},
  {date:'JUL — SEP 2026',role:'Information Security Intern',company:'HBL Microfinance Bank Ltd. · Islamabad',description:'I contributed to Kavelon, a risk assessment application for bank analysts. I also worked with the network operations, security operations and application security teams.'},
  {date:'JUL — AUG 2026',role:'Digital Forensics Intern',company:'National Cyber Emergency Response Team · Remote',description:'I developed a Python tool for the Labs Directorate and demonstrated how to embed and recover hidden messages.'},
  {date:'MAY — JUN 2026',role:'SIEM Engineer',company:'CYdea Tech · Hybrid',description:'I built and deployed a module that connects Wazuh alerts to IRIS case records, so analysts can review detection details without switching tools.'}
];

const skills = [
  {icon:'{ }',title:'Full-stack development',items:['React','JavaScript','Node.js','Express.js','FastAPI','Flask','REST APIs']},
  {icon:'✳',title:'AI & machine learning',items:['PyTorch','TensorFlow','scikit-learn','AutoML','Optuna','Hugging Face API','Model evaluation']},
  {icon:'↳',title:'Data & automation',items:['Python','SQL','MongoDB','SQLite','SQLAlchemy','API integration','Automated reporting']},
  {icon:'◇',title:'Application security',items:['Access control','JWT','Audit logging','Burp Suite','OWASP ZAP','Risk assessment']},
  {icon:'◎',title:'Security operations',items:['Wazuh','IRIS','SIEM','Incident enrichment','Threat detection','Wireshark','GRC']},
  {icon:'⌘',title:'Systems & forensics',items:['C/C++','Git','Linux','Windows','PySide6','Autopsy','Volatility','FTK Imager']}
];
const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => [...document.querySelectorAll(selector)];
const escapeHtml = (text) => String(text).replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
// Small line drawings shared by the project cards and the featured project selector.
const line = (d, attrs='') => `<path d="${d}" ${attrs}/>`;
const dot = (x,y,r=3,attrs='') => `<circle cx="${x}" cy="${y}" r="${r}" ${attrs}/>`;
const fill = 'fill="currentColor"';
const paper = 'fill="var(--surface)"';
function beacon(x,y) {
  return dot(x,y,15,'class="pulse"') + dot(x,y,8,paper) + dot(x,y,3,fill);
}

function landscape(){
  // Project a set of ridges onto a perspective grid.
  const ridge = (x,z,cx,cz,width,height) => height * Math.exp(-Math.abs(x-cx+z*16)/width - Math.abs(z-cz)*4);
  function point(i,j) {
    const z=j/28, x=(i-27)*8;
    const rise=ridge(x,z,-70,.18,55,124)+ridge(x,z,38,.32,47,89)+ridge(x,z,142,.54,43,66)
        + ridge(x,z,-128,.65,40,52)+9*Math.sin(x*.056+z*10)+4*Math.cos(x*.13-z*14);
    return [Math.round(240+x*(.79+.24*z)),Math.round(164+90*z-rise)];
  }
  let svg=dot(318,79,40,'opacity=".14" '+fill)+dot(318,79,40,'opacity=".68"');
  for(let j=0;j<=28;j++){
    const row=Array.from({length:55},(_,i)=>point(i,j));
    svg+=line('M'+row.join(' L')+' L'+point(54,j)[0]+',265 H'+point(0,j)[0]+' Z',paper+' stroke="none"');
    svg+=line('M'+row.join(' L'),`opacity="${.87-j*.021}"`);
    if(j) svg+=line(row.map(([x,y],i)=>`M${point(i,j-1)} L${x},${y}`).join(' '),'opacity=".32"');
  }
  const [x,y]=point(11,18), [u,v]=point(42,15);
  return svg+line(`M${x},${y} Q220,-43 ${u},${v}`,'class="route" stroke-width="2" stroke-dasharray="5 6"')
    +beacon(x,y)+beacon(u,v)+line('M276,79 l12,-3 11,6 -11,1 -6,10 -3,-1 2,-10 -6,-1 Z',fill);
}

function neuralNet(){
  let svg='', nodes='';
  const layers=[4,6,8,6,4].map((size,i)=>Array.from({length:size},(_,j)=>[66+87*i,140+(j-(size-1)/2)*31]));
  layers.forEach((layer,i)=>layer.forEach(([x,y],j)=>{
    if(i) for(const p of layers[i-1])svg+=line(`M${p} L${x},${y}`,'opacity=".18"');
    nodes+=dot(x,y,6,paper)+dot(x,y,2.5,fill);
  }));
  const trace=layers.map((l,i)=>l[[2,1,4,3,1][i]]);
  return svg+line('M'+trace.join(' L'),'stroke-width="2"')+nodes+trace.map(p=>beacon(...p)).join('');
}

function documentStack(){
  let svg='';
  for(let i=3;i>=0;i--) {
    const y=37+i*25;
    svg+=line(`M240,${y} l140,64 -140,64 -140,-64 Z`,paper+' stroke-width="1.8"');
    svg+=line(`M100,${y+6} l140,64 140,-64`,'opacity=".4"');
    for(let j=0;j<3;j++)svg+=dot(126+j*10,y+89+j*4.6,2,fill);
  }
  svg+=line('M195,82 l77,35 M181,89 l77,35 M168,96 l40,18','stroke-width="3" opacity=".58"');
  svg+=line('M270,160 v-18 a24,24 0 0 1 48,0 v18 M282,160 v-18 a12,12 0 0 1 24,0 v18 Z',paper+' stroke-width="2"');
  return svg+line('M258,160 h72 v57 h-72 Z',fill)+dot(294,184,7,'fill="var(--bg)"')+line('M294,185 v16','stroke="var(--bg)" stroke-width="6"');
}

const diagrams = {
  travel: landscape(), automl: neuralNet(), portal: documentStack(),
  iris: line('M70,73 H150 Q176,73 176,100 V120 Q176,140 205,140 H400 M70,206 H150 Q176,206 176,180 V155 Q176,140 205,140','stroke-width="2"')
      +beacon(70,73)+beacon(70,206)+beacon(400,140)+dot(255,140,43,paper)+line('M235,140 h40 m-12,-12 l12,12 -12,12','stroke-width="3"'),
  kavelon: Array.from({length:25},(_,i)=>`<rect x="${144+(i%5)*40}" y="${44+Math.floor(i/5)*40}" width="32" height="32" fill="currentColor" fill-opacity="${.05+.05*(i%5+1)*(5-Math.floor(i/5))}"/>`).join(''),
  ntfs: [24,41,52,57,63,83,94,99,104].map((r,i)=>dot(240,140,r,`stroke-width="${i%3===0?3:1}" stroke-dasharray="${r*5.1} ${r*1.19}" transform="rotate(${i*33} 240 140)"`)).join('') + dot(240,140,11,fill),
  stego: Array.from({length:66},(_,i)=>{const h=8+Math.abs(54*Math.sin(i*.23)+28*Math.cos(i*1.83));return line(`M${45+i*6},${140-h} v${h*2}`,`stroke-width="3" opacity="${.3+.7*i/66}"`)}).join('')
};

function art(id) {
  return `<svg aria-hidden="true" class="diagram" viewBox="0 0 480 280" fill="none" stroke="currentColor" stroke-linejoin="round" stroke-linecap="round">${diagrams[id]}</svg>`;
}

const number = n => String(n).padStart(2,'0');
const featured = projects.slice(0,3);
let currentSlide=0;

function showFeature(index) {
  currentSlide = (index + featured.length) % featured.length;
  const p=featured[currentSlide];
  const frame=$('.hero-visual');
  frame.style.setProperty('--card-ink',p.ink);
  frame.style.setProperty('--card-glow',p.glow);
  $('#slideCount').textContent=number(currentSlide+1)+' / '+number(featured.length);
  $('#feature').innerHTML=`${art(p.id)}
    <span class="feature-label"><span><strong>${escapeHtml(p.title)}</strong>
    <span class="feature-sub">${escapeHtml(p.subtitle)}</span></span><span class="feature-link" aria-hidden="true">↗</span></span>`;
}
$('#feature').addEventListener('click',()=>openProject(featured[currentSlide].id));
$('#prevFeature').addEventListener('click',()=>showFeature(currentSlide-1));
$('#nextFeature').addEventListener('click',()=>showFeature(currentSlide+1));
showFeature(0);

$('#filterCount').textContent=$('#projectCount').textContent=number(projects.length);
$('#roleCount').textContent=number(experience.length);
projects.forEach((project,index)=>{project.number=number(index+1)});

function sourceLinks(p, includeReport=false) {
  if(!p.repo) return '';
  const url=PROFILE.github+'/'+p.repo;
  const repo=`<a href="${url}" target="_blank" rel="noopener noreferrer" aria-label="View ${escapeHtml(p.title)} on GitHub">GitHub ↗</a>`;
  const report=includeReport && p.report ? `<a href="${url}/${p.report}" target="_blank" rel="noopener noreferrer">Test results ↗</a>` : '';
  return repo+report;
}
function renderProjects(filter='all') {
  const matches=projects.filter(p=>filter==='all'||p.category.includes(filter));
  $('#projectGrid').innerHTML=matches.map(p=>`
    <article class="project-card" style="--card-glow:${p.glow};--card-ink:${p.ink}">
      <div class="project-cover" aria-hidden="true">
        <div class="cover-top"><span>${p.number} / ${number(projects.length)}</span><span>${escapeHtml(p.type)}</span></div>
        ${art(p.id)}
      </div>
      <div class="project-info">
        <h3><button class="details" data-id="${p.id}" aria-haspopup="dialog">${escapeHtml(p.title)}</button></h3>
        <p>${escapeHtml(p.summary)}</p>
        <div class="tags">${p.tags.map(t=>`<span class="tag">${escapeHtml(t)}</span>`).join('')}</div>
        <div class="project-card-footer"><span aria-hidden="true">Case study ↗</span>${sourceLinks(p)}</div>
      </div>
    </article>`).join('');
  $$('.details').forEach(el=>el.addEventListener('click',()=>openProject(el.dataset.id)));
}

let projectOpener;
function openProject(id) {
  const p=projects.find(item=>item.id===id);
  if(!p) return;
  projectOpener=document.activeElement;
  $('#modalContent').innerHTML=`<div class="modal-inner">
    <div class="modal-index">${escapeHtml(p.type)} / PROJECT ${p.number}</div>
    <h2 id="modalTitle">${escapeHtml(p.title)}</h2>
    <p><strong>${escapeHtml(p.subtitle)}</strong></p>
    <p>${escapeHtml(p.summary)}</p>
    ${p.repo?`<div class="source-links">${sourceLinks(p,true)}</div>`:''}
    <h3>The challenge</h3><p>${escapeHtml(p.challenge)}</p>
    <h3>${p.id==='travel'||p.id==='automl'?'Team approach':'Approach'}</h3>
    <ul>${p.approach.map(l=>`<li>${escapeHtml(l)}</li>`).join('')}</ul>
    <h3>Result</h3><p>${escapeHtml(p.outcome)}</p>
    <p><em>${escapeHtml(p.note)}</em></p>
    <div class="tags modal-tags">${p.tags.map(t=>`<span class="tag">${escapeHtml(t)}</span>`).join('')}</div>
    </div>`;
  $('#projectModal').classList.add('open');
  $('#projectModal').setAttribute('aria-hidden','false');
  document.body.style.overflow='hidden';
  $('.project-modal').scrollTop=0;
  $('#modalClose').focus();
}
function closeProject() {
  if(!$('#projectModal').classList.contains('open'))return;
  $('#projectModal').classList.remove('open');
  $('#projectModal').setAttribute('aria-hidden','true');
  document.body.style.overflow='';
  projectOpener?.focus({preventScroll:true});
}
$('#projectModal').addEventListener('keydown',event=>{
  if(event.key!=='Tab')return;
  const links=$$('#projectModal button, #projectModal a');
  const first=links[0],last=links[links.length-1];
  if(event.shiftKey && document.activeElement===first){ event.preventDefault();last.focus(); }
  else if(!event.shiftKey && document.activeElement===last){ event.preventDefault();first.focus(); }
});

renderProjects();
$$('.filter').forEach(button => button.addEventListener('click', () => {$$('.filter').forEach(b=>{b.classList.remove('active');b.setAttribute('aria-pressed','false')});button.classList.add('active');button.setAttribute('aria-pressed','true');renderProjects(button.dataset.filter)}));
$('#modalClose').addEventListener('click',closeProject);
$('#projectModal').addEventListener('mousedown',e=>{if(e.target===$('#projectModal'))closeProject()});
$('#experienceTimeline').innerHTML=experience.map(e=>`<div class="timeline-item"><div class="timeline-date">${escapeHtml(e.date)}</div><div><h3 class="timeline-role">${escapeHtml(e.role)}</h3><div class="timeline-company">${escapeHtml(e.company)}</div><p class="timeline-description">${escapeHtml(e.description)}</p></div></div>`).join('');
$('#skillsGrid').innerHTML=skills.map(s=>`<div class="skill-column"><span class="skill-icon">${escapeHtml(s.icon)}</span><div class="skill-title">${escapeHtml(s.title)}</div><div class="skill-list">${s.items.map(item=>`<span>${escapeHtml(item)}</span>`).join('')}</div></div>`).join('');

// Theme persists when browser storage is available.
function applyTheme(light){document.body.classList.toggle('light',light);$('#themeIcon').textContent=light?'☾':'☼';try{localStorage.setItem('portfolio-theme',light?'light':'dark')}catch{}}
try{if(localStorage.getItem('portfolio-theme')==='light')applyTheme(true)}catch{}
$('#themeToggle').addEventListener('click',()=>applyTheme(!document.body.classList.contains('light')));
$('#menuToggle').addEventListener('click',()=>{let open=$('#navLinks').classList.toggle('open');$('#menuToggle').setAttribute('aria-expanded',String(open))});
$$('.nav-links a').forEach(a=>a.addEventListener('click',()=>{$('#navLinks').classList.remove('open');$('#menuToggle').setAttribute('aria-expanded','false')}));

const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target)}}),{threshold:.13});$$('.reveal').forEach(el=>observer.observe(el));
const sections=$$('main section[id]');const navAnchors=$$('.nav-links a');
window.addEventListener('scroll',()=>{$('#scrollProgress').style.width=`${100*window.scrollY/Math.max(1,document.documentElement.scrollHeight-window.innerHeight)}%`;let current='';sections.forEach(s=>{if(window.scrollY>=s.offsetTop-140)current=s.id});navAnchors.forEach(a=>a.classList.toggle('active',a.getAttribute('href')==='#'+current))},{passive:true});
if(!prefersReducedMotion)window.addEventListener('pointermove',e=>{$('#cursorGlow').style.left=e.clientX+'px';$('#cursorGlow').style.top=e.clientY+'px'},{passive:true});

function tick(){const fmt=new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Karachi',hour:'2-digit',minute:'2-digit',second:'2-digit',hour12:false});$('#localClock').textContent=fmt.format(new Date())+' PKT'}tick();setInterval(tick,1000);
$('#footerYear').textContent=String(new Date().getFullYear());

// Interactive portfolio terminal
const terminalCommands = {
  help:()=> 'Available commands\n  whoami      - about me\n  web         - full-stack development\n  ai          - machine learning and AI integration\n  automation  - workflow automation\n  security    - cybersecurity experience\n  projects    - all projects\n  skills      - languages and tools\n  experience  - work history\n  contact     - get in touch\n  date        - time in Pakistan\n  echo [text] - repeat your text\n  clear       - clear the terminal\n  theme       - switch color theme',
  whoami:()=>`${PROFILE.name} — Cyber Security student at FAST-NUCES Islamabad. I build full-stack applications and work with machine learning and automation. Open to remote internships.`,
  web:()=> 'YOU Travel — React, Node.js, Express and MongoDB for trips and bookings.\nSecure Document Exchange — React and FastAPI for permission-based file sharing.',
  ai:()=> 'MALGUARD-X — 96.22% accuracy on 200,000 EMBER-2018 test samples.\nYOU Travel — AI chat using the Hugging Face Inference API.',
  automation:()=> 'IRIS — pulls Wazuh alert details into incident records for security analysts.\nNTFS File Recovery — automates reports of recovery findings.',
  security:()=> 'I deployed an integration for security analysts at CYdea Tech, worked on risk assessment software at HBL Microfinance Bank and built a Python forensics tool at PKCERT.',
  soc:()=> terminalCommands.security(),
  incident:()=> projects.find(p=>p.id==='iris').outcome,
  detect:()=> 'Wazuh monitoring → alert details → IRIS incident record → analyst review.',
  projects:()=>projects.map(p=>`${p.number}  ${p.title} — ${p.subtitle}`).join('\n'),
  skills:()=>skills.map(s=>`${s.title}: ${s.items.join(', ')}`).join('\n'),
  experience:()=>experience.map(e=>`${e.date} | ${e.role} @ ${e.company}`).join('\n'),
  contact:()=>`Email: ${PROFILE.email} | Phone: ${PROFILE.phone} | GitHub: ${PROFILE.github}`,
  date:()=>new Date().toLocaleString('en-GB',{timeZone:'Asia/Karachi',dateStyle:'full',timeStyle:'medium'}),
  sudo:()=> 'Permission denied — least privilege applies here too.',
  theme:()=>{applyTheme(!document.body.classList.contains('light'));return 'Theme changed.'},
  clear:()=>{$('#terminalOutput').innerHTML='';return null}
};

function runCommand(raw){let line=raw.trim();if(!line)return;const out=$('#terminalOutput');const echo=document.createElement('div');echo.textContent=`furqan:~$ ${line}`;echo.className='term-accent';out.appendChild(echo);const [cmd,...args]=line.split(/\s+/);let result;if(cmd==='echo')result=args.join(' ');else if(Object.hasOwn(terminalCommands,cmd))result=terminalCommands[cmd]();else result=`Command not found: ${cmd}. Try 'help'.`;if(result!==null){const el=document.createElement('div');el.textContent=result;if(!Object.hasOwn(terminalCommands,cmd))el.className='term-error';out.appendChild(el)}out.scrollTop=out.scrollHeight}
$('#terminalForm').addEventListener('submit',e=>{e.preventDefault();runCommand($('#terminalInput').value);$('#terminalInput').value=''});
$$('[data-command]').forEach(b=>b.addEventListener('click',()=>{runCommand(b.dataset.command);$('#terminalInput').focus()}));

// Ctrl/⌘ + K command palette
const paletteItems=[
  {name:'Home',hint:'Introduction',target:'#home'},{name:'About',hint:'Who I am',target:'#about'},
  {name:'Projects',hint:'Selected work',target:'#work'},{name:'Experience',hint:'Timeline',target:'#experience'},
  {name:'Skills',hint:'Toolbox',target:'#skills'},{name:'Contact',hint:'Say hello',target:'#contact'},
  ...projects.map(p=>({name:p.title,hint:p.type.split(' / ')[0],project:p.id}))
];let paletteSelected=0;let paletteMatches=[];
function renderPalette(q=''){paletteMatches=paletteItems.filter(item=>(item.name+' '+item.hint).toLowerCase().includes(q.toLowerCase()));paletteSelected=0;$('#paletteResults').innerHTML=paletteMatches.map((item,i)=>`<button class="palette-item ${i===0?'selected':''}" data-palette="${i}"><span>${escapeHtml(item.name)}</span><span>${escapeHtml(item.hint)} ↗</span></button>`).join('')||'<p style="padding:14px;color:var(--muted)">No matching results.</p>';$$('[data-palette]').forEach(btn=>btn.addEventListener('click',()=>activatePalette(Number(btn.dataset.palette))))}
function openPalette(){if($('#projectModal').classList.contains('open')) return; $('#paletteBackdrop').classList.add('open');$('#paletteBackdrop').setAttribute('aria-hidden','false');$('#paletteInput').value='';renderPalette();document.body.style.overflow='hidden';$('#paletteInput').focus()}
function closePalette(){if(!$('#paletteBackdrop').classList.contains('open'))return;$('#commandButton').focus({preventScroll:true});$('#paletteBackdrop').classList.remove('open');$('#paletteBackdrop').setAttribute('aria-hidden','true');document.body.style.overflow=''}
function activatePalette(index){const item=paletteMatches[index];if(!item)return;closePalette();if(item.project)openProject(item.project);else document.querySelector(item.target).scrollIntoView({behavior:prefersReducedMotion?'instant':'smooth'})}
$('#commandButton').addEventListener('click',openPalette);$('#paletteInput').addEventListener('input',e=>renderPalette(e.target.value));
$('#paletteInput').addEventListener('keydown',e=>{if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();paletteSelected=(paletteSelected+(e.key==='ArrowDown'?1:-1)+paletteMatches.length)%Math.max(1,paletteMatches.length);$$('[data-palette]').forEach((el,i)=>el.classList.toggle('selected',i===paletteSelected))}if(e.key==='Enter'){e.preventDefault();activatePalette(paletteSelected)}});
$('#paletteBackdrop').addEventListener('mousedown',e=>{if(e.target===$('#paletteBackdrop'))closePalette()});
document.addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();if($('#paletteBackdrop').classList.contains('open'))closePalette();else openPalette()}if(e.key==='Escape'){closePalette();closeProject()}});

let toastTimeout;
function showToast(message){const t=$('#toast');t.textContent=message;t.classList.add('show');clearTimeout(toastTimeout);toastTimeout=setTimeout(()=>t.classList.remove('show'),2600)}
$('#copyEmail').addEventListener('click',async()=>{if(!PROFILE.email){showToast('Add your email in the PROFILE object in this HTML file first.');return}try{await navigator.clipboard.writeText(PROFILE.email);showToast('Email copied to clipboard!')}catch{showToast(`Email: ${PROFILE.email} | Phone: ${PROFILE.phone} | GitHub: ${PROFILE.github}`)}});
if(PROFILE.email)$('#contactNote').textContent=PROFILE.email+' · '+PROFILE.phone+' · Rawalpindi, Pakistan';
