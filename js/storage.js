/* AMY local-first storage. Data stays in this browser unless you export it. */
window.AMYStore = {
  keys: ["amy_reminders","amy_events","amy_bills","amy_notes","amy_settings"],
  get(key, fallback=[]){try{return JSON.parse(localStorage.getItem("amy_"+key)) ?? fallback}catch{return fallback}},
  set(key,value){localStorage.setItem("amy_"+key,JSON.stringify(value))},
  uid(){return crypto.randomUUID ? crypto.randomUUID() : String(Date.now()+Math.random())}
};
