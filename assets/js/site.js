(function(){
  // Mục lục tự động cho bài viết
  var body=document.getElementById('post-body'), toc=document.getElementById('toc');
  if(body&&toc){
    var hs=body.querySelectorAll('h2');
    if(!hs.length){toc.style.display='none';}
    var ul=document.createElement('ul');
    hs.forEach(function(h,i){ if(!h.id) h.id='muc-'+(i+1);
      var li=document.createElement('li'), a=document.createElement('a');
      a.href='#'+h.id; a.textContent=h.textContent; li.appendChild(a); ul.appendChild(li);});
    toc.appendChild(ul);
  }

  // Tìm kiếm (không dấu) + lọc chủ đề, kết hợp được với nhau
  function norm(s){return s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/đ/g,'d');}
  var state={q:'',topic:'all'};
  var inp=document.querySelector('[data-filter]');
  var items=inp?document.querySelectorAll(inp.getAttribute('data-filter')):document.querySelectorAll('[data-topic]');
  var empty=inp?document.querySelector(inp.getAttribute('data-empty')):null;
  function apply(){
    var n=0;
    items.forEach(function(el){
      var okQ=!state.q||norm(el.textContent).indexOf(state.q)>-1;
      var tp=el.getAttribute('data-topic');
      var okT=state.topic==='all'||!tp||tp===state.topic;
      var ok=okQ&&okT; el.style.display=ok?'':'none'; if(ok)n++;
    });
    if(empty) empty.style.display=n?'none':'block';
  }
  if(inp) inp.addEventListener('input',function(){state.q=norm(inp.value.trim());apply();});
  document.querySelectorAll('[data-topic-btn]').forEach(function(b){
    b.addEventListener('click',function(){
      state.topic=b.getAttribute('data-topic-btn');
      document.querySelectorAll('[data-topic-btn]').forEach(function(x){x.classList.toggle('on',x===b);});
      apply();
    });
  });

  // Checklist: lưu trạng thái trên trình duyệt
  var boxes=document.querySelectorAll('.ck input[type=checkbox]');
  if(boxes.length){
    var KEY='crm-checklist-v1', saved={};
    try{saved=JSON.parse(localStorage.getItem(KEY)||'{}');}catch(e){}
    var prog=document.getElementById('ck-progress');
    function upd(){var c=0;boxes.forEach(function(b){if(b.checked)c++;}); if(prog) prog.textContent=c+'/'+boxes.length+' mục đã kiểm';}
    boxes.forEach(function(b,i){
      b.checked=!!saved[i];
      b.addEventListener('change',function(){saved[i]=b.checked; try{localStorage.setItem(KEY,JSON.stringify(saved));}catch(e){} upd();});
    });
    var rs=document.getElementById('ck-reset');
    if(rs) rs.addEventListener('click',function(){saved={};try{localStorage.removeItem(KEY);}catch(e){} boxes.forEach(function(b){b.checked=false;}); upd();});
    upd();
  }
})();
