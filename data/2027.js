
(function(){
  var box=document.getElementById('mod');
  var m=location.pathname.match(/\/(\d{4})\/(\d+)(?:\.html)?\/?$/);
  var year=m&&+m[1], n=m&&+m[2];

  function el(tag,props){
    return Object.assign(document.createElement(tag),props);
  }

  function missing(msg){
    box.replaceChildren(
      el('h1',{textContent:msg}),
      el('a',{
        className:'btn',
        href:'/index.html',
        textContent:'العودة إلى الرئيسية'
      })
    );
    document.title=msg+' - Legend4CJ';
  }

  // Responsive ad container
  function adBox(){
    var div=el('div',{className:'ad-responsive'});
    return div;
  }

  // 320x50 Banner
  function add320Banner(parent){
    var wrap=adBox();

    var options=el('script',{});
    options.textContent=
      "atOptions = {"+
      "'key':'deb11a4736768eec4ef83f7700b6aa1d',"+
      "'format':'iframe',"+
      "'height':50,"+
      "'width':320,"+
      "'params':{}"+
      "};";

    var script=el('script',{});
    script.setAttribute('data-cfasync','false');
    script.src='https://bellnewyork.org/22/deb11a4736768eec4ef83f7700b6aa1d';

    wrap.appendChild(options);
    wrap.appendChild(script);
    parent.appendChild(wrap);
  }

  if(!m)return missing('غير موجود');

  fetch('/data/'+year+'.json')
    .then(function(r){
      if(!r.ok)throw 0;
      return r.json();
    })
    .then(function(list){

      var mod=list.find(function(x){
        return Number(x.n)===n;
      });

      if(!mod)return missing('غير موجود');

      document.title=mod.t+' - Legend4CJ';

      var img=el('img',{
        className:'thumb',
        alt:mod.t,
        width:533,
        height:300
      });

      img.onerror=function(){
        img.onerror=null;
        img.src='/image/0.png';
      };

      img.src=mod.p||'/image/0.png';

      box.replaceChildren(
        img,
        el('h1',{textContent:mod.t})
      );

      // Description
      if(mod.d){
        box.appendChild(el('p',{
          className:'desc',
          textContent:mod.d
        }));
      }

      // Banner before download
      var banner=adBox();

      var bannerScript=el('script',{});
      bannerScript.async=true;
      bannerScript.setAttribute('fetchpriority','high');
      bannerScript.setAttribute('data-cfasync','false');
      bannerScript.src=
        'https://bellnewyork.org/21/6efc31e9b14ff491697d1df5d3b91017';

      box.appendChild(banner);

      box.appendChild(el('div',{
        id:'container-6efc31e9b14ff491697d1df5d3b91017'
      }));

      box.appendChild(bannerScript);

      // Download button
      if(mod.l){
        box.appendChild(el('a',{
          className:'btn primary download',
          href:mod.l,
          target:'_blank',
          rel:'noopener noreferrer',
          textContent:'تحميل المود'
        }));
      }

      // Banner after download
      add320Banner(box);

    })
    .catch(function(){
      missing('تعذّر تحميل البيانات');
    });
})();
