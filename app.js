const $=id=>document.getElementById(id);
const mealsBn=["সকালের নাশতা","সকাল ১১টার নাশতা","দুপুরের খাবার","বিকেলের নাশতা","রাতের খাবার"];
const mealsEn=["Breakfast","Morning snack","Lunch","Afternoon snack","Dinner"];
const menus=[
[["রুটি + ডিম সেদ্ধ + শসা","ওটস + পাস্তুরিত দুধ + কলা","সবজি দিয়ে সুজি","ব্রাউন ব্রেড + ভালোভাবে রান্না করা অমলেট"],["আপেল","কমলা","পাস্তুরিত দই + বাদাম"],["ভাত + মুরগি + ডাল + সবজি","ভাত + ভালোভাবে রান্না করা কম পারদযুক্ত মাছ + সবজি","রুটি + ডাল + সবজি","সবজি ও ডিমের খিচুড়ি"],["কলা + দুধ","ফল + বাদাম","ব্রেড + পাস্তুরিত চিজ"],["রুটি + মুরগির ঝোল + সবজি","ভাত + ডিমের তরকারি + সবজি","সবজি খিচুড়ি + দই","মাছ + আলু + সবজি"]],
[["সবজি অমলেট + ব্রেড","দুধ দিয়ে ওটস + বেরি","রুটি + ডাল","পোরিজ + কলা"],["নাশপাতি","কিউই","দই + ফল"],["ভাত + ডাল + মুরগি","ভাত + রান্না করা স্যামন + সবজি","রুটি + সবজি + ডিম","মাছের ঝোল + ভাত"],["কমলা + বাদাম","দুধ + কলা","ফল + দই"],["রুটি + মাছের ঝোল","ভাত + মুরগি + সবজি","সবজি স্যুপ + ব্রেড + ডিম","ডাল + ভাত + সবজি"]],
[["ডিম + ব্রাউন ব্রেড","ওটস + দুধ + আপেল","রুটি + সবজি ভাজি","চিড়া + পাস্তুরিত দুধ + কলা"],["কলা","বেরি","দই + বাদাম"],["ভাত + ভালোভাবে রান্না করা গরুর মাংস + সবজি","ভাত + ডাল + ডিম","রুটি + মুরগির তরকারি","মাছ + ভাত + সবজি"],["ফল + দুধ","বাদাম + আপেল","ব্রেড + পাস্তুরিত চিজ"],["সবজি খিচুড়ি + ডিম","রুটি + ডাল + সবজি","ভাত + রান্না করা মাছ","চিকেন স্যুপ + ব্রেড"]],
[["রুটি + ডিম + সবজি","ওটস + দুধ + বেরি","পোরিজ + কলা","ব্রাউন ব্রেড + পিনাট বাটার"],["কমলা","আপেল","পাস্তুরিত দই + ফল"],["ভাত + মুরগি + ডাল","ভাত + রান্না করা মাছ + সবজি","আলু + ডিম + সবজি","রুটি + ডাল + মুরগি"],["কলা + বাদাম","দুধ + ব্রেড","ফল + দই"],["রুটি + মুরগির ঝোল","সবজি স্যুপ + ডিম + ব্রেড","ভাত + ডাল + সবজি","মাছ + আলু + সবজি"]]
];
const state=JSON.parse(localStorage.getItem("momcare")||"{}");
Object.assign(state,{week:state.week||null,customFoods:state.customFoods||[],meds:state.meds||[],checks:state.checks||{},water:state.water||{},goal:state.goal||8,lang:state.lang||"bn",reminderAcks:state.reminderAcks||{},reminderPing:state.reminderPing||{},foodAcks:state.foodAcks||{},foodConfirmAt:state.foodConfirmAt||{},foodReminderPing:state.foodReminderPing||{},foodTimes:state.foodTimes||["08:00","11:00","13:30","16:30","20:00"],mealEdits:state.mealEdits||{},mealSections:state.mealSections||[]});
state.meds.forEach(m=>{const map={"প্রতিদিন একবার":"daily1","প্রতিদিন দুইবার":"daily2","প্রতিদিন তিনবার":"daily3","ডাক্তারের নির্দেশ অনুযায়ী":"doctor"};if(map[m.freq])m.freq=map[m.freq];if(!m.startDate)m.startDate=localDateKey()});
function save(){localStorage.setItem("momcare",JSON.stringify(state));}
state.meds.forEach(m=>{if(!m.id)m.id="med-"+Math.random().toString(36).slice(2,11)});
function weekNow(){return Math.max(1,Math.min(40,Number(state.week)||1))}
function monthNow(){return Math.min(10,Math.ceil(weekNow()/4));}
function weekKey(){return new Date().toISOString().slice(0,10)}
function dayIndex(){return Math.floor((Date.now()/86400000))%7}
function weeklyMenu(week){return menus[(Math.floor((week-1)/4))%4]}
function labelMeal(i){return typeof i==="number"?(state.lang==="bn"?mealsBn:mealsEn)[i]:(state.mealSections[Number(String(i).slice(1))]?.name||"")}
function foodList(week,day,meal){let cycle=Math.floor((week-1)/4)%4;let list=weeklyMenu(week)[meal].map((name,fi)=>({name:state.mealEdits[`${cycle}-${meal}-${fi}`]===undefined?name:state.mealEdits[`${cycle}-${meal}-${fi}`],kind:"base",fi})).filter(x=>x.name!==null);let extra=state.customFoods.filter(f=>f.meal===meal&&(!f.week||f.week===week)).map(f=>({name:f.name,kind:"custom",id:f.id}));return list.concat(extra)}
function checkedKey(w,d,m,f){return `${w}-${d}-${m}-${f}`}
function formatMealTime(value){const [h,m]=value.split(":").map(Number);const suffix=h>=12?"PM":"AM";const hour=h%12||12;return `${String(hour).padStart(2,"0")}:${String(m).padStart(2,"0")} ${suffix}`}
function renderMealBlocks(target,week,day,allowFoodEditing=false){
 target.innerHTML="";
 const sections=mealsBn.map((name,i)=>({name,time:state.foodTimes[i],index:i,foods:foodList(week,day,i)})).concat(state.mealSections.map((m,i)=>({name:m.name,time:m.time,index:"x"+i,foods:(m.foods||[]).map((name,fi)=>({name,kind:"extra",fi}))})));
 sections.forEach(section=>{
  let box=document.createElement("div");box.className="card";
  let heading=document.createElement("h2");heading.textContent=section.name+" · "+formatMealTime(section.time);box.append(heading);
  section.foods.forEach((food,fi)=>{
   let key=checkedKey(week,day,section.index,fi),row=document.createElement("div");row.className="food";
   let cb=document.createElement("input");cb.type="checkbox";cb.checked=!!state.checks[key];cb.onchange=()=>{state.checks[key]=cb.checked;save()};
   let span=document.createElement("span");span.style.flex="1";span.textContent=food.name;row.append(cb,span);
   if(allowFoodEditing){
    let edit=document.createElement("button");edit.className="secondary";edit.textContent=state.lang==="bn"?"Edit":"Edit";
    edit.onclick=()=>{let v=prompt("খাবারের নাম পরিবর্তন করুন",food.name);if(v===null||!v.trim())return;if(food.kind==="base")state.mealEdits[`${Math.floor((week-1)/4)%4}-${section.index}-${food.fi}`]=v.trim();else if(food.kind==="custom"){let f=state.customFoods.find(x=>x.id===food.id);if(f)f.name=v.trim()}else state.mealSections[Number(String(section.index).slice(1))].foods[food.fi]=v.trim();save();render()};
    let del=document.createElement("button");del.className="danger";del.textContent=state.lang==="bn"?"Delete":"Delete";
    del.onclick=()=>{if(!confirm("এই খাবারটি মুছবেন?"))return;if(food.kind==="base")state.mealEdits[`${Math.floor((week-1)/4)%4}-${section.index}-${food.fi}`]=null;else if(food.kind==="custom")state.customFoods=state.customFoods.filter(x=>x.id!==food.id);else state.mealSections[Number(String(section.index).slice(1))].foods.splice(food.fi,1);save();render()};
    row.append(edit,del);
   }
   box.append(row);
  });
  target.append(box);
 });
}
function medIntervalDays(m){return ({every2:2,every3:3,weekly:7})[m.freq]||1}
function medDueDate(m,from=new Date()){const interval=medIntervalDays(m),start=new Date((m.startDate||localDateKey())+"T00:00:00"),[hh,mm]=medReminderTime(m).split(":").map(Number);for(let n=0;n<=interval+1;n++){let d=new Date(from);d.setDate(d.getDate()+n);d.setHours(hh||0,mm||0,0,0);let diff=Math.floor((new Date(d.getFullYear(),d.getMonth(),d.getDate())-new Date(start.getFullYear(),start.getMonth(),start.getDate()))/86400000);if(diff>=0&&diff%interval===0&&d>=from)return d}let d=new Date(from);d.setDate(d.getDate()+interval+1);d.setHours(hh||0,mm||0,0,0);return d}
function nextMedEvent(m,now=new Date()){const interval=medIntervalDays(m),start=new Date((m.startDate||localDateKey())+"T00:00:00"),[hh,mm]=medReminderTime(m).split(":").map(Number);for(let n=0;n<interval*3+3;n++){let d=new Date(now.getFullYear(),now.getMonth(),now.getDate()+n,hh||0,mm||0,0,0);let diff=Math.floor((new Date(d.getFullYear(),d.getMonth(),d.getDate())-new Date(start.getFullYear(),start.getMonth(),start.getDate()))/86400000);if(diff<0||diff%interval!==0)continue;let key=localDateKey(d)+"-"+m.id;if(!state.reminderAcks[key])return {due:d,key}}return null}
function medFreqLabel(v){return ({daily1:"প্রতিদিন একবার",daily2:"প্রতিদিন দুইবার",daily3:"প্রতিদিন তিনবার",every2:"প্রতি ২ দিন পর",every3:"প্রতি ৩ দিন পর",weekly:"সপ্তাহে একবার",doctor:"ডাক্তারের নির্দেশ অনুযায়ী"})[v]||v||""}
function medReminderTime(m){return m.schedule==="lunch"?"13:30":m.schedule==="dinner"?"20:00":(m.time||"08:00")}
function localDateKey(d=new Date()){return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`}
function reminderKey(m){return localDateKey()+"-"+m.id}
function renderReminders(){const panel=$("reminderPanel");if(!panel)return;const now=new Date(),items=state.meds.map(m=>{let e=nextMedEvent(m,now);return e?{m,due:e.due,key:e.key}:null}).filter(Boolean).sort((a,b)=>a.due-b.due),active=items.filter(x=>now>=x.due),next=items.find(x=>x.due>now);$("reminderCount").textContent=String(active.length);panel.innerHTML="";if(!state.meds.length){panel.innerHTML='<p class="small">ওষুধ যোগ করলে এখানে চলমান ও পরবর্তী রিমাইন্ডার দেখাবে।</p>';return}active.forEach(x=>{let d=document.createElement("div");d.className="reminder due";let t=document.createElement("strong");t.textContent="🔔 "+x.m.name+" · "+medReminderTime(x.m);let meta=document.createElement("div");meta.className="meta";meta.textContent=(x.m.dose||"")+" · "+medFreqLabel(x.m.freq)+" · ওষুধ খাওয়া বাকি";let btn=document.createElement("button");btn.textContent="মা ওষুধ খেয়েছে ✓";btn.onclick=()=>{state.reminderAcks[x.key]=true;delete state.reminderPing[x.key];save();renderReminders()};d.append(t,meta,btn);panel.append(d)});if(next){let d=document.createElement("div");d.className="reminder";d.textContent="🕒 পরবর্তী: "+next.m.name+" · "+next.due.toLocaleString();panel.append(d)}}
function checkMedicineReminders(){const now=new Date();state.meds.forEach(m=>{let due=medDueDate(m,new Date(now.getFullYear(),now.getMonth(),now.getDate(),0,0,0)),key=localDateKey(due)+"-"+m.id;if(now>=due&&!state.reminderAcks[key]){let last=Number(state.reminderPing[key]||0);if(!last||Date.now()-last>=10*60*1000){state.reminderPing[key]=Date.now();save();if("Notification"in window&&Notification.permission==="granted"){try{new Notification("Mom's Pregnancy Care",{body:`${m.name} ${m.dose||""} — ওষুধ খাওয়ার সময় হয়েছে।`})}catch(e){}}}}});renderReminders();tickClock()}

const mealEmoji=["🍳","🍎","🍲","🍌","🍛"];
function mealEntries(){return mealsBn.map((name,i)=>({id:i,name:labelMeal(i),time:state.foodTimes[i]})).concat(state.mealSections.map((m,i)=>({id:"x"+i,name:m.name,time:m.time}))).sort((a,b)=>a.time.localeCompare(b.time)) }
function todayMealKey(i){let e=mealEntries().find(x=>String(x.id)===String(i));return localDateKey()+"-meal-"+i+"-"+(e?.time||"")}
function mealDateAt(i,base=new Date()){let e=mealEntries().find(x=>String(x.id)===String(i));const [h,m]=(e?.time||"08:00").split(":").map(Number);let d=new Date(base);d.setHours(h||0,m||0,0,0);return d}
function nextMealAfter(date){let entries=mealEntries();for(let e of entries){let d=mealDateAt(e.id,date);if(d>date)return {i:e.id,d}}let e=entries[0],d=mealDateAt(e.id,date);d.setDate(d.getDate()+1);return {i:e.id,d}}
function renderFoodReminder(){
 const now=new Date(),panel=$("foodReminderPanel"),count=$("foodCountdown"),label=$("foodCountdownLabel");
 if(!panel||!count)return;
 const due=[];for(let e of mealEntries()){let d=mealDateAt(e.id,now),key=todayMealKey(e.id);if(now>=d&&!state.foodAcks[key])due.push({i:e.id,name:e.name,time:e.time,d,key})}
 panel.innerHTML="";
 if(due.length){
  const item=due[0],wrap=document.createElement("div");wrap.className="reminder due";
  const title=document.createElement("strong");title.textContent=(typeof item.i==="number"?mealEmoji[item.i]:"🍽️")+" "+item.name+" · "+item.time;
  const msg=document.createElement("div");msg.className="meta";msg.textContent=state.lang==="bn"?"খাবারের সময় হয়েছে। খাওয়া শেষ হলে নিশ্চিত করুন।":"Meal time. Confirm when finished.";
  const btn=document.createElement("button");btn.textContent=state.lang==="bn"?"মা খাবার খেয়েছে ✓":"I've eaten ✓";btn.style.marginTop="9px";
  btn.onclick=()=>{state.foodAcks[item.key]=true;state.foodConfirmAt[item.key]=Date.now();save();renderFoodReminder()};
  wrap.append(title,msg,btn);panel.append(wrap);
  $("foodStatus").textContent=state.lang==="bn"?"এখন খাবারের সময়":"Meal due";
  count.textContent="00:00:00";label.textContent=state.lang==="bn"?"খাবার খাওয়ার পর নিশ্চিত করলে পরবর্তী খাবারের কাউন্টডাউন শুরু হবে":"Confirm after eating to start the next-meal countdown";
  return;
 }
 const next=nextMealAfter(now),remaining=Math.max(0,next.d-Date.now());
 $("foodStatus").textContent=state.lang==="bn"?"পরবর্তী খাবার":"Next meal";
 const h=Math.floor(remaining/3600000),m=Math.floor(remaining%3600000/60000),s=Math.floor(remaining%60000/1000);
 count.textContent=[h,m,s].map(v=>String(v).padStart(2,"0")).join(":");
 let nextEntry=mealEntries().find(e=>String(e.id)===String(next.i));label.textContent=(state.lang==="bn"?"পরবর্তী ":"Next: ")+(nextEntry?.name||"")+" · "+(nextEntry?.time||"");
 const msg=document.createElement("div");msg.className="small";msg.textContent=state.lang==="bn"?"খাবারের সময় হলে রিমাইন্ডার দেখাবে। খাওয়ার পর নিশ্চিত করলে পরের বেলার সময় গণনা চলবে।":"A reminder appears at meal time. Confirm after eating; the timer counts down to the next meal.";
 panel.append(msg);
}
function checkFoodReminders(){
 const now=new Date();let changed=false;
 for(let e of mealEntries()){
  const i=e.id,due=mealDateAt(i,now),key=todayMealKey(i);
  if(now>=due&&!state.foodAcks[key]){
   const last=Number(state.foodReminderPing?.[key]||0);
   if(!last||Date.now()-last>=10*60*1000){
    state.foodReminderPing=state.foodReminderPing||{};state.foodReminderPing[key]=Date.now();changed=true;
    if("Notification" in window&&Notification.permission==="granted"){
     try{new Notification("Mom's Pregnancy Care",{body:`${e.name} · ${e.time} — খাবারের সময় হয়েছে। খাওয়ার পর অ্যাপে নিশ্চিত করুন।`})}catch(e){}
    }
   }
  }
 }
 if(changed)save();renderFoodReminder();
}
function tickClock(){
 const now=new Date(),clock=$("liveClock");if(clock)clock.textContent=now.toLocaleTimeString(state.lang==="bn"?"bn-BD":"en-GB",{hour:"2-digit",minute:"2-digit",second:"2-digit"});
 const date=$("clockDate");if(date)date.textContent=now.toLocaleDateString(state.lang==="bn"?"bn-BD":"en-GB",{weekday:"long",day:"numeric",month:"short"});
 const wk=$("homeWeek");if(wk)wk.textContent=state.week?(state.lang==="bn"?`সপ্তাহ ${weekNow()} · ছোট্ট সোনা`:`Week ${weekNow()} · Baby`):(state.lang==="bn"?"তোমার মাতৃত্বযাত্রা":"Your pregnancy journey");
 renderFoodReminder();
}
function renderFoodTimeSettings(){
 const bn=state.lang==="bn",wrap=$("foodTimeInputs");if(!wrap)return;wrap.innerHTML="";
 for(let i=0;i<5;i++){
  const box=document.createElement("div"),label=document.createElement("label"),input=document.createElement("input");
  box.style.minWidth="0";label.textContent=(bn?mealsBn[i]:mealsEn[i]);label.htmlFor="foodTime-"+i;
  input.type="time";input.id="foodTime-"+i;input.value=state.foodTimes[i];input.setAttribute("aria-label",label.textContent+" time");
  box.append(label,input);wrap.append(box);
 }
 $("foodTimeSettingsTitle").textContent=bn?"🍽️ খাবারের সময় কাস্টমাইজ":"🍽️ Customize meal times";
 $("foodTimeSettingsNote").textContent=bn?"প্রতিটি বেলার সময় বদলে সংরক্ষণ করলে নতুন সময় অনুযায়ী খাবারের রিমাইন্ডার চলবে।":"Change each meal time and save; reminders will follow your new schedule.";
 $("saveFoodTimesBtn").textContent=bn?"সময়গুলো সংরক্ষণ":"Save meal times";
}
function saveFoodTimes(){
 const values=Array.from({length:5},(_,i)=>$("foodTime-"+i)?.value||"");
 if(values.some(v=>!/^([01]\d|2[0-3]):[0-5]\d$/.test(v))){$("foodTimeSaveStatus").textContent=state.lang==="bn"?"সব বেলার জন্য সঠিক সময় নির্বাচন করুন।":"Please choose a valid time for every meal.";return}
 if(values.some((v,i)=>i>0&&v<=values[i-1])){$("foodTimeSaveStatus").textContent=state.lang==="bn"?"প্রতিটি খাবারের সময় আগের বেলার চেয়ে পরে হতে হবে।":"Each meal time must be later than the previous meal.";return}
 state.foodTimes=values;save();$("foodTimeSaveStatus").textContent=state.lang==="bn"?"নতুন খাবারের সময় সংরক্ষিত হয়েছে। রিমাইন্ডার এখন এই সময় মেনে চলবে।":"Meal times saved. Reminders will now follow this schedule.";
 render();renderFoodReminder();
}
function render(){let bn=state.lang==="bn";$("langBtn").textContent=bn?"English":"বাংলা";$("weekDisplay").textContent=state.week?(bn?`গর্ভাবস্থার ${weekNow()}তম সপ্তাহ`:`Pregnancy week ${weekNow()}`):(bn?"সপ্তাহ সেট করুন":"Set pregnancy week");$("monthDisplay").textContent=bn?`${monthNow()}তম মাস`:`Month ${monthNow()}`;$("journeyProgress").style.width=(weekNow()/40*100)+"%";$("dateText").textContent=new Date().toLocaleDateString(bn?"bn-BD":"en-GB");$("currentWeek").value=state.week||"";
let sel=$("weekSelect");if(!sel.options.length){for(let w=1;w<=40;w++){let o=document.createElement("option");o.value=w;o.textContent=bn?`সপ্তাহ ${w} · মাস ${Math.min(10,Math.ceil(w/4))}`:`Week ${w} · Month ${Math.min(10,Math.ceil(w/4))}`;sel.append(o)}}sel.value=weekNow();renderMealBlocks($("todayMeals"),weekNow(),dayIndex(),false);renderMealBlocks($("chartMeals"),Number(sel.value),dayIndex(),true);
$("foodMeal").innerHTML=mealsBn.map((m,i)=>`<option value="${i}">${labelMeal(i)}</option>`).join("");
$("customFoods").innerHTML="";state.customFoods.forEach((f,i)=>{let d=document.createElement("div");d.className="row food";d.innerHTML=`<span>${f.name} · ${labelMeal(f.meal)}</span>`;let b=document.createElement("button");b.className="danger";b.textContent=bn?"মুছুন":"Delete";b.onclick=()=>{state.customFoods.splice(i,1);save();render()};d.append(b);$("customFoods").append(d)});
$("medList").innerHTML="";$("todayMeds").innerHTML="";state.meds.forEach((m,i)=>{let d=document.createElement("div");d.className="food";d.innerHTML=`<div style="flex:1"><strong>${m.name}</strong><div class="small">${m.dose||""} · ${m.schedule==="lunch"?"13:30":m.schedule==="dinner"?"20:00":m.time} · ${medFreqLabel(m.freq)}</div></div>`;let edit=document.createElement("button");edit.className="secondary";edit.textContent=bn?"Edit":"Edit";edit.onclick=()=>{ $("medName").value=m.name;$("medDose").value=m.dose;$("medTime").value=m.time;$("medFreq").value=m.freq;$("medSchedule").value=m.schedule||"time";state.editMed=i;save()};let del=document.createElement("button");del.className="danger";del.textContent=bn?"মুছুন":"Delete";del.onclick=()=>{state.meds.splice(i,1);save();render()};d.append(edit,del);$("medList").append(d);let t=d.cloneNode(true);$("todayMeds").append(t)});
renderFoodTimeSettings();let ml=$("mealSectionsList");if(ml){ml.innerHTML="";state.mealSections.forEach((m,i)=>{let r=document.createElement("div");r.className="food";let t=document.createElement("span");t.style.flex="1";t.textContent=m.name+" · "+formatMealTime(m.time);let d=document.createElement("button");d.className="danger";d.textContent="Delete";d.onclick=()=>{state.mealSections.splice(i,1);save();render()};r.append(t,d);ml.append(r)})}$("waterGoal").value=state.goal;$("waterGoalText").textContent=state.goal;$("waterCount").textContent=state.water[weekKey()]||0;renderReminders();
$("navToday").textContent=bn?"আজকের খাবার":"Today";$("navChart").textContent=bn?"খাবারের চার্ট":"Food chart";$("navMeds").textContent=bn?"ওষুধ":"Medicine";$("navWater").textContent=bn?"পানি":"Water";$("navSettings").textContent=bn?"সেটিংস":"Settings";
}
document.querySelectorAll("nav button").forEach(b=>b.onclick=()=>{document.querySelectorAll("nav button").forEach(x=>x.classList.toggle("active",x===b));document.querySelectorAll(".tab").forEach(x=>x.classList.toggle("hidden",x.id!==b.dataset.tab));});
$("langBtn").onclick=()=>{state.lang=state.lang==="bn"?"en":"bn";save();location.reload()};
$("saveWeekBtn").onclick=()=>{let w=Number($("currentWeek").value);if(w<1||w>40||!Number.isInteger(w)){alert("১ থেকে ৪০-এর মধ্যে সঠিক সপ্তাহ লিখুন");return}state.week=w;save();render()};
$("saveFoodTimesBtn").onclick=saveFoodTimes;
$("weekSelect").onchange=()=>renderMealBlocks($("chartMeals"),Number($("weekSelect").value),dayIndex(),true);
$("addMealSectionBtn").onclick=()=>{let name=$("newMealName").value.trim(),time=$("newMealTime").value,foods=$("newMealFoods").value.split(",").map(x=>x.trim()).filter(Boolean);if(!name||!/^([01]\d|2[0-3]):[0-5]\d$/.test(time)){alert("বেলার নাম ও সঠিক সময় দিন");return}state.mealSections.push({name,time,foods});$("newMealName").value=$("newMealFoods").value="";save();render();};
$("addFoodBtn").onclick=()=>{let name=$("foodName").value.trim();if(!name)return;state.customFoods.push({id:"food-"+Date.now(),name,meal:Number($("foodMeal").value),week:Number($("weekSelect").value)});$("foodName").value="";save();render()};
$("saveMedBtn").onclick=()=>{let name=$("medName").value.trim();if(!name)return;let m={id:(Number.isInteger(state.editMed)&&state.meds[state.editMed].id)||("med-"+Date.now()+"-"+Math.random().toString(36).slice(2,7)),name,dose:$("medDose").value.trim(),time:$("medTime").value,freq:$("medFreq").value,schedule:$("medSchedule").value||"time",startDate:(Number.isInteger(state.editMed)&&state.meds[state.editMed].startDate)||localDateKey()};if(Number.isInteger(state.editMed)){state.meds[state.editMed]=m;delete state.editMed}else state.meds.push(m);$("medName").value=$("medDose").value="";save();render()};
$("addWaterBtn").onclick=()=>{state.water[weekKey()]=(state.water[weekKey()]||0)+1;save();render()};$("resetWaterBtn").onclick=()=>{state.water[weekKey()]=0;save();render()};$("waterGoal").onchange=()=>{state.goal=Math.max(1,Math.min(20,Number($("waterGoal").value)||8));save();render()};
$("notifyBtn").onclick=async()=>{if(!("Notification"in window)){$("notifyStatus").textContent="এই ব্রাউজারে notification সমর্থিত নয়।";return}let p=await Notification.requestPermission();$("notifyStatus").textContent=p==="granted"?"Notification permission granted.":"Notification permission: "+p;if(p==="granted")new Notification("Mom's Pregnancy Care",{body:"রিমাইন্ডার চালু করার অনুমতি দেওয়া হয়েছে।"})};
$("exportBtn").onclick=()=>{let blob=new Blob([JSON.stringify(state,null,2)],{type:"application/json"}),a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download="mom-pregnancy-care-backup.json";a.click();URL.revokeObjectURL(a.href)};
if("serviceWorker"in navigator)window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}));
render();setInterval(tickClock,1000);

// Reminder checks run while the app is open; browser/iOS background delivery is not guaranteed without a push backend.
checkMedicineReminders();checkFoodReminders();setInterval(checkMedicineReminders,30000);setInterval(checkFoodReminders,30000);document.addEventListener("visibilitychange",()=>{if(!document.hidden){checkMedicineReminders();checkFoodReminders()}});
