const $ = (s) => document.querySelector(s);
const $$ = (s) => [...document.querySelectorAll(s)];
const KEY = "draftflow_packs_v1";
let latestPack = null;
const templates = {
  shorts: (topic,audience,tone) => `HOOK (0–3 sec)\n${hook(topic)}\n\nMAIN (3–25 sec)\nIf you're ${audience.toLowerCase()}, here's a practical way to approach ${topic.toLowerCase()}.\n\n1. Start with one clear goal.\n2. Remove unnecessary steps and focus on what creates a result.\n3. Test the approach, review what worked, and improve it.\n\nCLOSE\nSave this idea and try it today.\n\nVISUAL NOTES\n• Open with large on-screen hook text.\n• Use one visual change for each key point.\n• End with a simple save/follow prompt.`,
  tiktok: (topic,audience,tone) => `OPENING TEXT\n${hook(topic)}\n\nVOICEOVER / ON-SCREEN TEXT\nA lot of ${audience.toLowerCase()} make this harder than it needs to be.\nThe useful starting point for ${topic.toLowerCase()} is simple: choose one outcome, take the smallest useful action, then measure the result.\nDon't add complexity before you've tested the basics.\n\nCTA\nFollow for more practical workflows.`,
  telegram: (topic,audience,tone) => `⚡ ${titleCase(topic)}\n\nIf you're ${audience.toLowerCase()}, here's a practical starting point.\n\nThe key is to avoid trying to do everything at once. Pick one clear outcome, break it into a few manageable steps, and test the process in real conditions.\n\nWhat to do next:\n1. Define the result you want.\n2. Choose the simplest method.\n3. Try it and note what needs improvement.\n\nSave this post so you can return to the idea later.`,
  instagram: (topic,audience,tone) => `${hook(topic)}\n\nA practical reminder for ${audience.toLowerCase()}: progress comes from a clear goal, a repeatable process, and consistent testing.\n\nSave this for later and share it with someone who needs a simpler workflow.\n\n#contentcreation #creatorworkflow #digitaltools #productivity`
};
function hook(t){return `Stop overcomplicating ${t.toLowerCase()}. Start with this.`}
function titleCase(s){return s.charAt(0).toUpperCase()+s.slice(1)}
function readPacks(){try{return JSON.parse(localStorage.getItem(KEY)||"[]")}catch{return []}}
function writePacks(p){localStorage.setItem(KEY,JSON.stringify(p));updateCount()}
function updateCount(){$("#library-count").textContent=readPacks().length}
function toast(msg){const el=$("#toast");el.textContent=msg;el.classList.add("show");setTimeout(()=>el.classList.remove("show"),1800)}
function escapeHtml(s){return s.replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function generate(){
 const topic=$("#topic").value.trim(), audience=$("#audience").value.trim()||"curious beginners", tone=$("#tone").value;
 const channels=$$('.platform input:checked').map(x=>x.value);
 $("#error").textContent="";
 if(topic.length<8){$("#error").textContent="Enter a topic with at least 8 characters.";return}
 if(!channels.length){$("#error").textContent="Select at least one output channel.";return}
 const pack={id:Date.now(),topic,audience,tone,created:new Date().toISOString(),items:channels.map(k=>({channel:k,label:({shorts:"YouTube Shorts",tiktok:"TikTok",telegram:"Telegram",instagram:"Instagram"}[k]),content:templates[k](topic,audience,tone)}))};
 latestPack=pack;renderResults(pack);toast("Content pack generated");
}
function renderResults(pack){
 $("#empty-state").classList.add("hidden");$("#results").classList.remove("hidden");
 $("#output-count").textContent=`${pack.items.length} formats`;
 $("#results").innerHTML=pack.items.map((it,i)=>`<article class="result-card"><div class="result-head"><b>${escapeHtml(it.label)}</b><button data-copy="${i}">Copy text</button></div><pre>${escapeHtml(it.content)}</pre><div class="result-meta">Draft · ${escapeHtml(pack.topic)}</div></article>`).join("")+`<button class="primary-btn" id="save-pack">＋ Save pack to library</button>`;
 $$("[data-copy]").forEach(b=>b.addEventListener("click",()=>{const text=pack.items[+b.dataset.copy].content;navigator.clipboard?.writeText(text).then(()=>toast("Copied to clipboard")).catch(()=>toast("Clipboard unavailable"))}));
 $("#save-pack").addEventListener("click",()=>{const packs=readPacks();packs.unshift(pack);writePacks(packs);toast("Saved to your library");renderLists()});
}
function renderLists(){
 const packs=readPacks();const html=packs.length?packs.map(p=>`<div class="saved-item"><div><b>${escapeHtml(p.topic)}</b><p>${new Date(p.created).toLocaleString()} · ${p.items.length} formats · ${escapeHtml(p.audience)}</p></div><div class="saved-actions"><button data-open="${p.id}">Open</button><button data-delete="${p.id}">Delete</button></div></div>`).join(""):'<div class="empty-list">No saved content yet. Generate a pack in AI Studio and save it here.</div>';
 $("#library-list").innerHTML=html;$("#planner-list").innerHTML=html;
 $$("[data-open]").forEach(b=>b.addEventListener("click",()=>{const p=readPacks().find(x=>x.id===+b.dataset.open);if(p){showView("studio");latestPack=p;$("#topic").value=p.topic;renderResults(p)}}));
 $$("[data-delete]").forEach(b=>b.addEventListener("click",()=>{writePacks(readPacks().filter(x=>x.id!==+b.dataset.delete));renderLists()}));
}
function showView(name){$$(".view").forEach(v=>v.classList.remove("active"));$("#view-"+name).classList.add("active");$$(".nav-item[data-view]").forEach(b=>b.classList.toggle("active",b.dataset.view===name));$("#crumb").textContent=({studio:"AI Studio",planner:"Content planner",library:"My library",settings:"Settings"})[name];$("#sidebar").classList.remove("open");renderLists()}
$$(".nav-item[data-view]").forEach(b=>b.addEventListener("click",()=>showView(b.dataset.view)));
$$("[data-go]").forEach(b=>b.addEventListener("click",()=>showView(b.dataset.go)));
$$(".platform input").forEach(c=>c.addEventListener("change",()=>c.closest(".platform").classList.toggle("selected",c.checked)));
$("#generate").addEventListener("click",generate);
$("#mobile-menu").addEventListener("click",()=>$("#sidebar").classList.toggle("open"));
$("#clear-data").addEventListener("click",()=>{if(confirm("Delete all saved DraftFlow content from this browser?")){localStorage.removeItem(KEY);renderLists();$("#settings-message").textContent="Local content deleted.";toast("Local content deleted")}});
updateCount();renderLists();
