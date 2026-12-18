// Matrix rain: a decoration behind the text. It never moves the text.
(function(){var c=document.getElementById('rain');if(!c)return;var x=c.getContext('2d'),W,H,cols=[],sp=[];
var G='ｱｲｳｴｵｶｷｸｹｺｻｼｽｾｿﾀﾁﾂﾃﾄﾅﾆﾇﾈﾉ0123456789{}<>/=;:+*#'.split('');
function size(){var r=c.getBoundingClientRect();W=c.width=r.width;H=c.height=r.height;cols=[];sp=[];for(var i=0;i<W/16;i++){cols.push(Math.random()*H);sp.push(6+Math.random()*10)}x.fillStyle='#030504';x.fillRect(0,0,W,H)}
size();addEventListener('resize',size);
var still=matchMedia('(prefers-reduced-motion:reduce)').matches;
function f(){x.fillStyle='rgba(3,5,4,.09)';x.fillRect(0,0,W,H);x.font='15px ui-monospace,Menlo,monospace';
 for(var i=0;i<cols.length;i++){var ch=G[Math.random()*G.length|0];x.fillStyle='#d9ffe6';x.fillText(ch,i*16,cols[i]);x.fillStyle='rgba(57,255,122,.75)';x.fillText(G[Math.random()*G.length|0],i*16,cols[i]-15);
  cols[i]+=sp[i]*.9;if(cols[i]>H&&Math.random()>.97)cols[i]=-20}
 if(!still)requestAnimationFrame(f)}
if(still){x.font='15px ui-monospace,Menlo,monospace';for(var k=0;k<500;k++){x.fillStyle='rgba(57,255,122,.35)';x.fillText(G[k%G.length],Math.random()*W,Math.random()*H)}}else f();
})();
// Code titles: the letters are made of code characters that keep changing,
// but the shape never moves, so the name is always in the same place and readable.
(function(){var els=document.querySelectorAll('[data-code]');if(!els.length)return;
var still=matchMedia('(prefers-reduced-motion:reduce)').matches,ptr={x:0,y:0,tx:0,ty:0},items=[];
addEventListener('pointermove',function(e){ptr.tx=e.clientX/innerWidth-.5;ptr.ty=e.clientY/innerHeight-.5});
function Title(el){this.el=el;this.lines=el.dataset.code.split('|');this.src=(el.dataset.src||'01{}<>/;=').replace(/\s+/g,'');
 this.cv=document.createElement('canvas');el.appendChild(this.cv);this.build();var t=this;addEventListener('resize',function(){t.build()})}
Title.prototype.build=function(){var el=this.el,W=el.clientWidth||900,cap=+el.dataset.cap||180,m=document.createElement('canvas').getContext('2d');
 var fs=cap;for(;fs>30;fs-=4){m.font='800 '+fs+'px Helvetica Neue,Arial,sans-serif';var w=0;this.lines.forEach(function(l){w=Math.max(w,m.measureText(l).width)});if(w<W-24)break}
 var lh=fs*.9,H=Math.ceil(lh*(this.lines.length-1)+fs*.98),dpr=Math.min(2,devicePixelRatio||1),pad=14;
 var cv=this.cv;cv.width=(W)*dpr;cv.height=(H+pad)*dpr;cv.style.width=W+'px';cv.style.height=(H+pad)+'px';cv.style.display='block';
 this.W=W;this.H=H+pad;this.dpr=dpr;this.cell=Math.max(6,Math.round(fs/24));
 var o=document.createElement('canvas');o.width=W;o.height=H+pad;var c=o.getContext('2d');c.font='800 '+fs+'px Helvetica Neue,Arial,sans-serif';c.textBaseline='alphabetic';c.fillStyle='#fff';
 this.lines.forEach(function(l,i){c.fillText(l,0,fs*.82+i*lh)});
 var d=c.getImageData(0,0,o.width,o.height).data,cs=this.cell,cells=[];var lineH=lh;
 for(var y=cs/2;y<o.height;y+=cs)for(var x=cs/2;x<o.width;x+=cs){var hit=0,q=cs*.3;[[0,0],[q,q],[-q,-q],[q,-q],[-q,q]].forEach(function(p){var yy=Math.min(o.height-1,Math.max(0,(y+p[1])|0)),xx=Math.min(o.width-1,Math.max(0,(x+p[0])|0));if(d[(yy*o.width+xx)*4+3]>110)hit++});if(hit>=3){var li=Math.min(this.lines.length-1,Math.floor((y-fs*.1)/lineH));cells.push({r:Math.random()*1100+(x/o.width)*500,x:x,y:y,ch:this.src[Math.random()*this.src.length|0],line:Math.max(0,li)})}}
 this.cells=cells;this.t0=performance.now();this.green=this.el.dataset.green?+this.el.dataset.green:-1;this.fs=fs;this.draw()};
Title.prototype.draw=function(){var x=this.cv.getContext('2d'),dpr=this.dpr,cs=this.cell,cells=this.cells;
 x.setTransform(dpr,0,0,dpr,0,0);x.clearRect(0,0,this.W,this.H);x.textAlign='center';x.textBaseline='middle';x.font='700 '+Math.round(cs*1.55)+'px ui-monospace,Menlo,monospace';
 var L=5,dx=-ptr.x*3.2-1.6,dy=-ptr.y*3.2-1.6;
 for(var k=L;k>=0;k--){var front=k===0;
  var age=still?1e9:performance.now()-this.t0,hot=this.el.closest&&this.el.closest('.row:hover');
  for(var i=0;i<cells.length;i++){var c=cells[i];if(age<c.r)continue;
   x.fillStyle=front?((c.line===this.green||hot)?'#39ff7a':'#f2f5f0'):'rgba(14,'+(60+(L-k)*8)+',32,'+(1-k*.08)+')';
   x.fillText(c.ch,c.x+dx*k,c.y+dy*k)}}
};
Title.prototype.tick=function(){var n=Math.ceil(this.cells.length*.045);for(var i=0;i<n;i++){var c=this.cells[Math.random()*this.cells.length|0];c.ch=this.src[Math.random()*this.src.length|0]}this.draw()};
els.forEach(function(e){items.push(new Title(e))});
if(!still){var last=0;(function loop(ts){if(ts-last>55){last=ts;ptr.x+=(ptr.tx-ptr.x)*.2;ptr.y+=(ptr.ty-ptr.y)*.2;items.forEach(function(t){t.tick()})}requestAnimationFrame(loop)})(0)}
})();
