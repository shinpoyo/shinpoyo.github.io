(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n)}})();function e(e,t,n,r){let i=n.units[r],a=i?i.alive?i.x:i.safeX:0,o=i?i.alive?i.z:i.safeZ:0,s=(e,t,n=!1)=>{let r=Math.hypot(e-a,t-o);return{v:n?1:Math.max(0,.75/(1+(r/3.6)**2)-.03),pan:Math.max(-.7,Math.min(.7,(e-a)/8)),rate:.94+Math.random()*.12}},c=e=>{let t=n.units[e];return s(t.x,t.z,e===r)};switch(t.k){case`dash`:{let n=c(t.u);e.play(`dash`,{...n,v:n.v*(t.u===r?.9:.45)});break}case`hit`:{let i=s(t.x,t.z,t.a===r||t.d===r);e.play(t.pow>13?`hit3`:t.pow>7.5?`hit2`:`hit1`,i),t.pow>6&&n.units[t.d].crack>26&&e.play(`crack`,{...i,v:i.v*.9,at:.03});break}case`clash`:e.play(`clash`,s(t.x,t.z,t.a===r||t.b===r));break;case`guard`:{let n=s(t.x,t.z,t.a===r||t.d===r);t.kind===`omamori`?(e.play(`suzu`,{...n,v:n.v*1.4}),e.play(`guard`,{...n,rate:1.25})):e.play(t.kind===`still`||t.kind===`stone`?`stone`:`guard`,n);break}case`ko`:{let n=t.u===r||t.by===r,i=s(t.x,t.z,n);e.play(`fall`,{...i,v:i.v*(n?1:.8)});break}case`teeter`:{let n=c(t.u);e.play(`teeter`,{...n,v:n.v*(t.u===r?1:.6)});break}case`eat`:{let n=c(t.u),i=n.v*(t.u===r?1:.35),a={...n,v:i};switch(t.kind){case`mochi`:e.play(`eat`,a);break;case`bag`:e.play(`bag`,a);break;case`omamori`:e.play(`suzu`,{...a,v:i*1.35}),e.play(`mend`,{...a,rate:1.15});break;case`omiki`:e.play(`omiki`,a);break;case`koma`:e.play(`koma`,a);break;case`soba`:e.play(`soba`,a);break;case`omikuji`:t.luck===`daikichi`?(e.play(`bag`,a),e.play(`chappa`,{...a,at:.05})):t.luck===`kyo`?e.play(`kyo`,a):t.luck===`chukichi`?(e.play(`ka`,a),e.play(`mend`,{...a,at:.05})):(e.play(`ka`,a),e.play(`eat`,{...a,at:.05}))}break}case`gauge`:e.play(`ready`);break;case`save`:e.play(`mend`,c(t.u));break;case`land`:e.play(`thud`,{...c(t.u),v:c(t.u).v*.5});break;case`pop`:e.play(`poof`,s(t.x,t.z));break;case`state`:t.st===`stun`&&e.play(`stone`,{...c(t.u),v:c(t.u).v*.4,rate:1.7});break;case`bell`:e.play(`kane`,{wet:.35}),e.duck(),e.play(`rumble`,{v:.5,at:.1});break;case`fallTiles`:{let r=99;for(let e of t.tiles){let t=n.stage.tiles[e];r=Math.min(r,Math.hypot(t.x-a,t.z-o))}e.play(`stone`,{v:Math.max(0,.9-r*.09),rate:.62+Math.random()*.2,gap:.09});break}case`sp`:{let n=c(t.u);switch(t.kind){case`ride`:case`leap`:case`fly`:e.play(`jump`,n);break;case`wind`:e.play(`wind`,n);break;case`ram`:case`boar`:case`belly`:e.play(`dash`,{...n,rate:.7,v:n.v*1.5});break;case`treasure`:e.play(`shake`,n);break;case`calm`:e.play(`mend`,{...n,rate:.75});break;case`dig`:case`roll`:e.play(`rumble`,n);break;case`counter`:case`shell`:case`still`:e.play(`guard`,{...n,v:n.v*.5,rate:1.4});break;case`shot`:e.play(`jump`,{...n,rate:1.5})}break}case`boom`:{let n=s(t.x,t.z,t.u===r);switch(t.kind){case`quake`:e.play(`thud`,{...n,v:n.v*1.25}),e.play(`rumble`,n);break;case`drum`:e.play(`don`,{...n,rate:.9+Math.random()*.1,gap:.08});break;case`spin`:e.play(`dash`,{...n,rate:.85,v:n.v*1.6});break;case`sleep`:e.play(`sleep`,n);break;case`slime`:case`tentacle`:e.play(`splat`,n);break;case`statue`:e.play(`stone`,n);break;case`puff`:e.play(`jump`,{...n,rate:.7});break;case`decoy`:e.play(`poof`,n);break;case`hanabi`:e.play(`hanabi`,{...n,wet:.25});break;default:e.play(`thud`,n)}break}case`cone`:{let n=s(t.x,t.z,t.u===r);switch(t.kind){case`roar`:e.play(`roar`,n);break;case`stare`:e.play(`zap`,n);break;case`kick`:e.play(`hit2`,{...n,rate:1.2});break;case`clap`:e.play(`hyoshi`,{...n,v:n.v*1.2});break;case`bow`:e.play(`suzu`,n);break;case`tongue`:e.play(`splat`,{...n,rate:1.5});break;default:e.play(`dash`,n)}}}}var t={title:{bpm:72,swing:0,key:0,drums:[{inst:`suzu`,vol:.15,bars:[`x_______________`,`________________`,`________x_______`,`________________`]}],tracks:[{inst:`koto`,vol:.85,pan:-.12,bars:[`62 _ _ _ 69 _ 70 _ 69 _ _ _ 67 _ _ _`,`69 _ _ _ _ _ 74 _ 70 _ 69 _ 67 _ 62 _`,`63 _ _ _ 67 _ 69 _ 70 _ _ _ 69 _ 67 _`,`62 _ _ _ _ _ _ _ 57 _ 62 _ 63 _ 62 _`,`74 _ _ _ 75 _ 74 _ 70 _ _ _ 69 _ _ _`,`70 _ 69 _ 67 _ _ _ 63 _ _ _ 62 _ _ _`,`67 _ _ _ 69 _ 70 _ 74 _ _ _ 70 _ 69 _`,`62 _ _ _ _ _ _ _ _ _ _ _ _ _ _ _`]},{inst:`bass`,vol:.55,pan:.12,bars:[`38 _ _ _ _ _ _ _ 45 _ _ _ _ _ _ _`,`43 _ _ _ _ _ _ _ 46 _ _ _ 45 _ _ _`,`39 _ _ _ _ _ _ _ 43 _ _ _ _ _ _ _`,`38 _ _ _ _ _ _ _ 45 _ _ _ _ _ _ _`]}]},battle:{bpm:134,swing:.16,key:0,drums:[{inst:`don`,vol:.5,bars:[`x_____x_x_______`,`x_____x_x___x___`,`x_____x_x_______`,`x___x___x_x_x___`]},{inst:`doko`,vol:.3,bars:[`___xx_____xx____`,`___xx_____xx__xx`,`___xx_____xx____`,`__xx__xx_xxx_xxx`]},{inst:`ka`,vol:.2,bars:[`____x_______x___`,`____x_______x_x_`,`____x_______x___`,`____x___x___x_x_`]},{inst:`chappa`,vol:.06,min:1,bars:[`__x___x___x___x_`]}],tracks:[{inst:`bass`,vol:.4,bars:[`38 _ _ _ _ _ 38 _ 45 _ _ _ 43 _ _ _`,`38 _ _ _ _ _ 38 _ 41 _ _ _ 43 _ 45 _`,`43 _ _ _ _ _ 43 _ 48 _ _ _ 45 _ _ _`,`45 _ _ _ 43 _ _ _ 41 _ 40 _ 38 _ _ _`]},{inst:`sha`,vol:.4,pan:-.15,bars:[`62 _ 62 65 67 _ 65 67 69 _ 67 _ 65 _ 62 _`,`60 _ 62 _ 65 67 65 62 60 _ 57 _ 60 _ 62 _`,`62 _ 62 65 67 _ 65 67 69 _ 72 _ 69 67 65 67`,`69 _ 67 65 67 _ 65 62 60 62 60 57 62 _ _ _`,`74 _ 72 74 69 _ 67 69 72 _ 69 67 65 _ 67 _`,`69 _ 69 67 65 67 65 62 60 _ 62 _ 65 _ 67 _`,`74 _ 72 74 69 _ 67 69 65 67 69 72 74 _ 72 _`,`69 67 65 62 60 62 65 67 62 _ 62 _ 62 _ _ _`,`62 _ 62 _ 74 _ 72 _ 69 _ 72 69 67 _ 69 _`,`65 _ 67 _ 69 _ 67 65 62 _ 65 62 60 _ 57 _`,`62 _ 62 _ 74 _ 72 _ 77 _ 74 72 69 _ 72 _`,`74 _ 72 69 67 69 67 65 62 _ _ _ 62 62 62 _`,`67 67 69 67 72 _ 69 _ 67 67 69 67 65 _ 62 _`,`65 65 67 65 69 _ 67 _ 65 65 67 65 62 _ 60 _`,`62 65 67 69 65 67 69 72 67 69 72 74 69 72 74 77`,`74 _ 74 _ 72 _ 69 _ 74 _ 74 74 74 _ _ _`]},{inst:`fue`,vol:.17,pan:.2,min:1,bars:[`_ _ _ _ _ _ _ _ _ _ _ _ _ _ _ _`,`_ _ _ _ _ _ _ _ _ _ _ _ _ _ _ _`,`86 - - - 84 - 86 - 81 - - - 79 - 81 -`,`84 - 81 - 79 - 77 - 74 - - - - - _ _`,`81 - - - 84 - 86 - 89 - - - 86 - 84 -`,`86 - 84 - 81 - 79 - 81 - - - - - _ _`,`86 - - - 89 - 91 - 86 - 84 - 81 - 79 -`,`77 - 79 - 81 - 77 - 74 - - - - - _ _`,`74 - - - - - 77 - 79 - - - 81 - - -`,`79 - 77 - 74 - - - 72 - - - 74 - - -`,`74 - - - - - 77 - 81 - - - 84 - - -`,`86 - - - - - - - - - _ _ _ _ _ _`,`84 - - - 81 - - - 79 - 81 - 79 - 77 -`,`77 - - - 74 - - - 72 - 74 - 77 - 79 -`,`81 - - - 79 - 81 - 84 - - - 86 - - -`,`86 - - - - - - - - - - - _ _ _ _`]},{inst:`koto`,vol:.2,pan:.3,min:2,bars:[`74 77 79 81 79 77 74 77 79 81 84 81 79 77 74 72`,`74 77 79 81 79 77 74 77 72 74 77 79 77 74 72 69`,`79 81 84 86 84 81 79 81 84 86 89 86 84 81 79 77`,`81 79 77 74 77 79 81 84 81 79 77 74 72 74 77 74`]}]},final:{bpm:150,swing:.08,key:2,drums:[{inst:`don`,vol:.56,bars:[`x__x__x_x__x__x_`,`x__x__x_x___x_x_`,`x__x__x_x__x__x_`,`x_x_x_x_xxx_x_x_`]},{inst:`doko`,vol:.32,bars:[`_xx_xx_x_xx_xx_x`,`_xx_xx_x_xxx_x_x`,`_xx_xx_x_xx_xx_x`,`_x_x_x_x___x_x_x`]},{inst:`ka`,vol:.2,bars:[`____x_______x___`]},{inst:`chappa`,vol:.07,bars:[`x_x_x_x_x_x_x_x_`]}],tracks:[{inst:`bass`,vol:.44,bars:[`38 _ 38 _ 38 _ 38 _ 39 _ 39 _ 38 _ 36 _`,`38 _ 38 _ 38 _ 38 _ 43 _ 43 _ 39 _ 39 _`,`38 _ 38 _ 38 _ 38 _ 46 _ 46 _ 45 _ 43 _`,`39 _ 39 _ 43 _ 43 _ 45 _ 45 _ 45 _ 45 _`]},{inst:`sha`,vol:.42,pan:-.15,bars:[`62 62 63 62 67 _ 69 67 63 _ 62 _ 60 62 63 _`,`62 62 63 62 67 _ 69 70 74 _ 70 _ 69 67 63 _`,`74 _ 75 74 70 _ 69 70 67 _ 69 70 69 67 63 62`,`63 62 63 67 69 67 69 70 69 _ 69 _ 69 69 70 74`,`74 74 75 74 70 _ 74 _ 69 _ 70 69 67 _ 69 _`,`70 70 74 70 69 _ 70 _ 67 _ 69 67 63 _ 67 _`,`62 63 67 69 63 67 69 70 67 69 70 74 69 70 74 75`,`74 _ 74 _ 70 _ 69 _ 62 62 62 _ 62 _ _ _`]},{inst:`fue`,vol:.18,pan:.2,bars:[`_ _ _ _ _ _ _ _ _ _ _ _ _ _ _ _`,`_ _ _ _ _ _ _ _ 86 - - - 87 - 86 -`,`82 - - - 81 - 79 - 81 - - - 82 - 86 -`,`87 - 86 - 82 - 81 - 81 - - - - - _ _`,`86 - - - - - 87 - 91 - - - 87 - 86 -`,`82 - 86 - 82 - 81 - 79 - - - - - 75 -`,`79 - - - 81 - - - 82 - - - 86 - - -`,`87 - 86 - 82 - 81 - 86 - - - _ _ _ _`]},{inst:`koto`,vol:.19,pan:.3,min:1,bars:[`74 75 79 81 82 81 79 75 74 75 79 81 82 86 82 81`,`79 75 74 70 74 75 79 75 81 79 75 74 75 79 81 82`]}]},dawn:{bpm:96,swing:.06,key:0,drums:[{inst:`don`,vol:.32,bars:[`x_______x_______`,`x_______x_____x_`]},{inst:`suzu`,vol:.12,bars:[`x_______x_______`]},{inst:`ka`,vol:.08,bars:[`____x_______x_x_`]}],tracks:[{inst:`bass`,vol:.34,bars:[`38 _ _ _ 45 _ _ _ 50 _ _ _ 45 _ _ _`,`43 _ _ _ 50 _ _ _ 47 _ _ _ 43 _ _ _`,`45 _ _ _ 52 _ _ _ 49 _ _ _ 45 _ _ _`,`38 _ _ _ 45 _ _ _ 50 _ _ _ _ _ _ _`]},{inst:`koto`,vol:.4,pan:-.15,bars:[`62 66 69 74 69 66 69 74 62 66 69 74 76 74 69 66`,`67 71 74 78 74 71 74 78 67 71 74 78 76 74 71 69`,`69 73 76 81 76 73 76 81 69 73 76 81 78 76 74 71`,`62 66 69 74 78 76 74 69 74 _ _ _ _ _ _ _`]},{inst:`fue`,vol:.17,pan:.15,bars:[`_ _ _ _ _ _ _ _ _ _ _ _ _ _ _ _`,`_ _ _ _ _ _ _ _ _ _ _ _ _ _ _ _`,`_ _ _ _ _ _ _ _ _ _ _ _ _ _ _ _`,`_ _ _ _ _ _ _ _ 81 - - - 83 - - -`,`86 - - - - - 83 - 81 - - - 78 - 76 -`,`78 - - - 81 - - - 83 - - - - - 81 -`,`76 - - - 78 - 81 - 83 - 81 - 78 - 76 -`,`74 - - - - - - - - - - - _ _ _ _`]}]}};function n(e){let t=[];return e.split(` `).forEach((e,n)=>{e===`-`?t.length&&t[t.length-1][2]++:e!==`_`&&t.push([n,Number(e),1])}),t}var r=Math.PI*2,i=44100,a=e=>{let t=e>>>0;return()=>(t=Math.imul(t,1664525)+0x3c6ef35f>>>0)/0x80000000-1},o=e=>new Float32Array(Math.floor(e*i));function s(e,t){let n=0;for(let t of e)n=Math.max(n,Math.abs(t));if(n>0)for(let r=0;r<e.length;r++)e[r]*=t/n;let r=Math.min(e.length,400);for(let t=0;t<r;t++)e[e.length-1-t]*=t/r;return e}var c=e=>440*2**((e-69)/12);function l(e,t,n,c,l=0,u=0,d=1){let f=o(t),p=a(d+Math.round(e)),m=.52+n*.44,h=i/e-(1-m)/m,g=Math.floor(h)+2,_=new Float32Array(g),v=Math.max(2,Math.floor(h*.13)),y=0;for(let e=0;e<Math.floor(h);e++)y+=(p()-y)*n,_[e]=y;for(let e=Math.floor(h)-1;e>=v;e--)_[e]-=_[e-v]*.85;let b=0,x=0,S=h-Math.floor(h);for(let e=0;e<f.length;e++){let t=(b+1)%g,n=_[(b+g-Math.floor(h)+g)%g],r=_[(b+g-Math.floor(h)-1+g*2)%g],i=n*(1-S)+r*S;x+=(i-x)*m;let a=x*c;l&&(a+=l*.02*Math.max(0,Math.abs(a)-.12)*Math.sign(a)),_[b]=e<h?_[b]:a,f[e]=e<h?_[b]:a,b=t}if(u){let e=0;for(let t=0;t<i*.05;t++)e+=(p()-e)*.35,f[t]+=u*(e*.8+.5*Math.sin(r*185*t/i))*Math.exp(-t/(i*.011))}return s(f,.9)}function u(e,t,n,c=0,l=3){let u=o(e),d=a(l);for(let[e,a,o]of n){let n=r*t*e/i,s=d()*3,c=2*Math.cos(n),l=Math.sin(s-n),f=Math.sin(s-2*n),p=Math.exp(-1/(o*i)),m=a;for(let e=0;e<u.length;e++){let t=c*l-f;if(f=l,l=t,u[e]+=t*m,(m*=p)<1e-5)break}}if(c){let e=0;for(let t=0;t<i*.08;t++)e+=(d()-e)*.25,u[t]+=e*c*Math.exp(-t/(i*.014))}let f=Math.floor(i*.0015);for(let e=0;e<f;e++)u[e]*=e/f;return s(u,.9)}function d(e,t,n,c,l,u=5){let d=o(n),f=a(u),p=0,m=0,h=0;for(let n=0;n<d.length;n++){let a=n/i,o=t+(e-t)*Math.exp(-a*26);p+=r*o/i,m+=r*o*1.59/i,h+=(f()-h)*.4,d[n]=(Math.sin(p)+.32*Math.sin(m)*Math.exp(-a*9))*Math.exp(-a/c)+h*l*Math.exp(-a*95)}return s(d,.95)}function f(e,t,n,r,c=9,l=0){let u=o(e),d=a(c),f=0,p=0,m=0;for(let e=0;e<u.length;e++){let a=e/u.length,o=Math.min(.9,2*Math.sin(Math.PI*t(a)/i));f+=o*p;let s=d()-f-p/n;p+=o*s,l&&(m+=(d()-m)*9e-4),u[e]=p*r(a)*(l?1+l*m*26:1)}return s(u,.9)}function p(e,t,n,a=`sin`,c=0){let l=o(e),u=0;for(let e=0;e<l.length;e++){let o=e/l.length;u+=t(o)*(1+c*Math.sin(r*7*e/i))/i;let s=u%1;l[e]=(a===`sin`?Math.sin(r*s):4*Math.abs(s-.5)-1)*n(o)}return s(l,.85)}var m=(...e)=>{let t=Math.max(...e.map(([e,,t=0])=>e.length+Math.floor(t*i))),n=new Float32Array(t);for(let[t,r,a=0]of e){let e=Math.floor(a*i);for(let i=0;i<t.length;i++)n[i+e]+=t[i]*r}return s(n,.92)},h=e=>t=>Math.exp(-t*e)*Math.min(1,t*60),g=e=>t=>Math.min(1,t/e)*Math.min(1,(1-t)/(1-e)),_={kane:()=>u(9,92,[[1,1,5.2],[1.0055,.72,5],[1.62,.34,2.6],[2.02,.62,2.9],[2.03,.4,2.7],[2.74,.36,1.7],[3,.26,1.5],[3.76,.22,1],[4.17,.2,.8],[5.43,.15,.5],[6.8,.12,.32],[8.2,.08,.2]],1.6),kaneS:()=>u(3.2,184,[[1,1,1.7],[1.006,.7,1.6],[2.02,.55,1],[2.74,.36,.6],[3.76,.25,.4],[5.43,.2,.2]],1),don:()=>d(150,64,1,.3,.9),doko:()=>d(225,118,.5,.13,.8,6),ka:()=>m([u(.14,820,[[1,1,.022],[1.9,.7,.016],[3.1,.5,.01]],.7),1]),hyoshi:()=>u(.4,1180,[[1,1,.05],[2.07,.8,.036],[2.9,.5,.026],[4.3,.35,.016]],.5),chappa:()=>u(.7,2900,[[1,1,.12],[1.34,.9,.15],[1.71,.8,.13],[2.19,.8,.1],[2.66,.6,.09],[3.1,.5,.07]],.3),suzu:()=>{let e=o(.7),t=a(21);for(let n=0;n<9;n++){let r=u(.3,3300+(t()+1)*1900,[[1,1,.05],[2.4,.4,.03]],0,30+n),a=Math.floor((n*.035+(t()+1)*.012)*i);for(let t=0;t<r.length&&a+t<e.length;t++)e[a+t]+=r[t]*(1-n*.08)}return s(e,.85)},hit1:()=>m([d(260,92,.22,.06,1.2,11),1],[u(.3,1560,[[1,1,.045],[2.76,.7,.03],[5.4,.4,.014]],.3),.42]),hit2:()=>m([d(230,66,.42,.12,1.4,12),1],[u(.4,1240,[[1,1,.07],[2.76,.8,.045],[5.4,.5,.02]],.5),.46],[f(.16,()=>2600,.8,h(9),13),.4]),hit3:()=>m([d(210,44,.8,.24,1.6,14),1],[u(.6,930,[[1,1,.1],[2.76,.8,.06],[5.4,.6,.03],[8.9,.3,.015]],.7),.5],[f(.36,e=>3200-2400*e,.7,h(7),15),.62]),clash:()=>m([u(.8,1900,[[1,1,.16],[1.5,.7,.14],[2.76,.8,.09],[5.4,.5,.04]],.6),1],[d(300,110,.18,.05,1,16),.7]),guard:()=>u(.9,1400,[[1,1,.24],[2,.7,.2],[3.01,.6,.15],[4.7,.4,.09]],.5),crack:()=>{let e=o(.3),t=a(41);for(let n=0;n<7;n++){let r=Math.floor(Math.abs(t())*.14*i),a=1-n*.1;for(let n=0;n<260;n++)e[r+n]+=t()*a*Math.exp(-n/34)}return m([s(e,.9),1],[u(.2,2700,[[1,1,.02],[1.8,.7,.016]]),.4])},mend:()=>m([u(1,1174,[[1,1,.24],[2,.4,.14],[3,.2,.08]]),.8],[u(1,1760,[[1,1,.24],[2,.3,.12]]),.6,.07],[u(1,2349,[[1,1,.26]]),.42,.14]),eat:()=>m([p(.1,e=>260+520*e*e,g(.35)),1],[f(.05,()=>900,1.4,h(5),17),.4]),bag:()=>m([u(1,1318,[[1,1,.2],[2,.4,.1]]),.8],[u(1,1760,[[1,1,.2],[2,.4,.1]]),.8,.08],[u(1.2,2637,[[1,1,.3],[2,.3,.12]]),.8,.16]),omiki:()=>m([p(.16,e=>310+460*e,g(.3)),.85],[d(210,96,.28,.09,.8,33),.8,.06],[u(.5,1174,[[1,1,.14],[2,.4,.08]]),.65,.1]),koma:()=>m([p(.42,e=>240+620*e**.7,g(.22),`tri`,.04),.85],[f(.32,e=>900+1800*e,1.8,g(.3),34),.55]),soba:()=>m([f(.18,e=>1200+2e3*e,1.6,g(.35),35),.7],[p(.24,e=>520+780*e*e,g(.25)),.85,.05]),kyo:()=>m([u(.45,520,[[1,1,.09],[1.47,.7,.06]],.5),.9],[p(.34,e=>420-210*e,h(3.5),`tri`),.8,.09]),hanabi:()=>m([d(165,42,.9,.28,1.7,36),1],[f(.65,e=>3800-2600*e,.65,h(4.5),37,.8),.78,.03],[u(.7,2600,[[1,.8,.12],[1.41,.7,.14],[1.92,.6,.12],[2.6,.45,.09]],.2,38),.42,.12]),dash:()=>f(.24,e=>500+1900*Math.sin(e*2.4),1.1,g(.25),18),wind:()=>f(1.5,e=>500+500*Math.sin(e*9),1.3,g(.2),19,.6),fall:()=>p(.95,e=>1500*(1-e)**1.5+230,e=>Math.min(1,e*14)*(1-e)**.7,`sin`,.018),teeter:()=>m([p(.09,e=>520+260*e,g(.3),`tri`),.8],[p(.09,e=>430+260*e,g(.3),`tri`),.8,.13],[p(.09,e=>520+260*e,g(.3),`tri`),.8,.26]),jump:()=>p(.22,e=>240+620*e,g(.2)),thud:()=>d(170,48,.6,.17,1.3,20),poof:()=>f(.32,e=>1200-700*e,.7,h(6),22),roar:()=>{let e=f(.75,e=>520-220*e,1.6,g(.16),23,1),t=new Float32Array(e.length),n=0;for(let r=0;r<e.length;r++){let a=r/e.length;n+=(92-30*a+14*Math.sin(a*30))/i,t[r]=e[r]*.55+((n%1*2-1)*.6+e[r]*.4)*g(.16)(a)*.55}return s(t,.9)},sleep:()=>m([u(1.1,587,[[1,1,.34],[2,.3,.16]]),1],[u(1.1,493.9,[[1,1,.34],[2,.3,.16]]),.9,.2],[u(1.4,392,[[1,1,.5],[2,.3,.2]]),.9,.4]),zap:()=>p(.3,e=>900+500*Math.sin(e*40),h(4),`tri`),splat:()=>m([f(.24,e=>700-400*e,1.8,h(8),24),1],[p(.13,e=>320-190*e,h(5)),.7]),stone:()=>u(.5,320,[[1,1,.07],[1.6,.8,.05],[2.4,.6,.035],[4.2,.4,.02]],1.2),rumble:()=>f(1.1,e=>150-60*e,.8,h(3.2),25,1),shake:()=>f(.5,()=>340,1,g(.4),26,1),stamp:()=>m([d(140,58,.36,.09,1.7,27),1],[f(.09,()=>1700,.7,h(9),28),.8]),wah:()=>m([f(2.6,e=>760+180*Math.sin(e*5),1,g(.2),29,.8),1],[f(2.6,e=>1250+200*Math.sin(e*7),1.4,g(.25),31,.8),.7]),tap:()=>u(.12,1500,[[1,1,.02],[2.1,.5,.012]],.3),go:()=>m([d(190,74,.5,.15,1.2,32),1],[u(.4,1180,[[1,1,.05],[2.07,.8,.036]],.5),.5]),ready:()=>m([u(.6,1568,[[1,1,.15],[2,.4,.08]]),.8],[u(.6,2093,[[1,1,.18],[2,.3,.08]]),.8,.07])};function v(e,t){let n=o(t),c=a(77),l=0,u=0,d=0;for(let t=0;t<n.length;t++){let a=t/i,o=t/n.length,s=e*(1+Math.min(1,Math.max(0,(a-.16)*5))*.011*Math.sin(r*5.6*a)-.03*Math.exp(-a*40));l+=s/i;let f=2*Math.sin(Math.PI*Math.min(9e3,s*2)/i);u+=f*d;let p=c()-u-d*.4;d+=f*p;let m=Math.sin(r*l)+.24*Math.sin(r*2*l)+.09*Math.sin(r*3*l);n[t]=(m*.8+d*(.05+.35*Math.exp(-a*34)))*Math.min(1,a*38)*Math.min(1,(1-o)*7)}return s(n,.8)}var y={kane:.95,kaneS:.5,don:.75,doko:.6,ka:.4,hyoshi:.7,chappa:.25,suzu:.3,hit1:.42,hit2:.62,hit3:.85,clash:.55,guard:.5,crack:.34,mend:.4,eat:.42,bag:.45,omiki:.46,koma:.46,soba:.42,kyo:.52,hanabi:.82,dash:.3,wind:.42,fall:.3,teeter:.32,jump:.34,thud:.75,poof:.4,roar:.72,sleep:.4,zap:.25,splat:.5,stone:.55,rumble:.6,shake:.3,stamp:.8,wah:.5,tap:.4,go:.7,ready:.34},b=.2,x=(e,t)=>{let n=c(t),r=Math.max(0,Math.min(1,(t-62)/24));return e===`koto`?l(n,2.1,.5+.48*r,.9968+.0018*r,0,.1):e===`sha`?l(n,.85,.82+.18*r,.988+.004*r,1,.75,2):l(n,1.3,.3,.995,0,.3,4)},S=class{c=null;out=null;sfx=null;bgm=null;rev=null;buf=new Map;jobs=[];now=null;want=null;last=new Map;live=0;heat=0;mute=!1;constructor(){let e=new Set([`s:tap`,`s:go`,`s:stamp`,`s:hyoshi`,`s:kane`,`s:suzu`]);for(let n of[`title`,`battle`])this.list(t[n]).forEach(t=>e.add(t));for(let t of Object.keys(_))e.add(`s:${t}`);for(let n of[`final`,`dawn`])this.list(t[n]).forEach(t=>e.add(t));this.jobs=[...e];let n=()=>{let e=this.jobs.shift();e&&(this.get(e),setTimeout(n,12))};setTimeout(n,400),setInterval(()=>this.tick(),50),document.addEventListener(`visibilitychange`,()=>{this.c&&(document.hidden?this.c.suspend():this.c.resume())})}list(e){let t=new Set;for(let r of e.tracks)for(let i of r.bars)for(let[,a,o]of n(i))t.add(this.key(e,r.inst,a,o));return[...t]}key(e,t,n,r){return t===`fue`?`f:${n+e.key}:${(r*15/e.bpm).toFixed(3)}`:`${t}:${n+e.key}`}get(e){let t=this.buf.get(e);if(t)return t;let[n,r,a]=e.split(`:`),o=n===`s`?_[r]():n===`f`?v(c(Number(r)),Number(a)+.03):s(x(n,Number(r)),.9);return(t=new AudioBuffer({length:o.length,sampleRate:i,numberOfChannels:1})).copyToChannel(o,0),this.buf.set(e,t),t}unlock(){if(this.c){this.c.state!==`running`&&!document.hidden&&this.c.resume();return}let e;try{e=new AudioContext({latencyHint:`interactive`})}catch{return}this.c=e;let t=e.createDynamicsCompressor();t.threshold.value=-9,t.ratio.value=6,t.knee.value=8,t.attack.value=.003,t.release.value=.16,this.out=e.createGain(),this.out.gain.value=this.mute?0:.85,this.out.connect(t).connect(e.destination),this.sfx=e.createGain(),this.sfx.gain.value=.9,this.sfx.connect(this.out),this.bgm=e.createGain(),this.bgm.gain.value=.5,this.bgm.connect(this.out);let n=Math.floor(e.sampleRate*1.7),r=e.createBuffer(2,n,e.sampleRate);for(let e=0;e<2;e++){let t=r.getChannelData(e),i=0;for(let e=0;e<n;e++){let r=e/n;i+=(Math.random()*2-1-i)*(.5-.38*r),t[e]=i*(1-r)**3.2*(e<700?e/700:1)}}this.rev=e.createConvolver(),this.rev.buffer=r;let i=e.createGain();if(i.gain.value=.55,this.rev.connect(i).connect(this.out),e.resume(),this.want){let e=this.want;this.want=null,this.music(e)}}setMute(e){this.mute=e,this.out&&this.c&&this.out.gain.setTargetAtTime(e?0:.85,this.c.currentTime,.03)}play(e,t={}){let n=this.c;if(!n||n.state!==`running`||this.mute)return;let r=(t.v??1)*(y[e]??.5);if(r<.012)return;let i=n.currentTime+(t.at??0),a=this.last.get(e)??-1;i-a<(t.gap??.035)&&i>=a||this.live>26&&r<.3||(this.last.set(e,i),this.voice(this.get(`s:${e}`),this.sfx,i,r,t.pan??0,t.rate??1,t.wet??0))}voice(e,t,n,r,i,a,o){let s=this.c,c=s.createBufferSource(),l=s.createGain();c.buffer=e,c.playbackRate.value=a,l.gain.value=r,c.connect(l);let u=l;if(i){let e=s.createStereoPanner();e.pan.value=Math.max(-1,Math.min(1,i)),l.connect(e),u=e}u.connect(t);let d=null;o&&(d=s.createGain(),d.gain.value=o,u.connect(d),d.connect(this.rev)),this.live++,c.onended=()=>{this.live--,c.disconnect(),l.disconnect(),u!==l&&u.disconnect(),d?.disconnect()},c.start(n)}music(e,r=.5){if(!this.c){this.want=e;return}if(this.now?.name===e)return;let i=this.c,a=i.currentTime;if(this.now){let e=this.now.gain;e.gain.setTargetAtTime(0,a,r/3),setTimeout(()=>e.disconnect(),r*1e3+2500),this.now=null}if(!e)return;let o=t[e],s=i.createGain();s.connect(this.bgm);let c=o.tracks.map(e=>e.bars.map(e=>{let t=new Map;for(let[r,i,a]of n(e))t.set(r,[...t.get(r)??[],[i,a]]);return t}));this.now={song:o,name:e,gain:s,t0:a+.12,step:0,notes:c}}level(e){this.heat=e}duck(e=.45,t=1.6){if(!this.c||!this.bgm)return;let n=this.bgm.gain,r=this.c.currentTime;n.cancelScheduledValues(r),n.setTargetAtTime(.5*e,r,.05),n.setTargetAtTime(.5,r+t*.4,t*.35)}tick(){let e=this.c,t=this.now;if(!e||!t||e.state!==`running`)return;let n=15/t.song.bpm;for(;t.t0+(t.step+1)*n<e.currentTime;)t.step++;for(;t.t0+t.step*n<e.currentTime+b;t.step++)this.mute||this.beat(t,t.step,Math.max(e.currentTime,t.t0+t.step*n+(t.step%2?t.song.swing*n:0)))}beat(e,t,n){let r=t%16,i=Math.floor(t/16),a=e=>1+(Math.random()-.5)*e;for(let t of e.song.drums)(t.min??0)<=this.heat&&t.bars[i%t.bars.length][r]===`x`&&this.voice(this.get(`s:${t.inst}`),e.gain,n,t.vol*a(.24)*(r%8==0?1.12:.92),t.inst===`ka`?.25:t.inst===`doko`?-.2:0,a(.02),.08);e.song.tracks.forEach((t,o)=>{if(!((t.min??0)>this.heat))for(let[s,c]of e.notes[o][i%t.bars.length].get(r)??[])this.voice(this.get(this.key(e.song,t.inst,s,c)),e.gain,n+Math.random()*.006,t.vol*a(.16),t.pan??0,1,t.inst===`bass`?0:t.inst===`fue`?.4:t.inst===`koto`?.3:.12)})}},C=(e,t,n,r,i,a,o,s,c,l,u)=>({id:e,name:t,seal:n,r:r[0],m:r[1],v:r[2],p:r[3],g:i,sp:a,spName:o,spDesc:s,cd:c,ai:l,pr:u}),w=[`nezumi`,`ushi`,`tora`,`usagi`,`tatsu`,`hebi`,`uma`,`hitsuji`,`saru`,`tori`,`inu`,`inoshishi`],T=[`子`,`丑`,`寅`,`卯`,`辰`,`巳`,`午`,`未`,`申`,`酉`,`戌`,`亥`],E=[C(`nezumi`,`ねずみ`,`子`,[.4,.72,5.5,.97],1.34,`ride`,`背のり`,`大きい相手の背中に乗り、飛びおりざまに蹴とばす`,1.18,[.5,.7,.6],`前回の一位です。やり方は聞かないでください。`),C(`ushi`,`うし`,`丑`,[.6,1.7,4,1.06],.79,`ram`,`モーれつ`,`止まらない体当たり。3匹までまとめて押す`,1.02,[.5,.5,.5],`前回は背中にだれか乗っていました。今回は気をつけます。`),C(`tora`,`とら`,`寅`,[.55,1.35,4.8,1.12],.89,`roar`,`大声`,`前にいる相手を、声でふきとばす`,1.02,[.9,.4,.4],`屏風から出てきました。`),C(`usagi`,`うさぎ`,`卯`,[.44,.82,5.3,.98],1.27,`leap`,`月までジャンプ`,`高く跳んで、着地でまわりをはじく`,1.35,[.5,.7,.5],`かめには負けましたが、十二支では四位でした。`),C(`tatsu`,`たつ`,`辰`,[.58,1.3,4.5,1.08],1.01,`wind`,`神風`,`前へ風を吹きつづけて、押しながす`,1.02,[.7,.4,.4],`実在しないのに選ばれた。それが実力の証明です。`),C(`hebi`,`へび`,`巳`,[.5,1,4.7,1.11],1.23,`stare`,`にらみ`,`前の3匹をかたまらせる。カエルにはよく効く`,1.32,[.5,.6,.4],`手も足も出ません。それで六位です。`),C(`uma`,`うま`,`午`,[.56,1.35,5.5,1],.83,`kick`,`あと蹴り`,`うしろの相手を思いきり蹴とばす`,1.09,[.6,.5,.5],`足はいちばん速いのに、七位でした。`),C(`hitsuji`,`ひつじ`,`未`,[.54,1.15,4.3,.95],.84,`sleep`,`ひつじが一匹`,`まわりの相手を、数えさせて眠らせる`,.95,[.3,.7,.6],`数えられるのは得意です。`),C(`saru`,`さる`,`申`,[.48,.95,5.1,1.11],1.39,`shot`,`柿なげ`,`柿を3つ投げる`,1.4,[.55,.6,.6],`いぬとは席をはなしてください。`),C(`tori`,`とり`,`酉`,[.45,.8,4.9,.96],1.18,`fly`,`はばたき`,`少しだけ飛べる。落ちそうなときに便利`,1.08,[.4,.6,.6],`志望動機は……三歩あるいたら忘れました。`),C(`inu`,`いぬ`,`戌`,[.5,1.05,5,1.06],1.35,`treasure`,`ここほれワンワン`,`地面からもちを掘りだす`,1.35,[.5,.5,.9],`待てと言われれば、十二年でも待ちます。`),C(`inoshishi`,`いのしし`,`亥`,[.56,1.5,4.6,1.25],1.58,`boar`,`猪突猛進`,`まっすぐ長く突っこむ。曲がれない`,1.4,[1,.15,.4],`まっすぐ来たら通りすぎて、最後になりました。`),C(`neko`,`ねこ`,`猫`,[.46,.9,5.3,1.11],1.38,`clap`,`ねこだまし`,`目の前で手をたたいて、相手をひるませる`,1.4,[.5,.6,.5],`ねずみに日づけをだまされました。この日をずっと待っていました。`),C(`kitsune`,`きつね`,`狐`,[.46,.92,5.2,1],.98,`decoy`,`分け身`,`にせものを2匹出して、まぎれる`,1.02,[.5,.6,.5],`こんな顔ですが、今回はだましていません。`),C(`tanuki`,`たぬき`,`狸`,[.52,1.15,4.5,.96],.76,`statue`,`地蔵に化ける`,`石になって何も受けつけない。解けるときにはじく`,.91,[.3,.6,.7],`当選するまで、いぬに化けていようと思います。`),C(`kuma`,`くま`,`熊`,[.6,1.7,4.2,1.04],.58,`toss`,`投げわざ`,`つかんで、向いているほうへ投げる`,.83,[.8,.4,.6],`冬眠を一年のばして来ました。`),C(`panda`,`パンダ`,`笹`,[.58,1.55,4.1,.97],.68,`roll`,`でんぐり返し`,`転がりまわって、ふれた相手をはじく`,.94,[.3,.4,.8],`白黒はっきりつけに来ました。`),C(`zou`,`ぞう`,`象`,[.66,2,3.8,.93],.55,`quake`,`四股`,`足をふみならして、まわりをはじく`,.7,[.5,.5,.6],`タイの北のほうでは、もう十二支です。`),C(`kirin`,`キリン`,`首`,[.54,1.3,4.7,.97],.75,`spin`,`首ぶんまわし`,`長い首をひとまわしして、なぎはらう`,.97,[.5,.6,.4],`首を長くして待っていました。`),C(`raion`,`ライオン`,`獅`,[.56,1.4,4.7,1.09],.81,`roar`,`王さまの声`,`前にいる相手を、声でふきとばす`,.98,[.8,.4,.4],`百獣の王です。十二支のほうは落ちました。`),C(`kaba`,`カバ`,`口`,[.64,1.85,3.9,.97],.56,`toss`,`まるのみ`,`ぱくっとくわえて、ぺっと飛ばす`,.7,[.6,.4,.8],`口の大きさだけでも、見てもらえませんか。`),C(`sai`,`サイ`,`角`,[.62,1.8,4.1,1.1],.75,`ram`,`つの突進`,`止まらない体当たり。3匹までまとめて押す`,.95,[.8,.3,.3],`サイ選挙と聞いて来ました。`),C(`gorira`,`ゴリラ`,`胸`,[.6,1.7,4.3,1.05],.59,`drum`,`ドラミング`,`胸をたたくたびに、まわりがひるむ。しばらく力が増す`,.83,[.7,.4,.5],`学名はゴリラ・ゴリラ・ゴリラ。三票ぶんください。`),C(`kangaruu`,`カンガルー`,`跳`,[.52,1.15,5,1.09],1.1,`leap`,`とびげり`,`高く跳んで、着地でまわりをはじく`,1.2,[.8,.5,.4],`ポケットにもう一匹います。定員はだいじょうぶですか。`),C(`koara`,`コアラ`,`眠`,[.46,.9,4.4,.92],.91,`hug`,`しがみつき`,`相手に抱きついて動きをにぶらせ、最後に蹴る`,1.03,[.3,.6,.6],`一日二十時間寝ます。残りの四時間でがんばります。`),C(`namakemono`,`ナマケモノ`,`怠`,[.52,1.1,3.4,.97],.88,`hang`,`ぶらさがり`,`落ちても、一度だけふちにつかまって戻る（自動）`,1.06,[.15,.4,.3],`みんなが何もしない年が、あってもいいと思います。`),C(`kapibara`,`カピバラ`,`湯`,[.54,1.3,4.3,.94],.61,`calm`,`ゆず湯`,`まわりがなごんで、体当たりする気をなくす`,.84,[.15,.6,.7],`争いはにがてです。お風呂がわいています。`),C(`arupaka`,`アルパカ`,`毛`,[.5,1.05,4.7,1.11],1.6,`shot`,`つば`,`大きなつばを飛ばす`,1.5,[.5,.5,.5],`ひつじさんの枠が空くと聞きました。`),C(`pengin`,`ペンギン`,`氷`,[.47,1,4.5,1.17],1.6,`belly`,`腹すべり`,`腹ですべって突っこみ、通ったあとが凍る`,1.5,[.5,.6,.5],`とりの枠は、飛べなくてもいいんですよね。`),C(`fukurou`,`ふくろう`,`福`,[.47,.92,4.8,1.01],1.1,`fly`,`しのび羽`,`音もなく飛んで、上から着地する`,1.09,[.6,.6,.4],`夜の試合と聞いて来ました。`),C(`tsuru`,`つる`,`鶴`,[.46,.85,4.9,.93],.95,`counter`,`おんがえし`,`受けた体当たりを、倍にして返す`,1.08,[.3,.7,.4],`千年生きるので、十二年に一度なら楽なほうです。`),C(`hashibirokou`,`ハシビロコウ`,`静`,[.5,1.15,4,1.02],.81,`still`,`動かない`,`動かない。ぶつかってきた相手がひるむ`,.98,[.1,.5,.2],`…………。`),C(`shika`,`しか`,`鹿`,[.5,1.05,5.2,1],.94,`bow`,`おじぎ`,`おじぎをすると、前の相手もつられておじぎする`,1.08,[.4,.6,.6],`せんべいをくれる神様に、ついていきます。`),C(`kame`,`かめ`,`亀`,[.54,1.6,3.4,.96],.62,`shell`,`こうら`,`こうらにこもって、ぶつかった相手をはね返す`,.97,[.3,.5,.4],`前回の競争にも出ています。まだ着いていないだけです。`),C(`kaeru`,`カエル`,`蛙`,[.46,.88,4.7,.97],1.18,`leap`,`ゲコくじょう`,`2回つづけて跳んで、着地でまわりをはじく`,1.22,[.5,.6,.5],`下から上へ。ゲコくじょうです。`),C(`wani`,`ワニ`,`鰐`,[.6,1.5,4.2,1.08],.72,`spin`,`デスロール`,`体ごと回転して、なぎはらう`,.95,[.8,.4,.5],`うさぎに背中をふまれたことがあります。`),C(`kamereon`,`カメレオン`,`変`,[.47,.92,4.5,1.1],1.51,`tongue`,`べろつり`,`舌でつかまえて、うしろへ放りなげる`,1.41,[.6,.6,.4],`じつは前回もいました。だれも気づいてくれなくて。`),C(`harinezumi`,`ハリネズミ`,`針`,[.45,.9,4.6,.97],.88,`shell`,`とげだるま`,`丸まって、ふれた相手をはね返す`,1.06,[.3,.7,.5],`ねずみではありません。いっしょにしないでください。`),C(`arumajiro`,`アルマジロ`,`鎧`,[.49,1.15,4.5,1.01],1,`roll`,`ころころ`,`転がりまわって、ふれた相手をはじく`,1.15,[.5,.5,.4],`面接は、丸まったままでもいいですか。`),C(`mogura`,`もぐら`,`土`,[.46,.95,4.3,1.05],1.46,`dig`,`下から失礼`,`地面にもぐって、相手の真下から飛びだす`,1.25,[.6,.5,.5],`下から来ました。まぶしいです。`),C(`risu`,`りす`,`栗`,[.4,.75,5.4,.99],1.46,`shot`,`どんぐり乱れうち`,`どんぐりを5つ飛ばす`,1.3,[.5,.6,.9],`推薦状をどこかに埋めました。いま探しています。`),C(`sukanku`,`スカンク`,`臭`,[.46,.9,4.7,.99],1,`gas`,`ひみつのにおい`,`におう雲を残して、近よれなくする`,1.03,[.4,.6,.5],`面接官が全員帰ってしまいました。`),C(`rakko`,`ラッコ`,`貝`,[.5,1.1,4.5,.99],.91,`shot`,`貝なげ`,`はね返る貝がらを3枚投げる`,1.03,[.4,.6,.6],`手をつないで寝ます。年越しも安心です。`),C(`buta`,`ぶた`,`豚`,[.56,1.45,4.3,.98],.75,`slime`,`どろんこ`,`まわりをどろだらけにして、すべらせる`,1.01,[.4,.5,1],`海外ではわたしが十二支です。いのししは日本だけです。`),C(`fugu`,`ふぐ`,`当`,[.46,.95,4.2,1.01],1.09,`puff`,`ふくれる`,`大きくふくらんで、ふれた相手をはじく`,1.08,[.4,.6,.5],`よく当たると評判です。`),C(`tako`,`タコ`,`八`,[.53,1.2,4.4,1.08],1.35,`tentacle`,`八本足`,`まわりを引きよせてから、まとめて放りだす`,1.22,[.6,.5,.5],`足なら八本あります。腕かもしれません。`),C(`kabuto`,`カブトムシ`,`兜`,[.52,1.25,4.3,1.15],1.12,`toss`,`すくい投げ`,`つのですくって、向いているほうへ投げる`,1.12,[.8,.3,.6],`すもうと聞いて、冬ですが来ました。`),C(`katatsumuri`,`カタツムリ`,`渦`,[.54,1.6,3.2,.96],.62,`slime`,`ぬめぬめ`,`まわりをぬるぬるにして、すべらせる`,.97,[.2,.5,.4],`家ごと来ました。それくらい本気です。`)],D=Object.fromEntries(E.map(e=>[e.id,e])),O=[`neko`,`usagi`,`zou`,`pengin`,`kame`,`kitsune`,`inoshishi`,`kapibara`],k=1/60,A={accel:26,stopDecel:20,dashT:.27,dashV:13,dashRec:.24,meterT:.85,minPow:.38,kb:10.4,slide:13,brace:1.45,iceSlide:5,massExp:.28,massFinal:.12,crit:1.35,backCrit:1.18,chain:.78,clash:.72,crack0:.5,crackK:.007,crackMax:120,crackHit:.6,crackSoft:.3,mend:10,windSlow:.5,windFast:.2,holdMin:.75,holdVar:1.8,gap:1.2,chase:.3,crowd:.09,apart:2.1,push:2.5,doze:.2,heat0:.4,heat1:1,heatF:1.6,heatT:90,fallV:9,teeterT:.55,chainMin:5.6,blast:.76,mochiMass:.1,mochiSize:.032,mochiMax:12,mochiSlow:.012,mochiKeep:18,mochiEvery:.55,giftEvery:7.5,giftCap:4,omikiT:6.5,komaT:4.5,sobaT:7.5,hanabiR:4.4,hanabiKb:15.5,gaugeT:38,gaugeHit:.07,gaugeMochi:.05,gaugeKo:.25,koMemory:3.5,helpG:.9,helpCrack:.5,helpStun:.4,helpAim:.7,helpCone:.1,helpCalm:12,skill0:.18,skillK:.052,warnT:3,warnFinalT:2.3,stopT:1.1,ceremonyT:5.4,gravity:22},j=[[14,.85],[27,.71],[39,.59],[51,.48],[62,.39],[73,.31],[84,.24],[94,.18],[104,.13],[113,.09],[121,.055],[128,.03]],ee=[[6,48],[13,37],[20,27],[27,19],[34,12],[41,7],[48,4],[54,2],[59,1],[64,0]],M=class{s;constructor(e){this.s=e>>>0||1}next(){this.s=this.s+0x6d2b79f5>>>0;let e=this.s;return e=Math.imul(e^e>>>15,e|1),(((e^=e+Math.imul(e^e>>>7,e|61))^e>>>14)>>>0)/4294967296}range(e,t){return e+(t-e)*this.next()}int(e){return Math.floor(this.next()*e)}pick(e){return e[this.int(e.length)]}shuffle(e){for(let t=e.length-1;t>0;t--){let n=this.int(t+1);[e[t],e[n]]=[e[n],e[t]]}return e}},N=1.02,te=Math.sqrt(3),ne=[`maru`,`ume`,`hyotan`,`ougi`,`mikazuki`],re={maru:(e,t)=>Math.hypot(e,t)<15.1,ume:(e,t)=>{if(Math.hypot(e,t)<8.2)return!0;for(let n=0;n<5;n++){let r=n/5*Math.PI*2-Math.PI/2;if(Math.hypot(e-Math.cos(r)*9.6,t-Math.sin(r)*9.6)<6.1)return!0}return!1},hyotan:(e,t)=>Math.hypot(e,t-8.2)<11.5||Math.hypot(e,t+9.4)<9.3,ougi:(e,t)=>{let n=Math.hypot(e,t-15),r=Math.atan2(e,-(t-15));return n<28&&n>7&&Math.abs(r)<.93},mikazuki:(e,t)=>Math.hypot(e,t)<17&&Math.hypot(e,t+11.5)>9.5},ie={maru:[0,0,5],ume:[0,0,4],hyotan:[0,7,3],ougi:[0,-4,4],mikazuki:[0,5,3]},ae=class{tiles=[];map=new Map;shape;cx=0;cz=0;order=[];solid=0;start=0;constructor(e,t,n=0){this.shape=e;for(let t=-14;t<=14;t++)for(let r=-28;r<=28;r++){let i=N*te*(r+t/2),a=N*1.5*t;if(n?(Math.abs(r)+Math.abs(t)+Math.abs(r+t))/2>n:!re[e](i,a))continue;let o={i:this.tiles.length,q:r,r:t,x:i,z:a,s:0,t:0,edge:0,slip:0,slipBy:-1,ice:!1,nb:[]};this.tiles.push(o),this.map.set(se(r,t),o)}for(let e of this.tiles)for(let[t,n]of ce){let r=this.map.get(se(e.q+t,e.r+n));r&&e.nb.push(r.i)}if(!n){let n=ie[e],r=t.range(0,Math.PI*2),i=Math.sqrt(t.next())*n[2];this.cx=n[0]+Math.cos(r)*i,this.cz=n[1]+Math.sin(r)*i}this.solid=this.start=this.tiles.length;let r=new Map(this.tiles.map(e=>[e,Math.hypot(e.x-this.cx,e.z-this.cz)+t.range(0,n?.5:2.2)]));this.order=[...this.tiles].sort((e,t)=>r.get(t)-r.get(e)),this.refresh()}at(e,t){let n=t/(N*1.5),r=e/(N*te)-n/2,i=-r-n,a=Math.round(r),o=Math.round(n),s=Math.round(i),c=Math.abs(a-r),l=Math.abs(o-n),u=Math.abs(s-i);return c>l&&c>u?a=-o-s:l>u&&(o=-a-s),this.map.get(se(a,o))}ok(e,t){let n=this.at(e,t);return!!n&&n.s<2}crumble(e,t,n){let r=[],i=this.tiles.reduce((e,t)=>e+ +(t.s===0),0);for(let a of this.order){if(i<=e)break;a.s===0&&(a.s=1,a.t=t+n.range(0,.5),r.push(a),i--)}let a=[...this.order].reverse().find(e=>e.s===0);if(a){let e=new Set([a.i]),i=[a.i];for(;i.length;)for(let t of this.tiles[i.pop()].nb)!e.has(t)&&this.tiles[t].s===0&&(e.add(t),i.push(t));for(let i of this.tiles)i.s===0&&!e.has(i.i)&&(i.s=1,i.t=t+n.range(0,.5),r.push(i))}return this.refresh(),r}step(e){let t=oe;for(let n of this.tiles)n.slip>0&&(n.slip-=e),n.s===1?(n.t-=e,n.t<=0&&(n.s=2,n.t=0,t===oe&&(t=[]),t.push(n))):n.s===2&&(n.t+=e,n.t>2.4&&(n.s=3));return t.length&&this.refresh(),t}refresh(){let e=[];this.solid=0;for(let t of this.tiles){if(t.s<2&&this.solid++,t.s!==0){t.edge=-1;continue}let n=t.nb.length<6;if(!n){for(let e of t.nb)if(this.tiles[e].s!==0){n=!0;break}}t.edge=n?0:99,n&&e.push(t)}for(let t=0;t<e.length;t++)for(let n of e[t].nb){let r=this.tiles[n];r.s===0&&r.edge>e[t].edge+1&&(r.edge=e[t].edge+1,e.push(r))}}edgeAt(e,t){return this.at(e,t)?.edge??-1}inward(e,t){let n,r=1/0,i=this.at(e,t)?.edge??-1;for(let a of this.tiles){if(a.s!==0)continue;let o=Math.hypot(a.x-e,a.z-t);if(o>14&&n)continue;let s=o-Math.min(a.edge,i<0?1:i+2)*2.4+Math.hypot(a.x-this.cx,a.z-this.cz)*.05;s<r&&(r=s,n=a)}if(!n)return[0,0];let a=n.x-e,o=n.z-t,s=Math.hypot(a,o);return s<.05?[0,0]:[a/s,o/s]}toVoid(e,t,n,r,i){for(let a=.4;a<i;a+=.55){let i=this.at(e+n*a,t+r*a);if(!i||i.s!==0)return a}return i}randomSafe(e,t=1){let n=this.tiles.filter(e=>e.s===0&&e.edge>=t);return n.length?e.pick(n):this.tiles.find(e=>e.s===0)}},oe=[],se=(e,t)=>(e+64)*256+(t+64),ce=[[1,0],[-1,0],[0,1],[0,-1],[1,-1],[-1,1]],le=[`run`,`dash`,`hit`,`teeter`,`stun`,`sleep`,`sp`,`held`,`fall`,`out`],ue=[`mochi`,`bag`,`omamori`,`omiki`,`koma`,`omikuji`,`hanabi`,`soba`],de=`ride.ram.roar.leap.wind.stare.kick.sleep.shot.fly.treasure.boar.clap.decoy.statue.toss.roll.quake.spin.hug.hang.calm.belly.counter.still.shell.tongue.dig.gas.puff.tentacle.slime.drum.bow`.split(`.`);new Map(le.map((e,t)=>[e,t])),new Map(ue.map((e,t)=>[e,t])),new Map(de.map((e,t)=>[e,t]));function fe(e,t){let n=e.phase;(t.phase===`ceremony`||t.phase===`final`||t.phase===`end`)&&n!==`ceremony`&&n!==`final`&&n!==`end`&&(e.stage=new ae(`maru`,new M(1),4)),e.tick=t.tick,e.time=t.time,e.phase=t.phase,e.pt=t.pt,e.alive=t.alive,e.bell=t.bell,e.seats=t.seats,e.ranking=t.ranking;let r=new Set,i=t.phase===`ceremony`&&n!==`ceremony`;for(let n of t.u){let t=e.units[n[0]];if(!t)continue;r.add(t.i),i||Math.hypot(n[1]-t.x,n[3]-t.z)>4.5?(t.px=n[1],t.py=n[2],t.pz=n[3]):(t.px=t.x,t.py=t.y,t.pz=t.z),t.x=n[1],t.y=n[2],t.z=n[3],t.vx=n[4],t.vz=n[5],t.face=n[6],t.st=le[n[7]]??`run`,t.r=n[8],t.crack=n[9],t.peak=n[10],t.mochi=n[11],t.ko=n[12],t.gauge=n[13],t.meter=n[14],t.rank=n[15],t.aim=n[16],t.outT=n[18];let a=n[17];t.alive=!!(a&1),t.ghost=!!(a&2),t.power=a&4?1:0,t.shield=a&8?1:0,t.koma=a&16?1:0,t.haste=a&32?1:0,t.dizzy=a&64?1:0,t.calm=a&128?1:0,t.slow=a&256?1:0,t.grace=a&512?1:0,t.guard=a&1024?{kind:`still`,kb:0,stun:0}:null,t.human=!!(a&2048),t.alive&&(t.safeX=t.x,t.safeZ=t.z),t.sp=n[19]>=0?{kind:de[n[19]],t:n[20],dur:n[21],who:n[22],n:n[23],dx:n[24],dz:n[25],tx:t.x,tz:t.z,sx:t.x,sz:t.z,done:new Set}:null}for(let t of e.units)r.has(t.i)||(t.alive=!1,t.st=`out`,t.sp=null,t.guard=null);e.mochi=t.m.map(([e,t,n,r,i,a])=>({id:e,kind:ue[t]??`mochi`,x:n,y:r,z:i,vx:0,vz:0,vy:0,t:a})),e.shots=t.sh.map(([e,t,n,r,i])=>({id:e,kind:t,x:n,y:r,z:i,vx:0,vz:0,r:.3,kb:0,by:-1,t:1,bounce:0,hit:new Set})),e.clouds=t.cl.map(([e,t,n,r,i,a,o,s])=>({id:e,kind:t?`calm`:`gas`,x:n,z:r,r:i,t:a,dur:o,by:s})),e.decoys=t.dc.map(([e,t,n,r,i,a,o])=>({id:e,a:D[t]??D.kitsune,x:n,z:r,dx:i,dz:a,t:1,by:o}));for(let t of e.stage.tiles)t.s=0,t.t=0,t.slip=0,t.ice=!1;for(let[n,r,i,a,o]of t.tl){let t=e.stage.tiles[n];t&&(t.s=r,t.t=i,t.slip=a,t.ice=!!o)}let a=0;for(let t of e.stage.tiles)t.s<2&&a++;e.stage.solid=a}function pe(e){return[...typeof e==`string`?e.replace(/[\r\n\t\u0000-\u001f\u007f]/g,``).trim():``].slice(0,8).join(``)}function me(e){return typeof e==`string`?e.toUpperCase().replace(/[^0-9A-Z]/g,``).slice(0,8):``}var he=Math.PI*2,ge=e=>{let t=Math.hypot(e.ix,e.iz);return t>.1?[e.ix/t,e.iz/t]:[Math.sin(e.face),Math.cos(e.face)]};function P(e,t){let[n,r]=ge(e);return e.face=Math.atan2(n,r),e.sp={kind:e.a.sp,t:0,dur:t,n:0,dx:n,dz:r,who:-1,tx:e.x,tz:e.z,sx:e.x,sz:e.z,done:new Set},e.st=`sp`,e.atk=null,e.vx=e.vz=0,e.sp}function _e(e,t){let n=t.sp;if(n){if(t.sp=null,t.atk=null,t.guard=null,t.ghost=!1,t.st===`sp`&&(t.st=`run`),n.kind===`toss`&&n.who>=0){let t=e.units[n.who];t.st===`held`&&(t.st=`run`,t.y=0)}t.y>0&&t.st===`run`&&(t.y=0),t.air=!1,t.vy=0,n.kind===`puff`&&e.grow(t)}}var ve=(e,t,n,r)=>{let[i,a]=ge(t),o=[];for(let s of e.units){if(s===t||!s.alive||s.ghost||s.st===`held`)continue;let e=s.x-t.x,c=s.z-t.z,l=Math.hypot(e,c);l-s.r>n||(!r||r(s,l,(e*i+c*a)/(l||1)))&&o.push([s,l])}return o.sort((e,t)=>e[1]-t[1]).map(e=>e[0])};function ye(e,t,n,r,i,a){for(let o=a;o>=.3;o-=.35){let a=e.stage.at(t+r*o,n+i*o);if(a&&a.s===0)return[t+r*o,n+i*o]}let o=e.nearestTile(t,n);return o?[o.x,o.z]:[t,n]}function be(e,t,n,r,i,a=0){let o=Math.min(1,n/r);return e.x=t.sx+(t.tx-t.sx)*o,e.z=t.sz+(t.tz-t.sz)*o,e.y=a*(1-o)+Math.sin(o*Math.PI)*i,e.vx=e.vz=0,e.air=!0,e.ghost=!0,o>=1&&(e.y=0,e.air=!1,e.ghost=!1,!0)}var xe=(e,t,n,r)=>{let i=Math.hypot(t.ix,t.iz),a=Math.min(1,r*9),o=i>.1?t.ix/i*n:0,s=i>.1?t.iz/i*n:0;t.vx+=(o-t.vx)*a,t.vz+=(s-t.vz)*a,i>.1&&(t.face=Math.atan2(t.vx,t.vz))},Se=(e,t,n,r)=>{if(Math.hypot(e.ix,e.iz)<.1)return;let i=Math.atan2(t.dx,t.dz),a=Math.atan2(e.ix,e.iz)-i;a=Math.atan2(Math.sin(a),Math.cos(a));let o=i+Math.max(-n*r,Math.min(n*r,a));t.dx=Math.sin(o),t.dz=Math.cos(o),e.face=o},Ce=(e,t,n,r,i)=>{e.atk={kb:A.kb*t*e.a.p,armor:r,stop:!1,left:n,hit:new Map,again:i}};function F(e,t){let n=t.a.sp;switch(n){case`hang`:return!1;case`ride`:case`hug`:{let r=ve(e,t,n===`ride`?4.6:4.4,(e,r,i)=>(n===`hug`||e.m>t.m*.9)&&i>-.4&&!e.guard&&!e.atk?.armor)[0],i=P(t,n===`ride`?3:2.3);return r?i.who=r.i:([i.tx,i.tz]=ye(e,t.x,t.z,i.dx,i.dz,4),i.n=2),!0}case`ram`:return P(t,.55),Ce(t,1.3,3,!0,0),!0;case`boar`:return P(t,1.1),Ce(t,1.2,99,!0,.6),!0;case`belly`:return P(t,.9),Ce(t,1.2,4,!0,.6),!0;case`roll`:return P(t,1.7),Ce(t,.86,99,!0,.45),!0;case`leap`:{let n=P(t,t.a.id===`kaeru`?.42:.6),r=t.a.id===`usagi`?5.8:t.a.id===`kaeru`?3.9:4.6;return[n.tx,n.tz]=ye(e,t.x,t.z,n.dx,n.dz,we(e,t,n,r)),!0}case`fly`:return P(t,2.3),!0;case`quake`:return P(t,.62),!0;case`drum`:return P(t,.95),!0;case`spin`:return P(t,t.a.id===`wani`?1.15:.5),!0;case`roar`:return P(t,.55),!0;case`wind`:return P(t,1.4),!0;case`stare`:return P(t,.5),!0;case`kick`:return P(t,.36),!0;case`sleep`:return P(t,.7),!0;case`shot`:return P(t,t.a.id===`risu`?.62:.34),!0;case`treasure`:return P(t,.62),!0;case`clap`:return P(t,.36),!0;case`bow`:return P(t,.6),!0;case`decoy`:{let[n,r]=ge(t),i=Math.atan2(n,r);for(let n of[2.1,-2.1])e.decoys.push({id:e.nid++,x:t.x,z:t.z,dx:Math.sin(i+n),dz:Math.cos(i+n),t:5.5,by:t.i,a:t.a});t.hide=3,t.grace=.5,e.emit({k:`boom`,u:t.i,x:t.x,z:t.z,r:1.4,kind:`decoy`});for(let n of e.units)n.brain&&n.brain.target===t.i&&(n.brain.target=-1);return!0}case`statue`:return P(t,2.3),t.guard={kind:`stone`,kb:0,stun:.5},t.hide=2.3,!0;case`toss`:return P(t,.34),!0;case`calm`:return e.clouds.push({id:e.nid++,kind:`calm`,x:t.x,z:t.z,r:4,t:0,dur:3.4,by:t.i}),!0;case`gas`:{let[n,r]=ge(t);return e.clouds.push({id:e.nid++,kind:`gas`,x:t.x,z:t.z,r:2.8,t:0,dur:4.6,by:t.i}),e.blast(t,t.x,t.z,2.4,7.5),t.vx=n*9,t.vz=r*9,t.grace=.35,!0}case`counter`:return P(t,2.6),t.guard={kind:`counter`,kb:0,stun:0},!0;case`still`:return P(t,3),t.guard={kind:`still`,kb:3,stun:1.5},!0;case`shell`:{let e=t.a.id===`harinezumi`;return P(t,e?2.2:2.6),t.guard={kind:`reflect`,kb:e?11:14,stun:0},!0}case`tongue`:return P(t,.5),!0;case`dig`:return P(t,1.3),t.ghost=!0,t.hide=1.3,!0;case`puff`:return P(t,2.7),e.grow(t),e.blast(t,t.x,t.z,t.r+.9,9),e.emit({k:`boom`,u:t.i,x:t.x,z:t.z,r:1.8,kind:`puff`}),!0;case`tentacle`:return P(t,.75),!0;case`slime`:P(t,.35);for(let n of e.stage.tiles)n.s<2&&Math.hypot(n.x-t.x,n.z-t.z)<4&&(n.slip=7.5,n.slipBy=t.i,n.ice=!1);return e.blast(t,t.x,t.z,2.2,8.5),e.emit({k:`boom`,u:t.i,x:t.x,z:t.z,r:4,kind:`slime`}),!0;default:return n}}function we(e,t,n,r){let i=ve(e,t,r+.8,(e,t,n)=>n>.9&&t>1.4)[0];return i?Math.min(r,Math.hypot(i.x-t.x,i.z-t.z)):r}var I=(e,t,n)=>e.t<n||e.done.has(t)?!1:(e.done.add(t),!0),Te=(e,t)=>{e.meter=1,e.power=Math.max(e.power,t),e.brain&&(e.brain.hold=e.brain.next=0)},L=(e,t,n,r)=>e.emit({k:`boom`,u:t.i,x:t.x,z:t.z,r:n,kind:r});function Ee(e,t,n){let r=t.sp;r.t+=n;let i=()=>_e(e,t);switch(r.kind){case`ride`:case`hug`:{if(r.n===2||r.n===3){be(t,r,r.t,.42,1.3,r.n===3?.9:0)&&(t.grace=.25,e.emit({k:`land`,u:t.i}),i());return}let a=e.units[r.who];if(r.n===0){if(r.tx=a.x,r.tz=a.z,!a.alive){R(e,t,r,null);return}be(t,r,r.t,.26,1.2)&&(r.n=1,r.t=0,t.ghost=!0,t.air=!0);return}if(!a.alive||r.t>r.dur||t.wantDash||a.ghost){R(e,t,r,a.alive&&!a.ghost?a:null);return}t.ghost=!0,t.air=!0,t.x=a.x,t.z=a.z,t.y=a.r*(r.kind===`ride`?1.75:1.1),t.vx=t.vz=0,t.face=a.face,a.hitBy=t.i,a.hitT=e.time,r.kind===`hug`?(a.slow=Math.max(a.slow,.2),a.calm=Math.max(a.calm,.2)):a.st===`run`&&(a.vx+=t.ix*34*n,a.vz+=t.iz*34*n);return}case`ram`:Se(t,r,1.6,n),t.vx=r.dx*11.5,t.vz=r.dz*11.5,r.t>=r.dur&&(i(),t.rec=.3);return;case`boar`:t.vx=r.dx*12,t.vz=r.dz*12,t.face=Math.atan2(r.dx,r.dz),r.t>=r.dur&&(i(),t.rec=.35);return;case`belly`:{Se(t,r,3.8,n),t.vx=r.dx*10.8,t.vz=r.dz*10.8;let a=e.stage.at(t.x,t.z);a&&a.s<2&&(a.slip=5.5,a.slipBy=t.i,a.ice=!0),r.t>=r.dur&&(i(),t.rec=.2);return}case`roll`:Se(t,r,5,n),t.vx=r.dx*8.2,t.vz=r.dz*8.2,r.t>=r.dur&&(i(),t.rec=.3);return;case`leap`:{if(!be(t,r,r.t,r.dur,t.a.id===`usagi`?2.6:2))return;let n=t.a.id,a=n===`usagi`?2.3:n===`kaeru`?1.9:2.1;if(L(e,t,a,`land`),e.blast(t,t.x,t.z,a,n===`kangaruu`?11.5:n===`kaeru`?8.2:10),n===`kaeru`&&r.n===0){let[n,i]=ge(t);r.n=1,r.t=0,r.dx=n,r.dz=i,r.sx=t.x,r.sz=t.z,[r.tx,r.tz]=ye(e,t.x,t.z,n,i,we(e,t,r,3.9)),t.face=Math.atan2(n,i),t.ghost=!0,t.air=!0;return}i(),t.grace=.15;return}case`fly`:if(t.ghost=!0,t.air=!0,t.y=Math.min(1.8,t.y+n*9),xe(e,t,t.a.v*1.5,n),r.t<r.dur&&!(t.wantDash&&r.t>.4&&e.stage.ok(t.x,t.z)))return;if(!e.stage.ok(t.x,t.z)){let n=e.nearestTile(t.x,t.z);if(n){let e=Math.hypot(n.x-t.x,n.z-t.z)||1;t.vx=(n.x-t.x)/e*9,t.vz=(n.z-t.z)/e*9}if(r.t<r.dur+2)return}i(),L(e,t,2,`land`),e.blast(t,t.x,t.z,2,9.5);return;case`quake`:t.y=r.t<.38?Math.sin(r.t/.38*Math.PI)*.9:0,I(r,0,.38)&&(L(e,t,3.6,`quake`),e.blast(t,t.x,t.z,3.6,11.5)),r.t>=r.dur&&i();return;case`drum`:[.22,.5,.78].forEach((n,i)=>{I(r,i,n)&&(L(e,t,3,`drum`),e.blast(t,t.x,t.z,3,i===2?9.5:5.5))}),r.t>=r.dur&&(i(),t.power=5);return;case`spin`:if(t.a.id===`wani`){xe(e,t,4.6,n);for(let n=0;n<4;n++)I(r,n,.1+n*.28)&&(L(e,t,1.9,`spin`),e.blast(t,t.x,t.z,1.9,8.8))}else I(r,0,.18)&&(L(e,t,3.2,`spin`),e.blast(t,t.x,t.z,3.2,11.5));r.t>=r.dur&&i();return;case`roar`:if(I(r,0,.2)){let n=t.a.id===`raion`,i=n?4.7:5.4;e.emit({k:`cone`,u:t.i,x:t.x,z:t.z,dx:r.dx,dz:r.dz,r:i,kind:`roar`}),e.blast(t,t.x,t.z,i,n?11.5:12,{dx:r.dx,dz:r.dz,cos:n?.3:.55})}r.t>=r.dur&&i();return;case`wind`:Se(t,r,1.8,n);for(let i of e.units){if(i===t||!i.alive||i.ghost||i.guard||i.atk?.armor||i.grace>0)continue;let a=i.x-t.x,o=i.z-t.z,s=a*r.dx+o*r.dz,c=Math.abs(a*r.dz-o*r.dx);if(s<0||s>8||c>1.35+i.r)continue;i.st===`sp`&&_e(e,i),i.st!==`hit`&&(i.st=`hit`,i.atk=null),i.t=.25,i.hitBy=t.i,i.hitT=e.time;let l=40*(1-s/13)*n/i.m**.4;i.vx+=r.dx*l,i.vz+=r.dz*l}r.t>=r.dur&&i();return;case`stare`:if(I(r,0,.16)){e.emit({k:`cone`,u:t.i,x:t.x,z:t.z,dx:r.dx,dz:r.dz,r:5.4,kind:`stare`});for(let n of ve(e,t,5.4,(e,t,n)=>n>.25).slice(0,3))e.stun(n,n.a.id===`kaeru`?3.4:1.9,t)}r.t>=r.dur&&(i(),Te(t,1.6));return;case`kick`:I(r,0,.1)&&(e.emit({k:`cone`,u:t.i,x:t.x,z:t.z,dx:-r.dx,dz:-r.dz,r:2.8,kind:`kick`}),e.blast(t,t.x,t.z,2.8,17,{dx:-r.dx,dz:-r.dz,cos:.2}),t.vx=r.dx*8,t.vz=r.dz*8),r.t>=r.dur&&i();return;case`sleep`:if(I(r,0,.3)){L(e,t,4.1,`sleep`);for(let n of ve(e,t,4.1))e.stun(n,2.6,t,`sleep`)}r.t>=r.dur&&i();return;case`shot`:{let a=t.a.id,o=(n,i,a,o,s,c,l=0)=>{let u=Math.atan2(r.dx,r.dz)+n;e.shots.push({id:e.nid++,x:t.x+Math.sin(u)*t.r,z:t.z+Math.cos(u)*t.r,y:.55,vx:Math.sin(u)*i,vz:Math.cos(u)*i,r:a,kb:o,by:t.i,kind:s,t:c,bounce:l,hit:new Set})};if(a===`risu`){Se(t,r,6,n);for(let e=0;e<5;e++)I(r,e,.06+e*.11)&&o((e%2?1:-1)*.05*e,16,.24,6.6,`donguri`,.5)}else if(I(r,0,.14)){if(a===`saru`)for(let e of[-.2,0,.2])o(e,14,.32,10.6,`kaki`,.55);else if(a===`arupaka`)o(0,12,.55,13,`tsuba`,.62);else for(let e of[-.4,0,.4])o(e,11,.32,7.6,`kai`,.75,2)}r.t>=r.dur&&i();return}case`treasure`:if(I(r,0,.45)){L(e,t,1.8,`dig`),e.blast(t,t.x,t.z,1.8,7.5);for(let n=0;n<4;n++){let r=n/4*he+.4;e.spawnMochi(!1,`mochi`,t.x,t.z,Math.sin(r)*2.2,Math.cos(r)*2.2,6.5)}}r.t>=r.dur&&i();return;case`clap`:if(I(r,0,.12)){e.emit({k:`cone`,u:t.i,x:t.x,z:t.z,dx:r.dx,dz:r.dz,r:3.5,kind:`clap`});for(let n of ve(e,t,3.5,(e,t,n)=>n>.2||t<1.2))e.stun(n,1.7,t)}r.t>=r.dur&&(i(),Te(t,1.6));return;case`bow`:if(I(r,0,.26)){e.emit({k:`cone`,u:t.i,x:t.x,z:t.z,dx:r.dx,dz:r.dz,r:4.3,kind:`bow`});for(let n of ve(e,t,4.3,(e,t,n)=>n>.1||t<1.2))e.stun(n,1.45,t)}r.t>=r.dur&&(i(),Te(t,0));return;case`statue`:t.vx=t.vz=0,(r.t>=r.dur||t.wantDash&&r.t>.5)&&(i(),L(e,t,2.6,`statue`),e.blast(t,t.x,t.z,2.6,10.5));return;case`toss`:{if(r.who<0){let n=ve(e,t,t.r+.75,(e,t,n)=>n>0&&!e.guard&&!e.atk?.armor&&e.grace<=0)[0];if(n){n.st===`sp`&&_e(e,n),n.st=`held`,n.atk=null,n.vx=n.vz=0,r.who=n.i,r.t=0,r.dur=t.a.id===`kaba`?.55:.36,t.vx=t.vz=0,e.emit({k:`state`,u:n.i,st:`held`});return}t.vx=r.dx*9,t.vz=r.dz*9,r.t>=r.dur&&(i(),t.rec=.25,t.gauge=.35);return}let a=e.units[r.who];if(!a.alive||a.st!==`held`){i();return}let[o,s]=ge(t),c=Math.atan2(o,s)-t.face;c=Math.atan2(Math.sin(c),Math.cos(c)),t.face+=c*Math.min(1,n*10),t.vx=t.vz=0;let l=Math.min(1,r.t/(r.dur*.7)),u=t.r+a.r*.6;if(a.x=t.x+Math.sin(t.face)*u,a.z=t.z+Math.cos(t.face)*u,a.y=.25+l*.9,r.t>=r.dur){let n=Math.sin(t.face),o=Math.cos(t.face);r.who=-1,i(),a.st=`run`,e.strike(t,a,n,o,13.5,{lift:4,flat:!0})}return}case`counter`:xe(e,t,t.a.v*.45,n),r.t>=r.dur&&i();return;case`still`:t.vx=t.vz=0;for(let n of ve(e,t,3))n.slow=Math.max(n.slow,.15);r.t>=r.dur&&i();return;case`shell`:if(t.a.id===`harinezumi`){xe(e,t,t.a.v*.75,n);for(let n=0;n<6;n++)I(r,n,.15+n*.36)&&e.blast(t,t.x,t.z,t.r+.25,8.5)}else t.vx=t.vz=0;r.t>=r.dur&&i();return;case`tongue`:if(I(r,0,.12)){let n=ve(e,t,6.4,(e,t,n)=>n>0&&t*Math.sqrt(Math.max(0,1-n*n))<.55+e.r)[0];if(e.emit({k:`cone`,u:t.i,x:t.x,z:t.z,dx:r.dx,dz:r.dz,r:n?Math.hypot(n.x-t.x,n.z-t.z):6,kind:`tongue`}),n){r.who=n.i;let i=t.x-n.x,a=t.z-n.z,o=Math.hypot(i,a)||1;e.strike(t,n,i/o,a/o,12.5+o*.9,{lift:6,flat:!0,direct:!0}),n.st===`hit`&&(n.t=1.4)}}r.t>=r.dur&&i();return;case`dig`:if(t.ghost=!0,t.y=-.9*Math.min(1,r.t*6),xe(e,t,8,n),r.t<r.dur&&!(t.wantDash&&r.t>.4))return;i(),t.y=0,L(e,t,2.2,`dig`),e.blast(t,t.x,t.z,2.2,12,{lift:4}),t.grace=.2;return;case`puff`:xe(e,t,t.a.v*.85,n);for(let n=0;n<6;n++)I(r,n,.3+n*.4)&&e.blast(t,t.x,t.z,t.r+.2,9);r.t>=r.dur&&i();return;case`tentacle`:if(r.t<.42)for(let n of e.units){if(n===t||!n.alive||n.ghost||n.guard||n.atk?.armor||n.grace>0)continue;let r=t.x-n.x,i=t.z-n.z,a=Math.hypot(r,i)||.1;if(a>3.7)continue;n.st===`sp`&&_e(e,n),n.st=`hit`,n.atk=null,n.t=.3,n.pull=.06,n.hitBy=t.i,n.hitT=e.time;let o=a>1.3?8:0;n.vx=r/a*o,n.vz=i/a*o}I(r,0,.46)&&(L(e,t,2.8,`tentacle`),e.blast(t,t.x,t.z,2.8,13)),r.t>=r.dur&&i();return;case`slime`:r.t>=r.dur&&i();return;case`hang`:if(t.x=r.sx-r.dx*.25,t.z=r.sz-r.dz*.25,t.y=-.75+r.t/r.dur*.4,t.face=Math.atan2(r.dx,r.dz),r.t>=r.dur){if(!e.stage.ok(r.tx,r.tz)){let n=e.nearestTile(t.x,t.z);n&&(r.tx=n.x,r.tz=n.z)}t.x=r.tx,t.z=r.tz,i(),t.y=0,t.grace=.9,e.emit({k:`land`,u:t.i})}return;default:i()}}function R(e,t,n,r){let i=t.ix,a=t.iz,o=Math.hypot(i,a);o<.3?[i,a]=e.stage.inward(t.x,t.z):(i/=o,a/=o),!i&&!a&&(i=Math.sin(t.face),a=Math.cos(t.face)),n.n=3,n.t=0,n.sx=t.x,n.sz=t.z,[n.tx,n.tz]=ye(e,t.x,t.z,i,a,3.6),t.face=Math.atan2(i,a),r&&e.strike(t,r,-i,-a,n.kind===`ride`?15:14,{flat:!0,direct:!0})}function z(e,t,n,r,i,a){let o=n=>ve(e,t,n),s=(n,r=5)=>{let i=0;for(let a of o(n)){let n=a.x-t.x,o=a.z-t.z,s=Math.hypot(n,o)||1;e.stage.toVoid(a.x,a.z,n/s,o/s,r)<r&&i++}return i},c=a<7&&t.ix*r+t.iz*i>.85,l=t.a.sp;switch(l){case`quake`:return s(3.2)>=1||o(3).length>=3;case`drum`:return o(2.6).length>=2||s(2.6)>=1;case`spin`:return t.a.id===`wani`?o(1.8).length>=1:s(2.7)>=1||o(2.6).length>=2;case`tentacle`:return o(3.6).length>=2||s(2.6)>=1;case`puff`:return o(1.9).length>=1;case`sleep`:return o(3.4).length>=2||s(3)>=1;case`roar`:case`clap`:case`bow`:case`stare`:return c&&a<(l===`roar`?4:l===`clap`?2.7:3.6);case`wind`:case`roll`:return c&&a<4.5&&a>.8;case`ram`:case`belly`:return c&&a<4.5&&a>.8&&e.stage.toVoid(t.x,t.z,r,i,7)>Math.min(6,a+(l===`ram`?1:2));case`boar`:return c&&a<5.5&&a>.8&&e.stage.toVoid(t.x,t.z,r,i,8)>Math.min(7,a+2.5);case`shot`:case`tongue`:return c&&a<5.2;case`toss`:return c&&a<1.8;case`leap`:return n||c&&a>2&&a<5;case`fly`:return n||o(2.4).length>=3&&e.rng.next()<.1;case`dig`:return n||a<5&&a>1.5;case`ride`:case`hug`:return a<3.8&&c;case`kick`:for(let e of o(2.3)){let n=e.x-t.x,r=e.z-t.z,i=Math.hypot(n,r)||1;if(n/i*Math.sin(t.face)+r/i*Math.cos(t.face)<-.3)return!0}return!1;case`shell`:case`counter`:case`statue`:case`still`:for(let e of o(3.6))if(e.atk&&e.vx*(t.x-e.x)+e.vz*(t.z-e.z)>0)return!0;return n?o(2.5).length>=1:o(1.8).length>=3;case`decoy`:return o(3).length>=2;case`gas`:return o(2).length>=2||n&&o(2.6).length>=1;case`calm`:return o(3.4).length>=2;case`slime`:return o(3.2).length>=2;case`treasure`:return o(2.6).length===0||s(1.7)>=1;default:return!1}}function et(e,t){let n=e.rng,r=A.skill0+e.level*A.skillK;return{aggro:t.a.ai[0],care:t.a.ai[1],greed:t.a.ai[2],skill:Math.max(.08,Math.min(1,r+n.range(-.16,.2))),next:n.next()*.5,target:-1,tx:t.x,tz:t.z,mode:`roam`,dodge:0,dodgeX:0,dodgeZ:0,hold:n.range(1,5),doze:0,sure:!1,wind:0,windT:1,ax:0,az:0}}var tt=(e,t,n)=>{let r=0;for(let i of e.units)i!==t&&i.alive&&!i.ghost&&Math.abs(i.x-t.x)<n&&Math.abs(i.z-t.z)<n&&r++;return r},nt=(e,t)=>{let n=0;for(let r of e.units)r.alive&&!r.player&&r.brain?.target===t&&r.brain.mode===`hunt`&&n++;return n},rt=(e,t)=>e.phase===`final`?.6+t.aggro*.3:t.aggro;function it(e,t,n){let r=t.brain,i=e.stage;r.next-=n,r.hold-=n,r.dodge-=n,r.doze-=n;let a=i.at(t.x,t.z),o=a?.s===0?a.edge:-1;if(a?.s===1?(r.sure||(r.sure=!0,e.rng.next()<A.doze*(1.3-r.skill)&&(r.doze=3.4)),r.doze>0&&(o=1)):r.sure=!1,t.st!==`run`&&(r.wind=0,t.aim=0),t.st===`hit`){let e=Math.hypot(t.vx,t.vz)||1;r.skill>.45&&(t.ix=-t.vx/e,t.iz=-t.vz/e);return}if(t.st===`stun`||t.st===`sleep`||t.st===`held`)return;if(r.dodge<=0&&e.tick%4==t.i%4)for(let n of e.units){if(!n.atk||n===t||!n.alive)continue;let a=t.x-n.x,o=t.z-n.z,s=Math.hypot(a,o),c=Math.hypot(n.vx,n.vz);if(s>3.8||c<5)continue;let l=(a*n.vx+o*n.vz)/c,u=(a*n.vz-o*n.vx)/c;if(l<0||Math.abs(u)>n.r+t.r+.25||e.rng.next()>r.skill*.5)continue;let d=u>=0?1:-1,f=n.vz/c*d,p=-n.vx/c*d;i.toVoid(t.x,t.z,f,p,1.8)<1.8&&(f=-f,p=-p),r.dodge=.28,r.dodgeX=f,r.dodgeZ=p;break}if(r.wind>0){at(e,t,r,n);return}let s=o<0||o===0&&e.phase===`battle`;r.next<=0&&(r.next=.34-r.skill*.2+e.rng.next()*.14,ot(e,t,r,o));let c=0,l=0,u=99,d=0,f=0,p=r.target>=0?e.units[r.target]:null;if(p?.alive&&(d=p.x-t.x,f=p.z-t.z,u=Math.hypot(d,f)||.01,d/=u,f/=u),r.mode===`flee`)[c,l]=i.inward(t.x,t.z);else if(r.mode===`hunt`&&p?.alive){let[e,n]=i.inward(p.x,p.z),a=i.edgeAt(p.x,p.z),o=a<=2?1.7:.4,s=p.x+e*o-t.x,m=p.z+n*o-t.z,h=Math.hypot(s,m)||1;d*-e+f*-n>.35||a>2||h<.5?(c=d,l=f):(c=s/h,l=m/h);let g=u-t.r-p.r,_=A.gap+r.care*.5;if(t.koma<=0&&r.hold>.2&&g<_+.5&&p.st===`run`){let t=-f*e+d*n>=0?1:-1,r=g<_?Math.min(1,(_-g)*1.6):0;c=-f*t*.75-d*r,l=d*t*.75-f*r;let i=Math.hypot(c,l)||1;i>1&&(c/=i,l/=i)}}else{c=r.tx-t.x,l=r.tz-t.z;let e=Math.hypot(c,l);e<.3?c=l=0:(c/=e,l/=e)}if(r.dodge>0&&r.mode!==`flee`&&(c=r.dodgeX,l=r.dodgeZ),r.mode!==`flee`&&(c||l)&&i.toVoid(t.x,t.z,c,l,1.5)<1.5&&!(r.mode===`hunt`&&u<2.6)){let[e,n]=i.inward(t.x,t.z),a=.5+r.care*.8;c=c*(1-a)+e*a,l=l*(1-a)+n*a;let o=Math.hypot(c,l)||1;c/=o,l/=o}let m=0,h=0;for(let n of e.units){if(n===t||!n.alive||n.ghost||r.mode===`hunt`&&n.i===r.target)continue;let e=t.x-n.x,i=t.z-n.z,a=e*e+i*i,o=A.apart+t.r+n.r*.4;if(a>o*o||a<1e-6)continue;let s=Math.sqrt(a),c=(1-s/o)/s;m+=e*c,h+=i*c}if(m||h){let e=A.push*(r.mode===`hunt`?.56:r.mode===`flee`?.4:1);c+=m*e,l+=h*e;let t=Math.hypot(c,l);t>1&&(c/=t,l/=t)}let g=Math.min(1,n*(7+r.skill*9));if(t.ix+=(c-t.ix)*g,t.iz+=(l-t.iz)*g,t.sp){if((t.sp.kind===`ride`||t.sp.kind===`hug`)&&t.sp.n===1){let n=e.units[t.sp.who],[r,a]=i.inward(n.x,n.z);t.sp.kind===`ride`&&(t.ix=-r,t.iz=-a),(i.toVoid(n.x,n.z,-r,-a,2.4)<2.4||t.sp.t>t.sp.dur-.05)&&(t.ix=r,t.iz=a,t.wantDash=!0)}else if(t.sp.kind===`dig`&&p?.alive&&u<.6)t.wantDash=!0;else if(t.sp.kind===`fly`){let[e,n]=i.inward(t.x,t.z);o<1&&(t.ix=e,t.iz=n)}else if(t.sp.kind===`belly`||t.sp.kind===`roll`||t.sp.kind===`ram`)i.toVoid(t.x,t.z,t.sp.dx,t.sp.dz,3.2)<3.2?[t.ix,t.iz]=i.inward(t.x,t.z):p?.alive&&(t.ix=d,t.iz=f);else if(t.sp.kind===`toss`&&t.sp.who>=0){let[e,n]=i.inward(t.x,t.z);t.ix=-e,t.iz=-n}return}if(t.gauge>=1&&t.calm<=0&&e.tick%6==t.i%6&&r.hold<0&&z(e,t,s,d,f,u)&&e.rng.next()<.35+r.skill*.6){t.wantSp=!0;return}if(s&&t.meter>.9&&o<0&&r.hold<0){let[n,r]=i.inward(t.x,t.z);i.toVoid(t.x,t.z,n,r,3)>=.4&&e.rng.next()<.1&&(t.ix=n,t.iz=r,t.wantDash=!0);return}if(r.mode!==`hunt`||!p?.alive||t.rec>0||r.hold>0||t.koma>0)return;let _=3.1+p.r+r.skill*.4,v=p.st!==`run`||p.rec>0;if(u>_||t.meter<(v?.45:.55+r.skill*.35)||t.ix*d+t.iz*f<.75)return;let y=e.lethal(t,p,d,f);e.rng.next()<n*(y?3+r.skill*9:.8+rt(e,r)*1.6)*(.6+rt(e,r)*.6)&&(r.windT=r.wind=A.windSlow+(A.windFast-A.windSlow)*r.skill,r.ax=d,r.az=f,t.aim=.01)}function at(e,t,n,r){let i=n.target>=0?e.units[n.target]:null,a=i?Math.hypot(i.x-t.x,i.z-t.z)||.01:99;if(n.wind-=r,t.aim=Math.max(.01,1-n.wind/n.windT),!i?.alive||i.ghost||a>5.4||e.stage.edgeAt(t.x,t.z)<0){n.wind=0,t.aim=0,n.hold=.4;return}let o=a/A.dashV*n.skill,s=i.x+i.vx*o-t.x,c=i.z+i.vz*o-t.z,l=Math.atan2(n.ax,n.az),u=Math.atan2(s,c)-l;u=Math.atan2(Math.sin(u),Math.cos(u));let d=(1.6+n.skill*5)*r,f=l+Math.max(-d,Math.min(d,u));if(n.ax=Math.sin(f),n.az=Math.cos(f),t.ix=n.ax,t.iz=n.az,n.wind>0)return;let p=e.phase===`final`?A.heatF:A.heat0+Math.min(1,e.pt/A.heatT)*(A.heat1-A.heat0);n.hold=(A.holdMin+e.rng.next()*A.holdVar)*(1.25-n.skill*.45)*(1.35-rt(e,n)*.6)/p,t.aim=0,t.wantDash=!0}function ot(e,t,n,r){let i=e.stage,a=e.phase===`final`;if(r<0||r===0&&e.rng.next()<.5+n.care*.5||r===1&&i.solid>90&&e.rng.next()<.15+n.care*.35){n.mode=`flee`,n.target=-1;return}let o=.55-rt(e,n)*.4-(a?.5:0),s=-1,c=a?14:5.5+rt(e,n)*2.5,l=1+Math.floor(e.level/4);for(let r of e.units){if(r===t||!r.alive||r.ghost||r.hide>0||r.guard)continue;let u=r.x-t.x,d=r.z-t.z,f=Math.hypot(u,d);if(f>c)continue;let p=i.toVoid(r.x,r.z,u/f,d/f,7),m=Math.sqrt(t.m/r.m),h=(1-p/7)*1.1*m+r.crack*.008+(r.st===`teeter`||r.st===`stun`||r.st===`sleep`?.7:0)+Math.min(r.mochi,8)*.04-f*.13+(r.i===n.target?.25:0)+(m-1)*.5;if(h-=nt(e,r.i)*A.chase+tt(e,r,1.7)*A.crowd,r.player&&!e.auto){let t=e.help(r);h-=t*A.helpAim,r.i!==n.target&&nt(e,r.i)>=l&&(h-=2),!a&&e.pt<A.helpCalm*t&&(h-=3)}h>o&&(o=h,s=r.i)}let u=99,d=0,f=0,p=!1;for(let r of e.mochi){if(r.y>3)continue;let e=r.kind!==`mochi`,a=Math.hypot(r.x-t.x,r.z-t.z)*(r.kind===`bag`?.5:e?.62:1);i.edgeAt(r.x,r.z)<+(n.care>.5)||a<u&&(u=a,d=r.x,f=r.z,p=e)}let m=t.crack/60,h=u<3+n.greed*6+m*3+(p?2:0)?(.35+n.greed*.6+m*.5+(p?.25:0))*(1-u/15)*(p||t.mochi<A.mochiMax||m>.3?1:.2):0;if(s>=0&&(t.koma>0||o>h-.15))n.mode=`hunt`,n.target=s;else if(n.target=-1,h>0)n.mode=`eat`,n.tx=d,n.tz=f;else if(n.mode!==`roam`||Math.hypot(n.tx-t.x,n.tz-t.z)<.6||i.edgeAt(n.tx,n.tz)<1||e.rng.next()<.06){n.mode=`roam`;let a=null,o=99;for(let s=0;s<5;s++){let s=i.randomSafe(e.rng,i.solid>90?3:r>1?2:1);if(!s)break;let c=Math.hypot(s.x-t.x,s.z-t.z)+Math.hypot(s.x-i.cx,s.z-i.cz)*(.05+n.care*.2);for(let n of e.units)n.alive&&n!==t&&Math.hypot(n.x-s.x,n.z-s.z)<2.6&&(c+=1.6);c<o&&(o=c,a=s)}a&&(n.tx=a.x,n.tz=a.z)}}var st=[`omamori`,`omiki`,`koma`,`omikuji`,`hanabi`,`soba`],ct=class{rng;stage;units=[];mochi=[];shots=[];decoys=[];clouds=[];events=[];phase=`ready`;time=0;pt=0;tick=0;bell=0;alive=0;level;shape;online;player=null;input={x:0,z:0,dash:!1,sp:!1};inputs=new Map;ranking;seats=[];nid=1;auto=!1;feed=1;gift=6.5;help(e){return!this.online&&e.player&&!this.auto?(1-this.level/11)**1.7:0}grip(e){return 1+A.helpG*this.help(e)}hold(e){return A.fallV*e.a.g}constructor(e){this.rng=new M(e.seed),this.level=e.level??3,this.online=!!e.online,this.shape=e.shape??this.rng.pick(ne),this.stage=new ae(this.shape,this.rng);let t=new Set(e.incumbents??[]),n=new Set(e.humans??[]);e.player&&n.add(e.player);let r=E.map(e=>e),i=this.rng.shuffle(r.filter(e=>!t.has(e.id))),a=this.rng.shuffle(r.filter(e=>t.has(e.id))),o=this.spots(E.length);if(!this.online&&e.player){let t=i.findIndex(t=>t.id===e.player),n=Math.floor(i.length*.3);t>n&&([i[t],i[n]]=[i[n],i[t]])}[...a,...i].forEach((r,i)=>{let[a,s]=o[i],c=r.id===e.player,l=n.has(r.id),u={i,a:r,player:c,human:l,incumbent:t.has(r.id),x:a,z:s,y:0,px:a,pz:s,py:0,vx:0,vz:0,vy:0,face:Math.atan2(this.stage.cx-a,this.stage.cz-s),r:r.r,m:r.m,st:`run`,t:0,rec:0,meter:1,gauge:.25+this.rng.next()*.2,mochi:0,crack:0,peak:0,atk:null,guard:null,sp:null,ghost:!1,hide:0,calm:0,slow:0,power:0,dizzy:0,grace:0,shield:0,omiki:0,koma:0,haste:0,komaHit:new Map,pull:0,loose:!1,air:!1,hitBy:-1,hitT:-99,ko:0,hits:0,alive:!0,rank:0,koBy:-1,outT:0,ix:0,iz:0,wantDash:!1,wantSp:!1,aim:0,brain:null,safeX:a,safeZ:s};c&&(this.player=u),l&&(u.gauge=.5,this.inputs.set(i,{x:0,z:0,dash:!1,sp:!1})),u.brain=et(this,u),this.units.push(u)}),this.alive=this.units.length,this.ranking=Array.from({length:this.units.length},()=>null);for(let e=0;e<40;e++)this.spawnMochi();for(let e=0;e<3;e++)this.spawnMochi(!1,this.rng.pick(st))}spots(e){let t=this.stage,n=this.rng.shuffle(t.tiles.filter(e=>e.edge>=1)),r=(n.length>=e?n:t.tiles).map(e=>[e.x,e.z]),i=[r[0]],a=r.map(e=>Math.hypot(e[0]-i[0][0],e[1]-i[0][1]));for(;i.length<e;){let e=0;for(let t=1;t<r.length;t++)a[t]>a[e]&&(e=t);let t=r[e];i.push(t),r.forEach((e,n)=>{a[n]=Math.min(a[n],Math.hypot(e[0]-t[0],e[1]-t[1]))})}return i.sort((e,n)=>Math.hypot(e[0]-t.cx,e[1]-t.cz)-Math.hypot(n[0]-t.cx,n[1]-t.cz))}emit(e){this.events.push(e)}setInput(e,t,n,r=!1,i=!1){let a=this.inputs.get(e);if(!a)return;let o=Math.hypot(t,n);a.x=o>1?t/o:t,a.z=o>1?n/o:n,r&&(a.dash=!0),i&&(a.sp=!0)}setHuman(e,t){let n=this.units[e];n&&(n.human=t,t?this.inputs.has(e)||this.inputs.set(e,{x:0,z:0,dash:!1,sp:!1}):this.inputs.delete(e))}setPhase(e){this.phase=e,this.pt=0,this.emit({k:`phase`,phase:e})}step(){let e=k;this.tick++,this.time+=e,this.pt+=e;for(let e of this.units)e.px=e.x,e.pz=e.z,e.py=e.y;if(this.phase===`ready`){this.pt>.01&&this.auto&&this.setPhase(`battle`),this.fallers(e);return}if(this.phase===`stop`){this.settle(e),this.fallers(e),this.pt>=A.stopT&&this.ceremony();return}if(this.phase===`ceremony`){this.fallers(e),this.pt>=A.ceremonyT&&this.setPhase(`final`);return}if(this.phase===`end`){this.fallers(e);return}if(this.bells(),this.feed-=e,this.feed<=0){let e=Math.min(A.mochiKeep,this.stage.solid*.09);this.feed=A.mochiEvery*(.6+this.rng.next()*.8),this.mochi.length<e&&this.spawnMochi(!0)}if(this.gift-=e,this.gift<=0){this.gift=A.giftEvery*(.75+this.rng.next()*.5);let e=this.phase===`final`?2:A.giftCap;this.stage.solid>6&&this.mochi.filter(e=>e.kind!==`mochi`).length<e&&this.spawnMochi(!0,this.rng.pick(st))}let t=this.stage.step(e);t.length&&(this.emit({k:`fallTiles`,tiles:t.map(e=>e.i)}),this.mochi=this.mochi.filter(e=>{let t=this.stage.at(e.x,e.z);return e.y>.2||t&&t.s<2}));for(let t of this.units)t.alive&&this.control(t,e);for(let t of this.units)t.alive&&this.move(t,e);this.collide(),this.things(e),this.support(),this.fallers(e)}bells(){let e=this.phase===`final`,t=e?ee:j;if(this.bell>=t.length||this.pt<t[this.bell][0])return;let[,n]=t[this.bell++],r=e?n:Math.round(this.stage.start*n),i=this.stage.crumble(r,e?A.warnFinalT:A.warnT,this.rng);this.emit({k:`bell`,n:this.bell,tiles:i.length}),this.emit({k:`crack`,tiles:i.map(e=>e.i)});let a=e?4:9;for(let e=0;e<a;e++)this.spawnMochi(!0);e&&this.bell%2==1||!e&&this.bell%2==0?this.spawnMochi(!0,`bag`):this.stage.solid>6&&this.spawnMochi(!0,this.rng.pick(st))}nextBell(){let e=this.phase===`final`?ee:j;return this.bell<e.length?Math.max(0,e[this.bell][0]-this.pt):-1}spawnMochi(e=!1,t=`mochi`,n,r,i=0,a=0,o=0){if(n===void 0||r===void 0){let e=this.stage.randomSafe(this.rng,t===`mochi`?0:1);if(!e)return;n=e.x+this.rng.range(-.5,.5),r=e.z+this.rng.range(-.5,.5)}let s={id:this.nid++,kind:t,x:n,z:r,y:e?11+this.rng.next()*3:0,vx:i,vz:a,vy:o,t:e||o?0:1};this.mochi.push(s),this.emit({k:`mochi`,id:s.id,x:n,z:r,kind:t})}control(e,t){if(e.wantDash=e.wantSp=!1,(e.human||e.player)&&!this.auto){let n=this.online?this.inputs.get(e.i):e.player?this.input:this.inputs.get(e.i);n?(e.ix=n.x,e.iz=n.z,e.wantDash=n.dash,e.wantSp=n.sp,n.dash=n.sp=!1):it(this,e,t)}else it(this,e,t);let n=e.gauge;e.gauge=Math.min(1,e.gauge+t/A.gaugeT*e.a.cd),n<1&&e.gauge>=1&&(e.human||e.player)&&this.emit({k:`gauge`,u:e.i});for(let n of[`hide`,`calm`,`slow`,`power`,`dizzy`,`grace`,`rec`,`pull`,`omiki`,`koma`,`haste`])e[n]>0&&(e[n]=Math.max(0,e[n]-t));switch(e.st!==`dash`&&(e.meter=Math.min(1,e.meter+t/A.meterT*(e.haste>0?2.2:1))),e.st){case`dash`:e.t-=t,e.t<=0&&(e.st=`run`,e.atk=null,e.rec=A.dashRec*(e.haste>0?.65:1),e.vx*=.45,e.vz*=.45);break;case`teeter`:case`stun`:case`sleep`:e.t-=t,e.t<=0&&(e.st=`run`);break;case`hit`:{let n=Math.hypot(e.vx,e.vz);e.t-=t,e.y<=0&&(n<2.1||e.t<=0)&&(e.st=`run`,e.air=!1);break}case`sp`:Ee(this,e,t)}e.st===`run`&&(e.wantSp&&e.gauge>=1&&e.calm<=0?F(this,e)&&(e.gauge=0,this.emit({k:`sp`,u:e.i,kind:e.a.sp})):e.wantDash&&e.rec<=0&&this.dash(e))}dash(e){let t=e.ix,n=e.iz,r=Math.hypot(t,n);if(r<.1?(t=Math.sin(e.face),n=Math.cos(e.face)):(t/=r,n/=r),e.calm>0){e.meter=0,e.rec=.3,this.emit({k:`state`,u:e.i,st:`calm`});return}if(e.human&&!this.auto){let r=.96-A.helpCone*this.help(e),i=t,a=n;for(let o of this.units){if(!o.alive||o===e||o.ghost)continue;let s=o.x-e.x,c=o.z-e.z,l=Math.hypot(s,c);if(l>4.8||l<.01)continue;let u=(s*t+c*n)/l;u>r&&(r=u,i=s/l,a=c/l)}t=i,n=a}let i=A.minPow+(1-A.minPow)*e.meter;e.meter=0,e.aim=0,e.st=`dash`,e.t=A.dashT*(.7+.3*i);let a=A.dashV*(.72+.28*i)*(.86+.028*e.a.v)*(e.slow>0?.6:1)*(e.omiki>0?1.12:e.haste>0?1.08:1);e.vx=t*a,e.vz=n*a,e.face=Math.atan2(t,n),e.atk={kb:A.kb*i*e.a.p*(e.power>0?1.3:1),armor:!1,stop:!0,left:1,hit:new Map,again:0},this.emit({k:`dash`,u:e.i,pow:i})}speed(e){return e.a.v*(1-Math.min(e.mochi,A.mochiMax)*A.mochiSlow)*(e.slow>0?.42:1)*(e.calm>0?.5:1)*(e.aim>0?.3:1)*(e.haste>0?1.28:e.omiki>0||e.koma>0?1.18:1)}move(e,t){let n=this.stage.at(e.x,e.z),r=!!n&&n.slip>0&&n.slipBy!==e.i;if(e.st===`run`){let n=e.ix,i=e.iz,a=Math.hypot(n,i);if(a>1&&(n/=a,i/=a),e.dizzy>0){let t=Math.sin(this.time*5+e.i)*1.3,r=Math.cos(t),a=Math.sin(t);[n,i]=[n*r-i*a,n*a+i*r]}let o=this.speed(e)*(e.rec>0?.35:1),s=(a>.05?A.accel:A.stopDecel)*(r?.16:1)*t,c=n*o-e.vx,l=i*o-e.vz,u=Math.hypot(c,l);if(u>1e-5){let t=Math.min(1,s/u);e.vx+=c*t,e.vz+=l*t}if(a>.1){let r=Math.atan2(n,i)-e.face;r=Math.atan2(Math.sin(r),Math.cos(r)),e.face+=r*Math.min(1,t*14)}}else if((e.st===`hit`||e.st===`stun`||e.st===`sleep`||e.st===`teeter`)&&e.y<=0){let n=Math.hypot(e.vx,e.vz),i=e.st===`hit`&&n>.1&&(e.ix*e.vx+e.iz*e.vz)/n<-.45?A.brace:1,a=Math.max(0,n-(r?A.iceSlide:A.slide)*i*t)/(n||1);e.vx*=a,e.vz*=a}if(e.st===`held`)return;(e.y>0||e.vy>0)&&(e.ghost||(e.vy-=A.gravity*t,e.y+=e.vy*t,e.y<=0&&(e.y=0,e.vy=0)));let i=e.x+e.vx*t,a=e.z+e.vz*t;if(!(e.st===`run`||e.st===`dash`||e.st===`sp`&&!e.air)||e.air||e.y>.05){if(e.st===`hit`&&!e.loose&&!e.air&&e.y<=.05&&Math.hypot(e.vx,e.vz)<this.hold(e)&&this.stage.ok(e.x,e.z)&&!this.stage.ok(i,a)){e.st=`teeter`,e.t=A.teeterT,e.vx=e.vz=0,this.emit({k:`teeter`,u:e.i});return}e.x=i,e.z=a}else if(this.stage.ok(i,a)||!this.stage.ok(e.x,e.z))e.x=i,e.z=a;else if(e.st===`dash`)e.st=`teeter`,e.t=A.teeterT,e.atk=null,e.vx=e.vz=0,this.emit({k:`teeter`,u:e.i});else if(e.st===`sp`&&e.sp&&(e.sp.kind===`boar`||e.sp.kind===`ram`||e.sp.kind===`belly`))_e(this,e),e.st=`teeter`,e.t=A.teeterT*1.3,e.vx=e.vz=0,this.emit({k:`teeter`,u:e.i});else{for(let n of lt){let r=Math.cos(n),i=Math.sin(n),a=(e.vx*r-e.vz*i)*r,o=(e.vx*i+e.vz*r)*r;if(this.stage.ok(e.x+a*t,e.z+o*t)){e.vx=a,e.vz=o,e.x+=a*t,e.z+=o*t;return}}e.vx=e.vz=0}}collide(){let e=this.units;for(let t=0;t<e.length;t++){let n=e[t];if(n.alive&&!n.ghost&&n.st!==`held`)for(let r=t+1;r<e.length;r++){let t=e[r];if(!t.alive||t.ghost||t.st===`held`)continue;let i=t.x-n.x,a=t.z-n.z,o=n.r+t.r,s=i*i+a*a;if(s>=o*o||Math.abs(n.y-t.y)>.8)continue;let c=Math.sqrt(s)||.001,l=i/c,u=a/c,d=n.atk&&!this.already(n,t)&&n.vx*l+n.vz*u>1,f=t.atk&&!this.already(t,n)&&-(t.vx*l+t.vz*u)>1;if(d&&f&&!n.atk.armor&&!t.atk.armor)this.clash(n,t,l,u);else if(d&&this.ram(n,t,l,u),f&&t.atk&&this.ram(t,n,-l,-u),!d&&!f){let e=n.st===`run`&&n.koma>0&&this.time-(n.komaHit.get(t.i)??-9)>=.45,r=t.st===`run`&&t.koma>0&&this.time-(t.komaHit.get(n.i)??-9)>=.45;e&&r?(n.komaHit.set(t.i,this.time),t.komaHit.set(n.i,this.time),this.emit({k:`clash`,a:n.i,b:t.i,x:n.x+l*n.r,z:n.z+u*n.r,pow:14}),this.strike(n,t,l,u,A.kb*.7,{quiet:!0}),this.strike(t,n,-l,-u,A.kb*.7,{quiet:!0})):e?(n.komaHit.set(t.i,this.time),this.strike(n,t,l,u,A.kb*.92*n.a.p*(n.power>0?1.3:1))):r?(t.komaHit.set(n.i,this.time),this.strike(t,n,-l,-u,A.kb*.92*t.a.p*(t.power>0?1.3:1))):(this.chain(n,t,l,u),this.chain(t,n,-l,-u))}let p=o-c,m=n.guard||n.sp?.kind===`puff`?n.m*12:n.m,h=t.guard||t.sp?.kind===`puff`?t.m*12:t.m,g=h/(m+h),_=Math.min(p,.06+p*.32);this.shove(n,-l*_*g,-u*_*g),this.shove(t,l*_*(1-g),u*_*(1-g))}}}shove(e,t,n){e.st!==`hit`&&!this.stage.ok(e.x+t,e.z+n)&&this.stage.ok(e.x,e.z)||e.st===`hit`&&!e.air&&e.y<=.05&&!this.stage.ok(e.x+t,e.z+n)||(e.x+=t,e.z+=n)}already(e,t){let n=e.atk.hit.get(t.i);return n!==void 0&&(e.atk.again<=0||this.time-n<e.atk.again)}ram(e,t,n,r){let i=e.atk;i.hit.set(t.i,this.time);let a=Math.hypot(e.vx,e.vz)||1,o=n*.45+e.vx/a*.55,s=r*.45+e.vz/a*.55,c=Math.hypot(o,s)||1;o/=c,s/=c;let l=this.strike(e,t,o,s,i.kb);e.atk&&(i.left--,i.stop||i.left<=0||!l)&&(e.st===`dash`?(e.st=`run`,e.atk=null,e.rec=.08,e.vx*=l?.16:-.2,e.vz*=l?.16:-.2):e.st===`sp`&&_e(this,e))}strike(e,t,n,r,i,a={}){if(!t.alive||t.grace>0)return!1;let o=t.x-n*t.r,s=t.z-r*t.r;if(t.guard){let c=t.guard;if(this.emit({k:`guard`,a:e?.i??-1,d:t.i,x:o,z:s,kind:c.kind}),e&&!a.direct&&e.alive&&!e.guard){if(c.kind===`counter`){let a=i*1.5;t.guard=null,_e(this,t),this.strike(t,e,-n,-r,a,{crit:!0,direct:!0})}else c.kb>0&&this.strike(t,e,-n,-r,c.kb,{direct:!0});c.stun>0&&this.stun(e,c.stun,t)}return!1}if(t.shield>0)return t.shield=0,t.grace=Math.max(t.grace,.25),this.emit({k:`guard`,a:e?.i??-1,d:t.i,x:o,z:s,kind:`omamori`}),e&&!a.direct&&e.alive&&!e.guard&&this.strike(t,e,-n,-r,Math.max(9.5,i*1.05),{direct:!0}),!1;if(t.atk?.armor)return t.vx+=n*i*.1,t.vz+=r*i*.1,!0;let c=n*Math.sin(t.face)+r*Math.cos(t.face),l=a.crit||t.st===`teeter`||t.st===`stun`||t.st===`sleep`||t.rec>0,u=l?A.crit:c>.55?A.backCrit:1,d=this.massRate(e,t,a.flat),f=A.crack0+A.crackK*t.crack,p=Math.min(24,i*d*u*(a.soft?Math.min(1,.55+f*.3):f)/this.grip(t));if(t.crack=Math.min(A.crackMax,t.crack+i*A.crackHit*Math.min(1.35,Math.max(.7,d))*(l?1.2:1)*(a.soft?A.crackSoft:1)*(1-A.helpCrack*this.help(t))),t.peak=Math.max(t.peak,t.crack),t.st===`sp`&&_e(this,t),t.loose=t.st===`teeter`,t.st=`hit`,t.t=.35+p*.07,t.atk=null,t.rec=0,t.vx=n*p+t.vx*.12,t.vz=r*p+t.vz*.12,t.face=Math.atan2(-n,-r),a.lift?(t.vy=a.lift,t.y=Math.max(t.y,.02),t.air=!0):p>this.hold(t)&&(t.vy=Math.min(5,p*.22),t.y=Math.max(t.y,.02)),e&&(t.hitBy=e.i,t.hitT=this.time,e.hits++,e.gauge=Math.min(1,e.gauge+A.gaugeHit*Math.min(1,p/9))),t.mochi>0&&p>8.5){t.mochi--,this.grow(t);let e=this.rng.range(0,6.28);this.spawnMochi(!1,`mochi`,t.x,t.z,Math.cos(e)*2.6-n*2,Math.sin(e)*2.6-r*2,6)}return a.quiet||this.emit({k:`hit`,a:e?.i??-1,d:t.i,x:o,z:s,pow:p,crit:l,dx:n,dz:r}),!0}massRate(e,t,n){return((e&&!n?e.m:1)/t.m)**+(this.phase===`final`?A.massFinal:A.massExp)}lethal(e,t,n,r,i=e.meter){if(t.guard||t.shield>0||t.atk?.armor||t.grace>0)return!1;let a=t.st===`teeter`||t.st===`stun`||t.st===`sleep`||t.rec>0,o=A.kb*e.a.p*(A.minPow+(1-A.minPow)*i)*(e.power>0?1.3:1)*this.massRate(e,t)*(a?A.crit:1)*(A.crack0+A.crackK*t.crack)/this.grip(t),s=this.stage.toVoid(t.x,t.z,n,r,9),c=this.hold(t),l=o>c?o*2*Math.min(5,o*.22)/A.gravity:0;return s<=l||o*o-2*A.slide*(s-l)>(t.st===`teeter`?0:c*c)}mend(e,t){e.crack=Math.max(0,e.crack-t)}stun(e,t,n,r=`stun`){!e.alive||e.guard||e.atk?.armor||e.ghost||e.grace>0||(e.shield>0?(e.shield=0,e.grace=Math.max(e.grace,.25),this.emit({k:`guard`,a:n?.i??-1,d:e.i,x:e.x,z:e.z,kind:`omamori`})):(e.st===`sp`&&_e(this,e),e.st===`hit`&&Math.hypot(e.vx,e.vz)>4?e.rec=Math.max(e.rec,.3):(e.st=r,e.t=t*(1-A.helpStun*this.help(e)),e.atk=null,e.vx*=.3,e.vz*=.3,n&&(e.hitBy=n.i,e.hitT=this.time),this.emit({k:`state`,u:e.i,st:r}))))}clash(e,t,n,r){let i=e.atk.kb*(e.m/t.m)**+A.massExp,a=t.atk.kb*(t.m/e.m)**+A.massExp;e.atk=t.atk=null,e.st=t.st=`run`,this.emit({k:`clash`,a:e.i,b:t.i,x:e.x+n*e.r,z:e.z+r*e.r,pow:i+a}),this.strike(e,t,n,r,i*A.clash/(e.m/t.m)**+A.massExp,{quiet:!0}),this.strike(t,e,-n,-r,a*A.clash/(t.m/e.m)**+A.massExp,{quiet:!0})}chain(e,t,n,r){if(e.st!==`hit`||e.pull>0||t.i===e.hitBy)return;let i=e.vx*n+e.vz*r;if(i<A.chainMin||t.st===`hit`&&t.vx*n+t.vz*r>i*.5)return;let a=e.hitBy>=0?this.units[e.hitBy]:null;a!==t&&(this.strike(a&&a.alive?a:null,t,n,r,i*A.chain*e.m**.5/(a&&a.alive?a.m**.5:1),{soft:!0}),e.vx-=n*i*.7,e.vz-=r*i*.7)}blast(e,t,n,r,i,a={}){let o=0;for(let s of this.units){if(s===e||!s.alive||s.ghost||s.y>1.2)continue;let c=s.x-t,l=s.z-n,u=Math.hypot(c,l);u>r+s.r||(u<.01?(c=Math.sin(s.face),l=Math.cos(s.face)):(c/=u,l/=u),a.cos!==void 0&&u>.3&&c*a.dx+l*a.dz<a.cos)||(o++,i>0&&this.strike(e,s,c,l,i*A.blast*(1-.42*Math.min(1,u/r)),{lift:a.lift,flat:!0,direct:!0}),a.stun&&this.stun(s,a.stun,e))}return this.decoys=this.decoys.filter(i=>i.by===e.i||Math.hypot(i.x-t,i.z-n)>r+.5||(this.emit({k:`pop`,x:i.x,z:i.z}),!1)),o}grow(e){let t=Math.min(e.mochi,A.mochiMax),n=e.sp?.kind===`puff`?1.75:1;e.m=e.a.m*(1+A.mochiMass*t)*(n>1?2.4:1),e.r=e.a.r*(1+A.mochiSize*t)*n}things(e){for(let t of this.mochi)if(t.t+=e,t.y>0||t.vy){t.vy=Math.max(-13,t.vy-A.gravity*e),t.y+=t.vy*e;let n=t.x+t.vx*e,r=t.z+t.vz*e;this.stage.ok(n,r)?(t.x=n,t.z=r):(t.vx*=-.5,t.vz*=-.5),t.y<=0&&(t.y=0,t.vy=t.vy<-6?-t.vy*.22:0,t.vy?(t.vx*=.5,t.vz*=.5):t.vx=t.vz=0)}for(let e of this.units)if(!(!e.alive||e.ghost||e.y>.9||e.st===`hit`||e.st===`held`))for(let t=this.mochi.length-1;t>=0;t--){let n=this.mochi[t];n.t<.45||n.y>.7||Math.hypot(n.x-e.x,n.z-e.z)>e.r+(n.kind===`mochi`?.42:.56)||(this.mochi.splice(t,1),this.pickup(e,n.kind))}for(let t=this.shots.length-1;t>=0;t--){let n=this.shots[t];n.t-=e,n.x+=n.vx*e,n.z+=n.vz*e;let r=n.t<=0;for(let e of this.units){if(r||!e.alive||e.i===n.by||e.ghost||e.y>1.1||n.hit.has(e.i)||Math.hypot(e.x-n.x,e.z-n.z)>e.r+n.r)continue;let t=Math.hypot(n.vx,n.vz)||1;n.hit.add(e.i);let i=e.guard?.kind===`reflect`||e.guard?.kind===`counter`||!e.guard&&e.shield>0;if(this.strike(this.units[n.by].alive?this.units[n.by]:null,e,n.vx/t,n.vz/t,n.kb,{flat:!0,direct:!0})&&n.kind===`tsuba`&&(e.slow=Math.max(e.slow,1.6)),i)n.vx*=-1,n.vz*=-1,n.by=e.i,n.hit.clear(),n.hit.add(e.i),n.t=.8;else if(n.bounce>0){n.bounce--;let e=null,i=6;for(let t of this.units){if(!t.alive||t.i===n.by||n.hit.has(t.i)||t.ghost)continue;let r=Math.hypot(t.x-n.x,t.z-n.z);r<i&&(i=r,e=t)}e?(n.vx=(e.x-n.x)/i*t,n.vz=(e.z-n.z)/i*t,n.t=.9):r=!0}else r=!0}r&&this.shots.splice(t,1)}for(let t=this.clouds.length-1;t>=0;t--){let n=this.clouds[t],r=this.units[n.by];if(n.t+=e,n.t>n.dur||n.kind===`calm`&&!r.alive){this.clouds.splice(t,1);continue}n.kind===`calm`&&(n.x=r.x,n.z=r.z);let i=n.r*Math.min(1,.4+n.t*1.5);for(let t of this.units){if(!t.alive||t.i===n.by||t.ghost||t.guard)continue;let r=t.x-n.x,a=t.z-n.z,o=Math.hypot(r,a)||.01;o>i+t.r*.5||(n.kind===`calm`?(t.calm=Math.max(t.calm,.3),t.st===`dash`&&(t.st=`run`,t.atk=null,t.rec=.2,t.vx*=.3,t.vz*=.3)):(t.dizzy=.35,t.slow=Math.max(t.slow,.12),t.hitBy=n.by,t.hitT=this.time,t.vx+=r/o*24*e,t.vz+=a/o*24*e))}}for(let t=this.decoys.length-1;t>=0;t--){let n=this.decoys[t];n.t-=e;let r=n.x+n.dx*4*e,i=n.z+n.dz*4*e;if(this.stage.toVoid(n.x,n.z,n.dx,n.dz,1.4)>=1.4)n.x=r,n.z=i;else{let e=this.rng.range(1.8,4.4),t=Math.sin(e),r=Math.cos(e);[n.dx,n.dz]=[n.dx*r-n.dz*t,n.dx*t+n.dz*r]}if(this.rng.next()<e*.7){let e=this.rng.range(-1.2,1.2),t=Math.sin(e),r=Math.cos(e);[n.dx,n.dz]=[n.dx*r-n.dz*t,n.dx*t+n.dz*r]}let a=n.t<=0||!this.stage.ok(n.x,n.z);for(let e of this.units)if(!a&&e.alive&&e.i!==n.by&&e.atk&&Math.hypot(e.x-n.x,e.z-n.z)<e.r+.5){a=!0;let t=this.units[n.by];e.atk.armor||(e.atk=null,e.st=`run`,this.stun(e,1,t))}a&&(this.emit({k:`pop`,x:n.x,z:n.z}),this.decoys.splice(t,1))}}support(){let e=this.units.filter(e=>e.alive&&!e.ghost&&!e.air&&e.st!==`held`&&e.y<=.02&&!this.stage.ok(e.x,e.z));for(let t of this.units)t.alive&&(this.stage.ok(t.x,t.z)?(t.safeX=t.x,t.safeZ=t.z,t.air&&!t.ghost&&t.y<=0&&t.vy<=0&&(t.air=!1)):t.air&&!t.ghost&&t.y<=0&&(t.air=!1,e.push(t)));if(!e.length)return;let t=e=>Math.hypot(e.x-e.safeX,e.z-e.safeZ);for(let n of[...new Set(e)].sort((e,n)=>t(n)-t(e))){if(this.phase!==`battle`&&this.phase!==`final`)return;this.drop(n)}}drop(e){if(e.a.sp===`hang`&&e.gauge>=1){e.gauge=0;let[t,n]=this.stage.inward(e.safeX,e.safeZ);if(e.st=`sp`,e.atk=null,e.sp={kind:`hang`,t:0,dur:.9,n:0,dx:t,dz:n,who:-1,tx:e.safeX+t*1.5,tz:e.safeZ+n*1.5,sx:e.safeX,sz:e.safeZ,done:new Set},!this.stage.ok(e.sp.tx,e.sp.tz)){let t=this.nearestTile(e.safeX,e.safeZ);t&&(e.sp.tx=t.x,e.sp.tz=t.z)}e.ghost=!0,e.vx=e.vz=0,this.emit({k:`sp`,u:e.i,kind:`hang`}),this.emit({k:`save`,u:e.i});return}let t=this.stage.at(e.x,e.z),n=!!t&&t.s===2&&Math.hypot(e.vx,e.vz)<5,r=e.hitBy>=0&&this.time-e.hitT<(n?1:A.koMemory)&&e.hitBy!==e.i?e.hitBy:-1;if(e.alive=!1,e.rank=this.alive,this.ranking[this.alive-1]=e.a.id,this.alive--,e.st=`fall`,e.koBy=r,e.atk=null,e.guard=null,e.sp=null,e.ghost=!1,e.outT=0,r>=0){let e=this.units[r];e.ko++,e.alive&&(e.gauge=Math.min(1,e.gauge+A.gaugeKo))}this.emit({k:`ko`,u:e.i,by:r,rank:e.rank,x:e.x,z:e.z,floor:n});let i=Math.min(6,1+Math.floor(e.mochi*.6)),[a,o]=this.stage.inward(e.safeX,e.safeZ);if(this.phase!==`final`||this.alive>2)for(let t=0;t<i;t++)this.spawnMochi(!1,`mochi`,e.safeX+a*.4,e.safeZ+o*.4,a*this.rng.range(1.5,4.5)+this.rng.range(-1.5,1.5),o*this.rng.range(1.5,4.5)+this.rng.range(-1.5,1.5),6.5);if(this.phase===`battle`&&this.alive===12){this.setPhase(`stop`);for(let e of this.units)e.alive&&(e.sp&&_e(this,e),Object.assign(e,{st:`run`,atk:null,guard:null,ghost:!1,air:!1,aim:0,ix:0,iz:0,shield:0,omiki:0,koma:0,haste:0}),e.komaHit.clear());this.shots=[]}else if(this.phase===`final`&&this.alive===1){let e=this.units.find(e=>e.alive);e.rank=1,this.ranking[0]=e.a.id,e.sp&&_e(this,e),Object.assign(e,{st:`run`,vx:0,vz:0,y:0,vy:0,ghost:!1,air:!1,atk:null,guard:null,aim:0,power:0,slow:0,dizzy:0,calm:0,grace:0,shield:0,omiki:0,koma:0,haste:0}),e.komaHit.clear(),this.mochi=[],this.shots=[],this.clouds=[],this.decoys=[],this.setPhase(`end`)}}pickup(e,t){switch(t){case`mochi`:e.mochi+=1,e.gauge=Math.min(1,e.gauge+A.gaugeMochi),this.mend(e,A.mend),this.grow(e),this.emit({k:`eat`,u:e.i,kind:t});return;case`bag`:e.mochi+=3,e.gauge=1,this.mend(e,999),this.grow(e),this.emit({k:`eat`,u:e.i,kind:t});return;case`omamori`:e.shield=1,this.mend(e,8),this.emit({k:`eat`,u:e.i,kind:t});return;case`omiki`:e.power=Math.max(e.power,A.omikiT),e.omiki=Math.max(e.omiki,A.omikiT),this.emit({k:`eat`,u:e.i,kind:t});return;case`koma`:e.koma=Math.max(e.koma,A.komaT),e.komaHit.clear(),this.emit({k:`eat`,u:e.i,kind:t});return;case`soba`:e.haste=Math.max(e.haste,A.sobaT),this.mend(e,12),this.emit({k:`eat`,u:e.i,kind:t});return;case`hanabi`:e.grace=Math.max(e.grace,.3),e.vy=Math.max(e.vy,2.2),this.blast(e,e.x,e.z,A.hanabiR,A.hanabiKb,{lift:4.2,stun:.35}),this.emit({k:`boom`,u:e.i,x:e.x,z:e.z,r:A.hanabiR,kind:`hanabi`}),this.emit({k:`eat`,u:e.i,kind:t});return;case`omikuji`:{let n=this.rng.next(),r;n<.22?(r=`daikichi`,this.mend(e,999),e.gauge=1,e.power=Math.max(e.power,5),e.shield=1):n<.55?(r=`chukichi`,this.mend(e,30),e.gauge=Math.min(1,e.gauge+.35),e.power=Math.max(e.power,4)):n<.8?(r=`suekichi`,e.mochi+=1,this.mend(e,15),this.grow(e),e.haste=Math.max(e.haste,3.5)):(r=`kyo`,e.crack=Math.min(A.crackMax,e.crack+18),e.peak=Math.max(e.peak,e.crack),e.dizzy=Math.max(e.dizzy,2),e.gauge=Math.min(1,e.gauge+.2)),this.emit({k:`eat`,u:e.i,kind:t,luck:r});return}default:return t}}nearestTile(e,t){let n,r=1/0;for(let i of this.stage.tiles)if(i.s===0){let a=Math.hypot(i.x-e,i.z-t);a<r&&(r=a,n=i)}return n}settle(e){for(let t of this.units){if(!t.alive)continue;let n=Math.exp(-e*7);t.vx*=n,t.vz*=n,t.vy-=A.gravity*e,t.y=Math.max(0,t.y+t.vy*e),t.y<=0&&(t.vy=0);let r=t.x+t.vx*e,i=t.z+t.vz*e;this.stage.ok(r,i)?(t.x=r,t.z=i):(t.vx=t.vz=0,this.stage.ok(t.x,t.z)||(t.x+=(t.safeX-t.x)*.3,t.z+=(t.safeZ-t.z)*.3))}}lots(){let e=this.rng.shuffle(this.units.filter(e=>e.alive));for(let t of e){if(this.alive<=1)break;t.alive=!1,t.st=`out`,t.rank=this.alive,this.ranking[this.alive-1]=t.a.id,this.alive--}let t=this.units.find(e=>e.alive);t&&(t.rank=1,this.ranking[0]=t.a.id),this.phase=`end`,this.pt=0}ceremony(){this.setPhase(`ceremony`),this.stage=new ae(`maru`,this.rng,4),this.mochi=[],this.shots=[],this.clouds=[],this.decoys=[],this.bell=0;let e=this.rng.shuffle(this.units.filter(e=>e.alive));if(!this.online){let t=e.findIndex(e=>e.player);t>0&&([e[0],e[t]]=[e[t],e[0]])}this.seats=e.map(e=>e.i),e.forEach((e,t)=>{e.sp&&_e(this,e);let n=t/12*Math.PI*2,r=4.7;e.x=e.px=Math.sin(n)*r,e.z=e.pz=Math.cos(n)*r,e.y=e.py=0,e.vx=e.vz=e.vy=0,e.face=Math.atan2(-e.x,-e.z),e.safeX=e.x,e.safeZ=e.z,Object.assign(e,{st:`run`,t:0,rec:0,atk:null,guard:null,sp:null,ghost:!1,air:!1,hide:0,calm:0,slow:0,power:0,dizzy:0,meter:1,hitBy:-1,hitT:-99,aim:0,gauge:Math.max(e.gauge,.5)}),e.brain&&(e.brain.target=-1,e.brain.next=0,e.brain.wind=0,e.brain.hold=1+this.rng.next()*2),this.mend(e,999),this.grow(e)})}fallers(e){for(let t of this.units)t.st===`fall`&&(t.outT+=e,t.vy-=A.gravity*e,t.y+=t.vy*e,t.x+=t.vx*e,t.z+=t.vz*e,t.vx*=.99,t.vz*=.99,t.outT>1.8&&(t.st=`out`))}finish(e=400){this.auto=!0;let t=this.time+e;for(;this.phase!==`end`&&this.time<t;)this.step(),this.events.length=0}},lt=[.5,-.5,1,-1,1.35,-1.35],ut=class{x=0;z=0;dash=!1;sp=!1;on=!1;device=matchMedia(`(pointer:coarse)`).matches?`touch`:`key`;stick=null;id=-1;t0=0;far=0;keys=new Set;pads=[];noPad=!1;constructor(e){e.addEventListener(`pointerdown`,t=>{if(this.on){if(t.preventDefault(),this.device=t.pointerType===`mouse`?`mouse`:`touch`,this.id>=0||t.button===2)this.sp=!0;else{this.id=t.pointerId,this.t0=t.timeStamp,this.far=0,this.stick={bx:t.clientX,by:t.clientY,x:t.clientX,y:t.clientY};try{e.setPointerCapture(t.pointerId)}catch{}}}}),e.addEventListener(`pointermove`,e=>{let t=this.stick;if(e.pointerId!==this.id||!t)return;t.x=e.clientX,t.y=e.clientY;let n=t.x-t.bx,r=t.y-t.by,i=Math.hypot(n,r);this.far=Math.max(this.far,i),i>58&&(t.bx+=n*(1-58/i),t.by+=r*(1-58/i),n=t.x-t.bx,r=t.y-t.by),this.aim(n,r)});let t=(e,t)=>{if(e.pointerId!==this.id)return;let n=this.stick;if(this.id=-1,this.stick=null,!n)return;let r=Math.hypot(n.x-n.bx,n.y-n.by),i=e.timeStamp-this.t0<320&&this.far<15;!t&&this.on&&(i?this.sp=!0:r>14&&(this.dash=!0,this.held=[this.x,this.z])),this.x=this.z=0};e.addEventListener(`pointerup`,e=>t(e,!1)),e.addEventListener(`pointercancel`,e=>t(e,!0)),e.addEventListener(`contextmenu`,e=>e.preventDefault()),addEventListener(`keydown`,e=>{if(!this.on||e.isComposing)return;let t=e.code;(dt[t]||ft.has(t)||pt.has(t))&&(e.preventDefault(),this.device=`key`),e.repeat||(this.keys.add(t),ft.has(t)&&(this.dash=!0),pt.has(t)&&(this.sp=!0))}),addEventListener(`keyup`,e=>this.keys.delete(e.code)),addEventListener(`blur`,()=>this.reset())}held=null;aim(e,t){let n=Math.hypot(e,t);if(n<7){this.x=this.z=0;return}let r=Math.min(1,(n-5)/32);this.x=e/n*r,this.z=t/n*r}reset(){this.keys.clear(),this.x=this.z=0,this.dash=this.sp=!1,this.stick=null,this.id=-1,this.held=null}gamepad(){if(this.noPad)return null;try{return navigator.getGamepads?.().find(e=>e?.connected)??null}catch{return this.noPad=!0,null}}take(){let{x:e,z:t}=this;if(this.id<0){let n=0,r=0;for(let e of this.keys){let t=dt[e];t&&(n+=t[0],r+=t[1])}let i=this.gamepad();if(i){Math.hypot(i.axes[0],i.axes[1])>.25&&(n=i.axes[0],r=i.axes[1],this.device=`key`);let e=i.buttons.map(e=>e.pressed);e[0]&&!this.pads[0]&&(this.dash=!0),(e[1]&&!this.pads[1]||e[2]&&!this.pads[2])&&(this.sp=!0),this.pads=e}let a=Math.hypot(n,r);a>1&&(n/=a,r/=a),e=n,t=r}this.dash&&this.held&&([e,t]=this.held);let n={x:e,z:t,dash:this.dash,sp:this.sp};return this.dash=this.sp=!1,this.held=null,n}},dt={ArrowUp:[0,-1],KeyW:[0,-1],ArrowDown:[0,1],KeyS:[0,1],ArrowLeft:[-1,0],KeyA:[-1,0],ArrowRight:[1,0],KeyD:[1,0]},ft=new Set([`Space`,`KeyJ`,`KeyZ`]),pt=new Set([`KeyE`,`KeyX`,`KeyK`,`ShiftLeft`,`ShiftRight`,`Enter`]),mt=class{step=0;t=0;n=0;hold=null;bell=!1;mend=!1;on(e){e===`dash`?this.step===1&&this.n++:e===`sp`?this.step===2&&(this.step=3,this.t=0):this.bell||(this.bell=!0,this.hold={t:3.4,m:[`外がわの床が、くずれる`,`鐘が鳴ったら、まんなかへ`]})}update(e,t,n){if(this.hold){if(this.hold.t-=e,this.hold.t>0)return this.hold.m;this.hold=null}return this.t+=e,this.step===0?(Math.hypot(t.vx,t.vz)>2&&(this.n+=e),this.n>.9&&(this.step=1,this.n=0,this.t=0),[n?`WASDか矢印で、走る`:`なぞって、走る`,``]):this.step===1?(this.n>=2&&(this.step=2,this.t=0),[n?`Spaceで、体当たり`:`指をはなして、体当たり`,`足もとの金の輪がたまるほど、強く当たる`]):!this.mend&&t.crack>34&&(this.step===3||t.gauge<1)?(this.mend=!0,this.hold={t:4,m:[`もちを食べると、ひびが直る`,`ひびが多いほど、遠くへ飛ばされる`]},this.hold.m):this.step===2?t.gauge<1?(this.t=0,null):(this.t>9&&(this.step=3),[n?`Eで、特技`:`ちょんと押して、特技`,`${t.a.spName}：${t.a.spDesc}`]):null}},ht=`https://juunishi-mp.shinpoyo.com`;function gt(e){let t=(e??``).trim()||``;return t?t.replace(/^ws:/i,`http:`).replace(/^wss:/i,`https:`).replace(/\/+$/,``):typeof location<`u`&&(location.hostname===`127.0.0.1`||location.hostname===`localhost`)&&location.port!==``?`http://127.0.0.1:8787`:ht}var _t=e=>e.replace(/^http:/i,`ws:`).replace(/^https:/i,`wss:`),vt=class{base;ws=null;pingTimer=null;lastX=0;lastZ=0;lastSent=0;pingN=1;onMessage=()=>void 0;onClose=()=>void 0;constructor(e){this.base=gt(e)}async status(){let e=new AbortController,t=setTimeout(()=>e.abort(),3500);try{let t=await fetch(`${this.base}/api/status`,{signal:e.signal,cache:`no-store`});return t.ok?await t.json():null}catch{return null}finally{clearTimeout(t)}}async connectPublic(e,t){let n=await this.fetchJson(`/api/match`,`GET`);await this.open(`public`,n.room,e,t)}async createPrivate(e,t){let n=await this.fetchJson(`/api/room`,`POST`);return await this.open(`private`,n.room,e,t),n.room}async joinPrivate(e,t,n){let r=me(e);if(r.length<4)throw Error(`合言葉は4文字以上で入れてください。`);await this.open(`private`,r,t,n)}async fetchJson(e,t){let n=new AbortController,r=setTimeout(()=>n.abort(),6e3);try{let r=await fetch(`${this.base}${e}`,{method:t,signal:n.signal,cache:`no-store`});if(!r.ok)throw Error(`サーバーにつながりませんでした。`);return await r.json()}catch(e){throw e.name===`AbortError`?Error(`通信に時間がかかりすぎました。`):Error(`通信サーバーにつながりませんでした。少し待ってからもう一度お試しください。`)}finally{clearTimeout(r)}}open(e,t,n,r){this.close();let i=new URLSearchParams({mode:e,room:t,name:n,animal:r}),a=`${_t(this.base)}/ws?${i.toString()}`;return new Promise((e,t)=>{let n=!1,r=new WebSocket(a);this.ws=r;let i=setTimeout(()=>{n||(n=!0,r.close(),t(Error(`部屋への接続が時間切れになりました。`)))},7e3);r.onopen=()=>{clearTimeout(i),n||(n=!0,e()),this.pingTimer=setInterval(()=>this.send({t:`ping`,n:this.pingN++}),2e4)},r.onmessage=e=>{if(typeof e.data==`string`)try{this.onMessage(JSON.parse(e.data))}catch{}},r.onerror=()=>{n||(clearTimeout(i),n=!0,t(Error(`通信サーバーにつながりませんでした。`)))},r.onclose=e=>{clearTimeout(i),this.pingTimer&&=(clearInterval(this.pingTimer),null),this.ws===r&&(this.ws=null),n?this.onClose(e.reason||``):(n=!0,t(Error(`部屋に入れませんでした。`)))}})}send(e){if(this.ws&&this.ws.readyState===WebSocket.OPEN)try{this.ws.send(JSON.stringify(e))}catch{}}sendInput(e,t,n,r,i){let a=Math.round(e*100)/100,o=Math.round(t*100)/100,s=a===0&&o===0&&(this.lastX!==0||this.lastZ!==0),c=Math.hypot(a-this.lastX,o-this.lastZ)>.045;if(!n&&!r&&!s&&(!c||i-this.lastSent<65))return;this.lastX=a,this.lastZ=o,this.lastSent=i;let l={t:`in`,x:a,z:o};n&&(l.d=1),r&&(l.s=1),this.send(l)}resetInput(){this.lastX=this.lastZ=0,this.lastSent=0}close(){this.pingTimer&&=(clearInterval(this.pingTimer),null);let e=this.ws;if(this.ws=null,e){e.onopen=e.onmessage=e.onerror=e.onclose=null;try{e.close(1e3)}catch{}}this.resetInput()}},yt=`juunishi.save`,bt=()=>({v:1,unlocked:[...O],best:{},wins:{},zodiac:[...w],level:0,games:0,seats:0,mute:!1,shake:!0,tut:!1,intro:!1,birth:0,last:`neko`,name:``});function xt(e){let t=bt();if(!e||typeof e!=`object`)return t;let n=e,r=e=>typeof e==`string`&&e in D,i=(e,t,n,r)=>typeof e==`number`&&Number.isFinite(e)?Math.max(t,Math.min(n,Math.round(e))):r,a=(e,t,n)=>Object.fromEntries(Object.entries(e&&typeof e==`object`?e:{}).filter(([e,t])=>r(e)&&typeof t==`number`&&Number.isFinite(t)).map(([e,r])=>[e,i(r,t,n,t)])),o=Array.isArray(n.zodiac)?[...new Set(n.zodiac.filter(r))]:[];return{v:1,unlocked:[...new Set([...O,...Array.isArray(n.unlocked)?n.unlocked.filter(r):[]])],best:a(n.best,1,E.length),wins:a(n.wins,1,99999),zodiac:o.length===12?o:t.zodiac,level:i(n.level,0,9,0),games:i(n.games,0,1e6,0),seats:i(n.seats,0,1e6,0),mute:n.mute===!0,shake:n.shake!==!1,tut:n.tut===!0,intro:n.intro===!0,birth:typeof n.birth==`number`&&n.birth>=1900&&n.birth<=2100?Math.round(n.birth):0,last:r(n.last)?n.last:t.last,name:typeof n.name==`string`?[...n.name.replace(/[\r\n\t]/g,``).trim()].slice(0,8).join(``):``}}function St(){try{return xt(JSON.parse(localStorage.getItem(yt)??`null`))}catch{return bt()}}function Ct(e){try{localStorage.setItem(yt,JSON.stringify(e))}catch{}}function wt(e,t,n,r){let i=[...new Set(r)].filter(t=>!e.unlocked.includes(t));e.unlocked.push(...i),e.games++,n<=12&&e.seats++,e.best[t]=Math.min(e.best[t]??99,n),n===1&&(e.wins[t]=(e.wins[t]??0)+1);let a=e.level;return e.level=Math.max(0,Math.min(9,e.level+(n===1?2:n<=12?1:n>=25?-1:0))),e.last=t,e.tut=!0,{joined:i,level:[a,e.level]}}function Tt(e,t){let n=t.slice(0,12).filter(e=>!!e);new Set(n).size===12&&(e.zodiac=n)}var Et=`十二支、解散。`,en=[`序ノ口`,`序二段`,`三段目`,`幕下`,`十両`,`前頭`,`小結`,`関脇`,`大関`,`横綱`],tn=e=>e.getMonth()===0?e.getFullYear():e.getFullYear()+1,nn=e=>w[((e-2020)%12+12)%12],rn=(e,t,n)=>n[((e-t)%12+12)%12],an=e=>[...String(e)].map(e=>`〇一二三四五六七八九`[Number(e)]).join(``),on=e=>{let t=e-2018,n=`〇一二三四五六七八九`;return t===1?`令和元年`:`令和${t<10?n[t]:`${t>=20?n[Math.floor(t/10)]:``}十${t%10?n[t%10]:``}`}年`},sn=[`一`,`二`,`三`,`四`,`五`,`六`,`七`,`八`,`九`,`十`,`十一`,`十二`],cn=e=>`${sn[e-1]}番手`;function ln(e,t){let n=tn(t);return e===nn(n)?t.getMonth()===0?`今年の担当です。始まったばかりなんですが。`:`来年の担当でした。急に言われても困ります。`:e===nn(n-1)?t.getMonth()===0?`去年の担当です。やっと休めると思っていました。`:`今年の担当です。まだ任期中なんですが。`:D[e].pr}var un={nezumi:`背中が、どこにもありませんでした。`,ushi:`ゆっくり歩いて帰ります。`,tora:`屏風に戻ります。`,usagi:`油断は、していません。`,tatsu:`そもそも、いませんでした。`,hebi:`足があれば、ふんばれました。`,uma:`急いで来て、急いで落ちました。`,hitsuji:`眠れない夜になりそうです。`,saru:`木からは、落ちたことがあります。`,tori:`飛べることを忘れていました。`,inu:`帰れとは言われていません。`,inoshishi:`曲がれませんでした。`,neko:`今回は、日づけは合っていました。`,kitsune:`これは幻です。`,tanuki:`落ちたふりです。`,kuma:`では、冬眠します。`,panda:`白黒つきました。`,zou:`床が、弱かったと思います。`,kirin:`首の差でした。`,raion:`王さまの椅子は、まだあります。`,kaba:`あいた口がふさがりません。`,sai:`つのは、折れていません。`,gorira:`三票、どこへ行きましたか。`,kangaruu:`ポケットの中も落ちました。`,koara:`ちょうど眠くなってきました。`,namakemono:`やっと休めます。`,kapibara:`いいお湯でした。`,arupaka:`つばは、わざとではありません。`,pengin:`飛べないことを、いま思い出しました。`,fukurou:`夜は、これからです。`,tsuru:`あと九百年ほど待ちます。`,hashibirokou:`…………。`,shika:`せんべいが降ってきません。`,kame:`来月には着きます。`,kaeru:`井戸に帰ります。`,wani:`うさぎの背中は、ふんでいません。`,kamereon:`落ちたことに、だれも気づきません。`,harinezumi:`ねずみさんの巻きぞえです。`,arumajiro:`丸まったままで失礼します。`,mogura:`下のほうが落ちつきます。`,risu:`推薦状、いま見つかりました。`,sukanku:`みなさん、どうして離れるんですか。`,rakko:`手をつないでくれるかたを、さがしています。`,buta:`海外では受かっています。`,fugu:`当たりませんでした。`,tako:`足は、まだ七本つかまっています。`,kabuto:`夏に、もう一度お願いします。`,katatsumuri:`家ごと落ちました。`},dn=e=>un[e];function fn(e,t){return e===1?`${t}年を、よろしくお願いします。`:e<=3?`惜しいところでした。たいへん惜しい。`:e<=12?`十二支です。胸をはってください。`:e===13?`あと一匹でした。こういうこともあります。`:e<=20?`名前は、おぼえました。`:e<=36?`また十二年後に、お会いしましょう。`:e<=47?`お早いお帰りで。`:`まだ、始まったばかりです。`}var pn=`"Kaisei Tokumin","Hiragino Mincho ProN","Yu Mincho",serif`,mn=`"Zen Maru Gothic","Hiragino Maru Gothic ProN","Yu Gothic",sans-serif`;function hn(e,t,n,r,i,a,o){e.font=`800 ${i}px ${pn}`,e.textAlign=`center`,e.textBaseline=`middle`,[...t].forEach((t,s)=>{let c=r+i*a*s+i/2;t===`ー`?(e.save(),e.translate(n,c),e.rotate(Math.PI/2),e.scale(1,-1),o(t,0,0),e.restore()):o(t,n,c)})}function gn(e,t,n,r,i,a){e.beginPath(),e.roundRect(t,n,r,i,a)}async function _n(e,t){let n=e.width,r=e.height,i=e.getContext(`2d`),a=t.ranking.slice(0,12),o=D[a[0]];i.lineJoin=`round`,hn(i,`謹賀新年`,128,62,128,1.03,(e,t,n)=>{i.shadowColor=`rgba(90,30,10,.35)`,i.shadowBlur=14,i.strokeStyle=`#fffaf0`,i.lineWidth=20,i.strokeText(e,t,n),i.shadowBlur=0,i.fillStyle=`#cc2a18`,i.fillText(e,t,n)}),hn(i,`${an(t.first)}年　${o.name}年`,246,74,40,1.12,(e,t,n)=>{i.strokeStyle=`rgba(255,250,240,.95)`,i.lineWidth=9,i.strokeText(e,t,n),i.fillStyle=`#3a1a10`,i.fillText(e,t,n)});let s=1052,c=n-88,l=r-s-44;i.shadowColor=`rgba(40,10,0,.45)`,i.shadowBlur=30,i.shadowOffsetY=8,gn(i,44,s,c,l,20),i.fillStyle=`#faf3e3`,i.fill(),i.shadowColor=`transparent`,i.shadowBlur=0,i.shadowOffsetY=0,i.strokeStyle=`#c99a3c`,i.lineWidth=3,gn(i,54,1062,c-20,l-20,13),i.stroke(),i.textAlign=`center`,i.textBaseline=`middle`,i.font=`800 31px ${pn}`,i.fillStyle=`#21150f`,i.fillText(`新しい十二支`,n/2,1096),i.fillStyle=`#c9a45a`,i.fillRect(78,1095,n/2-108-44-34,2),i.fillRect(n/2+108,1095,n/2-108-44-34,2),a.forEach((e,n)=>{let r=D[e],a=(c-48)/6,o=68+a*(n%6+.5),s=1124+Math.floor(n/6)*128;e===t.me&&(i.strokeStyle=`#cc2a18`,i.lineWidth=3.5,gn(i,o-a/2+5,s-1,a-10,124,13),i.stroke()),gn(i,o-29,s+7,58,58,13),i.fillStyle=n===0?`#dca640`:`#cf3420`,i.fill(),i.fillStyle=`#fffaf0`,i.font=`800 37px ${pn}`,i.fillText(r.seal,o,s+7+29+1),i.fillStyle=`#21150f`,function(e,t,n,r,i){e.font=i.replace(`#`,`26`);let a=e.measureText(t).width;a>n&&(e.font=i.replace(`#`,String(Math.floor(r*n/a))))}(i,r.name,a-20,26,`800 #px ${pn}`),i.fillText(r.name,o,s+84),i.fillStyle=`#7a6552`,i.font=`700 19px ${mn}`,i.fillText(`${t.first+n}年`,o,s+109)}),i.textBaseline=`alphabetic`;let u=D[t.me],d=s+l-26;return i.textAlign=`left`,i.font=`700 21px ${mn}`,i.fillStyle=`#5a4636`,i.fillText(`立候補した${u.name}は、${t.rank<=12?`${cn(t.rank)}で当選`:`${t.rank}位で落選`}。`,78,d),i.textAlign=`right`,i.font=`800 23px ${pn}`,i.fillStyle=`#cc2a18`,i.fillText(Et,n-44-32,d),new Promise((t,n)=>e.toBlob(e=>e?t(e):n(Error(`画像にできない`)),`image/png`))}function B(e,t=``,...n){let r=document.createElement(e);t&&(r.className=t);for(let e of n)e&&r.append(e);return r}var vn=e=>{let t=document.createElement(`template`);return t.innerHTML=e,t.content.firstElementChild};function V(e,t,n,r){let i=B(`button`,e,t);return i.type=`button`,r&&i.setAttribute(`aria-label`,r),i.addEventListener(`click`,()=>{yn.fn(e.includes(`cta`)?`go`:`tap`),n()}),i}var yn={fn:()=>{}},bn=(e,t)=>{let n=2*Math.PI*e;return`<circle cx="50" cy="50" r="${e}" fill="none" stroke="#e8b64c" stroke-width="${t}" stroke-linecap="round" stroke-dasharray="${n}" stroke-dashoffset="${n}" transform="rotate(-90 50 50)" class="pg"/>`},xn=class{el=B(`div`,`s hud`);cnt=B(`b`);lab=B(`span`);lab2=B(`span`);bar=B(`i`);plate;seats=B(`div`,`seats`);bell=B(`div`,`bell`);bellN=B(`em`);bellP;spb;spP;hibi=B(`b`);hibiW;moc=B(`b`);kos=B(`b`);box=B(`div`,`me3`);tick=B(`div`,`tick`);teachEl=B(`div`,`teach`);vig=B(`div`,`vig`);stick=B(`div`,`stick`,B(`i`));q=[];nt=0;last={};hurt=0;constructor(e,t){this.plate=B(`div`,`plate`,B(`div`,`cnt`,this.lab,this.cnt,this.lab2),B(`div`,`bar`,this.bar,B(`u`)),this.seats),this.bell.append(vn(`<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="47" fill="#1a0d0d" fill-opacity=".78"/><circle cx="50" cy="50" r="44" fill="none" stroke="#4a2b28" stroke-width="6"/>${bn(44,6)}<path d="M50 17c-4 0-5 3-5 6-12 2-17 11-17 24v22h-4v6h52v-6h-4V47c0-13-5-22-17-24 0-3-1-6-5-6z" fill="#b98232"/><path d="M28 60h44M28 66h44M33 40h34" stroke="#7c5114" stroke-width="2.4"/></svg>`),this.bellN),this.bellP=this.bell.querySelector(`.pg`),this.bell.setAttribute(`aria-label`,`次の鐘まで`);let n=e?D[e]:null;this.spb=B(`button`,`spb`),this.spb.type=`button`,this.spb.append(vn(`<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="46" fill="#1a0d0d" fill-opacity=".8"/><circle cx="50" cy="50" r="37" fill="#3a1c1a" class="in"/><circle cx="50" cy="50" r="43" fill="none" stroke="#4a2b28" stroke-width="8"/>${bn(43,8)}</svg>`),B(`b`,``,n?.seal??``),B(`span`,``,n?.spName??``)),this.spP=this.spb.querySelector(`.pg`),this.spb.addEventListener(`pointerdown`,e=>{e.preventDefault(),t.sp()}),this.spb.setAttribute(`aria-label`,`特技：${n?.spName??``}`);let r=e=>vn(`<svg viewBox="0 0 24 24">${e}</svg>`);this.hibiW=B(`div`,`hibi`,r(`<path d="M12 2c5 3 8 7 8 12a8 8 0 0 1-16 0c0-5 3-9 8-12z" fill="#fff4dc"/><path d="M12 4l-2 6 4 3-3 7" fill="none" stroke="#3a1008" stroke-width="2" stroke-linejoin="round"/>`),`ひび`,this.hibi),this.box.append(this.hibiW,B(`div`,``,r(`<ellipse cx="12" cy="17" rx="9" ry="5" fill="#fff"/><ellipse cx="12" cy="11" rx="6.5" ry="4" fill="#fff6e6"/><circle cx="12" cy="6" r="3" fill="#f28a1c"/>`),`もち`,this.moc),B(`div`,``,r(`<path d="M3 13l6-6 3 3 5-5 4 4-9 10z" fill="#ff6a4c"/><path d="M4 20h16" stroke="#e8b64c" stroke-width="2.4"/>`),`落とした`,this.kos)),this.stick.hidden=!0,this.el.append(this.vig,this.plate,this.bell,V(`pause`,``,t.pause,`ひとやすみ`),this.tick,this.teachEl,this.stick),n&&this.el.append(this.box,this.spb)}set(e,t,n){this.last[e]!==t&&(this.last[e]=t,n())}update(e,t,n,r){let i=e.phase===`final`||e.phase===`end`||e.phase===`ceremony`;this.set(`fin`,i,()=>{this.plate.classList.toggle(`fin`,i),this.lab.textContent=i?`十二支、順番決め　残り`:`残り`}),this.set(`alive`,e.alive,()=>{this.cnt.textContent=String(e.alive),this.bar.style.transform=`scaleX(${e.alive/48})`,i&&this.seat(e,t)});let a=e.alive-12;this.set(`d`,i?-1:a,()=>{this.lab2.textContent=i?`匹`:a>0?`匹　当選まで あと${a}`:`匹`}),i&&this.last.seat!==e.seats.length&&(this.last.seat=e.seats.length,this.seat(e,t));let o=e.phase===`battle`||e.phase===`final`?e.nextBell():-1,s=o>=0&&o<3.4;if(this.set(`bv`,o>=0,()=>{this.bell.style.visibility=o>=0?`visible`:`hidden`}),o>=0){this.span=Math.max(this.span,o),o>this.lastNb+1&&(this.span=o),this.lastNb=o;let e=2*Math.PI*44;this.set(`bp`,Math.round(o/this.span*60),()=>{this.bellP.style.strokeDashoffset=String(-e*(1-o/this.span))})}if(this.set(`bn`,s?Math.ceil(o):0,()=>{this.bellN.textContent=s?String(Math.ceil(o)):``,this.bell.classList.toggle(`near`,s)}),t){let e=2*Math.PI*43,r=Math.round(t.gauge*80)/80,i=t.gauge>=1&&t.alive;this.set(`g`,r,()=>{this.spP.style.strokeDashoffset=String(e*(1-r))}),this.set(`ok`,i,()=>this.spb.classList.toggle(`ok`,i));let a=Math.round(Math.min(120,t.crack)/1.2);this.set(`c`,a,()=>{a>(this.last.c0??0)&&(this.hurt=.5),this.last.c0=a,this.hibi.textContent=`${a}`,this.hibiW.className=`hibi${a>=62?` d`:a>=34?` w`:``}`}),this.set(`m`,t.mochi,()=>{this.moc.textContent=String(t.mochi)}),this.set(`k`,t.ko,()=>{this.kos.textContent=String(t.ko)}),this.hurt=Math.max(0,this.hurt-n*1.6),this.set(`v`,Math.round(this.hurt*20),()=>{this.vig.style.opacity=String(this.hurt*1.3)}),this.set(`al`,t.alive,()=>{this.box.hidden=!t.alive,this.spb.hidden=!t.alive})}if(this.set(`st`,!!r,()=>{this.stick.hidden=!r}),r&&(this.stick.style.left=`${r.bx}px`,this.stick.style.top=`${r.by}px`,this.stick.firstChild.style.transform=`translate(${r.x-r.bx}px,${r.y-r.by}px)`),this.nt-=n,this.nt<=0){let e=this.q.shift();e?(this.tick.replaceChildren(B(`p`,e.me?`me`:``,B(`b`,``,e.tag),B(`span`,``,e.text))),this.nt=(this.q.length>1?1.25:2.1)+e.text.length*.02):this.nt<-.4&&this.tick.firstChild&&this.tick.replaceChildren()}}deny(){this.spb.classList.remove(`no`),this.spb.offsetWidth,this.spb.classList.add(`no`)}span=1;lastNb=-1;seat(e,t){e.seats.length&&this.seats.replaceChildren(...e.seats.map(n=>{let r=e.units[n];return B(`span`,`${r===t?`me`:``}${r.alive?``:` x`}`,r.a.seal)}))}news(e,t,n=!1,r=0){for(this.q.push({tag:e,text:t,me:n,pri:r});this.q.length>3;){let e=0;this.q.forEach((t,n)=>{t.pri<this.q[e].pri&&(e=n)}),this.q.splice(e,1)}}tk=``;teach(e,t=``){let n=`${e??``}|${t}`;n!==this.tk&&(this.tk=n,this.teachEl.replaceChildren(...e?[B(`div`,``,e,t?B(`small`,``,t):null)]:[]))}},Sn=(e,t=``)=>B(`span`,`seal ${t}`,D[e].seal),Cn=e=>{let t=B(`b`,``,D[e].name);return t.style.setProperty(`--n`,String(D[e].name.length)),t};function wn(e,t,n){let r=t.getFullYear(),i=e.zodiac.some((e,t)=>e!==w[t]),a=V(`sub`,e.mute?`音 なし`:`音 あり`,()=>{a.textContent=n.mute()?`音 なし`:`音 あり`});return B(`div`,`s title`,B(`div`,`gogai kami`,B(`span`,`tag`,`号外`),B(`h1`,``,B(`span`,``,`十二支、`),B(`span`,``,`解散。`)),B(`p`,``,`${on(r)}${t.getMonth()===11&&t.getDate()===31?`大晦日`:``}、神様が突然の発表。`,B(`br`),`新しい十二匹は、雲の上の押し合いで決める。`)),B(`div`,`foot`,B(`div`,`now`,B(`b`,``,i?`いまの十二支`:`現職`),...e.zodiac.map(e=>Sn(e))),V(`cta`,`立候補する`,n.go),V(`cta2`,`みんなで対戦`,n.online),B(`div`,`row`,B(`span`,`sub bz`,`番付`,B(`b`,``,en[e.level])),a,V(`sub`,`しおり`,n.menu))))}var Tn=(e,t)=>{let n=t=>e===`p`?t.p*t.m**A.massExp:t[e],r=n(D[t]),i=E.filter(e=>n(e)<r-1e-9).length;return Math.min(5,1+Math.floor(i/E.length*5))};function En(e,t,n,r){let i=n,a=B(`div`,`nm`),o=B(`header`),s=B(`dl`),c=B(`div`,`grid touch`),l=new Map,u=V(`cta sm`,`届け出る`,()=>{e.unlocked.includes(i)&&r.go(i)}),d=[...E].sort((t,n)=>Number(e.unlocked.includes(n.id))-Number(e.unlocked.includes(t.id))),f=e=>{let t=d.findIndex(e=>e.id===i);p(d[(t+e+d.length)%d.length].id,e,!0)},p=(e,t,n=!1)=>{i=e,m(),r.pick(e,t);let a=l.get(e);n&&a&&c.scrollTo({left:a.offsetLeft-c.clientWidth/2+22,behavior:`smooth`})},m=()=>{let n=D[i],r=e.unlocked.includes(i),c=e.zodiac.includes(i),d=e.best[i];a.textContent=n.name,a.style.setProperty(`--n`,String(n.name.length)),o.replaceChildren(B(`h2`,``,`立候補届`),B(`span`,`k ${r?c?``:`new`:`no`}`,r?c?`現職`:`新人`:`未届`),B(`span`,`b`,e.wins[i]?`一番 ${e.wins[i]}回`:d?`最高 ${d}位`:r?`初出馬`:``));let f=(e,t)=>B(`span`,``,e,B(`i`,``,...[1,2,3,4,5].map(e=>B(`u`,e<=Tn(t,i)?`f`:``))));s.replaceChildren(B(`dt`,``,`体つき`),B(`dd`,`st4`,f(`重さ`,`m`),f(`速さ`,`v`),f(`力`,`p`),f(`ふんばり`,`g`)),B(`dt`,``,`特技`),B(`dd`,``,B(`b`,``,n.spName),n.spDesc),B(`dt`,``,`志望動機`),B(`dd`,`pr`,r?ln(i,t):`まだ届け出ていません。試合で落とすと、仲間になります。`)),u.disabled=!r,u.style.filter=r?``:`grayscale(1) brightness(.8)`,u.firstChild.textContent=r?`届け出る`:`まだ選べません`;for(let[t,n]of l)n.className=`seal ${t===i?`on`:e.unlocked.includes(t)?e.wins[t]?`win`:``:`lock`}`,n.setAttribute(`aria-pressed`,String(t===i))};for(let e of d){let t=V(`seal`,e.seal,()=>p(e.id,0),e.name);l.set(e.id,t),c.append(t)}m(),requestAnimationFrame(()=>{let e=l.get(i);e&&(c.scrollLeft=e.offsetLeft-c.clientWidth/2+22)});let h=B(`div`,`todoke kami touch`,o,s,c,u),g=B(`div`,`s select`,B(`div`,`top`,V(`sub`,`もどる`,r.back),B(`span`,`sub bz`,`仲間`,B(`b`,``,`${e.unlocked.length}/48`))),a,V(`nav l`,`‹`,()=>f(-1),`前の動物`),V(`nav r`,`›`,()=>f(1),`次の動物`),h);return new ResizeObserver(()=>{g.style.setProperty(`--sh`,`${h.offsetHeight}px`),r.size(h.offsetHeight)}).observe(h),g.step=f,g}var er=e=>e.map(e=>D[e].name).join(`、`);function tr(e,t){let[n,r]=e.level,i=e.by?`${D[e.by].name}${e.byName?`（${e.byName}）`:``}に落とされました。`:`床といっしょに落ちました。`;return B(`div`,`s`,B(`div`,`lose kami touch`,B(`h2`,``,D[e.me].name,B(`em`,``,`${e.rank}位`),e.best&&!e.online?B(`span`,`k`,`自己最高`):null),B(`p`,`ben`,`「${dn(e.me)}」`),B(`p`,`by`,i,`神様「${fn(e.rank,0)}」`),!e.online&&e.joined.length?B(`p`,`note`,B(`b`,``,er(e.joined)),`が、仲間になりました。`):null,!e.online&&n!==r?B(`p`,`note`,`番付が${r>n?`上がりました`:`下がりました`}。${en[n]} → `,B(`b`,``,en[r])):null,e.online?B(`div`,`mp-lose`,V(`cta sm`,`行方を見る`,t.watch),V(`sub`,`部屋を出る`,t.leave??t.pick)):V(`cta sm`,`もう一回`,t.again),e.online?null:B(`div`,`two`,V(`sub`,`動物をえらぶ`,t.pick),V(`sub`,`行方を見る`,t.watch),V(`sub`,`結果へ`,t.end))))}function nr(e,t,n){let r=t.ranking.slice(0,12),i=D[t.me],a=B(`p`),o=!!n.onlineLeave,s=B(`select`);s.setAttribute(`aria-label`,`生まれ年`);let c=t.first-1;s.append(new Option(`えらぶ`,``));for(let e=c;e>=c-100;e--)s.append(new Option(`${e}年`,String(e)));let l=()=>{let e=Number(s.value);if(a.replaceChildren(),!e)return;let n=D[rn(e,t.first,r)],i=D[nn(e)],o=B(`span`,``,B(`b`,``,`${n.name}年`),`です。`);a.append(B(`span`,``,`${e}年生まれは、`),B(`span`,``,n.id===i.id?`変わらず`:`${i.name}年あらため`),o)};e.birth&&(s.value=String(e.birth)),l(),s.addEventListener(`change`,()=>{l(),n.birth(Number(s.value)||0)});let[u,d]=t.level;return B(`div`,`s`,B(`div`,`sheet kami`,B(`div`,`in touch`,t.rank===1?B(`h2`,``,B(`span`,``,`${t.first}年は、`),B(`span`,``,B(`em`,``,`${i.name}年`),`です。`)):t.rank<=12?B(`h2`,``,B(`span`,``,`${i.name}は`,B(`em`,``,cn(t.rank)),`。`),B(`span`,``,`${t.first+t.rank-1}年の干支です。`)):B(`h2`,``,`${i.name}は`,B(`em`,``,`${t.rank}位`),`で落選。`),B(`p`,`god`,`神様「${fn(t.rank,t.first)}」`),!o&&t.joined.length?B(`p`,`note`,B(`b`,``,er(t.joined)),`が、仲間になりました。`):null,!o&&u!==d?B(`p`,`note`,`番付が${d>u?`上がりました`:`下がりました`}。${en[u]} → `,B(`b`,``,en[d])):null,B(`h3`,``,`新しい十二支`),B(`div`,`twelve`,...r.map((e,n)=>{let r=t.humans?.get(e);return B(`div`,`${e===t.me?`me`:``}${n===0?` top`:``}`,Sn(e,n===0?`win`:``),B(`span`,``,`${t.first+n}年`),Cn(e),r?B(`small`,`who`,r):null)})),B(`h3`,``,`生まれ年でみる、新しい干支`),B(`div`,`birth`,s,`生まれ`),a),B(`div`,`act`,o?V(`sub`,`部屋を出る`,n.onlineLeave):V(`sub`,`動物をえらぶ`,n.pick),V(`sub nen`,`年賀状`,n.card),V(`cta sm`,o?`もう一戦`:`もう一回`,n.again))))}function rr(e,t){let n=B(`img`);return n.src=e,n.alt=`新しい十二支の年賀状`,B(`div`,`s over`,n,B(`div`,`btns`,t.share?V(`cta sm`,`送る`,t.share):null,V(t.share?`sub`:`cta sm`,`保存する`,t.save),V(`sub`,`とじる`,t.close)))}function ir(e,t,n){let r=(e,t,n)=>{let r=B(`b`,``,t()?`あり`:`なし`),i=V(`tog`,e,()=>{n(),r.textContent=t()?`あり`:`なし`});return i.append(r),i},i=B(`p`,`help`);i.innerHTML=`<b>指</b>　なぞって走る。はなして体当たり。ちょんと押して特技。<br><b>キー</b>　WASDか矢印で走る。Spaceで体当たり。Eで特技。<br><b>ひび</b>が増えるほど、遠くへ飛ばされる。<b>もち</b>を食べると、金で直る。<br><b>アイテム</b>　福袋（全回復・特技満タン）、お守り（1回はね返す）、お神酒（力と速さ）、独楽（回ってはじく）、おみくじ（大吉〜凶）、花火玉（まわりを吹き飛ばす）、年越しそば（速さとため）。<br><b>重い</b>動物は飛ばされにくい。<b>ふんばり</b>が強い動物は、ふちでこらえる。<br><b>鐘</b>が鳴ると、外がわの床がくずれる。残り12匹で<b>当選</b>。最後の1匹が、一番手。`;let a=B(`a`,`cred touch`,`書体や部品の許諾について`);return a.href=`./licenses.txt`,a.target=`_blank`,a.rel=`noopener`,B(`div`,`s over`,B(`div`,`menu kami touch`,B(`h2`,``,t?`ひとやすみ`:`しおり`),n.online?B(`p`,`mp-note`,`オンライン対戦中は、試合は止まりません。`):null,i,r(`音`,()=>!e.mute,n.mute),r(`画面のゆれ`,()=>e.shake,n.shake),t&&!n.online?V(`sub`,`はじめからやりなおす`,n.retry):!t&&e.zodiac.some((e,t)=>e!==w[t])?V(`sub`,`もとの十二支にもどす`,n.reset):null,t?V(`sub`,n.online?`部屋を出る`:`やめて題字へ`,n.home):null,V(`cta sm`,t?`つづける`:`とじる`,n.close),t?null:a))}function ar(e,t){let n=B(`p`,`mp-st`,`通信先を確かめています……`),r=B(`p`,`mp-err`);r.hidden=!0;let i=B(`input`);i.type=`text`,i.maxLength=8,i.placeholder=`なまえ（8文字まで）`,i.value=e.name,i.setAttribute(`autocomplete`,`nickname`);let a=B(`input`);a.type=`text`,a.maxLength=8,a.placeholder=`あいことば（4文字）`,a.value=e.code,a.autocapitalize=`characters`;let o=[],s=async e=>{r.hidden=!0;for(let e of o)e.disabled=!0;try{await e()}catch(e){r.textContent=e.message||`つなげませんでした。`,r.hidden=!1}finally{for(let e of o)e.disabled=!1}},c=V(`cta sm`,`だれでも対戦`,()=>void s(()=>t.pub(i.value))),l=V(`sub`,`あいことば部屋を作る`,()=>void s(()=>t.create(i.value))),u=V(`sub join`,`入る`,()=>void s(()=>t.join(a.value,i.value)));return o.push(c,l,u),{el:B(`div`,`s over`,B(`div`,`menu mp-box kami touch`,B(`h2`,``,`みんなで対戦`),B(`p`,`mp-desc`,`オンラインで最大48人が同じ舞台で押し合います。足りない枠は自動でコンピューターが埋めます。`),n,B(`label`,`mp-lbl`,`なまえ`,i),c,B(`div`,`mp-sep`,`友達と遊ぶ`),l,B(`div`,`mp-join`,a,u),r,V(`sub`,`とじる`,t.close))),setStatus:e=>{n.textContent=e}}}function or(e,t,n){let r=t,i=!1,a=``,o=``,s=``,c=new Map,l=B(`div`,`nm`),u=B(`span`,`sub bz`),d=V(`sub`,`招待URL`,()=>n.copy(s)),f=B(`header`),p=B(`div`,`mp-list touch`),m=B(`dl`),h=B(`div`,`grid touch`),g=new Map,_=V(`sub`,`準備OK`,()=>n.ready(!i)),v=V(`cta sm`,`試合をはじめる`,()=>n.start()),y=()=>{let t=D[r]??D.neko,n=c.get(r);l.textContent=t.name,l.style.setProperty(`--n`,String(t.name.length));let i=(e,t)=>B(`span`,``,e,B(`i`,``,...[1,2,3,4,5].map(e=>B(`u`,e<=Tn(t,r)?`f`:``))));m.replaceChildren(B(`dt`,``,`体つき`),B(`dd`,`st4`,i(`重さ`,`m`),i(`速さ`,`v`),i(`力`,`p`),i(`ふんばり`,`g`)),B(`dt`,``,`特技`),B(`dd`,``,B(`b`,``,t.spName),t.spDesc),B(`dt`,``,`志望動機`),B(`dd`,`pr`,n?`${n}さんが立候補中`:ln(r,e)));for(let[e,t]of g){let n=c.has(e);t.className=`seal ${e===r?`on`:n?`taken`:``}`,t.disabled=n,t.setAttribute(`aria-pressed`,String(e===r))}};for(let e of E){let t=V(`seal`,e.seal,()=>{c.has(e.id)||(r=e.id,y(),n.pick(e.id))},e.name);g.set(e.id,t),h.append(t)}y();let b=B(`div`,`todoke lobby kami touch`,f,p,m,h,B(`div`,`mp-act`,_,v)),x=B(`div`,`s select`,B(`div`,`top`,V(`sub`,`部屋を出る`,n.leave),B(`div`,`mp-topr`,u,d)),l,b);return new ResizeObserver(()=>{x.style.setProperty(`--sh`,`${b.offsetHeight}px`),n.size(b.offsetHeight)}).observe(b),{el:x,sync:e=>{a=e.me,o=e.host,s=e.room,c.clear();let t;for(let n of e.players)n.id===a?t=n:c.set(n.animal,n.name);t&&(i=t.ready,t.animal!==r&&(r=t.animal,n.pose(r))),d.hidden=e.mode!==`private`,u.replaceChildren(e.mode===`private`?`合言葉`:`だれでも`,B(`b`,``,e.mode===`private`?e.room:e.countdown>0?`あと${e.countdown}秒`:`待機中`)),f.replaceChildren(B(`h2`,``,`待機部屋`),B(`span`,`k new`,`${e.players.length}/${e.max}人`),B(`span`,`b`,e.countdown>0?`開始まで ${e.countdown}秒`:e.mode===`private`?a===o?`揃ったら開始`:`主の開始待ち`:`参加者を待機中`)),p.replaceChildren(...e.players.map(t=>{let n=D[t.animal]??D.neko;return B(`span`,`mp-chip${t.id===a?` me`:``}${t.ready?` ok`:``}`,B(`em`,``,n.seal),t.name,t.id===o&&e.mode===`private`?B(`i`,``,`主`):null,t.ready?B(`i`,`r`,`OK`):null)}));let l=a===o;_.textContent=i?`準備OK済`:`準備OK`,_.className=`sub${i?` ok`:``}`,e.mode===`private`?(_.hidden=l,v.hidden=!l,v.firstChild.textContent=`試合をはじめる`):(_.hidden=e.players.length<2,v.hidden=!1,v.firstChild.textContent=`すぐはじめる`),y()}}}var sr=1e3,cr=1001,lr=1002,ur=1003,dr=1004,fr=1005,pr=1006,mr=1007,hr=1008,gr=1009,_r=1010,vr=1011,yr=1012,br=1013,xr=1014,Sr=1015,Cr=1016,wr=1017,Tr=1018,Er=1020,ei=35902,ti=35899,ni=1021,ri=1022,ii=1023,ai=1026,oi=1027,si=1028,ci=1029,li=1030,ui=1031,di=1033,fi=33776,pi=33777,mi=33778,hi=33779,gi=35840,_i=35841,vi=35842,yi=35843,bi=36196,xi=37492,Si=37496,Ci=37488,wi=37489,Ti=37490,Ei=37491,ea=37808,ta=37809,na=37810,ra=37811,ia=37812,aa=37813,oa=37814,sa=37815,ca=37816,la=37817,ua=37818,da=37819,fa=37820,pa=37821,ma=36492,ha=36494,ga=36495,_a=36283,va=36284,ya=36285,ba=36286,xa=2300,Sa=2301,Ca=2302,wa=2303,Ta=2400,Ea=2401,eo=2402,to=3200,no=`srgb`,ro=`srgb-linear`,io=`linear`,ao=`srgb`,oo=7680,so=35044,co=35048,lo=2e3;function uo(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function fo(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function po(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function mo(){let e=po(`canvas`);return e.style.display=`block`,e}var ho={};function go(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function _o(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function H(...e){e=_o(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function U(...e){e=_o(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function vo(...e){let t=e.join(` `);t in ho||(ho[t]=!0,H(...e))}function yo(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var bo={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},xo=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},So=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),Co=Math.PI/180,wo=180/Math.PI;function To(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(So[e&255]+So[e>>8&255]+So[e>>16&255]+So[e>>24&255]+`-`+So[t&255]+So[t>>8&255]+`-`+So[t>>16&15|64]+So[t>>24&255]+`-`+So[n&63|128]+So[n>>8&255]+`-`+So[n>>16&255]+So[n>>24&255]+So[r&255]+So[r>>8&255]+So[r>>16&255]+So[r>>24&255]).toLowerCase()}function W(e,t,n){return Math.max(t,Math.min(n,e))}function Eo(e,t){return(e%t+t)%t}function es(e,t,n){return(1-n)*e+n*t}function ts(e){return 2**Math.floor(Math.log2(e))}function ns(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function rs(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=ns(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function is(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=ns(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var G=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=W(this.x,e.x,t.x),this.y=W(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=W(this.x,e,t),this.y=W(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(W(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(W(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},as=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:H(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(W(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},K=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ss.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ss.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=W(this.x,e.x,t.x),this.y=W(this.y,e.y,t.y),this.z=W(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=W(this.x,e,t),this.y=W(this.y,e,t),this.z=W(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(W(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return os.copy(this).projectOnVector(e),this.sub(os)}reflect(e){return this.sub(os.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(W(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},os=new K,ss=new as,q=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return vo(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(cs.makeScale(e,t)),this}rotate(e){return vo(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(cs.makeRotation(-e)),this}translate(e,t){return vo(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(cs.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},cs=new q,ls=new q().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),us=new q().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),J=function(){let e={enabled:!0,workingColorSpace:ro,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=ds(e.r),e.g=ds(e.g),e.b=ds(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=fs(e.r),e.g=fs(e.g),e.b=fs(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?io:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[ro]:{primaries:t,whitePoint:r,transfer:io,toXYZ:ls,fromXYZ:us,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:no},outputColorSpaceConfig:{drawingBufferColorSpace:no}},[no]:{primaries:t,whitePoint:r,transfer:ao,toXYZ:ls,fromXYZ:us,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:no}}}),e}();function ds(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function fs(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var ps,ms=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ps===void 0&&(ps=po(`canvas`)),ps.width=e.width,ps.height=e.height;let t=ps.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=ps}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=po(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=ds(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(ds(t[e]/255)*255):t[e]=ds(t[e]);return{data:t,width:e.width,height:e.height}}return H(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},hs=0,gs=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:hs++}),this.uuid=To(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(_s(r[t].image)):e.push(_s(r[t]))}else e=_s(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function _s(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?ms.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(H(`Texture: Unable to serialize Texture.`),{})}var vs=0,ys=new K,bs=class e extends xo{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=cr,i=cr,a=pr,o=hr,s=ii,c=gr,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:vs++}),this.uuid=To(),this.name=``,this.source=new gs(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new G(0,0),this.repeat=new G(1,1),this.center=new G(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new q,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ys).x}get height(){return this.source.getSize(ys).y}get depth(){return this.source.getSize(ys).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){H(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?H(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case sr:e.x-=Math.floor(e.x);break;case cr:e.x=e.x<0?0:1;break;case lr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case sr:e.y-=Math.floor(e.y);break;case cr:e.y=e.y<0?0:1;break;case lr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};bs.DEFAULT_IMAGE=null,bs.DEFAULT_MAPPING=300,bs.DEFAULT_ANISOTROPY=1;var xs=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=W(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(r=n=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=W(this.x,e.x,t.x),this.y=W(this.y,e.y,t.y),this.z=W(this.z,e.z,t.z),this.w=W(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=W(this.x,e,t),this.y=W(this.y,e,t),this.z=W(this.z,e,t),this.w=W(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(W(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ss=class extends xo{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:pr,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new xs(0,0,e,t),this.scissorTest=!1,this.viewport=new xs(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new bs({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:pr,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new gs(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},Cs=class extends Ss{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ws=class extends bs{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=ur,this.minFilter=ur,this.wrapR=cr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Ts=class extends bs{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=ur,this.minFilter=ur,this.wrapR=cr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},Es=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/ec.setFromMatrixColumn(e,0).length(),i=1/ec.setFromMatrixColumn(e,1).length(),a=1/ec.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(nc,e,rc)}lookAt(e,t,n){let r=this.elements;return oc.subVectors(e,t),oc.lengthSq()===0&&(oc.z=1),oc.normalize(),ic.crossVectors(n,oc),ic.lengthSq()===0&&(Math.abs(n.z)===1?oc.x+=1e-4:oc.z+=1e-4,oc.normalize(),ic.crossVectors(n,oc)),ic.normalize(),ac.crossVectors(oc,ic),r[0]=ic.x,r[4]=ac.x,r[8]=oc.x,r[1]=ic.y,r[5]=ac.y,r[9]=oc.y,r[2]=ic.z,r[6]=ac.z,r[10]=oc.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],ee=r[14],M=r[3],N=r[7],te=r[11],ne=r[15];return i[0]=a*x+o*T+s*k+c*M,i[4]=a*S+o*E+s*A+c*N,i[8]=a*C+o*D+s*j+c*te,i[12]=a*w+o*O+s*ee+c*ne,i[1]=l*x+u*T+d*k+f*M,i[5]=l*S+u*E+d*A+f*N,i[9]=l*C+u*D+d*j+f*te,i[13]=l*w+u*O+d*ee+f*ne,i[2]=p*x+m*T+h*k+g*M,i[6]=p*S+m*E+h*A+g*N,i[10]=p*C+m*D+h*j+g*te,i[14]=p*w+m*O+h*ee+g*ne,i[3]=_*x+v*T+y*k+b*M,i[7]=_*S+v*E+y*A+b*N,i[11]=_*C+v*D+y*j+b*te,i[15]=_*w+v*O+y*ee+b*ne,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=ec.set(r[0],r[1],r[2]).length(),o=ec.set(r[4],r[5],r[6]).length(),s=ec.set(r[8],r[9],r[10]).length();i<0&&(a=-a),tc.copy(this);let c=1/a,l=1/o,u=1/s;return tc.elements[0]*=c,tc.elements[1]*=c,tc.elements[2]*=c,tc.elements[4]*=l,tc.elements[5]*=l,tc.elements[6]*=l,tc.elements[8]*=u,tc.elements[9]*=u,tc.elements[10]*=u,t.setFromRotationMatrix(tc),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=lo,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=lo,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},ec=new K,tc=new Es,nc=new K(0,0,0),rc=new K(1,1,1),ic=new K,ac=new K,oc=new K,sc=new Es,cc=new as,lc=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(W(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-W(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(W(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-W(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(W(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-W(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:H(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return sc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(sc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return cc.setFromEuler(this),this.setFromQuaternion(cc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};lc.DEFAULT_ORDER=`XYZ`;var uc=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},dc=0,fc=new K,pc=new as,mc=new Es,hc=new K,gc=new K,_c=new K,vc=new as,yc=new K(1,0,0),bc=new K(0,1,0),xc=new K(0,0,1),Sc={type:`added`},Cc={type:`removed`},wc={type:`childadded`,child:null},Tc={type:`childremoved`,child:null},Ec=!0,el=!0,tl=class e extends xo{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:dc++}),this.uuid=To(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new K,n=new lc,r=new as,i=new K(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Es},normalMatrix:{value:new q}}),this.matrix=new Es,this.matrixWorld=new Es,this.matrixAutoUpdate=Ec,this.matrixWorldAutoUpdate=el,this.matrixWorldNeedsUpdate=!1,this.layers=new uc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return pc.setFromAxisAngle(e,t),this.quaternion.multiply(pc),this}rotateOnWorldAxis(e,t){return pc.setFromAxisAngle(e,t),this.quaternion.premultiply(pc),this}rotateX(e){return this.rotateOnAxis(yc,e)}rotateY(e){return this.rotateOnAxis(bc,e)}rotateZ(e){return this.rotateOnAxis(xc,e)}translateOnAxis(e,t){return fc.copy(e).applyQuaternion(this.quaternion),this.position.add(fc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(yc,e)}translateY(e){return this.translateOnAxis(bc,e)}translateZ(e){return this.translateOnAxis(xc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(mc.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?hc.copy(e):hc.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),gc.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?mc.lookAt(gc,hc,this.up):mc.lookAt(hc,gc,this.up),this.quaternion.setFromRotationMatrix(mc),r&&(mc.extractRotation(r.matrixWorld),pc.setFromRotationMatrix(mc),this.quaternion.premultiply(pc.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(U(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Sc),wc.child=e,this.dispatchEvent(wc),wc.child=null):U(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Cc),Tc.child=e,this.dispatchEvent(Tc),Tc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),mc.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),mc.multiply(e.parent.matrixWorld)),e.applyMatrix4(mc),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Sc),wc.child=e,this.dispatchEvent(wc),wc.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gc,e,_c),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gc,vc,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return vo(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),Ec}static set DEFAULT_MATRIX_AUTO_UPDATE(e){vo(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),Ec=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return vo(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),el}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){vo(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),el=e}};tl.DEFAULT_UP=new K(0,1,0);var nl=class extends tl{constructor(){super(),this.isGroup=!0,this.type=`Group`}},rl={type:`move`},il=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new nl,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new nl,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new K,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new K),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new nl,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new K,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new K,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(rl)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new nl;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},al={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},ol={h:0,s:0,l:0},sl={h:0,s:0,l:0};function cl(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var Y=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=no){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,J.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=J.workingColorSpace){return this.r=e,this.g=t,this.b=n,J.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=J.workingColorSpace){if(e=Eo(e,1),t=W(t,0,1),n=W(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=cl(i,r,e+1/3),this.g=cl(i,r,e),this.b=cl(i,r,e-1/3)}return J.colorSpaceToWorking(this,r),this}setStyle(e,t=no){function n(t){t!==void 0&&parseFloat(t)<1&&H(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:H(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);H(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=no){let n=al[e.toLowerCase()];return n===void 0?H(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ds(e.r),this.g=ds(e.g),this.b=ds(e.b),this}copyLinearToSRGB(e){return this.r=fs(e.r),this.g=fs(e.g),this.b=fs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=no){return J.workingToColorSpace(ll.copy(this),e),Math.round(W(ll.r*255,0,255))*65536+Math.round(W(ll.g*255,0,255))*256+Math.round(W(ll.b*255,0,255))}getHexString(e=no){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=J.workingColorSpace){J.workingToColorSpace(ll.copy(this),t);let n=ll.r,r=ll.g,i=ll.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=J.workingColorSpace){return J.workingToColorSpace(ll.copy(this),t),e.r=ll.r,e.g=ll.g,e.b=ll.b,e}getStyle(e=no){J.workingToColorSpace(ll.copy(this),e);let t=ll.r,n=ll.g,r=ll.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(ol),this.setHSL(ol.h+e,ol.s+t,ol.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ol),e.getHSL(sl),ol.s===0&&(ol.h=sl.h),sl.s===0&&(sl.h=ol.h);let n=es(ol.h,sl.h,t),r=es(ol.s,sl.s,t),i=es(ol.l,sl.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ll=new Y;Y.NAMES=al;var ul=class extends tl{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new lc,this.environmentIntensity=1,this.environmentRotation=new lc,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},dl=new K,fl=new K,pl=new K,ml=new K,hl=new K,gl=new K,_l=new K,vl=new K,yl=new K,bl=new K,xl=new xs,Sl=new xs,Cl=new xs,wl=class e{constructor(e=new K,t=new K,n=new K){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),dl.subVectors(e,t),r.cross(dl);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){dl.subVectors(r,t),fl.subVectors(n,t),pl.subVectors(e,t);let a=dl.dot(dl),o=dl.dot(fl),s=dl.dot(pl),c=fl.dot(fl),l=fl.dot(pl),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,ml)!==null&&ml.x>=0&&ml.y>=0&&ml.x+ml.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,ml)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,ml.x),s.addScaledVector(a,ml.y),s.addScaledVector(o,ml.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return xl.setScalar(0),Sl.setScalar(0),Cl.setScalar(0),xl.fromBufferAttribute(e,t),Sl.fromBufferAttribute(e,n),Cl.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(xl,i.x),a.addScaledVector(Sl,i.y),a.addScaledVector(Cl,i.z),a}static isFrontFacing(e,t,n,r){return dl.subVectors(n,t),fl.subVectors(e,t),dl.cross(fl).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return dl.subVectors(this.c,this.b),fl.subVectors(this.a,this.b),dl.cross(fl).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;hl.subVectors(r,n),gl.subVectors(i,n),vl.subVectors(e,n);let s=hl.dot(vl),c=gl.dot(vl);if(s<=0&&c<=0)return t.copy(n);yl.subVectors(e,r);let l=hl.dot(yl),u=gl.dot(yl);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(hl,a);bl.subVectors(e,i);let f=hl.dot(bl),p=gl.dot(bl);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(gl,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return _l.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(_l,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(hl,a).addScaledVector(gl,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Tl=class{constructor(e=new K(1/0,1/0,1/0),t=new K(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(eu.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(eu.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=eu.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,eu):eu.fromBufferAttribute(r,t),eu.applyMatrix4(e.matrixWorld),this.expandByPoint(eu);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),tu.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),tu.copy(e.boundingBox)),tu.applyMatrix4(e.matrixWorld),this.union(tu)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,eu),eu.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(cu),lu.subVectors(this.max,cu),nu.subVectors(e.a,cu),ru.subVectors(e.b,cu),iu.subVectors(e.c,cu),!pu(fu,nu,ru,iu,lu)))return!1;au.subVectors(ru,nu),ou.subVectors(iu,ru),su.subVectors(nu,iu);let t=[0,-au.z,au.y,0,-ou.z,ou.y,0,-su.z,su.y,au.z,0,-au.x,ou.z,0,-ou.x,su.z,0,-su.x,-au.y,au.x,0,-ou.y,ou.x,0,-su.y,su.x,0];return pu(t,nu,ru,iu,lu)?(uu.crossVectors(au,ou),t=[uu.x,uu.y,uu.z],pu(t,nu,ru,iu,lu)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,eu).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(eu).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(El[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),El[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),El[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),El[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),El[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),El[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),El[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),El[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(El)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},El=[new K,new K,new K,new K,new K,new K,new K,new K],eu=new K,tu=new Tl,nu=new K,ru=new K,iu=new K,au=new K,ou=new K,su=new K,cu=new K,lu=new K,uu=new K,du=new K,fu=[1,0,0,0,1,0,0,0,1];function pu(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){du.fromArray(e,a);let o=i.x*Math.abs(du.x)+i.y*Math.abs(du.y)+i.z*Math.abs(du.z),s=t.dot(du),c=n.dot(du),l=r.dot(du);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var mu=new K,hu=new G,gu=0,_u=class extends xo{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:gu++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=so,this.updateRanges=[],this.gpuType=Sr,this.version=0,this._normalizationScale=e===void 0?void 0:ns(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)hu.fromBufferAttribute(this,t),hu.applyMatrix3(e),this.setXY(t,hu.x,hu.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)mu.fromBufferAttribute(this,t),mu.applyMatrix3(e),this.setXYZ(t,mu.x,mu.y,mu.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)mu.fromBufferAttribute(this,t),mu.applyMatrix4(e),this.setXYZ(t,mu.x,mu.y,mu.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)mu.fromBufferAttribute(this,t),mu.applyNormalMatrix(e),this.setXYZ(t,mu.x,mu.y,mu.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)mu.fromBufferAttribute(this,t),mu.transformDirection(e),this.setXYZ(t,mu.x,mu.y,mu.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?rs(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?is(e,this.array):Math.round(e*t)}},vu=class extends _u{constructor(e,t,n){super(new Uint16Array(e),t,n)}},yu=class extends _u{constructor(e,t,n){super(new Uint32Array(e),t,n)}},bu=class extends _u{constructor(e,t,n){super(new Float32Array(e),t,n)}},xu=new Tl,Su=new K,Cu=new K,wu=class{constructor(e=new K,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?xu.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Su.subVectors(e,this.center);let t=Su.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(Su,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Cu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Su.copy(e.center).add(Cu)),this.expandByPoint(Su.copy(e.center).sub(Cu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Tu=0,Eu=new Es,ed=new tl,td=new K,nd=new Tl,rd=new Tl,id=new K,ad=new K,od=new K,sd=class e extends xo{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Tu++}),this.uuid=To(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(uo(e)?yu:vu)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new q().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Eu.makeRotationFromQuaternion(e),this.applyMatrix4(Eu),this}rotateX(e){return Eu.makeRotationX(e),this.applyMatrix4(Eu),this}rotateY(e){return Eu.makeRotationY(e),this.applyMatrix4(Eu),this}rotateZ(e){return Eu.makeRotationZ(e),this.applyMatrix4(Eu),this}translate(e,t,n){return Eu.makeTranslation(e,t,n),this.applyMatrix4(Eu),this}scale(e,t,n){return Eu.makeScale(e,t,n),this.applyMatrix4(Eu),this}lookAt(e){return ed.lookAt(e),ed.updateMatrix(),this.applyMatrix4(ed.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(td).negate(),this.translate(td.x,td.y,td.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new bu(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&H(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Tl);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)U(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new K(-1/0,-1/0,-1/0),new K(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];nd.setFromBufferAttribute(n),this.morphTargetsRelative?(ad.addVectors(this.boundingBox.min,nd.min),od.addVectors(this.boundingBox.max,nd.max),this.boundingBox.expandByPoint(ad),this.boundingBox.expandByPoint(od)):(this.boundingBox.expandByPoint(nd.min),this.boundingBox.expandByPoint(nd.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&U(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new wu);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)U(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new K,1/0);else if(e){let n=this.boundingSphere.center;if(nd.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];rd.setFromBufferAttribute(n),this.morphTargetsRelative?(ad.addVectors(nd.min,rd.min),od.addVectors(nd.max,rd.max),nd.expandByPoint(ad),nd.expandByPoint(od)):(nd.expandByPoint(rd.min),nd.expandByPoint(rd.max))}nd.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)id.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(id));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)id.fromBufferAttribute(a,t),o&&(td.fromBufferAttribute(e,t),id.add(td)),r=Math.max(r,n.distanceToSquared(id))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&U(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){U(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new _u(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new K,s[e]=new K;let l=new K,u=new K,d=new K,f=new G,p=new G,m=new G,h=new K,g=new K;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new K,b=new K,x=new K,S=new K;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new _u(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new K,i=new K,a=new K,o=new K,s=new K,c=new K,l=new K,u=new K;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)id.fromBufferAttribute(e,t),id.normalize(),e.setXYZ(t,id.x,id.y,id.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new _u(a,r,i)}if(this.index===null)return H(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},cd=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=so,this.updateRanges=[],this.version=0,this.uuid=To()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=ld(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=ld(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function ld(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=To()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+`:`+e.byteOffset+`:`+e.byteLength}var ud=new K,dd=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e===void 0?void 0:ns(e.array)}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)ud.fromBufferAttribute(this,t),ud.applyMatrix4(e),this.setXYZ(t,ud.x,ud.y,ud.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ud.fromBufferAttribute(this,t),ud.applyNormalMatrix(e),this.setXYZ(t,ud.x,ud.y,ud.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ud.fromBufferAttribute(this,t),ud.transformDirection(e),this.setXYZ(t,ud.x,ud.y,ud.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){go(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new _u(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){go(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t===void 0?rs(e,this.data.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?is(e,this.data.array):Math.round(e*t)}},fd=new K,pd=new K,md=new q,hd=class{constructor(e=new K(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=fd.subVectors(n,t).cross(pd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(fd),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||md.getNormalMatrix(e),r=this.coplanarPoint(fd).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},gd=0,_d=class extends xo{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:gd++}),this.uuid=To(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Y(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=oo,this.stencilZFail=oo,this.stencilZPass=oo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){H(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?H(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Y().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new hd().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new G().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new G().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},vd=class extends _d{constructor(e){super(),this.isSpriteMaterial=!0,this.type=`SpriteMaterial`,this.color=new Y(0xffffff),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},yd,bd=new K,xd=new K,Sd=new K,Cd=new G,wd=new G,Td=new Es,Ed=new K,ef=new K,tf=new K,nf=new G,rf=new G,af=new G,of=class extends tl{constructor(e=new vd){if(super(),this.isSprite=!0,this.type=`Sprite`,yd===void 0){yd=new sd;let e=new cd(new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),5);yd.setIndex([0,1,2,0,2,3]),yd.setAttribute(`position`,new dd(e,3,0,!1)),yd.setAttribute(`uv`,new dd(e,2,3,!1))}this.geometry=yd,this.material=e,this.center=new G(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&U(`Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.`),xd.setFromMatrixScale(this.matrixWorld),Td.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Sd.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&xd.multiplyScalar(-Sd.z);let n=this.material.rotation,r,i;n!==0&&(i=Math.cos(n),r=Math.sin(n));let a=this.center;sf(Ed.set(-.5,-.5,0),Sd,a,xd,r,i),sf(ef.set(.5,-.5,0),Sd,a,xd,r,i),sf(tf.set(.5,.5,0),Sd,a,xd,r,i),nf.set(0,0),rf.set(1,0),af.set(1,1);let o=e.ray.intersectTriangle(Ed,ef,tf,!1,bd);if(o===null&&(sf(ef.set(-.5,.5,0),Sd,a,xd,r,i),rf.set(0,1),(o=e.ray.intersectTriangle(Ed,tf,ef,!1,bd))===null))return;let s=e.ray.origin.distanceTo(bd);s<e.near||s>e.far||t.push({distance:s,point:bd.clone(),uv:wl.getInterpolation(bd,Ed,ef,tf,nf,rf,af,new G),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function sf(e,t,n,r,i,a){Cd.subVectors(e,n).addScalar(.5).multiply(r),i===void 0?wd.copy(Cd):(wd.x=a*Cd.x-i*Cd.y,wd.y=i*Cd.x+a*Cd.y),e.copy(t),e.x+=wd.x,e.y+=wd.y,e.applyMatrix4(Td)}var cf=new K,lf=new K,uf=new K,df=new K,ff=class{constructor(e=new K,t=new K(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,cf)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=cf.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(cf.copy(this.origin).addScaledVector(this.direction,t),cf.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){lf.copy(e).add(t).multiplyScalar(.5),uf.copy(t).sub(e).normalize(),df.copy(this.origin).sub(lf);let i=e.distanceTo(t)*.5,a=-this.direction.dot(uf),o=df.dot(this.direction),s=-df.dot(uf),c=df.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(lf).addScaledVector(uf,d),f}intersectSphere(e,t){if(e.radius<0)return null;cf.subVectors(e.center,this.origin);let n=cf.dot(this.direction),r=cf.dot(cf)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,cf)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,ee,M;if(y>=b&&y>=x?(w=s,D=u,A=p,M=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,ee=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,ee=_)):b>=x?(w=c,D=d,A=m,M=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,ee=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,ee=v)):(w=l,D=f,A=h,M=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,ee=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,ee=g)),w===0)return null;let N=S/w,te=C/w,ne=1/w,re=T-N*D,ie=E-te*D,ae=O-N*A,oe=k-te*A,se=j-N*M,ce=ee-te*M,le=se*oe-ce*ae,ue=re*ce-ie*se,de=ae*ie-oe*re;if(r){if(le<0||ue<0||de<0)return null}else if((le<0||ue<0||de<0)&&(le>0||ue>0||de>0))return null;let fe=le+ue+de;if(fe===0)return null;let pe=ne*(le*D+ue*A+de*M);return(fe>0?pe<0:pe>0)?null:this.at(pe/fe,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},pf=class extends _d{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new Y(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new lc,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},mf=new Es,hf=new ff,gf=new wu,_f=new K,vf=new K,yf=new K,bf=new K,xf=new K,Sf=new K,Cf=new K,wf=new G,Tf=new G,Ef=new G,ep=new xs,tp=new xs,np=new K,rp=new K,ip=class extends tl{constructor(e=new sd,t=new pf){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){tp.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(ep.fromBufferAttribute(a[e],t),o?tp.addScaledVector(ep,r):tp.addScaledVector(ep.sub(n),r))}n.add(tp)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),gf.copy(n.boundingSphere),gf.applyMatrix4(i),hf.copy(e.ray).recast(e.near),gf.containsPoint(hf.origin)===!1&&(hf.intersectSphere(gf,_f)===null||hf.origin.distanceToSquared(_f)>(e.far-e.near)**2)||(mf.copy(i).invert(),hf.copy(e.ray).applyMatrix4(mf),(n.boundingBox===null||hf.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,hf)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=op(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=op(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=op(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=op(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function ap(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;rp.copy(s),rp.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(rp);return c<n.near||c>n.far?null:{distance:c,point:rp.clone(),object:e}}function op(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,vf),e.getVertexAttribute(`position`,c,yf),e.getVertexAttribute(`position`,l,bf);let u=ap(e,t,n,r,vf,yf,bf,np);if(u){let t=new K;wl.getBarycoord(np,vf,yf,bf,t),i&&(e.getVertexAttribute(`uv`,s,wf),e.getVertexAttribute(`uv`,c,Tf),e.getVertexAttribute(`uv`,l,Ef),u.uv=new G().addScaledVector(wf,t.x).addScaledVector(Tf,t.y).addScaledVector(Ef,t.z)),a&&(e.getVertexAttribute(`uv1`,s,wf),e.getVertexAttribute(`uv1`,c,Tf),e.getVertexAttribute(`uv1`,l,Ef),u.uv1=new G().addScaledVector(wf,t.x).addScaledVector(Tf,t.y).addScaledVector(Ef,t.z)),o&&(e.getVertexAttribute(`normal`,s,xf),e.getVertexAttribute(`normal`,c,Sf),e.getVertexAttribute(`normal`,l,Cf),u.normal=new K().addScaledVector(xf,t.x).addScaledVector(Sf,t.y).addScaledVector(Cf,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new K,materialIndex:0};wl.getNormal(vf,yf,bf,n.normal),u.face=n,u.barycoord=t}return u}var sp=class extends bs{constructor(e=null,t=1,n=1,r,i,a,o,s,c=ur,l=ur,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},cp=class extends _u{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},lp=new Es,up=new Es,dp=[],fp=new Tl,pp=new Es,mp=new ip,hp=new wu,gp=class extends ip{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new cp(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,pp)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Tl),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,lp),fp.copy(e.boundingBox).applyMatrix4(lp),this.boundingBox.union(fp)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new wu),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,lp),hp.copy(e.boundingSphere).applyMatrix4(lp),this.boundingSphere.union(hp)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(mp.geometry=this.geometry,mp.material=this.material,mp.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),hp.copy(this.boundingSphere),hp.applyMatrix4(n),e.ray.intersectsSphere(hp)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,lp),up.multiplyMatrices(n,lp),mp.matrixWorld=up,mp.raycast(e,dp);for(let e=0,n=dp.length;e<n;e++){let n=dp[e];n.instanceId=i,n.object=this,t.push(n)}dp.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new cp(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new sp(new Float32Array(r*this.count),r,this.count,si,Sr));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},_p=new wu,vp=new G(.5,.5),yp=new K,bp=class{constructor(e=new hd,t=new hd,n=new hd,r=new hd,i=new hd,a=new hd){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=lo,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),_p.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),_p.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(_p)}intersectsSprite(e){return _p.center.set(0,0,0),_p.radius=.7071067811865476+vp.distanceTo(e.center),_p.applyMatrix4(e.matrixWorld),this.intersectsSphere(_p)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(yp.x=r.normal.x>0?e.max.x:e.min.x,yp.y=r.normal.y>0?e.max.y:e.min.y,yp.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(yp)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},xp=new Es,Sp=class e{constructor(){this.coordinateSystem=lo,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];xp.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new bp),n[e].setFromProjectionMatrix(xp,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new bp),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},Cp=class extends _d{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new Y(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},wp=new Es,Tp=new ff,Ep=new wu,em=new K,tm=class extends tl{constructor(e=new sd,t=new Cp){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ep.copy(n.boundingSphere),Ep.applyMatrix4(r),Ep.radius+=i,e.ray.intersectsSphere(Ep)===!1)return;wp.copy(r).invert(),Tp.copy(e.ray).applyMatrix4(wp);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);em.fromBufferAttribute(l,n),nm(em,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)em.fromBufferAttribute(l,a),nm(em,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function nm(e,t,n,r,i,a,o){let s=Tp.distanceSqToPoint(e);if(s<n){let n=new K;Tp.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var rm=class extends bs{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},im=class extends bs{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},am=class extends bs{constructor(e,t,n=xr,r,i,a,o=ur,s=ur,c,l=ai,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new gs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},om=class extends am{constructor(e,t=xr,n=301,r,i,a=ur,o=ur,s,c=ai){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},sm=class extends bs{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},cm=class e extends sd{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new bu(c,3)),this.setAttribute(`normal`,new bu(l,3)),this.setAttribute(`uv`,new bu(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new K;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},lm=class e extends sd{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new K,_=new K,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new bu(u,3)),this.setAttribute(`normal`,new bu(d,3)),this.setAttribute(`uv`,new bu(f,2));function _(n){let i=p,a=new G,m=new K,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},um=class e extends sd{constructor(e=[new G(0,-.5),new G(.5,0),new G(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type=`LatheGeometry`,this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=W(r,0,Math.PI*2);let i=[],a=[],o=[],s=[],c=[],l=1/t,u=new K,d=new G,f=new K,p=new K,m=new K,h=0,g=0;for(let t=0;t<=e.length-1;t++)switch(t){case 0:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,m.copy(f),f.normalize(),s.push(f.x,f.y,f.z);break;case e.length-1:m.normalize(),s.push(m.x,m.y,m.z);break;default:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,p.copy(f),f.x+=m.x,f.y+=m.y,f.z+=m.z,f.normalize(),s.push(f.x,f.y,f.z),m.copy(p)}for(let i=0;i<=t;i++){let f=n+i*l*r,p=Math.sin(f),m=Math.cos(f);for(let n=0;n<=e.length-1;n++){u.x=e[n].x*p,u.y=e[n].y,u.z=e[n].x*m,a.push(u.x,u.y,u.z),d.x=i/t,d.y=n/(e.length-1),o.push(d.x,d.y);let r=s[3*n+0]*p,l=s[3*n+1],f=s[3*n+0]*m;c.push(r,l,f)}}for(let n=0;n<t;n++)for(let t=0;t<e.length-1;t++){let r=t+n*e.length,a=r,o=r+e.length,s=r+e.length+1,c=r+1;i.push(a,o,c),i.push(s,c,o)}this.setIndex(i),this.setAttribute(`position`,new bu(a,3)),this.setAttribute(`uv`,new bu(o,2)),this.setAttribute(`normal`,new bu(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.points,t.segments,t.phiStart,t.phiLength)}},dm=class e extends sd{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new bu(p,3)),this.setAttribute(`normal`,new bu(m,3)),this.setAttribute(`uv`,new bu(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},fm=class e extends sd{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new K,d=new K,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new bu(p,3)),this.setAttribute(`normal`,new bu(m,3)),this.setAttribute(`uv`,new bu(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function pm(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(hm(i))i.isRenderTargetTexture?(H(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(hm(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function mm(e){let t={};for(let n=0;n<e.length;n++){let r=pm(e[n]);for(let e in r)t[e]=r[e]}return t}function hm(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function gm(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function _m(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:J.workingColorSpace}var vm={clone:pm,merge:mm},ym=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,bm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,xm=class extends _d{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ym,this.fragmentShader=bm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=pm(e.uniforms),this.uniformsGroups=gm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new Y().setHex(r.value);break;case`v2`:this.uniforms[n].value=new G().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new K().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new xs().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new q().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new Es().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Sm=class extends xm{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},Cm=class extends _d{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new Y(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Y(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new G(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new lc,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},wm=class extends Cm{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:``,PHYSICAL:``},this.type=`MeshPhysicalMaterial`,this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new G(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Y(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Y(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Y(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return W(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return vo(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){vo(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:``,PHYSICAL:``},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},Tm=class extends _d{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=to,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Em=class extends _d{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function eh(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function th(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var nh=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},rh=class extends nh{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ta,endingEnd:Ta}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case Ea:i=e,o=2*t-n;break;case eo:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case Ea:a=e,s=2*n-t;break;case eo:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},ih=class extends nh{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},ah=class extends nh{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},oh=class extends nh{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=lh(n,t,g,y,r);i[p]=sh(x,o,_,b,m)}return i}};function sh(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function ch(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function lh(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=sh(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=ch(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var uh=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=eh(t,this.TimeBufferType),this.values=eh(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:eh(e.times,Array),values:eh(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),th(e.settings)&&(n.settings={inTangents:eh(e.settings.inTangents,Array),outTangents:eh(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ah(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ih(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new rh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new oh(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case xa:t=this.InterpolantFactoryMethodDiscrete;break;case Sa:t=this.InterpolantFactoryMethodLinear;break;case Ca:t=this.InterpolantFactoryMethodSmooth;break;case wa:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return H(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return xa;case this.InterpolantFactoryMethodLinear:return Sa;case this.InterpolantFactoryMethodSmooth:return Ca;case this.InterpolantFactoryMethodBezier:return wa}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;th(this.settings)&&(dh(this.settings.inTangents,e),dh(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;th(this.settings)&&(fh(this.settings.inTangents,e),fh(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(U(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(U(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){U(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){U(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&fo(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){U(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Ca,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,th(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function dh(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function fh(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}uh.prototype.ValueTypeName=``,uh.prototype.TimeBufferType=Float32Array,uh.prototype.ValueBufferType=Float32Array,uh.prototype.DefaultInterpolation=Sa;var ph=class extends uh{constructor(e,t,n){super(e,t,n)}};ph.prototype.ValueTypeName=`bool`,ph.prototype.ValueBufferType=Array,ph.prototype.DefaultInterpolation=xa,ph.prototype.InterpolantFactoryMethodLinear=void 0,ph.prototype.InterpolantFactoryMethodSmooth=void 0;var mh=class extends uh{constructor(e,t,n,r){super(e,t,n,r)}};mh.prototype.ValueTypeName=`color`;var hh=class extends uh{constructor(e,t,n,r){super(e,t,n,r)}};hh.prototype.ValueTypeName=`number`;var gh=class extends nh{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)as.slerpFlat(i,0,a,c-o,a,c,s);return i}},_h=class extends uh{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new gh(this.times,this.values,this.getValueSize(),e)}};_h.prototype.ValueTypeName=`quaternion`,_h.prototype.InterpolantFactoryMethodSmooth=void 0;var vh=class extends uh{constructor(e,t,n){super(e,t,n)}};vh.prototype.ValueTypeName=`string`,vh.prototype.ValueBufferType=Array,vh.prototype.DefaultInterpolation=xa,vh.prototype.InterpolantFactoryMethodLinear=void 0,vh.prototype.InterpolantFactoryMethodSmooth=void 0;var yh=class extends uh{constructor(e,t,n,r){super(e,t,n,r)}};yh.prototype.ValueTypeName=`vector`;var bh=class extends tl{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new Y(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},xh=class extends bh{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(tl.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Y(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Sh=new Es,Ch=new K,wh=new K,Th=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new G(512,512),this.mapType=gr,this.map=null,this.mapPass=null,this.matrix=new Es,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new bp,this._frameExtents=new G(1,1),this._viewportCount=1,this._viewports=[new xs(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Ch.setFromMatrixPosition(e.matrixWorld),t.position.copy(Ch),wh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(wh),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){Sh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Sh,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Sh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Eh=new K,eg=new as,tg=new K,ng=class extends tl{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new Es,this.projectionMatrix=new Es,this.projectionMatrixInverse=new Es,this.coordinateSystem=lo,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Eh,eg,tg),tg.x===1&&tg.y===1&&tg.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Eh,eg,tg.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Eh,eg,tg),tg.x===1&&tg.y===1&&tg.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Eh,eg,tg.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},rg=new K,ig=new G,ag=new G,og=class extends ng{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=wo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Co*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return wo*2*Math.atan(Math.tan(Co*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){rg.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(rg.x,rg.y).multiplyScalar(-e/rg.z),rg.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(rg.x,rg.y).multiplyScalar(-e/rg.z)}getViewSize(e,t){return this.getViewBounds(e,ig,ag),t.subVectors(ag,ig)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Co*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},sg=class extends ng{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},cg=class extends Th{constructor(){super(new sg(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},lg=class extends bh{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(tl.DEFAULT_UP),this.updateMatrix(),this.target=new tl,this.shadow=new cg}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},ug=class extends sd{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type=`InstancedBufferGeometry`,this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},dg=-90,fg=1,pg=class extends tl{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new og(dg,fg,e,t);r.layers=this.layers,this.add(r);let i=new og(dg,fg,e,t);i.layers=this.layers,this.add(i);let a=new og(dg,fg,e,t);a.layers=this.layers,this.add(a);let o=new og(dg,fg,e,t);o.layers=this.layers,this.add(o);let s=new og(dg,fg,e,t);s.layers=this.layers,this.add(s);let c=new og(dg,fg,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},mg=class extends og{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},hg=RegExp(`[\\[\\]\\.:\\/]`,`g`),gg=`[^\\[\\]\\.:\\/]`,_g=`((?:WC+[\\/:])*)`.replace(`WC`,gg),vg=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,gg),yg=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,gg),bg=RegExp(`^`+_g+`([^\\[\\]:\\/]+)?`+vg+yg+`$`),xg=[`material`,`materials`,`bones`,`map`],Sg=[`__proto__`,`constructor`,`prototype`],Cg=class{constructor(e,t,n){let r=n||wg.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},wg=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(hg,``)}static parseTrackName(e){let t=bg.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);xg.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){H(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(Sg.includes(r)||Sg.includes(n.objectIndex)||Sg.includes(i)||Sg.includes(a)){U(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){U(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){U(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){U(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){U(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){U(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){U(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){U(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){U(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){U(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){U(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){U(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};wg.Composite=Cg,wg.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},wg.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},wg.prototype.GetterByBindingType=[wg.prototype._getValue_direct,wg.prototype._getValue_array,wg.prototype._getValue_arrayElement,wg.prototype._getValue_toArray],wg.prototype.SetterByBindingTypeAndVersioning=[[wg.prototype._setValue_direct,wg.prototype._setValue_direct_setNeedsUpdate,wg.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[wg.prototype._setValue_array,wg.prototype._setValue_array_setNeedsUpdate,wg.prototype._setValue_array_setMatrixWorldNeedsUpdate],[wg.prototype._setValue_arrayElement,wg.prototype._setValue_arrayElement_setNeedsUpdate,wg.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[wg.prototype._setValue_fromArray,wg.prototype._setValue_fromArray_setNeedsUpdate,wg.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}};function Tg(e,t,n,r){let i=Eg(r);switch(n){case ni:return e*t;case si:case ci:return e*t/i.components*i.byteLength;case li:case ui:return e*t*2/i.components*i.byteLength;case ri:return e*t*3/i.components*i.byteLength;case ii:case di:return e*t*4/i.components*i.byteLength;case fi:case pi:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case mi:case hi:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case _i:case yi:return Math.max(e,16)*Math.max(t,8)/4;case gi:case vi:return Math.max(e,8)*Math.max(t,8)/2;case bi:case xi:case Ci:case wi:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Si:case Ti:case Ei:case ea:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ta:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case na:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case ra:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case ia:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case aa:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case oa:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case sa:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case ca:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case la:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case ua:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case da:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case fa:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case pa:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case ma:case ha:case ga:return Math.ceil(e/4)*Math.ceil(t/4)*16;case _a:case va:return Math.ceil(e/4)*Math.ceil(t/4)*8;case ya:case ba:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function Eg(e){switch(e){case gr:case _r:return{byteLength:1,components:1};case yr:case vr:case Cr:return{byteLength:2,components:1};case wr:case Tr:return{byteLength:2,components:4};case xr:case br:case Sr:return{byteLength:4,components:1};case ei:case ti:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?H(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function e_(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function t_(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let a=n.array,o=n.updateRanges;if(e.bindBuffer(r,t),o.length===0)e.bufferSubData(r,0,a);else{o.sort(i);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(r,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}}}var X={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distance_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},n_=class extends Cs{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new rm(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new cm(5,5,5),i=new xm({name:`CubemapFromEquirect`,uniforms:pm(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new ip(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=pr),new pg(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},r_=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new pg(1,10,null),this._boxMesh=new ip(new cm(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=s_(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=o_(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=s_(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=o_(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function i_(e,t,n){return new n_(e,{minFilter:hr,generateMipmaps:t,type:Cr,colorSpace:ro,depthBuffer:n})}function a_(e,t,n){return new xm({name:e,uniforms:t,vertexShader:X.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function o_(e){return a_(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function s_(e){return a_(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var c_=256,l_=256,u_=512,d_=class{constructor(e){this._cubeMapGenerator=new r_(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(ts(6/i),16),c_),o=Math.min(2*a,l_),s=2/o,c=2/a,l=Math.max(Math.sqrt(Math.max(i*i-c*c/3-s*s/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=i_(a,!1,!1),n.texture.minFilter=pr);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=f_());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(l*l),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*l/s):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(ts(n),l_),u_);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=i_(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function f_(){return a_(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var Z={common:{diffuse:{value:new Y(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new q},alphaMap:{value:null},alphaMapTransform:{value:new q},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new q}},envmap:{envMap:{value:null},envMapRotation:{value:new q},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new q}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new q}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new q},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new q},normalScale:{value:new G(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new q},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new q}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new q}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new q}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Y(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Y(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new q},alphaTest:{value:0},uvTransform:{value:new q}},sprite:{diffuse:{value:new Y(0xffffff)},opacity:{value:1},center:{value:new G(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new q},alphaMap:{value:null},alphaMapTransform:{value:new q},alphaTest:{value:0}}},p_={basic:{uniforms:mm([Z.common,Z.specularmap,Z.envmap,Z.aomap,Z.lightmap,Z.fog]),vertexShader:X.meshbasic_vert,fragmentShader:X.meshbasic_frag},lambert:{uniforms:mm([Z.common,Z.specularmap,Z.envmap,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.fog,Z.lights,{emissive:{value:new Y(0)},envMapIntensity:{value:1}}]),vertexShader:X.meshlambert_vert,fragmentShader:X.meshlambert_frag},phong:{uniforms:mm([Z.common,Z.specularmap,Z.envmap,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.fog,Z.lights,{emissive:{value:new Y(0)},specular:{value:new Y(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:X.meshphong_vert,fragmentShader:X.meshphong_frag},standard:{uniforms:mm([Z.common,Z.envmap,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.roughnessmap,Z.metalnessmap,Z.fog,Z.lights,{emissive:{value:new Y(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:X.meshphysical_vert,fragmentShader:X.meshphysical_frag},toon:{uniforms:mm([Z.common,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.gradientmap,Z.fog,Z.lights,{emissive:{value:new Y(0)}}]),vertexShader:X.meshtoon_vert,fragmentShader:X.meshtoon_frag},matcap:{uniforms:mm([Z.common,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.fog,{matcap:{value:null}}]),vertexShader:X.meshmatcap_vert,fragmentShader:X.meshmatcap_frag},points:{uniforms:mm([Z.points,Z.fog]),vertexShader:X.points_vert,fragmentShader:X.points_frag},dashed:{uniforms:mm([Z.common,Z.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:X.linedashed_vert,fragmentShader:X.linedashed_frag},depth:{uniforms:mm([Z.common,Z.displacementmap]),vertexShader:X.depth_vert,fragmentShader:X.depth_frag},normal:{uniforms:mm([Z.common,Z.bumpmap,Z.normalmap,Z.displacementmap,{opacity:{value:1}}]),vertexShader:X.meshnormal_vert,fragmentShader:X.meshnormal_frag},sprite:{uniforms:mm([Z.sprite,Z.fog]),vertexShader:X.sprite_vert,fragmentShader:X.sprite_frag},background:{uniforms:{uvTransform:{value:new q},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:X.background_vert,fragmentShader:X.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new q}},vertexShader:X.backgroundCube_vert,fragmentShader:X.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:X.cube_vert,fragmentShader:X.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:X.equirect_vert,fragmentShader:X.equirect_frag},distance:{uniforms:mm([Z.common,Z.displacementmap,{referencePosition:{value:new K},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:X.distance_vert,fragmentShader:X.distance_frag},shadow:{uniforms:mm([Z.lights,Z.fog,{color:{value:new Y(0)},opacity:{value:1}}]),vertexShader:X.shadow_vert,fragmentShader:X.shadow_frag}};p_.physical={uniforms:mm([p_.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new q},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new q},clearcoatNormalScale:{value:new G(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new q},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new q},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new q},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new q},sheen:{value:0},sheenColor:{value:new Y(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new q},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new q},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new q},transmissionSamplerSize:{value:new G},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new q},attenuationDistance:{value:0},attenuationColor:{value:new Y(0)},specularColor:{value:new Y(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new q},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new q},anisotropyVector:{value:new G},anisotropyMap:{value:null},anisotropyMapTransform:{value:new q}}]),vertexShader:X.meshphysical_vert,fragmentShader:X.meshphysical_frag};var m_={r:0,b:0,g:0},h_=new Es,g_=new q;g_.set(-1,0,0,0,1,0,0,0,1);function __(e,t,n,r,i,a){let o=new Y(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=n.mapping;n=(r===301||r===302||r===303||r===304)&&e.backgroundBlurriness>0&&n.isPMREMTexture===!1?g(e):t.get(n)}return n}function g(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new d_(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}function _(t,r){t.getRGB(m_,_m(e)),n.buffers.color.setClear(m_.r,m_.g,m_.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,_(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,_(o,s)},render:function(t){let r=!1,i=h(t);i===null?_(o,s):i&&i.isColor&&(_(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new ip(new cm(1,1,1),new xm({name:`BackgroundCubeMaterial`,uniforms:pm(p_.backgroundCube.uniforms),vertexShader:p_.backgroundCube.vertexShader,fragmentShader:p_.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(h_.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(g_),l.material.toneMapped=J.getTransfer(i.colorSpace)!==ao,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new ip(new dm(2,2),new xm({name:`BackgroundMaterial`,uniforms:pm(p_.background.uniforms),vertexShader:p_.background.vertexShader,fragmentShader:p_.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=J.getTransfer(i.colorSpace)!==ao,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function v_(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=u(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,l=s[c];l===void 0&&(l={},s[c]=l);let d=l[i.id];d===void 0&&(d={},l[i.id]=d);let f=d[o];return f===void 0&&(f=u(e.createVertexArray()),d[o]=f),f}function u(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function d(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function f(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function p(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function m(e){h(e,0)}function h(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function g(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function _(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function v(n,r,i,a){p();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}g()}function y(){b(),o=!0,a!==i&&(a=i,s(a.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,r,i,c,u){let p=!1,m=l(n,c,i,r);a!==m&&(a=m,s(a.object)),(p=d(n,c,i,u))&&f(n,c,i,u),u!==null&&t.update(u,e.ELEMENT_ARRAY_BUFFER),(p||o)&&(o=!1,v(n,r,i,c),u!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(u).buffer))},reset:y,resetDefaultState:b,dispose:function(){y();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:p,enableAttribute:m,disableUnusedAttributes:g}}function y_(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function b_(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(H(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&H(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&H(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function x_(e){let t=this,n=null,r=0,i=!1,a=!1,o=new hd,s=new q,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var S_=256,C_=3,w_=20,T_=256,E_=16,e1=3,t1=new K,n1=new Y,r1=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new r_(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=t1}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(n1));let h=new pg(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(S_,ts(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?S_:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=i_(e,!1,!1),n=Math.log2(e)-C_;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=i_(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=i1(),this._integrationMaterial=a1());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/E_);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-e1)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(T_*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=o1());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function i1(){return a_(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${T_}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function a1(){return a_(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:E_}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function o1(){return a_(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${w_}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function s1(e){let t=new WeakMap,n=new WeakMap,r=null;function i(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return o(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new n_(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,c),o(i.texture,n.mapping)}return null}}}return n}function a(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new r1(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||o&&c&&s(c)?(r===null&&(r=new r1(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,l),i.texture):null}}}return t}function o(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function s(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function c(e){let n=e.target;n.removeEventListener(`dispose`,c);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function l(e){let t=e.target;t.removeEventListener(`dispose`,l);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(e,t=!1){return e==null?null:t?a(e):i(e)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function c1(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&vo(`WebGLRenderer: `+e+` extension not supported.`),t}}}function l1(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?yu:vu)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function u1(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function d1(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:U(`WebGLInfo: Unknown draw mode:`,r)}}}}function f1(e,t,n){let r=new WeakMap,i=new xs;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new ws(h,p,m,u);g.type=Sr,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new G(p,m)},r.set(o,d);function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function p1(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var m1={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function h1(e,t,n,r,i,a){let o=new Cs(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new sd;u.setAttribute(`position`,new bu([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new bu([0,2,0,0,2,0],2));let d=new Sm({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new ip(u,d),p=new sg(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1,x=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new Cs(t,n,{type:Cr,depthBuffer:!1,stencilBuffer:!1}),c=new Cs(t,n,{type:Cr,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new am(t,n),a===!0&&(l.format=oi,l.type=Er)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e){e.toneMapping=_,g=!0;let t=performance.now(),n=(t-x)/1e3;x=t;let r=o,i=s;for(let t=0;t<y.length;t++){let a=y[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},J.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=m1[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var g1=new bs,_1=new am(1,1),v1=new om(1),y1=new ws,b1=new Ts,x1=new rm,S1=[],C1=[],w1=new Float32Array(16),T1=new Float32Array(9),E1=new Float32Array(4);function e0(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=S1[i];if(a===void 0&&(a=new Float32Array(i),S1[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function t0(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function n0(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function r0(e,t){let n=C1[t];n===void 0&&(n=new Int32Array(t),C1[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function i0(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function a0(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(t0(n,t))return;e.uniform2fv(this.addr,t),n0(n,t)}}function o0(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(t0(n,t))return;e.uniform3fv(this.addr,t),n0(n,t)}}function s0(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(t0(n,t))return;e.uniform4fv(this.addr,t),n0(n,t)}}function c0(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(t0(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),n0(n,t)}else{if(t0(n,r))return;E1.set(r),e.uniformMatrix2fv(this.addr,!1,E1),n0(n,r)}}function l0(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(t0(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),n0(n,t)}else{if(t0(n,r))return;T1.set(r),e.uniformMatrix3fv(this.addr,!1,T1),n0(n,r)}}function u0(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(t0(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),n0(n,t)}else{if(t0(n,r))return;w1.set(r),e.uniformMatrix4fv(this.addr,!1,w1),n0(n,r)}}function d0(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function f0(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(t0(n,t))return;e.uniform2iv(this.addr,t),n0(n,t)}}function p0(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(t0(n,t))return;e.uniform3iv(this.addr,t),n0(n,t)}}function m0(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(t0(n,t))return;e.uniform4iv(this.addr,t),n0(n,t)}}function h0(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function g0(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(t0(n,t))return;e.uniform2uiv(this.addr,t),n0(n,t)}}function _0(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(t0(n,t))return;e.uniform3uiv(this.addr,t),n0(n,t)}}function v0(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(t0(n,t))return;e.uniform4uiv(this.addr,t),n0(n,t)}}function y0(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function b0(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?y0(_1):g1,n.setTexture2D(t||a,i)}function x0(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||b1,i)}function S0(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?y0(v1):x1,n.setTextureCube(t||a,i)}function C0(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||y1,i)}function w0(e){switch(e){case 5126:return i0;case 35664:return a0;case 35665:return o0;case 35666:return s0;case 35674:return c0;case 35675:return l0;case 35676:return u0;case 5124:case 35670:return d0;case 35667:case 35671:return f0;case 35668:case 35672:return p0;case 35669:case 35673:return m0;case 5125:return h0;case 36294:return g0;case 36295:return _0;case 36296:return v0;case 35678:case 36198:case 36298:case 36306:case 35682:return b0;case 35679:case 36299:case 36307:return x0;case 35680:case 36300:case 36308:case 36293:return S0;case 36289:case 36303:case 36311:case 36292:return C0}}function T0(e,t){e.uniform1fv(this.addr,t)}function E0(e,t){let n=e0(t,this.size,2);e.uniform2fv(this.addr,n)}function ev(e,t){let n=e0(t,this.size,3);e.uniform3fv(this.addr,n)}function tv(e,t){let n=e0(t,this.size,4);e.uniform4fv(this.addr,n)}function nv(e,t){let n=e0(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function rv(e,t){let n=e0(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function iv(e,t){let n=e0(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function av(e,t){e.uniform1iv(this.addr,t)}function ov(e,t){e.uniform2iv(this.addr,t)}function sv(e,t){e.uniform3iv(this.addr,t)}function cv(e,t){e.uniform4iv(this.addr,t)}function lv(e,t){e.uniform1uiv(this.addr,t)}function uv(e,t){e.uniform2uiv(this.addr,t)}function dv(e,t){e.uniform3uiv(this.addr,t)}function fv(e,t){e.uniform4uiv(this.addr,t)}function pv(e,t,n){let r=this.cache,i=t.length,a=r0(n,i),o;t0(r,a)||(e.uniform1iv(this.addr,a),n0(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?y0(_1):g1;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function mv(e,t,n){let r=this.cache,i=t.length,a=r0(n,i);t0(r,a)||(e.uniform1iv(this.addr,a),n0(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||b1,a[e])}function hv(e,t,n){let r=this.cache,i=t.length,a=r0(n,i),o;t0(r,a)||(e.uniform1iv(this.addr,a),n0(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?y0(v1):x1;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function gv(e,t,n){let r=this.cache,i=t.length,a=r0(n,i);t0(r,a)||(e.uniform1iv(this.addr,a),n0(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||y1,a[e])}function _v(e){switch(e){case 5126:return T0;case 35664:return E0;case 35665:return ev;case 35666:return tv;case 35674:return nv;case 35675:return rv;case 35676:return iv;case 5124:case 35670:return av;case 35667:case 35671:return ov;case 35668:case 35672:return sv;case 35669:case 35673:return cv;case 5125:return lv;case 36294:return uv;case 36295:return dv;case 36296:return fv;case 35678:case 36198:case 36298:case 36306:case 35682:return pv;case 35679:case 36299:case 36307:return mv;case 35680:case 36300:case 36308:case 36293:return hv;case 36289:case 36303:case 36311:case 36292:return gv}}var vv=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=w0(t.type)}},yv=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=_v(t.type)}},bv=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},xv=/(\w+)(\])?(\[|\.)?/g;function Sv(e,t){e.seq.push(t),e.map[t.id]=t}function Cv(e,t,n){let r=e.name,i=r.length;for(xv.lastIndex=0;;){let a=xv.exec(r),o=xv.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){Sv(n,l===void 0?new vv(s,e,t):new yv(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new bv(s),Sv(n,e)),n=e}}}var wv=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);Cv(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function Tv(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var Ev=37297,ey=0;function ty(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var ny=new q;function ry(e){J._getMatrix(ny,J.workingColorSpace,e);let t=`mat3( ${ny.elements.map(e=>e.toFixed(4))} )`;switch(J.getTransfer(e)){case io:return[t,`LinearTransferOETF`];case ao:return[t,`sRGBTransferOETF`];default:return H(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function iy(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+ty(e.getShaderSource(t),r)}return i}var ay={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},oy=new K;function sy(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function cy(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function ly(e){return e!==``}function uy(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function dy(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var fy=/^[ \t]*#include +<([\w\d./]+)>/gm;function py(e){return e.replace(fy,my)}function my(e,t){let n=X[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return py(n)}var hy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function gy(e){return e.replace(hy,_y)}function _y(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function vy(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var yy={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},by={302:`ENVMAP_MODE_REFRACTION`},xy={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function Sy(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return yy[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:by[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:xy[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(ly).join(`
`),p=sy(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(ly).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(ly).join(`
`)).length>0&&(g+=`
`)):(h=[vy(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(ly).join(`
`),g=[vy(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:X.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=ay[t];return n===void 0?(H(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,X.colorspace_pars_fragment,function(e,t){let n=ry(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(J.getLuminanceCoefficients(oy),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${oy.x.toFixed(4)}, ${oy.y.toFixed(4)}, ${oy.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(ly).join(`
`)),o=py(o),o=uy(o,n),o=dy(o,n),s=py(s),s=uy(s,n),s=dy(s,n),o=gy(o),s=gy(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=Tv(i,i.VERTEX_SHADER,v),x=Tv(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=iy(i,b,`vertex`),n=iy(i,x,`fragment`);U(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):H(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new wv(i,m),w=cy(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,Ev)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=ey++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var Cy=0,wy=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Ty(e),t.set(e,n)),n}},Ty=class{constructor(e){this.id=Cy++,this.code=e,this.usedTimes=0}};function Ey(e,t,n,r,i,a){let o=new uc,s=new wy,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function h(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&H(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,k,A;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=p_[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,A=t.id}let j=e.getRenderTarget(),ee=e.state.buffers.depth.getReversed(),M=m.isInstancedMesh===!0,N=m.isBatchedMesh===!0,te=!!i.map,ne=!!i.matcap,re=!!x,ie=re&&x.isPMREMTexture===!0,ae=!!i.aoMap,oe=!!i.lightMap,se=!!i.bumpMap&&i.wireframe===!1,ce=!!i.normalMap,le=!!i.displacementMap,ue=!!i.emissiveMap,de=!!i.metalnessMap,fe=!!i.roughnessMap,pe=i.anisotropy>0,me=i.clearcoat>0,he=i.diffuseRoughness>0,ge=i.dispersion>0,P=i.retroreflectivity>0,_e=i.iridescence>0,ve=i.sheen>0,ye=i.transmission>0,be=pe&&!!i.anisotropyMap,xe=me&&!!i.clearcoatMap,Se=me&&!!i.clearcoatNormalMap,Ce=me&&!!i.clearcoatRoughnessMap,F=he&&!!i.diffuseRoughnessMap,we=_e&&!!i.iridescenceMap,I=_e&&!!i.iridescenceThicknessMap,Te=ve&&!!i.sheenColorMap,L=ve&&!!i.sheenRoughnessMap,Ee=!!i.specularMap,R=!!i.specularColorMap,z=!!i.specularIntensityMap,et=ye&&!!i.transmissionMap,tt=ye&&!!i.thicknessMap,nt=!!i.gradientMap,rt=!!i.alphaMap,it=i.alphaTest>0,at=!!i.alphaHash,ot=!!i.extensions,st=0;i.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(st=e.toneMapping);let ct=ie?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,lt={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:N,batchingColor:N&&m._colorsTexture!==null,instancing:M,instancingColor:M&&m.instanceColor!==null,instancingMorph:M&&m.morphTexture!==null,outputColorSpace:j===null?e.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:J.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:te,matcap:ne,envMap:re,envMapMode:re&&x.mapping,envMapPMREM:ie,envMapMaxLod:ie?ct.length-1:null,envMapSize:ie?ct[0].width:null,aoMap:ae,lightMap:oe,bumpMap:se,normalMap:ce,displacementMap:le,emissiveMap:ue,normalMapObjectSpace:ce&&i.normalMapType===1,normalMapTangentSpace:ce&&i.normalMapType===0,packedNormalMap:ce&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:de,roughnessMap:fe,anisotropy:pe,anisotropyMap:be,clearcoat:me,clearcoatMap:xe,clearcoatNormalMap:Se,clearcoatRoughnessMap:Ce,diffuseRoughness:he,diffuseRoughnessMap:F,dispersion:ge,retroreflection:P,iridescence:_e,iridescenceMap:we,iridescenceThicknessMap:I,sheen:ve,sheenColorMap:Te,sheenRoughnessMap:L,specularMap:Ee,specularColorMap:R,specularIntensityMap:z,transmission:ye,transmissionMap:et,thicknessMap:tt,gradientMap:nt,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:rt,alphaTest:it,alphaHash:at,combine:i.combine,mapUv:te&&p(i.map.channel),aoMapUv:ae&&p(i.aoMap.channel),lightMapUv:oe&&p(i.lightMap.channel),bumpMapUv:se&&p(i.bumpMap.channel),normalMapUv:ce&&p(i.normalMap.channel),displacementMapUv:le&&p(i.displacementMap.channel),emissiveMapUv:ue&&p(i.emissiveMap.channel),metalnessMapUv:de&&p(i.metalnessMap.channel),roughnessMapUv:fe&&p(i.roughnessMap.channel),anisotropyMapUv:be&&p(i.anisotropyMap.channel),clearcoatMapUv:xe&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:Se&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ce&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:F&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:we&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:I&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:Te&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:L&&p(i.sheenRoughnessMap.channel),specularMapUv:Ee&&p(i.specularMap.channel),specularColorMapUv:R&&p(i.specularColorMap.channel),specularIntensityMapUv:z&&p(i.specularIntensityMap.channel),transmissionMapUv:et&&p(i.transmissionMap.channel),thicknessMapUv:tt&&p(i.thicknessMap.channel),alphaMapUv:rt&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(ce||pe),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(te||rt),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&ce===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ee,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:st,decodeVideoTexture:te&&i.map.isVideoTexture===!0&&J.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:ue&&i.emissiveMap.isVideoTexture===!0&&J.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:ot&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(ot&&i.extensions.multiDraw===!0||N)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return lt.vertexUv1s=c.has(1),lt.vertexUv2s=c.has(2),lt.vertexUv3s=c.has(3),c.clear(),lt},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(m(t,e),h(t,e)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=p_[t];n=vm.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new Sy(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function e2(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function t2(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function n2(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function r2(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||t2),r.length>1&&r.sort(t||n2),i.length>1&&i.sort(t||n2)}}}function i2(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new r2,e.set(t,[i])):n>=r.length?(i=new r2,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function a2(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new K,color:new Y};break;case`SpotLight`:n={position:new K,direction:new K,color:new Y,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new K,color:new Y,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new K,skyColor:new Y,groundColor:new Y};break;case`RectAreaLight`:n={color:new Y,position:new K,halfWidth:new K,halfHeight:new K}}return e[t.id]=n,n}}}function o2(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new G};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new G,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var s2=0;function c2(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function l2(e){let t=new a2,n=o2(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new K,a=new Es,o=new Es;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(c2);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=Z.LTC_FLOAT_1,r.rectAreaLTC2=Z.LTC_FLOAT_2):(r.rectAreaLTC1=Z.LTC_HALF_1,r.rectAreaLTC2=Z.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=s2++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function u2(e){let t=new l2(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function d2(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new u2(e),t.set(n,[a])):r>=i.length?(a=new u2(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var f2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,p2=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,m2=[new K(1,0,0),new K(-1,0,0),new K(0,1,0),new K(0,-1,0),new K(0,0,1),new K(0,0,-1)],h2=[new K(0,-1,0),new K(0,-1,0),new K(0,0,1),new K(0,0,-1),new K(0,-1,0),new K(0,-1,0)],g2=new Es,_2=new K,v2=new K;function y2(e,t,n){let r=new bp,i=new G,a=new G,o=new xs,s=new Tm,c=new Em,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new xm({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new G},radius:{value:4}},vertexShader:f2,fragmentShader:p2}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new sd;m.setAttribute(`position`,new _u(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new ip(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let _=this.type;this.render=function(t,n,s){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||t.length===0)return;this.type===2&&(H(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=_!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){H(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let m=d.getFrameExtents();i.multiply(m),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/m.x),i.x=a.x*m.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/m.y),i.y=a.y*m.y,d.mapSize.y=a.y));let h=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=h,d.map===null||p===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){H(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new Cs(i.x,i.y,{format:li,type:Cr,minFilter:pr,magFilter:pr,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new am(i.x,i.y,Sr),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=ai,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=ur,d.map.depthTexture.magFilter=ur}else l.isPointLight?(d.map=new n_(i.x),d.map.depthTexture=new om(i.x,xr)):(d.map=new Cs(i.x,i.y),d.map.depthTexture=new am(i.x,i.y,xr)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=ai,this.type===1?(d.map.depthTexture.compareFunction=h?518:515,d.map.depthTexture.minFilter=pr,d.map.depthTexture.magFilter=pr):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=ur,d.map.depthTexture.magFilter=ur);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let g=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);let _=d.camera.layers.mask&0xfffffffe?d.camera.layers:s.layers;for(let t=0;t<g;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),_2.setFromMatrixPosition(l.matrixWorld),e.position.copy(_2),v2.copy(e.position),v2.add(m2[t]),e.up.copy(h2[t]),e.lookAt(v2),e.updateMatrixWorld(),n.makeTranslation(-_2.x,-_2.y,-_2.z),g2.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(g2,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}r=d.getFrustum(t),b(n,s,i,l,_,this.type)}d.isPointLightShadow!==!0&&this.type===3&&v(d,s),d.needsUpdate=!1}_=this.type,g.needsUpdate=!1,e.setRenderTarget(c,l,d)};function v(n,r){let a=t.update(h);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null?n.mapPass=new Cs(i.x,i.y,{format:li,type:Cr}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value.set(n.map.width,n.map.height),f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,h,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,h,null)}function y(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,x)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function b(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=y(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=y(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)b(l[e],i,a,o,s,c)}function x(e){e.target.removeEventListener(`dispose`,x);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function b2(e,t){let n=new function(){let t=!1,n=new xs,r=null,i=new xs(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?se(e.DEPTH_TEST):ce(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=bo[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?se(e.STENCIL_TEST):ce(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new Y(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,j=0,ee=e.getParameter(e.VERSION);ee.indexOf(`WebGL`)===-1?ee.indexOf(`OpenGL ES`)!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(ee)[1]),A=j>=2):(j=parseFloat(/^WebGL (\d)/.exec(ee)[1]),A=j>=1);let M=null,N={},te=e.getParameter(e.SCISSOR_BOX),ne=e.getParameter(e.VIEWPORT),re=new xs().fromArray(te),ie=new xs().fromArray(ne);function ae(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let oe={};oe[e.TEXTURE_2D]=ae(e.TEXTURE_2D,e.TEXTURE_2D,1),oe[e.TEXTURE_CUBE_MAP]=ae(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),oe[e.TEXTURE_2D_ARRAY]=ae(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),oe[e.TEXTURE_3D]=ae(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),se(e.DEPTH_TEST),r.setFunc(3),fe(!1),pe(1),se(e.CULL_FACE),de(0);function se(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function ce(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let le={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};le[103]=e.MIN,le[104]=e.MAX;let ue={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function de(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(ce(e.BLEND),p=!1);else if(p===!1&&(se(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:U(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:U(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:U(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:U(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(le[n],le[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(ue[r],ue[i],ue[o],ue[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function fe(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function pe(t){t===0?ce(e.CULL_FACE):(se(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function me(t,n,i){t?(se(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):ce(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:se,disable:ce,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:de,setMaterial:function(t,a){t.side===2?ce(e.CULL_FACE):se(e.CULL_FACE);let o=t.side===1;a&&(o=!o),fe(o),t.blending===1&&t.transparent===!1?de(0):de(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),me(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?se(e.SAMPLE_ALPHA_TO_COVERAGE):ce(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:fe,setCullFace:pe,setLineWidth:function(t){t!==E&&(A&&e.lineWidth(t),E=t)},setPolygonOffset:me,setScissorTest:function(t){t?se(e.SCISSOR_TEST):ce(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),M!==t&&(e.activeTexture(t),M=t)},bindTexture:function(t,n,r){r===void 0&&(r=M===null?e.TEXTURE0+k-1:M);let i=N[r];i===void 0&&(i={type:void 0,texture:void 0},N[r]=i),(i.type!==t||i.texture!==n)&&(M!==r&&(e.activeTexture(r),M=r),e.bindTexture(t,n||oe[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=N[M];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){U(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){U(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){U(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){U(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){U(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){U(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){U(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){U(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){U(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){U(`WebGLState:`,e)}},scissor:function(t){re.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),re.copy(t))},viewport:function(t){ie.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),ie.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},M=null,N={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new Y(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,re.set(0,0,e.canvas.width,e.canvas.height),ie.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function x2(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new G,u=new WeakMap,d=new Set,f,p=new WeakMap,m=new Set,h=new FinalizationRegistry(e=>m.delete(e)),g=!1;try{g=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function _(e,t){return g?new OffscreenCanvas(e,t):po(`canvas`)}function v(e,t,n){let r=1,i=be(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);f===void 0&&(f=_(n,a));let o=t?_(n,a):f;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),H(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&H(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function y(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function b(t){e.generateMipmap(t)}function x(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function S(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];H(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||H(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?io:J.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function C(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,H(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function w(e,t){return y(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function T(e){let t=new WeakRef(e);r.get(e).__ref=t,m.add(t),h.register(e,t,t)}function E(e){let t=r.get(e).__ref;t!==void 0&&(m.delete(t),h.unregister(t))}function D(e){k(e.target)}function O(e){A(e.target)}function k(e){e.removeEventListener(`dispose`,D),E(e),j(e),e.isVideoTexture&&u.delete(e),e.isHTMLTexture&&d.delete(e)}function A(e){e.removeEventListener(`dispose`,O),E(e),M(e)}function j(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=p.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&ee(e),Object.keys(i).length===0&&p.delete(n)}r.remove(e)}function ee(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=p.get(i);delete a[n.__cacheKey],o.memory.textures--}function M(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&k(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}let N=0;function te(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function ne(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)H(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)H(`WebGLRenderer: Texture marked for update but image is incomplete`);else{de(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function re(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?fe(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let ie={[sr]:e.REPEAT,[cr]:e.CLAMP_TO_EDGE,[lr]:e.MIRRORED_REPEAT},ae={[ur]:e.NEAREST,[dr]:e.NEAREST_MIPMAP_NEAREST,[fr]:e.NEAREST_MIPMAP_LINEAR,[pr]:e.LINEAR,[mr]:e.LINEAR_MIPMAP_NEAREST,[hr]:e.LINEAR_MIPMAP_LINEAR},oe={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function se(n,a){let o=a.magFilter,s=a.minFilter;if(a.type===1015&&a.format!==1026&&a.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((o!==1003||s!==1003&&s!==1004)&&vo(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),o=ur,s=s!==1003&&s!==1006&&a.mipmaps.length>0?dr:ur),e.texParameteri(n,e.TEXTURE_WRAP_S,ie[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,ie[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,ie[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,ae[o]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,ae[s]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,oe[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function ce(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,D),T(n));let i=n.source,a=p.get(i);a===void 0&&(a={},p.set(i,a));let s=te(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&ee(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function le(e,t,n){return Math.floor(Math.floor(e/n)/t)}function ue(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=le(n.start,r.width,4),c=le(t.start,r.width,4);n.start<=i+1&&a===c&&le(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function de(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=ce(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let f=r.get(u);if(u.version!==f.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=J.getPrimaries(J.workingColorSpace),r=o.colorSpace===``?null:J.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let r=v(o.image,!1,i.maxTextureSize);r=ye(o,r);let p=a.convert(o.format,o.colorSpace),m=a.convert(o.type),h=S(o.internalFormat,p,m,o.normalized,o.colorSpace,o.isVideoTexture);se(c,o);let g,_=o.mipmaps,x=o.isVideoTexture!==!0,T=f.__version===void 0||l===!0,E=u.dataReady,D=w(o,r);if(o.isDepthTexture)h=C(o.format===oi,o.type),T&&(x?n.texStorage2D(e.TEXTURE_2D,1,h,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,null));else if(o.isDataTexture){if(_.length>0){x&&T&&n.texStorage2D(e.TEXTURE_2D,D,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data);o.generateMipmaps=!1}else x?(T&&n.texStorage2D(e.TEXTURE_2D,D,h,r.width,r.height),E&&ue(o,r,p,m)):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,r.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){x&&T&&n.texStorage3D(e.TEXTURE_2D_ARRAY,D,h,_[0].width,_[0].height,r.depth);for(let t=0,i=_.length;t<i;t++)if(g=_[t],o.format!==1023){if(p!==null){if(x){if(E){if(o.layerUpdates.size>0){let r=Tg(g.width,g.height,o.format,o.type);for(let i of o.layerUpdates){let a=g.data.subarray(i*r/g.data.BYTES_PER_ELEMENT,(i+1)*r/g.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,i,g.width,g.height,1,p,a)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,g.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,g.data,0,0)}else H(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else x?E&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,m,g.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,p,m,g.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{x&&T&&n.texStorage2D(e.TEXTURE_2D,D,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],o.format===1023?x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data):p===null?H(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):x?E&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,g.data):n.compressedTexImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,g.data)}}else if(o.isDataArrayTexture){if(x){if(T&&n.texStorage3D(e.TEXTURE_2D_ARRAY,D,h,r.width,r.height,r.depth),E){if(o.layerUpdates.size>0){let t=Tg(r.width,r.height,o.format,o.type);for(let i of o.layerUpdates){let a=r.data.subarray(i*t/r.data.BYTES_PER_ELEMENT,(i+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,i,r.width,r.height,1,p,m,a)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,h,r.width,r.height,r.depth,0,p,m,r.data)}else if(o.isData3DTexture)x?(T&&n.texStorage3D(e.TEXTURE_3D,D,h,r.width,r.height,r.depth),E&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)):n.texImage3D(e.TEXTURE_3D,0,h,r.width,r.height,r.depth,0,p,m,r.data);else if(o.isFramebufferTexture){if(T){if(x)n.texStorage2D(e.TEXTURE_2D,D,h,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<D;r++)n.texImage2D(e.TEXTURE_2D,r,h,t,i,0,p,m,null),t>>=1,i>>=1}}}else if(o.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let i=e.canvas,a;if(i.getAttribute(`content`)!==`drawable`&&i.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==i){i.appendChild(r),d.add(o),i.onpaint=e=>{let t=e.changedElements;for(let e of d)t.includes(e.image)&&(e.needsUpdate=!0)},i.requestPaint();return}try{a=i.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;i.requestPaint();return}let s=Math.ceil(a.width),c=Math.ceil(a.height);if(s===0||c===0)return;(T||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(_.length>0){if(x&&T){let t=be(_[0]);n.texStorage2D(e.TEXTURE_2D,D,h,t.width,t.height)}for(let t=0,r=_.length;t<r;t++)g=_[t],x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,p,m,g):n.texImage2D(e.TEXTURE_2D,t,h,p,m,g);o.generateMipmaps=!1}else if(x){if(T){let t=be(r);n.texStorage2D(e.TEXTURE_2D,D,h,t.width,t.height)}E&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,p,m,r)}else n.texImage2D(e.TEXTURE_2D,0,h,p,m,r);y(o)&&o.mipmapsAutoUpdate===!0&&b(c),f.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function fe(t,o,s){if(o.image.length!==6)return;let c=ce(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=J.getPrimaries(J.workingColorSpace),r=o.colorSpace===``?null:J.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=v(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=ye(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),x=S(o.internalFormat,g,_,o.normalized,o.colorSpace),T=o.isVideoTexture!==!0,E=u.__version===void 0||c===!0,D=l.dataReady,O=w(o,h),k;if(se(e.TEXTURE_CUBE_MAP,o),o.isDepthTexture){if(x=C(o.format===oi,o.type),E){if(T)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,x,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,h.width,h.height,0,g,_,null)}}else if(f){T&&E&&n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,h.width,h.height);for(let t=0;t<6;t++){k=m[t].mipmaps;for(let r=0;r<k.length;r++){let i=k[r];o.format===1023?T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,g,_,i.data):g===null?H(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):T?D&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,i.data)}}}else{if(k=o.mipmaps,T&&E){k.length>0&&O++;let t=be(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,t.width,t.height)}for(let t=0;t<6;t++)if(p){T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<k.length;r++){let i=k[r].image[t].image;T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,i.width,i.height,0,g,_,i.data)}}else{T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,g,_,m[t]);for(let r=0;r<k.length;r++){let i=k[r];T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,g,_,i.image[t])}}}y(o)&&o.mipmapsAutoUpdate===!0&&b(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function pe(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=S(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),ve(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,_e(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function me(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=C(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;ve(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,_e(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,_e(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=S(o.internalFormat,c,l,o.normalized,o.colorSpace);ve(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,_e(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,_e(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function he(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?re(i.depthTexture,0):ne(i.depthTexture,0);let u=c.__webglTexture,d=_e(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)ve(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)ve(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function ge(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)he(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?he(i.__webglFramebuffer[0],t,0):he(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),me(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),me(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let P=[];function _e(e){return Math.min(i.maxSamples,e.samples)}function ve(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function ye(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(J.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&H(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):U(`WebGLTextures: Unsupported texture color space:`,n)),t}function be(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=N;return e>=i.maxTextures&&H(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),N+=1,e},this.resetTextureUnits=function(){N=0},this.getTextureUnits=function(){return N},this.setTextureUnits=function(e){N=e},this.setTexture2D=ne,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?de(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?de(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=re,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&pe(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&ge(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,O),T(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&ve(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=S(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=_e(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),me(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),se(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)pe(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else pe(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);y(i)?b(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),se(c,a),pe(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),y(a)&&b(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),se(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)pe(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else pe(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);y(i)?b(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&ge(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(y(a)&&a.mipmapsAutoUpdate===!0){let t=x(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),b(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(ve(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(P.length=0,P.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&P.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,P))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=ge,this.setupFrameBufferTexture=pe,this.useMultisampledRTT=ve,this.dispose=function(){for(let e of m){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?A(t):k(t))}m.clear(),d.clear()}}function S2(e,t){return{convert:function(n,r=``){let i,a=J.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var C2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,w2=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,T2=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new sm(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new xm({vertexShader:C2,fragmentShader:w2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ip(new dm(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},E2=class extends xo{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new T2,g={},_=t.getContextAttributes(),v=null,y=null,b=[],x=[],S=new G,C=null,w=null,T=new og;T.viewport=new xs;let E=new og;E.viewport=new xs;let D=[T,E],O=new mg,k=null,A=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=b[e];return t===void 0&&(t=new il,b[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=b[e];return t===void 0&&(t=new il,b[e]=t),t.getGripSpace()},this.getHand=function(e){let t=b[e];return t===void 0&&(t=new il,b[e]=t),t.getHandSpace()};function j(e){let t=x.indexOf(e.inputSource);if(t===-1)return;let n=b[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function ee(){r.removeEventListener(`select`,j),r.removeEventListener(`selectstart`,j),r.removeEventListener(`selectend`,j),r.removeEventListener(`squeeze`,j),r.removeEventListener(`squeezestart`,j),r.removeEventListener(`squeezeend`,j),r.removeEventListener(`end`,ee),r.removeEventListener(`inputsourceschange`,M);for(let e=0;e<b.length;e++){let t=x[e];t!==null&&(x[e]=null,b[e].disconnect(t))}k=null,A=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(v),f=null,d=null,u=null,r=null,y=null,re.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(S.width,S.height,!1),w!==null){let e=w.camera;e.fov=w.fov,e.zoom=w.zoom,e.updateProjectionMatrix(),w=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&H(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&H(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,j),r.addEventListener(`selectstart`,j),r.addEventListener(`selectend`,j),r.addEventListener(`squeeze`,j),r.addEventListener(`squeezestart`,j),r.addEventListener(`squeezeend`,j),r.addEventListener(`end`,ee),r.addEventListener(`inputsourceschange`,M),_.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(S),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?oi:ai,a=_.stencil?Er:xr);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new Cs(d.textureWidth,d.textureHeight,{format:ii,type:gr,depthTexture:new am(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new Cs(f.framebufferWidth,f.framebufferHeight,{format:ii,type:gr,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),re.setContext(r),re.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()};function M(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=x.indexOf(n);r>=0&&(x[r]=null,b[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=x.indexOf(n);if(r===-1){for(let e=0;e<b.length;e++)if(e>=x.length){x.push(n),r=e;break}else if(x[e]===null){x[e]=n,r=e;break}if(r===-1)break}let i=b[r];i&&i.connect(n)}}function N(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),O.near=E.near=T.near=t,O.far=E.far=T.far=n,(k!==O.near||A!==O.far)&&(r.updateRenderState({depthNear:O.near,depthFar:O.far}),k=O.near,A=O.far),O.layers.mask=e.layers.mask|6,T.layers.mask=O.layers.mask&-5,E.layers.mask=O.layers.mask&-3;let i=e.parent,a=O.cameras;N(O,i);for(let e=0;e<a.length;e++)N(a[e],i);O.projectionMatrix.copy(T.projectionMatrix),O.projectionMatrixInverse.copy(T.projectionMatrixInverse),w===null&&e.isPerspectiveCamera&&(w={camera:e,fov:e.fov,zoom:e.zoom}),te(e,O,i)};function te(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=wo*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(O)},this.getCameraTexture=function(e){return g[e]};let ne=null,re=new e_;re.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let i=!1;t.length!==O.cameras.length&&(O.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(y,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(y))}let o=D[n];o===void 0&&(o=new og,o.layers.enable(n),o.viewport=new xs,D[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(O.matrix.copy(o.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),i===!0&&O.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new sm,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<b.length;e++){let t=x[e],n=b[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}ne&&ne(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}),this.setAnimationLoop=function(e){ne=e},this.dispose=function(){}}},e4=new Es,t4=new q;t4.set(-1,0,0,0,1,0,0,0,1);function n4(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(e4.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(t4),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function i(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function a(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function o(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function s(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,_m(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,c,l,u,d){c.isNodeMaterial?c.uniformsNeedUpdate=!1:c.isMeshBasicMaterial?r(e,c):c.isMeshLambertMaterial?(r(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshToonMaterial?(r(e,c),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,c)):c.isMeshPhongMaterial?(r(e,c),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshStandardMaterial?(r(e,c),o(e,c),c.isMeshPhysicalMaterial&&s(e,c,d)):c.isMeshMatcapMaterial?(r(e,c),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,c)):c.isMeshDepthMaterial?r(e,c):c.isMeshDistanceMaterial?(r(e,c),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,c)):c.isMeshNormalMaterial?r(e,c):c.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,c),c.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,c)):c.isPointsMaterial?i(e,c,l,u):c.isSpriteMaterial?a(e,c):c.isShadowMaterial?(e.color.value.copy(c.color),e.opacity.value=c.opacity):c.isShaderMaterial&&(c.uniformsNeedUpdate=!1)}}}function r4(e,t,n,r){let i={},a={};function o(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)s(t[n],e,n,a);else s(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function s(t,n,r,i){if(l(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=f(i,!0);c(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else c(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function c(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function l(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)u(i[n],e,n)===!0&&(t=!0);return t}return u(i,r,a)}function u(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function d(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=f(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function f(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?H(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):H(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function p(t){let n=t.target;n.removeEventListener(`dispose`,p),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(d(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,p));let l=s.program;r.updateUBOMapping(n,l);let u=t.render.frame;a[n.id]!==u&&(o(n),a[n.id]=u)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var i4=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),a4=null;function o4(){return a4===null&&(a4=new sp(i4,16,16,li,Cr),a4.name=`DFG_LUT`,a4.minFilter=pr,a4.magFilter=pr,a4.wrapS=cr,a4.wrapT=cr,a4.generateMipmaps=!1,a4.needsUpdate=!0),a4}var s4=class{constructor(e={}){let{canvas:t=mo(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=gr}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,h=new Set([di,ui,ci]),g=new Set([gr,xr,yr,Er,wr,Tr]),_=new Uint32Array(4),v=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},b=null,x=null,S=[],C=[],w=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,E=!1,D=null,O=null,k=null,A=null;this._outputColorSpace=no;let j=0,ee=0,M=null,N=-1,te=null,ne=new xs,re=new xs,ie=null,ae=new Y(0),oe=0,se=t.width,ce=t.height,le=1,ue=null,de=null,fe=new xs(0,0,se,ce),pe=new xs(0,0,se,ce),me=!1,he=new bp,ge=new Sp,P=!1,_e=!1,ve=new Es,ye=new K,be=new xs,xe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Se=!1;function Ce(){return M===null?le:1}let F=n;function we(e,n){return t.getContext(e,n)}let I,Te,L,Ee,R,z,et,tt,nt,rt,it,at,ot,st,ct,lt,ut,dt,ft,pt,mt,ht,gt;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,yt,!1),t.addEventListener(`webglcontextrestored`,bt,!1),t.addEventListener(`webglcontextcreationerror`,xt,!1),F===null){let t=`webgl2`;if((F=we(t,e))===null)throw we(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}_t()}catch(e){throw t.removeEventListener(`webglcontextlost`,yt,!1),t.removeEventListener(`webglcontextrestored`,bt,!1),t.removeEventListener(`webglcontextcreationerror`,xt,!1),U(`WebGLRenderer: `+e.message),e}function _t(){I=new c1(F),I.init(),mt=new S2(F,I),Te=new b_(F,I,e,mt),L=new b2(F,I),Te.reversedDepthBuffer&&d&&L.buffers.depth.setReversed(!0),O=F.createFramebuffer(),k=F.createFramebuffer(),A=F.createFramebuffer(),Ee=new d1(F),R=new e2,z=new x2(F,I,L,R,Te,mt,Ee),et=new s1(T),tt=new t_(F),ht=new v_(F,tt),nt=new l1(F,tt,Ee,ht),rt=new p1(F,nt,tt,ht,Ee),dt=new f1(F,Te,z),ct=new x_(R),it=new Ey(T,et,I,Te,ht,ct),at=new n4(T,R),ot=new i2,st=new d2(I),ut=new __(T,et,L,rt,p,s),lt=new y2(T,rt,Te),gt=new r4(F,Ee,Te,L),ft=new y_(F,I,Ee),pt=new u1(F,I,Ee),Ee.programs=it.programs,T.capabilities=Te,T.extensions=I,T.properties=R,T.renderLists=ot,T.shadowMap=lt,T.state=L,T.info=Ee}m!==1009&&(w=new h1(m,t.width,t.height,o,r,i));let vt=new E2(T,F);this.xr=vt,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let e=I.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=I.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return le},this.setPixelRatio=function(e){e!==void 0&&e!==le&&(le=e,this.setSize(se,ce,!1))},this.getSize=function(e){return e.set(se,ce)},this.setSize=function(e,n,r=!0){vt.isPresenting?H(`WebGLRenderer: Can't change size while VR device is presenting.`):(se=e,ce=n,t.width=Math.floor(e*le),t.height=Math.floor(n*le),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(se*le,ce*le).floor()},this.setDrawingBufferSize=function(e,n,r){se=e,ce=n,le=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009)U(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){H(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}w.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(ne)},this.getViewport=function(e){return e.copy(fe)},this.setViewport=function(e,t,n,r){e.isVector4?fe.set(e.x,e.y,e.z,e.w):fe.set(e,t,n,r),L.viewport(ne.copy(fe).multiplyScalar(Ce()).round())},this.getScissor=function(e){return e.copy(pe)},this.setScissor=function(e,t,n,r){e.isVector4?pe.set(e.x,e.y,e.z,e.w):pe.set(e,t,n,r),L.scissor(re.copy(pe).multiplyScalar(Ce()).round())},this.getScissorTest=function(){return me},this.setScissorTest=function(e){L.setScissorTest(me=e)},this.setOpaqueSort=function(e){ue=e},this.setTransparentSort=function(e){de=e},this.getClearColor=function(e){return e.copy(ut.getClearColor())},this.setClearColor=function(){ut.setClearColor(...arguments)},this.getClearAlpha=function(){return ut.getClearAlpha()},this.setClearAlpha=function(){ut.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(M!==null){let t=M.texture.format;e=h.has(t)}if(e){let e=M.texture.type,t=g.has(e),n=ut.getClearColor(),r=ut.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(_[0]=i,_[1]=a,_[2]=o,_[3]=r,F.clearBufferuiv(F.COLOR,0,_)):(v[0]=i,v[1]=a,v[2]=o,v[3]=r,F.clearBufferiv(F.COLOR,0,v))}else r|=F.COLOR_BUFFER_BIT}t&&(r|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&F.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),D=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,yt,!1),t.removeEventListener(`webglcontextrestored`,bt,!1),t.removeEventListener(`webglcontextcreationerror`,xt,!1),w!==null&&w.dispose(),ut.dispose(),ot.dispose(),st.dispose(),z.dispose(),R.dispose(),et.dispose(),rt.dispose(),nt.dispose(),ht.dispose(),gt.dispose(),it.dispose(),vt.dispose(),vt.removeEventListener(`sessionstart`,Tt),vt.removeEventListener(`sessionend`,Et),en.stop()};function yt(e){e.preventDefault(),go(`WebGLRenderer: Context Lost.`),E=!0}function bt(){go(`WebGLRenderer: Context Restored.`),E=!1;let e=Ee.autoReset,t=lt.enabled,n=lt.autoUpdate,r=lt.needsUpdate,i=lt.type;_t(),Ee.autoReset=e,lt.enabled=t,lt.autoUpdate=n,lt.needsUpdate=r,lt.type=i}function xt(e){U(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function St(e){let t=e.target;t.removeEventListener(`dispose`,St),function(e){(function(e){let t=R.get(e).programs;t!==void 0&&(t.forEach(function(e){it.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&it.releaseShaderCache(e)})(e),R.remove(e)}(t)}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=xe);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=fn(e,t,n,r,i);L.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=nt.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;ht.setup(i,r,s,n,c);let h,g=ft;if(c!==null&&(h=tt.get(c),(g=pt).setIndex(h)),i.isMesh)r.wireframe===!0?(L.setLineWidth(r.wireframeLinewidth*Ce()),g.setMode(F.LINES)):g.setMode(F.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),L.setLineWidth(e*Ce()),i.isLineSegments?g.setMode(F.LINES):i.isLineLoop?g.setMode(F.LINE_LOOP):g.setMode(F.LINE_STRIP)}else i.isPoints?g.setMode(F.POINTS):i.isSprite&&g.setMode(F.TRIANGLES);if(i.isBatchedMesh){if(I.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?tt.get(c).bytesPerElement:1,o=R.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(F,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function Ct(e,t,n,r){D!==null&&e.isNodeMaterial&&D.setObject(r,e),P===!0&&ct.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,cn(e,t,r),e.side=0,e.needsUpdate=!0,cn(e,t,r),e.side=2):cn(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),D!==null&&D.renderStart(e,t,n),x=st.get(n),x.init(t),C.push(x),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),x.setupLights(),D!==null&&D.updateLights(x.state.lightsArray),_e=this.localClippingEnabled,(P=ct.init(this.clippingPlanes,_e))===!0&&ct.setGlobalState(this.clippingPlanes,t),D!==null&&lt.render(x.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];Ct(o,n,t,e),r.add(o)}else Ct(i,n,t,e),r.add(i)}}),x=C.pop(),D!==null&&D.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=R.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}I.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let wt=null;function Tt(){en.stop()}function Et(){en.start()}let en=new e_;en.setAnimationLoop(function(e){wt&&wt(e)}),typeof self<`u`&&en.setContext(self),this.setAnimationLoop=function(e){wt=e,vt.setAnimationLoop(e),e===null?en.stop():en.start()},vt.addEventListener(`sessionstart`,Tt),vt.addEventListener(`sessionend`,Et),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){U(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(E===!0)return;D!==null&&D.renderStart(e,t);let n=vt.enabled===!0&&vt.isPresenting===!0,r=w!==null&&(M===null||n)&&w.begin(T,M);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),vt.enabled===!0&&vt.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(vt.cameraAutoUpdate===!0&&vt.updateCamera(t),t=vt.getCamera()),e.isScene===!0&&e.onBeforeRender(T,e,t,M),x=st.get(e,C.length),x.init(t),x.state.textureUnits=z.getTextureUnits(),C.push(x),ve.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?ge.setFromArrayCamera(t):he.setFromProjectionMatrix(ve,lo,t.reversedDepth),_e=this.localClippingEnabled,P=ct.init(this.clippingPlanes,_e),b=ot.get(e,S.length),b.init(),S.push(b),this.info.render.frame++,vt.enabled===!0&&vt.isPresenting===!0){let e=T.xr.getDepthSensingMesh();e!==null&&tn(e,t,-1/0,T.sortObjects)}tn(e,t,0,T.sortObjects),b.finish(),D!==null&&D.updateLights(x.state.lightsArray),T.sortObjects===!0&&b.sort(ue,de),(Se=vt.enabled===!1||vt.isPresenting===!1||vt.hasDepthSensing()===!1)&&ut.addToRenderList(b,e),this.info.autoReset===!0&&this.info.reset(),P===!0&&ct.beginShadows();let i=x.state.shadowsArray;if(lt.render(i,e,t),P===!0&&ct.endShadows(),(r&&w.hasRenderPass())===!1){let n=b.opaque,r=b.transmissive;if(x.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)rn(n,r,e,i[t]);Se&&ut.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];nn(b,e,n,n.viewport)}}else r.length>0&&rn(n,r,e,t),Se&&ut.render(e),nn(b,e,t)}M!==null&&ee===0&&(z.updateMultisampleRenderTarget(M),z.updateRenderTargetMipmap(M)),r&&w.end(T),e.isScene===!0&&e.onAfterRender(T,e,t),ht.resetDefaultState(),N=-1,te=null,C.pop(),C.length>0?(x=C[C.length-1],z.setTextureUnits(x.state.textureUnits),P===!0&&ct.setGlobalState(T.clippingPlanes,x.state.camera)):x=null,S.pop(),b=S.length>0?S[S.length-1]:null,D!==null&&D.renderEnd()};function tn(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)x.pushLight(e),e.castShadow&&x.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?ge:he;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&be.setFromMatrixPosition(e.matrixWorld).applyMatrix4(ve);let i=rt.update(e),a=e.material;a.visible&&b.push(e,i,a,n,be.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?ge:he;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=rt.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),be.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),be.copy(e.boundingSphere.center)),be.applyMatrix4(e.matrixWorld).applyMatrix4(ve)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&b.push(e,i,c,n,be.z,s,t)}}else a.visible&&b.push(e,i,a,n,be.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)tn(i[e],t,n,r)}function nn(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;x.setupLightsView(n),P===!0&&ct.setGlobalState(T.clippingPlanes,n),r&&L.viewport(ne.copy(r)),i.length>0&&an(i,t,n),a.length>0&&an(a,t,n),o.length>0&&an(o,t,n),L.buffers.depth.setTest(!0),L.buffers.depth.setMask(!0),L.buffers.color.setMask(!0),L.setPolygonOffset(!1)}function rn(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(x.state.transmissionRenderTarget[r.id]===void 0){let e=I.has(`EXT_color_buffer_half_float`)||I.has(`EXT_color_buffer_float`);x.state.transmissionRenderTarget[r.id]=new Cs(1,1,{generateMipmaps:!0,type:e?Cr:gr,minFilter:hr,samples:Math.max(4,Te.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:J.workingColorSpace})}let a=x.state.transmissionRenderTarget[r.id],o=r.viewport||ne;a.setSize(o.z*T.transmissionResolutionScale,o.w*T.transmissionResolutionScale);let s=T.getRenderTarget(),c=T.getActiveCubeFace(),l=T.getActiveMipmapLevel();T.setRenderTarget(a),T.getClearColor(ae),(oe=T.getClearAlpha())<1&&T.setClearColor(0xffffff,.5),T.clear(),Se&&ut.render(n);let u=T.toneMapping;T.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),x.setupLightsView(r),P===!0&&ct.setGlobalState(T.clippingPlanes,r),an(e,n,r),z.updateMultisampleRenderTarget(a),z.updateRenderTargetMipmap(a),I.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,on(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(z.updateMultisampleRenderTarget(a),z.updateRenderTargetMipmap(a))}T.setRenderTarget(s,c,l),T.setClearColor(ae,oe),d!==void 0&&(r.viewport=d),T.toneMapping=u}function an(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&on(o,t,n,s,l,c)}}function on(e,t,n,r,i,a){D!==null&&i.isNodeMaterial&&D.setObject(e,i),e.onBeforeRender(T,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(T,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=2):T.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(T,t,n,r,i,a)}function sn(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function cn(e,t,n){t.isScene!==!0&&(t=xe);let r=R.get(e),i=x.state.lights,a=x.state.shadowsArray,o=i.state.version,s=it.getParameters(e,i.state,a,t,n,x.state.lightProbeGridArray),c=it.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=et.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,St),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return dn(e,s),d}else s.uniforms=it.getUniforms(e),D!==null&&e.isNodeMaterial&&D.build(e,n,s),e.onBeforeCompile(s,T),d=it.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=ct.uniform),dn(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=sn(x.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function ln(e,t,n,r,i){let a=R.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=cn(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function un(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=wv.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function dn(e,t){let n=R.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function fn(e,t,n,r,i){t.isScene!==!0&&(t=xe),z.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=M===null?T.outputColorSpace:M.isXRRenderTarget===!0?M.texture.colorSpace:J.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=et.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(M===null||M.isXRRenderTarget===!0)&&(h=T.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=R.get(r),b=x.state.lights;if(P===!0&&(_e===!0||e!==te)){let t=e===te&&r.id===N;ct.setState(r,e,t)}let S=!1,C=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==b.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?S=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==ct.numPlanes||v.numIntersection!==ct.numIntersection)?S=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===sn(x.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(C=!0):S=!0:S=!0:(S=!0,v.__version=r.version);let w=v.currentProgram;(S===!0||C===!0)&&(w=C===!0?ln(r,t,i,s,h):cn(r,t,i),D&&r.isNodeMaterial&&D.onUpdateProgram(r,w,v));let E=!1,O=!1,k=!1,A=w.getUniforms(),j=v.uniforms;if(L.useProgram(w.program)&&(k=O=E=!0),r.id!==N&&(N=r.id,O=!0),E||te!==e){L.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),A.setValue(F,`projectionMatrix`,e.projectionMatrix),A.setValue(F,`viewMatrix`,e.matrixWorldInverse);let t=A.map.cameraPosition;t!==void 0&&t.setValue(F,ye.setFromMatrixPosition(e.matrixWorld)),Te.logarithmicDepthBuffer&&A.setValue(F,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&A.setValue(F,`isOrthographic`,e.isOrthographicCamera===!0),te!==e&&(te=e,k=O=!0)}if(v.needsLights&&(b.state.sunShadowMap.length>0&&A.setValue(F,`sunShadowMap`,b.state.sunShadowMap,z),b.state.directionalShadowMap.length>0&&A.setValue(F,`directionalShadowMap`,b.state.directionalShadowMap,z),b.state.spotShadowMap.length>0&&A.setValue(F,`spotShadowMap`,b.state.spotShadowMap,z),b.state.pointShadowMap.length>0&&A.setValue(F,`pointShadowMap`,b.state.pointShadowMap,z)),i.isSkinnedMesh){A.setOptional(F,i,`bindMatrix`),A.setOptional(F,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),A.setValue(F,`boneTexture`,e.boneTexture,z))}i.isBatchedMesh&&(A.setOptional(F,i,`batchingTexture`),A.setValue(F,`batchingTexture`,i._matricesTexture,z),A.setOptional(F,i,`batchingIdTexture`),A.setValue(F,`batchingIdTexture`,i._indirectTexture,z),A.setOptional(F,i,`batchingColorTexture`),i._colorsTexture!==null&&A.setValue(F,`batchingColorTexture`,i._colorsTexture,z));let ee=n.morphAttributes;if((ee.position!==void 0||ee.normal!==void 0||ee.color!==void 0)&&dt.update(i,n,w),(O||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,A.setValue(F,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(j.envMapIntensity.value=t.environmentIntensity),j.dfgLUT!==void 0&&(j.dfgLUT.value=o4()),O){if(A.setValue(F,`toneMappingExposure`,T.toneMappingExposure),v.needsLights&&pn(j,k),a&&r.fog===!0&&at.refreshFogUniforms(j,a),at.refreshMaterialUniforms(j,r,le,ce,x.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=y,t=0;for(let n of x.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;j.probesSH.value=e.textures,j.probesMin.value=e.min,j.probesMax.value=e.max,j.probesResolution.value=e.resolution,j.probesIntensity.value=e.intensity}wv.upload(F,un(v),j,z)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(wv.upload(F,un(v),j,z),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&A.setValue(F,`center`,i.center),A.setValue(F,`modelViewMatrix`,i.modelViewMatrix),A.setValue(F,`normalMatrix`,i.normalMatrix),A.setValue(F,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];gt.update(n,w),gt.bind(n,w)}}return w}function pn(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return ee},this.getRenderTarget=function(){return M},this.setRenderTargetTextures=function(e,t,n){let r=R.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),R.get(e.texture).__webglTexture=t,R.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=R.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){M=e,j=t,ee=n;let r=null,i=!1,a=!1;if(e){let o=R.get(e);if(o.__useDefaultFramebuffer!==void 0){L.bindFramebuffer(F.FRAMEBUFFER,o.__webglFramebuffer),ne.copy(e.viewport),re.copy(e.scissor),ie=e.scissorTest,L.viewport(ne),L.scissor(re),L.setScissorTest(ie),N=-1;return}if(o.__webglFramebuffer===void 0)z.setupRenderTarget(e);else if(o.__hasExternalTextures)z.rebindTextures(e,R.get(e.texture).__webglTexture,R.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&R.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);z.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=R.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&z.useMultisampledRTT(e)===!1?R.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,ne.copy(e.viewport),re.copy(e.scissor),ie=e.scissorTest}else ne.copy(fe).multiplyScalar(le).round(),re.copy(pe).multiplyScalar(le).round(),ie=me;if(n!==0&&(r=O),L.bindFramebuffer(F.FRAMEBUFFER,r)&&L.drawBuffers(e,r),L.viewport(ne),L.scissor(re),L.setScissorTest(ie),i){let r=R.get(e.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=R.get(e.textures[t]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=R.get(e.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,t.__webglTexture,n)}N=-1};function mn(e){let t=R.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=Te.textureFormatReadable(e.format),t.__typeReadable=Te.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){U(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=R.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=L.getBoundFramebuffer(F.READ_FRAMEBUFFER);L.bindFramebuffer(F.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+s);let u=mn(o);if(u.__formatReadable===!1){U(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){U(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&F.readPixels(t,n,r,i,mt.convert(c),mt.convert(l),a)}finally{L.bindFramebuffer(F.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=R.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=L.getBoundFramebuffer(F.READ_FRAMEBUFFER);L.bindFramebuffer(F.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+s);let f=mn(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,p),F.bufferData(F.PIXEL_PACK_BUFFER,a.byteLength,F.STREAM_READ),F.readPixels(t,n,r,i,mt.convert(u),mt.convert(d),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),L.bindFramebuffer(F.READ_FRAMEBUFFER,o);let m=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await yo(F,m,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,p),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,a),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(p),F.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;z.setTexture2D(e,0),L.activeTexture(F.TEXTURE0),F.copyTexSubImage2D(F.TEXTURE_2D,n,0,0,o,s,i,a),L.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=mt.convert(t.format),_=mt.convert(t.type),v;t.isData3DTexture?(z.setTexture3D(t,0),v=F.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(z.setTexture2DArray(t,0),v=F.TEXTURE_2D_ARRAY):(z.setTexture2D(t,0),v=F.TEXTURE_2D),L.activeTexture(F.TEXTURE0),L.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,t.flipY),L.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),L.pixelStorei(F.UNPACK_ALIGNMENT,t.unpackAlignment);let y=L.getParameter(F.UNPACK_ROW_LENGTH),b=L.getParameter(F.UNPACK_IMAGE_HEIGHT),x=L.getParameter(F.UNPACK_SKIP_PIXELS),S=L.getParameter(F.UNPACK_SKIP_ROWS),C=L.getParameter(F.UNPACK_SKIP_IMAGES);L.pixelStorei(F.UNPACK_ROW_LENGTH,h.width),L.pixelStorei(F.UNPACK_IMAGE_HEIGHT,h.height),L.pixelStorei(F.UNPACK_SKIP_PIXELS,l),L.pixelStorei(F.UNPACK_SKIP_ROWS,u),L.pixelStorei(F.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=R.get(e),r=R.get(t),h=R.get(n.__renderTarget),g=R.get(r.__renderTarget);L.bindFramebuffer(F.READ_FRAMEBUFFER,h.__webglFramebuffer),L.bindFramebuffer(F.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,R.get(e).__webglTexture,i,d+n),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,R.get(t).__webglTexture,a,m+n)),F.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,F.DEPTH_BUFFER_BIT,F.NEAREST);L.bindFramebuffer(F.READ_FRAMEBUFFER,null),L.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||R.has(e)){let n=R.get(e),r=R.get(t);L.bindFramebuffer(F.READ_FRAMEBUFFER,k),L.bindFramebuffer(F.DRAW_FRAMEBUFFER,A);for(let e=0;e<c;e++)w?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,n.__webglTexture,i),T?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,r.__webglTexture,a),i===0?T?F.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):F.copyTexSubImage2D(v,a,f,p,l,u,o,s):F.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,F.COLOR_BUFFER_BIT,F.NEAREST);L.bindFramebuffer(F.READ_FRAMEBUFFER,null),L.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?F.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?F.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):F.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):F.texSubImage2D(F.TEXTURE_2D,a,f,p,o,s,g,_,h);L.pixelStorei(F.UNPACK_ROW_LENGTH,y),L.pixelStorei(F.UNPACK_IMAGE_HEIGHT,b),L.pixelStorei(F.UNPACK_SKIP_PIXELS,x),L.pixelStorei(F.UNPACK_SKIP_ROWS,S),L.pixelStorei(F.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&F.generateMipmap(v),L.unbindTexture()},this.initRenderTarget=function(e){R.get(e).__webglFramebuffer===void 0&&z.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?z.setTextureCube(e,0):e.isData3DTexture?z.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?z.setTexture2DArray(e,0):z.setTexture2D(e,0),L.unbindTexture()},this.resetState=function(){j=0,ee=0,M=null,L.reset(),ht.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return lo}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=J._getDrawingBufferColorSpace(e),t.unpackColorSpace=J._getUnpackColorSpace()}},c4={sky:`#31407c`,mid:`#5b4a7d`,ground:`#7a3a2a`,skyI:.85,lights:[{p:[-5,8,4],s:[3,.2,3],c:`#e8eeff`,i:11},{p:[8,2.5,3],s:[.2,2,3],c:`#ffb46a`,i:8},{p:[-8,2,-3],s:[.2,1.6,4],c:`#ff8a4a`,i:6},{p:[0,2.5,-9],s:[6,1.6,.2],c:`#ffc98a`,i:4}]},l4={sky:`#a9c4ea`,mid:`#ffcf9e`,ground:`#d98a5e`,skyI:1,lights:[{p:[0,3.2,-9],s:[5,2.2,.2],c:`#ffdf9a`,i:14},{p:[-6,8,4],s:[4,.2,4],c:`#fff6e6`,i:6},{p:[8,4,4],s:[.2,3,3],c:`#ffd9b0`,i:4}]};function u4(e,t){let n=new ul,r=new fm(20,32,16),i=new pf({side:1}),a=new Y(t.sky).multiplyScalar(t.skyI),o=new Y(t.mid).multiplyScalar(t.skyI),s=new Y(t.ground).multiplyScalar(t.skyI*.8);i.onBeforeCompile=e=>{e.uniforms.a={value:a},e.uniforms.b={value:o},e.uniforms.c={value:s},e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vP;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vP = normalize(position);`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vP; uniform vec3 a,b,c;`).replace(`#include <color_fragment>`,`float h = normalize(vP).y; diffuseColor.rgb = h > 0.0 ? mix(b, a, smoothstep(0.0, 0.7, h)) : mix(b, c, smoothstep(0.0, 0.35, -h));`)},n.add(new ip(r,i));let c=new cm(1,1,1);for(let e of t.lights){let t=new ip(c,new pf({color:new Y(e.c).multiplyScalar(e.i)}));t.position.set(...e.p),t.scale.set(...e.s),n.add(t)}let l=new r1(e),u=l.fromScene(n,.03);return l.dispose(),r.dispose(),c.dispose(),u.texture}var d4=2.2;async function f4(e){let t=await fetch(e);if(!t.ok||!t.body)throw Error(`動物の形を読めません（${t.status}）`);let n=new Uint8Array(await new Response(t.body.pipeThrough(new DecompressionStream(`deflate-raw`))).arrayBuffer()),r=new DataView(n.buffer).getUint32(0,!0),i=JSON.parse(new TextDecoder().decode(n.subarray(4,4+r))),a=4+r,o=new Map;for(let e of i){let t=(t,r,i)=>{for(let o=0;o<r;o++){let r=0;for(let s=0;s<e.v;s++){let c=i?n[a+s]|n[a+e.v+s]<<8:n[a+s];r=r+(c>>1^-(c&1))&65535,t[s*4+o]=r}a+=i?e.v*2:e.v}},r=new Int16Array(e.v*4),i=new Int8Array(e.v*4),s=new Uint8Array(e.v*4),c=new Int8Array(e.v*4);t(r,4,!0),t(i,3,!1),t(s,4,!1),t(c,4,!1);let l=new Uint16Array(e.i),u=0;for(let t=0;t<e.i;t++){let r=n[a+t]|n[a+e.i+t]<<8;u=u+(r>>1^-(r&1))&65535,l[t]=u}a+=e.i*2;let d=new sd,f=new cd(r,4);d.setAttribute(`position`,new dd(f,3,0,!0)),d.setAttribute(`aAo`,new dd(f,1,3,!0)),d.setAttribute(`normal`,new _u(i,4,!0)),d.setAttribute(`aCol`,new _u(s,4,!0)),d.setAttribute(`aMask`,new _u(c,4,!0)),d.setIndex(new _u(l,1)),d.boundingSphere=new wu(new K(0,e.top/2/d4,0),1.15/d4),o.set(e.id,{id:e.id,geo:d,top:e.top,layers:e.layers})}return o}var p4={value:null};function m4(e,t,n=0){let r=new wm({color:0xffffff,roughness:.52,metalness:0,clearcoat:.75,clearcoatRoughness:.16,envMap:t,envMapIntensity:1}),i=[0,1,2,3].map(t=>new Y(e[t]?.c??`#ffffff`)),a=[0,1,2,3].map(t=>e[t]?.metal??0);return r.u={uL:{value:i},uMetal:{value:new xs(a[0],a[1],a[2],a[3])},uFx:{value:new xs(0,0,0,0)},uRim:{value:new Y(0,0,0)},uCr:{value:new xs(0,0,0,n)},uCrackT:p4},r.onBeforeCompile=e=>{Object.assign(e.uniforms,r.u),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute float aAo; attribute vec4 aCol; attribute vec4 aMask;
varying float vAo; varying vec4 vCol2; varying vec4 vMask; varying vec3 vOb; varying vec3 vOn;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vAo = aAo; vCol2 = vec4(pow(aCol.rgb, vec3(2.2)), aCol.a); vMask = aMask; vOb = position * 2.2; vOn = normal;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
uniform vec3 uL[4]; uniform vec4 uMetal; uniform vec4 uFx; uniform vec3 uRim; uniform vec4 uCr; uniform sampler2D uCrackT;
varying float vAo; varying vec4 vCol2; varying vec4 vMask; varying vec3 vOb; varying vec3 vOn; float gMetal; float gGlow;
// 1つの面から見たひび：x=割れている y=金で直した z=割れ目のふち
vec3 crk(vec2 p) {
  vec4 k = texture2D(uCrackT, p); float aa = fwidth(k.r) * 1.1;
  float w = 0.028 + 0.034 * uCr.x, open = step(k.g, uCr.x), fixd = step(k.g, uCr.y) * (1.0 - open), g = 0.05;
  return vec3((1.0 - smoothstep(w * 0.45, w + aa, k.r)) * open, (1.0 - smoothstep(g * 0.7, g + aa, k.r)) * fixd, (1.0 - smoothstep(w, w * 2.8 + aa, k.r)) * open);
}`).replace(`#include <color_fragment>`,`
vec4 fw = max(fwidth(vMask) * 0.75, vec4(0.002));
vec4 lw = 1.0 - smoothstep(-fw, fw, vMask);
vec3 pc = vCol2.rgb; gMetal = vCol2.a; gGlow = 0.0;
pc = mix(pc, uL[0], lw.x); gMetal = mix(gMetal, uMetal.x, lw.x);
pc = mix(pc, uL[1], lw.y); gMetal = mix(gMetal, uMetal.y, lw.y);
pc = mix(pc, uL[2], lw.z); gMetal = mix(gMetal, uMetal.z, lw.z);
pc = mix(pc, uL[3], lw.w); gMetal = mix(gMetal, uMetal.w, lw.w);
float lum = dot(pc, vec3(0.3, 0.59, 0.11));
if (uCr.y > 0.001) {
  vec3 bw = pow(abs(normalize(vOn)), vec3(9.0)); bw /= bw.x + bw.y + bw.z; vec3 o = vOb * 0.62 + uCr.w;
  vec3 k = crk(o.zy) * bw.x + crk(o.xz) * bw.y + crk(o.xy) * bw.z;
  pc = mix(pc, mix(pc, vec3(0.92, 0.86, 0.78), 0.5), k.z * 0.8);
  pc = mix(pc, vec3(0.022, 0.012, 0.012), min(1.0, k.x * 1.25));
  pc = mix(pc, vec3(0.98, 0.66, 0.20), min(1.0, k.y * 1.3)); gMetal = mix(gMetal * (1.0 - k.x), 1.0, min(1.0, k.y * 1.3));
  gGlow = k.x * uCr.z;
}
pc = mix(pc, vec3(0.16, 0.17, 0.17) + lum * 0.22, uFx.y);
pc = mix(pc, vec3(0.95, 0.60, 0.17) * (0.55 + lum * 0.5), uFx.z); gMetal = mix(gMetal, 1.0, uFx.z);
pc = mix(pc, vec3(0.75, 0.10, 0.06), uFx.w * 0.6);
diffuseColor.rgb = pc * mix(1.0, vAo, 0.35);`).replace(`#include <roughnessmap_fragment>`,`float roughnessFactor = mix(mix(roughness, 0.3, gMetal), 0.9, uFx.y);`).replace(`#include <metalnessmap_fragment>`,`float metalnessFactor = gMetal * (1.0 - uFx.y);`).replace(`#include <aomap_fragment>`,`
reflectedLight.indirectDiffuse *= vAo;
reflectedLight.indirectSpecular *= mix(1.0, vAo, 0.8);
#ifdef USE_CLEARCOAT
clearcoatSpecularIndirect *= mix(1.0, vAo, 0.85) * (1.0 - uFx.y);
clearcoatSpecularDirect *= 1.0 - uFx.y;
#endif`).replace(`#include <opaque_fragment>`,`
float fr = pow(1.0 - saturate(dot(normal, normalize(vViewPosition))), 3.0);
outgoingLight += uRim * fr * mix(0.4, 1.0, vAo) + vec3(2.2, 0.42, 0.05) * gGlow * gGlow;
outgoingLight = mix(outgoingLight, vec3(1.6, 1.5, 1.35), uFx.x);
#include <opaque_fragment>`)},r.customProgramCacheKey=()=>`porcelain2`,r}var h4=(e,t,n)=>e+(t-e)*n,g4=(e,t=0,n=1)=>Math.max(t,Math.min(n,e)),_4=(e,t,n)=>{let r=t-e;return r=Math.atan2(Math.sin(r),Math.cos(r)),e+r*n},v4={none:new Y(0,0,0),aim:new Y(2.4,.75,.1),me:new Y(.55,.42,.22),power:new Y(2,.2,.1),still:new Y(.3,.55,1.6),guard:new Y(1.4,1.1,.5),calm:new Y(.4,.9,.5),shield:new Y(1.15,.75,2.1),koma:new Y(2.1,.72,.15),haste:new Y(.2,1.4,1.15)},y4=class{root=new nl;body=new nl;mesh;mat;a;top;sq=0;sqv=0;hop;pitch=0;roll=0;yaw=0;pow=0;size=1;lastSt=``;spinY=0;air=0;flash=0;cr=0;pk=0;landed=!1;rim=new Y;constructor(e,t,n,r){this.a=t,this.top=e.top,this.hop=r*1.7%6.28,this.mat=m4(e.layers,n,r*.37%5),this.mesh=new ip(e.geo,this.mat),this.mesh.castShadow=this.mesh.receiveShadow=!0,this.size=t.r/.5,this.mesh.scale.setScalar(d4),this.body.add(this.mesh),this.root.add(this.body)}kick(e){this.sqv+=e}pose(e,t,n,r,i,a,o=0){this.root.position.set(e,t+Math.abs(Math.sin(o))*.28*!!o,n),this.root.rotation.y=r,this.root.scale.setScalar(i),this.sqv+=(-this.sq*260-this.sqv*14)/60,this.sq+=this.sqv/60;let s=Math.sin(a*2.2+this.hop)*.012+this.sq;this.body.scale.set(1-s*.5,1+s,1-s*.5),this.body.rotation.set(0,0,o?Math.sin(o)*.09:0),this.mesh.position.y=0,this.body.position.y=0}update(e,t,n,r,i){let a=h4(e.px,e.x,t),o=h4(e.pz,e.z,t),s=h4(e.py,e.y,t),c=Math.hypot(e.vx,e.vz),l=e.sp;this.yaw=_4(this.yaw,e.face,e.st===`dash`||e.st===`sp`?1:Math.min(1,n*20));let u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=14,v=0;switch(Math.sin(this.hop),e.st!==this.lastSt&&(e.st===`dash`&&(this.sqv+=2.4),this.lastSt===`hit`&&e.st===`run`&&(this.sqv-=3),e.st===`hit`&&(this.sqv-=5,this.spinY=0),this.lastSt=e.st),s>.05?this.air+=n:(this.air>.1&&(this.sqv-=Math.min(7,2+this.air*9),this.landed=!0),this.air=0),e.st){case`run`:{let t=g4(c/4);if(e.aim>0){p=-.24*e.aim,u=-.32*e.aim,g=Math.sin(r*70)*.025*e.aim;break}if(t>.06){let e=Math.floor(this.hop/Math.PI);this.hop+=n*(7.5+c*1.55),Math.floor(this.hop/Math.PI)!==e&&(this.sqv-=1.4*t,this.landed=!0),f=Math.abs(Math.sin(this.hop))*(.13+.05*t)*t,d=Math.cos(this.hop)*.13*t,u=.1*t}else p=Math.sin(r*2.6+this.hop)*.014,d=Math.sin(r*1.1+this.hop)*.02;e.rec>.09&&(u=-.16,d=Math.sin(r*26)*.06),e.dizzy>0&&(d+=Math.sin(r*9)*.22),e.power>0&&(p+=Math.sin(r*16)*.03),e.koma>0&&(h=r*24,u=.09,d=Math.sin(r*15)*.12,f=.05);break}case`dash`:u=.42,m=.2,p=-.08,_=40;break;case`hit`:{let t=g4(c/10);this.spinY+=n*(6+c*1.3)*(e.i&1?1:-1)*t,h=this.spinY*(s>.1||c>7?1:.35),u=-.5*t-.1,d=Math.sin(r*24+e.i)*.16*t,_=26;break}case`teeter`:u=.24+Math.sin(r*15)*.24,d=Math.sin(r*19+1)*.2,f=.03,_=24;break;case`stun`:d=Math.sin(r*6+e.i)*.17,u=Math.cos(r*6+e.i)*.13,p=-.05;break;case`sleep`:d=.42+Math.sin(r*1.9)*.05,p=Math.sin(r*1.9)*.05-.05;break;case`held`:d=Math.sin(r*28)*.24,u=-.4,_=20;break;case`fall`:case`out`:u=-e.outT*5.2,d=Math.sin(e.i)*e.outT*2.2,v=this.top*.45,_=99;break;case`sp`:if(l){let t=l.t,n=g4(t/l.dur);switch(_=22,l.kind){case`spin`:h=e.a.id===`wani`?t*21:n*n*(3-2*n)*Math.PI*4,u=e.a.id===`kirin`?.55*Math.sin(n*Math.PI):0;break;case`roll`:u=t*15,v=this.top*.42,_=99;break;case`belly`:u=1.32,f=.2,m=0,d=Math.sin(r*9)*.07;break;case`ram`:case`boar`:u=.34,m=.16,f=Math.abs(Math.sin(t*24))*.09;break;case`leap`:case`fly`:u=l.kind===`fly`?.28:h4(-.3,.45,n),d=l.kind===`fly`?Math.sin(r*30)*.13:0,p=l.kind===`fly`?Math.sin(r*30)*.05:.1*Math.cos(n*Math.PI);break;case`quake`:u=t<.38?-.22:.05,d=t<.38?.3*Math.sin(t/.38*Math.PI):0;break;case`drum`:d=.2*Math.sin(t*22),u=-.14,p=.06*Math.sin(t*44);break;case`roar`:case`shot`:u=t<.17?-.38:.3,g=t>.17?Math.sin(r*90)*.02:0,p=t<.17?-.12:.1;break;case`wind`:u=.24,p=.05+Math.sin(r*40)*.025;break;case`stare`:u=.3,p=.1;break;case`kick`:u=.85*Math.sin(n*Math.PI);break;case`sleep`:d=Math.sin(t*13)*.24;break;case`treasure`:u=.55+Math.sin(t*40)*.2;break;case`clap`:u=t<.12?-.2:.3,p=t<.12?-.14:.12;break;case`bow`:u=1.05*g4(Math.sin(g4(t/l.dur)*Math.PI)*1.4);break;case`statue`:p=-.02;break;case`toss`:u=l.who>=0?-.24:.35,m=l.who>=0?0:.14,d=e.a.id===`kaba`&&l.who>=0?Math.sin(r*34)*.08:0;break;case`shell`:e.a.id===`kame`?(h=t*17,p=-.3):(u=t*9,v=this.top*.4,_=99,p=-.1);break;case`counter`:u=-.2,p=.07;break;case`still`:break;case`tongue`:u=.22,p=t<.12?-.1:.06;break;case`puff`:p=.04*Math.sin(r*17),d=Math.sin(r*7)*.12;break;case`tentacle`:h=t*13,p=t<.42?.12:-.2;break;case`slime`:p=-.3*Math.sin(n*Math.PI);break;case`hang`:d=Math.sin(r*6)*.12,u=-.2;break;case`ride`:case`hug`:u=l.n===1?l.kind===`ride`?.1+Math.sin(r*18)*.1:.4:.2,f=l.n===1?Math.abs(Math.sin(r*14))*.08:0}}}let y=Math.min(1,n*_);this.pitch=_>90?u:h4(this.pitch,u,y),this.roll=_>90?d:h4(this.roll,d,y);for(let e=0;e<2;e++){let e=Math.min(.033,n)/2;this.sqv+=(-this.sq*340-this.sqv*17)*e,this.sq+=this.sqv*e}let b=g4(p+this.sq,-.45,.45);this.size=h4(this.size,e.r/.5,Math.min(1,n*12));let x=e.st===`fall`||e.st===`out`?g4(1.15-e.outT*.35,.2,1):1,S=this.size*x;this.root.position.set(a+Math.cos(this.yaw)*g,s+f,o-Math.sin(this.yaw)*g),this.root.rotation.y=this.yaw+h,this.root.scale.setScalar(S),this.body.position.y=v,this.mesh.position.y=-v,this.body.rotation.set(this.pitch,0,this.roll),this.body.scale.set(1-b*.55-m*.3,1+b,1-b*.55+m);let C=l?.kind===`dig`&&s<-.5;this.root.visible=e.st!==`out`&&!C&&!(e.st===`fall`&&s<-14),this.flash=Math.max(0,this.flash-n*7);let w=this.mat.u,T=+(l?.kind===`statue`);w.uFx.value.y=h4(w.uFx.value.y,T,Math.min(1,n*18)),w.uFx.value.x=Math.min(.85,this.flash)+(e.grace>0&&e.st!==`sp`?.12+.12*Math.sin(r*40):0),this.pow=h4(this.pow,+(e.power>0),Math.min(1,n*8)),w.uFx.value.w=this.pow*(.28+.12*Math.sin(r*14))+(e.aim>0?e.aim*.35:0);let E=e.aim>0?v4.aim:l?.kind===`still`?v4.still:e.guard?v4.guard:e.koma>0?v4.koma:e.power>0?v4.power:e.shield>0?v4.shield:e.haste>0?v4.haste:l?.kind===`counter`?v4.guard:i?v4.me:v4.none;this.rim.lerp(E,Math.min(1,n*14)),w.uRim.value.copy(this.rim),e.aim>0&&w.uRim.value.multiplyScalar(.35+.65*e.aim),this.cr=h4(this.cr,g4(e.crack/105),Math.min(1,n*12)),this.pk=Math.max(this.pk,h4(this.pk,g4(e.peak/105),Math.min(1,n*12))),w.uCr.value.x=this.cr,w.uCr.value.y=this.pk,w.uCr.value.z=g4((this.cr-.52)*3)*(.72+.28*Math.sin(r*7+e.i))}dispose(){this.root.removeFromParent(),this.mat.dispose()}},b4=Math.PI*2,x4=`"Kaisei Tokumin","Hiragino Mincho ProN","Yu Mincho",serif`;function S4(e,t){let n=document.createElement(`canvas`);return n.width=e,n.height=t,[n,n.getContext(`2d`)]}function C4(e){let t=e>>>0;return()=>(t=Math.imul(t,1664525)+0x3c6ef35f>>>0)/4294967296}function w4(e=256){let t=(t,n,r,i)=>{let a=new Float32Array(e*e),o=1,s=0;for(let c=0;c<r;c++){let r=n<<c,l=C4(t+c*77),u=Float32Array.from({length:r*r},()=>l());for(let t=0;t<e;t++)for(let n=0;n<e;n++){let s=n/e*r,c=t/e*r,l=Math.floor(s),d=Math.floor(c),f=s-l,p=c-d;f=f*f*(3-2*f),p=p*p*(3-2*p);let m=u[d%r*r+l%r],h=u[d%r*r+(l+1)%r],g=u[(d+1)%r*r+l%r],_=u[(d+1)%r*r+(l+1)%r],v=(m+(h-m)*f)*(1-p)+(g+(_-g)*f)*p;i&&(v=1-Math.abs(v*2-1)),a[t*e+n]+=v*o}s+=o,o*=.52}for(let e=0;e<a.length;e++)a[e]/=s;return a},n=t(11,4,6,!1),r=t(97,5,5,!0),i=t(311,16,3,!1),a=new Uint8Array(e*e*4),o=e=>{let t=1,n=0;for(let r of e)t=Math.min(t,r),n=Math.max(n,r);for(let r=0;r<e.length;r++)e[r]=(e[r]-t)/(n-t)};o(n),o(r),o(i);for(let t=0;t<e*e;t++)a[t*4]=n[t]*255,a[t*4+1]=r[t]*255,a[t*4+2]=i[t]*255,a[t*4+3]=255;return T4(a,e)}function T4(e,t){let n=new sp(e,t,t,ii);return n.wrapS=n.wrapT=sr,n.magFilter=pr,n.minFilter=hr,n.generateMipmaps=!0,n.anisotropy=4,n.needsUpdate=!0,n}function E4(e=512,t=7){let n=C4(4021),r=[],i=new Uint8Array(e*e*4);for(let e=0;e<t;e++)for(let i=0;i<t;i++)r.push([(i+.1+n()*.8)/t,(e+.1+n()*.8)/t]);let a=Array.from({length:128},()=>n()-.5),o=(e,t,n)=>{let r=e*8,i=t*8,o=Math.floor(r),s=Math.floor(i),c=(e,t)=>a[((t%8+8)%8*8+(e%8+8)%8)*2+n],l=r-o,u=i-s;return(c(o,s)*(1-l)+c(o+1,s)*l)*(1-u)+(c(o,s+1)*(1-l)+c(o+1,s+1)*l)*u},s=(e,t)=>{let n=Math.sin(Math.min(e,t)*127.1+Math.max(e,t)*311.7)*43758.5453;return n-Math.floor(n)};for(let n=0;n<e;n++)for(let a=0;a<e;a++){let c=a/e,l=n/e,u=o(c,l,0)*.075,d=o(c,l,1)*.075;c+=u,l+=d;let f=9,p=9,m=0,h=0;for(let e=0;e<r.length;e++){let t=Math.abs(r[e][0]-c),n=Math.abs(r[e][1]-l);t=Math.min(t,Math.abs(1-t)),n=Math.min(n,Math.abs(1-n));let i=Math.hypot(t,n);i<f?(p=f,h=m,f=i,m=e):i<p&&(p=i,h=e)}let g=(n*e+a)*4;i[g]=Math.min(255,(p-f)*t*255*.9),i[g+1]=s(m,h)*255,i[g+2]=s(m,m+7)*255,i[g+3]=255}return T4(i,e)}function e3(){let[e,t]=S4(1024,512);t.fillStyle=`#000`,t.fillRect(0,0,e.width,e.height);let n=(e,t=120)=>[Math.sin(e/6*b4)*t,-Math.cos(e/6*b4)*t],r=(e,r)=>{t.save(),t.translate(e%4*256+128,Math.floor(e/4)*256+128),t.beginPath();for(let e=0;e<6;e++)t.lineTo(...n(e,118.8));t.closePath(),t.clip(),t.strokeStyle=t.fillStyle=`#fff`,t.lineWidth=4.5,t.lineCap=t.lineJoin=`round`,r(),t.restore()},i=(...e)=>{t.beginPath(),e.forEach((e,n)=>n?t.lineTo(...e):t.moveTo(...e)),t.stroke()},a=(e,n,r,i,a=0)=>{for(let o=0;o<e;o++)t.save(),t.rotate(o/e*b4+a),t.beginPath(),t.moveTo(0,-n),t.bezierCurveTo(i,-n-r*.3,i,-n-r*.85,0,-n-r),t.bezierCurveTo(-i,-n-r*.85,-i,-n-r*.3,0,-n),t.fill(),t.restore()};r(0,()=>{for(let e=0;e<6;e++){let t=n(e,92),r=n(e+1,92),a=[(t[0]+r[0])/3,(t[1]+r[1])/3];i([0,0],t),i(t,r),i(a,[0,0]),i(a,t),i(a,r)}}),r(1,()=>{t.lineWidth=6,i(...[0,1,2,3,4,5,6].map(e=>n(e,90))),t.lineWidth=3,i(...[0,1,2,3,4,5,6].map(e=>n(e,76))),a(6,11,42,20),t.beginPath(),t.arc(0,0,7,0,b4),t.fill()}),r(2,()=>{for(let e=-4;e<=5;e++)for(let n=-4;n<=4;n++){let r=(n+(e&1)*.5)*46*2,i=e*46*.5;t.save(),t.fillStyle=`#000`,t.beginPath(),t.arc(r,i,46,Math.PI,0),t.fill(),t.lineWidth=4;for(let e of[1,.68,.36])t.beginPath(),t.arc(r,i,46*e-2,Math.PI,0),t.stroke();t.restore()}t.globalCompositeOperation=`destination-in`,t.beginPath();for(let e=0;e<6;e++)t.lineTo(...n(e,92));t.fill(),t.globalCompositeOperation=`source-over`}),r(3,()=>{let e=56/Math.SQRT2;for(let n=-3;n<=3;n++)for(let r=-3;r<=3;r++)for(let i of[0,.5]){let a=(r+i)*56,o=(n+i)*56;Math.hypot(a,o)>84||(t.beginPath(),t.arc(a,o,e,0,b4),t.stroke())}}),r(4,()=>{for(let e=0;e<5;e++){let n=e/5*b4-Math.PI/2;t.beginPath(),t.arc(Math.cos(n)*43,Math.sin(n)*43,29,0,b4),t.fill()}t.fillStyle=`#000`,t.beginPath(),t.arc(0,0,21,0,b4),t.fill(),t.fillStyle=`#fff`,t.beginPath(),t.arc(0,0,9,0,b4),t.fill(),t.lineWidth=3.5;for(let e=0;e<10;e++){let t=e/10*b4;i([Math.cos(t)*12,Math.sin(t)*12],[Math.cos(t)*25,Math.sin(t)*25])}}),r(5,()=>{for(let[e,n,r]of[[0,-38,46],[-34,14,44],[36,20,42]]){t.beginPath(),t.moveTo(e-r,n+13);for(let i=0;i<=4;i++){let a=i/4;t.arc(e-r+a*r*2,n-Math.sin(a*Math.PI)*r*.42,r*.27,Math.PI*(.8+a*.4)+Math.PI*.1,Math.PI*(1.6+a*.5))}t.lineTo(e+r,n+13),t.closePath(),t.fill(),t.save(),t.strokeStyle=`#000`,t.lineWidth=3;for(let t=-3;t<=3;t++)i([e+t*3,n+9],[e+t*r*.27,n-r*.34+Math.abs(t)*3]);t.restore()}t.lineWidth=8,t.beginPath(),t.moveTo(4,26),t.quadraticCurveTo(-10,52,12,82),t.stroke()}),r(6,()=>{t.lineWidth=6;let e=(e,n,r,i)=>{t.beginPath();for(let a=0;a<=40;a++){let o=a/40,s=o*b4*1.35*i+(i>0?Math.PI:0),c=r*(1-o*.82);t.lineTo(e+Math.cos(s)*c,n+Math.sin(s)*c)}t.stroke()};e(-30,-14,32,1),e(30,2,38,-1),i([-66,22],[-20,22]),i([-8,46],[70,46]),i([-46,40],[-22,40])}),r(7,()=>{t.font=`800 150px ${x4}`,t.textAlign=`center`,t.textBaseline=`middle`,t.fillText(`寿`,0,8)});let o=new im(e);return o.anisotropy=8,o.generateMipmaps=!0,o.minFilter=hr,o}function t3(e=T){let t=2048,n=t/17,[r,i]=S4(t,t),[a,o]=S4(t,t);i.fillStyle=`#14090a`,i.fillRect(0,0,t,t),o.fillStyle=`#000`,o.fillRect(0,0,t,t),i.translate(t/2,t/2),o.translate(t/2,t/2),o.strokeStyle=o.fillStyle=`#fff`,o.lineJoin=o.lineCap=`round`;let s=(e,t)=>{i.fillStyle=t,i.beginPath(),i.arc(0,0,e*n,0,b4),i.fill()};s(5.12,`#a51d13`),s(3.62,`#16090b`),s(2.5,`#c22a19`);let c=(e,t)=>{o.lineWidth=t*n,o.beginPath(),o.arc(0,0,e*n,0,b4),o.stroke()};c(5.12,.07),c(4.94,.025),c(3.62,.07),c(3.8,.025),c(2.5,.06),o.save(),o.beginPath(),o.arc(0,0,2.42*n,0,b4),o.clip(),o.lineWidth=.035*n;for(let e=0;e<9;e++)for(let t=-6;t<=6;t++){let r=.52*n,i=(t+(e&1)*.5)*r*2,a=(.75+e*.26)*n;o.save(),o.fillStyle=`#000`,o.beginPath(),o.arc(i,a,r,Math.PI,0),o.fill();for(let e of[1,.7,.4])o.beginPath(),o.arc(i,a,r*e-2,Math.PI,0),o.stroke();o.restore()}o.beginPath(),o.arc(0,-.45*n,.8*n,0,b4),o.fill(),o.restore(),o.lineWidth=.028*n;for(let e=0;e<24;e++){let t=e/24*b4,r=(e+1)/24*b4,i=(t+r)/2,a=(e,t)=>[Math.sin(t)*e*n,-Math.cos(t)*e*n];o.beginPath(),o.moveTo(...a(2.62,t)),o.lineTo(...a(3.5,i)),o.lineTo(...a(2.62,r)),o.moveTo(...a(3.5,i)),o.lineTo(...a(2.95,i)),o.lineTo(...a(2.62,t)),o.moveTo(...a(2.95,i)),o.lineTo(...a(2.62,r)),o.stroke()}o.font=`800 ${1.2*n}px ${x4}`,o.textAlign=`center`,o.textBaseline=`middle`;for(let t=0;t<12;t++){let r=t/12*b4,i=Math.sin(r)*5.95*n,a=-Math.cos(r)*5.95*n;o.fillText(e[t],i,a+.06*n);let s=r+b4/24;o.beginPath(),o.arc(Math.sin(s)*5.95*n,-Math.cos(s)*5.95*n,.1*n,0,b4),o.fill(),o.beginPath(),o.arc(Math.sin(r)*4.7*n,-Math.cos(r)*4.7*n,.62*n,0,b4),o.lineWidth=.035*n,o.stroke()}let l=i.getImageData(0,0,t,t),u=o.getImageData(0,0,t,t),d=new Uint8Array(t*t*4);for(let e=0;e<t*t*4;e+=4)d[e]=l.data[e],d[e+1]=l.data[e+1],d[e+2]=l.data[e+2],d[e+3]=u.data[e];a.width=r.width=1;let f=new sp(d,t,t,ii);return f.colorSpace=no,f.magFilter=pr,f.minFilter=hr,f.generateMipmaps=!0,f.anisotropy=8,f.needsUpdate=!0,f}var Q={dot:0,puff:1,star:2,spark:3,flake:4,petal:5,drop:6,note:7,zzz:8,bang:9,leaf:10,ring:11,snow:12,shard:13,coin:14,wind:15};function n3(){let[e,t]=S4(512,512),n=(e,n)=>{t.save(),t.translate(e%4*128+64,Math.floor(e/4)*128+64),t.fillStyle=t.strokeStyle=`#fff`,t.lineCap=t.lineJoin=`round`,n(),t.restore()},r=(e,n)=>{let r=t.createRadialGradient(0,0,0,0,0,e);for(let[e,t]of n)r.addColorStop(e,`rgba(255,255,255,${t})`);t.fillStyle=r,t.beginPath(),t.arc(0,0,e,0,b4),t.fill()};n(Q.dot,()=>r(60,[[0,1],[.25,.7],[.6,.18],[1,0]])),n(Q.puff,()=>{let e=C4(5);for(let n=0;n<9;n++){let n=e()*b4,i=e()*26;t.save(),t.translate(Math.cos(n)*i,Math.sin(n)*i),r(20+e()*14,[[0,.85],[.6,.6],[1,0]]),t.restore()}});let i=(e,n,r)=>{t.beginPath();for(let i=0;i<e*2;i++){let a=i/(e*2)*b4-Math.PI/2,o=i&1?r:n;t.lineTo(Math.cos(a)*o,Math.sin(a)*o)}t.closePath(),t.fill()};n(Q.star,()=>{t.lineWidth=8,i(5,48,23),t.stroke()}),n(Q.spark,()=>{i(4,58,7),r(26,[[0,1],[1,0]])}),n(Q.flake,()=>{t.beginPath();for(let[e,n]of[[-34,-20],[-6,-36],[30,-26],[40,6],[16,34],[-20,28],[-40,8]])t.lineTo(e,n);t.closePath(),t.fill()}),n(Q.petal,()=>{t.beginPath(),t.moveTo(0,44),t.bezierCurveTo(46,18,36,-40,8,-44),t.lineTo(0,-32),t.lineTo(-8,-44),t.bezierCurveTo(-36,-40,-46,18,0,44),t.fill()}),n(Q.drop,()=>{t.beginPath(),t.moveTo(0,-46),t.bezierCurveTo(10,-14,28,2,28,20),t.arc(0,20,28,0,Math.PI),t.bezierCurveTo(-28,2,-10,-14,0,-46),t.fill()}),n(Q.note,()=>{t.lineWidth=9,t.beginPath(),t.ellipse(-18,30,19,14,-.4,0,b4),t.fill(),t.beginPath(),t.moveTo(-1,28),t.lineTo(-1,-40),t.quadraticCurveTo(8,-22,30,-16),t.stroke()}),n(Q.zzz,()=>{t.lineWidth=13,t.beginPath(),t.moveTo(-28,-32),t.lineTo(28,-32),t.lineTo(-28,32),t.lineTo(28,32),t.stroke()}),n(Q.bang,()=>{t.beginPath(),t.moveTo(-15,-52),t.lineTo(15,-52),t.lineTo(8,16),t.lineTo(-8,16),t.closePath(),t.fill(),t.beginPath(),t.arc(0,39,12,0,b4),t.fill()}),n(Q.leaf,()=>{t.beginPath(),t.moveTo(0,46),t.quadraticCurveTo(40,6,0,-48),t.quadraticCurveTo(-40,6,0,46),t.fill()}),n(Q.ring,()=>{t.lineWidth=7,t.beginPath(),t.arc(0,0,48,0,b4),t.stroke()}),n(Q.snow,()=>{r(40,[[0,1],[.55,.9],[1,0]])}),n(Q.shard,()=>{t.beginPath(),t.moveTo(-26,34),t.lineTo(6,-44),t.lineTo(30,26),t.closePath(),t.fill()}),n(Q.coin,()=>{t.beginPath(),t.arc(0,0,46,0,b4),t.fill(),t.globalCompositeOperation=`destination-out`,t.fillRect(-13,-13,26,26)}),n(Q.wind,()=>{t.lineWidth=7;for(let[e,n]of[[-22,44],[0,56],[22,38]])t.beginPath(),t.moveTo(-n,e),t.lineTo(n,e),t.stroke()});let a=new im(e);return a.generateMipmaps=!0,a.minFilter=hr,a.premultiplyAlpha=!0,a}function r3(e,t,n,r=`"Reggae One",sans-serif`){let[i,a]=S4(8,8);a.font=`400 108px ${r}`;let o=Math.ceil(a.measureText(e).width)+56;i.width=o,i.height=160,a.font=`400 108px ${r}`,a.textBaseline=`middle`,a.lineJoin=`round`,a.strokeStyle=n,a.lineWidth=26,a.strokeText(e,28,84),a.fillStyle=t,a.fillText(e,28,84);let s=new im(i);return s.colorSpace=no,{tex:s,w:o/160}}var i3=class{n=0;mesh;p;a;c;geo;max;constructor(e,t,n,r){this.max=t;let i=this.geo=new ug,a=new dm(1,1);i.index=a.index,i.setAttribute(`position`,a.attributes.position),i.setAttribute(`uv`,a.attributes.uv),this.p=new cp(new Float32Array(t*3),3),this.a=new cp(new Float32Array(t*4),4),this.c=new cp(new Float32Array(t*4),4);for(let e of[this.p,this.a,this.c])e.setUsage(co);i.setAttribute(`iP`,this.p),i.setAttribute(`iA`,this.a),i.setAttribute(`iC`,this.c),this.mesh=new ip(i,n),this.mesh.frustumCulled=!1,this.mesh.renderOrder=r,e.add(this.mesh)}add(e,t,n,r,i,a,o,s,c,l,u){if(this.n>=this.max)return;let d=this.n++;this.p.setXYZ(d,e,t,n),this.a.setXYZW(d,r,i,a,o),this.c.setXYZW(d,s,c,l,u)}flush(){this.geo.instanceCount=this.n,this.mesh.visible=this.n>0;for(let[e,t]of[[this.p,3],[this.a,4],[this.c,4]])e.clearUpdateRanges(),e.addUpdateRange(0,this.n*t),e.needsUpdate=!0;this.n=0}},a3={transparent:!0,depthWrite:!1,side:2,blending:5,blendSrc:201,blendDst:205},$={blob:0,ring:1,me:2,cone:3,lethal:4,wave:5,area:6,arrow:7,burst:8,dig:9},o3=class{quads;ground;parts=[];gs=[];words=[];tex=new Map;wg=new nl;rate=1;constructor(e,t){this.quads=new i3(e,1400,new xm({...a3,uniforms:{uT:{value:t}},vertexShader:`attribute vec3 iP; attribute vec4 iA, iC; varying vec2 vU; varying vec4 vC; void main() { vec4 v = viewMatrix * vec4(iP, 1.0); vec2 q = position.xy * vec2(iA.w, 1.0) * iA.x; float s = sin(iA.y), c = cos(iA.y); v.xy += vec2(q.x * c - q.y * s, q.x * s + q.y * c); gl_Position = projectionMatrix * v; float f = floor(iA.z + 0.5); vU = (vec2(mod(f, 4.0), 3.0 - floor(f / 4.0)) + uv) / 4.0; vC = iC; }`,fragmentShader:`uniform sampler2D uT; varying vec2 vU; varying vec4 vC; void main() { float a = texture2D(uT, vU).a; gl_FragColor = vec4(vC.rgb * a, vC.a * a); if (a < 0.003) discard;
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}),20),this.ground=new i3(e,420,new xm({...a3,uniforms:{uTime:{value:0}},polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,vertexShader:`attribute vec3 iP; attribute vec4 iA, iC; varying vec2 vP; varying vec4 vC; varying float vK, vQ; void main() { float s = sin(iA.y), c = cos(iA.y); vec2 q = position.xy * 2.0; vP = q; vec2 w = q * iA.x; vec3 p = iP + vec3(w.x * c + w.y * s, 0.0, -w.x * s + w.y * c); gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0); vC = iC; vK = iA.z; vQ = iA.w; }`,fragmentShader:`uniform float uTime; varying vec2 vP; varying vec4 vC; varying float vK, vQ;
float band(float d, float r, float w) { float a = fwidth(d) * 1.2; return smoothstep(w + a, w, abs(d - r)); }
void main() {
  float d = length(vP), an = atan(vP.x, vP.y), a = 0.0; int k = int(vK + 0.5);
  if (k == 0) a = pow(max(0.0, 1.0 - d), 1.5);
  else if (k == 1) a = band(d, 0.93, vQ);
  else if (k == 2) { // 自分の輪：外側＝体当たりのたまり
    a = band(d, 0.80, 0.022) * 0.85; float full = step(0.999, vQ), on = step(abs(an) / 3.14159, vQ);
    a = max(a, band(d, 0.92, 0.048) * mix(0.16, 1.0, on)); a *= 1.0 + 0.0 * full; }
  else if (k == 3) { float e = fwidth(an) * 1.5; a = smoothstep(vQ + e, vQ, abs(an)) * smoothstep(1.0, 0.92, d) * (0.25 + 0.75 * smoothstep(0.35, 1.0, fract(d * 3.0 - uTime * 4.0))); }
  else if (k == 4) { a = band(d, 0.90, 0.055); float c = cos(an * 4.0 + uTime * 6.0); a = max(a, smoothstep(0.1, 0.3, c) * band(d, 0.68, 0.05)); }
  else if (k == 5) { float f = smoothstep(0.52, 0.94, d) * smoothstep(1.0, 0.955, d); a = f * (0.82 + 0.18 * sin(an * 22.0)); }
  else if (k == 6) { a = smoothstep(1.0, 0.9, d) * (0.22 + 0.10 * sin(d * 22.0 - uTime * 5.0)) + band(d, 0.955, 0.022) * 0.8; }
  else if (k == 7) { float y = vP.y; float c = abs(vP.x) * 0.75 + y; a = smoothstep(0.03, 0.0, abs(c - 0.62) - 0.12) * step(abs(vP.x), 0.42) * step(0.0, y); }
  else if (k == 8) { float s = pow(abs(cos(an * 4.0 + 0.4)), 3.0) * 0.55 + pow(abs(cos(an * 6.5)), 6.0) * 0.45; a = smoothstep(s, s - 0.18, d) * smoothstep(0.08, 0.3, d); }
  else { a = smoothstep(1.0, 0.55, d); }
  if (a < 0.004) discard; gl_FragColor = vC * a;
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`}),5),e.add(this.wg)}now(e,t,n,r,i,a,o,s,c,l,u=0,d=1){this.quads.add(t,n,r,i,a,e,d,o*l,s*l,c*l,l*(1-u))}mark(e,t,n,r,i,a,o,s,c,l,u=.022,d=0){this.ground.add(t,u,n,r,i,e,a,o*l,s*l,c*l,l*(1-d))}p(e,t,n,r,i){this.parts.length>1e3||this.parts.push({x:t,y:n,z:r,vx:0,vy:0,vz:0,g:0,drag:1.5,t:0,dur:.6,s0:.3,s1:0,rot:Math.random()*6.28,vr:0,spr:e,r:1,gg:1,b:1,a:1,add:0,floor:!1,...i})}burst(e,t,n,r,i,a,o={},s=0,c=0){i=Math.max(1,Math.round(i*this.rate));for(let l=0;l<i;l++){let i=Math.random()*6.283,l=Math.random(),u=a*(.45+.75*Math.random());this.p(e,t,n,r,{vx:Math.cos(i)*u+s,vz:Math.sin(i)*u+c,vy:(.35+l)*u*.75,vr:(Math.random()-.5)*12,...o,dur:(o.dur??.6)*(.7+.6*Math.random()),s0:(o.s0??.3)*(.7+.6*Math.random())})}}g(e,t,n,r){this.gs.length<120&&this.gs.push({x:t,z:n,y:.03,r0:.4,r1:2,t:0,dur:.45,kind:e,rot:0,p:.05,r:1,g:.95,b:.8,a:.9,...r})}word(e,t,n,r,i={}){let a=e+(i.fill??``)+(i.edge??``),o=this.tex.get(a);if(o||(o=r3(e,i.fill??`#fff6dc`,i.edge??`#1b1020`,i.font),this.tex.set(a,o)),this.words.length>9){let e=this.words.shift();e.sp.removeFromParent(),e.sp.material.dispose()}let s=new of(new vd({map:o.tex,transparent:!0,depthTest:!1,depthWrite:!1,rotation:i.rot??(Math.random()-.5)*.2}));s.position.set(t,n,r),s.renderOrder=30,this.wg.add(s),this.words.push({sp:s,t:0,dur:i.dur??.75,y:n,w:o.w,s:i.s??.8,vy:i.vy??.7})}update(e,t){this.ground.mesh.material.uniforms.uTime.value=t;let n=0;for(let t of this.parts){if(t.t+=e,t.t>=t.dur)continue;let r=Math.exp(-t.drag*e);t.vx*=r,t.vz*=r,t.vy=t.vy*r-t.g*e,t.x+=t.vx*e,t.y+=t.vy*e,t.z+=t.vz*e,t.rot+=t.vr*e,t.floor&&t.y<.06&&t.vy<0&&(t.y=.06,t.vy*=-.35,t.vx*=.6,t.vz*=.6);let i=t.t/t.dur,a=t.s0+(t.s1-t.s0)*i,o=t.a*Math.min(1,(1-i)*2.4)*Math.min(1,t.t*30);this.quads.add(t.x,t.y,t.z,a,t.rot,t.spr,t.spr===Q.petal||t.spr===Q.flake||t.spr===Q.leaf||t.spr===Q.shard?.35+.65*Math.abs(Math.cos(t.rot*1.7+t.t*5)):1,t.r*o,t.gg*o,t.b*o,o*(1-t.add)),this.parts[n++]=t}this.parts.length=n,n=0;for(let t of this.gs){if(t.t+=e,t.t>=t.dur)continue;let r=t.t/t.dur,i=1-(1-r)**3,a=t.a*(1-r*r);this.ground.add(t.x,t.y,t.z,t.r0+(t.r1-t.r0)*i,t.rot,t.kind,t.p,t.r*a,t.g*a,t.b*a,a*.55),this.gs[n++]=t}this.gs.length=n;for(let t=this.words.length-1;t>=0;t--){let n=this.words[t];n.t+=e;let r=n.t/n.dur;if(r>=1){n.sp.removeFromParent(),n.sp.material.dispose(),this.words.splice(t,1);continue}let i=n.t<.1?.5+n.t/.1*.75:1.25-Math.min(1,(n.t-.1)/.1)*.25;n.sp.position.y=n.y+n.vy*n.t,n.sp.scale.set(n.s*n.w*i,n.s*i,1),n.sp.material.opacity=Math.min(1,(1-r)*4)}this.quads.flush(),this.ground.flush()}clear(){this.parts=[],this.gs=[];for(let e of this.words)e.sp.removeFromParent(),e.sp.material.dispose();this.words=[]}};function s3(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new sd;c.morphTargetsRelative=s;let l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0,p=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let t in d.morphAttributes){if(!i.has(t))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;if(d.morphAttributes[t].length!==e[0].morphAttributes[t].length)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have the same number of morph targets for the "`+t+`" morph attribute.`),null;o[t]===void 0&&(o[t]=[]),o[t].push(d.morphAttributes[t]),p++}if(p!==i.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of morph attributes.`),null;if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=c3(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=c3(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function c3(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;let c=s.isInterleavedBufferAttribute?Sr:s.gpuType;if(i===-1&&(i=c),i!==c)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new _u(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}new Int32Array(new Float64Array(1).buffer);var l3=(e,t)=>{let n=new Y(t),r=e.attributes.position.count,i=new Float32Array(r*3);for(let e=0;e<r;e++)n.toArray(i,e*3);return e.setAttribute(`color`,new _u(i,3)),e},u3=(e,t=22)=>new um(e.map(([e,t])=>new G(e,t)),t),d3=(e,t,n)=>{let r=document.createElement(`canvas`);r.width=e,r.height=t,n(r.getContext(`2d`));let i=new im(r);return i.colorSpace=no,i.anisotropy=4,i},f3=(e,t,n)=>{let r=e.attributes.uv;for(let e=0;e<r.count;e++)r.setXY(e,t,n);return e};function p3(){let e=(e,t,n)=>{let r=[];for(let i=0;i<=12;i++){let a=-Math.PI/2+i/12*Math.PI,o=Math.cos(a);r.push([Math.max(5e-4,o**.72*e),n+t/2+Math.sin(a)*t/2])}return l3(u3(r),`#fffaf0`)},t=l3(new fm(.105,14,10).scale(1,.86,1).translate(0,.47,0),`#f28a1c`),n=l3(new fm(.05,8,6).scale(1.7,.25,.8).translate(.05,.565,0),`#3f8f3a`);return s3([e(.31,.25,0),e(.215,.19,.205),t,n])}function m3(){return d3(1024,512,e=>{e.fillStyle=`#d42a1e`,e.fillRect(0,0,1024,512),e.fillStyle=`#f6ead0`,e.fillRect(0,390,1024,122),e.fillStyle=`#e9b949`,e.fillRect(0,380,1024,12),e.fillRect(0,128,1024,26),e.font=`800 190px ${x4}`,e.textAlign=`center`,e.textBaseline=`middle`;for(let t=0;t<3;t++){let n=170+t*341;e.fillStyle=`#fff4d6`,e.beginPath(),e.arc(n,268,104,0,7),e.fill(),e.fillStyle=`#c3231a`,e.fillText(`福`,n,278)}})}function h3(){let e=new cm(.46,.62,.18,2,4,2),t=e.attributes.position;for(let e=0;e<t.count;e++){let n=t.getX(e),r=t.getY(e),i=t.getZ(e);if(r>.14){let a=(r-.14)/.17;t.setXYZ(e,n*(1-.34*a),r,i*(1-.35*a))}}e.translate(0,.34,0),e.computeVertexNormals();let n=f3(new fm(.065,10,8).scale(1.3,.85,1).translate(0,.69,0),.5,.92);return s3([e.toNonIndexed(),n.toNonIndexed()])}function g3(){return d3(512,512,e=>{e.fillStyle=`#5a2898`,e.fillRect(0,0,512,512),e.strokeStyle=`#f0c452`,e.lineWidth=22,e.strokeRect(24,24,464,464),e.fillStyle=`#f0c452`,e.fillRect(0,0,512,62),e.fillStyle=`#e04238`,e.fillRect(0,108,512,24),e.fillStyle=`#fff4da`,e.beginPath(),e.arc(256,306,126,0,7),e.fill(),e.strokeStyle=`#d9a438`,e.lineWidth=10,e.stroke(),e.fillStyle=`#5a2898`,e.font=`800 185px ${x4}`,e.textAlign=`center`,e.textBaseline=`middle`,e.fillText(`守`,256,316)})}function _3(){return d3(1024,512,e=>{e.fillStyle=`#fffaf2`,e.fillRect(0,0,1024,512),e.fillStyle=`#d82820`,e.fillRect(0,105,1024,42),e.fillStyle=`#e8b64c`,e.fillRect(0,100,1024,9),e.fillRect(0,144,1024,9),e.fillStyle=`#d82820`,e.fillRect(0,446,1024,20),e.font=`800 124px ${x4}`,e.textAlign=`center`,e.textBaseline=`middle`;for(let t=0;t<3;t++){let n=170+t*341;e.fillStyle=`#d82820`,e.beginPath(),e.arc(n,305,88,0,7),e.fill(),e.fillStyle=`#fff8ea`,e.fillText(`酒`,n,312)}})}function v3(){return d3(512,512,e=>{e.fillStyle=`#d9a66a`,e.fillRect(0,0,512,512);for(let[t,n,r]of[[120,70,`#d82820`],[190,56,`#f4c44a`],[246,62,`#1f4286`],[308,48,`#fff4dc`],[356,54,`#d82820`]])e.fillStyle=r,e.fillRect(0,t,512,n);for(let t=0;t<8;t++)e.fillStyle=t%2?`rgba(255,244,210,0.45)`:`rgba(20,25,60,0.28)`,e.fillRect(t*64,120,32,290);e.fillStyle=`#c82018`,e.fillRect(0,0,512,110)})}function y3(){let e=new lm(.24,.24,.62,6,1,!0).translate(0,.31,0),t=f3(new lm(.24,.24,.04,6).translate(0,.61,0),.006,.5),n=f3(new lm(.055,.055,.015,8).translate(0,.635,0),.006,.79),r=f3(new lm(.032,.032,.26,6).rotateZ(.24).translate(.04,.72,0),.5,.96);return s3([e.toNonIndexed(),t.toNonIndexed(),n.toNonIndexed(),r.toNonIndexed()])}function b3(){return d3(1024,512,e=>{e.fillStyle=`#e2be84`,e.fillRect(0,0,1024,512),e.fillStyle=`#c9241c`,e.fillRect(0,0,1024,72),e.fillRect(0,440,1024,72),e.fillStyle=`#f0c452`,e.fillRect(0,72,1024,16),e.fillRect(0,424,1024,16),e.fillStyle=`#2a1610`,e.fillRect(0,96,14,24),e.font=`800 185px ${x4}`,e.textAlign=`center`,e.textBaseline=`middle`;for(let t=0;t<6;t++){let n=(t+.5)*(1024/6);e.fillStyle=`#fff5e0`,e.fillRect(n-62,128,124,256),e.strokeStyle=`#9c1c14`,e.lineWidth=8,e.strokeRect(n-62,128,124,256),e.fillStyle=`#2a1610`,e.fillText(`吉`,n,260)}})}function x3(){let e=new fm(.32,20,14).translate(0,.32,0),t=f3(new lm(.036,.044,.22,8).rotateZ(-.32).translate(.05,.68,0),.1,.5),n=f3(new fm(.08,10,8).translate(.09,.78,0),.5,.5);return s3([e.toNonIndexed(),t.toNonIndexed(),n.toNonIndexed()])}function S3(){return d3(512,512,e=>{e.fillStyle=`#25293e`,e.fillRect(0,0,512,512),e.fillStyle=`#f5c43d`,e.fillRect(0,212,512,88),e.fillStyle=`#ff5a2a`,e.fillRect(0,238,512,36);for(let t=0;t<6;t++){let n=(t+.5)*(512/6);e.fillStyle=`#ffe878`,e.beginPath(),e.arc(n,140,22,0,7),e.fill(),e.fillStyle=`#ff5436`,e.beginPath(),e.arc(n,140,11,0,7),e.fill()}})}function C3(){return s3([l3(u3([[.001,0],[.22,0],[.24,.07],[.36,.16],[.4,.35],[.37,.36],[.33,.28],[.001,.27]],24),`#1f1618`),l3(u3([[.365,.32],[.405,.35],[.375,.375],[.335,.33]],24),`#cf2b1e`),l3(new lm(.35,.35,.03,20).translate(0,.295,0),`#5e3818`),l3(new fm(.28,16,10).scale(1,.34,1).translate(0,.32,0),`#c5ad86`),l3(new fm(.11,12,8).scale(1.9,.65,.72).rotateY(.4).rotateZ(.25).translate(.05,.42,.02),`#f2aa3a`),l3(new fm(.075,8,6).scale(1.2,.45,.9).rotateY(.4).translate(.25,.47,-.06),`#e03622`),l3(new lm(.055,.055,.03,10).translate(-.14,.39,.1),`#4ea642`),l3(new lm(.05,.05,.03,10).translate(-.07,.4,.16),`#66c052`),l3(new cm(.14,.04,.09).rotateY(-.5).translate(-.13,.4,-.1),`#ff8fa6`)])}var w3={mochi:130,bag:14,omamori:14,omiki:14,koma:14,omikuji:14,hanabi:14,soba:14},T3=40,E3=class{pool=new Map;shots=new Map;m=new Es;p=new K;q=new as;q2=new as;s=new K;Y=new K(0,1,0);Z=new K(0,0,1);A=new K(.6,.8,0).normalize();constructor(e){let t=(t,n,r)=>{let i=new gp(t,n,r);return i.instanceMatrix.setUsage(co),i.castShadow=!0,i.receiveShadow=!0,i.frustumCulled=!1,i.count=0,e.add(i),i},n=(e,n,r)=>{this.pool.set(e,t(n,r,w3[e]))};n(`mochi`,p3(),new wm({vertexColors:!0,roughness:.62,sheen:.4,sheenColor:new Y(`#ffffff`),emissive:`#6a5c48`,emissiveIntensity:.35})),n(`bag`,u3([[.001,0],[.26,0],[.36,.07],[.42,.2],[.42,.36],[.34,.52],[.17,.62],[.13,.67],[.2,.76],[.26,.86],[.2,.86],[.001,.74]],26),new Cm({map:m3(),roughness:.62,emissive:`#5a1208`,emissiveIntensity:.5})),n(`omamori`,h3(),new Cm({map:g3(),roughness:.5,emissive:`#421a7a`,emissiveIntensity:.52})),n(`omiki`,u3([[.001,0],[.22,.02],[.31,.18],[.29,.38],[.11,.56],[.1,.72],[.16,.8],[.13,.81],[.001,.76]],24),new Cm({map:_3(),roughness:.28,emissive:`#6a382c`,emissiveIntensity:.42})),n(`koma`,u3([[.001,0],[.04,.09],[.38,.34],[.4,.43],[.35,.48],[.07,.49],[.06,.7],[.001,.72]],24),new Cm({map:v3(),roughness:.32,emissive:`#6a3014`,emissiveIntensity:.45})),n(`omikuji`,y3(),new Cm({map:b3(),roughness:.58,emissive:`#6b4818`,emissiveIntensity:.42})),n(`hanabi`,x3(),new Cm({map:S3(),roughness:.45,emissive:`#7a2c10`,emissiveIntensity:.55})),n(`soba`,C3(),new Cm({vertexColors:!0,roughness:.36,emissive:`#5a3a18`,emissiveIntensity:.4}));let r=(e,n,r)=>{this.shots.set(e,t(n,new Cm({vertexColors:!0,roughness:r.roughness,emissive:r.c??`#000`,emissiveIntensity:.5}),T3))};r(`kaki`,s3([l3(new fm(.29,16,12).scale(1,.82,1),`#ef6a14`),l3(new fm(.17,8,5).scale(1.1,.22,1.1).translate(0,.225,0),`#5a7a2c`)]),{roughness:.25,c:`#5a1c00`}),r(`donguri`,s3([l3(new fm(.15,12,10).scale(1,1.35,1),`#a8641f`),l3(new fm(.162,12,8,0,6.3,0,1.45).scale(1,.9,1).translate(0,.05,0),`#5b3a17`)]),{roughness:.3,c:`#3a1c00`});let i=new fm(.33,20,10);{let e=i.attributes.position;for(let t=0;t<e.count;t++){let n=e.getX(t),r=e.getZ(t),i=1+.08*Math.cos(Math.atan2(n,r)*11);e.setXYZ(t,n*i,e.getY(t)*.34,r*i)}i.computeVertexNormals()}r(`kai`,l3(i,`#ffc4bb`),{roughness:.25,c:`#50201c`}),r(`tsuba`,l3(new fm(.46,16,12).scale(1,.8,1.15),`#cfeaf6`),{roughness:.08,c:`#5a8a9a`})}hide(){for(let e of this.pool.values())e.count=0;for(let e of this.shots.values())e.count=0}update(e,t){for(let e of this.pool.values())e.count=0;for(let n of e.mochi){let e=this.pool.get(n.kind);if(!e||e.count>=w3[n.kind])continue;let r=n.kind!==`mochi`,i=+(n.t>1.2),a=Math.min(1,n.t*5+ +(n.y>1)),o=i*Math.abs(Math.sin(t*(r?2.8:2.1)+n.id))*(r?.09:.05),s=n.y<.05&&n.t<.9?Math.sin(n.t*30)*.12*Math.exp(-n.t*6):0,c=n.kind===`hanabi`?1+.06*Math.sin(t*9+n.id):1,l=n.kind===`koma`?t*12+n.id:n.kind===`omamori`||n.kind===`omikuji`?t*1.4+n.id:n.id*1.3+(r?Math.sin(t*3+n.id)*.25:0);this.q.setFromAxisAngle(this.Y,l),(n.kind===`koma`||n.kind===`omikuji`)&&(this.q2.setFromAxisAngle(this.Z,Math.sin(t*(n.kind===`koma`?7:3.5)+n.id)*.16),this.q.multiply(this.q2));let u=(n.kind===`mochi`?1.06:n.kind===`bag`?1.12:1.18)*a*c;this.m.compose(this.p.set(n.x,n.y+o,n.z),this.q,this.s.set(u*(1-s*.5),u*(1+s),u*(1-s*.5))),e.setMatrixAt(e.count++,this.m)}for(let e of this.pool.values())e.instanceMatrix.needsUpdate=!0;for(let e of this.shots.values())e.count=0;for(let n of e.shots){let e=this.shots.get(n.kind);!e||e.count>=T3||(this.q.setFromAxisAngle(n.kind===`kai`?this.Y:this.A,t*(n.kind===`tsuba`?3:17)+n.id),this.m.compose(this.p.set(n.x,n.y+(n.kind===`kaki`?.12:0),n.z),this.q,this.s.setScalar(1)),e.setMatrixAt(e.count++,this.m),e.instanceMatrix.needsUpdate=!0)}}},e6=[{top:`#070b26`,mid:`#152058`,low:`#46549c`,lit:`#93a6e2`,shade:`#2b3778`,deep:`#0a1036`,star:1,town:1,sun:`#fff4d8`,sunI:0},{top:`#1b2566`,mid:`#6f5796`,low:`#f2976b`,lit:`#f6bfae`,shade:`#64529a`,deep:`#20205a`,star:.35,town:.5,sun:`#ffb060`,sunI:.35},{top:`#4f8ad8`,mid:`#ffcf98`,low:`#fff0c0`,lit:`#fff6e2`,shade:`#eda98a`,deep:`#7c93cf`,star:0,town:0,sun:`#fff3c4`,sunI:1}],t6=e=>new Y(e),n6=class{u={uTop:{value:new Y},uMid:{value:new Y},uLow:{value:new Y},uLit:{value:new Y},uShade:{value:new Y},uDeep:{value:new Y},uSun:{value:new Y},uStar:{value:1},uTown:{value:1},uSunI:{value:0},uSunY:{value:-.1},uTime:{value:0},uNoise:{value:null},uDrift:{value:new G}};day=-1;dome;sea;lamps;halo;clouds;lp=[];cp=[];m=new Es;p=new K;q=new as;s=new K;haloPos;lampMat;cloudMat;constructor(e,t){this.u.uNoise.value=t,this.dome=new ip(new fm(320,48,32),new xm({side:1,depthWrite:!1,depthTest:!1,uniforms:this.u,toneMapped:!0,vertexShader:`varying vec3 vD; void main() { vD = normalize(position); vec4 p = projectionMatrix * mat4(mat3(modelViewMatrix)) * vec4(position, 1.0); gl_Position = p.xyww; }`,fragmentShader:`varying vec3 vD; uniform vec3 uTop, uMid, uLow, uSun, uLit, uShade; uniform float uStar, uTime, uSunI, uSunY; uniform sampler2D uNoise;
float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
void main() {
  vec3 d = normalize(vD); float az = atan(d.x, -d.z), el = asin(clamp(d.y, -1.0, 1.0));
  vec3 c = mix(uLow, uMid, smoothstep(-0.02, 0.24, el)); c = mix(c, uTop, smoothstep(0.16, 0.85, el));
  // たなびく雲
  float n = texture2D(uNoise, vec2(az * 0.35 + uTime * 0.0012, el * 2.6)).r * 0.6 + texture2D(uNoise, vec2(az * 0.9 - uTime * 0.002, el * 5.0)).g * 0.4;
  float band = smoothstep(0.52, 0.8, n) * smoothstep(0.62, 0.1, el) * smoothstep(-0.05, 0.06, el); c = mix(c, mix(uLit, uLow, 0.4), band * 0.5);
  // 星
  if (uStar > 0.01 && el > 0.0) { vec2 g = vec2(az * 42.0 * cos(el * 0.7), el * 42.0), i = floor(g), f = fract(g) - 0.5; float h = hash(i); vec2 o = vec2(hash(i + 3.1), hash(i + 7.7)) - 0.5; float s = smoothstep(0.055 + 0.05 * hash(i + 1.0), 0.0, length(f - o * 0.7)) * step(0.72, h); c += vec3(0.95, 0.97, 1.0) * s * uStar * (0.65 + 0.35 * sin(uTime * (1.0 + h * 3.0) + h * 40.0)) * smoothstep(0.02, 0.3, el); }
  // 月
  { vec3 md = normalize(vec3(-0.115, 0.285, -0.95)); float a = acos(clamp(dot(d, md), -1.0, 1.0)); float k = max(0.0, 1.0 - uSunI * 2.5); vec3 mc = vec3(1.0, 0.95, 0.80); float cr = texture2D(uNoise, d.xy * 1.6).g; c = mix(c, mc * (0.98 + 0.12 * cr), smoothstep(0.0665, 0.0645, a) * k); c += vec3(0.55, 0.60, 0.95) * (exp(-a * 9.0) * 0.40 + exp(-a * 3.0) * 0.16) * k * step(0.0655, a); }
  // 日
  { vec3 sd = normalize(vec3(0.045, uSunY, -1.0)); float a = acos(clamp(dot(d, sd), -1.0, 1.0)); c += uSun * uSunI * (exp(-a * 7.0) * 0.85 + exp(-a * 2.2) * 0.30); c = mix(c, vec3(1.0, 0.99, 0.90) * 1.7, smoothstep(0.075, 0.066, a) * uSunI); }
  // 富士
  { float x = abs(az - 0.045); float H = 0.172 * pow(max(0.0, 1.0 - x / 0.62), 2.1); float top = 0.139 + 0.003 * sin(az * 190.0) + 0.002 * sin(az * 370.0 + 1.0); H = min(H, top);
    float j = texture2D(uNoise, vec2(az * 2.2, 0.31)).b; H += (j - 0.5) * 0.004 * smoothstep(0.02, 0.2, x);
    float in1 = smoothstep(0.0015, -0.0015, el - H);
    float rid = texture2D(uNoise, vec2(az * 5.0 / (0.25 + x) * 0.25, el * 3.0)).g; float sl = 0.087 + 0.020 * sin(az * 74.0) * (0.4 + rid) + 0.011 * sin(az * 167.0 + 2.0);
    float snow = smoothstep(sl - 0.004, sl + 0.006, el);
    vec3 rock = mix(uTop * 0.8, uShade, 0.34 + 0.3 * rid), white = mix(uLit, uSun, 0.35 * uSunI) * (0.86 + 0.2 * rid);
    rock = mix(rock, vec3(0.42, 0.13, 0.10), uSunI * 0.35);
    vec3 f = mix(rock, white, snow); f *= 1.0 - 0.14 * smoothstep(-0.004, 0.012, az - 0.045 + 0.01 * rid) * (1.0 - uSunI); f = mix(uLow, f, smoothstep(-0.03, 0.045, el) * 0.88 + 0.12); c = mix(c, f, in1); }
  gl_FragColor = vec4(c, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`})),this.dome.frustumCulled=!1,this.dome.renderOrder=-10,e.add(this.dome),this.sea=new ip(new dm(640,640),new xm({uniforms:this.u,depthWrite:!1,toneMapped:!0,vertexShader:`varying vec3 vW; void main() { vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,fragmentShader:`varying vec3 vW; uniform vec3 uLit, uShade, uDeep, uLow, uSun; uniform sampler2D uNoise; uniform float uTime, uTown, uSunI; uniform vec2 uDrift;
float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float H(vec2 p) { float a = texture2D(uNoise, p * 0.0115 + uDrift).r, b = texture2D(uNoise, p * 0.027 + uDrift * 1.7 + 0.3).g, c = texture2D(uNoise, p * 0.074 + uDrift * 2.4).g; return a * 0.56 + b * 0.29 + c * 0.15; }
void main() {
  vec2 p = vW.xz; float dist = length(vW - cameraPosition);
  float h = H(p), l = H(p + vec2(-1.7, 1.5));
  float relief = smoothstep(0.12, 0.88, 0.5 + (h - l) * 4.6);
  float cover = smoothstep(0.40, 0.50, h), body = smoothstep(0.42, 0.80, h);
  vec3 c = mix(uShade * 0.86, uLit, relief * 0.66 + body * 0.36); c += uLit * 0.10 * smoothstep(0.06, 0.0, abs(h - 0.47)) * relief;
  // 雲の切れ間：下界と町の明かり
  vec3 deep = uDeep; float city = smoothstep(0.50, 0.74, texture2D(uNoise, p * 0.017 + uDrift * 0.4 + 0.6).r);
  for (int k = 0; k < 2; k++) { vec2 g = p * (k == 0 ? 1.7 : 3.1) + float(k) * 7.3, i = floor(g); float r = hash(i); vec2 o = vec2(hash(i + 2.0), hash(i + 5.0)) - 0.5; float on = step(k == 0 ? 0.90 - city * 0.35 : 0.985 - city * 0.42, r); deep += mix(vec3(1.0, 0.62, 0.24), vec3(1.0, 0.86, 0.62), hash(i + 9.0)) * smoothstep(0.17, 0.02, length(fract(g) - 0.5 - o * 0.6)) * on * uTown * (0.5 + 0.6 * hash(i + 4.0)) * (0.8 + 0.2 * sin(uTime * 2.0 + r * 90.0)); }
  deep += vec3(0.30, 0.15, 0.06) * city * uTown * 0.55;
  c = mix(deep, c, cover);
  c = mix(c, c * mix(vec3(1.0), uSun, 0.35), uSunI);
  float hz = smoothstep(60.0, 270.0, dist); c = mix(c, uLow, hz);
  gl_FragColor = vec4(c, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`})),this.sea.rotation.x=-Math.PI/2,this.sea.position.y=-11,this.sea.renderOrder=-9,e.add(this.sea),this.cloudMat=new pf({map:r6(),transparent:!0,depthWrite:!1,side:2,opacity:.96}),this.clouds=new gp(new dm(1,.5),this.cloudMat,22),this.clouds.frustumCulled=!1,this.clouds.renderOrder=-8,e.add(this.clouds);let n=99,r=()=>(n=Math.imul(n,1664525)+0x3c6ef35f>>>0)/4294967296;for(let e=0;e<22;e++){let t=e/22*Math.PI*2+r()*.4,n=9+r()*27;this.cp.push({x:Math.cos(t)*n,y:-4.2-r()*4.6,z:Math.sin(t)*n,s:7+r()*6.5,r:(r()-.5)*.12,v:.16+r()*.22})}let i=new um([[.001,.62],[.2,.62],[.21,.56],[.3,.52],[.4,.36],[.44,.14],[.44,-.14],[.4,-.36],[.3,-.52],[.21,-.56],[.2,-.62],[.001,-.62]].map(([e,t])=>new G(e,t)),20);this.lampMat=new Cm({color:`#f04a2a`,roughness:.8,emissive:`#ff5a26`,emissiveIntensity:1.25}),this.lampMat.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vLp;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vLp = position;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vLp;`).replace(`#include <color_fragment>`,`float cap = step(0.53, abs(vLp.y)); float rib = 0.86 + 0.14 * smoothstep(0.0, 0.5, abs(fract(vLp.y * 9.0) - 0.5) * 2.0); diffuseColor.rgb = mix(diffuseColor.rgb * rib, vec3(0.02), cap);`).replace(`#include <emissivemap_fragment>`,`totalEmissiveRadiance *= (1.0 - cap) * rib * mix(vec3(1.0, 1.0, 1.0), vec3(1.0, 1.9, 2.2), smoothstep(0.42, 0.0, abs(vLp.y)) * 0.55);`)},this.lamps=new gp(i,this.lampMat,20),this.lamps.frustumCulled=!1,e.add(this.lamps);for(let e=0;e<20;e++){let t=e/20*Math.PI*2+r()*.25,n=18.5+r()*13;this.lp.push({x:Math.cos(t)*n,y:-4.5+r()*7.5,z:Math.sin(t)*n-(Math.sin(t)>.4?-4:0),s:.85+r()*.7,k:r()*6})}let a=new sd;this.haloPos=new Float32Array(60),a.setAttribute(`position`,new _u(this.haloPos,3)),this.halo=new tm(a,new xm({transparent:!0,depthWrite:!1,blending:2,uniforms:{uK:{value:1},uS:{value:900}},vertexShader:`uniform float uS; void main() { vec4 v = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * v; gl_PointSize = min(420.0, uS * 4.4 / -v.z); }`,fragmentShader:`uniform float uK; void main() { float d = length(gl_PointCoord - 0.5) * 2.0; float a = pow(max(0.0, 1.0 - d), 2.4) * 0.34 * uK; gl_FragColor = vec4(vec3(1.0, 0.42, 0.16) * a, 1.0); }`})),this.halo.frustumCulled=!1,e.add(this.halo),this.setDay(0)}setDay(e){if(e=Math.max(0,Math.min(2,e)),Math.abs(e-this.day)<1e-4)return;this.day=e;let t=Math.min(1,Math.floor(e)),n=e-t,r=e6[t],i=e6[t+1],a=this.u,o=(e,t,r)=>{e.copy(t6(t)).lerp(t6(r),n)};o(a.uTop.value,r.top,i.top),o(a.uMid.value,r.mid,i.mid),o(a.uLow.value,r.low,i.low),o(a.uLit.value,r.lit,i.lit),o(a.uShade.value,r.shade,i.shade),o(a.uDeep.value,r.deep,i.deep),o(a.uSun.value,r.sun,i.sun);let s=(e,t)=>e+(t-e)*n;a.uStar.value=s(r.star,i.star),a.uTown.value=s(r.town,i.town),a.uSunI.value=s(r.sunI,i.sunI),a.uSunY.value=e<1?-.14:-.14+(e-1)*.312,this.lampMat.emissiveIntensity=1.25-.8*Math.max(0,e-1),this.halo.material.uniforms.uK.value=1-.9*Math.max(0,e-1),this.cloudMat.color.set(`#f2dcc0`).lerp(new Y(`#ffffff`),e/2)}update(e,t,n,r=0){this.u.uTime.value=t,this.u.uDrift.value.x+=e*.0016,this.u.uDrift.value.y+=e*7e-4,this.halo.material.uniforms.uS.value=n,this.cp.forEach((t,n)=>{t.x+=t.v*e,t.x>40&&(t.x=-40),this.q.setFromAxisAngle(this.p.set(1,0,0),-Math.PI/2),this.m.compose(this.p.set(t.x,t.y,t.z),this.q,this.s.set(t.s,t.s,1)),this.clouds.setMatrixAt(n,this.m)}),this.clouds.instanceMatrix.needsUpdate=!0,this.lp.forEach((e,n)=>{let i=e.y+r+Math.sin(t*.6+e.k)*.35,a=e.x+Math.sin(t*.23+e.k*2)*.5;this.q.setFromAxisAngle(this.p.set(0,0,1),Math.sin(t*.8+e.k)*.07),this.m.compose(this.p.set(a,i,e.z),this.q,this.s.setScalar(e.s)),this.lamps.setMatrixAt(n,this.m),this.haloPos[n*3]=a,this.haloPos[n*3+1]=i,this.haloPos[n*3+2]=e.z}),this.lamps.instanceMatrix.needsUpdate=!0,this.halo.geometry.attributes.position.needsUpdate=!0}};function r6(){let e=1024,t=()=>{let t=document.createElement(`canvas`);return t.width=e,t.height=512,[t,t.getContext(`2d`)]},[n,r]=t(),[i,a]=t(),o=[[250,96,380,76],[120,172,640,84],[330,250,610,88],[70,252,330,70],[180,330,520,80],[560,326,250,58],[300,404,300,48]];a.fillStyle=a.strokeStyle=`#fff`,a.lineJoin=`round`;for(let[e,t,n,r]of o)a.beginPath(),a.roundRect(e,t,n,r,r/2),a.fill();let s=(n,a)=>{let[o,s]=t();s.drawImage(i,0,0),s.globalCompositeOperation=`source-in`,s.fillStyle=a,s.fillRect(0,0,e,512);let c=Math.abs(n);if(n>0)for(let e=0;e<24;e++)r.drawImage(o,Math.cos(e/24*6.283)*c,Math.sin(e/24*6.283)*c);r.drawImage(o,0,0)};s(9,`#fff3cc`),s(5,`#c98c28`);let c=r.createLinearGradient(0,90,260,460);c.addColorStop(0,`#fff0bd`),c.addColorStop(.35,`#f6cf72`),c.addColorStop(.7,`#e7b04a`),c.addColorStop(1,`#f3cc78`),s(0,c),r.globalCompositeOperation=`source-atop`;let l=3,u=()=>(l=Math.imul(l,1664525)+0x3c6ef35f>>>0)/4294967296;for(let t=0;t<512;t+=74)for(let n=0;n<e;n+=74)r.fillStyle=`rgba(${u()>.5?`255,250,224`:`176,112,30`},${u()*.13})`,r.fillRect(n,t,74,74),r.strokeStyle=`rgba(255,252,230,.34)`,r.lineWidth=1.5,r.strokeRect(n+.5,t+.5,74,74);r.lineCap=`round`;for(let[e,t,n,i]of o)r.strokeStyle=`rgba(168,104,24,.42)`,r.lineWidth=3,r.beginPath(),r.moveTo(e+i*.7,t+i-9),r.lineTo(e+n-i*.9,t+i-9),r.stroke(),r.strokeStyle=`rgba(255,252,232,.7)`,r.beginPath(),r.moveTo(e+i*.6,t+9),r.lineTo(e+n-i*.6,t+9),r.stroke();for(let t=0;t<150;t++)r.fillStyle=`rgba(255,253,236,${.2+u()*.5})`,r.fillRect(u()*e,u()*512,2+u()*4,2+u()*4);let d=new im(n);return d.colorSpace=no,d.anisotropy=8,d}var i6=24,a6=N*.985;function o6(){let e=e=>{let t=Math.PI/3,n=(e%t+t)%t-t/2,r=Math.cos(t/2)/Math.cos(n);return Math.min(r,.972+.02*Math.cos(n*6))},t=[[.085,0,0,1],[.05,-.006,.25,.97],[.018,-.03,.7,.71],[0,-.075,1,.12],[0,-.42,1,0],[.05,-.55,.85,-.5],[.3,-.62,.3,-.95]],n=[0,0,0],r=[0,1,0],i=[];for(let[i,a,o,s]of t)for(let t=0;t<i6;t++){let c=t/i6*Math.PI*2,l=a6*e(c)-i;n.push(Math.sin(c)*l,a,Math.cos(c)*l),r.push(Math.sin(c)*o,s,Math.cos(c)*o)}for(let e=0;e<i6;e++)i.push(0,1+e,1+(e+1)%i6);for(let e=0;e<t.length-1;e++)for(let t=0;t<i6;t++){let n=1+e*i6+t,r=1+e*i6+(t+1)%i6,a=n+i6,o=r+i6;i.push(n,a,r,r,a,o)}let a=new sd;return a.setAttribute(`position`,new _u(new Float32Array(n),3)),a.setAttribute(`normal`,new _u(new Float32Array(r),3)),a.setIndex(i),a}var s6=class{mesh;info;rest;u={uMotif:{value:null},uCrackT:{value:null},uDial:{value:null},uFinal:{value:0},uTime:{value:0},uBase:{value:new Y(`#b5281a`)},uGlow:{value:1}};stage=null;seed;motif;m=new Es;p=new K;q=new as;s=new K;ax=new K;born=0;delay;dip;constructor(e,t,n){let r=o6();this.info=new cp(new Float32Array(1360),4),this.info.setUsage(co),this.rest=new cp(new Float32Array(680),2),r.setAttribute(`aInfo`,this.info),r.setAttribute(`aRest`,this.rest),this.seed=new Float32Array(340),this.motif=new Float32Array(340),this.delay=new Float32Array(340),this.dip=new Float32Array(340),this.u.uMotif.value=t,this.u.uCrackT.value=n;let i=new Cm({color:0xffffff,roughness:.3,metalness:0});i.onBeforeCompile=e=>{Object.assign(e.uniforms,this.u),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute vec4 aInfo; attribute vec2 aRest; varying vec4 vI; varying vec3 vL; varying vec2 vRest; varying float vTop;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vI = aInfo; vL = position; vRest = aRest + position.xz; vTop = normal.y;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec4 vI; varying vec3 vL; varying vec2 vRest; varying float vTop;
uniform sampler2D uMotif, uCrackT, uDial; uniform float uFinal, uTime, uGlow; uniform vec3 uBase;
float gGold, gRough; vec3 gEmit;
float hexD(vec2 p) { p = abs(p); return max(p.x, p.x * 0.5 + p.y * 0.8660254) / ${(N*.8660254).toFixed(5)}; }`).replace(`#include <color_fragment>`,`
float top = smoothstep(0.8, 0.95, vTop), hd = hexD(vL.xz), aw = fwidth(hd);
float mot = floor(vI.x + 0.5), warn = vI.y, seed = vI.z, wet = vI.w;
vec3 base = uBase * (0.86 + 0.26 * seed);
// 朱漆の、わずかなむら
vec3 nz = texture2D(uCrackT, vRest * 0.07).rgb;
base *= 0.94 + 0.12 * nz.b;
float gold = 0.0;
vec2 cell = vec2(mod(mot, 4.0), floor(mot / 4.0));
vec2 uv = (vec2(vL.x, vL.z) / ${(N*2.14).toFixed(4)} + 0.5);
if (mot < 8.0 && uFinal < 0.5) gold = texture2D(uMotif, vec2((cell.x + uv.x) / 4.0, 1.0 - (cell.y + uv.y) / 2.0)).r * step(hd, 0.9) * 0.9;
if (uFinal > 0.5) { vec4 d = texture2D(uDial, vRest / ${17 .toFixed(1)} + 0.5); base = d.rgb; gold = d.a; }
float rim = smoothstep(aw, 0.0, abs(hd - 0.905) - 0.011);
gold = max(gold, rim * (uFinal > 0.5 ? 0.75 : 1.0)) * top;
vec3 side = mix(vec3(0.020, 0.012, 0.014), vec3(0.055, 0.02, 0.018), smoothstep(-0.6, -0.1, vL.y));
float lip = smoothstep(0.012, 0.0, abs(vL.y + 0.10) - 0.016) * (1.0 - top);
vec3 col = mix(side, base, smoothstep(0.35, 0.7, vTop));
gold = max(gold, lip * 0.9);
gRough = mix(0.36 + 0.1 * nz.b, 0.34, gold);
gEmit = vec3(0.0);
// くずれる前ぶれ：色があせ、割れ目が光る
if (warn > 0.0) {
  vec4 k = texture2D(uCrackT, vRest * 0.21 + seed);
  float on = step(k.g, warn * 1.25), w = 0.045 + 0.05 * warn;
  float ln = (1.0 - smoothstep(w * 0.35, w, k.r)) * on * smoothstep(0.5, 0.9, vTop);
  float pulse = 0.62 + 0.38 * sin(uTime * (9.0 + warn * 13.0) + seed * 6.0);
  col = mix(col, vec3(0.045, 0.028, 0.04), warn * 0.86 + 0.08); gold *= 1.0 - warn * 0.8;
  gEmit = (vec3(2.6, 0.95, 0.18) * ln + vec3(0.34, 0.07, 0.015) * (1.0 - smoothstep(0.0, 0.3, k.r)) * on) * pulse * uGlow;
  gRough = mix(gRough, 0.75, warn);
}
if (wet > 0.0) { // 氷
  float fr = smoothstep(0.35, 0.0, abs(nz.r - 0.4));
  col = mix(col, vec3(0.50, 0.78, 0.92) * (0.75 + 0.35 * nz.b), wet * 0.85 * top); gRough = mix(gRough, 0.05, wet * top); gold *= 1.0 - wet * 0.7; gEmit += vec3(0.05, 0.10, 0.13) * wet * top * fr;
} else if (wet < 0.0) { // どろ・ぬめり
  float b = smoothstep(0.18, 0.32, texture2D(uCrackT, vRest * 0.11 + 0.3).r + 0.1);
  col = mix(col, vec3(0.13, 0.085, 0.045), -wet * 0.9 * top * b); gRough = mix(gRough, 0.12, -wet * top * b); gold *= 1.0 + wet * 0.8 * b;
}
gGold = gold;
diffuseColor.rgb = mix(col, vec3(1.0, 0.70, 0.27) * (0.92 + 0.22 * nz.b), gold);`).replace(`#include <roughnessmap_fragment>`,`float roughnessFactor = gRough;`).replace(`#include <metalnessmap_fragment>`,`float metalnessFactor = gGold * 0.62;`).replace(`#include <emissivemap_fragment>`,`totalEmissiveRadiance += gEmit;`)},this.mesh=new gp(r,i,340),this.mesh.instanceMatrix.setUsage(co),this.mesh.receiveShadow=!0,this.mesh.castShadow=!1,this.mesh.frustumCulled=!1,this.mesh.count=0,e.add(this.mesh)}set(e,t,n){this.stage=e,this.mesh.count=e.tiles.length,this.u.uFinal.value=+!!t,this.born=n?0:99;let r=7;for(let t of e.tiles){r=Math.imul(r,0x41c64e6d)+12345>>>0;let n=(r>>>8&65535)/65535;r=Math.imul(r,0x41c64e6d)+12345>>>0;let i=(r>>>8&65535)/65535;this.seed[t.i]=n,this.motif[t.i]=i<.36?Math.floor(i/.36*7.999):99,this.motif[t.i]===7&&n>.35&&(this.motif[t.i]=99),this.rest.setXY(t.i,t.x,t.z),this.dip[t.i]=0,this.delay[t.i]=Math.hypot(t.x-e.cx,t.z-e.cz)*.045+n*.18}this.rest.needsUpdate=!0}update(e,t){let n=this.stage;if(n){this.u.uTime.value=t,this.born+=e;for(let r of n.tiles){let n=this.seed[r.i],i=0,a=1,o=0,s=0,c=0,l=0;if(this.dip[r.i]>0&&(this.dip[r.i]=Math.max(0,this.dip[r.i]-e*3.5),i-=this.dip[r.i]*.07),r.s===1){let e=1-Math.min(1,Math.max(0,r.t)/3);l=.35+.65*e;let a=.012+e*.03;s=Math.sin(t*47+n*40)*a,c=Math.cos(t*41+n*60)*a,i-=.03+e*.06,o=Math.sin(t*33+n*20)*.012*(1+e)}else if(r.s===2){let e=r.t;i-=.09+e*e*7,o=e*(1.1+n*1.4),l=1,a=1-Math.max(0,e-1.6)*.9}else r.s===3&&(a=0);if(this.born<3){let e=Math.min(1,Math.max(0,(this.born-this.delay[r.i])/.42)),t=1+2.1*(e-1)**3+1.1*(e-1)**2;i-=(1-t)*5,a*=Math.min(1,e*3)}this.ax.set(Math.sin(n*40),0,Math.cos(n*40)),this.q.setFromAxisAngle(this.ax,o),this.m.compose(this.p.set(r.x+s,i,r.z+c),this.q,this.s.setScalar(Math.max(1e-4,a))),this.mesh.setMatrixAt(r.i,this.m);let u=r.slip>0?Math.min(1,r.slip)*(r.ice?1:-1):0;this.info.setXYZW(r.i,this.motif[r.i],l,n,u)}this.mesh.instanceMatrix.needsUpdate=!0,this.info.needsUpdate=!0}}},c6=(e,t,n)=>e+(t-e)*n,l6=Math.PI*2,u6=[{y:.3,z:1.35,w:7.3},{y:1.12,z:.3,w:4.6},{y:2.02,z:-.75,w:1.9}],d6=class{r;sc=new ul;cam=new og(40,1,.5,700);sky;stage;fx;items;models;w=null;figs=[];props=[];decoys=new Map;mode=`title`;focus=-1;time=0;c={x:0,y:.6,z:0,w:5,pitch:.3,yaw:0};vx=0;vz=0;key;hemi;envs;trauma=0;punch=0;W=1;H=1;dial;day=0;dayTo=0;daySpeed=1;dan=new nl;shift=[0,0];fit=7.3;sh=[0,0];aim=null;dpr=1;slow=0;fast=0;reduced=!1;auto=!0;half=!1;odd=!1;lastEnd=-1;endT=0;constructor(e,t){this.models=t;let n=this.r=new s4({antialias:!0,powerPreference:`high-performance`});n.toneMapping=7,n.toneMappingExposure=1,n.shadowMap.enabled=!0,n.shadowMap.type=1,e.append(n.domElement),this.envs=[u4(n,c4),u4(n,l4)],p4.value=E4(),this.sc.environment=this.envs[0],this.sky=new n6(this.sc,w4(512)),this.dial=t3(),this.stage=new s6(this.sc,e3(),p4.value),this.stage.u.uDial.value=this.dial,this.items=new E3(this.sc),this.fx=new o3(this.sc,n3()),this.key=new lg(`#fff0dc`,2.6),this.key.castShadow=!0,this.key.shadow.mapSize.set(2048,2048),this.key.shadow.radius=3,this.key.shadow.bias=-6e-4,this.key.shadow.normalBias=.03,this.sc.add(this.key,this.key.target),this.hemi=new xh(`#c8d2ff`,`#7a3526`,.55),this.sc.add(this.hemi);let r=new Cm({color:`#b3231a`,roughness:.82}),i=new Cm({color:`#e2aa4a`,roughness:.32,metalness:.75}),a=new cm(1,1,1);for(let e of u6){let t=new ip(a,r);t.scale.set(e.w,e.y,1.05),t.position.set(0,e.y/2,e.z);let n=new ip(a,i);n.scale.set(e.w+.02,.055,.02),n.position.set(0,e.y-.05,e.z+.53);let o=n.clone();o.position.y=e.y-.16,o.scale.y=.02;for(let e of[t,n])e.castShadow=e.receiveShadow=!0;this.dan.add(t,n,o)}this.dan.visible=!1,this.sc.add(this.dan),this.dpr=Math.min(2,devicePixelRatio||1),this.setDay(0,!0),this.resize()}resize(){this.W=innerWidth,this.H=innerHeight,this.r.setPixelRatio(this.dpr),this.r.setSize(this.W,this.H),this.cam.aspect=this.W/this.H}setDay(e,t=!1,n=.5){this.dayTo=e,this.daySpeed=n,t&&(this.day=e,this.light())}light(){let e=this.day;this.sky.setDay(e),this.sc.environment=this.envs[+(e>.9)];let t=(t,n,r)=>e<1?new Y(t).lerp(new Y(n),e):new Y(n).lerp(new Y(r),e-1);this.key.color.copy(t(`#fff0dc`,`#ffd9b4`,`#ffe6bd`)),this.key.intensity=c6(2.6,3.1,e/2),this.hemi.color.copy(t(`#b9c6ff`,`#d6b8ee`,`#cfe0ff`)),this.hemi.groundColor.copy(t(`#7a3526`,`#8a4436`,`#c98a62`)),this.hemi.intensity=c6(.55,.8,e/2),this.sc.environmentIntensity=c6(.95,.8,e/2)}clear(){for(let e of this.figs)e.dispose();this.figs=[];for(let e of this.props)e.f.dispose();this.props=[];for(let e of this.decoys.values())e.dispose();this.decoys.clear(),this.fx.clear(),this.w=null,this.items.hide(),this.dan.visible=!1}setWorld(e){this.clear(),this.w=e,this.figs=e.units.map(e=>{let t=new y4(this.models.get(e.a.id),e.a,null,e.i);return this.sc.add(t.root),t}),this.stage.set(e.stage,!1,!0),this.focus=e.player?.i??-1,this.lastEnd=-1}setProps(e,t=!1,n=!1){this.clear(),this.dan.visible=n;let r=new ae(`maru`,new M(3),t?4:3);this.stage.set(r,t,!1),this.props=e.map((e,t)=>{let n=D[e.id],r=new y4(this.models.get(e.id),n,null,t*3+1);return this.sc.add(r.root),e.gold&&(r.mat.u.uFx.value.z=1),e.stone&&(r.mat.u.uFx.value.y=1),e.crack&&r.mat.u.uCr.value.set(0,e.crack,0,t),{f:r,x:e.x,z:e.z,yaw:e.yaw??0,s:n.r/.5*(e.s??1),hop:e.hop??0,y:e.y??0}})}seen(e,t,n=2){let r=this.c.w+n;return Math.abs(e-this.c.x)<r&&Math.abs(t-this.c.z)<Math.max(r,r/this.cam.aspect*1.2)}near(e,t=6){let n=this.w,r=n.units[this.focus],i=n.units[e];return!!r&&!!i&&Math.hypot(r.x-i.x,r.z-i.z)<t}shake(e){this.reduced||(this.trauma=Math.min(1,this.trauma+e))}consume(e){let t=this.w;if(!t)return;let n=this.fx;for(let r of e)switch(r.k){case`phase`:r.phase===`ceremony`&&(this.stage.set(t.stage,!0,!0),n.clear(),this.setDay(1,!1,.35)),r.phase===`end`&&(this.endT=0,this.setDay(2,!1,.32));break;case`dash`:{let e=t.units[r.u];if(!this.seen(e.x,e.z))break;for(let t=0;t<4;t++)n.p(Q.puff,e.x,.12,e.z,{vx:-e.vx*.12+(Math.random()-.5)*1.5,vz:-e.vz*.12+(Math.random()-.5)*1.5,vy:.5,dur:.4,s0:.35,s1:.75,r:.95,gg:.86,b:.76,a:.4});r.u===this.focus&&n.g($.wave,e.x,e.z,{r0:.3,r1:1.2,dur:.28,a:.5});break}case`hit`:{let e=t.units[r.d],i=this.figs[r.d],a=r.a===this.focus||r.d===this.focus,o=Math.min(1,r.pow/15);if(i.flash=.35+.6*o,i.kick(-2-5*o),r.a>=0&&this.figs[r.a].kick(-2.5),!this.seen(r.x,r.z))break;n.burst(Q.spark,r.x,.5,r.z,4+o*9,3+5*o,{s0:.28+.2*o,dur:.32,r:1,gg:.86,b:.45,add:.8,drag:4},r.dx*2,r.dz*2),n.g($.burst,r.x,r.z,{r0:.35,r1:.9+o*1.1,dur:.2+.1*o,y:.05,r:1,g:.95,b:.75,a:.95,rot:Math.random()*6}),e.crack>30&&n.burst(Q.shard,e.x,.6,e.z,2+o*6,3+3*o,{s0:.13,s1:.1,dur:.75,g:14,r:.96,gg:.92,b:.86,drag:.8,floor:!0},r.dx*3,r.dz*3),r.pow>13&&(n.g($.wave,e.x,e.z,{r0:.4,r1:2.4,dur:.35,a:.7}),a||Math.random()<.4)&&n.word(r.pow>17?`ドカン`:`ドン`,r.x,1.3,r.z,{s:.75+.35*o,fill:r.crit?`#ffe14a`:`#fff6dc`,edge:`#8c1410`}),a&&(this.shake(.16+.34*o),this.punch=Math.max(this.punch,.25+.6*o));break}case`clash`:if(this.figs[r.a].flash=this.figs[r.b].flash=.6,!this.seen(r.x,r.z))break;n.burst(Q.spark,r.x,.55,r.z,12,6,{s0:.4,dur:.35,r:1,gg:.95,b:.7,add:.9,drag:4}),n.g($.wave,r.x,r.z,{r0:.3,r1:1.9,dur:.32}),(r.a===this.focus||r.b===this.focus)&&(n.word(`カツン`,r.x,1.4,r.z,{s:.7}),this.shake(.3));break;case`guard`:if(!this.seen(r.x,r.z))break;n.burst(Q.star,r.x,.6,r.z,r.kind===`omamori`?12:6,4.8,{s0:.26,dur:.5,r:r.kind===`omamori`?.92:1,gg:r.kind===`omamori`?.72:.85,b:r.kind===`omamori`?1:.35,drag:3}),n.g($.ring,t.units[r.d].x,t.units[r.d].z,{r0:.6,r1:r.kind===`omamori`?2.1:1.5,dur:.35,p:.07,r:r.kind===`omamori`?.88:1,g:r.kind===`omamori`?.66:.95,b:r.kind===`omamori`?1:.8}),n.word(r.kind===`omamori`?`身代わり`:r.kind===`counter`?`おかえし`:r.kind===`still`?`……`:`カキン`,r.x,1.45,r.z,r.kind===`omamori`?{s:.66,fill:`#ffe89a`,edge:`#4d1f8a`,font:`"Kaisei Tokumin",serif`}:{s:.6});break;case`ko`:{t.units[r.u];let e=r.by===this.focus||r.u===this.focus;this.seen(r.x,r.z,1)&&(n.word(t.phase===`battle`||t.phase===`stop`?`落選`:cn(r.rank),r.x,.9,r.z,{s:e?1.05:.72,dur:1.15,fill:`#ff4a36`,edge:`#fff4dc`,vy:1.3,font:`"Kaisei Tokumin",serif`,rot:-.14}),n.burst(Q.puff,r.x,-.2,r.z,6,2.4,{s0:.4,s1:1,dur:.6,r:.9,gg:.9,b:1,a:.5,drag:2})),e&&(this.shake(.45),this.punch=1);break}case`teeter`:{let e=t.units[r.u];this.seen(e.x,e.z)&&(r.u===this.focus||this.near(r.u,5))&&n.word(`おっとっと`,e.x,1.7,e.z,{s:r.u===this.focus?.66:.46,dur:.7,fill:`#fff`,edge:`#2a3a8c`,vy:.4});break}case`eat`:{let e=t.units[r.u];if(this.figs[r.u].kick(3),!this.seen(e.x,e.z))break;let i=r.u===this.focus||this.near(r.u,6),a=`"Kaisei Tokumin",serif`;if(r.kind===`mochi`){n.burst(Q.dot,e.x,.7,e.z,5,2.2,{s0:.22,dur:.5,r:1,gg:.78,b:.3,add:.9,vy:2.4});break}if(r.kind===`bag`)n.burst(Q.dot,e.x,.7,e.z,14,2.2,{s0:.22,dur:.5,r:1,gg:.78,b:.3,add:.9,vy:2.4}),n.g($.ring,e.x,e.z,{r0:.4,r1:1.7,dur:.45,r:1,g:.8,b:.3}),n.burst(Q.flake,e.x,.8,e.z,14,3.4,{s0:.16,dur:1.1,g:4,r:1,gg:.76,b:.28,drag:2}),i&&n.word(`福袋`,e.x,1.8,e.z,{s:.62,fill:`#ffe47a`,edge:`#9e1810`,font:a,rot:0});else if(r.kind===`omamori`)n.g($.ring,e.x,e.z,{r0:.4,r1:1.7,dur:.45,r:.85,g:.62,b:1}),n.burst(Q.star,e.x,.75,e.z,10,2.8,{s0:.24,dur:.65,r:.9,gg:.72,b:1,add:.7,vy:2}),i&&n.word(`お守り`,e.x,1.8,e.z,{s:.6,fill:`#f3d8ff`,edge:`#4d1f8a`,font:a,rot:0});else if(r.kind===`omiki`)n.g($.ring,e.x,e.z,{r0:.4,r1:1.6,dur:.4,r:1,g:.42,b:.25}),n.burst(Q.dot,e.x,.7,e.z,12,2.8,{s0:.24,dur:.6,r:1,gg:.45,b:.2,add:.85,vy:2.6}),i&&n.word(`お神酒`,e.x,1.8,e.z,{s:.6,fill:`#ffd8a8`,edge:`#9c1c14`,font:a,rot:0});else if(r.kind===`koma`)n.g($.wave,e.x,e.z,{r0:.4,r1:1.9,dur:.35,r:1,g:.82,b:.35}),n.burst(Q.spark,e.x,.6,e.z,10,4.2,{s0:.26,dur:.45,r:1,gg:.78,b:.3,add:.8}),i&&n.word(`独楽`,e.x,1.8,e.z,{s:.62,fill:`#ffe68a`,edge:`#8c2808`,font:a,rot:0});else if(r.kind===`soba`)n.g($.ring,e.x,e.z,{r0:.4,r1:1.6,dur:.4,r:.35,g:.95,b:.82}),n.burst(Q.dot,e.x,.7,e.z,10,2.6,{s0:.22,dur:.55,r:.4,gg:1,b:.85,add:.8,vy:2.3}),i&&n.word(`年越しそば`,e.x,1.8,e.z,{s:.54,fill:`#c8fff0`,edge:`#145a46`,font:a,rot:0});else if(r.kind===`omikuji`){let t=r.luck??`suekichi`;t===`daikichi`?(n.g($.ring,e.x,e.z,{r0:.4,r1:2.2,dur:.5,r:1,g:.84,b:.25}),n.burst(Q.flake,e.x,.9,e.z,18,4,{s0:.18,dur:1.2,g:4,r:1,gg:.82,b:.25,drag:2}),i&&n.word(`大吉`,e.x,1.95,e.z,{s:.9,dur:1.1,fill:`#ffe45a`,edge:`#9c120c`,font:a,rot:0})):t===`chukichi`?(n.burst(Q.dot,e.x,.75,e.z,12,2.6,{s0:.24,dur:.6,r:1,gg:.78,b:.3,add:.85,vy:2.4}),i&&n.word(`中吉`,e.x,1.85,e.z,{s:.72,dur:.95,fill:`#ffe89c`,edge:`#9c2c10`,font:a,rot:0})):t===`suekichi`?(n.burst(Q.dot,e.x,.75,e.z,8,2.2,{s0:.2,dur:.5,r:.65,gg:.95,b:.55,add:.7,vy:2.1}),i&&n.word(`末吉`,e.x,1.8,e.z,{s:.64,dur:.9,fill:`#e6ffd6`,edge:`#245c2a`,font:a,rot:0})):(n.burst(Q.puff,e.x,.7,e.z,10,2.4,{s0:.35,s1:.85,dur:.7,r:.45,gg:.32,b:.62,a:.7}),i&&n.word(`凶`,e.x,1.9,e.z,{s:.85,dur:1.05,fill:`#d6c2ff`,edge:`#2a124a`,font:a,rot:-.08}))}break}case`drop`:break;case`sp`:{let e=t.units[r.u];r.kind!==`hang`&&this.seen(e.x,e.z,0)&&(r.u===this.focus||this.near(r.u,5.5))&&n.word(e.a.spName,e.x,1.95,e.z,{s:r.u===this.focus?.56:.42,dur:1,fill:`#ffe9a8`,edge:`#5a1410`,vy:.35,font:`"Kaisei Tokumin",serif`,rot:0}),this.figs[r.u].kick(2);break}case`boom`:this.boom(r.u,r.x,r.z,r.r,r.kind);break;case`cone`:this.cone(r);break;case`state`:{let e=t.units[r.u];r.st===`calm`&&this.seen(e.x,e.z)&&n.word(`まあいいか`,e.x,1.6,e.z,{s:.42,dur:.8,fill:`#fffbe6`,edge:`#7a5a1a`});break}case`land`:{let e=t.units[r.u];this.seen(e.x,e.z)&&n.burst(Q.puff,e.x,.1,e.z,5,2,{s0:.3,s1:.7,dur:.4,a:.5,r:.95,gg:.88,b:.8,vy:.4});break}case`save`:{let e=t.units[r.u];n.word(`セーフ`,e.safeX,1.4,e.safeZ,{s:.75,fill:`#c9ffd2`,edge:`#12502a`});break}case`pop`:n.burst(Q.puff,r.x,.5,r.z,8,1.8,{s0:.5,s1:1.1,dur:.6,a:.8}),n.burst(Q.leaf,r.x,.8,r.z,3,1.6,{s0:.26,s1:.22,dur:1.2,g:1.5,r:.35,gg:.7,b:.25});break;case`gauge`:{let e=t.units[r.u];n.g($.ring,e.x,e.z,{r0:1.6,r1:.5,dur:.4,p:.05,r:1,g:.8,b:.3});break}case`bell`:for(let e of[0,1,2])n.g($.ring,t.stage.cx,t.stage.cz,{r0:.5,r1:11+e*3,dur:1.1+e*.25,p:.005,r:1,g:.78,b:.36,a:.4-e*.1});this.shake(.2);break;case`fallTiles`:for(let e of r.tiles){let r=t.stage.tiles[e];this.seen(r.x,r.z)&&n.p(Q.puff,r.x,.05,r.z,{dur:.7,s0:.7,s1:1.7,vy:.5,r:.55,gg:.42,b:.42,a:.5})}r.tiles.some(e=>this.seen(t.stage.tiles[e].x,t.stage.tiles[e].z,0))&&this.shake(.12)}}boom(e,t,n,r,i){let a=this.fx,o=this.w;if(!this.seen(t,n,4))return;let s=e===this.focus?1:.6,c=(e=1,i=.94,o=.8,s=.85)=>a.g($.wave,t,n,{r0:r*.25,r1:r*1.08,dur:.36,r:e,g:i,b:o,a:s}),l=(e,r,i=[.92,.82,.74])=>{for(let o=0;o<e*a.rate;o++){let s=o/e*l6;a.p(Q.puff,t+Math.cos(s)*.5,.15,n+Math.sin(s)*.5,{vx:Math.cos(s)*r,vz:Math.sin(s)*r,vy:.7,drag:4,dur:.55,s0:.45,s1:1.1,r:i[0],gg:i[1],b:i[2],a:.55})}};switch(i){case`quake`:c(1,.8,.5,1),a.g($.burst,t,n,{r0:1,r1:r,dur:.4,r:.12,g:.03,b:.02,a:.8}),l(16,7),a.word(`ドスン`,t,1.6,n,{s:1,edge:`#6a2a10`}),this.shake(.55*s);for(let e of o.stage.tiles)Math.hypot(e.x-t,e.z-n)<r&&(this.stage.dip[e.i]=1);break;case`drum`:c(1,.55,.3),a.word(`ドン`,t+(Math.random()-.5)*1.4,1.5,n,{s:.7,dur:.4,edge:`#6a2a10`}),this.shake(.16*s);break;case`spin`:c(.85,.95,1,.8);for(let e=0;e<8;e++){let i=e/8*l6;a.p(Q.wind,t+Math.cos(i)*r*.7,.5,n+Math.sin(i)*r*.7,{vx:-Math.sin(i)*7,vz:Math.cos(i)*7,rot:this.ang(-Math.sin(i),Math.cos(i)),dur:.25,s0:.9,s1:.6,a:.7})}break;case`sleep`:c(.75,.7,1),a.g($.area,t,n,{r0:r,r1:r,dur:.9,r:.6,g:.55,b:1,a:.7});for(let e=0;e<7;e++){let e=Math.random()*l6,i=Math.random()*r;a.p(Q.zzz,t+Math.cos(e)*i,.6,n+Math.sin(e)*i,{vy:1.1,dur:1.2,s0:.3,s1:.55,rot:.2,r:.85,gg:.85,b:1,drag:.5})}break;case`slime`:l(8,4,[.42,.3,.17]),a.burst(Q.drop,t,.4,n,14,5,{s0:.3,dur:.6,g:13,r:.4,gg:.27,b:.14,floor:!0});break;case`statue`:c(.8,.8,.8),a.burst(Q.shard,t,.6,n,14,6,{s0:.26,s1:.2,dur:.8,g:15,r:.5,gg:.5,b:.5,floor:!0}),l(8,4,[.7,.7,.7]),this.shake(.25*s);break;case`dig`:c(1,.8,.5),a.burst(Q.flake,t,.3,n,16,6,{s0:.26,s1:.18,dur:.8,g:15,r:.42,gg:.26,b:.14,floor:!0}),l(8,4,[.6,.45,.32]),this.shake(.25*s);break;case`puff`:c(),a.word(`ぷくーっ`,t,2,n,{s:.7});break;case`tentacle`:c(1,.5,.4,1),a.burst(Q.drop,t,.6,n,12,6,{s0:.26,dur:.55,g:12,r:.16,gg:.1,b:.2,floor:!0}),this.shake(.3*s);break;case`decoy`:l(8,2.4,[1,1,1]),a.burst(Q.leaf,t,.8,n,6,2.6,{s0:.28,s1:.24,dur:1.2,g:2,r:.35,gg:.72,b:.25}),a.word(`どろん`,t,1.6,n,{s:.6});break;case`hanabi`:c(1,.8,.32,1),a.g($.burst,t,n,{r0:.8,r1:r,dur:.42,r:1,g:.88,b:.42,a:.92});for(let[e,r,i]of[[1,.82,.26],[1,.32,.28],[.35,.92,1],[1,.55,.85]])a.burst(Q.star,t,.75,n,8,6.5,{s0:.32,dur:.95,g:6.5,r:e,gg:r,b:i,add:.85,drag:1.8});a.word(`ドーン`,t,1.85,n,{s:1.05,fill:`#ffe45a`,edge:`#9c120c`}),this.shake(.55*s);for(let e of o.stage.tiles)Math.hypot(e.x-t,e.z-n)<r&&(this.stage.dip[e.i]=1);break;default:c(),l(10,5),this.shake(.2*s)}}cone(e){let t=this.fx,n=Math.atan2(e.dx,e.dz);if(!this.seen(e.x,e.z,4))return;let r=e.u===this.focus,i=(r,i,a=.4)=>t.g($.cone,e.x,e.z,{r0:e.r*.55,r1:e.r*1.05,dur:a,rot:n,p:r,r:i[0],g:i[1],b:i[2],a:.85});switch(e.kind){case`roar`:i(e.r<5?1.26:.98,[1,.72,.3],.5);for(let r=0;r<12;r++){let r=n+(Math.random()-.5)*1.9,i=9+Math.random()*6;t.p(Q.wind,e.x+Math.sin(r)*.7,.4+Math.random()*.6,e.z+Math.cos(r)*.7,{vx:Math.sin(r)*i,vz:Math.cos(r)*i,rot:this.ang(Math.sin(r),Math.cos(r)),dur:.4,s0:.5,s1:1.2,a:.75,r:1,gg:.92,b:.7})}t.word(`ガオーッ`,e.x+e.dx*1.6,1.7,e.z+e.dz*1.6,{s:1,fill:`#ffe14a`,edge:`#8c1410`}),this.shake(r?.4:.22);break;case`stare`:i(1.32,[.75,1,.35],.6),t.word(`ギロッ`,e.x,1.7,e.z,{s:.7,fill:`#e6ff8a`,edge:`#1c4a18`});break;case`kick`:i(1.37,[1,.85,.5],.25),t.word(`パカッ`,e.x+e.dx,1.4,e.z+e.dz,{s:.7});break;case`clap`:i(1.37,[1,.95,.8],.25),t.burst(Q.star,e.x+e.dx*.9,.8,e.z+e.dz*.9,12,6,{s0:.34,dur:.5,r:1,gg:.88,b:.35,drag:3}),t.word(`パンッ`,e.x+e.dx,1.6,e.z+e.dz,{s:.95,fill:`#ffe14a`,edge:`#8c1410`}),this.shake(.2);break;case`bow`:i(1.47,[1,.8,.85],.5),t.word(`ぺこり`,e.x,1.7,e.z,{s:.7});break;case`tongue`:this.tongues.push({u:e.u,dx:e.dx,dz:e.dz,r:e.r,t:0});break;default:i(1,[1,1,1])}}tongues=[];ang(e,t){let n=this.c.pitch,r=this.c.yaw,i=e*Math.cos(r)-t*Math.sin(r),a=e*Math.sin(r)+t*Math.cos(r);return Math.atan2(-a*Math.sin(n),i)}render(e,t){this.time+=e;let n=this.w,r=this.time,i=this.fx;if(this.day!==this.dayTo){let t=this.daySpeed*e;this.day=this.day<this.dayTo?Math.min(this.dayTo,this.day+t):Math.max(this.dayTo,this.day-t),this.light()}if(n){n.phase===`end`&&this.lastEnd<0&&(this.lastEnd=n.units.findIndex(e=>e.alive));for(let i of n.units){let a=this.figs[i.i];if(i.st===`out`)a.root.visible=!1;else{if(n.phase===`end`&&i.alive&&(i.face+=Math.atan2(Math.sin(-i.face),Math.cos(-i.face))*Math.min(1,e*5)),a.update(i,t,e,r,i.i===this.focus),n.phase===`ceremony`&&this.arrive(a,i,n.pt),a.landed){a.landed=!1;let e=n.stage.at(i.x,i.z);e&&(this.stage.dip[e.i]=Math.max(this.stage.dip[e.i],.35*i.m))}a.root.visible&&this.unitFx(i,a,e,n)}}if(n.phase===`end`)this.items.hide();else{this.items.update(n,r);for(let t of n.mochi)t.kind===`hanabi`&&t.y<1&&this.seen(t.x,t.z)&&Math.random()<e*11&&i.p(Q.spark,t.x+.08,t.y+.85,t.z,{vx:(Math.random()-.5)*1.4,vz:(Math.random()-.5)*1.4,vy:1.8,g:6,dur:.28,s0:.19,r:1,gg:.72,b:.22,add:.9})}this.areas(n,e),this.fakes(n,r),n.phase===`end`&&this.party(e,n)}for(let t of this.props)t.hop&&(t.hop+=e*9),t.f.pose(t.x,t.y,t.z,t.yaw,t.s,r,t.hop),i.mark($.blob,t.x,t.z,.62*t.s,0,0,.05,.01,.01,.45,t.y+.022);this.stage.update(e,r),this.camera(e),i.update(e,r),this.sky.update(e,r,this.H*this.dpr),this.odd=!this.odd,this.r.shadowMap.autoUpdate=!(this.half&&n&&this.odd),this.r.render(this.sc,this.cam)}arrive(e,t,n){let r=this.w.seats.indexOf(t.i),i=.75+r*.115,a=Math.min(1,Math.max(0,(n-i)/.34));e.root.visible=a>0;let o=(1-a)*(1-a)*9;e.root.position.y+=o,a>=1&&!this.placed.has(t.i)&&(this.placed.add(t.i),e.kick(-6),this.fx.burst(Q.puff,t.x,.1,t.z,6,2.6,{s0:.3,s1:.8,dur:.45,a:.6}),this.fx.g($.ring,t.x,t.z,{r0:.5,r1:1.4,dur:.5,r:1,g:.8,b:.35}),this.shake(.07),this.onSeat?.(r)),n>2.7&&n<3.2&&e.pk>.05&&Math.random()<.3&&this.fx.p(Q.dot,t.x+(Math.random()-.5)*.7,.3+Math.random()*.9,t.z+(Math.random()-.5)*.7,{vy:1,dur:.5,s0:.2,r:1,gg:.75,b:.3,add:.9})}alarm=!1;onAlarm=null;placed=new Set;onSeat=null;unitFx(e,t,n,r){let i=this.fx,a=t.root.position.x,o=t.root.position.z,s=t.root.position.y,c=this.time;if(!e.alive||!this.seen(a,o))return;let l=Math.max(0,s);if(r.stage.ok(a,o)&&i.mark($.blob,a,o,e.r*(1.25+l*.25),0,0,.05,.01,.015,.5/(1+l*.9)),r.phase!==`battle`&&r.phase!==`final`&&r.phase!==`ready`)return;let u=t.top*(e.r/.5)+s,d=this.focus>=0?r.units[this.focus]:null;if(e.i===this.focus&&e.alive){let t=e.meter>=1,n=t?1:.8;i.mark($.me,a,o,e.r+.42,e.face,e.meter,+n,(t?.86:.8)*n,(t?.38:.62)*n,.95,.03);let s=!r.auto&&r.stage.at(e.x,e.z)?.s===1&&e.st!==`hit`;if(s&&!this.alarm&&(i.word(`あぶない`,a,u+.5,o,{s:.62,dur:.9,fill:`#fff`,edge:`#c22a10`,rot:0}),this.onAlarm?.()),this.alarm=s,s){let[t,n]=r.stage.inward(e.x,e.z),s=Math.atan2(t,n);for(let r=0;r<3;r++){let l=.35+.65*Math.max(0,Math.sin(c*11-r*1.1));i.mark($.arrow,a+t*(e.r+.75+r*.5),o+n*(e.r+.75+r*.5),.6,s,0,1.7*l,1.6*l,1.1*l,l,.036)}}else this.aim&&i.mark($.arrow,a+this.aim[0]*(e.r+.75),o+this.aim[1]*(e.r+.75),.62,Math.atan2(this.aim[0],this.aim[1]),0,1,.88,.45,t?.95:.5,.035)}else if(d?.alive&&!r.auto&&d.st===`run`&&Math.hypot(e.x-d.x,e.z-d.z)<4.9){let t=e.x-d.x,n=e.z-d.z,s=Math.hypot(t,n)||1;if(!e.ghost&&r.lethal(d,e,t/s,n/s)){let t=.8+.2*Math.sin(c*12);i.mark($.lethal,a,o,e.r+.5,c*1.5,0,1.5*t,.95*t,.25*t,.95,.032)}}if(e.aim>0){let t=e.brain?.target===this.focus&&this.focus>=0,n=Math.sin(e.face),r=Math.cos(e.face);i.mark($.arrow,a+n*(e.r+.62),o+r*(e.r+.62),.42+.3*e.aim,e.face,0,1.6,t?.32:.62,t?.12:.24,(t?1:.55)*e.aim,.034),t&&i.now(Q.bang,a,u+.32,o,.5*Math.min(1,e.aim*5),0,1,.3,.12,1)}if(e.st===`stun`)for(let e=0;e<3;e++){let t=c*5+e/3*l6;i.now(Q.star,a+Math.cos(t)*.42,u+.12+Math.sin(t*2)*.04,o+Math.sin(t)*.42,.24,t,1,.85,.3,1)}else e.st===`sleep`?Math.random()<n*2.6&&i.p(Q.zzz,a+.25,u,o,{vx:.35,vy:.75,dur:1.1,s0:.16,s1:.42,rot:.15,r:.82,gg:.86,b:1,drag:.4}):e.st===`teeter`?Math.random()<n*16&&i.p(Q.drop,a+(Math.random()-.5)*.5,u,o,{vx:(Math.random()-.5)*2.6,vy:2.2,g:9,dur:.45,s0:.17,s1:.13,rot:0,r:.75,gg:.92,b:1}):e.st===`dash`?Math.random()<n*50&&i.p(Q.wind,a,.35+Math.random()*.5,o,{rot:this.ang(e.vx,e.vz),dur:.22,s0:.8,s1:.5,a:.5}):e.st===`run`&&Math.hypot(e.vx,e.vz)>3.2&&Math.random()<n*3.5&&i.p(Q.puff,a,.08,o,{vy:.3,dur:.35,s0:.2,s1:.45,r:.95,gg:.82,b:.72,a:.32});if(e.power>0&&Math.random()<n*14&&i.p(Q.dot,a+(Math.random()-.5)*e.r*2,.3,o+(Math.random()-.5)*e.r*2,{vy:2.4,dur:.5,s0:.24,r:1,gg:.35,b:.1,add:.9}),e.shield>0&&(i.mark($.ring,a,o,e.r+.34,c*2,.055,.92,.68,1,.85,.032),Math.random()<n*6&&i.p(Q.star,a+(Math.random()-.5)*e.r*1.8,.5+Math.random()*.6,o+(Math.random()-.5)*e.r*1.8,{vy:.9,dur:.45,s0:.18,r:.92,gg:.74,b:1,add:.85})),e.koma>0&&e.st===`run`&&(i.mark($.wave,a,o,e.r+.46,c*14,0,1,.82,.35,.7,.034),Math.random()<n*22)){let t=Math.random()*l6;i.p(Q.wind,a+Math.cos(t)*(e.r+.25),.35,o+Math.sin(t)*(e.r+.25),{vx:-Math.sin(t)*4,vz:Math.cos(t)*4,rot:this.ang(-Math.sin(t),Math.cos(t)),dur:.22,s0:.65,s1:.45,a:.65,r:1,gg:.88,b:.5})}e.haste>0&&e.st===`run`&&Math.hypot(e.vx,e.vz)>2.5&&Math.random()<n*16&&i.p(Q.wind,a,.35+Math.random()*.4,o,{rot:this.ang(e.vx,e.vz),dur:.24,s0:.72,s1:.42,a:.6,r:.45,gg:1,b:.88}),e.crack>62&&e.st!==`hit`&&Math.random()<n*3&&i.p(Q.dot,a+(Math.random()-.5)*e.r*1.6,.3+Math.random()*.8,o+(Math.random()-.5)*e.r,{vy:.7,dur:.6,s0:.12,r:1,gg:.5,b:.15,add:.9});let f=e.sp;if(f){if(f.kind===`wind`){for(let e=0;e<2;e++){if(Math.random()>n*55)continue;let e=Math.random()*2-1,t=Math.random()*3;i.p(Q.wind,a+f.dx*t-f.dz*e*1.4,.3+Math.random()*.9,o+f.dz*t+f.dx*e*1.4,{vx:f.dx*15,vz:f.dz*15,drag:.6,rot:this.ang(f.dx,f.dz),dur:.42,s0:1.3,s1:1,a:.6,r:.9,gg:1,b:.98})}Math.random()<n*12&&i.p(Q.petal,a,.8,o,{vx:f.dx*12+(Math.random()-.5)*3,vz:f.dz*12+(Math.random()-.5)*3,vy:.6,vr:9,drag:.5,dur:.7,s0:.2,s1:.16,r:1,gg:.6,b:.68})}else f.kind===`dig`?(i.mark($.dig,a,o,.55,0,0,.24,.13,.07,.95,.04),Math.random()<n*32&&i.p(Q.flake,a+(Math.random()-.5)*.6,.1,o+(Math.random()-.5)*.6,{vx:(Math.random()-.5)*2,vz:(Math.random()-.5)*2,vy:2.6,g:12,dur:.45,s0:.2,s1:.14,r:.4,gg:.25,b:.13})):f.kind===`boar`||f.kind===`ram`?Math.random()<n*34&&i.p(Q.puff,a-f.dx*.5,.15,o-f.dz*.5,{vy:.8,dur:.5,s0:.4,s1:1,r:.95,gg:.84,b:.74,a:.55}):f.kind===`belly`&&Math.random()<n*30?i.p(Q.snow,a,.25,o,{vx:(Math.random()-.5)*2,vz:(Math.random()-.5)*2,vy:1.5,g:5,dur:.6,s0:.2,s1:.1,r:.85,gg:.95,b:1}):f.kind===`treasure`&&Math.random()<n*30?i.p(Q.flake,a,.15,o,{vx:(Math.random()-.5)*3,vz:(Math.random()-.5)*3,vy:3.2,g:12,dur:.5,s0:.2,s1:.14,r:.45,gg:.3,b:.16}):f.kind===`fly`&&Math.random()<n*12?i.p(Q.leaf,a,s,o,{vx:(Math.random()-.5)*2,vz:(Math.random()-.5)*2,vy:.4,g:1.4,vr:3,dur:1,s0:.2,s1:.18,r:.98,gg:.95,b:.88}):f.kind===`still`?i.mark($.area,a,o,3,0,0,.35,.5,1,.45,.028):f.kind===`tentacle`&&f.t<.42?i.mark($.area,a,o,3.7*(1-f.t*1.2),0,0,1,.42,.35,.6,.028):f.kind===`hug`&&f.n===1&&Math.random()<n*5&&i.p(Q.note,a,u,o,{vy:1,dur:.7,s0:.24,r:1,gg:.7,b:.8,rot:0})}}areas(e,t){let n=this.fx;for(let r of e.clouds){if(!this.seen(r.x,r.z,3))continue;let e=r.r*Math.min(1,.4+r.t*1.5),i=Math.min(1,(r.dur-r.t)*1.5);if(r.kind===`gas`){n.mark($.area,r.x,r.z,e,0,0,.72,.75,.15,.55*i);for(let a=0;a<2;a++)if(Math.random()<t*14*n.rate){let t=Math.random()*l6,a=Math.random()*e;n.p(Q.puff,r.x+Math.cos(t)*a,.3,r.z+Math.sin(t)*a,{vy:.45,dur:1,s0:.8,s1:1.6,vr:.6,r:.78,gg:.78,b:.25,a:.32*i})}}else if(n.mark($.area,r.x,r.z,e,0,0,1,.82,.45,.6*i),Math.random()<t*22*n.rate){let t=Math.random()*l6,a=Math.random()*e;n.p(Q.puff,r.x+Math.cos(t)*a,.2,r.z+Math.sin(t)*a,{vy:1,dur:1.1,s0:.4,s1:1.1,r:1,gg:.98,b:.94,a:.34*i})}}this.tongues=this.tongues.filter(r=>{r.t+=t;let i=e.units[r.u];if(r.t>.26||!i.alive)return!1;let a=r.r*Math.sin(Math.min(1,r.t/.26)*Math.PI);for(let e=.4;e<a;e+=.13)n.now(Q.snow,i.x+r.dx*e,.62,i.z+r.dz*e,.27,0,1,.35,.42,1);return n.now(Q.snow,i.x+r.dx*a,.62,i.z+r.dz*a,.5,0,1,.4,.48,1),!0})}fakes(e,t){let n=new Set;for(let r of e.decoys){n.add(r.id);let e=this.decoys.get(r.id);e||(e=new y4(this.models.get(r.a.id),r.a,null,r.id),this.sc.add(e.root),this.decoys.set(r.id,e)),e.pose(r.x,0,r.z,Math.atan2(r.dx,r.dz),r.a.r/.5,t,t*13+r.id),this.fx.mark($.blob,r.x,r.z,.6,0,0,.05,.01,.015,.5)}for(let[e,t]of this.decoys)n.has(e)||(t.dispose(),this.decoys.delete(e))}party(e,t){this.endT+=e;let n=t.units[this.lastEnd];if(!n)return;let r=[[1,.78,.3],[.95,.25,.15],[1,.97,.9],[1,.72,.78]];for(let t=0;t<2;t++)if(Math.random()<e*24*this.fx.rate){let e=r[Math.floor(Math.random()*4)],i=Math.random()*l6,a=Math.random()*4;this.fx.p(t?Q.flake:Q.petal,n.x+Math.cos(i)*a,4.6,n.z+Math.sin(i)*a-.5,{vx:.4,vy:-.5,g:.5,drag:.9,dur:3.4,s0:.19,s1:.17,vr:3,r:e[0],gg:e[1],b:e[2]})}let i=this.figs[n.i];Math.random()<e*1.6&&i.kick(6)}snap(e,t,n){let{mode:r,shift:i}=this,a=document.createElement(`canvas`);a.width=e,a.height=t;try{this.setDay(2,!0),this.setProps(n,!0,!0),this.mode=`card`,this.shift=[0,-.02],this.W=e,this.H=t,this.r.setPixelRatio(1),this.r.setSize(e,t,!1),this.cam.aspect=e/t,this.cut(),this.render(1/60,1),this.render(1/60,1),a.getContext(`2d`).drawImage(this.r.domElement,0,0,e,t)}finally{this.mode=r,this.shift=i,this.resize()}return a}want(){let e=this.w,t=this.cam.aspect<1,n=t?4.7:8.6,r=.4;switch(this.mode){case`title`:return{x:0,y:1.05,z:0,w:t?3.3:5.4,pitch:.19+Math.sin(this.time*.13)*.015,yaw:Math.sin(this.time*.11)*.1};case`select`:return{x:0,y:.72,z:0,w:t?1.42:3.4,pitch:.17,yaw:0};case`ceremony`:return{x:0,y:0,z:.2,w:t?6.7:12,pitch:1.16,yaw:0};case`group`:return{x:0,y:1.72,z:.4,w:t?3.75:this.fit,pitch:.12,yaw:Math.sin(this.time*.16)*.09};case`card`:return{x:0,y:1.66,z:.4,w:3.85,pitch:.11,yaw:0};case`end`:{let n=e?.units[this.lastEnd];return{x:n?.x??0,y:1,z:n?.z??0,w:t?1.75:3.7,pitch:.1+.03*Math.sin(this.time*.4),yaw:Math.sin(this.time*.25)*.1}}case`watch`:{let t=0,i=0,a=0;if(e)for(let n of e.units)n.alive&&(t+=n.x,i+=n.z,a++);return{x:a?t/a:0,y:r,z:a?i/a:0,w:n*(a>14?1.7:1.3),pitch:.98,yaw:0}}default:{let i=e&&this.focus>=0?e.units[this.focus]:null;if(!i)return{x:0,y:r,z:0,w:n*1.3,pitch:.96,yaw:0};let a=i.alive;return a&&(this.vx=c6(this.vx,i.vx,.05),this.vz=c6(this.vz,i.vz,.05)),{x:(a?i.x:i.safeX)+this.vx*.13,y:r,z:(a?i.z:i.safeZ)+this.vz*.13+(t?.5:.2),w:n,pitch:.94,yaw:0}}}}cut(){this.c=this.want(),this.vx=this.vz=0,this.sh=[...this.shift]}camera(e){let t=this.want(),n=this.c,r=1-Math.exp(-e*(this.mode===`battle`?7.5:this.mode===`watch`?1.6:3));n.x=c6(n.x,t.x,r),n.y=c6(n.y,t.y,r),n.z=c6(n.z,t.z,r);let i=1-Math.exp(-e*2.6);n.w=c6(n.w,t.w,i),n.pitch=c6(n.pitch,t.pitch,i),n.yaw=c6(n.yaw,t.yaw,i);for(let e of[0,1])this.sh[e]=c6(this.sh[e],this.shift[e],i);this.trauma=Math.max(0,this.trauma-e*1.9),this.punch=Math.max(0,this.punch-e*3.2);let a=this.cam.aspect<1,o=a?46:33,s=this.cam;s.fov=o-this.punch*1.6;let c=Math.tan(o/2*Math.PI/180)*s.aspect,l=n.w/c,u=this.trauma*this.trauma,d=this.time,f=u*.32*Math.sin(d*61),p=u*.32*Math.sin(d*53+2);s.position.set(n.x+Math.sin(n.yaw)*Math.cos(n.pitch)*l+f,n.y+Math.sin(n.pitch)*l+p,n.z+Math.cos(n.yaw)*Math.cos(n.pitch)*l),s.lookAt(this.look.set(n.x+f*.6,n.y+p*.6,n.z)),s.rotateZ(u*.02*Math.sin(d*47)),this.sh[0]||this.sh[1]?s.setViewOffset(this.W,this.H,this.sh[0]*this.W,this.sh[1]*this.H,this.W,this.H):s.view?.enabled&&s.clearViewOffset(),s.updateProjectionMatrix();let m=Math.min(13,Math.max(3.5,n.w+2.5)),h=this.key.shadow.camera;this.key.target.position.set(n.x,0,n.z),this.key.position.set(n.x-5.5,12,n.z+(this.mode===`battle`||this.mode===`watch`||this.mode===`ceremony`?4.5:8)),h.left=-m,h.right=m,h.top=m*(a?1.25:1),h.bottom=-m*(a?1.25:1),h.near=1,h.far=32,h.updateProjectionMatrix()}look=new K;proj=new K;project(e,t,n){if(this.proj.set(e,t,n).project(this.cam),this.proj.z<-1||this.proj.z>1)return null;let r=(this.proj.x*.5+.5)*this.W,i=(-this.proj.y*.5+.5)*this.H;return r<-40||r>this.W+40||i<-30||i>this.H+30?null:[r,i]}tune(e){this.auto&&(e>23?(this.slow++,this.fast=0):e<17.5&&(this.fast++,this.slow=Math.max(0,this.slow-1)),this.slow>45&&this.dpr<=.85&&(this.half=!0,this.slow=0),this.slow>45&&this.dpr>.85&&(this.dpr=Math.max(.8,this.dpr*.82),this.fx.rate=Math.max(.4,this.fx.rate*.75),this.slow=0,this.dpr<1.2&&(this.key.shadow.mapSize.set(1024,1024),this.key.shadow.map?.dispose(),this.key.shadow.map=null),this.resize()))}},f6=e=>D[e].r/.5,p6=e=>Math.max(.9,Math.min(1.12,f6(e))),m6=(e,t)=>{let n=new Set([...e].sort((e,n)=>t(n)*p6(n)-t(e)*p6(e)).slice(0,6)),r=(e,t,n,r)=>e.map((e,i)=>{let a=t+i*n;return{id:e,x:a,z:r-a*a*.03,yaw:a*.07,s:p6(e)/f6(e)}});return[...r(e.filter(e=>n.has(e)),-2.29,1.015,.1),...r(e.filter(e=>!n.has(e)),-2.53,.92,1.35)]},h6=(e,t)=>{let n=e=>[...e].sort((e,n)=>t(e)*p6(e)-t(n)*p6(n)),r=(e,t,n)=>e.map((e,r)=>({id:e,x:t[r],y:u6[n].y,z:u6[n].z,yaw:t[r]*.05,s:p6(e)/f6(e)}));return[{id:e[0],x:0,y:u6[2].y,z:u6[2].z,yaw:0,s:Math.min(1.3,2.05/t(e[0]))/f6(e[0])},...r(n(e.slice(1,5)),[-.51,.51,-1.53,1.53],1),...r(n(e.slice(5,12)),[0,-.98,.98,-1.96,1.96,-2.94,2.94],0)]},g6=class{s=St();view;snd=new S;inp;dev;w=null;hud=null;scene=`title`;ui=document.getElementById(`ui`);slots=new Map;timers=[];last=0;acc=0;freeze=0;slowT=0;slowK=1;speed=1;paused=!1;live=!1;dirty=!0;me=`neko`;koed=[];rank=0;fin=null;bufD=0;bufS=0;dir=[0,0];rush=!1;lesson=null;now=new Date;net=null;lobbyUi=null;mp=null;constructor(e,t){this.dev=t,this.view=new d6(document.getElementById(`game`),e),this.inp=new ut(document.getElementById(`pad`)),this.snd.setMute(this.s.mute),this.view.reduced=!this.s.shake||matchMedia(`(prefers-reduced-motion: reduce)`).matches,this.view.onSeat=e=>this.snd.play(`don`,{rate:.82+e*.035,gap:0}),this.view.onAlarm=()=>{this.snd.play(`shake`,{v:1.6,gap:.4}),this.snd.play(`ka`,{rate:1.3}),this.snd.play(`ka`,{rate:1.3,at:.14}),this.buzz(30)},yn.fn=e=>this.snd.play(e===`go`?`go`:`tap`);for(let e of[`pointerdown`,`pointerup`,`click`,`keydown`])document.addEventListener(e,()=>this.snd.unlock(),!0);document.getElementById(`pad`).addEventListener(`pointerdown`,()=>this.skip()),addEventListener(`keydown`,e=>this.key(e)),addEventListener(`resize`,()=>{this.view.resize(),this.spot&&(this.view.shift=this.spot(this.wide())),this.dirty=!0}),document.addEventListener(`visibilitychange`,()=>{document.hidden&&this.live&&!this.mp&&this.w?.player?.alive&&!this.dev.auto&&this.pause()}),this.view.r.domElement.addEventListener(`webglcontextlost`,e=>{e.preventDefault(),this.paused=!0,this.put(`over`,B(`div`,`s over`,B(`div`,`menu kami`,B(`h2`,``,`画面が止まりました`),B(`p`,`help`,`端末の都合で、3Dの表示が止まりました。よみこみ直すと続けられます。`),V(`cta sm`,`よみこみ直す`,()=>location.reload()))))}),requestAnimationFrame(e=>{this.last=e,this.frame(e)})}put(e,t){let n=this.slots.get(e);n&&(n.classList.add(`bye`),setTimeout(()=>n.remove(),230),this.slots.delete(e)),t&&(this.slots.set(e,t),this.ui.append(t))}enter(e){this.scene=e,this.timers=[];for(let e of[`main`,`big`,`panel`,`over`,`skip`,`tags`])this.put(e,null);if(this.hud){let e=this.hud.el;e.classList.add(`bye`),setTimeout(()=>e.remove(),230),this.hud=null}this.inp.on=!1,this.inp.reset(),this.live=!1,this.paused=!1,this.speed=1,this.freeze=this.slowT=0,this.view.aim=null,this.rush=!1,this.dirty=!0,e!==`lobby`&&(this.lobbyUi=null)}after(e,t,n=!1){this.timers.push({t:e,f:t,skip:n})}skip(){this.jump(0)}jump(e){let t=this.timers.filter(e=>e.skip).sort((e,t)=>e.t-t.t),n=t.at(e)?.t;if(n)for(let e of t)e.t-=n}big(...e){this.put(`big`,B(`div`,`big`,B(`div`,`mid`,...e)))}say(e,t){return B(`div`,`say kami`,B(`small`,``,e),t)}slow(e,t){this.slowK=e,this.slowT=t}flash(e=!1){let t=B(`div`,`fla${e?` dk`:``}`);this.ui.append(t),setTimeout(()=>t.remove(),700)}title(){this.closeOnline(),this.enter(`title`),this.w=null,this.now=new Date;let e=this.view;e.setDay(0,!0),e.setProps(m6(this.s.zodiac,t=>e.models.get(t).top)),e.mode=`title`,this.lay(e=>e?[.155,innerHeight<520?.13:.03]:[0,-.032]),e.cut(),this.snd.music(`title`,1.2),this.put(`main`,wn(this.s,this.now,{go:()=>this.select(),online:()=>this.openOnline(),menu:()=>this.menu(!1),mute:()=>this.mute()}))}openOnline(e=``){this.snd.unlock();let t=new vt(this.dev.mp),n=e=>{let t=pe(e);return this.s.name=t,Ct(this.s),t},r=!1,i=e=>{this.closeOnline(),this.net=e,e.onMessage=e=>{e.t===`err`&&(r=!0),this.onNet(e)},e.onClose=()=>{this.net&&(this.net=null,this.mp=null,this.lobbyUi=null,this.scene!==`title`&&this.title(),r||this.toast(`通信が切れました`),r=!1)}},a=ar({name:this.s.name,code:me(e)},{pub:async e=>{let r=n(e);i(t),await t.connectPublic(r,this.s.last)},create:async e=>{let r=n(e);i(t),await t.createPrivate(r,this.s.last)},join:async(e,r)=>{let a=n(r);i(t),await t.joinPrivate(e,a,this.s.last)},close:()=>{this.put(`over`,null)}});this.put(`over`,a.el),t.status().then(e=>{a.setStatus(e?e.online>0?`いま ${e.online}人がオンライン（待機 ${e.waiting}人）`:`通信サーバーに接続できます（いま待機 0人）`:`通信サーバーにつながりません（オフライン）`)})}closeOnline(){let e=this.net;this.net=null,this.mp=null,this.lobbyUi=null,e&&e.close()}openLobby(e){this.enter(`lobby`),this.w=null,this.now=new Date;let t=this.view;t.setDay(0,!0),t.mode=`select`;let n=.235;this.lay(e=>e?[.2,0]:[0,n]);let r=(e,n)=>{t.setProps([{id:e,x:0,z:0,yaw:.16}]),t.props[0].f.kick(n)};r(e,0),t.cut(),this.snd.music(`title`),this.lobbyUi=or(this.now,e,{pick:e=>{r(e,5),this.me=e,this.net?.send({t:`pick`,animal:e})},pose:e=>{r(e,5),this.me=e},ready:e=>{this.net?.send({t:`ready`,on:e})},start:()=>{this.net?.send({t:`start`})},copy:e=>{let t=new URL(location.href);t.searchParams.set(`room`,e),t.searchParams.delete(`me`);let n=t.toString();navigator.clipboard?.writeText(n).then(()=>this.toast(`招待URLをコピーしました（合言葉：${e}）`)).catch(()=>this.toast(`合言葉：${e}`))},leave:()=>{this.title()},size:e=>{this.scene===`lobby`&&(n=e/innerHeight/2-.035,this.wide()||(t.shift=[0,n]))}}),this.put(`main`,this.lobbyUi.el),t.cut()}onNet(t){if(t.t!==`pong`){if(t.t===`err`)this.toast(t.msg);else if(t.t===`left`)this.hud?.news(`退出`,`${D[t.animal]?.name??``}（${t.name}）はコンピューターに交代`,!1,1);else if(t.t===`lobby`){if(this.scene!==`lobby`){let e=t.players.find(e=>e.id===t.me)?.animal??this.s.last;this.openLobby(e)}this.lobbyUi?.sync(t)}else if(t.t===`start`)this.startOnline(t);else if(t.t===`st`){let n=this.w,r=this.mp;if(!n||!r||this.scene!==`play`)return;let i=n.phase;if(fe(n,t),r.snapT=performance.now(),!r.begun&&n.phase===`battle`&&(r.begun=!0,this.beginOnline(n)),t.ev.length){this.view.consume(t.ev);for(let r of t.ev)e(this.snd,r,n,this.view.focus),this.on(r,n)}else i!==n.phase&&n.phase===`ceremony`&&(this.view.consume([{k:`phase`,phase:`ceremony`}]),this.ceremony(n))}}}startOnline(e){let t=e.humans.find(t=>t.id===e.myId)?.animal??this.me;this.enter(`play`),this.me=t,this.koed=[],this.rank=0,this.fin=null,this.now=new Date;let n=new Map(e.humans.map(e=>[e.animal,e.name])),r=this.w=new ct({seed:e.seed,player:t,humans:e.humans.map(e=>e.animal),incumbents:e.incumbents,level:e.level,online:!0}),i=B(`div`,`tags`),a=new Map;for(let e of r.units){let t=n.get(e.a.id);if(t&&!e.player){let n=B(`span`,`ntag`,t);n.hidden=!0,i.append(n),a.set(e.i,n)}}this.put(`tags`,i),this.mp={room:``,mode:`public`,myId:e.myId,humans:n,snapT:performance.now(),begun:!1,tagsEl:i,tags:a},this.net?.resetInput();let o=this.view;o.setDay(0,!0),o.setWorld(r),o.placed.clear(),this.lay(()=>[0,0]),o.focus=r.player.i,o.mode=`battle`,o.cut(),this.flash(!0),this.snd.music(null,.5),this.live=!0,this.big(B(`div`,`w`,`はっけよい`)),this.snd.play(`ka`),this.snd.play(`ka`,{at:.42}),this.snd.play(`ka`,{at:.66}),this.snd.play(`ka`,{at:.8})}beginOnline(e){this.view.focus=e.player.i,this.view.mode=`battle`,this.inp.on=!0,this.inp.dash=this.inp.sp=!1,this.big(B(`div`,`w`,`のこった`)),this.snd.play(`go`),this.snd.play(`chappa`,{at:.02}),this.snd.play(`wah`,{v:.7}),this.after(.75,()=>this.put(`big`,null)),this.snd.level(0),this.snd.music(`battle`,.2),this.hud=new xn(this.me,{pause:()=>this.pause(),sp:()=>{this.inp.sp=!0}}),this.ui.prepend(this.hud.el)}updateTags(e){let t=this.mp;if(!t)return;let n=e.phase===`end`||e.phase===`ceremony`;for(let[r,i]of t.tags){let t=e.units[r],a=this.view.figs[r];if(n||!t||!t.alive||!t.human||t.ghost||!a||!a.root.visible){i.hidden=!0;continue}let o=a.top*(t.r/.5)+a.root.position.y+.52,s=this.view.project(a.root.position.x,o,a.root.position.z);s?(i.hidden=!1,i.style.left=`${s[0].toFixed(1)}px`,i.style.top=`${s[1].toFixed(1)}px`):i.hidden=!0}}wide(){return innerWidth>=innerHeight}lay(e){this.spot=e,this.view.shift=e(this.wide())}spot=null;mute(){return this.s.mute=!this.s.mute,this.snd.setMute(this.s.mute),Ct(this.s),this.s.mute}select(){this.enter(`select`);let e=this.view;e.setDay(0,!0),e.mode=`select`;let t=.235;this.lay(e=>e?[.2,0]:[0,t]);let n=(t,n)=>{let r=this.s.unlocked.includes(t);e.setProps([{id:t,x:0,z:0,yaw:.16,stone:!r}]),e.props[0].f.kick(n)};n(this.s.last,0),e.cut(),this.snd.music(`title`),this.put(`main`,En(this.s,this.now,this.s.last,{pick:e=>{n(e,5),this.s.unlocked.includes(e)&&(this.s.last=e)},go:e=>{Ct(this.s),this.start(e)},back:()=>{Ct(this.s),this.title()},size:n=>{this.scene===`select`&&(t=n/innerHeight/2-.035,this.wide()||(e.shift=[0,t]))}})),e.cut()}start(e,t){this.enter(`play`),this.me=e,this.koed=[],this.rank=0,this.fin=null,this.now=new Date;let n=this.s,r=this.view,i=this.dev.seed??Math.floor(Math.random()*2**31),a=this.w=new ct({seed:i,player:e,incumbents:n.zodiac,level:this.dev.level??n.level});this.acc=0,this.bufD=this.bufS=0,this.lesson=n.tut?null:new mt,r.setDay(0,!0),r.setWorld(a),r.placed.clear(),this.lay(()=>[0,0]),r.mode=`watch`,r.cut(),this.flash(!0),this.snd.music(null,1),this.live=!0;let o=!n.intro,s=0,c=(e,t)=>{this.after(s,t,!0),s+=e};if(o){let e=nn(tn(this.now)),t=this.now.getMonth()===0,n=a.units.findIndex(t=>t.a.id===e);c(.9,()=>{}),c(2.6,()=>{this.snd.play(`kane`,{wet:.4}),this.big(this.say(`神様`,`十二支、解散。`))}),c(2.9,()=>{r.focus=n,r.mode=`battle`,r.figs[n]?.kick(5),this.big(this.say(D[e].name,t?`……今年、始まったばかりなんですが。`:`……来年、わたしの番だったんですが。`))}),c(3,()=>{r.mode=`watch`,this.snd.play(`hyoshi`),this.big(this.say(`神様`,`四十八匹で押し合って、残った十二匹を新しい十二支とします。`))})}else c(.7,()=>{});c(1.15,()=>{r.focus=a.player.i,r.mode=`battle`,r.figs[r.focus].kick(6),this.inp.on=!0,this.big(B(`div`,`w`,`はっけよい`)),this.snd.play(`ka`),this.snd.play(`ka`,{at:.42}),this.snd.play(`ka`,{at:.66}),this.snd.play(`ka`,{at:.8})}),c(0,()=>{this.skipBtn(null),this.begin(a,t)}),o&&this.skipBtn(`とばす`,()=>{this.jump(-2),this.skipBtn(null)})}skipBtn(e,t){this.put(`skip`,e?B(`div`,`s thru`,V(`sub skip`,e,t)):null)}begin(e,t){this.view.focus=e.player.i,this.view.mode=`battle`,e.auto=this.dev.auto,e.setPhase(`battle`),this.speed=this.dev.speed,this.inp.on=!0,this.inp.dash=this.inp.sp=!1,this.s.intro=!0,Ct(this.s),this.big(B(`div`,`w`,`のこった`)),this.snd.play(`go`),this.snd.play(`chappa`,{at:.02}),this.snd.play(`wah`,{v:.7}),this.after(.75,()=>this.put(`big`,null)),this.snd.level(0),this.snd.music(`battle`,.2),this.hud=new xn(this.me,{pause:()=>this.pause(),sp:()=>{this.inp.sp=!0}}),this.ui.prepend(this.hud.el),t&&this.hud.news(`神様`,t,!1,9)}step(t){let n=t.player,r=t.input;n?.alive&&!t.auto&&(this.bufD-=k,this.bufS-=k,this.bufD>0&&(r.dash=!0,this.dir[0]||this.dir[1])&&([r.x,r.z]=this.dir),this.bufS>0&&(r.sp=!0)),t.step();let i=t.events;if(i.length){t.events=[],this.view.consume(i);for(let n of i)this.rush||e(this.snd,n,t,this.view.focus),this.on(n,t)}}on(e,t){let n=t.player.i;switch(e.k){case`dash`:e.u===n&&(this.bufD=0,this.lesson?.on(`dash`));break;case`sp`:e.u===n&&(this.bufS=0,this.lesson?.on(`sp`));break;case`hit`:(e.a===n||e.d===n)&&t.player.alive&&(this.freeze=Math.max(this.freeze,e.pow>13?.075:e.pow>8?.045:.02),e.pow>9&&this.buzz(e.d===n?40:18));break;case`clash`:(e.a===n||e.b===n)&&(this.freeze=.07,this.buzz(25));break;case`bell`:t.phase===`battle`&&this.lesson?.on(`bell`);break;case`ko`:this.ko(e,t);break;case`phase`:e.phase===`stop`?this.halt(t):e.phase===`ceremony`?this.ceremony(t):e.phase===`final`?this.final(t):e.phase===`end`&&this.end(t)}}buzz(e){try{this.inp.device===`touch`&&this.s.shake&&navigator.vibrate?.(e)}catch{}}ko(e,t){let n=t.units[e.u],r=t.player.i,i=this.hud,a=t.phase===`final`||t.phase===`end`,o=this.mp?.humans.get(n.a.id),s=`${n.a.name}${o?`（${o}）`:n.incumbent&&!a?`（現職）`:``}`,c=tn(this.now);if(e.by===r&&e.u!==r){let r=!this.mp&&!this.s.unlocked.includes(n.a.id)&&!this.koed.includes(n.a.id);this.koed.push(n.a.id),!this.mp&&t.alive>1&&this.slow(.32,.34),this.buzz(60),this.snd.play(`stamp`,{at:.12}),i?.news(r?`仲間入り`:a?cn(e.rank):`落とした`,`${s}「${dn(n.a.id)}」`,!0,4)}else e.u!==r&&i?.news(a?cn(e.rank):`落選`,a?`${s}。${c+e.rank-1}年の干支`:`${s}「${dn(n.a.id)}」`,!1,a?2:o||n.incumbent?1:0);a?this.snd.level(t.alive>6?0:1):this.snd.level(t.alive>33?0:t.alive>21?1:2),e.u===r&&this.out(e,t)}out(e,t){this.rank=e.rank,this.inp.on=!1,this.inp.reset(),this.net?.resetInput(),this.view.aim=null,this.lesson=null,this.hud?.teach(null),this.buzz(120),!this.mp&&t.alive>1&&this.slow(.28,.85);let n=tn(this.now),r=D[this.me];this.mp?this.fin={joined:[],level:[this.s.level,this.s.level]}:(this.fin=wt(this.s,this.me,e.rank,this.koed),Ct(this.s)),t.alive<=1||(t.phase===`final`?(this.after(.7,()=>{this.snd.play(`stamp`),this.big(B(`div`,`say kami`,B(`small`,``,`${r.name}は`),`${cn(e.rank)}。${n+e.rank-1}年の干支です。`))}),this.after(3,()=>{this.put(`big`,null),this.watch()}),this.after(1.2,()=>{t.phase!==`end`&&(this.view.mode=`watch`)})):(this.after(.5,()=>{this.snd.play(`stamp`),this.view.shake(.3),this.big(B(`div`,`stamp`,`落選`))}),this.after(1.35,()=>{this.put(`big`,null),this.view.mode=`watch`,this.lay(e=>e?[0,0]:[0,.12]);let n=e.by>=0?t.units[e.by].a.id:null;this.put(`panel`,tr({me:this.me,rank:e.rank,by:n,byName:n?this.mp?.humans.get(n):void 0,joined:this.fin.joined,level:this.fin.level,best:!this.mp&&this.s.best[this.me]===e.rank&&this.s.games>1,online:!!this.mp},{again:()=>this.again(),pick:()=>{this.leave(),this.select()},watch:()=>this.watch(),end:()=>this.tally(),leave:()=>this.title()}))})))}watch(){this.put(`panel`,null),this.w.phase!==`end`&&(this.w.phase!==`ceremony`&&(this.view.mode=`watch`),this.lay(()=>[0,0]),this.mp||(this.speed=2.4*this.dev.speed,this.skipBtn(`結果へ`,()=>this.tally())))}tally(){let e=this.w;this.put(`panel`,null),this.skipBtn(null),e.phase===`end`?this.result():(this.timers=[],this.rush=!0,this.live=!1,e.auto=!0,this.inp.on=!1,this.hud?.el.classList.add(`bye`),this.count=B(`b`,``,String(e.alive)),this.put(`big`,B(`div`,`big dim`,B(`div`,`say kami`,B(`small`,``,`神様が、続きを見とどけています`),`残り `,this.count,`匹`))))}count=null;hurry(e){let t=performance.now();for(;e.phase!==`end`&&performance.now()-t<22;)e.step(),e.events.length=0;this.count&&(this.count.textContent=String(e.alive)),e.phase===`end`&&(this.rush=!1,this.result())}leave(){let e=this.w;if(!e)return!1;let t=e.phase!==`end`;return t&&e.lots(),Tt(this.s,e.ranking),Ct(this.s),t}again(){this.start(this.me,this.leave()?`前の試合の残りは、くじで決めました。`:void 0)}busy(){return this.slots.has(`panel`)}halt(e){this.slow(.55,.7),this.away(!0),this.snd.music(null,.5),this.snd.play(`hyoshi`,{v:1.2}),this.snd.play(`hyoshi`,{v:1.2,at:.3}),this.hud?.teach(null),this.bufD=this.bufS=0,this.inp.reset(),this.speed=Math.min(this.speed,1.2),this.busy()||this.big(B(`div`,`w`,`それまで`))}ceremony(e){let t=this.view,n=e.player.alive;if(t.placed.clear(),t.mode=`ceremony`,t.cut(),this.flash(),this.speed=this.dev.speed,this.put(`big`,null),this.snd.play(`kane`,{wet:.4}),this.busy())return;this.skipBtn(null);let r=B(`p`,``,`神様が、ひびを金で直しています`),i=B(`div`,`mid`,B(`h2`,``,B(`span`,``,`新しい十二支が、`),B(`span`,``,`決まりました`)));this.after(.35,()=>{this.put(`big`,B(`div`,`cere`,i))}),this.after(2.6,()=>{i.append(r),this.snd.play(`mend`,{wet:.4}),this.snd.play(`mend`,{at:.22,rate:1.26,gap:0,wet:.4})}),n&&this.after(3.2,()=>{i.append(B(`div`,`stamp`,`当選`)),this.snd.play(`stamp`),this.snd.play(`wah`),t.shake(.35),this.buzz(80)}),this.after(4.3,()=>{t.focus=n?e.player.i:e.seats[0],t.mode=n?`battle`:`watch`,this.put(`big`,null),this.big(this.say(`神様`,`つぎは、順番決め。最後の一匹が一番手です。`)),this.snd.play(`ka`),this.snd.play(`ka`,{at:.4}),this.snd.play(`ka`,{at:.66})})}away(e){this.hud?.el.classList.toggle(`away`,e)}final(e){this.away(!1),this.busy()||(this.big(B(`div`,`w`,`のこった`)),this.after(.7,()=>this.put(`big`,null))),this.snd.play(`go`),this.snd.level(0),this.snd.music(`final`,.1),this.inp.dash=this.inp.sp=!1,e.player.alive||(this.view.mode=`watch`,this.busy()||this.watch())}end(e){let t=e.player.alive,n=tn(this.now),r=D[e.ranking[0]],i=this.view;this.speed=this.dev.speed,this.skipBtn(null),this.away(!0),this.mp||this.slow(.25,1.1),this.inp.on=!1,this.inp.reset(),i.aim=null,this.snd.music(null,.4),this.snd.play(`hyoshi`,{v:1.2,at:.5}),this.snd.play(`hyoshi`,{v:1.2,at:.75}),t&&!this.mp?(this.rank=1,this.fin=wt(this.s,this.me,1,this.koed)):t&&(this.rank=1,this.fin={joined:[],level:[this.s.level,this.s.level]}),this.mp||(Tt(this.s,e.ranking),Ct(this.s)),this.busy()&&this.put(`panel`,null),this.after(1.25,()=>{if(this.flash(),i.setDay(1,!0),i.setDay(2,!1,.32),i.mode=`end`,this.lay(e=>e?[.14,0]:[0,-.1]),i.cut(),this.hud){this.hud.el.classList.add(`bye`);let e=this.hud.el;setTimeout(()=>e.remove(),230),this.hud=null}this.snd.play(`kane`,{wet:.5}),this.snd.music(`dawn`,.2),this.after(1,()=>{this.put(`big`,B(`div`,`big yr`,B(`div`,`v`,B(`span`,``,`${an(n)}年は`),`${r.name}年`))),this.snd.play(`don`),this.snd.play(`chappa`),t&&this.snd.play(`wah`)}),this.after(2.4,()=>{this.slots.get(`big`)?.append(B(`div`,`say kami low`,B(`small`,``,t?`神様`:r.name),t?fn(1,n):`${n}年を、よろしくお願いします。`))}),this.after(5.6,()=>this.result(),!0)})}result(){let e=this.w,t=this.mp;this.enter(`result`);let n=tn(this.now),r=e.ranking.map(e=>e);t||(Tt(this.s,r),Ct(this.s)),this.fin||={joined:[],level:[this.s.level,this.s.level]};let i={me:this.me,rank:this.rank||e.player.rank,ranking:r,koBy:e.player.koBy>=0?e.units[e.player.koBy].a.id:null,joined:this.fin.joined,level:this.fin.level,first:n,ko:this.koed.length,humans:t?.humans};this.w=null,this.photo(r),this.flash(),this.snd.music(`dawn`,.4),this.put(`main`,nr(this.s,i,{again:()=>{t&&this.net?this.net.send({t:`again`}):this.start(this.me)},pick:()=>this.select(),birth:e=>{this.s.birth=e,Ct(this.s)},card:()=>void this.card(i),onlineLeave:t?()=>this.title():void 0}))}group(e){return h6(e,e=>this.view.models.get(e).top)}photo(e){let t=this.view;t.setDay(2,!0),t.setProps(this.group(e),!0,!0),t.mode=`group`,this.lay(e=>{if(!e)return[0,.31];let n=innerWidth,r=1-Math.max(18,n*.04)/n-Math.min(.48,480/n);return t.fit=Math.max(7.3,4.05/r),[.5-r/2,.02]}),t.cut()}async card(e){if(this.slots.has(`over`))return;let t=e.ranking.slice(0,12),n=this.view,r;try{let i=n.snap(1e3,1480,this.group(t));this.photo(t),n.render(0,1),r=await _n(i,e)}catch(e){this.photo(t),this.toast(`年賀状を作れませんでした`),console.error(e);return}if(this.scene!==`result`)return;let i=URL.createObjectURL(r),a=new File([r],`nengajo-${e.first}.png`,{type:`image/png`}),o=!!navigator.canShare?.({files:[a]});this.put(`over`,rr(i,{close:()=>{this.put(`over`,null),setTimeout(()=>URL.revokeObjectURL(i),1e3)},save:()=>void this.save(a,i),share:o?()=>{navigator.share({files:[a]}).catch(e=>{e.name!==`AbortError`&&this.toast(`送れませんでした。画像を長押ししてください`)})}:null})),this.snd.play(`suzu`)}async save(e,t){let n=window.saveFile;if(n){try{await n(e)}catch{this.toast(`保存できませんでした。画像を長押ししてください`)}return}let r=document.createElement(`a`);r.href=t,r.download=e.name,r.click(),this.toast(`保存できないときは、画像を長押ししてください`)}toast(e){let t=B(`div`,`toast`,e);this.ui.append(t),setTimeout(()=>t.remove(),3200)}pause(){this.paused||this.scene!==`play`||this.slots.has(`over`)||!this.hud||(this.mp||(this.paused=!0),this.inp.reset(),this.menu(!0))}menu(e){this.put(`over`,ir(this.s,e,{close:()=>{this.put(`over`,null),this.paused=!1,this.inp.reset()},mute:()=>this.mute(),shake:()=>(this.s.shake=!this.s.shake,this.view.reduced=!this.s.shake,Ct(this.s),this.s.shake),retry:()=>this.start(this.me),home:()=>this.title(),reset:()=>{this.s.zodiac=[...w],Ct(this.s),this.title()},online:!!this.mp}))}key(e){if(!(document.activeElement instanceof HTMLInputElement||document.activeElement instanceof HTMLTextAreaElement)){if(e.code===`Escape`||e.code===`KeyP`)this.slots.has(`over`)&&(this.paused||this.scene!==`play`||this.mp)?(this.put(`over`,null),this.paused=!1,this.inp.reset()):this.scene===`play`&&this.pause();else if(!(e.repeat||this.slots.has(`over`))&&(this.scene===`select`&&(e.code===`ArrowLeft`||e.code===`ArrowRight`)&&(e.preventDefault(),this.slots.get(`main`).step?.(e.code===`ArrowLeft`?-1:1)),e.code===`Space`||e.code===`Enter`)&&!(document.activeElement instanceof HTMLButtonElement)){if(this.scene===`play`&&!this.hud&&!this.mp)this.skip();else if(this.scene!==`play`||this.busy()){let t=(this.slots.get(`panel`)??this.slots.get(`main`))?.querySelector(`.cta`);t&&!t.disabled&&(e.preventDefault(),t.click())}}}}frame=e=>{requestAnimationFrame(this.frame);let t=Math.max(0,(e-this.last)/1e3);this.last=e;let n=Math.min(.05,t),r=this.w;if(this.paused){this.dirty&&(this.dirty=!1,this.view.render(0,1));return}this.dirty=!0;for(let e of this.timers)e.t-=n;for(let e=0;e<8;e++){let e=this.timers.filter(e=>e.t<=0);if(!e.length)break;let t=e.reduce((e,t)=>e.t<=t.t?e:t);this.timers.splice(this.timers.indexOf(t),1),t.f()}if(this.rush&&r){this.hurry(r),this.w&&this.view.render(n,1);return}let i=1;if(this.mp&&r&&this.live&&this.w===r){let i=this.inp.take(),a=r.player,o=!1;i.sp&&(a&&a.gauge<.97&&a.alive?this.hud?.deny():o=!0);let s=Math.hypot(i.x,i.z);this.view.aim=s>.2&&a?.alive?[i.x/s,i.z/s]:null,a?.alive&&this.inp.on&&!this.slots.has(`over`)&&this.net?.sendInput(i.x,i.z,i.dash,o,e),this.hud&&this.hud.update(r,r.player,n,this.inp.stick);let c=Math.min(1,Math.max(0,(performance.now()-this.mp.snapT)/50));this.view.render(n,c),this.updateTags(r),t<.25&&this.view.tune(t*1e3)}else{if(r&&this.live&&this.w===r){let e=this.inp.take(),t=r.player;e.dash&&(this.bufD=.2,this.dir=[e.x,e.z]),e.sp&&(t&&t.gauge<.97&&t.alive?this.hud?.deny():this.bufS=.3),e.dash||(r.input.x=e.x,r.input.z=e.z);let a=Math.hypot(e.x,e.z);this.view.aim=a>.2&&t?.alive&&!r.auto?[e.x/a,e.z/a]:null,this.freeze>0?(this.freeze-=n,i=0):this.slowT>0?(this.slowT-=n,i=this.slowK):i=this.speed,this.acc+=n*i;let o=0;for(;this.acc>=.016666666666666666&&this.w===r&&o++<16;)if(this.step(r),this.acc-=k,this.freeze>0){this.acc=Math.min(this.acc,k*.99);break}o>16&&(this.acc=0)}if(this.w===r&&r&&this.hud&&(this.hud.update(r,r.player,n,this.inp.stick),this.lesson&&!r.auto)){let e=r.phase===`battle`&&r.player.alive?this.lesson.update(n,r.player,this.inp.device===`key`):null;this.hud.teach(e?.[0]??null,e?.[1])}this.view.render(n*(i===0?.3:i<1?Math.max(.35,i):1),this.w?Math.min(1,this.acc/k):1),t<.25&&this.view.tune(t*1e3)}}},_6=document.getElementById(`ui`),v6=B(`div`,`load`,B(`i`),B(`span`,``,`神様が、発表のしたくをしています`));_6.append(v6);var y6=new URLSearchParams(location.search),b6=e=>y6.has(e)?Number(y6.get(e)):null,x6=()=>Promise.race([Promise.all([`800 20px "Kaisei Tokumin"`,`700 16px "Zen Maru Gothic"`,`400 20px "Reggae One"`].map(e=>document.fonts.load(e,`十二支カツン`))),new Promise(e=>setTimeout(e,4e3))]).catch(()=>null);try{let[e]=await Promise.all([f4(`./animals.bin`),x6()]),t=new g6(e,{seed:b6(`seed`),auto:y6.has(`auto`),speed:b6(`speed`)??1,level:b6(`level`),mp:y6.get(`mp`),room:y6.get(`room`)});y6.has(`me`)?t.start(y6.get(`me`)):t.title(),y6.get(`room`)&&t.openOnline(y6.get(`room`)),y6.has(`dev`)&&(window.app=t),v6.classList.add(`bye`,`s`),setTimeout(()=>v6.remove(),300)}catch(e){console.error(e),v6.replaceChildren(B(`span`,``,`始められませんでした。`),B(`span`,`why`,`この端末やブラウザでは3Dの画面を出せないか、通信がとぎれたようです。新しいブラウザで、もう一度開いてみてください。`))}