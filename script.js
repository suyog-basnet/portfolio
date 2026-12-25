// Role typing rotation
  const roles = ["CE Student @ KU", "Backend-Focused Full-Stack Developer", "NestJS · PostgreSQL · React", "Open to Internships"];
  const roleEl = document.getElementById('roleText');
  let ri = 0, ci = 0, deleting = false;
  function typeRole(){
    const current = roles[ri];
    if(!deleting){
      ci++;
      roleEl.textContent = current.slice(0, ci);
      if(ci === current.length){ deleting = true; setTimeout(typeRole, 1400); return; }
    } else {
      ci--;
      roleEl.textContent = current.slice(0, ci);
      if(ci === 0){ deleting = false; ri = (ri+1) % roles.length; }
    }
    setTimeout(typeRole, deleting ? 35 : 55);
  }
  typeRole();

  // Terminal whoami typing
  const termText = "Suyog Basnet, Computer Engineering student at Kathmandu University.\nBackend-focused full-stack dev: Node.js, NestJS, PostgreSQL, React.\nBased in Nepal. 75+ LeetCode. Open to backend internships.";
  const termEl = document.getElementById('typedTerminal');
  let ti = 0;
  function typeTerm(){
    if(ti <= termText.length){
      termEl.textContent = termText.slice(0, ti);
      ti++;
      setTimeout(typeTerm, 22);
    }
  }
  setTimeout(typeTerm, 500);

  // Scroll reveal
  const io = new IntersectionObserver((entries)=>{
    entries.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target); } });
  }, {threshold:0.15});
  document.querySelectorAll('.reveal').forEach(el=>io.observe(el));

  // Upgrade bundled GitHub stats snapshot to live data when the endpoint is reachable
  const githubStatsImg = document.getElementById('githubStatsImg');
  if(githubStatsImg && githubStatsImg.dataset.liveSrc){
    const liveStats = new Image();
    liveStats.onload = ()=>{ githubStatsImg.src = githubStatsImg.dataset.liveSrc; };
    liveStats.src = githubStatsImg.dataset.liveSrc;
  }