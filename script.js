// Waynext — three doors, one engine: where are you → where could you go → next step
const INTEREST_Q = { key:'interest', text:'Outside class, what pulls you?', options:[
  ['building','🛠️ Building things — gadgets, circuits, fixing stuff'],
  ['computers','💻 Computers — code, apps, tech'],
  ['business','💰 Business & money — selling, hustling, brands'],
  ['creating','🎬 Creating — video, design, writing, content'],
  ['helping','🤝 Helping people — teaching, health, community'],
  ['unsure','🤷 I genuinely don\'t know yet'],
]};
const TOOLS_Q = { key:'tools', text:'What are you working with?', options:[
  ['laptop','💻 I have a laptop'],
  ['phone','📱 Only my phone'],
]};

const DOORS = {
  secondary: [
    { key:'class', text:'What class are you in?', options:[
      ['jss','JSS — junior secondary'],
      ['ss1','SS1 — choosing subjects soon'],
      ['ss2','SS2 / SS3 — subjects already chosen'],
    ]},
    { key:'subjects', text:'Which subjects do you actually enjoy?', options:[
      ['science','🔬 Maths, Physics, Chemistry, Biology'],
      ['commercial','📊 Economics, Commerce, Accounting'],
      ['arts','🎨 Literature, Government, CRS/IRS, History'],
      ['mixed','🌀 Mixed — a bit of everything'],
    ]},
    INTEREST_Q,
    { key:'dream', text:'When you imagine your future work, what sounds best?', options:[
      ['professional','👔 A respected profession — doctor, engineer, lawyer…'],
      ['tech','💻 Tech — building apps, gadgets, systems'],
      ['own','🚀 My own business / brand'],
      ['creative','🎬 Creative work — media, design, content'],
      ['unsure','🤷 No idea yet, honestly'],
    ]},
    TOOLS_Q,
  ],
  undergrad: [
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
    INTEREST_Q, TOOLS_Q,
    { key:'future', text:'In 5 years, which sounds best?', options:[
      ['job','💼 A good job, steady growth'],
      ['own','🚀 My own thing — business / freelance'],
      ['abroad','✈️ Abroad — masters or work'],
      ['stable','🏠 Just stable income and peace'],
    ]},
  ],
  graduate: [
    { key:'stage', text:'Where exactly are you?', options:[
      ['final','🎓 Final year / just finished'],
      ['nysc','🪖 NYSC — serving or about to'],
      ['done','📄 Done with NYSC, no job yet'],
      ['working','💼 Working, but it\'s not it'],
    ]},
    { key:'family', text:'What did you study?', options:[
      ['engineering','⚙️ Engineering / Technology'],
      ['sciences','🔬 Sciences'],
      ['social','📊 Social Sciences / Business'],
      ['arts','🎨 Arts & Humanities'],
      ['health','🩺 Health Sciences'],
    ]},
    { key:'skills', text:'Be honest — what can you actually do?', options:[
      ['proof','✅ I have a skill with proof of work'],
      ['some','🌱 Some skill, no proof yet'],
      ['certificate','📜 Mostly just my certificate'],
    ]},
    INTEREST_Q, TOOLS_Q,
    { key:'future', text:'What do you want most in the next 2 years?', options:[
      ['job','💼 A proper job'],
      ['own','🚀 Income from my own thing / freelance'],
      ['abroad','✈️ Masters / work abroad'],
      ['stable','🏠 Stable income, any honest route'],
    ]},
  ],
};

const FAMILY = {
  engineering:{name:'Engineering', edge:'you understand how physical things work — most tech people don\'t'},
  sciences:{name:'Sciences', edge:'you think in first principles — the rarest skill in any room'},
  social:{name:'Social Sciences', edge:'you understand people, money and systems — where every business actually lives or dies'},
  arts:{name:'Arts & Humanities', edge:'you can think, argue and communicate — the skills AI is worst at replacing'},
  health:{name:'Health Sciences', edge:'you\'re training in the one field that never goes out of demand, anywhere on earth'},
};

const INTEREST = {
  building:{name:'building things', skill:'electronics + Arduino basics', community:'an engineering / robotics society or makerspace', make:'one working device, however small — a sensor, a charger, a smart switch', resources:[['Arduino Project Hub (free projects)','https://projecthub.arduino.cc'],['GreatScott! on YouTube — practical electronics','https://www.youtube.com/@greatscottlab'],['MIT OpenCourseWare — Circuits','https://ocw.mit.edu']]},
  computers:{name:'computers & code', skill:'one programming language, properly (Python or JavaScript)', community:'GDG chapter or a hackathon team', make:'one small app or website that solves a real problem around you', resources:[['freeCodeCamp (free, phone-friendly)','https://www.freecodecamp.org'],['CS50 by Harvard (free)','https://cs50.harvard.edu/x/'],['The Odin Project (web dev)','https://www.theodinproject.com']]},
  business:{name:'business & money', skill:'selling — one product, one audience, real conversations', community:'Enactus or an entrepreneurship hub', make:'one small offer you actually sell to 10 people', resources:[['Y Combinator Startup School (free)','https://www.startupschool.org'],['HubSpot Academy — marketing (free)','https://academy.hubspot.com'],['Nairametrics — Nigerian business news','https://nairametrics.com']]},
  creating:{name:'creating', skill:'one craft deeply — video editing, design, or writing', community:'a creators\' circle; post weekly where people can see it', make:'30 pieces of work in 30 days, public, imperfect', resources:[['Canva Design School (free)','https://www.canva.com/designschool/'],['CapCut tutorials on YouTube','https://www.youtube.com/results?search_query=capcut+editing+tutorial'],['Google Digital Skills for Africa (free)','https://learndigital.withgoogle.com/digitalskills']]},
  helping:{name:'helping people', skill:'teaching what you know — tutoring is training', community:'a volunteer org or community project', make:'one free class / session for people behind you', resources:[['Khan Academy (teach & learn free)','https://www.khanacademy.org'],['Coursera — free courses to audit','https://www.coursera.org'],['UNICEF Nigeria volunteering','https://www.unicef.org/nigeria']]},
  unsure:{name:'figuring it out', skill:'sampling — one small project each month in different areas', community:'any group that builds things; borrow their energy', make:'three tiny projects in 90 days and notice which one you\'d do for free', resources:[['freeCodeCamp (try code)','https://www.freecodecamp.org'],['Canva Design School (try design)','https://www.canva.com/designschool/'],['Y Combinator Startup School (try business)','https://www.startupschool.org']]},
};

const SUBJECT_PATH = {
  science:{combo:'English, Maths, Physics, Chemistry + Biology (add Further Maths if you can)', opens:'Engineering, Medicine, Pharmacy, Computer Science, Architecture — the widest door in Nigerian admissions', warn:'Dropping Physics or Chemistry closes engineering and most health courses. Keep them even if they\'re hard.'},
  commercial:{combo:'English, Maths, Economics, Commerce/Accounting + Government', opens:'Accounting, Economics, Business Admin, Banking & Finance, Marketing', warn:'Keep Maths strong — it\'s the subject that separates you from the crowd in commercial courses.'},
  arts:{combo:'English, Literature, Government, CRS/IRS + one language or History', opens:'Law, Mass Communication, English, International Relations, Theatre Arts', warn:'Law needs Literature + a strong JAMB score. If law is the dream, protect those two.'},
  mixed:{combo:'English, Maths + your two strongest science/commercial subjects', opens:'Keeps the most doors open while you decide — a deliberate strategy, not indecision', warn:'Mixed is fine in SS1. By SS2, lean into one direction so your JAMB combination is clean.'},
};

let door='undergrad', answers={}, step=0;
const $=id=>document.getElementById(id);
function show(id){document.querySelectorAll('.screen').forEach(s=>s.classList.remove('active'));$(id).classList.add('active');window.scrollTo(0,0);}

document.querySelectorAll('.door').forEach(d=>d.addEventListener('click',()=>{
  door=d.dataset.door; answers={}; step=0; show('quiz'); renderQ();
}));

function renderQ(){
  const qs=DOORS[door], q=qs[step];
  $('bar').style.width=(step/qs.length*100)+'%';
  $('qcount').textContent=`Question ${step+1} of ${qs.length}`;
  $('qtext').textContent=q.text;
  $('back').style.visibility=step===0?'hidden':'visible';
  $('options').innerHTML='';
  q.options.forEach(([val,label])=>{
    const b=document.createElement('button');b.className='opt';b.textContent=label;
    b.onclick=()=>{answers[q.key]=val;step++;step<qs.length?renderQ():renderResult();};
    $('options').appendChild(b);
  });
}
$('back').onclick=()=>{if(step>0){step--;renderQ();}};
$('again').onclick=()=>show('home');

const toolNote=()=>answers.tools==='phone'
  ? 'You only have a phone — that\'s enough to start. Every resource below works on mobile; download on school/office Wi-Fi where you can to save data.'
  : 'You have a laptop — no need to buy anything. Everything below is free.';

function fill(r){
  $('r-title').textContent=r.title;
  $('r-honest').textContent=r.honest;
  $('r-advantage').textContent=r.advantage;
  $('r-semester').innerHTML=r.moves.map(x=>`<li>${x}</li>`).join('')+`<p style="margin-top:10px;color:var(--muted)">${toolNote()}</p>`;
  $('r-year').innerHTML=r.year.map(x=>`<li>${x}</li>`).join('');
  $('r-graduation').textContent=r.target;
  $('r-resources').innerHTML=r.resources.map(([n,u])=>`<li><a href="${u}" target="_blank" rel="noopener">${n}</a></li>`).join('');
  $('r-today').textContent=r.today;
  show('result');
}

function renderResult(){
  const int=INTEREST[answers.interest];
  if(door==='secondary'){
    const p=SUBJECT_PATH[answers.subjects];
    fill({
      title:`Future builder, currently choosing subjects.`,
      honest:`You're at the one stage where a single decision — your subject combination — quietly opens or closes whole careers. Most students choose by what their friends picked or what sounds easy. You're asking first. That already puts you ahead.`,
      advantage:`Your pull toward ${int.name} is data. Subjects give you admission; interests give you direction. The students who win stack both: a combination that keeps doors open, plus one skill growing outside class.`,
      moves:[
        `<strong>Lock your combination:</strong> ${p.combo}. This opens: ${p.opens}.`,
        `<strong>Watch the trap:</strong> ${p.warn}`,
        `<strong>Start ${int.skill}</strong> — 30 minutes a day. By SS3 you'll be years ahead of students who only read textbooks.`,
      ],
      year:[
        `<strong>One skill:</strong> ${int.skill}, slowly and properly.`,
        `<strong>One community:</strong> ${int.community} — or the closest club in your school.`,
        `<strong>One thing made:</strong> ${int.make}. Show it to people.`,
      ],
      target:`Strong WAEC + JAMB in the right combination, one real skill already growing, and a course choice you made with open eyes — not one JAMB made for you.`,
      resources:[['Khan Academy — free Maths/Science lessons','https://www.khanacademy.org'],...int.resources.slice(0,2)],
      today:`Write your subject combination on paper and check it against the course you might want. Then open the first resource and do one lesson.`,
    });
  } else if(door==='graduate'){
    const fam=FAMILY[answers.family];
    const stageNote={
      final:'You\'re at the edge — school structure is ending, and nobody hands you the next timetable. That freedom feels like falling. It\'s actually the first time the map is yours to draw.',
      nysc:'NYSC year is not a waiting room. It\'s the last year someone pays you a small allowance to build your next life. Students who treat it as a building year come out employed or earning; those who wait, wait longer.',
      done:'NYSC is done and the job hasn\'t come. That\'s not a verdict on you — Nigeria\'s job market is brutal. But applications alone won\'t fix it. Proof of work will.',
      working:'You have a job but it\'s not it. Good — income is a platform, not a prison. Build the exit skill on the side, quietly, until it can carry you.',
    }[answers.stage];
    const skillNote={
      proof:'You already have a skill with proof — your job now is visibility: portfolio, LinkedIn, telling people.',
      some:'You have some skill but no proof. Employers and clients buy proof. Your next 90 days are about making your skill visible.',
      certificate:'Honest truth: a certificate alone rarely gets hired in 2026. That\'s fixable in 90 days of focused building — one skill, with proof.',
    }[answers.skills];
    fill({
      title:`${fam.name} graduate building toward ${int.name}.`,
      honest:`${stageNote} ${skillNote}`,
      advantage:`Your degree says ${fam.name.toLowerCase()} — where ${fam.edge}. Stack ${int.name} on top and you stop competing with every graduate holding the same certificate. Rare combinations get hired and get clients.`,
      moves:[
        `<strong>Pick one lane for 90 days:</strong> ${int.skill}. One lane, deep — not five shallow ones.`,
        `<strong>Make proof:</strong> ${int.make}. Public, linkable, showable in an interview.`,
        `<strong>Get visible:</strong> join ${int.community}, fix your LinkedIn headline to say what you do, post your work weekly.`,
      ],
      year:[
        `<strong>One skill:</strong> ${int.skill}, to paid-work standard.`,
        `<strong>One community:</strong> ${int.community} — jobs and clients travel through people.`,
        `<strong>One income test:</strong> sell the skill once, to anyone, for any amount. First money changes everything.`,
      ],
      target: answers.future==='abroad'
        ? `A scholarship-ready profile: proof of work, strong references, and applications submitted — not just planned.`
        : answers.future==='own'
        ? `Your own thing earning real money, however small at first — proof you can create income, not just seek it.`
        : `A proper role (or steady freelance income) built on credential + proof — the combination most graduates never assemble.`,
      resources:int.resources,
      today:`Open the first resource and do the first lesson. Then update your LinkedIn headline to one line: what you do + who it's for.`,
    });
  } else {
    const fam=FAMILY[answers.family];
    const FEELING={
      love:'You actually like your course. That puts you ahead of most students — your job is not to find direction, it\'s to go deeper than the syllabus.',
      okay:'Your course is fine, not fire. That\'s normal. The students who win are the ones who build one strong thing beside the degree.',
      given:'You were given this course — by JAMB, by parents, by life. That is not a life sentence. A degree is a base, not a cage. Plenty of people build their real path beside the course they were handed.',
      hate:'You hate your course. Let\'s not pretend. Two honest options: find the one corner of it you can tolerate and build beside it, or plan a deliberate pivot. Either way, drifting is the only wrong answer.',
    };
    const FUTURE={
      job:'a portfolio and internship experience employers can verify',
      own:'a product or service with real paying users, however small',
      abroad:'a strong GPA, research or project evidence, and scholarship-ready profile',
      stable:'one marketable skill with proof of work, plus your degree',
    };
    fill({
      title:`${fam.name} student who loves ${int.name}.`,
      honest:FEELING[answers.feeling],
      advantage:`Most people pick one lane. You have two: ${fam.name.toLowerCase()} training, where ${fam.edge} — plus a real pull toward ${int.name}. That combination is rare, and rare is valuable. Don't choose between them yet. Stack them.`,
      moves:[
        `Protect your GPA floor. Whatever else you build, don't let the degree collapse — it's your safety net and your credibility.`,
        `Start ${int.skill}. 45 focused minutes a day beats 5 distracted hours on Saturday.`,
        `Join ${int.community}. Direction is contagious — borrow it from people already moving.`,
      ],
      year:[
        `<strong>One skill:</strong> ${int.skill}, to the point where you can show work, not just certificates.`,
        `<strong>One community:</strong> ${int.community} — show up until people know your name.`,
        `<strong>One thing made:</strong> ${int.make}. Finished and public beats perfect and hidden.`,
      ],
      target:`Your degree, plus ${FUTURE[answers.future]}. That combination — credential + proof — is what separates you from thousands of graduates holding only a certificate.`,
      resources:int.resources,
      today:`Open the first resource above and do the first lesson today. Not tomorrow. Direction doesn't come from thinking — it comes from one small finished thing.`,
    });
  }
}

$('share').onclick=()=>{
  const int=INTEREST[answers.interest];
  const who={secondary:'a secondary school student choosing subjects',undergrad:'a university student finding direction',graduate:'a graduate building my next move'}[door];
  const text=`🧭 My Waynext map: I'm ${who}, drawn to ${int.name}. My next 90 days: build ${int.skill} and make proof of work. Find your next way: ${location.href}`;
  window.open('https://wa.me/?text='+encodeURIComponent(text),'_blank');
};
