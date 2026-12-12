const $ = (s) => document.querySelector(s);
const $$ = (s) => [...document.querySelectorAll(s)];
const KEY = "draftflow_packs_v1";
let latestPack = null;
function isRussian(text){return /[А-Яа-яЁё]/.test(text)}
function hook(topic,ru){
 return ru ? \`Не усложняйте \${topic.toLowerCase()}. Начните с этого.\` : \`Stop overcomplicating \${topic.toLowerCase()}. Start with this.\`;
}
function titleCase(s){return s.charAt(0).toUpperCase()+s.slice(1)}
const templates = {
 shorts: (topic,audience,tone,ru) => ru
 ? \`ЗАЦЕПКА (0–3 сек)
\${hook(topic,true)}

ОСНОВНАЯ ЧАСТЬ (3–25 сек)
Если вы \${audience.toLowerCase()}, вот практичный способ разобраться с темой «\${topic}».

1. Сформулируйте одну конкретную цель.
2. Уберите лишние действия и сосредоточьтесь на главном.
3. Проверьте результат и улучшите подход.

ЗАВЕРШЕНИЕ
Сохраните эту идею и попробуйте сегодня.

ВИЗУАЛЬНЫЕ ЗАМЕТКИ
• Начните с крупного текста на экране.
• Покажите отдельный визуальный акцент для каждого пункта.
• Завершите предложением сохранить ролик или подписаться.\`
 : \`HOOK (0–3 sec)
\${hook(topic,false)}

MAIN (3–25 sec)
If you're \${audience.toLowerCase()}, here's a practical way to approach \${topic.toLowerCase()}.

1. Start with one clear goal.
2. Remove unnecessary steps and focus on what creates a result.
3. Test the approach, review what worked, and improve it.

CLOSE
Save this idea and try it today.

VISUAL NOTES
• Open with large on-screen hook text.
• Use one visual change for each key point.
• End with a simple save/follow prompt.\`,
 tiktok: (topic,audience,tone,ru) => ru
 ? \`ТЕКСТ В НАЧАЛЕ
\${hook(topic,true)}

ТЕКСТ НА ЭКРАНЕ / ОЗВУЧКА
Многие \${audience.toLowerCase()} unnecessarily усложняют этот процесс.
Начните с простого: выберите один результат, сделайте первый полезный шаг и оцените, что получилось.
Не добавляйте сложные инструменты, пока не проверили базовый подход.

ПРИЗЫВ К ДЕЙСТВИЮ
Подпишитесь — здесь больше практических советов.\`.replace("unnecessarily усложняют","часто слишком усложняют")
 : \`OPENING TEXT
\${hook(topic,false)}

VOICEOVER / ON-SCREEN TEXT
A lot of \${audience.toLowerCase()} make this harder than it needs to be.
The useful starting point for \${topic.toLowerCase()} is simple: choose one outcome, take the smallest useful action, then measure the result.
Don't add complexity before you've tested the basics.

CTA
Follow for more practical workflows.\`,
 telegram: (topic,audience,tone,ru) => ru
 ? \`⚡ \${titleCase(topic)}

Если вы \${audience.toLowerCase()}, начните с простого подхода.

Не пытайтесь сделать всё сразу. Выберите конкретную цель, разделите её на несколько понятных шагов и проверьте результат на практике.

Что делать:
1. Определите, какого результата хотите добиться.
2. Выберите самый простой способ.
3. Протестируйте его и отметьте, что нужно улучшить.

Сохраните пост, чтобы вернуться к нему позже.\`
 : \`⚡ \${titleCase(topic)}

If you're \${audience.toLowerCase()}, here's a practical starting point.

The key is to avoid trying to do everything at once. Pick one clear outcome, break it into a few manageable steps, and test the process in real conditions.

What to do next:
1. Define the result you want.
2. Choose the simplest method.
3. Try it and note what needs improvement.

Save this post so you can return to the idea later.\`,
 instagram: (topic,audience,tone,ru) => ru
 ? \`\${hook(topic,true)}

Практический совет для аудитории «\${audience}»: начните с чёткой цели, повторяемого процесса и регулярной проверки результата.

Сохраните публикацию и отправьте тому, кому пригодится этот подход.

#созданиеконтента #контент #ии #продуктивность\`
 : \`\${hook(topic,false)}

A practical reminder for \${audience.toLowerCase()}: progress comes from a clear goal, a repeatable process, and consistent testing.

Save this for later and share it with someone who needs a simpler workflow.

#contentcreation #creatorworkflow #digitaltools #productivity\`
};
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
 const ru=isRussian(topic); const outputAudience=ru && /^beginner creators$/i.test(audience) ? "начинающие авторы контента" : audience; const pack={id:Date.now(),topic,audience,tone,created:new Date().toISOString(),items:channels.map(k=>({channel:k,label:({shorts:"YouTube Shorts",tiktok:"TikTok",telegram:"Telegram",instagram:"Instagram"}[k]),content:templates[k](topic,outputAudience,tone,ru)}))};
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
