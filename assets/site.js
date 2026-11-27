(function(){
  var mb=document.querySelector('.menubtn'),dr=document.getElementById('drawer');
  if(mb&&dr){mb.addEventListener('click',function(){
    var o=dr.classList.toggle('open');mb.setAttribute('aria-expanded',o?'true':'false');
    mb.setAttribute('aria-label',o?'Close menu':'Open menu');
    document.documentElement.style.overflow=o?'hidden':'';
  });}
  var dds=document.querySelectorAll('.dd>button');
  dds.forEach(function(b){b.addEventListener('click',function(e){
    var p=b.parentElement,o=p.classList.toggle('open');b.setAttribute('aria-expanded',o?'true':'false');
    dds.forEach(function(x){if(x!==b){x.parentElement.classList.remove('open');x.setAttribute('aria-expanded','false');}});
    e.stopPropagation();});});
  document.addEventListener('click',function(){dds.forEach(function(x){x.parentElement.classList.remove('open');x.setAttribute('aria-expanded','false');});});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'){dds.forEach(function(x){x.parentElement.classList.remove('open');x.setAttribute('aria-expanded','false');});}});
  document.querySelectorAll('.faq .qa').forEach(function(q){
    var btn=q.querySelector('button'),ans=q.querySelector('.ans');
    if(!btn||!ans)return;
    btn.addEventListener('click',function(){
      var open=btn.getAttribute('aria-expanded')==='true';
      btn.setAttribute('aria-expanded',open?'false':'true');
      ans.style.maxHeight=open?'0px':ans.scrollHeight+'px';
    });
  });
})();
