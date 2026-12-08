(()=> {
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)], store=AMYStore;
let month=new Date(new Date().getFullYear(),new Date().getMonth(),1), selected=iso(new Date());
let reminders=store.get("reminders"),events=store.get("events"),bills=store.get("bills"),notes=store.get("notes"),settings=store.get("settings",{name:"",mode:"sassy",notifications:false});
function iso(d){return new Date(d.getTime()-d.getTimezoneOffset()*60000).toISOString().slice(0,10)}
function date(s){return new Date(s+"T12:00:00")}
function money(n){return new Intl.NumberFormat("en-ZA",{style:"currency",currency:"ZAR",maximumFractionDigits:0}).format(Number(n)||0)}
function esc(s){return String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function save(){store.set("reminders",reminders);store.set("events",events);store.set("bills",bills);store.set("notes",notes);store.set("settings",settings);render()}
function nav(view){$$(".view").forEach(v=>v.classList.toggle("active",v.id==="view-"+view));$$(".nav").forEach(b=>b.classList.toggle("active",b.dataset.view===view));let names={home:"Your personal space",calendar:"Your calendar",reminders:"Your reminders",bills:"Bills & renewals",forgotten:"Forgotten things detector"};$("#page-title").textContent=names[view]||"AMY";if(view==="calendar")renderCalendar()}
function open(id){$("#"+id).showModal()}
function empty(msg){return `<div class="empty">${msg}</div>`}
function item(title,sub,dateText="",right="",id="",type=""){return `<div class="list-item"><div class="item-main"><strong>${esc(title)}</strong><small>${esc(sub)}</small></div>${dateText?`<span class="item-date">${esc(dateText)}</span>`:""}${right}${id?`<button class="danger" data-delete="${type}:${id}">Remove</button>`:""}</div>`}
function addDays(d,n){let x=new Date(d);x.setDate(x.getDate()+n);return x}
function dueIn(b){let d=date(b.date),now=date(iso(new Date()));while(d<now){if(b.frequency==="weekly")d=addDays(d,7);else if(b.frequency==="monthly")d.setMonth(d.getMonth()+1);else if(b.frequency==="quarterly")d.setMonth(d.getMonth()+3);else d.setFullYear(d.getFullYear()+1)}return iso(d)}
function monthCost(b){let n=Number(b.amount)||0;return n*({weekly:52/12,monthly:1,quarterly:1/3,yearly:1/12}[b.frequency]||0)}
function detector(){let findings=[];const all=[...reminders.filter(x=>!x.done).map(x=>x.title),...events.map(x=>x.title),...bills.map(x=>x.title)];
notes.forEach(n=>{let t=n.text.toLowerCase(),match=all.some(x=>x.toLowerCase()===n.text.toLowerCase());if(!match)findings.push({title:n.text,reason:/renew|renewal|expire|expiry|cancel|trial|return|submit|book|service|licen[cs]e|insurance|passport|payment|pay|deadline/.test(t)?"This sounds time-sensitive. Is there a date or action to add?":"This note isn't linked to a reminder or calendar item yet. Does it need a follow-up?",id:n.id})});
bills.forEach(b=>{let d=date(dueIn(b)),diff=Math.ceil((d-date(iso(new Date())))/86400000);if(diff<=7)findings.push({title:b.title+" payment coming up",reason:"Recurring item is due within 7 days. Check that the amount and payment method are ready."})});
reminders.filter(x=>!x.done&&date(x.date)<date(iso(new Date()))).forEach(x=>findings.push({title:x.title,reason:"This reminder is overdue. Complete it, reschedule it, or clear it."}));
return findings}
function render(){
let now=iso(new Date()),future=reminders.filter(x=>!x.done),nextEvents=events.filter(x=>x.date>=now).sort((a,b)=>a.date.localeCompare(b.date)),upcomingBills=bills.filter(b=>{let d=dueIn(b);return d>=now&&d<=iso(addDays(date(now),30))}),found=detector();
$("#today-label").textContent=new Intl.DateTimeFormat("en-ZA",{weekday:"long",day:"numeric",month:"long"}).format(new Date()).toUpperCase();
$("#overview-date").textContent=new Intl.DateTimeFormat("en-ZA",{day:"numeric",month:"short",year:"numeric"}).format(new Date());
$("#amy-greeting").textContent=AMYPersonality.pick(AMYPersonality.greetings).replace("I'm AMY",settings.name?`I'm AMY, ${settings.name}`:"I'm AMY");
$("#amy-line").textContent=AMYPersonality.pick(AMYPersonality.lines);
$("#stat-reminders").textContent=future.length;$("#stat-events").textContent=nextEvents.length;$("#stat-bills").textContent=upcomingBills.length;$("#stat-loose").textContent=found.length;
$("#upcoming-list").innerHTML=[...future.map(x=>({title:x.title,date:x.date,sub:"Reminder"})),...nextEvents.slice(0,4).map(x=>({title:x.title,date:x.date,sub:"Calendar event"}))].sort((a,b)=>a.date.localeCompare(b.date)).slice(0,6).map(x=>item(x.title,x.sub,x.date)).join("")||empty("Nothing looming. Suspiciously peaceful.");
$("#detector-preview").innerHTML=found.slice(0,3).map(x=>item(x.title,x.reason)).join("")||empty("No loose ends spotted right now. Look at you.");
$("#reminder-list").innerHTML=reminders.slice().sort((a,b)=>a.date.localeCompare(b.date)).map(x=>item(x.title,`${x.priority} priority · ${x.repeat==="none"?"No repeat":x.repeat+" repeat"}`,x.date,`<span class="badge ${x.priority==="Urgent"?"urgent":""}">${x.done?"Done":x.priority}</span>`,x.id,"reminder")).join("")||empty("No reminders yet. Give your future self a hand.");
$("#bill-list").innerHTML=bills.map(x=>item(x.title,`${x.kind} · ${x.frequency} · ${money(x.amount)} each cycle`,`Next: ${dueIn(x)}`,"",x.id,"bill")).join("")||empty("No recurring bills added yet.");
$("#monthly-total").textContent=money(bills.reduce((s,b)=>s+monthCost(b),0));$("#year-total").textContent=money(bills.reduce((s,b)=>s+monthCost(b)*12,0));
$("#detector-list").innerHTML=found.map(x=>item(x.title,x.reason,"",`<span class="badge">Check this</span>`)).join("")||empty("Nothing obvious is slipping through. Add life notes and AMY will keep an eye on them.");
$("#day-events").innerHTML=events.filter(x=>x.date===selected).sort((a,b)=>a.time.localeCompare(b.time)).map(x=>item(x.title,x.notes||"Calendar event",x.time||"All day","",x.id,"event")).join("")||empty("No events on this day.");
$("#selected-date-label").textContent=new Intl.DateTimeFormat("en-ZA",{weekday:"long",day:"numeric",month:"long"}).format(date(selected));
renderCalendar();
}
function renderCalendar(){let y=month.getFullYear(),m=month.getMonth(),first=new Date(y,m,1),start=(first.getDay()+6)%7,days=new Date(y,m+1,0).getDate(),prev=new Date(y,m,0).getDate();$("#month-label").textContent=new Intl.DateTimeFormat("en-ZA",{month:"long",year:"numeric"}).format(month);let html=["Mon","Tue","Wed","Thu","Fri","Sat","Sun"].map(x=>`<div class="weekday">${x}</div>`).join("");for(let i=0;i<42;i++){let n=i-start+1,d,cls="day";if(n<1){d=new Date(y,m-1,prev+n);cls+=" muted-day"}else if(n>days){d=new Date(y,m+1,n-days);cls+=" muted-day"}else d=new Date(y,m,n);let key=iso(d),has=events.some(e=>e.date===key)||reminders.some(r=>!r.done&&r.date===key);if(key===iso(new Date()))cls+=" today";if(key===selected)cls+=" selected";html+=`<button class="${cls}" data-day="${key}"><span class="day-number">${d.getDate()}</span>${has?'<i class="day-dot"></i>':""}</button>`}$("#calendar-grid").innerHTML=html}
function add(form,kind){let data=Object.fromEntries(new FormData(form));let obj={...data,id:store.uid()};if(kind==="reminder")obj.done=false;if(kind==="bill")obj.amount=Number(obj.amount);({reminder:reminders,event:events,bill:bills,note:notes})[kind].push(kind==="note"?{id:obj.id,text:obj.text}:obj);form.reset();form.closest("dialog").close();save()}
$$("[data-view]").forEach(b=>b.addEventListener("click",()=>nav(b.dataset.view)));
$$("[data-view-link]").forEach(b=>b.addEventListener("click",()=>nav(b.dataset.viewLink)));
$$("[data-open]").forEach(b=>b.addEventListener("click",()=>open(b.dataset.open)));
$$("dialog .close").forEach(b=>b.addEventListener("click",()=>b.closest("dialog").close()));
$("#reminder-form").addEventListener("submit",e=>{e.preventDefault();add(e.target,"reminder")});
$("#event-form").addEventListener("submit",e=>{e.preventDefault();add(e.target,"event")});
$("#bill-form").addEventListener("submit",e=>{e.preventDefault();add(e.target,"bill")});
$("#note-modal-form").addEventListener("submit",e=>{e.preventDefault();add(e.target,"note")});
$("#note-form").addEventListener("submit",e=>{e.preventDefault();notes.push({id:store.uid(),text:$("#note-input").value});$("#note-input").value="";save()});
$("#calendar-grid").addEventListener("click",e=>{let b=e.target.closest("[data-day]");if(b){selected=b.dataset.day;render()}});
$("#prev-month").onclick=()=>{month.setMonth(month.getMonth()-1);renderCalendar()};$("#next-month").onclick=()=>{month.setMonth(month.getMonth()+1);renderCalendar()};
document.addEventListener("click",e=>{let b=e.target.closest("[data-delete]");if(!b)return;let [type,id]=b.dataset.delete.split(":");let key={reminder:"reminders",event:"events",bill:"bills"}[type];if(key){let arr={reminders,events,bills}[key];({reminders,events,bills}[key]=arr.filter(x=>x.id!==id));if(type==="reminder")reminders=reminders.filter(x=>x.id!==id);if(type==="event")events=events.filter(x=>x.id!==id);if(type==="bill")bills=bills.filter(x=>x.id!==id);save()}});
$("#new-roast").onclick=()=>{$("#roast-text").textContent=AMYPersonality.roast(settings.mode)};
$("#settings-btn").onclick=()=>{let f=$("#settings-form");f.elements.name.value=settings.name||"";f.elements.mode.value=settings.mode||"sassy";f.elements.notifications.checked=!!settings.notifications;open("settings-modal")};
$("#settings-form").addEventListener("submit",async e=>{e.preventDefault();let f=e.target;settings={name:f.elements.name.value,mode:f.elements.mode.value,notifications:f.elements.notifications.checked};if(settings.notifications&&"Notification"in window){let p=await Notification.requestPermission();settings.notifications=p==="granted"}e.target.closest("dialog").close();save()});
function notifyDue(){if(!settings.notifications||!("Notification"in window)||Notification.permission!=="granted")return;let now=new Date(),key=iso(now);reminders.filter(r=>!r.done&&r.date===key).forEach(r=>new Notification("AMY reminder",{body:r.title}))}
$("#roast-text").textContent=AMYPersonality.roast(settings.mode);$("#roast-sub").textContent="A little accountability, served with affection.";
nav("home");render();notifyDue();setInterval(notifyDue,60000);
})();
