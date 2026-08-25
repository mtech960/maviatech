const sample=[
{title:"Welcome to M TECH",category:"News",date:"25 AUG 2026",text:"A new chapter in premium technology, digital design and bold ideas.",type:"Post"},
{title:"M TECH Visual Identity",category:"Design",date:"24 AUG 2026",text:"Building a premium identity that feels modern, confident and memorable.",type:"Post"},
{title:"M TECH — Brand Film",category:"Video",date:"22 AUG 2026",text:"A cinematic look at the ideas behind M TECH.",type:"Video"}
];
const grid=document.querySelector("#postsGrid");
grid.innerHTML=sample.map((p,i)=>`<article class="post"><div class="post-media">${p.type==="Video"?"▶":"<b>"+(i===0?"M":i)+"</b>"}</div><div class="post-body"><div class="post-meta">${p.category} · ${p.date}</div><h3>${p.title}</h3><p>${p.text}</p></div></article>`).join("");