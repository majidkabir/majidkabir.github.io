import{n as e}from"./random.js";import{Bt as t,C as n,K as r,S as i,T as a,an as o,et as s,hn as c,in as l,on as u,pn as d,rn as f,sn as p,un as m,w as h,x as g,zt as _}from"./ground.js";import{_ as v,p as y,t as b}from"./pen.js";import{r as x}from"./strings.js";var S={w:360,h:450},{w:C,h:w}=S,T=314,E=C/2,D=e=>e[Math.floor(e.length/2)],O={eyes:`shut`,mouth:`smile`,handL:[-26,8],handR:[24,26],mug:0,footL:[-15,5,.5],footR:[9,9,.2],legs:30,hat:[2,2,.25]},k=[{id:`carry`,from:10,to:99999,sky:[`#ffd23c`,`#ffe075`],ground:`#d8c0f2`,tall:172,draw(e){let t={mood:`lift`,t:.55},n=e.at(t),r=Math.min(...n.map(e=>e.handL[1]),...n.filter(e=>e.figure===`9`||e.figure===`۹`).map(t=>t.head[1]-.24*e.h)),i=Math.min(.92,e.h*.0074);e.him(E+60*i,r-14*i,i,O,-Math.PI/2),e.crew(t)}},{id:`hic`,from:1,to:99999,sky:[`#9fe8c8`,`#bdf2d9`],ground:`#fdeb83`,tall:160,draw(e){I(e,122,98,104,`#5cc79a`);let t={mood:`jump`,hold:.5,y:318};for(let n of e.at(t))L(e.p,n.foot[0],T);e.him(C-74,112,.74,{eyes:`pop`,mouth:`hic`,handL:[-31,32],handR:[22,34],footL:[-23,9,.7],footR:[21,5,-.5],hat:[1,12,.35],lean:.05},.16),e.crew(t)}},{id:`nap`,from:50,to:999,sky:[`#b9a4f2`,`#c9b8f7`],ground:`#fdeb83`,tall:184,room:[8,290],draw(e){let t={mood:`stand`,x:C,shift:()=>({rot:.09,eyes:`shut`})},n=e.at(t)[e.all-1];F(e,78,58),e.him(C-45,T,.92,{eyes:`wide`,mouth:`dots`,footL:[-14,0,0],footR:[15,0,0],handL:[-8,-16],handR:[14,-18],lean:.1,noMug:!0,hat:[3,1,.3]}),e.crew(t),z(e,Math.min(n.head[0]-6,C-66),n.head[1]-14)}},{id:`hello`,from:1,to:99,sky:[`#ff9f7c`,`#ffb497`],ground:`#cfe2e8`,tall:200,room:[104,350],draw(e){let t={mood:`stand`,x:0,at:[60,190]};N(e,e.all>1?284:316,e.all>1?106:74,e.all>1?.25:.13);let n=e.at(t)[0],r=.98,i=[n.handL[0]-2,n.handL[1]];e.him(58,T,r,{eyes:`droop`,mouth:`grin`,lookX:1,noHat:!0,mugL:!0,noMug:!0,lean:.12,bend:.16,handL:[-13,10],handR:[(i[0]-58)/r-26,(T-i[1])/r-63],elbowR:5}),e.crew(t)}},{id:`wrongWay`,from:150,to:99999,sky:[`#8fd3f0`,`#aee0f6`],ground:`#fdeb83`,tall:158,draw(e){N(e,50,118,.2),P(e,C-128,128),e.him(C-68,129,.8,{eyes:`droop`,mouth:`smile`,lookX:1.2,footL:[-20,4,.5],footR:[21,0,0],handL:[-26,10],handR:[18,20],lean:.12}),e.crew({mood:`point`,at:[50,90],t:.4,y:315,each:(e,t)=>t===`0`?`stand`:void 0})}},{id:`chorus`,from:100,to:99999,sky:[`#ff8ab3`,`#ffa3c4`],ground:`#fdeb83`,tall:160,draw(e){let t={mood:`dance`,hold:.125,y:311},n=D(e.at(t));e.him(n.head[0],n.head[1]+2,.86,{eyes:`proud`,mouth:`smug`,handL:[-27,38],handR:[22,40],footL:[-44,20,1.1],footR:[4,0,0],legs:33,lean:.06,hat:[2,5,.3]}),e.crew(t)}},{id:`team`,from:100,to:99999,sky:[`#7fc4ff`,`#9ed2ff`],ground:`#a8dd9c`,tall:156,draw(e){e.p.begin(50);for(let t of[40,C-48])e.p.shape(y([t,246,t+9,246,t+10,T,t-1,T]),`#8a5a33`,2.6);e.p.shape(y([14,242,C-14,243,C-14,251,15,250]),`#b9773c`,2.8),e.crew({mood:`proud`,y:243}),e.him(E+62,292,1.08,{eyes:`proud`,mouth:`smug`,handL:[12,28],elbowL:-14,handR:[2,24],elbowR:6,footL:[-8,2,.2],footR:[9,9,.1],lean:.05,bend:.1,mug:0,noHat:!0,noMug:!0},-1.5)}},{id:`balance`,from:1,to:999,sky:[`#ffd23c`,`#ffe075`],ground:`#ffb3cf`,tall:176,draw(e){F(e,78,66);let t={mood:`scared`,t:.1},n=e.at(t),r=n.reduce((t,n)=>n.head[1]<t.head[1]-6||e.all===1?n:t,n[e.all-1]);e.him(Math.min(r.head[0],C-74),r.head[1]+3,.88,{eyes:`proud`,mouth:`smile`,handL:[-36,14],handR:[28,20],footL:[-30,34,.9],footR:[3,0,0],legs:34,lean:.16,hat:[3,3,.4]}),e.crew(t)}},{id:`lean`,from:10,to:99,sky:[`#c8bbf6`,`#d8cdfa`],ground:`#ffcfa6`,tall:176,room:[92,350],draw(e){let t={mood:`stand`,x:0,y:310,shift:t=>({rot:.1+.15*(t+1)/e.all,dx:t*3,eyes:[`squeeze`,`pop`,`cross`][t%3]})},n=e.at(t),r=n[0],i=n[e.all-1].head,a=.98;N(e,84,112,.25),R(e.p,Math.min(C-40,i[0]-8),i[1]-26),R(e.p,Math.min(C-16,i[0]+20),i[1]-14),e.him(50,T,a,{eyes:`droop`,mouth:`smile`,lookX:.8,lean:.2,footL:[-22,0,0],footR:[-3,9,.4],mugL:!0,noMug:!0,handL:[-12,18],handR:[Math.max(6,(r.handL[0]-50)/a-34),(T-r.handL[1])/a-62],hat:[3,2,.3]}),e.crew(t)}},{id:`peek`,from:1,to:999,sky:[`#ff9f7c`,`#ffb497`],ground:`#d8c0f2`,tall:178,draw(e){let t={mood:`stand`,t:.2,shift:()=>({eyes:`pop`})},n=e.at(t),r=(e=``)=>`59۹۷`.includes(e)?70:0,i=n.slice(0,-1).map((t,i)=>r(t.figure)+r(n[i+1].figure)+Math.abs(i+1-e.all/2)),a=Math.max(0,i.indexOf(Math.min(...i))),o=n[a],s=n[a+1],c=s?(o.x+o.w/2+s.x+s.w/2)/2:o.x+o.w/2,l=s?Math.min(o.head[1],s.head[1])+62:o.head[1]+44;e.him(c,l,1.14,{eyes:`pop`,mouth:`grin`,lookY:.9,lookX:-.1,handL:[-32,24],handR:[32,26],noMug:!0,legs:12,footL:[-9,6,.3],footR:[10,6,-.3],hat:[1,5,.25]}),e.crew({...t,at:[c,60]})}},{id:`heads`,from:300,to:99999,sky:[`#8fd3f0`,`#aee0f6`],ground:`#ffe98f`,tall:172,draw(e){let t={mood:`scared`,t:.7},n=e.at(t);F(e,66,70);let r=n[Math.max(0,e.all-2)],i=n[e.all-1],a=Math.min(C-78,(r.head[0]+i.head[0])/2),o=Math.min(r.head[1],i.head[1])-6;e.him(a,o,.84,{eyes:`proud`,mouth:`smug`,handL:[-24,42],handR:[18,42],elbowL:9,elbowR:-9,footL:[-57,24,1.3],footR:[50,12,-.45],legs:36,lean:.06,hat:[2,6,.3]}),e.crew(t),n.slice(0,-1).forEach((t,n)=>B(e.p,t.head[0]-14,t.head[1]-(t.figure===`9`||t.figure===`۹`?28:9),n+1))}},{id:`held`,from:1,to:99,sky:[`#9fe8c8`,`#bdf2d9`],ground:`#ffcfa6`,tall:156,draw(e){let t={mood:`stand`,y:230,shift:e=>({rot:e?.06:-.04,dx:e?5:-3,eyes:`shut`})};e.him(E,T,1.3,{eyes:`apart`,mouth:`puff`,held:.2,cheekL:9,cheekR:9,red:.45,body:46,legs:12,wide:1.36,noHat:!0,handL:[-16,32],handR:[16,32],noMug:!0,footL:[-19,0,0],footR:[19,0,0],elbowL:-12,elbowR:12}),e.crew(t);let n=e.at(t),r=n[n.length-1];z(e,r.head[0]+(e.all===1?44:26),r.head[1]+(e.all===1?50:8))}}],ee=e=>k.filter(t=>e>=t.from&&e<=t.to).map(e=>e.id);function A(t,n=0){let r=ee(t),i=e(t*2654435+11);for(let e=r.length-1;e>0;e--){let t=Math.floor(i()*(e+1));[r[e],r[t]]=[r[t],r[e]]}return r[n%r.length]}function j(e,t,n){e.fillStyle=n.sky[0],e.fillRect(0,0,C,w),t.begin(5),t.scrib(y([-30,-30,C+30,-30,C+30,T,-30,T]),n.sky[1],9,25,1.98,12)}function M(e,t,n){let r=y([-20,T,90,315.5,220,313,C+20,315,C+20,w+20,-20,w+20]);t.begin(6),t.fill(r,n.ground),e.globalAlpha=.5,t.scrib(y([-20,318,C+20,318,C+20,w+20,-20,w+20]),`#fff`,5,34,1.1,14),e.globalAlpha=1,t.line(y([-20,T,90,315.5,220,313,C+20,315],!1),3.4)}function N(e,r,a,o){let{ctx:s,p:c}=e;c.begin(12),c.shape(v([[r-112,a+40,1],[r-66,a+10],[r-10,a-3],[r+78,a+14],[r+104,a+44,1]],!0),`#bfe39a`,2.2),s.save(),s.translate(r-160*o,a),s.scale(o,o),c.begin(13),_(c,t(),{lw:9,t:0,step:0,calm:!0,night:1,look:1,hikDx:1,tr:e=>e,ink:i,biro:!1,pal:n[1]}),s.restore()}function P(e,t,n){let{p:r}=e;r.begin(14),r.shape(v([[t,n+34,1],[t+14,n+6],[t+48,n-1],[C+20,n-3],[C+20,n+40,1]],!0),`#bfe39a`,2.2)}function F(e,t,n){let{ctx:r,p:i}=e;i.begin(40),r.fillStyle=h;let a=(e,i)=>{r.beginPath(),r.ellipse(t+e,n+i,25,21,0,0,7),r.fill()};for(let[e,t]of[[-28,5],[-10,-10],[12,-6],[30,6],[4,10],[-14,11]])a(e,t);r.save(),r.globalCompositeOperation=`source-over`,r.beginPath();for(let[e,i]of[[-28,5],[-10,-10],[12,-6],[30,6],[4,10],[-14,11]])r.moveTo(t+e+25,n+i),r.ellipse(t+e,n+i,25,21,0,0,7);r.clip(),r.fillStyle=g;for(let e=-76;e<76;e+=11)r.fillRect(t+e,n-38,.9,76),r.fillRect(t-76,n+e,152,.9);r.restore(),i.shape(v([[t-8,n-17,1],[t+9,n-9],[t+10,n+8],[t-6,n+17,1],[t+1,n+1]],!0),`#ffd23c`,2.4)}function I(e,t,n,r,i){let a={weight:.13,color:i,align:`center`,seed:4};c(e.hik)?p(e.ctx,e.hik,t,n,r*Math.min(1,226/m(e.hik,r,a).width),a):[...e.hik].forEach((i,o)=>{p(e.ctx,i,t+[-62,2,62][o],n-o*5,r*(1+o*.08),{...a,seed:o})})}var L=(e,t,n)=>{e.begin(t);for(let r of[-1,0,1])e.line({closed:!1,p:[t+r*7,n-5,t+r*11,n-12,t+r*14,n-18]},2.6)},R=(e,t,n)=>{e.begin(t);for(let[r,i]of[[7,0],[2,7],[-5,5]])e.line({closed:!1,p:[t-r,n-i,t,n,t+r,n+i]},2.6)},z=(e,t,n)=>{for(let r of[0,1,2])p(e.ctx,`z`,t+r*15,n-r*19,17+r*6,{weight:.17,color:i,seed:r,halo:h,rim:7})},B=(e,t,n,r)=>{p(e.ctx,String(r),t,n,26,{weight:.16,color:a,align:`center`,halo:h,seed:r})},V=419,H=442,U=`majidkabir.github.io/hik`;function W(e){let t={text:e.title,size:c(e.title)?16:20,o:{weight:.15,seed:3}},n={text:U,size:15,o:{weight:.125,seed:6,drunk:.3}},r=(c(e.title)?[n,t]:[t,n]).map(e=>({...e,w:m(e.text,e.size,e.o).width})),i=E-(r[0].w+10+r[1].w)/2;return r.map(e=>{let t={...e,x:i};return i+=e.w+10,t})}function G(e,t){let n=c(t.caption),r=(t,n,r,a,o=324)=>{let s=r*Math.min(1,o/m(t,r,a).width);return p(e,t,E,n,s,{align:`center`,drunk:.6,color:i,...a}),s};r(t.caption,341,n?24:25,{weight:.15,seed:2});let a=t.line.replace(/([.?!]) (?=\S)/,`$1
`),o=m(t.line,n?22:22.5,{weight:.115,seed:5}).width<=316?t.line:a,s=n?22:22.5,l={weight:.115,seed:5,maxWidth:316,lineHeight:1.02},u=m(o,s,l);for(;u.lines.length>2&&s>15;)s-=.5,u=m(o,s,l);if(n&&u.lines.length>1&&s>18.5&&(s=18.5,u=m(o,s,l)),!n&&u.lines.length>1&&s>20.5&&(s=20.5,l={...l,lineHeight:1.14},u=m(o,s,l)),u.lines.length>1){let e=316;for(;m(o,s,{...l,maxWidth:e-6}).lines.length===u.lines.length;)e-=6;l={...l,maxWidth:e}}p(e,o,E,u.lines.length>1?n?363.5:366.5:377,s,{...l,align:`center`,drunk:.6,color:i}),r(t.dare,n?417:V,n?23.5:26,{weight:.17,color:`#a80a1c`,seed:8}),W(t).forEach(t=>p(e,t.text,t.x,H,t.size,{...t.o,color:i}))}function K(e){let{h:t}=e,n=t*(e.mood===`dance`?.27:.13);return f(e).map(e=>{let r=Math.cos(e.turn),i=Math.sin(e.turn),a=[e.handL[0]-.07*t,e.handR[0]+.07*t,e.foot[0]-e.w/2-n,e.foot[0]+e.w/2+n];for(let n of[-1,1])a.push(e.foot[0]+n*(e.w/2+.06*t)*r+.98*t*i);return{figure:e.figure,left:Math.min(...a),right:Math.max(...a),top:Math.min(e.head[1],e.handL[1],e.handR[1])-.04*t,bottom:e.foot[1]}})}function te(e,t,n){let i=n??A(t.n,t.turn),a=k.find(e=>e.id===i),c=new b(e);c.amp=.45,c.paper=`#fff`;let d=t.n<10?1.16:1,p=Math.min(a.tall*d,(C-28)/l(t.n,t.lang,1)),m={n:t.n,lang:t.lang,x:E,y:T,h:p,t:.35,seed:t.n*13+t.turn},h=[],g=e=>{let t={...m,...e},[n,r]=a.room??[8,C-8];for(let e=0;e<3;e++){let e=K(t),i=Math.min(...e.map(e=>e.left)),a=Math.max(...e.map(e=>e.right));t.h*=Math.min(1,(r-n)/(a-i))}let i=K(t),o=Math.min(...i.map(e=>e.left)),s=Math.max(...i.map(e=>e.right));return t.x+=o<n?n-o:s>r?r-s:0,t},_={p:c,ctx:e,h:p,n:t.n,all:u(t.n,t.lang).length,hik:t.hik,at:e=>f(g(e)),crew:e=>{let t=g(e);return c.begin(21),o(c,t),h=K(t),f(t)},him(t,n,i,a,o=0){e.save(),e.translate(t,n),e.rotate(o),e.scale(i,i);let l={...s(),...a};l.rot=0;for(let e of[3.2,0])c.halo=e/i,c.begin(31),r(c,l,3.4/i*.8);c.halo=0,e.restore()}};return j(e,c,a),M(e,c,a),a.draw(_),G(e,t),h}var q={en:{caption:`metres past his own front door`,dare:`Miss it by more.`,share:`I went {n} m past my own front door. Miss it by more:`,lines:`
[1-1] He could have leaned.
[7-7] He lives at number 7. He may have misread it.
[100-100] Exactly. He can't have meant that.
[1000-1000] Exactly. Somebody measured. It wasn't him.
[1-49] He waved as he went by.
[1-49] He can still smell his dinner.
[1-49] It was a short evening and a wide door.
[1-49] He is blaming the door.
[1-49] The doormat got as far as WEL.
[1-49] He can see it from here. He is looking the other way.
[1-49] The door was open. He said thank you.
[50-149] Dinner was warm when he went past.
[50-149] The house has gone out to look for him.
[50-149] He has said goodnight to all the bins.
[50-149] The next house looks just the same. He missed that too.
[50-149] He said the place looked familiar.
[101-149] The 100 metres is an Olympic event. They stop.
[106-299] A football pitch is 105 m. He didn't score.
[150-299] It was four steps. He has taken a few extra.
[150-299] He has asked a lamp post the way. It is thinking.
[150-299] The house came after him. He missed it again.
[150-299] He rang the bell. It was on a bicycle.
[150-299] He did it in one go. Nobody had asked.
[270-599] Longer than the Titanic. Same steering.
[331-599] The Eiffel Tower is 330 m. It has never missed a door.
[300-599] The house has moved three times to help.
[300-599] The door was open. It is still open.
[300-599] A letter would have got there first.
[300-599] They have another word for kerb out there.
[300-599] His hat wanted to turn back.
[401-799] A lap is 400 m. You are meant to end up where you began.
[600-999] It would be cheaper to post him.
[600-999] His dinner is breakfast now.
[600-999] The house has had to ask the way.
[600-999] He has a favourite lamp post now.
[600-999] That was not a short cut.
[600-999] It is already tomorrow there.
[829-9999] The tallest building in the world is 828 m. It stayed put.
[1000-99999] After a kilometre it counts as moving house.
[1000-99999] He is getting an accent.
[1000-99999] The people there think he is from there.
[1000-99999] He had the key in his hand for all of it.
[1000-99999] He has been put on the map. As a tree.
[1000-9999] Four digits. None of them has been this far from home.
[1610-99999] That is a mile. Nobody asked for a mile.
[20-99999] There and back is {both} m. He has done there.
[] The door was open.
[] He says it was the house that moved.
[] There was a light on, and a number, and a mat.
[] He only wanted to go to bed.
[] It would have been harder on purpose.
`},da:{caption:`meter forbi sin egen hoveddør`,dare:`Ram længere forbi.`,share:`Jeg gik {n} m forbi min egen hoveddør. Ram længere forbi:`,lines:`
[1-1] Han kunne bare have lænet sig.
[7-7] Han bor i nummer 7. Det kan man jo misforstå.
[100-100] På meteren. Det var ikke med vilje.
[1000-1000] På meteren. Nogen må have talt.
[1-49] Han skulle bare lige.
[1-49] Han vinkede, da han gik forbi.
[1-49] Han kan stadig lugte aftensmaden.
[1-49] Dørmåtten nåede kun at sige VEL.
[1-49] Naboen troede, det var med vilje.
[1-49] Det var tæt på. Det er det ikke mere.
[1-49] Døren nåede at sige pænt goddag.
[50-149] Han har sagt godnat til alle skraldespandene.
[50-149] Huset er gået ud for at lede.
[50-149] Aftensmaden var varm, da han kom forbi.
[50-149] Han siger, han tog den lange vej hjem. Lang var den.
[50-149] Han var hurtigt hjemme. Og hurtigt videre.
[101-149] 100 meter er en disciplin. Man plejer at stoppe.
[106-299] En fodboldbane er 105 m. Han scorede ikke.
[150-299] Et smut er længere, end man tror.
[150-299] Det hedder en omvej, når man kommer frem.
[150-299] Han spurgte en lygtepæl om vej. Den pegede ned.
[150-299] Huset kom efter ham. Det ramte han også forbi.
[150-299] Der er fire skridt fra lågen. Han tog nogle flere.
[220-599] Op gennem Rundetårn er der godt 200 m. Det ender da et sted.
[300-599] Døren står stadig åben. Det trækker.
[300-599] Derude hedder rundstykker noget andet.
[300-599] Pizzabuddet finder det ellers hver gang.
[300-599] Huset har flyttet sig tre gange for at hjælpe.
[300-599] Hatten ville gerne have vendt om.
[331-599] Eiffeltårnet er 330 m. Det er aldrig gået forkert.
[401-799] En omgang på stadion er 400 m. Så er man tilbage.
[600-999] Det er billigere at sende ham som pakke.
[600-999] Hans aftensmad er blevet morgenmad.
[600-999] Nu har huset også spurgt om vej.
[600-999] Han har fået en yndlingslygtepæl.
[600-999] Det var ikke en smutvej.
[600-999] Derude er det allerede i morgen.
[829-9999] Verdens højeste hus er 828 m. Det blev stående.
[1000-99999] Efter en kilometer tæller det som at flytte.
[1000-99999] Han er begyndt at tale dialekt.
[1000-99999] De lokale tror, han er derfra.
[1000-99999] Folk tager bussen så langt.
[1000-99999] Han havde nøglen i hånden hele vejen.
[1101-9999] Strøget er 1,1 km. Der er da butikker.
[1000-9999] Fire cifre. Ingen af dem har været så langt hjemmefra.
[20-99999] Frem og tilbage er {both} m. Han har klaret frem.
[] Døren var åben.
[] Han siger, det var huset, der gik.
[] Der var lys. Der var nummer på. Der var en måtte.
[] Han ville egentlig bare i seng.
[] Det havde været sværere med vilje.
`},fa:{caption:`متر از خونه‌ی خودش جلو زده`,dare:`تو بیشتر جلو بزن، ببینم.`,share:`من {n} متر از خونه‌ی خودم جلو زدم. تو بیشتر جلو بزن، ببینم:`,lines:`
[1-1] یه قدم برمی‌گشت، رسیده بود.
[7-7] خونه‌ش پلاک ۷ بود. فکر کرد یعنی ۷ متر اون‌ورتر.
[100-100] صد متر، نه یه وجب کمتر. خودش خبر نداره.
[1000-1000] هزار متر، نه یه وجب کمتر. کی وایساده شمرده؟
[1-49] سلام هم کرد. بعد رفت.
[1-49] تعارف کردیم بیاد تو. گفت مزاحم نمی‌شم.
[1-49] هنوز بوی شام به دماغش می‌خوره.
[1-49] گفت الان میام. ما هم باور کردیم.
[1-49] همسایه فکر کرد عمدیه.
[1-49] چراغ روشن بود. چشمش رو زد.
[46-149] برج آزادی ۴۵ متره. هیچ‌وقت هم گم نشده.
[50-149] گفت تو ترافیکم. پیاده بود.
[50-149] به همه‌ی سطل‌ها شب بخیر گفته.
[50-149] خونه رفته دنبالش.
[50-149] گفتیم بپیچ راست. پرسید راست کی؟
[50-149] شام گرم بود که رد شد.
[101-149] تو دوی صد متر، آخرش وای‌میسن.
[106-299] زمین فوتبال ۱۰۵ متره. گل هم نزد.
[150-299] کوچه‌ی خودمون تموم شد. رفت تو کوچه‌ی مردم.
[150-299] خونه اومد جلوش. از بغل اونم رد شد.
[150-299] تاکسی هم این‌قدر دور نمی‌زنه.
[150-299] از تیر چراغ آدرس پرسید. اونم سرش رو انداخت پایین.
[150-299] همیشه می‌گفت خونه‌مون سر راهه. راست می‌گفت.
[150-299] قرار بود چهار قدم راه باشه.
[300-599] در هنوز بازه. سوز میاد.
[300-599] خونه سه بار اومد جلوش. هر سه بار گفت ببخشید.
[300-599] چاییش سرد شد. یکی دیگه ریختیم.
[300-599] کسی مجبورش نکرد. همه‌ش کار خودشه.
[300-599] کلاهش می‌خواست برگرده.
[331-599] برج ایفل ۳۳۰ متره. از جلوی هیچ دری رد نشده.
[436-999] برج میلاد ۴۳۵ متره. اون سر جاش وایساده.
[600-999] با پست بفرستیمش ارزون‌تر درمیاد.
[600-999] شامش شد صبحونه.
[600-999] چایی سوم هم سرد شد.
[600-999] کد پستیش هم عوض شده.
[600-999] این دیگه میون‌بر نبود.
[600-999] حالا خونه داره آدرس می‌پرسه.
[829-9999] بلندترین برج دنیا ۸۲۸ متره. از جاش تکون نخورده.
[1000-99999] این دیگه پیاده‌روی نیست. اسباب‌کشیه.
[1000-99999] کم‌کم داره لهجه می‌گیره.
[1000-99999] این همه راه رفته، یه سوغاتی هم نگرفته.
[1000-99999] مردم این راه رو با اتوبوس می‌رن.
[1000-99999] اهل محل فکر می‌کنن بچه‌ی همون‌جاست.
[1000-9999] خیابون ولیعصر از اینم درازتره. هنوز جا داره.
[1000-9999] چهار رقمی شد. رقم‌ها هم پادرد گرفتن.
[20-99999] رفت و برگشتش {both} متره. رفتش رو رفته.
[] در باز بود.
[] می‌گه خونه جابه‌جا شده.
[] کلید هم دستش بود.
[] فقط می‌خواست بره بخوابه.
[] اگه عمدی بود، نمی‌تونست.
`}},ne=`https://majidkabir.github.io/hik/play/`,re=99999,ie=e=>q[e].lines.trim().split(`
`).map(e=>{let[,t=``,n=``,r=``]=/^\[(?:(\d+)-(\d+))?\] (.+?)\s*$/.exec(e)??[];return{text:r,from:t?+t:1,to:n?+n:re}}),ae=(e,t)=>e.from===e.to?30:e.to-e.from<1e3||t>=600&&e.from>=600?6:e.from>1?2.5:1.2;function J(t,n,r=0){let i=ie(t).filter(e=>n>=e.from&&n<=e.to).map((t,r)=>({l:t,at:e(n*7919+r*104729)()**(1/ae(t,n))})).sort((e,t)=>t.at-e.at);return X(t,i[r%i.length].l.text,n)}var Y=(e,t)=>e===`fa`?x(t):t,X=(e,t,n)=>t.replace(`{n}`,()=>Y(e,String(n))).replace(`{both}`,()=>Y(e,String(n*2))),oe=(e,t)=>`${X(e,q[e].share,t)} ${ne}?beat=${t}`,Z=(e,t,n=0)=>`${Y(e,String(t))} ${q[e].caption}. ${J(e,t,n)} ${q[e].dare}`,Q=3;function $(e,t,n=0,r=Q,i,a=document.createElement(`canvas`)){let o=a.getContext(`2d`);a.width=S.w*r,a.height=S.h*r,o.scale(r,r);let{caption:s,dare:c}=q[t];return te(o,{n:e,lang:t,turn:n,caption:s,dare:c,line:J(t,e,n),title:t===`fa`?`هیک`:`Hik`,hik:d(`HIK`)},i),a}function se(e,{n:t,lang:n,tr:r,send:i,tell:a,plane:o}){let s=document.createElement(`button`),c=document.createElement(`div`),l=document.createElement(`button`),u=document.createElement(`p`),d=document.createElement(`canvas`),f=0,p=!1;s.className=`paper`,c.className=`feet`,l.className=`big`,u.className=`said`,s.type=l.type=`button`,l.append(r(`send`),o(44)),d.setAttribute(`aria-hidden`,`true`);let m=()=>{$(t,n,f,Q,void 0,d),s.setAttribute(`aria-label`,Z(n,t,f)),u.textContent=``};s.addEventListener(`click`,()=>{f++,m(),a(Z(n,t,f))}),l.addEventListener(`click`,()=>{p||(p=!0,i(d,oe(n,t)).catch(()=>`closed`).then(e=>{p=!1,u.textContent=e===`copied`?r(`savedBoth`):e===`saved`?r(`savedOnly`):``,u.textContent&&a(u.textContent)}))}),m(),s.append(d),c.append(l,u),e.append(s,c),l.focus({preventScroll:!0})}export{se as openRecord,$ as recordPicture};