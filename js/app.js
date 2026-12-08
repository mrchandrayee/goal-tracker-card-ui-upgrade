(() => {
  const circumference=2*Math.PI*52;
  const rings=[...document.querySelectorAll(".goal-card .ring-value")];
  const percentLabels=[...document.querySelectorAll(".goal-card .percent")];
  const ringContainers=[...document.querySelectorAll(".progress-ring")];
  const details=document.getElementById("detailsPanel");
  const slider=document.getElementById("progressSlider");
  const sliderValue=document.getElementById("sliderValue");
  const completed=document.getElementById("completedTasks");
  const remaining=document.getElementById("remainingTasks");
  const save=document.getElementById("saveProgress");
  let currentProgress=60;

  function renderProgress(value,animate=true){
    currentProgress=Math.max(0,Math.min(100,Number(value)||0));
    const offset=circumference*(1-currentProgress/100);
    rings.forEach((ring,index)=>{
      ring.style.strokeDasharray=String(circumference);
      if(animate){
        ring.style.transition="none";
        ring.style.strokeDashoffset=String(circumference);
        requestAnimationFrame(()=>requestAnimationFrame(()=>{
          ring.style.transition="stroke-dashoffset .85s ease";
          ring.style.strokeDashoffset=String(offset);
        }));
      }else ring.style.strokeDashoffset=String(offset);
      ringContainers[index].setAttribute("aria-label",`${currentProgress} percent completed`);
      percentLabels[index].textContent=`${currentProgress}%`;
    });
    completed.textContent=`${currentProgress} Tasks`;
    remaining.textContent=`${100-currentProgress} Tasks`;
    slider.value=String(currentProgress);
    sliderValue.textContent=String(currentProgress);
  }

  document.querySelectorAll("[data-details]").forEach(button=>{
    button.addEventListener("click",()=>{
      details.hidden=false;
      slider.value=String(currentProgress);
      sliderValue.textContent=String(currentProgress);
      details.scrollIntoView({behavior:"smooth",block:"center"});
    });
  });
  slider.addEventListener("input",()=>{
    sliderValue.textContent=slider.value;
  });
  save.addEventListener("click",()=>{
    renderProgress(slider.value,true);
    details.hidden=true;
  });
  document.getElementById("closeDetails").addEventListener("click",()=>{details.hidden=true;});
  document.querySelectorAll(".more-btn,.premium-more").forEach(button=>{
    button.addEventListener("click",()=>{
      details.hidden=false;
      details.scrollIntoView({behavior:"smooth",block:"center"});
    });
  });
  document.querySelectorAll(".view-btn").forEach(button=>{
    button.addEventListener("keydown",event=>{
      if(event.key==="Escape")details.hidden=true;
    });
  });
  renderProgress(60,false);
})();
