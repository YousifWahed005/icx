// ============================================================
//  AIESEC in Suez — Shared Data Layer
// ============================================================

const ICX_KEY         = "icx_opportunities";
const ATTRACTIONS_KEY = "icx_attractions";
const SETTINGS_KEY    = "icx_settings";

// ── Default Settings ──────────────────────────────────────
const DEFAULT_SETTINGS = {
  apply_url: "#",
  igv_description:  "iGV (Incoming Global Volunteer) — شارك في مشاريع تطوعية مجتمعية وابنِ مهاراتك مع مجتمع عالمي.",
  igte_description: "iGTE (Incoming Global Talent & Entrepreneur) — احصل على تجربة عمل حقيقية أو طوّر مشروعك مع فريق محلي.",
};

// ── Default Attractions ────────────────────────────────────
const DEFAULT_ATTRACTIONS = [
  { id: "att-1", type: "image", url: "figma-assets/hero.png",        caption: "AIESEC in Suez Team",        order: 1 },
  { id: "att-2", type: "image", url: "figma-assets/testimonial.png", caption: "Exchange Participants 2024", order: 2 },
];

// ── Default Opportunities ──────────────────────────────────
const DEFAULT_OPPORTUNITIES = [
  { id:"opp-1",  name:"Skill Up!",        duration:"4 weeks", program_type:"igv",  icon:"↗", icon_color:"orange", location:"Suez, Egypt",  accommodation:"Provided", fee:"300 $", slots:5, learn_more_url:"#", booklet_url:"#", status:"active" },
  { id:"opp-2",  name:"Fingerprint",      duration:"4 weeks", program_type:"igte", icon:"◈", icon_color:"pink",   location:"Suez, Egypt",    accommodation:"Provided", fee:"350 $", slots:3, learn_more_url:"#", booklet_url:"#", status:"active" },
  { id:"opp-3",  name:"Global Classroom", duration:"4 weeks", program_type:"igte", icon:"□", icon_color:"pink",   location:"Suez, Egypt",    accommodation:"Provided", fee:"320 $", slots:5, learn_more_url:"#", booklet_url:"#", status:"active" },
  { id:"opp-4",  name:"Green Steps",      duration:"6 weeks", program_type:"igv",  icon:"✦", icon_color:"purple", location:"Suez, Egypt",    accommodation:"Provided", fee:"350 $", slots:5, learn_more_url:"#", booklet_url:"#", status:"active" },
  { id:"opp-5",  name:"Scale Up!",        duration:"4 weeks", program_type:"igte", icon:"↗", icon_color:"teal",   location:"Suez, Egypt",     accommodation:"Provided", fee:"400 $", slots:4, learn_more_url:"#", booklet_url:"#", status:"active" },
  { id:"opp-6",  name:"Heartbeat",        duration:"4 weeks", program_type:"igv",  icon:"♡", icon_color:"teal",   location:"Suez, Egypt",     accommodation:"Provided", fee:"300 $", slots:6, learn_more_url:"#", booklet_url:"#", status:"active" },
  { id:"opp-7",  name:"Founders",         duration:"8 weeks", program_type:"igte", icon:"▣", icon_color:"orange", location:"Suez, Egypt",     accommodation:"Provided", fee:"450 $", slots:2, learn_more_url:"#", booklet_url:"#", status:"active" },
];

// ══ OPPORTUNITIES ══════════════════════════════════════════
function getOpportunities() {
  try { const r = localStorage.getItem(ICX_KEY); if (r) return JSON.parse(r); } catch(e){}
  saveOpportunities(DEFAULT_OPPORTUNITIES);
  return DEFAULT_OPPORTUNITIES;
}
function saveOpportunities(data) { localStorage.setItem(ICX_KEY, JSON.stringify(data)); }
function addOpportunity(opp)     { const l=getOpportunities(); opp.id="opp-"+Date.now(); l.push(opp); saveOpportunities(l); return opp; }
function updateOpportunity(id,u) { const l=getOpportunities(); const i=l.findIndex(o=>o.id===id); if(i===-1)return false; l[i]={...l[i],...u}; saveOpportunities(l); return true; }
function deleteOpportunity(id)   { saveOpportunities(getOpportunities().filter(o=>o.id!==id)); }

// ══ ATTRACTIONS ════════════════════════════════════════════
function getAttractions() {
  try { const r = localStorage.getItem(ATTRACTIONS_KEY); if (r) return JSON.parse(r); } catch(e){}
  saveAttractions(DEFAULT_ATTRACTIONS);
  return DEFAULT_ATTRACTIONS;
}
function saveAttractions(data)    { localStorage.setItem(ATTRACTIONS_KEY, JSON.stringify(data)); }
function addAttraction(att)       { const l=getAttractions(); att.id="att-"+Date.now(); att.order=l.length+1; l.push(att); saveAttractions(l); return att; }
function updateAttraction(id,u)   { const l=getAttractions(); const i=l.findIndex(a=>a.id===id); if(i===-1)return false; l[i]={...l[i],...u}; saveAttractions(l); return true; }
function deleteAttraction(id)     { saveAttractions(getAttractions().filter(a=>a.id!==id)); }

// ══ SETTINGS ═══════════════════════════════════════════════
function getSettings() {
  try { const r = localStorage.getItem(SETTINGS_KEY); if (r) return {...DEFAULT_SETTINGS,...JSON.parse(r)}; } catch(e){}
  return DEFAULT_SETTINGS;
}
function saveSettings(data) { localStorage.setItem(SETTINGS_KEY, JSON.stringify({...getSettings(),...data})); }
