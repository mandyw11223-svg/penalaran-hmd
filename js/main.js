(function(){
  document.documentElement.classList.add('js');
  if(window.lucide){lucide.createIcons();}
  var ids=['beranda','tentang','profil','proker','agenda'];
  var navMenu=document.getElementById('navMenu');
  function route(){
    var h=(location.hash||'').slice(1);
    if(h==='kontak'){document.getElementById('kontak').scrollIntoView();return;}
    var v=h==='layanan'?'agenda':h;
    if(ids.indexOf(v)<0){v='beranda';h='beranda';}
    ids.forEach(function(i){document.getElementById(i).classList.toggle('on',i===v);});
    navMenu.querySelectorAll('.nav-link').forEach(function(a){a.classList.toggle('active',a.getAttribute('href')==='#'+h);});
    if(h==='layanan'){document.getElementById('layanan').scrollIntoView();}else{window.scrollTo(0,0);}
  }
  window.addEventListener('hashchange',route);
  route();
  var t=document.getElementById('navToggle');
  t.addEventListener('click',function(){navMenu.classList.toggle('open');});
  navMenu.querySelectorAll('a').forEach(function(a){a.addEventListener('click',function(){navMenu.classList.remove('open');});});
  var tabs=document.querySelectorAll('#tabButtons .filter-btn');
  tabs.forEach(function(b){b.addEventListener('click',function(){
    tabs.forEach(function(x){x.classList.toggle('active',x===b);});
    var k=b.getAttribute('data-tab');
    document.getElementById('tab-demisioner').hidden=k!=='demisioner';
    document.getElementById('tab-aktif').hidden=k!=='aktif';
  });});
  var modal=document.getElementById('prokerModal');
  function hide(){modal.classList.remove('open');}
  document.querySelectorAll('.open-modal').forEach(function(b){b.addEventListener('click',function(){
    document.getElementById('modalTitle').textContent=b.getAttribute('data-title');
    document.getElementById('modalStatus').textContent=b.getAttribute('data-status');
    document.getElementById('modalRanah').textContent=b.getAttribute('data-ranah');
    document.getElementById('modalSasaran').textContent=b.getAttribute('data-sasaran');
    document.getElementById('modalDesc').textContent=b.getAttribute('data-desc');
    modal.classList.add('open');
  });});
  document.getElementById('closeModal').addEventListener('click',hide);
  document.getElementById('closeModalBtn').addEventListener('click',hide);
  modal.addEventListener('click',function(e){if(e.target===modal)hide();});
})();
