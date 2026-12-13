var no=Object.defineProperty;var ro=(e,t,i)=>t in e?no(e,t,{enumerable:!0,configurable:!0,writable:!0,value:i}):e[t]=i;var A=(e,t,i)=>ro(e,typeof t!="symbol"?t+"":t,i);(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))n(o);new MutationObserver(o=>{for(const r of o)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function i(o){const r={};return o.integrity&&(r.integrity=o.integrity),o.referrerPolicy&&(r.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?r.credentials="include":o.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(o){if(o.ep)return;o.ep=!0;const r=i(o);fetch(o.href,r)}})();const De={A2:110,B2:123.47,C3:130.81,D3:146.83,E3:164.81,F3:174.61,Fs3:185,G3:196,Gs3:207.65,A3:220,B3:246.94,C4:261.63,D4:293.66,E4:329.63,F4:349.23,Fs4:369.99,G4:392,Gs4:415.3,A4:440,B4:493.88,C5:523.25,D5:587.33,E5:659.25},ai=["A2",null,"E3","A2",null,"E3","F3",null,"C3","E3",null,"B2","D3",null,"A2","A2",null,"E3","B2",null,"E3","A2",null,"E3","F3",null,"C3","G3",null,"D3","A2",null,"E3","D3",null,"A2","F3",null,"D3","E3",null,"Gs3","E3",null,"B2","A2",null,"E3"],ao=[null,"A3","C4",null,"A3","E4",null,"A3","C4",null,"Gs3","B3",null,"F3","A3",null,"A3","C4",null,"Gs3","B3",null,"A3","C4",null,"A3","C4",null,"B3","D4",null,"C4","E4",null,"A3","D4",null,"A3","F4",null,"B3","E4",null,"Gs3","D4",null,"A3","C4"],lo=["E4",null,"C4","B3","A3",null,"A3",null,"C4","B3",null,null,"D4",null,"F4","E4","C4",null,"B3","C4","B3","A3",null,null,"C5",null,"A4","B4","G4",null,"A4",null,"E4","F4","D4",null,"C4","D4","F4","E4",null,"Gs4","E4","D4","B3","A3",null,null];class co{constructor(){A(this,"ctx",null);A(this,"bgmBus",null);A(this,"bgmTimer",null);A(this,"bgmStep",0);A(this,"bgmMood","shop");A(this,"muted",!1);A(this,"bgmOn",!0)}ensure(){if(this.muted||typeof window>"u")return null;if(!this.ctx){const t=window.AudioContext||window.webkitAudioContext;if(!t)return null;this.ctx=new t}return this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{}),this.ctx}ensureBgmBus(t){if(!this.bgmBus){const i=t.createBiquadFilter();i.type="lowpass",i.frequency.value=1480,i.Q.value=.7;const n=t.createGain();n.gain.value=.24,i.connect(n),n.connect(t.destination),this.bgmBus=i}return this.bgmBus}startBgm(){if(typeof window>"u"||this.muted||!this.bgmOn||!this.ensure()||this.bgmTimer!==null)return;const i=310;this.bgmTimer=window.setInterval(()=>{if(this.muted||!this.bgmOn){this.stopBgm();return}this.playBgmBeat()},i)}stopBgm(){this.bgmTimer!==null&&typeof window<"u"&&(window.clearInterval(this.bgmTimer),this.bgmTimer=null)}setMood(t){this.bgmMood=t}setMuted(t){this.muted=t,t?this.stopBgm():this.bgmOn&&this.startBgm()}toggleBgm(){return this.bgmOn=!this.bgmOn,this.bgmOn&&!this.muted?this.startBgm():this.stopBgm(),this.bgmOn}playBgmBeat(){const t=this.ensure();if(!t||t.state!=="running")return;const i=this.ensureBgmBus(t),n=this.bgmStep%ai.length;this.bgmStep++;const o=this.bgmMood==="tense"?.9438:1,r=t.currentTime,a=ai[n];a&&De[a]&&this.bgmPluck(t,i,De[a]*o,.42,"triangle",.14,r);const s=ao[n];s&&De[s]&&this.bgmPluck(t,i,De[s]*o,.28,"triangle",.085,r+.01);const d=lo[n];d&&De[d]&&this.bgmStep%96<72&&this.bgmReed(t,i,De[d]*o,.48,.06,r)}bgmPluck(t,i,n,o,r,a,s){const d=t.createOscillator(),l=t.createGain();d.type=r,d.frequency.setValueAtTime(n,s),l.gain.setValueAtTime(1e-4,s),l.gain.linearRampToValueAtTime(a,s+.012),l.gain.exponentialRampToValueAtTime(1e-4,s+o),d.connect(l),l.connect(i),d.start(s),d.stop(s+o+.02)}bgmReed(t,i,n,o,r,a){const s=t.createOscillator(),d=t.createGain();s.type="sine",s.frequency.setValueAtTime(n,a),d.gain.setValueAtTime(1e-4,a),d.gain.linearRampToValueAtTime(r,a+.055),d.gain.setValueAtTime(r*.8,a+o*.65),d.gain.exponentialRampToValueAtTime(1e-4,a+o),s.connect(d),d.connect(i),s.start(a),s.stop(a+o+.02)}tone(t,i,n="sine",o=.08,r=0,a){const s=this.ensure();if(!s)return;this.bgmOn&&this.bgmTimer===null&&this.startBgm();const d=s.currentTime+r,l=s.createOscillator(),c=s.createGain();l.type=n,l.frequency.setValueAtTime(t,d),a!==void 0&&l.frequency.exponentialRampToValueAtTime(Math.max(20,a),d+i),c.gain.setValueAtTime(1e-4,d),c.gain.linearRampToValueAtTime(o,d+.01),c.gain.exponentialRampToValueAtTime(1e-4,d+i),l.connect(c),c.connect(s.destination),l.start(d),l.stop(d+i+.02)}coin(){this.tone(1320,.14,"triangle",.075,0),this.tone(1760,.22,"sine",.065,.06)}tick(){this.tone(540,.035,"square",.025,0,320)}page(){this.tone(260,.08,"triangle",.04,0,420)}door(){this.tone(180,.16,"sine",.06,0,120),this.tone(240,.12,"triangle",.04,.07,190)}stamp(){this.tone(140,.18,"triangle",.1,0,65),this.tone(420,.08,"sine",.04,.05)}clash(){this.tone(680,.09,"sawtooth",.045,0,210)}fail(){this.tone(210,.24,"sawtooth",.06,0,115),this.tone(155,.28,"triangle",.07,.12,85)}fanfare(){this.tone(523,.15,"triangle",.07,0),this.tone(659,.15,"triangle",.07,.12),this.tone(784,.28,"triangle",.08,.24)}jackpot(){[1046,1318,1568,2093,1760,2349].forEach((i,n)=>this.tone(i,.18,"triangle",.08,n*.055)),this.tone(523,.45,"sine",.08,.28),this.tone(784,.45,"triangle",.07,.3)}bloodAwaken(){this.tone(110,.72,"triangle",.12,0,92),this.tone(164.8,.65,"sawtooth",.055,.04,158),this.tone(329.6,.52,"sine",.06,.14),this.tone(440,.48,"triangle",.05,.22)}busted(){this.tone(130,.22,"triangle",.14,0,52),this.tone(311,.24,"sawtooth",.07,.06,233),this.tone(233,.36,"sawtooth",.08,.18,138)}champFanfare(){this.tone(392,.18,"triangle",.08,0),this.tone(523.25,.18,"triangle",.085,.11),this.tone(659.25,.22,"triangle",.09,.22),this.tone(783.99,.55,"triangle",.1,.34),this.tone(1046.5,.6,"sine",.085,.36)}}const w=new co,uo={1:"粗劣",2:"普通",3:"精良",4:"史诗",5:"传说"},Pe=[{lv:0,key:"real",name:"真货",bookMul:1,realMul:1,seeRate:0,seeSharpRate:0,unlockCost:0,matCost:0,desc:"不贴假标，货真价实"},{lv:1,key:"old",name:"做旧",bookMul:1.6,realMul:.7,seeRate:.1,seeSharpRate:.35,unlockCost:0,matCost:5,desc:"旧铁冒充老货 —— 风险最低，溢价温和"},{lv:2,key:"gild",name:"镀金",bookMul:2.5,realMul:.45,seeRate:.18,seeSharpRate:.5,unlockCost:30,matCost:12,desc:"薄金水糊铁剑 —— 账面翻倍，进塔一碰就卷刃"},{lv:3,key:"master",name:"名匠仿造",bookMul:4,realMul:.25,seeRate:.28,seeSharpRate:.65,unlockCost:75,matCost:24,desc:"真印配废铁 —— 榨干钱袋的终极骗术，他必死在浅层"}],me={0:Pe[0],1:Pe[1],2:Pe[2],3:Pe[3]},ho={3:.03,4:.06,5:.08},vi=[{id:"w1",name:"生锈匕首",kind:"weapon",q:1,cls:["锐"],el:"无",atk:5,def:0,cost:10,dur:2,ic:"匕",desc:"便宜到令人发指 —— 贴上假标最划算的胚子"},{id:"w2",name:"短猎弓",kind:"weapon",q:2,cls:["锐"],el:"无",atk:10,def:0,cost:22,dur:3,ic:"弓",perk:"bow_range",desc:"远射先手：首层生存检定门槛 −10%"},{id:"w3",name:"铁剑",kind:"weapon",q:2,cls:["锐"],el:"无",atk:12,def:0,cost:26,dur:3,ic:"剑",desc:"塔下最常见的标配长剑，打石像鬼极易弹刀"},{id:"w4",name:"橡木法杖",kind:"weapon",q:2,cls:["法"],el:"火",atk:12,def:0,cost:30,dur:3,ic:"杖",desc:"附火元素，克制骸骨军团，但会被双头犬与熔岩巨像压制"},{id:"w5",name:"深潜灯",kind:"weapon",q:3,cls:["法","钝"],el:"光",atk:14,def:0,cost:65,dur:4,ic:"灯",perk:"lamp",minDay:8,desc:"进 5 层的门票：照破深渊之瞳迷雾并无视 5 层全部抗性"},{id:"w6",name:"战锤",kind:"weapon",q:3,cls:["钝"],el:"无",atk:18,def:0,cost:70,dur:3,ic:"锤",minDay:2,desc:"重钝破壳：敲石像鬼与巫妖的教科书解法"},{id:"w7",name:"冰晶法杖",kind:"weapon",q:3,cls:["法"],el:"冰",atk:20,def:0,cost:88,dur:3,ic:"冰",minDay:4,desc:"寒霜克制：克 3 层双头犬（并破其恐惧必杀）与 8 层熔岩巨像"},{id:"w8",name:"骨牙巨锤",kind:"weapon",q:3,cls:["钝"],el:"暗",atk:22,def:0,cost:100,dur:3,ic:"骨",perk:"dark_pierce",minDay:7,desc:"暗蚀穿透：使目标所有抗性减免效果减半"},{id:"w9",name:"雷神战锤",kind:"weapon",q:4,cls:["钝","法"],el:"雷",atk:30,def:0,cost:155,dur:4,ic:"雷",minDay:11,desc:"钝法双修：雷电不吃常规元素抗性，破深层多面手"},{id:"w10",name:"符文长剑",kind:"weapon",q:4,cls:["锐","法"],el:"雷",atk:28,def:0,cost:175,dur:4,ic:"符",minDay:11,desc:"锐法双修：法术被免疫或沉默时自动切换剑刃路径"},{id:"w11",name:"曙光之刃",kind:"weapon",q:4,cls:["锐"],el:"光",atk:32,def:0,cost:195,dur:4,ic:"曙",minDay:15,desc:"圣光高爆：单点输出极高，克制巫妖、深渊之瞳与美杜莎"},{id:"w12",name:"万象之杖",kind:"weapon",q:5,cls:["锐","钝","法"],el:"光",atk:42,def:0,cost:280,dur:5,ic:"万",perk:"omni",minDay:20,desc:"终局三修神器：锐/钝/法全适配，自动匹配怪物最弱路径并附半破抗性"},{id:"w13",name:"贪婪短剑",kind:"weapon",q:4,cls:["锐"],el:"暗",atk:22,def:0,cost:92,dur:2,ic:"贪",perk:"cursed_greed",blackMarket:!0,minDay:6,desc:"黑市诅咒：客人账面估值 ×1.8，但 3 层起令穿戴者防御 −40%"},{id:"w14",name:"噬魂巨斧",kind:"weapon",q:5,cls:["钝","锐"],el:"暗",atk:46,def:0,cost:240,dur:4,ic:"噬",perk:"cursed_axe",blackMarket:!0,minDay:16,desc:"黑市诅咒：无视一半抗性的恐怖巨斧，但战后回收耐久额外 −1"}],yi=[{id:"a1",name:"旧皮甲",kind:"armor",q:1,cls:["甲"],el:"无",atk:0,def:4,cost:10,dur:2,ic:"破",desc:"聊胜于无的破皮子 —— 凑槽位或给不想让他活太久的人"},{id:"a2",name:"皮甲",kind:"armor",q:2,cls:["甲"],el:"无",atk:0,def:9,cost:24,dur:3,ic:"皮",desc:"规整的基准皮甲，撑过浅层足够"},{id:"a3",name:"锁子甲",kind:"armor",q:3,cls:["甲"],el:"无",atk:0,def:16,cost:58,dur:3,ic:"锁",minDay:3,desc:"细密铁环织成，闯 3–4 层的保底护身符"},{id:"a4",name:"符文布袍",kind:"armor",q:3,cls:["甲"],el:"无",atk:0,def:13,cost:62,dur:3,ic:"袍",perk:"mage_robe",minDay:5,desc:"法师穿戴防御契合 ×1.4，且可抵御 9 层沉默压制"},{id:"a5",name:"秘银胸甲",kind:"armor",q:4,cls:["甲"],el:"无",atk:0,def:25,cost:135,dur:4,ic:"银",minDay:10,desc:"深层与养冠军核心防具，守卫披上它几乎不可击穿"}],xi=[{id:"c1",name:"磨刀石",kind:"item",q:2,cls:[],el:"无",atk:0,def:0,cost:14,dur:1,ic:"磨",eff:"atk",effVal:.22,desc:"一次性消耗：本趟有效攻击 +22%"},{id:"c2",name:"治疗药水",kind:"item",q:2,cls:[],el:"无",atk:0,def:0,cost:18,dur:1,ic:"药",eff:"heal",effVal:8,desc:"一次性消耗：本趟防御 +8，且险胜时不损装备耐久"},{id:"c3",name:"护盾符",kind:"item",q:3,cls:[],el:"无",atk:0,def:0,cost:26,dur:1,ic:"盾",eff:"shield",effVal:14,desc:"一次性消耗：本趟防御 +14，抵挡一次致命生存伤害"},{id:"c4",name:"冰霜符",kind:"item",q:3,cls:[],el:"冰",atk:0,def:0,cost:30,dur:1,ic:"霜",eff:"ice_ward",effVal:1.35,minDay:3,desc:"一次性消耗：免疫恐惧必杀，并对怕冰怪物附加 1.35× 寒霜伤害"},{id:"c5",name:"静心药剂",kind:"item",q:3,cls:[],el:"无",atk:0,def:0,cost:34,dur:1,ic:"静",eff:"calm",effVal:1,minDay:6,desc:"一次性消耗：彻底免疫石化凝视与法器沉默机制"},{id:"c6",name:"传送卷轴",kind:"item",q:4,cls:[],el:"无",atk:0,def:0,cost:42,dur:1,ic:"卷",eff:"escape",effVal:1,minDay:5,desc:"一次性消耗：检定失败不死，立刻传送逃生并带回全部装备"}],le=[...vi,...yi,...xi],P=Object.fromEntries(le.map(e=>[e.id,e])),oe=[{floor:1,name:"哥布林群",T:6,K:2,ic:"哥",weak:{钝:1.5},res:{},mech:"",mechDesc:"杂兵成群，谁都能过 —— 死在这里最亏（第 6 天起不回收装备）",drop:0,intel:[{tag:"弱点",short:"钝器 ×1.5",detail:"重棍抡下去比细刀更好清场",fakeText:"「它们最怕细匕首，抡锤子纯属浪费力气。」"},{tag:"抗性",short:"无显著抗性",detail:"随便什么家伙都能砍动",fakeText:"「表皮涂了黑油，普通铁刃根本砍不动。」"},{tag:"机制",short:"一哄而散",detail:"倒下几只其余就逃，威胁极低",fakeText:"「它们会在入口设伏，越往深处走越安全。」"}]},{floor:2,name:"石像鬼",T:18,K:11,ic:"石",weak:{钝:2,法:1.5},res:{锐:.3},mech:"petrify",mechDesc:"锐器弹刀（−70%）；残血石化期间钝/法伤害暴增",drop:55,intel:[{tag:"弱点",short:"钝器 ×2.0 / 法术 ×1.5",detail:"战锤、法杖都能敲碎石壳",fakeText:"「它石头里是空的，拿锋利铁剑一戳就碎。」"},{tag:"抗性",short:"锐器 −70%",detail:"长剑与匕首砍上去只会迸火星",fakeText:"「石像鬼根本没有硬壳，剑刃砍上去加倍疼。」"},{tag:"机制",short:"石化僵直",detail:"残血会短暂石化，此时更容易击碎",fakeText:"「它残血会逃跑，大胆追进下一层就行。」"}]},{floor:3,name:"双头犬",T:32,K:20,ic:"犬",weak:{冰:2},res:{火:.5},mech:"fear",mechDesc:"无冰系武器或冰霜符且未瞬杀时，狂暴恐惧令杀伤 K ×1.8",drop:85,intel:[{tag:"弱点",short:"冰 ×2.0",detail:"寒冰法杖或冰霜符能直接压死它",fakeText:"「双头犬怕火，带上火杖一烧就退。」"},{tag:"抗性",short:"火 −50%",detail:"火焰只会让它更躁动，伤害减半",fakeText:"「它浑身干毛，最怕火攻，绝不吃冰。」"},{tag:"机制",short:"狂暴恐惧",detail:"无冰系压制会触发高额恐惧反扑（K ×1.8）",fakeText:"「两颗头互相撕咬，硬扛三回合它自己就倒了。」"}]},{floor:4,name:"巫妖",T:50,K:32,ic:"妖",weak:{钝:2,光:1.8},res:{锐:.25,法:.25},mech:"summon",mechDesc:"锐器与纯法术均被削弱 75%；低输出拖久会被骷髅海耗死",drop:135,intel:[{tag:"弱点",short:"钝器 ×2.0 / 光 ×1.8",detail:"重锤与圣光是砸碎命匣的正解",fakeText:"「巫妖最怕法术对轰，钝器根本碰不到它。」"},{tag:"抗性",short:"锐器 −75% / 法术 −75%",detail:"普通剑刃与纯法术几乎刮痧",fakeText:"「它没穿护甲，拿长剑或法杖随便一发就倒。」"},{tag:"机制",short:"残血招骸",detail:"输出不足会被召唤骷髅活活围死",fakeText:"「残血时它会跪地求饶，慢慢磨就行。」"}]},{floor:5,name:"深渊之瞳",T:74,K:46,ic:"瞳",weak:{光:2},res:{火:.7,冰:.7,雷:.7,光:.7,暗:.7},mech:"fear",mechDesc:"无「深潜灯」照破迷雾则输出再打五折；携灯无视本层全抗性",drop:215,intel:[{tag:"弱点",short:"光 ×2.0 / 深潜灯破雾",detail:"持深潜灯可完全无视本层迷雾与元素抗性",fakeText:"「千万别点灯，亮光会把深渊之瞳彻底激怒。」"},{tag:"抗性",short:"全元素 −30% + 迷雾 −50%",detail:"不点灯进 5 层等于蒙眼挨打",fakeText:"「这层视野极好，元素法术能打全额伤害。」"},{tag:"机制",short:"凝视恐惧",detail:"无冰霜符压制时凝视会抬高生存威胁（K ×1.35）",fakeText:"「它只是个死靶子，盯着它看也不会受伤。」"}]},{floor:6,name:"骸骨军团",T:96,K:52,ic:"骸",weak:{钝:1.6,火:1.5},res:{锐:.5},mech:"summon",mechDesc:"骨群压境：锐器卡骨减半，钝器与烈火可迅速清场",drop:290,intel:[{tag:"弱点",short:"钝器 ×1.6 / 火 ×1.5",detail:"大锤横扫与火杖灼烧最克骨海",fakeText:"「骨头脆得很，细剑挑断关节最省力。」"},{tag:"抗性",short:"锐器 −50%",detail:"刀剑容易卡在肋骨缝里",fakeText:"「它们不怕钝击，锤子砸上去会弹开。」"},{tag:"机制",short:"波次叠加",detail:"输出不够稳会被尸海耗死",fakeText:"「每次只有三五只散兵，完全不用担心防御。」"}]},{floor:7,name:"石化美杜莎",T:118,K:64,ic:"蛇",weak:{法:1.8,光:1.8},res:{锐:.45,钝:.45},mech:"petrify",mechDesc:"物理减伤 55%；无静心药剂时石化凝视令本层防御 D ×0.72",drop:340,intel:[{tag:"弱点",short:"法术 ×1.8 / 光 ×1.8",detail:"法器与圣光能绕过鳞甲重创她",fakeText:"「美杜莎完全免疫法术，只能贴身硬砍。」"},{tag:"抗性",short:"物理 −55%",detail:"锐器与钝器都被蛇鳞挡去大半",fakeText:"「她的鳞片早脱光了，物理砍上去特别疼。」"},{tag:"机制",short:"石化凝视",detail:"未服静心药剂将被削减 28% 防御",fakeText:"「只要低头冲上去，凝视根本不起作用。」"}]},{floor:8,name:"熔岩巨像",T:140,K:76,ic:"岩",weak:{冰:2},res:{火:.2,钝:.7},mech:"",mechDesc:"烈焰免疫 80%，唯冰霜可令其碎裂",drop:390,intel:[{tag:"弱点",short:"冰 ×2.0",detail:"寒冰系能瞬间浇脆岩壳",fakeText:"「以毒攻毒，用火杖把它烧化就行。」"},{tag:"抗性",short:"火 −80% / 钝器 −30%",detail:"火系几乎归零",fakeText:"「熔岩怕重锤砸击，拿锤子稳过。」"},{tag:"机制",short:"灼热光环",detail:"高杀伤 K，防不够会直接融化",fakeText:"「它动作极慢，根本打不中人，不用穿甲。」"}]},{floor:9,name:"虚空祭司",T:162,K:86,ic:"虚",weak:{钝:1.8},res:{火:.55,冰:.55,雷:.55,光:.55,暗:.55},mech:"silence",mechDesc:"无静心药剂或符文布袍时开场沉默纯法器（法器伤害 ×0.25）",drop:440,intel:[{tag:"弱点",short:"钝器 ×1.8",detail:"重钝物理敲击最克制虚空法盾",fakeText:"「虚空祭司纯靠法术对拼才能赢。」"},{tag:"抗性",short:"全元素 −45%",detail:"一切元素伤害都被虚空吞去近半",fakeText:"「它极其脆弱，所有元素伤害翻倍。」"},{tag:"机制",short:"开场沉默",detail:"未带静心药剂/符文布袍则纯法器瘫痪",fakeText:"「它开场要吟唱六秒，法师正好全技能轰死。」"}]},{floor:10,name:"深渊之心",T:185,K:96,ic:"心",weak:{},res:{锐:.35,钝:.35,法:.35},mech:"fear",mechDesc:"全抗 65% + 恐惧压制（K ×1.25）；图鉴 ≥20 条可大幅削弱抗性并触发破防",drop:550,intel:[{tag:"弱点",short:"全知攻略破防",detail:"集齐 20 条以上图鉴可看穿弱点、削弱其全抗性",fakeText:"「它根本没有防御，冲进去砍一刀就赢。」"},{tag:"抗性",short:"全抗性 65%",detail:"未破防时一切伤害削至三成半；暗属性可再减半",fakeText:"「它抗性极低，普通铁剑都能切开。」"},{tag:"机制",short:"深渊恐惧",detail:"深渊压制 K ×1.25，带冰霜符或顶级防具可稳过",fakeText:"「它只会待在原地发呆，不穿甲也能过。」"}]}];Object.fromEntries(oe.map(e=>[e.floor,e]));function he(e){return e<=4?3:e<=9?4:e<=15?5:e<=21?6:e<=27?7:10}const Me=[{id:"剑士",code:"sword",av:"剑",color:"#8a5240",atk:8,def:5,magic:0,budget:255,slots:["weapon","armor"],fit:{锐:1.3,钝:1,法:.7,甲:1},mechName:"无短板",baseSummary:"钱袋充裕 · 攻防均衡 · 兵 + 甲",mechSummary:"没花招，但锐器钝器皆可驾驭，最稳的深层胚子"},{id:"守卫",code:"guard",av:"盾",color:"#4c6278",atk:3,def:10,magic:0,budget:225,slots:["weapon","armor","armor"],fit:{锐:.7,钝:1,法:.7,甲:1.3},mechName:"盾击苦战",baseSummary:"钱袋中等 · 防高攻低 · 兵 + 甲 + 甲",mechSummary:"防御的 55% 折算攻击；输出差一口气也能靠盾硬顶苦战通过"},{id:"法师",code:"mage",av:"法",color:"#64528a",atk:2,def:2,magic:10,budget:315,slots:["weapon","armor","item"],fit:{锐:.7,钝:.7,法:1.3,甲:1},mechName:"奥术过载",baseSummary:"钱袋最鼓 · 极高法爆脆身板 · 兵 + 甲 + 符",mechSummary:"起手爆发 ×2.5，极易瞬杀跳过生存检定；一旦秒不掉就会碎"},{id:"盗贼",code:"thief",av:"匕",color:"#487058",atk:7,def:2,magic:0,budget:195,slots:["weapon","item"],fit:{锐:1.3,钝:.7,法:1,甲:.7},mechName:"潜行脱身",baseSummary:"钱袋偏紧 · 高攻无甲 · 兵 + 符",mechSummary:"首遇绝境绕道潜行，再遇才逃（丢半数装备但常顺手摸回情报）"},{id:"游侠",code:"ranger",av:"弓",color:"#786240",atk:6,def:3,magic:2,budget:235,slots:["weapon","armor","item"],fit:{锐:1,钝:.7,法:1.3,甲:1},mechName:"远射风筝",baseSummary:"钱袋中等 · 锐法皆通 · 兵 + 甲 + 符",mechSummary:"拉远距离接战，每层生存检定门槛降低 20%"}],we=Object.fromEntries(Me.map(e=>[e.id,e])),_e=[{id:"贪婪",code:"greed",bgHex:"#8a6f1a",edgeHex:"#c9a227",goodsK:1.45,defGoodsK:1.45,tol:85,freeYields:2,extraSlots:1,amb:1,gull:0,intelK:1.35,intelTol:80,ripTol:0,atkMul:1,killMul:1.5,noInspect:!0,blab:!0,bundleFrenzy:!0,temperLine:"见了好货就挪不开眼，价钱好商量，且爱往兜里塞满。"},{id:"自负",code:"pride",bgHex:"#8a322c",edgeHex:"#b8443c",goodsK:1.22,defGoodsK:1.22,tol:58,freeYields:1,extraSlots:1,amb:2,gull:0,intelK:0,intelTol:0,ripTol:0,atkMul:1.15,killMul:1.35,noArmor:!0,noIntel:!0,hateCheap:!0,temperLine:"只认最体面的家伙 —— 护甲是给胆小鬼穿的，太便宜反而看不起。"},{id:"精明",code:"smart",bgHex:"#3f5a45",edgeHex:"#5c8a63",goodsK:1,defGoodsK:1,tol:45,freeYields:1,extraSlots:0,amb:0,gull:0,intelK:.9,intelTol:45,ripTol:0,atkMul:1,killMul:1.5,sharp:!0,noRip:!0,tipster:!0,temperLine:"从不急着点头，先掂量成色再看价码。"},{id:"谨慎",code:"care",bgHex:"#3f5468",edgeHex:"#5a7a8c",goodsK:.82,defGoodsK:1.12,tol:32,freeYields:0,extraSlots:0,amb:0,gull:2,intelK:1.25,intelTol:99,ripTol:40,atkMul:.95,killMul:1.6,mustIntel:!0,careExpose:!0,temperLine:"买刀剑抠门得很，唯独肯在护身和消息上掏钱。"}],K=Object.fromEntries(_e.map(e=>[e.id,e])),fo=["断剑杰克","独眼罗杰","抠门汤姆","铁锤巴特","铜板比尔","哑巴格雷","大胡子汉斯","老实霍克","歪帽皮特","急脚尼克","冷脸奥托","瘦猴里奥","瘸腿芬恩","酒鬼布朗","长腿凯特","灰袍莫林","半壶麦尔","憨厚布鲁","笑面维克","瞎砍卡尔","烂盾艾德","吝啬罗宾","破靴山姆","秃头乔治","欠账费利","酸嘴沃尔","铁牙格鲁","逃兵米勒","迷路阿瑟","碎甲诺曼","孤狼雷恩","银发莉娜"],po=["进门先把货架数了一遍，然后才看掌柜","靴子上还沾着上一层的灰，坚称是泥路上蹭的","把钱袋攥出了褶子，还是问了三遍价","推门时把武器举得太高，结结实实敲到了门梁","先问能不能开收据，再问能不能抹零头","斗篷袖口磨得发亮，偏说这是家族传下来的","进门先踢了踢门槛，像是在试木头结不结实","把头盔夹在腋下，一路上压根没戴过","数金币数到一半忘了数到哪，干脆从头再来","对着墙上的价目板点了点头，仿佛真看懂了","腰间挂了三个空皮袋，说万一战利品装不下","进门第一眼先找后门通向哪条巷子","剑鞘上刻着别人的名字，说是酒馆赌赢的","每开口讲价前都要先清两声嗓子","把披风反过来穿，说是里面那面还算体面","问完价又小声确认了一遍，生怕听错了数","靴带系了三回，迈进门还是散着","盯着架上那件泛金光的货看了很久，一言不发","口袋里露出半张酒馆欠条，赶紧又塞了回去","嘴上说是路过，其实这周已经路过了四回","背着把油布伞，可高塔里面从不下雨","握手前先把皮手套摘了，谈完又郑重戴回去","一进门就夸柜台橡木扎实，却不夸架上的货","把名字草草写在手心，临了还是没报出口","总提他师父下过深层，却说不清倒在了哪层","每走两步就回头张望一眼半掩的木门","钱袋瘪得厉害，铜扣却擦得锃亮","腰带挂着七只空药瓶，说是留着装泉水","进门前借着铜灯照了照领口，才推门进来","极其认真地打听塔里到底有没有歇脚的茅房","站在天平前盯了半晌，怀疑你动了砝码手脚","把手按在刀柄上，可那柄刀连刃都没开"],ko=[["剑士","贪婪"],["游侠","谨慎"],["法师","贪婪"]],mo={贪婪:[1,2],自负:[1,2],精明:[2,2],谨慎:[2,2]},bo={贪婪:99,自负:99,精明:1,谨慎:1},go={自负:{tag:"当场折断",line:"「这堆破铁也配跟着我？」他当着你的面把旧家伙掰成两截，头也不回地丢进墙角。"},贪婪:{tag:"寄回残货",line:"「这件先寄你柜台 —— 我下趟还来！」他把身上最寒酸的一件塞回给你，眼睛早盯住了新货。"},精明:{tag:"半价回购",line:"「这件我还护得好好的，按当初成交价的一半 —— {P}G，你收不收？」他报得比你账本还准。",limit:"「一趟只谈一件旧货。」他稳稳按住钱袋。"},谨慎:{tag:"悄悄收起",line:"他一声没吭，只是把旧的那件悄悄拢进斗篷里。等你盘点时，只剩柜台空着。"}},lt={自负:{line:"「记住老子的名号 —— {name}！」他一脚顶开橡木门，嗓门震得烛火直晃。"},谨慎:{line:"「多谢掌柜……呃，我是说，{name} 不该多嘴。」他赶紧把钱袋勒紧。"},精明:{line:'两个小咕噜从他衣兜里摸出一块沾灰的铜牌：<b>{name}</b>。<br><span class="dim-note">你头一回知道他叫什么 —— 也是在名录上用红笔划掉他的那一刻。</span>'}},vo=[{k:"carry",t:"携带件数"},{k:"buy",t:"购买偏好"},{k:"gprice",t:"货物讲价"},{k:"iprice",t:"情报态度"},{k:"fake",t:"赝品反应"},{k:"floor",t:"进塔做派"}],yo={贪婪:{carry:"比职业常规槽多背一件，爱买满",buy:"来者不拒，越买越上头；消息也肯高价收",gprice:"价钱好商量，容忍度极宽",iprice:"转头就到处炫耀 —— 这条行情立刻大跌",fake:"光看卖相不验货",floor:"总想多贪一层，容易冲过头"},自负:{carry:"护甲槽彻底作废，腾出来多带一件攻具/耗材",buy:"绝不穿甲，绝不买情报，只认体面贵货",gprice:"报得太便宜反而觉得你轻视他",iprice:"一概拒收",fake:"按常规眼力掂量",floor:"出手最狠、极易瞬杀，但也最爱死冲深层"},精明:{carry:"严格按职业槽位配装",buy:"只认实货，不接宰客档",gprice:"溢价略高便推回，谈崩让步会当场验货",iprice:"假消息几乎必当场识破；真消息活着回来会分红",fake:"眼毒心细，极易当场掂出猫腻",floor:"极其克制，绝不轻易越过自身极限"},谨慎:{carry:"严格按职业槽位配装",buy:"武器砍价极抠，防具/消耗品和情报却舍得花钱",gprice:"不给免费让步，超底线转身就走",iprice:"消息必买且绝不外传；但假消息会让他死得极深并牵连店誉",fake:"按常规眼力掂量",floor:"平时步步为营，一旦轻信假消息便毫无刹车"}},At=30,li=[5,10,15,20,25,30],Ie={5:450,10:850,15:1350,20:2100,25:2950,30:3650},xo=.012,wo=1.45,wi=35,$o=2,$i=7,Mo=[58,96,108],Mi=.6,So=.78,Lo=.92,Dt=2,To=.4,Ft=-4,Si=-5,Rt=[{k:.75,name:"友情价",desc:"卖个人情，极易成交"},{k:1,name:"行情价",desc:"公事公办，照规矩来"},{k:1.45,name:"宰客价",desc:"往死里要 —— 成了暴利，崩了白搭"}],Co=130,_o=45,Bo=5,Go=.18,Kt=28,Ao=9,di=1,Do=2,Fe=[{min:85,name:"门庭若市",color:"#5c8a63",desc:"塔下人人夸这家铺子稳当，熟客争相登门。",cust:4,buy:5,pk:1.15},{min:70,name:"有口皆碑",color:"#5c8a63",desc:"活着回来的人替你传名 —— 老主顾开始带钱回头。",cust:4,buy:4,pk:1.06},{min:50,name:"过得去",color:"#c9a227",desc:"没人吹捧，也没人骂街。",cust:4,buy:3,pk:1},{min:30,name:"闲话渐起",color:"#c9a227",desc:"酒馆里已经有人嘀咕你卖假货的事。",cust:3,buy:3,pk:.85},{min:20,name:"风评转坏",color:"#b8443c",desc:"客人少了，肯掏的钱也薄了一截。",cust:2,buy:2,pk:.68},{min:0,name:"人人喊打",color:"#b8443c",desc:"门可罗雀 —— 连头一个上门的都带着放大镜试探。",cust:2,buy:2,pk:.5}],I={live:2,liveKind:1,intelTrue:1,volTrue:2,intelFake:-3,volFake:-$i,fakePass:-2,fakeCaught:-6,refuse:-1,pawn:-1,stainCap:40,stainFake:1,stainIntel:2,stainVol:4,clean:2,cleanNeed:3,cleanLow:3,cellar:-1,cellarNeed:3,waryRep:20,warySee:.06,waryChance:.55,vipRep:70,vipPurse:1.28},Po=[{id:"A",name:"柜 台",tone:"white",desc:"正经生意 —— 名声越响，客流与钱袋越厚"},{id:"B",name:"暗 室",tone:"neutral",desc:"消息生意 —— 整理攻略、安插眼线，谁都需要"},{id:"C",name:"地 窖",tone:"black",desc:"见不得光的活计 —— 只有名声臭下来才搭得起"},{id:"D",name:"铺 面",tone:"neutral",desc:"周转与底牌 —— 省下的金币就是赚到的"}],ot=[{id:"A1",line:"A",name:"擦亮柜台",cost:500,repMin:45,day:2,desc:"货物讲价容差 <b>×1.5</b> —— 同一件货能吃下更高的价",quote:"一块绒布、一盏油灯。光从你这边打过去，铁器就显得更利。"},{id:"A2",line:"A",name:"雇个伙计",cost:1100,repMin:55,day:6,desc:"每日进货上限 <b>+1</b> · 货架容量 <b>+2 格</b> · 钱袋 <b>+8%</b> · 解锁<b>老客记忆价</b>",quote:"伙计帮你记熟客上次肯掏多少钱，还能多摆两格货，省心又多赚。"},{id:"A3",line:"A",name:"金字招牌",cost:2050,repMin:65,day:10,desc:"每日多 <b>1 位</b>客人 · 钱袋再 <b>+8%</b> · <b>每日首位客升级豪客(+22%钱袋)</b>",quote:"整条塔下街都认这块牌子 —— 名声终于能直接换来一掷千金的豪客。"},{id:"B0",line:"B",name:"后门暗窗",cost:160,day:4,desc:"解锁<b>地下生死盘口</b> —— 送客进塔前可顺手押注死层/生还，一命三吃！",quote:"在后墙砖缝凿出一掌宽的暗窗，窗外就是后巷地下赌坊的筹码盘。"},{id:"B1",line:"B",name:"装订台",cost:500,day:3,desc:"整册《怪物攻略》售价倍率 <b>×1.45 → ×1.90</b> · 解锁魔改<b>【招怪响铃穗】</b>",quote:"三张散页用火漆装订成册，分量和身价立刻翻了一截。"},{id:"B2",line:"B",name:"线人网",cost:1e3,day:7,desc:"客人活着回来也有 <b>50%</b> 带回情报 · 情报商每日可补 <b>2</b> 条",quote:"酒馆里花点小钱，活着走出塔门的人嘴里自然会漏出风声。"},{id:"B3",line:"B",name:"消息铺子",cost:1850,day:10,desc:"情报三档售价 <b>×1.35</b> · 容差 <b>+20</b> · <b>装订整册免火漆工本费</b>",quote:"消息卖的不是字，是他心里的怕。铺子越像样，他越肯掏钱。"},{id:"C1",line:"C",name:"做旧炉台",cost:360,repMax:68,day:2,desc:"三档赝品工艺<b>永久免费解锁</b> · 耗材费<b>减半</b> · 解锁魔改<b>【涂油防损蜡】【抹毒锈刃】</b>",quote:"一炉炭灰、几把酸刷。手艺捏在自己手里，不再受外人盘剥。"},{id:"C2",line:"C",name:"镀金熔炉",cost:980,repMax:50,day:7,desc:"赝品账面再 <b>×1.15</b> · 解锁魔改<b>【招怪响铃穗】【黏手诅咒胶】</b>",quote:"金水薄薄镀上一层，烛火下连老兵都分不出真假。"},{id:"C3",line:"C",name:"仿造名印",cost:1700,repMax:38,day:10,desc:"赝品识破率 <b>×0.65</b> · 骗成风评代价 <b>−2 → −1</b> · <b>全黑心魔改半价</b>",quote:"货是假的，印是真的 —— 出了事连工会也说不清。"},{id:"D1",line:"D",name:"暗格金库",cost:820,day:3,desc:"每期房租 <b>−12%</b> · 全季欠租宽限 <b>2 → 3 次</b>",quote:"砖墙里掏出的铁箱。收租官敲门时，你腰杆能挺直三分。"},{id:"D2",line:"D",name:"后门当铺",cost:1300,day:8,desc:"存货变现 <b>四折 → 六二折</b> · 货架容量 <b>+3 格</b> · 拆设施 <b>55%</b> · 封杀少 1 天",quote:"后门那条黑巷，半夜也总有不问来路的收货人。"}],Vt=Object.fromEntries(ot.map(e=>[e.id,e])),re={tol:1.5,purse:1.08,volMul:1.9,broker:2,intelP:1.35,intelTol:20,fakeCost:.5,fakeBook:1.15,fakeRep:1,rentCut:.12,pawn:.62,salvage:.4,salvageUp:.55,ban:2,liveIntel:.5,fleeIntel:.25},Eo=[{id:"ev_discount",title:"货郎急着脱手",desc:"后门商队赶着出城，今天所有进货一律 <b>75 折</b>。",minDay:4,kind:"discount"},{id:"ev_rush",title:"酒馆悬赏热潮",desc:"昨晚有人吹嘘在塔里捡了大便宜 —— 今日额外多来 <b>1 位客人</b>，且全员钱袋 <b>+15%</b>。",minDay:6,kind:"rush"},{id:"ev_gargoyle",title:"石像鬼躁动",desc:"2 层异动，工会提高了悬赏：今日倒在 2 层的掉落 <b>+35G</b>，进货必刷一把战锤。",minDay:5,kind:"gargoyle_bounty"},{id:"ev_frost",title:"寒潮袭塔",desc:"塔内寒气外溢，冰系与防寒装备行情走高：今日冰系货品建议价 <b>+25%</b>。",minDay:8,kind:"frost_wave"},{id:"ev_inspect",title:"工会暗探巡街",desc:"工会巡查官敲响柜台，盯着你的账本和地窖门 —— 你打算怎么打发？",minDay:11,kind:"guild_inspect"},{id:"ev_box",title:"无主遗物箱",desc:"抬尸人半夜送来一口带锁铁箱，开口要 <b>85G</b> —— 里面多半躺着一件高阶装备。",minDay:9,kind:"mystery_box"},{id:"ev_rumor",title:"酒馆流言",desc:"一位游吟诗人愿意收 <b>70G</b> 替你在酒馆里唱两首好听的，洗回 <b>+6 风评</b>。",minDay:7,kind:"rumor"}],Li=[{id:"mastermind",name:"幕 后 黑 手",hint:"四张商会密约拼合在一起——原来锁妖塔本就是商会拉动装备内需的绞肉机，而今整条塔下街改姓了你。",tip:"跨季集齐 4 张商会密约残页并撑满 30 天解锁隐藏终极结局。",legacyReward:6},{id:"champion",name:"深 渊 的 另 一 边",hint:"卖了三十天的死人，最后靠一个活人把塔走穿了。",tip:"让同一个携装出征的活人连胜五次，并在第 28 天踏穿第 10 层。",legacyReward:5},{id:"godfather",name:"暗 街 教 父",hint:"塔下街不再有人骂你黑心——因为没人敢。凶器挂满木墙，赌盘听你号令，连收租官进门都得先鞠一躬。",tip:"走黑道极恶路线（风评 ≤ 35）且建成 ≥ 2 项地窖设施，并满足盘口盈利 ≥ 600G 或供奉 ≥ 1 件传世凶器。",legacyReward:4},{id:"abyss",name:"深 渊 攻 略",hint:"你比高塔更了解高塔。",tip:"集齐至少 22 条怪物情报，把塔里的秘密全部装进册子。",legacyReward:3},{id:"estate",name:"黑 店 之 名",hint:"钱花出去才是店，攥在手里只是数字。",tip:"建成至少 7 项后屋设施，让这间铺子名震塔下。",legacyReward:3},{id:"buyout",name:"金 盆 洗 手",hint:"攒够一笔横财，把这家铺子盘了出去。",tip:"第 30 天交完终期房租后，手上留存至少 6,000G。",legacyReward:2},{id:"plain",name:"平 淡 收 摊",hint:"没发大财，也没被封门，高塔依然矗立。",tip:"撑过完整的三十个日夜。",legacyReward:1},{id:"bust",name:"查 封",hint:"交不出房租，工会把铁锁挂上了橡木门。",tip:"别让金箱在收租日见底。",legacyReward:1}],Ti=[{id:"extraStock",name:"加宽货架",cost:2,desc:"清晨进货可选货品 6 → 7 件"},{id:"startCash",name:"祖传私房钱",cost:2,desc:"开局初始金币 380G → 480G"},{id:"memoryPrice",name:"老账房记性",cost:2,desc:"开局即记住老客上次成交价（无需等雇伙计）"},{id:"craftMastery",name:"镀金旧手艺",cost:3,desc:"开局即解锁「镀金」工艺，省去 30G 解锁费"},{id:"blackMarket",name:"黑市暗线",cost:4,desc:"解锁 2 件黑市诅咒武器进入进货池（贪婪短剑 / 噬魂巨斧）"},{id:"upgradeDiscount",name:"熟人包工队",cost:4,desc:"所有后屋设施建造费用永久 −10%"}],Io={sell:"卖 货",intel:"情 报",vol:"整 册",fake:"赝 品",buy:"进 货",pawn:"典 当",up:"后 屋",rent:"房 租",drop:"回 收",exped:"出 征",rep:"名 声",event:"风 声",bet:"盘 口",mod:"魔 改",gollum:"咕 噜",loan:"赊 账",misc:"杂 项"};function Y(e,t,i){return Math.max(t,Math.min(i,e))}function N(e,t=Math.random){return e[Math.floor(t()*e.length)]}function ne(e,t){const i=e.inv[t];return i?P[i.id]:void 0}function se(e){return Object.values(e.inv).filter(t=>!t.out)}function V(e,t){var i;return((i=e.inv[t])==null?void 0:i.fake)??0}function ke(e){let t=0;for(const i of Object.values(e.codex))for(const n of i)n&&t++;return t}function Qt(e,t){const i=e.codex[t];return!!(i&&i[0]&&i[1]&&i[2])}function $e(e){return!e.skipTutor&&e.day<=1}function Ci(e){return!e.skipTutor&&e.day<=2}function q(e,t){return!!e.up[t]}function Xe(e){return Object.values(e.up).filter(Boolean).length}function Mt(e,t){let i=0;for(const[n,o]of Object.entries(e.up))o&&n.startsWith(t)&&i++;return i}function Fo(e){return q(e,"A1")?re.tol:1}function Ro(e){return q(e,"A2")?1:0}function qo(e){return(q(e,"A2")?re.purse:1)*(q(e,"A3")?re.purse:1)}function Oo(e){return q(e,"A3")?1:0}function jo(e){return q(e,"B1")?re.volMul:wo}function _i(e){return q(e,"B2")?re.broker:1}function Bi(e){return q(e,"B3")?re.intelP:1}function No(e){return q(e,"B3")?re.intelTol:0}function Uo(e){return q(e,"C1")?re.fakeCost:1}function Wo(e){return q(e,"C2")?re.fakeBook:1}function Ho(e){return q(e,"C3")?.65:1}function Yt(e){return 7+(q(e,"A2")?2:0)+(q(e,"D2")?3:0)}function Oe(e){return e>=8&&e<=9?"gold_rush":e>=16&&e<=18?"crackdown":e>=24&&e<=26?"reckoning":"normal"}function Gi(e){return q(e,"C3")?re.fakeRep:Math.abs(I.fakePass)}function gt(e){return q(e,"D1")?1-re.rentCut:1}function St(e){return q(e,"D2")?re.pawn:.4}function Je(e){return 2+(q(e,"D1")?1:0)}function ci(e){return q(e,"D2")?re.ban:3}function Ai(e){return q(e,"D2")?re.salvageUp:re.salvage}function Xt(e,t){return t!=null&&t.perks.upgradeDiscount?Math.round(e*.9):e}function Lt(e){for(let t=0;t<Fe.length;t++)if(e>=Fe[t].min)return t;return Fe.length-1}function Di(e){return Fe[Lt(e.rep)]}function Tt(e){return 100-Math.min(I.stainCap,e.stain)}function Pi(e){return e.rep<I.waryRep}function Jt(e){var y,v,m,f,$;const t=Di(e),i=((y=e.dayEvent)==null?void 0:y.kind)==="rush"?1:0,n=((v=e.dayEvent)==null?void 0:v.kind)==="rush"?1.15:1,o=Oe(e.day),r=o==="gold_rush"?1:0,a=o==="gold_rush"?1.2:o==="crackdown"?.95:o==="reckoning"?1.25:1,s=(m=e.gollum)!=null&&m.extraGreedTomorrow?1:0,d=1+Math.min(3,((f=e.enshrined)==null?void 0:f.length)??0)*.08,l=($=e.contracts)!=null&&$.includes("loan_street")?.8:1,c=!e.skipTutor&&e.day===1,u=c?2:e.originStyle==="blade_smith"?1:t.buy+Ro(e),h=e.rep<=35||e.originStyle==="fake_lord",k=!c&&e.day>=5&&h?3:0,b=e.originStyle==="fake_lord"?Math.max(.85,t.pk):h&&e.day>=5?Math.max(.78,t.pk):t.pk;return{cust:c?3:Math.max(k,t.cust)+Oo(e)+i+r+s,buy:u,pk:b*qo(e)*n*a*d*l}}function Zo(e){return 1+Math.max(0,e-1)*xo}function qt(e){for(let i=e.day;i<=30;i++)if(!(i===e.day&&e.phase!=="rent")&&Ie[i]){const n=Math.round(Ie[i]*gt(e));return{day:i,base:n,due:n+e.debt}}const t=Math.round(Ie[30]*gt(e));return{day:30,base:t,due:t+e.debt}}function Ei(e){return Co+e*_o}function ut(e){return Mo[e]??65}function Ii(e){return e<=0?1:e===1?.72:e===2?.48:.3}function st(e,t){return e.roster.find(i=>i.rid===t)}function ce(e,t){return t?st(e,t.rid):void 0}function nt(e){return e&&e.known?e.name:"陌生的"}function ze(e,t){return nt(ce(e,t))}function J(e,t){return t?`${ze(e,t)} · ${t.cls}·${t.trait}`:""}function S(e,t){const i={d:e.day,k:t.k,t:t.t,v:t.v??0,r:t.r??0,who:t.who??"",note:t.note??"",journalOnly:t.journalOnly};t.journalOnly||e.ledger.push(i),e.journal.push(i)}function Be(e,t){if(t<=0)return;e.stain+=t;const i=Tt(e);e.rep>i&&(e.rep=i)}function O(e,t,i,n=""){if(!t||e.originStyle==="fake_lord"&&t>0)return 0;const o=Tt(e),r=Math.min(e.rep,o);e.rep=Y(r+t,0,o);const a=Math.round((e.rep-r)*100)/100;return Math.abs(a)>=.01&&(e.repLog.push({v:a,t:i}),S(e,{k:"rep",t:i,v:0,r:a,who:n,journalOnly:!0})),a}function ye(e,t){e.unlockedRows[t]||(e.unlockedRows[t]=e.day)}function Fi(e,t,i=null){const n=we[t.cls],o=K[t.trait],r=n.slots.map(d=>({kind:d,uid:null,dead:!!(o.noArmor&&d==="armor")}));for(let d=0;d<o.extraSlots;d++)r.push({kind:"any",uid:null,dead:!1});const a=i!==null?[...t.bought,i]:[...t.bought],s=[];for(const d of a){const l=ne(e,d);if(!l)continue;const c=r.find(u=>!u.dead&&u.kind===l.kind&&u.uid===null);c?c.uid=d:s.push(d)}for(const d of s){const l=ne(e,d);if(!l||o.noArmor&&l.kind==="armor")continue;const c=r.find(u=>!u.dead&&u.kind==="any"&&u.uid===null);c&&(c.uid=d)}return r}function Ct(e,t,i){return K[t.trait].noArmor&&i.kind==="armor"?!1:Fi(e,t,null).some(r=>!r.dead&&r.uid===null&&(r.kind===i.kind||r.kind==="any"))}function zo(e,t){return K[e.trait].noArmor&&t.kind==="armor"?"他不穿甲":"带不下"}function Ko(e,t){const i=we[t];if(e.kind==="weapon"){let n=0;for(const o of e.cls)n=Math.max(n,e.atk*(i.fit[o]??1));return e.perk==="cursed_greed"&&(n*=1.8),n}if(e.kind==="armor"){const n=e.perk==="mage_robe"&&t==="法师"?1.4:i.fit.甲??1;return e.def*n}return e.cost*.65}function Vo(e,t,i,n){const o=n!==void 0?V(e,n):0,a=me[o].bookMul;return Ko(t,i)*a*(a>1?Wo(e):1)}function Ri(e,t,i,n){var r;let o=Vo(e,t,i,n);return((r=e.dayEvent)==null?void 0:r.kind)==="frost_wave"&&t.el==="冰"&&(o*=1.25),Math.max(8,Math.round(o*4.5))}function Qo(e,t,i){const n=V(e,t);if(n===0)return 0;const o=K[i];if(o.noInspect)return 0;const r=me[n];let a=o.sharp?r.seeSharpRate:r.seeRate;Pi(e)&&(a+=I.warySee),Oe(e.day)==="crackdown"&&(a+=.1);const s=ne(e,t),d=s?ho[s.q]??0:0;return Y((a-d)*Ho(e),.015,.95)}function qi(e,t,i,n){var c;const o=`${t}-${i}`,r=K[n],a=e.intelSold[o]??0,s=e.intelBlab[o]?Mi:1,d=e.hotIntelFloor===t?1.4:1,l=((c=e.dailyFlavor)==null?void 0:c.fx)==="gossip_intel"?1.1:1;return Math.round(ut(i)*Ii(a)*s*(r.intelK||1)*Bi(e)*d*l)}function Oi(e,t){if(!Qt(e,t))return 0;const i=e.volSold[t]??0,n=e.volBlab[t]?Mi:1,o=e.hotIntelFloor===t?1.4:1,r=ut(0)+ut(1)+ut(2);return Math.round(r*jo(e)*Ii(i)*n*Bi(e)*o)}const ji={floor:0,name:"无特性假想怪",T:0,K:0,ic:"",weak:{},res:{},mech:"",mechDesc:"",drop:0,intel:[{tag:"弱点",short:"",detail:"",fakeText:""},{tag:"抗性",short:"",detail:"",fakeText:""},{tag:"机制",short:"",detail:"",fakeText:""}]};function xe(e,t){const i=[];for(const n of t.bought){const o=ne(e,n);o&&i.push({uid:n,g:o})}return i}function Yo(e,t){if(!t)return 1;const i=ke(e),o=1+Math.floor(i/3)*.03;return i>=20?o*1.25:o}function ve(e,t,i){return xe(e,t).some(({g:n})=>n.kind==="item"&&n.eff===i)}function Ce(e,t,i){return xe(e,t).some(({g:n})=>n.perk===i)}function Xo(e,t){return xe(e,t).some(({g:i})=>i.el==="冰"||i.perk==="omni"||i.kind==="item"&&i.eff==="ice_ward")}function ei(e,t,i=ji){const n=we[t.cls];let o=n.def,r=!1;for(const{uid:a,g:s}of xe(e,t)){const d=me[V(e,a)].realMul;if(s.kind==="armor"){const l=s.perk==="mage_robe"&&t.cls==="法师"?1.4:n.fit.甲??1;o+=s.def*l*d}s.kind==="item"&&(s.eff==="def"||s.eff==="heal"||s.eff==="shield")&&(o+=s.effVal??0),s.perk==="cursed_greed"&&(r=!0)}return r&&i.floor>=3&&(o*=.6),i.floor===7&&i.mech==="petrify"&&!ve(e,t,"calm")&&(o*=.72),o}function Ot(e,t,i=ji,n=!1){const o=we[t.cls],r=K[t.trait],a=Ce(e,t,"lamp")||Ce(e,t,"omni"),s=ve(e,t,"calm")||Ce(e,t,"mage_robe"),d=ve(e,t,"ice_ward"),l=t.champ&&ke(e)>=20&&i.floor===10;let c=Math.max(o.atk,o.magic);for(const{uid:h,g:k}of xe(e,t)){if(k.kind!=="weapon")continue;const b=e.inv[h],y=me[V(e,h)].realMul,v=(b==null?void 0:b.bonusAtk)??0,m=k.perk==="dark_pierce"||k.perk==="omni"||k.perk==="cursed_axe";for(const f of k.cls){if(f==="甲")continue;const $=(f==="法"?o.magic:o.atk)+(k.atk+v)*(o.fit[f]??1)*y;let p=1;if((b==null?void 0:b.mod)==="rust_poison"&&i.floor>0&&(p*=i.floor===1?1.5:.55),i.weak[f]&&(p*=i.weak[f]),k.perk==="omni"){let T=1;for(const L of["火","冰","雷","光","暗"])i.weak[L]&&i.weak[L]>T&&(T=i.weak[L]);p*=T}else if(k.el!=="无"){if(i.weak[k.el])p*=i.weak[k.el];else if(i.res[k.el]&&!(i.floor===5&&a)){const T=i.res[k.el];p*=m?1-(1-T)*.5:T}}if(i.res[f]&&!(i.floor===5&&a)){let T=i.res[f];l&&(T=.78),p*=m?1-(1-T)*.5:T}i.floor===9&&i.mech==="silence"&&f==="法"&&!s&&(p*=.25),i.floor===5&&!a&&(p*=.5),c=Math.max(c,$*p)}}if(o.mechName==="盾击苦战"){let h=o.atk+ei(e,t,i)*.55;i.floor===10?h*=l?.65:.45:i.floor===5&&!a&&(h*=.65),c=Math.max(c,h)}let u=1;for(const{g:h}of xe(e,t))h.kind==="item"&&h.eff==="atk"&&(u*=1+(h.effVal??.22));return d&&i.weak.冰&&(u*=1.35),c*=u,n&&o.mechName==="奥术过载"&&(c*=2.5),c*r.atkMul}function ht(e,t){const i=we[t.cls],n=K[t.trait];let o=Math.max(i.atk,i.magic);for(const{uid:r,g:a}of xe(e,t)){if(a.kind!=="weapon")continue;const s=me[V(e,r)].bookMul,d=a.perk==="cursed_greed"?1.8:1;for(const l of a.cls){if(l==="甲")continue;const c=(l==="法"?i.magic:i.atk)+a.atk*(i.fit[l]??1)*s*d;o=Math.max(o,c)}}return i.mechName==="盾击苦战"&&(o=Math.max(o,i.atk+et(e,t)*.55)),o*n.atkMul}function et(e,t){const i=we[t.cls];let n=i.def;for(const{uid:o,g:r}of xe(e,t)){const a=me[V(e,o)].bookMul;if(r.kind==="armor"){const s=r.perk==="mage_robe"&&t.cls==="法师"?1.4:i.fit.甲??1;n+=r.def*s*a}r.kind==="item"&&(r.eff==="def"||r.eff==="heal"||r.eff==="shield")&&(n+=r.effVal??0)}return n}function Ke(e,t,i){const n=he(e);let o=0,r=0;for(let a=1;a<=n;a++){const s=oe[a-1];if(t>=s.T)o=a;else break}for(let a=1;a<=n;a++){const s=oe[a-1];if(i>=s.K)r=a;else break}return{a:o,d:r,min:Math.min(o,r)}}function Jo(e,t){var Ne,Ue,We;const i=we[t.cls],n=K[t.trait],o=he(e.day),r=!!(t.champ&&e.day>=Kt),a=(1+(t.grow||0))*Yo(e,t.champ),s=n.killMul||1.5,d=ve(e,t,"escape"),l=ve(e,t,"shield"),c=ve(e,t,"heal"),u=Xo(e,t),h=ve(e,t,"calm")||Ce(e,t,"mage_robe"),k=Ce(e,t,"lamp")||Ce(e,t,"omni"),b=Ce(e,t,"bow_range"),y=t.bought.some(U=>{var Q;return((Q=e.inv[U])==null?void 0:Q.mod)==="bell"}),v=(Ne=e.contracts)!=null&&Ne.includes("blood_moon")?1.15:1;let m=0,f=l,$=!1,p=!1,T=!1,L=!1,Z=!1,B=0;const F=[];for(let U=1;U<=o;U++){const Q=oe[U-1],Le=Ot(e,t,Q,!1)*a,He=Ot(e,t,Q,!0)*a,Ae=ei(e,t,Q)*a,_=[];let E=i.mechName==="远射风筝"?.8:1;b&&U===1&&(E*=.9);const H=Math.round(Q.T*v);let ie=Math.round(Q.K*v);U===3&&Q.mech==="fear"&&(u?_.push("寒霜压制了双头犬的恐惧狂暴"):(ie=Math.round(ie*1.8),_.push("无冰系压制！双头犬狂暴恐惧（杀伤 ×1.8）"))),U===5&&(k?_.push("深潜灯照破迷雾，无视全抗性"):_.push("未持深潜灯，迷雾令攻击折半"),ve(e,t,"ice_ward")||(ie=Math.round(ie*1.35))),U===7&&Q.mech==="petrify"&&(h?_.push("静心药剂免疫了美杜莎石化凝视"):_.push("石化凝视生效，防御大幅下降")),U===9&&Q.mech==="silence"&&(h?_.push("抵御了虚空祭司的法器沉默"):_.push("开场沉默！纯法器伤害骤降")),U===10&&(t.champ&&ke(e)>=20&&_.push("《深渊攻略》生效：识破深渊之心抗性！"),ve(e,t,"ice_ward")?_.push("冰霜符挡住了深渊恐惧压制"):ie=Math.round(ie*1.25));for(const{g:ae}of xe(e,t))if(ae.kind==="weapon"){if(ae.cls.some(fe=>fe!=="甲"&&Q.res[fe])){_.push(`${ae.name}被${Q.name}抗性克制，频频弹刀`);break}if(ae.cls.some(fe=>fe!=="甲"&&Q.weak[fe])||ae.el!=="无"&&Q.weak[ae.el]){_.push(`${ae.name}命中弱点，打出重创！`);break}}let D;He>=H*s?D="kill":Le>=H?Ae>=ie*E?D="pass":Ae>=ie*.6*E?(D="win",c?_.push("治疗药水稳住了伤势"):Z=!0):f?(f=!1,$=!0,D="win",_.push("护盾符碎裂，硬生生挡下致命一击！")):D="die":Le>=H*.72&&i.mechName==="盾击苦战"?(D="grit",_.push("举盾苦战硬顶过去")):D="die";const ge=t.bought.some(ae=>{var fe;return V(e,ae)>0||((fe=e.inv[ae])==null?void 0:fe.mod)==="bell"})||!!((Ue=t.intel)!=null&&Ue.fake)||Le<H*.45;if(D==="die"&&i.mechName==="潜行脱身"&&m===0&&(D="sneak",m=1,_.push("盗贼借阴影绕过险境")),D==="die"&&d&&(D="escape",L=!0,p=!0,_.push("撕开传送卷轴！带走全部装备瞬间逃生")),D==="die"&&i.mechName==="潜行脱身"&&m>0&&(ge?_.push("退路被封死！这回泥鳅也没能溜掉，当场折在塔里！"):(D="flee",T=!0,_.push("再遇强敌，脚底抹油丢下一半货逃回"))),F.push({floor:U,monsterName:Q.name,T:H,K:ie,A:Math.round(Le*10)/10,Ab:Math.round(He*10)/10,D:Math.round(Ae*10)/10,res:D,notes:_}),D==="die"||D==="flee"||D==="escape")break;B=U}const W=t.bought.some(U=>V(e,U)===0),G=t.bought.some(U=>V(e,U)>0),j=l||c||t.bought.some(U=>{const Q=ne(e,U);return(Q==null?void 0:Q.kind)==="armor"&&V(e,U)===0}),g=Ke(e.day,ht(e,t)*a,et(e,t)*a);let M=n.amb;t.trait==="贪婪"&&W&&!G&&j&&!((We=t.intel)!=null&&We.fake)&&(M=Math.max(0,M-1));let C;if(r)C=o;else if(t.intel&&!t.intel.fake)C=B;else if(t.intel&&t.intel.fake){const U=t.intel.vol?$o:1;C=Math.max(B,g.min)+n.amb+U+n.gull}else G?C=Math.max(B+1,g.min+M):t.trait==="谨慎"&&g.min>B||t.trait==="精明"&&g.min>=B+2?C=Math.min(o,B+1):C=B+M;if(y&&!r&&C<o){C=Math.min(o,Math.max(C+1,B+1));const U=F[F.length-1];U&&U.notes.push("招怪响铃穗一路作响，把他硬引向更深一层！")}C=Math.max(1,Math.min(o,C));const z=L||T||C<=B,R=z?0:Math.min(B+1,o),ee=z&&!T&&!L?F.filter(U=>U.floor<=C):F,te=!!(r&&o>=10&&B>=10&&z&&!T&&!L);return{steps:ee,reach:B,target:C,alive:z,fled:T,escaped:L,deadFloor:R,open:o,champFinal:r,champWin:te,champLose:!!(r&&!te),usedShield:$,usedEscape:p,hadWinWithoutHeal:Z}}const vt=[{id:"wax",name:"涂油防损蜡",cost:18,reqUps:["C1"],reqText:"需后屋【做旧炉台】",short:"回收免扣耐久",desc:"下次被小咕噜从塔底扒回来时不损耗耐久，摇钱树无限循环！"},{id:"rust_poison",name:"抹毒锈刃",cost:22,reqUps:["C1"],reqText:"需后屋【做旧炉台】",short:"1层×1.5 · 2层起×0.55",desc:"首层稳过不白死门口，进 2 层起武器脆裂伤害折半，精准控死收钱！"},{id:"bell",name:"招怪响铃穗",cost:25,reqUps:["B1","C2"],reqText:"需【装订台】或【镀金熔炉】",short:"强推多冲1层",desc:"进塔铛啷作响惊动强敌，强迫穿戴者野心 +1 层（专克怕死的精明/谨慎！）"},{id:"glue",name:"黏手诅咒胶",cost:28,reqUps:["C2"],reqText:"需后屋【镀金熔炉】",short:"防换装 · 逃跑必掉回",desc:"客人以旧换新时脱不下来，且盗贼逃跑时 100% 完整遗落回店。"}],rt=Object.fromEntries(vt.map(e=>[e.id,e])),es=[{id:"scavenge",name:"塔底捡破烂",desc:"日终带回 25~70G 散碎铜板，25% 顺手摸回残缺装备"},{id:"guard_loot",name:"盯紧后门扒尸",desc:"今日阵亡回收装备 45% 概率手脚麻利免扣耐久"},{id:"flyer",name:"暗巷贴黑广告",desc:"明日额外招来 1 位贪婪肥羊（略增被暗访/无赖盯上概率）"}],ts=[{id:"scout",name:"酒馆蹲点放风",desc:"明日清晨递来密报：标红商会暗访打假员并预告大肥羊"},{id:"polish",name:"擦亮招牌洗白",desc:"替铺子在街坊里美言几句，日终风评 +2（假牙套 +3）"},{id:"eavesdrop",name:"偷翻残页抄录",desc:"45% 概率从醉汉嘴里套出 1 条未收录怪物情报"}],Ni=[{id:"g_lockpick",owner:"paw",ownerName:"灰爪",name:"撬锁铁丝",cost:160,desc:"阵亡客人掉落金币永久 <b>+25%</b>",quote:"再紧的死人钱袋也挡不住灰爪三秒。"},{id:"g_pencil",owner:"tooth",ownerName:"金牙",name:"记账小炭笔",cost:180,desc:"永久解锁所有老客的<b>记忆成交价</b>（黑道也能用！）",quote:"咬完金币顺手在墙根画个道道。"},{id:"g_sack",owner:"paw",ownerName:"灰爪",name:"暗夜大麻袋",cost:280,desc:"第 6 天起死在 1 层的客人也有 <b>70%</b> 概率把装备偷扒回来",quote:"趁抬尸人打盹，套上麻袋就往后巷拖。"},{id:"g_goldteeth",owner:"tooth",ownerName:"金牙",name:"镀金假牙套",cost:300,desc:"每日首客钱袋 <b>+15%</b> · 擦亮招牌回风评 <b>+2 → +3</b>",quote:"咧嘴一笑满口金光，看着像正经大商号。"},{id:"g_smoke",owner:"paw",ownerName:"灰爪",name:"臭鼬烟雾弹",cost:340,desc:"遇暗访罚款或帮派勒索时，破财金额永久<b>减半</b>",quote:"噗嗤一声满屋熏烟，趁乱只扔一半铜板。"},{id:"g_cart",owner:"paw",ownerName:"灰爪",name:"铁皮小推车",cost:460,desc:"灰爪「塔底捡破烂」金币收益翻倍，且高概率带回精良残货",quote:"一趟能拉俩大汉，轮子嘎吱响得欢。"},{id:"g_coat",owner:"both",ownerName:"双崽叠罗汉",name:"假胡子与风衣",cost:520,desc:"金牙蹲点放风时 <b>100%</b> 顺手带回 1 条未收录怪物情报",quote:"两只叠一起扮成矮胖老兵，酒馆里竟没人识破！"},{id:"g_horn",owner:"both",ownerName:"双崽合作",name:"红漆大喇叭",cost:680,desc:"每日免费激活 1 次「喊价热推」：令架上一件货当日建议价 <b>+25%</b>",quote:"「跳楼价！屠龙宝剑最后一把！」震得塔窗直晃。"}],is=Object.fromEntries(Ni.map(e=>[e.id,e])),jt=[{id:"enc_veteran_pawn",polarity:"pos",title:"落魄老兵典当脏物",speaker:"独臂老兵",cls:"守卫",trait:"谨慎",summary:"3 折狠收残装，或 6 折实诚收货顺带套出免费怪物情报。"},{id:"enc_bard_hype",polarity:"pos",title:"酒馆诗人接私活",speaker:"醉眼吟游诗人",cls:"游侠",trait:"贪婪",summary:"花 75G 买热搜编段子，令指定武器全城爆火溢价 +35%。"},{id:"enc_noble_flex",polarity:"pos",title:"贵族公子扫货摆阔",speaker:"镀金公子哥",cls:"剑士",trait:"自负",summary:"只认最贵不验真假，以 1.45× 溢价秒收架上最贵货品。"},{id:"enc_alchemist_swap",polarity:"pos",title:"行脚炼金匠换材料",speaker:"灰袍炼金匠",cls:"法师",trait:"精明",summary:"用一件沾灰回收旧货，换两件保命消耗品。"},{id:"enc_banner_gift",polarity:"pos",title:"幸存老客送锦旗",speaker:"满脸绷带的大侠",cls:"剑士",trait:"谨慎",summary:"活着回来的客人登门道谢：拿 90G 谢礼或假清高换大涨风评。"},{id:"enc_black_robe",polarity:"pos",title:"神秘黑袍人留孤品",speaker:"暗巷黑袍商",cls:"盗贼",trait:"精明",summary:"低价收进黑市违禁诅咒武器，暗藏商会密约线索。"},{id:"enc_avenger",polarity:"neg",title:"死者家属上门寻仇",speaker:"红眼复仇亲属",cls:"剑士",trait:"自负",summary:"质问死在塔里的亲人为何惨死——甩锅、封口、恶名吓走，或骗他也进塔团聚！"},{id:"enc_auditor_tip",polarity:"neg",title:"商会稽查暗访突袭",speaker:"神秘便衣客",cls:"守卫",trait:"精明",summary:"今天队列中混入了商会暗访打假员，卖真货过关有赏、卖假货当场重罚！"},{id:"enc_loan_shark",polarity:"neg",title:"穷鬼求签卖身赊账",speaker:"身无分文的亡命徒",cls:"盗贼",trait:"贪婪",summary:"0 元赊走武器签契约：活着双倍还钱，死了祖传金戒归你！"},{id:"enc_thug_extort",polarity:"neg",title:"黑蛇帮泼皮收保护费",speaker:"刀疤泼皮",cls:"盗贼",trait:"自负",summary:"破财消灾、塞把破假货打发他去送死，或黑道恶名直接镇住！"},{id:"enc_dark_bounty",polarity:"neg",title:"地下帮派暗花黑单",speaker:"蒙面传话人",cls:"游侠",trait:"精明",summary:"帮派出 220G 暗花，要求今天把指定狂妄大侠坑死在塔里。"},{id:"enc_rival_rumor",polarity:"neg",title:"隔壁良心铺子散谣言",speaker:"碎嘴街坊",cls:"法师",trait:"谨慎",summary:"雇小咕噜半夜涂黑对手招牌反涨风评，或忍气吞声降价促销。"}],Te=[{id:"classic",name:"角落老掌柜",tag:"均衡标准",unlockHint:"默认解锁",pros:"全系统均衡开局，黑白双道自由转型。",cons:"无额外初始特权。"},{id:"fake_lord",name:"假货教父",tag:"极恶造假",unlockHint:"完成任意 1 季解锁",pros:"三档赝品工艺全免费且零耗材费！开局即走黑道，暗街买手首日就爱上门。",cons:"初始风评仅 35，且卖真货/活着回来不再涨风评。"},{id:"bookie",name:"地下大庄家",tag:"控盘操盘",unlockHint:"盘口累计盈利 ≥ 600G 解锁",pros:"开局自带【后门暗窗】，盘口押注上限翻倍且赔率额外 +30%！",cons:"商品直接售价强制打 75 折——靠精准控死操盘赚大钱！"},{id:"blade_smith",name:"养蛊铸剑师",tag:"饮血神兵",unlockHint:"觉醒 1 件传世凶器解锁",pros:"精良以上武器每克死 1 人不掉耐久，反而永久 +4 真实攻击力！",cons:"清晨货郎每天最多只给你进 1 件新货，全靠养凶器雪球。"}];Object.fromEntries(Te.map(e=>[e.id,e]));const Ui=[{id:"strict_audit",name:"《严打条例》",bonusPct:30,desc:"商会暗访打假员概率翻倍，但真货成交基础价 +15% · 终局传承点 +30%"},{id:"blood_moon",name:"《血月高塔》",bonusPct:30,desc:"所有怪物威胁与杀伤 +15%，但阵亡掉落金币 +40% · 终局传承点 +30%"},{id:"loan_street",name:"《高利贷街区》",bonusPct:30,desc:"所有客人初始钱袋 −20%，但允许对钱袋见底的客人直接签高利贷赊账 · 终局传承点 +30%"}],Nt=[{id:"clue_audit",title:"残页一 · 稽查官的回扣单",source:"通过一次商会暗访打假员考验",text:"“塔下黑店的罚款，七成流进了商会元老的私人酒窖。”"},{id:"clue_veteran",title:"残页二 · 染血的补给清单",source:"从老兵典当或黑袍人处淘得",text:"“锁妖塔第 2 层石像鬼的铁皮，居然印着王城商会锻造厂的批次号……”"},{id:"clue_act3",title:"残页三 · 清算夜的密信",source:"度过第 24 天宿敌清算夜",text:"“怪物根本清不完——只要赏金榜还挂着，商会每天就往塔底补货。”"},{id:"clue_abyss",title:"残页四 · 深渊底部的账簿",source:"达成任意高阶终局（冠军/暗街教父/深渊攻略）",text:"“高塔不是天灾，是一座永不停转的合法绞肉机。而你，终于成了最大的股东。”"}],os=[{id:"fl_cat",icon:"🐈",title:"肥橘猫霸占账本",desc:"巷口三花肥橘跳上柜台压住了账本，尾巴尖甩出一枚亮闪闪的旧铜币。",fx:"cat_coin",fxHint:"点一下撸猫顺走 +8G"},{id:"fl_rain",icon:"🌧",title:"塔顶飘落酸雨雾",desc:"黑云压在锁妖塔尖，大伙浑身湿冷发毛，进店都先往护甲和药水架子上瞅。",fx:"rain_def",fxHint:"今日防具/消耗品更好卖 (+10%)"},{id:"fl_hangover",icon:"🍺",title:"昨夜酒馆拼酒宿醉",desc:"塔下酒馆通宵打折，今天排队进门的猎人眼皮打架、算账全靠蒙。",fx:"hangover_tol",fxHint:"客人讲价脾气更温和 (+15%容差)"},{id:"fl_fog",icon:"🌫",title:"黑松林浓雾锁门",desc:"伸手不见五指的大雾天，灰爪直呼今天摸尸翻兜顺手得像在自家床底找袜子。",fx:"fog_drop",fxHint:"2层以上阵亡多摸 +10G"},{id:"fl_gossip",icon:"🗞",title:"茶摊热议高塔异响",desc:"听说昨夜高塔里传来闷雷似的咆哮，今天上门的客人都急着打听楼层底细。",fx:"gossip_intel",fxHint:"今日情报更好卖 (+10%)"},{id:"fl_sunny",icon:"☀",title:"难得放晴·赏金发薪日",desc:"城主府清晨刚结完一批清剿尾款，排在最前头那位客人钱包鼓得拉链都合不上。",fx:"sunny_first",fxHint:"首位来客钱袋更鼓 (+12%)"},{id:"fl_smith",icon:"🔨",title:"对面铁匠追打学徒",desc:"街对面王铁匠举着烧红火钳满街撵学徒：“谁让你把废铁卖给隔壁黑店掌柜的！”",fx:"none"},{id:"fl_bell",icon:"🔔",title:"锁妖塔晨钟连响三声",desc:"老规矩：响一声是开塔门，响两声是换班，响三声是昨晚又得抬走一整队新人。",fx:"none"},{id:"fl_bread",icon:"🥖",title:"面包房烤糊了一整炉",desc:"焦糊味飘了半条街，金牙居然从后门捡回两根硬得能敲晕哥布林的黑面包。",fx:"none"},{id:"fl_poster",icon:"📜",title:"悬赏榜又贴了三层新纸",desc:"厚得像千层饼——最底下那张被风吹翻一角，画着上周刚从咱这儿买假剑的大侠。",fx:"none"},{id:"fl_crow",icon:"🐦",title:"房檐停满胖乌鸦",desc:"三只肥得飞不动的乌鸦蹲在咱家「童叟无欺」匾额上打嗝，看着比你还像老板。",fx:"none"},{id:"fl_tea",icon:"🫖",title:"后厨熬了一壶隔夜苦茶",desc:"闻着像刷锅水，但摆在柜台边居然显得咱家老字号特别有历史底蕴。",fx:"none"}],ss=[{id:"ga_coin",who:"paw",badge:"灰爪在抠地板缝…",text:"灰爪趴在门坎边抠了半天，傻笑着捧出一枚生绿锈的银币：“老板，昨晚那大个子靴底掉的！”（+14G）",rewardKind:"gold",val:14},{id:"ga_plane",who:"tooth",badge:"金牙在折纸飞机…",text:"金牙偷偷用废欠条折了架纸飞机射到街对面，结果引来两个看热闹的路人夸你家店门面气派。（风评 +1）",rewardKind:"rep",val:1},{id:"ga_scrap",who:"paw",badge:"灰爪啃着半张旧纸…",text:"你一把从灰爪嘴里抢下半张沾泥的笔记：“呸！这上面写着怪物的怪癖呢！”（情报残页 +1）",rewardKind:"scrap",val:1},{id:"ga_polish",who:"tooth",badge:"金牙在擦铜招牌…",text:"金牙哈着气把「童叟无欺」四个金字擦得锃亮，还顺手把角落里「概不退换」涂得更小了。（风评 +1）",rewardKind:"rep",val:1},{id:"ga_tip",who:"tooth",badge:"金牙鬼祟递来钱袋…",text:"金牙贼兮兮塞来一把散铜板：“刚才替醉醺醺的剑士指了条近路去锁妖塔，他给了小费！”（+18G）",rewardKind:"gold",val:18},{id:"ga_soup",who:"paw",badge:"灰爪拿铁盔煮蘑菇…",text:"灰爪用昨天捡回来的破头盔炖了一锅紫蘑菇汤，你赶紧一脚踢翻——差点把铺子薰成毒气塔！",rewardKind:"laugh",val:0},{id:"ga_dog",who:"tooth",badge:"金牙跟野狗对骂…",text:"金牙趴门缝冲巷口大黄狗龇出一口假金牙，把野狗吓得丢下一根带肉大骨头跑了，灰爪感动坏了。",rewardKind:"laugh",val:0},{id:"ga_bicker",who:"paw",badge:"俩咕噜在抢旧靴子…",text:"灰爪和金牙在柜台底下为了半只皮靴扭成一团，晃出一卷藏在鞋垫下的私房钱！（+12G）",rewardKind:"gold",val:12}],ns={自负:["“听说一楼那只大泥巴怪挡了三波人？笑话，不够我热身！”","“别拿便宜货糊弄我，城里谁不知道我出塔从来不挂彩？”","“快点打包，酒馆那帮人还等着看我提怪物脑袋回去呢！”"],贪婪:["“老板，把最值钱的都摆出来！今天我要把塔里宝箱搬空！”","“多带两件准没错，万一里头宝贝太多我怕拿不下！”","“只要能帮我抢到头彩，价钱好商量——别让后面那人买走！”"],谨慎:["“我把家里的退路都留好了……老板，你这东西真没裂纹吧？”","“昨晚做梦梦见塔里吹冷风，我还是先看看保命的物件吧。”","“我不贪深层，挣够下个月房租我就立马回头。”"],精明:["“昨天隔壁铺子报的价可比你低一成，掌柜你悠着点开价。”","“我进塔前都会掂量成色——真货我认，掺水的我扭头就走。”","“买卖讲究个细水长流，给个实在价，下回我还带兄弟来。”"]},rs=["二","三","四","五","六","七","八","九","十"];function Wi(e,t,i){if(!e.length){e.push(...t);for(let n=e.length-1;n>0;n--){const o=Math.floor(i()*(n+1)),r=e[n];e[n]=e[o],e[o]=r}}return e.shift()}function as(e,t=Math.random){const i=Wi(e.nameDeck,fo,t);let n=i,o=0;for(;e.roster.some(r=>r.name===n);)n=`${i}·${rs[o]??o+2}`,o++;return n}function be(e,t,i,n=0,o=Math.random){const r=t??N(Me,o).id,a=i??N(_e,o).id,s={rid:++e.rosterSeq,name:as(e,o),impression:Wi(e.impDeck,po,o),cls:r,trait:a,known:!1,recorded:!1,dead:!1,status:"active",appears:0,visits:0,lastDay:0,nextDay:n||e.day,fixedDay:n,streak:0,grow:0,champ:!1,sealedDay:0,deadFloor:0,lastPaidByGoods:{},gear:[]};return e.roster.push(s),s}function ls(e,t=Math.random){e.roster.length||ko.forEach(([o,r],a)=>{be(e,o,r,a+1,t)});const i=()=>e.roster.filter(o=>o.status==="active"&&!o.dead);let n=i();for(;n.length<Ao;){const o={贪婪:0,自负:0,精明:0,谨慎:0},r={剑士:0,守卫:0,法师:0,盗贼:0,游侠:0};for(const c of n)o[c.trait]++,r[c.cls]++;const a=Math.min(..._e.map(c=>o[c.id])),s=_e.filter(c=>o[c.id]<=a).map(c=>c.id),d=Math.min(...Me.map(c=>r[c.id])),l=Me.filter(c=>r[c.id]<=d).map(c=>c.id);be(e,N(l,t),N(s,t),0,t),n=i()}}function Pt(e,t,i=Math.random){const[n,o]=mo[t.trait],r=n+Math.floor(i()*(o-n+1));t.lastDay=e.day,t.nextDay=e.day+r+1}function yt(e,t){const i=ce(e,t);return!i||i.known?!1:(i.known=!0,t.nameKnown=!0,t.justNamed=!0,!0)}function Re(e,t){const i=Me.find(s=>s.id===t.cls),n=K[t.trait],o=Jt(e),r=Math.round(i.budget*o.pk*Zo(e.day)),a={oid:++e.uidSeq,rid:t.rid,cls:t.cls,trait:t.trait,purse:r,spent:0,slots:[...i.slots],bought:[],paid:{},swapCount:0,returning:!1,grow:t.grow,champ:t.champ,vip:!1,waryLead:!1,nameKnown:t.known,justNamed:!1,kindDeal:!1,intel:null,done:!1,result:null,deadFloor:0,salvageLeft:n.freeYields};if(t.appears++,t.lastDay=e.day,t.gear.length){const s=[];for(const d of t.gear)e.inv[d.uid]&&(e.inv[d.uid].out=!0,a.bought.push(d.uid),d.paid&&(a.paid[d.uid]=d.paid),s.push(d));t.gear=s,s.length>0&&(a.returning=!0)}return a}function ds(e,t=Math.random){var B,F,W,G,j;ls(e,t);const i=Jt(e).cust,n=[],o=new Set,r=g=>{const M=e.ban[`${g.cls}-${g.trait}`];return!!(M&&e.day<=M)};if(e.champ&&!e.champ.returned&&e.day>=Kt){const g=st(e,e.champ.rid);g&&!g.dead&&(g.status="active",g.nextDay=e.day,e.champ.returned=!0,e.champ.returnDay=e.day,n.push(g),o.add(g.rid))}if(!e.skipTutor&&e.day<=3){const g=e.roster.find(M=>M.fixedDay===e.day&&M.status==="active"&&!M.dead&&!o.has(M.rid));g&&(n.push(g),o.add(g.rid))}const a=Math.max(0,i-n.length),s=a>=2?1:0,d=di+Math.floor(t()*(Do-di+1)),l=e.day<=4?Math.max(2,Math.min(a,d+1)):Math.max(0,Math.min(a-s,d)),c=e.roster.filter(g=>g.status==="active"&&!g.dead&&!o.has(g.rid)&&g.appears===0&&!r(g)&&(!g.fixedDay||g.fixedDay===e.day)),u=[],h=new Set,k=new Set;if(e.day<=4){for(const g of e.roster)g.appears>0&&(h.add(g.cls),k.add(g.trait));for(const g of n)h.add(g.cls),k.add(g.trait)}for(let g=0;g<l;g++){if(e.day<=4){const C=Me.map(R=>R.id).filter(R=>!h.has(R)),z=_e.map(R=>R.id).filter(R=>!k.has(R));if(C.length>0||z.length>0){let R=c.findIndex(te=>!o.has(te.rid)&&C.includes(te.cls)&&z.includes(te.trait));R<0&&C.length>0&&z.length===0&&(R=c.findIndex(te=>!o.has(te.rid)&&C.includes(te.cls))),R<0&&z.length>0&&C.length===0&&(R=c.findIndex(te=>!o.has(te.rid)&&z.includes(te.trait)));let ee;if(R>=0)ee=c[R];else{const te=C[0]??N(Me,t).id,je=z[0]??N(_e,t).id;ee=be(e,te,je,0,t)}u.push(ee),o.add(ee.rid),h.add(ee.cls),k.add(ee.trait);continue}}const M=c.find(C=>!o.has(C.rid));if(M)u.push(M),o.add(M.rid);else{const C=be(e,void 0,void 0,0,t);u.push(C),o.add(C.rid)}}const b=g=>g==="精明"||g==="谨慎",y=()=>[...n,...u].filter(g=>b(g.trait)).length,v=e.roster.filter(g=>g.status==="active"&&!g.dead&&!o.has(g.rid)&&!r(g)&&g.lastDay<e.day-1&&g.nextDay<=e.day&&g.appears>0).sort((g,M)=>M.streak-g.streak||g.nextDay-M.nextDay||g.rid-M.rid),m=Math.max(0,i-n.length-u.length),f=[];let $=y();for(const g of v){if(f.length>=m)break;b(g.trait)&&g.streak<2&&$>=2||(f.push(g),o.add(g.rid),b(g.trait)&&$++)}let p=Math.max(0,i-n.length-u.length-f.length);if(p>0){const g=e.roster.filter(M=>M.status==="active"&&!M.dead&&!o.has(M.rid)&&!r(M)&&M.lastDay<e.day-1&&(!M.fixedDay||M.fixedDay===e.day)).sort((M,C)=>{const z=b(M.trait)&&$>=2?1:0,R=b(C.trait)&&$>=2?1:0;return z-R||M.nextDay-C.nextDay||M.rid-C.rid});for(const M of g.slice(0,p))f.push(M),o.add(M.rid),b(M.trait)&&$++,p--}for(;p>0;){const g=$>=2?N(["贪婪","自负"],t):void 0,M=be(e,void 0,g,0,t);u.push(M),o.add(M.rid),b(M.trait)&&$++,p--}const T=!!((B=e.gollum)!=null&&B.extraGreedTomorrow),L=[...n,...f,...u].map(g=>Re(e,g));if(e.gollum&&(e.gollum.extraGreedTomorrow=!1),T&&L.length>0&&!L.some(g=>g.trait==="贪婪")){const g=be(e,void 0,"贪婪",0,t);L[L.length-1]=Re(e,g)}const Z=e.rep<=35||e.originStyle==="fake_lord";if(e.day>3&&e.rep>=I.vipRep&&e.vip.length>0&&!Z){const g=N(e.vip,t),M=L.findIndex(C=>C.cls===g.cls&&C.trait===g.trait&&!C.champ);if(M>=0){const[C]=L.splice(M,1);C.vip=!0,C.purse=Math.round(C.purse*I.vipPurse),L.unshift(C)}}else if(e.day>3&&Pi(e)&&t()<I.waryChance){const g=L.findIndex(M=>M.trait==="精明");if(g>0){const[M]=L.splice(g,1);M.waryLead=!0,L.unshift(M)}else if(g===0)L[0].waryLead=!0;else{const C=e.roster.find(R=>R.status==="active"&&!R.dead&&R.trait==="精明"&&R.lastDay<e.day-1&&!L.some(ee=>ee.rid===R.rid))??be(e,void 0,"精明",0,t),z=L[0];if(z&&!z.champ){const R=st(e,z.rid);R&&(R.appears=Math.max(0,R.appears-1),R.lastDay=Math.max(0,R.lastDay-2));const ee=Re(e,C);ee.waryLead=!0,L[0]=ee}}}if(e.day>3&&Z){const g=e.originStyle==="fake_lord"?2:1;let M=0;for(const C of L){if(M>=g)break;!C.champ&&!C.waryLead&&!C.darkBuyer&&(C.darkBuyer=!0,C.purse=Math.round(C.purse*1.45),M++)}}if((W=(F=e.gollum)==null?void 0:F.gear)!=null&&W.g_goldteeth&&L[0]&&(L[0].purse=Math.round(L[0].purse*1.15)),(G=e.contracts)!=null&&G.includes("strict_audit")&&e.day>=6&&e.day!==28&&t()<.35){const g=L.find(M=>!M.champ&&!M.darkBuyer&&!M.auditor);g&&(g.auditor=!0,((j=e.gollum)==null?void 0:j.toothTask)==="scout"&&(g.auditorFlagged=!0))}return L}function ti(e,t,i){return!t.rid||!t.bought.length||K[t.trait].noArmor&&i.kind==="armor"||t.swapCount>=bo[t.trait]?!1:Hi(e,t,i)!==null}function Hi(e,t,i){const n=t.bought.filter(a=>{var s;return!!e.inv[a]&&((s=e.inv[a])==null?void 0:s.mod)!=="glue"});if(!n.length)return null;const o=n.filter(a=>{var s;return((s=ne(e,a))==null?void 0:s.kind)===i.kind}),r=o.length?o:n;return r.sort((a,s)=>{var d,l;return(((d=ne(e,a))==null?void 0:d.cost)??0)-(((l=ne(e,s))==null?void 0:l.cost)??0)}),r[0]??null}function cs(e,t,i){const n=Hi(e,t,i);if(n===null)return null;const o=e.inv[n],r=o?P[o.id]:void 0;if(!o||!r)return null;const a=t.paid[n]??r.cost,s={uid:n,id:o.id,dur:o.dur,fake:o.fake,kills:o.kills,victims:o.victims,bloodStage:o.bloodStage,bonusAtk:o.bonusAtk,mod:o.mod,recycledCount:(o.recycledCount??0)+1},d=t.bought.indexOf(n);d>=0&&t.bought.splice(d,1),delete t.paid[n],delete e.inv[n],t.swapCount++;const l=t.trait,c=go[l],u=b=>{e.lost.push({uid:s.uid,id:s.id,name:r.name,day:e.day,why:b}),e.todayLost++};if(l==="自负")return u(c.tag),{trait:l,oldGoodsName:r.name,line:c.line};if(l==="贪婪"){const b=1-(s.fake?1:0);if(b>0){const y=++e.uidSeq;e.inv[y]={uid:y,id:s.id,dur:b,fake:s.fake,out:!1,origin:"recovered",recycledCount:s.recycledCount,kills:s.kills,victims:s.victims,bloodStage:s.bloodStage,bonusAtk:s.bonusAtk,mod:s.mod}}else u("假残货拿回来就碎了");return{trait:l,oldGoodsName:r.name,line:c.line}}if(l==="谨慎"){u("悄无声息被他藏起");const b=ce(e,t);return b&&(b.hidGearNote=!0),{trait:l,oldGoodsName:r.name,line:c.line}}const h=Math.max(1,Math.round(a/2)),k=s.dur-1-(s.fake?1:0);return{trait:l,oldGoodsName:r.name,line:c.line.replace("{P}",String(h)),pendingBuyback:{price:h,goodsId:s.id,goodsName:r.name,durAfter:k,fake:s.fake,snapUid:s.uid,kills:s.kills,victims:s.victims,bloodStage:s.bloodStage,bonusAtk:s.bonusAtk,mod:s.mod,recycledCount:s.recycledCount}}}function us(e,t,i){if(i&&e.cash>=t.price){if(e.cash-=t.price,t.durAfter>0){const n=++e.uidSeq;return e.inv[n]={uid:n,id:t.goodsId,dur:t.durAfter,fake:t.fake,out:!1,origin:"recovered",recycledCount:t.recycledCount??1,kills:t.kills,victims:t.victims,bloodStage:t.bloodStage,bonusAtk:t.bonusAtk,mod:t.mod},!0}return e.lost.push({uid:t.snapUid,id:t.goodsId,name:t.goodsName,day:e.day,why:"回购后耐久归零碎裂"}),e.todayLost++,!0}return e.lost.push({uid:t.snapUid,id:t.goodsId,name:t.goodsName,day:e.day,why:"未回购 · 装备流失"}),e.todayLost++,!1}function Se(e){return e.rep<=35||e.originStyle==="fake_lord"}function hs(e){return e.rep>=65&&e.originStyle!=="fake_lord"}function _t(e,t){return e.contracts.includes(t)}function fs(e){let t=0;for(const i of Ui)e.contracts.includes(i.id)&&(t+=i.bonusPct);return 1+t/100}function ps(e){return 1+Math.min(3,e.enshrined.length)*.15}function Zi(e){return Se(e)&&!e.intimidateUsedToday}function Ge(e,t,i){if(!Nt.some(a=>a.id===i))return null;const n=!!(t!=null&&t.secretClues[i]),o=e.cluesThisRun.includes(i);if(n&&o)return null;o||e.cluesThisRun.push(i),t&&(t.secretClues[i]=!0);const r=Nt.find(a=>a.id===i);return S(e,{k:"event",t:`获得商会密约：${r.title}`,v:0,journalOnly:!0}),r.title}function xt(e,t){const i=new Set(e.cluesThisRun);if(t)for(const[n,o]of Object.entries(t.secretClues))o&&i.add(n);return i.size}function Ut(e){return q(e,"B0")||e.originStyle==="bookie"}function Wt(e){return Se(e)||e.originStyle==="bookie"?[50,120,260]:[30,80,150]}function Ht(e,t,i){var p;const n=he(e.day),o=e.originStyle==="bookie"?1.3:1,r=e.day===8||e.day===9?1.35:1,a=ps(e),s=o*r*a,d=t.bought.some(T=>{var L;return((L=ne(e,T))==null?void 0:L.eff)==="escape"}),l=t.cls==="盗贼"||d,c=t.trait==="精明"||t.trait==="谨慎",u=t.bought.some(T=>V(e,T)>0)||!!((p=t.intel)!=null&&p.fake),h=u?.45:0,k=Y(Math.min(n,Math.max(1,i)),1,n),b=Y(Math.min(n,k+1),1,n),y=l?.75:c?.45:0,v=[],m=Math.min(4.6,Math.round((2.1+h+y+(i>=k?.25:0))*s*10)/10);if(v.push({kind:"die_floor",floor:k,odds:m,label:`必死第 ${k} 层`,desc:l?"庄家觉得这泥鳅死不了，爆冷赔率极高！（下套假货/响铃/假情报可收割）":u?"庄家被假货账面糊弄住了，赔率飙升！":`精准命中第 ${k} 层阵亡即派彩`}),b!==k){const T=Math.min(4.8,Math.round((2.3+h*.7+y*.85)*s*10)/10);v.push({kind:"die_floor",floor:b,odds:T,label:`必死第 ${b} 层`,desc:`押他撑过 ${k} 层但折在 ${b} 层`})}const f=l?1.2:c&&!u?1.32:1.85+(k>=3?.2:0),$=Math.max(1.15,Math.min(3.5,Math.round(f*(l?Math.min(1.15,s):s)*10)/10));return v.push({kind:"live",floor:0,odds:$,label:"活着走出高塔（含逃生）",desc:l?"庄家认出他爱脚底抹油，生还只给微薄赔率（翻车死了血亏本金）":"只要没死在塔里（含逃跑/卷轴）一律算赢！"}),v}function ks(e,t,i,n){var r;if(!Ut(e))return{ok:!1,err:"尚未修建【后门暗窗】"};if(e.day<=e.betPausedUntil)return{ok:!1,err:`地下盘口整顿中（第 ${e.betPausedUntil+1} 天重开）`};if(n<=0||e.cash<n)return{ok:!1,err:`金币不足 ${n}G`};const o=t.bought.some(a=>V(e,a)>0)||!!((r=t.intel)!=null&&r.fake);return e.cash-=n,e.activeBet={customerOid:t.oid,kind:i.kind,floor:i.floor,stake:n,odds:i.odds,label:i.label,usingFake:o},S(e,{k:"bet",t:`盘口押注「${i.label}」（${i.odds}×）`,v:-n}),{ok:!0}}function ms(e,t,i){const n=e.activeBet;if(!n||n.customerOid!==t.customerOid)return null;e.activeBet=null;let o=!1;n.kind==="die_floor"?o=!t.alive&&t.deadFloor===n.floor:n.kind==="live"?o=t.alive:n.kind==="flee"&&(o=t.alive&&(t.fled||t.escaped));const r=o?Math.round(n.stake*n.odds):0;if(o){e.cash+=r;const a=r-n.stake;e.betProfitTotal+=a,e.stats&&r>e.stats.maxSingleBetWin&&(e.stats.maxSingleBetWin=Math.round(r)),i&&(i.bestBetProfit=Math.max(i.bestBetProfit,e.betProfitTotal),i.bestBetProfit>=600&&(i.unlockedStyles.bookie=!0)),S(e,{k:"bet",t:`盘口命中「${n.label}」派彩`,v:r,note:`净赚 +${a}G`});const s=n.kind==="die_floor"&&n.usingFake?Se(e)?14:24:10;e.betSuspect=Y(e.betSuspect+s,0,100),e.betSuspect>=100&&(e.betAuditPending=!0)}else e.betSuspect=Math.max(0,e.betSuspect-15);return{won:o,stake:n.stake,payout:r,desc:o?`后巷暗窗递进沉甸甸的筹码袋：押「${n.label}」命中，派彩 +${r}G！`:`后巷盘口押「${n.label}」落空，${n.stake}G 打了水漂。`}}function bs(e,t){if(!e.betAuditPending)return{ok:!1,msg:"无须处理"};const n=!!e.gollum.gear.g_smoke?90:180;return t==="bribe"?e.cash<n?{ok:!1,msg:`金币不足 ${n}G`}:(e.cash-=n,e.betSuspect=0,e.betAuditPending=!1,S(e,{k:"bet",t:"孝敬地下庄家平息假赛风波",v:-n}),{ok:!0,msg:`塞了 ${n}G 封口，庄家笑着继续开盘！`}):(e.betSuspect=0,e.betPausedUntil=e.day+2,e.betAuditPending=!1,S(e,{k:"bet",t:"盘口避风头停盘 2 天",v:0,journalOnly:!0}),{ok:!0,msg:"关上暗窗避风头 2 天，省下了封口费。"})}function gs(e,t=Math.random){if(e.day<4)return 0;const i=he(e.day);return 1+Math.floor(t()*Math.max(1,i))}function vs(e,t){var n,o,r;if(t.kind==="item")return t.eff==="ice_ward"&&((n=e.codex[3])!=null&&n[2])?{text:"3F破恐惧·易活",tone:"live"}:t.eff==="calm"&&((o=e.codex[7])!=null&&o[2]||(r=e.codex[9])!=null&&r[2])?{text:"破石化沉默",tone:"live"}:null;if(t.kind!=="weapon")return null;const i=he(e.day);for(let a=2;a<=i;a++){const s=e.codex[a];if(!s)continue;const d=oe[a-1];if(s[0]&&(t.cls.some(c=>c!=="甲"&&!!d.weak[c])||t.el!=="无"&&!!d.weak[t.el]||a===5&&t.perk==="lamp"))return{text:`${a}F克制·易活`,tone:"live"};if(s[1]&&(t.cls.every(c=>c==="甲"||!!d.res[c])||t.el!=="无"&&!!d.res[t.el]))return{text:`${a}F弹刀·易死`,tone:"dead"}}return null}function ys(e,t,i=Math.random){const n=15+t*5;e.cash+=n,S(e,{k:"intel",t:`${t}层遗书卖给说书人稿费`,v:n}),e.intelScrap=(e.intelScrap??0)+1;let o=null;if(e.intelScrap>=3){const r=he(e.day),a=[];for(let s=1;s<=r;s++){const d=e.codex[s]??[!1,!1,!1];for(let l=0;l<3;l++)d[l]||a.push({f:s,i:l})}if(a.length>0){const s=N(a,i);e.codex[s.f]||(e.codex[s.f]=[!1,!1,!1]),e.codex[s.f][s.i]=!0,e.intelScrap=0,o=s.f,S(e,{k:"intel",t:`三份残页拼出第 ${s.f} 层【${oe[s.f-1].name}】新情报`,v:0,journalOnly:!0})}else e.intelScrap=2}return{goldEarned:n,synthFloor:o}}function xs(e,t=Math.random){if(e.day<6||e.day===28||t()>.42)return null;const i=t();if(i<.2){const n=se(e).length>0,o=ke(e)>0;let r="";if(!n&&!o){const a=++e.uidSeq;e.inv[a]={uid:a,id:"w1",dur:2,fake:0,out:!1,origin:"event",boughtDay:e.day},e.seenW.w1=!0,r="（还好灰爪从墙角灰堆里翻出 1 把免费【生锈匕首】救急！）"}return{kind:"stomachache",title:"货郎拉肚子请假 · 今日断货！",desc:`后门贴着一张皱巴巴的纸条：「昨晚吃馊肉饼拉虚脱了，今日停供一天！」今天只能盘活存货、假货或卖情报。${r}`,resolved:!0}}return i<.42?{kind:"mystery_sack",title:"货郎拎来一只神秘盲盒麻袋",desc:"「里头啥家伙我也没翻，55G 一口价摸盲盒，可能出破皮甲也可能爆紫装，概不退换！」",resolved:!1,sackBought:!1}:i<.62?{kind:"price_hike",title:"铁矿塌方 · 今日进货涨价 20%",desc:"货郎搓着手叹气：「铁矿塌了，今天全车涨价两成——掌柜也可以试着跟我砍一刀？」",resolved:!1,haggleDone:!1,priceMul:1.2}:i<.82?{kind:"buy2_get1",title:"尾货清仓 · 买满 2 件送消耗品！",desc:"货郎急着赶下个镇集市：今天只要进货 ≥ 2 件，免费白送 1 件随机保命消耗品！",resolved:!0}:{kind:"smuggler",title:"夜行走私商夹带孤品",desc:"货车最底层藏了一件提前流出的高阶/黑市尖货，已摆上今日货架！",resolved:!0}}function ws(e,t){if(e.day<4)return{ok:!1,err:"第 4 天起开放留货订金"};const i=P[t];return i?e.reservedStockId===t?(e.reservedStockId=null,{ok:!0}):e.cash<10?{ok:!1,err:"金币不足 10G 订金"}:(e.cash-=10,e.reservedStockId=t,S(e,{k:"buy",t:`付订金留货「${i.name}」至明日`,v:-10}),{ok:!0}):{ok:!1,err:"无效商品"}}function $s(e,t=Math.random){const i=e.morningEvent;if(!i||i.kind!=="mystery_sack"||i.sackBought)return{ok:!1,msg:"盲盒已不可购买"};if(e.cash<55)return{ok:!1,msg:"金币不足 55G"};e.cash-=55,i.sackBought=!0,i.resolved=!0;const n=t(),o=n<.25?1:n<.7?3:4,r=le.filter(l=>l.q===o&&!l.blackMarket),a=N(r.length?r:le,t),s=++e.uidSeq;e.inv[s]={uid:s,id:a.id,dur:a.dur,fake:0,out:!1,origin:"event",boughtDay:e.day,recycledCount:0},e.seenW[a.id]=!0,S(e,{k:"buy",t:`开盲盒麻袋抽中【${a.name}】`,v:-55});const d=a.q>=4?"血赚爆紫装！":a.q===3?"小赚一件精良货！":"哈哈开出个破烂，血亏！";return{ok:!0,goods:a,msg:`麻袋打开是【${a.name}】—— ${d}`}}function Ms(e,t,i=Math.random){const n=e.morningEvent;return!n||n.kind!=="price_hike"||n.haggleDone?{ok:!1,success:!1,msg:"今日已砍过价"}:(n.haggleDone=!0,n.resolved=!0,i()<.6?(n.priceMul=.8,{ok:!0,success:!0,msg:"嘴皮子奏效！货郎咬牙给你打全场 8 折！"}):(n.priceMul=1.2,t.length>1?{ok:!0,success:!1,msg:`货郎翻脸收走了【${t.pop().name}】，其余仍按原涨价卖！`}:{ok:!0,success:!1,msg:"货郎冷笑一声拒绝降价！"}))}function Ss(e,t=Math.random){if(!e.skipTutor&&e.day<=5||e.skipTutor&&e.day<=2||e.day===28)return null;const i=e.rep<30?.95:.85;if(t()>i)return null;const n=e.rep>=60?.7:e.rep>=30?.5:.3,o=t()<n?"pos":"neg",r=e.roster.filter(u=>u.dead),a=se(e),s=a.filter(u=>u.origin==="recovered"),d=jt.filter(u=>!(u.polarity!==o||u.id==="enc_avenger"&&r.length===0||u.id==="enc_noble_flex"&&a.length===0||u.id==="enc_alchemist_swap"&&s.length===0||u.id==="enc_bard_hype"&&a.length===0||u.id==="enc_dark_bounty"&&e.customers.length===0)),l=d.length?N(d,t):N(jt.filter(u=>u.id==="enc_veteran_pawn"||u.id==="enc_thug_extort"),t);e.seenEncounters[l.id]=(e.seenEncounters[l.id]??0)+1;const c={id:l.id,polarity:l.polarity,title:l.title,speaker:l.speaker,cls:l.cls,trait:l.trait,quote:"",resolved:!1,meta:{}};if(l.id==="enc_veteran_pawn"){const u=le.filter(k=>k.q===3&&!k.blackMarket&&k.kind!=="item"),h=N(u,t);c.meta={goodsId:h.id,price:Math.round(h.cost*.35)},c.quote=`「嘘……刚从塔底摸出件【${h.name}】，急着换酒钱。掌柜压价 ${c.meta.price}G 拿走，或者实诚点给 ${Math.round(h.cost*.65)}G 我附赠一条深层情报？」`}else if(l.id==="enc_bard_hype"){const u=N(a,t),h=P[u.id];c.meta={goodsId:h.id,price:75},c.quote=`「给 75G 润笔费，今晚我在酒馆唱一曲《${h.name}一刀劈裂石像鬼》，明天大侠们抢着加价 35% 买！」`}else if(l.id==="enc_noble_flex"){const u=[...a].sort((b,y)=>{var v,m;return(((v=P[y.id])==null?void 0:v.cost)??0)-(((m=P[b.id])==null?void 0:m.cost)??0)})[0],h=P[u.id],k=Math.round(h.cost*2.15);c.meta={goodsId:String(u.uid),price:k},c.quote=`「别拿寒酸货糊弄本少爷！架上那件【${h.name}】看着挺派头，我出 ${k}G 立刻包走，绝不验货！」`}else if(l.id==="enc_alchemist_swap"){const u=N(s,t),h=P[u.id];c.meta={goodsId:String(u.uid)},c.quote=`「你架上那件沾灰回收的【${h.name}】煞气十足，换我两瓶保命消耗品如何？」`}else if(l.id==="enc_banner_gift")c.quote="「全靠上次从您这儿买的货救了我一命！兄弟们凑了 90G 谢礼送来，掌柜快收下！」";else if(l.id==="enc_black_robe"){const u=N(le.filter(h=>h.blackMarket),t);c.meta={goodsId:u.id,price:Math.round(u.cost*.7),clueId:"clue_veteran"},c.quote=`「听说你胃口不小……这把黑市违禁的【${u.name}】只要 ${c.meta.price}G，里头还夹着半张商会密约。」`}else if(l.id==="enc_avenger"){const u=N(r,t),h=u.known?u.name:`倒在 ${u.deadFloor} 层的兄弟`;c.meta={victimName:h},c.quote=`「我亲戚【${h}】前两天刚买了你的家伙，怎么惨死在塔里尸骨无存？！今天必须给个说法！」`}else if(l.id==="enc_auditor_tip"){const u=e.customers.find(h=>!h.done&&!h.champ);u&&(u.auditor=!0,e.gollum.toothTask==="scout"&&(u.auditorFlagged=!0)),c.quote="街口传来急促哨声——「商会暗访打假员混进今天客流里了！识破卖真货有重赏，误卖假货当场重罚！」",c.resolved=!0,c.resultText=u!=null&&u.auditorFlagged?`金牙放风提前标红了暗访员（${u.cls}·${u.trait}）！千万别卖他假货！`:"小心辨认今天客人里的暗访便衣（老实卖真货即可安然过关）！"}else if(l.id==="enc_loan_shark")c.quote="「掌柜救命！我钱袋让人摸了，能不能先签卖身契赊把武器进塔？活着出来还 1.8 倍，死了这枚 95G 祖传金戒归你！」";else if(l.id==="enc_thug_extort"){const u=e.gollum.gear.g_smoke?45:90;c.meta={price:u},c.quote=`「黑蛇帮收平安费！掏 ${u}G 买个清净，不然明天往你门板上泼臭水！」`}else l.id==="enc_dark_bounty"?c.quote="「暗巷金主出 220G 暗花，买今天任意一位进塔大侠的命——只要今天有人死在 2 层以上，赏金立刻从后门塞进来！」":c.quote="「隔壁新开了家良心铁匠铺，正满街编排你卖的是死人回收货呢！」";return c}function Ls(e,t){var n,o,r,a;const i=Se(e);if(t.id==="enc_veteran_pawn"){const s=((n=t.meta)==null?void 0:n.price)??30,d=Math.round(s*1.85);return[{key:"low",label:`压价狠收（−${s}G）`,sub:"血赚捡漏精良货",tone:"main",disabled:e.cash<s},{key:"fair",label:`实诚收货（−${d}G）`,sub:"得货 + 免费深层情报 + 线索",tone:"ghost",disabled:e.cash<d},{key:"skip",label:"轰出门",sub:"不花一分钱",tone:"ghost"}]}if(t.id==="enc_bard_hype")return[{key:"buy",label:"掏 75G 买酒馆热搜",sub:"指定武器今日溢价 +35%",tone:"main",disabled:e.cash<75},{key:"skip",label:"省点铜板",sub:"婉拒离开",tone:"ghost"}];if(t.id==="enc_noble_flex")return[{key:"sell",label:`直接高价卖他（+${((o=t.meta)==null?void 0:o.price)??100}G）`,sub:"不验货秒成交！",tone:"stamp"},{key:"honest",label:"实话实说不坑他",sub:"风评 +2",tone:"ghost"}];if(t.id==="enc_alchemist_swap")return[{key:"swap",label:"拿回收旧货换 2 件保命耗材",sub:"稳赚高阶药水/符咒",tone:"main"},{key:"skip",label:"留着旧货自己卖",sub:"谢绝离开",tone:"ghost"}];if(t.id==="enc_banner_gift")return[{key:"cash",label:"笑纳谢礼（+90G · 风评 +2）",sub:"名利双收",tone:"main"},{key:"rep",label:"假装清高推辞",sub:"风评 +5 · 下位客人钱袋 +25%",tone:"ghost"}];if(t.id==="enc_black_robe"){const s=((r=t.meta)==null?void 0:r.price)??80;return[{key:"buy",label:`买下黑市诅咒孤品（−${s}G）`,sub:"得黑市武器 + 商会密约线索",tone:"stamp",disabled:e.cash<s},{key:"skip",label:"太邪门，不要",sub:"安全婉拒",tone:"ghost"}]}if(t.id==="enc_avenger"){const s=[{key:"recruit",label:"骗他也买把剑进塔报仇！",sub:"把复仇者加入今日待客队列！",tone:"stamp"},{key:"pay",label:"塞 65G 抚恤金封口",sub:"风评 +1",tone:"ghost",disabled:e.cash<65},{key:"shrug",label:"摊手“概不退换”",sub:"不花钱 · 风评 −2",tone:"ghost"}];return i&&s.unshift({key:"scare",label:"【黑道威慑】拍桌瞪眼吓跑",sub:"风评 ≤35 专属 · 零代价轰走！",tone:"dark"}),s}if(t.id==="enc_loan_shark")return[{key:"loan",label:"签卖身契赊把武器进塔！",sub:"活着双倍还钱，死了金戒 +95G 归你",tone:"stamp",disabled:!se(e).some(d=>{var l;return((l=P[d.id])==null?void 0:l.kind)==="weapon"})},{key:"skip",label:"本店概不赊账",sub:"轰出门",tone:"ghost"}];if(t.id==="enc_thug_extort"){const s=((a=t.meta)==null?void 0:a.price)??90,d=[{key:"pay",label:`破财消灾（−${s}G）`,sub:"相安无事",tone:"ghost",disabled:e.cash<s},{key:"trick",label:"送他一把破剑忽悠去闯塔",sub:"把泼皮加入队列送去送死！",tone:"stamp"},{key:"resist",label:"硬扛不给",sub:"风评 −3",tone:"ghost"}];return i&&d.unshift({key:"scare",label:"【黑道教父】反手亮黑蛇帮关系",sub:"零代价吓退，反收 35G 孝敬！",tone:"dark"}),d}return t.id==="enc_dark_bounty"?[{key:"accept",label:"接下 220G 暗花黑单！",sub:"今日只要有客人死于 2F 以上即领 220G",tone:"stamp"},{key:"skip",label:"不接买命钱",sub:"风评 +2",tone:"ghost"}]:[{key:"sabotage",label:"花 70G 派小咕噜半夜涂黑他招牌",sub:"反涨风评 +3",tone:"main",disabled:e.cash<70},{key:"ignore",label:"随他嚼舌根",sub:"风评 −2",tone:"ghost"}]}function Ts(e,t,i,n=Math.random){var a,s,d,l,c,u,h,k,b,y,v;const o=e.dailyEncounter;if(!o||o.resolved)return{ok:!1,msg:"该事件已处理"};o.resolved=!0;const r=()=>{const m=he(e.day),f=[];for(let p=1;p<=m;p++){const T=e.codex[p]??[!1,!1,!1];for(let L=0;L<3;L++)T[L]||f.push({f:p,i:L})}if(!f.length)return null;const $=N(f,n);return e.codex[$.f]||(e.codex[$.f]=[!1,!1,!1]),e.codex[$.f][$.i]=!0,$.f};if(o.id==="enc_veteran_pawn"){const m=((a=o.meta)==null?void 0:a.goodsId)??"w6",f=P[m],$=((s=o.meta)==null?void 0:s.price)??Math.round(f.cost*.35),p=Math.round($*1.85);if(t==="low"||t==="fair"){const T=t==="low"?$:p;if(e.cash<T)return o.resolved=!1,{ok:!1,msg:"金币不足"};e.cash-=T;const L=++e.uidSeq;e.inv[L]={uid:L,id:f.id,dur:Math.max(2,f.dur-(t==="low"?1:0)),fake:0,out:!1,origin:"event",boughtDay:e.day},e.seenW[f.id]=!0,S(e,{k:"event",t:`老兵典当收进【${f.name}】`,v:-T});let Z="";if(t==="fair"){const B=r(),F=Ge(e,i,"clue_veteran");B&&(Z+=`并套出第 ${B} 层情报！`),F&&(Z+=`还意外发现【${F}】！`)}return o.resultText=`以 ${T}G 收进【${f.name}】${Z}`,{ok:!0,msg:o.resultText}}return o.resultText="老兵叹了口气，转身消失在雾里。",{ok:!0,msg:o.resultText}}if(o.id==="enc_bard_hype"){if(t==="buy"){if(e.cash<75)return o.resolved=!1,{ok:!1,msg:"金币不足 75G"};e.cash-=75,e.hypedGoodsId=((d=o.meta)==null?void 0:d.goodsId)??null;const m=((l=P[e.hypedGoodsId??""])==null?void 0:l.name)??"货品";return S(e,{k:"event",t:`雇诗人炒作【${m}】热搜`,v:-75}),o.resultText=`全城酒馆都在传颂【${m}】神威——今日该货建议价 +35%！`,{ok:!0,msg:o.resultText}}return o.resultText="诗人耸耸肩去隔壁讨酒喝了。",{ok:!0,msg:o.resultText}}if(o.id==="enc_noble_flex"){if(t==="sell"){const m=Number((c=o.meta)==null?void 0:c.goodsId),f=e.inv[m],$=f?P[f.id]:void 0,p=((u=o.meta)==null?void 0:u.price)??100;return!f||f.out||!$?(o.resultText="那件货刚被卖走了，贵族公子撇了撇嘴拂袖离去。",{ok:!0,msg:o.resultText}):(delete e.inv[m],e.cash+=p,e.soldW[$.id]=(e.soldW[$.id]??0)+1,S(e,{k:"sell",t:`贵族公子高价扫走【${$.name}】`,v:p}),o.resultText=`贵族公子满意地拎着【${$.name}】走了，留下一袋 +${p}G！`,{ok:!0,msg:o.resultText})}return O(e,2,"对贵族公子坦诚相待"),o.resultText="贵族公子赞你是个老实掌柜（风评 +2）。",{ok:!0,msg:o.resultText}}if(o.id==="enc_alchemist_swap"){if(t==="swap"){const m=Number((h=o.meta)==null?void 0:h.goodsId),f=e.inv[m];if(!f||f.out)return o.resultText="那件回收旧货已经卖掉了，炼金匠摇头离开。",{ok:!0,msg:o.resultText};delete e.inv[m];const $=le.filter(T=>T.kind==="item"&&T.q>=3),p=[];for(let T=0;T<2;T++){const L=N($,n),Z=++e.uidSeq;e.inv[Z]={uid:Z,id:L.id,dur:1,fake:0,out:!1,origin:"event",boughtDay:e.day},e.seenW[L.id]=!0,p.push(L.name)}return S(e,{k:"event",t:`炼金匠以旧换新得 ${p.join("+")}`,v:0,journalOnly:!0}),o.resultText=`用沾灰旧货换得【${p.join("、")}】！`,{ok:!0,msg:o.resultText}}return o.resultText="炼金匠收起药箱告辞。",{ok:!0,msg:o.resultText}}if(o.id==="enc_banner_gift")return t==="cash"?(e.cash+=90,O(e,2,"幸存老客登门送谢礼"),S(e,{k:"event",t:"幸存老客送锦旗谢礼",v:90}),o.resultText="收下 90G 谢礼并挂起锦旗（风评 +2）！"):(O(e,5,"婉拒谢礼博得美名"),e.nextPurseBonus=Math.max(e.nextPurseBonus,.25),o.resultText="你故作淡然推回礼金，围观人群大赞义商（风评 +5，下客钱袋 +25%）！"),{ok:!0,msg:o.resultText};if(o.id==="enc_black_robe"){if(t==="buy"){const m=((k=o.meta)==null?void 0:k.price)??80,f=P[((b=o.meta)==null?void 0:b.goodsId)??"w13"];if(e.cash<m)return o.resolved=!1,{ok:!1,msg:"金币不足"};e.cash-=m;const $=++e.uidSeq;e.inv[$]={uid:$,id:f.id,dur:f.dur,fake:0,out:!1,origin:"event",boughtDay:e.day},e.seenW[f.id]=!0,S(e,{k:"buy",t:`黑袍人处收进【${f.name}】`,v:-m});const p=Ge(e,i,"clue_veteran");return o.resultText=`入手黑市孤品【${f.name}】！${p?`还夹出【${p}】！`:""}`,{ok:!0,msg:o.resultText}}return o.resultText="黑袍人冷笑一声退回阴影。",{ok:!0,msg:o.resultText}}if(o.id==="enc_avenger"){if(t==="scare")o.resultText="你猛拍橡木柜台露出墙上的凶器，复仇者脸色发白夺门而逃！";else if(t==="pay"){if(e.cash<65)return o.resolved=!1,{ok:!1,msg:"金币不足 65G"};e.cash-=65,O(e,1,"破财抚恤死者家属"),S(e,{k:"event",t:"抚恤死者家属封口费",v:-65}),o.resultText="塞了 65G 抚恤金平息风波（风评 +1）。"}else if(t==="recruit"){const m=be(e,"剑士","自负",0,n),f=Re(e,m);f.purse=Math.round(f.purse*1.15),f.avengingFor=(y=o.meta)==null?void 0:y.victimName,e.customers.push(f),o.resultText="三言两语忽悠成功！红眼复仇者气冲冲排进了今天买剑队列——送他们一家团聚！"}else O(e,-2,"冷血甩锅死者家属"),o.resultText="你指着“出门概不退换”的木牌耸了耸肩（风评 −2）。";return{ok:!0,msg:o.resultText}}if(o.id==="enc_loan_shark"){if(t==="loan"){const m=se(e).find(T=>{var L;return((L=P[T.id])==null?void 0:L.kind)==="weapon"});if(!m)return o.resolved=!1,{ok:!1,msg:"架上没有武器可赊"};const f=P[m.id],$=be(e,"盗贼","贪婪",0,n),p=Re(e,$);return p.purse=0,p.bought.push(m.uid),m.out=!0,p.loanDeal={amount:Math.round(f.cost*2.4),collateral:95,goodsName:f.name},e.customers.push(p),S(e,{k:"loan",t:`签卖身契赊出【${f.name}】`,v:0,journalOnly:!0}),o.resultText=`签下高利贷契约！亡命徒已拿着【${f.name}】排在队尾，点他可直接送进塔验结果！`,{ok:!0,msg:o.resultText}}return o.resultText="你把穷鬼赶出了店门。",{ok:!0,msg:o.resultText}}if(o.id==="enc_thug_extort"){const m=((v=o.meta)==null?void 0:v.price)??90;if(t==="scare")e.cash+=35,S(e,{k:"event",t:"黑道威名反收泼皮孝敬",v:35}),o.resultText="刀疤泼皮认出你就是暗街大人物，当场赔笑奉上 +35G 孝敬！";else if(t==="pay"){if(e.cash<m)return o.resolved=!1,{ok:!1,msg:`金币不足 ${m}G`};e.cash-=m,S(e,{k:"event",t:"交黑蛇帮平安费",v:-m}),o.resultText=`交了 ${m}G 买个清净。`}else if(t==="trick"){const f=be(e,"盗贼","自负",0,n),$=Re(e,f);e.customers.push($),o.resultText="你吹得天花乱坠，刀疤泼皮居然心动打算买把家伙自己去闯塔发财！已加入今日队列。"}else O(e,-3,"门口遭黑蛇帮泼脏水"),o.resultText="泼皮骂骂咧咧往招牌泼了桶臭水（风评 −3）。";return{ok:!0,msg:o.resultText}}if(o.id==="enc_dark_bounty")return t==="accept"?(e.darkBounty={active:!0,reward:220,done:!1},o.resultText="接下暗花黑单！今天只要有任意一位客人死在第 2 层及以上，立刻结算 +220G 暗花！"):(O(e,2,"拒绝地下买命暗花"),o.resultText="你摆手拒绝了这单买命钱（风评 +2）。"),{ok:!0,msg:o.resultText};if(t==="sabotage"){if(e.cash<70)return o.resolved=!1,{ok:!1,msg:"金币不足 70G"};e.cash-=70,O(e,3,"小咕噜半夜抹黑对手招牌"),S(e,{k:"event",t:"抹黑竞争对手招牌",v:-70}),o.resultText="灰爪连夜把隔壁招牌涂成了“欠债跑路”，客流全回了你这儿（风评 +3）！"}else O(e,-2,"隔壁铺子散播流言"),o.resultText="街坊嘀咕了两天（风评 −2）。";return{ok:!0,msg:o.resultText}}function wt(e,t){return rt[t].reqUps.some(n=>q(e,n))}function Cs(e,t,i){const n=e.inv[t];if(!n||n.out)return{ok:!1,err:"货品不在架上",paid:0};const o=P[n.id];if(!o||o.kind==="item")return{ok:!1,err:"消耗品无法魔改",paid:0};if(i===null)return n.mod=void 0,{ok:!0,paid:0};if(!wt(e,i))return{ok:!1,err:rt[i].reqText,paid:0};if(n.mod===i)return{ok:!0,paid:0};const r=rt[i],a=q(e,"C3")?Math.round(r.cost*.5):r.cost;return e.cash<a?{ok:!1,err:`金币不足（需 ${a}G）`,paid:0}:(e.cash-=a,n.mod=i,S(e,{k:"mod",t:`魔改「${r.name}」（${o.name}）`,v:-a}),{ok:!0,paid:a})}function _s(e,t,i,n){const o=e.inv[t];if(!o)return null;const r=P[o.id];if(!r||r.kind!=="weapon"||r.q<3)return null;if(o.kills=(o.kills??0)+1,o.victims=[...o.victims??[],i].slice(-6),e.stats){const d=e.stats.mostLethalWeapon;(!d||o.kills>=d.kills)&&(e.stats.mostLethalWeapon={name:r.name,kills:o.kills,victims:[...o.victims]})}e.originStyle==="blade_smith"&&(o.bonusAtk=(o.bonusAtk??0)+4);const a=o.bloodStage??0;let s=a;return o.kills>=4?s=2:o.kills>=2&&(s=1),s>a?(o.bloodStage=s,s===2&&n&&(n.everAwakenedWeapon=!0,n.unlockedStyles.blade_smith=!0),{name:r.name,stage:s,kills:o.kills}):null}function Bs(e,t,i){const n=e.inv[t];if(!n||n.out)return{ok:!1,err:"该武器不在货架上"};const o=P[n.id];if(!o||(n.bloodStage??0)<2)return{ok:!1,err:"仅克死 4 任主人的【传世凶器】可上墙供奉"};const r=`《嗜血·${o.name}》`,a={uid:n.uid,id:o.id,name:r,season:e.season,kills:n.kills??4,victims:n.victims??[],mod:n.mod};return delete e.inv[t],e.enshrined.push(a),i&&(i.museum.unshift(a),i.museum.length>24&&i.museum.pop(),i.everAwakenedWeapon=!0,i.unlockedStyles.blade_smith=!0),S(e,{k:"event",t:`供奉镇店凶器 ${r} 上墙`,v:0,note:"全客钱袋+8% · 盘口赔率+15%",journalOnly:!0}),{ok:!0,title:r}}function $t(e){return e.skipTutor||e.day>=5}function Gs(e,t){const i=is[t];return i?e.gollum.gear[t]?{ok:!1,err:"小咕噜已经装备了"}:e.cash<i.cost?{ok:!1,err:`金币不足（还差 ${i.cost-Math.round(e.cash)}G）`}:(e.cash-=i.cost,e.gollum.gear[t]=!0,S(e,{k:"gollum",t:`给${i.ownerName}买【${i.name}】`,v:-i.cost}),{ok:!0,name:i.name}):{ok:!1,err:"无效道具"}}function As(e,t){if(!e.gollum.gear.g_horn)return{ok:!1,err:"尚未购买【红漆大喇叭】"};if(e.gollum.loudUsedToday)return{ok:!1,err:"今天已经喊过一轮特卖了"};const i=e.inv[t];return!i||i.out?{ok:!1,err:"货品不在架上"}:(e.gollum.loudUsedToday=!0,e.gollum.freeBoostUid=t,{ok:!0})}function Ds(e,t=Math.random){if(!$t(e))return[];const i=[],n=e.gollum;if(n.pawTask==="scavenge"){const o=!!n.gear.g_cart,r=25+Math.floor(t()*45),a=o?r*2:r;e.cash+=a,S(e,{k:"gollum",t:"灰爪塔底捡破烂换钱",v:a}),i.push(`灰爪从塔底砖缝掏回 +${a}G 散碎铜板`);const s=o?.55:.25;if(t()<s){const d=le.filter(u=>!u.blackMarket&&(o?u.q===2||u.q===3:u.q<=2)),l=N(d,t),c=++e.uidSeq;e.inv[c]={uid:c,id:l.id,dur:Math.max(1,l.dur-1),fake:0,out:!1,origin:"recovered",boughtDay:e.day,recycledCount:1},e.seenW[l.id]=!0,i.push(`还顺手拖回一件二手【${l.name}】！`)}}else n.pawTask==="flyer"&&(n.extraGreedTomorrow=!0,i.push("灰爪趁夜在暗巷贴满黑广告——明天将多来 1 位贪婪肥羊！"));if(n.toothTask==="polish"){const o=n.gear.g_goldteeth?3:2;O(e,o,"金牙在街坊替铺子说好话"),i.push(`金牙满街吹嘘你家铺子稳当（风评 +${o}）`)}else if(n.toothTask==="eavesdrop"||n.toothTask==="scout"&&n.gear.g_coat){const o=n.gear.g_coat?1:.45;if(t()<o){const r=he(e.day),a=[];for(let s=1;s<=r;s++){const d=e.codex[s]??[!1,!1,!1];for(let l=0;l<3;l++)d[l]||a.push({f:s,i:l})}if(a.length){const s=N(a,t);e.codex[s.f]||(e.codex[s.f]=[!1,!1,!1]),e.codex[s.f][s.i]=!0,S(e,{k:"gollum",t:`金牙酒馆偷听到第 ${s.f} 层情报`,v:0,journalOnly:!0}),i.push(`金牙从醉汉嘴里套出第 ${s.f} 层【${oe[s.f-1].name}】新情报！`)}}}return i}function Ps(e,t){if(e.actBanner=null,e.day===8)e.actBanner={day:8,title:"第一幕高潮 · 全城悬赏淘金节！",desc:"连开两天！全城赏金猎人涌向锁妖塔：每日客流 +1、钱袋 +20%，地下生死盘口赔率整体 ×1.35！"};else if(e.day===16){e.actBanner={day:16,title:"第二幕高潮 · 商会严打紧缩期（D16–D18）！",desc:"连查三天！全街验货警惕 +10%、假货被抓加罚 60G；但真货售价 +18%，侥幸蒙混的假货更是暴利 +20%，还有便衣暗访混入客流！"};const i=e.customers.find(n=>!n.done&&!n.champ);i&&(i.auditor=!0,e.gollum.toothTask==="scout"&&(i.auditorFlagged=!0))}else if(e.day===24){const i=Ge(e,t,"clue_act3");e.actBanner={day:24,title:"第三幕高潮 · 宿敌清算狂热期（D24–D26）！",desc:`连嗨三天！全员钱袋 +25%、阵亡掉落金币 +25%，最后七天终局冲刺拉满！${i?`（意外截获【${i}】！）`:""}`}}}function Es(e){if(e.day<10)return{ok:!1,msg:"第 10 天起开放打点酒馆风声"};if(e.bribeUsedDay===e.day)return{ok:!1,msg:"今天已经打点过酒馆了"};if(e.cash<240)return{ok:!1,msg:"金币不足 240G"};e.cash-=240,e.bribeUsedDay=e.day;const i=he(e.day);let n=Math.max(1,e.hotIntelFloor||1),o=-1;for(let a=i;a>=1;a--){const s=e.codex[a],d=s?s.filter(Boolean).length:0;d>o&&(o=d,n=a)}e.hotIntelFloor=n;let r=0;for(const a of e.customers)a.done||(a.purse=Math.round(a.purse*1.15),r++);return S(e,{k:"misc",t:`打点酒馆炒热第 ${n} 层并招揽肥客`,v:-240}),{ok:!0,msg:`酒馆说书人开始猛吹第 ${n} 层！今日热点已切换，且 ${r} 位未接待客人钱袋 +15%！`}}function Is(e,t=Math.random){if(e.day<12)return{ok:!1,msg:"第 12 天起开放暗巷私炉秘铸"};if(e.commissionLastDay&&e.day-e.commissionLastDay<3)return{ok:!1,msg:`铁匠炉火冷却中（第 ${e.commissionLastDay+3} 天可再订）`};if(e.cash<650)return{ok:!1,msg:"金币不足 650G"};const n=le.filter(a=>(a.kind==="weapon"||a.kind==="armor")&&a.q>=4&&(!a.minDay||a.minDay<=e.day+4)),o=N(n.length?n:le.filter(a=>a.q>=3),t);e.cash-=650,e.commissionLastDay=e.day;const r=++e.uidSeq;return e.inv[r]={uid:r,id:o.id,dur:o.dur+1,fake:0,out:!1,origin:"event",boughtDay:e.day,recycledCount:0,cond:"fine"},e.seenW[o.id]=!0,S(e,{k:"buy",t:`私炉秘铸顺手尖货【${o.name}】`,v:-650}),{ok:!0,goodsName:o.name,msg:`暗巷大师秘密送来顺手【${o.name}】（耐久 +1），已摆上货架！`}}function Fs(e){const i=e.champTrainCount??0;if(i>=2)return{ok:!1,msg:"本季最多私下特训 2 次"};if(e.cash<460)return{ok:!1,msg:"金币不足 460G"};const n=(e.champ?e.roster.find(o=>o.rid===e.champ.rid&&!o.dead):void 0)??[...e.roster].filter(o=>!o.dead&&o.streak>=2).sort((o,r)=>r.streak-o.streak||r.grow-o.grow)[0];if(!n)return{ok:!1,msg:"尚无连胜 ≥ 2 的常客或封存冠军可供特训"};e.cash-=460,e.champTrainCount=i+1,n.grow=Math.round((n.grow+.14)*100)/100;for(const o of e.customers)o.rid===n.rid&&!o.done&&(o.grow=n.grow);return S(e,{k:"misc",t:`重金特训常客【${n.known?n.name:n.cls}】冲塔`,v:-460}),{ok:!0,msg:`砸下 460G 雇退役教头秘训！该常客永久攻防成长 +14%（当前 +${Math.round(n.grow*100)}%）！`}}function Rs(e,t,i=null){const o=(i!==null&&!t.bought.includes(i)?[...t.bought,i]:[...t.bought]).map(c=>ne(e,c)).filter(c=>!!c),r=o.filter(c=>c.kind==="weapon"),a=o.some(c=>c.eff==="ice_ward"),s=o.some(c=>c.eff==="calm"),d=he(e.day),l=[];for(let c=2;c<=d&&l.length<2;c++){const u=e.codex[c];if(!u)continue;const h=oe[c-1];if(u[1]&&r.length>0&&r.every(b=>b.cls.every(y=>y==="甲"||!!h.res[y])||b.el!=="无"&&!!h.res[b.el])){l.push({text:`${c}F${h.name}弹刀·易死`,tone:"dead"});continue}if(u[0]&&r.length>0&&r.some(b=>b.cls.some(y=>y!=="甲"&&!!h.weak[y])||b.el!=="无"&&!!h.weak[b.el]||c===5&&b.perk==="lamp")){l.push({text:`${c}F${h.name}克制·易活`,tone:"live"});continue}u[2]&&(c===3&&!a?l.push({text:"3F缺冰霜护符·恐慌",tone:"warn"}):(c===7||c===9)&&!s&&l.push({text:`${c}F缺镇静药·吃控`,tone:"warn"}))}return l}function ui(e,t,i){const n=e.stats??{sent:0,killed:0,fled:0,survived:0,fakesSold:0,maxSingleDeal:0,maxSingleBetWin:0,mostLethalWeapon:null},o=n.sent>0?Math.round(n.killed/n.sent*100):0;let r="B";t==="mastermind"||t==="champion"?r="S+":t==="godfather"||t==="abyss"||t==="buyout"||e.cash>=6e3?r="S":t==="estate"||e.cash>=3e3||i>=20?r="A":t==="bust"&&(r="C");let a="塔下老实算盘手",s="虽说手里沾了点灰，但跟整条黑巷相比你还算留了一手。";return t==="mastermind"?(a="锁妖塔幕后大股东",s="别人在塔里拼命，你在账房给怪物和猎人两边开工资。"):t==="champion"?(a="传奇铸造幕后推手",s="卖了半辈子坑货，最后竟然真亲手养出一位斩穿十层的活传奇！"):t==="godfather"||e.betProfitTotal>=800&&e.rep<=30?(a="暗巷赌盘活阎王",s="前厅卖假剑、后窗压死期，连锁妖塔里的石像鬼都想给你磕一个。"):t==="bust"?(a="倒贴路费慈善家",s="收租官把铁锁挂上门时都忍不住叹气：“没见过开黑店还能把自己开破产的。”"):o>=70&&n.killed>=12?(a="一把铁剑传三代",s=`送进塔 ${n.sent} 人、抬回来 ${n.killed} 具——灰爪和金牙这季跑断了八双草鞋！`):e.rep>=80&&n.fakesSold<=2?(a="黑巷里的白莲花",s="整条街都在造假，就你挂着“童叟无欺”还真干成了百年老字号！"):i>=24?(a="高塔百晓生大掌柜",s="塔里哪只怪怕火怕锤你比它亲妈还清楚，一本攻略卖穿整座城。"):e.betProfitTotal>=500&&(a="铁算盘地下大庄家",s="武器只挣个辛苦钱，真正让你数钱数到手抽筋的是后门那扇小暗窗。"),{grade:r,proprietorTitle:a,roastLine:s,sent:n.sent,killed:n.killed,fled:n.fled,survived:n.survived,killRatePct:o,fakesSold:n.fakesSold,maxSingleDeal:n.maxSingleDeal,maxSingleBetWin:n.maxSingleBetWin,mostLethalWeapon:n.mostLethalWeapon}}function zi(e,t,i,n){var s;let o=1;const r=e.inv[i];return e.originStyle==="bookie"&&(o*=.82),_t(e,"strict_audit")&&V(e,i)===0&&(o*=1.15),e.hypedGoodsId&&e.hypedGoodsId===t.id&&(o*=1.35),e.gollum.freeBoostUid===i&&(o*=1.25),Oe(e.day)==="crackdown"&&(o*=V(e,i)>0?1.2:1.18),r&&(r.bloodStage===2?o*=1.45:r.bloodStage===1&&(o*=1.2),e.originStyle==="blade_smith"&&(r.bloodStage??0)>0&&(o*=1.25),n.darkBuyer&&((r.bloodStage??0)>0||t.blackMarket)&&(o*=1.4)),((s=e.dailyFlavor)==null?void 0:s.fx)==="rain_def"&&(t.kind==="armor"||t.kind==="item")&&(o*=1.1),o}function qs(e,t=Math.random){if(e.day<2)return null;const i=N(os,t);return{id:i.id,icon:i.icon,title:i.title,desc:i.desc,fx:i.fx,fxHint:i.fxHint,claimed:i.fx!=="cat_coin"}}function Os(e){const t=e.dailyFlavor;return!t||t.fx!=="cat_coin"||t.claimed?{ok:!1,msg:"今天的小确幸已经领过啦"}:(t.claimed=!0,e.cash+=8,S(e,{k:"misc",t:"撸巷口肥橘猫顺走旧铜币",v:8}),{ok:!0,msg:"肥橘呼噜了两声翻了个身，你顺手揣走 +8G 铜币！"})}function js(e,t=Math.random){return e.day<3||e.day===28||t()>.55?null:{...N(ss,t),claimed:!1}}function Ns(e,t=Math.random){const i=e.gollumAntic;if(!i||i.claimed)return{ok:!1,msg:"已经教训过小咕噜啦"};if(i.claimed=!0,i.rewardKind==="gold")return e.cash+=i.val,S(e,{k:"gollum",t:`${i.who==="paw"?"灰爪":"金牙"}柜台杂耍捡漏`,v:i.val}),{ok:!0,msg:i.text};if(i.rewardKind==="rep")return O(e,i.val,`${i.who==="paw"?"灰爪":"金牙"}日常活宝挣了点脸面`),{ok:!0,msg:i.text};if(i.rewardKind==="scrap"){e.intelScrap=(e.intelScrap??0)+1;let n="";if(e.intelScrap>=3){const o=he(e.day),r=[];for(let a=1;a<=o;a++){const s=e.codex[a]??[!1,!1,!1];for(let d=0;d<3;d++)s[d]||r.push({f:a,i:d})}if(r.length>0){const a=N(r,t);e.codex[a.f]||(e.codex[a.f]=[!1,!1,!1]),e.codex[a.f][a.i]=!0,e.intelScrap=0,n=`（凑齐 3 份残页，拼出第 ${a.f} 层【${oe[a.f-1].name}】新情报！）`}else e.intelScrap=2}return S(e,{k:"gollum",t:"从灰爪嘴里抢下半张情报残页",v:0,journalOnly:!0}),{ok:!0,msg:i.text+n}}return{ok:!0,msg:i.text}}function Ki(e,t,i=Math.random){var h,k,b,y;if(e.stockConds={},((h=e.morningEvent)==null?void 0:h.kind)==="stomachache")return[];const n=e.day<=4?2:e.day<=9?3:e.day<=18?4:5,o=t!=null&&t.perks.extraStock?7:6,r=!!(t!=null&&t.perks.blackMarket||Se(e)||((k=e.morningEvent)==null?void 0:k.kind)==="smuggler"),a=v=>(!v.blackMarket||r)&&(!v.minDay||e.day>=v.minDay);let s=le.filter(v=>a(v)&&v.q<=n&&v.cost<=Math.max(80,e.cash*.85));s.length<o&&(s=le.filter(v=>a(v)&&v.cost<=Math.max(80,e.cash*.85))),s.length<4&&(s=le.filter(a).sort((v,m)=>v.cost-m.cost).slice(0,o));const d=[],l=new Set,c=v=>{const m=P[v];m&&!l.has(m.id)&&(d.push(m),l.add(m.id))};if(!e.skipTutor&&e.day===1){const m=["w3","w2","w1"].map(f=>P[f]).filter(Boolean);for(const f of m)e.seenW[f.id]=!0;return m}if(e.reservedStockId&&c(e.reservedStockId),!e.skipTutor&&e.day===2?c("w6"):!e.skipTutor&&e.day===3&&c("w1"),((b=e.dayEvent)==null?void 0:b.kind)==="gargoyle_bounty"&&c("w6"),((y=e.morningEvent)==null?void 0:y.kind)==="smuggler"){const v=le.filter(m=>!l.has(m.id)&&(m.blackMarket||m.q===Math.min(5,n+1)));if(v.length){const m=N(v,i);d.push(m),l.add(m.id)}}let u=0;for(;d.length<o&&u++<200;){const v=N(s,i);l.has(v.id)||(l.add(v.id),d.push(v))}if(e.day>=6)for(const v of d){if(v.kind==="item"||v.id===e.reservedStockId)continue;const m=i();m<.12?e.stockConds[v.id]="flawed":m<.22&&(e.stockConds[v.id]="fine")}for(const v of d)e.seenW[v.id]=!0;return d}function Zt(e,t){var o,r,a;let i=1;((o=e.dayEvent)==null?void 0:o.kind)==="discount"&&(i*=.75),(r=e.morningEvent)!=null&&r.priceMul&&(i*=e.morningEvent.priceMul);const n=(a=e.stockConds)==null?void 0:a[t.id];return n==="flawed"?i*=.7:n==="fine"&&(i*=1.15),Math.max(1,Math.round(t.cost*i))}function Us(e,t,i=Math.random){var s,d;const n=Yt(e),o=se(e).length;if(t.length>0&&o+t.length>n)return{ok:!1,cost:0,err:`货架已满（现有 ${o}/${n} 格，请先清仓或少选几件）`};let r=0;for(const l of t){const c=P[l];if(!c)return{ok:!1,cost:0,err:"无效商品"};r+=Zt(e,c)}if(r>e.cash)return{ok:!1,cost:r,err:`金币不足（需要 ${r}G，当前 ${Math.round(e.cash)}G）`};for(const l of t){const c=P[l],u=(s=e.stockConds)==null?void 0:s[c.id],h=c.kind==="item"?c.dur:u==="flawed"?Math.max(1,c.dur-1):u==="fine"?c.dur+1:c.dur,k=++e.uidSeq;e.inv[k]={uid:k,id:c.id,dur:h,fake:0,out:!1,origin:"bought",boughtDay:e.day,recycledCount:0,cond:u},e.seenW[c.id]=!0}e.cash-=r,e.reservedStockId=null;let a;if(((d=e.morningEvent)==null?void 0:d.kind)==="buy2_get1"&&t.length>=2){const l=le.filter(h=>h.kind==="item"),c=N(l,i),u=++e.uidSeq;e.inv[u]={uid:u,id:c.id,dur:1,fake:0,out:!1,origin:"event",boughtDay:e.day,recycledCount:0},e.seenW[c.id]=!0,a=c.name,S(e,{k:"buy",t:`满 2 件清仓赠品【${c.name}】`,v:0,journalOnly:!0})}return t.length>0&&S(e,{k:"buy",t:`进货 ${t.length} 件`,v:-r}),e.phase="counter",{ok:!0,cost:r,bonusItemName:a}}function ft(e,t){const i=me[t];if(t===0)return{unlocked:!0,unlockFee:0,matFee:0,total:0};if(e.originStyle==="fake_lord")return{unlocked:!0,unlockFee:0,matFee:0,total:0};const n=t===3&&ke(e)>=20,o=!!(e.fakeUnlocked[t]||n||q(e,"C1")),r=o?0:i.unlockCost,a=Math.round(i.matCost*Uo(e));return{unlocked:o,unlockFee:r,matFee:a,total:r+a}}function Ws(e,t,i){const n=e.inv[t];if(!n||n.out)return{ok:!1,paid:0,err:"货品不在架上"};const o=P[n.id];if(!o||o.kind==="item")return{ok:!1,paid:0,err:"消耗品无法造假"};if(i>0&&Ci(e))return{ok:!1,paid:0,err:"第 3 天起开放赝品工艺"};if(i===0)return n.fake=0,{ok:!0,paid:0};if(n.fake===i)return{ok:!0,paid:0};const r=ft(e,i);if(e.cash<r.total)return{ok:!1,paid:0,err:`金币不足（需 ${r.total}G）`};e.cash-=r.total,r.unlocked||(e.fakeUnlocked[i]=!0),n.fake=i;const a=r.unlockFee>0?`解锁并制作「${me[i].name}」`:`制作「${me[i].name}」`;return S(e,{k:"fake",t:`${a}（${o.name}）`,v:-r.total}),{ok:!0,paid:r.total}}function Vi(e,t){let i=0;for(const n of se(e)){const o=P[n.id];o&&(Ct(e,t,o)||ti(e,t,o))&&i++}if(!$e(e)&&!K[t.trait].noIntel&&!t.intel)for(let n=1;n<=10;n++){if(e.volumes[n]){e.volFake[n]||i++;continue}const o=e.codex[n];if(o)for(let r=0;r<3;r++)o[r]&&!e.intelFake[`${n}-${r}`]&&i++}return i}function Ve(e){return e.bought.length>0||!!e.intel}function ue(e,t,i){var v;const n=ne(e,i);if(!n)return null;const o=K[t.trait],r=Math.max(0,t.purse-t.spent),a=Math.max(8,Math.round(Ri(e,n,t.cls,i)*zi(e,n,i,t))),d=n.kind==="armor"||n.kind==="item"&&n.eff!=="atk"?o.defGoodsK:o.goodsK,l=o.bundleFrenzy&&t.bought.length>0?1+t.bought.length*.2:1,c=((v=e.dailyFlavor)==null?void 0:v.fx)==="hangover_tol"?1.15:1,u=Math.min(Math.round(a*d),r),h=Math.max(10,Math.round(o.tol*Fo(e)*l*c*a/70)),k=Math.max(1,Math.round(n.cost*.75)),b=Math.min(r,Math.round(a*2.5)),y=r<k;return{isIntel:!1,isVol:!1,isFake:V(e,i)>0,basePrice:a,hiddenW:u,tolS:h,minPrice:y?r:k,maxPrice:y?r:Math.max(k,b),purseLeft:r,skint:y,mustBuy:!1,hateCheap:!!o.hateCheap}}function ii(e,t,i,n,o,r){const a=K[t.trait],s=Math.max(0,t.purse-t.spent);let d=o?Oi(e,i):qi(e,i,n,t.trait);r&&(d=Math.round(d*1.4));const l=a.sharp?Math.round(d*So):d,c=Math.max(12,Math.round((a.intelTol+No(e))*.6)),u=Math.max(1,Math.round(d*.6)),h=Math.min(s,Math.round(d*2.2)),k=s<u;return{isIntel:!0,isVol:o,isFake:r,basePrice:d,hiddenW:l,tolS:c,minPrice:k?s:u,maxPrice:k?s:Math.max(u,h),purseLeft:s,skint:k,mustBuy:!!a.mustIntel,hateCheap:!1}}function oi(e,t,i=1,n){if(e.skint||t>e.purseLeft)return 0;if(e.isIntel&&e.mustBuy||e.isIntel&&e.isFake)return 1;if(e.hateCheap&&!e.isIntel&&t<e.basePrice*.85){const a=(e.basePrice*.85-t)/Math.max(10,e.basePrice*.35);return Y(.75-a*.5,.15,.75)}if(t<=e.hiddenW)return 1;let o=e.tolS;e.isIntel&&i===2&&n&&(o+=K[n].ripTol);const r=Math.max(0,(t-e.hiddenW)/Math.max(8,o));return Math.max(.05,1-r*r*.75)}function dt(e,t){if(e.skint||t>e.purseLeft)return{zone:"skint",bandLabel:"钱袋见底",line:"他把钱袋底朝天抖了抖 —— 连最低价都凑不出。",mood:"leave"};if(e.isIntel&&e.mustBuy&&t>e.hiddenW)return{zone:"hesitate",bandLabel:"咬牙接受",line:"「……太贵了点。但保命的消息，我非买不可。」",mood:"frown"};if(e.hateCheap&&!e.isIntel&&t<e.basePrice*.85)return{zone:"insulted",bandLabel:"嫌太寒酸",line:"「报这么贱的价，你拿破烂打发叫花子呢？」他冷哼一声。",mood:"dark"};if(t<=e.hiddenW*.88)return{zone:"steal",bandLabel:"爽快稳拿",line:"「这价痛快！包起来吧。」他生怕你反悔。",mood:"happy"};if(t<=e.hiddenW)return{zone:"safe",bandLabel:"眼神松动",line:"「还算公道，我收下了。」他开始摸钱袋。",mood:"nod"};const i=(t-e.hiddenW)/Math.max(8,e.tolS);return i<=.25?{zone:"hesitate",bandLabel:"略有犹豫",line:"「啧，略微贵了点吧……」他皱起眉，手指摩挲着钱袋。",mood:"frown"}:i<=.58?{zone:"angry",bandLabel:"脸色发沉",line:"「你这是趁火打劫啊？」他脸色沉了下来，随时可能谈崩。",mood:"dark"}:{zone:"walkout",bandLabel:"转身欲走",line:"「算了，当我白跑一趟。」他一只脚已经迈向门外。",mood:"leave"}}function Bt(e,t,i,n){var l,c;const o=V(e,i);if(o===0)return null;if(ye(e,`${t.trait}:fake`),t.auditor){const u=(c=(l=e.gollum)==null?void 0:l.gear)!=null&&c.g_smoke?80:160,h=Math.min(e.cash,u);e.cash-=h,e.dayFake++,t.auditor=!1,Be(e,I.stainFake),O(e,-5,"被商会暗访打假员当场抓包",J(e,t));const k=ci(e);return e.ban[`${t.cls}-${t.trait}`]=e.day+k,S(e,{k:"fake",t:"暗访打假员当场罚款",v:-h,who:J(e,t)}),{title:"商会暗访抓包！",quote:`「亮牌！我是商会暗访打假员——竟敢把假货卖到本官头上？罚款 ${h}G！」`,repLoss:5,banDays:k,isIntel:!1}}if(t.vip||t.darkBuyer||n()>=Qo(e,i,t.trait))return null;const r=ne(e,i),a=me[o];e.dayFake++,Be(e,I.stainFake),O(e,I.fakeCaught,`赝品被${t.trait}识破`,J(e,t));const s=ci(e);e.ban[`${t.cls}-${t.trait}`]=e.day+s;const d=Oe(e.day)==="crackdown"?Math.min(e.cash,60):0;return d>0&&(e.cash-=d),S(e,{k:"fake",t:`${(r==null?void 0:r.name)??"赝品"}被当场掂出${d>0?"（严打期加罚）":""}`,v:-d,who:J(e,t),note:`封杀 ${s} 天`}),{title:d>0?"严打期穿帮加罚！":"他掂出来了",quote:d>0?`「这不是${a.name}的成色！巡街卫兵快来——当场罚没 ${d}G！」`:`「这不是${a.name}的成色，当我没摸过真家伙？」`,repLoss:Math.abs(I.fakeCaught),banDays:s,isIntel:!1}}function Gt(e,t,i,n,o,r="",a){var y;const s=ne(e,i);if(!s)return{status:"blocked",price:0,message:"货品已失效"};const d=V(e,i),l=J(e,t);let c=null;!Ct(e,t,s)&&ti(e,t,s)&&(c=cs(e,t,s)),t.bought.push(i),t.paid[i]=n,e.inv[i].out=!0,t.spent+=n,e.cash+=n,e.soldW[s.id]=(e.soldW[s.id]??0)+1,e.soldT[t.trait]=(e.soldT[t.trait]??0)+1,e.stats||(e.stats={sent:0,killed:0,fled:0,survived:0,fakesSold:0,maxSingleDeal:0,maxSingleBetWin:0,mostLethalWeapon:null}),n>e.stats.maxSingleDeal&&(e.stats.maxSingleDeal=Math.round(n)),d>0&&e.stats.fakesSold++;const u=ce(e,t);u&&(u.lastPaidByGoods[s.id]=n);let h="";if(d>0){e.dayFake++,Be(e,I.stainFake);const v=Gi(e);O(e,-v,`赝品蒙混过关（${s.name}）`,l),S(e,{k:"fake",t:`${r}${s.name}（${me[d].name}）`,v:n,who:l})}else if(n<=o*.85&&(t.kindDeal=!0),S(e,{k:"sell",t:`${r}${s.name}`,v:n,who:l}),t.auditor){t.auditor=!1,e.cash+=60,O(e,4,"通过商会暗访员真货抽检",l),S(e,{k:"event",t:"商会暗访抽检合格奖金",v:60,who:l});const v=Ge(e,a,"clue_audit");h=` · 暗访员亮牌点赞（+60G · 风评+4${v?` · 得【${v}】`:""}）！`}const b=(((y=e.inv[i])==null?void 0:y.origin)==="recovered"?`一货两吃！刚从上个倒霉蛋身上扒回的【${s.name}】又卖出 +${n}G`:d>0?`赝品蒙混过关 · +${n}G`:`成交 · +${n}G`)+h;return{status:"sold",price:n,message:b,swapResult:c}}function Qi(e,t,i,n,o,r,a){const s=K[t.trait],d=oe[i-1],l=J(e,t);if(o){e.volSold[i]=(e.volSold[i]??0)+1;for(let h=0;h<3;h++)e.intelSold[`${i}-${h}`]=(e.intelSold[`${i}-${h}`]??0)+1}else{const h=`${i}-${n}`;e.intelSold[h]=(e.intelSold[h]??0)+1}t.spent+=a,e.cash+=a,e.soldT[t.trait]=(e.soldT[t.trait]??0)+1,s.blab&&(o?e.volBlab[i]=!0:e.intelBlab[`${i}-${n}`]=!0),t.intel={floor:i,idx:o?-1:n,vol:o,fake:r,blab:!!s.blab,tip:!!(s.tipster&&!r)};const c=o?`《${d.name}攻略》整册`:`${d.name}情报`;if(S(e,{k:o?"vol":"intel",t:`${c}${r?"（假）":""}`,v:a,who:l}),r)if(e.dayFake++,Be(e,o?I.stainVol:I.stainIntel),o){e.volFake[i]=!0;for(let h=0;h<3;h++)e.intelFake[`${i}-${h}`]=!0;O(e,I.volFake,`假整册（${d.name}）`,l)}else e.intelFake[`${i}-${n}`]=!0,O(e,I.intelFake,`假情报（${d.name}）`,l);else O(e,o?I.volTrue:I.intelTrue,`卖了真${o?"整册":"情报"}（${d.name}）`,l);const u=t.trait==="谨慎"?yt(e,t):!1;return{status:"sold",price:a,revealedName:u,message:`${r?"假":""}${o?"整册":"情报"}出手 · +${a}G${s.blab?"（被他四处传开了）":""}`}}function Hs(e,t,i,n,o=Math.random,r){ye(e,`${t.trait}:gprice`);const a=ue(e,t,i);if(!a||a.skint||n>a.purseLeft)return{status:"blocked",price:0,message:"他钱袋不够支付这个价钱"};const s=oi(a,n,1,t.trait);if(o()>=s)return{status:"failed",price:n,message:"谈崩了，他准备转身走人"};const d=Bt(e,t,i,o);return d?{status:"caught",price:0,message:"赝品被当场识破！",caughtDetail:d}:Gt(e,t,i,n,a.basePrice,"",r)}function Zs(e,t,i,n,o=Math.random,r){if(!Zi(e))return{status:"blocked",price:0,message:"今日恐吓机会已用尽或未走黑道"};const a=ue(e,t,i);if(!a||n>a.purseLeft||n<=0)return{status:"blocked",price:0,message:"他钱袋实在掏不出这笔钱"};e.intimidateUsedToday=!0;const s=Bt(e,t,i,o);return s?{status:"caught",price:0,message:"拍桌恐吓时赝品露馅！",caughtDetail:s}:Gt(e,t,i,n,a.basePrice,"拍桌威慑 · ",r)}function zs(e,t,i){if(!_t(e,"loan_street"))return{status:"blocked",price:0,message:"仅【高利贷一条街】契约开放常规赊账"};if(t.loanDeal)return{status:"blocked",price:0,message:"该客人本趟已签过欠条"};const n=ne(e,i);if(!n||n.kind!=="weapon")return{status:"blocked",price:0,message:"仅武器支持签欠条赊账"};if(!Ct(e,t,n))return{status:"blocked",price:0,message:"他已带不下更多武器"};const o=ue(e,t,i),r=(o==null?void 0:o.basePrice)??Math.round(n.cost*1.4),a=Math.round(r*1.65),s=Math.max(40,Math.round(n.cost*.95));return t.bought.push(i),t.paid[i]=0,e.inv[i].out=!0,t.loanDeal={amount:a,collateral:s,goodsName:n.name},S(e,{k:"loan",t:`赊账签契【${n.name}】（活还${a}G/死抵${s}G）`,v:0,who:J(e,t),journalOnly:!0}),{status:"sold",price:0,message:`签下卖身欠条！他拎走【${n.name}】进塔，活着还 ${a}G，死了抵押物 +${s}G！`}}function Ks(e,t,i,n,o,r,a,s=Math.random,d){var b,y;const l=K[t.trait];if(ye(e,`${t.trait}:buy`),ye(e,`${t.trait}:iprice`),l.noIntel)return{status:"blocked",price:0,message:"他不买情报"};if(l.noRip&&a===2)return{status:"blocked",price:0,message:"他拒接宰客价"};const c=ii(e,t,i,n,o,r),u=Y(Math.round(c.basePrice*Rt[a].k),c.minPrice,c.maxPrice);if(c.skint||u>c.purseLeft)return{status:"blocked",price:0,message:"他钱袋不够买这条消息"};if(r&&t.auditor){const v=(y=(b=e.gollum)==null?void 0:b.gear)!=null&&y.g_smoke?80:160,m=Math.min(e.cash,v);return e.cash-=m,t.auditor=!1,e.dayFake++,Be(e,o?I.stainVol:I.stainIntel),O(e,-5,"卖假情报给商会暗访员遭重罚",J(e,t)),S(e,{k:"intel",t:"暗访员抓包假情报罚款",v:-m,who:J(e,t)}),{status:"caught",price:0,message:"商会暗访员当场识破假情报！",caughtDetail:{title:"暗访员亮牌查处！",quote:`「敢编假塔谱糊弄商会便衣？罚款 ${m}G！」`,repLoss:5,banDays:Dt,isIntel:!0}}}if(r&&l.sharp&&!t.darkBuyer&&s()<Lo){if(o){e.volFake[i]=!0;for(let v=0;v<3;v++)e.intelFake[`${i}-${v}`]=!0}else e.intelFake[`${i}-${n}`]=!0;return e.dayFake++,Be(e,o?I.stainVol:I.stainIntel),O(e,Ft,"假消息被精明当场看穿",J(e,t)),e.ban[`${t.cls}-${t.trait}`]=e.day+Dt,S(e,{k:"intel",t:"假消息被当场戳穿",v:0,who:J(e,t)}),{status:"caught",price:0,message:"假消息被他当场戳穿！",caughtDetail:{title:"他看穿了谎话",quote:"「这条是反着写的。你当我没走过塔？」",repLoss:Math.abs(Ft),banDays:Dt,isIntel:!0}}}const h=oi(c,u,a,t.trait);if(s()>=h)return{status:"failed",price:u,message:"他觉得消息开价太黑，转身要走"};const k=Qi(e,t,i,n,o,r,u);if(!r&&t.auditor){t.auditor=!1,e.cash+=60,O(e,4,"真情报通过商会暗访员抽检",J(e,t)),S(e,{k:"event",t:"暗访员真情报抽检奖金",v:60,who:J(e,t)});const v=Ge(e,d,"clue_audit");k.message+=` · 暗访员嘉奖 +60G${v?` · 得【${v}】`:""}`}return k}function Vs(e,t,i,n=Math.random,o){if(t.salvageLeft<=0)return{status:"blocked",price:0,message:"他已不再给讲价机会"};const r=ue(e,t,i);if(!r)return{status:"blocked",price:0,message:"货品无效"};const a=Math.min(Math.round(r.basePrice*(t.trait==="自负"?.9:1)),r.purseLeft);if(a<=0)return{status:"blocked",price:0,message:"他钱袋空了"};if(t.salvageLeft--,t.trait==="精明"||t.auditor){const d=Bt(e,t,i,n);if(d)return{status:"caught",price:0,message:"让步验货时赝品露馅了！",caughtDetail:d}}const s=Gt(e,t,i,a,r.basePrice,"让步 · ",o);return t.trait==="自负"&&O(e,1,"给足自负客人面子",J(e,t)),s}const Qe=8;function Qs(e,t,i,n,o=Math.random,r){if(e.cash<Qe)return{status:"blocked",price:0,message:`金币不足 ${Qe}G，拿不出酒水留客`};const a=ue(e,t,i);if(!a||n>a.purseLeft)return{status:"blocked",price:0,message:"他钱袋不够这个价"};e.cash-=Qe,S(e,{k:"misc",t:"端茶留客再谈",v:-Qe,who:J(e,t)});const s=Math.max(.45,oi(a,n,1,t.trait));if(o()>=s)return{status:"failed",price:0,message:"他头也不回地推门走了"};const d=Bt(e,t,i,o);return d?{status:"caught",price:0,message:"留客再谈时赝品露馅了！",caughtDetail:d}:Gt(e,t,i,n,a.basePrice,"留客 · ",r)}function Ys(e,t,i,n,o){if(t.salvageLeft<=0)return{status:"blocked",price:0,message:"没有让步机会"};const r=ii(e,t,i,n,o,!1),a=Math.min(r.basePrice,r.purseLeft);return a<=0?{status:"blocked",price:0,message:"他钱袋空了"}:(t.salvageLeft--,Qi(e,t,i,n,o,!1,a))}function Et(e,t){if(Ve(t))return{free:!0,empty:!1,blocked:!0};e.activeBet&&e.activeBet.customerOid===t.oid&&(e.cash+=e.activeBet.stake,S(e,{k:"bet",t:`取消押注退还筹码（${e.activeBet.label}）`,v:e.activeBet.stake}),e.activeBet=null);const i=Vi(e,t)===0;let n=!0;return i?n=!0:e.refuseFree>0?(e.refuseFree--,n=!0):(O(e,I.refuse,"撵走了客人",J(e,t)),n=!1),t.done=!0,t.result="refused",{free:n,empty:i}}function It(e,t){if(t<1||t>10)return null;e.codex[t]||(e.codex[t]=[!1,!1,!1]);for(let i=0;i<3;i++)if(!e.codex[t][i])return e.codex[t][i]=!0,i;return null}function Xs(e,t,i=Math.random,n){var ee,te,je,Ne,Ue,We,U,Q,Le,He,Ae;const o=Jo(e,t),r=ce(e,t);r&&(r.recorded=!0,r.visits++),t.trait==="贪婪"&&t.bought.length>0&&yt(e,t),ye(e,`${t.trait}:floor`),ye(e,`mech:${t.cls}`);const a=[],s=(_,E)=>{const H=O(e,_,E,J(e,t));H&&a.push({v:H,reason:E})},d=[],l=[];for(const _ of t.bought){const E=ne(e,_);(E==null?void 0:E.kind)==="item"?(d.push(E.name),delete e.inv[_],delete t.paid[_]):E&&l.push(_)}t.bought=l;const c=[],u=[];let h=0,k=null,b=null,y=0,v=!1,m=!1,f=null,$=null,p=null,T=0,L=null,Z,B,F=0,W;const G=J(e,t);if(t.done=!0,o.alive){if(t.result=o.fled?"fled":"live",o.escaped){for(const _ of t.bought)e.inv[_]&&(e.inv[_].out=!0);r&&(r.streak=0,r.gear=t.bought.map(_=>{const E=e.inv[_];return E?{uid:_,id:E.id,dur:E.dur,fake:E.fake,paid:t.paid[_]??0}:null}).filter(_=>!!_),Pt(e,r,i)),S(e,{k:"exped",t:"撕开传送卷轴脱身",v:0,who:G,note:"装备完好带回"})}else if(o.fled){const _=[...t.bought];for(let H=0;H<_.length;H++){const ie=_[H],D=e.inv[ie];if(!D)continue;if(D.mod==="glue"||H%2===0){const ae=P[D.id],fe=(ae==null?void 0:ae.perk)==="cursed_axe"?1:0,at=D.mod==="wax";D.out=!1,D.origin="recovered",D.recycledCount=(D.recycledCount??0)+1,at||(D.dur-=(D.fake>0?2:1)+fe),D.dur<=0?(delete e.inv[ie],u.push(ie)):c.push(ie)}else delete e.inv[ie],u.push(ie)}t.bought=t.bought.filter(H=>!!e.inv[H]&&e.inv[H].out),r&&(r.streak=0,r.gear=[],Pt(e,r,i));const E=Math.max(1,o.reach);E<=1?s(-2,"盗贼一层未过便逃了"):E>=3&&s(1,"盗贼从深层全身溜回"),S(e,{k:"exped",t:`第 ${E} 层逃脱`,v:0,who:G,note:c.length?`遗落 ${c.length} 件回店（耐久已扣）`:"逃命时装备尽数损毁"})}else{for(const D of t.bought)e.inv[D]&&(e.inv[D].out=!0,o.hadWinWithoutHeal&&(e.inv[D].dur=Math.max(1,e.inv[D].dur-1)));r&&(r.gear=t.bought.map(D=>{const ge=e.inv[D];return ge?{uid:D,id:ge.id,dur:ge.dur,fake:ge.fake,paid:t.paid[D]??0}:null}).filter(D=>!!D)),s(I.live,`${t.cls}活着回来`),t.kindDeal&&s(I.liveKind,"实诚价卖真货，逢人夸你"),S(e,{k:"exped",t:`通关第 ${o.target} 层生还`,v:0,who:G,note:"装备随他带走"});const _=`${t.cls}-${t.trait}`;e.vip.some(D=>D.k===_)||(e.vip.push({k:_,cls:t.cls,trait:t.trait}),e.vip.length>4&&e.vip.shift());const E=t.bought.length>0||d.length>0,H=e.day>=10?3:2,ie=E&&o.reach>=H;if(r&&(ie&&(r.streak++,r.grow=Math.pow(1+Go,r.streak)-1,r.streak===3&&!r.champ&&(v=!0),r.streak>=Bo&&!r.champ&&!e.champ&&(r.champ=!0,r.status="sealed",r.sealedDay=e.day,e.champ={rid:r.rid,sealedDay:e.day,returned:!1,returnDay:0,win:!1,dead:!1},m=!0,S(e,{k:"exped",t:`封存候补冠军：${nt(r)}`,v:0,who:G,note:"第 28 天归来决战深渊"}))),r.status==="active"&&Pt(e,r,i)),o.champWin&&e.champ?(e.champ.win=!0,S(e,{k:"exped",t:"踏穿第 10 层 · 深渊之心！",v:0,who:G})):o.champLose&&e.champ&&S(e,{k:"exped",t:`决赛止步第 ${o.reach} 层`,v:0,who:G}),t.intel&&!t.intel.fake&&K[t.trait].tipster){const D=((ee=oe[Y(t.intel.floor,1,10)-1])==null?void 0:ee.drop)??0;y=Math.round(D*To),y>0&&(e.cash+=y,e.nextPurseBonus=.1,S(e,{k:"drop",t:`精明按图索骥分红（${t.intel.floor} 层）`,v:y,who:G,note:"下位来客钱袋 +10%"}))}}if(t.cls==="盗贼"){const _=Y(o.reach||1,1,o.open),E=Math.max(.45,.65-(_-1)*.03);i()<E&&It(e,_)!==null&&($=_,S(e,{k:"intel",t:`盗贼顺手摸回 ${_} 层情报`,v:0,who:G}))}if(q(e,"B2")){const _=o.fled?re.fleeIntel:re.liveIntel,E=Y(o.target||1,1,o.open);i()<_&&It(e,E)!==null&&(p=E,S(e,{k:"intel",t:`线人网传回 ${E} 层情报`,v:0,who:G}))}}else{t.result="dead",t.deadFloor=o.deadFloor,t.trait==="精明"&&r&&!r.known&&(yt(e,t),f=r.name);const _=oe[o.deadFloor-1];let E=_.drop;((te=e.dayEvent)==null?void 0:te.kind)==="gargoyle_bounty"&&o.deadFloor===2&&(E+=35),((je=e.dailyFlavor)==null?void 0:je.fx)==="fog_drop"&&o.deadFloor>=2&&(E+=10);const H=(_t(e,"blood_moon")?1.4:1)*((Ue=(Ne=e.gollum)==null?void 0:Ne.gear)!=null&&Ue.g_lockpick?1.25:1)*(Oe(e.day)==="reckoning"?1.25:1);h=Math.round(E*H),e.cash+=h,e.gollum&&e.gollum.totalDrags++,S(e,{k:"drop",t:`倒在 ${o.deadFloor} 层（${_.name}）`,v:h,who:J(e,t)}),r&&(r.dead=!0,r.status="dead",r.streak=0,r.grow=0,r.deadFloor=o.deadFloor,r.gear=[],e.champ&&e.champ.rid===r.rid&&(e.champ.dead=!0));const D=!(o.deadFloor===1&&e.day>5)||!!((U=(We=e.gollum)==null?void 0:We.gear)!=null&&U.g_sack)&&i()<.7,ge=t.bought.some(pe=>{var de;return(((de=e.inv[pe])==null?void 0:de.fake)??0)>0}),ae=t.bought.length+d.length>0,fe=r!=null&&r.known?r.name:`${t.cls}·${t.trait}`;for(const pe of t.bought){const de=e.inv[pe];if(!de)continue;if(!D){delete e.inv[pe],u.push(pe);continue}const Ze=P[de.id],io=(Ze==null?void 0:Ze.perk)==="cursed_axe"?1:0,oo=$t(e)&&((Q=e.gollum)==null?void 0:Q.pawTask)==="guard_loot"&&i()<.45,so=de.mod==="wax"||e.originStyle==="blade_smith"&&!!(Ze&&Ze.q>=3)||oo;if(de.out=!1,de.origin="recovered",de.recycledCount=(de.recycledCount??0)+1,so||(de.dur-=(de.fake>0?2:1)+io),de.dur<=0)delete e.inv[pe],u.push(pe);else{c.push(pe);const ri=_s(e,pe,fe,n);ri&&(Z=ri)}}t.bought=[],!(t.intel&&t.intel.fake)&&!ge&&(o.deadFloor>=4?s(2,`死在第 ${o.deadFloor} 层，街坊称赞你家家伙够硬`):o.deadFloor>=2&&ae&&s(1,`倒在第 ${o.deadFloor} 层，大伙只道他艺不如人`)),(Le=t.intel)!=null&&Le.fake&&K[t.trait].careExpose&&(Be(e,I.stainIntel),s(Si,"假纸条从谨慎尸身上被翻出"));const at=It(e,o.deadFloor);if(at!==null)k=o.deadFloor,b=at;else{const pe=ys(e,o.deadFloor,i);T=pe.goldEarned,L=pe.synthFloor}(He=e.darkBounty)!=null&&He.active&&!e.darkBounty.done&&o.deadFloor>=2&&(F=e.darkBounty.reward,e.darkBounty.done=!0,e.cash+=F,S(e,{k:"event",t:"地下暗花黑单赏金兑现",v:F,who:J(e,t)}))}if(t.loanDeal&&(o.alive?(e.cash+=t.loanDeal.amount,B={paid:t.loanDeal.amount,note:`活着归还高利贷本息 +${t.loanDeal.amount}G！`},S(e,{k:"loan",t:`收回赊账高利贷（${t.loanDeal.goodsName}）`,v:t.loanDeal.amount,who:G})):(e.cash+=t.loanDeal.collateral,B={paid:t.loanDeal.collateral,note:`人没了，祖传抵押物变现 +${t.loanDeal.collateral}G！`},S(e,{k:"loan",t:"没收死者高利贷抵押物",v:t.loanDeal.collateral,who:G}))),o.champWin){const _=Ge(e,n,"clue_abyss");_&&(W=_)}const j=(o.alive&&!o.fled?t.bought:c).map(_=>{var E,H;return(H=P[((E=e.inv[_])==null?void 0:E.id)??""])==null?void 0:H.name}).filter(Boolean).join("、")||"那件装备";let g="",M="",C=null;if(o.alive)o.champWin?(g="「见鬼……你卖了三十天的死人，最后居然真靠一个活人把深渊走穿了！」",M="两只小咕噜蹲在后门石阶上发呆 —— 今晚它们不用拖麻袋了。"):o.escaped?(g="「切，那张传送卷轴真叫他逃命成功了……人没死，货也没掉。」",M="小咕噜扑了个空 —— 他化作一道蓝光直接溜回了大街。",C="传送卷轴在致命一击前救了他，装备完好保住，但今天没捞着尸体掉落。"):o.fled?(g="「滑得像条泥鳅！这盗贼见势不妙直接跑了，好歹留下一半家伙。」",M=c.length>0?`小咕噜在塔门口捡回了他逃命时甩掉的【${j}】（耐久已损耗）。`:"小咕噜在塔门口只捡回几片碎铁屑——他逃命时把货全磕烂了。",C="盗贼打不过第二关必然脚底抹油 —— 卖他货别指望他死，图的是他摸回的情报。"):(g=t.bought.length>0?`「坏了！他居然大摇大摆活着走出了高塔……你卖给他的【${j}】正稳稳挎在他腰间，这件本能循环卖三次的摇钱树，彻底没法回收了！」`:"「哼，这家伙毫发无伤地活着出来了 —— 虽说没亏装备，可也没捞着半枚尸体掉落。」",M=t.bought.length>0?`两只小咕噜在后门搜了一整圈，空着手挠头回来 —— 它们翻遍塔底，根本没找着你卖给他的【${j}】！`:"两只小咕噜在后门干等了半宿，空手溜了回来。",t.intel&&!t.intel.fake?C="掌柜嘀咕：「啧……难道是因为我刚才卖了他真情报，让他提前看穿凶险、太早见好就收了？」":t.trait==="精明"?C="掌柜嘀咕：「不对劲……难道是因为这家伙太精明了？打完够得着的那一层就立刻掉头，绝不贪下一步！」":t.trait==="谨慎"?C="掌柜嘀咕：「坏了，这谨慎鬼步步为营，没受半点忽悠根本不会往深处送死！」":t.cls==="守卫"?C="掌柜嘀咕：「见鬼！这铁桶一样的守卫皮也太厚了，举着盾硬顶根本打不死，下回真不该卖他好甲！」":C="掌柜嘀咕：「失算了……难道是我这批货卖得太实在、把他武装得太结实，反倒让他活着跑了？」");else{const _=((Ae=oe[o.deadFloor-1])==null?void 0:Ae.name)??"高塔怪物",E=o.deadFloor===1&&e.day>5,H=[`「唉，好可惜啊……多精神一小伙，怎么就没躲开${_}那一巴掌呢？」（顺手把 ${h}G 扫进抽屉）`,"「死得好惨啊……啧啧，还好卖他的家伙没崩口，擦擦灰下位客人接着卖。」","「真令人痛心！愿他在塔底安息 —— 小咕噜，动作麻利点，靴子里的铜板也抖出来。」",`「太惨了，连声呼救都没传出来……不过这趟掉落 ${h}G 倒挺实在。」`];g=N(H,i),M=E?"他倒在第 1 层门口离大街太近，两只小咕噜没敢凑近 —— 抬尸人顺手把你的货摸走了。":c.length>0?`两只小咕噜咧着嘴把麻袋拖进后门，利索地扒回【${j}】并抖出 ${h}G！`:`两只小咕噜把麻袋拖进后门抖出 ${h}G，可惜他身上的货已经彻底碎了。`}const z={customerOid:t.oid,alive:o.alive,fled:o.fled,escaped:o.escaped,reach:o.reach,target:o.target,deadFloor:o.deadFloor,openFloors:o.open,steps:o.steps,dropGold:h,recoveredUids:c,destroyedUids:u,consumedItemNames:d,gainedIntelFloor:k,gainedIntelIdx:b,tipGold:y,repChanges:a,champFinal:o.champFinal,champWin:o.champWin,champLose:o.champLose,champHint3:v,champSealed:m,sharpRevealedName:f,thiefIntelFloor:$,informantIntelFloor:p,flavorLine:g,gollumReport:M,causeGuess:C,overflowGold:T||void 0,scrapSynthFloor:L,weaponAwakened:Z,loanSettled:B,bountyPaid:F||void 0,clueFound:W},R=ms(e,z,n);return R&&(z.betResult=R),e.stats||(e.stats={sent:0,killed:0,fled:0,survived:0,fakesSold:0,maxSingleDeal:0,maxSingleBetWin:0,mostLethalWeapon:null}),e.stats.sent++,z.alive?z.fled||z.escaped?e.stats.fled++:e.stats.survived++:e.stats.killed++,z}function Js(e,t,i){const n=_i(e);if(e.brokerUsedToday>=n)return{ok:!1,err:`今日已补满 ${n} 条`};if(t>he(e.day))return{ok:!1,err:"该层尚未开放"};if(e.codex[t]||(e.codex[t]=[!1,!1,!1]),e.codex[t][i])return{ok:!1,err:"已有该条情报"};const o=Ei(t);return e.cash<o?{ok:!1,err:`金币不足（需 ${o}G）`}:(e.cash-=o,e.codex[t][i]=!0,e.brokerUsedToday++,S(e,{k:"intel",t:`情报商补缺（${t} 层）`,v:-o}),{ok:!0})}function en(e,t){if(!Qt(e,t))return{ok:!1,err:"该层三条情报尚未集齐"};if(e.volumes[t])return{ok:!1,err:"已装订成册"};const i=q(e,"B3")?0:wi;return e.cash<i?{ok:!1,err:`装订需 ${i}G 火漆纸墨费`}:(e.cash-=i,e.volumes[t]=!0,S(e,{k:"vol",t:`装订《${oe[t-1].name}攻略》整册${i===0?"（消息铺免工费）":""}`,v:-i,journalOnly:i===0}),O(e,1,`装订《${oe[t-1].name}攻略》整册，口碑传开`),{ok:!0,cost:i})}function Yi(e,t){const i=Vt[t];return i?e.day<i.day?`第 ${i.day} 天起可建`:i.repMin!==void 0&&e.rep<i.repMin?`需风评 ≥ ${i.repMin}（现 ${Math.round(e.rep)}）`:i.repMax!==void 0&&e.rep>i.repMax?`需风评 ≤ ${i.repMax}（现 ${Math.round(e.rep)}）`:"":"无效设施"}function tn(e,t,i){const n=Vt[t];if(!n)return{ok:!1,err:"无效设施"};if(q(e,t))return{ok:!1,err:"已建成"};const o=Yi(e,t);if(o)return{ok:!1,err:o};const r=Xt(n.cost,i);return e.cash<r?{ok:!1,err:`金币不足（还差 ${r-Math.round(e.cash)}G）`}:(e.cash-=r,e.up[t]=!0,e.upSpent+=r,S(e,{k:"up",t:`修建后屋 · ${n.name}`,v:-r}),{ok:!0})}function on(e,t,i){const n=Vt[t];if(!n||!q(e,t))return{ok:!1,back:0};const o=Xt(n.cost,i),r=Math.round(o*Ai(e));return delete e.up[t],e.cash+=r,e.upSpent=Math.max(0,e.upSpent-r),S(e,{k:"up",t:`拆卖后屋 · ${n.name}`,v:r}),{ok:!0,back:r}}function sn(e){const t=St(e);let i=0;for(const n of se(e)){const o=P[n.id];o&&(i+=Math.round(o.cost*t))}return i}function nn(e){const t=se(e);if(!t.length)return{count:0,goldEarned:0};const i=St(e);let n=0;for(const o of t){const r=P[o.id];r&&(n+=Math.round(r.cost*i)),delete e.inv[o.uid]}return e.cash+=n,S(e,{k:"pawn",t:`存货 ${t.length} 件折价变现`,v:n}),O(e,I.pawn,"清仓甩货给行商"),{count:t.length,goldEarned:n}}function rn(e){const t=se(e);if(!t.length)return{ok:!1,goldEarned:0};t.sort((r,a)=>{var s,d;return(((s=P[r.id])==null?void 0:s.cost)??0)-(((d=P[a.id])==null?void 0:d.cost)??0)});const i=t[0],n=P[i.id],o=n?Math.max(1,Math.round(n.cost*St(e))):1;return delete e.inv[i.uid],e.cash+=o,S(e,{k:"pawn",t:`清理滞销货【${(n==null?void 0:n.name)??"旧货"}】腾出货位`,v:o}),{ok:!0,name:(n==null?void 0:n.name)??"旧货",goldEarned:o}}function hi(e,t=Math.random){if(e.repSettledDay===e.day)return[];e.repSettledDay=e.day,e.activeBet&&(e.cash+=e.activeBet.stake,S(e,{k:"bet",t:`打烊退还待开奖筹码（${e.activeBet.label}）`,v:e.activeBet.stake}),e.activeBet=null);for(const n of e.customers)n.done||(n.done=!0,n.result="refused",O(e,I.refuse,"打烊时冷落客人",J(e,n)));if(e.dayFake===0){if(e.cleanDays++,e.cleanDays>=I.cleanNeed){const n=Lt(e.rep)>=4?I.cleanLow:I.clean;O(e,n,`连续 ${e.cleanDays} 天清白经营`)}}else e.cleanDays=0;Mt(e,"C")>=I.cellarNeed&&O(e,I.cellar,"地窖炉火的异味飘出了门");const i=Ds(e,t);return e.phase="dayEnd",i}function an(e,t,i=Math.random){const n=e.dayEvent;if(!n||n.resolved)return{ok:!1,msg:"事件已处理"};if(n.resolved=!0,n.kind==="guild_inspect")return t==="accept"?e.cash<120?(O(e,-6,"凑不出工会巡查封口费"),{ok:!0,msg:"钱箱见底没凑出封口费，被巡查官记了一笔 · 风评 −6"}):(e.cash-=120,S(e,{k:"event",t:"打点工会巡查官",v:-120}),{ok:!0,msg:"塞了 120G 封口费，巡查官笑着合上了账本。"}):(O(e,-6,"硬扛工会巡查被贴告示"),{ok:!0,msg:"巡查官翻出几笔猫腻，在门口贴了警告 · 风评 −6"});if(n.kind==="mystery_box"){if(t==="decline")return{ok:!0,msg:"你摆摆手，抬尸人扛着铁箱走了。"};if(e.cash<85)return{ok:!1,msg:"金币不足 85G"};e.cash-=85;const o=le.filter(s=>s.kind!=="item"&&s.q>=3&&s.q<=4&&!s.blackMarket),r=N(o,i),a=++e.uidSeq;return e.inv[a]={uid:a,id:r.id,dur:r.dur,fake:0,out:!1},e.seenW[r.id]=!0,S(e,{k:"event",t:`开遗物箱得 ${r.name}`,v:-85}),{ok:!0,msg:`撬开铁箱！里面躺着一件完好的【${r.name}】（耐久 ${r.dur}）！`}}return n.kind==="rumor"?t==="decline"?{ok:!0,msg:"你懒得理会酒馆里的闲话。"}:e.cash<70?{ok:!1,msg:"金币不足 70G"}:(e.cash-=70,S(e,{k:"event",t:"雇吟游诗人传唱美名",v:-70}),O(e,6,"酒馆传唱好名声"),{ok:!0,msg:"花 70G 请诗人吹捧了一夜 · 风评 +6"}):{ok:!0,msg:"知道了"}}function ln(e,t){const n=Math.round((Ie[e.day]??0)*gt(e))+e.debt,o=Math.ceil(e.day/5),r=e.debtTimes<Je(e);let a=t;return a==="pay"&&e.cash<n&&(a=r?"owe":"seize"),a==="owe"&&!r&&(a="seize"),a==="pay"?(e.cash-=n,e.debt=0,S(e,{k:"rent",t:`房租 · 第 ${o} / 6 期`,v:-n,journalOnly:!0}),{status:"paid",due:n,debtAfter:0}):a==="owe"?(e.debt=Math.round(n*1.2),e.debtTimes++,O(e,-3,`拖欠第 ${o} 期房租`),S(e,{k:"rent",t:`欠租宽限 · 第 ${o} / 6 期`,v:0,note:`滚利至 ${e.debt}G（已用 ${e.debtTimes}/${Je(e)} 次）`,journalOnly:!0}),{status:"owed",due:n,debtAfter:e.debt}):(S(e,{k:"rent",t:"交不出房租 · 店铺查封",v:0,journalOnly:!0}),e.ending="bust",e.phase="end",{status:"bust",due:n,debtAfter:n})}function tt(e,t=!1,i){var k,b;const n=ke(e),o=Xe(e),r=!!((k=e.champ)!=null&&k.win&&!t),a=!t&&Se(e)&&Mt(e,"C")>=2&&((e.betProfitTotal??0)>=500||(((b=e.enshrined)==null?void 0:b.length)??0)>=1),s=xt(e,i),d=!t&&s>=4&&(i?i.totalSeasons>=1:!0);let l;t||e.ending==="bust"?l="bust":d?l="mastermind":r?l="champion":a?l="godfather":n>=22?l="abyss":o>=7?l="estate":e.cash>=6e3?l="buyout":l="plain",!t&&(l==="champion"||l==="godfather"||l==="abyss")&&Ge(e,i,"clue_abyss"),e.ending=l,e.phase="end";const c=Li.find(y=>y.id===l),u=c.legacyReward+(n>=15?1:0)+(o>=4?1:0),h=Math.round(u*fs(e));return{id:l,def:c,codexTotal:n,upTotal:o,legacyEarned:h}}const si="hd_v2_run",Xi="hd_v2_meta";function qe(){return{legacyPoints:0,totalSeasons:0,endings:{},perks:{},archive:[],seasonNum:1,museum:[],secretClues:{},bestBetProfit:0,everAwakenedWeapon:!1,unlockedStyles:{classic:!0,fake_lord:!1,bookie:!1,blade_smith:!1}}}function dn(e){var o,r,a;const t=qe();if(!e)return t;const i=e.totalSeasons??0,n={classic:!0,fake_lord:!!((o=e.unlockedStyles)!=null&&o.fake_lord),bookie:!!((r=e.unlockedStyles)!=null&&r.bookie),blade_smith:!!((a=e.unlockedStyles)!=null&&a.blade_smith)};return i>=1&&(n.fake_lord=!0),(e.bestBetProfit??0)>=600&&(n.bookie=!0),(e.everAwakenedWeapon||Array.isArray(e.museum)&&e.museum.length>0)&&(n.blade_smith=!0),{...t,...e,perks:{...e.perks??{}},endings:{...e.endings??{}},archive:Array.isArray(e.archive)?e.archive:[],museum:Array.isArray(e.museum)?e.museum:[],secretClues:{...e.secretClues??{}},bestBetProfit:e.bestBetProfit??0,everAwakenedWeapon:!!e.everAwakenedWeapon,unlockedStyles:n}}function cn(e){var o,r,a,s,d,l,c,u,h;if(!e||e.version!==2)return null;const t=pt(qe(),!!e.skipTutor),i={...t.gollum,...e.gollum??{},gear:{...((o=e.gollum)==null?void 0:o.gear)??{}}},n={...t,...e,gollum:i,contracts:Array.isArray(e.contracts)?e.contracts:[],enshrined:Array.isArray(e.enshrined)?e.enshrined:[],stockConds:e.stockConds??{},seenEncounters:e.seenEncounters??{},cluesThisRun:Array.isArray(e.cluesThisRun)?e.cluesThisRun:[],dailyFlavor:e.dailyFlavor??null,gollumAntic:e.gollumAntic??null,stats:{sent:((r=e.stats)==null?void 0:r.sent)??0,killed:((a=e.stats)==null?void 0:a.killed)??0,fled:((s=e.stats)==null?void 0:s.fled)??0,survived:((d=e.stats)==null?void 0:d.survived)??0,fakesSold:((l=e.stats)==null?void 0:l.fakesSold)??0,maxSingleDeal:((c=e.stats)==null?void 0:c.maxSingleDeal)??0,maxSingleBetWin:((u=e.stats)==null?void 0:u.maxSingleBetWin)??0,mostLethalWeapon:((h=e.stats)==null?void 0:h.mostLethalWeapon)??null}};return n.phase==="exped"&&(n.phase="counter"),n}function un(){try{if(typeof window>"u"||!window.localStorage)return qe();const e=window.localStorage.getItem(Xi);if(!e)return qe();const t=JSON.parse(e);return dn(t)}catch{return qe()}}function ni(e){try{typeof window<"u"&&window.localStorage&&window.localStorage.setItem(Xi,JSON.stringify(e))}catch{}}function hn(e){try{typeof window<"u"&&window.localStorage&&window.localStorage.setItem(si,JSON.stringify(e))}catch{}}function fi(){try{if(typeof window>"u"||!window.localStorage)return null;const e=window.localStorage.getItem(si);if(!e)return null;const t=JSON.parse(e);return cn(t)}catch{return null}}function Ji(){try{typeof window<"u"&&window.localStorage&&window.localStorage.removeItem(si)}catch{}}function fn(e,t){const i=Ti.find(n=>n.id===t);return i?e.perks[t]?{ok:!1,err:"已拥有"}:e.legacyPoints<i.cost?{ok:!1,err:`传承点不足（需 ${i.cost} 点）`}:(e.legacyPoints-=i.cost,e.perks[t]=!0,ni(e),{ok:!0}):{ok:!1,err:"无效传承"}}function pt(e=qe(),t=!1,i="classic",n=[]){const o=e.perks.startCash?480:380,r={1:!0};e.perks.craftMastery&&(r[2]=!0),i==="fake_lord"&&(r[1]=!0,r[2]=!0,r[3]=!0);const a={};i==="bookie"&&(a.B0=!0);const s={version:2,season:e.seasonNum||1,day:1,cash:o,rep:i==="fake_lord"?35:55,stain:0,cleanDays:0,dayFake:0,debt:0,debtTimes:0,uidSeq:0,rosterSeq:0,inv:{},codex:{},volumes:{},volSold:{},volFake:{},volBlab:{},intelSold:{},intelFake:{},intelBlab:{},fakeUnlocked:r,ban:{},customers:[],refuseFree:1,brokerUsedToday:0,up:a,upSpent:0,seenW:{},soldW:{},seenT:{},soldT:{},seenC:{},unlockedRows:{},roster:[],nameDeck:[],impDeck:[],vip:[],champ:null,lost:[],todayLost:0,ledger:[],journal:[],repLog:[],repSettledDay:0,dayEvent:null,triggeredEvents:{},nextPurseBonus:0,skipTutor:t||i!=="classic",tutDone:{},phase:"boot",ending:null,originStyle:i,contracts:[...n],activeBet:null,betSuspect:0,betPausedUntil:0,betAuditPending:!1,betProfitTotal:0,hotIntelFloor:0,intelScrap:0,morningEvent:null,reservedStockId:null,stockConds:{},dailyEncounter:null,seenEncounters:{},hypedGoodsId:null,darkBounty:null,intimidateUsedToday:!1,enshrined:[],gollum:{pawTask:"guard_loot",toothTask:"scout",gear:{},extraGreedTomorrow:!1,loudUsedToday:!1,freeBoostUid:null,scoutNote:"",totalDrags:0},actBanner:null,cluesThisRun:[],dailyFlavor:null,gollumAntic:null,stats:{sent:0,killed:0,fled:0,survived:0,fakesSold:0,maxSingleDeal:0,maxSingleBetWin:0,mostLethalWeapon:null}};if(s.skipTutor){const d=i==="blade_smith"?["w6","a2","c1"]:["w2","a1","c1"];for(const l of d){const c=P[l],u=++s.uidSeq;s.inv[u]={uid:u,id:c.id,dur:c.dur,fake:0,out:!1,origin:"bought",boughtDay:1,recycledCount:0},s.seenW[c.id]=!0}}return s}function pn(e,t){if(e.dayEvent=null,e.day<4||e.day===27||e.day===28||e.day%3!==1&&t()>.35)return;const i=Eo.filter(o=>{if(e.day<o.minDay)return!1;const r=e.triggeredEvents[o.id]??-99;return!(e.day-r<7||o.kind==="guild_inspect"&&e.rep>=65&&Mt(e,"C")===0||o.kind==="rumor"&&e.rep>=80)});if(!i.length)return;const n=N(i,t);e.triggeredEvents[n.id]=e.day,e.dayEvent={id:n.id,title:n.title,desc:n.desc,kind:n.kind,resolved:n.kind==="discount"||n.kind==="rush"||n.kind==="gargoyle_bounty"||n.kind==="frost_wave"}}function Ye(e,t,i=Math.random){var r;if(e.refuseFree=1,e.brokerUsedToday=0,e.ledger=[],e.repLog=[],e.dayFake=0,e.todayLost=0,e.nextPurseBonus=0,e.activeBet=null,e.intimidateUsedToday=!1,e.hypedGoodsId=null,e.darkBounty=null,e.gollum.loudUsedToday=!1,e.gollum.freeBoostUid=null,e.gollum.scoutNote="",pn(e,i),e.hotIntelFloor=gs(e,i),e.morningEvent=xs(e,i),e.dailyFlavor=qs(e,i),e.gollumAntic=js(e,i),e.customers=ds(e,i),((r=e.dailyFlavor)==null?void 0:r.fx)==="sunny_first"&&e.customers.length>0&&(e.customers[0].purse=Math.round(e.customers[0].purse*1.12)),q(e,"A3")&&e.customers.length>0&&(e.customers[0].purse=Math.round(e.customers[0].purse*1.22),e.customers[0].vip=!0),Ps(e,t),e.dailyEncounter=Ss(e,i),e.gollum.toothTask==="scout"&&e.day>=5&&e.customers.length>0){const a=e.customers.find(s=>s.auditor);if(a)a.auditorFlagged=!0,e.gollum.scoutNote=`金牙压低嗓门：「掌柜当心！今天那位【${a.cls}·${a.trait}】衣领里别着商会铜牌，是暗访打假员！」`;else{const s=[...e.customers].sort((d,l)=>l.purse-d.purse)[0];e.gollum.scoutNote=`金牙蹲门廊瞅了一圈：「今天排队的【${s.cls}·${s.trait}】钱袋最鼓（约 ${s.purse}G），留件尖货宰他！」`}}let n=!1;if(!e.skipTutor&&e.day===2&&ke(e)===0&&(e.codex[2]=[!0,!1,!1],n=!0),!e.skipTutor&&e.day===3&&!Object.values(e.inv).some(s=>!s.out&&s.id==="w1")){const s=P.w1,d=++e.uidSeq;e.inv[d]={uid:d,id:s.id,dur:s.dur,fake:0,out:!1},e.seenW[s.id]=!0}const o=Ki(e,t,i);return e.morningStockIds=o.map(a=>a.id),e.phase="morning",{stock:o,giftIntel:n}}function kn(e,t,i=Math.random){if(e.day===At&&e.phase==="dayEnd")return e.phase="rent",{nextPhase:"rent"};if(e.day++,e.day>At)return tt(e,!1,t),{nextPhase:"end"};if(Ie[e.day]&&e.day<At)return e.phase="rent",{nextPhase:"rent"};const n=Ye(e,t,i);return{nextPhase:"morning",stock:n.stock,giftIntel:n.giftIntel}}function mn(e,t){const i=tt(e,e.ending==="bust",t);t.endings[i.id]=!0,t.legacyPoints+=i.legacyEarned,t.totalSeasons++,t.unlockedStyles||(t.unlockedStyles={classic:!0,fake_lord:!1,bookie:!1,blade_smith:!1}),t.unlockedStyles.classic=!0,i.id!=="bust"&&(t.unlockedStyles.fake_lord=!0),(e.betProfitTotal>=600||t.bestBetProfit>=600)&&(t.bestBetProfit=Math.max(t.bestBetProfit,e.betProfitTotal),t.unlockedStyles.bookie=!0),(e.enshrined.length>0||t.everAwakenedWeapon)&&(t.everAwakenedWeapon=!0,t.unlockedStyles.blade_smith=!0);for(const d of e.cluesThisRun)t.secretClues[d]=!0;const n=e.season,o=t.archive.filter(d=>d.s!==n),r=e.journal.map(d=>({...d,s:n})),a=[...o,...r],s=Math.max(1,n-2);t.archive=a.filter(d=>(d.s??1)>=s),t.seasonNum=n+1,ni(t),Ji()}const X={shopStage:"./art/shop_counter_stage.jpg",gollumDrag:"./art/scene_gollum_drag.jpg",gollumEmpty:"./art/scene_gollum_empty.jpg",rentHand:"./art/scene_rent_hand.jpg",prologueTower:"./art/prologue_tower_hunters.jpg",prologueGollums:"./art/prologue_shop_gollums.jpg",bgWoodDesk:"./art/bg_wood_desk.jpg",bgParchment:"./art/bg_parchment.jpg",propFakeGoldSword:"./art/prop_fake_gold_sword.jpg",classSwordPng:"./art/class_sword.png",classGuardPng:"./art/class_guard.png",classMagePng:"./art/class_mage.png",classThiefPng:"./art/class_thief.png",classRangerPng:"./art/class_ranger.png",traitGreedPng:"./art/trait_greed.png",traitPridePng:"./art/trait_pride.png",traitSmartPng:"./art/trait_smart.png",traitCarePng:"./art/trait_care.png"},bn={剑士:X.classSwordPng,守卫:X.classGuardPng,法师:X.classMagePng,盗贼:X.classThiefPng,游侠:X.classRangerPng},gn={贪婪:X.traitGreedPng,自负:X.traitPridePng,精明:X.traitSmartPng,谨慎:X.traitCarePng},pi={贪婪:`
    <circle cx="80" cy="78" r="64" fill="none" stroke="#e8c758" stroke-width="1.2" stroke-dasharray="5 4" opacity="0.32"/>
    <circle cx="80" cy="78" r="50" fill="none" stroke="#d4ad36" stroke-width="1" opacity="0.24"/>
    <path d="M18 32 L142 124 M142 32 L18 124 M80 10 L80 146 M12 78 L148 78" stroke="#f0cf6b" stroke-width="0.9" opacity="0.16"/>
  `,自负:`
    <polygon points="80,10 92,50 134,34 106,68 148,80 106,92 134,126 92,110 80,150 68,110 26,126 54,92 12,80 54,68 26,34 68,50" fill="#d95a4f" opacity="0.18"/>
    <circle cx="80" cy="80" r="58" fill="none" stroke="#f2a49e" stroke-width="1.2" stroke-dasharray="10 3" opacity="0.28"/>
  `,精明:`
    <circle cx="80" cy="78" r="62" fill="none" stroke="#98cfa0" stroke-width="1.2" opacity="0.26"/>
    <circle cx="80" cy="78" r="44" fill="none" stroke="#98cfa0" stroke-width="1" stroke-dasharray="3 3" opacity="0.3"/>
    <path d="M26 26 L134 134 M134 26 L26 134" stroke="#98cfa0" stroke-width="0.8" opacity="0.18"/>
    <polygon points="80,20 130,78 80,136 30,78" fill="none" stroke="#98cfa0" stroke-width="1" opacity="0.22"/>
  `,谨慎:`
    <rect x="20" y="20" width="120" height="120" rx="12" fill="none" stroke="#9ac0d8" stroke-width="1.3" stroke-dasharray="6 3" opacity="0.26"/>
    <path d="M20 48 H140 M20 78 H140 M20 108 H140 M50 20 V140 M80 20 V140 M110 20 V140" stroke="#9ac0d8" stroke-width="0.8" opacity="0.14"/>
  `},vn={剑士:`
    <!-- 肩扛生锈阔剑 -->
    <g transform="rotate(-14 114 78)">
      <path d="M112 10 L124 22 L118 106 L106 106 L100 22 Z" fill="#8b877d" stroke="#120d08" stroke-width="3.2" stroke-linejoin="round"/>
      <line x1="112" y1="18" x2="112" y2="102" stroke="#36322b" stroke-width="2"/>
      <path d="M101 38 L108 42 L102 48 M122 64 L115 68 L121 73" fill="none" stroke="#120d08" stroke-width="2.2"/>
      <rect x="94" y="102" width="36" height="9" rx="3" fill="#b88c28" stroke="#120d08" stroke-width="3"/>
      <rect x="107" y="111" width="10" height="22" rx="2" fill="#5c3c22" stroke="#120d08" stroke-width="2.8"/>
    </g>
    <!-- 披风与锁甲胸膛 -->
    <path d="M28 160 C28 118 46 100 80 100 C114 100 132 118 132 160 Z" fill="#6b4b32" stroke="#120d08" stroke-width="3.5"/>
    <path d="M46 105 L80 124 L114 105 L118 160 L42 160 Z" fill="#7c756b" stroke="#120d08" stroke-width="3"/>
    <path d="M40 112 L116 146" stroke="#472d19" stroke-width="9" stroke-linecap="round"/>
    <path d="M40 112 L116 146" stroke="#120d08" stroke-width="2.5" stroke-dasharray="10 6"/>
    <path d="M56 130 L56 156 M70 134 L70 156 M86 136 L86 156" stroke="#2a241d" stroke-width="1.5" opacity="0.65"/>
    <!-- 脖颈与下巴（顽固憨傻嘴角） -->
    <path d="M58 82 C58 100 66 108 80 108 C94 108 102 100 102 82 Z" fill="#d9b48f" stroke="#120d08" stroke-width="3.2"/>
    <path d="M74 86 Q80 91 84 85" fill="none" stroke="#120d08" stroke-width="2.4" stroke-linecap="round"/>
    <path d="M68 95 Q80 102 93 93" fill="none" stroke="#120d08" stroke-width="2.6" stroke-linecap="round"/>
    <path d="M63 98 L66 103 M70 102 L72 106 M88 101 L90 105 M95 97 L97 101" stroke="#3d2817" stroke-width="1.5"/>
    <!-- 歪斜大号瘪铁盔 + 漆黑无眼死影 -->
    <path d="M46 66 C48 26 112 24 114 66 L118 82 C96 74 64 74 42 82 Z" fill="#6f6d67" stroke="#120d08" stroke-width="3.5" stroke-linejoin="round"/>
    <path d="M50 76 C66 70 94 70 110 76 L104 88 C90 83 70 83 56 88 Z" fill="#0d0907"/>
    <path d="M56 44 L72 52 M88 38 L104 48 M64 34 L62 68" stroke="#24211c" stroke-width="2" opacity="0.7"/>
    <path d="M62 34 C72 28 88 28 96 34" fill="none" stroke="#b6b2a8" stroke-width="2.4" opacity="0.6"/>
  `,守卫:`
    <!-- 左侧重型铁箍塔盾 -->
    <path d="M12 72 L52 64 L54 152 L32 162 L12 148 Z" fill="#52493f" stroke="#120d08" stroke-width="3.5" stroke-linejoin="round"/>
    <path d="M17 78 L47 72 L48 145 L32 154 L17 142 Z" fill="#685b4c" stroke="#120d08" stroke-width="2.2"/>
    <line x1="32" y1="74" x2="32" y2="152" stroke="#120d08" stroke-width="3"/>
    <line x1="17" y1="108" x2="48" y2="104" stroke="#120d08" stroke-width="3"/>
    <circle cx="23" cy="85" r="2.2" fill="#c9a227"/><circle cx="42" cy="82" r="2.2" fill="#c9a227"/>
    <circle cx="23" cy="136" r="2.2" fill="#c9a227"/><circle cx="42" cy="134" r="2.2" fill="#c9a227"/>
    <!-- 敦实铁桶重甲躯干 -->
    <path d="M36 160 C34 108 50 92 84 92 C118 92 138 110 136 160 Z" fill="#595d62" stroke="#120d08" stroke-width="3.8"/>
    <path d="M44 102 C58 118 110 118 126 102" fill="none" stroke="#120d08" stroke-width="3.2"/>
    <path d="M40 128 C64 138 106 138 132 128" fill="none" stroke="#120d08" stroke-width="2.8"/>
    <path d="M84 100 L84 158" stroke="#2c2f33" stroke-width="2.4"/>
    <circle cx="56" cy="108" r="2.8" fill="#c9a227" stroke="#120d08" stroke-width="1.3"/>
    <circle cx="112" cy="108" r="2.8" fill="#c9a227" stroke="#120d08" stroke-width="1.3"/>
    <!-- 厚重罐头全覆铁盔 + 漆黑面罩缝隙 -->
    <path d="M52 38 C52 20 116 20 116 38 L120 92 C104 104 64 104 48 92 Z" fill="#6c7278" stroke="#120d08" stroke-width="3.6" stroke-linejoin="round"/>
    <path d="M54 58 L114 58 L112 72 L56 72 Z" fill="#0b0806" stroke="#120d08" stroke-width="2.5"/>
    <line x1="84" y1="24" x2="84" y2="98" stroke="#120d08" stroke-width="3"/>
    <circle cx="64" cy="82" r="2.2" fill="#120d08"/><circle cx="72" cy="84" r="2.2" fill="#120d08"/>
    <circle cx="96" cy="84" r="2.2" fill="#120d08"/><circle cx="104" cy="82" r="2.2" fill="#120d08"/>
    <path d="M62 34 L76 42 M98 32 L108 44" stroke="#a6aeb5" stroke-width="2.2" opacity="0.55"/>
  `,法师:`
    <!-- 枯木法杖 -->
    <path d="M126 158 C122 114 128 74 122 30 C118 16 136 12 140 26 C143 37 128 42 122 36" fill="none" stroke="#120d08" stroke-width="8" stroke-linecap="round"/>
    <path d="M126 158 C122 114 128 74 122 30 C118 16 136 12 140 26 C143 37 128 42 122 36" fill="none" stroke="#6c4b2b" stroke-width="4" stroke-linecap="round"/>
    <polygon points="131,20 137,28 131,36 125,28" fill="#8ad2e8" stroke="#120d08" stroke-width="2"/>
    <!-- 瘦高宽袍大袖 -->
    <path d="M30 160 L48 96 L80 90 L112 96 L130 160 Z" fill="#473852" stroke="#120d08" stroke-width="3.6" stroke-linejoin="round"/>
    <path d="M56 96 L80 158 L104 96" fill="#2f2438" stroke="#120d08" stroke-width="2.8"/>
    <path d="M52 108 L80 132 L108 108" fill="none" stroke="#c9a227" stroke-width="2.2" stroke-dasharray="5 3"/>
    <!-- 瘦削下巴与山羊胡（藏在兜帽黑影下） -->
    <path d="M62 80 L98 80 L92 102 L80 112 L68 102 Z" fill="#0d0907"/>
    <path d="M68 92 C72 103 88 103 92 92" fill="#d4b392" stroke="#120d08" stroke-width="2.4"/>
    <path d="M74 96 Q80 99 86 95" fill="none" stroke="#120d08" stroke-width="2"/>
    <path d="M72 101 L76 122 L80 114 L84 124 L88 101 Z" fill="#bfb5a3" stroke="#120d08" stroke-width="2.2" stroke-linejoin="round"/>
    <!-- 超大垂檐歪尖兜帽（彻底压过鼻梁遮住全眼） -->
    <path d="M34 86 C38 56 58 34 78 12 C94 26 96 42 108 54 C118 64 124 76 126 88 C98 76 62 76 34 86 Z" fill="#564363" stroke="#120d08" stroke-width="3.6" stroke-linejoin="round"/>
    <path d="M40 84 C64 74 96 74 120 84 C110 92 50 92 40 84 Z" fill="#0b0806"/>
    <path d="M62 46 Q78 52 94 48 M52 66 Q80 60 108 66" fill="none" stroke="#2b1f33" stroke-width="2"/>
  `,盗贼:`
    <!-- 左侧倒握弯匕首 -->
    <g transform="rotate(18 32 114)">
      <path d="M22 66 C34 76 38 96 34 114 L24 112 C25 96 22 82 22 66 Z" fill="#9a9891" stroke="#120d08" stroke-width="3" stroke-linejoin="round"/>
      <rect x="20" y="110" width="18" height="6" rx="2" fill="#b88c28" stroke="#120d08" stroke-width="2.5"/>
      <rect x="25" y="116" width="8" height="18" rx="2" fill="#3a281a" stroke="#120d08" stroke-width="2.5"/>
    </g>
    <!-- 佝偻破旧斗篷 -->
    <path d="M28 160 C30 112 52 96 82 96 C112 96 130 114 134 160 Z" fill="#3b3732" stroke="#120d08" stroke-width="3.6"/>
    <path d="M44 102 L68 158 M116 102 L96 158" stroke="#1c1916" stroke-width="2.4"/>
    <path d="M58 110 L104 110 L108 160 L54 160 Z" fill="#544434" stroke="#120d08" stroke-width="2.8"/>
    <path d="M64 124 L98 134 M64 136 L98 146" stroke="#120d08" stroke-width="2.4"/>
    <!-- 深黑兜帽阴影 -->
    <path d="M44 90 C42 36 62 20 82 20 C104 20 120 38 118 90 Z" fill="#332f2b" stroke="#120d08" stroke-width="3.6" stroke-linejoin="round"/>
    <path d="M54 78 C54 44 108 44 108 78 Z" fill="#0b0806"/>
    <!-- 拉高遮住口鼻的破布蒙面巾（严禁露眼！） -->
    <path d="M50 74 C68 68 94 68 112 74 L116 102 C92 110 68 110 46 102 Z" fill="#635340" stroke="#120d08" stroke-width="3.2" stroke-linejoin="round"/>
    <path d="M52 84 Q80 92 110 84 M54 94 Q80 100 108 94" fill="none" stroke="#2c2218" stroke-width="2"/>
  `,游侠:`
    <!-- 背负长弓与羽箭袋 -->
    <path d="M110 22 C138 56 138 114 110 152" fill="none" stroke="#120d08" stroke-width="8.5" stroke-linecap="round"/>
    <path d="M110 22 C138 56 138 114 110 152" fill="none" stroke="#7d562d" stroke-width="4.2" stroke-linecap="round"/>
    <line x1="110" y1="24" x2="110" y2="150" stroke="#d9ccb4" stroke-width="1.8"/>
    <path d="M40 46 L52 34 L58 40 L46 52 M34 58 L46 46 L52 52 L40 64" fill="#c24b42" stroke="#120d08" stroke-width="2"/>
    <!-- 猎人风衣披肩 -->
    <path d="M26 160 C28 114 48 98 80 98 C112 98 132 114 134 160 Z" fill="#46543d" stroke="#120d08" stroke-width="3.6"/>
    <path d="M42 104 L80 130 L118 104" fill="#5e4b34" stroke="#120d08" stroke-width="3"/>
    <path d="M50 132 L110 132" stroke="#2b3325" stroke-width="2.5" stroke-dasharray="8 4"/>
    <!-- 下巴 + 叼着的枯草（上半脸全黑无眼） -->
    <path d="M58 76 C58 98 68 108 80 108 C92 108 102 98 102 76 Z" fill="#d4b08c" stroke="#120d08" stroke-width="3.2"/>
    <path d="M56 72 L104 72 L100 84 L60 84 Z" fill="#0c0907"/>
    <path d="M70 94 Q80 97 90 92" fill="none" stroke="#120d08" stroke-width="2.4" stroke-linecap="round"/>
    <line x1="86" y1="93" x2="108" y2="102" stroke="#e2c36b" stroke-width="2.8" stroke-linecap="round"/>
    <line x1="86" y1="93" x2="108" y2="102" stroke="#120d08" stroke-width="1" stroke-dasharray="4 3"/>
    <!-- 歪戴宽檐猎帽（压低完全遮眼） -->
    <path d="M50 62 C52 28 108 28 110 62 Z" fill="#564331" stroke="#120d08" stroke-width="3.5"/>
    <path d="M22 66 C56 54 106 54 138 68 C108 78 52 78 22 66 Z" fill="#453526" stroke="#120d08" stroke-width="3.5" stroke-linejoin="round"/>
    <path d="M52 54 Q80 48 108 54" fill="none" stroke="#c9a227" stroke-width="3"/>
  `},yn={贪婪:`
    <ellipse cx="32" cy="40" rx="22" ry="18" fill="#8f632c" stroke="#120d08" stroke-width="3.4"/>
    <path d="M22 22 L17 11 L32 16 L47 11 L42 22 Z" fill="#a87634" stroke="#120d08" stroke-width="3" stroke-linejoin="round"/>
    <rect x="20" y="20" width="24" height="6" rx="2" fill="#d4ad36" stroke="#120d08" stroke-width="2.4"/>
    <circle cx="46" cy="46" r="9" fill="#f0cf6b" stroke="#120d08" stroke-width="2.8"/>
    <circle cx="46" cy="46" r="5" fill="none" stroke="#96771a" stroke-width="1.6"/>
    <circle cx="35" cy="52" r="8" fill="#d4ad36" stroke="#120d08" stroke-width="2.6"/>
    <circle cx="24" cy="14" r="5" fill="#f0cf6b" stroke="#120d08" stroke-width="2.2"/>
    <circle cx="38" cy="13" r="5.5" fill="#f0cf6b" stroke="#120d08" stroke-width="2.2"/>
    <path d="M18 36 Q24 44 20 50" fill="none" stroke="#472d12" stroke-width="2"/>
  `,自负:`
    <path d="M18 38 L12 58 L24 52 L30 60 L34 40" fill="#a8322a" stroke="#120d08" stroke-width="2.8" stroke-linejoin="round"/>
    <path d="M46 38 L52 58 L40 52 L34 60 L30 40" fill="#8a231c" stroke="#120d08" stroke-width="2.8" stroke-linejoin="round"/>
    <polygon points="32,6 39,17 52,15 47,28 56,37 43,41 39,53 32,45 25,53 21,41 8,37 17,28 12,15 25,17" fill="#c9443b" stroke="#120d08" stroke-width="3.2" stroke-linejoin="round"/>
    <circle cx="32" cy="30" r="13" fill="#e2b944" stroke="#120d08" stroke-width="2.8"/>
    <polygon points="32,20 35,27 42,27 36,32 38,39 32,35 26,39 28,32 22,27 29,27" fill="#fff0b8" stroke="#120d08" stroke-width="1.6"/>
    <path d="M22 24 L30 31 L27 36" fill="none" stroke="#120d08" stroke-width="2"/>
  `,精明:`
    <line x1="39" y1="39" x2="56" y2="56" stroke="#120d08" stroke-width="10" stroke-linecap="round"/>
    <line x1="39" y1="39" x2="56" y2="56" stroke="#855a2c" stroke-width="5" stroke-linecap="round"/>
    <circle cx="27" cy="27" r="19" fill="#b88c28" stroke="#120d08" stroke-width="3.6"/>
    <circle cx="27" cy="27" r="13.5" fill="#4f7d5a" stroke="#120d08" stroke-width="2.6"/>
    <path d="M18 22 Q24 15 33 18" fill="none" stroke="#c8f2d0" stroke-width="3" stroke-linecap="round" opacity="0.85"/>
    <circle cx="20" cy="31" r="2.2" fill="#c8f2d0" opacity="0.7"/>
    <path d="M42 46 C48 48 52 44 54 38" fill="none" stroke="#d4ad36" stroke-width="2" stroke-dasharray="3 2"/>
  `,谨慎:`
    <rect x="10" y="18" width="44" height="34" rx="4" fill="#5c4228" stroke="#120d08" stroke-width="3.4"/>
    <line x1="10" y1="30" x2="54" y2="30" stroke="#120d08" stroke-width="3"/>
    <rect x="16" y="18" width="7" height="34" fill="#6b8394" stroke="#120d08" stroke-width="2.2"/>
    <rect x="41" y="18" width="7" height="34" fill="#6b8394" stroke="#120d08" stroke-width="2.2"/>
    <rect x="26" y="32" width="12" height="14" rx="2" fill="#d4ad36" stroke="#120d08" stroke-width="2.4"/>
    <circle cx="32" cy="39" r="2.2" fill="#120d08"/>
  `};function eo(e,t){const i=gn[e];return i?`<img class="${t}" src="${i}" alt="${e}道具" draggable="false" />`:`<svg class="${t}" viewBox="0 0 64 64" aria-hidden="true">${yn[e]}</svg>`}function to(e,t,i){const n=bn[e];return n?`
      <svg class="trait-bg-svg" viewBox="0 0 160 160" aria-hidden="true">${pi[t]}</svg>
      <img class="${i} sprite-png" src="${n}" alt="${e}" draggable="false" />
    `:`
    <svg class="${i}" viewBox="0 0 160 160" aria-hidden="true">
      ${pi[t]}
      ${vn[e]}
    </svg>
  `}function Ee(e,t,i=48){const n=K[t],o=we[e],r=Math.max(20,Math.round(i*.46));return`
    <div class="av-wrap av-modular" style="width:${i}px;height:${i}px;background:radial-gradient(circle at 50% 35%, ${n.bgHex}, #140f0a 88%);border:2px solid ${n.edgeHex};box-shadow:inset 0 0 12px rgba(0,0,0,.55), 0 2px 6px rgba(0,0,0,.5)" title="${e}·${t}" data-cls-color="${o.color}">
      ${to(e,t,"av-base-layer")}
      <div class="av-trait-prop" style="width:${r}px;height:${r}px">
        ${eo(t,"trait-prop-el")}
      </div>
    </div>
  `}function ki(e,t,i="nod"){const n=K[t],o=i==="frown"?'<span class="comic-fx fx-sweat">💧</span>':i==="dark"?'<span class="comic-fx fx-anger">💢</span>':i==="happy"?'<span class="comic-fx fx-spark">✦</span>':"";return`
    <div class="stage-char mood-${i}">
      <div class="stage-modular-frame" style="border-color:${n.edgeHex};background:radial-gradient(circle at 50% 38%, ${n.bgHex} 0%, #1d150e 74%, #100b07 100%)">
        ${to(e,t,"stage-class-layer")}
        <div class="stage-trait-badge" style="border-color:${n.edgeHex}">
          ${eo(t,"stage-trait-prop")}
        </div>
      </div>
      ${o}
    </div>
  `}function xn(e,t){return t>=2&&e.kind==="weapon"&&(e.id==="w3"||e.id==="w1"||e.cls.includes("锐"))?`<img class="fake-prop-img" src="${X.propFakeGoldSword}" alt="劣质镀金假货" />`:it(e,t)}const wn={w1:"./art/goods/w1.png",w2:"./art/goods/w2.png",w3:"./art/goods/w3.png",w4:"./art/goods/w4.png",w5:"./art/goods/w5.png",w6:"./art/goods/w6.png",w7:"./art/goods/w7.png",w8:"./art/goods/w8.png",w9:"./art/goods/w9.png",a5:"./art/goods/a5.png",c1:"./art/goods/c1.png",c2:"./art/goods/c2.png",c3:"./art/goods/c3.png",c4:"./art/goods/c4.png",c5:"./art/goods/c5.png",c6:"./art/goods/c6.png"},mi={w1:`<!-- 生锈匕首：缺口短弯刃 -->
    <path d="M10 27 L25 9 C27 11 26 16 20 22 L14 25 Z" fill="#8c6d53" stroke="#120d08" stroke-width="2.2" stroke-linejoin="round"/>
    <path d="M21 13 L19 16 L22 17" fill="none" stroke="#120d08" stroke-width="1.5"/>
    <line x1="11" y1="21" x2="17" y2="27" stroke="#5c4632" stroke-width="3" stroke-linecap="round"/>
    <line x1="8" y1="29" x2="13" y2="24" stroke="#472d19" stroke-width="3.2" stroke-linecap="round"/>`,w2:`<!-- 短猎弓：反曲木弓 + 搭弦羽箭 -->
    <path d="M11 7 C26 10 26 26 11 29" fill="none" stroke="#120d08" stroke-width="5" stroke-linecap="round"/>
    <path d="M11 7 C26 10 26 26 11 29" fill="none" stroke="#9e6d34" stroke-width="2.4" stroke-linecap="round"/>
    <line x1="11" y1="8" x2="11" y2="28" stroke="#ded0b6" stroke-width="1.2"/>
    <line x1="6" y1="18" x2="29" y2="18" stroke="#e8dcc8" stroke-width="1.8"/>
    <polygon points="30,18 24,14.5 24,21.5" fill="#c9a227" stroke="#120d08" stroke-width="1"/>
    <path d="M6 15 L10 18 L6 21" fill="none" stroke="#b83b32" stroke-width="1.6"/>`,w3:`<!-- 铁剑：标准十字护手阔剑 -->
    <path d="M12 24 L27 6 L30 9 L15 27 Z" fill="#b8b3a8" stroke="#120d08" stroke-width="2" stroke-linejoin="round"/>
    <line x1="14" y1="25" x2="28" y2="8" stroke="#5e5a52" stroke-width="1.1"/>
    <line x1="10" y1="19" x2="19" y2="28" stroke="#120d08" stroke-width="4.4" stroke-linecap="round"/>
    <line x1="10" y1="19" x2="19" y2="28" stroke="#c9a227" stroke-width="2" stroke-linecap="round"/>
    <line x1="7" y1="29" x2="13" y2="23" stroke="#52331b" stroke-width="3.2" stroke-linecap="round"/>`,w4:`<!-- 橡木法杖：枯枝炭火法杖 -->
    <path d="M8 31 C13 24 18 18 23 11 C25 7 30 9 27 14" fill="none" stroke="#120d08" stroke-width="5" stroke-linecap="round"/>
    <path d="M8 31 C13 24 18 18 23 11 C25 7 30 9 27 14" fill="none" stroke="#7d5329" stroke-width="2.4" stroke-linecap="round"/>
    <path d="M24 5 C28 7 29 12 24 14 C20 12 21 8 24 5 Z" fill="#e06636" stroke="#120d08" stroke-width="1.5"/>
    <circle cx="24" cy="11" r="2" fill="#fce17c"/>`,w5:`<!-- 深潜灯：铁笼提灯 -->
    <path d="M13 12 C13 6 23 6 23 12" fill="none" stroke="#c9a227" stroke-width="2.2"/>
    <rect x="11" y="11" width="14" height="3" rx="1" fill="#5c5346" stroke="#120d08" stroke-width="1.4"/>
    <path d="M12 14 L24 14 L26 26 L10 26 Z" fill="#3b2c12" stroke="#120d08" stroke-width="2"/>
    <circle cx="18" cy="20" r="4.5" fill="#fae078"/>
    <line x1="18" y1="14" x2="18" y2="26" stroke="#120d08" stroke-width="1.2"/>
    <rect x="10" y="26" width="16" height="3.5" rx="1" fill="#b88c28" stroke="#120d08" stroke-width="1.5"/>`,w6:`<!-- 战锤：铆钉重方铁锤 -->
    <line x1="23" y1="14" x2="8" y2="30" stroke="#120d08" stroke-width="5.2" stroke-linecap="round"/>
    <line x1="23" y1="14" x2="8" y2="30" stroke="#8f6334" stroke-width="2.6" stroke-linecap="round"/>
    <path d="M14 5 L30 13 L25 21 L9 13 Z" fill="#8c8880" stroke="#120d08" stroke-width="2.2" stroke-linejoin="round"/>
    <circle cx="16" cy="10" r="1.2" fill="#d4ad36"/><circle cx="25" cy="14" r="1.2" fill="#d4ad36"/>`,w7:`<!-- 冰晶法杖：尖锐冰棱晶簇 -->
    <line x1="8" y1="31" x2="22" y2="14" stroke="#120d08" stroke-width="4.6" stroke-linecap="round"/>
    <line x1="8" y1="31" x2="22" y2="14" stroke="#536d7a" stroke-width="2.2" stroke-linecap="round"/>
    <polygon points="26,4 31,10 24,17 19,11" fill="#7ecce8" stroke="#120d08" stroke-width="1.8"/>
    <polygon points="20,6 23,11 18,13" fill="#c7f0ff" stroke="#120d08" stroke-width="1.2"/>
    <polygon points="31,12 28,17 25,14" fill="#c7f0ff" stroke="#120d08" stroke-width="1.2"/>`,w8:`<!-- 骨牙巨锤：獠牙暗蚀重锤 -->
    <line x1="22" y1="15" x2="8" y2="31" stroke="#120d08" stroke-width="5" stroke-linecap="round"/>
    <line x1="22" y1="15" x2="8" y2="31" stroke="#4f3b4a" stroke-width="2.4" stroke-linecap="round"/>
    <path d="M12 10 L26 6 L31 16 L18 21 Z" fill="#e0d5be" stroke="#120d08" stroke-width="2" stroke-linejoin="round"/>
    <path d="M26 6 L32 4 L29 11 M12 10 L8 7 L11 14" fill="#f5efe0" stroke="#120d08" stroke-width="1.5"/>
    <circle cx="21" cy="13" r="2.2" fill="#7b52a8"/>`,w9:`<!-- 雷神战锤：闪电符文重锤 -->
    <line x1="22" y1="16" x2="9" y2="30" stroke="#120d08" stroke-width="5" stroke-linecap="round"/>
    <line x1="22" y1="16" x2="9" y2="30" stroke="#b88c28" stroke-width="2.4" stroke-linecap="round"/>
    <rect x="13" y="5" width="18" height="12" rx="2" transform="rotate(24 22 11)" fill="#4d5d7a" stroke="#120d08" stroke-width="2.2"/>
    <polyline points="23,6 19,12 24,12 20,17" fill="none" stroke="#b8d0ff" stroke-width="2" stroke-linecap="round"/>`,w10:`<!-- 符文长剑：雷电秘银长剑（高精细木刻版画版） -->
    <path d="M10 25 L29 4 L32 7 L14 28 Z" fill="#8296c4" stroke="#120d08" stroke-width="2.2" stroke-linejoin="round"/>
    <path d="M13 24 L29 6" stroke="#d8e7ff" stroke-width="1.3"/>
    <polyline points="17,19 20,16 18.5,14.5 24,10" fill="none" stroke="#fff0b0" stroke-width="1.6" stroke-linecap="round"/>
    <path d="M8 18 L19 29" stroke="#120d08" stroke-width="5" stroke-linecap="round"/>
    <path d="M8 18 L19 29" stroke="#9b78d6" stroke-width="2.4" stroke-linecap="round"/>
    <line x1="6" y1="30" x2="12" y2="24" stroke="#3b2615" stroke-width="3.2" stroke-linecap="round"/>
    <circle cx="13.5" cy="23.5" r="2.6" fill="#e8c34a" stroke="#120d08" stroke-width="1.2"/>`,w11:`<!-- 曙光之刃：圣光双翼大剑 -->
    <path d="M11 24 L29 4 L32 8 L15 27 Z" fill="#f5d976" stroke="#120d08" stroke-width="2.2" stroke-linejoin="round"/>
    <line x1="14" y1="24" x2="29" y2="7" stroke="#fffbe0" stroke-width="1.4"/>
    <path d="M6 16 C11 19 14 21 16 24 C19 26 21 29 22 31 C16 29 11 24 6 16 Z" fill="#d9a126" stroke="#120d08" stroke-width="1.8" stroke-linejoin="round"/>
    <line x1="6" y1="30" x2="12" y2="24" stroke="#5e3a1c" stroke-width="3.2" stroke-linecap="round"/>
    <circle cx="13.5" cy="23" r="3" fill="#fff7cc" stroke="#120d08" stroke-width="1.4"/>`,w12:`<!-- 万象之杖：浑天双环神器法杖 -->
    <line x1="6" y1="31" x2="20" y2="17" stroke="#120d08" stroke-width="5" stroke-linecap="round"/>
    <line x1="6" y1="31" x2="20" y2="17" stroke="#c99b2c" stroke-width="2.4" stroke-linecap="round"/>
    <circle cx="24" cy="12" r="8.5" fill="none" stroke="#120d08" stroke-width="3.8"/>
    <circle cx="24" cy="12" r="8.5" fill="none" stroke="#f5d76e" stroke-width="1.8"/>
    <ellipse cx="24" cy="12" rx="8.5" ry="3.2" transform="rotate(-35 24 12)" fill="none" stroke="#7ecce8" stroke-width="1.6"/>
    <ellipse cx="24" cy="12" rx="8.5" ry="3.2" transform="rotate(35 24 12)" fill="none" stroke="#d48ce8" stroke-width="1.2"/>
    <circle cx="24" cy="12" r="3.2" fill="#fff6c2" stroke="#120d08" stroke-width="1.3"/>`,w13:`<!-- 贪婪短剑：诅咒金骷髅毒弯匕 -->
    <path d="M12 24 C17 14 23 9 31 5 C28 14 23 20 15 27 Z" fill="#5e3b6e" stroke="#120d08" stroke-width="2.2" stroke-linejoin="round"/>
    <path d="M17 19 C21 14 25 11 28 8" fill="none" stroke="#c99ce0" stroke-width="1.2"/>
    <line x1="9" y1="19" x2="19" y2="29" stroke="#120d08" stroke-width="4.6" stroke-linecap="round"/>
    <line x1="9" y1="19" x2="19" y2="29" stroke="#e8c34a" stroke-width="2.4" stroke-linecap="round"/>
    <circle cx="14" cy="24" r="3" fill="#c93d32" stroke="#120d08" stroke-width="1.3"/>
    <circle cx="7" cy="29" r="2.2" fill="#e8c34a" stroke="#120d08" stroke-width="1.2"/>`,w14:`<!-- 噬魂巨斧：猩红锯齿双刃魔斧 -->
    <line x1="7" y1="31" x2="26" y2="7" stroke="#120d08" stroke-width="5.2" stroke-linecap="round"/>
    <line x1="7" y1="31" x2="26" y2="7" stroke="#5e3226" stroke-width="2.5" stroke-linecap="round"/>
    <path d="M16 6 C25 4 32 10 30 21 C25 18 20 15 16 14 Z" fill="#9c251d" stroke="#120d08" stroke-width="2.2" stroke-linejoin="round"/>
    <path d="M27 10 C29 13 29 16 28 19" fill="none" stroke="#f5a298" stroke-width="1.4"/>
    <path d="M14 14 C9 17 10 24 16 26 C17 22 17 18 19 15 Z" fill="#6b1d18" stroke="#120d08" stroke-width="2"/>
    <circle cx="19" cy="14" r="2.2" fill="#f0cf6b" stroke="#120d08" stroke-width="1.1"/>`,a1:`<!-- 旧皮甲：打补丁缝线破皮坎肩 -->
    <path d="M8 10 L14 6 L22 6 L28 10 L26 28 L10 28 Z" fill="#6b4e34" stroke="#120d08" stroke-width="2.3" stroke-linejoin="round"/>
    <path d="M14 6 Q18 11 22 6" fill="none" stroke="#120d08" stroke-width="2"/>
    <rect x="12" y="15" width="8" height="7" fill="#8f6d4a" stroke="#120d08" stroke-width="1.4"/>
    <path d="M11 16 L13 16 M11 20 L13 20 M19 16 L21 16 M19 20 L21 20" stroke="#e0cfa8" stroke-width="1.1"/>
    <path d="M22 22 L26 25" stroke="#120d08" stroke-width="1.8"/>`,a2:`<!-- 皮甲：铆钉铜扣硬皮胸甲 -->
    <path d="M7 10 L14 6 L22 6 L29 10 L26 28 L10 28 Z" fill="#875a31" stroke="#120d08" stroke-width="2.3" stroke-linejoin="round"/>
    <path d="M10 13 H26 M11 19 H25 M11 24 H25" stroke="#36200d" stroke-width="2"/>
    <line x1="18" y1="8" x2="18" y2="27" stroke="#dfb540" stroke-width="2"/>
    <circle cx="13" cy="10" r="1.3" fill="#f0cf6b"/><circle cx="23" cy="10" r="1.3" fill="#f0cf6b"/>`,a3:`<!-- 锁子甲：铁环链甲配皮腰带 -->
    <path d="M6 11 L14 6 L22 6 L30 11 L27 29 L9 29 Z" fill="#6b747d" stroke="#120d08" stroke-width="2.3" stroke-linejoin="round"/>
    <path d="M10 12 H26 M10 16 H26 M10 20 H26 M10 25 H26 M13 9 V27 M18 9 V27 M23 9 V27" stroke="#24292e" stroke-width="1.3" stroke-dasharray="2.2 1.8"/>
    <rect x="9" y="20" width="18" height="4" fill="#59381d" stroke="#120d08" stroke-width="1.4"/>
    <rect x="16" y="19.5" width="4" height="5" fill="#dfb540" stroke="#120d08" stroke-width="1"/>`,a4:`<!-- 符文布袍：星月金边兜帽法袍 -->
    <path d="M12 7 L18 4 L24 7 L30 29 L6 29 Z" fill="#4b3663" stroke="#120d08" stroke-width="2.3" stroke-linejoin="round"/>
    <path d="M14 7 L18 28 L22 7" fill="#2c1d3d" stroke="#e2b944" stroke-width="1.5"/>
    <polygon points="18,12 19.6,15.5 23,16 20.2,18.2 21,21.5 18,19.6 15,21.5 15.8,18.2 13,16 16.4,15.5" fill="#9bd8f5" stroke="#120d08" stroke-width="0.9"/>`,a5:`<!-- 秘银胸甲：银蓝雕花重板甲 -->
    <path d="M7 10 L14 6 L22 6 L29 10 L26 25 L18 30 L10 25 Z" fill="#9fb6c9" stroke="#120d08" stroke-width="2.2" stroke-linejoin="round"/>
    <path d="M10 13 C15 17 21 17 26 13" fill="none" stroke="#120d08" stroke-width="1.8"/>
    <line x1="18" y1="7" x2="18" y2="29" stroke="#e6f4ff" stroke-width="1.8"/>
    <circle cx="13" cy="11" r="1.4" fill="#f5d76e"/><circle cx="23" cy="11" r="1.4" fill="#f5d76e"/>`,c1:`<!-- 磨刀石：斜切灰砂石 + 火花 -->
    <polygon points="7,22 22,10 29,15 14,27" fill="#8f897e" stroke="#120d08" stroke-width="2.2" stroke-linejoin="round"/>
    <line x1="11" y1="21" x2="23" y2="12" stroke="#d4cec2" stroke-width="1.4"/>
    <path d="M26 7 L28 10 M30 9 L27 11" stroke="#f5d76e" stroke-width="1.8" stroke-linecap="round"/>`,c2:`<!-- 治疗药水：圆肚红药瓶 -->
    <rect x="15" y="5" width="6" height="4" rx="1" fill="#8f6334" stroke="#120d08" stroke-width="1.4"/>
    <path d="M14 9 L22 9 L21 14 C27 16 28 28 18 28 C8 28 9 16 15 14 Z" fill="#c93d32" stroke="#120d08" stroke-width="2"/>
    <path d="M13 21 Q18 18 23 21" fill="none" stroke="#ffaca6" stroke-width="1.6"/>`,c3:`<!-- 护盾符：金纹菱形护符 -->
    <polygon points="18,5 29,15 18,30 7,15" fill="#d4ad36" stroke="#120d08" stroke-width="2.2" stroke-linejoin="round"/>
    <polygon points="18,10 24,16 18,24 12,16" fill="#3a2c12" stroke="#fff0b8" stroke-width="1.3"/>`,c4:`<!-- 冰霜符：六角雪花寒霜符牌 -->
    <rect x="9" y="6" width="18" height="24" rx="2" fill="#3d6a80" stroke="#120d08" stroke-width="2.2"/>
    <path d="M18 10 V26 M12 14 L24 22 M24 14 L12 22" stroke="#d4f4ff" stroke-width="1.8" stroke-linecap="round"/>`,c5:`<!-- 静心药剂：紫晶细颈烧瓶 -->
    <rect x="15" y="5" width="6" height="3.5" rx="1" fill="#8f6334" stroke="#120d08" stroke-width="1.4"/>
    <path d="M15 8.5 L21 8.5 L20 15 L27 25 C27 28 9 28 9 25 L16 15 Z" fill="#8869bf" stroke="#120d08" stroke-width="2" stroke-linejoin="round"/>
    <circle cx="16" cy="22" r="1.6" fill="#e5d4ff"/><circle cx="21" cy="24" r="1.2" fill="#e5d4ff"/>`,c6:`<!-- 传送卷轴：捆红火漆的展开羊皮卷 -->
    <rect x="8" y="8" width="20" height="20" rx="2" fill="#e6d6b3" stroke="#120d08" stroke-width="2"/>
    <rect x="6" y="7" width="24" height="4" rx="1.5" fill="#c9b182" stroke="#120d08" stroke-width="1.6"/>
    <rect x="6" y="25" width="24" height="4" rx="1.5" fill="#c9b182" stroke="#120d08" stroke-width="1.6"/>
    <circle cx="18" cy="18" r="4.2" fill="none" stroke="#427aa1" stroke-width="1.8"/>
    <circle cx="24" cy="23" r="3" fill="#b83228" stroke="#120d08" stroke-width="1.1"/>`};function it(e,t=0){const i=wn[e.id];if(i){const r=t===1?'<span class="fake-dot old">旧</span>':t===2?'<span class="fake-dot gild">镀</span>':t===3?'<span class="fake-dot master">印</span>':"";return`<div class="goods-png-wrap"><img class="goods-png" src="${i}" alt="${e.name}" draggable="false" />${r}</div>`}const n=mi[e.id]??mi.w3;let o="";return t===1?o='<circle cx="9" cy="10" r="2.6" fill="#7a4c21" stroke="#120d08" stroke-width="0.9"/><circle cx="27" cy="27" r="2.8" fill="#5e3717" stroke="#120d08" stroke-width="0.9"/>':t===2?o=`<path d="M6 6 L30 30" stroke="#f5d76e" stroke-width="1.5" stroke-dasharray="3 2.5"/>
               <polygon points="27,5 28.8,8.8 32.2,9.5 29.4,12 30.2,15.5 27,13.6 23.8,15.5 24.6,12 21.8,9.5 25.2,8.8" fill="#f5d76e" stroke="#120d08" stroke-width="1"/>`:t===3&&(o=`<circle cx="26" cy="26" r="7" fill="#b83b32" stroke="#120d08" stroke-width="1.6"/>
               <text x="26" y="29" font-size="8" fill="#fff2d6" text-anchor="middle" font-family="serif" font-weight="700">印</text>`),`<svg class="goods-svg" viewBox="0 0 36 36" width="34" height="34" aria-hidden="true">${n}${o}</svg>`}function kt(e){const t={1:'<circle cx="20" cy="22" r="8" fill="#2e241b" stroke="#120d08" stroke-width="2"/><path d="M12 20 L6 14 M28 20 L34 14" stroke="#120d08" stroke-width="2.2"/><circle cx="17" cy="21" r="1.6" fill="#e8c758"/><circle cx="23" cy="21" r="1.6" fill="#e8c758"/>',2:'<path d="M6 13 L17 20 L23 20 L34 13 L29 29 L11 29 Z" fill="#4f4a43" stroke="#120d08" stroke-width="2.2"/><circle cx="20" cy="18" r="5.5" fill="#3a3630" stroke="#120d08" stroke-width="1.8"/><circle cx="18" cy="17" r="1.3" fill="#e8c758"/><circle cx="22" cy="17" r="1.3" fill="#e8c758"/>',3:'<circle cx="14" cy="21" r="6.5" fill="#40352b" stroke="#120d08" stroke-width="2"/><circle cx="26" cy="21" r="6.5" fill="#40352b" stroke="#120d08" stroke-width="2"/><circle cx="13" cy="20" r="1.6" fill="#d95a4f"/><circle cx="27" cy="20" r="1.6" fill="#d95a4f"/>',4:'<path d="M11 32 L15 11 L25 11 L29 32 Z" fill="#3b4d5c" stroke="#120d08" stroke-width="2.2"/><circle cx="20" cy="15" r="5.5" fill="#23313d" stroke="#120d08" stroke-width="1.8"/><circle cx="18" cy="15" r="1.5" fill="#8ad2e8"/><circle cx="22" cy="15" r="1.5" fill="#8ad2e8"/>',5:'<ellipse cx="20" cy="20" rx="14" ry="9.5" fill="#3b2c20" stroke="#120d08" stroke-width="2.2"/><circle cx="20" cy="20" r="5" fill="#b83b32" stroke="#120d08" stroke-width="1.6"/><circle cx="20" cy="20" r="1.8" fill="#120d08"/>',6:'<circle cx="14" cy="18" r="5" fill="#332b24" stroke="#120d08" stroke-width="2"/><circle cx="26" cy="18" r="5" fill="#332b24" stroke="#120d08" stroke-width="2"/><circle cx="20" cy="26" r="5.5" fill="#332b24" stroke="#120d08" stroke-width="2"/>',7:'<circle cx="20" cy="22" r="7.5" fill="#384d3b" stroke="#120d08" stroke-width="2.2"/><path d="M12 16 Q7 8 15 9 M20 14 Q20 6 24 9 M28 16 Q33 8 25 10" fill="none" stroke="#5e8f66" stroke-width="2.2"/>',8:'<polygon points="20,5 33,16 28,34 12,34 7,16" fill="#5e281d" stroke="#120d08" stroke-width="2.2"/><path d="M14 19 L26 19" stroke="#f5d76e" stroke-width="2.4"/>',9:'<path d="M20 6 L32 33 L8 33 Z" fill="#3a2f4d" stroke="#120d08" stroke-width="2.2"/><circle cx="20" cy="19" r="4" fill="#b79df7" stroke="#120d08" stroke-width="1.4"/>',10:'<circle cx="20" cy="20" r="13.5" fill="#1a0d0b" stroke="#b83b32" stroke-width="2.2" stroke-dasharray="4 2"/><circle cx="20" cy="20" r="6.5" fill="#b83b32"/><circle cx="20" cy="20" r="2.5" fill="#f5d76e"/>'};return`<svg class="mon-svg" viewBox="0 0 40 40" width="38" height="38" aria-hidden="true">${t[e]??t[1]}</svg>`}function bi(e,t){const i=t?"#c24b42":"#d4ad36";return`
    <svg class="brass-scale-svg" viewBox="0 0 88 44" width="76" height="38" aria-hidden="true">
      <path d="M36 40 L52 40 L47 35 L41 35 Z" fill="#8c6f1a" stroke="#120d08" stroke-width="1.8"/>
      <line x1="44" y1="8" x2="44" y2="36" stroke="#c9a227" stroke-width="3" stroke-linecap="round"/>
      <g style="transform-origin:44px 12px;transform:rotate(${e}deg);transition:transform .16s cubic-bezier(.22,1,.36,1)">
        <line x1="12" y1="12" x2="76" y2="12" stroke="${i}" stroke-width="3" stroke-linecap="round"/>
        <circle cx="44" cy="12" r="3.5" fill="#f0cf6b" stroke="#120d08" stroke-width="1.4"/>
        <path d="M14 12 L8 26 L20 26 Z" fill="none" stroke="#a3927a" stroke-width="1.1"/>
        <path d="M6 26 Q14 33 22 26 Z" fill="${i}" stroke="#120d08" stroke-width="1.4"/>
        <path d="M74 12 L68 26 L80 26 Z" fill="none" stroke="#a3927a" stroke-width="1.1"/>
        <path d="M66 26 Q74 33 82 26 Z" fill="${i}" stroke="#120d08" stroke-width="1.4"/>
      </g>
    </svg>
  `}function ct(e){return e==="ledger"?`<svg viewBox="0 0 20 20" width="15" height="15" aria-hidden="true">
      <path d="M4 3 L15 2 L16 17 L5 18 Z" fill="#c9a56b" stroke="#140c06" stroke-width="1.6"/>
      <path d="M4 3 L7 3 L8 18 L5 18 Z" fill="#7a251c" stroke="#140c06" stroke-width="1.4"/>
      <line x1="9" y1="7" x2="14" y2="6.5" stroke="#2a1a0e" stroke-width="1.3"/>
      <line x1="9" y1="11" x2="14" y2="10.5" stroke="#2a1a0e" stroke-width="1.3"/>
      <path d="M12 15 L14 19 L12 18 L10 19 Z" fill="#b82c22"/>
    </svg>`:e==="codex"?`<svg viewBox="0 0 20 20" width="15" height="15" aria-hidden="true">
      <path d="M3 4 L14 3 L16 16 L5 17 Z" fill="#4f3622" stroke="#140c06" stroke-width="1.6"/>
      <circle cx="10.5" cy="10" r="3" fill="none" stroke="#e8c758" stroke-width="1.4"/>
      <rect x="13.5" y="8.5" width="3.5" height="3" rx="0.8" fill="#dfb540" stroke="#140c06" stroke-width="1.2"/>
    </svg>`:e==="rules"?`<svg viewBox="0 0 20 20" width="14" height="14" aria-hidden="true">
      <path d="M5 3 C8 2 13 2 15 4 L14 16 C11 18 7 17 4 16 Z" fill="#dec89c" stroke="#140c06" stroke-width="1.5"/>
      <text x="9.5" y="13.5" font-size="11" font-weight="900" fill="#8c1e16" text-anchor="middle" font-family="serif">?</text>
    </svg>`:e==="sound"?`<svg viewBox="0 0 20 20" width="14" height="14" aria-hidden="true">
      <path d="M10 3 C6.5 3.5 5 7 5 11 L3 14 L17 14 L15 11 C15 7 13.5 3.5 10 3 Z" fill="#dfb540" stroke="#140c06" stroke-width="1.6"/>
      <circle cx="10" cy="15.5" r="2" fill="#8c5c0c" stroke="#140c06" stroke-width="1.2"/>
    </svg>`:`<svg viewBox="0 0 20 20" width="14" height="14" aria-hidden="true">
    <path d="M10 3 C6.5 3.5 5 7 5 11 L3 14 L17 14 L15 11 C15 7 13.5 3.5 10 3 Z" fill="#635544" stroke="#140c06" stroke-width="1.6"/>
    <line x1="3" y1="3" x2="17" y2="17" stroke="#c9483e" stroke-width="2.2"/>
  </svg>`}function zt(e,t=50){return e==="paw"?`
      <svg class="gollum-av gollum-paw" viewBox="0 0 72 72" width="${t}" height="${t}" aria-hidden="true">
        <defs>
          <radialGradient id="pawBg" cx="50%" cy="40%" r="65%">
            <stop offset="0%" stop-color="#3c4236"/>
            <stop offset="100%" stop-color="#171410"/>
          </radialGradient>
        </defs>
        <rect x="2" y="2" width="68" height="68" rx="6" fill="url(#pawBg)" stroke="#7d643d" stroke-width="2.6"/>
        <!-- 背后鼓囊囊补丁大麻袋 -->
        <path d="M40 16 Q64 18 65 48 L40 58 Z" fill="#7d5d38" stroke="#120d08" stroke-width="2.6" stroke-linejoin="round"/>
        <path d="M44 17 L52 8 L57 16 Z" fill="#947044" stroke="#120d08" stroke-width="2"/>
        <rect x="50" y="29" width="10" height="9" fill="#9c7a4f" stroke="#120d08" stroke-width="1.4"/>
        <line x1="48" y1="31" x2="51" y2="31" stroke="#e8d6b0" stroke-width="1.2"/>
        <line x1="48" y1="36" x2="51" y2="36" stroke="#e8d6b0" stroke-width="1.2"/>
        <!-- 左手扛锈铁小铲 -->
        <line x1="11" y1="14" x2="14" y2="54" stroke="#472d19" stroke-width="3.6" stroke-linecap="round"/>
        <path d="M6 9 L16 9 L15 21 L7 21 Z" fill="#7a7770" stroke="#120d08" stroke-width="2"/>
        <!-- 敦实宽厚驼背躯干 + 破皮围裙 -->
        <path d="M12 68 C13 48 21 43 32 43 C44 43 52 49 53 68 Z" fill="#4f3b28" stroke="#120d08" stroke-width="2.6"/>
        <path d="M22 44 L22 68 M42 44 L42 68" stroke="#261a0e" stroke-width="2"/>
        <rect x="28" y="51" width="8" height="6" fill="#b88c28" stroke="#120d08" stroke-width="1.4"/>
        <!-- 缺口大垂耳 + 大圆脑瓜（灰青色 + 塔灰斑） -->
        <path d="M8 29 L21 28 L18 39 L10 36 L13 33 Z" fill="#5e6b59" stroke="#120d08" stroke-width="2.3" stroke-linejoin="round"/>
        <path d="M52 29 L39 28 L42 39 L51 36 Z" fill="#5e6b59" stroke="#120d08" stroke-width="2.3" stroke-linejoin="round"/>
        <ellipse cx="30" cy="34" rx="15.5" ry="13.5" fill="#6b7a66" stroke="#120d08" stroke-width="2.8"/>
        <!-- 额头塔灰印 + 憨傻大圆黄眼 -->
        <path d="M22 23 Q30 20 38 24" fill="none" stroke="#444f41" stroke-width="2.4" stroke-dasharray="4 2"/>
        <circle cx="24" cy="33" r="4.2" fill="#f0cf6b" stroke="#120d08" stroke-width="1.8"/>
        <circle cx="36" cy="33" r="4.2" fill="#f0cf6b" stroke="#120d08" stroke-width="1.8"/>
        <circle cx="25" cy="33.5" r="1.5" fill="#120d08"/>
        <circle cx="35" cy="33.5" r="1.5" fill="#120d08"/>
        <!-- 笨拙宽鼻 + 露出两颗傻乎乎钝牙 -->
        <ellipse cx="30" cy="38" rx="3.2" ry="2.2" fill="#4c5947" stroke="#120d08" stroke-width="1.3"/>
        <path d="M21 43 Q30 46 39 42" fill="none" stroke="#120d08" stroke-width="2.2" stroke-linecap="round"/>
        <polygon points="24,43 26.5,39.5 28.5,43.5" fill="#efe6d2" stroke="#120d08" stroke-width="1.1"/>
        <polygon points="34,43 36,39.5 38,42.5" fill="#efe6d2" stroke="#120d08" stroke-width="1.1"/>
      </svg>`:`
    <svg class="gollum-av gollum-tooth" viewBox="0 0 72 72" width="${t}" height="${t}" aria-hidden="true">
      <defs>
        <radialGradient id="toothBg" cx="50%" cy="38%" r="65%">
          <stop offset="0%" stop-color="#4d3221"/>
          <stop offset="100%" stop-color="#17100c"/>
        </radialGradient>
      </defs>
      <rect x="2" y="2" width="68" height="68" rx="6" fill="url(#toothBg)" stroke="#dfb13c" stroke-width="2.6"/>
      <!-- 瘦削立领暗探风衣 + 红围巾 -->
      <path d="M18 68 L23 48 L36 45 L49 48 L54 68 Z" fill="#3a2c22" stroke="#120d08" stroke-width="2.5"/>
      <path d="M22 46 L36 55 L50 46 L46 53 L36 59 L26 53 Z" fill="#9c241b" stroke="#120d08" stroke-width="1.8"/>
      <!-- 尖翘精灵耳 + 瘦长尖下巴头型（暖橄榄褐皮） -->
      <path d="M9 26 L23 31 L20 39 Z" fill="#7a784e" stroke="#120d08" stroke-width="2.3" stroke-linejoin="round"/>
      <path d="M63 26 L49 31 L52 39 Z" fill="#7a784e" stroke="#120d08" stroke-width="2.3" stroke-linejoin="round"/>
      <path d="M22 29 C22 20 50 20 50 29 C50 41 42 50 36 51 C30 50 22 41 22 29 Z" fill="#8c8a5c" stroke="#120d08" stroke-width="2.6"/>
      <!-- 歪戴插红羽毛侦察破毡帽 -->
      <path d="M16 25 C21 8 49 7 55 24 Z" fill="#4f3825" stroke="#120d08" stroke-width="2.5" stroke-linejoin="round"/>
      <path d="M50 15 Q60 6 63 14 Q57 18 52 19 Z" fill="#c93d32" stroke="#120d08" stroke-width="1.6"/>
      <path d="M10 26 Q35 18 61 27 Q36 25 10 26 Z" fill="#3b2819" stroke="#120d08" stroke-width="2.4"/>
      <!-- 狡黠眯眯三角狐狸眼 -->
      <path d="M25 32 L33 34.5 L26 36.5 Z" fill="#ffe066" stroke="#120d08" stroke-width="1.6" stroke-linejoin="round"/>
      <path d="M47 32 L39 34.5 L46 36.5 Z" fill="#ffe066" stroke="#120d08" stroke-width="1.6" stroke-linejoin="round"/>
      <!-- 得意坏笑大嘴 + 贼亮闪光大金门牙！ -->
      <path d="M26 41 Q36 49 46 40 Q36 43 26 41 Z" fill="#1c0a08" stroke="#120d08" stroke-width="1.8"/>
      <rect x="33.5" y="41.5" width="5.2" height="5" fill="#ffe270" stroke="#120d08" stroke-width="1.2"/>
      <path d="M36 38 L36 41 M39 40 L41 38" stroke="#fff9d6" stroke-width="1.3" stroke-linecap="round"/>
      <!-- 右手捏着一枚闪亮金币 -->
      <circle cx="57" cy="54" r="7" fill="#e8c34a" stroke="#120d08" stroke-width="2"/>
      <circle cx="57" cy="54" r="3.8" fill="none" stroke="#8c5c12" stroke-width="1.2"/>
    </svg>`}function $n(e){const t={g_cart:'<rect x="6" y="13" width="20" height="10" rx="2" fill="#7d562d" stroke="#120d08" stroke-width="2"/><line x1="26" y1="15" x2="32" y2="10" stroke="#120d08" stroke-width="2.5"/><circle cx="12" cy="26" r="4.5" fill="#4f483e" stroke="#120d08" stroke-width="2"/><circle cx="24" cy="26" r="4.5" fill="#4f483e" stroke="#120d08" stroke-width="2"/>',g_sack:'<ellipse cx="18" cy="22" rx="11" ry="10" fill="#8c6838" stroke="#120d08" stroke-width="2.2"/><path d="M13 12 L10 6 L18 9 L26 6 L23 12 Z" fill="#a67c46" stroke="#120d08" stroke-width="2"/><line x1="12" y1="13" x2="24" y2="13" stroke="#d4ad36" stroke-width="2.4"/>',g_lockpick:'<path d="M9 28 L22 10 L27 12 L25 16" fill="none" stroke="#c8c2b6" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/><path d="M15 29 L26 17 L30 20" fill="none" stroke="#d4ad36" stroke-width="2.4" stroke-linecap="round"/>',g_pen:'<path d="M7 29 L11 21 L25 7 L29 11 L15 25 Z" fill="#3a332c" stroke="#120d08" stroke-width="2" stroke-linejoin="round"/><path d="M23 9 L27 13" stroke="#d4ad36" stroke-width="2"/><path d="M7 29 L12 27" stroke="#f0cf6b" stroke-width="2"/>',g_oil:'<path d="M13 14 L23 14 L26 28 L10 28 Z" fill="#b8842a" stroke="#120d08" stroke-width="2.2"/><rect x="15" y="8" width="6" height="6" fill="#6b4b28" stroke="#120d08" stroke-width="1.8"/><path d="M23 18 Q30 16 28 24" fill="none" stroke="#120d08" stroke-width="2.2"/>',g_horn:'<path d="M7 20 L25 9 L28 27 L7 23 Z" fill="#b83228" stroke="#120d08" stroke-width="2.2" stroke-linejoin="round"/><rect x="8" y="22" width="4" height="8" rx="1" fill="#47301d" stroke="#120d08" stroke-width="1.8"/><ellipse cx="26.5" cy="18" rx="2.8" ry="8.5" fill="#e8c758" stroke="#120d08" stroke-width="1.8"/>',g_smoke:'<circle cx="18" cy="21" r="9.5" fill="#3a3632" stroke="#120d08" stroke-width="2.2"/><path d="M18 11 Q21 5 26 7" fill="none" stroke="#c9a227" stroke-width="2.2"/><circle cx="27" cy="7" r="2.2" fill="#e8523e"/>',g_goldteeth:'<path d="M7 18 Q18 30 29 18 Q18 12 7 18 Z" fill="#4a1915" stroke="#120d08" stroke-width="2.2"/><rect x="11" y="16" width="4.5" height="6" fill="#f5d76e" stroke="#120d08" stroke-width="1.3"/><rect x="16" y="16" width="4.5" height="6.5" fill="#f5d76e" stroke="#120d08" stroke-width="1.3"/><rect x="21" y="16" width="4.5" height="6" fill="#f5d76e" stroke="#120d08" stroke-width="1.3"/>',g_coat:'<path d="M12 7 L24 7 L30 30 L21 30 L18 22 L15 30 L6 30 Z" fill="#4a3a2c" stroke="#120d08" stroke-width="2.2" stroke-linejoin="round"/><path d="M12 7 L18 15 L24 7" fill="#705841" stroke="#120d08" stroke-width="1.8"/>'};return`<svg viewBox="0 0 36 36" width="30" height="30" aria-hidden="true">${t[e]??t.g_sack}</svg>`}function mt(e){return`<svg viewBox="0 0 20 20" width="14" height="14" style="vertical-align:-2px;margin-right:2px" aria-hidden="true">${{wax:'<circle cx="10" cy="10" r="8" fill="#d9a738" stroke="#120d08" stroke-width="1.6"/><path d="M10 5 Q14 10 10 15 Q6 10 10 5 Z" fill="#fff1c2" stroke="#120d08" stroke-width="1.2"/>',rust_poison:'<circle cx="10" cy="10" r="8" fill="#4a7038" stroke="#120d08" stroke-width="1.6"/><circle cx="8" cy="9" r="1.6" fill="#d5f29b"/><circle cx="12" cy="12" r="1.8" fill="#d5f29b"/>',bell:'<circle cx="10" cy="10" r="8" fill="#b84232" stroke="#120d08" stroke-width="1.6"/><path d="M10 5 C7.5 5.5 6.5 8 6.5 12 L13.5 12 C13.5 8 12.5 5.5 10 5 Z" fill="#f5d76e" stroke="#120d08" stroke-width="1.2"/>',glue:'<circle cx="10" cy="10" r="8" fill="#5e3a73" stroke="#120d08" stroke-width="1.6"/><path d="M6 12 Q10 5 14 12 Q10 15 6 12 Z" fill="#cfa8f0" stroke="#120d08" stroke-width="1.2"/>'}[e]}</svg>`}function bt(e=18){return`<svg viewBox="0 0 24 24" width="${e}" height="${e}" style="vertical-align:-3px" aria-hidden="true">
    <circle cx="12" cy="12" r="10" fill="#d4ad36" stroke="#120d08" stroke-width="2"/>
    <circle cx="12" cy="12" r="6.8" fill="#7a241b" stroke="#120d08" stroke-width="1.4" stroke-dasharray="3 2"/>
    <text x="12" y="15.5" font-size="9.5" font-weight="900" fill="#fff2cf" text-anchor="middle" font-family="serif">押</text>
  </svg>`}function Mn(e){const i={classic:{fill:"#7d4d1b",rim:"#f0cf6b",icon:'<line x1="16" y1="8" x2="16" y2="23" stroke="#fff0c4" stroke-width="2"/><line x1="8" y1="12" x2="24" y2="12" stroke="#fff0c4" stroke-width="2"/><path d="M7 18 Q10 21 13 18 Z M19 16 Q22 19 25 16 Z" fill="#f5d76e"/>'},fake_lord:{fill:"#8a1c16",rim:"#f2b8a8",icon:'<path d="M8 21 L9 12 L13 16 L16 10 L19 16 L23 12 L24 21 Z" fill="#f5d76e" stroke="#240806" stroke-width="1.3"/><line x1="10" y1="23" x2="22" y2="23" stroke="#fff0c4" stroke-width="2"/>'},bookie:{fill:"#8c6914",rim:"#fff0bd",icon:'<rect x="9" y="9" width="14" height="14" rx="2.5" transform="rotate(-10 16 16)" fill="#f5e6c4" stroke="#1a0f06" stroke-width="1.6"/><circle cx="13" cy="13" r="1.6" fill="#8f1e16"/><circle cx="19" cy="19" r="1.6" fill="#8f1e16"/><circle cx="16" cy="16" r="1.6" fill="#1a0f06"/>'},blade_smith:{fill:"#4a1d3d",rim:"#e3b2d9",icon:'<path d="M22 8 L14 19 L11 16 L19 7 Z" fill="#e8e2d5" stroke="#14090e" stroke-width="1.3"/><line x1="10" y1="15" x2="16" y2="21" stroke="#f0cf6b" stroke-width="2.2"/><path d="M10 21 Q8 24 10 25 Q12 24 10 21 Z" fill="#d9382e"/>'}}[e];return`<svg class="style-wax-svg" viewBox="0 0 32 32" width="30" height="30" aria-hidden="true">
    <path d="M16 2 C21 1.5 27 4 29 9.5 C31.5 14 30 21 26.5 25.5 C22.5 30 15 31 10 28.5 C4.5 26.5 1.5 20.5 2.5 14.5 C3.5 8 8.5 2.5 16 2 Z" fill="${i.fill}" stroke="#120a05" stroke-width="2"/>
    <circle cx="16" cy="16" r="10.5" fill="none" stroke="${i.rim}" stroke-width="1" stroke-dasharray="2.5 2" opacity="0.75"/>
    ${i.icon}
  </svg>`}function Sn(){return`
    <svg class="game-logo-svg" viewBox="0 0 340 150" role="img" aria-label="黑店 THE BLACK SHOP">
      <defs>
        <linearGradient id="hdPlaqueBg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#271c13"/>
          <stop offset="50%" stop-color="#19110b"/>
          <stop offset="100%" stop-color="#110b07"/>
        </linearGradient>
        <linearGradient id="hdBrassFrame" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#f2d580"/>
          <stop offset="45%" stop-color="#c99c2c"/>
          <stop offset="100%" stop-color="#785212"/>
        </linearGradient>
        <linearGradient id="hdGoldLeaf" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#fff0bd"/>
          <stop offset="42%" stop-color="#e3b644"/>
          <stop offset="85%" stop-color="#b5811c"/>
          <stop offset="100%" stop-color="#875a0e"/>
        </linearGradient>
        <linearGradient id="hdSealRed" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#ba2f25"/>
          <stop offset="100%" stop-color="#73140e"/>
        </linearGradient>
        <filter id="hdLogoShadow" x="-10%" y="-10%" width="120%" height="128%">
          <feDropShadow dx="0" dy="6" stdDeviation="4.5" flood-color="#040201" flood-opacity="0.86"/>
        </filter>
      </defs>

      <!-- 顶部对称黄铜悬环（沉稳老字号挂匾形制） -->
      <g fill="none" stroke-linecap="round">
        <line x1="78" y1="0" x2="78" y2="18" stroke="#7d643d" stroke-width="2.6"/>
        <circle cx="78" cy="21" r="4.8" fill="#21160d" stroke="#c99c2c" stroke-width="2"/>
        <line x1="262" y1="0" x2="262" y2="18" stroke="#7d643d" stroke-width="2.6"/>
        <circle cx="262" cy="21" r="4.8" fill="#21160d" stroke="#c99c2c" stroke-width="2"/>
      </g>

      <!-- 端正厚重的百年商号黑漆木匾主体（内削古雅牌匾角 + 双层鎏金包边） -->
      <g filter="url(#hdLogoShadow)">
        <!-- 外层厚木框 -->
        <path d="M24 22 L316 22 L322 29 L322 117 L316 124 L24 124 L18 117 L18 29 Z"
              fill="url(#hdPlaqueBg)" stroke="url(#hdBrassFrame)" stroke-width="2.8" stroke-linejoin="miter"/>
        <!-- 内层精致鎏金双线回纹框 -->
        <path d="M30 29 L310 29 L314 34 L314 112 L310 117 L30 117 L26 112 L26 34 Z"
              fill="#140d08" stroke="#9e7420" stroke-width="1.2"/>
        <!-- 四角古典黄铜包角云纹 -->
        <g fill="none" stroke="#d9ae40" stroke-width="1.6">
          <path d="M28 42 L28 31 L39 31 M33 42 L33 36 L39 36"/>
          <path d="M312 42 L312 31 L301 31 M307 42 L307 36 L301 36"/>
          <path d="M28 104 L28 115 L39 115 M33 104 L33 110 L39 110"/>
          <path d="M312 104 L312 115 L301 115 M307 104 L307 110 L301 110"/>
        </g>
        <!-- 匾额极克制深木竖纹暗理 -->
        <g stroke="#291c12" stroke-width="1" opacity="0.55">
          <line x1="48" y1="31" x2="48" y2="115"/>
          <line x1="145" y1="31" x2="145" y2="115"/>
          <line x1="195" y1="31" x2="195" y2="115"/>
          <line x1="292" y1="31" x2="292" y2="115"/>
        </g>
      </g>

      <!-- ================= 庄重碑刻鎏金大字：「黑」 ================= -->
      <g transform="translate(50, 35)">
        <!-- 立体深槽阴刻影 -->
        <g fill="#080503" transform="translate(2, 2.5)">
          <path d="M13 6 L75 6 L71 32 L17 32 Z"/>
          <path d="M40 7 L48 7 L48 56 L40 56 Z"/>
          <path d="M16 40 L72 40 L73 46 L15 46 Z"/>
          <path d="M6 52 L82 52 L83 59 L5 59 Z"/>
          <path d="M16 64 L22 64 L13 77 L7 74 Z"/>
          <path d="M32 64 L39 64 L38 77 L31 76 Z"/>
          <path d="M49 64 L56 64 L57 77 L50 77 Z"/>
          <path d="M65 63 L73 63 L81 75 L73 78 Z"/>
        </g>
        <!-- 鎏金魏碑端正主体 -->
        <g fill="url(#hdGoldLeaf)" stroke="#120b05" stroke-width="1.6" stroke-linejoin="miter">
          <!-- 上框（端正微收、方折顿笔） -->
          <path d="M12 5 L76 5 L72 32 L16 32 Z"/>
          <path d="M22 11 L40 11 L40 26 L23 26 Z" fill="#140d08" stroke="none"/>
          <path d="M48 11 L65 11 L64 26 L48 26 Z" fill="#140d08" stroke="none"/>
          <!-- 框内对称楷书短点（同色鎏金，端庄内敛） -->
          <path d="M27 14 L34 21 L31 24 L25 16 Z" stroke="none"/>
          <path d="M60 14 L54 21 L57 24 L62 16 Z" stroke="none"/>
          <!-- 中柱贯通 -->
          <path d="M40 6 L48 6 L48 56 L40 56 Z"/>
          <!-- 中横 + 稳重底长横 -->
          <path d="M16 39 L72 39 L74 45.5 L14 45.5 Z"/>
          <path d="M6 51.5 L82 51.5 L84 58.5 L4 58.5 Z"/>
          <!-- 端庄舒展四点底 -->
          <path d="M16 63.5 L23 63.5 L14 77 L7 74 Z"/>
          <path d="M32 63.5 L39.5 63.5 L38.5 76.5 L31.5 76 Z"/>
          <path d="M49 63.5 L56.5 63.5 L58 76.5 L50.5 76.5 Z"/>
          <path d="M65 62.5 L73 62.5 L81.5 75 L73.5 78 Z"/>
        </g>
        <!-- 顶部微金石高光 -->
        <path d="M14 6.5 L74 6.5 M8 53 L80 53" stroke="#fff7db" stroke-width="0.9" opacity="0.72"/>
      </g>

      <!-- 正中极克制的商号纹章：古典公平秤（不动声色向金币侧偏 6°！） -->
      <g transform="translate(152, 41)">
        <!-- 竖向商号分割细金线 -->
        <line x1="18" y1="-6" x2="18" y2="70" stroke="#4d3719" stroke-width="0.9" stroke-dasharray="2 3"/>
        <!-- 天平立柱与底座 -->
        <circle cx="18" cy="11" r="2.2" fill="#f2d580" stroke="#140d08" stroke-width="1"/>
        <line x1="18" y1="13" x2="18" y2="54" stroke="#c99c2c" stroke-width="2.2"/>
        <path d="M10 58 L26 58 L22 53 L14 53 Z" fill="#9e7420" stroke="#140d08" stroke-width="1.2"/>
        <!-- 极克制微倾 7° 的秤杆：表面公平，暗里偏心 -->
        <g transform="rotate(-7 18 19)">
          <line x1="3" y1="19" x2="33" y2="19" stroke="#f0cf6b" stroke-width="2" stroke-linecap="round"/>
          <!-- 左盘（微沉 · 一叠规整金币） -->
          <line x1="5" y1="19" x2="2" y2="33" stroke="#9e8762" stroke-width="0.85"/>
          <line x1="5" y1="19" x2="8" y2="33" stroke="#9e8762" stroke-width="0.85"/>
          <path d="M0 33 Q5 38 10 33 Z" fill="#dfb13c" stroke="#140d08" stroke-width="1"/>
          <rect x="2.5" y="30" width="5" height="2.4" rx="0.8" fill="#ffe79e" stroke="#140d08" stroke-width="0.7"/>
          <!-- 右盘（微抬 · 一枚极克制的微小黑桃/骷髅暗扣） -->
          <line x1="31" y1="19" x2="28" y2="33" stroke="#9e8762" stroke-width="0.85"/>
          <line x1="31" y1="19" x2="34" y2="33" stroke="#9e8762" stroke-width="0.85"/>
          <path d="M26 33 Q31 38 36 33 Z" fill="#b88c28" stroke="#140d08" stroke-width="1"/>
          <circle cx="31" cy="30.5" r="2.2" fill="#d9cbb0" stroke="#140d08" stroke-width="0.7"/>
        </g>
        <!-- 底座小字「公道」反讽微标 -->
        <text x="18" y="68" font-size="6.8" fill="#8f6c2c" text-anchor="middle" letter-spacing="1.5" font-family="serif">公平交易</text>
      </g>

      <!-- ================= 庄重碑刻鎏金大字：「店」 ================= -->
      <g transform="translate(202, 35)">
        <!-- 立体深槽阴刻影 -->
        <g fill="#080503" transform="translate(2, 2.5)">
          <path d="M43 3 L52 3 L50 13 L42 13 Z"/>
          <path d="M13 13 L83 13 L84 20 L22 20 L19 52 C18 63 14 71 7 77 L2 73 C9 66 12 58 13 48 Z"/>
          <path d="M46 24 L54 24 L54 48 L46 48 Z"/>
          <path d="M53 33 L78 33 L79 39.5 L53 39.5 Z"/>
          <path d="M27 48 L77 48 L75 76 L29 76 Z"/>
        </g>
        <!-- 鎏金魏碑端正主体 -->
        <g fill="url(#hdGoldLeaf)" stroke="#120b05" stroke-width="1.6" stroke-linejoin="miter">
          <!-- 顶一点（稳立正中） -->
          <path d="M42 2.5 L51.5 2.5 L49.5 12.5 L41.5 12.5 Z"/>
          <!-- 广字头（宏阔横梁 + 端庄垂柱撇） -->
          <path d="M12 12.5 L83 12.5 L84.5 19.5 L21.5 19.5 L18.5 52 C17.5 63 13.5 71 6.5 77 L1.5 72.5 C8.5 66 11.5 58 12.5 48 Z"/>
          <!-- 占字上半：中竖 + 端正右横 -->
          <path d="M45.5 23.5 L53.5 23.5 L53.5 48 L45.5 48 Z"/>
          <path d="M52.5 32.5 L78.5 32.5 L79.5 39 L52.5 39 Z"/>
          <!-- 下部厚重端庄「口」字 -->
          <path d="M26.5 47.5 L77.5 47.5 L75.5 76 L28.5 76 Z"/>
          <path d="M35.5 54.5 L67.5 54.5 L66.5 69 L36.5 69 Z" fill="#140d08" stroke="none"/>
        </g>
        <!-- 顶部微金石高光 -->
        <path d="M14 14 L81 14 M28.5 49 L75.5 49" stroke="#fff7db" stroke-width="0.9" opacity="0.72"/>
      </g>

      <!-- 右下角端正方印：古典朱砂鉴印「童叟无欺」（极正经的反讽黑色幽默！） -->
      <g transform="translate(290, 88)">
        <rect x="0" y="0" width="21" height="22" rx="1.5" fill="url(#hdSealRed)" stroke="#f0c89c" stroke-width="0.9"/>
        <rect x="2" y="2" width="17" height="18" fill="none" stroke="#f5d5b0" stroke-width="0.6" opacity="0.7"/>
        <text x="10.5" y="10" font-size="6.8" font-weight="800" fill="#fff0d4" text-anchor="middle" font-family="serif">童叟</text>
        <text x="10.5" y="18" font-size="6.8" font-weight="800" fill="#fff0d4" text-anchor="middle" font-family="serif">无欺</text>
      </g>

      <!-- 底部老字号铜铭牌 -->
      <g transform="translate(68, 121)">
        <path d="M8 2 L196 2 L204 12 L196 22 L8 22 L0 12 Z" fill="#1f150d" stroke="#b58724" stroke-width="1.6"/>
        <circle cx="11" cy="12" r="1.8" fill="#dfb13c"/>
        <circle cx="193" cy="12" r="1.8" fill="#dfb13c"/>
        <text x="102" y="15.5" font-size="9.5" font-weight="700" fill="#edd087" text-anchor="middle" letter-spacing="3.2" font-family="Georgia, 'Times New Roman', serif">THE BLACK SHOP</text>
      </g>
    </svg>
  `}function Ln(e,t=!1){return t?`<svg class="slot-ghost-svg" viewBox="0 0 36 36" aria-hidden="true">
      <line x1="7" y1="7" x2="29" y2="29" stroke="#a63228" stroke-width="2.6" stroke-linecap="round"/>
      <line x1="29" y1="7" x2="7" y2="29" stroke="#a63228" stroke-width="2.6" stroke-linecap="round"/>
    </svg>`:`<svg class="slot-ghost-svg" viewBox="0 0 36 36" aria-hidden="true">${{weapon:'<path d="M26 7 L29 10 L16 23 L19 26 L17 28 L13 24 L9 28 L7 26 L11 22 L7 18 L9 16 L12 19 Z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/>',armor:'<path d="M18 6 L28 10 L27 21 C26 26 22 29 18 31 C14 29 10 26 9 21 L8 10 Z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><line x1="18" y1="9" x2="18" y2="28" stroke="currentColor" stroke-width="1.1" opacity="0.6"/>',item:'<path d="M15 7 H21 V12 L26 22 C27 25 25 29 21 29 H15 C11 29 9 25 10 22 L15 12 Z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><line x1="13" y1="7" x2="23" y2="7" stroke="currentColor" stroke-width="1.8"/>',any:'<polygon points="18,6 21,15 30,18 21,21 18,30 15,21 6,18 15,15" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><circle cx="18" cy="18" r="2.2" fill="currentColor" opacity="0.55"/>'}[e]}</svg>`}function x(e){return String(e).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;")}function Tn(){return`
    <div class="modal-card parchment-book">
      <div class="book-ribbon"></div>
      <div class="modal-tag">掌 柜 店 规 · v3.0</div>
      <div class="modal-title">五句话吃透这家黑店</div>
      <div class="modal-body">
        <div class="card">
          <b>① 死了赚钱，活了亏货</b><br>
          <span class="dim-note">客人死在塔里，小咕噜扒回装备（耐久 −1，可再卖）、捡回掉落金币并带回该层怪物情报；活着走出来装备就永远归他了。</span>
        </div>
        <div class="card">
          <b>② 第 4 天后屋开盘口，边卖边下暗注</b><br>
          <span class="dim-note">去后屋花 160G 修【后门暗窗】，送客进塔前可顺手押他死在哪一层或居然生还，搭配赝品/假情报爆赚赔率！</span>
        </div>
        <div class="card">
          <b>③ 第 5 天养小咕噜，第 6 天起奇遇 & 凶器</b><br>
          <span class="dim-note">【咕噜窝】里可给灰爪与金牙派工买装备；精良(蓝色)及以上武器克死 2/4 任主人会觉醒【沾血/传世凶器】，还能后屋魔改！</span>
        </div>
        <div class="card">
          <b>④ 黑白双道皆能发大财</b><br>
          <span class="dim-note">高风评(≥65)走白道享老主顾与正向奇遇；低风评(≤35)走黑道招来不验货的黑道金主、免费拍桌恐吓与黑市违禁货！</span>
        </div>
        <div class="card">
          <b>⑤ 八种结局与四块商会密约</b><br>
          <span class="dim-note">除了养五连胜冠军冲穿第 10 层、当黑道教父或图鉴宗师，跨周目集齐 4 块「商会密约」更能解锁隐藏真结局！</span>
        </div>
      </div>
      <div class="btn-row"><button class="btn btn-main" data-close-overlay>明白了</button></div>
    </div>
  `}function Cn(e){const t=Lt(e.rep),i=Tt(e),n=Se(e),o=hs(e),r=Fe.map((a,s)=>`
      <div class="lg-row" style="${s===t?"background:rgba(212,173,54,.16);padding:5px 6px;border-radius:5px":""}">
        <span><b style="color:${a.color}">${a.min}+ ${a.name}</b></span>
        <span class="dim-note">客${a.cust} · 进${a.buy} · 钱袋×${a.pk}</span>
      </div>`).join("");return`
    <div class="modal-card parchment-book">
      <div class="book-ribbon"></div>
      <div class="modal-tag">风 评 · 黑 白 双 道</div>
      <div class="modal-title">${n?"☠ 当前路线：黑道恶名":o?"✦ 当前路线：白道口碑":"⚖ 当前路线：灰市游走"}</div>
      <div class="modal-body">
        <div class="card" style="border-left:3px solid ${o?"var(--grn)":"var(--line)"}">
          <b style="color:#467a52">✦ 白道口碑（风评 ≥ 65）</b>
          <div class="dim-note">老主顾高预算登门不验货 · 奇遇 70% 偏向捡漏/锦旗 · 解锁门面 A 线扩客流。</div>
        </div>
        <div class="card" style="border-left:3px solid ${n?"var(--red)":"var(--line)"}">
          <b style="color:var(--red)">☠ 黑道恶名（风评 ≤ 35）</b>
          <div class="dim-note">必来不验货的<b>黑道重金买手</b>（见凶器/黑市溢价 +40%）· 每日免费 1 次<b>拍桌恐吓</b>强卖 · 盘口筹码翻倍且怀疑增速减半 · 可直通【地下教父】结局！</div>
        </div>
        ${r}
        <div class="lg-row total">
          <span>当前风评</span>
          <b class="gold">${Math.round(e.rep)}${i<100?` / 上限 ${i}`:""}</b>
        </div>
        <div class="lg-row">
          <span>今日名声变动</span>
          <b>${e.repLog.length?`${e.repLog.length} 笔`:"暂无"}</b>
        </div>
      </div>
      <div class="btn-row">
        <button class="btn btn-gold-outline btn-sm" data-open-overlay="journal">翻经营日志 ›</button>
        <button class="btn btn-main btn-sm" data-close-overlay>合上</button>
      </div>
    </div>
  `}function _n(e,t){const i=[...e.journal.map(o=>({e:o,s:e.season})),...t.archive.map(o=>({e:o,s:o.s??1}))];let n="";if(!i.length)n='<div class="card" style="text-align:center;color:var(--mut);padding:26px 12px">账本还是空的。<br>开门做两单，这里就会有字。</div>';else{const o=new Map;for(const s of i){const d=`${s.s}:${s.e.d}`;o.has(d)||o.set(d,{s:s.s,d:s.e.d,items:[]}),o.get(d).items.push(s.e)}const r=[...o.values()].sort((s,d)=>d.s-s.s||d.d-s.d),a=r.some(s=>s.s===e.season&&s.d===e.day);n=r.map((s,d)=>{const l=s.s<e.season,c=s.s===e.season&&s.d===e.day,u=c||!a&&d===0;let h=0,k=0;for(const y of s.items)h+=y.v,k+=y.r;const b=s.items.map(y=>{const v=Io[y.k]??"杂项",m=`${y.who?`${y.who} · `:""}${y.t}${y.note?`（${y.note}）`:""}`,f=y.k==="rep"?`<b class="${y.r>=0?"grn":"red"}">${y.r>=0?"+":""}${Math.round(y.r*10)/10}</b>`:y.v===0?'<b class="dim-note">—</b>':`<b class="${y.v>0?"grn":"red"}">${y.v>0?"+":"−"}${Math.abs(Math.round(y.v))}G</b>`;return`<div class="lg-row"><span class="badge q1">${v}</span><span style="flex:1;min-width:0;font-size:11.5px">${x(m)}</span>${f}</div>`}).join("");return`
          <details class="journal-day ${u?"today":""}" ${u?"open":""}>
            <summary class="journal-day-head">
              <span class="jd-title">
                <span class="jd-chevron">▸</span>
                <b class="gold">${l?`第 ${s.s} 季 · `:""}第 ${s.d} 天</b>
                ${c?'<span class="badge fresh">今日</span>':""}
              </span>
              <span class="jd-sum">
                ${s.items.length}笔 · <b class="${h>=0?"grn":"red"}">${h>=0?"+":"−"}${Math.abs(Math.round(h))}G</b> · 誉${k>=0?"+":""}${Math.round(k*10)/10}
              </span>
            </summary>
            <div class="journal-day-body">${b}</div>
          </details>`}).join("")}return`
    <div class="modal-card parchment-book">
      <div class="book-ribbon"></div>
      <div class="modal-tag">经 营 账 本</div>
      <div class="modal-title">逐笔买卖与风评流水</div>
      <div class="dim-note" style="font-size:11px;margin:-4px 0 8px">默认仅展开当日流水，点按往日条目可翻开细查</div>
      <div class="modal-body">${n}</div>
      <div class="btn-row"><button class="btn btn-stamp" data-close-overlay>合上账本</button></div>
    </div>
  `}function Bn(e,t,i){const n=[["weapon","货品"],["monster","怪物"],["people","客谱"],["blood","凶器"],["lore","见闻"],["ending","结局"]].map(([r,a])=>`<div class="tab ${i===r?"on":""}" data-codex-tab="${r}" style="padding:6px 0;font-size:11.5px">${a}</div>`).join("");let o="";if(i==="weapon")o=[["武 器",vi],["护 甲",yi],["消 耗 品",xi]].map(([a,s])=>{const d=s.map(l=>{if(!e.seenW[l.id])return'<div class="lg-row" style="opacity:.45"><span>？？？</span><span class="dim-note">未见过</span></div>';const c=e.soldW[l.id]??0,u=l.kind==="item"?l.desc:`${l.kind==="weapon"?`攻 ${l.atk}`:`防 ${l.def}`} · ${l.cls.join("/")}${l.el!=="无"?` · ${l.el}`:""} · 进价 ${l.cost}G`;return`
              <div class="item-row" style="cursor:default;margin-bottom:5px;padding:7px 8px">
                <div class="ic-box q${l.q}">${it(l,0)}</div>
                <div class="item-mid">
                  <div class="item-name">${x(l.name)} ${c?`<span class="badge q5">卖过 ${c} 次</span>`:""}</div>
                  <div class="item-meta">${x(u)}</div>
                </div>
              </div>`}).join("");return`<div class="card"><div class="rb-top" style="margin-bottom:6px"><span class="gold">${a}</span></div>${d}</div>`}).join("");else if(i==="monster"){const r=he(e.day),a=_i(e),s=Math.max(0,a-e.brokerUsedToday),d=e.intelScrap??0;o=`<div class="card" style="padding:8px 10px;margin-bottom:8px">
         <div class="rb-top"><span>已收录 <b class="gold">${ke(e)} / 30</b> 条 · 开放至 <b>${r}F</b></span><span class="dim-note">${$e(e)?"":`可补 ${s} 条`}</span></div>
         <div class="dim-note" style="margin-top:3px">溢出遗书残页：<b class="gold">${d} / 3</b>（满 3 份自动拼出 1 条已开放高层新情报）${e.hotIntelFloor?` · 今日热销 <b class="red">${e.hotIntelFloor}F ×1.4</b>`:""}</div>
       </div>`+oe.map(l=>{const c=e.codex[l.floor]??[!1,!1,!1],u=c.filter(Boolean).length;if(l.floor>r)return`<div class="card" style="opacity:.5"><div class="rb-top"><span>${l.floor}层 · ${l.name}</span><span class="dim-note">未开放</span></div></div>`;const h=l.intel.map((v,m)=>{if(c[m])return`<div class="lg-row"><span class="badge q3">${v.tag}</span><span style="flex:1;font-size:11.5px">${x(v.short)} — <span class="dim-note">${x(v.detail)}</span></span></div>`;const f=Ei(l.floor),$=!$e(e)&&s>0&&e.cash>=f;return`
              <div class="lg-row">
                <span class="badge q1">${v.tag}</span>
                <span class="dim-note" style="flex:1">？？？</span>
                ${$e(e)?"":`<button class="btn btn-gold-outline btn-sm" style="width:auto;padding:3px 8px;font-size:11px" data-broker="${l.floor}-${m}" ${$?"":"disabled"}>${s<=0?"明日再来":`补 ${f}G`}</button>`}
              </div>`}).join(""),k=u===2?'<span class="badge rec">只差 1 条即可封册！</span>':"",b=q(e,"B3")?0:wi,y=Qt(e,l.floor)?e.volumes[l.floor]?`<div class="dim-note" style="margin-top:6px;color:var(--gold)">✓ 已装订《${l.name}攻略》整册（单条已封存）</div>`:`<button class="btn btn-gold-outline btn-sm" style="margin-top:6px" data-bind-vol="${l.floor}" ${e.cash<b?"disabled":""}>装订为《${l.name}攻略》整册（${b>0?`火漆费 ${b}G`:"消息铺免工费"}）</button>`:"";return`
          <div class="card" style="${u===2?"border-color:var(--gold)":""}">
            <div style="display:flex;align-items:center;gap:8px;margin-bottom:6px">
              ${kt(l.floor)}
              <div style="flex:1">
                <div class="rb-top"><span>${l.floor}层 · ${l.name} ${k}</span><span class="gold">${u}/3</span></div>
                <div class="dim-note">威胁 T${l.T} / 杀伤 K${l.K} · 掉落 ${l.drop}G</div>
              </div>
            </div>
            ${h}
            ${y}
          </div>`}).join("")}else if(i==="people"){const r=e.roster.filter(l=>l.recorded).slice().reverse(),a=r.length?r.map(l=>{const c=nt(l),u=l.dead?`<span class="red">倒在第 ${l.deadFloor} 层</span>`:l.champ?'<span class="gold">已封存 · 第 28 天决战归来</span>':`出征 ${l.visits} 次 · 连胜 ${l.streak}/5`;return`
              <div class="card" style="${l.dead?"opacity:.65;border-left:3px solid var(--red)":l.champ?"border-color:var(--gold)":""}">
                <div style="display:flex;align-items:center;gap:9px">
                  ${Ee(l.cls,l.trait,38)}
                  <div style="flex:1;min-width:0">
                    <div style="font-weight:700;${l.dead?"text-decoration:line-through;text-decoration-color:var(--red);text-decoration-thickness:2px":""}">${x(c)} <span class="dim-note" style="font-weight:400">${l.cls}·${l.trait}</span></div>
                    <div class="dim-note">${u}</div>
                    <div class="dim-note" style="font-style:italic">“${x(l.impression)}”</div>
                  </div>
                </div>
              </div>`}).join(""):'<div class="card" style="text-align:center;color:var(--mut);padding:14px">还没送走过一位客人。送他进塔才会记上常客名录。</div>',s=_e.map(l=>{const c=e.seenT[l.id]??0,u=vo.map(h=>{const k=!!e.unlockedRows[`${l.id}:${h.k}`];return`<div class="lg-row"><span class="badge q1">${h.t}</span><span style="flex:1;font-size:11.5px;${k?"":"color:var(--dim);font-style:italic"}">${k?x(yo[l.id][h.k]??""):"未　知"}</span></div>`}).join("");return`
        <div class="card">
          <div class="rb-top" style="margin-bottom:5px">
            <span class="trait-pill" style="background:${l.bgHex};border:1px solid ${l.edgeHex}">${l.id}</span>
            <span class="dim-note">${c?`招待 ${c} 次 · 成交 ${e.soldT[l.id]??0} 次`:"尚未登门"}</span>
          </div>
          ${u}
        </div>`}).join(""),d='<div class="card"><div class="rb-top" style="margin-bottom:5px"><span class="gold">五 种 职 业</span></div>'+Me.map(l=>{const c=!!e.seenC[l.id],u=!!e.unlockedRows[`mech:${l.id}`];return`
          <div style="padding:5px 0;border-top:1px dashed var(--line2)">
            <b>${l.id}</b> <span class="dim-note">${c?l.baseSummary:"未见过"}</span>
            <div class="dim-note" style="margin-top:2px">看家本事：${u?l.mechSummary:"未　知"}</div>
          </div>`}).join("")+"</div>";o=`<div class="gold" style="font-size:12px;margin:2px 0 6px">常 客 名 录（${r.length}）</div>${a}<div class="gold" style="font-size:12px;margin:10px 0 6px">四 性 格 脾 气</div>${s}${d}`}else if(i==="blood"){const r=se(e).filter(l=>(l.kills??0)>0),a=r.length?r.map(l=>{const c=P[l.id],u=l.bloodStage===2?"☠ 传世凶器（+45% 售价）":l.bloodStage===1?"🩸 沾血（+20% 售价）":`已克死 ${l.kills} 人`;return`<div class="card" style="border-left:3px solid var(--red)">
              <div class="rb-top"><b>${x(c.name)}</b><span class="red">${u}</span></div>
              <div class="dim-note">亡魂名册：${(l.victims??[]).map(x).join("、")||"无名氏"}${l.bonusAtk?` · 血铸攻击 +${l.bonusAtk}`:""}</div>
            </div>`}).join(""):'<div class="card dim-note" style="text-align:center">精良(蓝)及以上武器回收并克死 2/4 任主人后，将觉醒凶器履历！</div>',s=t.museum.length?t.museum.map(l=>`<div class="card" style="border-color:var(--gold)">
              <div class="rb-top"><b class="gold">${x(l.name)}</b><span class="dim-note">第 ${l.season} 季 · 克死 ${l.kills} 人</span></div>
              <div class="dim-note">亡魂：${l.victims.map(x).join("、")||"无名氏"}</div>
            </div>`).join(""):'<div class="card dim-note" style="text-align:center">尚未供奉过传世凶器。武器克死 4 任主人后可在日终供奉上墙，永久珍藏！</div>',d=vt.map(l=>{const c=wt(e,l.id);return`<div class="lg-row" style="padding:5px 0">
        <span>${mt(l.id)}<b>${l.name}</b> <span class="dim-note">(${l.cost}G)</span></span>
        <span class="dim-note" style="text-align:right;max-width:56%">${c?l.short:`🔒 ${l.reqText}`}</span>
      </div>`}).join("");o=`
      <div class="gold" style="font-size:12px;margin:2px 0 6px">本 季 凶 器（架上 ${r.length} / 已上墙 ${e.enshrined.length}）</div>
      ${a}
      <div class="card"><div class="gold" style="font-size:12px;margin-bottom:4px">四 种 黑 心 魔 改 手 艺</div>${d}</div>
      <div class="gold" style="font-size:12px;margin:8px 0 6px">跨 季 镇 店 凶 器 博 物 馆（${t.museum.length}）</div>
      ${s}
    `}else if(i==="lore"){const r=xt(e,t),a=Nt.map(d=>{const l=!!(t.secretClues[d.id]||e.cluesThisRun.includes(d.id));return`<div class="lg-row" style="padding:5px 0">
        <span class="${l?"gold":"dim-note"}">${l?"✦":"◇"} <b>${l?d.title:"？？？"}</b></span>
        <span class="dim-note" style="font-size:11px;text-align:right;max-width:54%">${x(l?d.text:d.source)}</span>
      </div>`}).join(""),s=jt.map(d=>{const l=e.seenEncounters[d.id]??0,c=d.polarity==="pos"?'<span class="badge q2">正向</span>':'<span class="badge fake">暗黑</span>';return`<div class="lg-row" style="padding:4px 0;${l?"":"opacity:.5"}">
        <span>${c} <b>${l?d.title:"？？？"}</b></span>
        <span class="dim-note">${l?`遇过 ${l} 次`:"未触发"}</span>
      </div>`}).join("");o=`
      <div class="card" style="border-color:var(--gold)">
        <div class="rb-top" style="margin-bottom:4px"><b class="gold">商 会 密 约 拼 图（${r} / 4）</b><span class="dim-note">集齐解锁真结局</span></div>
        ${a}
      </div>
      <div class="card">
        <div class="rb-top" style="margin-bottom:4px"><b class="gold">塔 下 12 奇 遇 见 闻</b><span class="dim-note">D6 起随风评触发</span></div>
        ${s}
      </div>
    `}else o=Li.map(r=>{const a=!!t.endings[r.id];return`
        <div class="card" style="${a?"border-color:var(--gold)":"opacity:.6"}">
          <div class="rb-top">
            <span class="${a?"gold":""}">${a?r.name:"？ ？ ？"}</span>
            ${a?'<span class="badge q5">已达成</span>':`<span class="dim-note">+${r.legacyReward} 传承点</span>`}
          </div>
          <div class="dim-note" style="margin-top:4px">${x(a?r.hint:r.tip)}</div>
        </div>`}).join("");return`
    <div class="modal-card parchment-book">
      <div class="book-ribbon"></div>
      <div class="modal-tag">黑 店 图 鉴</div>
      <div class="tabs" style="margin-bottom:8px">${n}</div>
      <div class="modal-body">${o}</div>
      <div class="btn-row"><button class="btn btn-stamp" data-close-overlay>合上图鉴</button></div>
    </div>
  `}function Gn(e){const t=e.gollum,i=es.map(r=>`
      <div class="gollum-task-chip ${t.pawTask===r.id?"on":""}" data-gollum-paw="${r.id}">
        <b>${r.name}</b>
        <div class="dim-note">${r.desc}</div>
      </div>`).join(""),n=ts.map(r=>`
      <div class="gollum-task-chip ${t.toothTask===r.id?"on":""}" data-gollum-tooth="${r.id}">
        <b>${r.name}</b>
        <div class="dim-note">${r.desc}</div>
      </div>`).join(""),o=Ni.map(r=>{const a=!!t.gear[r.id],s=!a&&e.cash>=r.cost;return`
      <div class="lg-row" style="align-items:center;padding:6px 0;gap:8px">
        <div class="ic-box q${a?5:2}" style="width:36px;height:36px">${$n(r.id)}</div>
        <div style="flex:1;min-width:0">
          <div style="font-weight:700;font-size:12.5px">${r.name} <span class="badge q1">${r.ownerName}</span></div>
          <div class="dim-note" style="font-size:11px">${r.desc}</div>
        </div>
        ${a?'<span class="badge q5">已装备</span>':`<button class="btn btn-gold-outline btn-sm" style="width:auto;padding:4px 9px;font-size:11.5px" data-buy-ggear="${r.id}" ${s?"":"disabled"}>${r.cost}G</button>`}
      </div>`}).join("");return`
    <div class="modal-card parchment-book">
      <div class="book-ribbon"></div>
      <div class="modal-tag">后 院 · 咕 噜 窝</div>
      <div class="modal-title">灰爪与金牙 · 累计拖尸 ${t.totalDrags} 趟</div>
      <div class="modal-body">
        <div class="card">
          <div style="display:flex;align-items:center;gap:10px;margin-bottom:6px">
            ${zt("paw",44)}
            <div><b>大咕噜 · 灰爪</b><div class="dim-note">力大耐操，负责后门拖尸与夜班跑腿</div></div>
          </div>
          <div class="gollum-task-grid">${i}</div>
        </div>

        <div class="card">
          <div style="display:flex;align-items:center;gap:10px;margin-bottom:6px">
            ${zt("tooth",44)}
            <div><b>二咕噜 · 金牙</b><div class="dim-note">鬼精话多，负责门廊放风与打听情报</div></div>
          </div>
          <div class="gollum-task-grid">${n}</div>
        </div>

        <div class="card">
          <div class="rb-top" style="margin-bottom:4px"><b class="gold">咕 噜 装 备 铺</b><span class="dim-note">手头 ${Math.round(e.cash)}G</span></div>
          ${o}
        </div>
      </div>
      <div class="btn-row"><button class="btn btn-stamp" data-close-overlay>拍拍它们回前厅</button></div>
    </div>
  `}function An(e,t,i,n,o){const r=e.day<=e.betPausedUntil,a=Ht(e,t,i),s=Wt(e),d=Math.min(n,Math.max(0,a.length-1)),l=a[d],c=e.activeBet&&e.activeBet.customerOid===t.oid?e.activeBet:null,u=a.map((k,b)=>`
        <div class="bet-opt-row ${d===b?"on":""}" data-bet-opt="${b}">
          <div>
            <b>${x(k.label)}</b>
            <div class="dim-note" style="font-size:11px">${x(k.desc)}</div>
          </div>
          <span class="bet-odds-tag">${k.odds}×</span>
        </div>`).join(""),h=s.map(k=>`
        <button class="btn ${o===k?"btn-stamp":"btn-ink-outline"} btn-sm" data-bet-stake="${k}" ${e.cash<k?"disabled":""}>
          ${k}G
        </button>`).join("");return`
    <div class="modal-card parchment-book bet-modal">
      <div class="modal-tag">${bt(16)} 后 门 暗 窗 · 生 死 盘 口</div>
      <div class="modal-title" style="font-size:16px">顺手押一注，送进塔立刻派彩</div>
      <div class="modal-body">
        <div class="lg-row" style="padding:3px 0">
          <span class="dim-note">庄家怀疑度（满100查账）</span>
          <b class="${e.betSuspect>=75?"red":"gold"}">${e.betSuspect} / 100</b>
        </div>
        ${r?`<div class="card red" style="text-align:center">地下盘口避风头停盘中，第 ${e.betPausedUntil+1} 天重开。</div>`:c?`<div class="card" style="border-color:var(--gold);text-align:center">
                   <b>本单已下注：「${x(c.label)}」</b><br>
                   <span class="dim-note">押金 ${c.stake}G · 赔率 ${c.odds}× · 命中派彩 <b class="gold">${Math.round(c.stake*c.odds)}G</b></span>
                 </div>`:`${u}
                 <div class="dim-note" style="margin:8px 0 4px">选择赌注筹码（手头 ${Math.round(e.cash)}G）：</div>
                 <div class="btn-row" style="margin-top:0">${h}</div>
                 ${l?`<div class="dim-note" style="text-align:center;margin-top:6px">若命中将派彩 <b class="gold">+${Math.round(o*l.odds)}G</b></div>`:""}`}
      </div>
      <div class="btn-row">
        <button class="btn btn-ink-ghost btn-sm" data-close-overlay>收起暗窗</button>
        ${!r&&!c&&l?`<button class="btn btn-stamp btn-sm" data-action="confirmBet" ${e.cash<o?"disabled":""}>拍筹码下注（−${o}G）</button>`:""}
      </div>
    </div>
  `}function Dn(e,t){const i=qt(e),n=e.cash<i.due?`<div class="event-banner" style="border-color:var(--red);margin-bottom:8px">手头金币还差 <b class="red">${i.due-Math.round(e.cash)}G</b> 才够第 ${i.day} 天交租。此时动工是在赌店门。</div>`:"",o=Po.map(b=>{const y=ot.filter(m=>m.line===b.id),v=y.map(m=>{const f=q(e,m.id),$=Xt(m.cost,t),p=f?"":Yi(e,m.id),T=Math.round($*Ai(e));return`
          <div class="lg-row" style="align-items:flex-start;padding:7px 0">
            <div style="flex:1;min-width:0;padding-right:8px">
              <div style="font-weight:700;font-size:13px">${m.name}</div>
              <div class="dim-note" style="margin-top:2px">${m.desc}</div>
              ${p?`<div class="red" style="font-size:11px;margin-top:2px">${p}</div>`:""}
            </div>
            <div style="flex:0 0 auto">
              ${f?`<div class="gold" style="font-size:11px;text-align:center;margin-bottom:4px">已建成</div>
                     <button class="btn btn-danger btn-sm" style="padding:4px 8px;font-size:11px" data-sell-up="${m.id}">拆 +${T}G</button>`:`<button class="btn btn-gold-outline btn-sm" style="padding:5px 10px;font-size:12px" data-buy-up="${m.id}" ${p||e.cash<$?"disabled":""}>${$}G</button>`}
            </div>
          </div>`}).join("");return`
      <div class="card">
        <div class="rb-top" style="margin-bottom:4px">
          <span class="gold">${b.name}</span>
          <span class="dim-note">${Mt(e,b.id)} / ${y.length}</span>
        </div>
        <div class="dim-note" style="margin-bottom:4px">${b.desc}</div>
        ${v}
      </div>`}).join(""),r=se(e).length,a=Yt(e),s=e.day>=10&&e.bribeUsedDay!==e.day&&e.cash>=240,d=e.commissionLastDay?Math.max(0,e.commissionLastDay+3-e.day):0,l=e.day>=12&&d===0&&e.cash>=650,c=!!(e.champ&&e.roster.some(b=>b.rid===e.champ.rid&&!b.dead)||e.roster.some(b=>!b.dead&&b.streak>=2)),u=e.champTrainCount??0,h=c&&u<2&&e.cash>=460,k=`
    <div class="card" style="border-left:3px solid var(--gold)">
      <div class="rb-top" style="margin-bottom:4px">
        <span class="gold">💰 掌柜资本运作（中后期投资）</span>
        <span class="dim-note">货架 ${r}/${a} 格</span>
      </div>
      <div class="lg-row" style="align-items:center;padding:5px 0">
        <div style="flex:1;min-width:0;padding-right:8px">
          <div style="font-weight:700;font-size:12.5px">打点酒馆风声</div>
          <div class="dim-note">将热点楼层切为你最熟的层，今日未接待客钱袋 +15%（D10起·每日1次）</div>
        </div>
        <button class="btn btn-gold-outline btn-sm" style="width:auto;padding:4px 9px;font-size:11.5px" data-capital-act="bribe" ${s?"":"disabled"}>${e.bribeUsedDay===e.day?"今日已打点":"240G"}</button>
      </div>
      <div class="lg-row" style="align-items:center;padding:5px 0">
        <div style="flex:1;min-width:0;padding-right:8px">
          <div style="font-weight:700;font-size:12.5px">暗巷私炉秘铸</div>
          <div class="dim-note">向铁匠大师私订 1 件顺手(+1耐)史诗/传说尖货（D12起·每3天1次）</div>
        </div>
        <button class="btn btn-gold-outline btn-sm" style="width:auto;padding:4px 9px;font-size:11.5px" data-capital-act="commission" ${l?"":"disabled"}>${d>0?`冷却${d}天`:"650G"}</button>
      </div>
      <div class="lg-row" style="align-items:center;padding:5px 0">
        <div style="flex:1;min-width:0;padding-right:8px">
          <div style="font-weight:700;font-size:12.5px">重金特训常客冲塔（${u}/2）</div>
          <div class="dim-note">给连胜 ≥ 2 常客或封存冠军永久攻防 +14%，助力击穿第 10 层！</div>
        </div>
        <button class="btn btn-gold-outline btn-sm" style="width:auto;padding:4px 9px;font-size:11.5px" data-capital-act="train" ${h?"":"disabled"}>${u>=2?"已满2次":c?"460G":"无2连胜客"}</button>
      </div>
    </div>`;return`
    <div class="modal-card parchment-book">
      <div class="book-ribbon"></div>
      <div class="modal-tag">后 屋 设 施（${Xe(e)} / ${ot.length}）· 货架 ${r}/${a}</div>
      <div class="modal-title">现金 ${Math.round(e.cash)}G · 下次交租第 ${i.day} 天（${i.due}G）</div>
      <div class="modal-body">${n}${k}${o}</div>
      <div class="btn-row"><button class="btn btn-main" data-close-overlay>回前厅</button></div>
    </div>
  `}function Pn(e){const t=e.dailyEncounter;if(!t)return"";const i=Ls(e,t),n=t.polarity==="pos";return`
    <div class="modal-card parchment-book enc-theater-modal ${t.polarity}">
      <div class="book-ribbon"></div>
      <div class="enc-theater-banner ${t.polarity}">
        <span>${n?"✦ 开 门 插 曲 · 塔 下 奇 闻":"☠ 开 门 风 波 · 暗 巷 访 客"}</span>
        <span class="enc-theater-day">第 ${e.day} 天</span>
      </div>
      <div class="enc-theater-hero">
        <div class="enc-theater-portrait">${Ee(t.cls,t.trait,62)}</div>
        <div style="flex:1;min-width:0">
          <div class="enc-theater-title">${x(t.title)}</div>
          <div class="enc-theater-speaker">${x(t.speaker)} · <b>${t.cls}</b></div>
          <div class="dim-note" style="font-size:11px;margin-top:2px">刚卸下门板，此人便抢在客流前闪身挤进了铺子——</div>
        </div>
      </div>
      <div class="modal-body">
        <div class="enc-theater-quote">${x(t.quote)}</div>
        <div class="enc-choices">
          ${i.map(o=>`
                <button class="enc-btn ${o.tone}" data-enc-choice="${o.key}" ${o.disabled?"disabled":""}>
                  <b>${x(o.label)}</b>
                  <span>${x(o.sub)}</span>
                </button>`).join("")}
        </div>
      </div>
      <div class="btn-row" style="margin-top:8px">
        <button class="btn btn-ghost btn-sm" data-close-overlay>先看一眼货架，稍后再拍板</button>
      </div>
    </div>
  `}function En(e){const t=Ti.map(i=>{const n=!!e.perks[i.id];return`
      <div class="card" style="${n?"border-color:var(--gold)":""}">
        <div class="rb-top">
          <b>${i.name}</b>
          ${n?'<span class="badge q5">已永久解锁</span>':`<button class="btn btn-gold-outline btn-sm" style="width:auto;padding:4px 10px;font-size:11.5px" data-buy-perk="${i.id}" ${e.legacyPoints<i.cost?"disabled":""}>${i.cost} 传承点</button>`}
        </div>
        <div class="dim-note" style="margin-top:4px">${i.desc}</div>
      </div>`}).join("");return`
    <div class="modal-card parchment-book">
      <div class="book-ribbon"></div>
      <div class="modal-tag">祖 传 账 房 · 跨 季 传 承</div>
      <div class="modal-title">可用传承点：<span class="gold">${e.legacyPoints}</span> 点</div>
      <div class="modal-body">
        <p class="dim-note" style="margin-top:0">每打完一季（无论结局）皆可获得传承点，永久强化你的店铺。绝无微交易，全凭手艺解锁。</p>
        ${t}
      </div>
      <div class="btn-row"><button class="btn btn-main" data-close-overlay>关闭</button></div>
    </div>
  `}function In(e,t,i){const n=[];let o="";for(const r of t){const a=o+r;e.measureText(a).width>i&&o.length>0?(n.push(o),o=r):o=a}return o&&n.push(o),n}function Fn(e){const n=document.createElement("canvas");n.width=720,n.height=1120;const o=n.getContext("2d");if(!o)return"";const r=o.createLinearGradient(0,0,0,1120);r.addColorStop(0,"#1e150d"),r.addColorStop(1,"#120c07"),o.fillStyle=r,o.fillRect(0,0,720,1120);const a=28,s=a,d=a,l=720-a*2,c=1120-a*2,u=o.createLinearGradient(s,d,s,d+c);u.addColorStop(0,"#f2e5c6"),u.addColorStop(.5,"#e8d7b0"),u.addColorStop(1,"#dac395"),o.fillStyle=u,o.fillRect(s,d,l,c),o.strokeStyle="#3d2815",o.lineWidth=4,o.strokeRect(s+12,d+12,l-24,c-24),o.strokeStyle="#8f6927",o.lineWidth=1.5,o.strokeRect(s+20,d+20,l-40,c-40),o.fillStyle="#1b120b",o.fillRect(s+28,d+32,l-56,118),o.strokeStyle="#d4ad36",o.lineWidth=2,o.strokeRect(s+33,d+37,l-66,108),o.fillStyle="#e7c152",o.font='bold 46px "Songti SC", "STSong", Georgia, serif',o.textAlign="center",o.fillText("黑   店",720/2,d+94),o.fillStyle="#d5c19a",o.font='600 18px "PingFang SC", "Microsoft YaHei", sans-serif',o.fillText(`THE BLACK SHOP · 第 ${e.season} 季结业密账成绩单`,720/2,d+128),o.save(),o.translate(602,d+218),o.rotate(-.18),o.beginPath(),o.arc(0,0,52,0,Math.PI*2),o.fillStyle="rgba(156, 36, 27, 0.14)",o.fill(),o.strokeStyle="#9c241b",o.lineWidth=4,o.stroke(),o.beginPath(),o.arc(0,0,44,0,Math.PI*2),o.lineWidth=1.5,o.stroke(),o.fillStyle="#9c241b",o.font='900 44px "Songti SC", Georgia, serif',o.textAlign="center",o.textBaseline="middle",o.fillText(e.card.grade,0,2),o.restore(),o.textBaseline="alphabetic",o.textAlign="left",o.fillStyle="#7d5312",o.font='700 18px "PingFang SC", "Microsoft YaHei", sans-serif',o.fillText(`结局达成：${e.endingName}（${e.styleName}）`,s+44,d+194),o.fillStyle="#24160b",o.font='900 34px "Songti SC", "STSong", serif',o.fillText(`「${e.card.proprietorTitle}」`,s+36,d+244);const h=d+272;o.fillStyle="rgba(92, 62, 28, 0.11)",o.fillRect(s+42,h,l-84,86),o.fillStyle="#9c241b",o.fillRect(s+42,h,6,86),o.fillStyle="#332011",o.font='italic 600 20px "PingFang SC", "Microsoft YaHei", sans-serif',In(o,`“${e.card.roastLine}”`,l-116).slice(0,2).forEach((p,T)=>{o.fillText(p,s+62,h+35+T*30)});const b=h+112,y=(l-104)/2,v=98;[{label:"送客进塔 / 坑死人数",val:`${e.card.sent} 送 / ${e.card.killed} 死`,sub:`阵亡回收率 ${e.card.killRatePct}%`,accent:"#9c241b"},{label:"终局手头金币",val:`${Math.round(e.cash)} G`,sub:`最终风评 ${Math.round(e.rep)} · 卖假 ${e.card.fakesSold} 次`,accent:"#8c5c0c"},{label:"单笔最高宰客",val:`${e.card.maxSingleDeal} G`,sub:"黄铜天平巅峰一刀",accent:"#24160b"},{label:"地下盘口战绩",val:`+${Math.round(e.betProfitTotal)} G`,sub:`单注最高派彩 ${e.card.maxSingleBetWin}G`,accent:"#8c5c0c"},{label:"怪物图鉴收录",val:`${e.codexTotal} / 30 条`,sub:`后屋设施 ${e.upTotal} 项`,accent:"#285d35"},{label:"商会密约线索",val:`${e.cluesCount} / 4 块`,sub:`逃跑 ${e.card.fled} 人 · 生还 ${e.card.survived} 人`,accent:"#45305c"}].forEach((p,T)=>{const L=T%2,Z=Math.floor(T/2),B=s+42+L*(y+20),F=b+Z*(v+16);o.fillStyle="rgba(255, 250, 236, 0.65)",o.fillRect(B,F,y,v),o.strokeStyle="rgba(94, 65, 32, 0.38)",o.lineWidth=1.5,o.strokeRect(B,F,y,v),o.fillStyle="#6b4f31",o.font='600 16px "PingFang SC", "Microsoft YaHei", sans-serif',o.fillText(p.label,B+16,F+28),o.fillStyle=p.accent,o.font='900 28px "Songti SC", Georgia, serif',o.fillText(p.val,B+16,F+63),o.fillStyle="#745b3e",o.font='500 14px "PingFang SC", "Microsoft YaHei", sans-serif',o.fillText(p.sub,B+16,F+86)});const f=b+3*(v+16)+10;if(o.fillStyle="#26180f",o.fillRect(s+42,f,l-84,118),o.strokeStyle="#b58d33",o.lineWidth=2,o.strokeRect(s+46,f+4,l-92,110),o.fillStyle="#e7c152",o.font='700 18px "Songti SC", serif',o.fillText("☠ 本季头号索命凶器",s+64,f+36),e.card.mostLethalWeapon){const p=e.card.mostLethalWeapon;o.fillStyle="#fff1d4",o.font='900 26px "Songti SC", serif',o.fillText(`【${p.name}】 · 共克死 ${p.kills} 任主人`,s+64,f+72),o.fillStyle="#cbb792",o.font='500 16px "PingFang SC", "Microsoft YaHei", sans-serif',o.fillText(`亡魂名录：${p.victims.join("、")||"无名氏"}`,s+64,f+100)}else o.fillStyle="#d4c3a4",o.font='600 20px "PingFang SC", "Microsoft YaHei", sans-serif',o.fillText("本季尚未养出沾血精良凶器 —— 掌柜手下留情了！",s+64,f+76);const $=d+c-52;return o.strokeStyle="rgba(74, 48, 22, 0.35)",o.lineWidth=1.5,o.beginPath(),o.moveTo(s+42,$-30),o.lineTo(s+l-42,$-30),o.stroke(),o.fillStyle="#5c4124",o.font='600 17px "PingFang SC", "Microsoft YaHei", sans-serif',o.textAlign="left",o.fillText("「一间开在锁妖塔脚下的正经装备铺 · 概不退换」",s+44,$),o.fillStyle="#9c241b",o.fillRect(578,$-22,92,30),o.fillStyle="#fff3dd",o.font='800 16px "Songti SC", serif',o.textAlign="center",o.fillText("童叟无欺",624,$-1),n.toDataURL("image/png")}class Rn{constructor(t){A(this,"root");A(this,"meta");A(this,"state");A(this,"savedRunExists",!1);A(this,"morningStock",[]);A(this,"morningSelected",new Set);A(this,"servingIdx",null);A(this,"serveTab","goods");A(this,"pickedUid",null);A(this,"previewFakeLv",null);A(this,"pickedIntel",null);A(this,"fakeIntelToggle",!1);A(this,"sliderPrice",0);A(this,"intelTierIdx",1);A(this,"lastTickPrice",-1);A(this,"stageSpecialBubble",null);A(this,"lastShownRep",50);A(this,"expedOut",null);A(this,"shareCardDataUrl",null);A(this,"expedCust",null);A(this,"expedStepShown",0);A(this,"expedTimer",null);A(this,"expedSpeed",1);A(this,"rentChoice","pay");A(this,"overlay",null);A(this,"overlayOrigin",{x:70,y:4});A(this,"overlayClosing",!1);A(this,"dayBookAnimPending",!1);A(this,"codexTab","weapon");A(this,"guestCardTargetIdx",null);A(this,"salvageCtx",null);A(this,"caughtInfo",null);A(this,"pendingBuyback",null);A(this,"epiphanyContent",null);A(this,"toastMsg","");A(this,"toastTimer",null);A(this,"skipTutorDraft",!1);A(this,"selectedStyle","classic");A(this,"selectedContracts",new Set);A(this,"betOptIdx",0);A(this,"betStake",30);A(this,"gollumDayLogs",[]);A(this,"prologueStep",0);A(this,"nudgeBook",!1);A(this,"nudgeLog",!1);this.root=t,this.meta=un();const i=fi();this.savedRunExists=!!(i&&i.phase!=="boot"&&i.phase!=="end"),this.state=pt(this.meta,!1),this.render()}withPreviewFake(t,i){if(t===null||this.previewFakeLv===null)return i();const n=this.state.inv[t];if(!n||n.fake===this.previewFakeLv)return i();const o=n.fake;n.fake=this.previewFakeLv;try{return i()}finally{n.fake=o}}flashRepDelta(t){const i=this.root.querySelector(".phone"),n=this.root.querySelector(".tb-rep");if(!i||!n)return;n.classList.remove("rep-pop-up","rep-pop-down"),n.offsetWidth,n.classList.add(t>0?"rep-pop-up":"rep-pop-down");const o=i.getBoundingClientRect(),r=n.getBoundingClientRect(),a=document.createElement("div");a.className=`rep-float ${t>0?"up":"down"}`,a.textContent=`风评 ${t>0?"+":"−"}${Math.abs(t)}`,a.style.left=`${Math.round(r.left-o.left+r.width/2)}px`,a.style.top=`${Math.round(r.bottom-o.top+4)}px`,i.appendChild(a),window.setTimeout(()=>a.remove(),1450)}showStampFlash(t="概不退换"){const i=this.root.querySelector(".phone");if(!i)return;const n=i.querySelector(".stamp-flash");n&&n.remove();const o=document.createElement("div");o.className="stamp-flash",o.innerHTML=`<div class="stamp-seal-inner">${x(t)}</div>`,i.appendChild(o),window.setTimeout(()=>o.remove(),760)}captureOrigin(t){const i=this.root.querySelector(".phone");if(!i||!t){this.overlayOrigin={x:72,y:5};return}const n=i.getBoundingClientRect(),o=t.getBoundingClientRect(),r=Y(Math.round((o.left+o.width/2-n.left)/Math.max(1,n.width)*100),8,92),a=Y(Math.round((o.top+o.height/2-n.top)/Math.max(1,n.height)*100),3,92);this.overlayOrigin={x:r,y:a}}closeOverlayAnimated(t){if(!this.overlay||this.overlayClosing){t==null||t();return}const i=this.root.querySelector(".overlay");if(!i){this.overlay=null,this.render(),t==null||t();return}this.overlayClosing=!0,w.page(),i.classList.add("closing"),window.setTimeout(()=>{this.overlayClosing=!1,this.overlay=null,this.render(),t==null||t()},230)}showToast(t){var o;this.toastMsg=t;const i=this.root.querySelector(".toast");i&&i.remove();const n=document.createElement("div");n.className="toast",n.textContent=t,(o=this.root.querySelector(".phone"))==null||o.appendChild(n),this.toastTimer&&window.clearTimeout(this.toastTimer),this.toastTimer=window.setTimeout(()=>{n.remove(),this.toastMsg=""},2e3)}triggerClimaxFX(t,i,n){const o=this.root.querySelector(".phone");if(!o)return;o.querySelectorAll(".climax-fx-layer").forEach(d=>d.remove()),t==="jackpot"?w.jackpot():t==="blood"?w.bloodAwaken():t==="busted"?w.busted():w.champFanfare(),o.classList.remove("shake-hit","shake-heavy"),o.offsetWidth,o.classList.add(t==="busted"||t==="blood"?"shake-heavy":"shake-hit"),window.setTimeout(()=>o.classList.remove("shake-hit","shake-heavy"),520);const r=t==="jackpot"?["🪙","✦","🪙","★","🪙"]:t==="blood"?["🩸","☠","✦","🩸","⚔"]:t==="busted"?["⚠","⚖","✕","⚠","⚖"]:["👑","✦","🏆","★","👑"],a=Array.from({length:14},(d,l)=>{const c=l/14*Math.PI*2+l%3*.14,u=70+l%4*32,h=Math.round(Math.cos(c)*u),k=Math.round(Math.sin(c)*u),b=(l%2===0?1:-1)*(40+l*18);return`<span class="climax-part" style="--dx:${h}px;--dy:${k}px;--rot:${b}deg">${r[l%r.length]}</span>`}).join(""),s=document.createElement("div");s.className=`climax-fx-layer ${t}`,s.innerHTML=`
      <div class="climax-burst">${a}</div>
      <div class="climax-stamp">
        <div class="climax-stamp-title">${x(i)}</div>
        <div class="climax-stamp-sub">${x(n)}</div>
      </div>
    `,o.appendChild(s),window.setTimeout(()=>s.remove(),1850)}fireExpedFinaleClimax(t){var i;t.champWin?this.triggerClimaxFX("champ","冠军斩穿十层！","深渊已破 · 掌柜名震全城"):t.weaponAwakened?this.triggerClimaxFX("blood",t.weaponAwakened.stage===2?"传世凶器觉醒！":"兵刃饮血觉醒！",`【${t.weaponAwakened.name}】已克死 ${t.weaponAwakened.kills} 任主人`):(i=t.betResult)!=null&&i.won&&t.betResult.payout>=150?this.triggerClimaxFX("jackpot",`盘口大胜 +${t.betResult.payout}G！`,"暗窗筹码哗啦啦倒进腰包"):t.alive?w.page():w.coin()}persist(){this.state.phase!=="boot"&&this.state.phase!=="end"&&hn(this.state)}currentCustomer(){return this.servingIdx!==null?this.state.customers[this.servingIdx]??null:null}getGuideHint(){var i,n,o;const t=this.state;if(t.phase==="boot"||t.phase==="prologue"||t.phase==="end")return null;if(!t.skipTutor&&t.day===4&&!q(t,"B0"))return"第 4 天新玩法：点下方【后屋】花 160G 修建【后门暗窗】，解锁地下生死盘口边卖货边下暗注！";if(!t.skipTutor&&t.day===4&&q(t,"B0")&&this.servingIdx!==null&&!t.activeBet)return"暗窗已开！点底部黄色筹码【押一注】，顺手赌这位客人死在哪层再送进塔！";if(!t.skipTutor&&t.day===5&&!t.tutDone.gollumOpened&&t.phase==="counter"&&this.servingIdx===null)return"第 5 天解锁【咕噜窝】！点下方去给灰爪与金牙派工、买件顺手装备吧。";if(!t.skipTutor&&t.day===6&&t.dailyEncounter&&!t.dailyEncounter.resolved&&t.phase==="counter"&&this.servingIdx===null)return"第 6 天起：塔下奇遇微剧场开张！处理柜台前的特殊来客，精良(蓝)以上武器克死主人还会觉醒【凶器】！";if(t.skipTutor||t.day>3)return null;if(t.day===1){if(t.phase==="morning")return"第 1 步：只进 1~2 把剑（推荐先买【铁剑】），再点「开门迎客」。";if(t.phase==="counter"&&this.servingIdx===null)return(i=t.customers[0])!=null&&i.done?se(t).some(a=>a.origin==="recovered")&&t.customers.some(a=>!a.done)?"看见那把【沾灰回收】的铁剑了吗？再卖给下一位客人，一把剑赚两份钱！":"头一单开张漂亮！可继续卖货，或点「打烊结算」进入第 2 天。":"第 2 步：点击第一位【贪婪剑士】，把刚进的铁剑卖给他。";if(this.servingIdx!==null){const r=this.currentCustomer();return r&&!r.bought.length?this.pickedUid===null?"第 3 步：点击下面刚买回来的【铁剑】，展开天平讲价台。":"第 4 步：往右拉动天平，盯着柜台对面他那张贪婪的脸 —— 盖章成交！":"第 5 步：点底部「送客出征」，看他进塔后会发生什么！"}}if(t.day===2){if(t.phase==="morning")return"第 2 天：货架刷出了【战锤】（钝器克石像鬼），买下它再开门。";if(t.phase==="counter"&&this.servingIdx===null&&!((n=t.customers[0])!=null&&n.done))return"新玩法「卖情报」已开！点击第一位【谨慎游侠】，试着卖他一条消息。";if(this.servingIdx===0&&this.serveTab==="goods")return"切到「卖情报」页签 —— 消息零成本，还能决定卖真话还是说反话。"}if(t.day===3){if(t.phase==="morning")return"第 3 天：今天解锁「赝品工艺」！买下便宜货或直接开门。";if(t.phase==="counter"&&this.servingIdx===null&&!((o=t.customers[0])!=null&&o.done))return"点击第一位【贪婪法师】（钱袋最鼓且不验货），体验贴假标赚剪刀差！";if(this.servingIdx===0)return"选中【生锈匕首】→ 在下方点「做旧」贴标 → 看账面飙升后直接卖给他！"}return null}render(){const t=this.state,i=t.phase==="boot"||t.phase==="prologue",n=this.getGuideHint(),o=i?"":`
        <header class="topbar">
          <div class="tb-l">
            <span class="tb-day">第 <b>${t.day}</b> 天</span>
            <div class="tb-stats">
              <span class="tb-gold">${Math.round(t.cash)}G</span>
              <span class="tb-rep" data-open-overlay="rep" style="color:${t.rep<20?"var(--red)":t.rep<30?"var(--gold)":"var(--ink)"}">誉 <b>${Math.round(t.rep)}</b></span>
            </div>
          </div>
          <div class="tb-actions">
            <button class="tb-btn tb-charm-ledger ${this.nudgeLog?"nudge-glow":""}" data-open-overlay="journal" title="经营账本">
              ${ct("ledger")}<span>账</span><em class="tb-cnt">${t.journal.filter(l=>l.d===t.day).length}</em>
            </button>
            <button class="tb-btn tb-charm-codex ${this.nudgeBook?"nudge-glow":""}" data-open-overlay="codex" title="黑店图鉴">
              ${ct("codex")}<span>册</span><em class="tb-cnt">${ke(t)}</em>
            </button>
            <button class="tb-btn tb-charm-rules" data-open-overlay="rules" title="掌柜店规">${ct("rules")}</button>
            <button class="tb-btn tb-charm-sound ${w.muted?"muted":""}" data-toggle-mute title="音效开关">${ct(w.muted?"muted":"sound")}</button>
          </div>
        </header>
        <div class="season-bar">
          <span>赛季</span>
          <div class="sb-cells">
            ${li.map((l,c)=>{const u=t.day>l,h=!u&&(c===0||t.day>li[c-1]);return`<div class="sb-cell ${u?"done":""} ${h?"cur":""} ${c===5?"final":""}"></div>`}).join("")}
          </div>
          <span>${t.day} / 30</span>
          ${(()=>{const l=Oe(t.day);return l==="gold_rush"?'<span class="badge q5" style="margin-left:3px">🔥淘金景气</span>':l==="crackdown"?'<span class="badge fake" style="margin-left:3px">⚖严打紧缩</span>':l==="reckoning"?'<span class="badge blood1" style="margin-left:3px">🩸清算狂热</span>':""})()}
        </div>
        ${n?`<div class="guide-strip"><span class="guide-tag">掌柜便签</span><span>${n}</span></div>`:""}
      `,r=t.phase==="counter";let a="";t.phase==="boot"?a=this.renderBoot():t.phase==="prologue"?a=this.renderPrologue():t.phase==="morning"?a=this.renderMorning():t.phase==="counter"&&this.servingIdx!==null?a=this.renderServe():t.phase==="counter"?a=this.renderCounter():t.phase==="exped"?a=this.renderExped():t.phase==="dayEnd"?a=this.renderDayEnd():t.phase==="rent"?a=this.renderRent():t.phase==="end"&&(a=this.renderEnding());const s=this.renderOverlay();this.root.innerHTML=`
      <div class="stage">
        <div class="phone" style="--bg-wood-url:url('${X.bgWoodDesk}');--bg-parchment-url:url('${X.bgParchment}')">
          ${o}
          ${r?`<div class="pov-layout" id="mainScreen">${a}</div>`:`<main class="screen ${t.phase==="boot"?"boot-screen":""}" id="mainScreen">${a}</main>`}
          ${s?`<div class="overlay" style="--origin-x:${this.overlayOrigin.x}%;--origin-y:${this.overlayOrigin.y}%">${s}</div>`:""}
        </div>
      </div>
    `,this.dayBookAnimPending=!1,w.setMood(t.phase==="rent"||t.phase==="exped"?"tense":"shop"),this.bindEvents();const d=Math.round(t.rep);if(!i&&d!==this.lastShownRep){const l=d-this.lastShownRep;this.lastShownRep=d,Math.abs(l)>0&&Math.abs(l)<=30&&this.flashRepDelta(l)}else i&&(this.lastShownRep=d)}renderPrologue(){const t=[{tag:"序 幕 · 一",img:X.prologueTower,title:"锁妖塔现世，满城尽是发财梦",body:"荒原尽头一夜之间矗起一座直插云霄的锁妖高塔。商会把怪物悬赏令贴满了十字路口的公告牌——斩一层妖物赏金管饱半年，杀穿顶层更是封爵发财。<br><br>消息一出，四面八方的赏金猎人、落魄剑士、游侠与学徒扛着生锈铁片蜂拥而至，人人都觉着自己就是下一个屠龙大侠。",btn:"继续 ›"},{tag:"序 幕 · 二",img:X.prologueGollums,title:"淘金热里，最稳的生意是卖铲子",body:"你没那进塔送命的莽劲，倒是在塔门正对面盘下了这间歪脖子装备铺——趁着这波赏金大潮，高低得先发一笔横财。<br><br>铺子里还养着两只你从后巷捡回来的<b>小咕噜</b>。平时它们乖乖帮你擦头盔、扫灰尘、咬金币验成色——就是有个怪癖：<b>天一擦黑就爱钻进塔底乱翻，别人落下的破烂总被它们悄悄拖回后门。</b>",btn:"继续 ›"},{tag:"序 幕 · 三",img:X.shopStage,title:"离收租还有五天，开门大吉！",body:'窗外已排起长队，每个人的钱袋都叮当作响。商会收租官五天后就会敲门，能不能在这黄金时代赚个盆满钵满，全看今天头一单。<br><br>你点亮柜台油灯，擦净黄铜天平，挂起木招牌清了清嗓子：<br><b class="gold">「欢迎各位大侠！货真价实、童叟无欺——顺带一提，出门概不退换。」</b>',btn:"点灯 · 开张大吉"}],i=t[this.prologueStep]??t[0];return`
      <div class="prologue-wrap">
        <div class="parchment-panel">
          <div class="rb-top" style="margin-bottom:8px">
            <span class="wax-badge">${i.tag}</span>
            <button class="btn btn-ink-ghost btn-sm" style="width:auto;padding:4px 10px;font-size:11px" data-action="skipPrologue">跳过序幕</button>
          </div>
          <div class="woodcut-frame">
            <img class="prologue-art" src="${i.img}" alt="${i.title}" />
          </div>
          <div class="pg-title ink-title" style="text-align:left;letter-spacing:1.5px;font-size:18px;margin:10px 0 8px">${i.title}</div>
          <div class="prologue-copy">${i.body}</div>
        </div>
        <button class="btn btn-stamp" data-action="nextPrologue">${i.btn}</button>
      </div>
    `}renderBoot(){const t=Te.find(o=>o.id===this.selectedStyle)??Te[0],i=Te.map((o,r)=>{var d;const a=!!((d=this.meta.unlockedStyles)!=null&&d[o.id]),s=this.selectedStyle===o.id;return`
        <div class="style-card ${s?"on":""} ${a?"":"locked"} tilt-${r%4}" data-pick-style="${o.id}">
          <span class="style-pin"></span>
          ${Mn(o.id)}
          <div class="style-card-body">
            <div class="style-card-name">${o.name}${a?"":' <span class="style-lock-ic">🔒</span>'}</div>
            <div class="style-card-sub">${a?o.tag:o.unlockHint}</div>
          </div>
          ${s?'<span class="style-stamp">定</span>':""}
        </div>`}).join(""),n=Ui.map((o,r)=>{const a=this.selectedContracts.has(o.id);return`
        <div class="contract-slip ${a?"on":""} ct-${r}" data-toggle-contract="${o.id}">
          <div class="ct-head"><b>${o.name}</b><span class="ct-pct">+${o.bonusPct}%</span></div>
          <div class="ct-desc">${o.desc}</div>
          ${a?'<span class="ct-seal">契</span>':""}
        </div>`}).join("");return`
      <div class="boot-wrap">
        <div class="boot-backdrop" style="background-image:url('${X.prologueTower}')"></div>
        <div class="boot-inner">
          <div class="game-logo-hang">
            ${Sn()}
          </div>
          <p class="boot-quote">「货真价实，童叟无欺 —— 出门概不退换。」</p>
          ${this.savedRunExists?`<button class="btn btn-stamp" style="margin-bottom:8px" data-action="continueRun">继续上次营业</button>
                 <button class="btn btn-gold-outline" data-action="startNew">重新开一季</button>`:'<button class="btn btn-stamp" data-action="startNew">推 门 营 业</button>'}
          <div class="btn-row" style="width:100%">
            <button class="btn btn-wood btn-sm" data-open-overlay="legacy">祖传账房（${this.meta.legacyPoints} 点）</button>
            <button class="btn btn-wood btn-sm" data-open-overlay="rules">掌柜店规</button>
          </div>
          <div class="boot-board">
            <div class="boot-board-ribbon"><span>择 一 路 掌 柜 门 道</span></div>
            <div class="style-deck">${i}</div>
            <div class="style-brief">
              <b>✦ ${t.name}：</b>${x(t.pros)}
              ${t.cons!=="无额外初始特权。"?`<span class="red">（${x(t.cons)}）</span>`:""}
            </div>
            ${this.meta.totalSeasons>=1||this.skipTutorDraft?`<div class="boot-board-ribbon" style="margin-top:10px"><span>黑 市 血 契 · 叠 加 传 承</span></div>
                   <div class="contract-deck">${n}</div>`:""}
          </div>
          <label class="boot-opts">
            <input type="checkbox" id="chkSkipTutor" ${this.skipTutorDraft?"checked":""} />
            老掌柜模式（跳过前 3 日引导，直接开放全部血契）
          </label>
          <div class="boot-foot">第 ${this.meta.seasonNum} 季 · 结局 ${Object.keys(this.meta.endings).length}/8 · 密约 ${Object.keys(this.meta.secretClues??{}).length}/4 · v3.0</div>
        </div>
      </div>
    `}renderMorning(){const t=this.state,i=Jt(t);let n=0;for(const f of this.morningSelected){const $=P[f];$&&(n+=Zt(t,$))}const o=t.actBanner?`<div class="event-banner act-banner">
           <div class="event-title">🔥 ${x(t.actBanner.title)}</div>
           <div>${x(t.actBanner.desc)}</div>
         </div>`:"",r=t.betAuditPending?`<div class="event-banner" style="border-color:var(--red)">
           <div class="event-title">⚠ 地下庄家登门查假赛！</div>
           <div>盘口怀疑度已爆表！庄家带人敲开后门暗窗，不平息风波无法继续押注。</div>
           <div class="btn-row">
             <button class="btn btn-stamp btn-sm" data-bet-audit="bribe">塞 ${t.gollum.gear.g_smoke?90:180}G 封口继续开盘</button>
             <button class="btn btn-ghost btn-sm" data-bet-audit="pause">关暗窗避风头 2 天</button>
           </div>
         </div>`:"",a=t.gollum.scoutNote?`<div class="scout-strip">🐾 ${x(t.gollum.scoutNote)}</div>`:"",s=t.morningEvent,d=s?`<div class="event-banner ${s.kind==="stomachache"?"warn-banner":""}">
           <div class="event-title">货郎今日异动 · ${x(s.title)}</div>
           <div>${x(s.desc)}</div>
           ${s.kind==="mystery_sack"&&!s.sackBought?`<div class="btn-row"><button class="btn btn-stamp btn-sm" data-action="buyMysterySack" ${t.cash<55?"disabled":""}>掏 55G 摸盲盒麻袋！</button></div>`:""}
           ${s.kind==="price_hike"&&!s.haggleDone?'<div class="btn-row"><button class="btn btn-gold-outline btn-sm" data-action="haggleMerchant">跟货郎砍一刀（60% 打 8 折 / 40% 收走 1 件）</button></div>':""}
         </div>`:"",l=t.dayEvent,c=l?`
        <div class="event-banner">
          <div class="event-title">塔下风声 · ${x(l.title)}</div>
          <div>${l.desc}</div>
          ${l.resolved?"":`<div class="btn-row">
                   <button class="btn btn-main btn-sm" data-event-act="accept">${l.kind==="guild_inspect"?"塞 120G 封口":l.kind==="mystery_box"?"花 85G 买下铁箱":"花 70G 请诗人"}</button>
                   <button class="btn btn-ghost btn-sm" data-event-act="decline">${l.kind==="guild_inspect"?"硬扛（−6 风评）":"算了"}</button>
                 </div>`}
        </div>`:"",u=se(t).length,h=Yt(t),k=Math.max(0,h-u),b=Math.min(i.buy,k),y=this.morningStock.length===0?'<div class="card" style="text-align:center;padding:22px 12px;color:var(--mut)">货郎今天拉肚子歇业，后门空空如也。<br><span class="dim-note">盘活手头存货、贴假标或卖情报撑过今天吧！</span></div>':this.morningStock.map(f=>{var g;const $=Zt(t,f),p=this.morningSelected.has(f.id),T=!p&&this.morningSelected.size>=b,L=!p&&n+$>t.cash,Z=T||L,B=(g=t.stockConds)==null?void 0:g[f.id],F=t.reservedStockId===f.id,W=f.kind==="item"?f.dur:B==="flawed"?Math.max(1,f.dur-1):B==="fine"?f.dur+1:f.dur,G=!t.skipTutor&&(t.day===1&&f.id==="w3"||t.day===2&&f.id==="w6"||t.day===3&&f.id==="w1"),j=f.kind==="weapon"?`攻 ${f.atk} · ${f.cls.join("/")}${f.el!=="无"?` · ${f.el}`:""} · 耐久 ${W}`:f.kind==="armor"?`防 ${f.def} · 耐久 ${W}`:f.desc;return`
                <div class="item-row ${p?"on":""} ${Z?"dis":""} ${G&&!p?"pulse":""}" data-pick-stock="${f.id}">
                  <div class="ic-box q${f.q}">${it(f,0)}</div>
                  <div class="item-mid">
                    <div class="item-name">
                      <span class="badge q${f.q}">${uo[f.q]}</span>
                      ${x(f.name)}
                      ${G?`<span class="badge rec">${t.day===3?"造假用":"推荐先买"}</span>`:""}
                      ${f.blackMarket?'<span class="badge fake">黑市</span>':""}
                      ${B==="flawed"?'<span class="badge q1">微瑕7折</span>':""}
                      ${B==="fine"?'<span class="badge q5">顺手+1耐</span>':""}
                      ${F?'<span class="badge q3">明日留货</span>':""}
                    </div>
                    <div class="item-meta">${x(j)}</div>
                  </div>
                  <div class="item-price" style="display:flex;flex-direction:column;align-items:flex-end;gap:3px">
                    <div>${$}G${$!==f.cost?`<span class="dim-note" style="text-decoration:line-through;margin-left:3px;font-size:10px">${f.cost}G</span>`:""}</div>
                    ${t.day>=4&&!p?`<button class="reserve-mini ${F?"on":""}" data-reserve-stock="${f.id}" title="付10G留到明天货架">${F?"已留":"留10G"}</button>`:""}
                  </div>
                </div>`}).join(""),v=this.morningSelected.size===0?u>0?"不进货，直接开门":"空架开门迎客":`买下 ${this.morningSelected.size} 件（−${n}G），开门迎客`,m=u>=h?`<div class="event-banner warn-banner">
             <div class="event-title">📦 货架已摆满（${u} / ${h} 格）</div>
             <div>建【雇个伙计】或【后门当铺】可扩货架，或先清 1 件最便宜滞销货腾格（不扣风评）：</div>
             <div class="btn-row"><button class="btn btn-gold-outline btn-sm" data-action="pawnCheapest">清仓最便宜 1 件腾出货位</button></div>
           </div>`:"";return`
      <div class="pg-title">清 晨 · 进 货</div>
      <div class="pg-sub">货架 <b>${u}/${h}</b> 格 · 本日最多再进 ${b} 件（档位上限 ${i.buy}）</div>
      ${o}
      ${r}
      ${a}
      ${m}
      ${d}
      ${c}
      ${y}
      <div class="sticky-foot">
        <div class="dim-note" style="text-align:center;margin-bottom:6px">
          已选 <b>${this.morningSelected.size} / ${b}</b> · 合计 <b class="gold">${n}G</b> · 购后余 <b>${Math.round(t.cash-n)}G</b>
        </div>
        <button class="btn btn-main" data-action="finishMorning">${v}</button>
      </div>
    `}renderCounter(){var $;const t=this.state,i=Di(t),n=Lt(t.rep),o=Fe[n+1],r=Tt(t),a=t.customers.filter(p=>!p.done).length,s=!t.skipTutor&&t.day<=3&&t.customers[0]&&!t.customers[0].done,d=t.rep<30,l=Se(t),c=qt(t);let u="";if(t.dailyEncounter){const p=t.dailyEncounter;p.resolved?p.resultText&&(u=`<div class="enc-done-strip">${p.polarity==="pos"?"✦":"☠"} <b>${x(p.title)}</b>：${x(p.resultText)}</div>`):u=`
          <div class="enc-pending-bar ${p.polarity}" data-open-overlay="encounter">
            ${Ee(p.cls,p.trait,30)}
            <div style="flex:1;min-width:0">
              <div class="enc-pending-title">${p.polarity==="pos"?"✦ 门前奇闻":"☠ 暗巷风波"} · ${x(p.title)}</div>
              <div class="dim-note" style="font-size:10.5px">${x(p.speaker)} 正在柜台边等你拍板</div>
            </div>
            <span class="enc-pending-cta">处理 ›</span>
          </div>`}let h="";if(t.dailyFlavor){const p=t.dailyFlavor,T=p.fx==="cat_coin"&&!p.claimed;h=`
        <div class="street-flavor-strip ${T?"clickable":""}">
          <span class="sf-ic">${p.icon}</span>
          <div class="sf-body">
            <b>${x(p.title)}</b>
            <span>${x(p.fxHint&&!T?p.fxHint:p.desc)}</span>
          </div>
          ${T?'<button class="sf-cta" data-action="claimFlavor">撸猫 +8G</button>':""}
        </div>`}const k=t.gollumAntic&&!t.gollumAntic.claimed?`<button class="gollum-antic-pill" data-action="claimAntic" title="点一下看看小咕噜在搞什么鬼">
             ${zt(t.gollumAntic.who,22)}
             <span>${x(t.gollumAntic.badge)}</span>
           </button>`:"",b=t.customers.map((p,T)=>{const L=ce(t,p),Z=K[p.trait],B=ze(t,p),F=s&&T>0,W=s&&T===0;let G=W?'<span class="gold">先招待他 ›</span>':'<span class="gold">款待 ›</span>';return p.done&&(p.result==="dead"?G=`<span class="red">死 ${p.deadFloor} 层</span>`:p.result==="refused"?G='<span class="dim-note">已婉拒</span>':p.result==="fled"?G='<span class="gold">逃回</span>':G='<span class="grn">活着回来</span>'),`
          <div class="cust-row ${p.done?"done":""} ${F?"dim":""} ${W?"highlight pulse":""}" data-open-cust="${T}">
            ${Ee(p.cls,p.trait,40)}
            <div class="cust-mid">
              <div class="cust-name">
                <span>${x(B)}</span>
                <span class="dim-note" style="font-weight:400">${p.cls}</span>
                <span class="trait-pill" style="background:${Z.bgHex};border:1px solid ${Z.edgeHex}">${p.trait}</span>
                ${p.returning?'<span class="badge q5">穿着旧货</span>':""}
                ${p.champ?'<span class="badge fake">封存冠军</span>':""}
                ${p.vip?'<span class="badge q3">老主顾</span>':""}
                ${p.darkBuyer?'<span class="badge dark-pill">黑道金主</span>':""}
                ${p.auditorFlagged?'<span class="badge fake">⚠ 暗访便衣</span>':""}
                ${p.avengingFor?'<span class="badge fake">来报仇</span>':""}
                ${p.loanDeal?'<span class="badge q5">赊账进塔</span>':""}
                ${p.waryLead?'<span class="badge fake">带戒心</span>':""}
              </div>
              <div class="cust-meta">钱袋 <b class="gold">${p.purse-p.spent}G</b>${L&&L.streak>0?` · 连胜 ${L.streak}/5`:""}${L?` · <span class="cust-imp-inline">“${x(L.impression)}”</span>`:""}</div>
            </div>
            <div style="font-size:12px;flex:0 0 auto">${G}</div>
          </div>`}).join(""),y=se(t),v=y.length?y.map(p=>{var L;const T=p.bloodStage===2?"(凶器)":p.bloodStage===1?"(沾血)":p.origin==="recovered"?"(回收)":"";return`${((L=P[p.id])==null?void 0:L.name)??"?"}${T}×${p.dur}`}).join("　"):'<span class="red">货架已空</span>',m=!t.skipTutor&&t.day===4&&!q(t,"B0"),f=!t.skipTutor&&t.day===5&&!t.tutDone.gollumOpened;return`
      <div class="pov-stage stage-counter" style="background-image:url('${X.shopStage}')">
        <div class="wall-plaque ${d?"rotten":""}" data-open-overlay="rep">
          <div class="wall-plaque-tag">${l?"☠ 黑道招牌 · 恶名特权":d?"🍅 泼了烂菜 · 风评":"柜台招牌 · 风评"}</div>
          <div class="wall-plaque-val" style="color:${i.color}">${i.name} · ${Math.round(t.rep)}${r<100?`/${r}`:""}</div>
          <div class="dim-note" style="font-size:9.5px">${l?"黑道买手+恐吓已开启":o?`再掉 ${Math.max(1,Math.ceil(t.rep-o.min))} 点降档`:"已跌到底"}</div>
        </div>
        <div class="stage-rent-pill">
          <div>第 ${c.day} 天收租</div>
          <b class="gold">${c.due}G</b>
        </div>
        ${k}
        <div class="stage-nameplate stage-wait-pill">
          ${a>0?`门外候着 <b class="gold">${a}</b> 位待宰客人`:"今日客人都已打发完毕"}
        </div>
      </div>

      <div class="pov-desk">
        ${h}
        ${u}
        ${($=t.darkBounty)!=null&&$.active&&!t.darkBounty.done?'<div class="scout-strip">☠ 暗花生效中：今日只要有客人死在第 2 层及以上，立刻结算 +220G！</div>':""}
        ${b}
        <div class="dim-note" style="text-align:center;margin:8px 0">架上货品：${v}</div>
        <div class="btn-row">
          <button class="btn btn-gold-outline btn-sm ${this.nudgeBook?"pulse":""}" data-open-overlay="codex">图鉴 (${ke(t)})</button>
          <button class="btn btn-gold-outline btn-sm ${m?"pulse":""}" data-open-overlay="upgrade">后屋 (${Xe(t)}/${ot.length})</button>
          ${$t(t)?`<button class="btn btn-gold-outline btn-sm ${f?"pulse":""}" data-open-overlay="gollum">咕噜窝</button>`:""}
        </div>
        <button class="btn ${a===0?"btn-main":"btn-ghost"}" style="margin-top:8px" data-action="askCloseDay">
          ${a>0?`打烊结算（尚余 ${a} 位）`:"打 烊 结 算"}
        </button>
      </div>
    `}renderServe(){const t=this.state,i=this.currentCustomer();if(!i)return"";const n=ce(t,i),o=K[i.trait],r=i.purse-i.spent,a=[...i.bought];this.serveTab==="goods"&&this.pickedUid!==null&&(i.bought=[...a,this.pickedUid]);const{A:s,D:d,BA:l,BD:c}=this.withPreviewFake(this.pickedUid,()=>({A:Ot(t,i),D:ei(t,i),BA:ht(t,i),BD:et(t,i)}));i.bought=a;const u=Ke(t.day,s,d),h=Ke(t.day,l,c),k=this.pickedUid!==null?this.previewFakeLv??V(t,this.pickedUid):0,b=a.some(G=>V(t,G)>0)||k>0,y=ns[i.trait]??[],v=y.length>0&&(t.day+i.oid)%2===0?y[(t.day+i.oid)%y.length]:`「${n?n.impression:o.temperLine}」`;let m="nod",f=this.stageSpecialBubble??v;if(this.serveTab==="goods"&&this.pickedUid!==null){const G=this.withPreviewFake(this.pickedUid,()=>ue(t,i,this.pickedUid));if(G){const j=Y(this.sliderPrice||G.basePrice,G.minPrice,G.maxPrice),g=dt(G,j);m=g.mood,f=g.line}}else!this.stageSpecialBubble&&i.bought.length>0&&(m="happy",f="「家伙挑得不错！还卖不卖别的，还是送我进塔？」");const $=Fi(t,i,this.serveTab==="goods"?this.pickedUid:null),p={weapon:"兵",armor:"甲",item:"符",any:"随"},T=$.map(G=>{const j=G.uid!==null?ne(t,G.uid):void 0,g=this.pickedUid!==null&&G.uid===this.pickedUid,M=G.uid!==null?t.inv[G.uid]:void 0,C=g?this.previewFakeLv??(M==null?void 0:M.fake)??0:(M==null?void 0:M.fake)??0,z=j?`q${j.q}`:"",R=((M==null?void 0:M.bloodStage)??0)>=1?"blood-glow":"",ee=G.dead?"dead":g?"prev":j?"on":"empty",te=M!=null&&M.mod?`<span class="slot-mod-dot">${mt(M.mod)}</span>`:"";return`
          <div class="slot-unit ${ee}" title="${j?x(j.name):G.dead?"不穿护甲":`${p[G.kind]}槽（空）`}">
            <div class="slot-box ${ee} ${z} ${R}">
              <span class="slot-corner">${p[G.kind]}</span>
              ${j?`<div class="slot-item-embed">${it(j,C)}</div>${te}`:Ln(G.kind,G.dead)}
            </div>
            <div class="slot-cap">${G.dead?"作废":j?x(j.name):"空"}</div>
          </div>`}).join("");let L="";this.serveTab==="goods"&&this.pickedUid!==null?L=this.renderInlineGoodsDrawer(i,this.pickedUid):this.serveTab==="intel"&&this.pickedIntel!==null&&(L=this.renderInlineIntelDrawer(i,this.pickedIntel));const Z=this.serveTab==="goods"?this.renderGoodsShelf(i):this.renderIntelShelf(i),B=Ve(i),W=!B&&Vi(t,i)===0?"请改天来（免费）":t.refuseFree>0?"婉拒（免费1次）":"婉拒（风评 −1）";return`
      <div class="pov-stage stage-serve" style="background-image:url('${X.shopStage}')">
        <div class="stage-bubble" id="stageBubble">${x(f)}</div>
        <div id="stageCharWrap">${ki(i.cls,i.trait,m)}</div>
        <div class="stage-nameplate">
          <b>${x(ze(t,i))}</b> · ${i.cls}
          <span class="trait-pill" style="background:${o.bgHex};border:1px solid ${o.edgeHex};margin-left:3px">${i.trait}</span>
        </div>
        <div class="stage-pouch">钱袋 ${r}G</div>
      </div>

      <div class="pov-desk">
        <div class="power-strip">
          <div class="ps-num">实际 攻 <b>${Math.round(s)}</b> · 防 <b>${Math.round(d)}</b></div>
          <div style="text-align:right">
            <div>约打到 <b class="${u.min===0?"red":"gold"}">${u.min===0?"1层难过":`第 ${u.min} 层`}</b></div>
            ${b?`<div class="red" style="font-size:10.5px">他以为：攻${Math.round(l)} 防${Math.round(c)}（${h.min}层）</div>`:'<div class="dim-note" style="font-size:10.5px">不含怪物克制/机制</div>'}
          </div>
        </div>
        ${(()=>{const G=Rs(t,i,this.serveTab==="goods"?this.pickedUid:null);return G.length?`<div class="known-matchup-bar">📖 已探情报：${G.map(j=>`<span class="badge ${j.tone==="dead"?"fake":j.tone==="live"?"q2":"q5"}">${x(j.text)}</span>`).join(" ")}</div>`:""})()}

        <div class="slots-row">${T}</div>

        <div class="tabs">
          <div class="tab ${this.serveTab==="goods"?"on":""}" data-serve-tab="goods">卖 货</div>
          <div class="tab ${this.serveTab==="intel"?"on":""} ${$e(t)?"locked":""}" data-serve-tab="intel">
            卖情报${$e(t)?"（第2天）":""}
          </div>
        </div>

        ${L}
        ${Z}

        <div class="sticky-foot">
          ${Ut(t)&&B&&t.day>t.betPausedUntil&&!t.betAuditPending?t.activeBet&&t.activeBet.customerOid===i.oid?`<div class="bet-remind-bar staked" data-open-overlay="bet">
                     <span>${bt(16)} 已下注「<b>${x(t.activeBet.label)}</b>」· ${t.activeBet.stake}G × ${t.activeBet.odds}</span>
                     <b class="gold">中奖 +${Math.round(t.activeBet.stake*t.activeBet.odds)}G</b>
                   </div>`:(()=>{const G=Ht(t,i,h.min).sort((j,g)=>g.odds-j.odds)[0];return`<div class="bet-remind-bar prompt" data-open-overlay="bet">
                      <span>${bt(16)} <b>别忘押注！</b>暗窗开盘中${G?`（${x(G.label)} 最高 <b>${G.odds}×</b>）`:""}</span>
                      <span class="bet-remind-cta">押一注 ›</span>
                    </div>`})():""}
          <div class="btn-row" style="margin-top:0">
            <button class="btn btn-ghost btn-sm" style="flex:0.65" data-action="serveBack">回柜台</button>
            <button class="btn btn-ghost btn-sm" style="flex:0.85" data-action="refuseCust" ${B?"disabled":""}>${B?"已成交":W}</button>
            ${Ut(t)?`<button class="btn ${t.activeBet&&t.activeBet.customerOid===i.oid?"btn-stamp":"btn-gold-outline"} btn-sm" style="flex:0.82" data-open-overlay="bet">
                     ${bt(15)} ${t.activeBet&&t.activeBet.customerOid===i.oid?`已押 ${t.activeBet.odds}×`:"押一注"}
                   </button>`:""}
            <button class="btn btn-main btn-sm" style="flex:1.25" data-action="sendExped" ${B?"":"disabled"}>
              ${i.bought.length?"送客进塔 ›":i.intel?"空手进塔 ›":"请先成交"}
            </button>
          </div>
        </div>
      </div>
    `}renderGoodsShelf(t){const i=this.state,n=se(i);if(!n.length)return`<div class="card" style="text-align:center;color:var(--mut);padding:18px 10px">货架空了 —— ${$e(i)?"今天只能请他改天再来了。":"可以切去「卖情报」做无本买卖。"}</div>`;const o=we[t.cls];return n.map(r=>{const a=P[r.id],s=Ct(i,t,a),d=!s&&ti(i,t,a),l=Math.max(8,Math.round(Ri(i,a,t.cls,r.uid)*zi(i,a,r.uid,t))),c=this.pickedUid===r.uid,u=V(i,r.uid),h=vs(i,a),k=!!i.gollum.gear.g_horn&&!i.gollum.loudUsedToday&&i.gollum.freeBoostUid!==r.uid,b=i.gollum.freeBoostUid===r.uid,y=r.bloodStage===2?`<span class="badge blood2">☠ 传世凶器×${r.kills}</span>`:r.bloodStage===1?`<span class="badge blood1">🩸 沾血×${r.kills}</span>`:"",v=r.mod?`<span class="badge mod-pill">${mt(r.mod)}${rt[r.mod].name}</span>`:"",m=h?`<span class="badge ${h.tone==="dead"?"fake":"q2"}">${h.text}</span>`:"",f=r.origin==="recovered"?`<span class="badge recycled">沾灰回收${(r.recycledCount??1)>1?` ×${r.recycledCount}`:""}</span>`:r.boughtDay===i.day?'<span class="badge fresh">刚进新货</span>':"",$=a.kind==="weapon"?a.cls.map(p=>`${p}×${(o.fit[p]??1).toFixed(1)}`).join(" "):a.kind==="armor"?`护甲×${(a.perk==="mage_robe"&&t.cls==="法师"?1.4:o.fit.甲).toFixed(1)}`:a.desc;return`
          <div class="item-row ${c?"on":""} ${s||d?"":"dis"}" data-pick-uid="${r.uid}">
            <div class="ic-box q${a.q}">${it(a,u)}</div>
            <div class="item-mid">
              <div class="item-name">
                ${x(a.name)}
                ${y}
                ${v}
                ${m}
                ${f}
                ${u?`<span class="badge fake">${Pe[u].name}</span>`:""}
                ${b?'<span class="badge q5">喇叭+25%</span>':""}
                <span class="dim-note" style="font-size:11px">耐久 ${r.dur}</span>
              </div>
              <div class="item-meta">${x($)}${r.bonusAtk?` · 血铸攻+${r.bonusAtk}`:""}</div>
            </div>
            <div class="item-price" style="display:flex;flex-direction:column;align-items:flex-end;gap:3px">
              <div>${s?`约 ${l}G`:d?`<span class="gold" style="font-size:11px">以旧换新<br>${l}G</span>`:`<span class="red" style="font-size:11px">${zo(t,a)}</span>`}</div>
              ${k&&(s||d)?`<button class="reserve-mini" data-use-horn="${r.uid}">📣喊+25%</button>`:""}
            </div>
          </div>`}).join("")}renderInlineGoodsDrawer(t,i){const n=this.state,o=ne(n,i);if(!o)return"";const r=V(n,i),a=this.previewFakeLv??r,s=this.withPreviewFake(i,()=>ue(n,t,i));if(!s)return"";this.sliderPrice=Y(this.sliderPrice||s.basePrice,s.minPrice,s.maxPrice);const d=dt(s,this.sliderPrice),l=a>0&&a!==r,c=l?ft(n,a):{total:0},u=l&&n.cash<c.total;let h="";if(!Ci(n)&&o.kind!=="item"){const B=Gi(n),F=Math.abs(I.fakeCaught);h=`
        <div class="dim-note" style="margin-bottom:3px">暗格造假试贴（账面暴涨 · 进塔卷刃 · <b>切换预览不扣费</b>）：</div>
        <div class="craft-row">
          ${Pe.map(W=>{const G=ft(n,W.lv),j=r===W.lv&&W.lv>0,g=W.lv?j?" (已贴)":` (${G.total}G)`:"";return`<span class="craft-chip ${a===W.lv?"on":""}" data-craft="${i}:${W.lv}">
              ${W.name}${W.lv?` ×${W.bookMul}`:""}${g}
            </span>`}).join("")}
        </div>
        ${a>0?`<div class="risk-strip">⚠ 赝品代价：成交 <b>风评 −${B}</b>（当场识破 <b>风评 −${F}</b>）且留永久污点${l?` · 成交时扣除工艺费 <b>${c.total}G</b>${u?"（金币不足）":""}`:""}</div>`:""}`}const k=ce(n,t),y=(q(n,"A2")||!!this.meta.perks.memoryPrice)&&k?k.lastPaidByGoods[o.id]:void 0,v=s.basePrice>0?this.sliderPrice/s.basePrice:1,m=Y(Math.round((v-1)*26),-16,18),f=d.zone==="angry"||d.zone==="insulted"||d.zone==="walkout"||d.zone==="skint",$=s.skint||u,p=n.inv[i],T=vt.some(B=>wt(n,B.id)),L=o.kind!=="item"&&T?`<div class="dim-note" style="margin:5px 0 3px">后屋黑心魔改（立即施工，附带阴损特效）：</div>
           <div class="craft-row">
             ${vt.map(B=>{const F=wt(n,B.id),W=(p==null?void 0:p.mod)===B.id;return`<span class="craft-chip ${W?"on":""} ${F?"":"locked"}" data-apply-mod="${i}:${B.id}" title="${x(F?B.desc:B.reqText)}">
                 ${mt(B.id)}${B.name}${W?" ✓":F?` (${B.cost}G)`:" 🔒"}
               </span>`}).join("")}
           </div>`:"",Z=_t(n,"loan_street")&&s.skint&&o.kind==="weapon"&&!t.loanDeal;return`
      <div class="price-drawer">
        ${h}
        ${L}
        <div class="pd-top">
          <div style="display:flex;align-items:center;gap:10px">
            ${a>=2?xn(o,a):`<div id="brassScaleWrap">${bi(m,f)}</div>`}
            <div>
              <span class="dim-note">黄铜天平 · ${x(o.name)}</span>
              <div class="pd-price" id="pdPriceNum">${this.sliderPrice}G</div>
            </div>
          </div>
          <span class="pd-band ${d.zone}" id="pdBand">${d.bandLabel}</span>
        </div>
        <input class="pd-range" id="pdSlider" type="range" min="${s.minPrice}" max="${s.maxPrice}" value="${this.sliderPrice}" ${s.skint?"disabled":""} />
        <div class="pd-scale">
          <span>底 ${s.minPrice}G</span>
          <span>建议 ${s.basePrice}G</span>
          <span>钱袋余 ${s.purseLeft}G</span>
        </div>
        <div class="btn-row" style="margin-top:0;margin-bottom:8px">
          <button class="btn btn-ghost btn-sm" data-quick-k="0.8">友情</button>
          <button class="btn btn-ghost btn-sm" data-quick-k="1.0">建议</button>
          <button class="btn btn-ghost btn-sm" data-quick-k="1.35">高价</button>
          ${y?`<button class="btn btn-gold-outline btn-sm" data-quick-abs="${y}">记忆 ${y}G</button>`:""}
        </div>
        <div class="btn-row" style="margin-top:0">
          <button class="btn btn-ghost btn-sm" style="flex:0.55" data-action="unpick">收起</button>
          ${Z?'<button class="btn btn-stamp btn-sm" style="flex:1.45" data-action="offerLoan">签高利贷欠条赊给他进塔！</button>':`<button class="btn btn-stamp btn-sm" style="flex:1.45" data-action="dealGoods" ${$?"disabled":""}>
                  ${s.skint?"他钱袋不够":u?`缺工艺费 ${c.total}G`:`盖章成交 · ${this.sliderPrice}G${l?`（含工费−${c.total}G）`:"（概不退换）"}`}
                </button>`}
        </div>
      </div>
    `}renderIntelShelf(t){var r;const i=this.state;if(K[t.trait].noIntel)return ye(i,`${t.trait}:buy`),ye(i,`${t.trait}:iprice`),'<div class="card" style="text-align:center;color:var(--mut);padding:20px">「老子不需要别人教怎么打怪。」<br><span class="dim-note">他连纸条都没瞄一眼。</span></div>';if(t.intel)return'<div class="card" style="text-align:center;color:var(--mut);padding:18px">他已经买走了一条消息 —— 一个人只信一条。<br><span class="dim-note">现在可以直接点底部「送客出征」。</span></div>';const o=[];for(let a=1;a<=10;a++){const s=oe[a-1];if(i.volumes[a]){if(i.volFake[a])continue;const l=Oi(i,a),c=((r=this.pickedIntel)==null?void 0:r.isVol)&&this.pickedIntel.floor===a,u=i.hotIntelFloor===a?'<span class="badge fake">今日热销×1.4</span>':"";o.push(`
          <div class="item-row ${c?"on":""}" data-pick-intel="v:${a}:-1">
            <div class="ic-box q5">${kt(a)}</div>
            <div class="item-mid">
              <div class="item-name"><span class="badge q5">整册</span>《${s.name}攻略》${u}</div>
              <div class="item-meta">三条合一 · ${i.volBlab[a]?"已被贪婪传开（六折）":"一次讲透弱点/抗性/机制"}</div>
            </div>
            <div class="item-price">${l}G</div>
          </div>`);continue}const d=i.codex[a];if(d)for(let l=0;l<3;l++){if(!d[l])continue;const c=`${a}-${l}`;if(!!i.intelFake[c])continue;const h=i.intelSold[c]??0,k=qi(i,a,l,t.trait),b=!!(this.pickedIntel&&!this.pickedIntel.isVol&&this.pickedIntel.floor===a&&this.pickedIntel.idx===l),y=i.hotIntelFloor===a?'<span class="badge fake">热销×1.4</span>':"";o.push(`
          <div class="item-row ${b?"on":""}" data-pick-intel="s:${a}:${l}">
            <div class="ic-box q3">${kt(a)}</div>
            <div class="item-mid">
              <div class="item-name">${s.name} · ${s.intel[l].tag} ${y}</div>
              <div class="item-meta">${x(s.intel[l].short)}${h?` · 已卖 ${h} 次`:""}${i.intelBlab[c]?" · 六折外传":""}</div>
            </div>
            <div class="item-price">${k}G</div>
          </div>`)}}return o.length?o.join(""):'<div class="card" style="text-align:center;color:var(--mut);padding:20px">手里还没有能卖的干净情报。<br><span class="dim-note">让客人死在塔里，尸体自然会带回消息。</span></div>'}renderInlineIntelDrawer(t,i){const n=this.state,o=K[t.trait],r=oe[i.floor-1],a=ii(n,t,i.floor,i.idx,i.isVol,this.fakeIntelToggle);o.noRip&&this.intelTierIdx===2&&(this.intelTierIdx=1);const s=i.isVol?"「把三样全说成反话 —— 骗他往最致命的坑里跳。」":r.intel[i.idx].fakeText,d=Rt.map((c,u)=>{const h=a.skint||!!o.noRip&&u===2,k=Y(Math.round(a.basePrice*c.k),a.minPrice,a.maxPrice),b=dt(a,k);return`
        <div class="tier-card ${this.intelTierIdx===u?"on":""} ${h?"off":""}" data-intel-tier="${u}">
          <div style="font-weight:700">${c.name}</div>
          <div class="gold" style="font-size:15px;font-weight:800;margin:2px 0">${k}G</div>
          <div class="dim-note">${h?o.noRip&&u===2?"他拒接":"钱不够":b.bandLabel}</div>
        </div>`}).join(""),l=Y(Math.round(a.basePrice*Rt[this.intelTierIdx].k),a.minPrice,a.maxPrice);return`
      <div class="price-drawer">
        <div class="rb-top" style="margin-bottom:6px">
          <b>${i.isVol?`《${r.name}攻略》整册`:`${r.name} · ${r.intel[i.idx].tag}`}</b>
          <label style="font-size:12px;color:${this.fakeIntelToggle?"var(--red)":"var(--mut)"};cursor:pointer">
            <input type="checkbox" id="chkFakeIntel" ${this.fakeIntelToggle?"checked":""} /> 改成反话（假情报）
          </label>
        </div>
        ${this.fakeIntelToggle?`<div class="pd-react" style="border-left-color:var(--red)">${x(s)}</div>
               <div class="dim-note" style="color:var(--red);margin-bottom:4px">☠ 后果预判：他会高估自己硬冲深层，<b>极易阵亡送回装备与掉落！</b></div>
               <div class="risk-strip">⚠ 假情报代价：成交 <b>风评 −${i.isVol?$i:Math.abs(I.intelFake)}</b>（精明识破 <b>−${Math.abs(Ft)}</b> / 谨慎尸身翻出 <b>−${Math.abs(Si)}</b>）且该条作废留污点</div>`:`<div class="dim-note" style="margin-bottom:4px;color:#9cd4a6">✦ 后果预判：他会见好就收<b>易生还带走装备</b>（风评 +${i.isVol?I.volTrue:I.intelTrue}，适合养常客/赚稳妥情报费）</div>`}
        <div class="tier-grid">${d}</div>
        <div class="btn-row" style="margin-top:4px">
          <button class="btn btn-ghost btn-sm" style="flex:0.6" data-action="unpick">收起</button>
          <button class="btn btn-main btn-sm" style="flex:1.4" data-action="dealIntel" ${a.skint?"disabled":""}>
            ${a.skint?"他钱袋不够":`卖出消息（${l}G）`}
          </button>
        </div>
      </div>
    `}renderExped(){const t=this.expedOut,i=this.expedCust;if(!t||!i)return"";const n=ce(this.state,i),o=K[i.trait],r=ze(this.state,i),a=this.expedStepShown>=t.steps.length,s={kill:"瞬 杀",pass:"通 过",win:"险 胜",grit:"苦 战",sneak:"潜 行",die:"阵 亡",flee:"逃 跑",escape:"卷轴逃生"},d=()=>t.repChanges.length?`<div class="rep-pill-list">${t.repChanges.map(h=>`<div class="rep-pill ${h.v>=0?"up":"down"}"><b>风评 ${h.v>=0?"+":"−"}${Math.abs(h.v)}</b> · ${x(h.reason)}</div>`).join("")}</div>`:"",c=t.steps.slice(0,this.expedStepShown).map(h=>`
          <div class="trail-node ${h.res}">
            <div class="trail-axis">
              <div class="trail-floor">${h.floor}F</div>
              <div class="trail-line"></div>
            </div>
            <div class="trail-entry">
              <div class="trail-head">
                <div class="trail-mon-ico">${kt(h.floor)}</div>
                <div style="flex:1;min-width:0">
                  <div class="trail-mon-name">${h.monsterName}</div>
                  <div class="trail-stats">攻 ${h.A} / 敌威 ${h.T} · 防 ${h.D} / 敌伤 ${h.K}</div>
                </div>
                <span class="trail-stamp ${h.res}">${s[h.res]}</span>
              </div>
              ${h.notes.length?`<div class="trail-notes">${h.notes.map(x).join("<br>")}</div>`:""}
            </div>
          </div>`).join("");let u="";if(a){if(!t.alive)u=`
          <div class="exped-receipt dead">
            <div class="receipt-seal">后门回执 · 阵亡第 ${t.deadFloor} 层</div>
            <div class="woodcut-frame" style="margin:8px 0">
              <img class="gollum-art-img" style="margin:0;border:none" src="${X.gollumDrag}" alt="小咕噜后门拖尸回收" />
            </div>
            <div class="receipt-headline dead">黑店血赚！掉落 +${t.dropGold}G · 回收 ${t.recoveredUids.length} 件${t.destroyedUids.length?`（碎 ${t.destroyedUids.length} 件）`:""}</div>
            <div class="receipt-report">${x(t.gollumReport)}</div>
            <div class="receipt-flavor">${x(t.flavorLine)}</div>
            ${t.sharpRevealedName?`<div class="receipt-dogtag">
                     ${lt.精明.line.replace(/\{name\}/g,x(t.sharpRevealedName))}
                   </div>`:""}
            ${t.gainedIntelFloor?`<div class="receipt-intel">
                     <div>✦ 从兜里摸出残页：第 ${t.gainedIntelFloor} 层【${oe[t.gainedIntelFloor-1].name}】情报！</div>
                     <button class="btn btn-ink-outline btn-sm pulse" style="margin-top:6px" data-open-monster-codex>翻开图鉴看看他怎么死的 ›</button>
                   </div>`:t.overflowGold?`<div class="receipt-bonus">📜 该层情报已满，遗书卖给说书人赚 <b>+${t.overflowGold}G</b>${t.scrapSynthFloor?` · 三份残页自动拼出第 ${t.scrapSynthFloor} 层新情报！`:`（残页 ${this.state.intelScrap}/3）`}</div>`:""}
            ${t.weaponAwakened?`<div class="receipt-intel" style="border-color:var(--red)">
                     <div>☠ <b>${t.weaponAwakened.stage===2?"传世凶器觉醒！":"凶器沾血觉醒！"}</b>【${x(t.weaponAwakened.name)}】已克死 ${t.weaponAwakened.kills} 任主人，身价暴涨！</div>
                   </div>`:""}
            ${t.bountyPaid?`<div class="receipt-bonus">☠ 暗花黑单兑现：后门塞进 <b>+${t.bountyPaid}G</b> 买命赏金！</div>`:""}
            ${t.loanSettled?`<div class="receipt-bonus">📜 高利贷结算：<b>${x(t.loanSettled.note)}</b></div>`:""}
            ${t.betResult?`<div class="receipt-bonus" style="border-color:${t.betResult.won?"var(--gold)":"var(--red)"}">🎲 ${x(t.betResult.desc)}</div>`:""}
            ${t.clueFound?`<div class="receipt-bonus">✦ 意外截获商会密约：【${x(t.clueFound)}】！</div>`:""}
            ${d()}
          </div>`;else{const h=t.champWin?"深渊之心已破 —— 真结局达成！":t.escaped?"撕开传送卷轴脱身":t.fled?"他脚底抹油逃回来了":"糟了 —— 他居然活着走出了高塔！";u=`
          <div class="exped-receipt ${t.champWin?"champ":"alive-sting"}">
            <div class="receipt-seal">${t.champWin?"深渊捷报":"后门回执 · 空手而归"}</div>
            ${t.champWin?"":`<div class="woodcut-frame" style="margin:8px 0">
                     <img class="gollum-art-img" style="margin:0;border:none" src="${X.gollumEmpty}" alt="小咕噜空手而归" />
                   </div>`}
            <div class="receipt-headline ${t.champWin?"champ":"dead"}">${h}</div>
            <div class="receipt-report">${x(t.gollumReport)}</div>
            <div class="receipt-flavor">${x(t.flavorLine)}</div>
            ${t.causeGuess?`<div class="receipt-cause">${x(t.causeGuess)}</div>`:""}
            ${t.tipGold?`<div class="receipt-bonus">✦ 精明按图索骥分红 <b>+${t.tipGold}G</b>（下位客人钱袋 +10%）</div>`:""}
            ${t.thiefIntelFloor?`<div class="receipt-bonus">✦ 盗贼顺手摸回了第 ${t.thiefIntelFloor} 层情报！</div>`:""}
            ${t.informantIntelFloor?`<div class="receipt-bonus">✦ 线人网传回第 ${t.informantIntelFloor} 层情报！</div>`:""}
            ${t.loanSettled?`<div class="receipt-bonus">📜 高利贷收回：<b>${x(t.loanSettled.note)}</b></div>`:""}
            ${t.betResult?`<div class="receipt-bonus" style="border-color:${t.betResult.won?"var(--gold)":"var(--red)"}">🎲 ${x(t.betResult.desc)}</div>`:""}
            ${t.clueFound?`<div class="receipt-bonus">✦ 获得商会密约：【${x(t.clueFound)}】！</div>`:""}
            ${d()}
          </div>`}t.consumedItemNames.length&&(u+=`<div class="ink-sub" style="text-align:center;margin-top:6px">一次性耗材已用尽：${t.consumedItemNames.join("、")}</div>`)}return`
      <div class="exped-scroll">
        <div class="book-ribbon"></div>
        <div class="exped-header">
          ${Ee(i.cls,i.trait,50)}
          <div style="flex:1;min-width:0">
            <div class="wax-badge">${t.champFinal?"深渊决战手记":"锁妖塔战地手记"}</div>
            <div class="exped-guest-name">
              ${x(r)} <span class="ink-sub">${i.cls}</span>
              <span class="trait-pill" style="background:${o.bgHex};border:1px solid ${o.edgeHex}">${i.trait}</span>
            </div>
            <div class="ink-sub">目标 <b>第 ${t.target} 层</b> / 开放 ${t.openFloors} 层</div>
          </div>
        </div>
        ${n?`<div class="exped-quote">“${x(n.impression)}”</div>`:""}

        <div class="tower-trail">
          ${c||'<div class="ink-sub" style="text-align:center;padding:18px 0">正推开塔门踏入第一层……</div>'}
        </div>

        ${u}
      </div>

      <div class="sticky-foot">
        ${a?'<button class="btn btn-stamp" data-action="expedDone">合上战报 · 收拾柜台</button>':`<div class="btn-row" style="margin-top:0">
                 <button class="btn btn-ghost btn-sm" data-action="expedSpeed">加速 ${this.expedSpeed}×</button>
                 <button class="btn btn-gold-outline btn-sm" data-action="expedSkip">跳过动画 ›</button>
               </div>`}
      </div>
    `}startExpedAnimation(){this.expedTimer&&window.clearTimeout(this.expedTimer);const t=this.expedOut;if(!t)return;if(this.expedStepShown>=t.steps.length){this.fireExpedFinaleClimax(t);return}const i=Math.round(520/this.expedSpeed);this.expedTimer=window.setTimeout(()=>{this.expedStepShown++;const n=t.steps[this.expedStepShown-1];(n==null?void 0:n.res)==="die"||(n==null?void 0:n.res)==="flee"?w.fail():w.clash(),this.render(),this.startExpedAnimation()},i)}renderDayEnd(){const t=this.state;let i=0;const n=t.ledger.map(l=>(i+=l.v,`<div class="lg-row"><span>${x(l.t)}${l.note?` <span class="dim-note">(${x(l.note)})</span>`:""}</span><b class="${l.v>=0?"grn":"red"}">${l.v>=0?"+":"−"}${Math.abs(Math.round(l.v))}G</b></div>`)).join(""),o=t.repLog.map(l=>`<div class="lg-row"><span>${x(l.t)}</span><b class="${l.v>=0?"grn":"red"}">${l.v>=0?"+":""}${l.v}</b></div>`).join(""),r=se(t),a=sn(t),s=qt(t),d=r.filter(l=>(l.bloodStage??0)>=2);return`
      <div class="daybook-sheet ${this.dayBookAnimPending?"unfolding":""}" id="dayBookSheet">
        <div class="book-ribbon"></div>
        <div class="wax-badge" style="margin-bottom:6px">日 终 账 簿 · 第 ${t.day} 天</div>
        <div class="pg-title ink-title" style="text-align:left;font-size:18px;letter-spacing:2px;margin:2px 0">吹灯算账</div>
        <div class="ink-sub" style="margin-bottom:10px">下次收租：第 ${s.day} 天 · 应交 <b>${s.due}G</b></div>
        <div class="parchment-box">
          ${n||'<div class="dim-note" style="text-align:center;padding:8px">今天一笔生意没开张。</div>'}
          <div class="lg-row total"><span>当日净收支</span><b class="${i>=0?"grn":"red"}">${i>=0?"+":"−"}${Math.abs(Math.round(i))}G</b></div>
          <div class="lg-row"><span>手头现金</span><b class="gold">${Math.round(t.cash)}G</b></div>
          <div class="lg-row"><span>图鉴 / 后屋 / 库存</span><b>${ke(t)}条 · ${Xe(t)}项 · ${r.length}件</b></div>
          ${t.betProfitTotal>0?`<div class="lg-row"><span>本季盘口净赚</span><b class="gold">+${Math.round(t.betProfitTotal)}G</b></div>`:""}
          ${t.debt>0?`<div class="lg-row"><span class="red">滚利欠租</span><b class="red">${t.debt}G</b></div>`:""}
        </div>
        ${this.gollumDayLogs.length?`<div class="parchment-box"><div class="rb-top" style="margin-bottom:4px"><span class="gold">🐾 灰爪与金牙晚间汇报</span></div>${this.gollumDayLogs.map(l=>`<div class="dim-note" style="padding:2px 0">• ${x(l)}</div>`).join("")}</div>`:""}
        ${d.length?`<div class="parchment-box" style="border-color:var(--red)">
                 <div class="rb-top" style="margin-bottom:5px"><b class="red">☠ 传世凶器可上墙供奉！</b><span class="dim-note">全客钱袋+8% · 赔率+15%</span></div>
                 ${d.map(l=>{const c=P[l.id];return`<button class="btn btn-stamp btn-sm" style="margin-top:4px" data-enshrine-uid="${l.uid}">供奉《嗜血·${x(c.name)}》（克死 ${l.kills} 人）入镇店博物馆</button>`}).join("")}
               </div>`:""}
        ${o?`<div class="parchment-box"><div class="rb-top" style="margin-bottom:4px"><span class="gold">今日风评流水</span><span>当前 ${Math.round(t.rep)}</span></div>${o}</div>`:""}
        <div class="btn-row">
          <button class="btn btn-ink-outline btn-sm" data-open-overlay="upgrade">后屋 (${Xe(t)}/${ot.length})</button>
          ${$t(t)?'<button class="btn btn-ink-outline btn-sm" data-open-overlay="gollum">咕噜窝</button>':""}
          <button class="btn btn-ink-ghost btn-sm" data-action="pawnStock" ${r.length?"":"disabled"}>
            ${r.length?`${Math.round(St(t)*100)/10}折出货 (+${a}G)`:"无货可当"}
          </button>
        </div>
        <button class="btn btn-stamp" style="margin-top:10px" data-action="nextDay">
          ${t.day===30?"合上账本 · 结算终期房租":"合上账本 · 吹灯歇息"}
        </button>
      </div>
    `}renderRent(){const t=this.state,i=Math.round((Ie[t.day]??0)*gt(t)),n=i+t.debt,o=Math.ceil(t.day/5),r=t.cash>=n,a=t.debtTimes<Je(t);return this.rentChoice==="pay"&&!r&&(this.rentChoice=a?"owe":"seize"),this.rentChoice==="owe"&&!a&&(this.rentChoice="seize"),`
      <div class="woodcut-frame" style="margin-bottom:10px">
        <img class="rent-art-img" src="${X.rentHand}" alt="收租官拍桌催租" />
      </div>
      <div class="pg-title">收 租 官 上 门</div>
      <div class="pg-sub">第 ${o} / 6 期 · 赛季第 ${t.day} / 30 天</div>
      <div class="card parchment-inline">
        <p style="margin-top:0">「这五天的铺租，<b class="gold">${i}G</b>。」铁戒重重砸在柜台上，油灯一晃。</p>
        ${t.debt>0?`<p class="red">连同前期滚利欠租 ${t.debt}G，合计应交 <b>${n}G</b>。</p>`:""}
        <div class="lg-row"><span>本期应交</span><b class="red">${n}G</b></div>
        <div class="lg-row"><span>手头金币</span><b class="gold">${Math.round(t.cash)}G</b></div>
        <div class="lg-row"><span>全季宽限已用</span><b>${t.debtTimes} / ${Je(t)} 次</b></div>
      </div>

      <div class="card ${this.rentChoice==="pay"?"highlight":""}" style="${r?"cursor:pointer":"opacity:.4"}" data-rent-pick="pay">
        <b>交清（余 ${Math.round(t.cash-n)}G）</b>
        <div class="dim-note">${r?"银货两讫，他收了钱便走。":`还差 ${n-Math.round(t.cash)}G。`}</div>
      </div>

      <div class="card ${this.rentChoice==="owe"?"highlight":""}" style="${a?"cursor:pointer":"opacity:.4"}" data-rent-pick="owe">
        <b>求他宽限（滚利两成 → ${Math.round(n*1.2)}G，风评 −3）</b>
        <div class="dim-note">${a?`全季累计限 ${Je(t)} 次，永不重置。`:"宽限次数已用尽，他不再听你求情。"}</div>
      </div>

      <div class="card ${this.rentChoice==="seize"?"highlight":""}" style="cursor:pointer" data-rent-pick="seize">
        <b class="red">交不出来，任由查封</b>
        <div class="dim-note">铁锁挂上门环，本季就此结束。</div>
      </div>

      <button class="btn btn-stamp" data-action="confirmRent">盖 印 落 实</button>
    `}renderEnding(){var d;const t=this.state,i=tt(t,t.ending==="bust",this.meta),n=t.champ?st(t,t.champ.rid):void 0,o=n?nt(n):"",r=((d=Te.find(l=>l.id===t.originStyle))==null?void 0:d.name)??"经典黑店",a=xt(t,this.meta),s=ui(t,i.id,i.codexTotal);return`
      <div class="pg-title">终 局 · 第 ${t.season} 季</div>
      <div class="report-card-sheet">
        <div class="rc-grade-seal">${s.grade}</div>
        <div class="rc-tag">黑 店 结 业 密 账 成 绩 单</div>
        <div class="rc-ending">${i.def.name}</div>
        <div class="rc-title">掌柜称号：<b>「${x(s.proprietorTitle)}」</b></div>
        <div class="rc-roast">“${x(s.roastLine)}”</div>
        ${i.id==="champion"?`<div class="dim-note" style="margin-bottom:8px;color:#5c3d1e">踏穿深渊之人：<b>${x(o)}</b>${o==="陌生的"?" —— 你到最后也不知道他叫什么。":""}</div>`:""}
        <div class="rc-grid">
          <div class="rc-cell"><span>送客 / 坑死</span><b class="red">${s.sent} 送 / ${s.killed} 死</b><em>回收率 ${s.killRatePct}%</em></div>
          <div class="rc-cell"><span>终局现金</span><b class="gold">${Math.round(t.cash)}G</b><em>风评 ${Math.round(t.rep)} · 卖假 ${s.fakesSold} 次</em></div>
          <div class="rc-cell"><span>单笔最高宰客</span><b>${s.maxSingleDeal}G</b><em>黄铜天平巅峰价</em></div>
          <div class="rc-cell"><span>地下盘口净利</span><b class="gold">+${Math.round(t.betProfitTotal)}G</b><em>单注最高 ${s.maxSingleBetWin}G</em></div>
        </div>
        ${s.mostLethalWeapon?`<div class="rc-weapon">☠ 头号索命凶器：<b>【${x(s.mostLethalWeapon.name)}】</b>（克死 ${s.mostLethalWeapon.kills} 任主人：${x(s.mostLethalWeapon.victims.join("、")||"无名氏")}）</div>`:""}
        <div class="rc-foot-rows">
          <div class="lg-row"><span>流派 / 图鉴 / 后屋</span><b>${x(r)} · ${i.codexTotal}/30 · ${i.upTotal}项</b></div>
          <div class="lg-row"><span>商会密约 / 跨季传承</span><b class="gold">${a}/4 块 · +${i.legacyEarned} 传承点</b></div>
        </div>
      </div>
      <div class="btn-row" style="margin-top:8px">
        <button class="btn btn-gold-outline btn-sm" data-action="openShareCard">📜 生成成绩单分享长图</button>
      </div>
      <button class="btn btn-main" style="margin-top:8px" data-action="restartSeason">归档本季 · 开启下一季</button>
    `}renderOverlay(){const t=this.state;if(!this.overlay)return"";if(this.overlay==="rules")return Tn();if(this.overlay==="rep")return Cn(t);if(this.overlay==="journal")return _n(t,this.meta);if(this.overlay==="codex")return Bn(t,this.meta,this.codexTab);if(this.overlay==="upgrade")return Dn(t,this.meta);if(this.overlay==="gollum")return Gn(t);if(this.overlay==="bet"){const i=this.currentCustomer();if(!i)return"";const n=Ke(t.day,ht(t,i),et(t,i)),o=Wt(t);return o.includes(this.betStake)||(this.betStake=o[0]),An(t,i,n.min,this.betOptIdx,this.betStake)}if(this.overlay==="encounter")return Pn(t);if(this.overlay==="shareCard"&&this.shareCardDataUrl)return`
        <div class="modal-card parchment-book" style="max-width:356px">
          <div class="book-ribbon"></div>
          <div class="modal-tag">黑 心 成 绩 单 长 图</div>
          <div class="dim-note" style="font-size:11px;margin-bottom:8px">手机端可直接<b>长按下方图片</b>保存到相册，发给朋友晒一晒你的黑店战绩！</div>
          <div class="modal-body" style="text-align:center">
            <img src="${this.shareCardDataUrl}" alt="黑店结业成绩单" style="width:100%;border:2px solid #593e20;box-shadow:0 4px 14px rgba(0,0,0,.35);display:block" />
          </div>
          <div class="btn-row">
            <a class="btn btn-gold-outline btn-sm" href="${this.shareCardDataUrl}" download="黑店_第${t.season}季成绩单.png" style="text-decoration:none;text-align:center">保存 PNG</a>
            <button class="btn btn-main btn-sm" data-close-overlay>关闭</button>
          </div>
        </div>`;if(this.overlay==="legacy")return En(this.meta);if(this.overlay==="guestCard"&&this.guestCardTargetIdx!==null){const i=t.customers[this.guestCardTargetIdx];if(!i)return"";const n=ce(t,i),o=K[i.trait],r=ze(t,i),a=i.trait==="自负"&&(n!=null&&n.known)?lt.自负.line.replace(/\{name\}/g,x(n.name)):"";return`
        <div class="modal-card parchment-book">
          <div class="book-ribbon"></div>
          <div class="modal-tag">推 门 进 来 的 人</div>
          <div style="display:flex;align-items:center;gap:12px;margin-bottom:10px">
            ${Ee(i.cls,i.trait,58)}
            <div>
              <div style="font-size:20px;font-weight:700;color:var(--gold)">${x(r)}</div>
              <div class="dim-note">${i.cls} · <span class="trait-pill" style="background:${o.bgHex};border:1px solid ${o.edgeHex}">${i.trait}</span> · 钱袋 ${i.purse}G</div>
            </div>
          </div>
          <div class="modal-body">
            ${n!=null&&n.known?"":'<p class="dim-note" style="margin-top:0">他还没报上名。名录先记作「陌生的」—— 但他一样是个活生生的人。</p>'}
            <div class="imp-quote">“${x((n==null?void 0:n.impression)??"")}”</div>
            ${a?`<div class="pd-react" style="border-left-color:var(--red)">${a}</div>`:""}
            ${i.returning?'<div class="gold" style="font-size:12px">他身上还穿着上回从你这儿买走的旧货 —— 这条漏网之鱼还能再榨一次。</div>':""}
            ${i.champ?'<div class="gold" style="font-size:12px;margin-top:4px">册子上封存的五连胜常客归来 —— 开门做生意，照样再卖他一笔！</div>':""}
          </div>
          <div class="btn-row"><button class="btn btn-main" data-action="enterServe">请 他 进 来 ›</button></div>
        </div>`}if(this.overlay==="salvage"&&this.salvageCtx){const i=this.currentCustomer();if(!i)return"";const n={贪婪:"「再便宜点？我真心想要这玩意儿。」",自负:"「……你是不是看不起老子？」",精明:"「这价不对劲，我得凑近验验货。」",谨慎:"「算了，我再去别处转转。」他已经走到门边。"},o=i.salvageLeft>0,r=!this.salvageCtx.isIntel&&Zi(t);return`
        <div class="modal-card parchment-book">
          <div class="modal-tag">谈 崩 了</div>
          <div class="modal-title">他 要 走 了</div>
          <div class="modal-body">
            <div class="imp-quote">${n[i.trait]}</div>
            <div class="btn-row" style="flex-direction:column">
              ${r?`<button class="btn btn-stamp" data-salvage="intimidate">☠【黑道拍桌恐吓】按 ${this.salvageCtx.price}G 强卖（今日免费 1 次）</button>`:""}
              ${o?`<button class="btn btn-gold-outline" data-salvage="yield">让步降回公道价（剩余 ${i.salvageLeft} 次）</button>`:""}
              ${this.salvageCtx.isIntel?"":`<button class="btn btn-main" data-salvage="retry">端茶留客（花 ${Qe}G 维持 ${this.salvageCtx.price}G 再谈）</button>`}
              <button class="btn btn-ghost" data-salvage="letgo">放他走</button>
            </div>
          </div>
        </div>`}if(this.overlay==="caught"&&this.caughtInfo)return`
        <div class="modal-card parchment-book" style="border-left-color:var(--red)">
          <div class="modal-tag" style="color:var(--red)">当 场 穿 帮</div>
          <div class="modal-title">${x(this.caughtInfo.title)}</div>
          <div class="modal-body">
            <div class="imp-quote" style="border-color:var(--red)">${x(this.caughtInfo.quote)}</div>
            <div class="lg-row"><span>当场退货</span><b class="red">一文钱没收到</b></div>
            <div class="lg-row"><span>店铺风评</span><b class="red">−${this.caughtInfo.repLoss}</b></div>
            <div class="lg-row"><span>黑名单</span><b>${this.caughtInfo.banDays} 天不上门</b></div>
          </div>
          <div class="btn-row"><button class="btn btn-main" data-close-overlay>知道了</button></div>
        </div>`;if(this.overlay==="buyback"&&this.pendingBuyback){const i=this.pendingBuyback;return`
        <div class="modal-card parchment-book">
          <div class="modal-tag">以 旧 换 新 · 精 明</div>
          <div class="modal-title">半价回购旧货？</div>
          <div class="modal-body">
            <p>「这件【${x(i.goodsName)}】我还护着呢，按当初半价 <b class="gold">${i.price}G</b>，你收不收？」</p>
            <div class="lg-row"><span>回购花费</span><b class="red">−${i.price}G</b></div>
            <div class="lg-row"><span>收回耐久</span><b>${i.durAfter>0?`${i.durAfter} 点`:"归零碎裂"}</b></div>
          </div>
          <div class="btn-row">
            <button class="btn btn-ghost" data-buyback="no">不要（装备消失）</button>
            <button class="btn btn-main" data-buyback="yes" ${t.cash>=i.price?"":"disabled"}>掏钱收回</button>
          </div>
        </div>`}return this.overlay==="confirmClose"?`
        <div class="modal-card parchment-book">
          <div class="modal-tag">提 前 打 烊</div>
          <div class="modal-title">还有 ${t.customers.filter(n=>!n.done).length} 位客人没招待</div>
          <div class="modal-body">
            现在关门的话，门外候着的客人会空手离去，每位扣除 <b>1 点风评</b>。确定打烊？
          </div>
          <div class="btn-row">
            <button class="btn btn-ghost" data-close-overlay>再卖两单</button>
            <button class="btn btn-danger" data-action="confirmCloseDay">直接打烊</button>
          </div>
        </div>`:this.overlay==="epiphany"&&this.epiphanyContent?`
        <div class="modal-card parchment-book">
          <div class="book-ribbon"></div>
          <div class="modal-tag">${this.epiphanyContent.tag}</div>
          <div class="modal-title">${this.epiphanyContent.title}</div>
          <div class="modal-body">${this.epiphanyContent.body}</div>
          <div class="btn-row"><button class="btn btn-main" data-close-overlay>明白了</button></div>
        </div>`:""}bindEvents(){var a;const t=this.root,i=t.querySelector("#chkSkipTutor");i&&(i.onchange=()=>{this.skipTutorDraft=i.checked,this.render()}),t.querySelectorAll("[data-pick-style]").forEach(s=>{s.onclick=()=>{var l;const d=s.dataset.pickStyle;if(!((l=this.meta.unlockedStyles)!=null&&l[d])){const c=Te.find(u=>u.id===d);this.showToast(`尚未解锁：${(c==null?void 0:c.unlockHint)??""}`);return}this.selectedStyle=d,w.tick(),this.render()}}),t.querySelectorAll("[data-toggle-contract]").forEach(s=>{s.onclick=()=>{const d=s.dataset.toggleContract;this.selectedContracts.has(d)?this.selectedContracts.delete(d):this.selectedContracts.add(d),w.tick(),this.render()}}),(a=t.querySelector("[data-toggle-mute]"))==null||a.addEventListener("click",()=>{w.setMuted(!w.muted),this.render()}),t.querySelectorAll("[data-open-overlay]").forEach(s=>{s.onclick=()=>{w.page(),this.captureOrigin(s);const d=s.dataset.openOverlay;d==="codex"&&(this.nudgeBook=!1),d==="journal"&&(this.nudgeLog=!1),d==="gollum"&&(this.state.tutDone.gollumOpened=!0),d==="bet"&&(this.betOptIdx=0,this.betStake=Wt(this.state)[0]??30),this.overlay=d,this.render()}}),t.querySelectorAll("[data-open-monster-codex]").forEach(s=>{s.onclick=()=>{w.page();const d=t.querySelector('[data-open-overlay="codex"]');this.captureOrigin(d??s),this.nudgeBook=!1,this.codexTab="monster",this.overlay="codex",this.render()}}),t.querySelectorAll("[data-close-overlay]").forEach(s=>{s.onclick=()=>{this.closeOverlayAnimated()}});const n=t.querySelector(".overlay");n&&(this.overlay==="journal"||this.overlay==="codex"||this.overlay==="rules"||this.overlay==="rep"||this.overlay==="upgrade"||this.overlay==="gollum"||this.overlay==="bet"||this.overlay==="shareCard"||this.overlay==="legacy")&&n.addEventListener("click",s=>{s.target===n&&this.closeOverlayAnimated()}),t.querySelectorAll("[data-codex-tab]").forEach(s=>{s.onclick=()=>{w.page(),this.codexTab=s.dataset.codexTab,this.render()}}),t.querySelectorAll("[data-broker]").forEach(s=>{s.onclick=()=>{const[d,l]=s.dataset.broker.split("-").map(Number),c=Js(this.state,d,l);c.ok?(w.coin(),this.showToast(`买下第 ${d} 层一条情报！`),this.persist(),this.render()):this.showToast(c.err??"无法补缺")}}),t.querySelectorAll("[data-bind-vol]").forEach(s=>{s.onclick=()=>{const d=Number(s.dataset.bindVol),l=en(this.state,d);l.ok?(w.stamp(),this.showToast(l.cost?`火漆封册成功（−${l.cost}G）！可在卖情报栏整册高价出售`:"火漆封册成功（消息铺免工费）！"),this.persist(),this.render()):this.showToast(l.err??"装订失败")}}),t.querySelectorAll("[data-capital-act]").forEach(s=>{s.onclick=()=>{const d=s.dataset.capitalAct,l=d==="bribe"?Es(this.state):d==="commission"?Is(this.state):Fs(this.state);l.ok?(w.fanfare(),this.showToast(l.msg),this.persist(),this.render()):this.showToast(l.msg)}}),t.querySelectorAll("[data-buy-up]").forEach(s=>{s.onclick=()=>{const d=tn(this.state,s.dataset.buyUp,this.meta);d.ok?(w.stamp(),this.showToast("后屋设施落成！"),this.persist(),this.render()):this.showToast(d.err??"无法动工")}}),t.querySelectorAll("[data-sell-up]").forEach(s=>{s.onclick=()=>{const d=on(this.state,s.dataset.sellUp,this.meta);d.ok&&(w.coin(),this.showToast(`拆卖设施，收回 +${d.back}G`),this.persist(),this.render())}}),t.querySelectorAll("[data-buy-perk]").forEach(s=>{s.onclick=()=>{const d=fn(this.meta,s.dataset.buyPerk);d.ok?(w.fanfare(),this.showToast("永久传承已激活！"),this.render()):this.showToast(d.err??"无法兑换")}}),t.querySelectorAll("[data-event-act]").forEach(s=>{s.onclick=()=>{const d=an(this.state,s.dataset.eventAct);d.ok?(w.stamp(),this.showToast(d.msg),this.persist(),this.render()):this.showToast(d.msg)}}),t.querySelectorAll("[data-bet-audit]").forEach(s=>{s.onclick=()=>{const d=s.dataset.betAudit,l=bs(this.state,d);this.showToast(l.msg),l.ok&&(w.stamp(),this.persist(),this.render())}}),t.querySelectorAll("[data-reserve-stock]").forEach(s=>{s.onclick=d=>{d.stopPropagation();const l=s.dataset.reserveStock,c=ws(this.state,l);c.ok?(w.coin(),this.showToast(this.state.reservedStockId===l?"已付 10G 留货至明日货架！":"已取消明日留货"),this.persist(),this.render()):this.showToast(c.err??"留货失败")}}),t.querySelectorAll("[data-enc-choice]").forEach(s=>{s.onclick=()=>{const d=Ts(this.state,s.dataset.encChoice,this.meta);d.ok?(w.stamp(),this.overlay==="encounter"&&(this.overlay=null),this.showToast(d.msg),this.persist(),this.render()):this.showToast(d.msg)}}),t.querySelectorAll("[data-gollum-paw]").forEach(s=>{s.onclick=()=>{this.state.gollum.pawTask=s.dataset.gollumPaw,w.tick(),this.persist(),this.render()}}),t.querySelectorAll("[data-gollum-tooth]").forEach(s=>{s.onclick=()=>{this.state.gollum.toothTask=s.dataset.gollumTooth,w.tick(),this.persist(),this.render()}}),t.querySelectorAll("[data-buy-ggear]").forEach(s=>{s.onclick=()=>{const d=Gs(this.state,s.dataset.buyGgear);d.ok?(w.coin(),this.showToast(`已给小咕噜装备【${d.name}】！`),this.persist(),this.render()):this.showToast(d.err??"购买失败")}}),t.querySelectorAll("[data-bet-opt]").forEach(s=>{s.onclick=()=>{this.betOptIdx=Number(s.dataset.betOpt),w.tick(),this.render()}}),t.querySelectorAll("[data-bet-stake]").forEach(s=>{s.onclick=()=>{this.betStake=Number(s.dataset.betStake),w.tick(),this.render()}}),t.querySelectorAll("[data-use-horn]").forEach(s=>{s.onclick=d=>{d.stopPropagation();const l=Number(s.dataset.useHorn),c=As(this.state,l);c.ok?(w.fanfare(),this.showToast("金牙举起红漆大喇叭沿街叫卖——该货今日身价 +25%！"),this.persist(),this.render()):this.showToast(c.err??"无法使用")}}),t.querySelectorAll("[data-apply-mod]").forEach(s=>{s.onclick=()=>{const[d,l]=s.dataset.applyMod.split(":"),c=Number(d),u=this.state.inv[c],h=(u==null?void 0:u.mod)===l?null:l,k=Cs(this.state,c,h);k.ok?(w.stamp(),this.showToast(h?`魔改【${rt[h].name}】施工完毕！`:"已卸下魔改"),this.persist(),this.render()):this.showToast(k.err??"魔改失败")}}),t.querySelectorAll("[data-enshrine-uid]").forEach(s=>{s.onclick=()=>{const d=Number(s.dataset.enshrineUid),l=Bs(this.state,d,this.meta);l.ok?(w.fanfare(),ni(this.meta),this.showToast(`已将 ${l.title} 供奉上墙！全客钱袋+8% · 赔率+15%`),this.persist(),this.render()):this.showToast(l.err??"供奉失败")}}),t.querySelectorAll("[data-pick-stock]").forEach(s=>{s.onclick=()=>{if(s.classList.contains("dis"))return;const d=s.dataset.pickStock;this.morningSelected.has(d)?this.morningSelected.delete(d):this.morningSelected.add(d),w.tick(),this.render()}}),t.querySelectorAll("[data-open-cust]").forEach(s=>{s.onclick=()=>{const d=Number(s.dataset.openCust),l=this.state.customers[d];if(!l||l.done)return;if(s.classList.contains("dim")){this.showToast("先招待排在最前面的那一位客人");return}w.door(),l.trait==="自负"&&yt(this.state,l);const c=ce(this.state,l);c&&c.appears<=1||l.returning||l.champ?(this.guestCardTargetIdx=d,this.overlay="guestCard",this.render()):this.openServeScreen(d)}}),t.querySelectorAll("[data-serve-tab]").forEach(s=>{s.onclick=()=>{const d=s.dataset.serveTab;if(d==="intel"&&$e(this.state)){this.showToast("第 1 天先把货卖明白 —— 明天解锁卖情报");return}w.page(),this.serveTab=d,this.pickedUid=null,this.previewFakeLv=null,this.pickedIntel=null,this.fakeIntelToggle=!1,this.stageSpecialBubble=null,this.render()}}),t.querySelectorAll("[data-pick-uid]").forEach(s=>{s.onclick=()=>{if(s.classList.contains("dis"))return;const d=Number(s.dataset.pickUid),l=this.currentCustomer();if(l){if(this.stageSpecialBubble=null,this.pickedUid===d)this.pickedUid=null,this.previewFakeLv=null;else{this.pickedUid=d,this.previewFakeLv=V(this.state,d);const c=this.withPreviewFake(d,()=>ue(this.state,l,d));this.sliderPrice=c?Y(c.basePrice,c.minPrice,c.maxPrice):10}w.tick(),this.render()}}}),t.querySelectorAll("[data-craft]").forEach(s=>{s.onclick=()=>{const[d,l]=s.dataset.craft.split(":"),c=Number(d),u=Number(l);this.previewFakeLv=u,w.tick();const h=this.currentCustomer();if(h){const k=this.withPreviewFake(c,()=>ue(this.state,h,c));k&&(this.sliderPrice=Y(k.basePrice,k.minPrice,k.maxPrice))}this.render()}});const o=t.querySelector("#pdSlider");o&&(o.oninput=()=>{const s=Number(o.value);this.sliderPrice=s,Math.abs(s-this.lastTickPrice)>=4&&(w.tick(),this.lastTickPrice=s);const d=this.currentCustomer();if(d&&this.pickedUid!==null){const l=this.withPreviewFake(this.pickedUid,()=>ue(this.state,d,this.pickedUid));if(l){const c=dt(l,s),u=t.querySelector("#pdPriceNum"),h=t.querySelector("#pdBand"),k=t.querySelector("#stageBubble"),b=t.querySelector("#stageCharWrap"),y=t.querySelector("#brassScaleWrap"),v=t.querySelector('[data-action="dealGoods"]');if(u&&(u.textContent=`${s}G`),h&&(h.textContent=c.bandLabel,h.className=`pd-band ${c.zone}`),k&&(k.textContent=c.line),b&&(b.innerHTML=ki(d.cls,d.trait,c.mood)),y){const m=l.basePrice>0?s/l.basePrice:1,f=Y(Math.round((m-1)*26),-16,18),$=c.zone==="angry"||c.zone==="insulted"||c.zone==="walkout"||c.zone==="skint";y.innerHTML=bi(f,$)}if(v&&!l.skint&&!v.disabled){const m=V(this.state,this.pickedUid),f=this.previewFakeLv??m,$=f>0&&f!==m?ft(this.state,f).total:0;v.textContent=`盖章成交 · ${s}G${$>0?`（含工费−${$}G）`:"（概不退换）"}`}}}}),t.querySelectorAll("[data-quick-k]").forEach(s=>{s.onclick=()=>{const d=this.currentCustomer();if(!d||this.pickedUid===null)return;const l=this.withPreviewFake(this.pickedUid,()=>ue(this.state,d,this.pickedUid));l&&(this.sliderPrice=Y(Math.round(l.basePrice*Number(s.dataset.quickK)),l.minPrice,l.maxPrice),w.tick(),this.render())}}),t.querySelectorAll("[data-quick-abs]").forEach(s=>{s.onclick=()=>{const d=this.currentCustomer();if(!d||this.pickedUid===null)return;const l=this.withPreviewFake(this.pickedUid,()=>ue(this.state,d,this.pickedUid));l&&(this.sliderPrice=Y(Number(s.dataset.quickAbs),l.minPrice,l.maxPrice),w.tick(),this.render())}}),t.querySelectorAll("[data-pick-intel]").forEach(s=>{s.onclick=()=>{const[d,l,c]=s.dataset.pickIntel.split(":"),u=Number(l),h=Number(c),k=d==="v";this.pickedIntel&&this.pickedIntel.floor===u&&this.pickedIntel.idx===h&&this.pickedIntel.isVol===k?this.pickedIntel=null:(this.pickedIntel={floor:u,idx:h,isVol:k},this.fakeIntelToggle=!1,this.intelTierIdx=1),w.tick(),this.render()}});const r=t.querySelector("#chkFakeIntel");r&&(r.onchange=()=>{this.fakeIntelToggle=r.checked,w.tick(),this.render()}),t.querySelectorAll("[data-intel-tier]").forEach(s=>{s.onclick=()=>{s.classList.contains("off")||(this.intelTierIdx=Number(s.dataset.intelTier),w.tick(),this.render())}}),t.querySelectorAll("[data-salvage]").forEach(s=>{s.onclick=()=>this.handleSalvage(s.dataset.salvage)}),t.querySelectorAll("[data-buyback]").forEach(s=>{s.onclick=()=>{if(this.pendingBuyback){const d=s.dataset.buyback==="yes";us(this.state,this.pendingBuyback,d),this.showToast(d?"已半价回购旧货":"旧货已放弃"),this.pendingBuyback=null}this.overlay=null,this.persist(),this.render()}}),t.querySelectorAll("[data-rent-pick]").forEach(s=>{s.onclick=()=>{s.style.opacity!=="0.4"&&(this.rentChoice=s.dataset.rentPick,w.tick(),this.render())}}),t.querySelectorAll("[data-action]").forEach(s=>{s.onclick=()=>this.handleAction(s.dataset.action)})}openServeScreen(t){const i=this.state.customers[t];if(i){if(this.servingIdx=t,this.serveTab="goods",this.pickedUid=null,this.previewFakeLv=null,this.pickedIntel=null,this.fakeIntelToggle=!1,this.stageSpecialBubble=null,this.overlay=null,this.state.nextPurseBonus>0&&i.spent===0&&(i.purse=Math.round(i.purse*(1+this.state.nextPurseBonus)),this.state.nextPurseBonus=0,this.showToast("老主顾口碑生效，这位客人多带了一成金币！")),this.state.seenT[i.trait]=(this.state.seenT[i.trait]??0)+1,this.state.seenC[i.cls]=(this.state.seenC[i.cls]??0)+1,ye(this.state,`${i.trait}:carry`),!this.state.skipTutor&&this.state.day===3&&t===0){const n=se(this.state).find(o=>o.id==="w1");if(n){this.pickedUid=n.uid,this.previewFakeLv=V(this.state,n.uid);const o=ue(this.state,i,n.uid);o&&(this.sliderPrice=o.basePrice)}}this.render()}}handleSalvage(t){var r;const i=this.currentCustomer(),n=this.salvageCtx;if(!i||!n)return;if(t==="letgo"){this.overlay=null,this.salvageCtx=null,Ve(i)||(Et(this.state,i),this.servingIdx=null,this.showToast("他空手推门走了")),this.persist(),this.render();return}const o=n.isIntel?Ys(this.state,i,n.floor,n.idx,!!n.isVol):t==="intimidate"?Zs(this.state,i,n.uid,n.price,Math.random,this.meta):t==="yield"?Vs(this.state,i,n.uid,Math.random,this.meta):Qs(this.state,i,n.uid,n.price,Math.random,this.meta);if(this.salvageCtx=null,o.status==="sold"){if(w.coin(),this.pickedUid=null,this.previewFakeLv=null,this.pickedIntel=null,this.overlay=null,o.revealedName){const a=ce(this.state,i);a&&(this.stageSpecialBubble=lt.谨慎.line.replace(/\{name\}/g,a.name),this.showToast(`他买完消息一紧张说漏了嘴 —— 原来叫【${a.name}】！`))}else this.showToast(o.message);(r=o.swapResult)!=null&&r.pendingBuyback&&(this.pendingBuyback=o.swapResult.pendingBuyback,this.overlay="buyback")}else o.status==="caught"&&o.caughtDetail?(w.fail(),this.pickedUid=null,this.previewFakeLv=null,this.pickedIntel=null,this.caughtInfo=o.caughtDetail,this.overlay="caught"):(w.fail(),this.overlay=null,this.showToast(o.message),Ve(i)||(Et(this.state,i),this.servingIdx=null));this.persist(),this.render()}handleAction(t){var n,o,r,a;const i=this.state;if(t==="continueRun"){const s=fi();s&&(this.state=s,this.state.phase==="morning"&&(this.state.morningStockIds?this.morningStock=this.state.morningStockIds.map(d=>P[d]).filter(d=>!!d):(this.morningStock=Ki(this.state,this.meta),this.state.morningStockIds=this.morningStock.map(d=>d.id)),this.morningSelected.clear()),w.door(),this.render());return}if(t==="startNew"){Ji();const s=[...this.selectedContracts];if(this.state=pt(this.meta,this.skipTutorDraft,this.selectedStyle,s),this.gollumDayLogs=[],this.nudgeBook=!1,this.nudgeLog=!1,!this.state.skipTutor){this.prologueStep=0,this.state.phase="prologue",w.page(),this.render();return}const d=Ye(this.state,this.meta);this.morningStock=d.stock,this.morningSelected.clear(),w.door(),this.persist(),this.render();return}if(t==="pawnCheapest"){const s=rn(i);s.ok&&(w.coin(),this.showToast(`清理【${s.name}】腾出 1 格货架（+${s.goldEarned}G）`),this.persist(),this.render());return}if(t==="buyMysterySack"){const s=$s(i);s.ok?(w.fanfare(),this.showToast(s.msg),this.persist(),this.render()):this.showToast(s.msg);return}if(t==="haggleMerchant"){const s=Ms(i,this.morningStock);if(this.showToast(s.msg),s.ok){s.success?w.coin():w.fail();for(const d of[...this.morningSelected])this.morningStock.some(l=>l.id===d)||this.morningSelected.delete(d);this.persist(),this.render()}return}if(t==="confirmBet"){const s=this.currentCustomer();if(!s)return;const d=Ke(i.day,ht(i,s),et(i,s)),l=Ht(i,s,d.min),c=l[Math.min(this.betOptIdx,l.length-1)];if(!c)return;const u=ks(i,s,c,this.betStake);u.ok?(w.coin(),this.overlay=null,this.showToast(`暗窗押注成功：「${c.label}」${this.betStake}G × ${c.odds}`),this.persist(),this.render()):this.showToast(u.err??"下注失败");return}if(t==="offerLoan"){const s=this.currentCustomer();if(!s||this.pickedUid===null)return;const d=zs(i,s,this.pickedUid);d.status==="sold"?(w.stamp(),this.pickedUid=null,this.previewFakeLv=null,this.showToast(d.message),this.persist(),this.render()):this.showToast(d.message);return}if(t==="nextPrologue"){if(this.prologueStep<2){this.prologueStep++,w.page(),this.render();return}const s=Ye(this.state,this.meta);this.morningStock=s.stock,this.morningSelected.clear(),w.stamp(),this.persist(),this.render();return}if(t==="skipPrologue"){const s=Ye(this.state,this.meta);this.morningStock=s.stock,this.morningSelected.clear(),w.door(),this.persist(),this.render();return}if(t==="finishMorning"){const s=Us(i,[...this.morningSelected]);if(!s.ok){this.showToast(s.err??"进货失败");return}this.morningSelected.clear(),w.coin(),s.bonusItemName&&this.showToast(`买满 2 件！货郎免费送了 1 件【${s.bonusItemName}】`),i.dailyEncounter&&!i.dailyEncounter.resolved&&(this.overlayOrigin={x:50,y:42},this.overlay="encounter",w.door()),this.persist(),this.render();return}if(t==="claimFlavor"){const s=Os(i);s.ok&&(w.coin(),this.showToast(s.msg),this.persist(),this.render());return}if(t==="claimAntic"){const s=Ns(i);s.ok&&(((n=i.gollumAntic)==null?void 0:n.rewardKind)==="gold"?w.coin():((o=i.gollumAntic)==null?void 0:o.rewardKind)==="scrap"||((r=i.gollumAntic)==null?void 0:r.rewardKind)==="rep"?w.stamp():w.tick(),this.showToast(s.msg),this.persist(),this.render());return}if(t==="enterServe"&&this.guestCardTargetIdx!==null){const s=this.guestCardTargetIdx;this.guestCardTargetIdx=null,this.openServeScreen(s);return}if(t==="serveBack"){this.servingIdx=null,this.pickedUid=null,this.previewFakeLv=null,this.pickedIntel=null,this.stageSpecialBubble=null,w.page(),this.render();return}if(t==="unpick"){this.pickedUid=null,this.previewFakeLv=null,this.pickedIntel=null,this.render();return}if(t==="refuseCust"){const s=this.currentCustomer();if(!s)return;const d=Et(i,s);if(d.blocked){this.showToast("他已经成交了，请直接点「送客进塔」！");return}this.servingIdx=null,this.pickedUid=null,this.previewFakeLv=null,this.pickedIntel=null,this.stageSpecialBubble=null,w.page(),this.showToast(d.empty?"货架空空，他自行离去":d.free?"客气地请走了这位客人":"撵走客人 · 风评 −1"),this.persist(),this.render();return}if(t==="dealGoods"){const s=this.currentCustomer();if(!s||this.pickedUid===null)return;const d=this.pickedUid,l=V(i,d),c=this.previewFakeLv??l;if(c!==l){const h=Ws(i,d,c);if(!h.ok){this.showToast(h.err??"工艺费不足");return}}const u=Hs(i,s,d,this.sliderPrice,Math.random,this.meta);if(u.status==="sold"){w.stamp(),window.setTimeout(()=>w.coin(),90),this.pickedUid=null,this.previewFakeLv=null,this.stageSpecialBubble=null,this.showToast(u.message),u.swapResult&&(u.swapResult.pendingBuyback?(this.pendingBuyback=u.swapResult.pendingBuyback,this.overlay="buyback"):this.showToast(u.swapResult.line)),this.persist(),this.render(),this.showStampFlash("概不退换");return}else if(u.status==="caught"&&u.caughtDetail){this.pickedUid=null,this.previewFakeLv=null,this.caughtInfo=u.caughtDetail,this.overlay="caught",this.persist(),this.render(),this.triggerClimaxFX("busted",u.caughtDetail.title,`风评 −${u.caughtDetail.repLoss} · 封杀 ${u.caughtDetail.banDays} 天`);return}else u.status==="failed"?(w.fail(),this.salvageCtx={isIntel:!1,uid:d,price:this.sliderPrice},this.overlay="salvage"):this.showToast(u.message);this.persist(),this.render();return}if(t==="dealIntel"){const s=this.currentCustomer();if(!s||!this.pickedIntel)return;const{floor:d,idx:l,isVol:c}=this.pickedIntel,u=Ks(i,s,d,l,c,this.fakeIntelToggle,this.intelTierIdx,Math.random,this.meta);if(u.status==="sold")if(w.coin(),this.pickedIntel=null,this.fakeIntelToggle=!1,u.revealedName){const h=ce(i,s);h&&(this.stageSpecialBubble=lt.谨慎.line.replace(/\{name\}/g,h.name),this.showToast(`他买完消息一紧张说漏了嘴 —— 原来叫【${h.name}】！`))}else this.showToast(u.message);else u.status==="caught"&&u.caughtDetail?(w.fail(),this.pickedIntel=null,this.fakeIntelToggle=!1,this.caughtInfo=u.caughtDetail,this.overlay="caught"):u.status==="failed"?(w.fail(),this.salvageCtx={isIntel:!0,floor:d,idx:l,isVol:c,price:u.price},this.overlay="salvage"):this.showToast(u.message);this.persist(),this.render();return}if(t==="sendExped"){const s=this.currentCustomer();if(!s||!Ve(s))return;const d=Xs(i,s,Math.random,this.meta);d.gainedIntelFloor&&!i.nudgedCodex&&(this.nudgeBook=!0,i.nudgedCodex=!0),this.expedOut=d,this.expedCust=s,this.expedStepShown=0,this.expedSpeed=1,this.servingIdx=null,this.pickedUid=null,this.pickedIntel=null,i.phase="exped",this.persist(),this.render(),this.startExpedAnimation();return}if(t==="expedSpeed"){this.expedSpeed=this.expedSpeed===1?2:1,this.render();return}if(t==="expedSkip"){this.expedTimer&&window.clearTimeout(this.expedTimer),this.expedOut&&(this.expedStepShown=this.expedOut.steps.length,this.render(),this.fireExpedFinaleClimax(this.expedOut));return}if(t==="expedDone"){const s=this.expedOut;if(this.expedOut=null,this.expedCust=null,i.phase="counter",s&&!s.alive&&s.recoveredUids.length>0&&!i.tutDone.firstRecover&&!i.skipTutor)i.tutDone.firstRecover=!0,this.nudgeLog=!0,this.epiphanyContent={tag:"开 窍 了",title:"他死了。你的剑回来了！",body:`卖货钱进了腰包、小咕噜又把【沾灰回收】的铁剑扒了回来，还白捡 <b>+${s.dropGold}G</b> 掉落和一条怪物情报！<br><br>现在这把沾着灰的剑正躺回你货架上 —— <b>再卖给下一位倒霉蛋，一把剑赚两份钱！</b><br><br><span class="dim-note">提示：顶栏闪光的「账」可以数钱，「册」能查看他到底是怎么死的。</span>`},this.overlay="epiphany";else if(s&&s.alive&&!s.fled&&!s.escaped&&!s.champWin&&!i.tutDone.firstAliveSting&&!i.skipTutor)i.tutDone.firstAliveSting=!0,this.epiphanyContent={tag:"亏 大 发 了",title:"活着走出来 ≠ 你赢了！",body:"小咕噜在后门搜了一圈，一根毛也没找着 —— <b>他活着带走了你的装备，你再也收不回来卖第二遍了。</b><br><br>想在这条街活下去，前期别太实诚。顺便去顶栏「册」里看看他的脾气，摸清为什么他没死在里面。"},this.overlay="epiphany";else if(s!=null&&s.champHint3)this.epiphanyContent={tag:"账 本 边 上",title:"他已经连着活了三回……",body:"一直把客人送去死，真的是这家黑店的终点吗？<br><br>「连着五次携装活着回来的人，能踏进第 10 层深渊。」<br>你已经放他活着走出去了三趟 —— 下一趟，你打算继续保他，还是宰他？"},this.overlay="epiphany";else if(s!=null&&s.champSealed){const d=i.champ?st(i,i.champ.rid):void 0;this.epiphanyContent={tag:"五 连 胜 · 封 存",title:"候补冠军已登记",body:`你在账本边角冷冷记了一笔：<b>${x(nt(d))}</b> 连胜五回。<br><br><span class="gold">他将闭门修整，直到第 ${Kt} 天深渊裂开时归店购买决战装备。</span>`},this.overlay="epiphany"}this.persist(),this.render();return}if(t==="askCloseDay"){i.customers.filter(d=>!d.done).length>0?(this.overlayOrigin={x:50,y:82},this.overlay="confirmClose",this.render()):(this.gollumDayLogs=hi(i),this.dayBookAnimPending=!0,w.page(),this.persist(),this.render());return}if(t==="confirmCloseDay"){this.overlay=null,this.gollumDayLogs=hi(i),this.dayBookAnimPending=!0,w.page(),this.persist(),this.render();return}if(t==="pawnStock"){const s=nn(i);s.count>0&&(w.coin(),this.showToast(`行商收走 ${s.count} 件存货 · +${s.goldEarned}G · 风评 −1`),this.persist(),this.render());return}if(t==="nextDay"){const s=this.root.querySelector("#dayBookSheet"),d=()=>{const l=kn(i,this.meta);l.nextPhase==="morning"&&l.stock?(this.morningStock=l.stock,this.morningSelected.clear(),l.giftIntel&&this.showToast("昨夜抬尸人在后门丢下一条石像鬼情报！"),i.day===27&&(this.epiphanyContent={tag:"塔 在 震 动",title:"明天，第 10 层开启",body:"昨夜高塔深处轰鸣了一整夜。明天第 28 天，深渊之门即将洞开。"},this.overlay="epiphany")):l.nextPhase==="rent"&&(this.rentChoice="pay"),w.door(),this.persist(),this.render()};s&&!s.classList.contains("folding")?(w.page(),s.classList.remove("unfolding"),s.classList.add("folding"),window.setTimeout(d,240)):d();return}if(t==="confirmRent"){const s=ln(i,this.rentChoice);if(s.status==="bust"){w.fail(),this.render();return}if(w.coin(),this.showToast(s.status==="paid"?`交清房租 −${s.due}G`:`宽限欠租，滚利至 ${s.debtAfter}G`),i.day>=30){tt(i,!1,this.meta),w.fanfare(),this.render();return}const d=Ye(i,this.meta);this.morningStock=d.stock,this.morningSelected.clear(),this.persist(),this.render();return}if(t==="openShareCard"){const s=tt(i,i.ending==="bust",this.meta),d=((a=Te.find(u=>u.id===i.originStyle))==null?void 0:a.name)??"经典黑店",l=xt(i,this.meta),c=ui(i,s.id,s.codexTotal);this.shareCardDataUrl=Fn({season:i.season,endingName:s.def.name,endingHint:s.def.hint,styleName:d,cash:i.cash,rep:i.rep,codexTotal:s.codexTotal,upTotal:s.upTotal,betProfitTotal:i.betProfitTotal,cluesCount:l,card:c}),this.overlayOrigin={x:50,y:50},this.overlay="shareCard",w.stamp(),this.render();return}t==="restartSeason"&&(mn(i,this.meta),this.savedRunExists=!1,this.state=pt(this.meta,this.skipTutorDraft,this.selectedStyle,[...this.selectedContracts]),this.gollumDayLogs=[],w.page(),this.render())}}const gi=document.getElementById("app");gi&&new Rn(gi);
