/* Sukoon — clickable prototype.
   Screens, copy and flows follow the Sukoon case study (helloutsav.work/work/sukoon)
   and the app screens in the Sukoon Figma file. Names, counts and times are sample data. */

const IMG = "assets/img/";

/* ---------------- icons ---------------- */
const I = {
  plus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 4v16M4 12h16"/></svg>',
  home: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"><path d="M4 10.5 12 4l8 6.5V20H4z"/><path d="M10 20v-5h4v5"/></svg>',
  room: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"><path d="M5 20V5l9-1.5V20M5 20h14V6h-5"/><circle cx="11.2" cy="12.5" r=".8" fill="currentColor"/></svg>',
  chat: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"><path d="M12 4a8 8 0 0 0-6.9 12L4 20l4.1-1.1A8 8 0 1 0 12 4z"/></svg>',
  chatFill: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 4a8 8 0 0 0-6.9 12L4 20l4.1-1.1A8 8 0 1 0 12 4z"/></svg>',
  roomFill: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M5 20V5l9-1.5V20zM15 6h4v14h-4z"/></svg>',
  homeFill: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M4 10.5 12 4l8 6.5V20h-6v-5h-4v5H4z"/></svg>',
  user: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="#d4d6dd"/></svg>',
  userOn: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="#2b2b2b"/></svg>',
  back: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5M11 6l-6 6 6 6"/></svg>',
  next: '<svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
  send: '<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M3 11.5 20 4l-6.5 17-2.6-7z"/></svg>',
  up: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19V5M6 11l6-6 6 6"/></svg>',
  mic: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><rect x="9" y="3" width="6" height="12" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg>',
  cam: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/></svg>',
  spark: '<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M12 2l2.2 6.8L21 11l-6.8 2.2L12 20l-2.2-6.8L3 11l6.8-2.2z"/><path d="M19 2l.8 2.2L22 5l-2.2.8L19 8l-.8-2.2L16 5l2.2-.8z"/></svg>',
  pen: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M4 20h4L19 9l-4-4L4 16z"/></svg>',
  search: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="6.5"/><path d="m20 20-4-4"/></svg>',
  smile: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19.2 10.8A8.5 8.5 0 1 1 12.5 4.6"/><circle cx="8.3" cy="11" r="1.15" fill="currentColor" stroke="none"/><circle cx="13.7" cy="11" r="1.15" fill="currentColor" stroke="none"/><path d="M7.2 14.3h7.6a3.8 3.8 0 0 1-7.6 0z" fill="currentColor" stroke="none"/><path d="M19.5 1.6v5.6M16.7 4.4h5.6"/></svg>',
  bubble: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M9.1 18.8A8 8 0 1 0 5 14.2L4 20.6z"/></svg>',
  dots: '<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><circle cx="5" cy="12" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="19" cy="12" r="2"/></svg>',
  hand: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M8 13V5.5a1.5 1.5 0 0 1 3 0V11M11 10V4.5a1.5 1.5 0 0 1 3 0V11M14 10.5V6a1.5 1.5 0 0 1 3 0v7c0 4-2.5 7-6 7-2.5 0-4-1.2-5.5-3.5L4 13.5a1.5 1.5 0 0 1 2.5-1.6L8 14"/></svg>',
  leave: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M14 4h5v16h-5M10 8l-4 4 4 4M6 12h9"/></svg>',
  bell: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"><path d="M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15zM10 20.5h4"/></svg>',
  gear: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="12" cy="12" r="3"/><path d="M12 2.8v2.4M12 18.8v2.4M2.8 12h2.4M18.8 12h2.4M5.5 5.5l1.7 1.7M16.8 16.8l1.7 1.7M5.5 18.5l1.7-1.7M16.8 7.2l1.7-1.7"/></svg>',
  heart: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/></svg>',
  briefcase: '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5h6v2"/></svg>',
  chev: '<span class="chev">›</span>',
};
const sig = '<span class="sig"><i style="height:4px"></i><i style="height:6px"></i><i style="height:8px"></i><i style="height:11px"></i></span>';
const status = (light) => `<div class="status ${light ? "light" : ""}"><span>9:41</span>${sig}</div>`;

/* ---------------- data ---------------- */
// Feelings: the 26 artworks from the "Tap the colour" picker. Only "Hopeful" is named in the
// Figma file; the other names and one-line meanings are sample copy for this prototype.
const FEELINGS = [
  ["a", "Curious", "Wanting to know or learn something new"],
  ["b", "Balanced", "Steady, with things in their place"],
  ["c", "Excited", "Full of energy about what's coming"],
  ["d", "Sad", "Low, heavy, missing something"],
  ["e", "Grateful", "Thankful for something or someone"],
  ["f", "Angry", "Something feels unfair or out of line"],
  ["g", "Peaceful", "Quiet inside, nothing pulling at you"],
  ["h", "Hopeful", "Optimistic that something good will happen"],
  ["i", "Mindful", "Present, noticing what is here right now"],
  ["j", "Proud", "Pleased with something you did"],
  ["k", "Relaxed", "Loose, unhurried, at ease"],
  ["l", "Overwhelmed", "Too much at once, hard to sort out"],
  ["m", "Confused", "Not sure what you feel or what to do"],
  ["n", "Gentle", "Soft with yourself and others"],
  ["o", "Happy", "Light, warm, things feel good"],
  ["p", "Stuck", "Wanting to move but not knowing how"],
  ["q", "Numb", "Not sad, not happy, just switched off"],
  ["r", "Growing", "Slowly getting better at something"],
  ["s", "Anxious", "Worried about what might happen"],
  ["t", "Cared for", "Someone has your back"],
  ["u", "Connected", "Close to the people around you"],
  ["v", "Close", "Sharing something with someone"],
  ["w", "Torn", "Pulled two ways at once"],
  ["x", "Loved", "Accepted as you are"],
  ["y", "Calm", "Slow breath, settled mind"],
  ["z", "Lonely", "Wishing someone was around"],
].map(([k, name, meaning]) => ({ k, name, meaning, img: IMG + "feel_" + k + ".png" }));
const feeling = (name) => FEELINGS.find((f) => f.name === name) || FEELINGS[7];
const PLEASANT = ["Curious", "Balanced", "Excited", "Grateful", "Peaceful", "Hopeful", "Mindful", "Proud", "Relaxed", "Gentle", "Happy", "Growing", "Cared for", "Connected", "Close", "Loved", "Calm"];
const QUADRANT_START = { heu: "Anxious", leu: "Sad", hep: "Excited", lep: "Calm" };

const ASSESSMENTS = [
  { id: "anxiety", name: "Anxiety", pill: "pill_anxiety", meta: "9 questions · 2 min" },
  { id: "wellbeing", name: "Wellbeing", pill: "pill_wellbeing", meta: "5 questions · 1 min" },
  { id: "depression", name: "Depression", pill: "pill_depression", meta: "9 questions · 2 min" },
  { id: "substance", name: "Substance Use", pill: "pill_substance", meta: "10 questions · 3 min" },
  { id: "insomnia", name: "Insomnia", pill: "pill_insomnia", meta: "7 questions · 2 min" },
];
const ANX_Q = [
  "I have <b>felt nervous, anxious, or on edge</b>",
  "I have <b>not been able to stop or control worrying</b>",
  "I have <b>worried too much</b> about different things",
  "I have had <b>trouble relaxing</b>",
  "I have been <b>so restless</b> that it's hard to sit still",
  "I have become <b>easily annoyed or irritable</b>",
  "I have <b>felt afraid</b>, as if something awful might happen",
  "I have experienced <b>physical symptoms</b> (racing heart, sweating, shortness of breath)",
  "My anxiety has made it <b>difficult to work</b>, take care of things at home, or get along with others",
];
const SCALE = ["Not at all", "Several days", "More than half the days", "Nearly every day"];

const GROUPS = [
  { id: "adhd", name: "ADHD Support", orb: "orb_adhd", members: "1.2k", online: 32, when: "Thu 9 pm", tags: ["Focus", "Work"], cat: ["Work"],
    short: "For men living with ADHD, diagnosed or not. Swap what helps with focus and deadlines.",
    about: "For men living with ADHD, diagnosed or not. Swap what helps with focus, deadlines and the guilt of forgetting things. Voice room every Thursday at 9 pm.",
    lead: ["Kunal", "Trained peer listener. Lives with ADHD.", "av_kunal_lead"] },
  { id: "anxiety", name: "Anxiety Support", orb: "orb_anxiety", members: "3.4k", online: 118, when: "Mon 8 pm", tags: ["Anxiety", "Sleep"], cat: ["Anxiety", "Sleep"],
    short: "Racing thoughts, tight chest, sleepless nights. Share small tools that actually help.",
    about: "Racing thoughts, tight chest, sleepless nights. Share small tools that actually help. Voice room every Monday at 8 pm.",
    lead: ["Meera", "Trained peer listener.", "av_meera"] },
  { id: "work", name: "Work Stress Support", orb: "orb_work", members: "2.1k", online: 57, when: "Wed 9 pm", tags: ["Work", "Money"], cat: ["Work", "Family"],
    short: "Deadlines, appraisals, layoffs. Unload about work so it does not follow you home.",
    about: "Deadlines, appraisals, layoffs. Unload about work so it does not follow you home. Voice room every Wednesday at 9 pm.",
    lead: ["Rahul", "Trained peer listener. Works night shifts.", "av_rahul"] },
];
const ROOM = ["meera", "rohan", "kabir", "ananya", "arjun", "dev", "imran", "aman", "priya", "sana", "nikhil", "isha", "zoya", "vikram", "tara", "rahul", "kavya", "sid", "aisha", "kunal2"];
const cap = (s) => s.replace("kunal2", "Kunal").replace(/^./, (c) => c.toUpperCase());

const EXPERTS = [
  { id: "lydia", name: "Lydia Philips", av: "av_lydia", role: "Counselling psychologist · 6 yrs", topics: "Relationships, family pressure, breakups", next: "Today, 7 pm", langs: ["English", "Hindi"], cat: ["Relationships"],
    rating: "4.9", sessions: "320+", about: "I help men work through relationship stress, breakups and family pressure. Sessions are calm and practical. You lead, I listen and help you find next steps.", spec: ["Relationships", "Family", "Breakups", "Anger"] },
  { id: "tiana", name: "Tiana Culhane", av: "av_tiana", role: "Clinical psychologist · 4 yrs", topics: "Burnout, work anxiety, sleep", next: "Thu, 6 pm", langs: ["English"], cat: ["Work"],
    rating: "4.8", sessions: "210+", about: "I work with burnout, work anxiety and sleep. We look at what is keeping the stress going and try small changes between sessions.", spec: ["Burnout", "Work anxiety", "Sleep"] },
  { id: "ananya", name: "Ananya Rao", av: "av_ananya_rao", role: "Counsellor · 3 yrs", topics: "Loneliness after moving cities", next: "Tomorrow, 11 am", langs: ["English", "Hindi"], cat: ["Loneliness"],
    rating: "4.9", sessions: "140+", about: "Counselling for young men facing loneliness after moving cities for work or study. Online sessions in English and Hindi.", spec: ["Loneliness", "Relationships"] },
];

const S = {
  nickname: "Arjun", age: "25–34", goals: ["Sleep", "Work stress"], agree: true,
  checkins: 15, streak: 1, weekDays: 4,
  week: ["#f2643f", "#f8b822", "", "#5ccf6b", "#4d8dff", "", ""],
  feeling: "Hopeful", note: "", lastCheckin: null,
  answers: [], assessment: null,
  joined: ["adhd"], savedGroups: [], appointments: [],
  booking: { expert: "lydia", day: 6, time: "6:00 pm", type: "Video" },
  settings: { showCheckins: false, anon: true, lock: true },
  posts: [
    { id: 1, who: "Rohan", when: "Today<br>8:45 pm", feel: "Numb", text: "Third week of night shifts. I'm not sad, I just don't feel much of anything. Writing it here because I can't say it at home.", replies: [], tag: "Work" },
    { id: 2, who: "Kabir", when: "Today<br>7:12 pm", feel: "Happy", text: "Called my dad after two months. We talked about cricket for an hour and I felt lighter after. Should have done it sooner.", tag: "Relationship",
      replies: [["Rohan", "2m", "That's huge, man. Proud of you."], ["Someone", "18m", "Needed to read this today. Calling my mom tomorrow."], ["Dev", "1h", "Cricket talks with dad hit different."]] },
    { id: 3, who: "Imran", when: "Today<br>4:30 pm", feel: "Numb", text: "Got the offer letter today and still felt flat. Trying to be okay with not feeling the way I thought I would.", replies: [], tag: "Work" },
    { id: 4, who: "Dev", when: "Yesterday<br>9:05 pm", feel: "Happy", text: "Went for a run before work for the first time this year. Small thing, but the whole day felt different.", replies: [], tag: "Wellness" },
    { id: 5, who: "Aman", when: "Yesterday<br>6:40 pm", feel: "Happy", text: "Finally told my roommate I've been struggling. He didn't try to fix it. He just listened.", replies: [], tag: "Relationship" },
  ],
  myCheckins: [
    { when: "Today<br>9:30 pm", feel: "Numb", text: "Long day. Didn't talk to anyone after work. Not sad exactly, just switched off. Logging it so I notice the pattern." },
    { when: "Mon, 27 Oct<br>10:15 pm", feel: "Happy", text: "Slept seven hours straight for the first time in weeks. Phone stayed outside the room. Keeping this going." },
    { when: "Sun, 26 Oct<br>8:50 pm", feel: "Numb", text: "Sunday evening dread again. Wrote down three things for Monday instead of scrolling. It helped a little." },
  ],
  chats: {
    ai: [["them", "Hi Arjun, how did today go?"]],
    rahul: [["them", "Saw your post in the room. Night shifts here too."], ["them", "How do you sleep after?"], ["me", "Badly, honestly. Trying blackout curtains this week."], ["them", "Same here. Night shifts are rough."]],
  },
  room: { muted: true, hand: false },
  notifRead: false,
  feedFilter: "All",
};

/* ---------------- router ---------------- */
const host = () => document.getElementById("screen-host");
let stack = [];
function go(name, params = {}, opts = {}) {
  if (opts.replace) stack.pop();
  if (opts.root) stack = [];
  stack.push({ name, params });
  render(opts.anim || "in");
}
function back() {
  if (stack.length > 1) { stack.pop(); render("back"); }
}
function tab(name) { stack = [{ name, params: {} }]; render("fade"); }
function cur() { return stack[stack.length - 1]; }

let timers = [];
function clearTimers() { timers.forEach(clearInterval); timers.forEach(clearTimeout); timers = []; }

function render(anim) {
  clearTimers();
  const { name, params } = cur();
  const fn = SCREENS[name];
  const html = fn(params);
  const el = document.createElement("div");
  el.className = "screen " + (anim === "back" ? "back" : anim === "fade" ? "fade" : "");
  el.innerHTML = html;
  const h = host();
  h.querySelectorAll(".screen").forEach((s) => s.remove());
  h.appendChild(el);
  if (AFTER[name]) AFTER[name](el, params);
  try { location.hash = name; } catch (e) {}
}

function toast(msg) {
  const t = document.createElement("div");
  t.className = "toast";
  t.textContent = msg;
  host().appendChild(t);
  requestAnimationFrame(() => t.classList.add("show"));
  setTimeout(() => { t.classList.remove("show"); setTimeout(() => t.remove(), 300); }, 2200);
}
function sheet(html) {
  const w = document.createElement("div");
  w.className = "sheet-wrap";
  w.innerHTML = `<div class="sheet">${html}</div>`;
  w.addEventListener("click", (e) => { if (e.target === w || e.target.closest("[data-close]")) w.remove(); });
  host().appendChild(w);
  return w;
}

/* ---------------- shared bits ---------------- */
const TABS = [
  ["home", "Check In", I.plus, I.plus],
  ["feed", "Safe Feed", I.home, I.homeFill],
  ["support", "Support", I.room, I.roomFill],
  ["chats", "Chat", I.chat, I.chatFill],
  ["profile", "Profile", I.user, I.userOn],
];
const tabbar = (on) => `<nav class="tabbar">${TABS.map(([k, l, ic, icOn]) =>
  `<button class="tab ${k === on ? "on" : ""}" data-tab="${k}">${k === on ? icOn : ic}<span>${l}</span></button>`).join("")}</nav>`;
const topbar = (title = "", right = "") => `<div class="topbar"><button class="iconbtn" data-back>${I.back}</button><div class="title">${title}</div>${right}</div>`;
const av = (file, size) => `<img class="avatar" src="${IMG}${file}.png" width="${size}" height="${size}" alt="">`;
const toggle = (key, on) => `<button class="toggle ${on ? "on" : ""}" data-toggle="${key}" aria-pressed="${on}"></button>`;

// A feeling surface: Hopeful uses its real gradient art from Figma; other feelings get a soft
// blurred wash of their circle artwork plus the circle itself on the right.
function feelLayers(f, iconSize = 76) {
  if (f.name === "Hopeful") return `<i class="feel-bg" style="background-image:url(${IMG}card_hopeful.png)"></i>`;
  return `<i class="feel-blur" style="background-image:url(${f.img})"></i><img class="feel-icon" src="${f.img}" alt="" style="width:${iconSize}px;height:${iconSize}px">`;
}
function feelPill(f, cls = "you-feel", label = "You are feeling") {
  return `<div class="${cls} feel-surface">${feelLayers(f)}<span>${label}</span><b>${f.name}.</b></div>`;
}
function postCard(p, opts = {}) {
  const f = feeling(p.feel);
  const cls = p.feel === "Numb" ? "numb" : p.feel === "Happy" ? "happy" : p.feel === "Hopeful" ? "hopeful" : "";
  const style = "";
  const icon = cls === "numb" || cls === "happy" || cls === "hopeful" ? "" : `<i class="feel-blur" style="background-image:url(${f.img});opacity:.55"></i><img src="${f.img}" alt="" style="position:absolute;right:20px;top:66px;width:86px;height:86px;border-radius:50%;opacity:.9">`;
  return `<article class="post feel-surface ${cls}" ${style} ${opts.open ? `data-open-post="${p.id}"` : ""}>
    ${icon}
    <div class="who"><i></i>${p.who}</div><div class="when">${p.when}</div>
    <h3>${p.who} is feeling<b>${p.feel}.</b></h3>
    <p>${p.text}</p>
    <div class="actions"><button data-kind="${p.id}" aria-label="You're not alone">${I.smile}</button><span></span><button data-open-post="${p.id}" aria-label="Kind words">${I.bubble}${p.replies.length ? p.replies.length : ""}</button></div>
  </article>`;
}

/* ---------------- screens ---------------- */
const SCREENS = {
  welcome: () => `<div class="screen-inner gradient-bg" style="height:100%;display:flex;flex-direction:column">
    ${status(true)}
    <img class="welcome-logo" src="${IMG}logo.png" alt="Sukoon">
    <div class="welcome-copy">
      <h2>A quiet place to check in with yourself.</h2>
      <p>No real name needed. What you share stays private unless you choose to post it.</p>
    </div>
    <div class="footer" style="padding-top:32px">
      <button class="btn white" data-go="create">Continue anonymously</button>
      <button class="btn clear" data-go="signin">I already have an account</button>
    </div></div>`,

  signin: () => `${status()}${topbar("")}
    <div class="scroll">
      <h1 class="big">Welcome back</h1>
      <p class="sub">Enter your passcode to open your space.</p>
      <div class="lock-dots">${[0, 1, 2, 3].map((i) => `<i data-dot="${i}"></i>`).join("")}</div>
      <div class="keypad">${[1, 2, 3, 4, 5, 6, 7, 8, 9, "", 0, "⌫"].map((k) => `<button class="${k === "" ? "blank" : ""}" data-key="${k}">${k}</button>`).join("")}</div>
      <p class="small muted center" style="margin-top:18px">Prototype: any 4 digits work.</p>
    </div>`,

  create: () => `${status()}
    ${topbar("", '<span class="small muted" style="font-size:13px;font-weight:500">Step 1 of 2</span>')}
    <div class="scroll">
      <h1 class="big" style="margin-top:0">Create your space</h1>
      <p class="sub" style="margin-bottom:20px">No phone number or real name needed. Pick a nickname only you and your groups will see.</p>
      <label class="small" style="font-size:13px;font-weight:500;color:var(--ink-2)">Nickname</label>
      <input class="field" id="nick" style="margin:8px 0 6px" value="${S.nickname}" maxlength="20" autocomplete="off">
      <p class="small muted">You can change this any time.</p>
      <p style="font-size:13px;font-weight:500;color:var(--ink-2);margin:20px 0 8px">Age range</p>
      <div class="chips" data-single="age">${["18–24", "25–34", "35–44", "45+"].map((a) => `<button class="chip ${S.age === a ? "on" : ""}" data-val="${a}">${a}</button>`).join("")}</div>
      <p style="font-size:13px;font-weight:500;color:var(--ink-2);margin:20px 0 8px">What brings you here?</p>
      <div class="chips" data-multi="goals">${["Sleep", "Work stress", "Loneliness", "Anxiety", "Relationships", "Just exploring"].map((a) => `<button class="chip ${S.goals.includes(a) ? "on" : ""}" data-val="${a}">${a}</button>`).join("")}</div>
      <div class="card row" style="margin-top:20px;padding:18px 20px"><span style="font-size:13px;color:var(--ink-2);flex:1;line-height:1.4">I agree to the privacy policy. My check-ins stay private unless I share them.</span>${toggle("agree", S.agree)}</div>
    </div>
    <div class="footer"><button class="btn primary" id="create-continue" ${S.agree ? "" : "disabled"}>Continue</button></div>`,

  applock: () => `${status()}
    ${topbar("", '<span class="small muted" style="font-size:13px;font-weight:500">Step 2 of 2</span>')}
    <div class="scroll">
      <h1 class="big" style="margin-top:0">Lock your space</h1>
      <p class="sub">Your phone might be shared. Set a passcode so only you can open Sukoon.</p>
      <div class="lock-dots">${[0, 1, 2, 3].map((i) => `<i data-dot="${i}"></i>`).join("")}</div>
      <div class="keypad">${[1, 2, 3, 4, 5, 6, 7, 8, 9, "", 0, "⌫"].map((k) => `<button class="${k === "" ? "blank" : ""}" data-key="${k}">${k}</button>`).join("")}</div>
    </div>
    <div class="footer"><button class="btn ghost" data-skiplock>Use Face ID instead</button></div>`,

  home: () => {
    const d = new Date();
    const date = d.toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" });
    const h = d.getHours();
    const greet = h < 12 ? "Good morning" : h < 17 ? "Good afternoon" : "Good evening";
    return `${status()}
    <div class="scroll">
      <div class="greet"><div><div class="date">${date}</div><h2>${greet}, ${S.nickname}</h2></div>
        <button class="help-pill" data-go="help">Get help now</button></div>
      <div class="stats">
        <div class="stat"><b>${S.checkins}</b><span>check-ins</span></div>
        <div class="stat"><b>${S.streak}-day</b><span>streak</span></div>
        <div class="stat"><b>${S.weekDays} of 7</b><span>days this week</span></div>
      </div>
      <div class="card feel-card">
        <h3>How are you feeling right now?</h3>
        <p>Pick the one that feels closest. You can add words after.</p>
        <div class="moodgrid">
          <button data-quad="heu">High Energy Unpleasant</button>
          <button data-quad="leu">Low Energy Unpleasant</button>
          <button data-quad="hep">High Energy Pleasant</button>
          <button data-quad="lep">Low Energy Pleasant</button>
        </div>
      </div>
      <div class="sec-title">Self-assessments</div>
      <div class="pill-list">${ASSESSMENTS.map((a) => `<button class="pill-img" style="background-image:url(${IMG}${a.pill}.png)" data-assess="${a.id}"><span><b>${a.name}</b>Self-Assessment</span></button>`).join("")}</div>
      <button class="btn ghost" style="margin-top:24px" data-go="assessments">See all self-assessments</button>
    </div>${tabbar("home")}`;
  },

  pick: () => {
    const f = feeling(S.feeling);
    return `${status()}${topbar("")}
    <div class="pick-title" style="padding-top:0">Tap the color that best describes how you feel right now.</div>
    <div class="carousel" id="carousel">${FEELINGS.map((x) => `<button data-feel="${x.name}" class="${x.name === f.name ? "on" : ""}" aria-label="${x.name}"><img src="${x.img}" alt=""></button>`).join("")}</div>
    <div class="feeling-pill feel-surface" id="feel-pill">${feelLayers(f, 80)}<b>${f.name}</b><span>${f.meaning}</span></div>
    <button class="round-next" data-go="write" aria-label="Next">${I.next}</button>`;
  },

  write: () => {
    const f = feeling(S.feeling);
    return `${status()}${topbar("")}
    <div class="scroll">
      ${feelPill(f)}
      <div class="card write-box"><label>${I.pen} What's on your mind?</label>
        <textarea id="note" placeholder="Write as much or as little as you want. Only you can see this.">${S.note}</textarea></div>
      <div class="write-tools">
        <button data-toast="Voice notes are part of the design. Recording is off in this prototype.">${I.mic}</button>
        <button data-toast="Photos are part of the design. Upload is off in this prototype.">${I.cam}</button>
        <button data-toast="Prompt: What is one thing that went okay today?">${I.spark}</button>
        <button class="send" id="save-checkin" aria-label="Save">${I.send}</button>
      </div>
      <p class="attach-note">Write by text, voice or photo. Saving keeps it private.</p>
    </div>`;
  },

  saved: () => {
    const f = feeling(S.feeling);
    const pleasant = S.week.filter((c) => c && c !== "#f2643f").length;
    return `${status()}
    <div class="scroll">
      <div class="saved-head"><div class="eyebrow green">Check-in saved</div><h2>Thanks for checking in, ${S.nickname}.</h2></div>
      <div class="feeling-pill feel-surface" style="width:auto;height:116px">${feelLayers(f, 80)}<b>${f.name}</b><span>${f.meaning}</span></div>
      <div class="card" style="margin-top:16px"><b style="font-size:15px">Your week</b>
        <div class="week">${["M", "T", "W", "T", "F", "S", "S"].map((d, i) => `<div><i style="${S.week[i] ? "background:" + S.week[i] : ""}"></i>${d}</div>`).join("")}</div>
        <p class="small muted" style="color:var(--ink-2);line-height:1.45">You felt pleasant on ${pleasant} of ${S.week.filter(Boolean).length} check-ins this week. Evenings are when you check in most.</p></div>
      <div class="soft-blue" style="margin-top:16px"><div class="eyebrow blue" style="font-size:11px">Try tonight</div><p style="font-size:15px;margin-top:6px;line-height:1.4">Write down one thing that went okay today before you sleep.</p></div>
    </div>
    <div class="footer"><button class="btn primary" data-tab="home">Done</button><button class="btn ghost" data-go="share">Share to Safe Feed anonymously</button></div>`;
  },

  share: () => {
    const f = feeling(S.feeling);
    return `${status()}
    <div class="topbar"><button class="iconbtn" data-back>${I.back}</button><div class="title">Share to Safe Feed</div><button class="btn primary sm" id="post-btn">Post</button></div>
    <div class="scroll">
      <div class="card row" style="padding:12px 16px"><span class="muted" style="font-size:14px">Feeling</span><span class="chip sm on">${f.name}</span><button style="color:var(--blue);font-size:14px" data-go="pick">Change</button></div>
      <div class="card" style="margin-top:14px"><textarea id="post-text" maxlength="500" style="width:100%;min-height:130px;border:0;outline:0;resize:none;font-size:15px;line-height:1.5">${S.note || ""}</textarea>
        <p class="small muted" style="text-align:right" id="count">${(S.note || "").length} / 500</p></div>
      <div class="card" style="margin-top:14px;padding:6px 20px">
        <div class="set-row"><div class="t"><b>Post anonymously</b><span>Shows "Someone" instead of your nickname.</span></div>${toggle("shareAnon", S.settings.anon)}</div>
        <div class="set-row"><div class="t"><b>Allow replies</b><span>People can send kind words under your post.</span></div>${toggle("replies", true)}</div>
      </div>
      <div class="soft-blue" style="margin-top:14px"><div class="eyebrow blue" style="font-size:11px">Safe Feed rules</div><p style="font-size:13px;margin-top:6px;line-height:1.45;color:var(--ink-2)">Be kind. No advice unless asked. Posts about self-harm are hidden and you get help options right away.</p></div>
    </div>`;
  },

  feed: () => {
    const filters = ["All", "Work", "Finance", "Relationship", "Wellness"];
    const posts = S.posts.filter((p) => S.feedFilter === "All" || p.tag === S.feedFilter);
    return `${status()}
    <div class="scroll" style="padding-top:8px">
      <div class="chips row" style="margin-bottom:18px">${filters.map((t) => `<button class="chip sm ${S.feedFilter === t ? "on" : ""}" data-filter="${t}">${t !== "All" ? I.briefcase : ""}${t}</button>`).join("")}</div>
      ${posts.length ? posts.map((p) => postCard(p, { open: true })).join("") : '<p class="muted center" style="margin-top:60px">No posts here yet.</p>'}
      <p class="small muted center" style="margin:20px 0 70px">Feelings, not photos or likes. No follower counts.</p>
    </div>
    <button class="fab" data-tab="home" aria-label="New check-in">${I.plus}</button>
    ${tabbar("feed")}`;
  },

  post: ({ id }) => {
    const p = S.posts.find((x) => x.id === id);
    return `${status()}${topbar(p.who + "'s post", `<button class="iconbtn" data-report>${I.dots}</button>`)}
    <div class="scroll">
      ${postCard(p)}
      <p style="font-weight:600;font-size:15px;margin:20px 0 4px">${p.replies.length} kind word${p.replies.length === 1 ? "" : "s"}</p>
      <div id="replies">${p.replies.map(([w, t, txt]) => `<div class="reply"><span class="dot"></span><div class="bubble"><b>${w}</b><span class="small muted">${t}</span><div style="margin-top:4px">${txt}</div></div></div>`).join("")}</div>
    </div>
    <div class="composer"><input id="kind-input" placeholder="Send kind words…" autocomplete="off"><button class="btn primary" id="kind-send">Send</button></div>`;
  },

  assessments: () => `${status()}${topbar("Self-assessments")}
    <div class="scroll">
      <p class="sub center" style="font-size:13px;margin:0 8px 20px">Short, private check-ups based on standard screening questions. They are not a diagnosis.</p>
      <div class="pill-list" style="gap:14px">${ASSESSMENTS.map((a) => {
        const last = a.id === "anxiety" && S.assessment ? "Last: " + S.assessment.level.toLowerCase() : a.id === "anxiety" ? "Last: moderate" : "Not taken yet";
        return `<div><button class="pill-img" style="background-image:url(${IMG}${a.pill}.png)" data-assess="${a.id}"><span><b>${a.name}</b>Self-Assessment</span></button><div class="pill-meta">${a.meta} · ${last}</div></div>`;
      }).join("")}</div>
    </div>`,

  instructions: () => `${status()}
    <div class="topbar" style="padding-bottom:0"><button class="iconbtn" data-back>${I.back}</button></div>
    <div class="scroll" style="position:relative">
      <div class="assess-title" style="margin-top:0">Anxiety Self-Assessment</div>
      <div class="progress">${ANX_Q.map((_, i) => `<i class="${i === 0 ? "on" : ""}"></i>`).join("")}<i></i></div>
      <div class="q-body"><div class="eyebrow blue center">Before you start</div>
        <p class="q-text left">Consider your <b>experience over the past 2 weeks</b> and rate each item using the following scale:</p>
        <div class="options">${SCALE.map((s) => `<div class="option" style="display:flex;align-items:center">${s}</div>`).join("")}</div>
      </div>
    </div>
    <img class="deco" src="${IMG}cloud_deco.svg" alt="">
    <div class="footer" style="position:relative;z-index:2"><button class="btn primary" data-start>Start</button></div>`,

  question: ({ n }) => `${status()}
    <div class="topbar" style="padding-bottom:0"><button class="iconbtn" data-back>${I.back}</button></div>
    <div class="scroll">
      <div class="assess-title" style="margin-top:0">Anxiety Self-Assessment</div>
      <div class="progress">${ANX_Q.map((_, i) => `<i class="${i <= n ? "on" : ""}"></i>`).join("")}<i class="${n === 8 ? "on" : ""}"></i></div>
      <div class="q-body" style="padding-top:60px"><div class="eyebrow blue center">Question ${n + 1} of 9</div>
        <p class="q-text">${ANX_Q[n]}</p>
        <div class="options">${SCALE.map((s, i) => `<button class="option ${S.answers[n] === i ? "on" : ""}" data-answer="${i}">${s}</button>`).join("")}</div>
      </div>
    </div>
    <img class="deco" src="${IMG}cloud_deco.svg" alt="">`,

  result: () => {
    const a = S.assessment;
    const pct = Math.min(100, Math.round((a.score / 27) * 100));
    const g = GROUPS[1];
    const body = {
      Low: `<p>Your score falls in the <b>low range</b>. Anxiety does not seem to be getting in the way much right now.</p><p>This is not a diagnosis. Keep checking in, and come back to this check if things change.</p><p><b>Small tip:</b> a two-minute breathing break before bed can help you wind down.</p>`,
      Moderate: `<p>Your score falls in the <b>moderate range.</b> Anxiety may be showing up in your sleep, focus or mood.</p><p>This is not a diagnosis. We suggest <b>talking to a doctor or counsellor</b> for a proper assessment.</p><p><b>Reaching out early</b> can make a real difference. You don't have to sort this out alone.</p>`,
      High: `<p>Your score falls in the <b>high range.</b> Anxiety seems to be affecting a lot of your days.</p><p>This is not a diagnosis. Please <b>talk to a doctor or counsellor</b> soon. If you feel unsafe, use Get help now.</p>`,
    }[a.level];
    return `${status()}
    <div class="topbar" style="padding-bottom:0"><button class="iconbtn" data-tab="home">${I.back}</button></div>
    <div class="scroll">
      <div class="assess-title" style="margin:0 0 18px">Anxiety Self-Assessment</div>
      ${a.level === "High" ? `<button class="card row" data-go="help" style="width:100%;background:var(--red-soft);margin-bottom:14px;text-align:left"><span style="flex:1"><b style="color:var(--red);font-size:15px">Get help now</b><br><span class="small" style="color:var(--ink-2)">Tele-MANAS 14416, 112, breathing and Sukoon AI</span></span><span style="color:var(--red)">›</span></button>` : ""}
      <div class="card result-text">
        <div class="meter"><i style="width:${pct}%"></i><b style="left:calc(${pct}% - 8px)"></b></div>
        <h2 style="font-size:18px;font-weight:600;text-align:center;margin-bottom:18px">${a.level} Anxiety Symptoms</h2>
        ${body}
        <p class="small muted">Score ${a.score} of 27. Prototype ranges: 0–7 low, 8–17 moderate, 18–27 high.</p>
      </div>
      ${a.level === "Low" ? `<button class="btn ghost" style="margin-top:16px" data-tab="home">Back to check-in</button>` : `
      <p style="font-weight:600;font-size:15px;text-align:center;margin:24px 0 14px">Support groups you can join</p>
      <div class="card group-card"><div class="head">${av(g.orb, 36)}<h3 style="font-size:20px">${g.name}</h3></div>
        <div class="eyebrow" style="font-size:10px;margin-bottom:8px">Topics</div>
        <div class="chips" style="margin-bottom:14px">${["Work", "Finance", "Relationship"].map((t) => `<span class="chip sm">${t}</span>`).join("")}</div>
        <div class="row" style="justify-content:space-around;border-top:1px solid #f0f1f3;padding-top:12px"><button data-group="anxiety">Join</button><span style="color:#ddd">|</span><button data-savegroup="anxiety">${I.heart} Save Group</button></div>
      </div>
      <button class="btn ghost" style="margin-top:14px" data-tab-experts>Talk to an expert instead</button>`}
    </div>${tabbar("home")}`;
  },

  help: () => `${status()}
    <div class="topbar" style="padding-bottom:0"><button class="row" data-back style="font-size:15px;font-weight:500">${I.back.replace("<svg", '<svg width="16" height="16"')} Back</button></div>
    <div class="scroll">
      <h1 class="big" style="margin-top:10px">You are not alone.</h1>
      <p class="sub" style="margin-bottom:22px">If you feel unsafe or might hurt yourself, please reach out now. Talking to someone helps.</p>
      <div class="card help-row"><div style="flex:1"><h4>Tele-MANAS · 14416</h4><p>Free, 24/7 government mental health helpline. Many Indian languages.</p></div><a class="call" href="tel:14416">Call</a></div>
      <div class="card help-row"><div style="flex:1"><h4>Emergency · 112</h4><p>If you or someone is in immediate danger.</p></div><a class="call" href="tel:112">Call</a></div>
      <div class="card help-row"><div style="flex:1"><h4>Message someone you trust</h4><p>We draft a short text. You choose who gets it.</p></div><button class="btn ghost sm" data-trust>Write</button></div>
      <div class="soft-blue" style="margin-top:16px"><h4 style="font-size:16px;font-weight:600;margin-bottom:12px">Not in danger, just overwhelmed?</h4>
        <div class="chips"><button class="chip on" data-go="breathing">2-min breathing</button><button class="chip" data-chat="ai">Talk to Sukoon AI</button></div></div>
      <p class="small muted center" style="margin-top:22px">Sukoon is not an emergency service. Numbers shown are for India.</p>
    </div>`,

  breathing: () => `<div class="gradient-bg" style="height:100%;display:flex;flex-direction:column">
    ${status(true)}
    <div class="topbar" style="color:#fff"><button class="iconbtn" data-back>${I.back}</button><div class="title"></div><span id="clock" style="font-weight:600">2:00</span></div>
    <div class="breath-ring"><div class="breath-core" id="core">4</div></div>
    <div class="breath-label" id="phase">Breathe in</div>
    <p class="breath-sub">In for 4, hold for 4, out for 6. Let your shoulders drop.</p>
    <div class="footer" style="margin-top:auto"><button class="btn white" id="pause">Pause</button></div></div>`,

  support: ({ seg = "groups" }) => seg === "groups" ? supportGroups() : supportExperts(),

  group: ({ id }) => {
    const g = GROUPS.find((x) => x.id === id);
    const joined = S.joined.includes(id);
    return `${status()}${topbar("", `<button class="topbar link" style="padding:0" data-toast="Link copied. It opens the group page, not your profile.">Share</button>`)}
    <div class="scroll">
      <div class="hero-card"><h2>${av(g.orb, 39)}${g.name}</h2><div class="eyebrow">About this group</div><p>${g.about}</p></div>
      <div class="stat-row"><div class="stat"><b>${g.members}</b><span>members</span></div><div class="stat"><b>${g.online}</b><span>online now</span></div><div class="stat"><b>${g.when}</b><span>voice room</span></div></div>
      <div class="eyebrow" style="letter-spacing:1px">Group rules</div>
      <ol class="rules" style="padding-left:0;list-style:none">
        <li>1. What is said here stays here.</li><li>2. Share your experience, not advice, unless someone asks.</li><li>3. No diagnosing others.</li><li>4. If someone is in danger, tap Report and we step in.</li></ol>
      <div class="card person-row">${av(g.lead[2], 44)}<div><b>${g.lead[0]} · Group lead</b><span>${g.lead[1]}</span></div></div>
      <p class="small muted" style="margin-top:14px">The group sees only your nickname.</p>
    </div>
    <div class="footer">${joined ? `<button class="btn primary" data-room="${id}">Open room</button>` : `<button class="btn primary" data-join="${id}">Join group</button><button class="btn ghost" data-back>Not yet</button>`}</div>`;
  },

  room: ({ id }) => {
    const g = GROUPS.find((x) => x.id === id);
    return `${status()}
    <div class="topbar" style="justify-content:flex-end"><button class="chip sm" data-back style="background:#eceef1;border:0">${I.leave} Leave</button></div>
    <div class="scroll" style="padding-bottom:130px">
      <div class="hero-card"><h2>${av(g.orb, 39)}${g.name}</h2><div class="eyebrow">About this group</div><p>${g.about}</p></div>
      <p class="small muted center" style="margin-top:16px" id="room-state">You're listening. Tap someone to message them.</p>
      <div class="room-grid">${ROOM.map((n, i) => `<div data-member="${n}" class="${i === 0 ? "speaking" : ""} ${n === "arjun" && S.room.hand ? "hand" : ""}">${av("av_" + n, 48)}<span>${n === "arjun" ? S.nickname + " (you)" : cap(n)}</span></div>`).join("")}</div>
    </div>
    <div class="room-bar"><button class="pillbtn" data-toast="201 people in the room chat">${I.bubble} 201 <span class="online"></span></button>
      <button class="pillbtn ${S.room.hand ? "on" : ""}" id="hand">${I.hand} ${S.room.hand ? "Hand raised" : "Raise hand"}</button>
      <button class="mic ${S.room.muted ? "off" : ""}" id="mic" aria-label="Microphone">${I.mic}</button></div>
    ${tabbar("support")}`;
  },

  expert: ({ id }) => {
    const e = EXPERTS.find((x) => x.id === id);
    return `${status()}${topbar("", `<button class="topbar link" style="padding:0" data-toast="Saved to your profile">Save</button>`)}
    <div class="scroll">
      <div class="center"><img class="avatar" src="${IMG}${e.av}.png" width="104" height="104" style="margin:0 auto;box-shadow:0 0 0 3px #fff,0 0 0 5px #d68be8" alt="">
        <h2 style="font-size:24px;font-weight:600;margin:16px 0 8px">${e.name}</h2><p class="muted" style="font-size:14px">${e.role}</p></div>
      <div class="stat-row"><div class="stat"><b>${e.rating}</b><span>rating</span></div><div class="stat"><b>${e.sessions}</b><span>sessions</span></div><div class="stat"><b>${e.langs.map((l) => l.slice(0, 2).toUpperCase()).join(" · ")}</b><span>languages</span></div></div>
      <div class="eyebrow" style="letter-spacing:1px">About</div>
      <p style="font-size:15px;line-height:1.55;color:var(--ink-2);margin:6px 0 16px">${e.about}</p>
      <div class="eyebrow" style="letter-spacing:1px">Specialties</div>
      <div class="chips" style="margin:8px 0 20px">${e.spec.map((s) => `<span class="tag">${s}</span>`).join("")}</div>
      <div class="soft-blue row"><div style="flex:1"><span class="small muted">Next free slot</span><div style="font-size:16px;font-weight:600;margin-top:2px">${e.next}</div></div><span style="font-size:14px">50 min</span></div>
    </div>
    <div class="footer"><button class="btn primary" data-book="${e.id}">Book a session</button></div>`;
  },

  book: ({ id }) => {
    const e = EXPERTS.find((x) => x.id === id);
    const b = S.booking;
    const days = [["Tue", 4], ["Wed", 5], ["Thu", 6], ["Fri", 7], ["Sat", 8]];
    const dayName = { 4: "Tue", 5: "Wed", 6: "Thu", 7: "Fri", 8: "Sat" }[b.day];
    return `${status()}${topbar("Book a session")}
    <div class="scroll">
      <div class="card person-row">${av(e.av, 52)}<div><b style="font-size:16px">${e.name}</b><span>${e.role}</span></div></div>
      <h3 class="label" style="margin-top:22px">Choose a day</h3>
      <div class="days">${days.map(([d, n]) => `<button class="day ${b.day === n ? "on" : ""}" data-day="${n}">${d}<b>${n}</b></button>`).join("")}</div>
      <h3 class="label">Available times</h3>
      <div class="times">${["10:00 am", "11:30 am", "1:00 pm", "4:00 pm", "6:00 pm", "7:30 pm"].map((t) => `<button class="chip ${b.time === t ? "on" : ""}" data-time="${t}">${t}</button>`).join("")}</div>
      <h3 class="label">Session type</h3>
      <div class="times">${["Video", "Voice", "Chat"].map((t) => `<button class="chip ${b.type === t ? "on" : ""}" data-type="${t}">${t}</button>`).join("")}</div>
      <div class="soft-blue"><b style="font-size:15px">${dayName}, ${b.day} Nov · ${b.time} · ${b.type} · 50 min</b><p style="font-size:13px;color:var(--ink-2);margin-top:6px;line-height:1.45">Free to cancel up to 12 hours before. Your name is shown only to ${e.name.split(" ")[0]}.</p></div>
    </div>
    <div class="footer"><button class="btn primary" data-confirm="${e.id}">Confirm booking</button></div>`;
  },

  appointments: ({ seg = "up" }) => {
    const list = S.appointments;
    return `${status()}${topbar("")}
    <div class="scroll">
      <h1 class="big" style="margin-top:0">Appointments</h1>
      <div class="seg" style="margin-bottom:20px"><button class="${seg === "up" ? "on" : ""}" data-appseg="up">Upcoming</button><button class="${seg === "past" ? "on" : ""}" data-appseg="past">Past</button></div>
      ${seg === "past" ? '<p class="muted center" style="margin-top:40px">No past sessions yet.</p>' : list.length ? list.map((a) => {
        const e = EXPERTS.find((x) => x.id === a.expert);
        return `<div class="card"><div class="person-row" style="margin-bottom:16px">${av(e.av, 48)}<div style="flex:1"><b style="font-size:16px">${e.name}</b><span>${a.label}</span></div><span class="tag" style="background:var(--green-soft);color:var(--green);font-weight:600">Confirmed</span></div>
          <div class="row"><button class="btn ghost sm" style="flex:1" data-book="${e.id}">Reschedule</button><button class="btn primary sm" style="flex:1" data-joincall>Join call</button></div>
          <p class="small muted" style="margin-top:12px;line-height:1.4">The Join button turns on 10 minutes before your session.</p></div>`;
      }).join("") : '<div class="card center"><p class="muted" style="margin-bottom:14px">No sessions booked yet.</p><button class="btn primary sm" data-tab-experts>Find an expert</button></div>'}
      <h3 class="label" style="margin:22px 0 12px">Before your session</h3>
      <div class="card"><ul style="list-style:none;display:flex;flex-direction:column;gap:12px;font-size:14px;color:var(--ink-2)">
        <li><span style="color:var(--blue)">●</span>&nbsp; Find a quiet, private spot</li><li><span style="color:var(--blue)">●</span>&nbsp; Note one thing you want to talk about</li><li><span style="color:var(--blue)">●</span>&nbsp; Headphones help on video calls</li></ul></div>
    </div>${tabbar("profile")}`;
  },

  chats: () => `${status()}
    <div class="scroll" style="padding-top:12px">
      <div class="search" style="margin-bottom:16px">${I.search}<input placeholder="Search chats" id="chat-search"></div>
      <div class="chat-list" style="margin-bottom:12px"><div class="chat-item" data-chat="ai">${av("ai_icon", 40)}<div class="t"><b>Sukoon AI</b><span>${lastMsg("ai")}</span></div><time>9:12 pm</time></div></div>
      <div class="chat-list" id="chat-list">
        ${[["rahul", "av_rahul_c", "Rahul", lastMsg("rahul"), "8:40 pm"], ["siddharth", "av_siddharth", "Siddharth", "Thanks for listening yesterday, man.", "7:05 pm"], ["zain", "av_zain", "Zain", "See you in the voice room at 9?", "Yesterday"], ["kunal", "av_kunal", "Kunal", "Haha true. Run on Sunday then?", "Mon"], ["vikram", "av_vikram_c", "Vikram", "You: Will try the breathing thing tonight", "Sun"]]
          .map(([id, a, n, m, t]) => `<div class="chat-item" data-chat="${id}" data-name="${n.toLowerCase()}">${av(a, 40)}<div class="t"><b>${n}</b><span>${m}</span></div><time>${t}</time></div>`).join("")}
      </div>
    </div>
    <button class="fab" data-chat="ai" aria-label="Sukoon AI">${I.spark}</button>
    ${tabbar("chats")}`,

  chat: ({ id }) => {
    const isAI = id === "ai";
    const names = { rahul: ["Rahul", "av_rahul_chat", "From Work Stress Support"], siddharth: ["Siddharth", "av_siddharth", "From Work Stress Support"], zain: ["Zain", "av_zain", "From ADHD Support"], kunal: ["Kunal", "av_kunal", "From ADHD Support"], vikram: ["Vikram", "av_vikram_c", "From Anxiety Support"] };
    const [name, a, sub] = isAI ? ["Sukoon AI", "ai_icon", "Private · not a therapist"] : names[id] || [cap(id), "av_" + id, "From the voice room"];
    if (!S.chats[id]) S.chats[id] = [];
    const msgs = S.chats[id];
    return `${status()}
    <div class="topbar"><button class="iconbtn" data-back>${I.back}</button><div class="chat-head">${av(a, 36)}<div><b>${name}</b><span>${sub}</span></div></div>${isAI ? "" : `<button class="iconbtn" data-report>${I.dots}</button>`}</div>
    <div class="scroll" id="msgs-scroll">
      <div class="day-label">${isAI ? "Today, 9:12 pm" : "Today"}</div>
      <div class="msgs" id="msgs">${msgs.map(([w, t]) => `<div class="msg ${w === "me" ? "me" : ""}">${t}</div>`).join("")}</div>
      ${isAI ? `<div class="quick" id="quick" style="margin-top:12px"></div>` : `<div class="soft-blue small" style="margin-top:12px;padding:12px 18px;color:var(--ink-2);line-height:1.4">Chats are between members. Never share your phone number or address.</div>`}
    </div>
    ${isAI ? `<div class="disclaimer">If you are in danger, tap Get help now on Check In.</div>` : ""}
    <div class="composer"><input id="chat-input" placeholder="${isAI ? "Type how you feel…" : "Message " + name + "…"}" autocomplete="off">${isAI ? `<button class="circle" id="chat-send" aria-label="Send">${I.up}</button>` : `<button class="btn primary" id="chat-send">Send</button>`}</div>`;
  },

  profile: ({ seg = "checkins" }) => `${status()}
    <div class="topbar" style="justify-content:flex-end;padding-bottom:0;min-height:36px"><button class="iconbtn" data-go="notifications" style="position:relative">${I.bell}${S.notifRead ? "" : '<i style="position:absolute;top:4px;right:5px;width:8px;height:8px;border-radius:50%;background:var(--red)"></i>'}</button><button class="iconbtn" data-go="settings">${I.gear}</button></div>
    <div class="scroll">
      <div class="profile-head"><div class="center">${av("av_profile", 76)}<b style="display:block;font-size:14px;margin-top:8px">${S.nickname} Mehta</b></div>
        <div class="bio"><span>Bio:</span><br>Engineer in Pune. Here to sleep better and worry less.<br><button class="chip sm" style="margin-top:8px" data-editbio>Edit Profile</button></div></div>
      <div class="profile-tabs"><button class="${seg === "checkins" ? "on" : ""}" data-pseg="checkins">My check-ins</button><span style="color:#ddd">|</span><button class="${seg === "groups" ? "on" : ""}" data-pseg="groups">Saved groups</button><span style="color:#ddd">|</span><button data-go="appointments">Appointments</button></div>
      ${seg === "checkins" ? S.myCheckins.map((c) => postCard({ id: 0, who: S.nickname, when: c.when, feel: c.feel, text: c.text, replies: [] })).join("")
        : (S.joined.concat(S.savedGroups.filter((g) => !S.joined.includes(g)))).map((id) => { const g = GROUPS.find((x) => x.id === id); return `<div class="card group-card" data-group="${id}" style="cursor:pointer"><div class="head">${av(g.orb, 44)}<div><h3>${g.name}</h3><div class="meta">${g.members} members · <span class="online">${g.online} online</span></div></div></div><p style="margin:0">${g.short}</p></div>`; }).join("")}
      <div style="height:60px"></div>
    </div>
    <button class="fab" data-tab="home" aria-label="New check-in">${I.plus}</button>
    ${tabbar("profile")}`,

  notifications: () => `${status()}${topbar("Notifications", `<button class="topbar link" style="padding:0" data-markread>Mark all read</button>`)}
    <div class="scroll">
      <div class="eyebrow" style="margin:6px 0 10px">Today</div>
      <div class="notif ${S.notifRead ? "" : "unread"}" data-tab="home"><b>Time for your evening check-in</b><span>It takes 30 seconds.</span><time>Now</time></div>
      <div class="notif ${S.notifRead ? "" : "unread"}" data-open-post="2"><b>Rohan sent kind words</b><span>"That's huge, man. Proud of you."</span><time>2m</time></div>
      <div class="notif" data-go="appointments"><b>Session reminder</b><span>Lydia Philips · Thu, 6 pm · Video</span><time>1h</time></div>
      <div class="eyebrow" style="margin:16px 0 10px">Earlier</div>
      <div class="notif" data-group="adhd"><b>Voice room starts soon</b><span>ADHD Support · Thursday 9 pm</span><time>3h</time></div>
      <div class="notif" data-go="saved"><b>Your week in moods is ready</b><span>3 of 5 check-ins felt pleasant.</span><time>Sun</time></div>
    </div>`,

  settings: () => `${status()}${topbar("Settings & privacy")}
    <div class="scroll">
      <div class="set-list">
        <div class="set-row"><div class="t"><b>Show my check-ins on my profile</b><span>Only you can see them when this is off.</span></div>${toggle("showCheckins", S.settings.showCheckins)}</div>
        <div class="set-row"><div class="t"><b>Post anonymously by default</b></div>${toggle("anon", S.settings.anon)}</div>
        <div class="set-row"><div class="t"><b>App lock</b><span>Face ID or passcode to open Sukoon.</span></div>${toggle("lock", S.settings.lock)}</div>
      </div>
      <div class="set-list">
        <div class="set-row" data-toast="Reminder set for 9:00 pm"><div class="t"><b>Check-in reminder</b><span>Every day at 9:00 pm</span></div>${I.chev}</div>
        <div class="set-row" data-go="notifications"><div class="t"><b>Notifications</b></div>${I.chev}</div>
        <div class="set-row" data-trust><div class="t"><b>Trusted contact</b><span>Who we suggest you text when it is hard</span></div>${I.chev}</div>
      </div>
      <div class="set-list">
        <div class="set-row" data-toast="We'll prepare a file of your check-ins and posts."><div class="t"><b>Download my data</b></div>${I.chev}</div>
        <div class="set-row" data-toast="You haven't blocked anyone."><div class="t"><b>Blocked people</b></div>${I.chev}</div>
        <div class="set-row danger" data-delete><div class="t"><b>Delete my account and data</b><span>This cannot be undone.</span></div></div>
      </div>
    </div>`,
};

function lastMsg(id) {
  const m = S.chats[id];
  if (!m || !m.length) return "";
  const [w, t] = m[m.length - 1];
  return (w === "me" ? "You: " : "") + t.replace(/<[^>]+>/g, "");
}

function supportGroups() {
  const f = cur().params.filter || "All";
  const list = GROUPS.filter((g) => f === "All" || g.cat.includes(f));
  return `${status()}
    <div class="scroll">
      <h1 class="big">Support</h1>
      <div class="seg" style="margin-bottom:20px"><button class="on">Groups</button><button data-seg="experts">Experts</button></div>
      <div class="search" style="margin-bottom:20px">${I.search}<input placeholder="Search groups" id="group-search"></div>
      <div class="chips row" style="margin-bottom:20px">${["All", "Anxiety", "Work", "Sleep", "Family"].map((t) => `<button class="chip ${f === t ? "on" : ""}" data-gfilter="${t}">${t}</button>`).join("")}</div>
      <div id="group-list">${list.map((g) => `<div class="card group-card" data-name="${g.name.toLowerCase()}">
        <div class="head" data-group="${g.id}" style="cursor:pointer">${av(g.orb, 44)}<div><h3>${g.name}</h3><div class="meta">${g.members} members · <span class="online">${g.online} online</span></div></div></div>
        <p data-group="${g.id}" style="cursor:pointer">${g.short}</p>
        <div class="foot">${g.tags.map((t) => `<span class="tag">${t}</span>`).join("")}${S.joined.includes(g.id) ? `<button class="btn ghost sm" data-room="${g.id}">Open room</button>` : `<button class="btn primary sm" data-group="${g.id}">Join</button>`}</div>
      </div>`).join("")}</div>
    </div>${tabbar("support")}`;
}
function supportExperts() {
  const f = cur().params.filter || "All";
  const list = EXPERTS.filter((e) => f === "All" || e.cat.includes(f));
  return `${status()}
    <div class="scroll">
      <h1 class="big">Support</h1>
      <div class="seg" style="margin-bottom:20px"><button data-seg="groups">Groups</button><button class="on">Experts</button></div>
      <div class="chips row" style="margin-bottom:20px">${["All", "Work", "Relationships", "Loneliness"].map((t) => `<button class="chip ${f === t ? "on" : ""}" data-efilter="${t}">${t}</button>`).join("")}</div>
      ${list.map((e) => `<div class="card expert"><div class="head">${av(e.av, 60)}<div><h3>${e.name}</h3><div class="role">${e.role}</div><div class="topics">${e.topics}</div></div></div>
        <div class="chips"><span class="tag">Next: ${e.next}</span>${e.langs.map((l) => `<span class="tag">${l}</span>`).join("")}</div>
        <div class="btns"><button class="btn ghost" data-expert="${e.id}">View profile</button><button class="btn primary" data-book="${e.id}">Book session</button></div></div>`).join("")}
    </div>${tabbar("support")}`;
}

/* ---------------- behaviour after render ---------------- */
const RISK = /(suicid|kill myself|end it|end my life|hurt myself|self[- ]?harm|want to die|no reason to live|marna|khatam)/i;

const AFTER = {
  create(el) {
    el.querySelector("#create-continue").onclick = () => {
      const v = el.querySelector("#nick").value.trim();
      if (!v) return toast("Pick a nickname first");
      S.nickname = v;
      go("applock");
    };
  },
  applock(el) { keypad(el, () => { toast("App lock is on"); go("home", {}, { root: true, anim: "fade" }); }); },
  signin(el) { keypad(el, () => go("home", {}, { root: true, anim: "fade" })); },
  pick(el) {
    const car = el.querySelector("#carousel");
    const on = car.querySelector(".on");
    requestAnimationFrame(() => { car.scrollLeft = on.offsetLeft - car.clientWidth / 2 + on.clientWidth / 2; });
  },
  write(el) {
    const ta = el.querySelector("#note");
    ta.oninput = () => (S.note = ta.value);
    el.querySelector("#save-checkin").onclick = () => {
      S.note = ta.value.trim();
      if (RISK.test(S.note)) { toast("You don't have to carry this alone."); return go("help"); }
      S.checkins++;
      const day = (new Date().getDay() + 6) % 7;
      S.week[day] = PLEASANT.includes(S.feeling) ? ["#5ccf6b", "#f8b822", "#4d8dff", "#b56cf0"][day % 4] : "#f2643f";
      S.weekDays = S.week.filter(Boolean).length;
      S.myCheckins.unshift({ when: "Today<br>" + new Date().toLocaleTimeString("en-GB", { hour: "numeric", minute: "2-digit" }), feel: S.feeling, text: S.note || "Checked in without words." });
      go("saved", {}, { replace: true });
    };
  },
  share(el) {
    const ta = el.querySelector("#post-text");
    const count = el.querySelector("#count");
    ta.oninput = () => (count.textContent = ta.value.length + " / 500");
    el.querySelector("#post-btn").onclick = () => {
      const text = ta.value.trim();
      if (!text) return toast("Write a few words first");
      if (RISK.test(text)) {
        toast("Your post is held back. Here are people who can help right now.");
        return go("help");
      }
      const anon = el.querySelector('[data-toggle="shareAnon"]').classList.contains("on");
      S.posts.unshift({ id: Date.now(), who: anon ? "Someone" : S.nickname, when: "Just now", feel: S.feeling, text, replies: [], tag: "Wellness" });
      S.note = "";
      S.feedFilter = "All";
      tab("feed");
      toast("Posted to Safe Feed");
    };
  },
  post(el, { id }) {
    const p = S.posts.find((x) => x.id === id);
    const input = el.querySelector("#kind-input");
    const send = () => {
      const t = input.value.trim();
      if (!t) return;
      if (RISK.test(t)) { toast("That reply is held back. Get help now is open for you."); return go("help"); }
      p.replies.push([S.settings.anon ? "Someone" : S.nickname, "now", t]);
      render("fade");
    };
    el.querySelector("#kind-send").onclick = send;
    input.onkeydown = (e) => e.key === "Enter" && send();
  },
  breathing(el) {
    let left = 120, paused = false, phase = 0, count = 4;
    const PH = [["Breathe in", 4, 1.35], ["Hold", 4, 1.35], ["Breathe out", 6, 0.85]];
    const core = el.querySelector("#core"), lab = el.querySelector("#phase"), clock = el.querySelector("#clock");
    const setPhase = () => { lab.textContent = PH[phase][0]; count = PH[phase][1]; core.style.transitionDuration = PH[phase][1] + "s"; core.style.transform = `scale(${PH[phase][2]})`; core.textContent = count; };
    setPhase();
    timers.push(setInterval(() => {
      if (paused) return;
      left--; count--;
      clock.textContent = Math.floor(left / 60) + ":" + String(left % 60).padStart(2, "0");
      if (left <= 0) { clearTimers(); lab.textContent = "Well done"; core.textContent = "✓"; core.style.transform = "scale(1)"; el.querySelector("#pause").textContent = "Done"; el.querySelector("#pause").onclick = back; return; }
      if (count <= 0) { phase = (phase + 1) % 3; setPhase(); } else core.textContent = count;
    }, 1000));
    el.querySelector("#pause").onclick = (e) => { paused = !paused; e.target.textContent = paused ? "Resume" : "Pause"; };
  },
  support(el) {
    const s = el.querySelector("#group-search");
    if (s) s.oninput = () => el.querySelectorAll("#group-list .card").forEach((c) => (c.style.display = c.dataset.name.includes(s.value.toLowerCase()) ? "" : "none"));
  },
  room(el) {
    el.querySelector("#mic").onclick = () => {
      if (S.room.muted && !S.room.hand) return toast("Raise your hand first. The group lead will bring you in.");
      S.room.muted = !S.room.muted; render("fade");
    };
    el.querySelector("#hand").onclick = () => {
      S.room.hand = !S.room.hand;
      render("fade");
      if (S.room.hand) { toast("Hand raised. The group lead can invite you to speak."); timers.push(setTimeout(() => { if (cur().name === "room") { toast("Kunal invited you to speak. Tap the mic when ready."); } }, 2600)); }
    };
  },
  chats(el) {
    const s = el.querySelector("#chat-search");
    s.oninput = () => el.querySelectorAll("#chat-list .chat-item").forEach((c) => (c.style.display = c.dataset.name.includes(s.value.toLowerCase()) ? "" : "none"));
  },
  chat(el, { id }) {
    const msgsEl = el.querySelector("#msgs"), sc = el.querySelector("#msgs-scroll"), input = el.querySelector("#chat-input");
    const add = (w, t) => { S.chats[id].push([w, t]); const d = document.createElement("div"); d.className = "msg " + (w === "me" ? "me" : ""); d.innerHTML = t; msgsEl.appendChild(d); sc.scrollTop = sc.scrollHeight; };
    sc.scrollTop = sc.scrollHeight;
    const quick = el.querySelector("#quick");
    const setQuick = (opts) => { if (!quick) return; quick.innerHTML = opts.map((o) => `<button class="chip" data-q="${o}">${o}</button>`).join(""); quick.querySelectorAll("[data-q]").forEach((b) => (b.onclick = () => send(b.dataset.q))); };
    const typing = (fn) => { const d = document.createElement("div"); d.className = "msg typing"; d.textContent = "…"; msgsEl.appendChild(d); sc.scrollTop = sc.scrollHeight; timers.push(setTimeout(() => { d.remove(); fn(); }, 900)); };
    const aiReply = (t) => {
      const step = S.chats.ai.filter(([w]) => w === "me").length;
      if (/breath/i.test(t)) { typing(() => { add("them", "Okay. Two minutes, in for 4, hold for 4, out for 6. I'll open it for you."); timers.push(setTimeout(() => go("breathing"), 1200)); }); return setQuick([]); }
      if (/just talk/i.test(t)) { typing(() => add("them", "I'm here. What's been taking up the most space in your head today?")); return setQuick([]); }
      if (step === 1) { typing(() => { add("them", "That sounds draining. Is it more racing thoughts, or more restless in your body?"); setQuick(["Racing thoughts mostly.", "Restless body"]); }); return; }
      if (step === 2) { typing(() => { add("them", "Want to try a 2-minute breathing exercise, or just talk it through?"); setQuick(["Try breathing", "Just talk"]); }); return; }
      typing(() => add("them", "Thanks for telling me. Writing it down in a check-in can help you see the pattern later. I'm not a therapist, but I can help you find one in Support if you want."));
      setQuick([]);
    };
    const send = (t) => {
      t = (t || input.value).trim();
      if (!t) return;
      input.value = "";
      add("me", t.replace(/</g, "&lt;"));
      if (RISK.test(t)) {
        typing(() => { add("them", "I'm really glad you told me. You deserve support right now from a real person. I'm opening Get help now."); timers.push(setTimeout(() => go("help"), 1500)); });
        return setQuick([]);
      }
      if (id === "ai") aiReply(t);
      else typing(() => add("them", ["Glad you messaged.", "Same, man. One day at a time.", "Talk later in the room?"][S.chats[id].length % 3]));
    };
    if (id === "ai" && S.chats.ai.length === 1) setQuick(["Not great. Couldn't focus at work and I'm wired now.", "Okay, actually."]);
    el.querySelector("#chat-send").onclick = () => send();
    input.onkeydown = (e) => e.key === "Enter" && send();
  },
};

function keypad(el, done) {
  let code = "";
  const dots = el.querySelectorAll("[data-dot]");
  const paint = () => dots.forEach((d, i) => d.classList.toggle("on", i < code.length));
  el.querySelectorAll("[data-key]").forEach((b) => (b.onclick = () => {
    const k = b.dataset.key;
    if (k === "") return;
    if (k === "⌫") code = code.slice(0, -1); else if (code.length < 4) code += k;
    paint();
    if (code.length === 4) setTimeout(done, 250);
  }));
  const skip = el.querySelector("[data-skiplock]");
  if (skip) skip.onclick = () => { toast("Face ID is on"); go("home", {}, { root: true, anim: "fade" }); };
}

/* ---------------- global click handling ---------------- */
document.addEventListener("click", (e) => {
  const t = e.target.closest("button, [data-go], [data-tab], [data-open-post], [data-group], [data-chat], [data-member], [data-toast], [data-trust], [data-delete], .set-row");
  if (!t || !host().contains(t)) return;
  const d = t.dataset;

  if ("back" in d) return back();
  if (d.tab) return tab(d.tab);
  if ("tabExperts" in d) { stack = [{ name: "support", params: { seg: "experts" } }]; return render("fade"); }
  if (d.go) return go(d.go);
  if (d.toast) return toast(d.toast);

  if (d.toggle) {
    const k = d.toggle;
    t.classList.toggle("on");
    const v = t.classList.contains("on");
    if (k === "agree") { S.agree = v; const c = document.getElementById("create-continue"); if (c) c.disabled = !v; }
    else if (k in S.settings) { S.settings[k] = v; toast(v ? "Turned on" : "Turned off"); }
    return;
  }
  const single = t.closest("[data-single]");
  if (single && d.val) { S[single.dataset.single] = d.val; single.querySelectorAll(".chip").forEach((c) => c.classList.toggle("on", c === t)); return; }
  const multi = t.closest("[data-multi]");
  if (multi && d.val) { t.classList.toggle("on"); S.goals = [...multi.querySelectorAll(".on")].map((c) => c.dataset.val); return; }

  if (d.quad) { S.feeling = QUADRANT_START[d.quad]; return go("pick"); }
  if (d.feel) {
    S.feeling = d.feel;
    const f = feeling(d.feel);
    document.querySelectorAll("#carousel button").forEach((b) => b.classList.toggle("on", b === t));
    const pill = document.getElementById("feel-pill");
    pill.innerHTML = `${feelLayers(f, 80)}<b>${f.name}</b><span>${f.meaning}</span>`;
    t.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
    return;
  }

  if (d.assess) {
    if (d.assess !== "anxiety") return toast(`The ${ASSESSMENTS.find((a) => a.id === d.assess).name} questions aren't in this prototype yet. Try Anxiety.`);
    S.answers = [];
    return go("instructions");
  }
  if ("start" in d) return go("question", { n: 0 });
  if (d.answer !== undefined) {
    const n = cur().params.n;
    S.answers[n] = +d.answer;
    t.parentElement.querySelectorAll(".option").forEach((o) => o.classList.toggle("on", o === t));
    setTimeout(() => {
      if (n < 8) go("question", { n: n + 1 }, { replace: true });
      else {
        const score = S.answers.reduce((a, b) => a + (b || 0), 0);
        const level = score >= 18 ? "High" : score >= 8 ? "Moderate" : "Low";
        S.assessment = { score, level };
        go("result", {}, { replace: true });
        if (level === "High") setTimeout(() => go("help"), 700);
      }
    }, 260);
    return;
  }

  if (d.filter) { S.feedFilter = d.filter; return render("fade"); }
  if (d.kind) { e.stopPropagation(); t.style.color = "#e5421f"; return toast("You sent “You're not alone”"); }
  if (d.openPost) { if (cur().name === "post") return; return go("post", { id: +d.openPost }); }
  if ("report" in d) return sheet(`<h3>Report or block</h3><p>If someone may be in danger, report it and our team steps in. Reports are anonymous.</p><div style="display:flex;flex-direction:column;gap:10px"><button class="btn primary" data-close data-toast="Thanks. We'll look at this soon.">Report</button><button class="btn ghost" data-close>Cancel</button></div>`);

  if (d.seg) { stack = [{ name: "support", params: { seg: d.seg } }]; return render("fade"); }
  if (d.gfilter) { cur().params.filter = d.gfilter; return render("fade"); }
  if (d.efilter) { cur().params.filter = d.efilter; return render("fade"); }
  if (d.group) return go("group", { id: d.group });
  if (d.join) { S.joined.push(d.join); toast("You joined. The group sees only your nickname."); return go("room", { id: d.join }, { replace: true }); }
  if (d.room) return go("room", { id: d.room });
  if (d.savegroup) { if (!S.savedGroups.includes(d.savegroup)) S.savedGroups.push(d.savegroup); return toast("Saved to your profile"); }
  if (d.member) {
    if (d.member === "arjun") return;
    const n = d.member === "kunal2" ? "kunal" : d.member;
    if (!S.chats[n]) S.chats[n] = [];
    return go("chat", { id: n });
  }
  if (d.expert) return go("expert", { id: d.expert });
  if (d.book) { S.booking.expert = d.book; return go("book", { id: d.book }); }
  if (d.day) { S.booking.day = +d.day; return render("fade"); }
  if (d.time) { S.booking.time = d.time; return render("fade"); }
  if (d.type) { S.booking.type = d.type; return render("fade"); }
  if (d.confirm) {
    const b = S.booking;
    const dn = { 4: "Tue", 5: "Wed", 6: "Thu", 7: "Fri", 8: "Sat" }[b.day];
    S.appointments = S.appointments.filter((a) => a.expert !== d.confirm);
    S.appointments.unshift({ expert: d.confirm, label: `${dn}, ${b.day} Nov · ${b.time.replace(":00", "")}` });
    toast("Booked. We'll remind you an hour before.");
    stack = [{ name: "profile", params: {} }];
    return go("appointments");
  }
  if (d.appseg) { cur().params.seg = d.appseg; return render("fade"); }
  if ("joincall" in d) return toast("The call opens 10 minutes before your session.");

  if (d.chat) return go("chat", { id: d.chat });
  if (d.pseg) { cur().params.seg = d.pseg; return render("fade"); }
  if ("markread" in d) { S.notifRead = true; return render("fade"); }
  if ("editbio" in d) return toast("Editing your profile isn't in this prototype yet.");
  if ("trust" in d) return sheet(`<h3>Message someone you trust</h3><p>We wrote this for you. Change anything, then pick who gets it.</p><div class="card" style="background:#f5f7f9;font-size:15px;line-height:1.45;margin-bottom:16px">Hey, I'm having a hard day. Can you call me when you're free?</div><div style="display:flex;flex-direction:column;gap:10px"><button class="btn primary" data-close data-toast="Opening your messages app…">Choose who gets it</button><button class="btn ghost" data-close>Cancel</button></div>`);
  if ("delete" in d) return sheet(`<h3>Delete everything?</h3><p>Your check-ins, posts and chats will be deleted. This cannot be undone.</p><div style="display:flex;flex-direction:column;gap:10px"><button class="btn primary" style="background:var(--red)" data-close data-restart>Delete my account and data</button><button class="btn ghost" data-close>Cancel</button></div>`);
  if ("restart" in d) { stack = []; return go("welcome", {}, { anim: "fade" }); }
});

/* desktop shortcuts */
document.addEventListener("click", (e) => {
  const j = e.target.closest("[data-jump]");
  if (!j) return;
  const [name, p] = j.dataset.jump.split(":");
  const roots = { welcome: "welcome", home: "home", feed: "feed", support: "support", chats: "chats", profile: "profile" };
  if (roots[name]) { stack = [{ name, params: {} }]; render("fade"); }
  else if (name === "experts") { stack = [{ name: "support", params: { seg: "experts" } }]; render("fade"); }
  else if (name === "assess") { stack = [{ name: "home", params: {} }]; S.answers = []; go("instructions"); }
  else { stack = [{ name: "home", params: {} }]; go(name, p ? { id: p } : {}); }
});

/* start */
const start = (location.hash || "").slice(1);
if (["home", "feed", "support", "chats", "profile"].includes(start)) tab(start);
else go("welcome");
