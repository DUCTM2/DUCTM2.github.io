(function(){
  'use strict';
  function norm(s){return (s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/đ/g,'d');}
  function $(s,r){return (r||document).querySelector(s);}
  function $$(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s));}
  function esc(s){return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}
  var isMac=/Mac|iPhone|iPad/.test(navigator.platform||navigator.userAgent);
  if(isMac) $$('.kbd-mod').forEach(function(k){k.textContent='⌘ K';});

  /* ---------- Menu ---------- */
  $$('.nav-group').forEach(function(g){
    var b=$('.nav-gbtn',g);
    b.addEventListener('click',function(e){e.stopPropagation();var o=g.classList.toggle('open');b.setAttribute('aria-expanded',o);});
    document.addEventListener('click',function(){g.classList.remove('open');b.setAttribute('aria-expanded','false');});
  });

  /* ---------- Bộ lọc: từ khóa + tuyến + chủ đề ---------- */
  $$('[data-filter-scope]').forEach(function(scope){
    var items=$$('[data-item]',scope), inp=$('[data-q]',scope), empty=$('[data-empty]',scope), count=$('[data-count]',scope);
    var groups=$$('[data-group]',scope), sync=scope.hasAttribute('data-sync-url');
    var st={q:'',line:'all',topic:'all'};
    items.forEach(function(el){el._t=norm(el.textContent);});
    function setBtns(attr,val){$$('['+attr+']',scope).forEach(function(b){var on=b.getAttribute(attr)===val;b.classList.toggle('on',on);b.setAttribute('aria-pressed',on);});}
    function apply(){
      var n=0, qs=st.q?st.q.split(/\s+/):[];
      items.forEach(function(el){
        var ok=qs.every(function(w){return el._t.indexOf(w)>-1;});
        if(ok&&st.line!=='all'){ok=(' '+(el.getAttribute('data-lines')||'')+' ').indexOf(' '+st.line+' ')>-1;}
        if(ok&&st.topic!=='all'){ok=el.getAttribute('data-topic')===st.topic;}
        el.hidden=!ok; if(ok)n++;
      });
      groups.forEach(function(g){g.hidden=!$$('[data-item]',g).some(function(x){return !x.hidden;});});
      if(empty) empty.hidden=n>0;
      if(count){
        var parts=[];
        if(st.line!=='all') parts.push('L'+st.line);
        if(st.topic!=='all'){var tb=$('[data-topic-btn="'+st.topic+'"]',scope); if(tb) parts.push(tb.textContent.trim());}
        if(st.q) parts.push('“'+inp.value.trim()+'”');
        count.textContent=parts.length?('Hiển thị '+n+'/'+items.length+' · '+parts.join(' · ')):(items.length+' bài · mới nhất trước');
      }
      $$('[data-line-card]').forEach(function(c){c.setAttribute('aria-pressed',c.getAttribute('data-line-card')===st.line);});
      if(sync&&window.history.replaceState){
        var u=new URLSearchParams();
        if(st.line!=='all')u.set('line',st.line); if(st.topic!=='all')u.set('topic',st.topic); if(st.q)u.set('q',inp.value.trim());
        var s=u.toString(); history.replaceState(null,'',location.pathname+(s?'?'+s:'')+location.hash);
      }
    }
    scope._setLine=function(v){st.line=v;setBtns('data-line-btn',v);apply();};
    if(inp) inp.addEventListener('input',function(){st.q=norm(inp.value.trim());apply();});
    $$('[data-line-btn]',scope).forEach(function(b){b.addEventListener('click',function(){scope._setLine(b.getAttribute('data-line-btn'));});});
    $$('[data-topic-btn]',scope).forEach(function(b){b.addEventListener('click',function(){st.topic=b.getAttribute('data-topic-btn');setBtns('data-topic-btn',st.topic);apply();});});
    if(sync){
      var P=new URLSearchParams(location.search);
      if(/^[123]$/.test(P.get('line')||'')){st.line=P.get('line');setBtns('data-line-btn',st.line);}
      if(P.get('topic')&&$('[data-topic-btn="'+P.get('topic')+'"]',scope)){st.topic=P.get('topic');setBtns('data-topic-btn',st.topic);}
      if(P.get('q')&&inp){inp.value=P.get('q');st.q=norm(inp.value);}
    }
    apply();
  });
  // Thẻ tuyến ở trang chủ: lọc ngay danh sách bên dưới
  var homeScope=$('#bai-viet [data-filter-scope]');
  $$('[data-line-card]').forEach(function(c){
    if(!homeScope) return;
    c.addEventListener('click',function(e){
      e.preventDefault();
      var v=c.getAttribute('data-line-card'), cur=c.getAttribute('aria-pressed')==='true';
      homeScope._setLine(cur?'all':v);
      if(!cur) $('#bai-viet').scrollIntoView({behavior:'smooth',block:'start'});
    });
  });

  /* ---------- Bài viết: mục lục, scrollspy, thanh tiến độ ---------- */
  var body=$('#post-body'), toc=$('#toc');
  if(body){
    var hs=$$('h2',body).filter(function(h){return !h.closest('.related');});
    if(toc){
      if(!hs.length){toc.style.display='none';}
      else{
        var ol=document.createElement('ol'), mol=document.createElement('ol');
        hs.forEach(function(h,i){
          if(!h.id) h.id='muc-'+(i+1);
          var no=('0'+(i+1)).slice(-2), txt=h.textContent.replace(/^\d+\.\s*/,'');
          var html='<span class="mono">'+no+'</span><span>'+esc(txt)+'</span>';
          var li=document.createElement('li'); li.innerHTML='<a href="#'+h.id+'">'+html+'</a>'; ol.appendChild(li);
          var mli=document.createElement('li'); mli.innerHTML='<a href="#'+h.id+'">'+html+'</a>'; mol.appendChild(mli);
        });
        toc.appendChild(ol);
        var det=document.createElement('details'); det.className='toc-mobile';
        det.innerHTML='<summary>Mục lục · '+hs.length+' phần</summary>'; det.appendChild(mol);
        $$('a',mol).forEach(function(a){a.addEventListener('click',function(){det.open=false;});});
        body.insertBefore(det,body.firstElementChild&&body.firstElementChild.tagName==='P'?body.firstElementChild.nextSibling:body.firstChild);
        var links=$$('a',ol);
        var spy=function(){
          var cur=null; for(var i=0;i<hs.length;i++){ if(hs[i].getBoundingClientRect().top<140) cur=i; }
          links.forEach(function(a,i){a.classList.toggle('active',i===cur);});
        };
        var tick=false;
        window.addEventListener('scroll',function(){ if(!tick){tick=true;requestAnimationFrame(function(){tick=false;spy();});} },{passive:true});
        spy();
      }
    }
    var bar=$('#read-bar');
    if(bar){
      var upd=function(){var r=body.getBoundingClientRect(), h=r.height-window.innerHeight+200; var p=h>0?Math.min(1,Math.max(0,(-r.top+120)/h)):1; bar.style.width=(p*100).toFixed(1)+'%';};
      window.addEventListener('scroll',upd,{passive:true}); window.addEventListener('resize',upd); upd();
    }
  }

  /* ---------- Checklist: lưu trạng thái trên trình duyệt ---------- */
  var KEY='crm-checklist-v1', saved={};
  try{saved=JSON.parse(localStorage.getItem(KEY)||'{}');}catch(e){}
  var boxes=$$('.ck input[type=checkbox]');
  if(boxes.length){
    var prog=$('#ck-progress'), meter=$('#ck-meter');
    var upd2=function(){
      var c=0; boxes.forEach(function(b){if(b.checked)c++;});
      if(prog) prog.textContent=c+'/'+boxes.length+' mục đã kiểm';
      if(meter) meter.style.width=(c/boxes.length*100)+'%';
      $$('.ck').forEach(function(sec){var bs=$$('input',sec),k=bs.filter(function(b){return b.checked;}).length;var s=$('[data-ck-count]',sec);if(s)s.textContent=k+'/'+bs.length;});
    };
    boxes.forEach(function(b,i){
      b.checked=!!saved[i];
      b.addEventListener('change',function(){saved[i]=b.checked; try{localStorage.setItem(KEY,JSON.stringify(saved));}catch(e){} upd2();});
    });
    var rs=$('#ck-reset');
    if(rs) rs.addEventListener('click',function(){saved={};try{localStorage.removeItem(KEY);}catch(e){} boxes.forEach(function(b){b.checked=false;}); upd2();});
    upd2();
  }
  var hb=$('#home-ck-bar'), ht=$('#home-ck-txt');
  if(hb&&ht){
    var total=parseInt(ht.textContent.split('/')[1],10)||0, done=0;
    Object.keys(saved).forEach(function(k){if(saved[k])done++;});
    done=Math.min(done,total);
    hb.style.width=total?(done/total*100)+'%':'0';
    ht.textContent=done+'/'+total+' mục đã kiểm'+(done?' · tiếp tục từ lần trước':'');
  }

  /* ---------- Tìm nhanh (Ctrl + K) ---------- */
  var cm=$('#cmdk'), ci=$('#cmdk-input'), cl=$('#cmdk-list');
  if(!cm) return;
  var data=null, loading=null, sel=0, results=[], lastFocus=null;
  var ICO={'Bài viết':'Bv','Thuật ngữ':'Aa','Checklist':'✓','Trang':'↗'};
  var ORDER=['Trang','Bài viết','Thuật ngữ','Checklist'];
  function load(){
    if(data) return Promise.resolve(data);
    if(loading) return loading;
    loading=fetch(window.SITE_SEARCH||'/search.json').then(function(r){return r.json();}).then(function(d){
      d.forEach(function(x){x._t=norm(x.t);x._a=norm(x.t+' '+(x.s||'')+' '+(x.k||''));});
      data=d; return d;
    }).catch(function(){data=[];return data;});
    return loading;
  }
  function hl(s,qs){
    var out=esc(s); if(!qs.length) return out;
    var n=norm(s); var marks=[];
    qs.forEach(function(w){var i=n.indexOf(w); if(i>-1&&w.length>1) marks.push([i,i+w.length]);});
    if(!marks.length) return out;
    marks.sort(function(a,b){return a[0]-b[0];});
    var r='',p=0; marks.forEach(function(m){ if(m[0]<p) return; r+=esc(s.slice(p,m[0]))+'<mark>'+esc(s.slice(m[0],m[1]))+'</mark>'; p=m[1];});
    return r+esc(s.slice(p));
  }
  function render(){
    var q=norm(ci.value.trim()), qs=q?q.split(/\s+/):[], scope=cm.getAttribute('data-scope');
    var list=data||[];
    if(!qs.length){
      results=list.filter(function(x){return scope?x.y===scope:(x.y==='Trang'||x.y==='Bài viết');}).slice(0,scope?12:14);
    }else{
      results=list.map(function(x){
        if(!qs.every(function(w){return x._a.indexOf(w)>-1;})) return null;
        var s=0; qs.forEach(function(w){ if(x._t.indexOf(w)===0)s+=6; else if(x._t.indexOf(w)>-1)s+=3; else s+=1; });
        if(x._t===q) s+=10;
        if(scope&&x.y===scope) s+=4;
        if(x.y==='Thuật ngữ'&&x._t.length<8) s+=1;
        return {x:x,s:s};
      }).filter(Boolean).sort(function(a,b){return b.s-a.s;}).map(function(o){return o.x;}).slice(0,40);
    }
    // nhóm theo loại, giữ thứ tự điểm trong nhóm
    var g={}; results.forEach(function(x){(g[x.y]=g[x.y]||[]).push(x);});
    var keys=ORDER.filter(function(k){return g[k];});
    if(qs.length){ keys.sort(function(a,b){return results.indexOf(g[a][0])-results.indexOf(g[b][0]);}); }
    results=[]; var html='';
    keys.forEach(function(k){
      html+='<div class="cmdk-group">'+esc(k)+' <span>'+g[k].length+'</span></div>';
      g[k].slice(0,8).forEach(function(x){
        var i=results.length; results.push(x);
        var lines=(x.l||[]).map(function(n){return '<span class="lb lb-'+n+'">L'+n+'</span>';}).join('');
        html+='<a class="cmdk-item" role="option" id="cmdk-o'+i+'" data-i="'+i+'" href="'+esc(x.u)+'"><span class="cmdk-ico">'+(ICO[x.y]||'·')+'</span><span class="cmdk-txt"><b>'+hl(x.t,qs)+'</b>'+(x.s?'<small>'+hl(x.s,qs)+'</small>':'')+'</span>'+(lines?'<span class="cmdk-lines">'+lines+'</span>':'')+'</a>';
      });
    });
    cl.innerHTML=html||'<p class="cmdk-empty">Không có kết quả cho “'+esc(ci.value.trim())+'”. Thử từ khóa khác, ví dụ: PSI, ICAAP, kiểm định.</p>';
    sel=0; mark();
  }
  function mark(){
    $$('.cmdk-item',cl).forEach(function(a){var on=+a.getAttribute('data-i')===sel;a.classList.toggle('sel',on);a.setAttribute('aria-selected',on);if(on){ci.setAttribute('aria-activedescendant',a.id);a.scrollIntoView({block:'nearest'});}});
  }
  function open(scope,val){
    lastFocus=document.activeElement;
    if(scope) cm.setAttribute('data-scope',scope); else cm.removeAttribute('data-scope');
    cm.hidden=false; document.body.classList.add('cmdk-open');
    ci.value=val||''; ci.placeholder=scope==='Thuật ngữ'?'Tra thuật ngữ: PSI, SICR, vốn mục tiêu… (gõ không dấu được)':'Tìm bài viết, thuật ngữ, mục checklist… (gõ không dấu được)';
    setTimeout(function(){ci.focus();},0);
    cl.innerHTML='<p class="cmdk-empty">Đang tải chỉ mục…</p>';
    load().then(render);
  }
  function close(){cm.hidden=true;document.body.classList.remove('cmdk-open');if(lastFocus&&lastFocus.focus)lastFocus.focus();}
  $$('[data-open-search]').forEach(function(b){b.addEventListener('click',function(e){e.preventDefault();open(b.getAttribute('data-scope'));});});
  $$('[data-close-search]').forEach(function(b){b.addEventListener('click',close);});
  ci.addEventListener('input',function(){ if(data) render(); });
  ci.addEventListener('keydown',function(e){
    if(e.key==='ArrowDown'){e.preventDefault();if(results.length){sel=(sel+1)%results.length;mark();}}
    else if(e.key==='ArrowUp'){e.preventDefault();if(results.length){sel=(sel-1+results.length)%results.length;mark();}}
    else if(e.key==='Enter'){var r=results[sel]; if(r){e.preventDefault(); close(); location.href=r.u;}}
  });
  cl.addEventListener('mousemove',function(e){var a=e.target.closest('.cmdk-item'); if(a){var i=+a.getAttribute('data-i'); if(i!==sel){sel=i;mark();}}});
  cl.addEventListener('click',function(e){var a=e.target.closest('.cmdk-item'); if(a){close();}});
  document.addEventListener('keydown',function(e){
    if((e.ctrlKey||e.metaKey)&&(e.key==='k'||e.key==='K')){e.preventDefault(); cm.hidden?open():close();}
    else if(e.key==='Escape'&&!cm.hidden){e.preventDefault();close();}
    else if(e.key==='/'&&cm.hidden&&!/INPUT|TEXTAREA|SELECT/.test((document.activeElement||{}).tagName||'')&&!(document.activeElement||{}).isContentEditable){e.preventDefault();open();}
  });
  // Tải trước chỉ mục khi rảnh
  if('requestIdleCallback' in window) requestIdleCallback(function(){load();},{timeout:4000});
})();
