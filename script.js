// 最小交互脚本：导航切换、抽屉、减负模式、简单计时器
document.addEventListener('DOMContentLoaded', ()=>{
  const navBtns = document.querySelectorAll('.nav-btn');
  const pages = document.querySelectorAll('.page');
  navBtns.forEach(b=>{
    b.addEventListener('click', ()=>{
      navBtns.forEach(x=>x.classList.remove('active'));
      b.classList.add('active');
      const t = b.dataset.target;
      pages.forEach(p=> p.id===t ? p.classList.add('active') : p.classList.remove('active'));
    });
  });

  const drawer = document.getElementById('drawer');
  document.getElementById('menuBtn').addEventListener('click', ()=>drawer.classList.add('open'));
  document.getElementById('closeDrawer').addEventListener('click', ()=>drawer.classList.remove('open'));

  document.getElementById('reducedBtn').addEventListener('click', ()=>{
    // 减负模式示例：只保留复盘与体态
    alert('已进入今日减负模式：仅保留规培复盘 + 体态训练（演示）。');
  });

  document.getElementById('exportBtn').addEventListener('click', ()=>{
    alert('导出功能（示例）——将导出全部笔记为 ZIP/PDF（需后端支持）。');
  });

  // 简单计时器（演示）
  let timer = null, total = 25*60;
  const minsEl = document.getElementById('minutes'), secsEl = document.getElementById('seconds');
  function render(t){
    const m = Math.floor(t/60), s = t%60;
    minsEl.textContent = String(m).padStart(2,'0');
    secsEl.textContent = String(s).padStart(2,'0');
  }
  document.getElementById('startBtn').addEventListener('click', ()=>{
    if(timer) return;
    timer = setInterval(()=>{
      total--; 
      if(total<=0){ clearInterval(timer); timer=null; alert('专注时段完成，已记录到对应模块（演示）'); total = 25*60; }
      render(total);
    },1000);
  });
  document.getElementById('stopBtn').addEventListener('click', ()=>{
    if(timer){ clearInterval(timer); timer=null; alert('计时已停止，当前片段可保存（演示）'); total = 25*60; render(total); }
  });
});
