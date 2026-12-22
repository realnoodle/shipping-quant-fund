const {STRATEGIES:s}=require('./options-strategies.js'),e=require('./options-engine.js');
const A=require('assert'),near=(a,b,t,m)=>A(Math.abs(a-b)<t,`${m}: ${a} vs ${b}`);
near(e.bsm('C',100,100,1,.05,0,.2).price,10.4506,1e-4,'hull call');near(e.bsm('P',100,100,1,.05,0,.2).price,5.5735,1e-4,'put');
// finite-difference greeks
{const f=(S,T,r,v)=>e.bsm('P',S,105,T,r,.02,v).price,g=e.bsm('P',100,105,.3,.04,.02,.3),h=1e-3;
near((f(100+h,.3,.04,.3)-f(100-h,.3,.04,.3))/2/h,g.delta,1e-5,'delta');near((f(100+.01,.3,.04,.3)-2*f(100,.3,.04,.3)+f(99.99,.3,.04,.3))/1e-4,g.gamma,1e-4,'gamma');
near(-(f(100,.3+1e-5,.04,.3)-f(100,.3-1e-5,.04,.3))/2e-5/365,g.theta,1e-5,'theta');near((f(100,.3,.04,.3+1e-4)-f(100,.3,.04,.3-1e-4))/2e-4/100,g.vega,1e-5,'vega');near((f(100,.3,.04+1e-5,.3)-f(100,.3,.04-1e-5,.3))/2e-5/100,g.rho,1e-5,'rho');}
console.log(s.length,'strategies');
let seed=1;const rnd=()=>{seed=(seed*16807)%2147483647;return seed/2147483647},gauss=()=>Math.sqrt(-2*Math.log(rnd()))*Math.cos(2*Math.PI*rnd());
for(const q of [0,3])for(const st of s){const a=e.analyse(st,{S:100,iv:30,days:45,far:75,r:4,q});
 near(a.ev,0,.003,st.name+' EV');near(a.pnl(100,0),0,1e-9,st.name+' today');A(!a.warn.length);
 // brute-force max/min, breakevens and symbolic values
 let hi=-1e9,lo=1e9;for(let x=.005;x<(a.multi?169:350);x+=.05){const y=a.pnl(x);hi=Math.max(hi,y);lo=Math.min(lo,y)}
 if(isFinite(a.best.y))near(a.best.y,hi,.06,st.name+' best');else A(hi>200);if(isFinite(a.worst.y))near(a.worst.y,lo,.06,st.name+' worst');else A(lo<-200);
 for(const b of a.even){near(a.pnl(b.x),0,1e-6,st.name+' be');if(b.v)near(e.valueOf(b.v,a.sym)/b.div,b.x,1e-6,st.name+' besym')}
 for(const p of [a.best,a.worst])if(p.v)near(e.valueOf(p.v,a.sym),p.y,1e-8,st.name+' sym');
 let w=0,n=40000;for(let i=0;i<n;i++)if(a.pnl(a.at(gauss()))>0)w++;near(w/n,a.pop,.012,st.name+' pop MC');
 const vb={up:a.pnl(125)>a.pnl(80),down:a.pnl(80)>a.pnl(125),flat:a.pnl(100)>Math.min(a.pnl(75),a.pnl(135)),move:Math.max(a.pnl(65),a.pnl(150))>a.pnl(100)};A(/Ratio Spread|Double/.test(st.name)||vb[st.view],st.name+' view');
 if(!q)console.log(st.name.padEnd(26),st.legs.map(l=>(l.q>0?'+':'')+l.q+l.type+(l.far?'f':'')+(l.k?a.K[l.k]:'')).join(' ').padEnd(38),'net',a.net.toFixed(2),'max',a.best.y.toFixed(2),'min',a.worst.y.toFixed(2),'be',a.even.map(b=>b.x.toFixed(2)).join('/'),'pop',(a.pop*100).toFixed(1));}
const a=e.analyse(s[0],{S:100,iv:30,days:45,far:75,r:4,q:0,prem:{0:6}});console.log('iv from 6:',a.legs[0].v,'ev',a.ev);
