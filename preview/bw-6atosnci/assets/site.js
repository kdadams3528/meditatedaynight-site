(function(){var b=document.querySelector('.burger'),m=document.getElementById('menu');if(b){b.addEventListener('click',function(){var o=m.classList.toggle('open');b.setAttribute('aria-expanded',o)})}
document.querySelectorAll('form.preview-form').forEach(function(f){f.addEventListener('submit',function(e){e.preventDefault();var p=f.querySelector('.formmsg')||f.parentNode.querySelector('.formmsg');if(p){p.textContent=f.dataset.msg;p.style.display='block'}f.reset()})});
var t=new URLSearchParams(location.search).get('topic'),s=document.getElementById('t');if(t&&s)s.value=t;})();
