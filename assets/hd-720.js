(function(){
  function boost(){
    const c = document.querySelector('.scene-container canvas');
    if(!c) return requestAnimationFrame(boost);
    const dpr = window.devicePixelRatio || 1;
    const r = c.getBoundingClientRect();
    // Aim for at least 720p in either dimension
    const targetW = Math.max(1280, Math.round(r.width * dpr));
    const targetH = Math.max(720, Math.round(r.height * dpr));
    if(c.width !== targetW || c.height !== targetH){
      c.width = targetW;
      c.height = targetH;
      c.style.imageRendering = 'optimizeQuality';
    }
    requestAnimationFrame(boost);
  }
  requestAnimationFrame(boost);
})();
