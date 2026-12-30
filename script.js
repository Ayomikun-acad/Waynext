// Waynext v1 — undergraduate door
const QUESTIONS = [
  { key:'family', text:'What are you studying?', options:[
    ['engineering','⚙️ Engineering / Technology'],
    ['sciences','🔬 Sciences (Physics, Chemistry, Biology, Maths…)'],
    ['social','📊 Social Sciences (Economics, Business, Pol. Science…)'],
    ['arts','🎨 Arts & Humanities (English, History, Law, Mass Comm…)'],
    ['health','🩺 Health Sciences (Medicine, Nursing, Pharmacy…)'],
  ]},
  { key:'level', text:'What level are you in?', options:[
    ['100','100 level — just landed'],
    ['200','200 level'],
    ['300','300 level or above'],
  ]},
  { key:'feeling', text:'Honestly — do you like this course?', options:[
    ['love','❤️ I love it'],
    ['okay','😐 It\'s okay'],
    ['given','🎲 I was given it / my parents chose it'],
    ['hate','😖 I hate it'],
  ]},
  { key:'interest', text:'Outside class, what pulls you?', options:[
    ['building','🛠️ Building things — gadgets, circuits, fixing stuff'],
    ['computers','💻 Computers — code, apps, tech'],
    ['business','💰 Business & money — selling, hustling, brands'],
    ['creating','🎬 Creating — video, design, writing, content'],
    ['helping','🤝 Helping people — teaching, health, community'],
    ['unsure','🤷 I genuinely don\'t know yet'],
  ]},
  { key:'tools', text:'What are you working with?', options:[
    ['laptop','💻 I have a laptop'],
    ['phone','📱 Only my phone'],
  ]},
  { key:'future', text:'In 5 years, which sounds best?', options:[
    ['job','💼 A good job, steady growth'],
    ['own','🚀 My own thing — business / freelance'],
    ['abroad','✈️ Abroad — masters or work'],
    ['stable','🏠 Just stable income and peace'],
  ]},
];

const FAMILY = {
  engineering:{name:'Engineering', edge:'you understand how physical things work — most tech people don\'t'},
  sciences:{name:'Sciences', edge:'you think in first principles — the rarest skill in any room'},
  social:{name:'Social Sciences', edge:'you understand people, money and systems — where every business actually lives or dies'},
  arts:{name:'Arts & Humanities', edge:'you can think, argue and communicate — the skills AI is worst at replacing'},
  health:{name:'Health Sciences', edge:'you\'re training in the one field that never goes out of demand, anywhere on earth'},
};

const INTEREST = {
  building:{name:'building things', skill:'electronics + Arduino basics', community:'your school\'s engineering / robotics society', make:'one working device, however small — a sensor, a charger, a smart switch', resources:[['Arduino Project Hub (free projects)','https://projecthub.arduino.cc'],['GreatScott! on YouTube — practical electronics','https://www.youtube.com/@greatscottlab'],['MIT OpenCourseWare — Circuits','https://ocw.mit.edu']]},
  computers:{name:'computers & code', skill:'one programming language, properly (Python or JavaScript)', community:'GDG / DSC chapter or a hackathon team in your school', make:'one small app or website that solves a real problem around you', resources:[['freeCodeCamp (free, phone-friendly)','https://www.freecodecamp.org'],['CS50 by Harvard (free)','https://cs50.harvard.edu/x/'],['The Odin Project (web dev)','https://www.theodinproject.com']]},
  business:{name:'business & money', skill:'selling — one product, one audience, real conversations', community:'Enactus or your school\'s entrepreneurship hub', make:'one small offer you actually sell to 10 people', resources:[['Y Combinator Startup School (free)','https://www.startupschool.org'],['HubSpot Academy — marketing (free)','https://academy.hubspot.com'],['Nairametrics — Nigerian business news','https://nairametrics.com']]},
  creating:{name:'creating', skill:'one craft deeply — video editing, design, or writing', community:'a creators\' circle; post weekly where people can see it', make:'30 pieces of work in 30 days, public, imperfect', resources:[['Canva Design School (free)','https://www.canva.com/designschool/'],['CapCut tutorials on YouTube','https://www.youtube.com/results?search_query=capcut+editing+tutorial'],['Google Digital Skills for Africa (free)','https://learndigital.withgoogle.com/digitalskills']]},
  helping:{name:'helping people', skill:'teaching what you know — tutoring is training', community:'a volunteer org, fellowship, or community project', make:'one free class / session for juniors in your department', resources:[['Khan Academy (teach & learn free)','https://www.khanacademy.org'],['Coursera — free courses to audit','https://www.coursera.org'],['UNICEF / local NGO volunteering','https://www.unicef.org/nigeria']]},
  unsure:{name:'figuring it out', skill:'sampling — one small project each month in different areas', community:'any society that builds things; borrow their energy', make:'three tiny projects this semester and notice which one you\'d do for free', resources:[['freeCodeCamp (try code)','https://www.freecodecamp.org'],['Canva Design School (try design)','https://www.canva.com/designschool/'],['Y Combinator Startup School (try business)','https://www.startupschool.org']]},
};

const FEELING = {
  love:'You actually like your course. That puts you ahead of most students — your job is not to find direction, it\'s to go deeper than the syllabus.',
  okay:'Your course is fine, not fire. That\'s normal. The students who win are the ones who build one strong thing beside the degree.',
  given:'You were given this course — by JAMB, by parents, by life. That is not a life sentence. A degree is a base, not a cage. Plenty of people build their real path beside the course they were handed.',
  hate:'You hate your course. Let\'s not pretend. Two honest options: find the one corner of it you can tolerate and build beside it, or plan a deliberate pivot. Either way, drifting is the only wrong answer.',
};

const FUTURE = {
  job:'a portfolio and internship experience employers can verify',
  own:'a product or service with real paying users, however small',
  abroad:'a strong GPA, research or project evidence, and scholarship-ready profile',
  stable:'one marketable skill with proof of work, plus your degree',
};

let answers = {}, step = 0;
const $ = id => document.getElementById(id);
function show(id){ document.querySelectorAll('.screen').forEach(s=>s.classList.remove('active')); $(id).classList.add('active'); window.scrollTo(0,0); }

document.querySelectorAll('.door').forEach(d=>d.addEventListener('click',()=>{
  if(d.dataset.door!=='undergrad'){ alert('This door is coming soon. The university door is open — try it, or share Waynext with a student who needs it.'); return; }
  answers={}; step=0; show('quiz'); renderQ();
}));

function renderQ(){
  const q = QUESTIONS[step];
  $('bar').style.width = (step/QUESTIONS.length*100)+'%';
  $('qcount').textContent = `Question ${step+1} of ${QUESTIONS.length}`;
  $('qtext').textContent = q.text;
  $('back').style.visibility = step===0 ? 'hidden' : 'visible';
  $('options').innerHTML='';
  q.options.forEach(([val,label])=>{
    const b=document.createElement('button'); b.className='opt'; b.textContent=label;
    b.onclick=()=>{ answers[q.key]=val; step++; step<QUESTIONS.length ? renderQ() : renderResult(); };
    $('options').appendChild(b);
  });
}
$('back').onclick=()=>{ if(step>0){step--; renderQ();} };
$('again').onclick=()=>show('home');

function renderResult(){
  const fam=FAMILY[answers.family], int=INTEREST[answers.interest];
  $('r-title').textContent = `${fam.name} student who loves ${int.name}.`;
  $('r-honest').textContent = FEELING[answers.feeling];
  $('r-advantage').textContent = `Most people pick one lane. You have two: ${fam.name.toLowerCase()} training, where ${fam.edge} — plus a real pull toward ${int.name}. That combination is rare, and rare is valuable. Don't choose between them yet. Stack them.`;
  const toolNote = answers.tools==='phone' ? 'You only have a phone — that\'s enough to start. Every resource below works on mobile; save data by downloading on school Wi-Fi where you can.' : 'You have a laptop — no excuses, but also no need to buy anything. Everything below is free.';
  $('r-semester').innerHTML = [
    `Protect your GPA floor. Whatever else you build, don't let the degree collapse — it's your safety net and your credibility.`,
    `Start ${int.skill}. 45 focused minutes a day beats 5 distracted hours on Saturday.`,
    `Join ${int.community}. Direction is contagious — borrow it from people already moving.`,
  ].map(x=>`<li>${x}</li>`).join('') + `<p style="margin-top:10px;color:var(--muted)">${toolNote}</p>`;
  $('r-year').innerHTML = [
    `<strong>One skill:</strong> ${int.skill}, to the point where you can show work, not just certificates.`,
    `<strong>One community:</strong> ${int.community} — show up until people know your name.`,
    `<strong>One thing made:</strong> ${int.make}. Finished and public beats perfect and hidden.`,
  ].map(x=>`<li>${x}</li>`).join('');
  $('r-graduation').textContent = `Your degree, plus ${FUTURE[answers.future]}. That combination — credential + proof — is what separates you from thousands of graduates holding only a certificate.`;
  $('r-resources').innerHTML = int.resources.map(([n,u])=>`<li><a href="${u}" target="_blank" rel="noopener">${n}</a></li>`).join('');
  $('r-today').textContent = `Open the first resource above and do the first lesson today. Not tomorrow. Direction doesn't come from thinking — it comes from one small finished thing.`;
  show('result');
}

$('share').onclick=()=>{
  const fam=FAMILY[answers.family], int=INTEREST[answers.interest];
  const text=`🧭 My Waynext map: I'm a ${fam.name} student who loves ${int.name}. This semester: protect my GPA, build ${int.skill}, join ${int.community}. Find your road: ${location.href}`;
  window.open('https://wa.me/?text='+encodeURIComponent(text),'_blank');
};
