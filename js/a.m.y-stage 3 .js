(() => {
"use strict";
const K={tasks:"amy_s3_tasks",reminders:"amy_s3_reminders",memories:"amy_s3_memories",mode:"amy_personality"};
const get=(k)=>{try{return JSON.parse(localStorage.getItem(k)||"[]")}catch{return[]}};
const set=(k,v)=>localStorage.setItem(k,JSON.stringify(v));
const mode=()=>localStorage.getItem(K.mode)||"Sassy";
const tone=s=>mode()==="Friendly"?s:mode()==="Savage"?s+" And ignoring it won't make it vanish.":" "+s+" I've got my eye on you.";
function dateFrom(s){let d=new Date(),t=s.toLowerCase();if(t.includes("tomorrow")){d.setDate(d.getDate()+1);return d.toISOString()}if(t.includes("today"))return d.toISOString();let m=t.match(/in (\\d+) days?/);if(m){d.setDate(d.getDate()+ +m[1]);return d.toISOString()}return null}
function answer(raw){let s=raw.trim(),t=s.toLowerCase();if(!s)return "Give me something to work with.";
if(t.startsWith("remember that ")||t.startsWith("remember ")){let note=s.replace(/^remember( that)? /i,"");let a=get(K.memories);a.unshift({note,at:new Date().toISOString()});set(K.memories,a);return "Saved in this browser: “"+note+"”."}
if(/^(add a task:|add task:|task:)/i.test(s)){let title=s.split(":").slice(1).join(":").trim();if(!title)return "Add the task after the colon.";let a=get(K.tasks);a.unshift({title,done:false});set(K.tasks,a);return "Task added: "+title+"."}
if(t.startsWith("remind me to ")){let body=s.slice(13),due=dateFrom(body),title=body.replace(/\\b(today|tomorrow|in \\d+ days?)\\b/i,"").trim();let a=get(K.reminders);a.unshift({title:title||body,dueAt:due,done:false});set(K.reminders,a);return "Reminder saved: "+(title||body)+(due?" — "+new Date(due).toLocaleString():"") }
if(t.includes("what do you remember")||t==="show memories"){let a=get(K.memories);return a.length?"I remember:\\n"+a.map((x,i)=>(i+1)+". "+x.note).join("\\n"):"No memories saved yet. Say “Remember that …”."}
if(t.includes("what do i need to do")||t.includes("my tasks")||t==="show tasks"){let a=get(K.tasks).filter(x=>!x.done),b=get(K.reminders).filter(x=>!x.done);return a.length||b.length?["Still on your plate:",...a.map(x=>"Task: "+x.title),...b.map(x=>"Reminder: "+x.title+(x.dueAt?" — "+new Date(x.dueAt).toLocaleString():""))].join("\\n"):"Your list is clear. Suspiciously organised."}
if(t==="help"||t.includes("what can you do"))return "I can add tasks, save reminders, remember notes and show your open items. Try “Add a task: pay electricity”.";
return "I don't understand that command yet. Type “help” to see what I can do.";
}
function render(){let r=document.getElementById("amy-stage3-root");if(!r)return;r.innerHTML=`<div class="amy3"><header><div class="amy3-avatar">A</div><div><h2>AMY <small>STAGE 3</small></h2><p>Your assistant. Your rules. Your memory.</p></div><label>Personality<select id="amy3-mode"><option>Friendly</option><option>Sassy</option><option>Savage</option></select></label></header><div id="amy3-chat" class="amy3-chat"><div class="amy3-bubble">Hey. I'm AMY. Give me a task, reminder, or something worth remembering.</div></div><form id="amy3-form"><input id="amy3-input" placeholder="Tell AMY what you need..." autocomplete="off"><button>Send</button></form><nav><button type="button" id="amy3-tasks">Show my list</button><button type="button" id="amy3-memory">What do you remember?</button><button type="button" id="amy3-clear">Clear memories</button></nav><p class="amy3-privacy">Local mode: Stage 3 data stays in this browser.</p><div id="amy3-alert" class="amy3-alert"></div></div>`;
let sel=r.querySelector("#amy3-mode");sel.value=mode();sel.onchange=()=>localStorage.setItem(K.mode,sel.value);
let chat=r.querySelector("#amy3-chat"),msg=(v,who="amy")=>{let d=document.createElement("div");d.className="amy3-bubble "+who;d.textContent=v;chat.appendChild(d);chat.scrollTop=chat.scrollHeight};
r.querySelector("#amy3-form").onsubmit=e=>{e.preventDefault();let i=r.querySelector("#amy3-input"),v=i.value.trim();if(!v)return;msg(v,"user");msg(tone(answer(v)));i.value="";alerts()};
r.querySelector("#amy3-tasks").onclick=()=>msg(tone(answer("what do i need to do")));
r.querySelector("#amy3-memory").onclick=()=>msg(tone(answer("what do you remember")));
r.querySelector("#amy3-clear").onclick=()=>{if(confirm("Clear AMY Stage 3 memories saved in this browser?")){set(K.memories,[]);msg("Stage 3 memories cleared.")}};
alerts()}
function alerts(){let el=document.getElementById("amy3-alert");if(!el)return;let tasks=get(K.tasks).filter(x=>!x.done),rem=get(K.reminders).filter(x=>!x.done&&x.dueAt&&new Date(x.dueAt).getTime()<=Date.now()+86400000);el.textContent=rem.length?`AMY noticed: ${rem.length} reminder(s) due within 24 hours.`:tasks.length>=3?`Quick reality check: ${tasks.length} unfinished tasks. Pick one.`:"Nothing urgent detected right now."}
document.addEventListener("DOMContentLoaded",render);
})();
