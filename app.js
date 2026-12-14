(function(){
  // Store hours (24h). 0=Sun
  var hours={0:null,1:[10,17],2:[10,17],3:[10,17],4:[10,17],5:[10,17],6:[10,16]};
  var fmt=function(h){return (h>12?h-12:h)+(h>=12?'pm':'am')};
  // Raleigh local time
  var now=new Date(new Date().toLocaleString('en-US',{timeZone:'America/New_York'}));
  var d=now.getDay(),h=now.getHours()+now.getMinutes()/60,t=hours[d];
  var el=document.getElementById('status'),tx=document.getElementById('status-text');
  if(t&&h>=t[0]&&h<t[1]){el.classList.add('is-open');tx.textContent='Open now · until '+fmt(t[1])+(innerWidth>560?' · walk-in repairs welcome':'');}
  else{
    var n=d,i=0,label;
    do{n=(n+1)%7;i++;}while(!hours[n]&&i<7);
    if(t&&h<t[0]){label='today at '+fmt(t[0]);}
    else{label=(i===1?'tomorrow':['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'][n])+' at '+fmt(hours[n][0]);}
    tx.textContent='Closed now · opens '+label;
  }
  var row=document.querySelector('#hoursBody tr[data-d="'+d+'"]');row&&row.classList.add('is-today');

  // header shadow
  var hd=document.getElementById('header');
  var onS=function(){hd.classList.toggle('is-scrolled',window.scrollY>8)};onS();
  window.addEventListener('scroll',onS,{passive:true});

  // mobile menu
  var mb=document.getElementById('menuBtn'),mn=document.getElementById('mnav');
  mb.addEventListener('click',function(){var o=mb.getAttribute('aria-expanded')==='true';mb.setAttribute('aria-expanded',String(!o));mn.hidden=o;});
  mn.addEventListener('click',function(e){if(e.target.tagName==='A'){mn.hidden=true;mb.setAttribute('aria-expanded','false');}});

  // CTA preselects estimate type
  document.querySelectorAll('[data-type]').forEach(function(a){a.addEventListener('click',function(){
    var r=document.querySelector('input[name=type][value="'+a.dataset.type+'"]');if(r)r.checked=true;});});

  // file name
  var fi=document.getElementById('f-photo'),fn=document.getElementById('fileName');
  fi.addEventListener('change',function(){fn.textContent=fi.files[0]?fi.files[0].name:'JPG or PNG, one is plenty';});

  // form
  var f=document.getElementById('estForm');
  f.addEventListener('submit',function(e){
    e.preventDefault();var ok=true;
    ['f-name','f-contact'].forEach(function(id){var x=document.getElementById(id);var bad=!x.value.trim();x.classList.toggle('is-invalid',bad);x.setAttribute('aria-invalid',bad);if(bad&&ok){x.focus();ok=false;}});
    if(!ok)return;
    document.getElementById('formOk').hidden=false;
  });
  document.getElementById('yr').textContent=new Date().getFullYear();
})();
