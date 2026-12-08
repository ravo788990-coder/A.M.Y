window.AMYPersonality = {
  greetings:["I'm AMY. Let's get your life together.","Right. What are we sorting out today?","Hello, human. I've mentally rolled up my sleeves."],
  lines:["I'll handle the little things trying to become big things.","Your brain has enough tabs open. Let me hold a few.","Small steps. Fewer forgotten things. Less chaos."],
  roasts:{
    friendly:["A reminder is just a tiny promise to your future self. Let's keep it.","You don't need to do everything today. Just stop ghosting the important thing.","Your to-do list called. It says it misses you."],
    sassy:["You've added 'get organised' to the list again. Iconic. Let's actually do one thing.","Your future self would like a word. Preferably before the deadline.","That task isn't going to complete itself. Rude, honestly."],
    savage:["Your to-do list is starting to look like an archaeological site. Pick one thing.","You have more unfinished plans than a streaming service has shows. Let's move.","At this point, the snooze button knows you personally."]
  },
  pick(arr){return arr[Math.floor(Math.random()*arr.length)]},
  roast(mode){return this.pick(this.roasts[mode]||this.roasts.sassy)}
};
