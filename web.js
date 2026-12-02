var D=[],cat='الكل',town='الكل',q='';
var ICON={'دكاترة':'🩺','صيدليات':'💊','محامين':'⚖️'};
function norm(s){return (s||'').replace(/[\u064B-\u0652\u0640]/g,'').replace(/[أإآ]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه').toLowerCase();}
function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e;}
function chips(id,vals,cur,fn){var b=document.getElementById(id);b.innerHTML='';vals.forEach(function(v){var c=el('button','chip'+(v===cur?' on':''),v);c.onclick=function(){fn(v)};b.appendChild(c);});}
function render(){
  var cats=['الكل'],towns=['الكل'];
  D.forEach(function(d){if(cats.indexOf(d.cat)<0)cats.push(d.cat);});
  var base=D.filter(function(d){return cat==='الكل'||d.cat===cat;});
  base.forEach(function(d){if(d.town&&towns.indexOf(d.town)<0)towns.push(d.town);});
  if(towns.indexOf(town)<0)town='الكل';
  chips('cats',cats,cat,function(v){cat=v;render();});
  chips('towns',towns,town,function(v){town=v;render();});
  var nq=norm(q);
  var res=base.filter(function(d){
    if(town!=='الكل'&&d.town!==town)return false;
    return !nq||norm([d.name,d.spec,d.addr,d.notes,d.town,d.phone].join(' ')).indexOf(nq)>=0;});
  document.getElementById('count').textContent=res.length+' نتيجة';
  var L=document.getElementById('list');L.innerHTML='';
  if(!res.length){L.appendChild(el('div','empty','مفيش نتائج'));return;}
  res.forEach(function(d){
    var c=el('div','card'),r=el('div','row');
    r.appendChild(el('div','av',ICON[d.cat]||'📍'));
    var i=el('div','info');i.appendChild(el('h3','',d.name));
    if(d.spec)i.appendChild(el('div','spec',d.spec));
    var m=[d.addr,d.hours,d.town&&('المركز: '+d.town)].filter(Boolean).join(' · ');
    if(m)i.appendChild(el('div','meta',m));
    if(d.notes&&d.cat!=='محامين')i.appendChild(el('div','meta',d.notes));
    if(d.conf)i.appendChild(el('span','badge '+(d.conf==='مؤكد'?'ok':'no'),d.conf==='مؤكد'?'رقم مؤكد':'الرقم لسه متأكدش'));
    r.appendChild(i);c.appendChild(r);
    var ph=[];if(d.phone)ph.push(d.phone);
    var mm=/رقم تاني\s*([0-9]{8,11})/.exec(d.notes||'');if(mm)ph.push(mm[1]);
    if(ph.length){var a=el('div','acts');
      ph.forEach(function(p){var x=el('a','btn ph','📞 '+p);x.href='tel:'+p;a.appendChild(x);
        if(/^01[0-9]{9}$/.test(p)){var w=el('a','btn wa','واتساب');w.href='https://wa.me/20'+p.slice(1);w.target='_blank';w.rel='noopener';a.appendChild(w);}});
      c.appendChild(a);}
    L.appendChild(c);});
}
document.getElementById('q').addEventListener('input',function(e){q=e.target.value;render();});
fetch('web-data.json?'+Date.now()).then(function(r){return r.json()}).then(function(j){D=j;render();});
