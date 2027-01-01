(function(){
  function part(id,url){
    fetch(url).then(function(r){ if(!r.ok) throw 0; return r.text(); })
      .then(function(h){ var el=document.getElementById(id); if(el) el.innerHTML=h; })
      .catch(console.error);
  }
  part('site-header','/assets/header.html');
  part('site-footer','/assets/footer.html');
  fetch('/assets/sidebar.json').then(function(r){ return r.json(); }).then(function(items){
    var side=document.getElementById('site-sidebar'); if(!side) return;
    var ul=document.createElement('ul');
    items.forEach(function(i){
      var li=document.createElement('li');
      var a=document.createElement('a');
      a.href=i.link; a.textContent=i.name;
      li.appendChild(a); ul.appendChild(li);
    });
    side.appendChild(ul);
  }).catch(console.error);
})();