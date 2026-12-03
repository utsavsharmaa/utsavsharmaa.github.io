/* Aadmiwala · Phase 2 clickable prototype
   Plain JS, hash routing, no build step.
   All agency names, people, numbers and contact details are SAMPLE data. */

/* ---------------- icons ---------------- */
const P = {
  pin:'<path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>',
  brief:'<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 13h18"/>',
  search:'<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
  plus:'<path d="M12 5v14M5 12h14"/>',
  arrow:'<path d="M5 12h14M13 6l6 6-6 6"/>',
  back:'<path d="M19 12H5M11 6l-6 6 6 6"/>',
  check:'<path d="m5 12.5 4.5 4.5L19 7"/>',
  star:'<path d="m12 3 2.8 5.8 6.2.9-4.5 4.4 1 6.3L12 17.5 6.5 20.4l1-6.3L3 9.7l6.2-.9z"/>',
  shield:'<path d="M12 3 4 6v6c0 4.6 3.4 8.3 8 9 4.6-.7 8-4.4 8-9V6z"/><path d="m9 12 2 2 4-4"/>',
  phone:'<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/>',
  users:'<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0M16 4.5a3.5 3.5 0 0 1 0 7M18 14a6.5 6.5 0 0 1 3.5 6"/>',
  file:'<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h6"/>',
  rupee:'<path d="M6 4h12M6 9h12M14 20 7 13h3a4 4 0 0 0 0-9"/>',
  trend:'<path d="m3 17 6-6 4 4 8-8M15 7h6v6"/>',
  mail:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
  menu:'<path d="M4 7h16M4 12h16M4 17h16"/>',
  x:'<path d="M6 6l12 12M18 6 6 18"/>',
  down:'<path d="m6 9 6 6 6-6"/>',
  right:'<path d="m9 6 6 6-6 6"/>',
  clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  id:'<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="9" cy="11" r="2.2"/><path d="M5.5 16a3.5 3.5 0 0 1 7 0M15 10h3M15 14h3"/>',
  globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>',
  chat:'<path d="M4 5h16v11H9l-5 4z"/>',
  zap:'<path d="M13 3 4 14h7l-1 7 9-11h-7z"/>',
  building:'<rect x="5" y="3" width="14" height="18" rx="1"/><path d="M9 7h2M13 7h2M9 11h2M13 11h2M9 15h2M13 15h2"/>',
  sparkle:'<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M6 18l2.5-2.5M15.5 8.5 18 6"/>',
  box:'<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M3 11h18M10 15h4"/>',
  grid:'<rect x="4" y="4" width="7" height="7" rx="1.5"/><rect x="13" y="4" width="7" height="7" rx="1.5"/><rect x="4" y="13" width="7" height="7" rx="1.5"/><rect x="13" y="13" width="7" height="7" rx="1.5"/>',
  alert:'<circle cx="12" cy="12" r="9"/><path d="M12 7.5v5.5M12 16.5v.5"/>',
  info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/>',
  lock:'<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
  user:'<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
  logout:'<path d="M15 4h3a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-3M10 16l-4-4 4-4M6 12h10"/>',
  edit:'<path d="M4 20h4L19 9l-4-4L4 16z"/>',
  eye:'<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
  play:'<path d="M7 5v14l11-7z"/>',
  pause:'<path d="M8 5v14M16 5v14"/>',
  help:'<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.7.3-1 .9-1 1.7M12 17v.5"/>',
  dash:'<path d="M4 13h6V4H4zM14 20h6v-9h-6zM14 4v4h6V4zM4 20h6v-4H4z"/>',
  share:'<circle cx="18" cy="5" r="2.5"/><circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="19" r="2.5"/><path d="m8.2 10.8 7.6-4.4M8.2 13.2l7.6 4.4"/>',
  map:'<path d="M9 4 3 6v14l6-2 6 2 6-2V4l-6 2z"/><path d="M9 4v14M15 6v14"/>',
  bag:'<path d="M5 8h14l-1 12H6z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/>',
  layers:'<path d="m12 3 9 5-9 5-9-5z"/><path d="m3 13 9 5 9-5"/>',
};
const I = (n, s='') => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" ${s}>${P[n]||''}</svg>`;
const LOGO = `<span class="logo"><svg viewBox="0 0 48 36" fill="none" stroke="#E38E27" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"><path d="M3 32 12 7l7 21M7 22h9"/><path d="M19 28 24 14l5 16 9-25"/><path d="M33 5h5.5v5.5"/></svg><span><b>Aadmi</b>wala</span></span>`;

/* ---------------- sample data ---------------- */
const SERVICES = ['Security guards','Housekeeping','Office boys'];
const ROLE = {'Security guards':'Security guard','Housekeeping':'Housekeeping','Office boys':'Office boy'};
const SVC_ICON = {'Security guards':'shield','Housekeeping':'sparkle','Office boys':'bag'};
const CITIES = ['Delhi','Patna','Lucknow','Kolkata','Bengaluru','Mumbai','Pune','Jaipur','Hyderabad'];
const STATE = {Delhi:'Delhi',Patna:'Bihar',Lucknow:'Uttar Pradesh',Kolkata:'West Bengal',Bengaluru:'Karnataka',Mumbai:'Maharashtra',Pune:'Maharashtra',Jaipur:'Rajasthan',Hyderabad:'Telangana'};
const cityLabel = c => STATE[c]===c ? c : `${c}, ${STATE[c]}`;

const AGENCIES = [
  {id:'kaveri',name:'Kaveri Facility Solutions',ini:'KF',area:'Kankarbagh',city:'Patna',svcs:['Housekeeping'],score:9.5,
   short:'Trained housekeeping staff for offices, hospitals and warehouses. Police-verified, PF/ESI covered, replacement within 48 hours.',
   about:'Kaveri Facility Solutions supplies trained housekeeping staff to offices, hospitals and warehouses across Patna. Staff come in uniform, with a supervisor for larger sites and monthly attendance reports.',
   tags:['Offices','Hospitals','Warehouses','Day & night shifts'],min:'2 staff',contract:'Monthly, 15 days notice',repl:'Within 48 hours',
   lead:{name:'Neha Verma',ini:'NV',yrs:'8 years',txt:'Neha manages client accounts for Kaveri across Patna. She handles quotes, selection visits and replacements.'},
   perf:['86%','13','25','2']},
  {id:'shieldline',name:'Shieldline Security Services',ini:'SS',area:'Saket',city:'Delhi',svcs:['Security guards'],score:9.2,
   short:'Licensed security agency with ex-servicemen supervisors. Day and night shifts for malls, offices and housing societies.',
   about:'Shieldline supplies licensed security guards in South Delhi, with ex-servicemen supervisors on every site and day and night shift cover.',
   tags:['Malls','Offices','Housing societies','Night shifts'],min:'4 staff',contract:'Monthly, 30 days notice',repl:'Within 48 hours',
   lead:{name:'Amit Rawat',ini:'AR',yrs:'6 years',txt:'Amit looks after Shieldline clients across Delhi. He handles quotes, selection visits and replacements.'},
   perf:['82%','17','41','3']},
  {id:'ganga',name:'Ganga Manpower Services',ini:'GM',area:'Gomti Nagar',city:'Lucknow',svcs:['Office boys'],score:8.9,
   short:'Office boys on monthly contracts, with uniforms, attendance tracking and one monthly invoice.',
   about:'Ganga Manpower places office boys for front desks, pantries and errands in Lucknow, on monthly contracts with uniforms and attendance tracking.',
   tags:['Offices','Banks','Clinics'],min:'1 staff',contract:'Monthly, 15 days notice',repl:'Within 72 hours',
   lead:{name:'Sana Qureshi',ini:'SQ',yrs:'5 years',txt:'Sana manages Ganga clients in Lucknow. She handles quotes, selection visits and replacements.'},
   perf:['79%','9','14','1']},
  {id:'sahyog',name:'Sahyog Workforce Pvt Ltd',ini:'SW',area:'Salt Lake',city:'Kolkata',svcs:['Housekeeping'],score:8.7,
   short:'Housekeeping crews for factories and corporate campuses, with a supervisor per site.',
   about:'Sahyog runs housekeeping crews for factories and corporate campuses around Kolkata, with one supervisor on every site.',
   tags:['Factories','Campuses','Supervisor per site'],min:'5 staff',contract:'Quarterly',repl:'Within 48 hours',
   lead:{name:'Arpita Das',ini:'AD',yrs:'7 years',txt:'Arpita manages Sahyog clients in Kolkata. She handles quotes, selection visits and replacements.'},
   perf:['80%','11','32','2']},
  {id:'trustpoint',name:'TrustPoint Guards',ini:'TG',area:'Whitefield',city:'Bengaluru',svcs:['Security guards'],score:null,
   short:'Uniformed guards for tech parks and warehouses, with a 24×7 control room.',
   about:'TrustPoint supplies uniformed guards for tech parks and warehouses in East Bengaluru, backed by a 24×7 control room.',
   tags:['Tech parks','Warehouses','24×7 control room'],min:'3 staff',contract:'Monthly, 30 days notice',repl:'Within 48 hours',
   lead:{name:'Kiran Rao',ini:'KR',yrs:'3 years',txt:'Kiran manages TrustPoint clients in Bengaluru. He handles quotes, selection visits and replacements.'},
   perf:null},
  {id:'nirmal',name:'Nirmal Housekeeping Co.',ini:'NH',area:'Andheri East',city:'Mumbai',svcs:['Housekeeping','Office boys'],score:8.4,
   short:'Daily and deep-cleaning crews for offices and retail stores.',
   about:'Nirmal supplies daily and deep-cleaning crews, and office boys, for offices and retail stores in Mumbai.',
   tags:['Offices','Retail stores','Deep cleaning'],min:'2 staff',contract:'Monthly, 15 days notice',repl:'Within 72 hours',
   lead:{name:'Rohan Patil',ini:'RP',yrs:'4 years',txt:'Rohan manages Nirmal clients in Mumbai. He handles quotes, selection visits and replacements.'},
   perf:['77%','8','19','2']},
];
const byId = id => AGENCIES.find(a=>a.id===id);

/* ---------------- state ---------------- */
const S = {
  search:{city:'Patna',service:'Security guards'},
  hire:{role:'Security guard',city:'Patna, Bihar',site:'',headcount:'',start:'',req:'',
        shift:'Night shift',len:'12 hours',days:'6 days',budget:'',contract:'6 months',inc:['Uniform','PF & ESI'],
        name:'',desig:'',company:'',email:'',phone:'',gst:'',callme:true,terms:false, agency:null},
  join:{name:'',email:'',dial:'+91',phone:'',agency:'',staff:'',main:'',other:'',about:'',country:'India',state:'',city:''},
  pending:null,                 // email of an agency that signed up and is under review
  user:null,                    // logged-in agency
  failNext:false,               // prototype toggle: make the next send fail
  services:[
    {id:1,name:'Housekeeping staff',icon:'sparkle',area:'Kankarbagh, Patna',desc:'Trained housekeeping staff for offices, hospitals and warehouses. 8-hour shifts.',cities:'Patna, Gaya, Muzaffarpur',status:'live'},
    {id:2,name:'Office boys',icon:'bag',area:'Kankarbagh, Patna',desc:'Office boys for front desk, pantry and errands, on monthly contracts.',cities:'Patna',status:'paused'},
    {id:3,name:'Security guards',icon:'shield',area:'Kankarbagh, Patna',desc:'Not approved: [TO FILL: reason]. Edit it and send again.',cities:'Patna',status:'rejected'},
    {id:4,name:'Housekeeping staff',icon:'sparkle',area:'Gaya',desc:'Waiting for Aadmiwala to check it.',cities:'Gaya',status:'review'},
  ],
  profile:{agency:'Kaveri Facility Solutions',owner:'Rakesh Sinha',email:'rakesh@kaverifacility.in',phone:'+91 98XXX XX481',staff:'120',main:'Housekeeping',about:'Trained housekeeping staff for offices, hospitals and warehouses across Patna.',city:'Patna',state:'Bihar'},
};
const DEMO_LOGIN = {email:'rakesh@kaverifacility.in',pw:'demo1234'};

/* ---------------- helpers ---------------- */
const $ = (s,r=document)=>r.querySelector(s);
const $$ = (s,r=document)=>[...r.querySelectorAll(s)];
const esc = s => String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const go = h => { location.hash = h; };
function toast(msg){ $$('.toast').forEach(t=>t.remove()); const t=document.createElement('div'); t.className='toast'; t.innerHTML=I('check')+esc(msg); document.body.appendChild(t); setTimeout(()=>t.remove(),2600); }
function sampleTag(){ return `<span class="sample">Illustrative data</span>`; }
function svcPill(s){ return `<span class="pill p-saf">${esc(s)}</span>`; }
function scoreLine(a){ return a.score ? `<span class="score">${I('star')} ${a.score}/10 <small>Aadmiwala score</small></span>` : `<span class="small muted">No score yet</span>`; }

/* ---------------- layout parts ---------------- */
function nav(active=''){
  const L = (h,t,k)=>`<a href="${h}" class="${active===k?'on':''}">${t}</a>`;
  return `<header class="nav"><div class="wrap">
    <a href="#/">${LOGO}</a>
    <nav class="nav-links">
      ${L('#/agencies','Find agencies','agencies')}${L('#/about','About us','about')}${L('#/faqs','FAQs','faqs')}
      <span class="callus"><a href="javascript:void 0" data-act="callus">Call us ${I('down','style="width:13px;height:13px"')}</a>
        <div class="drop" id="calldrop">
          <div class="row"><span class="ico">${I('phone')}</span><div><b class="small">+91 98XXX XX210</b><div class="xs muted">Mon–Sat, 9 AM to 7 PM</div></div></div>
          <div class="row"><span class="ico">${I('mail')}</span><div class="small">support@aadmiwala.com</div></div>
          <button class="btn btn-s btn-sm btn-block" style="margin-top:8px" data-act="callback">Get a call back</button>
        </div></span>
      ${L('#/join','Join as an agency','join')}
    </nav>
    <div class="nav-right">
      <a href="#/login" class="btn btn-g btn-sm hide-m">Log in</a>
      <a href="#/hire" class="btn btn-d btn-sm">${I('arrow')} Hire staff</a>
      <button class="menu-btn" data-act="menu" aria-label="Menu">${I('menu','style="width:18px;height:18px"')}</button>
    </div></div></header>
    <div class="mobile-menu" id="mmenu">
      <a href="#/agencies">Find agencies</a><a href="#/about">About us</a><a href="#/faqs">FAQs</a>
      <a href="javascript:void 0" data-act="callback">Get a call back</a><a href="#/join">Join as an agency</a><a href="#/login">Log in</a>
      <a href="#/hire" class="btn btn-p btn-block" style="margin-top:18px;color:#fff;border:0">Hire staff</a>
    </div>`;
}
function footer(){
  return `<footer class="footer"><div class="wrap">
    <div class="cols">
      <div>${LOGO}<p class="small" style="margin:14px 0 12px;max-width:280px">Verified staffing agencies for every business, in every city. One vendor, one contract, one invoice.</p>
        <p class="xs" style="display:flex;gap:6px;align-items:center">${I('pin','style="width:13px;height:13px"')} A/3 PC Colony, Kankarbagh, Patna, Bihar</p></div>
      <div><h5>For businesses</h5><a href="#/hire">Hire staff</a><a href="#/agencies">Find agencies</a><a href="javascript:void 0" data-act="callback">Get a call back</a><a href="#/faqs">FAQs</a></div>
      <div><h5>For agencies</h5><a href="#/join">Join as an agency</a><a href="#/login">Agency login</a><a href="#/account/services">Your services</a><a href="#/help">Help</a></div>
      <div><h5>Services</h5>${SERVICES.map(s=>`<a href="#/agencies?service=${encodeURIComponent(s)}">${s}</a>`).join('')}</div>
      <div><h5>Company</h5><a href="#/about">About us</a><a href="#/blog">Blog</a><a href="javascript:void 0" data-act="callback">Contact</a><a href="javascript:void 0">support@aadmiwala.com</a></div>
    </div>
    <div class="bottom"><span>© 2026 Aadmiwala. All rights reserved.</span>
      <div><a href="#/terms">Terms &amp; Conditions</a><a href="#/tos">Terms of Service</a><a href="#/privacy">Privacy Policy</a></div></div>
  </div></footer>`;
}
function page(active, body){ return nav(active) + `<main>${body}</main>` + footer(); }

function agencyCard(a){
  const vpill = a.score ? `<span class="pill p-ok">Verified</span>` : `<span class="pill p-info">New to Aadmiwala</span>`;
  return `<div class="card acard" data-go="#/agency/${a.id}">
    <div class="top"><div class="avatar">${a.ini}</div><div><h4>${esc(a.name)}</h4><div class="loc">${I('pin')} ${a.area}, ${a.city}</div></div></div>
    <div style="display:flex;gap:6px;flex-wrap:wrap"><span class="pill p-saf">${a.svcs.join(' · ')}</span>${vpill}</div>
    <p class="desc">${esc(a.short)}</p>
    <div class="foot">${scoreLine(a)}<a class="btn btn-s btn-sm" href="#/agency/${a.id}">View agency</a></div></div>`;
}

/* ---------------- pages ---------------- */
function Home(){
  const feat = ['kaveri','shieldline','ganga'].map(byId);
  return page('', `
  <section class="hero"><div class="wrap">
    <span class="eyebrow">Verified staffing agencies</span>
    <h1>Connect. Simplify. Succeed.</h1>
    <p class="sub">Verified staffing agencies for every business, in every city.</p>
    <div class="ticks"><span>${I('check')} One vendor</span><span>${I('check')} One contract</span><span>${I('check')} One invoice</span></div>
    <div class="searchbar">
      <div class="sfield" data-act="picker"><span>${I('pin')}</span><div><small>City</small><b>${esc(cityLabel(S.search.city))}</b></div></div>
      <div class="sfield" data-act="picker"><span>${I('brief')}</span><div><small>Service</small><b>${esc(S.search.service)}</b></div>${I('down','style="width:14px;height:14px;color:var(--muted)"')}</div>
      <button class="btn btn-p" data-act="search">${I('search')} Search</button>
    </div>
    <div class="popular">Popular:
      ${SERVICES.map(s=>`<button class="chip ${s===S.search.service?'on':''}" data-act="quick" data-s="${s}">${I(SVC_ICON[s])} ${s}</button>`).join('')}
      <a class="chip" href="#/agencies">${I('arrow')} View all</a></div>
  </div></section>

  <section class="section tint" style="padding-top:64px"><div class="wrap">
    <div style="display:flex;align-items:flex-end;gap:16px;flex-wrap:wrap" class="sec-head">
      <div style="flex:1"><span class="eyebrow">Featured agencies</span><h2>Verified partners near you</h2><p>Every agency is checked by Aadmiwala before it is listed. ${sampleTag()}</p></div>
      <a href="#/agencies" class="btn btn-s">View all agencies</a></div>
    <div class="grid g3">${feat.map(agencyCard).join('')}</div>
  </div></section>

  <section class="section white"><div class="wrap">
    <div class="sec-head center"><span class="eyebrow">How it works</span><h2>Hire staff in 4 simple steps</h2><p>Everything you need to staff every site, faster.</p></div>
    <div class="grid g4">
      ${[['file','Share your requirement','Tell us the role, headcount, shift and city. It takes two minutes.'],
         ['users','We match verified agencies','Aadmiwala sends your request to checked agencies in your city.'],
         ['check','Select your staff','The agency brings interviewed, checked staff to your site. You pick.'],
         ['rupee','Staff join, one invoice','Your staff start work. You pay one monthly invoice to Aadmiwala.']]
        .map((s,i)=>`<div class="soft step-card"><span class="num">0${i+1}</span><span class="ic">${I(s[0])}</span><h4>${s[1]}</h4><p>${s[2]}</p></div>`).join('')}
    </div>
    <div class="center" style="margin-top:28px"><a href="#/hire" class="btn btn-p btn-lg">${I('plus')} Share your requirement</a></div>
  </div></section>

  <section class="section tint"><div class="wrap">
    <div class="sec-head"><span class="eyebrow">The problem</span><h2>Why hiring through agencies is hard</h2><p>The problems Aadmiwala solves for businesses.</p></div>
    <div class="grid g5">
      ${[['trend','Changing needs','Staff needs go up and down. Most agencies cannot scale with you.'],
         ['shield','Quality and reliability','You rarely know if an agency checks its people.'],
         ['users','Too many vendors','Ten cities often means ten agencies, contracts and invoices.'],
         ['file','Legal and compliance','PF, ESI and labour rules change from state to state.'],
         ['search','Finding the right people','The right guard or housekeeper is hard to find fast.']]
        .map(s=>`<div class="card pad"><span class="ico">${I(s[0])}</span><h4 style="font-size:14.5px;margin:14px 0 6px">${s[1]}</h4><p class="small muted">${s[2]}</p></div>`).join('')}
    </div>
    <div class="dark-band" style="margin-top:36px">
      <div><span class="eyebrow">One-stop solution</span><h2>One partner for all your staffing</h2>
        <p>Stop searching for a new agency in every city. Aadmiwala finds, checks and manages verified agencies for you, so you deal with one team.</p>
        <button class="btn btn-p" style="margin-top:20px" data-act="callback">${I('plus')} Speak with us</button></div>
      <div class="dark-list"><div>${I('check')} One account manager for every site</div><div>${I('check')} One contract, one monthly invoice</div><div>${I('check')} Replacement within 48 hours</div></div>
    </div>
  </div></section>

  <section class="section white"><div class="wrap">
    <div class="sec-head"><span class="eyebrow">Why Aadmiwala</span><h2>What you get with Aadmiwala</h2></div>
    <div class="grid g5">
      ${[['Customization','Staffing that fits your company’s culture, shifts and expectations.'],['Quality','Every candidate is screened and checked for the skills the job needs.'],
         ['Reliability','Dependable staff who show up and do the job well.'],['Efficiency','Fast matching, so your sites are never short of people.'],['Support','We stay with you after placement and fix problems quickly.']]
        .map((s,i)=>`<div class="soft pad"><div class="bignum">${i+1}</div><h4 style="font-size:14.5px;margin:8px 0 6px">${s[0]}</h4><p class="small muted">${s[1]}</p></div>`).join('')}
    </div>
  </div></section>

  <section class="section tint"><div class="wrap center">
    <div class="sec-head"><span class="eyebrow">Flexible staffing</span><h2>Flexible staffing for every business need</h2><p>Steady support or extra hands for a few weeks. Choose what fits.</p></div>
    <div class="popular" style="max-width:760px;margin:0 auto">
      ${[['star','Top-rated agencies'],['rupee','Single vendor, single payment'],['file','Single contract'],['grid','Hybrid solutions'],['globe','One vendor, many cities'],['chat','Simple communication'],['zap','Zero brokerage'],['building','Enterprise solutions']]
        .map(c=>`<span class="chip" style="cursor:default">${I(c[0])} ${c[1]}</span>`).join('')}
    </div>
    <div style="margin-top:22px"><span class="chip" style="cursor:default;background:#FFF7ED;border-color:#F4DDBF">${I('star')}${I('star')}${I('star')}${I('star')}${I('star')} <b>Your trusted partner for staffing in every city</b></span></div>
  </div></section>

  <section class="section white"><div class="wrap">
    <div class="grid" style="grid-template-columns:1fr 1.6fr;gap:40px" id="faqgrid">
      <div><span class="eyebrow">FAQs</span><h2 style="font-size:34px;margin-top:12px">Questions businesses ask</h2><p class="muted" style="margin-top:8px">Can’t find your answer? <button class="link" data-act="callback">Call us</button> and we’ll help.</p></div>
      ${faqList(FAQ_BIZ.slice(0,5), 0)}
    </div>
  </div></section>

  <section class="section tint" id="tell"><div class="wrap">
    <div class="grid" style="grid-template-columns:1fr 1.6fr;gap:40px" id="tellgrid">
      <div><span class="eyebrow">Let’s connect</span><h2 style="font-size:34px;margin-top:12px">Tell us what you need</h2>
        <p class="muted" style="margin:10px 0 18px">Share a few details and our team will call you within 2 hours.</p>
        <div class="small" style="display:grid;gap:10px">
          <span style="display:flex;gap:10px;align-items:center">${I('phone','style="width:15px;height:15px;color:var(--saffron)"')} +91 98XXX XX210</span>
          <span style="display:flex;gap:10px;align-items:center">${I('mail','style="width:15px;height:15px;color:var(--saffron)"')} support@aadmiwala.com</span>
          <span style="display:flex;gap:10px;align-items:center">${I('pin','style="width:15px;height:15px;color:var(--saffron)"')} A/3 PC Colony, Kankarbagh, Patna</span></div></div>
      <form class="card pad" id="quickform" novalidate>
        <div class="form-grid">
          ${fld('qname','Full name','text','Arjun Mehra')}${fld('qemail','Work email','email','arjun@northline.example')}
          ${fld('qphone','Phone number','tel','+91 98XXX XX481')}
          <div class="field"><label>Location</label><select class="input" id="qcity">${CITIES.map(c=>`<option ${c===S.search.city?'selected':''}>${cityLabel(c)}</option>`).join('')}</select></div>
          <div class="field"><label>Service</label><select class="input" id="qsvc">${SERVICES.map(s=>`<option ${s===S.search.service?'selected':''}>${s}</option>`).join('')}</select></div>
          ${fld('qhc','Headcount','number','12')}
          <div class="field full"><label>Requirement</label><input class="input" id="qreq" placeholder="Day and night guards for our warehouse gate"></div>
        </div>
        <div class="flow-foot"><span class="grow xs muted">We reply within 2 hours on working days.</span><button class="btn btn-p" type="submit">${I('plus')} Submit</button></div>
      </form>
    </div>
  </div></section>`);
}
function fld(id,label,type,ph,val='',full=false,err='Please fill this in'){
  return `<div class="field ${full?'full':''}" data-f="${id}"><label for="${id}">${label}</label><input class="input" id="${id}" type="${type}" placeholder="${esc(ph)}" value="${esc(val)}"><span class="errtxt">${err}</span></div>`;
}

const FAQ_BIZ = [
  ['What services does Aadmiwala offer?','Security guards, housekeeping staff and office boys, supplied by verified agencies in your city.'],
  ['What makes Aadmiwala different from other staffing agencies?','You deal with one partner in every city: one account manager, one contract and one monthly invoice. Aadmiwala checks every agency before it is listed and shows its score publicly.'],
  ['How do you screen and check candidates?','Every worker has a phone interview, a skills check, police verification and Aadhaar KYC. The agency or the Aadmiwala team does this before anyone reaches you.'],
  ['Which industries do you work with?','Offices, warehouses, hospitals, retail stores, factories and housing societies. Tell us your site and we will match the right agency.'],
  ['Do you offer temporary or contract staffing?','Yes. You can ask for steady monthly staff or extra hands for a few weeks. Choose the contract length in the Hire staff form.'],
  ['Can I meet the staff before they join?','Yes. The agency brings a shortlist of checked staff to your site for a selection visit, and you pick who joins.'],
  ['What if a worker doesn’t work out?','Tell your account lead. Agencies on Aadmiwala commit to a replacement time, shown on each agency page.'],
  ['Do I need an account to hire?','No. Send a request or ask for a call back. Aadmiwala gets it by email and calls you.'],
];
const FAQ_AGENCY = [
  ['Who can join as an agency?','Staffing agencies that supply security guards, housekeeping staff or office boys.'],
  ['How long does the check take?','Aadmiwala checks your agency details after you sign up. You can’t log in until your agency is approved. Timing: [TO FILL].'],
  ['How do I get requests?','Aadmiwala emails you when a business in your city needs staff from you.'],
  ['Why is my service “In review”?','Every new or edited service is checked by Aadmiwala before businesses can see it.'],
  ['How do I change my cities or services?','Log in and go to Your services. Add a new service, edit one, or pause it.'],
];
function faqList(list, openIdx=-1, white=false){
  return `<div class="faq">${list.map((q,i)=>`<div class="faq-item ${white?'white':''} ${i===openIdx?'open':''}" data-act="faq"><div class="faq-q"><span>${q[0]}</span><span>${i===openIdx?'×':'+'}</span></div><div class="faq-a">${q[1]}</div></div>`).join('')}</div>`;
}

function Agencies(q){
  const city = q.get('city') || 'All cities', svc = q.get('service') || 'All services', term = (q.get('q')||'').trim();
  let list = AGENCIES.filter(a => (city==='All cities'||a.city===city) && (svc==='All services'||a.svcs.includes(svc)) &&
    (!term || (a.name+' '+a.svcs.join(' ')+' '+a.city).toLowerCase().includes(term.toLowerCase())));
  const link = (c,s,t=term)=>`#/agencies?city=${encodeURIComponent(c)}&service=${encodeURIComponent(s)}${t?'&q='+encodeURIComponent(t):''}`;
  return page('agencies', `
  <section class="phead"><div class="wrap">
    <div class="crumbs"><a href="#/">Home</a> › <span>Find agencies</span></div>
    <div style="display:flex;gap:20px;align-items:flex-end;flex-wrap:wrap">
      <div style="flex:1"><h1>Verified agencies near you</h1><p class="muted" style="margin-top:8px;max-width:520px">Every agency is checked by Aadmiwala. Pick one, or send one request and we match you.</p></div>
      <a href="#/hire" class="btn btn-p">${I('plus')} Hire staff</a></div>
    <form class="searchbar" id="asearch" style="max-width:none;margin-top:22px">
      <div class="sfield" style="flex:0 0 auto"><span>${I('pin')}</span><select class="input" id="acity" style="border:0;padding:4px;background:transparent;box-shadow:none"><option>All cities</option>${CITIES.map(c=>`<option ${c===city?'selected':''}>${c}</option>`).join('')}</select></div>
      <div class="sfield" style="cursor:text"><span>${I('search')}</span><input id="aq" class="input" style="border:0;padding:4px;box-shadow:none" placeholder="Search agency name or service" value="${esc(term)}"></div>
      <button class="btn btn-d" type="submit">Search</button></form>
  </div></section>
  <section style="padding:28px 0 70px"><div class="wrap">
    <div class="filters"><span>City</span>${['All cities',...CITIES].map(c=>`<a class="chip ${c===city?'on':''}" href="${link(c,svc)}">${c}</a>`).join('')}</div>
    <div class="filters"><span>Service</span>${['All services',...SERVICES].map(s=>`<a class="chip ${s===svc?'on':''}" href="${link(city,s)}">${s==='All services'?I('grid'):I(SVC_ICON[s])} ${s}</a>`).join('')}</div>
    <div class="results-bar"><h3>${list.length} agenc${list.length===1?'y':'ies'}</h3>${sampleTag()}<span style="margin-left:auto" class="small muted">Sort by <b style="color:var(--ink)">Aadmiwala score</b></span></div>
    ${list.length ? `<div class="grid g3">${list.sort((a,b)=>(b.score||0)-(a.score||0)).map(agencyCard).join('')}</div>`
      : `<div class="card empty"><div class="ico">${I('search')}</div><h3 style="font-size:20px">No agencies here yet</h3>
         <p class="muted" style="margin:8px auto 20px;max-width:420px">We don’t have a verified ${svc==='All services'?'':esc(svc.toLowerCase())+' '}agency in ${city==='All cities'?'this search':esc(city)} yet. Send your requirement and Aadmiwala will find one for you.</p>
         <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap"><a class="btn btn-p" href="#/hire">${I('plus')} Hire staff</a><a class="btn btn-s" href="#/agencies">Clear filters</a></div></div>`}
    <div class="cta-band" style="margin-top:40px"><div class="grow"><h3>Not sure which agency fits?</h3><p>Send one request. Aadmiwala matches you with verified agencies.</p></div>
      <button class="btn btn-s" data-act="callback">Get a call back</button><a class="btn btn-p" href="#/hire">${I('plus')} Hire staff</a></div>
  </div></section>`);
}

function Agency(id){
  const a = byId(id); if(!a) return NotFound();
  const more = AGENCIES.filter(x=>x.id!==id && x.score).slice(0,3);
  return page('agencies', `
  <section class="phead"><div class="wrap">
    <div class="crumbs"><a href="#/">Home</a> › <a href="#/agencies">Find agencies</a> › <span style="color:var(--ink);font-weight:600">${esc(a.name)}</span></div>
    <div class="ag-head"><div class="avatar xl">${a.ini}</div>
      <div style="flex:1"><div style="display:flex;gap:12px;align-items:center;flex-wrap:wrap"><h1>${esc(a.name)}</h1>${a.score?'<span class="pill p-ok">Verified agency</span>':'<span class="pill p-info">New to Aadmiwala</span>'}</div>
        <div class="meta"><span>${I('pin')} ${a.area}, ${cityLabel(a.city)}</span><span>${I('clock')} Updated 2 days ago</span>${a.svcs.map(svcPill).join('')}${sampleTag()}</div></div>
      <div style="display:flex;gap:10px"><button class="btn btn-s" data-act="share">${I('share')} Share</button><button class="btn btn-p" data-act="request" data-id="${a.id}">${I('plus')} Request staff</button></div></div>
  </div></section>
  <section style="padding:32px 0 70px"><div class="wrap">
    <div class="two-col">
      <div style="display:grid;gap:20px">
        <div class="card pad"><h3 style="font-size:18px;margin-bottom:8px">About the agency</h3><p class="muted small" style="font-size:14px">${esc(a.about)}</p>
          <div class="tags" style="margin-top:14px">${a.tags.map(t=>`<span class="tag">${t}</span>`).join('')}</div></div>
        <div class="card pad"><h3 style="font-size:18px">How every worker is screened</h3><p class="small muted" style="margin:4px 0 16px">Before anyone reaches your site.</p>
          <div class="grid g3">${[['phone','Phone interview and skills check','Done by the agency or the Aadmiwala team.'],['id','Police verification and Aadhaar KYC','Documents checked before deployment.'],['users','Selection visit at your site','Shortlisted staff visit. You pick who joins.']]
            .map(s=>`<div class="screen-step"><span class="ico">${I(s[0])}</span><h5>${s[1]}</h5><p>${s[2]}</p></div>`).join('')}</div></div>
        <div class="card pad"><div style="display:flex;justify-content:space-between"><h3 style="font-size:18px">Performance on Aadmiwala</h3><span class="xs muted">Last 90 days</span></div>
          ${a.perf ? `<div class="grid g4" style="margin-top:16px">${[['Requests filled',a.perf[0]],['Requests handled',a.perf[1]],['Staff deployed',a.perf[2]],['Replacements',a.perf[3]]].map(k=>`<div class="kpi"><b>${k[1]}</b><span>${k[0]}</span></div>`).join('')}</div>`
            : `<div class="alert a-info" style="margin-top:14px">${I('info')}<div><b>New to Aadmiwala</b>This agency is verified but has no requests on Aadmiwala yet, so it shows no score.</div></div>`}</div>
      </div>
      <div style="display:grid;gap:18px">
        <div class="card pad">
          <div class="scorebox"><span class="ico">${I('star')}</span><div>${a.score?`<b>${a.score}/10</b><div class="xs muted">Aadmiwala score</div>`:`<b style="font-size:17px">No score yet</b><div class="xs muted">New to Aadmiwala</div>`}</div></div>
          <div style="margin:12px 0"><div class="kv"><span>${I('users')} Minimum order</span><span>${a.min}</span></div><div class="kv"><span>${I('file')} Contract</span><span>${a.contract}</span></div><div class="kv"><span>${I('zap')} Replacement</span><span>${a.repl}</span></div></div>
          <button class="btn btn-p btn-block" data-act="request" data-id="${a.id}">${I('plus')} Request staff from this agency</button>
          <p class="xs muted center" style="margin-top:10px">Free to request. You get a quote first.</p></div>
        <div class="card pad"><p class="xs muted">Your account lead</p>
          <div style="display:flex;gap:12px;align-items:center;margin:10px 0"><div class="avatar">${a.lead.ini}</div><div><b>${a.lead.name}</b><div class="xs muted">Account lead · ${a.lead.yrs}</div></div></div>
          <p class="small muted">${a.lead.txt}</p>
          <button class="btn btn-s btn-block" style="margin-top:14px" data-act="callback" data-id="${a.id}">Get a call back</button></div>
      </div>
    </div>
    <div style="display:flex;align-items:flex-end;margin:56px 0 18px"><div style="flex:1"><span class="eyebrow">Featured agencies</span><h2 style="font-size:28px;margin-top:10px">More verified partners</h2></div><a href="#/agencies" class="link">View all</a></div>
    <div class="grid g3">${more.map(m=>`<a class="card pad" href="#/agency/${m.id}" style="display:block"><div style="display:flex;gap:10px;align-items:center"><div class="avatar sm">${m.ini}</div><div><b class="small">${m.name}</b><div class="xs muted">${m.area}, ${m.city}</div></div></div>
      <div style="display:flex;justify-content:space-between;align-items:center;margin-top:12px">${svcPill(m.svcs[0])}<span class="score small">${I('star')} ${m.score}/10</span></div></a>`).join('')}</div>
    <h2 style="font-size:28px;margin:56px 0 18px">FAQs</h2>${faqList(FAQ_BIZ.slice(2,8).filter((_,i)=>i!==1), 0, true)}
  </div></section>`);
}

/* ----- Hire staff (3 steps) ----- */
const HIRE_STEPS = ['Role & location','Shift & pay','Your details'];
function stepper(steps, cur){
  return `<div class="stepper">${steps.map((s,i)=>{
    const n=i+1, st = n<cur?'done':n===cur?'on':'';
    return `${i?`<span class="st-line ${n<=cur?'done':''}"></span>`:''}<span class="st ${st}"><i>${n<cur?I('check'):n}</i>${s}</span>`;}).join('')}</div>
    <div class="mstep"><div class="lbl"><b>Step ${cur} of ${steps.length} · ${steps[cur-1]}</b><span class="muted">${cur<steps.length?'Next: '+steps[cur]:'Last step'}</span></div><div class="bar"><i style="width:${cur/steps.length*100}%"></i></div></div>`;
}
function hireSummary(){
  const h=S.hire, ag=h.agency?byId(h.agency):null, cityName=(h.city||'').split(',')[0];
  const n = AGENCIES.filter(a=>a.city===cityName && a.svcs.some(s=>ROLE[s]===h.role)).length;
  const rows=[['Role',h.role],['City',h.city],['Headcount',h.headcount],['Start',fmtDate(h.start)],['Shift',h.shift&&h.len&&S._hstep>1?`${h.shift.replace(' shift','')} · ${h.len.replace(' hours',' hrs')}`:''],['Budget',S._hstep>1?h.budget:''],['Contact',h.name]];
  return `<div class="card sum"><h4>Your requirement</h4>
    ${ag?`<div class="sum-row"><span>Agency</span><span>${ag.name}</span></div>`:''}
    ${rows.map(r=>`<div class="sum-row"><span>${r[0]}</span><span>${esc(r[1])||'—'}</span></div>`).join('')}
    <div class="note-hub">${I('users')}<span>${n?`${n} verified agenc${n>1?'ies':'y'} on Aadmiwala suppl${n>1?'y':'ies'} ${esc(h.role.toLowerCase())}s in ${esc(cityName)}`:`Aadmiwala will find a verified agency in ${esc(cityName)} for you`} <i style="opacity:.75">(sample count)</i></span></div></div>
    <div class="soft next-list" style="margin-top:16px"><h5>What happens next</h5>
      <div><i>1</i>Aadmiwala gets your requirement by email</div><div><i>2</i>We call you back within 2 hours</div><div><i>3</i>Get a quote, select staff at your site, deploy</div></div>
    <div class="helper"><span class="avatar sm" style="width:26px;height:26px;font-size:10px">PN</span> Questions? Priya Nair · +91 98XXX XX210</div>`;
}
function fmtDate(d){ if(!d) return ''; const x=new Date(d+'T00:00'); return isNaN(x)?d:x.toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric'}); }

function Hire(step){
  step = +step||1; S._hstep=step; const h=S.hire;
  let body='';
  if(step===1) body = `<h3>What role are you hiring for?</h3>
    <div style="display:flex;gap:10px;flex-wrap:wrap;margin-bottom:18px">${['Security guard','Housekeeping','Office boy'].map(r=>`<button type="button" class="chip ${h.role===r?'on':''}" data-act="hrole" data-v="${r}">${I(r==='Security guard'?'shield':r==='Housekeeping'?'sparkle':'bag')} ${r}</button>`).join('')}</div>
    <div class="form-grid">
      <div class="field" data-f="city"><label>City</label><select class="input" id="city">${CITIES.map(cityLabel).map(c=>`<option ${c===h.city?'selected':''}>${c}</option>`).join('')}</select></div>
      ${fld('site','Site / location','text','Northline Warehouse, Fatuha',h.site)}
      ${fld('headcount','Headcount','number','12',h.headcount,false,'Enter how many people you need')}
      ${fld('start','Start date','date','',h.start,false,'Pick a start date')}
      <div class="field full"><label>Requirements (optional)</label><textarea class="input" id="req" placeholder="Ex-servicemen preferred. Must be comfortable with night shifts and basic register entries in Hindi.">${esc(h.req)}</textarea></div>
    </div>`;
  if(step===2) body = `<h3>When do you need them?</h3>
    <div style="display:flex;gap:10px;flex-wrap:wrap;margin-bottom:18px">${['Day shift','Night shift','Rotational','General (9 to 6)'].map(r=>`<button type="button" class="chip ${h.shift===r?'on':''}" data-act="hshift" data-v="${r}">${r}</button>`).join('')}</div>
    <div class="form-grid">
      <div class="field"><label>Shift length</label><select class="input" id="len">${['8 hours','10 hours','12 hours'].map(o=>`<option ${o===h.len?'selected':''}>${o}</option>`).join('')}</select></div>
      <div class="field"><label>Days per week</label><select class="input" id="days">${['5 days','6 days','7 days'].map(o=>`<option ${o===h.days?'selected':''}>${o}</option>`).join('')}</select></div>
      ${fld('budget','Budget per person / month','text','₹14,000 – ₹16,000',h.budget,false,'Enter a budget range')}
      <div class="field"><label>Contract length</label><select class="input" id="contract">${['1 month','3 months','6 months','12 months'].map(o=>`<option ${o===h.contract?'selected':''}>${o}</option>`).join('')}</select></div>
      <div class="field full"><label>Include in the quote</label><div style="display:flex;gap:18px;flex-wrap:wrap;margin-top:4px">${['Uniform','PF & ESI','Weekly-off cover','Supervisor'].map(o=>`<label class="check"><input type="checkbox" data-inc="${o}" ${h.inc.includes(o)?'checked':''}> ${o}</label>`).join('')}</div></div>
    </div>`;
  if(step===3) body = `<h3>Who should we contact?</h3>
    <div class="form-grid">
      ${fld('name','Full name','text','Priya Sharma',h.name)}${fld('desig','Designation','text','Facility Manager',h.desig)}
      ${fld('company','Company name','text','Northline Logistics',h.company)}${fld('email','Work email','email','priya@northline.in',h.email,false,'Enter a valid work email')}
      ${fld('phone','Phone number','tel','+91 98XXX XX210',h.phone,false,'Enter a 10-digit phone number')}${fld('gst','GST number (optional)','text','10ABCDE1234F1Z5',h.gst)}
    </div>
    <div style="display:grid;gap:10px;margin-top:18px">
      <label class="check"><input type="checkbox" id="callme" ${h.callme?'checked':''}> Call me before the quote is shared</label>
      <div class="field" data-f="terms"><label class="check" style="font-weight:400"><input type="checkbox" id="terms" ${h.terms?'checked':''}> I agree to the <a class="link" href="#/terms" target="_blank">Terms &amp; Conditions</a></label><span class="errtxt">Please accept the Terms &amp; Conditions</span></div>
    </div>
    <div id="sendfail"></div>`;
  return page('', `<section style="padding:44px 0 80px;background:var(--canvas)"><div class="wrap">
    <div class="flow"><div>
      <span class="eyebrow">Hire staff</span><h1 style="font-size:36px;margin:12px 0 6px">Tell us who you need</h1>
      <p class="small muted" style="margin-bottom:22px">Takes about 2 minutes. No account needed. Aadmiwala calls you back within 2 hours.</p>
      <form class="card flow-main" id="hireform" novalidate>${stepper(HIRE_STEPS, step)}${body}
        <div class="flow-foot"><span class="grow xs muted">Step ${step} of 3</span>
          ${step>1?`<a class="btn btn-g" href="#/hire/${step-1}">Back</a>`:''}
          <button class="btn btn-p" type="submit">${I(step<3?'plus':'arrow')} ${step<3?'Continue':'Send requirement'}</button></div></form>
    </div><aside>${hireSummary()}</aside></div>
  </div></section>`);
}
function HireSent(){
  const h=S.hire;
  return page('', `<section style="padding:20px 0 70px;background:var(--canvas)"><div class="wrap"><div class="done-wrap">
    <div class="done-ic">${I('check')}</div><h1>Requirement sent</h1>
    <p class="muted">Thanks${h.name?', '+esc(h.name.split(' ')[0]):''}. Aadmiwala has your requirement and will call you on <b style="color:var(--ink)">${esc(h.phone||'your phone')}</b> within 2 hours on working days.</p>
    <div class="card pad" style="text-align:left;margin:28px 0">
      <div class="sum-row"><span>Reference</span><span>AW-${Math.floor(1000+Math.random()*8999)} <i class="xs muted" style="font-weight:400">(sample)</i></span></div>
      <div class="sum-row"><span>Role</span><span>${esc(h.headcount||'—')} × ${esc(h.role)}</span></div>
      <div class="sum-row"><span>City</span><span>${esc(h.city)}</span></div><div class="sum-row"><span>Start</span><span>${esc(fmtDate(h.start)||'—')}</span></div>
      <div class="sum-row"><span>Shift</span><span>${esc(h.shift)} · ${esc(h.len)}</span></div><div class="sum-row"><span>Budget</span><span>${esc(h.budget||'—')}</span></div>
      <div class="alert a-info" style="margin-top:12px">${I('mail')}<div>A copy has been sent to <b style="display:inline">${esc(h.email||'your email')}</b>.</div></div></div>
    <div class="soft next-list" style="text-align:left"><h5>What happens next</h5><div><i>1</i>We call you to confirm the details</div><div><i>2</i>Verified agencies in your city send a quote</div><div><i>3</i>Meet checked staff at your site and pick who joins</div></div>
    <div style="display:flex;gap:10px;justify-content:center;margin-top:28px;flex-wrap:wrap"><a class="btn btn-s" href="#/agencies">Browse agencies</a><a class="btn btn-p" href="#/" data-act="newreq">Back to home</a></div>
  </div></div></section>`);
}

/* ----- Join as agency (3 steps) ----- */
const JOIN_STEPS = ['About you','Your agency','Cities you cover'];
function joinSummary(){
  const j=S.join;
  const rows=[['Contact',j.name],['Phone',j.phone?`${j.dial} ${j.phone}`:''],['Agency',j.agency],['Main service',j.main],['Staff on rolls',j.staff],['Cities',j.city?`${j.city}${j.state?', '+j.state:''}`:'']];
  return `<div class="card sum"><h4>Your agency</h4>${rows.map(r=>`<div class="sum-row"><span>${r[0]}</span><span>${esc(r[1])||'—'}</span></div>`).join('')}</div>
    <div class="soft next-list" style="margin-top:16px"><h5>What happens next</h5><div><i>1</i>Aadmiwala checks your agency details</div><div><i>2</i>Your agency profile goes live</div><div><i>3</i>Get staff requests from businesses in your city</div></div>
    <div class="helper"><span class="avatar sm" style="width:26px;height:26px;font-size:10px">PN</span> Questions? Priya Nair · +91 98XXX XX210</div>`;
}
function Join(step){
  step=+step||1; const j=S.join; let body='';
  if(step===1) body=`<h3>Tell us about you</h3><div class="form-grid">
      ${fld('jname','Full name','text','Ravi Kumar',j.name,true)}
      ${fld('jemail','Official email','email','ravi@kaverifacility.in',j.email,true,'Enter a valid email')}
      <div class="field"><label>Dialing code</label><select class="input" id="jdial"><option>🇮🇳 +91</option></select></div>
      ${fld('jphone','Phone number','tel','98XXX XX481',j.phone,false,'Enter a 10-digit phone number')}</div>`;
  if(step===2) body=`<h3>Your agency</h3><div class="form-grid">
      ${fld('jagency','Agency name','text','Kaveri Facility Solutions',j.agency)}${fld('jstaff','Staff on your rolls','number','120',j.staff)}
      <div class="field full" data-f="jmain"><label>What is your main service?</label><div style="display:flex;gap:10px;flex-wrap:wrap">${['Security guard','Housekeeping','Office boy'].map(r=>`<button type="button" class="chip ${j.main===r?'on':''}" data-act="jmain" data-v="${r}">${I(r==='Security guard'?'shield':r==='Housekeeping'?'sparkle':'bag')} ${r}</button>`).join('')}</div><span class="errtxt">Pick your main service</span></div>
      ${fld('jother','Other services you provide','text','Housekeeping, Office boys',j.other,true)}
      <div class="field full" data-f="jabout"><label>About your agency</label><textarea class="input" id="jabout" placeholder="Security and housekeeping staff for offices, warehouses and housing societies.">${esc(j.about)}</textarea><span class="errtxt">Please fill this in</span></div></div>`;
  if(step===3) body=`<h3>Which cities do you cover?</h3><div class="form-grid">
      <div class="field"><label>Country</label><select class="input" id="jcountry"><option>India</option></select></div>
      <div class="field" data-f="jstate"><label>State</label><select class="input" id="jstate"><option value="">Select state</option>${[...new Set(Object.values(STATE))].map(s=>`<option ${s===j.state?'selected':''}>${s}</option>`).join('')}</select><span class="errtxt">Pick a state</span></div>
      <div class="field full" data-f="jcity"><label>City</label><select class="input" id="jcity"><option value="">Select city</option>${CITIES.filter(c=>!j.state||STATE[c]===j.state).map(c=>`<option ${c===j.city?'selected':''}>${c}</option>`).join('')}</select><span class="errtxt">Pick a city</span></div></div>
      <div id="jfail"></div>`;
  return page('join', `<section style="padding:44px 0 80px;background:var(--canvas)"><div class="wrap">
    <div class="flow"><div>
      <span class="eyebrow">Join as an agency</span><h1 style="font-size:36px;margin:12px 0 6px">Become a partner agency</h1>
      <p class="small muted" style="margin-bottom:22px">Three short steps to list your agency on Aadmiwala. Already a partner? <a class="link" href="#/login">Log in</a></p>
      <form class="card flow-main" id="joinform" novalidate>${stepper(JOIN_STEPS, step)}<div id="missing"></div>${body}
        <div class="flow-foot"><span class="grow xs muted">Step ${step} of 3</span>${step>1?`<a class="btn btn-g" href="#/join/${step-1}">Back</a>`:''}
          <button class="btn btn-p" type="submit">${step<3?I('plus')+' Continue':'Sign up'}</button></div></form>
    </div><aside>${joinSummary()}</aside></div>
  </div></section>`);
}
function JoinSent(){
  const j=S.join;
  return page('join', `<section style="padding:20px 0 70px;background:var(--canvas)"><div class="wrap"><div class="done-wrap">
    <div class="done-ic" style="background:var(--saffron-t);color:var(--saffron-d)">${I('clock')}</div>
    <span class="pill p-info">Under review</span><h1 style="margin-top:12px">Sign-up sent to Aadmiwala</h1>
    <p class="muted">Thanks${j.name?', '+esc(j.name.split(' ')[0]):''}. We’re checking ${esc(j.agency||'your agency')}. We’ll email <b style="color:var(--ink)">${esc(j.email||'you')}</b> when your agency is approved and you can log in.</p>
    <div class="soft next-list" style="text-align:left;margin-top:28px"><h5>What happens next</h5>
      <div><i>1</i>Aadmiwala checks your agency details <span class="pill p-info nodot" style="margin-left:auto">Now</span></div>
      <div><i>2</i>Your agency profile goes live</div><div><i>3</i>Get staff requests from businesses in your city, by email</div></div>
    <div style="display:flex;gap:10px;justify-content:center;margin-top:28px;flex-wrap:wrap"><a class="btn btn-s" href="#/help">Agency help</a><a class="btn btn-p" href="#/">Back to home</a></div>
  </div></div></section>`);
}

/* ----- Login / forgot ----- */
function authShell(inner){
  return page('', `<section style="padding:56px 0 90px;background:var(--canvas)"><div class="wrap"><div class="card" style="max-width:440px;margin:0 auto;padding:32px">${inner}</div>
    <p class="center small muted" style="margin-top:18px">Looking to hire staff? You don’t need an account. <a class="link" href="#/hire">Hire staff</a></p></div></section>`);
}
function Login(){
  const pend = S.pending;
  return authShell(`<span class="eyebrow">For partner agencies</span><h1 style="font-size:28px;margin:12px 0 6px">Log in to your agency</h1>
    <p class="small muted" style="margin-bottom:20px">Manage your profile and services.</p>
    <div id="loginmsg"></div>
    <form id="loginform" novalidate style="display:grid;gap:14px">
      ${fld('lemail','Email','email','you@agency.in',pend||DEMO_LOGIN.email,false,'Enter your email')}
      <div class="field" data-f="lpw"><label for="lpw" style="display:flex;justify-content:space-between">Password <a class="link" href="#/forgot" style="font-size:12px">Forgot password?</a></label><input class="input" id="lpw" type="password" value="${pend?'':DEMO_LOGIN.pw}" placeholder="••••••••"><span class="errtxt">Enter your password</span></div>
      <button class="btn btn-p btn-block btn-lg" type="submit">Log in</button></form>
    <p class="xs muted center" style="margin-top:14px">Prototype: the demo login is filled in for you. ${pend?'Your new sign-up is under review, so it can’t log in yet.':''}</p>
    <p class="center small" style="margin-top:16px">New agency? <a class="link" href="#/join">Join as an agency</a></p>`);
}
function Forgot(sent){
  return authShell(sent ? `<div class="done-ic" style="width:56px;height:56px">${I('mail')}</div><h1 style="font-size:26px;text-align:center">Check your email</h1>
      <p class="muted center small" style="margin:10px 0 20px">If an agency account uses that email, we’ve sent a link to reset your password.</p><a class="btn btn-s btn-block" href="#/login">${I('back')} Back to log in</a>`
    : `<h1 style="font-size:26px;margin-bottom:6px">Forgot your password?</h1><p class="small muted" style="margin-bottom:20px">Enter your agency email and we’ll send you a reset link.</p>
      <form id="forgotform" novalidate style="display:grid;gap:14px">${fld('femail','Email','email','you@agency.in','',false,'Enter a valid email')}
      <button class="btn btn-p btn-block" type="submit">Send reset link</button></form><a class="btn btn-g btn-block" style="margin-top:8px" href="#/login">${I('back')} Back to log in</a>`);
}

/* ----- Agency account area ----- */
function accNav(active){
  const p=S.profile, L=(h,t,k)=>`<a href="${h}" class="${active===k?'on':''}">${t}</a>`;
  return `<header class="acc-nav"><div class="wrap"><a href="#/">${LOGO}</a>
    <nav class="nav-links">${L('#/account','Dashboard','dash')}${L('#/account/services','Your services','svc')}${L('#/help','Help','help')}</nav>
    <div class="nav-right" style="position:relative"><button class="user-btn" data-act="umenu"><span class="avatar sm">RS</span><span><b>${esc(p.owner)}</b><small>${esc(p.agency)}</small></span>${I('down')}</button>
      <div class="umenu" id="umenu">
        <a href="#/account">${I('dash')} Dashboard</a><a href="#/account/services">${I('layers')} Your services</a><a href="#/account/profile">${I('user')} Agency profile</a>
        <a href="#/account/password">${I('lock')} Change password</a><a href="#/agency/kaveri">${I('eye')} View public page</a><a href="#/help">${I('help')} Help</a><hr>
        <button data-act="logout">${I('logout')} Log out</button></div></div></div></header>`;
}
function acc(active, body){
  if(!S.user) { setTimeout(()=>go('#/login'),0); return ''; }
  return accNav(active) + `<main class="acc-body"><div class="wrap">${body}</div></main>` + footer();
}
const SVC_STATUS = {live:['p-ok','Live · updated 2 days ago','Edit'],paused:['p-warn','Paused','Resume'],rejected:['p-bad','Not approved','Edit'],review:['p-info','In review','Edit']};
function svcCard(s){
  const st=SVC_STATUS[s.status];
  return `<div class="svc"><div class="top"><span class="ico">${I(s.icon)}</span><div><h4>${esc(s.name)}</h4><div class="xs muted">${esc(s.area)}</div></div></div>
    <p class="small muted">${esc(s.desc)}</p><div class="xs muted" style="display:flex;gap:6px;align-items:center">${I('pin','style="width:13px;height:13px"')} Available in: ${esc(s.cities)}</div>
    <div class="foot"><span class="pill ${st[0]}">${st[1]}</span><div style="display:flex;gap:8px">
      ${s.status==='live'?`<button class="btn btn-g btn-sm" data-act="pause" data-id="${s.id}">${I('pause')} Pause</button>`:''}
      ${s.status==='paused'?`<button class="btn btn-s btn-sm" data-act="resume" data-id="${s.id}">Resume</button>`:`<a class="btn btn-s btn-sm" href="#/account/service/${s.id}">Edit</a>`}</div></div></div>`;
}
function Dashboard(){
  const p=S.profile, sv=S.services, live=sv.filter(s=>s.status==='live').length;
  return acc('dash', `<div class="acc-title"><div class="grow"><p class="small muted">Good morning</p><h1>${esc(p.owner.split(' ')[0])}, here’s your agency</h1></div>${sampleTag()}<a class="btn btn-s" href="#/agency/kaveri">${I('eye')} View public page</a></div>
    <div class="grid g4">
      <div class="card pad"><span class="xs muted">Profile</span><div style="margin-top:8px"><span class="pill p-ok">Live</span></div><p class="xs muted" style="margin-top:8px">Businesses can find you</p></div>
      <div class="card pad"><span class="xs muted">Services live</span><b style="display:block;font-size:26px;margin-top:4px">${live} <span class="small muted" style="font-weight:500">of ${sv.length}</span></b><a class="link xs" href="#/account/services">Manage services</a></div>
      <div class="card pad"><span class="xs muted">Aadmiwala score</span><b style="display:block;font-size:26px;margin-top:4px">9.5<span class="small muted" style="font-weight:500">/10</span></b><p class="xs muted">Shown on your public page</p></div>
      <div class="card pad"><span class="xs muted">Cities</span><b style="display:block;font-size:15px;margin-top:8px">Patna, Gaya, Muzaffarpur</b><a class="link xs" href="#/account/profile">Edit</a></div>
    </div>
    <div class="grid g2" style="margin-top:20px">
      <div class="card pad"><h3 style="font-size:17px;margin-bottom:12px">Needs your attention</h3>
        ${sv.filter(s=>s.status!=='live').map(s=>`<div style="display:flex;gap:12px;align-items:center;padding:10px 0;border-top:1px solid var(--line2)"><span class="ico">${I(s.icon)}</span><div style="flex:1"><b class="small">${esc(s.name)} · ${esc(s.cities)}</b><div><span class="pill ${SVC_STATUS[s.status][0]}">${SVC_STATUS[s.status][1]}</span></div></div>
          ${s.status==='paused'?`<button class="btn btn-s btn-sm" data-act="resume" data-id="${s.id}">Resume</button>`:s.status==='rejected'?`<a class="btn btn-s btn-sm" href="#/account/service/${s.id}">Fix</a>`:`<span class="xs muted">Waiting</span>`}</div>`).join('') || '<p class="small muted">All your services are live.</p>'}
      </div>
      <div class="card pad"><h3 style="font-size:17px;margin-bottom:12px">Quick links</h3>
        ${[['#/account/service/new','plus','Add a new service'],['#/account/profile','edit','Edit agency profile'],['#/account/password','lock','Change password'],['#/help','help','Agency help']].map(l=>`<a href="${l[0]}" style="display:flex;gap:12px;align-items:center;padding:10px 0;border-top:1px solid var(--line2)"><span class="ico">${I(l[1])}</span><b class="small" style="flex:1">${l[2]}</b>${I('right','style="width:15px;height:15px;color:var(--subtle)"')}</a>`).join('')}
      </div></div>
    <div class="mail-band"><span class="ico">${I('mail')}</span><div class="grow"><b>Requests come to your email</b><small>Aadmiwala emails you when a business needs staff from you.</small></div><button class="btn btn-s btn-sm" data-act="callback">Contact Aadmiwala</button></div>`);
}
function Services(){
  return acc('svc', `<div class="acc-title"><div class="grow"><h1>Your services</h1><p class="small muted">Businesses see live services on your agency page.</p></div>${sampleTag()}<a class="btn btn-p" href="#/account/service/new">${I('plus')} Add new service</a></div>
    <div class="card pad"><h3 style="font-size:17px">All services · ${S.services.length}</h3><p class="xs muted" style="margin-bottom:16px">Paused and not approved services are hidden from businesses.</p>
      <div class="grid g2">${S.services.map(svcCard).join('')}</div></div>
    <div class="mail-band"><span class="ico">${I('mail')}</span><div class="grow"><b>Requests come to your email</b><small>Aadmiwala emails you when a business needs staff from you.</small></div><button class="btn btn-s btn-sm" data-act="callback">Contact Aadmiwala</button></div>`);
}
function ServiceEdit(id){
  const isNew = id==='new', s = isNew ? {name:'',cities:'',desc:'',status:'new'} : S.services.find(x=>x.id==id);
  if(!s) return NotFound();
  const svcName = s.name.replace(' staff','');
  return acc('svc', `<div class="crumbs"><a href="#/account">Dashboard</a> › <a href="#/account/services">Your services</a> › <span>${isNew?'Add new service':'Edit service'}</span></div>
    <div class="acc-title"><div class="grow"><h1>${isNew?'Add a new service':'Edit service'}</h1><p class="small muted">Aadmiwala checks every new or edited service before businesses can see it.</p></div></div>
    <form class="card flow-main" id="svcform" data-id="${id}" novalidate style="max-width:720px">
      ${s.status==='rejected'?`<div class="alert a-bad" style="margin-bottom:18px">${I('alert')}<div><b>This service was not approved</b>Reason: <span class="fill">[TO FILL]</span>. Fix it and send it again.</div></div>`:''}
      <div class="field" data-f="sname" style="margin-bottom:16px"><label>Service</label><div style="display:flex;gap:10px;flex-wrap:wrap">${['Security guards','Housekeeping','Office boys'].map(r=>`<button type="button" class="chip ${svcName===r||s.name===r?'on':''}" data-act="sname" data-v="${r}">${I(SVC_ICON[r])} ${r}</button>`).join('')}</div><span class="errtxt">Pick a service</span></div>
      <div class="form-grid">
        ${fld('scities','Cities you supply this service in','text','Patna, Gaya',s.cities,true)}
        <div class="field full" data-f="sdesc"><label>Describe this service</label><textarea class="input" id="sdesc" placeholder="Trained housekeeping staff for offices, hospitals and warehouses. 8-hour shifts.">${esc(s.status==='rejected'||s.status==='review'?'':s.desc)}</textarea><span class="errtxt">Please fill this in</span></div>
      </div>
      <div class="flow-foot"><span class="grow xs muted">After you save, the service goes to “In review”.</span><a class="btn btn-g" href="#/account/services">Cancel</a><button class="btn btn-p" type="submit">${isNew?'Send for review':'Save and send for review'}</button></div>
    </form>`);
}
function Profile(){
  const p=S.profile;
  return acc('', `<div class="crumbs"><a href="#/account">Dashboard</a> › <span>Agency profile</span></div>
    <div class="acc-title"><div class="grow"><h1>Agency profile</h1><p class="small muted">This is what businesses see on your agency page.</p></div>${sampleTag()}</div>
    <form class="card flow-main" id="profform" novalidate style="max-width:760px">
      <div style="display:flex;gap:16px;align-items:center;margin-bottom:22px"><div class="avatar xl" style="width:72px;height:72px;font-size:22px">KF</div><div><b>${esc(p.agency)}</b><div class="xs muted">${esc(p.city)}, ${esc(p.state)}</div></div><span class="pill p-ok" style="margin-left:auto">Live</span></div>
      <div class="form-grid">
        ${fld('pagency','Agency name','text','',p.agency)}${fld('powner','Your name','text','',p.owner)}
        ${fld('pemail','Official email','email','',p.email)}${fld('pphone','Phone number','tel','',p.phone)}
        ${fld('pstaff','Staff on your rolls','number','',p.staff)}<div class="field"><label>Main service</label><select class="input" id="pmain">${['Security guard','Housekeeping','Office boy'].map(o=>`<option ${o===p.main?'selected':''}>${o}</option>`).join('')}</select></div>
        <div class="field full"><label>About your agency</label><textarea class="input" id="pabout">${esc(p.about)}</textarea></div>
      </div>
      <div class="flow-foot"><span class="grow"></span><a class="btn btn-g" href="#/account">Cancel</a><button class="btn btn-p" type="submit">Save changes</button></div></form>`);
}
function Password(){
  return acc('', `<div class="crumbs"><a href="#/account">Dashboard</a> › <span>Change password</span></div>
    <div class="acc-title"><div class="grow"><h1>Change password</h1></div></div>
    <form class="card flow-main" id="pwform" novalidate style="max-width:480px;display:grid;gap:14px">
      <div class="field" data-f="pw0"><label>Current password</label><input class="input" id="pw0" type="password"><span class="errtxt">Enter your current password</span></div>
      <div class="field" data-f="pw1"><label>New password</label><input class="input" id="pw1" type="password"><span class="errtxt">Use at least 8 characters</span></div>
      <div class="field" data-f="pw2"><label>Confirm new password</label><input class="input" id="pw2" type="password"><span class="errtxt">Passwords don’t match</span></div>
      <div class="flow-foot" style="margin-top:6px"><span class="grow"></span><a class="btn btn-g" href="#/account">Cancel</a><button class="btn btn-p" type="submit">Update password</button></div></form>`);
}

/* ----- static pages ----- */
function About(){
  return page('about', `<section class="hero" style="text-align:left"><div class="wrap"><span class="eyebrow">About us</span>
    <h1 style="font-size:52px;max-width:760px">One trusted partner for staff, in any city.</h1>
    <p class="sub" style="max-width:640px">Aadmiwala is a Patna start-up that helps businesses hire blue-collar staff, like security guards, housekeeping staff and office boys, through verified local agencies.</p></div></section>
    <section class="section white"><div class="wrap"><div class="grid g3">
      ${[['building','For businesses','Send one request. Aadmiwala finds checked staff through verified agencies, with one contract and one invoice.'],
         ['users','For agencies','Good local agencies get a public page, a score built on their track record, and requests from businesses in their city.'],
         ['shield','For workers','Workers get verified jobs near home. Aadmiwala or the agency signs them up over a phone call, so no app or form is needed.']]
        .map(c=>`<div class="soft pad"><span class="ico">${I(c[0])}</span><h3 style="font-size:18px;margin:14px 0 8px">${c[1]}</h3><p class="small muted">${c[2]}</p></div>`).join('')}
    </div>
    <div class="dark-band" style="margin-top:40px"><div><span class="eyebrow">How it works</span><h2>Aadmiwala owns the whole hire</h2><p>You tell us who you need. Verified agencies in your city find, check and bring the staff. You meet them at your site and pick who joins.</p></div>
      <div class="dark-list"><div>${I('check')} One request, any city</div><div>${I('check')} Every worker interviewed and checked</div><div>${I('check')} One monthly invoice</div></div></div>
    </div></section>
    <section class="section tint"><div class="wrap"><div class="cta-band"><div class="grow"><h3>Need staff for your site?</h3><p>It takes about two minutes. No account needed.</p></div><button class="btn btn-s" data-act="callback">Get a call back</button><a class="btn btn-p" href="#/hire">${I('plus')} Hire staff</a></div></div></section>`);
}
function Faqs(){
  return page('faqs', `<section class="phead"><div class="wrap"><div class="crumbs"><a href="#/">Home</a> › <span>FAQs</span></div><h1>Questions, answered</h1><p class="muted" style="margin-top:8px">For businesses that hire, and agencies that partner with us.</p></div></section>
    <section style="padding:40px 0 70px"><div class="wrap" style="max-width:860px">
      <h2 style="font-size:22px;margin-bottom:14px">For businesses</h2>${faqList(FAQ_BIZ,0,true)}
      <h2 style="font-size:22px;margin:40px 0 14px">For agencies</h2>${faqList(FAQ_AGENCY,-1,true)}
      <div class="cta-band" style="margin-top:40px"><div class="grow"><h3>Still have a question?</h3><p>Our team will call you back within 2 hours on working days.</p></div><button class="btn btn-p" data-act="callback">Get a call back</button></div>
    </div></section>`);
}
function Help(){
  const inAcc = !!S.user;
  const body = `<div class="acc-title"><div class="grow"><span class="eyebrow">Agency help</span><h1 style="margin-top:10px">How can we help?</h1></div></div>
    <div class="two-col"><div>${faqList(FAQ_AGENCY,0,true)}</div>
      <div class="card pad"><p class="xs muted">Your Aadmiwala contact</p><div style="display:flex;gap:12px;align-items:center;margin:10px 0"><div class="avatar">PN</div><div><b>Priya Nair</b><div class="xs muted">Agency partnerships</div></div></div>
        <div class="small" style="display:grid;gap:8px;margin:12px 0"><span style="display:flex;gap:8px;align-items:center">${I('phone','style="width:15px;height:15px;color:var(--saffron)"')} +91 98XXX XX210</span><span style="display:flex;gap:8px;align-items:center">${I('mail','style="width:15px;height:15px;color:var(--saffron)"')} support@aadmiwala.com</span></div>
        <button class="btn btn-p btn-block" data-act="callback">Get a call back</button></div></div>`;
  return inAcc ? accNav('help') + `<main class="acc-body"><div class="wrap">${body}</div></main>` + footer()
               : page('', `<section style="padding:44px 0 70px;background:var(--canvas)"><div class="wrap">${body}</div></section>`);
}
function Legal(kind){
  const t = {terms:'Terms & Conditions',tos:'Terms of Service',privacy:'Privacy Policy'}[kind];
  const secs = kind==='privacy' ? ['What we collect','How we use it','Who we share it with','Security','Your choices','Contact us'] : ['Who we are','Using Aadmiwala','Requests and quotes','Partner agencies','Payments and invoices','Changes to these terms','Contact us'];
  return page('', `<section class="phead"><div class="wrap"><div class="crumbs"><a href="#/">Home</a> › <span>${t}</span></div><h1>${t}</h1><p class="muted" style="margin-top:8px">Last updated <span class="fill">[TO FILL]</span></p></div></section>
    <section style="padding:30px 0 70px"><div class="wrap"><div class="legal">
      <div class="alert a-warn">${I('info')}<div><b>Placeholder text</b>The headings follow a standard ${t.toLowerCase()} page. The real legal text is not in the case study, so it is marked [TO FILL].</div></div>
      ${secs.map(s=>`<h2>${s}</h2><p><span class="fill">[TO FILL]</span></p>`).join('')}</div></div></section>`);
}
function Blog(){ return page('', `<section class="phead"><div class="wrap"><h1>Blog</h1></div></section><section style="padding:40px 0 80px"><div class="wrap"><div class="card empty"><div class="ico">${I('file')}</div><h3 style="font-size:20px">The blog was cut from Phase 2</h3><p class="muted" style="margin:8px auto 18px;max-width:440px">To fit the budget, Phase 2 kept the public website, the request form and agency sign-up. The blog was left out.</p><a class="btn btn-p" href="#/">Back to home</a></div></div></section>`); }
function NotFound(){
  return page('', `<section style="padding:20px 0 80px;background:var(--canvas)"><div class="wrap"><div class="done-wrap">
    <div style="font-size:88px;font-weight:800;color:var(--saffron);letter-spacing:-.04em;line-height:1">404</div>
    <h1 style="margin-top:10px">This page isn’t here</h1><p class="muted">The link may be old or mistyped. Here’s where you can go next.</p>
    <div style="display:flex;gap:10px;justify-content:center;margin-top:24px;flex-wrap:wrap"><a class="btn btn-s" href="#/agencies">Find agencies</a><a class="btn btn-p" href="#/hire">${I('plus')} Hire staff</a><a class="btn btn-g" href="#/">Home</a></div>
  </div></div></section>`);
}

/* ---------------- modals ---------------- */
function openModal(html){ closeModal(); const o=document.createElement('div'); o.className='overlay'; o.innerHTML=`<div class="modal" role="dialog" aria-modal="true">${html}</div>`; o.addEventListener('click',e=>{ if(e.target===o) closeModal(); }); document.body.appendChild(o); const f=o.querySelector('input,select,button.chip'); f&&f.focus(); return o; }
function closeModal(){ $$('.overlay').forEach(o=>o.remove()); }
function modalHead(t,s){ return `<div class="modal-head"><div><h3>${t}</h3>${s?`<p class="small muted" style="margin-top:4px">${s}</p>`:''}</div><button class="x" data-act="close" aria-label="Close">${I('x')}</button></div>`; }

function pickerModal(){
  let c=S.search.city, s=S.search.service;
  const o=openModal(`${modalHead('Choose city & service','We’ll show verified agencies for that city and service.')}
    <div class="field"><label>City</label><div class="tags" id="pc">${CITIES.map(x=>`<button class="chip ${x===c?'on':''}" data-v="${x}">${x}</button>`).join('')}</div></div>
    <div class="field" style="margin-top:16px"><label>Service</label><div class="tags" id="ps">${SERVICES.map(x=>`<button class="chip ${x===s?'on':''}" data-v="${x}">${I(SVC_ICON[x])} ${x}</button>`).join('')}</div></div>
    <div class="flow-foot"><button class="btn btn-g" data-act="close">Cancel</button><span class="grow"></span><button class="btn btn-p" id="pgo">${I('search')} Show agencies</button></div>`);
  o.querySelector('#pc').onclick=e=>{const b=e.target.closest('.chip'); if(!b) return; c=b.dataset.v; $$('#pc .chip',o).forEach(x=>x.classList.toggle('on',x===b));};
  o.querySelector('#ps').onclick=e=>{const b=e.target.closest('.chip'); if(!b) return; s=b.dataset.v; $$('#ps .chip',o).forEach(x=>x.classList.toggle('on',x===b));};
  o.querySelector('#pgo').onclick=()=>{ S.search={city:c,service:s}; closeModal(); go(`#/agencies?city=${encodeURIComponent(c)}&service=${encodeURIComponent(s)}`); };
}
function callbackModal(agId){
  const a = agId?byId(agId):null;
  const o=openModal(`${modalHead('Get a call back', a?`About ${esc(a.name)}. We’ll call you within 2 hours on working days.`:'We’ll call you within 2 hours on working days.')}
    <form id="cbform" novalidate style="display:grid;gap:14px">
      ${fld('cbname','Your name','text','Arjun Mehra')}
      ${fld('cbphone','Phone number','tel','+91 98XXX XX481','',false,'Enter a 10-digit phone number')}
      <div class="form-grid"><div class="field"><label>City</label><select class="input">${CITIES.map(c=>`<option ${c===(a?a.city:S.search.city)?'selected':''}>${c}</option>`).join('')}</select></div>
      <div class="field"><label>Service</label><select class="input">${SERVICES.map(s=>`<option ${s===(a?a.svcs[0]:S.search.service)?'selected':''}>${s}</option>`).join('')}</select></div></div>
      <div id="cbfail"></div>
      <button class="btn btn-p btn-block btn-lg" type="submit">${I('phone')} Request a call back</button></form>`);
  o.querySelector('#cbform').onsubmit=e=>{ e.preventDefault(); const f=e.target;
    const ok = validate(f,[['cbname',v=>v.trim().length>1],['cbphone',isPhone]]); if(!ok) return;
    sending(f.querySelector('button[type=submit]'), ()=>{
      if(consumeFail()){ $('#cbfail',o).innerHTML=failBox('We couldn’t send your request','Check your connection and try again, or call +91 98XXX XX210.'); return false; }
      o.querySelector('.modal').innerHTML = `<div class="center" style="padding:10px 0"><div class="done-ic" style="width:60px;height:60px">${I('check')}</div><h3>We’ll call you soon</h3>
        <p class="small muted" style="margin:8px 0 20px">Aadmiwala will call ${esc($('#cbphone',f).value)} within 2 hours on working days.</p><button class="btn btn-p btn-block" data-act="close">Done</button></div>`;
    });
  };
}

/* ---------------- validation helpers ---------------- */
const isEmail = v=>/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim());
const isPhone = v=>v.replace(/\D/g,'').length>=10 || /X/i.test(v);
function validate(form, rules){
  let first=null;
  rules.forEach(([id,fn])=>{ const el=form.querySelector('#'+id) || form.querySelector(`[data-f="${id}"]`); const wrap=form.querySelector(`[data-f="${id}"]`);
    const v = el && 'value' in el ? el.value : ''; const ok = fn(v);
    if(wrap) wrap.classList.toggle('has-err',!ok); if(!ok && !first) first=el; });
  // Prototype: never block. Empty fields are allowed so every step can be clicked through.
  form.querySelectorAll('.has-err').forEach(w=>w.classList.remove('has-err'));
  return true;
}
function failBox(t,s){ return `<div class="alert a-bad" style="margin-top:16px">${I('alert')}<div><b>${t}</b>${s}</div></div>`; }
function consumeFail(){ if(S.failNext){ S.failNext=false; syncGuide(); return true; } return false; }
function sending(btn, done){ const html=btn.innerHTML; btn.disabled=true; btn.innerHTML='Sending…'; setTimeout(()=>{ btn.disabled=false; btn.innerHTML=html; const r=done(); if(r===false) btn.innerHTML=I('arrow')+' Try again'; },700); }

/* ---------------- router ---------------- */
function route(){
  const raw = location.hash.replace(/^#/,'') || '/';
  const [path, qs] = raw.split('?'); const q = new URLSearchParams(qs||'');
  const seg = path.split('/').filter(Boolean);
  let html;
  switch(seg[0]){
    case undefined: html=Home(); break;
    case 'agencies': html=Agencies(q); break;
    case 'agency': html=Agency(seg[1]); break;
    case 'hire': html = seg[1]==='sent'?HireSent():Hire(seg[1]); break;
    case 'join': html = seg[1]==='sent'?JoinSent():Join(seg[1]); break;
    case 'login': html=Login(); break;
    case 'forgot': html=Forgot(seg[1]==='sent'); break;
    case 'account':
      html = !seg[1]?Dashboard(): seg[1]==='services'?Services(): seg[1]==='service'?ServiceEdit(seg[2]): seg[1]==='profile'?Profile(): seg[1]==='password'?Password(): NotFound(); break;
    case 'about': html=About(); break;
    case 'faqs': html=Faqs(); break;
    case 'help': html=Help(); break;
    case 'terms': case 'tos': case 'privacy': html=Legal(seg[0]); break;
    case 'blog': html=Blog(); break;
    default: html=NotFound();
  }
  // guard: can't skip ahead in multi-step forms
  if(seg[0]==='hire' && +seg[1]>1 && !S._hireOk?.[+seg[1]-1]) { go('#/hire/1'); return; }
  if(seg[0]==='join' && +seg[1]>1 && !S._joinOk?.[+seg[1]-1]) { go('#/join/1'); return; }
  closeModal();
  $('#app').innerHTML = html;
  window.scrollTo(0,0);
  bindPage(seg, q);
  document.title = 'Aadmiwala · Phase 2 prototype';
}

/* ---------------- page bindings ---------------- */
function bindPage(seg){
  const qf=$('#quickform');
  if(qf) qf.onsubmit=e=>{ e.preventDefault(); if(!validate(qf,[['qname',v=>v.trim().length>1],['qemail',isEmail],['qphone',isPhone],['qhc',v=>+v>0]])) return;
    sending(qf.querySelector('button[type=submit]'),()=>{ if(consumeFail()){ qf.insertAdjacentHTML('beforeend',failBox('We couldn’t send your requirement','Check your connection and try again, or call +91 98XXX XX210.')); return false; }
      S.hire.name=$('#qname').value; S.hire.email=$('#qemail').value; S.hire.phone=$('#qphone').value; S.hire.headcount=$('#qhc').value; S.hire.city=$('#qcity').value; S.hire.role=ROLE[$('#qsvc').value]; S.hire.req=$('#qreq').value;
      go('#/hire/sent'); }); };

  const as=$('#asearch');
  if(as) as.onsubmit=e=>{ e.preventDefault(); const q=new URLSearchParams(location.hash.split('?')[1]||''); go(`#/agencies?city=${encodeURIComponent($('#acity').value)}&service=${encodeURIComponent(q.get('service')||'All services')}${$('#aq').value?'&q='+encodeURIComponent($('#aq').value):''}`); };

  const hf=$('#hireform');
  if(hf){ const step=S._hstep, h=S.hire;
    const save=()=>{ const v=id=>{const el=$('#'+id,hf); return el?el.value:undefined;};
      if(step===1){ h.city=v('city'); h.site=v('site'); h.headcount=v('headcount'); h.start=v('start'); h.req=v('req'); }
      if(step===2){ h.len=v('len'); h.days=v('days'); h.budget=v('budget'); h.contract=v('contract'); h.inc=$$('[data-inc]',hf).filter(c=>c.checked).map(c=>c.dataset.inc); }
      if(step===3){ h.name=v('name'); h.desig=v('desig'); h.company=v('company'); h.email=v('email'); h.phone=v('phone'); h.gst=v('gst'); h.callme=$('#callme').checked; h.terms=$('#terms').checked; } };
    hf.addEventListener('input',()=>{ save(); $('aside').innerHTML=hireSummary(); });
    hf.onsubmit=e=>{ e.preventDefault(); save();
      const rules = step===1?[['site',v=>v.trim()],['headcount',v=>+v>0],['start',v=>v]] : step===2?[['budget',v=>v.trim()]] :
        [['name',v=>v.trim().length>1],['desig',v=>v.trim()],['company',v=>v.trim()],['email',isEmail],['phone',isPhone],['terms',()=>$('#terms').checked]];
      if(!validate(hf,rules)) return;
      S._hireOk = S._hireOk||{}; S._hireOk[step]=true;
      if(step<3) return go('#/hire/'+(step+1));
      sending(hf.querySelector('button[type=submit]'),()=>{
        if(consumeFail()){ $('#sendfail').innerHTML = failBox('We couldn’t send your requirement','Your details are saved. Check your connection and try again, or call +91 98XXX XX210.'); return false; }
        go('#/hire/sent'); });
    };
  }

  const jf=$('#joinform');
  if(jf){ const step=+(location.hash.split('/')[2])||1, j=S.join;
    const save=()=>{ const v=id=>{const el=$('#'+id,jf); return el?el.value:undefined;};
      if(step===1){ j.name=v('jname'); j.email=v('jemail'); j.phone=v('jphone'); }
      if(step===2){ j.agency=v('jagency'); j.staff=v('jstaff'); j.other=v('jother'); j.about=v('jabout'); }
      if(step===3){ j.state=v('jstate'); j.city=v('jcity'); } };
    jf.addEventListener('input',()=>{ save(); $('aside').innerHTML=joinSummary(); });
    jf.addEventListener('change',e=>{ if(e.target.id==='jstate'){ save(); j.city=''; const cs=$('#jcity'); cs.innerHTML='<option value="">Select city</option>'+CITIES.filter(c=>STATE[c]===j.state).map(c=>`<option>${c}</option>`).join(''); $('aside').innerHTML=joinSummary(); }});
    jf.onsubmit=e=>{ e.preventDefault(); save();
      const rules = step===1?[['jname',v=>v.trim().length>1],['jemail',isEmail],['jphone',isPhone]] : step===2?[['jagency',v=>v.trim()],['jstaff',v=>+v>0],['jmain',()=>!!j.main],['jabout',v=>v.trim()]] : [['jstate',v=>v],['jcity',v=>v]];
      const ok = validate(jf,rules);
      $('#missing').innerHTML = ok?'':`<div class="alert a-warn" style="margin-bottom:16px">${I('alert')}<div><b>Some fields are missing</b>Fill in the highlighted fields to continue.</div></div>`;
      if(!ok) return;
      S._joinOk=S._joinOk||{}; S._joinOk[step]=true;
      if(step<3) return go('#/join/'+(step+1));
      sending(jf.querySelector('button[type=submit]'),()=>{ if(consumeFail()){ $('#jfail').innerHTML=failBox('We couldn’t send your sign-up','Your details are saved. Try again in a moment.'); return false; }
        S.pending = j.email; go('#/join/sent'); });
    };
  }

  const lf=$('#loginform');
  if(lf) lf.onsubmit=e=>{ e.preventDefault(); if(!validate(lf,[['lemail',isEmail],['lpw',v=>v]])) return;
    const em=$('#lemail').value.trim().toLowerCase(), pw=$('#lpw').value;
    sending(lf.querySelector('button[type=submit]'),()=>{
      if(S.pending && em===S.pending.toLowerCase()){ $('#loginmsg').innerHTML=`<div class="alert a-info" style="margin-bottom:16px">${I('clock')}<div><b>Your agency is under review</b>Aadmiwala is checking your details. We’ll email you when you can log in.</div></div>`; return; }
      if(em===DEMO_LOGIN.email && pw===DEMO_LOGIN.pw){ S.user=em; toast('Logged in as Kaveri Facility Solutions'); go('#/account'); return; }
      S.user=DEMO_LOGIN.email; toast('Logged in as Kaveri Facility Solutions'); go('#/account');
    }); };

  const ff=$('#forgotform');
  if(ff) ff.onsubmit=e=>{ e.preventDefault(); if(!validate(ff,[['femail',isEmail]])) return; sending(ff.querySelector('button'),()=>go('#/forgot/sent')); };

  const sf=$('#svcform');
  if(sf){ let name = ($('.chip.on',sf)||{}).dataset?.v || '';
    sf.onsubmit=e=>{ e.preventDefault(); name = ($('.chip.on',sf)||{dataset:{}}).dataset.v||'Housekeeping';
      if(!validate(sf,[['sname',()=>!!name],['scities',v=>v.trim()],['sdesc',v=>v.trim()]])) return;
      const id=sf.dataset.id, data={name:name==='Housekeeping'?'Housekeeping staff':name,icon:SVC_ICON[name],cities:$('#scities').value,desc:$('#sdesc').value,status:'review',area:S.profile.city};
      if(id==='new') S.services.push({id:Date.now(),...data}); else Object.assign(S.services.find(s=>s.id==id),data);
      toast('Sent to Aadmiwala for review'); go('#/account/services'); };
  }
  const pf=$('#profform');
  if(pf) pf.onsubmit=e=>{ e.preventDefault(); Object.assign(S.profile,{agency:$('#pagency').value,owner:$('#powner').value,email:$('#pemail').value,phone:$('#pphone').value,staff:$('#pstaff').value,main:$('#pmain').value,about:$('#pabout').value}); toast('Profile saved'); go('#/account'); };
  const pw=$('#pwform');
  if(pw) pw.onsubmit=e=>{ e.preventDefault(); if(!validate(pw,[['pw0',v=>v],['pw1',v=>v.length>=8],['pw2',v=>v && v===$('#pw1').value]])) return; toast('Password updated'); go('#/account'); };
}

/* ---------------- global clicks ---------------- */
document.addEventListener('click', e=>{
  const g=e.target.closest('[data-go]'); if(g && !e.target.closest('a,button')){ go(g.dataset.go); return; }
  const t=e.target.closest('[data-act]');
  if(!t){ $('#calldrop')?.classList.remove('open'); $('#umenu')?.classList.remove('open'); return; }
  const a=t.dataset.act;
  if(a!=='callus') $('#calldrop')?.classList.remove('open');
  switch(a){
    case 'callus': e.preventDefault(); $('#calldrop').classList.toggle('open'); break;
    case 'menu': $('#mmenu').classList.toggle('open'); break;
    case 'callback': e.preventDefault(); $('#mmenu')?.classList.remove('open'); callbackModal(t.dataset.id); break;
    case 'close': closeModal(); break;
    case 'picker': pickerModal(); break;
    case 'search': go(`#/agencies?city=${encodeURIComponent(S.search.city)}&service=${encodeURIComponent(S.search.service)}`); break;
    case 'quick': S.search.service=t.dataset.s; go(`#/agencies?city=${encodeURIComponent(S.search.city)}&service=${encodeURIComponent(t.dataset.s)}`); break;
    case 'faq': { const open=t.classList.toggle('open'); t.querySelector('.faq-q span:last-child').textContent=open?'×':'+'; break; }
    case 'request': { const ag=byId(t.dataset.id); S.hire.agency=ag.id; S.hire.role=ROLE[ag.svcs[0]]; S.hire.city=cityLabel(ag.city); go('#/hire/1'); break; }
    case 'share': navigator.clipboard?.writeText(location.href).catch(()=>{}); toast('Link copied'); break;
    case 'hrole': S.hire.role=t.dataset.v; $$('[data-act=hrole]').forEach(c=>c.classList.toggle('on',c===t)); $('aside').innerHTML=hireSummary(); break;
    case 'hshift': S.hire.shift=t.dataset.v; $$('[data-act=hshift]').forEach(c=>c.classList.toggle('on',c===t)); $('aside').innerHTML=hireSummary(); break;
    case 'jmain': S.join.main=t.dataset.v; $$('[data-act=jmain]').forEach(c=>c.classList.toggle('on',c===t)); t.closest('.field').classList.remove('has-err'); $('aside').innerHTML=joinSummary(); break;
    case 'sname': $$('[data-act=sname]').forEach(c=>c.classList.toggle('on',c===t)); t.closest('.field').classList.remove('has-err'); break;
    case 'umenu': e.stopPropagation(); $('#umenu').classList.toggle('open'); break;
    case 'logout': S.user=null; toast('Logged out'); go('#/login'); break;
    case 'pause': S.services.find(s=>s.id==t.dataset.id).status='paused'; toast('Service paused. Businesses can’t see it now.'); route(); break;
    case 'resume': S.services.find(s=>s.id==t.dataset.id).status='live'; toast('Service is live again'); route(); break;
    case 'newreq': S._hireOk={}; Object.assign(S.hire,{site:'',headcount:'',start:'',req:'',budget:'',agency:null}); break;
    case 'guide': $('#guide').classList.toggle('open'); break;
  }
});
document.addEventListener('keydown',e=>{ if(e.key==='Escape') closeModal(); });

/* ---------------- prototype guide ---------------- */
function syncGuide(){ const c=$('#failtog'); if(c) c.checked=S.failNext; }
function mountGuide(){
  const g=document.createElement('div');
  g.innerHTML=`<button class="proto-btn" data-act="guide">${I('layers')} Prototype map</button>
  <div class="guide" id="guide"><div style="display:flex;justify-content:space-between;align-items:flex-start;gap:10px"><div><h4>Aadmiwala · Phase 2</h4><p class="xs muted">The budget version: a website, agency sign-up, and requests by email. No dashboards for businesses.</p></div><button class="x" data-act="guide" aria-label="Close">${I('x')}</button></div>
    <h6>Businesses · no account</h6>
    <a href="#/">Home (search first)</a><a href="#/agencies?city=Patna&service=All%20services">Find agencies</a><a href="#/agency/kaveri">Agency page</a><a href="#/agency/trustpoint">Agency page · new, no score</a>
    <a href="#/hire/1">Hire staff · 3 steps</a><a href="javascript:void 0" data-act="callback">Popup · get a call back</a><a href="javascript:void 0" data-act="picker">Popup · city & service</a>
    <a href="#/agencies?city=Jaipur&service=Security%20guards">Empty state · no agencies</a>
    <h6>Agencies</h6>
    <a href="#/join/1">Join as an agency · 3 steps</a><a href="#/login">Log in</a><a href="#/forgot">Forgot password</a>
    <a href="#/account" data-act="demo">Agency dashboard (simple)</a><a href="#/account/services" data-act="demo">Your services · all states</a><a href="#/account/service/new" data-act="demo">Add / edit service</a><a href="#/account/profile" data-act="demo">Agency profile</a><a href="#/account/password" data-act="demo">Change password</a>
    <h6>Other pages</h6>
    <a href="#/about">About us</a><a href="#/faqs">FAQs</a><a href="#/help">Agency help</a><a href="#/terms">Terms &amp; Conditions</a><a href="#/privacy">Privacy Policy</a><a href="#/nope">404 page</a>
    <h6>Try an error</h6>
    <label class="tog"><input type="checkbox" id="failtog" style="accent-color:var(--saffron)"> Make the next send fail</label>
    <p class="xs muted" style="margin-top:12px">Demo login: ${DEMO_LOGIN.email} / ${DEMO_LOGIN.pw}. All agencies, people and numbers are sample data.</p></div>`;
  document.body.appendChild(g);
  $('#failtog').onchange=e=>{ S.failNext=e.target.checked; };
  g.addEventListener('click',e=>{ const d=e.target.closest('[data-act=demo]'); if(d) S.user=DEMO_LOGIN.email; if(e.target.closest('#guide a') && innerWidth<700) $('#guide').classList.remove('open'); },true);
}

window.addEventListener('hashchange', route);
mountGuide();
route();
