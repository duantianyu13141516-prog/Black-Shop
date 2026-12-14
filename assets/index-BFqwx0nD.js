var Po=Object.defineProperty;var Ao=(e,t,s)=>t in e?Po(e,t,{enumerable:!0,configurable:!0,writable:!0,value:s}):e[t]=s;var E=(e,t,s)=>Ao(e,typeof t!="symbol"?t+"":t,s);(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))i(o);new MutationObserver(o=>{for(const r of o)if(r.type==="childList")for(const d of r.addedNodes)d.tagName==="LINK"&&d.rel==="modulepreload"&&i(d)}).observe(document,{childList:!0,subtree:!0});function s(o){const r={};return o.integrity&&(r.integrity=o.integrity),o.referrerPolicy&&(r.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?r.credentials="include":o.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(o){if(o.ep)return;o.ep=!0;const r=s(o);fetch(o.href,r)}})();const Xe={A2:110,B2:123.47,C3:130.81,D3:146.83,E3:164.81,F3:174.61,Fs3:185,G3:196,Gs3:207.65,A3:220,B3:246.94,C4:261.63,D4:293.66,E4:329.63,F4:349.23,Fs4:369.99,G4:392,Gs4:415.3,A4:440,B4:493.88,C5:523.25,D5:587.33,E5:659.25},Bs=["A2",null,"E3","A2",null,"E3","F3",null,"C3","E3",null,"B2","D3",null,"A2","A2",null,"E3","B2",null,"E3","A2",null,"E3","F3",null,"C3","G3",null,"D3","A2",null,"E3","D3",null,"A2","F3",null,"D3","E3",null,"Gs3","E3",null,"B2","A2",null,"E3"],Eo=[null,"A3","C4",null,"A3","E4",null,"A3","C4",null,"Gs3","B3",null,"F3","A3",null,"A3","C4",null,"Gs3","B3",null,"A3","C4",null,"A3","C4",null,"B3","D4",null,"C4","E4",null,"A3","D4",null,"A3","F4",null,"B3","E4",null,"Gs3","D4",null,"A3","C4"],Io=["E4",null,"C4","B3","A3",null,"A3",null,"C4","B3",null,null,"D4",null,"F4","E4","C4",null,"B3","C4","B3","A3",null,null,"C5",null,"A4","B4","G4",null,"A4",null,"E4","F4","D4",null,"C4","D4","F4","E4",null,"Gs4","E4","D4","B3","A3",null,null];class qo{constructor(){E(this,"ctx",null);E(this,"bgmBus",null);E(this,"bgmTimer",null);E(this,"bgmStep",0);E(this,"bgmMood","shop");E(this,"muted",!1);E(this,"bgmOn",!0)}ensure(){if(this.muted||typeof window>"u")return null;if(!this.ctx){const t=window.AudioContext||window.webkitAudioContext;if(!t)return null;this.ctx=new t}return this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{}),this.ctx}ensureBgmBus(t){if(!this.bgmBus){const s=t.createBiquadFilter();s.type="lowpass",s.frequency.value=1480,s.Q.value=.7;const i=t.createGain();i.gain.value=.24,s.connect(i),i.connect(t.destination),this.bgmBus=s}return this.bgmBus}startBgm(){if(typeof window>"u"||this.muted||!this.bgmOn||!this.ensure()||this.bgmTimer!==null)return;const s=310;this.bgmTimer=window.setInterval(()=>{if(this.muted||!this.bgmOn){this.stopBgm();return}this.playBgmBeat()},s)}stopBgm(){this.bgmTimer!==null&&typeof window<"u"&&(window.clearInterval(this.bgmTimer),this.bgmTimer=null)}setMood(t){this.bgmMood=t}setMuted(t){this.muted=t,t?this.stopBgm():this.bgmOn&&this.startBgm()}toggleBgm(){return this.bgmOn=!this.bgmOn,this.bgmOn&&!this.muted?this.startBgm():this.stopBgm(),this.bgmOn}playBgmBeat(){const t=this.ensure();if(!t||t.state!=="running")return;const s=this.ensureBgmBus(t),i=this.bgmStep%Bs.length;this.bgmStep++;const o=this.bgmMood==="tense"?.9438:1,r=t.currentTime,d=Bs[i];d&&Xe[d]&&this.bgmPluck(t,s,Xe[d]*o,.42,"triangle",.14,r);const l=Eo[i];l&&Xe[l]&&this.bgmPluck(t,s,Xe[l]*o,.28,"triangle",.085,r+.01);const n=Io[i];n&&Xe[n]&&this.bgmStep%96<72&&this.bgmReed(t,s,Xe[n]*o,.48,.06,r)}bgmPluck(t,s,i,o,r,d,l){const n=t.createOscillator(),a=t.createGain();n.type=r,n.frequency.setValueAtTime(i,l),a.gain.setValueAtTime(1e-4,l),a.gain.linearRampToValueAtTime(d,l+.012),a.gain.exponentialRampToValueAtTime(1e-4,l+o),n.connect(a),a.connect(s),n.start(l),n.stop(l+o+.02)}bgmReed(t,s,i,o,r,d){const l=t.createOscillator(),n=t.createGain();l.type="sine",l.frequency.setValueAtTime(i,d),n.gain.setValueAtTime(1e-4,d),n.gain.linearRampToValueAtTime(r,d+.055),n.gain.setValueAtTime(r*.8,d+o*.65),n.gain.exponentialRampToValueAtTime(1e-4,d+o),l.connect(n),n.connect(s),l.start(d),l.stop(d+o+.02)}tone(t,s,i="sine",o=.08,r=0,d){const l=this.ensure();if(!l)return;this.bgmOn&&this.bgmTimer===null&&this.startBgm();const n=l.currentTime+r,a=l.createOscillator(),c=l.createGain();a.type=i,a.frequency.setValueAtTime(t,n),d!==void 0&&a.frequency.exponentialRampToValueAtTime(Math.max(20,d),n+s),c.gain.setValueAtTime(1e-4,n),c.gain.linearRampToValueAtTime(o,n+.01),c.gain.exponentialRampToValueAtTime(1e-4,n+s),a.connect(c),c.connect(l.destination),a.start(n),a.stop(n+s+.02)}coin(){this.tone(1320,.14,"triangle",.075,0),this.tone(1760,.22,"sine",.065,.06)}tick(){this.tone(540,.035,"square",.025,0,320)}page(){this.tone(260,.08,"triangle",.04,0,420)}door(){this.tone(180,.16,"sine",.06,0,120),this.tone(240,.12,"triangle",.04,.07,190)}stamp(){this.tone(140,.18,"triangle",.1,0,65),this.tone(420,.08,"sine",.04,.05)}clash(){this.tone(680,.09,"sawtooth",.045,0,210)}fail(){this.tone(210,.24,"sawtooth",.06,0,115),this.tone(155,.28,"triangle",.07,.12,85)}fanfare(){this.tone(523,.15,"triangle",.07,0),this.tone(659,.15,"triangle",.07,.12),this.tone(784,.28,"triangle",.08,.24)}jackpot(){[1046,1318,1568,2093,1760,2349].forEach((s,i)=>this.tone(s,.18,"triangle",.08,i*.055)),this.tone(523,.45,"sine",.08,.28),this.tone(784,.45,"triangle",.07,.3)}bloodAwaken(){this.tone(110,.72,"triangle",.12,0,92),this.tone(164.8,.65,"sawtooth",.055,.04,158),this.tone(329.6,.52,"sine",.06,.14),this.tone(440,.48,"triangle",.05,.22)}busted(){this.tone(130,.22,"triangle",.14,0,52),this.tone(311,.24,"sawtooth",.07,.06,233),this.tone(233,.36,"sawtooth",.08,.18,138)}champFanfare(){this.tone(392,.18,"triangle",.08,0),this.tone(523.25,.18,"triangle",.085,.11),this.tone(659.25,.22,"triangle",.09,.22),this.tone(783.99,.55,"triangle",.1,.34),this.tone(1046.5,.6,"sine",.085,.36)}}const M=new qo,ts={1:"粗劣",2:"普通",3:"精良",4:"史诗",5:"传说"},Ke=[{lv:0,key:"real",name:"真货",bookMul:1,realMul:1,seeRate:0,seeSharpRate:0,unlockCost:0,matCost:0,desc:"不贴假标，货真价实"},{lv:1,key:"old",name:"做旧",bookMul:1.6,realMul:.7,seeRate:.05,seeSharpRate:.24,unlockCost:0,matCost:5,desc:"旧铁冒充老货 —— 风险极低，最适合稳健试探"},{lv:2,key:"gild",name:"镀金",bookMul:2.5,realMul:.45,seeRate:.14,seeSharpRate:.42,unlockCost:30,matCost:12,desc:"薄金水糊铁剑 —— 账面翻倍，进塔一碰就卷刃"},{lv:3,key:"master",name:"名匠仿造",bookMul:4,realMul:.25,seeRate:.24,seeSharpRate:.58,unlockCost:75,matCost:24,desc:"真印配废铁 —— 榨干钱袋的终极骗术，他必死在浅层"}],Se={0:Ke[0],1:Ke[1],2:Ke[2],3:Ke[3]},Fo={3:.03,4:.06,5:.08},ss=[{id:"w1",name:"生锈匕首",kind:"weapon",q:1,cls:["锐"],el:"无",atk:5,def:0,cost:10,dur:2,ic:"匕",desc:"便宜到令人发指 —— 贴上假标最划算的胚子"},{id:"w2",name:"短猎弓",kind:"weapon",q:2,cls:["锐"],el:"无",atk:10,def:0,cost:22,dur:3,ic:"弓",perk:"bow_range",desc:"远射先手：首层生存检定门槛 −10%"},{id:"w3",name:"铁剑",kind:"weapon",q:2,cls:["锐"],el:"无",atk:12,def:0,cost:26,dur:3,ic:"剑",desc:"塔下最常见的标配长剑，打石像鬼极易弹刀"},{id:"w4",name:"橡木法杖",kind:"weapon",q:2,cls:["法"],el:"火",atk:12,def:0,cost:30,dur:3,ic:"杖",desc:"附火元素，克制骸骨军团，但会被双头犬与熔岩巨像压制"},{id:"w5",name:"深潜灯",kind:"weapon",q:3,cls:["法","钝"],el:"光",atk:14,def:0,cost:65,dur:4,ic:"灯",perk:"lamp",minDay:8,desc:"进 5 层的门票：照破深渊之瞳迷雾并无视 5 层全部抗性"},{id:"w6",name:"战锤",kind:"weapon",q:3,cls:["钝"],el:"无",atk:18,def:0,cost:70,dur:3,ic:"锤",minDay:2,desc:"重钝破壳：敲石像鬼与巫妖的教科书解法"},{id:"w7",name:"冰晶法杖",kind:"weapon",q:3,cls:["法"],el:"冰",atk:20,def:0,cost:88,dur:3,ic:"冰",minDay:4,desc:"寒霜克制：克 3 层双头犬（并破其恐惧必杀）与 8 层熔岩巨像"},{id:"w8",name:"骨牙巨锤",kind:"weapon",q:3,cls:["钝"],el:"暗",atk:22,def:0,cost:100,dur:3,ic:"骨",perk:"dark_pierce",minDay:7,desc:"暗蚀穿透：使目标所有抗性减免效果减半"},{id:"w9",name:"雷神战锤",kind:"weapon",q:4,cls:["钝","法"],el:"雷",atk:30,def:0,cost:155,dur:4,ic:"雷",minDay:11,desc:"钝法双修：雷电不吃常规元素抗性，破深层多面手"},{id:"w10",name:"符文长剑",kind:"weapon",q:4,cls:["锐","法"],el:"雷",atk:28,def:0,cost:175,dur:4,ic:"符",minDay:11,desc:"锐法双修：法术被免疫或沉默时自动切换剑刃路径"},{id:"w11",name:"曙光之刃",kind:"weapon",q:4,cls:["锐"],el:"光",atk:32,def:0,cost:195,dur:4,ic:"曙",minDay:15,desc:"圣光高爆：单点输出极高，克制巫妖、深渊之瞳与美杜莎"},{id:"w12",name:"万象之杖",kind:"weapon",q:5,cls:["锐","钝","法"],el:"光",atk:42,def:0,cost:280,dur:5,ic:"万",perk:"omni",minDay:20,desc:"终局三修神器：锐/钝/法全适配，自动匹配怪物最弱路径并附半破抗性"},{id:"w13",name:"贪婪短剑",kind:"weapon",q:4,cls:["锐"],el:"暗",atk:22,def:0,cost:92,dur:2,ic:"贪",perk:"cursed_greed",blackMarket:!0,minDay:6,desc:"黑市诅咒：客人账面估值 ×1.8，但 3 层起令穿戴者防御 −40%"},{id:"w14",name:"噬魂巨斧",kind:"weapon",q:5,cls:["钝","锐"],el:"暗",atk:46,def:0,cost:240,dur:4,ic:"噬",perk:"cursed_axe",blackMarket:!0,minDay:16,desc:"黑市诅咒：无视一半抗性的恐怖巨斧，但战后回收耐久额外 −1"}],Hs=[{id:"a1",name:"旧皮甲",kind:"armor",q:1,cls:["甲"],el:"无",atk:0,def:4,cost:10,dur:2,ic:"破",desc:"聊胜于无的破皮子 —— 凑槽位或给不想让他活太久的人"},{id:"a2",name:"皮甲",kind:"armor",q:2,cls:["甲"],el:"无",atk:0,def:9,cost:24,dur:3,ic:"皮",desc:"规整的基准皮甲，撑过浅层足够"},{id:"a3",name:"锁子甲",kind:"armor",q:3,cls:["甲"],el:"无",atk:0,def:16,cost:58,dur:3,ic:"锁",minDay:3,desc:"细密铁环织成，闯 3–4 层的保底护身符"},{id:"a4",name:"符文布袍",kind:"armor",q:3,cls:["甲"],el:"无",atk:0,def:13,cost:62,dur:3,ic:"袍",perk:"mage_robe",minDay:5,desc:"法师穿戴防御契合 ×1.4，且可抵御 9 层沉默压制"},{id:"a5",name:"秘银胸甲",kind:"armor",q:4,cls:["甲"],el:"无",atk:0,def:25,cost:135,dur:4,ic:"银",minDay:10,desc:"深层与养冠军核心防具，守卫披上它几乎不可击穿"}],Zs=[{id:"c1",name:"磨刀石",kind:"item",q:2,cls:[],el:"无",atk:0,def:0,cost:14,dur:1,ic:"磨",eff:"atk",effVal:.22,desc:"一次性消耗：本趟有效攻击 +22%"},{id:"c2",name:"治疗药水",kind:"item",q:2,cls:[],el:"无",atk:0,def:0,cost:18,dur:1,ic:"药",eff:"heal",effVal:8,desc:"一次性消耗：本趟防御 +8，且险胜时不损装备耐久"},{id:"c3",name:"护盾符",kind:"item",q:3,cls:[],el:"无",atk:0,def:0,cost:26,dur:1,ic:"盾",eff:"shield",effVal:14,desc:"一次性消耗：本趟防御 +14，抵挡一次致命生存伤害"},{id:"c4",name:"冰霜符",kind:"item",q:3,cls:[],el:"冰",atk:0,def:0,cost:30,dur:1,ic:"霜",eff:"ice_ward",effVal:1.35,minDay:3,desc:"一次性消耗：免疫恐惧必杀，并对怕冰怪物附加 1.35× 寒霜伤害"},{id:"c5",name:"静心药剂",kind:"item",q:3,cls:[],el:"无",atk:0,def:0,cost:34,dur:1,ic:"静",eff:"calm",effVal:1,minDay:6,desc:"一次性消耗：彻底免疫石化凝视与法器沉默机制"},{id:"c6",name:"传送卷轴",kind:"item",q:4,cls:[],el:"无",atk:0,def:0,cost:42,dur:1,ic:"卷",eff:"escape",effVal:1,minDay:5,desc:"一次性消耗：检定失败不死，立刻传送逃生并带回全部装备"}],he=[...ss,...Hs,...Zs],D=Object.fromEntries(he.map(e=>[e.id,e])),re=[{floor:1,name:"哥布林群",T:6,K:2,ic:"哥",weak:{钝:1.5},res:{},mech:"",mechDesc:"杂兵成群，谁都能过 —— 死在这里最亏（第 6 天起不回收装备）",drop:0,intel:[{tag:"弱点",short:"钝器 ×1.5",detail:"重棍抡下去比细刀更好清场",fakeText:"「它们最怕细匕首，抡锤子纯属浪费力气。」"},{tag:"抗性",short:"无显著抗性",detail:"随便什么家伙都能砍动",fakeText:"「表皮涂了黑油，普通铁刃根本砍不动。」"},{tag:"机制",short:"一哄而散",detail:"倒下几只其余就逃，威胁极低",fakeText:"「它们会在入口设伏，越往深处走越安全。」"}]},{floor:2,name:"石像鬼",T:18,K:11,ic:"石",weak:{钝:2,法:1.5},res:{锐:.3},mech:"petrify",mechDesc:"锐器弹刀（−70%）；残血石化期间钝/法伤害暴增",drop:55,intel:[{tag:"弱点",short:"钝器 ×2.0 / 法术 ×1.5",detail:"战锤、法杖都能敲碎石壳",fakeText:"「它石头里是空的，拿锋利铁剑一戳就碎。」"},{tag:"抗性",short:"锐器 −70%",detail:"长剑与匕首砍上去只会迸火星",fakeText:"「石像鬼根本没有硬壳，剑刃砍上去加倍疼。」"},{tag:"机制",short:"石化僵直",detail:"残血会短暂石化，此时更容易击碎",fakeText:"「它残血会逃跑，大胆追进下一层就行。」"}]},{floor:3,name:"双头犬",T:32,K:20,ic:"犬",weak:{冰:2},res:{火:.5},mech:"fear",mechDesc:"无冰系武器或冰霜符且未瞬杀时，狂暴恐惧令杀伤 K ×1.8",drop:85,intel:[{tag:"弱点",short:"冰 ×2.0",detail:"寒冰法杖或冰霜符能直接压死它",fakeText:"「双头犬怕火，带上火杖一烧就退。」"},{tag:"抗性",short:"火 −50%",detail:"火焰只会让它更躁动，伤害减半",fakeText:"「它浑身干毛，最怕火攻，绝不吃冰。」"},{tag:"机制",short:"狂暴恐惧",detail:"无冰系压制会触发高额恐惧反扑（K ×1.8）",fakeText:"「两颗头互相撕咬，硬扛三回合它自己就倒了。」"}]},{floor:4,name:"巫妖",T:50,K:32,ic:"妖",weak:{钝:2,光:1.8},res:{锐:.25,法:.25},mech:"summon",mechDesc:"锐器与纯法术均被削弱 75%；低输出拖久会被骷髅海耗死",drop:135,intel:[{tag:"弱点",short:"钝器 ×2.0 / 光 ×1.8",detail:"重锤与圣光是砸碎命匣的正解",fakeText:"「巫妖最怕法术对轰，钝器根本碰不到它。」"},{tag:"抗性",short:"锐器 −75% / 法术 −75%",detail:"普通剑刃与纯法术几乎刮痧",fakeText:"「它没穿护甲，拿长剑或法杖随便一发就倒。」"},{tag:"机制",short:"残血招骸",detail:"输出不足会被召唤骷髅活活围死",fakeText:"「残血时它会跪地求饶，慢慢磨就行。」"}]},{floor:5,name:"深渊之瞳",T:74,K:46,ic:"瞳",weak:{光:2},res:{火:.7,冰:.7,雷:.7,光:.7,暗:.7},mech:"fear",mechDesc:"无「深潜灯」照破迷雾则输出再打五折；携灯无视本层全抗性",drop:215,intel:[{tag:"弱点",short:"光 ×2.0 / 深潜灯破雾",detail:"持深潜灯可完全无视本层迷雾与元素抗性",fakeText:"「千万别点灯，亮光会把深渊之瞳彻底激怒。」"},{tag:"抗性",short:"全元素 −30% + 迷雾 −50%",detail:"不点灯进 5 层等于蒙眼挨打",fakeText:"「这层视野极好，元素法术能打全额伤害。」"},{tag:"机制",short:"凝视恐惧",detail:"无冰霜符压制时凝视会抬高生存威胁（K ×1.35）",fakeText:"「它只是个死靶子，盯着它看也不会受伤。」"}]},{floor:6,name:"骸骨军团",T:96,K:52,ic:"骸",weak:{钝:1.6,火:1.5},res:{锐:.5},mech:"summon",mechDesc:"骨群压境：锐器卡骨减半，钝器与烈火可迅速清场",drop:290,intel:[{tag:"弱点",short:"钝器 ×1.6 / 火 ×1.5",detail:"大锤横扫与火杖灼烧最克骨海",fakeText:"「骨头脆得很，细剑挑断关节最省力。」"},{tag:"抗性",short:"锐器 −50%",detail:"刀剑容易卡在肋骨缝里",fakeText:"「它们不怕钝击，锤子砸上去会弹开。」"},{tag:"机制",short:"波次叠加",detail:"输出不够稳会被尸海耗死",fakeText:"「每次只有三五只散兵，完全不用担心防御。」"}]},{floor:7,name:"石化美杜莎",T:118,K:64,ic:"蛇",weak:{法:1.8,光:1.8},res:{锐:.45,钝:.45},mech:"petrify",mechDesc:"物理减伤 55%；无静心药剂时石化凝视令本层防御 D ×0.72",drop:340,intel:[{tag:"弱点",short:"法术 ×1.8 / 光 ×1.8",detail:"法器与圣光能绕过鳞甲重创她",fakeText:"「美杜莎完全免疫法术，只能贴身硬砍。」"},{tag:"抗性",short:"物理 −55%",detail:"锐器与钝器都被蛇鳞挡去大半",fakeText:"「她的鳞片早脱光了，物理砍上去特别疼。」"},{tag:"机制",short:"石化凝视",detail:"未服静心药剂将被削减 28% 防御",fakeText:"「只要低头冲上去，凝视根本不起作用。」"}]},{floor:8,name:"熔岩巨像",T:140,K:76,ic:"岩",weak:{冰:2},res:{火:.2,钝:.7},mech:"",mechDesc:"烈焰免疫 80%，唯冰霜可令其碎裂",drop:390,intel:[{tag:"弱点",short:"冰 ×2.0",detail:"寒冰系能瞬间浇脆岩壳",fakeText:"「以毒攻毒，用火杖把它烧化就行。」"},{tag:"抗性",short:"火 −80% / 钝器 −30%",detail:"火系几乎归零",fakeText:"「熔岩怕重锤砸击，拿锤子稳过。」"},{tag:"机制",short:"灼热光环",detail:"高杀伤 K，防不够会直接融化",fakeText:"「它动作极慢，根本打不中人，不用穿甲。」"}]},{floor:9,name:"虚空祭司",T:162,K:86,ic:"虚",weak:{钝:1.8},res:{火:.55,冰:.55,雷:.55,光:.55,暗:.55},mech:"silence",mechDesc:"无静心药剂或符文布袍时开场沉默纯法器（法器伤害 ×0.25）",drop:440,intel:[{tag:"弱点",short:"钝器 ×1.8",detail:"重钝物理敲击最克制虚空法盾",fakeText:"「虚空祭司纯靠法术对拼才能赢。」"},{tag:"抗性",short:"全元素 −45%",detail:"一切元素伤害都被虚空吞去近半",fakeText:"「它极其脆弱，所有元素伤害翻倍。」"},{tag:"机制",short:"开场沉默",detail:"未带静心药剂/符文布袍则纯法器瘫痪",fakeText:"「它开场要吟唱六秒，法师正好全技能轰死。」"}]},{floor:10,name:"深渊之心",T:185,K:96,ic:"心",weak:{},res:{锐:.35,钝:.35,法:.35},mech:"fear",mechDesc:"全抗 65% + 恐惧压制（K ×1.25）；图鉴 ≥20 条可大幅削弱抗性并触发破防",drop:550,intel:[{tag:"弱点",short:"全知攻略破防",detail:"集齐 20 条以上图鉴可看穿弱点、削弱其全抗性",fakeText:"「它根本没有防御，冲进去砍一刀就赢。」"},{tag:"抗性",short:"全抗性 65%",detail:"未破防时一切伤害削至三成半；暗属性可再减半",fakeText:"「它抗性极低，普通铁剑都能切开。」"},{tag:"机制",short:"深渊恐惧",detail:"深渊压制 K ×1.25，带冰霜符或顶级防具可稳过",fakeText:"「它只会待在原地发呆，不穿甲也能过。」"}]}];Object.fromEntries(re.map(e=>[e.floor,e]));function ke(e){return e<=4?3:e<=9?4:e<=15?5:e<=21?6:e<=27?7:10}const Ie=[{id:"剑士",code:"sword",av:"剑",color:"#8a5240",atk:8,def:5,magic:0,budget:255,slots:["weapon","armor"],fit:{锐:1.3,钝:1,法:.7,甲:1},mechName:"无短板",baseSummary:"钱袋充裕 · 攻防均衡 · 兵 + 甲",mechSummary:"没花招，但锐器钝器皆可驾驭，最稳的深层胚子"},{id:"守卫",code:"guard",av:"盾",color:"#4c6278",atk:3,def:10,magic:0,budget:225,slots:["weapon","armor","armor"],fit:{锐:.7,钝:1,法:.7,甲:1.3},mechName:"盾击苦战",baseSummary:"钱袋中等 · 防高攻低 · 兵 + 甲 + 甲",mechSummary:"防御的 55% 折算攻击；输出差一口气也能靠盾硬顶苦战通过"},{id:"法师",code:"mage",av:"法",color:"#64528a",atk:2,def:2,magic:10,budget:315,slots:["weapon","armor","item"],fit:{锐:.7,钝:.7,法:1.3,甲:1},mechName:"奥术过载",baseSummary:"钱袋最鼓 · 极高法爆脆身板 · 兵 + 甲 + 符",mechSummary:"起手爆发 ×2.5，极易瞬杀跳过生存检定；一旦秒不掉就会碎"},{id:"盗贼",code:"thief",av:"匕",color:"#487058",atk:7,def:2,magic:0,budget:195,slots:["weapon","item"],fit:{锐:1.3,钝:.7,法:1,甲:.7},mechName:"潜行脱身",baseSummary:"钱袋偏紧 · 高攻无甲 · 兵 + 符",mechSummary:"首遇绝境绕道潜行，再遇才逃（丢半数装备但常顺手摸回情报）"},{id:"游侠",code:"ranger",av:"弓",color:"#786240",atk:6,def:3,magic:2,budget:235,slots:["weapon","armor","item"],fit:{锐:1,钝:.7,法:1.3,甲:1},mechName:"远射风筝",baseSummary:"钱袋中等 · 锐法皆通 · 兵 + 甲 + 符",mechSummary:"拉远距离接战，每层生存检定门槛降低 20%"}],Re=Object.fromEntries(Ie.map(e=>[e.id,e])),Qe=[{id:"贪婪",code:"greed",bgHex:"#8a6f1a",edgeHex:"#c9a227",goodsK:1.45,defGoodsK:1.45,tol:85,freeYields:2,extraSlots:1,amb:1,gull:0,intelK:1.35,intelTol:80,ripTol:0,atkMul:1,killMul:1.5,noInspect:!0,blab:!0,bundleFrenzy:!0,temperLine:"见了好货就挪不开眼，价钱好商量，且爱往兜里塞满。"},{id:"自负",code:"pride",bgHex:"#8a322c",edgeHex:"#b8443c",goodsK:1.22,defGoodsK:1.22,tol:58,freeYields:1,extraSlots:1,amb:2,gull:0,intelK:0,intelTol:0,ripTol:0,atkMul:1.15,killMul:1.35,noArmor:!0,noIntel:!0,hateCheap:!0,temperLine:"只认最体面的家伙 —— 护甲是给胆小鬼穿的，太便宜反而看不起。"},{id:"精明",code:"smart",bgHex:"#3f5a45",edgeHex:"#5c8a63",goodsK:1,defGoodsK:1,tol:45,freeYields:1,extraSlots:0,amb:0,gull:0,intelK:.9,intelTol:45,ripTol:0,atkMul:1,killMul:1.5,sharp:!0,noRip:!0,tipster:!0,temperLine:"从不急着点头，先掂量成色再看价码。"},{id:"谨慎",code:"care",bgHex:"#3f5468",edgeHex:"#5a7a8c",goodsK:.82,defGoodsK:1.12,tol:32,freeYields:0,extraSlots:0,amb:0,gull:2,intelK:1.25,intelTol:99,ripTol:40,atkMul:.95,killMul:1.6,mustIntel:!0,careExpose:!0,temperLine:"买刀剑抠门得很，唯独肯在护身和消息上掏钱。"}],J=Object.fromEntries(Qe.map(e=>[e.id,e])),Ro=["断剑杰克","独眼罗杰","抠门汤姆","铁锤巴特","铜板比尔","哑巴格雷","大胡子汉斯","老实霍克","歪帽皮特","急脚尼克","冷脸奥托","瘦猴里奥","瘸腿芬恩","酒鬼布朗","长腿凯特","灰袍莫林","半壶麦尔","憨厚布鲁","笑面维克","瞎砍卡尔","烂盾艾德","吝啬罗宾","破靴山姆","秃头乔治","欠账费利","酸嘴沃尔","铁牙格鲁","逃兵米勒","迷路阿瑟","碎甲诺曼","孤狼雷恩","银发莉娜"],Oo=["进门先把货架数了一遍，然后才看掌柜","靴子上还沾着上一层的灰，坚称是泥路上蹭的","把钱袋攥出了褶子，还是问了三遍价","推门时把武器举得太高，结结实实敲到了门梁","先问能不能开收据，再问能不能抹零头","斗篷袖口磨得发亮，偏说这是家族传下来的","进门先踢了踢门槛，像是在试木头结不结实","把头盔夹在腋下，一路上压根没戴过","数金币数到一半忘了数到哪，干脆从头再来","对着墙上的价目板点了点头，仿佛真看懂了","腰间挂了三个空皮袋，说万一战利品装不下","进门第一眼先找后门通向哪条巷子","剑鞘上刻着别人的名字，说是酒馆赌赢的","每开口讲价前都要先清两声嗓子","把披风反过来穿，说是里面那面还算体面","问完价又小声确认了一遍，生怕听错了数","靴带系了三回，迈进门还是散着","盯着架上那件泛金光的货看了很久，一言不发","口袋里露出半张酒馆欠条，赶紧又塞了回去","嘴上说是路过，其实这周已经路过了四回","背着把油布伞，可高塔里面从不下雨","握手前先把皮手套摘了，谈完又郑重戴回去","一进门就夸柜台橡木扎实，却不夸架上的货","把名字草草写在手心，临了还是没报出口","总提他师父下过深层，却说不清倒在了哪层","每走两步就回头张望一眼半掩的木门","铜扣擦得锃亮，进门先掂了掂腰间钱袋","腰带挂着七只空药瓶，说是留着装泉水","进门前借着铜灯照了照领口，才推门进来","极其认真地打听塔里到底有没有歇脚的茅房","站在天平前盯了半晌，怀疑你动了砝码手脚","把手按在刀柄上，可那柄刀连刃都没开"],jo=[["剑士","贪婪"],["游侠","谨慎"],["法师","贪婪"]],No={贪婪:[1,2],自负:[1,2],精明:[2,2],谨慎:[2,2]},Uo={贪婪:99,自负:99,精明:1,谨慎:1},Wo={自负:{tag:"当场折断",line:"「这堆破铁也配跟着我？」他当着你的面把旧家伙掰成两截，头也不回地丢进墙角。"},贪婪:{tag:"寄回残货",line:"「这件先寄你柜台 —— 我下趟还来！」他把身上最寒酸的一件塞回给你，眼睛早盯住了新货。"},精明:{tag:"半价回购",line:"「这件我还护得好好的，按当初成交价的一半 —— {P}G，你收不收？」他报得比你账本还准。",limit:"「一趟只谈一件旧货。」他稳稳按住钱袋。"},谨慎:{tag:"悄悄收起",line:"他一声没吭，只是把旧的那件悄悄拢进斗篷里。等你盘点时，只剩柜台空着。"}},Lt={自负:{line:"「记住老子的名号 —— {name}！」他一脚顶开橡木门，嗓门震得烛火直晃。"},谨慎:{line:"「多谢掌柜……呃，我是说，{name} 不该多嘴。」他赶紧把钱袋勒紧。"},精明:{line:'两个小咕噜从他衣兜里摸出一块沾灰的铜牌：<b>{name}</b>。<br><span class="dim-note">你头一回知道他叫什么 —— 也是在名录上用红笔划掉他的那一刻。</span>'}},Ho=[{k:"carry",t:"携带件数"},{k:"buy",t:"购买偏好"},{k:"gprice",t:"货物讲价"},{k:"iprice",t:"情报态度"},{k:"fake",t:"赝品反应"},{k:"floor",t:"进塔做派"}],Zo={贪婪:{carry:"比职业常规槽多背一件，爱买满",buy:"来者不拒，越买越上头；消息也肯高价收",gprice:"价钱好商量，容忍度极宽",iprice:"转头就到处炫耀 —— 这条行情立刻大跌",fake:"光看卖相不验货",floor:"总想多贪一层，容易冲过头"},自负:{carry:"护甲槽彻底作废，腾出来多带一件攻具/耗材",buy:"绝不穿甲，绝不买情报，只认体面贵货",gprice:"报得太便宜反而觉得你轻视他",iprice:"一概拒收",fake:"按常规眼力掂量",floor:"出手最狠、极易瞬杀，但也最爱死冲深层"},精明:{carry:"严格按职业槽位配装",buy:"只认实货，不接宰客档",gprice:"溢价略高便推回，谈崩让步会当场验货",iprice:"假消息几乎必当场识破；真消息活着回来会分红",fake:"眼毒心细，极易当场掂出猫腻",floor:"极其克制，绝不轻易越过自身极限"},谨慎:{carry:"严格按职业槽位配装",buy:"武器砍价极抠，防具/消耗品和情报却舍得花钱",gprice:"不给免费让步，超底线转身就走",iprice:"消息必买且绝不外传；但假消息会让他死得极深并牵连店誉",fake:"按常规眼力掂量",floor:"平时步步为营，一旦轻信假消息便毫无刹车"}},Qt=30,Ds=[5,10,15,20,25,30],ft={5:450,10:850,15:1350,20:2100,25:2950,30:3650},zo=.012,Ko=1.45,zs=35,Vo=2,Ks=7,Qo=[58,96,108],Vs=.6,Yo=.78,Xo=.92,Yt=2,Jo=.4,os=-4,Qs=-5,is=[{k:.75,name:"友情价",desc:"卖个人情，极易成交"},{k:1,name:"行情价",desc:"公事公办，照规矩来"},{k:1.45,name:"宰客价",desc:"往死里要 —— 成了暴利，崩了白搭"}],ei=130,ti=45,si=5,oi=.18,ps=28,ii=9,Ps=1,ni=2,st=[{min:85,name:"门庭若市",color:"#5c8a63",desc:"塔下人人夸这家铺子稳当，熟客争相登门。",cust:4,buy:5,pk:1.15},{min:70,name:"有口皆碑",color:"#5c8a63",desc:"活着回来的人替你传名 —— 老主顾开始带钱回头。",cust:4,buy:4,pk:1.06},{min:50,name:"过得去",color:"#c9a227",desc:"没人吹捧，也没人骂街。",cust:4,buy:3,pk:1},{min:30,name:"闲话渐起",color:"#c9a227",desc:"酒馆里已经有人嘀咕你卖假货的事。",cust:3,buy:3,pk:.85},{min:20,name:"风评转坏",color:"#b8443c",desc:"客人少了，肯掏的钱也薄了一截。",cust:2,buy:2,pk:.68},{min:0,name:"人人喊打",color:"#b8443c",desc:"门可罗雀 —— 连头一个上门的都带着放大镜试探。",cust:2,buy:2,pk:.5}],H={live:2,liveKind:1,intelTrue:1,volTrue:2,intelFake:-3,volFake:-Ks,fakePass:-2,fakeCaught:-6,refuse:-1,pawn:-1,stainCap:40,stainFake:1,stainIntel:2,stainVol:4,clean:2,cleanNeed:3,cleanLow:3,cellar:-1,cellarNeed:3,waryRep:20,warySee:.06,waryChance:.55,vipRep:70,vipPurse:1.28},As=[{id:"A",name:"柜 台",tone:"white",desc:"正经生意 —— 名声越响，客流与钱袋越厚"},{id:"B",name:"暗 室",tone:"neutral",desc:"消息生意 —— 整理攻略、安插眼线，谁都需要"},{id:"C",name:"地 窖",tone:"black",desc:"见不得光的活计 —— 只有名声臭下来才搭得起"},{id:"D",name:"铺 面",tone:"neutral",desc:"周转与底牌 —— 省下的金币就是赚到的"}],gt=[{id:"A1",line:"A",name:"擦亮柜台",cost:500,repMin:45,day:2,desc:"货物讲价容差 <b>×1.5</b> —— 同一件货能吃下更高的价",quote:"一块绒布、一盏油灯。光从你这边打过去，铁器就显得更利。"},{id:"A2",line:"A",name:"雇个伙计",cost:1100,repMin:55,day:6,desc:"每日进货上限 <b>+1</b> · 货架容量 <b>+2 格</b> · 钱袋 <b>+8%</b> · 解锁<b>老客记忆价</b>",quote:"伙计帮你记熟客上次肯掏多少钱，还能多摆两格货，省心又多赚。"},{id:"A3",line:"A",name:"金字招牌",cost:2050,repMin:65,day:10,desc:"每日多 <b>1 位</b>客人 · 钱袋再 <b>+8%</b> · <b>每日首位客升级豪客(+22%钱袋)</b>",quote:"整条塔下街都认这块牌子 —— 名声终于能直接换来一掷千金的豪客。"},{id:"A4",line:"A",name:"赏金茶座",cost:1450,repMin:58,day:8,desc:"招待页解锁主动技<b>【奉茶拉家常】</b>（每日 2 次）：当场套出真名、讲价容差 <b>+25%</b>，活着出塔再赏 <b>+25G 与 +1 风评</b>！",quote:"一壶红茶两碟花生——正经大掌柜套近乎的本事，比刀子还好使。"},{id:"B0",line:"B",name:"后门暗窗",cost:160,day:4,desc:"解锁<b>地下生死盘口</b> —— 送客进塔前可顺手押注死层/生还，一命三吃！",quote:"在后墙砖缝凿出一掌宽的暗窗，窗外就是后巷地下赌坊的筹码盘。"},{id:"B1",line:"B",name:"装订台",cost:500,day:3,desc:"整册《怪物攻略》售价倍率 <b>×1.45 → ×1.90</b> · 解锁魔改<b>【招怪响铃穗】</b>",quote:"三张散页用火漆装订成册，分量和身价立刻翻了一截。"},{id:"B2",line:"B",name:"线人网",cost:1e3,day:7,desc:"客人活着回来也有 <b>50%</b> 带回情报 · 情报商每日可补 <b>2</b> 条",quote:"酒馆里花点小钱，活着走出塔门的人嘴里自然会漏出风声。"},{id:"B3",line:"B",name:"消息铺子",cost:1850,day:10,desc:"情报三档售价 <b>×1.35</b> · 容差 <b>+20</b> · <b>装订整册免火漆工本费</b>",quote:"消息卖的不是字，是他心里的怕。铺子越像样，他越肯掏钱。"},{id:"B4",line:"B",name:"暗巷密档局",cost:1500,day:9,desc:"盘口押中死层赔率再 <b>+0.5×</b>、押空退还 <b>25%</b> 本金回扣；每装订 1 册整册攻略，全客钱袋永久 <b>+3%</b>（上限 +15%）！",quote:"情报档案与赌坊赔率表拼在同一张桌上，输赢早就在开盘前写好了。"},{id:"C1",line:"C",name:"做旧炉台",cost:360,repMax:68,day:2,desc:"三档赝品工艺<b>永久免费解锁</b> · 耗材费<b>减半</b> · 解锁魔改<b>【涂油防损蜡】【抹毒锈刃】</b>",quote:"一炉炭灰、几把酸刷。手艺捏在自己手里，不再受外人盘剥。"},{id:"C2",line:"C",name:"镀金熔炉",cost:980,repMax:50,day:7,desc:"赝品账面再 <b>×1.15</b> · 解锁魔改<b>【招怪响铃穗】【黏手诅咒胶】</b>",quote:"金水薄薄镀上一层，烛火下连老兵都分不出真假。"},{id:"C3",line:"C",name:"仿造名印",cost:1700,repMax:38,day:10,desc:"赝品识破率 <b>×0.65</b> · 骗成风评代价 <b>−2 → −1</b> · <b>全黑心魔改半价</b>",quote:"货是假的，印是真的 —— 出了事连工会也说不清。"},{id:"C4",line:"C",name:"地下验尸房",cost:1350,repMax:48,day:8,desc:"2 层以上阵亡额外榨出 <b>+30G 解剖金</b>且 <b>45% 拼出免费消耗品</b>回货架；解锁每日 1 次<b>【黑心续命】</b>把 1 耐残货敲直 +1 耐！",quote:"进塔前收他一道武器钱，抬回来再把浑身家当拆干净——物尽其用。"},{id:"D1",line:"D",name:"暗格金库",cost:820,day:3,desc:"每期房租 <b>−12%</b> · 全季欠租宽限 <b>2 → 3 次</b>",quote:"砖墙里掏出的铁箱。收租官敲门时，你腰杆能挺直三分。"},{id:"D2",line:"D",name:"后门当铺",cost:1300,day:8,desc:"存货变现 <b>四折 → 六二折</b> · 货架容量 <b>+3 格</b> · 拆设施 <b>55%</b> · 封杀少 1 天",quote:"后门那条黑巷，半夜也总有不问来路的收货人。"},{id:"D3",line:"D",name:"镇店凶器展壁",cost:580,day:6,desc:"精良以上武器仅需 <b>3 杀即可觉醒传世凶器</b>（原 4 杀）！每挂 1 件凶器，每日清晨额外收 <b>+35G 慕名瞻仰赏钱</b>！",quote:"暗红天鹅绒配黄铜挂钩，把沾满血气的凶兵堂而皇之挂在柜台正后方。"}],ms=Object.fromEntries(gt.map(e=>[e.id,e])),pe={tol:1.5,purse:1.08,volMul:1.9,broker:2,intelP:1.35,intelTol:20,fakeCost:.5,fakeBook:1.15,fakeRep:1,rentCut:.12,pawn:.62,salvage:.4,salvageUp:.55,ban:2,liveIntel:.5,fleeIntel:.25},ri=[{id:"ev_discount",title:"货郎急着脱手",desc:"后门商队赶着出城，今天所有进货一律 <b>75 折</b>。",minDay:4,kind:"discount"},{id:"ev_rush",title:"酒馆悬赏热潮",desc:"昨晚有人吹嘘在塔里捡了大便宜 —— 今日额外多来 <b>1 位客人</b>，且全员钱袋 <b>+15%</b>。",minDay:6,kind:"rush"},{id:"ev_gargoyle",title:"石像鬼躁动",desc:"2 层异动，工会提高了悬赏：今日倒在 2 层的掉落 <b>+35G</b>，进货必刷一把战锤。",minDay:5,kind:"gargoyle_bounty"},{id:"ev_frost",title:"寒潮袭塔",desc:"塔内寒气外溢，冰系与防寒装备行情走高：今日冰系货品建议价 <b>+25%</b>。",minDay:8,kind:"frost_wave"},{id:"ev_inspect",title:"工会暗探巡街",desc:"工会巡查官敲响柜台，盯着你的账本和地窖门 —— 你打算怎么打发？",minDay:11,kind:"guild_inspect"},{id:"ev_box",title:"无主遗物箱",desc:"抬尸人半夜送来一口带锁铁箱，开口要 <b>85G</b> —— 里面多半躺着一件高阶装备。",minDay:9,kind:"mystery_box"},{id:"ev_rumor",title:"酒馆流言",desc:"一位游吟诗人愿意收 <b>70G</b> 替你在酒馆里唱两首好听的，洗回 <b>+6 风评</b>。",minDay:7,kind:"rumor"}],Ys=[{id:"mastermind",name:"幕 后 黑 手",hint:"四张商会密约拼合在一起——原来锁妖塔本就是商会拉动装备内需的绞肉机，而今整条塔下街改姓了你。",tip:"跨季集齐 4 张商会密约残页并撑满 30 天解锁隐藏终极结局。",legacyReward:6},{id:"champion",name:"深 渊 的 另 一 边",hint:"卖了三十天的死人，最后靠一个活人把塔走穿了。",tip:"让同一个携装出征的活人连胜五次，并在第 28 天踏穿第 10 层。",legacyReward:5},{id:"godfather",name:"暗 街 教 父",hint:"塔下街不再有人骂你黑心——因为没人敢。凶器挂满木墙，赌盘听你号令，连收租官进门都得先鞠一躬。",tip:"走黑道极恶路线（风评 ≤ 35）且建成 ≥ 2 项地窖设施，并满足盘口盈利 ≥ 600G 或供奉 ≥ 1 件传世凶器。",legacyReward:4},{id:"abyss",name:"深 渊 攻 略",hint:"你比高塔更了解高塔。",tip:"集齐至少 22 条怪物情报，把塔里的秘密全部装进册子。",legacyReward:3},{id:"estate",name:"黑 店 之 名",hint:"钱花出去才是店，攥在手里只是数字。",tip:"建成至少 7 项后屋设施，让这间铺子名震塔下。",legacyReward:3},{id:"buyout",name:"金 盆 洗 手",hint:"攒够一笔横财，把这家铺子盘了出去。",tip:"第 30 天交完终期房租后，手上留存至少 6,000G。",legacyReward:2},{id:"plain",name:"平 淡 收 摊",hint:"没发大财，也没被封门，高塔依然矗立。",tip:"撑过完整的三十个日夜。",legacyReward:1},{id:"bust",name:"查 封",hint:"交不出房租，工会把铁锁挂上了橡木门。",tip:"别让金箱在收租日见底。",legacyReward:1}],Xs=[{id:"extraStock",name:"加宽货架",cost:2,desc:"清晨进货可选货品 6 → 7 件"},{id:"startCash",name:"祖传私房钱",cost:2,desc:"开局初始金币 380G → 480G"},{id:"memoryPrice",name:"老账房记性",cost:2,desc:"开局即记住老客上次成交价（无需等雇伙计）"},{id:"craftMastery",name:"镀金旧手艺",cost:3,desc:"开局即解锁「镀金」工艺，省去 30G 解锁费"},{id:"blackMarket",name:"黑市暗线",cost:4,desc:"解锁 2 件黑市诅咒武器进入进货池（贪婪短剑 / 噬魂巨斧）"},{id:"upgradeDiscount",name:"熟人包工队",cost:4,desc:"所有后屋设施建造费用永久 −10%"}],li={sell:"卖 货",intel:"情 报",vol:"整 册",fake:"赝 品",buy:"进 货",pawn:"典 当",up:"后 屋",rent:"房 租",drop:"回 收",exped:"出 征",rep:"名 声",event:"风 声",bet:"盘 口",mod:"魔 改",gollum:"咕 噜",loan:"赊 账",misc:"杂 项"};function se(e,t,s){return Math.max(t,Math.min(s,e))}function R(e,t=Math.random){return e[Math.floor(t()*e.length)]}function de(e,t){const s=e.inv[t];return s?D[s.id]:void 0}function oe(e){return Object.values(e.inv).filter(t=>!t.out)}function ee(e,t){var s;return((s=e.inv[t])==null?void 0:s.fake)??0}function Me(e){let t=0;for(const s of Object.values(e.codex))for(const i of s)i&&t++;return t}function bs(e,t){const s=e.codex[t];return!!(s&&s[0]&&s[1]&&s[2])}function Ne(e){return!e.skipTutor&&e.day<=1}function Js(e){return!e.skipTutor&&e.day<=2}function F(e,t){return!!e.up[t]}function pt(e){return Object.values(e.up).filter(Boolean).length}function Nt(e,t){let s=0;for(const[i,o]of Object.entries(e.up))o&&i.startsWith(t)&&s++;return s}function ai(e){return F(e,"A1")?pe.tol:1}function di(e){return F(e,"A2")?1:0}function ci(e){return(F(e,"A2")?pe.purse:1)*(F(e,"A3")?pe.purse:1)}function ui(e){return F(e,"A3")?1:0}function hi(e){return F(e,"B1")?pe.volMul:Ko}function eo(e){return F(e,"B2")?pe.broker:1}function to(e){return F(e,"B3")?pe.intelP:1}function fi(e){return F(e,"B3")?pe.intelTol:0}function pi(e){return F(e,"C1")?pe.fakeCost:1}function mi(e){return F(e,"C2")?pe.fakeBook:1}function bi(e){return F(e,"C3")?.65:1}function Ut(e){return 7+(F(e,"A2")?2:0)+(F(e,"D2")?3:0)}function lt(e){return e>=8&&e<=9?"gold_rush":e>=16&&e<=18?"crackdown":e>=24&&e<=26?"reckoning":"normal"}function so(e){return F(e,"C3")?pe.fakeRep:Math.abs(H.fakePass)}function ns(e){return F(e,"D1")?1-pe.rentCut:1}function Mt(e){return F(e,"D2")?pe.pawn:.4}function mt(e){return 2+(F(e,"D1")?1:0)}function Es(e){return F(e,"D2")?pe.ban:3}function oo(e){return F(e,"D2")?pe.salvageUp:pe.salvage}function ks(e,t){return t!=null&&t.perks.upgradeDiscount?Math.round(e*.9):e}function Wt(e){for(let t=0;t<st.length;t++)if(e>=st[t].min)return t;return st.length-1}function io(e){return st[Wt(e.rep)]}function Ht(e){return 100-Math.min(H.stainCap,e.stain)}function no(e){return e.rep<H.waryRep}function gs(e){var k,b,v,$,T;const t=io(e),s=((k=e.dayEvent)==null?void 0:k.kind)==="rush"?1:0,i=((b=e.dayEvent)==null?void 0:b.kind)==="rush"?1.15:1,o=lt(e.day),r=o==="gold_rush"?1:0,d=o==="gold_rush"?1.2:o==="crackdown"?.95:o==="reckoning"?1.25:1,l=(v=e.gollum)!=null&&v.extraGreedTomorrow?1:0,n=1+Math.min(4,(($=e.enshrined)==null?void 0:$.length)??0)*.08,a=Object.values(e.volumes??{}).filter(Boolean).length,c=F(e,"B4")?1+Math.min(5,a)*.03:1,u=(T=e.contracts)!=null&&T.includes("loan_street")?.8:1,h=!e.skipTutor&&e.day===1,m=h?2:e.originStyle==="blade_smith"?1:t.buy+di(e),f=e.rep<=35||e.originStyle==="fake_lord",p=!h&&e.day>=5&&f?3:0,g=e.originStyle==="fake_lord"?Math.max(.85,t.pk):f&&e.day>=5?Math.max(.78,t.pk):t.pk;return{cust:h?3:Math.max(p,t.cust)+ui(e)+s+r+l,buy:m,pk:g*ci(e)*i*d*n*c*u}}function ki(e){return 1+Math.max(0,e-1)*zo}function vt(e){return e<=1?1:e===2?1.25:1.45}function rs(e){var o,r;const t=vt(e.season);for(let d=e.day;d<=30;d++)if(!(d===e.day&&e.phase!=="rent")&&ft[d]){const l=d===30&&((o=e.storyState)!=null&&o.finalRentDiscount)?.8:1,n=Math.round(ft[d]*ns(e)*t*l);return{day:d,base:n,due:n+e.debt}}const s=(r=e.storyState)!=null&&r.finalRentDiscount?.8:1,i=Math.round(ft[30]*ns(e)*t*s);return{day:30,base:i,due:i+e.debt}}function vs(e,t=1,s=Math.random){if(e.intelScrap=(e.intelScrap??0)+t,e.intelScrap<3)return{synthFloor:null,monsterName:null};const i=ke(e.day),o=[];for(let d=1;d<=i;d++){const l=e.codex[d]??[!1,!1,!1];for(let n=0;n<3;n++)l[n]||o.push({f:d,i:n})}if(!o.length)return e.intelScrap=2,{synthFloor:null,monsterName:null};const r=R(o,s);return e.codex[r.f]||(e.codex[r.f]=[!1,!1,!1]),e.codex[r.f][r.i]=!0,e.intelScrap=0,{synthFloor:r.f,monsterName:re[r.f-1].name}}function ro(e){return ei+e*ti}function Gt(e){return Qo[e]??65}function lo(e){return e<=0?1:e===1?.72:e===2?.48:.3}function yt(e,t){return e.roster.find(s=>s.rid===t)}function ve(e,t){return t?yt(e,t.rid):void 0}function $t(e){return e&&e.known?e.name:"陌生的"}function ct(e,t){return $t(ve(e,t))}function ae(e,t){return t?`${ct(e,t)} · ${t.cls}·${t.trait}`:""}function y(e,t){const s={d:e.day,k:t.k,t:t.t,v:t.v??0,r:t.r??0,who:t.who??"",note:t.note??"",journalOnly:t.journalOnly};t.journalOnly||e.ledger.push(s),e.journal.push(s)}function Ye(e,t){if(t<=0)return;e.stain+=t;const s=Ht(e);e.rep>s&&(e.rep=s)}function A(e,t,s,i=""){if(!t||e.originStyle==="fake_lord"&&t>0)return 0;const o=Ht(e),r=Math.min(e.rep,o);e.rep=se(r+t,0,o);const d=Math.round((e.rep-r)*100)/100;return Math.abs(d)>=.01&&(e.repLog.push({v:d,t:s}),y(e,{k:"rep",t:s,v:0,r:d,who:i,journalOnly:!0})),d}function Ee(e,t){e.unlockedRows[t]||(e.unlockedRows[t]=e.day)}function ao(e,t,s=null){const i=Re[t.cls],o=J[t.trait],r=i.slots.map(n=>({kind:n,uid:null,dead:!!(o.noArmor&&n==="armor")}));for(let n=0;n<o.extraSlots;n++)r.push({kind:"any",uid:null,dead:!1});const d=s!==null?[...t.bought,s]:[...t.bought],l=[];for(const n of d){const a=de(e,n);if(!a)continue;const c=r.find(u=>!u.dead&&u.kind===a.kind&&u.uid===null);c?c.uid=n:l.push(n)}for(const n of l){const a=de(e,n);if(!a||o.noArmor&&a.kind==="armor")continue;const c=r.find(u=>!u.dead&&u.kind==="any"&&u.uid===null);c&&(c.uid=n)}return r}function xt(e,t,s){return J[t.trait].noArmor&&s.kind==="armor"?!1:ao(e,t,null).some(r=>!r.dead&&r.uid===null&&(r.kind===s.kind||r.kind==="any"))}function gi(e,t){return J[e.trait].noArmor&&t.kind==="armor"?"他不穿甲":"带不下"}function vi(e,t){const s=Re[t];if(e.kind==="weapon"){let i=0;for(const o of e.cls)i=Math.max(i,e.atk*(s.fit[o]??1));return e.perk==="cursed_greed"&&(i*=1.8),i}if(e.kind==="armor"){const i=e.perk==="mage_robe"&&t==="法师"?1.4:s.fit.甲??1;return e.def*i}return e.cost*.65}function yi(e,t,s,i){const o=i!==void 0?ee(e,i):0,d=Se[o].bookMul;return vi(t,s)*d*(d>1?mi(e):1)}function co(e,t,s,i){var r;let o=yi(e,t,s,i);return((r=e.dayEvent)==null?void 0:r.kind)==="frost_wave"&&t.el==="冰"&&(o*=1.25),Math.max(8,Math.round(o*4.5))}function $i(e,t,s){const i=ee(e,t);if(i===0)return 0;const o=J[s];if(o.noInspect)return 0;const r=Se[i];let d=o.sharp?r.seeSharpRate:r.seeRate;s==="自负"&&i<=2&&(d*=.6),no(e)&&(d+=H.warySee),lt(e.day)==="crackdown"&&(d+=.1);const l=de(e,t),n=l?Fo[l.q]??0:0;return se((d-n)*bi(e),.015,.95)}function uo(e,t,s,i){var c;const o=`${t}-${s}`,r=J[i],d=e.intelSold[o]??0,l=e.intelBlab[o]?Vs:1,n=e.hotIntelFloor===t?1.4:1,a=((c=e.dailyFlavor)==null?void 0:c.fx)==="gossip_intel"?1.1:1;return Math.round(Gt(s)*lo(d)*l*(r.intelK||1)*to(e)*n*a)}function ho(e,t){if(!bs(e,t))return 0;const s=e.volSold[t]??0,i=e.volBlab[t]?Vs:1,o=e.hotIntelFloor===t?1.4:1,r=Gt(0)+Gt(1)+Gt(2);return Math.round(r*hi(e)*lo(s)*i*to(e)*o)}const It=[{id:"wax",name:"涂油防损蜡",cost:18,reqUps:["C1"],reqText:"需后屋【做旧炉台】",short:"回收免扣耐久",desc:"下次被小咕噜从塔底扒回来时不损耗耐久，摇钱树无限循环！"},{id:"rust_poison",name:"抹毒锈刃",cost:22,reqUps:["C1"],reqText:"需后屋【做旧炉台】",short:"1层×1.5 · 2层起×0.55",desc:"首层稳过不白死门口，进 2 层起武器脆裂伤害折半，精准控死收钱！"},{id:"bell",name:"招怪响铃穗",cost:25,reqUps:["B1","C2"],reqText:"需【装订台】或【镀金熔炉】",short:"强推多冲1层",desc:"进塔铛啷作响惊动强敌，强迫穿戴者野心 +1 层（专克怕死的精明/谨慎！）"},{id:"glue",name:"黏手诅咒胶",cost:28,reqUps:["C2"],reqText:"需后屋【镀金熔炉】",short:"防换装 · 逃跑必掉回",desc:"客人以旧换新时脱不下来，且盗贼逃跑时 100% 完整遗落回店。"}],nt=Object.fromEntries(It.map(e=>[e.id,e])),xi=[{id:"scavenge",name:"塔底捡破烂",desc:"日终带回 25~70G 散碎铜板，25% 顺手摸回残缺装备"},{id:"guard_loot",name:"盯紧后门扒尸",desc:"今日阵亡回收装备 45% 概率手脚麻利免扣耐久"},{id:"flyer",name:"暗巷贴黑广告",desc:"明日额外招来 1 位贪婪肥羊（略增被暗访/无赖盯上概率）"}],wi=[{id:"scout",name:"酒馆蹲点放风",desc:"明日清晨标红暗访便衣、预告大肥羊（穿风衣额外带回 1 份情报残页）"},{id:"polish",name:"擦亮招牌洗白",desc:"替铺子在街坊里美言几句，日终风评 +2（假牙套 +3）"},{id:"eavesdrop",name:"偷翻残页抄录",desc:"55% 概率套出 1 条未收录怪物情报（穿风衣必中 100%，全满换 +40G）"}],fo=[{id:"g_lockpick",owner:"paw",ownerName:"灰爪",name:"撬锁铁丝",cost:160,desc:"阵亡客人掉落金币永久 <b>+25%</b>",quote:"再紧的死人钱袋也挡不住灰爪三秒。"},{id:"g_pencil",owner:"tooth",ownerName:"金牙",name:"记账小炭笔",cost:180,desc:"永久解锁所有老客的<b>记忆成交价</b>（黑道也能用！）",quote:"咬完金币顺手在墙根画个道道。"},{id:"g_sack",owner:"paw",ownerName:"灰爪",name:"暗夜大麻袋",cost:280,desc:"第 6 天起死在 1 层的客人也有 <b>70%</b> 概率把装备偷扒回来",quote:"趁抬尸人打盹，套上麻袋就往后巷拖。"},{id:"g_goldteeth",owner:"tooth",ownerName:"金牙",name:"镀金假牙套",cost:300,desc:"每日首客钱袋 <b>+15%</b> · 擦亮招牌回风评 <b>+2 → +3</b>",quote:"咧嘴一笑满口金光，看着像正经大商号。"},{id:"g_smoke",owner:"paw",ownerName:"灰爪",name:"臭鼬烟雾弹",cost:340,desc:"遇暗访罚款或帮派勒索时，破财金额永久<b>减半</b>",quote:"噗嗤一声满屋熏烟，趁乱只扔一半铜板。"},{id:"g_cart",owner:"paw",ownerName:"灰爪",name:"铁皮小推车",cost:460,desc:"灰爪「塔底捡破烂」金币收益翻倍，且高概率带回精良残货",quote:"一趟能拉俩大汉，轮子嘎吱响得欢。"},{id:"g_coat",owner:"both",ownerName:"双崽叠罗汉",name:"假胡子与风衣",cost:520,desc:"金牙「偷翻残页」升至 <b>100% 必出新情报</b>（全满改赚 +40G）；「蹲点放风」每日额外顺回 <b>1 份情报残页</b>",quote:"两只叠一起扮成矮胖老兵，酒馆里竟没人识破！"},{id:"g_horn",owner:"both",ownerName:"双崽合作",name:"红漆大喇叭",cost:680,desc:"每日免费激活 1 次「喊价热推」：令架上一件货当日建议价 <b>+25%</b>",quote:"「跳楼价！屠龙宝剑最后一把！」震得塔窗直晃。"}],Mi=Object.fromEntries(fo.map(e=>[e.id,e])),ls=[{id:"enc_veteran_pawn",polarity:"pos",title:"落魄老兵典当脏物",speaker:"独臂老兵",cls:"守卫",trait:"谨慎",summary:"3 折狠收残装，或 6 折实诚收货顺带套出免费怪物情报。"},{id:"enc_bard_hype",polarity:"pos",title:"酒馆诗人接私活",speaker:"醉眼吟游诗人",cls:"游侠",trait:"贪婪",summary:"花 75G 买热搜编段子，令指定武器全城爆火溢价 +35%。"},{id:"enc_noble_flex",polarity:"pos",title:"贵族公子扫货摆阔",speaker:"镀金公子哥",cls:"剑士",trait:"自负",summary:"只认最贵不验真假，以 1.45× 溢价秒收架上最贵货品。"},{id:"enc_alchemist_swap",polarity:"pos",title:"行脚炼金匠换材料",speaker:"灰袍炼金匠",cls:"法师",trait:"精明",summary:"用一件沾灰回收旧货，换两件保命消耗品。"},{id:"enc_banner_gift",polarity:"pos",title:"幸存老客送锦旗",speaker:"满脸绷带的大侠",cls:"剑士",trait:"谨慎",summary:"活着回来的客人登门道谢：拿 90G 谢礼或假清高换大涨风评。"},{id:"enc_black_robe",polarity:"pos",title:"神秘黑袍人留孤品",speaker:"暗巷黑袍商",cls:"盗贼",trait:"精明",summary:"低价收进黑市违禁诅咒武器，暗藏商会密约线索。"},{id:"enc_avenger",polarity:"neg",title:"死者家属上门寻仇",speaker:"红眼复仇亲属",cls:"剑士",trait:"自负",summary:"质问死在塔里的亲人为何惨死——甩锅、封口、恶名吓走，或骗他也进塔团聚！"},{id:"enc_auditor_tip",polarity:"neg",title:"商会稽查暗访突袭",speaker:"神秘便衣客",cls:"守卫",trait:"精明",summary:"今天队列中混入了商会暗访打假员，卖真货过关有赏、卖假货当场重罚！"},{id:"enc_loan_shark",polarity:"neg",title:"穷鬼求签卖身赊账",speaker:"身无分文的亡命徒",cls:"盗贼",trait:"贪婪",summary:"0 元赊走武器签契约：活着双倍还钱，死了祖传金戒归你！"},{id:"enc_thug_extort",polarity:"neg",title:"黑蛇帮泼皮收保护费",speaker:"刀疤泼皮",cls:"盗贼",trait:"自负",summary:"破财消灾、塞把破假货打发他去送死，或黑道恶名直接镇住！"},{id:"enc_dark_bounty",polarity:"neg",title:"地下帮派暗花黑单",speaker:"蒙面传话人",cls:"游侠",trait:"精明",summary:"帮派出 220G 暗花，要求今天把指定狂妄大侠坑死在塔里。"},{id:"enc_rival_rumor",polarity:"neg",title:"隔壁良心铺子散谣言",speaker:"碎嘴街坊",cls:"法师",trait:"谨慎",summary:"雇小咕噜半夜涂黑对手招牌反涨风评，或忍气吞声降价促销。"}],He=[{id:"classic",name:"角落老掌柜",tag:"均衡标准",unlockHint:"默认解锁",pros:"全系统均衡开局，黑白双道自由转型。",cons:"无额外初始特权。"},{id:"fake_lord",name:"假货教父",tag:"极恶造假",unlockHint:"完成任意 1 季解锁",pros:"三档赝品工艺全免费且零耗材费！开局即走黑道，暗街买手首日就爱上门。",cons:"初始风评仅 35，且卖真货/活着回来不再涨风评。"},{id:"bookie",name:"地下大庄家",tag:"控盘操盘",unlockHint:"盘口累计盈利 ≥ 600G 解锁",pros:"开局自带【后门暗窗】，盘口押注上限翻倍且赔率额外 +30%！",cons:"商品直接售价强制打 75 折——靠精准控死操盘赚大钱！"},{id:"blade_smith",name:"养蛊铸剑师",tag:"饮血神兵",unlockHint:"觉醒 1 件传世凶器解锁",pros:"精良以上武器每克死 1 人不掉耐久，反而永久 +4 真实攻击力！",cons:"清晨货郎每天最多只给你进 1 件新货，全靠养凶器雪球。"}];Object.fromEntries(He.map(e=>[e.id,e]));const po=[{id:"strict_audit",name:"《严打条例》",bonusPct:30,desc:"商会暗访打假员概率翻倍，但真货成交基础价 +15% · 终局传承点 +30%"},{id:"blood_moon",name:"《血月高塔》",bonusPct:30,desc:"所有怪物威胁与杀伤 +15%，但阵亡掉落金币 +40% · 终局传承点 +30%"},{id:"loan_street",name:"《高利贷街区》",bonusPct:30,desc:"所有客人初始钱袋 −20%，但允许对钱袋见底的客人直接签高利贷赊账 · 终局传承点 +30%"}],rt=[{id:"clue_audit",title:"残页一 · 稽查官的回扣单",source:"通过一次商会暗访打假员考验",text:"“塔下黑店的罚款，七成流进了商会元老的私人酒窖。”"},{id:"clue_veteran",title:"残页二 · 染血的补给清单",source:"从老兵典当或黑袍人处淘得",text:"“锁妖塔第 2 层石像鬼的铁皮，居然印着王城商会锻造厂的批次号……”"},{id:"clue_act3",title:"残页三 · 清算夜的密信",source:"度过第 24 天宿敌清算夜",text:"“怪物根本清不完——只要赏金榜还挂着，商会每天就往塔底补货。”"},{id:"clue_abyss",title:"残页四 · 深渊底部的账簿",source:"达成任意高阶终局（冠军/暗街教父/深渊攻略）",text:"“高塔不是天灾，是一座永不停转的合法绞肉机。而你，终于成了最大的股东。”"}],Si=[{id:"fl_cat",icon:"🐈",title:"肥橘猫霸占账本",desc:"巷口三花肥橘跳上柜台压住了账本，尾巴尖甩出一枚亮闪闪的旧铜币。",fx:"cat_coin",fxHint:"点一下撸猫顺走 +8G"},{id:"fl_rain",icon:"🌧",title:"塔顶飘落酸雨雾",desc:"黑云压在锁妖塔尖，大伙浑身湿冷发毛，进店都先往护甲和药水架子上瞅。",fx:"rain_def",fxHint:"今日防具/消耗品更好卖 (+10%)"},{id:"fl_hangover",icon:"🍺",title:"昨夜酒馆拼酒宿醉",desc:"塔下酒馆通宵打折，今天排队进门的猎人眼皮打架、算账全靠蒙。",fx:"hangover_tol",fxHint:"客人讲价脾气更温和 (+15%容差)"},{id:"fl_fog",icon:"🌫",title:"黑松林浓雾锁门",desc:"伸手不见五指的大雾天，灰爪直呼今天摸尸翻兜顺手得像在自家床底找袜子。",fx:"fog_drop",fxHint:"2层以上阵亡多摸 +10G"},{id:"fl_gossip",icon:"🗞",title:"茶摊热议高塔异响",desc:"听说昨夜高塔里传来闷雷似的咆哮，今天上门的客人都急着打听楼层底细。",fx:"gossip_intel",fxHint:"今日情报更好卖 (+10%)"},{id:"fl_sunny",icon:"☀",title:"难得放晴·赏金发薪日",desc:"城主府清晨刚结完一批清剿尾款，排在最前头那位客人钱包鼓得拉链都合不上。",fx:"sunny_first",fxHint:"首位来客钱袋更鼓 (+12%)"},{id:"fl_smith",icon:"🔨",title:"对面铁匠追打学徒",desc:"街对面王铁匠举着烧红火钳满街撵学徒：“谁让你把废铁卖给隔壁黑店掌柜的！”",fx:"none"},{id:"fl_bell",icon:"🔔",title:"锁妖塔晨钟连响三声",desc:"老规矩：响一声是开塔门，响两声是换班，响三声是昨晚又得抬走一整队新人。",fx:"none"},{id:"fl_bread",icon:"🥖",title:"面包房烤糊了一整炉",desc:"焦糊味飘了半条街，金牙居然从后门捡回两根硬得能敲晕哥布林的黑面包。",fx:"none"},{id:"fl_poster",icon:"📜",title:"悬赏榜又贴了三层新纸",desc:"厚得像千层饼——最底下那张被风吹翻一角，画着上周刚从咱这儿买假剑的大侠。",fx:"none"},{id:"fl_crow",icon:"🐦",title:"房檐停满胖乌鸦",desc:"三只肥得飞不动的乌鸦蹲在咱家「童叟无欺」匾额上打嗝，看着比你还像老板。",fx:"none"},{id:"fl_tea",icon:"🫖",title:"后厨熬了一壶隔夜苦茶",desc:"闻着像刷锅水，但摆在柜台边居然显得咱家老字号特别有历史底蕴。",fx:"none"}],Li=[{id:"ga_coin",who:"paw",badge:"灰爪在抠地板缝…",text:"灰爪趴在门坎边抠了半天，傻笑着捧出一枚生绿锈的银币：“老板，昨晚那大个子靴底掉的！”（+14G）",rewardKind:"gold",val:14},{id:"ga_plane",who:"tooth",badge:"金牙在折纸飞机…",text:"金牙偷偷用废欠条折了架纸飞机射到街对面，结果引来两个看热闹的路人夸你家店门面气派。（风评 +1）",rewardKind:"rep",val:1},{id:"ga_scrap",who:"paw",badge:"灰爪啃着半张旧纸…",text:"你一把从灰爪嘴里抢下半张沾泥的笔记：“呸！这上面写着怪物的怪癖呢！”（情报残页 +1）",rewardKind:"scrap",val:1},{id:"ga_polish",who:"tooth",badge:"金牙在擦铜招牌…",text:"金牙哈着气把「童叟无欺」四个金字擦得锃亮，还顺手把角落里「概不退换」涂得更小了。（风评 +1）",rewardKind:"rep",val:1},{id:"ga_tip",who:"tooth",badge:"金牙鬼祟递来钱袋…",text:"金牙贼兮兮塞来一把散铜板：“刚才替醉醺醺的剑士指了条近路去锁妖塔，他给了小费！”（+18G）",rewardKind:"gold",val:18},{id:"ga_soup",who:"paw",badge:"灰爪拿铁盔煮蘑菇…",text:"灰爪用昨天捡回来的破头盔炖了一锅紫蘑菇汤，你赶紧一脚踢翻——差点把铺子薰成毒气塔！",rewardKind:"laugh",val:0},{id:"ga_dog",who:"tooth",badge:"金牙跟野狗对骂…",text:"金牙趴门缝冲巷口大黄狗龇出一口假金牙，把野狗吓得丢下一根带肉大骨头跑了，灰爪感动坏了。",rewardKind:"laugh",val:0},{id:"ga_bicker",who:"paw",badge:"俩咕噜在抢旧靴子…",text:"灰爪和金牙在柜台底下为了半只皮靴扭成一团，晃出一卷藏在鞋垫下的私房钱！（+12G）",rewardKind:"gold",val:12}],Ti={自负:["“听说一楼那只大泥巴怪挡了三波人？笑话，不够我热身！”","“别拿便宜货糊弄我，城里谁不知道我出塔从来不挂彩？”","“快点打包，酒馆那帮人还等着看我提怪物脑袋回去呢！”"],贪婪:["“老板，把最值钱的都摆出来！今天我要把塔里宝箱搬空！”","“多带两件准没错，万一里头宝贝太多我怕拿不下！”","“只要能帮我抢到头彩，价钱好商量——别让后面那人买走！”"],谨慎:["“我把家里的退路都留好了……老板，你这东西真没裂纹吧？”","“昨晚做梦梦见塔里吹冷风，我还是先看看保命的物件吧。”","“我不贪深层，挣够下个月房租我就立马回头。”"],精明:["“昨天隔壁铺子报的价可比你低一成，掌柜你悠着点开价。”","“我进塔前都会掂量成色——真货我认，掺水的我扭头就走。”","“买卖讲究个细水长流，给个实在价，下回我还带兄弟来。”"]},_i={贪婪:["“掌柜！墙上挂着那柄【{weapon}】卖不卖？泛着血光一看就值大钱！”","“啧啧，你墙上供着【{weapon}】这种狠货，柜台里肯定还藏着宝贝吧？”"],自负:["“墙上那柄【{weapon}】挺唬人啊——放心，我可比它前几任倒霉主人强多了！”","“呵，克死几个人就敢称凶器？等我从深层回来，把我的家伙也挂你墙上！”"],谨慎:["“嘶……掌柜，你背后墙上那柄【{weapon}】怎么一股血锈味？我还是多买件甲吧……”","“盯着墙上那件【{weapon}】我后背发凉，今天一定得把防具配齐才进塔。”"],精明:["“敢把送走好几任主人的【{weapon}】挂在招牌底下，掌柜你这铺子有点东西。”","“墙上那柄【{weapon}】杀气太重，看来这间黑店的水比我想的还要深呐。”"]},qt=[{id:"co_gilded",title:"酒馆求婚撑排面",tag:"只要亮闪闪镀金货",wantDesc:"卖任意【镀金 / 大师赝品】装备（免验货！）",quote:"“掌柜别废话！今晚我要去酒馆向老板娘求婚，能不能砍怪无所谓，只要够亮、金光闪闪！”",matcher:"gilded",priceMul:1.75,bonusGold:45,allowFakeNoInspect:!0},{id:"co_cheap_junk",title:"极限破烂闯塔赌约",tag:"只要粗劣/普通白板武器",wantDesc:"卖任意【粗劣(1星) / 普通(2星)】武器",quote:"“我跟酒馆赌了五百块，要用最寒酸的破烂兵器进塔！越便宜破旧我越赏你高价！”",matcher:"cheap_junk",priceMul:1.85,bonusGold:55},{id:"co_low_dur",title:"战损古董美学控",tag:"只要耐久=1的战损货",wantDesc:"卖任意【耐久仅剩 1】的战损装备",quote:"“崭新的货毫无灵魂！我要那种砍过三任主人、只剩最后一口耐久的沧桑战损货！”",matcher:"low_dur_antique",priceMul:1.9,bonusGold:65},{id:"co_fake_prop",title:"巡回剧团买假兵器",tag:"只要任意造假赝品",wantDesc:"卖任意【做旧 / 镀金 / 大师】赝品（免验货！）",quote:"“我们剧团演《勇者屠龙》，真铁剑太沉容易伤着演员——越假越轻巧，赏钱越丰厚！”",matcher:"fake_any",priceMul:1.65,bonusGold:50,allowFakeNoInspect:!0},{id:"co_blood",title:"邪典凶器收藏癖",tag:"只要沾血/传世凶器",wantDesc:"卖任意【沾血 / 传世凶器】",quote:"“嘘……听说你店里有送走过几任倒霉蛋的凶器？煞气越重我给价越疯！”",matcher:"blood_weapon",priceMul:1.65,bonusGold:90},{id:"co_ice",title:"怕热极寒发烧友",tag:"只要冰系/防寒装备",wantDesc:"卖任意【冰属性武器 或 冰霜符】",quote:"“塔里又闷又热，我这人最怕出汗！今天只要带冰碴子或霜气的家伙，钱不是问题！”",matcher:"ice_gear",priceMul:1.65,bonusGold:45},{id:"co_blunt",title:"专敲硬壳重锤党",tag:"只要钝器重锤",wantDesc:"卖任意【钝器】武器（战锤/流星锤等）",quote:"“刀剑划铁皮刺耳得要命！我就爱拎大锤听骨头碎响，今天只收钝器！”",matcher:"heavy_blunt",priceMul:1.6,bonusGold:40},{id:"co_armor",title:"铁桶保命胆小鬼",tag:"只要任意护甲",wantDesc:"卖任意【护甲】类装备",quote:"“攻击力都是虚的，皮厚才是硬道理！随便拿件结实甲给我套上，我另塞赏钱！”",matcher:"armor_only",priceMul:1.6,bonusGold:45},{id:"co_modded",title:"地下改装发烧友",tag:"只要后屋魔改货",wantDesc:"卖任意带【黑心魔改词条】的装备",quote:"“原厂货多没意思！听说你后屋会涂蜡、抹毒、挂响铃？给我整一件带手艺的！”",matcher:"modded_gear",priceMul:1.75,bonusGold:60},{id:"co_item",title:"药罐子杂货囤积狂",tag:"只要任意消耗品",wantDesc:"卖任意【药水 / 护符 / 卷轴】消耗品",quote:"“兜里不塞几瓶叮当响的药水护符我腿软！拿一件保命耗材来，我高价秒收！”",matcher:"consumable_bundle",priceMul:1.7,bonusGold:40},{id:"co_epic",title:"冤大头只买镇店尖货",tag:"只要史诗/传说装备",wantDesc:"卖任意【史诗(4星) / 传说(5星)】装备",quote:"“别拿地摊货污了本大爷的眼！把你压箱底的紫装金装抬出来，赏金另算！”",matcher:"high_epic",priceMul:1.55,bonusGold:85},{id:"co_cursed",title:"暗巷禁品猎奇买手",tag:"只要黑市/沾灰回收货",wantDesc:"卖任意【黑市禁品 或 沾灰回收】装备",quote:"“越是见不得光的脏货、沾过塔灰的死人兵器，我拿回暗市越值钱——开价吧！”",matcher:"cursed_black",priceMul:1.75,bonusGold:80}],je={fake_bend:["“这镀金剑怎么一敲怪脑门就弯成麻花了？！”","“黑心掌柜……那层金粉掉我一脸……”","“说好的神兵，怎么砍完只剩个木头柄？！”","“临死才看清，剑脊上写着‘道具勿劈’……”","“退钱……我做鬼也要来掀你算盘……”"],bell_mod:["“谁往剑穗里缝的铜铃铛？！整层怪全扑过来了！”","“铛啷啷吵死啦——怪全追着我屁股咬！”","“这破铃铛扯不下来！救命啊掌柜！”","“我就想逛一层，谁让我响成移动开饭铃的？！”"],rust_mod:["“一上二楼刀身怎么自己酥成铁渣了？！”","“刚还挺锋利，怎么突然断成两截了？！”","“掌柜你抹的哪门子神油，把刃都蚀空了！”","“一楼秒怪二楼脆断……你算计得真准啊！”"],floor_gargoyle:["“石头疙瘩震得我虎口发麻……早知道买锤子了……”","“刃口卷了！掌柜没告诉我这玩意儿弹刀啊！”","“铛的一声剑飞了……这石头怪还会笑？！”"],floor_cerberus:["“两张狗嘴一起嚎，腿软得拔不出来……”","“早知道顺手买张冰霜符了，好烫……”","“好大的狗……别咬我新买的靴子……”"],floor_deep:["“深层根本不是人待的地方，酒馆吹牛害死我！”","“早该在三楼就回头数钱的……”","“告诉巷口老板娘，我的酒钱记黑店账上……”","“这层怪比悬赏画上胖了整整三圈啊！”"],cursed_gear:["“这邪门家伙怎么还在吸我的血……好冷……”","“我就觉得这兵器看着发瘆，手松不开啊！”","“买黑市货果然折寿，下辈子老实种地……”"],byTrait:{贪婪:["“宝箱就在眼前两步……我就差一点点……”","“别抢我钱袋……那是我攒了半年的……”"],自负:["“不可能！一定是这层地板太滑了才害我翻车！”","“咳……传出去就说我是被十只怪偷袭的……”"],精明:["“算盘打了一辈子，临了竟栽在黑店账本上……”","“我明明算过这把稳赚不赔的啊……”"],谨慎:["“我就说出门前右眼皮一直在跳嘛……”","“早知道再多买两件甲和三瓶药水了……”"]}},Tt={item:["“剑都挑好了，顺手带瓶保命耗材吧？万一在塔里磕破皮多划不来！”","“大侠好眼力！再配个药水护符正好凑个吉利数，出门更踏实！”","“别光顾着挥家伙呀，兜里揣件消耗品，真翻车还能多喘两口气！”"],intel:["“家伙都配齐了，不顺手带张塔里怪物的底细？盲人摸象可容易白给！”","“买装备送门路——趁热打铁带条情报，免得拿好剑砍到弹刀硬壳上！”","“上回没买攻略那位，连二楼门朝哪开都没看清呢，顺手捎一张呗？”"]},mo={roland:{name:"小罗兰",title:"菜鸟见习圣骑士",accent:"#c9a452",badge:"圣殿见习生"},smith:{name:"王铁匠",title:"街对面正派铁匠铺",accent:"#c86a3a",badge:"街坊老冤家"},landlord:{name:"霍克收租官",title:"王城商会铁面收租使",accent:"#7898b8",badge:"商会内幕人"}},Ci=["二","三","四","五","六","七","八","九","十"];function bo(e,t,s){if(!e.length){e.push(...t);for(let i=e.length-1;i>0;i--){const o=Math.floor(s()*(i+1)),r=e[i];e[i]=e[o],e[o]=r}}return e.shift()}function Gi(e,t=Math.random){const s=bo(e.nameDeck,Ro,t);let i=s,o=0;for(;e.roster.some(r=>r.name===i);)i=`${s}·${Ci[o]??o+2}`,o++;return i}function Ce(e,t,s,i=0,o=Math.random){const r=t??R(Ie,o).id,d=s??R(Qe,o).id,l={rid:++e.rosterSeq,name:Gi(e,o),impression:bo(e.impDeck,Oo,o),cls:r,trait:d,known:!1,recorded:!1,dead:!1,status:"active",appears:0,visits:0,lastDay:0,nextDay:i||e.day,fixedDay:i,streak:0,grow:0,champ:!1,sealedDay:0,deadFloor:0,lastPaidByGoods:{},gear:[]};return e.roster.push(l),l}function Bi(e,t=Math.random){e.roster.length||jo.forEach(([o,r],d)=>{Ce(e,o,r,d+1,t)});const s=()=>e.roster.filter(o=>o.status==="active"&&!o.dead);let i=s();for(;i.length<ii;){const o={贪婪:0,自负:0,精明:0,谨慎:0},r={剑士:0,守卫:0,法师:0,盗贼:0,游侠:0};for(const c of i)o[c.trait]++,r[c.cls]++;const d=Math.min(...Qe.map(c=>o[c.id])),l=Qe.filter(c=>o[c.id]<=d).map(c=>c.id),n=Math.min(...Ie.map(c=>r[c.id])),a=Ie.filter(c=>r[c.id]<=n).map(c=>c.id);Ce(e,R(a,t),R(l,t),0,t),i=s()}}function Xt(e,t,s=Math.random){const[i,o]=No[t.trait],r=i+Math.floor(s()*(o-i+1));t.lastDay=e.day,t.nextDay=e.day+r+1}function wt(e,t){const s=ve(e,t);return!s||s.known?!1:(s.known=!0,t.nameKnown=!0,t.justNamed=!0,!0)}function ot(e,t){const s=Ie.find(l=>l.id===t.cls),i=J[t.trait],o=gs(e),r=Math.round(s.budget*o.pk*ki(e.day)),d={oid:++e.uidSeq,rid:t.rid,cls:t.cls,trait:t.trait,purse:r,spent:0,slots:[...s.slots],bought:[],paid:{},swapCount:0,returning:!1,grow:t.grow,champ:t.champ,vip:!1,waryLead:!1,nameKnown:t.known,justNamed:!1,kindDeal:!1,intel:null,done:!1,result:null,deadFloor:0,salvageLeft:i.freeYields};if(t.appears++,t.lastDay=e.day,t.gear.length){const l=[];for(const n of t.gear)e.inv[n.uid]&&(e.inv[n.uid].out=!0,d.bought.push(n.uid),n.paid&&(d.paid[n.uid]=n.paid),l.push(n));t.gear=l,l.length>0&&(d.returning=!0)}return d}function Di(e,t=Math.random){var P,B,Q,S,j;Bi(e,t);const s=gs(e).cust,i=[],o=new Set,r=w=>{const C=e.ban[`${w.cls}-${w.trait}`];return!!(C&&e.day<=C)};if(e.champ&&!e.champ.returned&&e.day>=ps){const w=yt(e,e.champ.rid);w&&!w.dead&&(w.status="active",w.nextDay=e.day,e.champ.returned=!0,e.champ.returnDay=e.day,i.push(w),o.add(w.rid))}if(!e.skipTutor&&e.day<=3){const w=e.roster.find(C=>C.fixedDay===e.day&&C.status==="active"&&!C.dead&&!o.has(C.rid));w&&(i.push(w),o.add(w.rid))}const d=Math.max(0,s-i.length),l=d>=2?1:0,n=Ps+Math.floor(t()*(ni-Ps+1)),a=e.day<=4?Math.max(2,Math.min(d,n+1)):Math.max(0,Math.min(d-l,n)),c=e.roster.filter(w=>w.status==="active"&&!w.dead&&!o.has(w.rid)&&w.appears===0&&!r(w)&&(!w.fixedDay||w.fixedDay===e.day)),u=[],h=new Set,m=new Set;if(e.day<=4){for(const w of e.roster)w.appears>0&&(h.add(w.cls),m.add(w.trait));for(const w of i)h.add(w.cls),m.add(w.trait)}for(let w=0;w<a;w++){if(e.day<=4){const G=Ie.map(q=>q.id).filter(q=>!h.has(q)),W=Qe.map(q=>q.id).filter(q=>!m.has(q));if(G.length>0||W.length>0){let q=c.findIndex(I=>!o.has(I.rid)&&G.includes(I.cls)&&W.includes(I.trait));q<0&&G.length>0&&W.length===0&&(q=c.findIndex(I=>!o.has(I.rid)&&G.includes(I.cls))),q<0&&W.length>0&&G.length===0&&(q=c.findIndex(I=>!o.has(I.rid)&&W.includes(I.trait)));let z;if(q>=0)z=c[q];else{const I=G[0]??R(Ie,t).id,Y=W[0]??R(Qe,t).id;z=Ce(e,I,Y,0,t)}u.push(z),o.add(z.rid),h.add(z.cls),m.add(z.trait);continue}}const C=c.find(G=>!o.has(G.rid));if(C)u.push(C),o.add(C.rid);else{const G=Ce(e,void 0,void 0,0,t);u.push(G),o.add(G.rid)}}const f=w=>w==="精明"||w==="谨慎",p=()=>[...i,...u].filter(w=>f(w.trait)).length,g=e.roster.filter(w=>w.status==="active"&&!w.dead&&!o.has(w.rid)&&!r(w)&&w.lastDay<e.day-1&&w.nextDay<=e.day&&w.appears>0).sort((w,C)=>C.streak-w.streak||w.nextDay-C.nextDay||w.rid-C.rid),k=Math.max(0,s-i.length-u.length),b=[];let v=p();for(const w of g){if(b.length>=k)break;f(w.trait)&&w.streak<2&&v>=2||(b.push(w),o.add(w.rid),f(w.trait)&&v++)}let $=Math.max(0,s-i.length-u.length-b.length);if($>0){const w=e.roster.filter(C=>C.status==="active"&&!C.dead&&!o.has(C.rid)&&!r(C)&&C.lastDay<e.day-1&&(!C.fixedDay||C.fixedDay===e.day)).sort((C,G)=>{const W=f(C.trait)&&v>=2?1:0,q=f(G.trait)&&v>=2?1:0;return W-q||C.nextDay-G.nextDay||C.rid-G.rid});for(const C of w.slice(0,$))b.push(C),o.add(C.rid),f(C.trait)&&v++,$--}for(;$>0;){const w=v>=2?R(["贪婪","自负"],t):void 0,C=Ce(e,void 0,w,0,t);u.push(C),o.add(C.rid),f(C.trait)&&v++,$--}const T=!!((P=e.gollum)!=null&&P.extraGreedTomorrow),_=[...i,...b,...u].map(w=>ot(e,w));if(e.gollum&&(e.gollum.extraGreedTomorrow=!1),T&&_.length>0&&!_.some(w=>w.trait==="贪婪")){const w=Ce(e,void 0,"贪婪",0,t);_[_.length-1]=ot(e,w)}const L=e.rep<=35||e.originStyle==="fake_lord";if(e.day>3&&e.rep>=H.vipRep&&e.vip.length>0&&!L){const w=R(e.vip,t),C=_.findIndex(G=>G.cls===w.cls&&G.trait===w.trait&&!G.champ);if(C>=0){const[G]=_.splice(C,1);G.vip=!0,G.purse=Math.round(G.purse*H.vipPurse),_.unshift(G)}}else if(e.day>3&&no(e)&&t()<H.waryChance){const w=_.findIndex(C=>C.trait==="精明");if(w>0){const[C]=_.splice(w,1);C.waryLead=!0,_.unshift(C)}else if(w===0)_[0].waryLead=!0;else{const G=e.roster.find(q=>q.status==="active"&&!q.dead&&q.trait==="精明"&&q.lastDay<e.day-1&&!_.some(z=>z.rid===q.rid))??Ce(e,void 0,"精明",0,t),W=_[0];if(W&&!W.champ){const q=yt(e,W.rid);q&&(q.appears=Math.max(0,q.appears-1),q.lastDay=Math.max(0,q.lastDay-2));const z=ot(e,G);z.waryLead=!0,_[0]=z}}}if(e.day>3&&L){const w=e.originStyle==="fake_lord"?2:1;let C=0;for(const G of _){if(C>=w)break;!G.champ&&!G.waryLead&&!G.darkBuyer&&(G.darkBuyer=!0,G.purse=Math.round(G.purse*1.45),C++)}}if((Q=(B=e.gollum)==null?void 0:B.gear)!=null&&Q.g_goldteeth&&_[0]&&(_[0].purse=Math.round(_[0].purse*1.15)),(S=e.contracts)!=null&&S.includes("strict_audit")&&e.day>=6&&e.day!==28&&t()<.35){const w=_.find(C=>!C.champ&&!C.darkBuyer&&!C.auditor);w&&(w.auditor=!0,((j=e.gollum)==null?void 0:j.toothTask)==="scout"&&(w.auditorFlagged=!0))}return _}function ys(e,t,s){return!t.rid||!t.bought.length||J[t.trait].noArmor&&s.kind==="armor"||t.swapCount>=Uo[t.trait]?!1:Ft(e,t,s)!==null}function Ft(e,t,s){const i=t.bought.filter(d=>{var l;return!!e.inv[d]&&((l=e.inv[d])==null?void 0:l.mod)!=="glue"});if(!i.length)return null;const o=i.filter(d=>{var l;return((l=de(e,d))==null?void 0:l.kind)===s.kind}),r=o.length?o:i;return r.sort((d,l)=>{var n,a;return(((n=de(e,d))==null?void 0:n.cost)??0)-(((a=de(e,l))==null?void 0:a.cost)??0)}),r[0]??null}function Pi(e,t,s){const i=Ft(e,t,s);if(i===null)return null;const o=e.inv[i],r=o?D[o.id]:void 0;if(!o||!r)return null;const d=t.paid[i]??r.cost,l={uid:i,id:o.id,dur:o.dur,fake:o.fake,kills:o.kills,victims:o.victims,bloodStage:o.bloodStage,bonusAtk:o.bonusAtk,mod:o.mod,recycledCount:(o.recycledCount??0)+1},n=t.bought.indexOf(i);n>=0&&t.bought.splice(n,1),delete t.paid[i],delete e.inv[i],t.swapCount++;const a=t.trait,c=Wo[a],u=f=>{e.lost.push({uid:l.uid,id:l.id,name:r.name,day:e.day,why:f}),e.todayLost++};if(a==="自负")return u(c.tag),{trait:a,oldGoodsName:r.name,line:c.line};if(a==="贪婪"){const f=1-(l.fake?1:0);if(f>0){const p=++e.uidSeq;e.inv[p]={uid:p,id:l.id,dur:f,fake:l.fake,out:!1,origin:"recovered",recycledCount:l.recycledCount,kills:l.kills,victims:l.victims,bloodStage:l.bloodStage,bonusAtk:l.bonusAtk,mod:l.mod}}else u("假残货拿回来就碎了");return{trait:a,oldGoodsName:r.name,line:c.line}}if(a==="谨慎"){u("悄无声息被他藏起");const f=ve(e,t);return f&&(f.hidGearNote=!0),{trait:a,oldGoodsName:r.name,line:c.line}}const h=Math.max(1,Math.round(d/2)),m=l.dur-1-(l.fake?1:0);return{trait:a,oldGoodsName:r.name,line:c.line.replace("{P}",String(h)),pendingBuyback:{price:h,goodsId:l.id,goodsName:r.name,durAfter:m,fake:l.fake,snapUid:l.uid,kills:l.kills,victims:l.victims,bloodStage:l.bloodStage,bonusAtk:l.bonusAtk,mod:l.mod,recycledCount:l.recycledCount}}}function Ai(e,t,s){if(s&&e.cash>=t.price){if(e.cash-=t.price,t.durAfter>0){const i=++e.uidSeq;return e.inv[i]={uid:i,id:t.goodsId,dur:t.durAfter,fake:t.fake,out:!1,origin:"recovered",recycledCount:t.recycledCount??1,kills:t.kills,victims:t.victims,bloodStage:t.bloodStage,bonusAtk:t.bonusAtk,mod:t.mod},!0}return e.lost.push({uid:t.snapUid,id:t.goodsId,name:t.goodsName,day:e.day,why:"回购后耐久归零碎裂"}),e.todayLost++,!0}return e.lost.push({uid:t.snapUid,id:t.goodsId,name:t.goodsName,day:e.day,why:"未回购 · 装备流失"}),e.todayLost++,!1}function Oe(e){return e.rep<=35||e.originStyle==="fake_lord"}function Ei(e){return e.rep>=65&&e.originStyle!=="fake_lord"}function Zt(e,t){return e.contracts.includes(t)}function Ii(e){let t=0;for(const s of po)e.contracts.includes(s.id)&&(t+=s.bonusPct);return 1+t/100}function zt(e){return Object.keys((e==null?void 0:e.bloodCollection)??{}).length>=6?4:3}function qi(e){return 1+Math.min(4,e.enshrined.length)*.08}function $s(e){return 1+Math.min(4,e.enshrined.length)*.15}function ko(e){return Oe(e)&&!e.intimidateUsedToday}function qe(e,t,s){if(!rt.some(d=>d.id===s))return null;const i=!!(t!=null&&t.secretClues[s]),o=e.cluesThisRun.includes(s);if(i&&o)return null;o||e.cluesThisRun.push(s),t&&(t.secretClues[s]=!0);const r=rt.find(d=>d.id===s);return y(e,{k:"event",t:`获得商会密约：${r.title}`,v:0,journalOnly:!0}),r.title}function Rt(e,t){const s=new Set(e.cluesThisRun);if(t)for(const[i,o]of Object.entries(t.secretClues))o&&s.add(i);return s.size}function as(e){return F(e,"B0")||e.originStyle==="bookie"}function ds(e){return Oe(e)||e.originStyle==="bookie"?[50,120,260]:[30,80,150]}function cs(e,t,s){var v;const i=ke(e.day),o=e.originStyle==="bookie"?1.3:1,r=e.day===8||e.day===9?1.35:1,d=$s(e),l=o*r*d,n=t.bought.some($=>{var T;return((T=de(e,$))==null?void 0:T.eff)==="escape"}),a=t.cls==="盗贼"||n,c=t.trait==="精明"||t.trait==="谨慎",u=t.bought.some($=>ee(e,$)>0)||!!((v=t.intel)!=null&&v.fake),h=u?.45:0,m=se(Math.min(i,Math.max(1,s)),1,i),f=a?.75:c?.45:0,p=[],g=F(e,"B4")?.5:0;for(let $=1;$<=i;$++){const T=Math.abs($-m),_=$>m?T*.35:T*.2,L=2+h*($<=m+1?1:.65)+f+_,P=se(Math.round((L*l+g)*10)/10,1.8,5.8),B=a?`庄家觉得这泥鳅死不了，押死第 ${$} 层爆冷高赔！（假货/响铃/假情报可锁死退路）`:u&&$<=m?`庄家被假货账面糊弄住了，押死第 ${$} 层赔率飙升！`:$===m?`热门死层 · 精准命中第 ${$} 层阵亡即派彩`:$>m?`深层冷门 · 押他撑过浅层最终折在第 ${$} 层`:`浅层爆冷 · 押他提前折在第 ${$} 层`;p.push({kind:"die_floor",floor:$,odds:P,label:`必死第 ${$} 层`,desc:B})}const k=a?1.2:c&&!u?1.32:1.85+(m>=3?.2:0),b=Math.max(1.15,Math.min(3.5,Math.round(k*(a?Math.min(1.15,l):l)*10)/10));return p.push({kind:"live",floor:0,odds:b,label:"活着走出高塔（含逃生）",desc:a?"庄家认出他爱脚底抹油，生还只给微薄赔率（翻车死了血亏本金）":"只要没死在塔里（含逃跑/卷轴）一律算赢！"}),p}function Fi(e,t,s,i){var r;if(!as(e))return{ok:!1,err:"尚未修建【后门暗窗】"};if(e.day<=e.betPausedUntil)return{ok:!1,err:`地下盘口整顿中（第 ${e.betPausedUntil+1} 天重开）`};if(i<=0||e.cash<i)return{ok:!1,err:`金币不足 ${i}G`};const o=t.bought.some(d=>ee(e,d)>0)||!!((r=t.intel)!=null&&r.fake);return e.cash-=i,e.activeBet={customerOid:t.oid,kind:s.kind,floor:s.floor,stake:i,odds:s.odds,label:s.label,usingFake:o},y(e,{k:"bet",t:`盘口押注「${s.label}」（${s.odds}×）`,v:-i}),{ok:!0}}function Ri(e,t,s){const i=e.activeBet;if(!i||i.customerOid!==t.customerOid)return null;e.activeBet=null;let o=!1;i.kind==="die_floor"?o=!t.alive&&t.deadFloor===i.floor:i.kind==="live"?o=t.alive:i.kind==="flee"&&(o=t.alive&&(t.fled||t.escaped));const r=o?Math.round(i.stake*i.odds):0;let d=0;if(o){e.cash+=r;const l=r-i.stake;if(e.betProfitTotal+=l,e.enshrined.length>0){const a=$s(e),c=Math.round(r*((a-1)/a));c>0&&(e.trophyBonusGold=(e.trophyBonusGold??0)+c)}e.stats&&r>e.stats.maxSingleBetWin&&(e.stats.maxSingleBetWin=Math.round(r)),s&&(s.bestBetProfit=Math.max(s.bestBetProfit,e.betProfitTotal),s.bestBetProfit>=600&&(s.unlockedStyles.bookie=!0)),y(e,{k:"bet",t:`盘口命中「${i.label}」派彩`,v:r,note:`净赚 +${l}G`});const n=i.kind==="die_floor"&&i.usingFake?Oe(e)?14:24:10;e.betSuspect=se(e.betSuspect+n,0,100),e.betSuspect>=100&&(e.betAuditPending=!0)}else e.betSuspect=Math.max(0,e.betSuspect-15),F(e,"B4")&&(d=Math.max(1,Math.round(i.stake*.25)),e.cash+=d,y(e,{k:"bet",t:`密档局押空回扣（${i.label}）`,v:d}));return{won:o,stake:i.stake,payout:o?r:d,desc:o?`后巷暗窗递进沉甸甸的筹码袋：押「${i.label}」命中，派彩 +${r}G！`:d>0?`后巷盘口押「${i.label}」落空，但【暗巷密档局】替你要回 ${d}G 本金回扣！`:`后巷盘口押「${i.label}」落空，${i.stake}G 打了水漂。`}}function Oi(e,t){if(!e.betAuditPending)return{ok:!1,msg:"无须处理"};const i=!!e.gollum.gear.g_smoke?90:180;return t==="bribe"?e.cash<i?{ok:!1,msg:`金币不足 ${i}G`}:(e.cash-=i,e.betSuspect=0,e.betAuditPending=!1,y(e,{k:"bet",t:"孝敬地下庄家平息假赛风波",v:-i}),{ok:!0,msg:`塞了 ${i}G 封口，庄家笑着继续开盘！`}):(e.betSuspect=0,e.betPausedUntil=e.day+2,e.betAuditPending=!1,y(e,{k:"bet",t:"盘口避风头停盘 2 天",v:0,journalOnly:!0}),{ok:!0,msg:"关上暗窗避风头 2 天，省下了封口费。"})}function ji(e,t=Math.random){if(e.day<4)return 0;const s=ke(e.day);return 1+Math.floor(t()*Math.max(1,s))}function Ni(e,t){var i,o,r;if(t.kind==="item")return t.eff==="ice_ward"&&((i=e.codex[3])!=null&&i[2])?{text:"3F破恐惧·易活",tone:"live"}:t.eff==="calm"&&((o=e.codex[7])!=null&&o[2]||(r=e.codex[9])!=null&&r[2])?{text:"破石化沉默",tone:"live"}:null;if(t.kind!=="weapon")return null;const s=ke(e.day);for(let d=2;d<=s;d++){const l=e.codex[d];if(!l)continue;const n=re[d-1];if(l[0]&&(t.cls.some(c=>c!=="甲"&&!!n.weak[c])||t.el!=="无"&&!!n.weak[t.el]||d===5&&t.perk==="lamp"))return{text:`${d}F克制·易活`,tone:"live"};if(l[1]&&(t.cls.every(c=>c==="甲"||!!n.res[c])||t.el!=="无"&&!!n.res[t.el]))return{text:`${d}F弹刀·易死`,tone:"dead"}}return null}function Ui(e,t,s=Math.random){const i=15+t*5;e.cash+=i,y(e,{k:"intel",t:`${t}层遗书卖给说书人稿费`,v:i});const{synthFloor:o,monsterName:r}=vs(e,1,s);return o&&r&&y(e,{k:"intel",t:`三份残页拼出第 ${o} 层【${r}】新情报`,v:0,journalOnly:!0}),{goldEarned:i,synthFloor:o}}function Wi(e,t=Math.random){if(e.day<6||e.day===28||t()>.42)return null;const s=t();if(s<.2){const i=oe(e).length>0,o=Me(e)>0;let r="";if(!i&&!o){const d=++e.uidSeq;e.inv[d]={uid:d,id:"w1",dur:2,fake:0,out:!1,origin:"event",boughtDay:e.day},e.seenW.w1=!0,r="（还好灰爪从墙角灰堆里翻出 1 把免费【生锈匕首】救急！）"}return{kind:"stomachache",title:"货郎拉肚子请假 · 今日断货！",desc:`后门贴着一张皱巴巴的纸条：「昨晚吃馊肉饼拉虚脱了，今日停供一天！」今天只能盘活存货、假货或卖情报。${r}`,resolved:!0}}return s<.42?{kind:"mystery_sack",title:"货郎拎来一只神秘盲盒麻袋",desc:"「里头啥家伙我也没翻，55G 一口价摸盲盒，可能出破皮甲也可能爆紫装，概不退换！」",resolved:!1,sackBought:!1}:s<.62?{kind:"price_hike",title:"铁矿塌方 · 今日进货涨价 20%",desc:"货郎搓着手叹气：「铁矿塌了，今天全车涨价两成——掌柜也可以试着跟我砍一刀？」",resolved:!1,haggleDone:!1,priceMul:1.2}:s<.82?{kind:"buy2_get1",title:"尾货清仓 · 买满 2 件送消耗品！",desc:"货郎急着赶下个镇集市：今天只要进货 ≥ 2 件，免费白送 1 件随机保命消耗品！",resolved:!0}:{kind:"smuggler",title:"夜行走私商夹带孤品",desc:"货车最底层藏了一件提前流出的高阶/黑市尖货，已摆上今日货架！",resolved:!0}}function Hi(e,t){if(e.day<4)return{ok:!1,err:"第 4 天起开放留货订金"};const s=D[t];return s?e.reservedStockId===t?(e.reservedStockId=null,{ok:!0}):e.cash<10?{ok:!1,err:"金币不足 10G 订金"}:(e.cash-=10,e.reservedStockId=t,y(e,{k:"buy",t:`付订金留货「${s.name}」至明日`,v:-10}),{ok:!0}):{ok:!1,err:"无效商品"}}function Zi(e,t=Math.random){const s=e.morningEvent;if(!s||s.kind!=="mystery_sack"||s.sackBought)return{ok:!1,msg:"盲盒已不可购买"};if(e.cash<55)return{ok:!1,msg:"金币不足 55G"};e.cash-=55,s.sackBought=!0,s.resolved=!0;const i=t(),o=i<.25?1:i<.7?3:4,r=he.filter(a=>a.q===o&&!a.blackMarket),d=R(r.length?r:he,t),l=++e.uidSeq;e.inv[l]={uid:l,id:d.id,dur:d.dur,fake:0,out:!1,origin:"event",boughtDay:e.day,recycledCount:0},e.seenW[d.id]=!0,y(e,{k:"buy",t:`开盲盒麻袋抽中【${d.name}】`,v:-55});const n=d.q>=4?"血赚爆紫装！":d.q===3?"小赚一件精良货！":"哈哈开出个破烂，血亏！";return{ok:!0,goods:d,msg:`麻袋打开是【${d.name}】—— ${n}`}}function zi(e,t,s=Math.random){const i=e.morningEvent;return!i||i.kind!=="price_hike"||i.haggleDone?{ok:!1,success:!1,msg:"今日已砍过价"}:(i.haggleDone=!0,i.resolved=!0,s()<.6?(i.priceMul=.8,{ok:!0,success:!0,msg:"嘴皮子奏效！货郎咬牙给你打全场 8 折！"}):(i.priceMul=1.2,t.length>1?{ok:!0,success:!1,msg:`货郎翻脸收走了【${t.pop().name}】，其余仍按原涨价卖！`}:{ok:!0,success:!1,msg:"货郎冷笑一声拒绝降价！"}))}function Ki(e,t=Math.random){if(!e.skipTutor&&e.day<=5||e.skipTutor&&e.day<=2||e.day===28)return null;const s=e.rep<30?.95:.85;if(t()>s)return null;const i=e.rep>=60?.7:e.rep>=30?.5:.3,o=t()<i?"pos":"neg",r=e.roster.filter(u=>u.dead),d=oe(e),l=d.filter(u=>u.origin==="recovered"),n=ls.filter(u=>!(u.polarity!==o||u.id==="enc_avenger"&&r.length===0||u.id==="enc_noble_flex"&&d.length===0||u.id==="enc_alchemist_swap"&&l.length===0||u.id==="enc_bard_hype"&&d.length===0||u.id==="enc_dark_bounty"&&e.customers.length===0)),a=n.length?R(n,t):R(ls.filter(u=>u.id==="enc_veteran_pawn"||u.id==="enc_thug_extort"),t);e.seenEncounters[a.id]=(e.seenEncounters[a.id]??0)+1;const c={id:a.id,polarity:a.polarity,title:a.title,speaker:a.speaker,cls:a.cls,trait:a.trait,quote:"",resolved:!1,meta:{}};if(a.id==="enc_veteran_pawn"){const u=he.filter(m=>m.q===3&&!m.blackMarket&&m.kind!=="item"),h=R(u,t);c.meta={goodsId:h.id,price:Math.round(h.cost*.35)},c.quote=`「嘘……刚从塔底摸出件【${h.name}】，急着换酒钱。掌柜压价 ${c.meta.price}G 拿走，或者实诚点给 ${Math.round(h.cost*.65)}G 我附赠一条深层情报？」`}else if(a.id==="enc_bard_hype"){const u=R(d,t),h=D[u.id];c.meta={goodsId:h.id,price:75},c.quote=`「给 75G 润笔费，今晚我在酒馆唱一曲《${h.name}一刀劈裂石像鬼》，明天大侠们抢着加价 35% 买！」`}else if(a.id==="enc_noble_flex"){const u=[...d].sort((f,p)=>{var g,k;return(((g=D[p.id])==null?void 0:g.cost)??0)-(((k=D[f.id])==null?void 0:k.cost)??0)})[0],h=D[u.id],m=Math.round(h.cost*2.15);c.meta={goodsId:String(u.uid),price:m},c.quote=`「别拿寒酸货糊弄本少爷！架上那件【${h.name}】看着挺派头，我出 ${m}G 立刻包走，绝不验货！」`}else if(a.id==="enc_alchemist_swap"){const u=R(l,t),h=D[u.id];c.meta={goodsId:String(u.uid)},c.quote=`「你架上那件沾灰回收的【${h.name}】煞气十足，换我两瓶保命消耗品如何？」`}else if(a.id==="enc_banner_gift")c.quote="「全靠上次从您这儿买的货救了我一命！兄弟们凑了 90G 谢礼送来，掌柜快收下！」";else if(a.id==="enc_black_robe"){const u=R(he.filter(h=>h.blackMarket),t);c.meta={goodsId:u.id,price:Math.round(u.cost*.7),clueId:"clue_veteran"},c.quote=`「听说你胃口不小……这把黑市违禁的【${u.name}】只要 ${c.meta.price}G，里头还夹着半张商会密约。」`}else if(a.id==="enc_avenger"){const u=R(r,t),h=u.known?u.name:`倒在 ${u.deadFloor} 层的兄弟`;c.meta={victimName:h},c.quote=`「我亲戚【${h}】前两天刚买了你的家伙，怎么惨死在塔里尸骨无存？！今天必须给个说法！」`}else if(a.id==="enc_auditor_tip"){const u=e.customers.find(h=>!h.done&&!h.champ);u&&(u.auditor=!0,e.gollum.toothTask==="scout"&&(u.auditorFlagged=!0)),c.quote="街口传来急促哨声——「商会暗访打假员混进今天客流里了！识破卖真货有重赏，误卖假货当场重罚！」",c.resolved=!0,c.resultText=u!=null&&u.auditorFlagged?`金牙放风提前标红了暗访员（${u.cls}·${u.trait}）！千万别卖他假货！`:"小心辨认今天客人里的暗访便衣（老实卖真货即可安然过关）！"}else if(a.id==="enc_loan_shark")c.quote="「掌柜救命！我钱袋让人摸了，能不能先签卖身契赊把武器进塔？活着出来还 1.8 倍，死了这枚 95G 祖传金戒归你！」";else if(a.id==="enc_thug_extort"){const u=e.gollum.gear.g_smoke?45:90;c.meta={price:u},c.quote=`「黑蛇帮收平安费！掏 ${u}G 买个清净，不然明天往你门板上泼臭水！」`}else a.id==="enc_dark_bounty"?c.quote="「暗巷金主出 220G 暗花，买今天任意一位进塔大侠的命——只要今天有人死在 2 层以上，赏金立刻从后门塞进来！」":c.quote="「隔壁新开了家良心铁匠铺，正满街编排你卖的是死人回收货呢！」";return c}function Vi(e,t){var i,o,r,d;const s=Oe(e);if(t.id==="enc_veteran_pawn"){const l=((i=t.meta)==null?void 0:i.price)??30,n=Math.round(l*1.85);return[{key:"low",label:`压价狠收（−${l}G）`,sub:"血赚捡漏精良货",tone:"main",disabled:e.cash<l},{key:"fair",label:`实诚收货（−${n}G）`,sub:"得货 + 免费深层情报 + 线索",tone:"ghost",disabled:e.cash<n},{key:"skip",label:"轰出门",sub:"不花一分钱",tone:"ghost"}]}if(t.id==="enc_bard_hype")return[{key:"buy",label:"掏 75G 买酒馆热搜",sub:"指定武器今日溢价 +35%",tone:"main",disabled:e.cash<75},{key:"skip",label:"省点铜板",sub:"婉拒离开",tone:"ghost"}];if(t.id==="enc_noble_flex")return[{key:"sell",label:`直接高价卖他（+${((o=t.meta)==null?void 0:o.price)??100}G）`,sub:"不验货秒成交！",tone:"stamp"},{key:"honest",label:"实话实说不坑他",sub:"风评 +2",tone:"ghost"}];if(t.id==="enc_alchemist_swap")return[{key:"swap",label:"拿回收旧货换 2 件保命耗材",sub:"稳赚高阶药水/符咒",tone:"main"},{key:"skip",label:"留着旧货自己卖",sub:"谢绝离开",tone:"ghost"}];if(t.id==="enc_banner_gift")return[{key:"cash",label:"笑纳谢礼（+90G · 风评 +2）",sub:"名利双收",tone:"main"},{key:"rep",label:"假装清高推辞",sub:"风评 +5 · 下位客人钱袋 +25%",tone:"ghost"}];if(t.id==="enc_black_robe"){const l=((r=t.meta)==null?void 0:r.price)??80;return[{key:"buy",label:`买下黑市诅咒孤品（−${l}G）`,sub:"得黑市武器 + 商会密约线索",tone:"stamp",disabled:e.cash<l},{key:"skip",label:"太邪门，不要",sub:"安全婉拒",tone:"ghost"}]}if(t.id==="enc_avenger"){const l=[{key:"recruit",label:"骗他也买把剑进塔报仇！",sub:"把复仇者加入今日待客队列！",tone:"stamp"},{key:"pay",label:"塞 65G 抚恤金封口",sub:"风评 +1",tone:"ghost",disabled:e.cash<65},{key:"shrug",label:"摊手“概不退换”",sub:"不花钱 · 风评 −2",tone:"ghost"}];return s&&l.unshift({key:"scare",label:"【黑道威慑】拍桌瞪眼吓跑",sub:"风评 ≤35 专属 · 零代价轰走！",tone:"dark"}),l}if(t.id==="enc_loan_shark")return[{key:"loan",label:"签卖身契赊把武器进塔！",sub:"活着双倍还钱，死了金戒 +95G 归你",tone:"stamp",disabled:!oe(e).some(n=>{var a;return((a=D[n.id])==null?void 0:a.kind)==="weapon"})},{key:"skip",label:"本店概不赊账",sub:"轰出门",tone:"ghost"}];if(t.id==="enc_thug_extort"){const l=((d=t.meta)==null?void 0:d.price)??90,n=[{key:"pay",label:`破财消灾（−${l}G）`,sub:"相安无事",tone:"ghost",disabled:e.cash<l},{key:"trick",label:"送他一把破剑忽悠去闯塔",sub:"把泼皮加入队列送去送死！",tone:"stamp"},{key:"resist",label:"硬扛不给",sub:"风评 −3",tone:"ghost"}];return s&&n.unshift({key:"scare",label:"【黑道教父】反手亮黑蛇帮关系",sub:"零代价吓退，反收 35G 孝敬！",tone:"dark"}),n}return t.id==="enc_dark_bounty"?[{key:"accept",label:"接下 220G 暗花黑单！",sub:"今日只要有客人死于 2F 以上即领 220G",tone:"stamp"},{key:"skip",label:"不接买命钱",sub:"风评 +2",tone:"ghost"}]:[{key:"sabotage",label:"花 70G 派小咕噜半夜涂黑他招牌",sub:"反涨风评 +3",tone:"main",disabled:e.cash<70},{key:"ignore",label:"随他嚼舌根",sub:"风评 −2",tone:"ghost"}]}function Qi(e,t,s,i=Math.random){var d,l,n,a,c,u,h,m,f,p,g;const o=e.dailyEncounter;if(!o||o.resolved)return{ok:!1,msg:"该事件已处理"};o.resolved=!0;const r=()=>{const k=ke(e.day),b=[];for(let $=1;$<=k;$++){const T=e.codex[$]??[!1,!1,!1];for(let _=0;_<3;_++)T[_]||b.push({f:$,i:_})}if(!b.length)return null;const v=R(b,i);return e.codex[v.f]||(e.codex[v.f]=[!1,!1,!1]),e.codex[v.f][v.i]=!0,v.f};if(o.id==="enc_veteran_pawn"){const k=((d=o.meta)==null?void 0:d.goodsId)??"w6",b=D[k],v=((l=o.meta)==null?void 0:l.price)??Math.round(b.cost*.35),$=Math.round(v*1.85);if(t==="low"||t==="fair"){const T=t==="low"?v:$;if(e.cash<T)return o.resolved=!1,{ok:!1,msg:"金币不足"};e.cash-=T;const _=++e.uidSeq;e.inv[_]={uid:_,id:b.id,dur:Math.max(2,b.dur-(t==="low"?1:0)),fake:0,out:!1,origin:"event",boughtDay:e.day},e.seenW[b.id]=!0,y(e,{k:"event",t:`老兵典当收进【${b.name}】`,v:-T});let L="";if(t==="fair"){const P=r(),B=qe(e,s,"clue_veteran");P&&(L+=`并套出第 ${P} 层情报！`),B&&(L+=`还意外发现【${B}】！`)}return o.resultText=`以 ${T}G 收进【${b.name}】${L}`,{ok:!0,msg:o.resultText}}return o.resultText="老兵叹了口气，转身消失在雾里。",{ok:!0,msg:o.resultText}}if(o.id==="enc_bard_hype"){if(t==="buy"){if(e.cash<75)return o.resolved=!1,{ok:!1,msg:"金币不足 75G"};e.cash-=75,e.hypedGoodsId=((n=o.meta)==null?void 0:n.goodsId)??null;const k=((a=D[e.hypedGoodsId??""])==null?void 0:a.name)??"货品";return y(e,{k:"event",t:`雇诗人炒作【${k}】热搜`,v:-75}),o.resultText=`全城酒馆都在传颂【${k}】神威——今日该货建议价 +35%！`,{ok:!0,msg:o.resultText}}return o.resultText="诗人耸耸肩去隔壁讨酒喝了。",{ok:!0,msg:o.resultText}}if(o.id==="enc_noble_flex"){if(t==="sell"){const k=Number((c=o.meta)==null?void 0:c.goodsId),b=e.inv[k],v=b?D[b.id]:void 0,$=((u=o.meta)==null?void 0:u.price)??100;return!b||b.out||!v?(o.resultText="那件货刚被卖走了，贵族公子撇了撇嘴拂袖离去。",{ok:!0,msg:o.resultText}):(delete e.inv[k],e.cash+=$,e.soldW[v.id]=(e.soldW[v.id]??0)+1,y(e,{k:"sell",t:`贵族公子高价扫走【${v.name}】`,v:$}),o.resultText=`贵族公子满意地拎着【${v.name}】走了，留下一袋 +${$}G！`,{ok:!0,msg:o.resultText})}return A(e,2,"对贵族公子坦诚相待"),o.resultText="贵族公子赞你是个老实掌柜（风评 +2）。",{ok:!0,msg:o.resultText}}if(o.id==="enc_alchemist_swap"){if(t==="swap"){const k=Number((h=o.meta)==null?void 0:h.goodsId),b=e.inv[k];if(!b||b.out)return o.resultText="那件回收旧货已经卖掉了，炼金匠摇头离开。",{ok:!0,msg:o.resultText};delete e.inv[k];const v=he.filter(T=>T.kind==="item"&&T.q>=3),$=[];for(let T=0;T<2;T++){const _=R(v,i),L=++e.uidSeq;e.inv[L]={uid:L,id:_.id,dur:1,fake:0,out:!1,origin:"event",boughtDay:e.day},e.seenW[_.id]=!0,$.push(_.name)}return y(e,{k:"event",t:`炼金匠以旧换新得 ${$.join("+")}`,v:0,journalOnly:!0}),o.resultText=`用沾灰旧货换得【${$.join("、")}】！`,{ok:!0,msg:o.resultText}}return o.resultText="炼金匠收起药箱告辞。",{ok:!0,msg:o.resultText}}if(o.id==="enc_banner_gift")return t==="cash"?(e.cash+=90,A(e,2,"幸存老客登门送谢礼"),y(e,{k:"event",t:"幸存老客送锦旗谢礼",v:90}),o.resultText="收下 90G 谢礼并挂起锦旗（风评 +2）！"):(A(e,5,"婉拒谢礼博得美名"),e.nextPurseBonus=Math.max(e.nextPurseBonus,.25),o.resultText="你故作淡然推回礼金，围观人群大赞义商（风评 +5，下客钱袋 +25%）！"),{ok:!0,msg:o.resultText};if(o.id==="enc_black_robe"){if(t==="buy"){const k=((m=o.meta)==null?void 0:m.price)??80,b=D[((f=o.meta)==null?void 0:f.goodsId)??"w13"];if(e.cash<k)return o.resolved=!1,{ok:!1,msg:"金币不足"};e.cash-=k;const v=++e.uidSeq;e.inv[v]={uid:v,id:b.id,dur:b.dur,fake:0,out:!1,origin:"event",boughtDay:e.day},e.seenW[b.id]=!0,y(e,{k:"buy",t:`黑袍人处收进【${b.name}】`,v:-k});const $=qe(e,s,"clue_veteran");return o.resultText=`入手黑市孤品【${b.name}】！${$?`还夹出【${$}】！`:""}`,{ok:!0,msg:o.resultText}}return o.resultText="黑袍人冷笑一声退回阴影。",{ok:!0,msg:o.resultText}}if(o.id==="enc_avenger"){if(t==="scare")o.resultText="你猛拍橡木柜台露出墙上的凶器，复仇者脸色发白夺门而逃！";else if(t==="pay"){if(e.cash<65)return o.resolved=!1,{ok:!1,msg:"金币不足 65G"};e.cash-=65,A(e,1,"破财抚恤死者家属"),y(e,{k:"event",t:"抚恤死者家属封口费",v:-65}),o.resultText="塞了 65G 抚恤金平息风波（风评 +1）。"}else if(t==="recruit"){const k=Ce(e,"剑士","自负",0,i),b=ot(e,k);b.purse=Math.round(b.purse*1.15),b.avengingFor=(p=o.meta)==null?void 0:p.victimName,e.customers.push(b),o.resultText="三言两语忽悠成功！红眼复仇者气冲冲排进了今天买剑队列——送他们一家团聚！"}else A(e,-2,"冷血甩锅死者家属"),o.resultText="你指着“出门概不退换”的木牌耸了耸肩（风评 −2）。";return{ok:!0,msg:o.resultText}}if(o.id==="enc_loan_shark"){if(t==="loan"){const k=oe(e).find(T=>{var _;return((_=D[T.id])==null?void 0:_.kind)==="weapon"});if(!k)return o.resolved=!1,{ok:!1,msg:"架上没有武器可赊"};const b=D[k.id],v=Ce(e,"盗贼","贪婪",0,i),$=ot(e,v);return $.purse=0,$.bought.push(k.uid),k.out=!0,$.loanDeal={amount:Math.round(b.cost*2.4),collateral:95,goodsName:b.name},e.customers.push($),y(e,{k:"loan",t:`签卖身契赊出【${b.name}】`,v:0,journalOnly:!0}),o.resultText=`签下高利贷契约！亡命徒已拿着【${b.name}】排在队尾，点他可直接送进塔验结果！`,{ok:!0,msg:o.resultText}}return o.resultText="你把穷鬼赶出了店门。",{ok:!0,msg:o.resultText}}if(o.id==="enc_thug_extort"){const k=((g=o.meta)==null?void 0:g.price)??90;if(t==="scare")e.cash+=35,y(e,{k:"event",t:"黑道威名反收泼皮孝敬",v:35}),o.resultText="刀疤泼皮认出你就是暗街大人物，当场赔笑奉上 +35G 孝敬！";else if(t==="pay"){if(e.cash<k)return o.resolved=!1,{ok:!1,msg:`金币不足 ${k}G`};e.cash-=k,y(e,{k:"event",t:"交黑蛇帮平安费",v:-k}),o.resultText=`交了 ${k}G 买个清净。`}else if(t==="trick"){const b=Ce(e,"盗贼","自负",0,i),v=ot(e,b);e.customers.push(v),o.resultText="你吹得天花乱坠，刀疤泼皮居然心动打算买把家伙自己去闯塔发财！已加入今日队列。"}else A(e,-3,"门口遭黑蛇帮泼脏水"),o.resultText="泼皮骂骂咧咧往招牌泼了桶臭水（风评 −3）。";return{ok:!0,msg:o.resultText}}if(o.id==="enc_dark_bounty")return t==="accept"?(e.darkBounty={active:!0,reward:220,done:!1},o.resultText="接下暗花黑单！今天只要有任意一位客人死在第 2 层及以上，立刻结算 +220G 暗花！"):(A(e,2,"拒绝地下买命暗花"),o.resultText="你摆手拒绝了这单买命钱（风评 +2）。"),{ok:!0,msg:o.resultText};if(t==="sabotage"){if(e.cash<70)return o.resolved=!1,{ok:!1,msg:"金币不足 70G"};e.cash-=70,A(e,3,"小咕噜半夜抹黑对手招牌"),y(e,{k:"event",t:"抹黑竞争对手招牌",v:-70}),o.resultText="灰爪连夜把隔壁招牌涂成了“欠债跑路”，客流全回了你这儿（风评 +3）！"}else A(e,-2,"隔壁铺子散播流言"),o.resultText="街坊嘀咕了两天（风评 −2）。";return{ok:!0,msg:o.resultText}}function Ot(e,t){return nt[t].reqUps.some(i=>F(e,i))}function Yi(e,t,s){const i=e.inv[t];if(!i||i.out)return{ok:!1,err:"货品不在架上",paid:0};const o=D[i.id];if(!o||o.kind==="item")return{ok:!1,err:"消耗品无法魔改",paid:0};if(s===null)return i.mod=void 0,{ok:!0,paid:0};if(!Ot(e,s))return{ok:!1,err:nt[s].reqText,paid:0};if(i.mod===s)return{ok:!0,paid:0};const r=nt[s],d=s==="wax"&&(e.freeWaxUses??0)>0,l=d?0:F(e,"C3")?Math.round(r.cost*.5):r.cost;return e.cash<l?{ok:!1,err:`金币不足（需 ${l}G）`,paid:0}:(d&&(e.freeWaxUses=Math.max(0,(e.freeWaxUses??1)-1)),e.cash-=l,i.mod=s,y(e,{k:"mod",t:`魔改「${r.name}」（${o.name}）${d?"（收集奖励免费）":""}`,v:-l,journalOnly:l===0}),{ok:!0,paid:l})}function Xi(e,t,s,i){const o=e.inv[t];if(!o)return null;const r=D[o.id];if(!r||r.kind!=="weapon"||r.q<3)return null;if(o.kills=(o.kills??0)+1,o.victims=[...o.victims??[],s].slice(-6),e.stats){const a=e.stats.mostLethalWeapon;(!a||o.kills>=a.kills)&&(e.stats.mostLethalWeapon={name:r.name,kills:o.kills,victims:[...o.victims]})}e.originStyle==="blade_smith"&&(o.bonusAtk=(o.bonusAtk??0)+4);const d=F(e,"D3")?3:4,l=o.bloodStage??0;let n=l;if(o.kills>=d?n=2:o.kills>=2&&(n=1),n===2&&i){i.everAwakenedWeapon=!0,i.unlockedStyles.blade_smith=!0,i.bloodCollection||(i.bloodCollection={});const a=i.bloodCollection[r.id];i.bloodCollection[r.id]={id:r.id,name:r.name,bestKills:Math.max(o.kills,(a==null?void 0:a.bestKills)??0),firstSeason:(a==null?void 0:a.firstSeason)??e.season,victims:[...o.victims??[]]}}return n>l?(o.bloodStage=n,{name:r.name,stage:n,kills:o.kills}):null}function Ji(e,t,s){const i=e.inv[t];if(!i||i.out)return{ok:!1,err:"该武器不在货架上"};const o=D[i.id];if(!o||(i.bloodStage??0)<2)return{ok:!1,err:"仅已觉醒的【传世凶器】可挂墙供奉"};const r=zt(s);if(e.enshrined.length>=r)return{ok:!1,err:`本季凶器展墙已挂满 ${r} 件（跨季收集 6 件不同凶器可扩至 4 格）`};const d=`《嗜血·${o.name}》`,l={uid:i.uid,id:o.id,name:d,season:e.season,kills:i.kills??4,victims:i.victims??[],mod:i.mod};if(delete e.inv[t],e.enshrined.push(l),s){s.museum.unshift(l),s.museum.length>24&&s.museum.pop(),s.everAwakenedWeapon=!0,s.unlockedStyles.blade_smith=!0,s.bloodCollection||(s.bloodCollection={});const n=s.bloodCollection[o.id];s.bloodCollection[o.id]={id:o.id,name:o.name,bestKills:Math.max(l.kills,(n==null?void 0:n.bestKills)??0),firstSeason:(n==null?void 0:n.firstSeason)??e.season,victims:[...l.victims]}}return y(e,{k:"event",t:`供奉镇店凶器 ${d} 上墙`,v:0,note:"全客钱袋+8% · 盘口赔率+15%",journalOnly:!0}),{ok:!0,title:d}}function en(e,t){if(!F(e,"A4"))return{ok:!1,msg:"尚未修建白道【赏金茶座】"};const s=e.teaUsedToday??0;if(s>=2)return{ok:!1,msg:"今日热茶已奉完 2 壶，明日再来"};if(t.teaServed)return{ok:!1,msg:"这位客人已经喝过茶啦"};e.teaUsedToday=s+1,t.teaServed=!0;const i=e.roster.find(r=>r.rid===t.rid);let o;return i&&!i.known&&(wt(e,t),o=i.name),y(e,{k:"misc",t:`赏金茶座奉茶拉家常${o?`（套出真名：${o}）`:""}`,v:0,journalOnly:!0}),{ok:!0,revealedName:o,msg:o?`一壶红茶下肚，他笑呵呵报出大名【${o}】！本单讲价容差 +25%，活着回来再赏 +25G！`:"一壶红茶拉近了交情！本单讲价容差 +25%，活着回来再赏 +25G 与 +1 风评！"}}function tn(e,t){if(!F(e,"C4"))return{ok:!1,msg:"尚未修建黑道【地下验尸房】"};if((e.reforgeUsedToday??0)>=1)return{ok:!1,msg:"今日黑心续命已用过 1 次"};const s=e.inv[t];if(!s||s.out)return{ok:!1,msg:"货品不在架上"};const i=D[s.id];return!i||i.kind==="item"?{ok:!1,msg:"消耗品无法敲直续命"}:s.dur>1?{ok:!1,msg:"仅剩 1 点耐久的濒碎装备才需要续命"}:(e.reforgeUsedToday=(e.reforgeUsedToday??0)+1,s.dur+=1,s.reforged=!0,y(e,{k:"mod",t:`地下验尸房黑心续命【${i.name}】（耐久 1→2）`,v:0,journalOnly:!0}),{ok:!0,msg:`敲直刷漆完毕！【${i.name}】耐久 1→2（虽实攻微降 10%，但外表崭新照卖高价！）`})}function jt(e){return e.skipTutor||e.day>=5}function sn(e,t){const s=Mi[t];return s?e.gollum.gear[t]?{ok:!1,err:"小咕噜已经装备了"}:e.cash<s.cost?{ok:!1,err:`金币不足（还差 ${s.cost-Math.round(e.cash)}G）`}:(e.cash-=s.cost,e.gollum.gear[t]=!0,y(e,{k:"gollum",t:`给${s.ownerName}买【${s.name}】`,v:-s.cost}),{ok:!0,name:s.name}):{ok:!1,err:"无效道具"}}function on(e,t){if(!e.gollum.gear.g_horn)return{ok:!1,err:"尚未购买【红漆大喇叭】"};if(e.gollum.loudUsedToday)return{ok:!1,err:"今天已经喊过一轮特卖了"};const s=e.inv[t];return!s||s.out?{ok:!1,err:"货品不在架上"}:(e.gollum.loudUsedToday=!0,e.gollum.freeBoostUid=t,{ok:!0})}function nn(e,t=Math.random){if(!jt(e))return[];const s=[],i=e.gollum;if(i.pawTask==="scavenge"){const r=!!i.gear.g_cart,d=25+Math.floor(t()*45),l=r?d*2:d;e.cash+=l,y(e,{k:"gollum",t:"灰爪塔底捡破烂换钱",v:l}),s.push(`灰爪从塔底砖缝掏回 +${l}G 散碎铜板`);const n=r?.55:.25;if(t()<n){const a=he.filter(h=>!h.blackMarket&&(r?h.q===2||h.q===3:h.q<=2)),c=R(a,t),u=++e.uidSeq;e.inv[u]={uid:u,id:c.id,dur:Math.max(1,c.dur-1),fake:0,out:!1,origin:"recovered",boughtDay:e.day,recycledCount:1},e.seenW[c.id]=!0,s.push(`还顺手拖回一件二手【${c.name}】！`)}}else i.pawTask==="flyer"&&(i.extraGreedTomorrow=!0,s.push("灰爪趁夜在暗巷贴满黑广告——明天将多来 1 位贪婪肥羊！"));const o=!!i.gear.g_coat;if(i.toothTask==="polish"){const r=i.gear.g_goldteeth?3:2;A(e,r,"金牙在街坊替铺子说好话"),s.push(`金牙满街吹嘘你家铺子稳当（风评 +${r}）`)}else if(i.toothTask==="eavesdrop"){const r=o?1:.55;if(t()<r){const d=ke(e.day),l=[];for(let n=1;n<=d;n++){const a=e.codex[n]??[!1,!1,!1];for(let c=0;c<3;c++)a[c]||l.push({f:n,i:c})}if(l.length){const n=R(l,t);e.codex[n.f]||(e.codex[n.f]=[!1,!1,!1]),e.codex[n.f][n.i]=!0,y(e,{k:"gollum",t:`金牙${o?"穿风衣":""}偷听到第 ${n.f} 层情报`,v:0,journalOnly:!0}),s.push(`金牙${o?"裹着假胡子风衣混进酒馆，100% ":""}套出第 ${n.f} 层【${re[n.f-1].name}】新情报！`)}else e.cash+=40,y(e,{k:"gollum",t:"金牙酒馆倒卖多余怪物八卦",v:40}),s.push("已开放楼层情报已全满！金牙顺手把酒馆八卦卖给说书人赚回 +40G！")}else s.push("金牙蹲酒馆桌底听了一晚上，醉汉光吹牛没漏出干货（穿上【假胡子与风衣】可 100% 套出情报）")}else if(i.toothTask==="scout"&&o){const{synthFloor:r,monsterName:d}=vs(e,1,t),l=r&&d?`（凑齐 3 份残页，拼出第 ${r} 层【${d}】新情报！）`:"";y(e,{k:"gollum",t:"金牙穿风衣放风顺手摸回情报残页",v:0,journalOnly:!0}),s.push(`金牙穿着【假胡子与风衣】放风归来，顺手摸回 1 份情报残页（现 ${e.intelScrap}/3）${l}`)}return s}function rn(e,t){if(e.actBanner=null,e.day===8)e.actBanner={day:8,title:"第一幕高潮 · 全城悬赏淘金节！",desc:"连开两天！全城赏金猎人涌向锁妖塔：每日客流 +1、钱袋 +20%，地下生死盘口赔率整体 ×1.35！"};else if(e.day===16){e.actBanner={day:16,title:"第二幕高潮 · 商会严打紧缩期（D16–D18）！",desc:"连查三天！全街验货警惕 +10%、假货被抓加罚 60G；但真货售价 +18%，侥幸蒙混的假货更是暴利 +20%，还有便衣暗访混入客流！"};const s=e.customers.find(i=>!i.done&&!i.champ);s&&(s.auditor=!0,e.gollum.toothTask==="scout"&&(s.auditorFlagged=!0))}else if(e.day===24){const s=qe(e,t,"clue_act3");e.actBanner={day:24,title:"第三幕高潮 · 宿敌清算狂热期（D24–D26）！",desc:`连嗨三天！全员钱袋 +25%、阵亡掉落金币 +25%，最后七天终局冲刺拉满！${s?`（意外截获【${s}】！）`:""}`}}}function ln(e){if(e.day<10)return{ok:!1,msg:"第 10 天起开放打点酒馆风声"};if(e.bribeUsedDay===e.day)return{ok:!1,msg:"今天已经打点过酒馆了"};if(e.cash<240)return{ok:!1,msg:"金币不足 240G"};e.cash-=240,e.bribeUsedDay=e.day;const s=ke(e.day);let i=Math.max(1,e.hotIntelFloor||1),o=-1;for(let d=s;d>=1;d--){const l=e.codex[d],n=l?l.filter(Boolean).length:0;n>o&&(o=n,i=d)}e.hotIntelFloor=i;let r=0;for(const d of e.customers)d.done||(d.purse=Math.round(d.purse*1.15),r++);return y(e,{k:"misc",t:`打点酒馆炒热第 ${i} 层并招揽肥客`,v:-240}),{ok:!0,msg:`酒馆说书人开始猛吹第 ${i} 层！今日热点已切换，且 ${r} 位未接待客人钱袋 +15%！`}}function an(e,t=Math.random){if(e.day<12)return{ok:!1,msg:"第 12 天起开放暗巷私炉秘铸"};if(e.commissionLastDay&&e.day-e.commissionLastDay<3)return{ok:!1,msg:`铁匠炉火冷却中（第 ${e.commissionLastDay+3} 天可再订）`};if(e.cash<650)return{ok:!1,msg:"金币不足 650G"};const i=he.filter(d=>(d.kind==="weapon"||d.kind==="armor")&&d.q>=4&&(!d.minDay||d.minDay<=e.day+4)),o=R(i.length?i:he.filter(d=>d.q>=3),t);e.cash-=650,e.commissionLastDay=e.day;const r=++e.uidSeq;return e.inv[r]={uid:r,id:o.id,dur:o.dur+1,fake:0,out:!1,origin:"event",boughtDay:e.day,recycledCount:0,cond:"fine"},e.seenW[o.id]=!0,y(e,{k:"buy",t:`私炉秘铸顺手尖货【${o.name}】`,v:-650}),{ok:!0,goodsName:o.name,msg:`暗巷大师秘密送来顺手【${o.name}】（耐久 +1），已摆上货架！`}}function dn(e){const s=e.champTrainCount??0;if(s>=2)return{ok:!1,msg:"本季最多私下特训 2 次"};if(e.cash<460)return{ok:!1,msg:"金币不足 460G"};const i=(e.champ?e.roster.find(o=>o.rid===e.champ.rid&&!o.dead):void 0)??[...e.roster].filter(o=>!o.dead&&o.streak>=2).sort((o,r)=>r.streak-o.streak||r.grow-o.grow)[0];if(!i)return{ok:!1,msg:"尚无连胜 ≥ 2 的常客或封存冠军可供特训"};e.cash-=460,e.champTrainCount=s+1,i.grow=Math.round((i.grow+.14)*100)/100;for(const o of e.customers)o.rid===i.rid&&!o.done&&(o.grow=i.grow);return y(e,{k:"misc",t:`重金特训常客【${i.known?i.name:i.cls}】冲塔`,v:-460}),{ok:!0,msg:`砸下 460G 雇退役教头秘训！该常客永久攻防成长 +14%（当前 +${Math.round(i.grow*100)}%）！`}}function cn(e,t,s=null){const o=(s!==null&&!t.bought.includes(s)?[...t.bought,s]:[...t.bought]).map(c=>de(e,c)).filter(c=>!!c),r=o.filter(c=>c.kind==="weapon"),d=o.some(c=>c.eff==="ice_ward"),l=o.some(c=>c.eff==="calm"),n=ke(e.day),a=[];for(let c=2;c<=n&&a.length<2;c++){const u=e.codex[c];if(!u)continue;const h=re[c-1];if(u[1]&&r.length>0&&r.every(f=>f.cls.every(p=>p==="甲"||!!h.res[p])||f.el!=="无"&&!!h.res[f.el])){a.push({text:`${c}F${h.name}弹刀·易死`,tone:"dead"});continue}if(u[0]&&r.length>0&&r.some(f=>f.cls.some(p=>p!=="甲"&&!!h.weak[p])||f.el!=="无"&&!!h.weak[f.el]||c===5&&f.perk==="lamp")){a.push({text:`${c}F${h.name}克制·易活`,tone:"live"});continue}u[2]&&(c===3&&!d?a.push({text:"3F缺冰霜护符·恐慌",tone:"warn"}):(c===7||c===9)&&!l&&a.push({text:`${c}F缺镇静药·吃控`,tone:"warn"}))}return a}function Is(e,t,s){const i=e.stats??{sent:0,killed:0,fled:0,survived:0,fakesSold:0,maxSingleDeal:0,maxSingleBetWin:0,mostLethalWeapon:null},o=i.sent>0?Math.round(i.killed/i.sent*100):0;let r="B";t==="mastermind"||t==="champion"?r="S+":t==="godfather"||t==="abyss"||t==="buyout"||e.cash>=6e3?r="S":t==="estate"||e.cash>=3e3||s>=20?r="A":t==="bust"&&(r="C");let d="塔下老实算盘手",l="虽说手里沾了点灰，但跟整条黑巷相比你还算留了一手。";return t==="mastermind"?(d="锁妖塔幕后大股东",l="别人在塔里拼命，你在账房给怪物和猎人两边开工资。"):t==="champion"?(d="传奇铸造幕后推手",l="卖了半辈子坑货，最后竟然真亲手养出一位斩穿十层的活传奇！"):t==="godfather"||e.betProfitTotal>=800&&e.rep<=30?(d="暗巷赌盘活阎王",l="前厅卖假剑、后窗压死期，连锁妖塔里的石像鬼都想给你磕一个。"):t==="bust"?(d="倒贴路费慈善家",l="收租官把铁锁挂上门时都忍不住叹气：“没见过开黑店还能把自己开破产的。”"):o>=70&&i.killed>=12?(d="一把铁剑传三代",l=`送进塔 ${i.sent} 人、抬回来 ${i.killed} 具——灰爪和金牙这季跑断了八双草鞋！`):e.rep>=80&&i.fakesSold<=2?(d="黑巷里的白莲花",l="整条街都在造假，就你挂着“童叟无欺”还真干成了百年老字号！"):s>=24?(d="高塔百晓生大掌柜",l="塔里哪只怪怕火怕锤你比它亲妈还清楚，一本攻略卖穿整座城。"):e.betProfitTotal>=500&&(d="铁算盘地下大庄家",l="武器只挣个辛苦钱，真正让你数钱数到手抽筋的是后门那扇小暗窗。"),{grade:r,proprietorTitle:d,roastLine:l,sent:i.sent,killed:i.killed,fled:i.fled,survived:i.survived,killRatePct:o,fakesSold:i.fakesSold,maxSingleDeal:i.maxSingleDeal,maxSingleBetWin:i.maxSingleBetWin,mostLethalWeapon:i.mostLethalWeapon}}function go(e,t,s,i){var l;let o=1;const r=e.inv[s];return e.originStyle==="bookie"&&(o*=.82),Zt(e,"strict_audit")&&ee(e,s)===0&&(o*=1.15),e.hypedGoodsId&&e.hypedGoodsId===t.id&&(o*=1.35),e.gollum.freeBoostUid===s&&(o*=1.25),lt(e.day)==="crackdown"&&(o*=ee(e,s)>0?1.2:1.18),r&&(r.bloodStage===2?o*=1.45:r.bloodStage===1&&(o*=1.2),e.originStyle==="blade_smith"&&(r.bloodStage??0)>0&&(o*=1.25),i.darkBuyer&&((r.bloodStage??0)>0||t.blackMarket)&&(o*=1.4)),((l=e.dailyFlavor)==null?void 0:l.fx)==="rain_def"&&(t.kind==="armor"||t.kind==="item")&&(o*=1.1),i.customOrder&&!i.customOrder.fulfilled&&r&&St(r,t,i.customOrder)&&(o*=i.customOrder.priceMul),o}function un(e,t=Math.random){if(e.day<2)return null;const s=R(Si,t);return{id:s.id,icon:s.icon,title:s.title,desc:s.desc,fx:s.fx,fxHint:s.fxHint,claimed:s.fx!=="cat_coin"}}function hn(e){const t=e.dailyFlavor;return!t||t.fx!=="cat_coin"||t.claimed?{ok:!1,msg:"今天的小确幸已经领过啦"}:(t.claimed=!0,e.cash+=8,y(e,{k:"misc",t:"撸巷口肥橘猫顺走旧铜币",v:8}),{ok:!0,msg:"肥橘呼噜了两声翻了个身，你顺手揣走 +8G 铜币！"})}function fn(e,t=Math.random){return e.day<3||e.day===28||t()>.55?null:{...R(Li,t),claimed:!1}}function pn(e,t=Math.random){const s=e.gollumAntic;if(!s||s.claimed)return{ok:!1,msg:"已经教训过小咕噜啦"};if(s.claimed=!0,s.rewardKind==="gold")return e.cash+=s.val,y(e,{k:"gollum",t:`${s.who==="paw"?"灰爪":"金牙"}柜台杂耍捡漏`,v:s.val}),{ok:!0,msg:s.text};if(s.rewardKind==="rep")return A(e,s.val,`${s.who==="paw"?"灰爪":"金牙"}日常活宝挣了点脸面`),{ok:!0,msg:s.text};if(s.rewardKind==="scrap"){const{synthFloor:i,monsterName:o}=vs(e,1,t),r=i&&o?`（凑齐 3 份残页，拼出第 ${i} 层【${o}】新情报！）`:"";return y(e,{k:"gollum",t:"从灰爪嘴里抢下半张情报残页",v:0,journalOnly:!0}),{ok:!0,msg:s.text+r}}return{ok:!0,msg:s.text}}function St(e,t,s){if(!s||s.fulfilled)return!1;switch(s.matcher){case"gilded":return e.fake>=2;case"cheap_junk":return t.kind==="weapon"&&t.q<=2;case"low_dur_antique":return t.kind!=="item"&&e.dur===1;case"fake_any":return e.fake>=1;case"blood_weapon":return(e.bloodStage??0)>=1;case"ice_gear":return t.el==="冰"||t.eff==="ice_ward";case"heavy_blunt":return t.kind==="weapon"&&t.cls.includes("钝");case"armor_only":return t.kind==="armor";case"modded_gear":return!!e.mod;case"consumable_bundle":return t.kind==="item";case"high_epic":return t.kind!=="item"&&t.q>=4;case"cursed_black":return!!t.blackMarket||t.kind!=="item"&&e.origin==="recovered";default:return!1}}function mn(e,t=Math.random){if(e.day<7||e.day===28||t()>.62)return;const s=e.customers.filter(l=>!l.done&&!l.champ&&!l.auditor);if(!s.length)return;const i=R(s,t),o=oe(e),r=qt.filter(l=>l.matcher==="fake_any"&&o.some(n=>{var a;return((a=D[n.id])==null?void 0:a.kind)!=="item"})||l.matcher==="gilded"&&(e.fakeUnlocked[2]||e.originStyle==="fake_lord")&&o.some(n=>{var a;return((a=D[n.id])==null?void 0:a.kind)!=="item"})||l.matcher==="modded_gear"&&F(e,"C1")&&o.some(n=>{var a;return((a=D[n.id])==null?void 0:a.kind)!=="item"})?!0:o.some(n=>{const a=D[n.id];return a?St(n,a,{...l,fulfilled:!1}):!1})),d=r.length&&t()<.78?R(r,t):R(qt,t);i.customOrder={...d,fulfilled:!1},i.purse=Math.round(i.purse*1.28)+45}function bn(e,t,s,i,o=Math.random){const r=i.map(c=>e.inv[c]).filter(c=>!!c),d=r.some(c=>c.fake>0),l=r.some(c=>c.mod==="bell"),n=r.some(c=>c.mod==="rust_poison"),a=r.some(c=>{const u=D[c.id];return!!(u!=null&&u.blackMarket||(u==null?void 0:u.perk)==="cursed_axe"||(u==null?void 0:u.perk)==="cursed_greed")});return l?R(je.bell_mod,o):n&&s>=2?R(je.rust_mod,o):d?R(je.fake_bend,o):a?R(je.cursed_gear,o):s===2&&o()<.75?R(je.floor_gargoyle,o):s===3&&o()<.75?R(je.floor_cerberus,o):s>=6&&o()<.7?R(je.floor_deep,o):R(je.byTrait[t.trait],o)}const kn=[{day:4,npcId:"roland",act:1},{day:6,npcId:"smith",act:1},{day:10,npcId:"landlord",act:1},{day:11,npcId:"roland",act:2},{day:13,npcId:"smith",act:2},{day:15,npcId:"landlord",act:2},{day:19,npcId:"roland",act:3},{day:20,npcId:"smith",act:3},{day:22,npcId:"landlord",act:3},{day:25,npcId:"landlord",act:4},{day:26,npcId:"smith",act:4},{day:27,npcId:"roland",act:4}];function gn(e){e.storyState||(e.storyState={roland:0,smith:0,landlord:0});const t=kn.find(r=>r.day===e.day);if(!t||e.storyState[t.npcId]>=t.act)return null;const s=mo[t.npcId];let i="",o="";if(t.npcId==="roland")if(t.act===1)i="第一幕 · 攒了半年饭钱的见习生",o="“掌柜您好！我叫小罗兰，刚通过圣殿笔试，攒了整整 80G 准备进锁妖塔扬名立万！求您帮我挑把趁手的好剑，我全听您的！”";else if(t.act===2){const r=e.storyState.rolandPath==="dark";i=r?"第二幕 · 拄着断剑一瘸一拐回来":"第二幕 · 灰头土脸却满眼星光",o=r?"“呜……掌柜，上次您卖我那把镀铜铁片一进二楼就弯了，我靠装死才爬出来！但我还是想再拼一次，您能借我点真家伙吗？”":"“掌柜！多亏上次您给我的厚道真剑，我硬生生砍翻了二楼石像鬼！这是我分到的一半赏金，今天想请您再指点指点！”"}else if(t.act===3){const r=e.storyState.rolandPath==="dark";i=r?"第三幕 · 赌上圣殿祖传徽章":"第三幕 · 冲刺深层的最后筹备",o=r?"“我没钱了……可圣殿下周就要考核！这枚祖传圣骑士金徽章押给您，换一件能闯进深层的神兵，求您了！”":"“我已被列为圣殿预备骑士，下周要单闯高层试炼！掌柜，您一直是我在塔下唯一信任的长辈，能帮我打点一套好装吗？”"}else{const r=e.storyState.rolandPath==="dark";i=r?"终幕 · 麻袋里掉出的圣殿徽章":"终幕 · 银光骑士登门挂匾",o=r?"灰爪半夜从塔底拖回一只沉重的旧铠甲袋——里面滚出小罗兰的圣殿金徽与整整一袋未拆封的考核悬赏金，夹着张歪歪扭扭的纸条：“掌柜，下辈子别卖我脆剑了……”":"街口号角齐鸣！身披银铠的小罗兰率队凯旋，亲自捧着一箱赏金与高层手绘地图停在你家黑店门口：“诸位！这位掌柜是整条街最有良心的恩人！”"}else if(t.npcId==="smith")if(t.act===1)i="第一幕 · 拎着火钳上门兴师问罪",o="“姓黑的！你给我出来！街坊都说你半夜从塔底扒死人铁片翻新卖，把整条街的兵器行价都搅臭了！今天咱俩把话摊开说！”";else if(t.act===2){const r=e.storyState.smithPath==="ally";i=r?"第二幕 · 后门悄悄递来的废铁胚":"第二幕 · 铁匠铺偷偷压价抢客",o=r?"“咳……别声张！上回聊完我想通了，老实打铁真赚不到钱。我炉子里废掉的精良铁坯，55G 全包给你拿去造假魔改，神不知鬼不觉！”":"“哼！听说你店里风头正盛？我刚在门口挂了全场八折大牌子——要么乖乖掏 90G 行业会费，要么咱俩拼个你死我活！”"}else if(t.act===3){const r=e.storyState.smithPath==="ally";i=r?"第三幕 · 严打风声下的深夜通风":"第三幕 · 铁匠带着稽查官指认黑店",o=r?"“掌柜快藏账本！商会稽查明天要突击抽查整条街，我刚替你把咱俩的进货单烧了，顺手从醉鬼巡查兜里摸出条高层情报！”":"“就是他！整条街最黑心的二道贩子！不过嘛……如果掌柜肯把那笔黑钱分我一点，我倒是可以改口说认错门了。”"}else{const r=e.storyState.smithPath==="ally";i=r?"终幕 · 塔下兵器联合垄断集团":"终幕 · 老铁匠关门清盘退隐",o=r?"“哈哈哈哈！整条锁妖塔大街现在全归咱俩说了算——我打真铁你卖假货，一条龙全包！这是本季咱俩的分成红利！”":"“我斗不过你这黑心算盘……明天我就把铺子盘出去回乡种地了。炉底最后一口压箱紫装，你要不要顺手吞了？”"}else if(t.act===1)i="第一幕 · 醉眼收租官漏了嘴",o="“收租前跟你说句掏心窝子的话……你真以为锁妖塔里的怪物杀不完是天灾？哼，昨晚我亲眼看见商会的黑马车往塔底卸货呢。”";else if(t.act===2)i="第二幕 · 账本夹层里的半张红单",o="“别瞪眼，我只是个替商会跑腿收租的。我手里正好扣着半张王城元老的私账——掏 120G 买我一壶好酒，这张密约归你。”";else if(t.act===3)i="第三幕 · 终期房租的桌面下交易",o="“第 30 天那笔 3650G 终期大租可不好凑吧？现在塞我 220G 打点上下，我提前把你的终期房租账单改掉两成（立减 20%）——干不干？”";else{const r=e.storyState.landlordPath==="bribe";i=r?"终幕 · 商会内幕红利悄然到账":"终幕 · 铁面官掀桌与街坊力挺",o=r?"“合作愉快，掌柜！第 30 天房租 8 折的批文我已经盖好火漆了，顺手把商会元老漏下来的 280G 尾款打进你暗账！”":"“哼，敬酒不吃吃罚酒！第 30 天少一个铜板我就封你的门！”——谁料门外围观的赏金猎人齐声喝彩，反倒把你捧成了硬骨头老字号！"}return{npcId:t.npcId,act:t.act,npcName:s.name,npcTitle:s.title,chapterTitle:i,quote:o,resolved:!1}}function vn(e,t){var i,o,r,d,l,n,a;const s=Oe(e);if(t.npcId==="roland")return t.act===1?[{key:"scam",label:"卖他一把刷漆脆铁片（+80G）",sub:"黑心线：立赚 80G · 风评 −2 · 埋下悲惨伏笔",tone:"stamp"},{key:"mentor",label:"实诚卖真铁剑并塞瓶药（+35G）",sub:"良心线：少赚点 · 风评 +3 · 帮菜鸟活下来",tone:"main"}]:t.act===2?((i=e.storyState)==null?void 0:i.rolandPath)==="dark"?[{key:"scam",label:"继续忽悠他签 95G 赊账条！",sub:"黑心线：立收 95G 押金 · 风评 −2",tone:"stamp"},{key:"mentor",label:"良心发现送他把精良护具（−40G）",sub:"转良心线：风评 +4 · 获得 1 条情报",tone:"main",disabled:e.cash<40}]:[{key:"mentor",label:"欣慰收下 90G 谢礼并继续关照",sub:"良心线：+90G · 风评 +2 · 得 1 条新情报",tone:"main"},{key:"scam",label:"趁他信任狠宰一笔 160G 假攻略！",sub:"转黑心线：+160G · 风评 −4",tone:"stamp"}]:t.act===3?[{key:"scam",label:"收走圣骑士金徽，塞他把脆刃（+150G）",sub:"黑心线：榨干最后价值 · 终幕收割巨额遗物",tone:"stamp"},{key:"mentor",label:"砸 110G 赞助他配齐精良战装",sub:"良心线：前期投入 · 终幕高额回报+风评大涨",tone:"main",disabled:e.cash<110}]:[{key:"finale",label:((o=e.storyState)==null?void 0:o.rolandPath)==="dark"?"默默锁好金徽与遗物（+420G）":"笑纳银光骑士谢礼与锦旗（+380G）",sub:"小罗兰四幕人物志 · 完结",tone:((r=e.storyState)==null?void 0:r.rolandPath)==="dark"?"stamp":"main"}];if(t.npcId==="smith"){if(t.act===1)return[{key:"ally",label:"拉他入伙：“咱们黑白分工发财”",sub:"合作线：风评 +1 · 日后低价供货",tone:"main"},{key:"crush",label:"拍柜台冷笑：“生意各凭本事！”",sub:"商战线：夺走他两单散客 +75G · 风评 −2",tone:"stamp"}];if(t.act===2){if(((d=e.storyState)==null?void 0:d.smithPath)==="ally")return[{key:"ally",label:"花 55G 吃进一箱高阶半成品",sub:"血赚 1 件精良装备 + 免费镀金机会",tone:"main",disabled:e.cash<55},{key:"crush",label:"反手举报他偷漏铁税（+110G 赏金）",sub:"转商战线：+110G · 风评 −3",tone:"stamp"}];const c=[{key:"ally",label:"掏 90G 握手言和谈合作",sub:"转合作线：风评 +2 · 化敌为友",tone:"ghost",disabled:e.cash<90},{key:"crush",label:"硬刚到底：半夜砸他折扣木牌",sub:"商战线：今日客人钱袋 +15% · 风评 −2",tone:"stamp"}];return s&&c.unshift({key:"dark_crush",label:"【黑道威慑】叫黑蛇帮堵他铺门！",sub:"零代价逼他退让 · 反收 +85G",tone:"dark"}),c}return t.act===3?((l=e.storyState)==null?void 0:l.smithPath)==="ally"?[{key:"ally",label:"接下通风报信（+180G + 高层情报）",sub:"铁哥们硬核助攻！",tone:"main"}]:[{key:"pay",label:"塞 100G 让他闭嘴改口",sub:"破财免灾",tone:"ghost",disabled:e.cash<100},{key:"crush",label:"反咬他私铸军械，双双挨训",sub:"省下 100G · 风评 −3",tone:"stamp"}]:[{key:"finale",label:((n=e.storyState)==null?void 0:n.smithPath)==="ally"?"签收联合垄断分红（+520G）":"花 180G 吞并炉底紫装并扫货（得史诗装+350G）",sub:"王铁匠四幕人物志 · 完结",tone:"main"}]}return t.act===1?[{key:"bribe",label:"递上一杯烈酒套近乎（−30G）",sub:"结盟线：套出 1 条新情报 · 开启商会暗线",tone:"main",disabled:e.cash<30},{key:"rebel",label:"冷脸应付：“少废话，租金我按时交”",sub:"硬刚线：不花钱 · 风评 +2",tone:"ghost"}]:t.act===2?[{key:"bribe",label:"掏 120G 买下商会私账密约",sub:"必得【商会密约残页】+ 1 条深层情报！",tone:"stamp",disabled:e.cash<120},{key:"rebel",label:"装糊涂拒收脏账",sub:"省钱 · 风评 +2",tone:"ghost"}]:t.act===3?[{key:"bribe",label:"塞 220G 暗中入股打点上下",sub:"第 30 天终期房租永久立减 20%（省 ~730G！）",tone:"stamp",disabled:e.cash<220},{key:"rebel",label:"当面撕毁黑协议！",sub:"风评 +5 · 收获街坊敬重",tone:"main"}]:[{key:"finale",label:((a=e.storyState)==null?void 0:a.landlordPath)==="bribe"?"收下内幕红利（+280G · D30房租8折）":"听着门外喝彩开门迎客（风评+6 · 今日客袋+18%）",sub:"霍克收租官四幕人物志 · 完结",tone:"main"}]}function yn(e,t,s,i=Math.random){var l;const o=e.activeStoryBeat;if(!o||o.resolved)return{ok:!1,msg:"该幕人物志已处理"};e.storyState||(e.storyState={roland:0,smith:0,landlord:0});const r=()=>{const n=ke(e.day),a=[];for(let u=1;u<=n;u++){const h=e.codex[u]??[!1,!1,!1];for(let m=0;m<3;m++)h[m]||a.push({f:u,i:m})}if(!a.length)return null;const c=R(a,i);return e.codex[c.f]||(e.codex[c.f]=[!1,!1,!1]),e.codex[c.f][c.i]=!0,c.f};let d="";if(o.npcId==="roland")if(o.act===1)t==="scam"?(e.storyState.rolandPath="dark",e.cash+=80,A(e,-2,"坑了菜鸟见习生小罗兰"),y(e,{k:"event",t:"人物志 · 坑卖小罗兰刷漆脆铁片",v:80}),d="小罗兰欢天喜地捧着刷漆铁片进了塔，你顺手把 80G 扫进钱匣（风评 −2）。"):(e.storyState.rolandPath="mentor",e.cash+=35,A(e,3,"厚道照顾菜鸟圣骑士小罗兰"),y(e,{k:"event",t:"人物志 · 实诚帮小罗兰挑真剑",v:35}),d="小罗兰眼眶通红鞠了一躬，带着你的真剑和药水迈进塔门（+35G · 风评 +3）。");else if(o.act===2)if(t==="scam"){const n=e.storyState.rolandPath==="mentor"?160:95;e.storyState.rolandPath="dark",e.cash+=n,A(e,n===160?-4:-2,"继续在菜鸟小罗兰身上榨油水"),y(e,{k:"event",t:"人物志 · 再次狠宰小罗兰",v:n}),d=`你面不改色又从他身上榨出 +${n}G——小罗兰咬牙冲回塔里去了。`}else{if(e.storyState.rolandPath==="dark"){if(e.cash<40)return{ok:!1,msg:"金币不足 40G"};e.cash-=40,A(e,4,"良心发现资助小罗兰");const a=r();y(e,{k:"event",t:"人物志 · 良心发现送小罗兰好甲",v:-40}),d=`你破天荒掏 40G 补给他件结实货！小罗兰激动得送上${a?`第 ${a} 层情报`:"满口谢意"}（风评 +4）。`}else{e.cash+=90,A(e,2,"小罗兰凯旋返场分红");const a=r();y(e,{k:"event",t:"人物志 · 小罗兰分来赏金谢礼",v:90}),d=`小罗兰塞来 +90G 赏金谢礼${a?`，还兴奋地画了第 ${a} 层怪物弱点`:""}（风评 +2）！`}e.storyState.rolandPath="mentor"}else if(o.act===3)if(t==="scam")e.storyState.rolandPath="dark",e.cash+=150,A(e,-3,"收走小罗兰祖传圣殿金徽"),y(e,{k:"event",t:"人物志 · 扣下小罗兰圣殿金徽",v:150}),d="你一把扣下他沉甸甸的圣殿金徽（+150G），顺手塞了把脆弱假剑送他去深层……";else{if(e.cash<110)return{ok:!1,msg:"金币不足 110G"};e.storyState.rolandPath="mentor",e.cash-=110,A(e,4,"重金赞助小罗兰冲刺高层试炼"),y(e,{k:"event",t:"人物志 · 赞助小罗兰备战高层",v:-110}),d="小罗兰单膝跪地发誓必报此恩，意气风发奔向高塔深处（−110G · 风评 +4）！"}else if(e.storyState.rolandPath==="dark")e.cash+=420,A(e,-3,"私吞小罗兰阵亡悬赏遗物"),y(e,{k:"event",t:"人物志终幕 · 小罗兰阵亡遗物与赏金",v:420}),d="你默不作声地把 +420G 锁进铁匣，那枚染血的圣殿金徽在烛火下格外刺眼。";else{e.cash+=380,A(e,8,"银光骑士小罗兰亲自登门挂匾致谢");const n=r(),a=r();y(e,{k:"event",t:"人物志终幕 · 银光骑士小罗兰重金答谢",v:380}),d=`银光骑士小罗兰豪掷 +380G 谢礼、全街口碑暴涨（风评 +8）${n||a?"，还赠上高层绝密手绘图":""}！`}else if(o.npcId==="smith")if(o.act===1)t==="ally"?(e.storyState.smithPath="ally",A(e,1,"与街对面王铁匠谈笑化干戈"),y(e,{k:"event",t:"人物志 · 与王铁匠握手谈合作",v:0,journalOnly:!0}),d="王铁匠半信半疑放下火钳：“行，看你以后怎么分成！”（风评 +1）"):(e.storyState.smithPath="crush",e.cash+=75,A(e,-2,"与王铁匠当街撕破脸抢客"),y(e,{k:"event",t:"人物志 · 抢走王铁匠门前散客",v:75}),d="你冷笑着截胡了两单本来要去铁匠铺的买卖（+75G），王铁匠气得吹胡子瞪眼！");else if(o.act===2)if(t==="ally"){const n=e.storyState.smithPath==="crush",a=n?90:55;if(e.cash<a)return{ok:!1,msg:`金币不足 ${a}G`};if(e.cash-=a,e.storyState.smithPath="ally",n)A(e,2,"与王铁匠握手言和"),y(e,{k:"event",t:"人物志 · 掏钱与王铁匠言和",v:-a}),d="90G 换来一条街和平共处，王铁匠收起了八折竞争牌（风评 +2）。";else{const c=he.filter(m=>m.q===3&&m.kind!=="item"&&!m.blackMarket),u=R(c,i),h=++e.uidSeq;e.inv[h]={uid:h,id:u.id,dur:u.dur,fake:0,out:!1,origin:"event",boughtDay:e.day},e.seenW[u.id]=!0,y(e,{k:"event",t:`人物志 · 低价吃进王铁匠【${u.name}】`,v:-a}),d=`只花 55G 就搬回一件完好精良货【${u.name}】，血赚！`}}else if(t==="dark_crush")e.storyState.smithPath="crush",e.cash+=85,y(e,{k:"event",t:"人物志 · 黑道镇压王铁匠反收孝敬",v:85}),d="黑蛇帮几个壮汉往铁匠铺一蹲，王铁匠连夜送来 +85G 息事宁人！";else{const n=e.storyState.smithPath==="ally";if(e.storyState.smithPath="crush",n)e.cash+=110,A(e,-3,"背刺举报王铁匠偷税"),y(e,{k:"event",t:"人物志 · 举报王铁匠领赏金",v:110}),d="你反手把王铁匠卖了赚走 +110G 赏金，彻底与街对面结下死仇！";else{for(const a of e.customers)a.done||(a.purse=Math.round(a.purse*1.15));A(e,-2,"半夜砸烂王铁匠折扣牌"),y(e,{k:"event",t:"人物志 · 商战截流客人预算 +15%",v:0,journalOnly:!0}),d="没了隔壁分流，今天排队的客人钱袋全部更鼓了（+15% · 风评 −2）！"}}else if(o.act===3)if(t==="ally"){e.cash+=180;const n=r();y(e,{k:"event",t:"人物志 · 王铁匠通风报信送分红",v:180}),d=`王铁匠替你化解严打危机还塞来 +180G${n?` 与第 ${n} 层情报`:""}，够义气！`}else if(t==="pay"){if(e.cash<100)return{ok:!1,msg:"金币不足 100G"};e.cash-=100,y(e,{k:"event",t:"人物志 · 破财打发王铁匠",v:-100}),d="塞了 100G 堵住王铁匠的嘴，稽查官狐疑地走了。"}else A(e,-3,"与王铁匠当街互咬双双挨训"),y(e,{k:"event",t:"人物志 · 反咬王铁匠一毛不拔",v:0,journalOnly:!0}),d="你一张嘴反把王铁匠扯下水，省了 100G，就是街坊风评掉了 3 点。";else if(e.storyState.smithPath==="ally")e.cash+=520,y(e,{k:"event",t:"人物志终幕 · 塔下兵器联合垄断分红",v:520}),d="黑白双铺彻底垄断锁妖塔大街！王铁匠笑呵呵点齐 +520G 分红拍在柜台上！";else{e.cash+=170;const a=he.filter(h=>h.q===4&&h.kind!=="item"&&!h.blackMarket),c=R(a,i),u=++e.uidSeq;e.inv[u]={uid:u,id:c.id,dur:c.dur+1,fake:0,out:!1,origin:"event",boughtDay:e.day,cond:"fine"},e.seenW[c.id]=!0,y(e,{k:"event",t:`人物志终幕 · 吞并铁匠铺得【${c.name}】与净盈`,v:170}),d=`王铁匠黯然退隐！你低价吞下他的镇店史诗【${c.name}】（耐久 +1）并净赚 +170G！`}else if(o.act===1)if(t==="bribe"){if(e.cash<30)return{ok:!1,msg:"金币不足 30G"};e.cash-=30,e.storyState.landlordPath="bribe";const n=r();y(e,{k:"event",t:"人物志 · 请霍克收租官喝烈酒套话",v:-30}),d=`霍克喝得舌头打卷，漏出不少商会内幕${n?`并顺口说出第 ${n} 层情报`:""}！`}else e.storyState.landlordPath="rebel",A(e,2,"对收租官不卑不亢"),y(e,{k:"event",t:"人物志 · 冷脸打发收租官",v:0,journalOnly:!0}),d="霍克冷哼一声转身离去，门外看客反倒佩服你硬气（风评 +2）。";else if(o.act===2)if(t==="bribe"){if(e.cash<120)return{ok:!1,msg:"金币不足 120G"};e.cash-=120,e.storyState.landlordPath="bribe";const n=r(),a=((l=rt.find(u=>!e.cluesThisRun.includes(u.id)&&!(s!=null&&s.secretClues[u.id])))==null?void 0:l.id)??"clue_audit",c=qe(e,s,a);y(e,{k:"event",t:"人物志 · 购得商会私账密约",v:-120}),d=`砸 120G 买下绝密私账！获得${c?`【${c}】`:"商会内线筹码"}${n?`与第 ${n} 层情报`:""}！`}else e.storyState.landlordPath="rebel",A(e,2,"拒收来路不明的商会脏账"),y(e,{k:"event",t:"人物志 · 拒买商会脏账",v:0,journalOnly:!0}),d="你干净利落地摆手回绝，保住了手头现金还涨了 2 点风评。";else if(o.act===3)if(t==="bribe"){if(e.cash<220)return{ok:!1,msg:"金币不足 220G"};e.cash-=220,e.storyState.landlordPath="bribe",e.storyState.finalRentDiscount=!0,y(e,{k:"event",t:"人物志 · 打点霍克锁定终期房租 8 折",v:-220}),d="霍克悄悄在你的第 30 天租单上敲了密印——终期房租永久立减 20%（狂省 ~730G）！"}else e.storyState.landlordPath="rebel",A(e,5,"当面撕毁商会黑租协议"),y(e,{k:"event",t:"人物志 · 当面撕毁收租官黑协议",v:0,journalOnly:!0}),d="你当众把黑协议撕了个粉碎！霍克铁青着脸走了，街坊口碑飙升 +5！";else if(e.storyState.landlordPath==="bribe")e.cash+=280,e.storyState.finalRentDiscount=!0,y(e,{k:"event",t:"人物志终幕 · 商会内幕尾款红利",v:280}),d="霍克悄声点清 +280G 暗账分红，你的第 30 天终期房租已稳享 8 折！";else{A(e,6,"硬刚商会铁面官，全街敬重");for(const n of e.customers)n.done||(n.purse=Math.round(n.purse*1.18));y(e,{k:"event",t:"人物志终幕 · 全街力挺今日客袋 +18%",v:0,journalOnly:!0}),d="整条街的猎人都慕名来捧你的场——风评 +6，今日所有客人钱袋 +18%！"}return o.resolved=!0,o.resultText=d,e.storyState[o.npcId]=o.act,{ok:!0,msg:d}}const Ue=[{id:"hw_sword_1",cls:"剑士",title:"架招震麻虎口",short:"格挡重击必松手",gossip:"“剑士最爱摆架子格挡，只要照着剑脊猛拍两下，他虎口震麻连剑都攥不住！”",battleNote:"怪物照着鬼舌递来的小纸条专拍剑脊，剑士虎口震麻防线大开！"},{id:"hw_sword_2",cls:"剑士",title:"贪刀露下盘",short:"猛劈时脚踝全空",gossip:"“这帮挥剑的莽夫劈爽了就忘了收脚，往小腿肚子挠一下准保跪！”",battleNote:"怪物听鬼舌支招贴地扫腿，剑士贪刀收不住脚当场跪了！"},{id:"hw_guard_1",cls:"守卫",title:"重盾转身死角",short:"破除「盾击苦战」保底",gossip:"“铁桶大汉举着门板大的盾，左后脚跟永远转不过来，绕后一口就破防！”",battleNote:"怪物按鬼舌画的红圈绕到盾牌死角，直接破了守卫的「盾击苦战」！"},{id:"hw_guard_2",cls:"守卫",title:"闷罐喘不上气",short:"护甲防御折损 −30%",gossip:"“他们穿得跟焖锅似的，专往头盔缝里吐口烟，铁甲再厚也得呛晕！”",battleNote:"怪物往守卫头盔缝里猛灌黑烟，厚重护甲瞬间成了闷罐（实防 −30%）！"},{id:"hw_mage_1",cls:"法师",title:"念咒闭眼两秒",short:"废掉「奥术过载」爆发",gossip:"“法师憋大招时非得闭着眼装深沉，趁那两秒扔块石子砸脑门，法术当场哑火！”",battleNote:"怪物照着黑店攻略趁法师闭眼念咒砸去一砖，直接打断「奥术过载」！"},{id:"hw_mage_2",cls:"法师",title:"蓝袍一撕就慌",short:"近身贴脸杀伤 +40%",gossip:"“看着唬人，其实袍子底下连块皮垫都没塞，贴到脸前他只会拿法杖乱捅！”",battleNote:"怪物听鬼舌的话直接贴脸扑上，法师手忙脚乱毫无招架之力！"},{id:"hw_thief_1",cls:"盗贼",title:"反潜撒石灰粉",short:"破除「潜行绕过」与逃跑",gossip:"“泥鳅最爱钻墙角阴影，往地板撒把白灰加荧光苔藓，脚印亮得跟灯笼似的！”",battleNote:"怪物按鬼舌教的撒了一地塔底荧光灰，盗贼潜行现形、退路彻底封死！"},{id:"hw_thief_2",cls:"盗贼",title:"贴左墙绊索癖",short:"锁死脚底抹油必掉装",gossip:"“这群贼跑路十个有九个贴左手边墙根溜，拉根鱼线一绊一个准！”",battleNote:"盗贼刚想脚底抹油贴左墙开溜，一头栽进怪物拉好的绊索里！"},{id:"hw_ranger_1",cls:"游侠",title:"贴身割断弓弦",short:"废掉「远射风筝」减伤",gossip:"“游侠就指望拉开距离放风筝，闷头贴上去扯断弓弦，他立马傻眼！”",battleNote:"怪物记着鬼舌的忠告闷头贴脸扯断弓弦，游侠「远射风筝」当场作废！"},{id:"hw_ranger_2",cls:"游侠",title:"堵死退路拐角",short:"杀伤 +35% 逼入绝境",gossip:"“游侠进门先瞄逃生口，派两只小怪堵住门框，他手抖得连箭都搭不上！”",battleNote:"怪物提前把石门拐角堵得严严实实，游侠退无可退惨遭围殴！"}];Object.fromEntries(Ue.map(e=>[e.id,e]));function xs(){return{unlocked:!1,comicPending:!1,comicSeen:!1,humanCodex:{},orders:[],floorWeakSold:{},floorRigged:{},floorBoosted:{},sacrificeQuest:null,totalDeals:0}}function at(e){return e.underworld||(e.underworld=xs()),e.underworld}function ws(e){const t=e.underworld;return t?Object.values(t.humanCodex).filter(Boolean).length:0}function $n(e,t){var l;const s=at(e),i=!!(t!=null&&t.thirdGollumUnlocked),o=e.season>=2||((t==null?void 0:t.totalSeasons)??0)>=1;if(s.unlocked||!i&&!o)return!1;const r=(((l=e.gollum)==null?void 0:l.totalDrags)??0)+((t==null?void 0:t.totalDragsAllTime)??0);return(i?e.day>=2:e.day>=5||r>=8)?(s.unlocked=!0,s.comicSeen||(s.comicPending=!0),t&&(t.thirdGollumUnlocked=!0),ws(e)===0&&(s.humanCodex.hw_sword_1=!0,s.humanCodex.hw_guard_1=!0),y(e,{k:"gollum",t:"地窖暗洞揭秘！第三只小咕噜【鬼舌】开启人鬼双边暗市",v:0,journalOnly:!0}),!0):!1}function xn(e,t){const s=e.underworld;if(!s||!s.unlocked)return null;const i=Ue.filter(r=>r.cls===t&&!s.humanCodex[r.id]);if(!i.length)return null;const o=i[0];return s.humanCodex[o.id]=!0,y(e,{k:"gollum",t:`鬼舌蹲点记下【${t}死穴·${o.title}】`,v:0,journalOnly:!0}),o}function Ms(e,t=Math.random){const s=at(e);if(s.orders=[],s.floorWeakSold={},s.floorRigged={},s.floorBoosted={},s.sacrificeQuest=null,!s.unlocked||e.day===28)return;const i=ke(e.day),o=oe(e),r=[],d=new Set;for(let n=Math.min(i,8);n>=2;n--){const a=re[n-1],c=o.find(u=>{const h=D[u.id];return h?h.kind==="weapon"?h.cls.some(m=>m!=="甲"&&!!a.weak[m])||h.el!=="无"&&!!a.weak[h.el]:n===3&&h.eff==="ice_ward":!1});if(c){const u=D[c.id],h=Math.max(45,Math.round(u.cost*1.8));r.push({id:`mo_counter_${e.day}_${n}`,kind:"buy_counter",floor:n,monsterName:a.name,title:`${n}F【${a.name}】高价买断【${u.name}】`,quote:`鬼舌学着${a.name}哆嗦的腔调：“老板快行行好！把架上那件【${u.name}】卖给我砸烂吧，我出 ${h}G 暗金，省得明天有人拿它敲我脑壳！”`,sub:`立刻卖掉【${u.name}】赚 +${h}G · 今日 ${n}F 怪物士气大涨（T/K +15%）`,targetUid:c.uid,targetGoodsName:u.name,goldDelta:h,resolved:!1}),d.add("buy_counter");break}}const l=Ue.filter(n=>s.humanCodex[n.id]);if(l.length>0&&r.length<2){const n=R(l,t),a=se(Math.min(i,2+Math.floor(t()*Math.max(1,i-1))),2,i),c=re[a-1],u=115+a*18;r.push({id:`mo_weak_${e.day}_${a}`,kind:"buy_weakness",floor:a,monsterName:c.name,title:`${a}F【${c.name}】求购《${n.cls}死穴》`,quote:`鬼舌贼笑着压低声音：“${c.name}昨晚被${n.cls}气得直拍地板，托我出 ${u}G 买条《${n.title}》小抄——今天谁敢带${n.cls}上 ${a} 楼，包他回不来！”`,sub:`立赚 +${u}G · 今日 ${a}F 专克【${n.cls}】（${n.short}）`,weaknessId:n.id,targetCls:n.cls,goldDelta:u,resolved:!1}),d.add("buy_weakness")}if(r.length<2){const n=t()<.55||e.roster.some(u=>!u.dead&&u.streak>=2),a=se(Math.min(i,2+Math.floor(t()*Math.max(1,i-1))),2,i),c=re[a-1];if(n){const u=85+a*20;r.push({id:`mo_throw_${e.day}_${a}`,kind:"throw_match",floor:a,monsterName:c.name,title:`买通 ${a}F【${c.name}】配合打假赛`,quote:`鬼舌拍胸脯打包票：“我跟 ${a} 楼那位混熟了！老板您掏 ${u}G 给它买两筐烤肉，今天咱家养的常客路过它那儿，它直接翻白眼装晕放行！”`,sub:`花费 −${u}G · 今日 ${a}F 怪物配合放水（T/K −35%，保冠军/冲风评神技）`,goldDelta:-u,resolved:!1})}else{const u=t()<.5,h=t(),m=h<.45?"epic":h<.85?"intel":"clue",f=m==="epic"?"顺手高阶装备 1 件":m==="intel"?"高层怪物情报 2 条":"商会绝密残页 + 90G";r.push({id:`mo_sac_${e.day}_${a}`,kind:"bounty_sacrifice",floor:a,monsterName:c.name,title:`${a}F【${c.name}】以宝换命黑单`,quote:`鬼舌舔了舔嘴唇：“${c.name}蹲在 ${a} 楼闷得发慌，说只要今天老板送 1 个${u?"拿着假货的倒霉蛋":"倒霉大侠"}死在它手底下解闷，它就把窝里藏的【${f}】托我捎上来！”`,sub:`0 成本接单 · 今日有客死在 ${a}F 即刻领奖【${f}】`,goldDelta:0,needFake:u,rewardKind:m,rewardLabel:f,resolved:!1})}}s.orders=r}function wn(e,t){const s=at(e),i=s.orders.find(o=>o.id===t);if(!i||i.resolved)return{ok:!1,msg:"该怪物密单已处理"};if(i.kind==="buy_counter"){const o=i.targetUid,r=o!==void 0?e.inv[o]:void 0;return!r||r.out?(i.resolved=!0,i.resultText="那件克制家伙刚被前厅卖走了，鬼舌只好摊手回去赔笑。",{ok:!1,msg:i.resultText}):(delete e.inv[o],e.cash+=i.goldDelta,s.floorBoosted[i.floor]=!0,s.totalDeals++,i.resolved=!0,i.resultText=`鬼舌连夜把【${i.targetGoodsName}】扛进 ${i.floor}F 砸成废铁，带回 +${i.goldDelta}G 暗金！${i.monsterName}今天士气爆棚！`,y(e,{k:"gollum",t:`鬼舌暗市 · 卖断【${i.targetGoodsName}】给 ${i.floor}F ${i.monsterName}`,v:i.goldDelta}),{ok:!0,msg:i.resultText})}if(i.kind==="buy_weakness")return e.cash+=i.goldDelta,s.floorWeakSold[i.floor]||(s.floorWeakSold[i.floor]=[]),i.targetCls&&!s.floorWeakSold[i.floor].includes(i.targetCls)&&s.floorWeakSold[i.floor].push(i.targetCls),s.totalDeals++,i.resolved=!0,i.resultText=`交易成交（+${i.goldDelta}G）！${i.floor}F【${i.monsterName}】把《${i.targetCls}死穴》背得滚瓜烂熟，今天专盯${i.targetCls}下狠手！`,y(e,{k:"gollum",t:`鬼舌暗市 · 兜售《${i.targetCls}死穴》给 ${i.floor}F ${i.monsterName}`,v:i.goldDelta}),{ok:!0,msg:i.resultText};if(i.kind==="throw_match"){const o=Math.abs(i.goldDelta);return e.cash<o?{ok:!1,msg:`金币不足 ${o}G`}:(e.cash-=o,s.floorRigged[i.floor]=!0,s.totalDeals++,i.resolved=!0,i.resultText=`烤肉送到！${i.floor}F【${i.monsterName}】拍着肚子保证：今天咱店里的客人一进门它就假装崴脚放水（T/K −35%）！`,y(e,{k:"gollum",t:`鬼舌暗市 · 买通 ${i.floor}F ${i.monsterName} 配合打假赛`,v:-o}),{ok:!0,msg:i.resultText})}return s.sacrificeQuest={floor:i.floor,monsterName:i.monsterName,needFake:!!i.needFake,rewardKind:i.rewardKind??"epic",rewardLabel:i.rewardLabel??"顺手高阶装备 1 件",done:!1},s.totalDeals++,i.resolved=!0,i.resultText=`已接下以宝换命黑单：今日送 1 位${i.needFake?"带假货的":""}倒霉蛋死在 ${i.floor}F，鬼舌立刻捎回【${i.rewardLabel}】！`,y(e,{k:"gollum",t:`鬼舌暗市 · 接下 ${i.floor}F ${i.monsterName} 换宝黑单`,v:0,journalOnly:!0}),{ok:!0,msg:i.resultText}}function Mn(e,t,s,i,o=Math.random){var n,a;const r=(n=e.underworld)==null?void 0:n.sacrificeQuest;if(!r||r.done||t!==r.floor||r.needFake&&!s)return null;if(r.done=!0,r.rewardKind==="epic"){const c=he.filter(m=>m.kind!=="item"&&m.q>=3&&m.q<=4&&!m.blackMarket),u=R(c,o),h=++e.uidSeq;return e.inv[h]={uid:h,id:u.id,dur:u.dur+1,fake:0,out:!1,origin:"event",boughtDay:e.day,cond:"fine"},e.seenW[u.id]=!0,y(e,{k:"gollum",t:`鬼舌捎回 ${r.floor}F 怪物谢礼【${u.name}】(+1耐)`,v:0,journalOnly:!0}),`鬼舌乐滋滋从暗洞递出 ${r.monsterName} 的私藏谢礼：顺手【${u.name}】（耐久 +1）已摆上货架！`}if(r.rewardKind==="intel"){const c=ke(e.day);let u=0;for(let m=c;m>=1&&u<2;m--){e.codex[m]||(e.codex[m]=[!1,!1,!1]);for(let f=0;f<3&&u<2;f++)e.codex[m][f]||(e.codex[m][f]=!0,u++)}const h=u<2?(2-u)*75:0;return h>0&&(e.cash+=h),y(e,{k:"gollum",t:`鬼舌换回 ${u} 条高层怪物情报${h?` + ${h}G`:""}`,v:h}),`鬼舌把 ${r.monsterName} 窝里的旧笔记全顺回来了：白赚 ${u} 条高层情报${h?` + ${h}G`:""}！`}e.cash+=90;const d=((a=rt.find(c=>!e.cluesThisRun.includes(c.id)&&!(i!=null&&i.secretClues[c.id])))==null?void 0:a.id)??"clue_veteran",l=qe(e,i,d);return y(e,{k:"gollum",t:`鬼舌换回怪物私藏黑金${l?`与【${l}】`:""}`,v:90}),`鬼舌从 ${r.monsterName} 牙齿缝里抠出 +90G 黑金${l?`，还夹着绝密【${l}】`:""}！`}function vo(e,t=Math.random){var l;if(e.day===28||e.day===30||e.activeStoryBeat&&!e.activeStoryBeat.resolved)return null;const s=e.season>=2||!!((l=e.underworld)!=null&&l.unlocked);if(!s&&(e.day<14||e.cash<1800)||s&&e.day<7)return null;const i=e.lastPressureDay??-99;if(e.day-i<6||t()>(s?.55:.42))return null;e.lastPressureDay=e.day;const r=R(["royal_levy","tax_audit","syndicate_cut"],t);if(r==="royal_levy"){const n=Math.max(180,Math.round(110+e.cash*.14));return{kind:r,title:"皇室战时军饷征缴令",speaker:"王城军需传令官",quote:`传令官一脚踹开店门，亮出烫金蜡印：“前线粮草告急！陛下下旨，锁妖塔下所有大户按家底摊派军饷——你这铺子今日应缴 ${n}G，少一个铜板就封柜！”`,cashAsk:n,resolved:!1}}if(r==="tax_audit"){const n=Math.max(150,Math.round(90+e.cash*.12));return{kind:r,title:"官府税务暗查 · 倒查三年账",speaker:"冷脸税吏师爷",quote:`税吏翻了翻你前厅的薄账本，冷笑一声：“掌柜，账面看着清汤寡水，后屋炉火倒烧得挺旺啊？补交营业苛税 ${n}G，咱们就当没看见后屋那几间房！”`,cashAsk:n,resolved:!1}}const d=Math.max(190,Math.round(120+e.cash*.16));return{kind:"syndicate_cut",title:"黑商会“塔下抽水”登门勒索",speaker:"独眼黑商会头目",quote:`黑衣壮汉把一把生锈短刀拍在天平上：“别装傻，你半夜在塔底干的那些买卖我们全看在眼里！按规矩交 ${d}G 抽水费，不然明天整条黑巷都没人敢进你的门！”`,cashAsk:d,resolved:!1}}function Sn(e,t){var i;if(t.kind==="royal_levy"){const o=oe(e).filter(r=>{var d;return((d=D[r.id])==null?void 0:d.kind)!=="item"});return[{key:"pay",label:`咬牙如数缴饷（−${t.cashAsk}G）`,sub:"破财消灾 · 风评 +2（落个爱国商户好名声）",tone:"main",disabled:e.cash<t.cashAsk},{key:"fake_tribute",label:"拿架上破烂刷金漆充军械！",sub:`60% 蒙混省下全部 ${t.cashAsk}G · 40% 穿帮罚双倍 & 风评 −5`,tone:"stamp",disabled:o.length<1},{key:"stall",label:"哭穷硬拖不给",sub:"保住钱袋 · 军需官门口贴黑榜（风评 −6）",tone:"ghost"}]}if(t.kind==="tax_audit"){const o=Math.round(t.cashAsk*.5),r=[{key:"pay",label:`老实补齐苛税（−${t.cashAsk}G）`,sub:"账清无事 · 风评 +1",tone:"main",disabled:e.cash<t.cashAsk},{key:"bribe_half",label:`桌底下塞半价打点师爷（−${o}G）`,sub:"省一半钱 · 风评 −2",tone:"stamp",disabled:e.cash<o},{key:"stall",label:"耍赖拒缴",sub:"省钱 · 被记黑档风评 −5",tone:"ghost"}];return e.rep>=75&&r.unshift({key:"white_plaque",label:`【百年良心招牌免半税】仅缴 −${o}G`,sub:"风评 ≥75 专属特权 · 零副作用体面过关！",tone:"dark",disabled:e.cash<o}),r}const s=[{key:"pay",label:`花钱买平安（−${t.cashAsk}G）`,sub:"黑商会收钱走人，相安无事",tone:"main",disabled:e.cash<t.cashAsk},{key:"stall",label:"拍桌硬刚绝不交保护费！",sub:"省下黑钱 · 风评 −4 且今日客流受惊",tone:"ghost"}];return(i=e.underworld)!=null&&i.unlocked&&s.unshift({key:"ghost_trap",label:"【鬼舌暗算】花 60G 骗黑商会线人进塔灭口！",sub:"70% 一毛不拔还倒摸 +140G 死人钱包 · 30% 漏风掉 −5 风评",tone:"dark",disabled:e.cash<60}),s}function Ln(e,t,s=Math.random){var o;const i=e.pressureEvent;if(!i||i.resolved)return{ok:!1,msg:"该事件已处理"};if(i.kind==="royal_levy")if(t==="pay"){if(e.cash<i.cashAsk)return{ok:!1,msg:`金币不足 ${i.cashAsk}G`};e.cash-=i.cashAsk,A(e,2,"如数缴纳皇室战时军饷"),y(e,{k:"event",t:"缴纳皇室战时军饷",v:-i.cashAsk}),i.resultText=`忍痛缴了 ${i.cashAsk}G 军饷，传令官给你门框贴了张「急公好义」金条（风评 +2）。`}else if(t==="fake_tribute"){const r=oe(e).filter(n=>{var a;return((a=D[n.id])==null?void 0:a.kind)!=="item"});if(!r.length)return{ok:!1,msg:"架上没有装备可拿去刷漆充数"};r.sort((n,a)=>{var c,u;return(((c=D[n.id])==null?void 0:c.cost)??0)-(((u=D[a.id])==null?void 0:u.cost)??0)});const d=r[0],l=((o=D[d.id])==null?void 0:o.name)??"破烂装备";if(delete e.inv[d.uid],s()<.6)y(e,{k:"fake",t:`刷漆【${l}】糊弄皇室军需官省下巨款`,v:0,journalOnly:!0}),i.resultText=`大获全胜！军需官连箱子都没开就夸你仗义，1 件【${l}】直接省下 ${i.cashAsk}G！`;else{const n=Math.min(e.cash,Math.round(i.cashAsk*1.4));e.cash-=n,A(e,-5,"以次充好欺瞒皇室军需官穿帮"),y(e,{k:"event",t:"糊弄军需官穿帮遭重罚",v:-n}),i.resultText=`糟了！漆还没干就沾了军需官一手金粉，当场重罚 −${n}G 且风评 −5！`}}else A(e,-6,"抗缴皇室战时军饷"),y(e,{k:"event",t:"哭穷硬拖皇室军饷",v:0,journalOnly:!0}),i.resultText="传令官冷笑着在门口贴了抗税黑榜（风评 −6），但好歹保住了钱箱。";else if(i.kind==="tax_audit"){const r=Math.round(i.cashAsk*.5);if(t==="pay"){if(e.cash<i.cashAsk)return{ok:!1,msg:`金币不足 ${i.cashAsk}G`};e.cash-=i.cashAsk,A(e,1,"老实补齐官府营业苛税"),y(e,{k:"event",t:"补交官府倒查苛税",v:-i.cashAsk}),i.resultText=`含泪补缴 ${i.cashAsk}G 苛税，税吏满意合上账本走人（风评 +1）。`}else if(t==="white_plaque"){if(e.cash<r)return{ok:!1,msg:`金币不足 ${r}G`};e.cash-=r,y(e,{k:"event",t:"凭百年良心招牌减半缴税",v:-r}),i.resultText=`街坊都替你说好话！税吏看在老字号面子上只收了一半（−${r}G）！`}else if(t==="bribe_half"){if(e.cash<r)return{ok:!1,msg:`金币不足 ${r}G`};e.cash-=r,A(e,-2,"暗中打点官府税吏平账"),y(e,{k:"event",t:"暗中打点税吏半价平账",v:-r}),i.resultText=`桌底塞了 ${r}G 茶叶费，师爷笑眯眯改了税单（省了一半 · 风评 −2）。`}else A(e,-5,"拒缴官府营业苛税"),y(e,{k:"event",t:"拒缴官府苛税被记黑档",v:0,journalOnly:!0}),i.resultText="税吏甩袖离去前给你记了一笔黑档（风评 −5）。"}else if(t==="pay"){if(e.cash<i.cashAsk)return{ok:!1,msg:`金币不足 ${i.cashAsk}G`};e.cash-=i.cashAsk,y(e,{k:"event",t:"缴纳黑商会塔下抽水费",v:-i.cashAsk}),i.resultText=`掏了 ${i.cashAsk}G 封口费，黑商会头目收起短刀满意离去。`}else if(t==="ghost_trap"){if(e.cash<60)return{ok:!1,msg:"金币不足 60G"};e.cash-=60,s()<.7?(e.cash+=140,y(e,{k:"gollum",t:"鬼舌做局骗黑商会线人进塔失足，反摸黑金",v:80}),i.resultText="绝了！鬼舌假传宝藏消息把黑商会线人引去 2 楼喂了石像鬼，一毛保护费没交还倒摸回 +140G（净赚 +80G）！"):(A(e,-5,"暗算黑商会走漏风声"),y(e,{k:"event",t:"鬼舌做局失手遭黑商会散谣",v:-60}),i.resultText="线人机灵逃脱了！白花了 60G 润口费，黑商会满街造你谣（风评 −5）！")}else A(e,-4,"与黑商会当街撕破脸"),y(e,{k:"event",t:"硬刚黑商会拒交保护费",v:0,journalOnly:!0}),i.resultText="你抄起算盘把他们轰了出去，保住钱袋但街面闹得鸡飞狗跳（风评 −4）。";return i.resolved=!0,{ok:!0,msg:i.resultText??"已处理"}}function qs(e,t){t.totalSeasons=Math.max(1,t.totalSeasons),t.seasonNum=Math.max(2,t.seasonNum),t.thirdGollumUnlocked=!0,t.unlockedStyles={classic:!0,fake_lord:!0,bookie:!0,blade_smith:!0},e.season=Math.max(2,e.season),e.skipTutor=!0;const s=at(e);return s.unlocked=!0,s.comicSeen=!1,s.comicPending=!0,s.humanCodex.hw_sword_1=!0,s.humanCodex.hw_guard_1=!0,s.humanCodex.hw_mage_1=!0,s.humanCodex.hw_thief_1=!0,Ms(e),"GM 生效：已切换至第 2 周目（房租 1.25×）、解锁老三【鬼舌】并刷新今日怪物密单！"}function Tn(e,t){for(let i=1;i<=10;i++)e.codex[i]=[!0,!0,!0];const s=at(e);s.unlocked=!0,t.thirdGollumUnlocked=!0;for(const i of Ue)s.humanCodex[i.id]=!0;for(const i of rt)e.cluesThisRun.includes(i.id)||e.cluesThisRun.push(i.id),t.secretClues[i.id]=!0;return"GM 生效：全 30 条怪物情报 + 全 10 条猎人死穴 + 全 4 块商会密约已解锁！"}const yo={floor:0,name:"无特性假想怪",T:0,K:0,ic:"",weak:{},res:{},mech:"",mechDesc:"",drop:0,intel:[{tag:"弱点",short:"",detail:"",fakeText:""},{tag:"抗性",short:"",detail:"",fakeText:""},{tag:"机制",short:"",detail:"",fakeText:""}]};function Fe(e,t){const s=[];for(const i of t.bought){const o=de(e,i);o&&s.push({uid:i,g:o})}return s}function _n(e,t){if(!t)return 1;const s=Me(e),o=1+Math.floor(s/3)*.03;return s>=20?o*1.25:o}function Ae(e,t,s){return Fe(e,t).some(({g:i})=>i.kind==="item"&&i.eff===s)}function Ve(e,t,s){return Fe(e,t).some(({g:i})=>i.perk===s)}function Cn(e,t){return Fe(e,t).some(({g:s})=>s.el==="冰"||s.perk==="omni"||s.kind==="item"&&s.eff==="ice_ward")}function Ss(e,t,s=yo){var d;const i=Re[t.cls];let o=i.def,r=!1;for(const{uid:l,g:n}of Fe(e,t)){const a=Se[ee(e,l)].realMul*((d=e.inv[l])!=null&&d.reforged?.9:1);if(n.kind==="armor"){const c=n.perk==="mage_robe"&&t.cls==="法师"?1.4:i.fit.甲??1;o+=n.def*c*a}n.kind==="item"&&(n.eff==="def"||n.eff==="heal"||n.eff==="shield")&&(o+=n.effVal??0),n.perk==="cursed_greed"&&(r=!0)}return r&&s.floor>=3&&(o*=.6),s.floor===7&&s.mech==="petrify"&&!Ae(e,t,"calm")&&(o*=.72),o}function us(e,t,s=yo,i=!1){const o=Re[t.cls],r=J[t.trait],d=Ve(e,t,"lamp")||Ve(e,t,"omni"),l=Ae(e,t,"calm")||Ve(e,t,"mage_robe"),n=Ae(e,t,"ice_ward"),a=t.champ&&Me(e)>=20&&s.floor===10;let c=Math.max(o.atk,o.magic);for(const{uid:h,g:m}of Fe(e,t)){if(m.kind!=="weapon")continue;const f=e.inv[h],p=Se[ee(e,h)].realMul*(f!=null&&f.reforged?.9:1),g=(f==null?void 0:f.bonusAtk)??0,k=m.perk==="dark_pierce"||m.perk==="omni"||m.perk==="cursed_axe";for(const b of m.cls){if(b==="甲")continue;const v=(b==="法"?o.magic:o.atk)+(m.atk+g)*(o.fit[b]??1)*p;let $=1;if((f==null?void 0:f.mod)==="rust_poison"&&s.floor>0&&($*=s.floor===1?1.5:.55),s.weak[b]&&($*=s.weak[b]),m.perk==="omni"){let T=1;for(const _ of["火","冰","雷","光","暗"])s.weak[_]&&s.weak[_]>T&&(T=s.weak[_]);$*=T}else if(m.el!=="无"){if(s.weak[m.el])$*=s.weak[m.el];else if(s.res[m.el]&&!(s.floor===5&&d)){const T=s.res[m.el];$*=k?1-(1-T)*.5:T}}if(s.res[b]&&!(s.floor===5&&d)){let T=s.res[b];a&&(T=.78),$*=k?1-(1-T)*.5:T}s.floor===9&&s.mech==="silence"&&b==="法"&&!l&&($*=.25),s.floor===5&&!d&&($*=.5),c=Math.max(c,v*$)}}if(o.mechName==="盾击苦战"){let h=o.atk+Ss(e,t,s)*.55;s.floor===10?h*=a?.65:.45:s.floor===5&&!d&&(h*=.65),c=Math.max(c,h)}let u=1;for(const{g:h}of Fe(e,t))h.kind==="item"&&h.eff==="atk"&&(u*=1+(h.effVal??.22));return n&&s.weak.冰&&(u*=1.35),c*=u,i&&o.mechName==="奥术过载"&&(c*=2.5),c*r.atkMul}function Bt(e,t){const s=Re[t.cls],i=J[t.trait];let o=Math.max(s.atk,s.magic);for(const{uid:r,g:d}of Fe(e,t)){if(d.kind!=="weapon")continue;const l=Se[ee(e,r)].bookMul,n=d.perk==="cursed_greed"?1.8:1;for(const a of d.cls){if(a==="甲")continue;const c=(a==="法"?s.magic:s.atk)+d.atk*(s.fit[a]??1)*l*n;o=Math.max(o,c)}}return s.mechName==="盾击苦战"&&(o=Math.max(o,s.atk+bt(e,t)*.55)),o*i.atkMul}function bt(e,t){const s=Re[t.cls];let i=s.def;for(const{uid:o,g:r}of Fe(e,t)){const d=Se[ee(e,o)].bookMul;if(r.kind==="armor"){const l=r.perk==="mage_robe"&&t.cls==="法师"?1.4:s.fit.甲??1;i+=r.def*l*d}r.kind==="item"&&(r.eff==="def"||r.eff==="heal"||r.eff==="shield")&&(i+=r.effVal??0)}return i}function ut(e,t,s){const i=ke(e);let o=0,r=0;for(let d=1;d<=i;d++){const l=re[d-1];if(t>=l.T)o=d;else break}for(let d=1;d<=i;d++){const l=re[d-1];if(s>=l.K)r=d;else break}return{a:o,d:r,min:Math.min(o,r)}}function Gn(e,t){var ce,ne,fe,we,Le,$e,ge;const s=Re[t.cls],i=J[t.trait],o=ke(e.day),r=!!(t.champ&&e.day>=ps),d=(1+(t.grow||0))*_n(e,t.champ),l=i.killMul||1.5,n=Ae(e,t,"escape"),a=Ae(e,t,"shield"),c=Ae(e,t,"heal"),u=Cn(e,t),h=Ae(e,t,"calm")||Ve(e,t,"mage_robe"),m=Ve(e,t,"lamp")||Ve(e,t,"omni"),f=Ve(e,t,"bow_range"),p=t.bought.some(Z=>{var X;return((X=e.inv[Z])==null?void 0:X.mod)==="bell"}),g=(ce=e.contracts)!=null&&ce.includes("blood_moon")?1.15:1;let k=0,b=a,v=!1,$=!1,T=!1,_=!1,L=!1,P=0;const B=[];for(let Z=1;Z<=o;Z++){const X=re[Z-1],De=us(e,t,X,!1)*d;let N=us(e,t,X,!0)*d,U=Ss(e,t,X)*d;const O=[],ue=e.underworld,K=!!((fe=(ne=ue==null?void 0:ue.floorWeakSold)==null?void 0:ne[Z])!=null&&fe.includes(t.cls)),Te=!!((we=ue==null?void 0:ue.floorRigged)!=null&&we[Z]),We=!!((Le=ue==null?void 0:ue.floorBoosted)!=null&&Le[Z]);let Pe=s.mechName==="远射风筝"?.8:1;f&&Z===1&&(Pe*=.9);let me=Math.round(X.T*g),ie=Math.round(X.K*g);if(Te?(me=Math.max(1,Math.round(me*.65)),ie=Math.max(1,Math.round(ie*.65)),O.push(`🎭 收到鬼舌昨晚送的烤肉！${X.name}假装崴脚翻白眼放水（攻防 −35%）！`)):We&&(me=Math.round(me*1.15),ie=Math.round(ie*1.15),O.push(`🔥 昨夜把克星兵器砸成废铁，${X.name}士气大涨（T/K +15%）！`)),K){const be=Ue.find(xe=>xe.cls===t.cls);be&&O.push(`📜 ${be.battleNote}`),t.cls==="守卫"?U=U*.7:t.cls==="法师"?(N=De,ie=Math.round(ie*1.35)):(t.cls==="游侠"&&(Pe=1),ie=Math.round(ie*1.35))}Z===3&&X.mech==="fear"&&(u?O.push("寒霜压制了双头犬的恐惧狂暴"):(ie=Math.round(ie*1.8),O.push("无冰系压制！双头犬狂暴恐惧（杀伤 ×1.8）"))),Z===5&&(m?O.push("深潜灯照破迷雾，无视全抗性"):O.push("未持深潜灯，迷雾令攻击折半"),Ae(e,t,"ice_ward")||(ie=Math.round(ie*1.35))),Z===7&&X.mech==="petrify"&&(h?O.push("静心药剂免疫了美杜莎石化凝视"):O.push("石化凝视生效，防御大幅下降")),Z===9&&X.mech==="silence"&&(h?O.push("抵御了虚空祭司的法器沉默"):O.push("开场沉默！纯法器伤害骤降")),Z===10&&(t.champ&&Me(e)>=20&&O.push("《深渊攻略》生效：识破深渊之心抗性！"),Ae(e,t,"ice_ward")?O.push("冰霜符挡住了深渊恐惧压制"):ie=Math.round(ie*1.25));for(const{g:be}of Fe(e,t))if(be.kind==="weapon"){if(be.cls.some(xe=>xe!=="甲"&&X.res[xe])){O.push(`${be.name}被${X.name}抗性克制，频频弹刀`);break}if(be.cls.some(xe=>xe!=="甲"&&X.weak[xe])||be.el!=="无"&&X.weak[be.el]){O.push(`${be.name}命中弱点，打出重创！`);break}}let V,te="";N>=me*l?V="kill":De>=me?U>=ie*Pe?V="pass":U>=ie*.6*Pe?(V="win",c?O.push("治疗药水稳住了伤势"):L=!0):b?(b=!1,v=!0,V="win",O.push("护盾符碎裂，硬生生挡下致命一击！")):(V="die",te=`虽能破防但身板太脆（实防 ${Math.round(U)} ＜ 保命需 ${Math.ceil(ie*.6*Pe)}），扛不住反击丧命`):De>=me*.72&&s.mechName==="盾击苦战"&&!K?(V="grit",O.push("举盾苦战硬顶过去")):(V="die",te=`攻势破不了敌（实攻 ${Math.round(De)} ＜ 破防需 ${me}），正面硬拼力竭倒下`);const _e=K||t.bought.some(be=>{var xe;return ee(e,be)>0||((xe=e.inv[be])==null?void 0:xe.mod)==="bell"})||!!(($e=t.intel)!=null&&$e.fake)||De<me*.45;if(V==="die"&&s.mechName==="潜行脱身"&&k===0&&!K&&(V="sneak",k=1,O.push("盗贼借阴影绕过险境")),V==="die"&&n&&(V="escape",_=!0,$=!0,O.push("撕开传送卷轴！带走全部装备瞬间逃生")),V==="die"&&s.mechName==="潜行脱身"&&k>0&&(_e?O.push("退路被封死！这回泥鳅也没能溜掉，当场折在塔里！"):(V="flee",T=!0,O.push("再遇强敌，脚底抹油丢下一半货逃回"))),V==="die"&&te&&O.push(te),B.push({floor:Z,monsterName:X.name,T:me,K:ie,A:Math.round(De*10)/10,Ab:Math.round(N*10)/10,D:Math.round(U*10)/10,res:V,notes:O}),V==="die"||V==="flee"||V==="escape")break;P=Z}const Q=t.bought.some(Z=>ee(e,Z)===0),S=t.bought.some(Z=>ee(e,Z)>0),j=a||c||t.bought.some(Z=>{const X=de(e,Z);return(X==null?void 0:X.kind)==="armor"&&ee(e,Z)===0}),w=ut(e.day,Bt(e,t)*d,bt(e,t)*d);let C=i.amb;t.trait==="贪婪"&&Q&&!S&&j&&!((ge=t.intel)!=null&&ge.fake)&&(C=Math.max(0,C-1));let G;if(r)G=o;else if(t.intel&&!t.intel.fake)G=P;else if(t.intel&&t.intel.fake){const Z=t.intel.vol?Vo:1;G=Math.max(P,w.min)+i.amb+Z+i.gull}else S?G=Math.max(P+1,w.min+C):t.trait==="谨慎"&&w.min>P||t.trait==="精明"&&w.min>=P+2?G=Math.min(o,P+1):G=P+C;if(p&&!r&&G<o){G=Math.min(o,Math.max(G+1,P+1));const Z=B[B.length-1];Z&&Z.notes.push("招怪响铃穗一路作响，把他硬引向更深一层！")}G=Math.max(1,Math.min(o,G));const W=_||T||G<=P,q=W?0:Math.min(P+1,o),z=W&&!T&&!_?B.filter(Z=>Z.floor<=G):B,I=!!(r&&o>=10&&P>=10&&W&&!T&&!_);return{steps:z,reach:P,target:G,alive:W,fled:T,escaped:_,deadFloor:q,open:o,champFinal:r,champWin:I,champLose:!!(r&&!I),usedShield:v,usedEscape:$,hadWinWithoutHeal:L}}function $o(e,t,s=Math.random){var h,m,f,p,g;if(e.stockConds={},((h=e.morningEvent)==null?void 0:h.kind)==="stomachache")return[];const i=e.day<=4?2:e.day<=9?3:e.day<=18?4:5,o=t!=null&&t.perks.extraStock?7:6,r=!!(t!=null&&t.perks.blackMarket||Oe(e)||((m=e.morningEvent)==null?void 0:m.kind)==="smuggler"),d=k=>(!k.blackMarket||r)&&(!k.minDay||e.day>=k.minDay);let l=he.filter(k=>d(k)&&k.q<=i&&k.cost<=Math.max(80,e.cash*.85));l.length<o&&(l=he.filter(k=>d(k)&&k.cost<=Math.max(80,e.cash*.85))),l.length<4&&(l=he.filter(d).sort((k,b)=>k.cost-b.cost).slice(0,o));const n=[],a=new Set,c=k=>{const b=D[k];b&&!a.has(b.id)&&(n.push(b),a.add(b.id))};if(!e.skipTutor&&e.day===1){const b=["w3","w2","w1"].map(v=>D[v]).filter(Boolean);for(const v of b)e.seenW[v.id]=!0;return b}if(e.reservedStockId&&c(e.reservedStockId),!e.skipTutor&&e.day===2?c("w6"):!e.skipTutor&&e.day===3&&c("w1"),((f=e.dayEvent)==null?void 0:f.kind)==="gargoyle_bounty"&&c("w6"),((p=e.dayEvent)==null?void 0:p.kind)==="frost_wave"){const k=he.filter($=>!a.has($.id)&&($.el==="冰"||$.eff==="ice_ward")&&(!$.minDay||$.minDay<=e.day+2)),b=k.find($=>$.el==="冰")??k[0];b&&c(b.id);const v=k.find($=>!a.has($.id));v&&n.length<o&&c(v.id)}if(((g=e.morningEvent)==null?void 0:g.kind)==="smuggler"){const k=he.filter(b=>!a.has(b.id)&&(b.blackMarket||b.q===Math.min(5,i+1)));if(k.length){const b=R(k,s);n.push(b),a.add(b.id)}}let u=0;for(;n.length<o&&u++<200;){const k=R(l,s);a.has(k.id)||(a.add(k.id),n.push(k))}if(e.day>=6)for(const k of n){if(k.kind==="item"||k.id===e.reservedStockId)continue;const b=s();b<.12?e.stockConds[k.id]="flawed":b<.22&&(e.stockConds[k.id]="fine")}for(const k of n)e.seenW[k.id]=!0;return n}function hs(e,t){var o,r,d;let s=1;((o=e.dayEvent)==null?void 0:o.kind)==="discount"&&(s*=.75),(r=e.morningEvent)!=null&&r.priceMul&&(s*=e.morningEvent.priceMul);const i=(d=e.stockConds)==null?void 0:d[t.id];return i==="flawed"?s*=.7:i==="fine"&&(s*=1.15),Math.max(1,Math.round(t.cost*s))}function Bn(e,t,s=Math.random){var l,n;const i=Ut(e),o=oe(e).length;if(t.length>0&&o+t.length>i)return{ok:!1,cost:0,err:`货架已满（现有 ${o}/${i} 格，请先清仓或少选几件）`};let r=0;for(const a of t){const c=D[a];if(!c)return{ok:!1,cost:0,err:"无效商品"};r+=hs(e,c)}if(r>e.cash)return{ok:!1,cost:r,err:`金币不足（需要 ${r}G，当前 ${Math.round(e.cash)}G）`};for(const a of t){const c=D[a],u=(l=e.stockConds)==null?void 0:l[c.id],h=c.kind==="item"?c.dur:u==="flawed"?Math.max(1,c.dur-1):u==="fine"?c.dur+1:c.dur,m=++e.uidSeq;e.inv[m]={uid:m,id:c.id,dur:h,fake:0,out:!1,origin:"bought",boughtDay:e.day,recycledCount:0,cond:u},e.seenW[c.id]=!0}e.cash-=r,e.reservedStockId=null;let d;if(((n=e.morningEvent)==null?void 0:n.kind)==="buy2_get1"&&t.length>=2){const a=he.filter(h=>h.kind==="item"),c=R(a,s),u=++e.uidSeq;e.inv[u]={uid:u,id:c.id,dur:1,fake:0,out:!1,origin:"event",boughtDay:e.day,recycledCount:0},e.seenW[c.id]=!0,d=c.name,y(e,{k:"buy",t:`满 2 件清仓赠品【${c.name}】`,v:0,journalOnly:!0})}return t.length>0&&y(e,{k:"buy",t:`进货 ${t.length} 件`,v:-r}),e.phase="counter",{ok:!0,cost:r,bonusItemName:d}}function Dt(e,t){const s=Se[t];if(t===0)return{unlocked:!0,unlockFee:0,matFee:0,total:0};if(e.originStyle==="fake_lord")return{unlocked:!0,unlockFee:0,matFee:0,total:0};const i=t===3&&Me(e)>=20,o=!!(e.fakeUnlocked[t]||i||F(e,"C1")),r=o?0:s.unlockCost,d=Math.round(s.matCost*pi(e));return{unlocked:o,unlockFee:r,matFee:d,total:r+d}}function Dn(e,t,s){const i=e.inv[t];if(!i||i.out)return{ok:!1,paid:0,err:"货品不在架上"};const o=D[i.id];if(!o||o.kind==="item")return{ok:!1,paid:0,err:"消耗品无法造假"};if(s>0&&Js(e))return{ok:!1,paid:0,err:"第 3 天起开放赝品工艺"};if(s===0)return i.fake=0,{ok:!0,paid:0};if(i.fake===s)return{ok:!0,paid:0};const r=Dt(e,s);if(e.cash<r.total)return{ok:!1,paid:0,err:`金币不足（需 ${r.total}G）`};e.cash-=r.total,r.unlocked||(e.fakeUnlocked[s]=!0),i.fake=s;const d=r.unlockFee>0?`解锁并制作「${Se[s].name}」`:`制作「${Se[s].name}」`;return y(e,{k:"fake",t:`${d}（${o.name}）`,v:-r.total}),{ok:!0,paid:r.total}}function xo(e,t){let s=0;for(const i of oe(e)){const o=D[i.id];o&&(xt(e,t,o)||ys(e,t,o))&&s++}if(!Ne(e)&&!J[t.trait].noIntel&&!t.intel)for(let i=1;i<=10;i++){if(e.volumes[i]){e.volFake[i]||s++;continue}const o=e.codex[i];if(o)for(let r=0;r<3;r++)o[r]&&!e.intelFake[`${i}-${r}`]&&s++}return s}function Je(e){return e.bought.length>0||!!e.intel}function ye(e,t,s){var b;const i=de(e,s);if(!i)return null;const o=J[t.trait],r=Math.max(0,t.purse-t.spent),d=Math.max(8,Math.round(co(e,i,t.cls,s)*go(e,i,s,t))),n=i.kind==="armor"||i.kind==="item"&&i.eff!=="atk"?o.defGoodsK:o.goodsK,a=o.bundleFrenzy&&t.bought.length>0?1+t.bought.length*.2:1,c=((b=e.dailyFlavor)==null?void 0:b.fx)==="hangover_tol"?1.15:1,u=t.teaServed?1.25:1,h=i.kind==="item"&&t.bought.length>0?1.18:1,m=Math.min(Math.round(d*n),r),f=Math.max(10,Math.round(o.tol*ai(e)*a*c*u*h*d/70)),p=Math.max(1,Math.round(i.cost*.75)),g=Math.min(r,Math.round(d*2.5)),k=r<p;return{isIntel:!1,isVol:!1,isFake:ee(e,s)>0,basePrice:d,hiddenW:m,tolS:f,minPrice:k?r:p,maxPrice:k?r:Math.max(p,g),purseLeft:r,skint:k,mustBuy:!1,hateCheap:!!o.hateCheap}}function Ls(e,t,s,i,o,r){const d=J[t.trait],l=Math.max(0,t.purse-t.spent);let n=o?ho(e,s):uo(e,s,i,t.trait);r&&(n=Math.round(n*1.4));const a=d.sharp?Math.round(n*Yo):n,c=t.bought.length>0?1.18:1,u=Math.max(12,Math.round((d.intelTol+fi(e))*.6*c)),h=Math.max(1,Math.round(n*.6)),m=Math.min(l,Math.round(n*2.2)),f=l<h;return{isIntel:!0,isVol:o,isFake:r,basePrice:n,hiddenW:a,tolS:u,minPrice:f?l:h,maxPrice:f?l:Math.max(h,m),purseLeft:l,skint:f,mustBuy:!!d.mustIntel,hateCheap:!1}}function Ts(e,t,s=1,i){if(e.skint||t>e.purseLeft)return 0;if(e.isIntel&&e.mustBuy||e.isIntel&&e.isFake)return 1;if(e.hateCheap&&!e.isIntel&&t<e.basePrice*.85){const d=(e.basePrice*.85-t)/Math.max(10,e.basePrice*.35);return se(.75-d*.5,.15,.75)}if(t<=e.hiddenW)return 1;let o=e.tolS;e.isIntel&&s===2&&i&&(o+=J[i].ripTol);const r=Math.max(0,(t-e.hiddenW)/Math.max(8,o));return Math.max(.05,1-r*r*.75)}function _t(e,t){if(e.skint||t>e.purseLeft)return{zone:"skint",bandLabel:"钱袋见底",line:"他把钱袋底朝天抖了抖 —— 连最低价都凑不出。",mood:"leave"};if(e.isIntel&&e.mustBuy&&t>e.hiddenW)return{zone:"hesitate",bandLabel:"咬牙接受",line:"「……太贵了点。但保命的消息，我非买不可。」",mood:"frown"};if(e.hateCheap&&!e.isIntel&&t<e.basePrice*.85)return{zone:"insulted",bandLabel:"嫌太寒酸",line:"「报这么贱的价，你拿破烂打发叫花子呢？」他冷哼一声。",mood:"dark"};if(t<=e.hiddenW*.88)return{zone:"steal",bandLabel:"爽快稳拿",line:"「这价痛快！包起来吧。」他生怕你反悔。",mood:"happy"};if(t<=e.hiddenW)return{zone:"safe",bandLabel:"眼神松动",line:"「还算公道，我收下了。」他开始摸钱袋。",mood:"nod"};const s=(t-e.hiddenW)/Math.max(8,e.tolS);return s<=.25?{zone:"hesitate",bandLabel:"略有犹豫",line:"「啧，略微贵了点吧……」他皱起眉，手指摩挲着钱袋。",mood:"frown"}:s<=.58?{zone:"angry",bandLabel:"脸色发沉",line:"「你这是趁火打劫啊？」他脸色沉了下来，随时可能谈崩。",mood:"dark"}:{zone:"walkout",bandLabel:"转身欲走",line:"「算了，当我白跑一趟。」他一只脚已经迈向门外。",mood:"leave"}}function Kt(e,t,s,i){var u,h;const o=ee(e,s);if(o===0)return null;if(Ee(e,`${t.trait}:fake`),t.auditor){const m=(h=(u=e.gollum)==null?void 0:u.gear)!=null&&h.g_smoke?80:160,f=Math.min(e.cash,m);e.cash-=f,e.dayFake++,t.auditor=!1,Ye(e,H.stainFake),A(e,-5,"被商会暗访打假员当场抓包",ae(e,t));const p=Es(e);return e.ban[`${t.cls}-${t.trait}`]=e.day+p,y(e,{k:"fake",t:"暗访打假员当场罚款",v:-f,who:ae(e,t)}),{title:"商会暗访抓包！",quote:`「亮牌！我是商会暗访打假员——竟敢把假货卖到本官头上？罚款 ${f}G！」`,repLoss:5,banDays:p,isIntel:!1}}if(t.vip||t.darkBuyer)return null;const r=e.inv[s],d=de(e,s);if(t.customOrder&&!t.customOrder.fulfilled&&t.customOrder.allowFakeNoInspect&&r&&d&&St(r,d,t.customOrder)||i()>=$i(e,s,t.trait))return null;const l=de(e,s),n=Se[o];e.dayFake++,Ye(e,H.stainFake),A(e,H.fakeCaught,`赝品被${t.trait}识破`,ae(e,t));const a=Es(e);e.ban[`${t.cls}-${t.trait}`]=e.day+a;const c=lt(e.day)==="crackdown"?Math.min(e.cash,60):0;return c>0&&(e.cash-=c),y(e,{k:"fake",t:`${(l==null?void 0:l.name)??"赝品"}被当场掂出${c>0?"（严打期加罚）":""}`,v:-c,who:ae(e,t),note:`封杀 ${a} 天`}),{title:c>0?"严打期穿帮加罚！":"他掂出来了",quote:c>0?`「这不是${n.name}的成色！巡街卫兵快来——当场罚没 ${c}G！」`:`「这不是${n.name}的成色，当我没摸过真家伙？」`,repLoss:Math.abs(H.fakeCaught),banDays:a,isIntel:!1}}function Vt(e,t,s,i,o,r="",d){var k;const l=de(e,s);if(!l)return{status:"blocked",price:0,message:"货品已失效"};const n=ee(e,s),a=ae(e,t);let c=null;if(!xt(e,t,l)&&ys(e,t,l)&&(c=Pi(e,t,l)),t.bought.push(s),t.paid[s]=i,e.inv[s].out=!0,t.spent+=i,e.cash+=i,e.soldW[l.id]=(e.soldW[l.id]??0)+1,e.soldT[t.trait]=(e.soldT[t.trait]??0)+1,e.stats||(e.stats={sent:0,killed:0,fled:0,survived:0,fakesSold:0,maxSingleDeal:0,maxSingleBetWin:0,mostLethalWeapon:null}),i>e.stats.maxSingleDeal&&(e.stats.maxSingleDeal=Math.round(i)),n>0&&e.stats.fakesSold++,e.enshrined.length>0){const b=Math.round(i*(Math.min(4,e.enshrined.length)*.08/(1+Math.min(4,e.enshrined.length)*.08)));b>0&&(e.trophyBonusGold=(e.trophyBonusGold??0)+b)}const u=ve(e,t);u&&(u.lastPaidByGoods[l.id]=i);let h="",m="";const f=e.inv[s];if(t.customOrder&&!t.customOrder.fulfilled&&f&&St(f,l,t.customOrder)){t.customOrder.fulfilled=!0;const b=t.customOrder.bonusGold;b>0&&(e.cash+=b,y(e,{k:"sell",t:`奇葩定制赏金 · ${t.customOrder.title}`,v:b,who:a})),m=` · 📜 定制命中「${t.customOrder.title}」额外赏金 +${b}G！`}if(n>0){e.dayFake++,Ye(e,H.stainFake);const b=so(e);A(e,-b,`赝品蒙混过关（${l.name}）`,a),y(e,{k:"fake",t:`${r}${l.name}（${Se[n].name}）`,v:i,who:a})}else if(i<=o*.85&&(t.kindDeal=!0),y(e,{k:"sell",t:`${r}${l.name}`,v:i,who:a}),t.auditor){t.auditor=!1,e.cash+=60,A(e,4,"通过商会暗访员真货抽检",a),y(e,{k:"event",t:"商会暗访抽检合格奖金",v:60,who:a});const b=qe(e,d,"clue_audit");h=` · 暗访员亮牌点赞（+60G · 风评+4${b?` · 得【${b}】`:""}）！`}const g=(((k=e.inv[s])==null?void 0:k.origin)==="recovered"?`一货两吃！刚从上个倒霉蛋身上扒回的【${l.name}】又卖出 +${i}G`:n>0?`赝品蒙混过关 · +${i}G`:`成交 · +${i}G`)+h+m;return{status:"sold",price:i,message:g,swapResult:c}}function wo(e,t,s,i,o,r,d){const l=J[t.trait],n=re[s-1],a=ae(e,t);if(o){e.volSold[s]=(e.volSold[s]??0)+1;for(let h=0;h<3;h++)e.intelSold[`${s}-${h}`]=(e.intelSold[`${s}-${h}`]??0)+1}else{const h=`${s}-${i}`;e.intelSold[h]=(e.intelSold[h]??0)+1}t.spent+=d,e.cash+=d,e.soldT[t.trait]=(e.soldT[t.trait]??0)+1,l.blab&&(o?e.volBlab[s]=!0:e.intelBlab[`${s}-${i}`]=!0),t.intel={floor:s,idx:o?-1:i,vol:o,fake:r,blab:!!l.blab,tip:!!(l.tipster&&!r)};const c=o?`《${n.name}攻略》整册`:`${n.name}情报`;if(y(e,{k:o?"vol":"intel",t:`${c}${r?"（假）":""}`,v:d,who:a}),r)if(e.dayFake++,Ye(e,o?H.stainVol:H.stainIntel),o){e.volFake[s]=!0;for(let h=0;h<3;h++)e.intelFake[`${s}-${h}`]=!0;A(e,H.volFake,`假整册（${n.name}）`,a)}else e.intelFake[`${s}-${i}`]=!0,A(e,H.intelFake,`假情报（${n.name}）`,a);else A(e,o?H.volTrue:H.intelTrue,`卖了真${o?"整册":"情报"}（${n.name}）`,a);const u=t.trait==="谨慎"?wt(e,t):!1;return{status:"sold",price:d,revealedName:u,message:`${r?"假":""}${o?"整册":"情报"}出手 · +${d}G${l.blab?"（被他四处传开了）":""}`}}function Pn(e,t,s,i,o=Math.random,r){Ee(e,`${t.trait}:gprice`);const d=ye(e,t,s);if(!d||d.skint||i>d.purseLeft)return{status:"blocked",price:0,message:"他钱袋不够支付这个价钱"};const l=Ts(d,i,1,t.trait);if(o()>=l)return{status:"failed",price:i,message:"谈崩了，他准备转身走人"};const n=Kt(e,t,s,o);return n?{status:"caught",price:0,message:"赝品被当场识破！",caughtDetail:n}:Vt(e,t,s,i,d.basePrice,"",r)}function An(e,t,s,i,o=Math.random,r){if(!ko(e))return{status:"blocked",price:0,message:"今日恐吓机会已用尽或未走黑道"};const d=ye(e,t,s);if(!d||i>d.purseLeft||i<=0)return{status:"blocked",price:0,message:"他钱袋实在掏不出这笔钱"};e.intimidateUsedToday=!0;const l=Kt(e,t,s,o);return l?{status:"caught",price:0,message:"拍桌恐吓时赝品露馅！",caughtDetail:l}:Vt(e,t,s,i,d.basePrice,"拍桌威慑 · ",r)}function En(e,t,s){if(!Zt(e,"loan_street"))return{status:"blocked",price:0,message:"仅【高利贷一条街】契约开放常规赊账"};if(t.loanDeal)return{status:"blocked",price:0,message:"该客人本趟已签过欠条"};const i=de(e,s);if(!i||i.kind!=="weapon")return{status:"blocked",price:0,message:"仅武器支持签欠条赊账"};if(!xt(e,t,i))return{status:"blocked",price:0,message:"他已带不下更多武器"};const o=ye(e,t,s),r=(o==null?void 0:o.basePrice)??Math.round(i.cost*1.4),d=Math.round(r*1.65),l=Math.max(40,Math.round(i.cost*.95));return t.bought.push(s),t.paid[s]=0,e.inv[s].out=!0,t.loanDeal={amount:d,collateral:l,goodsName:i.name},y(e,{k:"loan",t:`赊账签契【${i.name}】（活还${d}G/死抵${l}G）`,v:0,who:ae(e,t),journalOnly:!0}),{status:"sold",price:0,message:`签下卖身欠条！他拎走【${i.name}】进塔，活着还 ${d}G，死了抵押物 +${l}G！`}}function In(e,t,s,i,o,r,d,l=Math.random,n){var f,p;const a=J[t.trait];if(Ee(e,`${t.trait}:buy`),Ee(e,`${t.trait}:iprice`),a.noIntel)return{status:"blocked",price:0,message:"他不买情报"};if(a.noRip&&d===2)return{status:"blocked",price:0,message:"他拒接宰客价"};const c=Ls(e,t,s,i,o,r),u=se(Math.round(c.basePrice*is[d].k),c.minPrice,c.maxPrice);if(c.skint||u>c.purseLeft)return{status:"blocked",price:0,message:"他钱袋不够买这条消息"};if(r&&t.auditor){const g=(p=(f=e.gollum)==null?void 0:f.gear)!=null&&p.g_smoke?80:160,k=Math.min(e.cash,g);return e.cash-=k,t.auditor=!1,e.dayFake++,Ye(e,o?H.stainVol:H.stainIntel),A(e,-5,"卖假情报给商会暗访员遭重罚",ae(e,t)),y(e,{k:"intel",t:"暗访员抓包假情报罚款",v:-k,who:ae(e,t)}),{status:"caught",price:0,message:"商会暗访员当场识破假情报！",caughtDetail:{title:"暗访员亮牌查处！",quote:`「敢编假塔谱糊弄商会便衣？罚款 ${k}G！」`,repLoss:5,banDays:Yt,isIntel:!0}}}if(r&&a.sharp&&!t.darkBuyer&&l()<Xo){if(o){e.volFake[s]=!0;for(let g=0;g<3;g++)e.intelFake[`${s}-${g}`]=!0}else e.intelFake[`${s}-${i}`]=!0;return e.dayFake++,Ye(e,o?H.stainVol:H.stainIntel),A(e,os,"假消息被精明当场看穿",ae(e,t)),e.ban[`${t.cls}-${t.trait}`]=e.day+Yt,y(e,{k:"intel",t:"假消息被当场戳穿",v:0,who:ae(e,t)}),{status:"caught",price:0,message:"假消息被他当场戳穿！",caughtDetail:{title:"他看穿了谎话",quote:"「这条是反着写的。你当我没走过塔？」",repLoss:Math.abs(os),banDays:Yt,isIntel:!0}}}const h=Ts(c,u,d,t.trait);if(l()>=h)return{status:"failed",price:u,message:"他觉得消息开价太黑，转身要走"};const m=wo(e,t,s,i,o,r,u);if(!r&&t.auditor){t.auditor=!1,e.cash+=60,A(e,4,"真情报通过商会暗访员抽检",ae(e,t)),y(e,{k:"event",t:"暗访员真情报抽检奖金",v:60,who:ae(e,t)});const g=qe(e,n,"clue_audit");m.message+=` · 暗访员嘉奖 +60G${g?` · 得【${g}】`:""}`}return m}function qn(e,t,s,i=Math.random,o){if(t.salvageLeft<=0)return{status:"blocked",price:0,message:"他已不再给讲价机会"};const r=ye(e,t,s);if(!r)return{status:"blocked",price:0,message:"货品无效"};const d=Math.min(Math.round(r.basePrice*(t.trait==="自负"?.9:1)),r.purseLeft);if(d<=0)return{status:"blocked",price:0,message:"他钱袋空了"};if(t.salvageLeft--,t.trait==="精明"||t.auditor){const n=Kt(e,t,s,i);if(n)return{status:"caught",price:0,message:"让步验货时赝品露馅了！",caughtDetail:n}}const l=Vt(e,t,s,d,r.basePrice,"让步 · ",o);return t.trait==="自负"&&A(e,1,"给足自负客人面子",ae(e,t)),l}const ht=8;function Fn(e,t,s,i,o=Math.random,r){if(e.cash<ht)return{status:"blocked",price:0,message:`金币不足 ${ht}G，拿不出酒水留客`};const d=ye(e,t,s);if(!d||i>d.purseLeft)return{status:"blocked",price:0,message:"他钱袋不够这个价"};e.cash-=ht,y(e,{k:"misc",t:"端茶留客再谈",v:-ht,who:ae(e,t)});const l=Math.max(.45,Ts(d,i,1,t.trait));if(o()>=l)return{status:"failed",price:0,message:"他头也不回地推门走了"};const n=Kt(e,t,s,o);return n?{status:"caught",price:0,message:"留客再谈时赝品露馅了！",caughtDetail:n}:Vt(e,t,s,i,d.basePrice,"留客 · ",r)}function Rn(e,t,s,i,o){if(t.salvageLeft<=0)return{status:"blocked",price:0,message:"没有让步机会"};const r=Ls(e,t,s,i,o,!1),d=Math.min(r.basePrice,r.purseLeft);return d<=0?{status:"blocked",price:0,message:"他钱袋空了"}:(t.salvageLeft--,wo(e,t,s,i,o,!1,d))}function Jt(e,t){if(Je(t))return{free:!0,empty:!1,blocked:!0};e.activeBet&&e.activeBet.customerOid===t.oid&&(e.cash+=e.activeBet.stake,y(e,{k:"bet",t:`取消押注退还筹码（${e.activeBet.label}）`,v:e.activeBet.stake}),e.activeBet=null);const s=xo(e,t)===0;let i=!0;return s?i=!0:e.refuseFree>0?(e.refuseFree--,i=!0):(A(e,H.refuse,"撵走了客人",ae(e,t)),i=!1),t.done=!0,t.result="refused",{free:i,empty:s}}function es(e,t){if(t<1||t>10)return null;e.codex[t]||(e.codex[t]=[!1,!1,!1]);for(let s=0;s<3;s++)if(!e.codex[t][s])return e.codex[t][s]=!0,s;return null}function On(e,t,s=Math.random,i){var Y,ce,ne,fe,we,Le,$e,ge,Z,X,De;const o=Gn(e,t),r=ve(e,t);r&&(r.recorded=!0,r.visits++),t.trait==="贪婪"&&t.bought.length>0&&wt(e,t),Ee(e,`${t.trait}:floor`),Ee(e,`mech:${t.cls}`);const d=[],l=(N,U)=>{const O=A(e,N,U,ae(e,t));O&&d.push({v:O,reason:U})},n=[],a=[];for(const N of t.bought){const U=de(e,N);(U==null?void 0:U.kind)==="item"?(n.push(U.name),delete e.inv[N],delete t.paid[N]):U&&a.push(N)}t.bought=a;const c=[],u=[];let h=0,m=null,f=null,p=0,g=!1,k=!1,b=null,v=null,$=null,T=0,_=null,L,P,B=0,Q,S=null,j=null;const w=ae(e,t);if(t.done=!0,o.alive){if(t.result=o.fled?"fled":"live",o.escaped){for(const N of t.bought)e.inv[N]&&(e.inv[N].out=!0);r&&(r.streak=0,r.gear=t.bought.map(N=>{const U=e.inv[N];return U?{uid:N,id:U.id,dur:U.dur,fake:U.fake,paid:t.paid[N]??0}:null}).filter(N=>!!N),Xt(e,r,s)),y(e,{k:"exped",t:"撕开传送卷轴脱身",v:0,who:w,note:"装备完好带回"})}else if(o.fled){const N=[...t.bought];for(let O=0;O<N.length;O++){const ue=N[O],K=e.inv[ue];if(!K)continue;if(K.mod==="glue"||O%2===0){const We=D[K.id],Pe=(We==null?void 0:We.perk)==="cursed_axe"?1:0,me=K.mod==="wax";K.out=!1,K.origin="recovered",K.recycledCount=(K.recycledCount??0)+1,me||(K.dur-=(K.fake>0?2:1)+Pe),K.dur<=0?(delete e.inv[ue],u.push(ue)):c.push(ue)}else delete e.inv[ue],u.push(ue)}t.bought=t.bought.filter(O=>!!e.inv[O]&&e.inv[O].out),r&&(r.streak=0,r.gear=[],Xt(e,r,s));const U=Math.max(1,o.reach);U<=1?l(-2,"盗贼一层未过便逃了"):U>=3&&l(1,"盗贼从深层全身溜回"),y(e,{k:"exped",t:`第 ${U} 层逃脱`,v:0,who:w,note:c.length?`遗落 ${c.length} 件回店（耐久已扣）`:"逃命时装备尽数损毁"})}else{for(const K of t.bought)e.inv[K]&&(e.inv[K].out=!0,o.hadWinWithoutHeal&&(e.inv[K].dur=Math.max(1,e.inv[K].dur-1)));r&&(r.gear=t.bought.map(K=>{const Te=e.inv[K];return Te?{uid:K,id:Te.id,dur:Te.dur,fake:Te.fake,paid:t.paid[K]??0}:null}).filter(K=>!!K)),l(H.live,`${t.cls}活着回来`),t.kindDeal&&l(H.liveKind,"实诚价卖真货，逢人夸你"),y(e,{k:"exped",t:`通关第 ${o.target} 层生还`,v:0,who:w,note:"装备随他带走"});const N=`${t.cls}-${t.trait}`;e.vip.some(K=>K.k===N)||(e.vip.push({k:N,cls:t.cls,trait:t.trait}),e.vip.length>4&&e.vip.shift());const U=t.bought.length>0||n.length>0,O=e.day>=10?3:2,ue=U&&o.reach>=O;if(r&&(ue&&(r.streak++,r.grow=Math.pow(1+oi,r.streak)-1,r.streak===3&&!r.champ&&(g=!0),r.streak>=si&&!r.champ&&!e.champ&&(r.champ=!0,r.status="sealed",r.sealedDay=e.day,e.champ={rid:r.rid,sealedDay:e.day,returned:!1,returnDay:0,win:!1,dead:!1},k=!0,y(e,{k:"exped",t:`封存候补冠军：${$t(r)}`,v:0,who:w,note:"第 28 天归来决战深渊"}))),r.status==="active"&&Xt(e,r,s)),o.champWin&&e.champ?(e.champ.win=!0,y(e,{k:"exped",t:"踏穿第 10 层 · 深渊之心！",v:0,who:w})):o.champLose&&e.champ&&y(e,{k:"exped",t:`决赛止步第 ${o.reach} 层`,v:0,who:w}),t.teaServed&&F(e,"A4")&&(e.cash+=25,l(1,"赏金茶座老客返场致谢"),y(e,{k:"misc",t:"赏金茶座老客生还茶钱打赏",v:25,who:w})),t.intel&&!t.intel.fake&&J[t.trait].tipster){const K=((Y=re[se(t.intel.floor,1,10)-1])==null?void 0:Y.drop)??0;p=Math.round(K*Jo),p>0&&(e.cash+=p,e.nextPurseBonus=.1,y(e,{k:"drop",t:`精明按图索骥分红（${t.intel.floor} 层）`,v:p,who:w,note:"下位来客钱袋 +10%"}))}}if(t.cls==="盗贼"){const N=se(o.reach||1,1,o.open),U=Math.max(.45,.65-(N-1)*.03);s()<U&&es(e,N)!==null&&(v=N,y(e,{k:"intel",t:`盗贼顺手摸回 ${N} 层情报`,v:0,who:w}))}if(F(e,"B2")){const N=o.fled?pe.fleeIntel:pe.liveIntel,U=se(o.target||1,1,o.open);s()<N&&es(e,U)!==null&&($=U,y(e,{k:"intel",t:`线人网传回 ${U} 层情报`,v:0,who:w}))}}else{t.result="dead",t.deadFloor=o.deadFloor,S=bn(e,t,o.deadFloor,t.bought,s),t.trait==="精明"&&r&&!r.known&&(wt(e,t),b=r.name);const N=re[o.deadFloor-1];let U=N.drop;if(((ce=e.dayEvent)==null?void 0:ce.kind)==="gargoyle_bounty"&&o.deadFloor===2&&(U+=35),((ne=e.dailyFlavor)==null?void 0:ne.fx)==="fog_drop"&&o.deadFloor>=2&&(U+=10),F(e,"C4")&&o.deadFloor>=2&&(U+=30,s()<.45)){const V=R(["c1","c2","c3"],s),te=D[V];if(te){const _e=++e.uidSeq;e.inv[_e]={uid:_e,id:te.id,dur:te.dur,fake:0,out:!1,origin:"recovered",boughtDay:e.day,recycledCount:1},e.seenW[te.id]=!0,y(e,{k:"drop",t:`地下验尸房拆出免费【${te.name}】`,v:0,who:w,journalOnly:!0})}}const O=(Zt(e,"blood_moon")?1.4:1)*((we=(fe=e.gollum)==null?void 0:fe.gear)!=null&&we.g_lockpick?1.25:1)*(lt(e.day)==="reckoning"?1.25:1);h=Math.round(U*O),e.cash+=h,e.gollum&&e.gollum.totalDrags++,i&&(i.totalDragsAllTime=(i.totalDragsAllTime??0)+1),y(e,{k:"drop",t:`倒在 ${o.deadFloor} 层（${N.name}）`,v:h,who:ae(e,t)}),r&&(r.dead=!0,r.status="dead",r.streak=0,r.grow=0,r.deadFloor=o.deadFloor,r.gear=[],e.champ&&e.champ.rid===r.rid&&(e.champ.dead=!0));const K=!(o.deadFloor===1&&e.day>5)||!!(($e=(Le=e.gollum)==null?void 0:Le.gear)!=null&&$e.g_sack)&&s()<.7,Te=t.bought.some(V=>{var te;return(((te=e.inv[V])==null?void 0:te.fake)??0)>0}),We=t.bought.length+n.length>0,Pe=r!=null&&r.known?r.name:`${t.cls}·${t.trait}`;for(const V of t.bought){const te=e.inv[V];if(!te)continue;if(!K){delete e.inv[V],u.push(V);continue}const _e=D[te.id],be=(_e==null?void 0:_e.perk)==="cursed_axe"?1:0,xe=jt(e)&&((ge=e.gollum)==null?void 0:ge.pawTask)==="guard_loot"&&s()<.45,Do=te.mod==="wax"||e.originStyle==="blade_smith"&&!!(_e&&_e.q>=3)||xe;if(te.out=!1,te.origin="recovered",te.recycledCount=(te.recycledCount??0)+1,Do||(te.dur-=(te.fake>0?2:1)+be),te.dur<=0)delete e.inv[V],u.push(V);else{c.push(V);const Gs=Xi(e,V,Pe,i);Gs&&(L=Gs)}}t.bought=[],!(t.intel&&t.intel.fake)&&!Te&&(o.deadFloor>=4?l(2,`死在第 ${o.deadFloor} 层，街坊称赞你家家伙够硬`):o.deadFloor>=2&&We&&l(1,`倒在第 ${o.deadFloor} 层，大伙只道他艺不如人`)),(Z=t.intel)!=null&&Z.fake&&J[t.trait].careExpose&&(Ye(e,H.stainIntel),l(Qs,"假纸条从谨慎尸身上被翻出"));const me=es(e,o.deadFloor);if(me!==null)m=o.deadFloor,f=me;else{const V=Ui(e,o.deadFloor,s);T=V.goldEarned,_=V.synthFloor}(X=e.darkBounty)!=null&&X.active&&!e.darkBounty.done&&o.deadFloor>=2&&(B=e.darkBounty.reward,e.darkBounty.done=!0,e.cash+=B,y(e,{k:"event",t:"地下暗花黑单赏金兑现",v:B,who:ae(e,t)})),xn(e,t.cls);const ie=Mn(e,o.deadFloor,Te,i,s);ie&&(j=ie)}if(t.loanDeal&&(o.alive?(e.cash+=t.loanDeal.amount,P={paid:t.loanDeal.amount,note:`活着归还高利贷本息 +${t.loanDeal.amount}G！`},y(e,{k:"loan",t:`收回赊账高利贷（${t.loanDeal.goodsName}）`,v:t.loanDeal.amount,who:w})):(e.cash+=t.loanDeal.collateral,P={paid:t.loanDeal.collateral,note:`人没了，祖传抵押物变现 +${t.loanDeal.collateral}G！`},y(e,{k:"loan",t:"没收死者高利贷抵押物",v:t.loanDeal.collateral,who:w}))),o.champWin){const N=qe(e,i,"clue_abyss");N&&(Q=N)}const C=(o.alive&&!o.fled?t.bought:c).map(N=>{var U,O;return(O=D[((U=e.inv[N])==null?void 0:U.id)??""])==null?void 0:O.name}).filter(Boolean).join("、")||"那件装备";let G="",W="",q=null;if(o.alive)o.champWin?(G="「见鬼……你卖了三十天的死人，最后居然真靠一个活人把深渊走穿了！」",W="两只小咕噜蹲在后门石阶上发呆 —— 今晚它们不用拖麻袋了。"):o.escaped?(G="「切，那张传送卷轴真叫他逃命成功了……人没死，货也没掉。」",W="小咕噜扑了个空 —— 他化作一道蓝光直接溜回了大街。",q="传送卷轴在致命一击前救了他，装备完好保住，但今天没捞着尸体掉落。"):o.fled?(G="「滑得像条泥鳅！这盗贼见势不妙直接跑了，好歹留下一半家伙。」",W=c.length>0?`小咕噜在塔门口捡回了他逃命时甩掉的【${C}】（耐久已损耗）。`:"小咕噜在塔门口只捡回几片碎铁屑——他逃命时把货全磕烂了。",q="盗贼打不过第二关必然脚底抹油 —— 卖他货别指望他死，图的是他摸回的情报。"):(G=t.bought.length>0?`「坏了！他居然大摇大摆活着走出了高塔……你卖给他的【${C}】正稳稳挎在他腰间，这件本能循环卖三次的摇钱树，彻底没法回收了！」`:"「哼，这家伙毫发无伤地活着出来了 —— 虽说没亏装备，可也没捞着半枚尸体掉落。」",W=t.bought.length>0?`两只小咕噜在后门搜了一整圈，空着手挠头回来 —— 它们翻遍塔底，根本没找着你卖给他的【${C}】！`:"两只小咕噜在后门干等了半宿，空手溜了回来。",t.intel&&!t.intel.fake?q="掌柜嘀咕：「啧……难道是因为我刚才卖了他真情报，让他提前看穿凶险、太早见好就收了？」":t.trait==="精明"?q="掌柜嘀咕：「不对劲……难道是因为这家伙太精明了？打完够得着的那一层就立刻掉头，绝不贪下一步！」":t.trait==="谨慎"?q="掌柜嘀咕：「坏了，这谨慎鬼步步为营，没受半点忽悠根本不会往深处送死！」":t.cls==="守卫"?q="掌柜嘀咕：「见鬼！这铁桶一样的守卫皮也太厚了，举着盾硬顶根本打不死，下回真不该卖他好甲！」":q="掌柜嘀咕：「失算了……难道是我这批货卖得太实在、把他武装得太结实，反倒让他活着跑了？」");else{const N=((De=re[o.deadFloor-1])==null?void 0:De.name)??"高塔怪物",U=o.deadFloor===1&&e.day>5,O=[`「唉，好可惜啊……多精神一小伙，怎么就没躲开${N}那一巴掌呢？」（顺手把 ${h}G 扫进抽屉）`,"「死得好惨啊……啧啧，还好卖他的家伙没崩口，擦擦灰下位客人接着卖。」","「真令人痛心！愿他在塔底安息 —— 小咕噜，动作麻利点，靴子里的铜板也抖出来。」",`「太惨了，连声呼救都没传出来……不过这趟掉落 ${h}G 倒挺实在。」`];G=R(O,s),W=U?"他倒在第 1 层门口离大街太近，两只小咕噜没敢凑近 —— 抬尸人顺手把你的货摸走了。":c.length>0?`两只小咕噜咧着嘴把麻袋拖进后门，利索地扒回【${C}】并抖出 ${h}G！`:`两只小咕噜把麻袋拖进后门抖出 ${h}G，可惜他身上的货已经彻底碎了。`}const z={customerOid:t.oid,alive:o.alive,fled:o.fled,escaped:o.escaped,reach:o.reach,target:o.target,deadFloor:o.deadFloor,openFloors:o.open,steps:o.steps,dropGold:h,recoveredUids:c,destroyedUids:u,consumedItemNames:n,gainedIntelFloor:m,gainedIntelIdx:f,tipGold:p,repChanges:d,champFinal:o.champFinal,champWin:o.champWin,champLose:o.champLose,champHint3:g,champSealed:k,sharpRevealedName:b,thiefIntelFloor:v,informantIntelFloor:$,flavorLine:G,gollumReport:W,causeGuess:q,overflowGold:T||void 0,scrapSynthFloor:_,weaponAwakened:L,loanSettled:P,bountyPaid:B||void 0,clueFound:Q,lastWords:S,monsterSacrificeReward:j},I=Ri(e,z,i);return I&&(z.betResult=I),e.stats||(e.stats={sent:0,killed:0,fled:0,survived:0,fakesSold:0,maxSingleDeal:0,maxSingleBetWin:0,mostLethalWeapon:null}),e.stats.sent++,z.alive?z.fled||z.escaped?e.stats.fled++:e.stats.survived++:e.stats.killed++,z}function jn(e,t,s){const i=eo(e);if(e.brokerUsedToday>=i)return{ok:!1,err:`今日已补满 ${i} 条`};if(t>ke(e.day))return{ok:!1,err:"该层尚未开放"};if(e.codex[t]||(e.codex[t]=[!1,!1,!1]),e.codex[t][s])return{ok:!1,err:"已有该条情报"};const o=ro(t);return e.cash<o?{ok:!1,err:`金币不足（需 ${o}G）`}:(e.cash-=o,e.codex[t][s]=!0,e.brokerUsedToday++,y(e,{k:"intel",t:`情报商补缺（${t} 层）`,v:-o}),{ok:!0})}function Nn(e,t){if(!bs(e,t))return{ok:!1,err:"该层三条情报尚未集齐"};if(e.volumes[t])return{ok:!1,err:"已装订成册"};const s=F(e,"B3")?0:zs;return e.cash<s?{ok:!1,err:`装订需 ${s}G 火漆纸墨费`}:(e.cash-=s,e.volumes[t]=!0,y(e,{k:"vol",t:`装订《${re[t-1].name}攻略》整册${s===0?"（消息铺免工费）":""}`,v:-s,journalOnly:s===0}),A(e,1,`装订《${re[t-1].name}攻略》整册，口碑传开`),{ok:!0,cost:s})}function Mo(e,t){const s=ms[t];return s?e.day<s.day?`第 ${s.day} 天起可建`:s.repMin!==void 0&&e.rep<s.repMin?`需风评 ≥ ${s.repMin}（现 ${Math.round(e.rep)}）`:s.repMax!==void 0&&e.rep>s.repMax?`需风评 ≤ ${s.repMax}（现 ${Math.round(e.rep)}）`:"":"无效设施"}function Un(e,t,s){const i=ms[t];if(!i)return{ok:!1,err:"无效设施"};if(F(e,t))return{ok:!1,err:"已建成"};const o=Mo(e,t);if(o)return{ok:!1,err:o};const r=ks(i.cost,s);return e.cash<r?{ok:!1,err:`金币不足（还差 ${r-Math.round(e.cash)}G）`}:(e.cash-=r,e.up[t]=!0,e.upSpent+=r,y(e,{k:"up",t:`修建后屋 · ${i.name}`,v:-r}),{ok:!0})}function Wn(e,t,s){const i=ms[t];if(!i||!F(e,t))return{ok:!1,back:0};const o=ks(i.cost,s),r=Math.round(o*oo(e));return delete e.up[t],e.cash+=r,e.upSpent=Math.max(0,e.upSpent-r),y(e,{k:"up",t:`拆卖后屋 · ${i.name}`,v:r}),{ok:!0,back:r}}function Hn(e){const t=Mt(e);let s=0;for(const i of oe(e)){const o=D[i.id];o&&(s+=Math.round(o.cost*t))}return s}function Zn(e){const t=oe(e);if(!t.length)return{count:0,goldEarned:0};const s=Mt(e);let i=0;for(const o of t){const r=D[o.id];r&&(i+=Math.round(r.cost*s)),delete e.inv[o.uid]}return e.cash+=i,y(e,{k:"pawn",t:`存货 ${t.length} 件折价变现`,v:i}),A(e,H.pawn,"清仓甩货给行商"),{count:t.length,goldEarned:i}}function zn(e){const t=oe(e);return t.length?(t.sort((s,i)=>{var o,r;return(((o=D[s.id])==null?void 0:o.cost)??0)-(((r=D[i.id])==null?void 0:r.cost)??0)}),So(e,t[0].uid)):{ok:!1,goldEarned:0}}function So(e,t){const s=e.inv[t];if(!s||s.out)return{ok:!1,goldEarned:0};const i=D[s.id],o=i?Math.max(1,Math.round(i.cost*Mt(e))):1;return delete e.inv[t],e.cash+=o,y(e,{k:"pawn",t:`单件清仓【${(i==null?void 0:i.name)??"旧货"}】腾出货位`,v:o}),{ok:!0,name:(i==null?void 0:i.name)??"旧货",goldEarned:o}}function Fs(e,t=Math.random){if(e.repSettledDay===e.day)return[];e.repSettledDay=e.day,e.activeBet&&(e.cash+=e.activeBet.stake,y(e,{k:"bet",t:`打烊退还待开奖筹码（${e.activeBet.label}）`,v:e.activeBet.stake}),e.activeBet=null);for(const i of e.customers)i.done||(i.done=!0,i.result="refused",A(e,H.refuse,"打烊时冷落客人",ae(e,i)));if(e.dayFake===0){if(e.cleanDays++,e.cleanDays>=H.cleanNeed){const i=Wt(e.rep)>=4?H.cleanLow:H.clean;A(e,i,`连续 ${e.cleanDays} 天清白经营`)}}else e.cleanDays=0;Nt(e,"C")>=H.cellarNeed&&A(e,H.cellar,"地窖炉火的异味飘出了门");const s=nn(e,t);return e.phase="dayEnd",s}function Kn(e,t,s=Math.random){const i=e.dayEvent;if(!i||i.resolved)return{ok:!1,msg:"事件已处理"};if(i.resolved=!0,i.kind==="guild_inspect")return t==="accept"?e.cash<120?(A(e,-6,"凑不出工会巡查封口费"),{ok:!0,msg:"钱箱见底没凑出封口费，被巡查官记了一笔 · 风评 −6"}):(e.cash-=120,y(e,{k:"event",t:"打点工会巡查官",v:-120}),{ok:!0,msg:"塞了 120G 封口费，巡查官笑着合上了账本。"}):(A(e,-6,"硬扛工会巡查被贴告示"),{ok:!0,msg:"巡查官翻出几笔猫腻，在门口贴了警告 · 风评 −6"});if(i.kind==="mystery_box"){if(t==="decline")return{ok:!0,msg:"你摆摆手，抬尸人扛着铁箱走了。"};if(e.cash<85)return{ok:!1,msg:"金币不足 85G"};e.cash-=85;const o=he.filter(l=>l.kind!=="item"&&l.q>=3&&l.q<=4&&!l.blackMarket),r=R(o,s),d=++e.uidSeq;return e.inv[d]={uid:d,id:r.id,dur:r.dur,fake:0,out:!1},e.seenW[r.id]=!0,y(e,{k:"event",t:`开遗物箱得 ${r.name}`,v:-85}),{ok:!0,msg:`撬开铁箱！里面躺着一件完好的【${r.name}】（耐久 ${r.dur}）！`}}return i.kind==="rumor"?t==="decline"?{ok:!0,msg:"你懒得理会酒馆里的闲话。"}:e.cash<70?{ok:!1,msg:"金币不足 70G"}:(e.cash-=70,y(e,{k:"event",t:"雇吟游诗人传唱美名",v:-70}),A(e,6,"酒馆传唱好名声"),{ok:!0,msg:"花 70G 请诗人吹捧了一夜 · 风评 +6"}):{ok:!0,msg:"知道了"}}function Lo(e){var i;const t=vt(e.season),s=e.day===30&&((i=e.storyState)!=null&&i.finalRentDiscount)?.8:1;return Math.round((ft[e.day]??0)*ns(e)*t*s)}function Vn(e,t){const i=Lo(e)+e.debt,o=Math.ceil(e.day/5),r=e.debtTimes<mt(e);let d=t;return d==="pay"&&e.cash<i&&(d=r?"owe":"seize"),d==="owe"&&!r&&(d="seize"),d==="pay"?(e.cash-=i,e.debt=0,y(e,{k:"rent",t:`房租 · 第 ${o} / 6 期`,v:-i,journalOnly:!0}),{status:"paid",due:i,debtAfter:0}):d==="owe"?(e.debt=Math.round(i*1.2),e.debtTimes++,A(e,-3,`拖欠第 ${o} 期房租`),y(e,{k:"rent",t:`欠租宽限 · 第 ${o} / 6 期`,v:0,note:`滚利至 ${e.debt}G（已用 ${e.debtTimes}/${mt(e)} 次）`,journalOnly:!0}),{status:"owed",due:i,debtAfter:e.debt}):(y(e,{k:"rent",t:"交不出房租 · 店铺查封",v:0,journalOnly:!0}),e.ending="bust",e.phase="end",{status:"bust",due:i,debtAfter:i})}function kt(e,t=!1,s){var m,f;const i=Me(e),o=pt(e),r=!!((m=e.champ)!=null&&m.win&&!t),d=!t&&Oe(e)&&Nt(e,"C")>=2&&((e.betProfitTotal??0)>=500||(((f=e.enshrined)==null?void 0:f.length)??0)>=1),l=Rt(e,s),n=!t&&l>=4&&(s?s.totalSeasons>=1:!0);let a;t||e.ending==="bust"?a="bust":n?a="mastermind":r?a="champion":d?a="godfather":i>=22?a="abyss":o>=7?a="estate":e.cash>=6e3?a="buyout":a="plain",!t&&(a==="champion"||a==="godfather"||a==="abyss")&&qe(e,s,"clue_abyss"),e.ending=a,e.phase="end";const c=Ys.find(p=>p.id===a),u=c.legacyReward+(i>=15?1:0)+(o>=4?1:0),h=Math.round(u*Ii(e));return{id:a,def:c,codexTotal:i,upTotal:o,legacyEarned:h}}const _s="hd_v2_run",To="hd_v2_meta";function it(){return{legacyPoints:0,totalSeasons:0,endings:{},perks:{},archive:[],seasonNum:1,museum:[],bloodCollection:{},secretClues:{},bestBetProfit:0,everAwakenedWeapon:!1,unlockedStyles:{classic:!0,fake_lord:!1,bookie:!1,blade_smith:!1},thirdGollumUnlocked:!1,totalDragsAllTime:0}}function Qn(e){var d,l,n,a;const t=it();if(!e)return t;const s=e.totalSeasons??0,i={classic:!0,fake_lord:!!((d=e.unlockedStyles)!=null&&d.fake_lord),bookie:!!((l=e.unlockedStyles)!=null&&l.bookie),blade_smith:!!((n=e.unlockedStyles)!=null&&n.blade_smith)};s>=1&&(i.fake_lord=!0),(e.bestBetProfit??0)>=600&&(i.bookie=!0),(e.everAwakenedWeapon||Array.isArray(e.museum)&&e.museum.length>0)&&(i.blade_smith=!0);const o=Array.isArray(e.museum)?e.museum:[],r={...e.bloodCollection??{}};for(const c of o){const u=r[c.id];(!u||c.kills>u.bestKills)&&(r[c.id]={id:c.id,name:c.name.replace(/^《嗜血·|》$/g,""),bestKills:Math.max(c.kills,(u==null?void 0:u.bestKills)??0),firstSeason:(u==null?void 0:u.firstSeason)??c.season??1,victims:(a=c.victims)!=null&&a.length?[...c.victims]:(u==null?void 0:u.victims)??[]})}return{...t,...e,perks:{...e.perks??{}},endings:{...e.endings??{}},archive:Array.isArray(e.archive)?e.archive:[],museum:o,bloodCollection:r,secretClues:{...e.secretClues??{}},bestBetProfit:e.bestBetProfit??0,everAwakenedWeapon:!!e.everAwakenedWeapon,unlockedStyles:i,thirdGollumUnlocked:!!e.thirdGollumUnlocked,totalDragsAllTime:e.totalDragsAllTime??0}}function Yn(e){var o,r,d,l,n,a,c,u,h,m,f,p,g,k,b,v,$,T,_,L,P;if(!e||e.version!==2)return null;const t=et(it(),!!e.skipTutor),s={...t.gollum,...e.gollum??{},gear:{...((o=e.gollum)==null?void 0:o.gear)??{}}},i={...t,...e,gollum:s,contracts:Array.isArray(e.contracts)?e.contracts:[],enshrined:Array.isArray(e.enshrined)?e.enshrined:[],stockConds:e.stockConds??{},seenEncounters:e.seenEncounters??{},cluesThisRun:Array.isArray(e.cluesThisRun)?e.cluesThisRun:[],dailyFlavor:e.dailyFlavor??null,gollumAntic:e.gollumAntic??null,stats:{sent:((r=e.stats)==null?void 0:r.sent)??0,killed:((d=e.stats)==null?void 0:d.killed)??0,fled:((l=e.stats)==null?void 0:l.fled)??0,survived:((n=e.stats)==null?void 0:n.survived)??0,fakesSold:((a=e.stats)==null?void 0:a.fakesSold)??0,maxSingleDeal:((c=e.stats)==null?void 0:c.maxSingleDeal)??0,maxSingleBetWin:((u=e.stats)==null?void 0:u.maxSingleBetWin)??0,mostLethalWeapon:((h=e.stats)==null?void 0:h.mostLethalWeapon)??null},teaUsedToday:e.teaUsedToday??0,reforgeUsedToday:e.reforgeUsedToday??0,freeWaxUses:e.freeWaxUses??0,trophyBonusGold:e.trophyBonusGold??0,storyState:{roland:((m=e.storyState)==null?void 0:m.roland)??0,smith:((f=e.storyState)==null?void 0:f.smith)??0,landlord:((p=e.storyState)==null?void 0:p.landlord)??0,rolandPath:(g=e.storyState)==null?void 0:g.rolandPath,smithPath:(k=e.storyState)==null?void 0:k.smithPath,landlordPath:(b=e.storyState)==null?void 0:b.landlordPath,finalRentDiscount:(v=e.storyState)==null?void 0:v.finalRentDiscount},activeStoryBeat:e.activeStoryBeat??null,underworld:{...xs(),...e.underworld??{},humanCodex:{...(($=e.underworld)==null?void 0:$.humanCodex)??{}},orders:Array.isArray((T=e.underworld)==null?void 0:T.orders)?e.underworld.orders:[],floorWeakSold:{...((_=e.underworld)==null?void 0:_.floorWeakSold)??{}},floorRigged:{...((L=e.underworld)==null?void 0:L.floorRigged)??{}},floorBoosted:{...((P=e.underworld)==null?void 0:P.floorBoosted)??{}}},pressureEvent:e.pressureEvent??null,lastPressureDay:e.lastPressureDay};return i.phase==="exped"&&(i.phase="counter"),i}function Xn(){try{if(typeof window>"u"||!window.localStorage)return it();const e=window.localStorage.getItem(To);if(!e)return it();const t=JSON.parse(e);return Qn(t)}catch{return it()}}function ze(e){try{typeof window<"u"&&window.localStorage&&window.localStorage.setItem(To,JSON.stringify(e))}catch{}}function Jn(e){try{typeof window<"u"&&window.localStorage&&window.localStorage.setItem(_s,JSON.stringify(e))}catch{}}function Rs(){try{if(typeof window>"u"||!window.localStorage)return null;const e=window.localStorage.getItem(_s);if(!e)return null;const t=JSON.parse(e);return Yn(t)}catch{return null}}function _o(){try{typeof window<"u"&&window.localStorage&&window.localStorage.removeItem(_s)}catch{}}function er(e,t){const s=Xs.find(i=>i.id===t);return s?e.perks[t]?{ok:!1,err:"已拥有"}:e.legacyPoints<s.cost?{ok:!1,err:`传承点不足（需 ${s.cost} 点）`}:(e.legacyPoints-=s.cost,e.perks[t]=!0,ze(e),{ok:!0}):{ok:!1,err:"无效传承"}}function et(e=it(),t=!1,s="classic",i=[]){const o=e.perks.startCash?480:380,r={1:!0};e.perks.craftMastery&&(r[2]=!0),s==="fake_lord"&&(r[1]=!0,r[2]=!0,r[3]=!0);const d={};s==="bookie"&&(d.B0=!0);const l={version:2,season:e.seasonNum||1,day:1,cash:o,rep:s==="fake_lord"?35:55,stain:0,cleanDays:0,dayFake:0,debt:0,debtTimes:0,uidSeq:0,rosterSeq:0,inv:{},codex:{},volumes:{},volSold:{},volFake:{},volBlab:{},intelSold:{},intelFake:{},intelBlab:{},fakeUnlocked:r,ban:{},customers:[],refuseFree:1,brokerUsedToday:0,up:d,upSpent:0,seenW:{},soldW:{},seenT:{},soldT:{},seenC:{},unlockedRows:{},roster:[],nameDeck:[],impDeck:[],vip:[],champ:null,lost:[],todayLost:0,ledger:[],journal:[],repLog:[],repSettledDay:0,dayEvent:null,triggeredEvents:{},nextPurseBonus:0,skipTutor:t||s!=="classic",tutDone:{},phase:"boot",ending:null,originStyle:s,contracts:[...i],activeBet:null,betSuspect:0,betPausedUntil:0,betAuditPending:!1,betProfitTotal:0,hotIntelFloor:0,intelScrap:0,morningEvent:null,reservedStockId:null,stockConds:{},dailyEncounter:null,seenEncounters:{},hypedGoodsId:null,darkBounty:null,intimidateUsedToday:!1,enshrined:[],gollum:{pawTask:"guard_loot",toothTask:"scout",gear:{},extraGreedTomorrow:!1,loudUsedToday:!1,freeBoostUid:null,scoutNote:"",totalDrags:0},actBanner:null,cluesThisRun:[],dailyFlavor:null,gollumAntic:null,stats:{sent:0,killed:0,fled:0,survived:0,fakesSold:0,maxSingleDeal:0,maxSingleBetWin:0,mostLethalWeapon:null},teaUsedToday:0,reforgeUsedToday:0,freeWaxUses:Object.keys(e.bloodCollection??{}).length>=3?1:0,trophyBonusGold:0,storyState:{roland:0,smith:0,landlord:0},activeStoryBeat:null,underworld:xs(),pressureEvent:null,lastPressureDay:-99};if(l.skipTutor){const n=s==="blade_smith"?["w6","a2","c1"]:["w2","a1","c1"];for(const a of n){const c=D[a],u=++l.uidSeq;l.inv[u]={uid:u,id:c.id,dur:c.dur,fake:0,out:!1,origin:"bought",boughtDay:1,recycledCount:0},l.seenW[c.id]=!0}}return l}function tr(e,t){if(e.dayEvent=null,e.day<4||e.day===27||e.day===28||e.day%3!==1&&t()>.35)return;const s=ri.filter(o=>{if(e.day<o.minDay)return!1;const r=e.triggeredEvents[o.id]??-99;return!(e.day-r<7||o.kind==="guild_inspect"&&e.rep>=65&&Nt(e,"C")===0||o.kind==="rumor"&&e.rep>=80)});if(!s.length)return;const i=R(s,t);e.triggeredEvents[i.id]=e.day,e.dayEvent={id:i.id,title:i.title,desc:i.desc,kind:i.kind,resolved:i.kind==="discount"||i.kind==="rush"||i.kind==="gargoyle_bounty"||i.kind==="frost_wave"}}function Ze(e,t,s=Math.random){var r;if(e.refuseFree=1,e.brokerUsedToday=0,e.ledger=[],e.repLog=[],e.dayFake=0,e.todayLost=0,e.nextPurseBonus=0,e.activeBet=null,e.intimidateUsedToday=!1,e.teaUsedToday=0,e.reforgeUsedToday=0,e.hypedGoodsId=null,e.darkBounty=null,e.gollum.loudUsedToday=!1,e.gollum.freeBoostUid=null,e.gollum.scoutNote="",tr(e,s),e.hotIntelFloor=ji(e,s),e.morningEvent=Wi(e,s),e.dailyFlavor=un(e,s),e.gollumAntic=fn(e,s),e.customers=Di(e,s),((r=e.dailyFlavor)==null?void 0:r.fx)==="sunny_first"&&e.customers.length>0&&(e.customers[0].purse=Math.round(e.customers[0].purse*1.12)),F(e,"A3")&&e.customers.length>0&&(e.customers[0].purse=Math.round(e.customers[0].purse*1.22),e.customers[0].vip=!0),F(e,"D3")&&e.enshrined.length>0){const d=e.enshrined.length*35;e.cash+=d,e.trophyBonusGold=(e.trophyBonusGold??0)+d,y(e,{k:"event",t:`镇店凶器展壁慕名瞻仰赏钱（${e.enshrined.length}件）`,v:d})}if(rn(e,t),$n(e,t),Ms(e,s),e.activeStoryBeat=gn(e),e.pressureEvent=e.activeStoryBeat?null:vo(e,s),e.dailyEncounter=e.activeStoryBeat||e.pressureEvent?null:Ki(e,s),mn(e,s),e.gollum.toothTask==="scout"&&e.day>=5&&e.customers.length>0){const d=e.customers.find(l=>l.auditor);if(d)d.auditorFlagged=!0,e.gollum.scoutNote=`金牙压低嗓门：「掌柜当心！今天那位【${d.cls}·${d.trait}】衣领里别着商会铜牌，是暗访打假员！」`;else{const l=[...e.customers].sort((n,a)=>a.purse-n.purse)[0];e.gollum.scoutNote=`金牙蹲门廊瞅了一圈：「今天排队的【${l.cls}·${l.trait}】钱袋最鼓（约 ${l.purse}G），留件尖货宰他！」`}}let i=!1;if(!e.skipTutor&&e.day===2&&Me(e)===0&&(e.codex[2]=[!0,!1,!1],i=!0),!e.skipTutor&&e.day===3&&!Object.values(e.inv).some(l=>!l.out&&l.id==="w1")){const l=D.w1,n=++e.uidSeq;e.inv[n]={uid:n,id:l.id,dur:l.dur,fake:0,out:!1},e.seenW[l.id]=!0}const o=$o(e,t,s);return e.morningStockIds=o.map(d=>d.id),e.phase="morning",{stock:o,giftIntel:i}}function sr(e,t,s=Math.random){if(e.day===Qt&&e.phase==="dayEnd")return e.phase="rent",{nextPhase:"rent"};if(e.day++,e.day>Qt)return kt(e,!1,t),{nextPhase:"end"};if(ft[e.day]&&e.day<Qt)return e.phase="rent",{nextPhase:"rent"};const i=Ze(e,t,s);return{nextPhase:"morning",stock:i.stock,giftIntel:i.giftIntel}}function or(e,t){const s=kt(e,e.ending==="bust",t);t.endings[s.id]=!0,t.legacyPoints+=s.legacyEarned,t.totalSeasons++,t.unlockedStyles||(t.unlockedStyles={classic:!0,fake_lord:!1,bookie:!1,blade_smith:!1}),t.unlockedStyles.classic=!0,s.id!=="bust"&&(t.unlockedStyles.fake_lord=!0),(e.betProfitTotal>=600||t.bestBetProfit>=600)&&(t.bestBetProfit=Math.max(t.bestBetProfit,e.betProfitTotal),t.unlockedStyles.bookie=!0),(e.enshrined.length>0||t.everAwakenedWeapon)&&(t.everAwakenedWeapon=!0,t.unlockedStyles.blade_smith=!0);for(const n of e.cluesThisRun)t.secretClues[n]=!0;const i=e.season,o=t.archive.filter(n=>n.s!==i),r=e.journal.map(n=>({...n,s:i})),d=[...o,...r],l=Math.max(1,i-2);t.archive=d.filter(n=>(n.s??1)>=l),t.seasonNum=i+1,ze(t),_o()}const le={shopStage:"./art/shop_counter_stage.jpg",gollumDrag:"./art/scene_gollum_drag.jpg",gollumEmpty:"./art/scene_gollum_empty.jpg",rentHand:"./art/scene_rent_hand.jpg",prologueTower:"./art/prologue_tower_hunters.jpg",prologueGollums:"./art/prologue_shop_gollums.jpg",bgWoodDesk:"./art/bg_wood_desk.jpg",bgParchment:"./art/bg_parchment.jpg",propFakeGoldSword:"./art/prop_fake_gold_sword.jpg",classSwordPng:"./art/class_sword.png",classGuardPng:"./art/class_guard.png",classMagePng:"./art/class_mage.png",classThiefPng:"./art/class_thief.png",classRangerPng:"./art/class_ranger.png",traitGreedPng:"./art/trait_greed.png",traitPridePng:"./art/trait_pride.png",traitSmartPng:"./art/trait_smart.png",traitCarePng:"./art/trait_care.png"},ir={剑士:le.classSwordPng,守卫:le.classGuardPng,法师:le.classMagePng,盗贼:le.classThiefPng,游侠:le.classRangerPng},nr={贪婪:le.traitGreedPng,自负:le.traitPridePng,精明:le.traitSmartPng,谨慎:le.traitCarePng},Os={贪婪:`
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
  `},rr={剑士:`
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
  `},lr={贪婪:`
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
  `};function Co(e,t){const s=nr[e];return s?`<img class="${t}" src="${s}" alt="${e}道具" draggable="false" />`:`<svg class="${t}" viewBox="0 0 64 64" aria-hidden="true">${lr[e]}</svg>`}function Go(e,t,s){const i=ir[e];return i?`
      <svg class="trait-bg-svg" viewBox="0 0 160 160" aria-hidden="true">${Os[t]}</svg>
      <img class="${s} sprite-png" src="${i}" alt="${e}" draggable="false" />
    `:`
    <svg class="${s}" viewBox="0 0 160 160" aria-hidden="true">
      ${Os[t]}
      ${rr[e]}
    </svg>
  `}function tt(e,t,s=48){const i=J[t],o=Re[e],r=Math.max(20,Math.round(s*.46));return`
    <div class="av-wrap av-modular" style="width:${s}px;height:${s}px;background:radial-gradient(circle at 50% 35%, ${i.bgHex}, #140f0a 88%);border:2px solid ${i.edgeHex};box-shadow:inset 0 0 12px rgba(0,0,0,.55), 0 2px 6px rgba(0,0,0,.5)" title="${e}·${t}" data-cls-color="${o.color}">
      ${Go(e,t,"av-base-layer")}
      <div class="av-trait-prop" style="width:${r}px;height:${r}px">
        ${Co(t,"trait-prop-el")}
      </div>
    </div>
  `}function js(e,t,s="nod"){const i=J[t],o=s==="frown"?'<span class="comic-fx fx-sweat">💧</span>':s==="dark"?'<span class="comic-fx fx-anger">💢</span>':s==="happy"?'<span class="comic-fx fx-spark">✦</span>':"";return`
    <div class="stage-char mood-${s}">
      <div class="stage-modular-frame" style="border-color:${i.edgeHex};background:radial-gradient(circle at 50% 38%, ${i.bgHex} 0%, #1d150e 74%, #100b07 100%)">
        ${Go(e,t,"stage-class-layer")}
        <div class="stage-trait-badge" style="border-color:${i.edgeHex}">
          ${Co(t,"stage-trait-prop")}
        </div>
      </div>
      ${o}
    </div>
  `}function ar(e,t){return t>=2&&e.kind==="weapon"&&(e.id==="w3"||e.id==="w1"||e.cls.includes("锐"))?`<img class="fake-prop-img" src="${le.propFakeGoldSword}" alt="劣质镀金假货" />`:Be(e,t)}const dr={w1:"./art/goods/w1.png",w2:"./art/goods/w2.png",w3:"./art/goods/w3.png",w4:"./art/goods/w4.png",w5:"./art/goods/w5.png",w6:"./art/goods/w6.png",w7:"./art/goods/w7.png",w8:"./art/goods/w8.png",w9:"./art/goods/w9.png",a5:"./art/goods/a5.png",c1:"./art/goods/c1.png",c2:"./art/goods/c2.png",c3:"./art/goods/c3.png",c4:"./art/goods/c4.png",c5:"./art/goods/c5.png",c6:"./art/goods/c6.png"},Ns={w1:`<!-- 生锈匕首：缺口短弯刃 -->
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
    <circle cx="24" cy="23" r="3" fill="#b83228" stroke="#120d08" stroke-width="1.1"/>`};function Be(e,t=0){const s=dr[e.id];if(s){const r=t===1?'<span class="fake-dot old">旧</span>':t===2?'<span class="fake-dot gild">镀</span>':t===3?'<span class="fake-dot master">印</span>':"";return`<div class="goods-png-wrap"><img class="goods-png" src="${s}" alt="${e.name}" draggable="false" />${r}</div>`}const i=Ns[e.id]??Ns.w3;let o="";return t===1?o='<circle cx="9" cy="10" r="2.6" fill="#7a4c21" stroke="#120d08" stroke-width="0.9"/><circle cx="27" cy="27" r="2.8" fill="#5e3717" stroke="#120d08" stroke-width="0.9"/>':t===2?o=`<path d="M6 6 L30 30" stroke="#f5d76e" stroke-width="1.5" stroke-dasharray="3 2.5"/>
               <polygon points="27,5 28.8,8.8 32.2,9.5 29.4,12 30.2,15.5 27,13.6 23.8,15.5 24.6,12 21.8,9.5 25.2,8.8" fill="#f5d76e" stroke="#120d08" stroke-width="1"/>`:t===3&&(o=`<circle cx="26" cy="26" r="7" fill="#b83b32" stroke="#120d08" stroke-width="1.6"/>
               <text x="26" y="29" font-size="8" fill="#fff2d6" text-anchor="middle" font-family="serif" font-weight="700">印</text>`),`<svg class="goods-svg" viewBox="0 0 36 36" width="34" height="34" aria-hidden="true">${i}${o}</svg>`}function Pt(e){const t={1:'<circle cx="20" cy="22" r="8" fill="#2e241b" stroke="#120d08" stroke-width="2"/><path d="M12 20 L6 14 M28 20 L34 14" stroke="#120d08" stroke-width="2.2"/><circle cx="17" cy="21" r="1.6" fill="#e8c758"/><circle cx="23" cy="21" r="1.6" fill="#e8c758"/>',2:'<path d="M6 13 L17 20 L23 20 L34 13 L29 29 L11 29 Z" fill="#4f4a43" stroke="#120d08" stroke-width="2.2"/><circle cx="20" cy="18" r="5.5" fill="#3a3630" stroke="#120d08" stroke-width="1.8"/><circle cx="18" cy="17" r="1.3" fill="#e8c758"/><circle cx="22" cy="17" r="1.3" fill="#e8c758"/>',3:'<circle cx="14" cy="21" r="6.5" fill="#40352b" stroke="#120d08" stroke-width="2"/><circle cx="26" cy="21" r="6.5" fill="#40352b" stroke="#120d08" stroke-width="2"/><circle cx="13" cy="20" r="1.6" fill="#d95a4f"/><circle cx="27" cy="20" r="1.6" fill="#d95a4f"/>',4:'<path d="M11 32 L15 11 L25 11 L29 32 Z" fill="#3b4d5c" stroke="#120d08" stroke-width="2.2"/><circle cx="20" cy="15" r="5.5" fill="#23313d" stroke="#120d08" stroke-width="1.8"/><circle cx="18" cy="15" r="1.5" fill="#8ad2e8"/><circle cx="22" cy="15" r="1.5" fill="#8ad2e8"/>',5:'<ellipse cx="20" cy="20" rx="14" ry="9.5" fill="#3b2c20" stroke="#120d08" stroke-width="2.2"/><circle cx="20" cy="20" r="5" fill="#b83b32" stroke="#120d08" stroke-width="1.6"/><circle cx="20" cy="20" r="1.8" fill="#120d08"/>',6:'<circle cx="14" cy="18" r="5" fill="#332b24" stroke="#120d08" stroke-width="2"/><circle cx="26" cy="18" r="5" fill="#332b24" stroke="#120d08" stroke-width="2"/><circle cx="20" cy="26" r="5.5" fill="#332b24" stroke="#120d08" stroke-width="2"/>',7:'<circle cx="20" cy="22" r="7.5" fill="#384d3b" stroke="#120d08" stroke-width="2.2"/><path d="M12 16 Q7 8 15 9 M20 14 Q20 6 24 9 M28 16 Q33 8 25 10" fill="none" stroke="#5e8f66" stroke-width="2.2"/>',8:'<polygon points="20,5 33,16 28,34 12,34 7,16" fill="#5e281d" stroke="#120d08" stroke-width="2.2"/><path d="M14 19 L26 19" stroke="#f5d76e" stroke-width="2.4"/>',9:'<path d="M20 6 L32 33 L8 33 Z" fill="#3a2f4d" stroke="#120d08" stroke-width="2.2"/><circle cx="20" cy="19" r="4" fill="#b79df7" stroke="#120d08" stroke-width="1.4"/>',10:'<circle cx="20" cy="20" r="13.5" fill="#1a0d0b" stroke="#b83b32" stroke-width="2.2" stroke-dasharray="4 2"/><circle cx="20" cy="20" r="6.5" fill="#b83b32"/><circle cx="20" cy="20" r="2.5" fill="#f5d76e"/>'};return`<svg class="mon-svg" viewBox="0 0 40 40" width="38" height="38" aria-hidden="true">${t[e]??t[1]}</svg>`}function Us(e,t){const s=t?"#c24b42":"#d4ad36";return`
    <svg class="brass-scale-svg" viewBox="0 0 88 44" width="76" height="38" aria-hidden="true">
      <path d="M36 40 L52 40 L47 35 L41 35 Z" fill="#8c6f1a" stroke="#120d08" stroke-width="1.8"/>
      <line x1="44" y1="8" x2="44" y2="36" stroke="#c9a227" stroke-width="3" stroke-linecap="round"/>
      <g style="transform-origin:44px 12px;transform:rotate(${e}deg);transition:transform .16s cubic-bezier(.22,1,.36,1)">
        <line x1="12" y1="12" x2="76" y2="12" stroke="${s}" stroke-width="3" stroke-linecap="round"/>
        <circle cx="44" cy="12" r="3.5" fill="#f0cf6b" stroke="#120d08" stroke-width="1.4"/>
        <path d="M14 12 L8 26 L20 26 Z" fill="none" stroke="#a3927a" stroke-width="1.1"/>
        <path d="M6 26 Q14 33 22 26 Z" fill="${s}" stroke="#120d08" stroke-width="1.4"/>
        <path d="M74 12 L68 26 L80 26 Z" fill="none" stroke="#a3927a" stroke-width="1.1"/>
        <path d="M66 26 Q74 33 82 26 Z" fill="${s}" stroke="#120d08" stroke-width="1.4"/>
      </g>
    </svg>
  `}function dt(e){return e==="upgrade"?`<svg viewBox="0 0 20 20" width="14" height="14" aria-hidden="true">
      <path d="M2 9.5 L10 3 L18 9.5 L16 9.5 L16 17 L4 17 L4 9.5 Z" fill="#8f6334" stroke="#140c06" stroke-width="1.6" stroke-linejoin="round"/>
      <rect x="8" y="11" width="4" height="6" fill="#2b180b" stroke="#dfb540" stroke-width="0.9"/>
      <path d="M2 9.5 L10 3 L18 9.5" fill="none" stroke="#f0cf6b" stroke-width="1.3"/>
    </svg>`:e==="ledger"?`<svg viewBox="0 0 20 20" width="15" height="15" aria-hidden="true">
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
  </svg>`}function fs(e,t=50){return e==="paw"?`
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
    </svg>`}function cr(e){const t={g_cart:'<rect x="6" y="13" width="20" height="10" rx="2" fill="#7d562d" stroke="#120d08" stroke-width="2"/><line x1="26" y1="15" x2="32" y2="10" stroke="#120d08" stroke-width="2.5"/><circle cx="12" cy="26" r="4.5" fill="#4f483e" stroke="#120d08" stroke-width="2"/><circle cx="24" cy="26" r="4.5" fill="#4f483e" stroke="#120d08" stroke-width="2"/>',g_sack:'<ellipse cx="18" cy="22" rx="11" ry="10" fill="#8c6838" stroke="#120d08" stroke-width="2.2"/><path d="M13 12 L10 6 L18 9 L26 6 L23 12 Z" fill="#a67c46" stroke="#120d08" stroke-width="2"/><line x1="12" y1="13" x2="24" y2="13" stroke="#d4ad36" stroke-width="2.4"/>',g_lockpick:'<path d="M9 28 L22 10 L27 12 L25 16" fill="none" stroke="#c8c2b6" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/><path d="M15 29 L26 17 L30 20" fill="none" stroke="#d4ad36" stroke-width="2.4" stroke-linecap="round"/>',g_pen:'<path d="M7 29 L11 21 L25 7 L29 11 L15 25 Z" fill="#3a332c" stroke="#120d08" stroke-width="2" stroke-linejoin="round"/><path d="M23 9 L27 13" stroke="#d4ad36" stroke-width="2"/><path d="M7 29 L12 27" stroke="#f0cf6b" stroke-width="2"/>',g_oil:'<path d="M13 14 L23 14 L26 28 L10 28 Z" fill="#b8842a" stroke="#120d08" stroke-width="2.2"/><rect x="15" y="8" width="6" height="6" fill="#6b4b28" stroke="#120d08" stroke-width="1.8"/><path d="M23 18 Q30 16 28 24" fill="none" stroke="#120d08" stroke-width="2.2"/>',g_horn:'<path d="M7 20 L25 9 L28 27 L7 23 Z" fill="#b83228" stroke="#120d08" stroke-width="2.2" stroke-linejoin="round"/><rect x="8" y="22" width="4" height="8" rx="1" fill="#47301d" stroke="#120d08" stroke-width="1.8"/><ellipse cx="26.5" cy="18" rx="2.8" ry="8.5" fill="#e8c758" stroke="#120d08" stroke-width="1.8"/>',g_smoke:'<circle cx="18" cy="21" r="9.5" fill="#3a3632" stroke="#120d08" stroke-width="2.2"/><path d="M18 11 Q21 5 26 7" fill="none" stroke="#c9a227" stroke-width="2.2"/><circle cx="27" cy="7" r="2.2" fill="#e8523e"/>',g_goldteeth:'<path d="M7 18 Q18 30 29 18 Q18 12 7 18 Z" fill="#4a1915" stroke="#120d08" stroke-width="2.2"/><rect x="11" y="16" width="4.5" height="6" fill="#f5d76e" stroke="#120d08" stroke-width="1.3"/><rect x="16" y="16" width="4.5" height="6.5" fill="#f5d76e" stroke="#120d08" stroke-width="1.3"/><rect x="21" y="16" width="4.5" height="6" fill="#f5d76e" stroke="#120d08" stroke-width="1.3"/>',g_coat:'<path d="M12 7 L24 7 L30 30 L21 30 L18 22 L15 30 L6 30 Z" fill="#4a3a2c" stroke="#120d08" stroke-width="2.2" stroke-linejoin="round"/><path d="M12 7 L18 15 L24 7" fill="#705841" stroke="#120d08" stroke-width="1.8"/>'};return`<svg viewBox="0 0 36 36" width="30" height="30" aria-hidden="true">${t[e]??t.g_sack}</svg>`}function At(e){return`<svg viewBox="0 0 20 20" width="14" height="14" style="vertical-align:-2px;margin-right:2px" aria-hidden="true">${{wax:'<circle cx="10" cy="10" r="8" fill="#d9a738" stroke="#120d08" stroke-width="1.6"/><path d="M10 5 Q14 10 10 15 Q6 10 10 5 Z" fill="#fff1c2" stroke="#120d08" stroke-width="1.2"/>',rust_poison:'<circle cx="10" cy="10" r="8" fill="#4a7038" stroke="#120d08" stroke-width="1.6"/><circle cx="8" cy="9" r="1.6" fill="#d5f29b"/><circle cx="12" cy="12" r="1.8" fill="#d5f29b"/>',bell:'<circle cx="10" cy="10" r="8" fill="#b84232" stroke="#120d08" stroke-width="1.6"/><path d="M10 5 C7.5 5.5 6.5 8 6.5 12 L13.5 12 C13.5 8 12.5 5.5 10 5 Z" fill="#f5d76e" stroke="#120d08" stroke-width="1.2"/>',glue:'<circle cx="10" cy="10" r="8" fill="#5e3a73" stroke="#120d08" stroke-width="1.6"/><path d="M6 12 Q10 5 14 12 Q10 15 6 12 Z" fill="#cfa8f0" stroke="#120d08" stroke-width="1.2"/>'}[e]}</svg>`}function Et(e=18){return`<svg viewBox="0 0 24 24" width="${e}" height="${e}" style="vertical-align:-3px" aria-hidden="true">
    <circle cx="12" cy="12" r="10" fill="#d4ad36" stroke="#120d08" stroke-width="2"/>
    <circle cx="12" cy="12" r="6.8" fill="#7a241b" stroke="#120d08" stroke-width="1.4" stroke-dasharray="3 2"/>
    <text x="12" y="15.5" font-size="9.5" font-weight="900" fill="#fff2cf" text-anchor="middle" font-family="serif">押</text>
  </svg>`}function ur(e){const s={classic:{fill:"#7d4d1b",rim:"#f0cf6b",icon:'<line x1="16" y1="8" x2="16" y2="23" stroke="#fff0c4" stroke-width="2"/><line x1="8" y1="12" x2="24" y2="12" stroke="#fff0c4" stroke-width="2"/><path d="M7 18 Q10 21 13 18 Z M19 16 Q22 19 25 16 Z" fill="#f5d76e"/>'},fake_lord:{fill:"#8a1c16",rim:"#f2b8a8",icon:'<path d="M8 21 L9 12 L13 16 L16 10 L19 16 L23 12 L24 21 Z" fill="#f5d76e" stroke="#240806" stroke-width="1.3"/><line x1="10" y1="23" x2="22" y2="23" stroke="#fff0c4" stroke-width="2"/>'},bookie:{fill:"#8c6914",rim:"#fff0bd",icon:'<rect x="9" y="9" width="14" height="14" rx="2.5" transform="rotate(-10 16 16)" fill="#f5e6c4" stroke="#1a0f06" stroke-width="1.6"/><circle cx="13" cy="13" r="1.6" fill="#8f1e16"/><circle cx="19" cy="19" r="1.6" fill="#8f1e16"/><circle cx="16" cy="16" r="1.6" fill="#1a0f06"/>'},blade_smith:{fill:"#4a1d3d",rim:"#e3b2d9",icon:'<path d="M22 8 L14 19 L11 16 L19 7 Z" fill="#e8e2d5" stroke="#14090e" stroke-width="1.3"/><line x1="10" y1="15" x2="16" y2="21" stroke="#f0cf6b" stroke-width="2.2"/><path d="M10 21 Q8 24 10 25 Q12 24 10 21 Z" fill="#d9382e"/>'}}[e];return`<svg class="style-wax-svg" viewBox="0 0 32 32" width="30" height="30" aria-hidden="true">
    <path d="M16 2 C21 1.5 27 4 29 9.5 C31.5 14 30 21 26.5 25.5 C22.5 30 15 31 10 28.5 C4.5 26.5 1.5 20.5 2.5 14.5 C3.5 8 8.5 2.5 16 2 Z" fill="${s.fill}" stroke="#120a05" stroke-width="2"/>
    <circle cx="16" cy="16" r="10.5" fill="none" stroke="${s.rim}" stroke-width="1" stroke-dasharray="2.5 2" opacity="0.75"/>
    ${s.icon}
  </svg>`}function hr(){return`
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
  `}function fr(e,t=!1){return t?`<svg class="slot-ghost-svg" viewBox="0 0 36 36" aria-hidden="true">
      <line x1="7" y1="7" x2="29" y2="29" stroke="#a63228" stroke-width="2.6" stroke-linecap="round"/>
      <line x1="29" y1="7" x2="7" y2="29" stroke="#a63228" stroke-width="2.6" stroke-linecap="round"/>
    </svg>`:`<svg class="slot-ghost-svg" viewBox="0 0 36 36" aria-hidden="true">${{weapon:'<path d="M26 7 L29 10 L16 23 L19 26 L17 28 L13 24 L9 28 L7 26 L11 22 L7 18 L9 16 L12 19 Z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/>',armor:'<path d="M18 6 L28 10 L27 21 C26 26 22 29 18 31 C14 29 10 26 9 21 L8 10 Z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><line x1="18" y1="9" x2="18" y2="28" stroke="currentColor" stroke-width="1.1" opacity="0.6"/>',item:'<path d="M15 7 H21 V12 L26 22 C27 25 25 29 21 29 H15 C11 29 9 25 10 22 L15 12 Z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><line x1="13" y1="7" x2="23" y2="7" stroke="currentColor" stroke-width="1.8"/>',any:'<polygon points="18,6 21,15 30,18 21,21 18,30 15,21 6,18 15,15" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><circle cx="18" cy="18" r="2.2" fill="currentColor" opacity="0.55"/>'}[e]}</svg>`}function Bo(e,t=64){const i={roland:{bg:"#2b2416",edge:"#d4ab46",svg:`
        <path d="M12 64 C14 44 24 38 32 38 C40 38 50 44 52 64 Z" fill="#c7b792" stroke="#120d08" stroke-width="2.4"/>
        <path d="M29 44 H35 V56 H29 Z M25 48 H39 V52 H25 Z" fill="#b88b26" stroke="#120d08" stroke-width="1.3"/>
        <path d="M18 36 C17 18 23 12 32 12 C41 12 47 18 46 36 Z" fill="#7c8791" stroke="#120d08" stroke-width="2.4"/>
        <path d="M20 26 H44 V32 H20 Z" fill="#100b08"/>
        <path d="M32 12 C34 4 44 3 49 8 C43 10 38 12 34 15 Z" fill="#e05246" stroke="#120d08" stroke-width="1.8"/>
        <path d="M25 36 Q32 41 39 36" fill="none" stroke="#120d08" stroke-width="2"/>
      `},smith:{bg:"#2b1812",edge:"#d46a34",svg:`
        <path d="M10 64 C12 43 22 37 32 37 C42 37 52 43 54 64 Z" fill="#5c3622" stroke="#120d08" stroke-width="2.4"/>
        <rect x="20" y="42" width="24" height="22" rx="2" fill="#3b2316" stroke="#120d08" stroke-width="2"/>
        <path d="M18 28 C18 14 46 14 46 28 Z" fill="#2e221b" stroke="#120d08" stroke-width="2.4"/>
        <rect x="19" y="23" width="26" height="7" fill="#0d0907"/>
        <path d="M18 30 C18 45 25 49 32 49 C39 49 46 45 46 30 Z" fill="#473326" stroke="#120d08" stroke-width="2.2"/>
        <rect x="46" y="14" width="12" height="8" rx="1.5" fill="#7c7d82" stroke="#120d08" stroke-width="2"/>
        <line x1="52" y1="22" x2="50" y2="44" stroke="#8f5c2d" stroke-width="3.6" stroke-linecap="round"/>
      `},landlord:{bg:"#16202b",edge:"#6f96ba",svg:`
        <path d="M11 64 C13 43 22 37 32 37 C42 37 51 43 53 64 Z" fill="#1f2833" stroke="#120d08" stroke-width="2.4"/>
        <path d="M22 37 L32 52 L42 37" fill="#3a4c61" stroke="#120d08" stroke-width="2"/>
        <path d="M22 28 C22 38 26 42 32 42 C38 42 42 38 42 28 Z" fill="#c9ab8d" stroke="#120d08" stroke-width="2"/>
        <path d="M20 24 H44 V31 H20 Z" fill="#0b0c0f"/>
        <path d="M10 24 C22 18 42 18 54 24 C42 28 22 28 10 24 Z" fill="#283545" stroke="#120d08" stroke-width="2.2"/>
        <path d="M20 21 L23 10 L41 10 L44 21 Z" fill="#222d3b" stroke="#120d08" stroke-width="2.2"/>
        <rect x="22" y="17" width="20" height="3" fill="#c9a23b"/>
      `}}[e];return`
    <svg width="${t}" height="${t}" viewBox="0 0 64 64" class="story-npc-svg" style="border-radius:6px;border:2px solid ${i.edge};background:${i.bg};box-shadow:0 3px 10px rgba(0,0,0,.45)" aria-hidden="true">
      ${i.svg}
    </svg>`}function Ct(e=18){return`
    <svg width="${e}" height="${e}" viewBox="0 0 24 24" style="vertical-align:-3px;flex:0 0 auto" aria-hidden="true">
      <path d="M12 2 L15 4 L19 4 L20 8 L22 12 L20 16 L19 20 L15 20 L12 22 L9 20 L5 20 L4 16 L2 12 L4 8 L5 4 L9 4 Z" fill="#9e2a22" stroke="#f0c869" stroke-width="1.3"/>
      <circle cx="12" cy="12" r="5.5" fill="#7a1c15" stroke="#f0c869" stroke-width="1"/>
      <text x="12" y="15" font-size="8.5" font-weight="900" fill="#fce8b2" text-anchor="middle" font-family="serif">定</text>
    </svg>`}function Cs(e=56){return`
    <svg width="${e}" height="${e}" viewBox="0 0 64 64" style="border-radius:6px;border:2px solid #59c98f;background:#0e1d19;box-shadow:0 3px 12px rgba(0,0,0,.55);flex:0 0 auto" aria-hidden="true">
      <circle cx="32" cy="34" r="24" fill="#143026" opacity="0.7"/>
      <!-- 大尖耳（一高一低） -->
      <path d="M18 28 L4 18 L14 35 Z" fill="#3d6e54" stroke="#0d1410" stroke-width="2.4" stroke-linejoin="round"/>
      <path d="M46 28 L60 16 L50 35 Z" fill="#3d6e54" stroke="#0d1410" stroke-width="2.4" stroke-linejoin="round"/>
      <!-- 披风与怪物牙链 -->
      <path d="M12 64 C14 46 22 41 32 41 C42 41 50 46 52 64 Z" fill="#21352b" stroke="#0d1410" stroke-width="2.4"/>
      <path d="M20 45 Q32 52 44 45" fill="none" stroke="#d4c59e" stroke-width="1.8"/>
      <polygon points="24,47 26,53 28,48" fill="#f0e4c8"/>
      <polygon points="31,49 33,55 35,49" fill="#f0e4c8"/>
      <polygon points="38,47 40,53 42,47" fill="#f0e4c8"/>
      <!-- 脑袋与沾满荧光青苔的破兜帽 -->
      <ellipse cx="32" cy="30" rx="16" ry="14" fill="#4f8768" stroke="#0d1410" stroke-width="2.5"/>
      <path d="M16 25 C18 11 46 11 48 25 Z" fill="#1d3328" stroke="#0d1410" stroke-width="2.2"/>
      <!-- 鬼火幽绿眯眯眼 -->
      <path d="M21 28 L28 30 L21 32 Z" fill="#8effbe"/>
      <path d="M43 28 L36 30 L43 32 Z" fill="#8effbe"/>
      <!-- 咧开大嘴与标志性红舌头 -->
      <path d="M22 36 Q32 42 42 36" fill="#170b0d" stroke="#0d1410" stroke-width="2"/>
      <path d="M31 38 C31 45 37 46 39 42 C40 39 36 37 33 38 Z" fill="#d94e5a" stroke="#0d1410" stroke-width="1.6"/>
      <!-- 荧光苔藓光斑 -->
      <circle cx="14" cy="14" r="2" fill="#7dffb8" opacity="0.8"/>
      <circle cx="52" cy="12" r="1.5" fill="#7dffb8" opacity="0.7"/>
    </svg>`}function pr(){return`
    <svg viewBox="0 0 360 154" width="100%" style="display:block;border-radius:5px;border:2px solid #59c98f;background:#0c1412" aria-label="塔底秘密喂养第三只小咕噜分镜">
      <!-- 分镜一：灰爪金牙半夜拖着剩饭与碎铁钻暗洞 -->
      <g transform="translate(6,6)">
        <rect x="0" y="0" width="110" height="142" rx="3" fill="#171410" stroke="#8a744d" stroke-width="1.5"/>
        <path d="M26 112 C26 60 84 60 84 112 Z" fill="#090c0b" stroke="#3c4a42" stroke-width="2"/>
        <circle cx="38" cy="96" r="10" fill="#6b5c4a" stroke="#0b0907" stroke-width="2"/>
        <circle cx="64" cy="98" r="10" fill="#826b42" stroke="#0b0907" stroke-width="2"/>
        <ellipse cx="52" cy="84" rx="14" ry="9" fill="#5e4124" stroke="#0b0907" stroke-width="2"/>
        <text x="55" y="22" font-size="9" fill="#e8d29c" text-anchor="middle" font-weight="700">① 每晚钻塔底</text>
        <text x="55" y="130" font-size="8.2" fill="#b7a78e" text-anchor="middle">“嘘！别让前厅知道”</text>
      </g>
      <!-- 分镜二：塔底荧光暗洞里的大胃老三鬼舌 -->
      <g transform="translate(125,6)">
        <rect x="0" y="0" width="110" height="142" rx="3" fill="#0d1e19" stroke="#59c98f" stroke-width="1.8"/>
        <circle cx="55" cy="76" r="34" fill="#183d2e" opacity="0.8"/>
        <path d="M35 66 L18 52 L32 76 Z M75 66 L92 52 L78 76 Z" fill="#4a8564" stroke="#0a120e" stroke-width="2"/>
        <ellipse cx="55" cy="74" rx="22" ry="18" fill="#549470" stroke="#0a120e" stroke-width="2.2"/>
        <path d="M40 70 L49 73 L40 76 Z M70 70 L61 73 L70 76 Z" fill="#92ffc4"/>
        <path d="M42 82 Q55 91 68 82" fill="#1a090d" stroke="#0a120e" stroke-width="2"/>
        <path d="M54 85 C54 94 62 94 63 88" fill="#de5260" stroke="#0a120e" stroke-width="1.6"/>
        <text x="55" y="22" font-size="9" fill="#8effbe" text-anchor="middle" font-weight="700">② 秘密养大的老三</text>
        <text x="55" y="130" font-size="8.2" fill="#bcecd2" text-anchor="middle">“铁渣真香！怪也熟了”</text>
      </g>
      <!-- 分镜三：老三递上怪物采购密单 -->
      <g transform="translate(244,6)">
        <rect x="0" y="0" width="110" height="142" rx="3" fill="#1b1414" stroke="#c9a23f" stroke-width="1.5"/>
        <rect x="26" y="42" width="58" height="68" rx="3" fill="#e6d3ab" stroke="#47331a" stroke-width="2"/>
        <line x1="34" y1="56" x2="74" y2="56" stroke="#614222" stroke-width="2"/>
        <line x1="34" y1="68" x2="72" y2="68" stroke="#614222" stroke-width="2"/>
        <line x1="34" y1="80" x2="66" y2="80" stroke="#9e2a22" stroke-width="2.2"/>
        <circle cx="68" cy="94" r="9" fill="#9e2a22" stroke="#f0c85d" stroke-width="1.4"/>
        <text x="68" y="97" font-size="8" fill="#fff0c9" text-anchor="middle" font-weight="800">鬼</text>
        <text x="55" y="22" font-size="9" fill="#f0cf7b" text-anchor="middle" font-weight="700">③ 人鬼两头通吃</text>
        <text x="55" y="130" font-size="8.2" fill="#e5d3b0" text-anchor="middle">“怪物的钱更好挣！”</text>
      </g>
    </svg>`}function x(e){return String(e).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;")}function mr(){return`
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
      <div class="btn-row">
        <button class="btn btn-ghost btn-sm" style="flex:0.55" data-open-overlay="gm">⚙ GM 调试</button>
        <button class="btn btn-main btn-sm" style="flex:1.45" data-close-overlay>明白了</button>
      </div>
    </div>
  `}function br(e){const t=Wt(e.rep),s=Ht(e),i=Oe(e),o=Ei(e),r=st.map((d,l)=>`
      <div class="lg-row" style="${l===t?"background:rgba(212,173,54,.16);padding:5px 6px;border-radius:5px":""}">
        <span><b style="color:${d.color}">${d.min}+ ${d.name}</b></span>
        <span class="dim-note">客${d.cust} · 进${d.buy} · 钱袋×${d.pk}</span>
      </div>`).join("");return`
    <div class="modal-card parchment-book">
      <div class="book-ribbon"></div>
      <div class="modal-tag">风 评 · 黑 白 双 道</div>
      <div class="modal-title">${i?"☠ 当前路线：黑道恶名":o?"✦ 当前路线：白道口碑":"⚖ 当前路线：灰市游走"}</div>
      <div class="modal-body">
        <div class="card" style="border-left:3px solid ${o?"var(--grn)":"var(--line)"}">
          <b style="color:#467a52">✦ 白道口碑（风评 ≥ 65）</b>
          <div class="dim-note">老主顾高预算登门不验货 · 奇遇 70% 偏向捡漏/锦旗 · 解锁门面 A 线扩客流。</div>
        </div>
        <div class="card" style="border-left:3px solid ${i?"var(--red)":"var(--line)"}">
          <b style="color:var(--red)">☠ 黑道恶名（风评 ≤ 35）</b>
          <div class="dim-note">必来不验货的<b>黑道重金买手</b>（见凶器/黑市溢价 +40%）· 每日免费 1 次<b>拍桌恐吓</b>强卖 · 盘口筹码翻倍且怀疑增速减半 · 可直通【地下教父】结局！</div>
        </div>
        ${r}
        <div class="lg-row total">
          <span>当前风评</span>
          <b class="gold">${Math.round(e.rep)}${s<100?` / 上限 ${s}`:""}</b>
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
  `}function kr(e,t){const s=[...e.journal.map(o=>({e:o,s:e.season})),...t.archive.map(o=>({e:o,s:o.s??1}))];let i="";if(!s.length)i='<div class="card" style="text-align:center;color:var(--mut);padding:26px 12px">账本还是空的。<br>开门做两单，这里就会有字。</div>';else{const o=new Map;for(const l of s){const n=`${l.s}:${l.e.d}`;o.has(n)||o.set(n,{s:l.s,d:l.e.d,items:[]}),o.get(n).items.push(l.e)}const r=[...o.values()].sort((l,n)=>n.s-l.s||n.d-l.d),d=r.some(l=>l.s===e.season&&l.d===e.day);i=r.map((l,n)=>{const a=l.s<e.season,c=l.s===e.season&&l.d===e.day,u=c||!d&&n===0;let h=0,m=0;for(const p of l.items)h+=p.v,m+=p.r;const f=l.items.map(p=>{const g=li[p.k]??"杂项",k=`${p.who?`${p.who} · `:""}${p.t}${p.note?`（${p.note}）`:""}`,b=p.k==="rep"?`<b class="${p.r>=0?"grn":"red"}">${p.r>=0?"+":""}${Math.round(p.r*10)/10}</b>`:p.v===0?'<b class="dim-note">—</b>':`<b class="${p.v>0?"grn":"red"}">${p.v>0?"+":"−"}${Math.abs(Math.round(p.v))}G</b>`;return`<div class="lg-row"><span class="badge q1">${g}</span><span style="flex:1;min-width:0;font-size:11.5px">${x(k)}</span>${b}</div>`}).join("");return`
          <details class="journal-day ${u?"today":""}" ${u?"open":""}>
            <summary class="journal-day-head">
              <span class="jd-title">
                <span class="jd-chevron">▸</span>
                <b class="gold">${a?`第 ${l.s} 季 · `:""}第 ${l.d} 天</b>
                ${c?'<span class="badge fresh">今日</span>':""}
              </span>
              <span class="jd-sum">
                ${l.items.length}笔 · <b class="${h>=0?"grn":"red"}">${h>=0?"+":"−"}${Math.abs(Math.round(h))}G</b> · 誉${m>=0?"+":""}${Math.round(m*10)/10}
              </span>
            </summary>
            <div class="journal-day-body">${f}</div>
          </details>`}).join("")}return`
    <div class="modal-card parchment-book">
      <div class="book-ribbon"></div>
      <div class="modal-tag">经 营 账 本</div>
      <div class="modal-title">逐笔买卖与风评流水</div>
      <div class="dim-note" style="font-size:11px;margin:-4px 0 8px">默认仅展开当日流水，点按往日条目可翻开细查</div>
      <div class="modal-body">${i}</div>
      <div class="btn-row"><button class="btn btn-stamp" data-close-overlay>合上账本</button></div>
    </div>
  `}function gr(e,t,s){var n,a;const i=!!((n=e.underworld)!=null&&n.unlocked),o=s==="human"&&!i?"weapon":s,r=[["weapon","货品"],["monster","怪物"],["people","客谱"],["blood","凶器"],["lore","见闻"]];i&&r.push(["human","死穴"]),r.push(["ending","结局"]);const d=r.map(([c,u])=>`<div class="tab ${o===c?"on":""} ${c==="human"?"human-codex-tab":""}" data-codex-tab="${c}" style="padding:6px 0;font-size:11px">${u}</div>`).join("");let l="";if(o==="weapon")l=[["武 器",ss],["护 甲",Hs],["消 耗 品",Zs]].map(([u,h])=>{const m=h.map(f=>{if(!e.seenW[f.id])return'<div class="lg-row" style="opacity:.45"><span>？？？</span><span class="dim-note">未见过</span></div>';const p=e.soldW[f.id]??0,g=f.kind==="item"?f.desc:`${f.kind==="weapon"?`攻 ${f.atk}`:`防 ${f.def}`} · ${f.cls.join("/")}${f.el!=="无"?` · ${f.el}`:""} · 进价 ${f.cost}G`;return`
              <div class="item-row" style="cursor:default;margin-bottom:5px;padding:7px 8px">
                <div class="ic-box q${f.q}">${Be(f,0)}</div>
                <div class="item-mid">
                  <div class="item-name">${x(f.name)} ${p?`<span class="badge q5">卖过 ${p} 次</span>`:""}</div>
                  <div class="item-meta">${x(g)}</div>
                </div>
              </div>`}).join("");return`<div class="card"><div class="rb-top" style="margin-bottom:6px"><span class="gold">${u}</span></div>${m}</div>`}).join("");else if(s==="monster"){const c=ke(e.day),u=eo(e),h=Math.max(0,u-e.brokerUsedToday),m=e.intelScrap??0;l=`<div class="card" style="padding:8px 10px;margin-bottom:8px">
         <div class="rb-top"><span>已收录 <b class="gold">${Me(e)} / 30</b> 条 · 开放至 <b>${c}F</b></span><span class="dim-note">${Ne(e)?"":`可补 ${h} 条`}</span></div>
         <div class="dim-note" style="margin-top:3px">溢出遗书残页：<b class="gold">${m} / 3</b>（满 3 份自动拼出 1 条已开放高层新情报）${e.hotIntelFloor?` · 今日热销 <b class="red">${e.hotIntelFloor}F ×1.4</b>`:""}</div>
       </div>`+re.map(f=>{const p=e.codex[f.floor]??[!1,!1,!1],g=p.filter(Boolean).length;if(f.floor>c)return`<div class="card" style="opacity:.5"><div class="rb-top"><span>${f.floor}层 · ${f.name}</span><span class="dim-note">未开放</span></div></div>`;const k=f.intel.map((T,_)=>{if(p[_])return`<div class="lg-row"><span class="badge q3">${T.tag}</span><span style="flex:1;font-size:11.5px">${x(T.short)} — <span class="dim-note">${x(T.detail)}</span></span></div>`;const L=ro(f.floor),P=!Ne(e)&&h>0&&e.cash>=L;return`
              <div class="lg-row">
                <span class="badge q1">${T.tag}</span>
                <span class="dim-note" style="flex:1">？？？</span>
                ${Ne(e)?"":`<button class="btn btn-gold-outline btn-sm" style="width:auto;padding:3px 8px;font-size:11px" data-broker="${f.floor}-${_}" ${P?"":"disabled"}>${h<=0?"明日再来":`补 ${L}G`}</button>`}
              </div>`}).join(""),b=g===2?'<span class="badge rec">只差 1 条即可封册！</span>':"",v=F(e,"B3")?0:zs,$=bs(e,f.floor)?e.volumes[f.floor]?`<div class="dim-note" style="margin-top:6px;color:var(--gold)">✓ 已装订《${f.name}攻略》整册（单条已封存）</div>`:`<button class="btn btn-gold-outline btn-sm" style="margin-top:6px" data-bind-vol="${f.floor}" ${e.cash<v?"disabled":""}>装订为《${f.name}攻略》整册（${v>0?`火漆费 ${v}G`:"消息铺免工费"}）</button>`:"";return`
          <div class="card" style="${g===2?"border-color:var(--gold)":""}">
            <div style="display:flex;align-items:center;gap:8px;margin-bottom:6px">
              ${Pt(f.floor)}
              <div style="flex:1">
                <div class="rb-top"><span>${f.floor}层 · ${f.name} ${b}</span><span class="gold">${g}/3</span></div>
                <div class="dim-note">威胁 T${f.T} / 杀伤 K${f.K} · 掉落 ${f.drop}G</div>
              </div>
            </div>
            ${k}
            ${$}
          </div>`}).join("")}else if(s==="people"){const c=e.roster.filter(f=>f.recorded).slice().reverse(),u=c.length?c.map(f=>{const p=$t(f),g=f.dead?`<span class="red">倒在第 ${f.deadFloor} 层</span>`:f.champ?'<span class="gold">已封存 · 第 28 天决战归来</span>':`出征 ${f.visits} 次 · 连胜 ${f.streak}/5`;return`
              <div class="card" style="${f.dead?"opacity:.65;border-left:3px solid var(--red)":f.champ?"border-color:var(--gold)":""}">
                <div style="display:flex;align-items:center;gap:9px">
                  ${tt(f.cls,f.trait,38)}
                  <div style="flex:1;min-width:0">
                    <div style="font-weight:700;${f.dead?"text-decoration:line-through;text-decoration-color:var(--red);text-decoration-thickness:2px":""}">${x(p)} <span class="dim-note" style="font-weight:400">${f.cls}·${f.trait}</span></div>
                    <div class="dim-note">${g}</div>
                    <div class="dim-note" style="font-style:italic">“${x(f.impression)}”</div>
                  </div>
                </div>
              </div>`}).join(""):'<div class="card" style="text-align:center;color:var(--mut);padding:14px">还没送走过一位客人。送他进塔才会记上常客名录。</div>',h=Qe.map(f=>{const p=e.seenT[f.id]??0,g=Ho.map(k=>{const b=!!e.unlockedRows[`${f.id}:${k.k}`];return`<div class="lg-row"><span class="badge q1">${k.t}</span><span style="flex:1;font-size:11.5px;${b?"":"color:var(--dim);font-style:italic"}">${b?x(Zo[f.id][k.k]??""):"未　知"}</span></div>`}).join("");return`
        <div class="card">
          <div class="rb-top" style="margin-bottom:5px">
            <span class="trait-pill" style="background:${f.bgHex};border:1px solid ${f.edgeHex}">${f.id}</span>
            <span class="dim-note">${p?`招待 ${p} 次 · 成交 ${e.soldT[f.id]??0} 次`:"尚未登门"}</span>
          </div>
          ${g}
        </div>`}).join(""),m='<div class="card"><div class="rb-top" style="margin-bottom:5px"><span class="gold">五 种 职 业</span></div>'+Ie.map(f=>{const p=!!e.seenC[f.id],g=!!e.unlockedRows[`mech:${f.id}`];return`
          <div style="padding:5px 0;border-top:1px dashed var(--line2)">
            <b>${f.id}</b> <span class="dim-note">${p?f.baseSummary:"未见过"}</span>
            <div class="dim-note" style="margin-top:2px">看家本事：${g?f.mechSummary:"未　知"}</div>
          </div>`}).join("")+"</div>";l=`<div class="gold" style="font-size:12px;margin:2px 0 6px">常 客 名 录（${c.length}）</div>${u}<div class="gold" style="font-size:12px;margin:10px 0 6px">四 性 格 脾 气</div>${h}${m}`}else if(s==="blood"){const c=ss.filter(v=>v.q>=3),u=t.bloodCollection??{},h=c.filter(v=>!!u[v.id]).length,m=zt(t),f=oe(e).filter(v=>(v.kills??0)>0),p=f.length?f.map(v=>{const $=D[v.id],T=(v.bloodStage??0)>=2&&e.enshrined.length<m,_=v.bloodStage===2?"☠ 传世凶器（+45% 售价）":v.bloodStage===1?"🩸 沾血（+20% 售价）":`已克死 ${v.kills} 人`;return`<div class="card" style="border-left:3px solid var(--red)">
              <div class="rb-top"><b>${x($.name)}</b><span class="red">${_}</span></div>
              <div class="dim-note">亡魂名册：${(v.victims??[]).map(x).join("、")||"无名氏"}${v.bonusAtk?` · 血铸攻击 +${v.bonusAtk}`:""}</div>
              ${T?`<button class="btn btn-stamp btn-sm" style="margin-top:6px" data-enshrine-uid="${v.uid}">立即挂上柜台凶器墙（${e.enshrined.length}/${m}）</button>`:""}
            </div>`}).join(""):'<div class="card dim-note" style="text-align:center">精良(蓝)及以上武器回收并克死 2/4 任主人后觉醒凶器（建【凶器展壁】仅需 3 杀）！</div>',g=`
      <div class="card" style="border-color:var(--gold)">
        <div class="rb-top" style="margin-bottom:4px">
          <b class="gold">跨 季 凶 器 收 集 里 程 碑</b>
          <span class="badge q5">${h} / ${c.length} 件</span>
        </div>
        <div class="lg-row" style="padding:3px 0"><span class="${h>=1?"grn":"dim-note"}">${h>=1?"✓":"○"} 收集 1 件</span><span class="dim-note">解锁【养蛊铸剑师】流派</span></div>
        <div class="lg-row" style="padding:3px 0"><span class="${h>=3?"grn":"dim-note"}">${h>=3?"✓":"○"} 收集 3 件</span><span class="dim-note">每季开局免费送 1 次【涂油防损蜡】</span></div>
        <div class="lg-row" style="padding:3px 0"><span class="${h>=6?"grn":"dim-note"}">${h>=6?"✓":"○"} 收集 6 件</span><span class="dim-note">墙面凶器展架扩容 3 → 4 格 + 隐藏称号</span></div>
      </div>`,k=`
      <div class="blood-gallery-grid">
        ${c.map(v=>{const $=u[v.id];return $?`
              <div class="bg-card lit">
                <div class="bg-ico">${Be(v,0)}</div>
                <div class="bg-info">
                  <b>《嗜血·${x(v.name)}》</b>
                  <span class="red">最高 ${$.bestKills} 杀 · S${$.firstSeason} 首醒</span>
                  <em>${x($.victims.slice(0,3).join("、")||"无名氏")}</em>
                </div>
              </div>`:`
                <div class="bg-card locked">
                  <div class="bg-ico silhouette">${Be(v,0)}</div>
                  <div class="bg-info">
                    <b>？？？</b>
                    <span>尚未觉醒传世凶器</span>
                  </div>
                </div>`}).join("")}
      </div>`,b=It.map(v=>{const $=Ot(e,v.id);return`<div class="lg-row" style="padding:5px 0">
        <span>${At(v.id)}<b>${v.name}</b> <span class="dim-note">(${v.cost}G)</span></span>
        <span class="dim-note" style="text-align:right;max-width:56%">${$?v.short:`🔒 ${v.reqText}`}</span>
      </div>`}).join("");l=`
      ${g}
      <div class="gold" style="font-size:12px;margin:8px 0 5px">暗 巷 凶 器 陈 列 室（永久收集 ${h}/${c.length}）</div>
      ${k}
      <div class="gold" style="font-size:12px;margin:10px 0 5px">本 季 架 上 凶 器（${f.length}）· 墙上已挂 ${e.enshrined.length}/${m}</div>
      ${p}
      <div class="card" style="margin-top:6px"><div class="gold" style="font-size:12px;margin-bottom:4px">四 种 黑 心 魔 改 手 艺</div>${b}</div>
    `}else if(s==="lore"){const c=Rt(e,t),u=rt.map(m=>{const f=!!(t.secretClues[m.id]||e.cluesThisRun.includes(m.id));return`<div class="lg-row" style="padding:5px 0">
        <span class="${f?"gold":"dim-note"}">${f?"✦":"◇"} <b>${f?m.title:"？？？"}</b></span>
        <span class="dim-note" style="font-size:11px;text-align:right;max-width:54%">${x(f?m.text:m.source)}</span>
      </div>`}).join(""),h=ls.map(m=>{const f=e.seenEncounters[m.id]??0,p=m.polarity==="pos"?'<span class="badge q2">正向</span>':'<span class="badge fake">暗黑</span>';return`<div class="lg-row" style="padding:4px 0;${f?"":"opacity:.5"}">
        <span>${p} <b>${f?m.title:"？？？"}</b></span>
        <span class="dim-note">${f?`遇过 ${f} 次`:"未触发"}</span>
      </div>`}).join("");l=`
      <div class="card" style="border-color:var(--gold)">
        <div class="rb-top" style="margin-bottom:4px"><b class="gold">商 会 密 约 拼 图（${c} / 4）</b><span class="dim-note">集齐解锁真结局</span></div>
        ${u}
      </div>
      <div class="card">
        <div class="rb-top" style="margin-bottom:4px"><b class="gold">塔 下 12 奇 遇 见 闻</b><span class="dim-note">D6 起随风评触发</span></div>
        ${h}
      </div>
    `}else if(o==="human"&&i){const c=((a=e.underworld)==null?void 0:a.humanCodex)??{},u=ws(e),h=Ie.map(m=>{const f=Ue.filter(g=>g.cls===m.id),p=f.map(g=>!c[g.id]?`<div class="lg-row" style="opacity:.52;padding:5px 0"><span>🔒 未偷学</span><span class="dim-note">坑死【${m.id}】后由鬼舌记录</span></div>`:`
            <div style="padding:6px 0;border-top:1px dashed var(--line2)">
              <div class="rb-top"><b class="red">☠ ${x(g.title)}</b><span class="badge fake">${x(g.short)}</span></div>
              <div class="dim-note" style="margin-top:3px;font-size:11.5px">${x(g.gossip)}</div>
            </div>`).join("");return`<div class="card" style="border-left:3px solid #59c98f"><div class="rb-top" style="margin-bottom:3px"><b>${m.id} · 猎人死穴</b><span class="dim-note">${f.filter(g=>c[g.id]).length}/2</span></div>${p}</div>`}).join("");l=`
      <div class="card" style="background:#172721;border-color:#59c98f;color:#d8f2e4">
        <div class="rb-top"><b style="color:#8effbe">👁 塔底黑档 · 猎人死穴（${u} / ${Ue.length}）</b></div>
        <div style="font-size:11.5px;margin-top:4px;color:#b8dec9">这是老三「鬼舌」蹲在塔底偷学的人类破绽！在顶栏【鬼】暗市里把这些死穴卖给高塔怪物，既能赚黑钱，又能精准废掉该职业的看家绝技！</div>
      </div>
      ${h}
    `}else l=Ys.map(c=>{const u=!!t.endings[c.id];return`
        <div class="card" style="${u?"border-color:var(--gold)":"opacity:.6"}">
          <div class="rb-top">
            <span class="${u?"gold":""}">${u?c.name:"？ ？ ？"}</span>
            ${u?'<span class="badge q5">已达成</span>':`<span class="dim-note">+${c.legacyReward} 传承点</span>`}
          </div>
          <div class="dim-note" style="margin-top:4px">${x(u?c.hint:c.tip)}</div>
        </div>`}).join("");return`
    <div class="modal-card parchment-book">
      <div class="book-ribbon"></div>
      <div class="modal-tag">黑 店 图 鉴</div>
      <div class="tabs" style="margin-bottom:8px">${d}</div>
      <div class="modal-body">${l}</div>
      <div class="btn-row"><button class="btn btn-stamp" data-close-overlay>合上图鉴</button></div>
    </div>
  `}function vr(e){const t=e.gollum,s=xi.map(r=>`
      <div class="gollum-task-chip ${t.pawTask===r.id?"on":""}" data-gollum-paw="${r.id}">
        <b>${r.name}</b>
        <div class="dim-note">${r.desc}</div>
      </div>`).join(""),i=wi.map(r=>`
      <div class="gollum-task-chip ${t.toothTask===r.id?"on":""}" data-gollum-tooth="${r.id}">
        <b>${r.name}</b>
        <div class="dim-note">${r.desc}</div>
      </div>`).join(""),o=fo.map(r=>{const d=!!t.gear[r.id],l=!d&&e.cash>=r.cost;return`
      <div class="lg-row" style="align-items:center;padding:6px 0;gap:8px">
        <div class="ic-box q${d?5:2}" style="width:36px;height:36px">${cr(r.id)}</div>
        <div style="flex:1;min-width:0">
          <div style="font-weight:700;font-size:12.5px">${r.name} <span class="badge q1">${r.ownerName}</span></div>
          <div class="dim-note" style="font-size:11px">${r.desc}</div>
        </div>
        ${d?'<span class="badge q5">已装备</span>':`<button class="btn btn-gold-outline btn-sm" style="width:auto;padding:4px 9px;font-size:11.5px" data-buy-ggear="${r.id}" ${l?"":"disabled"}>${r.cost}G</button>`}
      </div>`}).join("");return`
    <div class="modal-card parchment-book">
      <div class="book-ribbon"></div>
      <div class="modal-tag">后 院 · 咕 噜 窝</div>
      <div class="modal-title">灰爪与金牙 · 累计拖尸 ${t.totalDrags} 趟</div>
      <div class="modal-body">
        <div class="card">
          <div style="display:flex;align-items:center;gap:10px;margin-bottom:6px">
            ${fs("paw",44)}
            <div><b>大咕噜 · 灰爪</b><div class="dim-note">力大耐操，负责后门拖尸与夜班跑腿</div></div>
          </div>
          <div class="gollum-task-grid">${s}</div>
        </div>

        <div class="card">
          <div style="display:flex;align-items:center;gap:10px;margin-bottom:6px">
            ${fs("tooth",44)}
            <div><b>二咕噜 · 金牙</b><div class="dim-note">鬼精话多，负责门廊放风与打听情报</div></div>
          </div>
          <div class="gollum-task-grid">${i}</div>
        </div>

        <div class="card">
          <div class="rb-top" style="margin-bottom:4px"><b class="gold">咕 噜 装 备 铺</b><span class="dim-note">手头 ${Math.round(e.cash)}G</span></div>
          ${o}
        </div>
      </div>
      <div class="btn-row"><button class="btn btn-stamp" data-close-overlay>拍拍它们回前厅</button></div>
    </div>
  `}function yr(e,t,s,i,o){const r=e.day<=e.betPausedUntil,d=cs(e,t,s),l=ds(e),n=Math.min(i,Math.max(0,d.length-1)),a=d[n],c=e.activeBet&&e.activeBet.customerOid===t.oid?e.activeBet:null,u=d.map((k,b)=>({o:k,i:b})).filter(({o:k})=>k.kind==="die_floor"),h=d.map((k,b)=>({o:k,i:b})).find(({o:k})=>k.kind==="live"),m=`
    <div class="dim-note" style="margin:6px 0 4px">自选阵亡楼层（当前已开放 1~${u.length} 层，算准哪层直接押）：</div>
    <div class="bet-floor-grid">
      ${u.map(({o:k,i:b})=>`
            <button class="bet-floor-chip ${n===b?"on":""}" data-bet-opt="${b}">
              <b>死 ${k.floor}F</b>
              <span>${k.odds}×</span>
            </button>`).join("")}
    </div>
    ${a&&a.kind==="die_floor"?`<div class="bet-sel-desc">🎯 已选 <b>${x(a.label)}</b>（${a.odds}×）— ${x(a.desc)}</div>`:""}`,f=h?`<div class="bet-opt-row ${n===h.i?"on":""}" data-bet-opt="${h.i}" style="margin-top:7px">
         <div>
           <b>${x(h.o.label)}</b>
           <div class="dim-note" style="font-size:11px">${x(h.o.desc)}</div>
         </div>
         <span class="bet-odds-tag">${h.o.odds}×</span>
       </div>`:"",p=m+f,g=l.map(k=>`
        <button class="btn ${o===k?"btn-stamp":"btn-ink-outline"} btn-sm" data-bet-stake="${k}" ${e.cash<k?"disabled":""}>
          ${k}G
        </button>`).join("");return`
    <div class="modal-card parchment-book bet-modal">
      <div class="modal-tag">${Et(16)} 后 门 暗 窗 · 生 死 盘 口</div>
      <div class="modal-title" style="font-size:16px">顺手押一注，送进塔立刻派彩</div>
      <div class="modal-body">
        <div class="lg-row" style="padding:3px 0">
          <span class="dim-note">庄家怀疑度（满100查账）</span>
          <b class="${e.betSuspect>=75?"red":"gold"}">${e.betSuspect} / 100</b>
        </div>
        ${r?`<div class="card red" style="text-align:center">地下盘口避风头停盘中，第 ${e.betPausedUntil+1} 天重开。</div>`:c?`<div class="card" style="border-color:var(--gold);text-align:center">
                   <b>本单已下注：「${x(c.label)}」</b><br>
                   <span class="dim-note">押金 ${c.stake}G · 赔率 ${c.odds}× · 命中派彩 <b class="gold">${Math.round(c.stake*c.odds)}G</b></span>
                 </div>`:`${p}
                 <div class="dim-note" style="margin:8px 0 4px">选择赌注筹码（手头 ${Math.round(e.cash)}G）：</div>
                 <div class="btn-row" style="margin-top:0">${g}</div>
                 ${a?`<div class="dim-note" style="text-align:center;margin-top:6px">若命中将派彩 <b class="gold">+${Math.round(o*a.odds)}G</b></div>`:""}`}
      </div>
      <div class="btn-row">
        <button class="btn btn-ink-ghost btn-sm" data-close-overlay>收起暗窗</button>
        ${!r&&!c&&a?`<button class="btn btn-stamp btn-sm" data-action="confirmBet" ${e.cash<o?"disabled":""}>拍筹码下注（−${o}G）</button>`:""}
      </div>
    </div>
  `}function $r(e,t,s,i="all"){const o=rs(e),r=e.cash<o.due?`<div class="event-banner" style="border-color:var(--red);margin-bottom:8px">手头金币还差 <b class="red">${o.due-Math.round(e.cash)}G</b> 才够第 ${o.day} 天交租。此时动工是在赌店门。</div>`:"",d=s?"all":i,l=s?"":`<div class="tabs" style="margin-bottom:8px">
        ${[["all","全部"],["A","白道"],["B","暗室"],["C","黑道"],["D","铺面"]].map(([v,$])=>`<div class="tab ${d===v?"on":""}" data-up-tab="${v}" style="padding:5px 0;font-size:11.5px">${$}</div>`).join("")}
      </div>`,a=(d==="all"?As:As.filter(v=>v.id===d)).map(v=>{const $=gt.filter(L=>L.line===v.id),T=$.map(L=>{const P=F(e,L.id),B=ks(L.cost,t),Q=P?"":Mo(e,L.id),S=Math.round(B*oo(e)),j=s===L.id&&!P;return`
          <div class="lg-row ${j?"tut-spotlight":s?"tut-dim":""}" style="align-items:flex-start;padding:7px 6px;border-radius:4px">
            <div style="flex:1;min-width:0;padding-right:8px">
              <div style="font-weight:700;font-size:13px">${L.name}${j?' <span class="badge rec">👈 教学必建</span>':""}</div>
              <div class="dim-note" style="margin-top:2px">${L.desc}</div>
              ${Q?`<div class="red" style="font-size:11px;margin-top:2px">${Q}</div>`:""}
            </div>
            <div style="flex:0 0 auto">
              ${P?`<div class="gold" style="font-size:11px;text-align:center;margin-bottom:4px">已建成</div>
                     <button class="btn btn-danger btn-sm" style="padding:4px 8px;font-size:11px" data-sell-up="${L.id}">拆 +${S}G</button>`:`<button class="btn ${j?"btn-stamp pulse":"btn-gold-outline"} btn-sm" style="padding:5px 10px;font-size:12px" data-buy-up="${L.id}" ${Q||e.cash<B?"disabled":""}>${B}G</button>`}
            </div>
          </div>`}).join(""),_=s?$.some(L=>L.id===s):!1;return`
      <div class="card" style="${s&&!_?"opacity:0.45":""}">
        <div class="rb-top" style="margin-bottom:4px">
          <span class="gold">${v.name}</span>
          <span class="dim-note">${Nt(e,v.id)} / ${$.length}</span>
        </div>
        <div class="dim-note" style="margin-bottom:4px">${v.desc}</div>
        ${T}
      </div>`}).join(""),c=oe(e).length,u=Ut(e),h=e.day>=10&&e.bribeUsedDay!==e.day&&e.cash>=240,m=e.commissionLastDay?Math.max(0,e.commissionLastDay+3-e.day):0,f=e.day>=12&&m===0&&e.cash>=650,p=!!(e.champ&&e.roster.some(v=>v.rid===e.champ.rid&&!v.dead)||e.roster.some(v=>!v.dead&&v.streak>=2)),g=e.champTrainCount??0,k=p&&g<2&&e.cash>=460,b=s||d!=="all"&&d!=="D"?"":`
    <div class="card" style="border-left:3px solid var(--gold)">
      <div class="rb-top" style="margin-bottom:4px">
        <span class="gold">💰 掌柜资本运作（中后期投资）</span>
        <span class="dim-note">货架 ${c}/${u} 格</span>
      </div>
      <div class="lg-row" style="align-items:center;padding:5px 0">
        <div style="flex:1;min-width:0;padding-right:8px">
          <div style="font-weight:700;font-size:12.5px">打点酒馆风声</div>
          <div class="dim-note">将热点楼层切为你最熟的层，今日未接待客钱袋 +15%（D10起·每日1次）</div>
        </div>
        <button class="btn btn-gold-outline btn-sm" style="width:auto;padding:4px 9px;font-size:11.5px" data-capital-act="bribe" ${h?"":"disabled"}>${e.bribeUsedDay===e.day?"今日已打点":"240G"}</button>
      </div>
      <div class="lg-row" style="align-items:center;padding:5px 0">
        <div style="flex:1;min-width:0;padding-right:8px">
          <div style="font-weight:700;font-size:12.5px">暗巷私炉秘铸</div>
          <div class="dim-note">向铁匠大师私订 1 件顺手(+1耐)史诗/传说尖货（D12起·每3天1次）</div>
        </div>
        <button class="btn btn-gold-outline btn-sm" style="width:auto;padding:4px 9px;font-size:11.5px" data-capital-act="commission" ${f?"":"disabled"}>${m>0?`冷却${m}天`:"650G"}</button>
      </div>
      <div class="lg-row" style="align-items:center;padding:5px 0">
        <div style="flex:1;min-width:0;padding-right:8px">
          <div style="font-weight:700;font-size:12.5px">重金特训常客冲塔（${g}/2）</div>
          <div class="dim-note">给连胜 ≥ 2 常客或封存冠军永久攻防 +14%，助力击穿第 10 层！</div>
        </div>
        <button class="btn btn-gold-outline btn-sm" style="width:auto;padding:4px 9px;font-size:11.5px" data-capital-act="train" ${k?"":"disabled"}>${g>=2?"已满2次":p?"460G":"无2连胜客"}</button>
      </div>
    </div>`;return`
    <div class="modal-card parchment-book">
      <div class="book-ribbon"></div>
      <div class="modal-tag">后 屋 设 施（${pt(e)} / ${gt.length}）· 货架 ${c}/${u}</div>
      <div class="modal-title">现金 ${Math.round(e.cash)}G · 下次交租第 ${o.day} 天（${o.due}G）</div>
      ${l}
      <div class="modal-body">${r}${b}${a}</div>
      <div class="btn-row"><button class="btn btn-main" data-close-overlay>回前厅</button></div>
    </div>
  `}function xr(e){const t=e.dailyEncounter;if(!t)return"";const s=Vi(e,t),i=t.polarity==="pos";return`
    <div class="modal-card parchment-book enc-theater-modal ${t.polarity}">
      <div class="book-ribbon"></div>
      <div class="enc-theater-banner ${t.polarity}">
        <span>${i?"✦ 开 门 插 曲 · 塔 下 奇 闻":"☠ 开 门 风 波 · 暗 巷 访 客"}</span>
        <span class="enc-theater-day">第 ${e.day} 天</span>
      </div>
      <div class="enc-theater-hero">
        <div class="enc-theater-portrait">${tt(t.cls,t.trait,62)}</div>
        <div style="flex:1;min-width:0">
          <div class="enc-theater-title">${x(t.title)}</div>
          <div class="enc-theater-speaker">${x(t.speaker)} · <b>${t.cls}</b></div>
          <div class="dim-note" style="font-size:11px;margin-top:2px">刚卸下门板，此人便抢在客流前闪身挤进了铺子——</div>
        </div>
      </div>
      <div class="modal-body">
        <div class="enc-theater-quote">${x(t.quote)}</div>
        <div class="enc-choices">
          ${s.map(o=>`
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
  `}function wr(e,t){const s=zt(t),i=e.enshrined.length,o=Math.round((qi(e)-1)*100),r=Math.round(($s(e)-1)*100),d=F(e,"D3"),l=oe(e).filter(u=>(u.bloodStage??0)>=2),n=Math.round(e.trophyBonusGold??0),a=i?e.enshrined.map(u=>{const h=D[u.id];return`
            <div class="card" style="border-left:3px solid var(--red);background:#f3e5c7">
              <div style="display:flex;align-items:center;gap:10px">
                <div class="ic-box q${(h==null?void 0:h.q)??3}" style="box-shadow:0 0 10px rgba(168,32,24,.55)">${h?Be(h,0):""}</div>
                <div style="flex:1;min-width:0">
                  <div class="rb-top">
                    <b class="red" style="font-size:14px">${x(u.name)}</b>
                    <span class="badge blood2">☠ ${u.kills} 杀</span>
                  </div>
                  <div class="dim-note" style="font-size:11px;margin-top:2px">亡魂名录：${u.victims.map(x).join("、")||"无名氏"}</div>
                </div>
              </div>
            </div>`}).join(""):`<div class="card dim-note" style="text-align:center;padding:14px 10px">墙上天鹅绒挂架还空着。<br>把精良(蓝)以上武器养到 <b>${d?3:4} 杀传世凶器</b>，即可直接挂在柜台正后方震慑全街！</div>`,c=l.length&&i<s?`<div class="card" style="border-color:var(--red)">
           <div class="red" style="font-weight:800;font-size:12px;margin-bottom:5px">🩸 货架上有传世凶器可立即挂墙！</div>
           ${l.map(u=>{const h=D[u.id];return`<button class="btn btn-stamp btn-sm" style="margin-top:4px" data-enshrine-uid="${u.uid}">挂上《嗜血·${x(h.name)}》（☠ ${u.kills} 杀 · 永久生效）</button>`}).join("")}
         </div>`:"";return`
    <div class="modal-card parchment-book" style="max-width:360px">
      <div class="book-ribbon"></div>
      <div class="modal-tag">镇 店 凶 器 展 壁（${i} / ${s} 格）</div>
      <div class="modal-title">墙上凶兵 · 实时光环收益</div>
      <div class="modal-body">
        <div class="card" style="border-color:var(--gold)">
          <div class="lg-row"><span>全街上门客人钱袋加成</span><b class="gold">+${o}%</b></div>
          <div class="lg-row"><span>地下生死盘口赔率加成</span><b class="gold">+${r}%</b></div>
          <div class="lg-row"><span>每日清晨慕名瞻仰赏钱</span><b class="${d?"grn":"dim-note"}">${d?`+${i*35}G/天`:"建【凶器展壁】解锁"}</b></div>
          <div class="lg-row total"><span>本季凶器墙已为你多吸金</span><b class="red">约 +${n}G</b></div>
        </div>
        ${c}
        ${a}
      </div>
      <div class="btn-row">
        <button class="btn btn-gold-outline btn-sm" data-open-blood-codex>去凶器陈列室 ›</button>
        <button class="btn btn-main btn-sm" data-close-overlay>合上</button>
      </div>
    </div>
  `}function Mr(e){const t=e.dailyFlavor;if(!t)return"";const s=t.fx==="cat_coin"&&!t.claimed;return`
    <div class="modal-card parchment-book" style="max-width:348px">
      <div class="book-ribbon"></div>
      <div class="modal-tag">塔 下 市 井 闲 闻 · 第 ${e.day} 天</div>
      <div class="modal-title" style="display:flex;align-items:center;gap:8px">
        <span style="font-size:24px">${t.icon}</span>
        <span>${x(t.title)}</span>
      </div>
      <div class="modal-body">
        <div class="imp-quote" style="margin:6px 0 10px;font-style:normal;line-height:1.65">${x(t.desc)}</div>
        ${t.fxHint?`<div class="card" style="padding:7px 10px;border-left:3px solid var(--gold)"><b>今日影响：</b>${x(t.fxHint)}</div>`:'<div class="dim-note" style="font-size:11.5px">（纯市井生活见闻，博掌柜一乐）</div>'}
      </div>
      <div class="btn-row">
        ${s?'<button class="btn btn-stamp btn-sm" data-action="claimFlavor">伸手撸猫 · 顺走 +8G</button>':""}
        <button class="btn btn-main btn-sm" data-close-overlay>知道了</button>
      </div>
    </div>
  `}function Sr(e){const t=Xs.map(s=>{const i=!!e.perks[s.id];return`
      <div class="card" style="${i?"border-color:var(--gold)":""}">
        <div class="rb-top">
          <b>${s.name}</b>
          ${i?'<span class="badge q5">已永久解锁</span>':`<button class="btn btn-gold-outline btn-sm" style="width:auto;padding:4px 10px;font-size:11.5px" data-buy-perk="${s.id}" ${e.legacyPoints<s.cost?"disabled":""}>${s.cost} 传承点</button>`}
        </div>
        <div class="dim-note" style="margin-top:4px">${s.desc}</div>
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
  `}function Lr(e){const t=e.activeStoryBeat;if(!t)return"";const s=mo[t.npcId],i=vn(e,t),o=[1,2,3,4].map(r=>`<span class="story-act-dot ${r<t.act?"done":r===t.act?"cur":""}"></span>`).join("");return`
    <div class="modal-card story-theater-modal">
      <div class="story-theater-banner">
        <span>✦ 塔 下 人 物 志 · 第 ${t.act} / 4 幕</span>
        <div class="story-act-dots">${o}</div>
      </div>
      <div class="story-theater-hero">
        <div class="story-theater-portrait">${Bo(t.npcId,66)}</div>
        <div style="flex:1;min-width:0">
          <div class="story-npc-badge" style="border-color:${s.accent};color:${s.accent}">${x(s.badge)}</div>
          <div class="story-npc-name">${x(t.npcName)} <span class="story-npc-sub">${x(t.npcTitle)}</span></div>
          <div class="story-chapter-title">${x(t.chapterTitle)}</div>
        </div>
      </div>
      <div class="modal-body">
        <div class="story-quote-box">${x(t.quote)}</div>
        <div class="enc-choices">
          ${i.map(r=>`
                <button class="enc-btn story-btn ${r.tone}" data-story-choice="${r.key}" ${r.disabled?"disabled":""}>
                  <b>${x(r.label)}</b>
                  <span>${x(r.sub)}</span>
                </button>`).join("")}
        </div>
      </div>
      <div class="btn-row" style="margin-top:8px">
        <button class="btn btn-ghost btn-sm" data-close-overlay>先收起，稍后在柜台顶部继续</button>
      </div>
    </div>
  `}function Tr(e){const t=oe(e),s=Ut(e),i=Mt(e),o=t.length?t.map(r=>{var a,c;const d=D[r.id];if(!d)return"";const l=Math.max(1,Math.round(d.cost*i)),n=[];return r.origin==="recovered"&&n.push("沾灰回收"),r.fake>0&&n.push(((a=Ke[r.fake])==null?void 0:a.name)??"赝品"),r.mod&&n.push(((c=nt[r.mod])==null?void 0:c.name)??"魔改"),(r.bloodStage??0)>=2?n.push("☠传世凶器"):(r.bloodStage??0)===1&&n.push("🩸沾血"),`
            <div class="shelf-mgr-row">
              <div class="ic-box q${d.q}" style="width:36px;height:36px">${Be(d,r.fake)}</div>
              <div style="flex:1;min-width:0">
                <div style="font-weight:700;font-size:12.5px">
                  <span class="badge q${d.q}">${ts[d.q]}</span> ${x(d.name)}
                </div>
                <div class="dim-note" style="font-size:10.5px">
                  耐久 ${r.dur}${n.length?` · ${n.join(" / ")}`:""}
                </div>
              </div>
              <button class="btn btn-gold-outline btn-sm" style="width:auto;padding:4px 9px;font-size:11.5px;flex:0 0 auto" data-pawn-single="${r.uid}">典当 +${l}G</button>
            </div>`}).join(""):'<div class="dim-note" style="text-align:center;padding:18px 0">货架目前空空如也。</div>';return`
    <div class="modal-card parchment-book">
      <div class="book-ribbon"></div>
      <div class="modal-tag">货 架 管 理 · 自 选 单 件 清 仓</div>
      <div class="modal-title">当前在架 ${t.length} / ${s} 格（${Math.round(i*100)/10} 折典当 · 不扣风评）</div>
      <div class="modal-body">${o}</div>
      <div class="btn-row"><button class="btn btn-main" data-close-overlay>完成并返回</button></div>
    </div>
  `}function Ge(e){return String(e).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;")}function _r(){return`
    <div class="modal-card uw-theater-modal">
      <div class="uw-theater-banner">
        <span>👁 塔 底 秘 密 揭 晓 · 第 三 只 小 咕 噜</span>
        <span class="uw-badge">二周目暗线</span>
      </div>
      <div style="margin-bottom:10px">${pr()}</div>
      <div class="uw-hero">
        ${Cs(54)}
        <div style="flex:1;min-width:0">
          <div class="uw-name">老三 · 鬼舌 <span class="uw-sub">锁妖塔底地下买办</span></div>
          <div class="uw-tag-line">“原来灰爪和金牙每晚钻塔底，不只是为了拾尸体啊……”</div>
        </div>
      </div>
      <div class="modal-body">
        <div class="uw-quote">
          “老板您可算亲自钻暗洞来看我啦！以前灰爪和金牙每晚背着死人剩饭、碎铁皮和破靴子偷摸往塔底跑，全是在角落里喂我呢！<br><br>
          如今我跟锁妖塔里那帮怪物全混成哥们了——<b>石像鬼怕战锤怕得睡不着，双头犬天天打听人类剑士和守卫的死穴，还有傻怪肯为了两筐烤肉配合咱打假赛！</b><br><br>
          打今儿起，白天您在前面挣猎人的钱，夜里我替您挣怪物的钱——<b>人鬼两头通吃，谁活谁死全听您一句准话！</b>”
        </div>
        <div class="uw-unlock-note">
          ✦ <b>已解锁全新隐藏图鉴【猎人死穴】</b>（已先送上 2 条起步，以后每坑死人类便自动偷学新死穴！）<br>
          ✦ <b>顶栏已点亮【鬼】暗市徽章</b>：每日可经鬼舌接洽 1–2 张高塔怪物密单！
        </div>
      </div>
      <div class="btn-row" style="margin-top:8px">
        <button class="btn btn-uw-main" data-action="finishThirdGollumComic">推开暗洞门 · 看看今晚怪物密单 ›</button>
      </div>
    </div>
  `}function Cr(e){var d;const t=at(e),s=ws(e),i=vt(e.season),o=[];for(const[l,n]of Object.entries(t.floorWeakSold))n.length&&o.push(`📜 ${l}F 怪物已背熟【${n.join("/")}】死穴`);for(const[l,n]of Object.entries(t.floorRigged))n&&o.push(`🎭 ${l}F【${((d=re[Number(l)-1])==null?void 0:d.name)??"怪物"}】已收烤肉配合打假赛（T/K −35%）`);for(const[l,n]of Object.entries(t.floorBoosted))n&&o.push(`🔥 ${l}F 克星兵器已砸烂，士气暴涨（T/K +15%）`);if(t.sacrificeQuest){const l=t.sacrificeQuest;o.push(l.done?`✓ ${l.floor}F 换宝黑单已兑现【${l.rewardLabel}】`:`☠ 换宝进行中：今日送 1 位${l.needFake?"带假货的":""}倒霉蛋死在 ${l.floor}F → 领【${l.rewardLabel}】`)}const r=t.orders.length?t.orders.map(l=>{const n=l.kind==="buy_counter"?"🔨 买断克星兵器":l.kind==="buy_weakness"?"📜 兜售猎人死穴":l.kind==="throw_match"?"🎭 贿赂打假赛":"☠ 以宝换命黑单",a=l.goldDelta>0?`成交 · 净赚 +${l.goldDelta}G`:l.goldDelta<0?`塞烤肉钱 · −${Math.abs(l.goldDelta)}G`:"接下换宝黑单（0 成本）",c=l.goldDelta<0&&e.cash<Math.abs(l.goldDelta);return`
            <div class="uw-order-card ${l.resolved?"done":""}">
              <div class="uw-order-top">
                <span class="uw-kind-pill">${n}</span>
                <b style="color:${l.goldDelta>0?"#7dffb8":l.goldDelta<0?"#f0c85d":"#f4a296"}">
                  ${l.goldDelta>0?`+${l.goldDelta}G`:l.goldDelta<0?`−${Math.abs(l.goldDelta)}G`:"以命换宝"}
                </b>
              </div>
              <div class="uw-order-title">${Ge(l.title)}</div>
              <div class="uw-order-quote">${Ge(l.quote)}</div>
              ${l.resolved?`<div class="uw-order-done">✓ ${Ge(l.resultText??"已办妥")}</div>`:`<div class="uw-order-sub">${Ge(l.sub)}</div>
                     <button class="btn ${l.goldDelta<0?"btn-gold-outline":"btn-uw-main"} btn-sm" style="margin-top:6px" data-uw-order="${l.id}" ${c?"disabled":""}>
                       ${c?`金币不足 ${Math.abs(l.goldDelta)}G`:a}
                     </button>`}
            </div>`}).join(""):'<div class="uw-quote" style="text-align:center">鬼舌蹲在暗洞里打了个哈欠：“今儿塔里怪物都在补觉，明早再给你递新单子！”</div>';return`
    <div class="modal-card uw-theater-modal">
      <div class="uw-theater-banner">
        <span>👁 鬼 舌 · 塔 底 怪 物 暗 市</span>
        <span class="uw-badge">第 ${e.season} 周目 · 房租 ×${i}</span>
      </div>
      <div class="uw-hero">
        ${Cs(48)}
        <div style="flex:1;min-width:0">
          <div class="uw-name">老三 · 鬼舌 <span class="uw-sub">已撮合 ${t.totalDeals} 笔人鬼黑单</span></div>
          <div class="uw-tag-line">已偷学猎人死穴 <b>${s} / ${Ue.length}</b> 条 · 现金 <b class="gold">${Math.round(e.cash)}G</b></div>
        </div>
      </div>
      <div class="modal-body">
        ${o.length?`<div class="uw-fx-bar">${o.map(l=>`<div>${Ge(l)}</div>`).join("")}</div>`:""}
        ${r}
      </div>
      <div class="btn-row" style="margin-top:6px">
        <button class="btn btn-ghost btn-sm" data-open-human-codex>📖 猎人死穴 (${s}/10)</button>
        <button class="btn btn-ghost btn-sm" data-open-overlay="thirdGollumComic">重温揭秘漫画</button>
        <button class="btn btn-uw-main btn-sm" data-close-overlay>合上暗洞门</button>
      </div>
    </div>
  `}function Gr(e){const t=e.pressureEvent;if(!t)return"";const s=Sn(e,t),i=t.kind==="royal_levy"?"👑":t.kind==="tax_audit"?"⚖":"🐍";return`
    <div class="modal-card pressure-theater-modal">
      <div class="pressure-banner">
        <span>${i} 强 权 压 境 · 财 税 敲 门</span>
        <span class="pressure-day">第 ${e.day} 天</span>
      </div>
      <div class="pressure-head">
        <div class="pressure-ic">${i}</div>
        <div style="flex:1;min-width:0">
          <div class="pressure-title">${Ge(t.title)}</div>
          <div class="pressure-speaker">${Ge(t.speaker)} · 盯上了你 <b>${Math.round(e.cash)}G</b> 的肥钱箱</div>
        </div>
      </div>
      <div class="modal-body">
        <div class="pressure-quote">${Ge(t.quote)}</div>
        <div class="enc-choices">
          ${s.map(o=>`
                <button class="enc-btn pressure-btn ${o.tone}" data-pressure-choice="${o.key}" ${o.disabled?"disabled":""}>
                  <b>${Ge(o.label)}</b>
                  <span>${Ge(o.sub)}</span>
                </button>`).join("")}
        </div>
      </div>
      <div class="btn-row" style="margin-top:8px">
        <button class="btn btn-ghost btn-sm" data-close-overlay>先收起，稍后在柜台顶部处理</button>
      </div>
    </div>
  `}function Br(e,t){var i;const s=!!((i=e.underworld)!=null&&i.unlocked);return`
    <div class="modal-card gm-modal">
      <div class="gm-banner">
        <span>⚙ G M 掌 柜 调 试 后 台</span>
        <span style="font-size:11px;opacity:.85">开发测试专用</span>
      </div>
      <div class="gm-status">
        当前：第 <b>${e.season}</b> 周目 · 第 <b>${e.day}</b> 天 · 现金 <b class="gold">${Math.round(e.cash)}G</b> · 风评 <b>${Math.round(e.rep)}</b> · 鬼舌 <b>${s?"已解锁":"未解锁"}</b>
      </div>
      <div class="modal-body">
        <div class="gm-sec-title">🚀 一键直达二周目 &amp; 第三只小咕噜「鬼舌」</div>
        <div class="gm-grid">
          <button class="btn btn-uw-main btn-sm" data-gm="season2Ghost">一键进第2周目 + 解锁鬼舌 + 看揭秘漫画</button>
          <button class="btn btn-gold-outline btn-sm" data-gm="rerollUwOrders">刷新今日「鬼舌怪物密单」</button>
          <button class="btn btn-gold-outline btn-sm" data-gm="allKnowledge">解锁全 30 怪图鉴 + 10 猎人死穴 + 4 密约</button>
          <button class="btn btn-gold-outline btn-sm" data-gm="triggerPressure">立即触发外部强权压榨事件</button>
        </div>

        <div class="gm-sec-title">💰 资产、声誉与道具速调</div>
        <div class="gm-grid">
          <button class="btn btn-ghost btn-sm" data-gm="cash1000">现金 +1,000G</button>
          <button class="btn btn-ghost btn-sm" data-gm="cash5000">现金 +5,000G</button>
          <button class="btn btn-ghost btn-sm" data-gm="rep85">风评 → 85 (白道)</button>
          <button class="btn btn-ghost btn-sm" data-gm="rep20">风评 → 20 (极恶黑道)</button>
          <button class="btn btn-ghost btn-sm" data-gm="spawnBlood">发放 4杀传世凶器战锤</button>
          <button class="btn btn-ghost btn-sm" data-gm="giveCustomOrder">给首位客人挂奇葩定制单</button>
        </div>

        <div class="gm-sec-title">📅 快速跳转关键节点（重刷当日客流与事件）</div>
        <div class="gm-grid3">
          <button class="btn btn-ghost btn-sm" data-gm="jump5">跳第 5 天</button>
          <button class="btn btn-ghost btn-sm" data-gm="jump10">跳第 10 天</button>
          <button class="btn btn-ghost btn-sm" data-gm="jump16">跳第 16 天</button>
          <button class="btn btn-ghost btn-sm" data-gm="jump24">跳第 24 天</button>
          <button class="btn btn-ghost btn-sm" data-gm="jump28">跳第 28 天</button>
          <button class="btn btn-ghost btn-sm" data-gm="unlockStyles">解锁全 4 流派</button>
        </div>
        <div class="dim-note" style="margin-top:8px;font-size:10.5px;color:#9ea9bd">
          提示：随时点击顶栏「第 X 天」徽章 5 次，或在店规/开局页点「GM」即可唤出本面板。已解锁周目：${t.totalSeasons} 季。
        </div>
      </div>
      <div class="btn-row" style="margin-top:8px">
        <button class="btn btn-main btn-sm" data-close-overlay>关闭调试台</button>
      </div>
    </div>
  `}function Dr(e,t,s){const i=[];let o="";for(const r of t){const d=o+r;e.measureText(d).width>s&&o.length>0?(i.push(o),o=r):o=d}return o&&i.push(o),i}function Pr(e){const i=document.createElement("canvas");i.width=720,i.height=1120;const o=i.getContext("2d");if(!o)return"";const r=o.createLinearGradient(0,0,0,1120);r.addColorStop(0,"#1e150d"),r.addColorStop(1,"#120c07"),o.fillStyle=r,o.fillRect(0,0,720,1120);const d=28,l=d,n=d,a=720-d*2,c=1120-d*2,u=o.createLinearGradient(l,n,l,n+c);u.addColorStop(0,"#f2e5c6"),u.addColorStop(.5,"#e8d7b0"),u.addColorStop(1,"#dac395"),o.fillStyle=u,o.fillRect(l,n,a,c),o.strokeStyle="#3d2815",o.lineWidth=4,o.strokeRect(l+12,n+12,a-24,c-24),o.strokeStyle="#8f6927",o.lineWidth=1.5,o.strokeRect(l+20,n+20,a-40,c-40),o.fillStyle="#1b120b",o.fillRect(l+28,n+32,a-56,118),o.strokeStyle="#d4ad36",o.lineWidth=2,o.strokeRect(l+33,n+37,a-66,108),o.fillStyle="#e7c152",o.font='bold 46px "Songti SC", "STSong", Georgia, serif',o.textAlign="center",o.fillText("黑   店",720/2,n+94),o.fillStyle="#d5c19a",o.font='600 18px "PingFang SC", "Microsoft YaHei", sans-serif',o.fillText(`THE BLACK SHOP · 第 ${e.season} 季结业密账成绩单`,720/2,n+128),o.save(),o.translate(602,n+218),o.rotate(-.18),o.beginPath(),o.arc(0,0,52,0,Math.PI*2),o.fillStyle="rgba(156, 36, 27, 0.14)",o.fill(),o.strokeStyle="#9c241b",o.lineWidth=4,o.stroke(),o.beginPath(),o.arc(0,0,44,0,Math.PI*2),o.lineWidth=1.5,o.stroke(),o.fillStyle="#9c241b",o.font='900 44px "Songti SC", Georgia, serif',o.textAlign="center",o.textBaseline="middle",o.fillText(e.card.grade,0,2),o.restore(),o.textBaseline="alphabetic",o.textAlign="left",o.fillStyle="#7d5312",o.font='700 18px "PingFang SC", "Microsoft YaHei", sans-serif',o.fillText(`结局达成：${e.endingName}（${e.styleName}）`,l+44,n+194),o.fillStyle="#24160b",o.font='900 34px "Songti SC", "STSong", serif',o.fillText(`「${e.card.proprietorTitle}」`,l+36,n+244);const h=n+272;o.fillStyle="rgba(92, 62, 28, 0.11)",o.fillRect(l+42,h,a-84,86),o.fillStyle="#9c241b",o.fillRect(l+42,h,6,86),o.fillStyle="#332011",o.font='italic 600 20px "PingFang SC", "Microsoft YaHei", sans-serif',Dr(o,`“${e.card.roastLine}”`,a-116).slice(0,2).forEach(($,T)=>{o.fillText($,l+62,h+35+T*30)});const f=h+112,p=(a-104)/2,g=98;[{label:"送客进塔 / 坑死人数",val:`${e.card.sent} 送 / ${e.card.killed} 死`,sub:`阵亡回收率 ${e.card.killRatePct}%`,accent:"#9c241b"},{label:"终局手头金币",val:`${Math.round(e.cash)} G`,sub:`最终风评 ${Math.round(e.rep)} · 卖假 ${e.card.fakesSold} 次`,accent:"#8c5c0c"},{label:"单笔最高宰客",val:`${e.card.maxSingleDeal} G`,sub:"黄铜天平巅峰一刀",accent:"#24160b"},{label:"地下盘口战绩",val:`+${Math.round(e.betProfitTotal)} G`,sub:`单注最高派彩 ${e.card.maxSingleBetWin}G`,accent:"#8c5c0c"},{label:"怪物图鉴收录",val:`${e.codexTotal} / 30 条`,sub:`后屋设施 ${e.upTotal} 项`,accent:"#285d35"},{label:"商会密约线索",val:`${e.cluesCount} / 4 块`,sub:`逃跑 ${e.card.fled} 人 · 生还 ${e.card.survived} 人`,accent:"#45305c"}].forEach(($,T)=>{const _=T%2,L=Math.floor(T/2),P=l+42+_*(p+20),B=f+L*(g+16);o.fillStyle="rgba(255, 250, 236, 0.65)",o.fillRect(P,B,p,g),o.strokeStyle="rgba(94, 65, 32, 0.38)",o.lineWidth=1.5,o.strokeRect(P,B,p,g),o.fillStyle="#6b4f31",o.font='600 16px "PingFang SC", "Microsoft YaHei", sans-serif',o.fillText($.label,P+16,B+28),o.fillStyle=$.accent,o.font='900 28px "Songti SC", Georgia, serif',o.fillText($.val,P+16,B+63),o.fillStyle="#745b3e",o.font='500 14px "PingFang SC", "Microsoft YaHei", sans-serif',o.fillText($.sub,P+16,B+86)});const b=f+3*(g+16)+10;if(o.fillStyle="#26180f",o.fillRect(l+42,b,a-84,118),o.strokeStyle="#b58d33",o.lineWidth=2,o.strokeRect(l+46,b+4,a-92,110),o.fillStyle="#e7c152",o.font='700 18px "Songti SC", serif',o.fillText("☠ 本季头号索命凶器",l+64,b+36),e.card.mostLethalWeapon){const $=e.card.mostLethalWeapon;o.fillStyle="#fff1d4",o.font='900 26px "Songti SC", serif',o.fillText(`【${$.name}】 · 共克死 ${$.kills} 任主人`,l+64,b+72),o.fillStyle="#cbb792",o.font='500 16px "PingFang SC", "Microsoft YaHei", sans-serif',o.fillText(`亡魂名录：${$.victims.join("、")||"无名氏"}`,l+64,b+100)}else o.fillStyle="#d4c3a4",o.font='600 20px "PingFang SC", "Microsoft YaHei", sans-serif',o.fillText("本季尚未养出沾血精良凶器 —— 掌柜手下留情了！",l+64,b+76);const v=n+c-52;return o.strokeStyle="rgba(74, 48, 22, 0.35)",o.lineWidth=1.5,o.beginPath(),o.moveTo(l+42,v-30),o.lineTo(l+a-42,v-30),o.stroke(),o.fillStyle="#5c4124",o.font='600 17px "PingFang SC", "Microsoft YaHei", sans-serif',o.textAlign="left",o.fillText("「一间开在锁妖塔脚下的正经装备铺 · 概不退换」",l+44,v),o.fillStyle="#9c241b",o.fillRect(578,v-22,92,30),o.fillStyle="#fff3dd",o.font='800 16px "Songti SC", serif',o.textAlign="center",o.fillText("童叟无欺",624,v-1),i.toDataURL("image/png")}class Ar{constructor(t){E(this,"root");E(this,"meta");E(this,"state");E(this,"savedRunExists",!1);E(this,"morningStock",[]);E(this,"morningSelected",new Set);E(this,"servingIdx",null);E(this,"serveTab","goods");E(this,"pickedUid",null);E(this,"previewFakeLv",null);E(this,"pickedIntel",null);E(this,"fakeIntelToggle",!1);E(this,"sliderPrice",0);E(this,"intelTierIdx",1);E(this,"lastTickPrice",-1);E(this,"d1DraggedSlider",!1);E(this,"gmTapCount",0);E(this,"gmTapTimer",0);E(this,"stageSpecialBubble",null);E(this,"lastShownRep",50);E(this,"expedOut",null);E(this,"shareCardDataUrl",null);E(this,"expedCust",null);E(this,"expedStepShown",0);E(this,"expedTimer",null);E(this,"expedSpeed",1);E(this,"rentChoice","pay");E(this,"overlay",null);E(this,"overlayOrigin",{x:70,y:4});E(this,"overlayClosing",!1);E(this,"dayBookAnimPending",!1);E(this,"codexTab","weapon");E(this,"upgradeTab","all");E(this,"guestCardTargetIdx",null);E(this,"salvageCtx",null);E(this,"caughtInfo",null);E(this,"pendingBuyback",null);E(this,"epiphanyContent",null);E(this,"toastMsg","");E(this,"toastTimer",null);E(this,"skipTutorDraft",!1);E(this,"selectedStyle","classic");E(this,"selectedContracts",new Set);E(this,"betOptIdx",0);E(this,"betStake",30);E(this,"gollumDayLogs",[]);E(this,"prologueStep",0);E(this,"nudgeBook",!1);E(this,"nudgeLog",!1);this.root=t,this.meta=Xn();const s=Rs();this.savedRunExists=!!(s&&s.phase!=="boot"&&s.phase!=="end"),this.state=et(this.meta,!1),this.render()}withPreviewFake(t,s){if(t===null||this.previewFakeLv===null)return s();const i=this.state.inv[t];if(!i||i.fake===this.previewFakeLv)return s();const o=i.fake;i.fake=this.previewFakeLv;try{return s()}finally{i.fake=o}}flashRepDelta(t){const s=this.root.querySelector(".phone"),i=this.root.querySelector(".tb-rep");if(!s||!i)return;i.classList.remove("rep-pop-up","rep-pop-down"),i.offsetWidth,i.classList.add(t>0?"rep-pop-up":"rep-pop-down");const o=s.getBoundingClientRect(),r=i.getBoundingClientRect(),d=document.createElement("div");d.className=`rep-float ${t>0?"up":"down"}`,d.textContent=`风评 ${t>0?"+":"−"}${Math.abs(t)}`,d.style.left=`${Math.round(r.left-o.left+r.width/2)}px`,d.style.top=`${Math.round(r.bottom-o.top+4)}px`,s.appendChild(d),window.setTimeout(()=>d.remove(),1450)}showStampFlash(t="概不退换"){const s=this.root.querySelector(".phone");if(!s)return;const i=s.querySelector(".stamp-flash");i&&i.remove();const o=document.createElement("div");o.className="stamp-flash",o.innerHTML=`<div class="stamp-seal-inner">${x(t)}</div>`,s.appendChild(o),window.setTimeout(()=>o.remove(),760)}captureOrigin(t){const s=this.root.querySelector(".phone");if(!s||!t){this.overlayOrigin={x:72,y:5};return}const i=s.getBoundingClientRect(),o=t.getBoundingClientRect(),r=se(Math.round((o.left+o.width/2-i.left)/Math.max(1,i.width)*100),8,92),d=se(Math.round((o.top+o.height/2-i.top)/Math.max(1,i.height)*100),3,92);this.overlayOrigin={x:r,y:d}}closeOverlayAnimated(t){if(!this.overlay||this.overlayClosing){t==null||t();return}const s=this.root.querySelector(".overlay");if(!s){this.overlay=null,this.render(),t==null||t();return}this.overlayClosing=!0,M.page(),s.classList.add("closing"),window.setTimeout(()=>{this.overlayClosing=!1,this.overlay=null,this.render(),t==null||t()},230)}showToast(t){var o;this.toastMsg=t;const s=this.root.querySelector(".toast");s&&s.remove();const i=document.createElement("div");i.className="toast",i.textContent=t,(o=this.root.querySelector(".phone"))==null||o.appendChild(i),this.toastTimer&&window.clearTimeout(this.toastTimer),this.toastTimer=window.setTimeout(()=>{i.remove(),this.toastMsg=""},2e3)}triggerClimaxFX(t,s,i){const o=this.root.querySelector(".phone");if(!o)return;o.querySelectorAll(".climax-fx-layer").forEach(n=>n.remove()),t==="jackpot"?M.jackpot():t==="blood"?M.bloodAwaken():t==="busted"?M.busted():M.champFanfare(),o.classList.remove("shake-hit","shake-heavy"),o.offsetWidth,o.classList.add(t==="busted"||t==="blood"?"shake-heavy":"shake-hit"),window.setTimeout(()=>o.classList.remove("shake-hit","shake-heavy"),520);const r=t==="jackpot"?["🪙","✦","🪙","★","🪙"]:t==="blood"?["🩸","☠","✦","🩸","⚔"]:t==="busted"?["⚠","⚖","✕","⚠","⚖"]:["👑","✦","🏆","★","👑"],d=Array.from({length:14},(n,a)=>{const c=a/14*Math.PI*2+a%3*.14,u=70+a%4*32,h=Math.round(Math.cos(c)*u),m=Math.round(Math.sin(c)*u),f=(a%2===0?1:-1)*(40+a*18);return`<span class="climax-part" style="--dx:${h}px;--dy:${m}px;--rot:${f}deg">${r[a%r.length]}</span>`}).join(""),l=document.createElement("div");l.className=`climax-fx-layer ${t}`,l.innerHTML=`
      <div class="climax-burst">${d}</div>
      <div class="climax-stamp">
        <div class="climax-stamp-title">${x(s)}</div>
        <div class="climax-stamp-sub">${x(i)}</div>
      </div>
    `,o.appendChild(l),window.setTimeout(()=>l.remove(),1850)}fireExpedFinaleClimax(t){var s;t.champWin?this.triggerClimaxFX("champ","冠军斩穿十层！","深渊已破 · 掌柜名震全城"):t.weaponAwakened?this.triggerClimaxFX("blood",t.weaponAwakened.stage===2?"传世凶器觉醒！":"兵刃饮血觉醒！",`【${t.weaponAwakened.name}】已克死 ${t.weaponAwakened.kills} 任主人`):(s=t.betResult)!=null&&s.won&&t.betResult.payout>=150?this.triggerClimaxFX("jackpot",`盘口大胜 +${t.betResult.payout}G！`,"暗窗筹码哗啦啦倒进腰包"):t.alive?M.page():M.coin()}persist(){this.state.phase!=="boot"&&this.state.phase!=="end"&&Jn(this.state)}currentCustomer(){return this.servingIdx!==null?this.state.customers[this.servingIdx]??null:null}getTutStep(){var s,i,o,r,d,l,n;const t=this.state;if(t.skipTutor||t.phase==="boot"||t.phase==="prologue"||t.phase==="end")return null;if(t.day===1){if(t.phase==="morning")return this.morningSelected.has("w3")?"d1_open_shop":"d1_pick_sword";if(t.phase==="counter"&&this.servingIdx===null&&!((s=t.customers[0])!=null&&s.done))return"d1_pick_cust";if(t.phase==="counter"&&this.servingIdx===0&&!((i=t.customers[0])!=null&&i.done))return t.customers[0].bought.length?"d1_send":this.pickedUid===null?"d1_pick_item":this.d1DraggedSlider?"d1_deal":"d1_slide"}if(t.day===2){if(t.phase==="morning"&&this.morningStock.some(a=>a.id==="w6"))return this.morningSelected.has("w6")?"d2_open_shop":"d2_pick_hammer";if(t.phase==="counter"&&this.servingIdx===null&&!((o=t.customers[0])!=null&&o.done))return"d2_pick_cust";if(t.phase==="counter"&&this.servingIdx===0&&this.serveTab==="goods"&&!((r=t.customers[0])!=null&&r.intel)&&!((d=t.customers[0])!=null&&d.done))return"d2_tab_intel"}if(t.day===3){if(t.phase==="counter"&&this.servingIdx===null&&!((l=t.customers[0])!=null&&l.done))return"d3_pick_cust";if(t.phase==="counter"&&this.servingIdx===0&&this.pickedUid!==null&&(this.previewFakeLv??0)===0&&!((n=t.customers[0])!=null&&n.bought.length))return"d3_pick_fake"}if(t.day===4){if(!F(t,"B0")&&t.cash>=160&&(t.phase==="morning"||t.phase==="counter"))return this.overlay==="upgrade"?"d4_buy_b0":"d4_open_up";if(F(t,"B0")&&t.phase==="counter"&&this.servingIdx!==null){const a=this.currentCustomer();if(a&&Je(a)&&!t.activeBet&&!t.tutDone.d4BetGuided)return"d4_pick_bet"}}return null}getGuideHint(){var i;const t=this.state;if(t.phase==="boot"||t.phase==="prologue"||t.phase==="end")return null;const s=this.getTutStep();return s==="d1_pick_sword"?"教学 1/6：先点高亮的【铁剑】加入必进清单。":s==="d1_open_shop"?"教学 2/6：【铁剑】已锁定！可自由再多挑 1 件进货，或直接点底部【买下并开门迎客】！":s==="d1_pick_cust"?"教学 3/6：点击高亮的第一位【贪婪剑士】招待他。":s==="d1_pick_item"?"教学 4/6：点击货架高亮的【铁剑】，展开黄铜天平议价台。":s==="d1_slide"?"教学 5/6：左右拖动高亮的【黄铜天平滑块】，盯着上方客人表情试探他能接受的最高价！":s==="d1_deal"?"教学 5/6：看到客人脸色随报价变化了吧？选好价格点高亮的【盖章成交】！":s==="d1_send"?"教学 6/6：点底部高亮的【送客进塔 ›】，看他进塔后会发生什么！":s==="d2_pick_hammer"?"第 2 天教学：先点高亮的【战锤】（钝器克石像鬼）加入进货单。":s==="d2_open_shop"?"【战锤】已锁定！可自由再选其他货品，或点底部【买下并开门迎客】体验卖情报！":s==="d2_pick_cust"?"点击第一位【谨慎游侠】，体验卖怪物情报。":s==="d2_tab_intel"?"点击高亮的【卖情报】页签 —— 消息零成本，真假由你定！":s==="d3_pick_cust"?"第 3 天教学：点击第一位【贪婪法师】（不验货），体验贴假标暴利！":s==="d3_pick_fake"?"点击高亮的【做旧】贴假标 —— 看账面飙升后直接盖章成交！":s==="d4_open_up"?"第 4 天赌坊教学：先点顶栏高亮的【屋】进后屋建赌坊，今天每位客都能押注！":s==="d4_buy_b0"?"点击高亮的【后门暗窗 160G】动工，立刻开启地下生死盘口！":s==="d4_pick_bet"?"暗窗已开！点底部高亮的【押一注】，顺手赌他死在哪层再送进塔！":!t.skipTutor&&t.day===1&&t.phase==="counter"&&this.servingIdx===null&&((i=t.customers[0])!=null&&i.done)?oe(t).some(r=>r.origin==="recovered")&&t.customers.some(r=>!r.done)?"看见那把【沾灰回收】的铁剑了吗？再卖给下一位客人，一把剑赚两份钱！":"头一单开张漂亮！可继续卖货，或点「打烊结算」进入第 2 天。":!t.skipTutor&&t.day===5&&!t.tutDone.gollumOpened&&t.phase==="counter"&&this.servingIdx===null?"第 5 天解锁【咕噜窝】！点下方去给灰爪与金牙派工、买件顺手装备吧。":!t.skipTutor&&t.day===6&&t.dailyEncounter&&!t.dailyEncounter.resolved&&t.phase==="counter"&&this.servingIdx===null?"第 6 天起：塔下奇遇微剧场开张！精良(蓝)以上武器克死主人还会觉醒【凶器】！":null}render(){var m,f;const t=this.state,s=t.phase==="boot"||t.phase==="prologue",i=this.getGuideHint(),o=this.getTutStep(),r=t.day>=2||t.skipTutor,d=!!((m=t.underworld)!=null&&m.unlocked),l=(((f=t.underworld)==null?void 0:f.orders)??[]).filter(p=>!p.resolved).length,n=s?"":`
        <header class="topbar">
          <div class="tb-l">
            <span class="tb-day" id="tbDayBtn" title="连续点击 5 次唤出 GM 调试后台">第<b>${t.day}</b>天</span>
            <div class="tb-stats">
              <span class="tb-gold">${Math.round(t.cash)}G</span>
              <span class="tb-rep" data-open-overlay="rep" style="color:${t.rep<20?"var(--red)":t.rep<30?"var(--gold)":"var(--ink)"}">誉<b>${Math.round(t.rep)}</b></span>
            </div>
          </div>
          <div class="tb-actions">
            ${d?`<button class="tb-btn tb-charm-uw ${l>0?"pulse":""}" data-open-overlay="underworld" title="鬼舌 · 塔底怪物暗市">
                     <span style="font-size:13px;line-height:1">👁</span><span>鬼</span>${l>0?`<em class="tb-cnt uw-cnt">${l}</em>`:""}
                   </button>`:""}
            ${r?`<button class="tb-btn tb-charm-up ${o==="d4_open_up"?"tut-spotlight pulse":""}" data-open-overlay="upgrade" title="后屋动工（随时可建）">
                     ${dt("upgrade")}<span>屋</span>
                   </button>`:""}
            <button class="tb-btn tb-charm-ledger ${this.nudgeLog?"nudge-glow":""}" data-open-overlay="journal" title="经营账本">
              ${dt("ledger")}<span>账</span><em class="tb-cnt">${t.journal.filter(p=>p.d===t.day).length}</em>
            </button>
            <button class="tb-btn tb-charm-codex ${this.nudgeBook?"nudge-glow":""}" data-open-overlay="codex" title="黑店图鉴">
              ${dt("codex")}<span>册</span><em class="tb-cnt">${Me(t)}</em>
            </button>
            <button class="tb-btn tb-charm-rules" data-open-overlay="rules" title="掌柜店规">${dt("rules")}</button>
            <button class="tb-btn tb-charm-sound ${M.muted?"muted":""}" data-toggle-mute title="音效开关">${dt(M.muted?"muted":"sound")}</button>
          </div>
        </header>
        <div class="season-bar">
          <span>赛季</span>
          <div class="sb-cells">
            ${Ds.map((p,g)=>{const k=t.day>p,b=!k&&(g===0||t.day>Ds[g-1]);return`<div class="sb-cell ${k?"done":""} ${b?"cur":""} ${g===5?"final":""}"></div>`}).join("")}
          </div>
          <span>${t.day} / 30</span>
          ${(()=>{const p=lt(t.day);return p==="gold_rush"?'<span class="badge q5" style="margin-left:3px">🔥淘金景气</span>':p==="crackdown"?'<span class="badge fake" style="margin-left:3px">⚖严打紧缩</span>':p==="reckoning"?'<span class="badge blood1" style="margin-left:3px">🩸清算狂热</span>':""})()}
        </div>
        ${i?`<div class="guide-strip">
                 <span class="guide-tag">${o?"步骤指引":"掌柜便签"}</span>
                 <span id="guideHintText" style="flex:1;min-width:0">${i}</span>
                 ${t.skipTutor?"":'<button class="guide-skip" data-action="skipAllTutor">跳过</button>'}
               </div>`:""}
      `,a=t.phase==="counter"||t.phase==="morning"||t.phase==="exped";let c="";t.phase==="boot"?c=this.renderBoot():t.phase==="prologue"?c=this.renderPrologue():t.phase==="morning"?c=this.renderMorning():t.phase==="counter"&&this.servingIdx!==null?c=this.renderServe():t.phase==="counter"?c=this.renderCounter():t.phase==="exped"?c=this.renderExped():t.phase==="dayEnd"?c=this.renderDayEnd():t.phase==="rent"?c=this.renderRent():t.phase==="end"&&(c=this.renderEnding());const u=this.renderOverlay();this.root.innerHTML=`
      <div class="stage">
        <div class="phone" style="--bg-wood-url:url('${le.bgWoodDesk}');--bg-parchment-url:url('${le.bgParchment}')">
          ${n}
          ${a?`<div class="pov-layout" id="mainScreen">${c}</div>`:`<main class="screen ${t.phase==="boot"?"boot-screen":""}" id="mainScreen">${c}</main>`}
          ${u?`<div class="overlay" style="--origin-x:${this.overlayOrigin.x}%;--origin-y:${this.overlayOrigin.y}%">${u}</div>`:""}
        </div>
      </div>
    `,this.dayBookAnimPending=!1,M.setMood(t.phase==="rent"||t.phase==="exped"?"tense":"shop"),this.bindEvents();const h=Math.round(t.rep);if(!s&&h!==this.lastShownRep){const p=h-this.lastShownRep;this.lastShownRep=h,Math.abs(p)>0&&Math.abs(p)<=30&&this.flashRepDelta(p)}else s&&(this.lastShownRep=h)}renderPrologue(){const t=[{tag:"序 幕 · 一",img:le.prologueTower,title:"锁妖塔现世，满城尽是发财梦",body:"荒原尽头一夜之间矗起一座直插云霄的锁妖高塔。商会把怪物悬赏令贴满了十字路口的公告牌——斩一层妖物赏金管饱半年，杀穿顶层更是封爵发财。<br><br>消息一出，四面八方的赏金猎人、落魄剑士、游侠与学徒扛着生锈铁片蜂拥而至，人人都觉着自己就是下一个屠龙大侠。",btn:"继续 ›"},{tag:"序 幕 · 二",img:le.prologueGollums,title:"淘金热里，最稳的生意是卖铲子",body:"你没那进塔送命的莽劲，倒是在塔门正对面盘下了这间歪脖子装备铺——趁着这波赏金大潮，高低得先发一笔横财。<br><br>铺子里还养着两只你从后巷捡回来的<b>小咕噜</b>。平时它们乖乖帮你擦头盔、扫灰尘、咬金币验成色——就是有个怪癖：<b>天一擦黑就爱钻进塔底乱翻，别人落下的破烂总被它们悄悄拖回后门。</b>",btn:"继续 ›"},{tag:"序 幕 · 三",img:le.shopStage,title:"离收租还有五天，开门大吉！",body:'窗外已排起长队，每个人的钱袋都叮当作响。商会收租官五天后就会敲门，能不能在这黄金时代赚个盆满钵满，全看今天头一单。<br><br>你点亮柜台油灯，擦净黄铜天平，挂起木招牌清了清嗓子：<br><b class="gold">「欢迎各位大侠！货真价实、童叟无欺——顺带一提，出门概不退换。」</b>',btn:"点灯 · 开张大吉"}],s=t[this.prologueStep]??t[0];return`
      <div class="prologue-wrap">
        <div class="parchment-panel">
          <div class="rb-top" style="margin-bottom:8px">
            <span class="wax-badge">${s.tag}</span>
            <button class="btn btn-ink-ghost btn-sm" style="width:auto;padding:4px 10px;font-size:11px" data-action="skipPrologue">跳过序幕</button>
          </div>
          <div class="woodcut-frame">
            <img class="prologue-art" src="${s.img}" alt="${s.title}" />
          </div>
          <div class="pg-title ink-title" style="text-align:left;letter-spacing:1.5px;font-size:18px;margin:10px 0 8px">${s.title}</div>
          <div class="prologue-copy">${s.body}</div>
        </div>
        <button class="btn btn-stamp" data-action="nextPrologue">${s.btn}</button>
      </div>
    `}renderBoot(){const t=He.find(o=>o.id===this.selectedStyle)??He[0],s=He.map((o,r)=>{var n;const d=!!((n=this.meta.unlockedStyles)!=null&&n[o.id]),l=this.selectedStyle===o.id;return`
        <div class="style-card ${l?"on":""} ${d?"":"locked"} tilt-${r%4}" data-pick-style="${o.id}">
          <span class="style-pin"></span>
          ${ur(o.id)}
          <div class="style-card-body">
            <div class="style-card-name">${o.name}${d?"":' <span class="style-lock-ic">🔒</span>'}</div>
            <div class="style-card-sub">${d?o.tag:o.unlockHint}</div>
          </div>
          ${l?'<span class="style-stamp">定</span>':""}
        </div>`}).join(""),i=po.map((o,r)=>{const d=this.selectedContracts.has(o.id);return`
        <div class="contract-slip ${d?"on":""} ct-${r}" data-toggle-contract="${o.id}">
          <div class="ct-head"><b>${o.name}</b><span class="ct-pct">+${o.bonusPct}%</span></div>
          <div class="ct-desc">${o.desc}</div>
          ${d?'<span class="ct-seal">契</span>':""}
        </div>`}).join("");return`
      <div class="boot-wrap">
        <div class="boot-backdrop" style="background-image:url('${le.prologueTower}')"></div>
        <div class="boot-inner">
          <div class="game-logo-hang">
            ${hr()}
          </div>
          <p class="boot-quote">「货真价实，童叟无欺 —— 出门概不退换。」</p>
          ${this.savedRunExists?`<button class="btn btn-stamp" style="margin-bottom:8px" data-action="continueRun">继续上次营业</button>
                 <button class="btn btn-gold-outline" data-action="startNew">重新开一季</button>`:'<button class="btn btn-stamp" data-action="startNew">推 门 营 业</button>'}
          <div class="btn-row" style="width:100%">
            <button class="btn btn-wood btn-sm" data-open-overlay="legacy">祖传账房（${this.meta.legacyPoints} 点）</button>
            <button class="btn btn-wood btn-sm" data-open-overlay="rules">掌柜店规</button>
            <button class="btn btn-wood btn-sm" style="flex:0.55" data-open-overlay="gm" title="测试专用 GM 后台">⚙ GM</button>
          </div>
          <div class="boot-board">
            <div class="boot-board-ribbon"><span>择 一 路 掌 柜 门 道</span></div>
            <div class="style-deck">${s}</div>
            <div class="style-brief">
              <b>✦ ${t.name}：</b>${x(t.pros)}
              ${t.cons!=="无额外初始特权。"?`<span class="red">（${x(t.cons)}）</span>`:""}
            </div>
            ${this.meta.totalSeasons>=1||this.skipTutorDraft?`<div class="boot-board-ribbon" style="margin-top:10px"><span>黑 市 血 契 · 叠 加 传 承</span></div>
                   <div class="contract-deck">${i}</div>`:""}
          </div>
          <label class="boot-opts">
            <input type="checkbox" id="chkSkipTutor" ${this.skipTutorDraft?"checked":""} />
            老掌柜模式（跳过前 3 日引导，直接开放全部血契）
          </label>
          <div class="boot-foot">第 ${this.meta.seasonNum} 季 · 结局 ${Object.keys(this.meta.endings).length}/8 · 密约 ${Object.keys(this.meta.secretClues??{}).length}/4 · v4.0</div>
        </div>
      </div>
    `}renderMorning(){const t=this.state,s=gs(t);let i=0;for(const L of this.morningSelected){const P=D[L];P&&(i+=hs(t,P))}const o=t.actBanner?`<div class="event-banner act-banner">
           <div class="event-title">🔥 ${x(t.actBanner.title)}</div>
           <div>${x(t.actBanner.desc)}</div>
         </div>`:"",r=t.betAuditPending?`<div class="event-banner" style="border-color:var(--red)">
           <div class="event-title">⚠ 地下庄家登门查假赛！</div>
           <div>盘口怀疑度已爆表！庄家带人敲开后门暗窗，不平息风波无法继续押注。</div>
           <div class="btn-row">
             <button class="btn btn-stamp btn-sm" data-bet-audit="bribe">塞 ${t.gollum.gear.g_smoke?90:180}G 封口继续开盘</button>
             <button class="btn btn-ghost btn-sm" data-bet-audit="pause">关暗窗避风头 2 天</button>
           </div>
         </div>`:"",d=t.gollum.scoutNote?`<div class="scout-strip">🐾 ${x(t.gollum.scoutNote)}</div>`:"",l=t.morningEvent,n=l?`<div class="event-banner ${l.kind==="stomachache"?"warn-banner":""}">
           <div class="event-title">货郎今日异动 · ${x(l.title)}</div>
           <div>${x(l.desc)}</div>
           ${l.kind==="mystery_sack"&&!l.sackBought?`<div class="btn-row"><button class="btn btn-stamp btn-sm" data-action="buyMysterySack" ${t.cash<55?"disabled":""}>掏 55G 摸盲盒麻袋！</button></div>`:""}
           ${l.kind==="price_hike"&&!l.haggleDone?'<div class="btn-row"><button class="btn btn-gold-outline btn-sm" data-action="haggleMerchant">跟货郎砍一刀（60% 打 8 折 / 40% 收走 1 件）</button></div>':""}
         </div>`:"",a=t.dayEvent,c=a?`
        <div class="event-banner">
          <div class="event-title">塔下风声 · ${x(a.title)}</div>
          <div>${a.desc}</div>
          ${a.resolved?"":`<div class="btn-row">
                   <button class="btn btn-main btn-sm" data-event-act="accept">${a.kind==="guild_inspect"?"塞 120G 封口":a.kind==="mystery_box"?"花 85G 买下铁箱":"花 70G 请诗人"}</button>
                   <button class="btn btn-ghost btn-sm" data-event-act="decline">${a.kind==="guild_inspect"?"硬扛（−6 风评）":"算了"}</button>
                 </div>`}
        </div>`:"",u=oe(t).length,h=Ut(t),m=Math.max(0,h-u),f=Math.min(s.buy,m),p=this.getTutStep(),g=p==="d1_pick_sword"?"w3":p==="d2_pick_hammer"?"w6":null,k=p==="d1_open_shop"||p==="d2_open_shop",b=p==="d4_open_up",v=this.morningStock.length===0?'<div class="card" style="text-align:center;padding:22px 12px;color:var(--mut)">货郎今天拉肚子歇业，后门空空如也。<br><span class="dim-note">盘活手头存货、贴假标或卖情报撑过今天吧！</span></div>':this.morningStock.map(L=>{var ce;const P=hs(t,L),B=this.morningSelected.has(L.id),Q=!B&&this.morningSelected.size>=f,S=!B&&i+P>t.cash,j=!t.skipTutor&&(t.day===1&&L.id==="w3"&&B||t.day===2&&L.id==="w6"&&B),w=b||g!==null&&L.id!==g,C=g===L.id&&!B,G=Q||S||w,W=(ce=t.stockConds)==null?void 0:ce[L.id],q=t.reservedStockId===L.id,z=L.kind==="item"?L.dur:W==="flawed"?Math.max(1,L.dur-1):W==="fine"?L.dur+1:L.dur,I=!t.skipTutor&&(t.day===1&&L.id==="w3"||t.day===2&&L.id==="w6"||t.day===3&&L.id==="w1"),Y=L.kind==="weapon"?`攻 ${L.atk} · ${L.cls.join("/")}${L.el!=="无"?` · ${L.el}`:""} · 耐久 ${z}`:L.kind==="armor"?`防 ${L.def} · 耐久 ${z}`:L.desc;return`
                <div class="item-row ${B?"on":""} ${G?"dis":""} ${C?"tut-spotlight pulse":w?"tut-dim":""}" data-pick-stock="${L.id}">
                  <div class="ic-box q${L.q}">${Be(L,0)}</div>
                  <div class="item-mid">
                    <div class="item-name">
                      <span class="badge q${L.q}">${ts[L.q]}</span>
                      ${x(L.name)}
                      ${C?'<span class="badge rec">👆 点此选中</span>':j?'<span class="badge q5">🔒 教学必带</span>':I?`<span class="badge rec">${t.day===3?"造假用":"推荐先买"}</span>`:""}
                      ${L.blackMarket?'<span class="badge fake">黑市</span>':""}
                      ${W==="flawed"?'<span class="badge q1">微瑕7折</span>':""}
                      ${W==="fine"?'<span class="badge q5">顺手+1耐</span>':""}
                      ${q?'<span class="badge q3">明日留货</span>':""}
                    </div>
                    <div class="item-meta">${x(Y)}</div>
                  </div>
                  <div class="item-price" style="display:flex;flex-direction:column;align-items:flex-end;gap:3px">
                    <div>${P}G${P!==L.cost?`<span class="dim-note" style="text-decoration:line-through;margin-left:3px;font-size:10px">${L.cost}G</span>`:""}</div>
                    ${t.day>=4&&!B&&!w?`<button class="reserve-mini ${q?"on":""}" data-reserve-stock="${L.id}" title="付10G留到明天货架">${q?"已留":"留10G"}</button>`:""}
                  </div>
                </div>`}).join(""),$=this.morningSelected.size===0?u>0?"不进货，直接开门":"空架开门迎客":`买下 ${this.morningSelected.size} 件（−${i}G），开门迎客`,T=u>=h?`<div class="event-banner warn-banner">
             <div class="event-title">📦 货架已摆满（${u} / ${h} 格）</div>
             <div>建【雇个伙计】或【后门当铺】可扩货架，或先挑不需要的滞销货腾格（无风评惩罚）：</div>
             <div class="btn-row">
               <button class="btn btn-stamp btn-sm" data-open-overlay="shelfManager">📦 自选单件清仓</button>
               <button class="btn btn-gold-outline btn-sm" data-action="pawnCheapest">一键清最便宜 1 件</button>
             </div>
           </div>`:"",_=g!==null||b;return`
      <div class="dock-scroll">
        <div class="pg-title">清 晨 · 进 货</div>
        <div class="pg-sub" style="display:flex;align-items:center;justify-content:center;gap:8px;flex-wrap:wrap">
          <span>货架 <b>${u}/${h}</b> 格 · 本日最多再进 ${f} 件（档位上限 ${s.buy}）</span>
          ${u>0&&!b&&g===null?'<button class="shelf-mgr-mini" data-open-overlay="shelfManager">📦 管货/自选清仓</button>':""}
        </div>
        ${o}
        ${r}
        ${d}
        ${T}
        ${n}
        ${c}
        ${v}
      </div>
      <div class="sticky-foot dock-foot">
        <div class="dim-note" style="text-align:center;margin-bottom:6px">
          已选 <b>${this.morningSelected.size} / ${f}</b> · 合计 <b class="gold">${i}G</b> · 购后余 <b>${Math.round(t.cash-i)}G</b>
        </div>
        <button class="btn btn-main ${k?"tut-spotlight pulse":_?"tut-dim":""}" data-action="finishMorning" ${_?"disabled":""}>${$}</button>
      </div>
    `}renderCounter(){var B,Q;const t=this.state,s=io(t),i=Wt(t.rep),o=st[i+1],r=Ht(t),d=t.customers.filter(S=>!S.done).length,l=!t.skipTutor&&t.day<=3&&t.customers[0]&&!t.customers[0].done,n=t.rep<30,a=Oe(t),c=rs(t);let u="";if(t.activeStoryBeat){const S=t.activeStoryBeat;S.resolved?S.resultText&&(u=`<div class="story-done-strip">✦ <b>${x(S.npcName)} · 第 ${S.act} 幕</b>：${x(S.resultText)}</div>`):u=`
          <div class="story-pending-bar" data-open-overlay="storyBeat">
            ${Bo(S.npcId,34)}
            <div style="flex:1;min-width:0">
              <div class="story-pending-title">✦ 塔下人物志 · ${x(S.npcName)}（第 ${S.act}/4 幕）</div>
              <div class="story-pending-sub">${x(S.chapterTitle)}</div>
            </div>
            <span class="story-pending-cta">开演 ›</span>
          </div>`}let h="";if(t.pressureEvent){const S=t.pressureEvent;S.resolved?S.resultText&&(h=`<div class="story-done-strip" style="border-left-color:var(--red)">⚖ <b>${x(S.title)}</b>：${x(S.resultText)}</div>`):h=`
          <div class="pressure-pending-bar" data-open-overlay="pressure">
            <span style="font-size:22px">${S.kind==="royal_levy"?"👑":S.kind==="tax_audit"?"⚖":"🐍"}</span>
            <div style="flex:1;min-width:0">
              <div class="pressure-pending-title">${x(S.title)}</div>
              <div class="pressure-pending-sub">${x(S.speaker)} 拍着天平催缴 ${S.cashAsk}G</div>
            </div>
            <span class="pressure-pending-cta">应对 ›</span>
          </div>`}let m="";if((B=t.underworld)!=null&&B.unlocked){const S=t.underworld.orders.filter(j=>!j.resolved).length;S>0&&(m=`
          <div class="uw-pending-bar" data-open-overlay="underworld">
            ${Cs(32)}
            <div style="flex:1;min-width:0">
              <div class="uw-pending-title">👁 鬼舌从塔底暗洞钻出 · 递来 ${S} 张怪物密单！</div>
              <div class="uw-pending-sub">人鬼两头通吃：卖克星、兜售死穴或买通怪物打假赛</div>
            </div>
            <span class="uw-pending-cta">看密单 ›</span>
          </div>`)}let f="";if(t.dailyEncounter){const S=t.dailyEncounter;S.resolved?S.resultText&&(f=`<div class="enc-done-strip">${S.polarity==="pos"?"✦":"☠"} <b>${x(S.title)}</b>：${x(S.resultText)}</div>`):f=`
          <div class="enc-pending-bar ${S.polarity}" data-open-overlay="encounter">
            ${tt(S.cls,S.trait,30)}
            <div style="flex:1;min-width:0">
              <div class="enc-pending-title">${S.polarity==="pos"?"✦ 门前奇闻":"☠ 暗巷风波"} · ${x(S.title)}</div>
              <div class="dim-note" style="font-size:10.5px">${x(S.speaker)} 正在柜台边等你拍板</div>
            </div>
            <span class="enc-pending-cta">处理 ›</span>
          </div>`}let p="";if(t.dailyFlavor){const S=t.dailyFlavor,j=S.fx==="cat_coin"&&!S.claimed;p=`
        <div class="street-flavor-strip ${j?"clickable":""}" data-open-overlay="flavorDetail" title="点击查看完整市井闲闻">
          <span class="sf-ic">${S.icon}</span>
          <div class="sf-body">
            <b>${x(S.title)}</b>
            <span>${x(S.fxHint&&!j?S.fxHint:S.desc)}</span>
          </div>
          ${j?'<button class="sf-cta" data-action="claimFlavor">撸猫 +8G</button>':'<span class="sf-more">全文 ›</span>'}
        </div>`}const g=t.gollumAntic&&!t.gollumAntic.claimed?`<button class="gollum-antic-pill" data-action="claimAntic" title="点一下看看小咕噜在搞什么鬼">
             ${fs(t.gollumAntic.who,22)}
             <span>${x(t.gollumAntic.badge)}</span>
           </button>`:"",k=this.getTutStep(),b=k==="d4_open_up",v=k==="d1_pick_cust"||k==="d2_pick_cust"||k==="d3_pick_cust",$=t.customers.map((S,j)=>{const w=ve(t,S),C=J[S.trait],G=ct(t,S),W=b||(l||v)&&j>0,q=!b&&(l||v)&&j===0;let z=q?'<span class="gold">👆 先招待 ›</span>':'<span class="gold">款待 ›</span>';return S.done&&(S.result==="dead"?z=`<span class="red">死 ${S.deadFloor} 层</span>`:S.result==="refused"?z='<span class="dim-note">已婉拒</span>':S.result==="fled"?z='<span class="gold">逃回</span>':z='<span class="grn">活着回来</span>'),`
          <div class="cust-row ${S.done?"done":""} ${W?"dim tut-dim":""} ${q?"highlight tut-spotlight pulse":""}" data-open-cust="${j}">
            ${tt(S.cls,S.trait,40)}
            <div class="cust-mid">
              <div class="cust-name">
                <span>${x(G)}</span>
                <span class="dim-note" style="font-weight:400">${S.cls}</span>
                <span class="trait-pill" style="background:${C.bgHex};border:1px solid ${C.edgeHex}">${S.trait}</span>
                ${S.returning?'<span class="badge q5">穿着旧货</span>':""}
                ${S.champ?'<span class="badge fake">封存冠军</span>':""}
                ${S.vip?'<span class="badge q3">老主顾</span>':""}
                ${S.darkBuyer?'<span class="badge dark-pill">黑道金主</span>':""}
                ${S.auditorFlagged?'<span class="badge fake">⚠ 暗访便衣</span>':""}
                ${S.avengingFor?'<span class="badge fake">来报仇</span>':""}
                ${S.loanDeal?'<span class="badge q5">赊账进塔</span>':""}
                ${S.waryLead?'<span class="badge fake">带戒心</span>':""}
                ${S.customOrder&&!S.customOrder.fulfilled?`<span class="badge custom-order-pill">${Ct(13)} 定制 ${S.customOrder.priceMul}×</span>`:""}
              </div>
              <div class="cust-meta">钱袋 <b class="gold">${S.purse-S.spent}G</b>${w&&w.streak>0?` · 连胜 ${w.streak}/5`:""}${S.customOrder&&!S.customOrder.fulfilled?` · <span class="custom-order-teaser">📜 ${x(S.customOrder.tag)} (+${S.customOrder.bonusGold}G赏)</span>`:w?` · <span class="cust-imp-inline">“${x(w.impression)}”</span>`:""}</div>
            </div>
            <div style="font-size:12px;flex:0 0 auto">${z}</div>
          </div>`}).join(""),T=oe(t),_=T.length?T.map(S=>{var w;const j=S.bloodStage===2?"(凶器)":S.bloodStage===1?"(沾血)":S.origin==="recovered"?"(回收)":"";return`${((w=D[S.id])==null?void 0:w.name)??"?"}${j}×${S.dur}`}).join("　"):'<span class="red">货架已空</span>';!t.skipTutor&&t.day===4&&F(t,"B0");const L=!t.skipTutor&&t.day===5&&!t.tutDone.gollumOpened,P=this.renderShopTrophyRack(!1);return`
      <div class="pov-stage stage-counter" style="background-image:url('${le.shopStage}')">
        <div class="wall-plaque ${n?"rotten":""}" data-open-overlay="rep">
          <div class="wall-plaque-tag">${a?"☠ 黑道招牌 · 恶名特权":n?"🍅 泼了烂菜 · 风评":"柜台招牌 · 风评"}</div>
          <div class="wall-plaque-val" style="color:${s.color}">${s.name} · ${Math.round(t.rep)}${r<100?`/${r}`:""}</div>
          <div class="dim-note" style="font-size:9.5px">${a?"黑道买手+恐吓已开启":o?`再掉 ${Math.max(1,Math.ceil(t.rep-o.min))} 点降档`:"已跌到底"}</div>
        </div>
        ${P}
        <div class="stage-rent-pill">
          <div>第 ${c.day} 天收租</div>
          <b class="gold">${c.due}G</b>
        </div>
        ${g}
        <div class="stage-nameplate stage-wait-pill">
          ${d>0?`门外候着 <b class="gold">${d}</b> 位待宰客人`:"今日客人都已打发完毕"}
        </div>
      </div>

      <div class="pov-desk">
        ${p}
        ${u}
        ${h}
        ${m}
        ${f}
        ${(Q=t.darkBounty)!=null&&Q.active&&!t.darkBounty.done?'<div class="scout-strip">☠ 暗花生效中：今日只要有客人死在第 2 层及以上，立刻结算 +220G！</div>':""}
        ${$}
        <div class="dim-note" style="text-align:center;margin:8px 0">架上货品：${_}</div>
        <div class="btn-row">
          <button class="btn btn-gold-outline btn-sm ${this.nudgeBook?"pulse":""} ${b||v?"tut-dim":""}" data-open-overlay="codex">图鉴 (${Me(t)})</button>
          <button class="btn ${b?"btn-stamp tut-spotlight pulse":"btn-gold-outline"} btn-sm ${v?"tut-dim":""}" data-open-overlay="upgrade">${b?"👆 先建后门暗窗":`后屋 (${pt(t)}/${gt.length})`}</button>
          ${jt(t)?`<button class="btn btn-gold-outline btn-sm ${L?"pulse":""} ${b||v?"tut-dim":""}" data-open-overlay="gollum">咕噜窝</button>`:""}
        </div>
        <button class="btn ${d===0?"btn-main":"btn-ghost"} ${b||v?"tut-dim":""}" style="margin-top:8px" data-action="askCloseDay">
          ${d>0?`打烊结算（尚余 ${d} 位）`:"打 烊 结 算"}
        </button>
      </div>
    `}renderShopTrophyRack(t){const s=this.state,i=zt(this.meta),o=oe(s).some(l=>(l.bloodStage??0)>=2);if(s.enshrined.length===0&&!o&&!F(s,"D3"))return"";const r=s.enshrined.slice(0,i).map(l=>{const n=D[l.id];return`<div class="tw-slot lit" title="${x(l.name)}（克死 ${l.kills} 人）">
          ${n?Be(n,0):""}
          <em>☠${l.kills}</em>
        </div>`}).join(""),d=o&&s.enshrined.length<i?'<div class="tw-slot ready pulse" title="点击把架上4杀传世凶器挂上墙！"><b>+挂墙</b></div>':s.enshrined.length===0?'<div class="tw-slot empty"><span>展壁</span></div>':"";return`
      <div class="trophy-wall-rack ${t?"on-serve":"on-counter"}" data-open-overlay="trophyWall" title="镇店凶器展壁：点击查看实时光环与亡魂履历">
        ${r}${d}
      </div>`}renderServe(){const t=this.state,s=this.currentCustomer();if(!s)return"";const i=ve(t,s),o=J[s.trait],r=s.purse-s.spent,d=[...s.bought];this.serveTab==="goods"&&this.pickedUid!==null&&(s.bought=[...d,this.pickedUid]);const{A:l,D:n,BA:a,BD:c}=this.withPreviewFake(this.pickedUid,()=>({A:us(t,s),D:Ss(t,s),BA:Bt(t,s),BD:bt(t,s)}));s.bought=d;const u=ut(t.day,l,n),h=ut(t.day,a,c),m=this.pickedUid!==null?this.previewFakeLv??ee(t,this.pickedUid):0,f=d.some(I=>ee(t,I)>0)||m>0,p=Ti[s.trait]??[],g=_i[s.trait]??[];let k=p.length>0&&(t.day+s.oid)%2===0?p[(t.day+s.oid)%p.length]:`「${i?i.impression:o.temperLine}」`;if(t.enshrined.length>0&&g.length>0&&(t.day+s.oid)%2===1){const I=t.enshrined[(t.day+s.oid)%t.enshrined.length];k=g[(t.day+s.oid)%g.length].replace(/\{weapon\}/g,I.name)}s.customOrder&&!s.customOrder.fulfilled&&(k=s.customOrder.quote);let b="nod",v=this.stageSpecialBubble??k;if(this.serveTab==="goods"&&this.pickedUid!==null){const I=this.withPreviewFake(this.pickedUid,()=>ye(t,s,this.pickedUid));if(I){const Y=se(this.sliderPrice||I.basePrice,I.minPrice,I.maxPrice),ce=_t(I,Y);b=ce.mood,v=ce.line}}else!this.stageSpecialBubble&&s.bought.length>0&&(b="happy",v="「家伙挑得不错！还卖不卖别的，还是送我进塔？」");const $=ao(t,s,this.serveTab==="goods"?this.pickedUid:null),T={weapon:"兵",armor:"甲",item:"符",any:"随"},_=$.map(I=>{const Y=I.uid!==null?de(t,I.uid):void 0,ce=this.pickedUid!==null&&I.uid===this.pickedUid,ne=I.uid!==null?t.inv[I.uid]:void 0,fe=ce?this.previewFakeLv??(ne==null?void 0:ne.fake)??0:(ne==null?void 0:ne.fake)??0,we=Y?`q${Y.q}`:"",Le=((ne==null?void 0:ne.bloodStage)??0)>=1?"blood-glow":"",$e=I.dead?"dead":ce?"prev":Y?"on":"empty",ge=ne!=null&&ne.mod?`<span class="slot-mod-dot">${At(ne.mod)}</span>`:"";return`
          <div class="slot-unit ${$e}" title="${Y?x(Y.name):I.dead?"不穿护甲":`${T[I.kind]}槽（空）`}">
            <div class="slot-box ${$e} ${we} ${Le}">
              <span class="slot-corner">${T[I.kind]}</span>
              ${Y?`<div class="slot-item-embed">${Be(Y,fe)}</div>${ge}`:fr(I.kind,I.dead)}
            </div>
            <div class="slot-cap">${I.dead?"作废":Y?x(Y.name):"空"}</div>
          </div>`}).join("");let L="";this.serveTab==="goods"&&this.pickedUid!==null?L=this.renderInlineGoodsDrawer(s,this.pickedUid):this.serveTab==="intel"&&this.pickedIntel!==null&&(L=this.renderInlineIntelDrawer(s,this.pickedIntel));const P=this.serveTab==="goods"?this.renderGoodsShelf(s):this.renderIntelShelf(s),B=Je(s),S=!B&&xo(t,s)===0?"请改天来（免费）":t.refuseFree>0?"婉拒（免费1次）":"婉拒（风评 −1）",j=this.getTutStep(),w=j==="d2_tab_intel",C=j==="d1_send",G=j==="d4_pick_bet",W=this.renderShopTrophyRack(!0),q=F(t,"A4")&&!s.teaServed&&(t.teaUsedToday??0)<2,z=Math.max(0,2-(t.teaUsedToday??0));return`
      <div class="pov-stage stage-serve" style="background-image:url('${le.shopStage}')">
        <div class="stage-bubble" id="stageBubble">${x(v)}</div>
        ${W}
        <div id="stageCharWrap">${js(s.cls,s.trait,b)}</div>
        <div class="stage-nameplate">
          <b>${x(ct(t,s))}</b> · ${s.cls}
          <span class="trait-pill" style="background:${o.bgHex};border:1px solid ${o.edgeHex};margin-left:3px">${s.trait}</span>
        </div>
        <div class="stage-pouch">钱袋 ${r}G</div>
      </div>

      <div class="pov-desk">
        <div class="power-strip">
          <div class="ps-num">实际 攻 <b>${Math.round(l)}</b> · 防 <b>${Math.round(n)}</b></div>
          <div style="text-align:right">
            <div>约打到 <b class="${u.min===0?"red":"gold"}">${u.min===0?"1层难过":`第 ${u.min} 层`}</b></div>
            ${f?`<div class="red" style="font-size:10.5px">他以为：攻${Math.round(a)} 防${Math.round(c)}（${h.min}层）</div>`:'<div class="dim-note" style="font-size:10.5px">不含怪物克制/机制</div>'}
          </div>
        </div>
        ${s.customOrder?s.customOrder.fulfilled?`<div class="custom-order-slip done">
                   ${Ct(16)}
                   <span><b>定制已达成 · ${x(s.customOrder.title)}</b>（已享 ${s.customOrder.priceMul}× 溢价 + ${s.customOrder.bonusGold}G 赏金！）</span>
                 </div>`:`<div class="custom-order-slip">
                   <div class="cos-head">
                     <span>${Ct(16)} <b>奇葩定制密单 · ${x(s.customOrder.title)}</b></span>
                     <span class="cos-reward">${s.customOrder.priceMul}× 价 + ${s.customOrder.bonusGold}G 赏</span>
                   </div>
                   <div class="cos-want">${x(s.customOrder.wantDesc)}</div>
                 </div>`:""}
        ${q?`<div class="tea-action-bar" data-action="serveTea">
                 <span>🍵 <b>赏金茶座 · 奉茶拉家常</b>（当场套出真名 + 容差+25% + 生还赏25G）</span>
                 <span class="tea-cta">奉茶 (剩${z})</span>
               </div>`:s.teaServed?'<div class="tea-action-bar done">🍵 已奉红茶拉近交情：本单讲价容差 +25%，活着出塔再赏 +25G & +1风评</div>':""}
        ${(()=>{const I=cn(t,s,this.serveTab==="goods"?this.pickedUid:null);return I.length?`<div class="known-matchup-bar">📖 已探情报：${I.map(Y=>`<span class="badge ${Y.tone==="dead"?"fake":Y.tone==="live"?"q2":"q5"}">${x(Y.text)}</span>`).join(" ")}</div>`:""})()}

        <div class="slots-row">${_}</div>

        <div class="tabs">
          <div class="tab ${this.serveTab==="goods"?"on":""} ${w?"tut-dim":""}" data-serve-tab="goods">卖 货</div>
          <div class="tab ${this.serveTab==="intel"?"on":""} ${Ne(t)?"locked":""} ${w?"tut-spotlight pulse":""}" data-serve-tab="intel">
            ${w?"👆 卖情报":`卖情报${Ne(t)?"（第2天）":""}`}
          </div>
        </div>

        ${L}
        ${P}
      </div>

      <div class="sticky-foot dock-foot">
        ${as(t)&&B&&t.day>t.betPausedUntil&&!t.betAuditPending?t.activeBet&&t.activeBet.customerOid===s.oid?`<div class="bet-remind-bar staked" data-open-overlay="bet">
                   <span>${Et(16)} 已下注「<b>${x(t.activeBet.label)}</b>」· ${t.activeBet.stake}G × ${t.activeBet.odds}</span>
                   <b class="gold">中奖 +${Math.round(t.activeBet.stake*t.activeBet.odds)}G</b>
                 </div>`:(()=>{const I=cs(t,s,h.min).sort((Y,ce)=>ce.odds-Y.odds)[0];return`<div class="bet-remind-bar prompt ${G?"tut-spotlight":""}" data-open-overlay="bet">
                    <span>${Et(16)} <b>别忘押注！</b>暗窗开盘中${I?`（${x(I.label)} 最高 <b>${I.odds}×</b>）`:""}</span>
                    <span class="bet-remind-cta">${G?"👆 押一注":"押一注 ›"}</span>
                  </div>`})():""}
        <div class="btn-row" style="margin-top:0">
          <button class="btn btn-ghost btn-sm ${C||G||w?"tut-dim":""}" style="flex:0.65" data-action="serveBack">回柜台</button>
          <button class="btn btn-ghost btn-sm ${C||G||w?"tut-dim":""}" style="flex:0.85" data-action="refuseCust" ${B?"disabled":""}>${B?"已成交":S}</button>
          ${as(t)?`<button class="btn ${t.activeBet&&t.activeBet.customerOid===s.oid?"btn-stamp":G?"btn-stamp tut-spotlight pulse":"btn-gold-outline"} btn-sm" style="flex:0.82" data-open-overlay="bet">
                   ${Et(15)} ${t.activeBet&&t.activeBet.customerOid===s.oid?`已押 ${t.activeBet.odds}×`:"押一注"}
                 </button>`:""}
          <button class="btn btn-main btn-sm ${C?"tut-spotlight pulse":G?"tut-dim":""}" style="flex:1.25" data-action="sendExped" ${B&&!G?"":"disabled"}>
            ${s.bought.length?C?"👆 送客进塔 ›":"送客进塔 ›":s.intel?"空手进塔 ›":"请先成交"}
          </button>
        </div>
      </div>
    `}renderGoodsShelf(t){var m,f;const s=this.state,i=oe(s);if(!i.length)return`<div class="card" style="text-align:center;color:var(--mut);padding:18px 10px">货架空了 —— ${Ne(s)?"今天只能请他改天再来了。":"可以切去「卖情报」做无本买卖。"}</div>`;const o=Re[t.cls],r=this.getTutStep(),d=r==="d1_pick_item"?((m=i.find(p=>p.id==="w3"))==null?void 0:m.uid)??((f=i[0])==null?void 0:f.uid)??null:null,l=r==="d2_tab_intel"||r==="d1_send"||r==="d4_pick_bet",n=(p,g=0)=>{if(p.kind==="weapon"){const k=Math.max(...p.cls.map(b=>o.fit[b]??1));return{label:"实攻",val:Math.round((p.atk+g)*k)}}if(p.kind==="armor"){const k=p.perk==="mage_robe"&&t.cls==="法师"?1.4:o.fit.甲??1;return{label:"实防",val:Math.round(p.def*k)}}return{label:"效用",val:0}},a=i.map(p=>{var P;const g=D[p.id],k=xt(s,t,g),b=!k&&ys(s,t,g),v=!!(t.customOrder&&!t.customOrder.fulfilled&&St(p,g,t.customOrder));let $=0;if(b){const B=Ft(s,t,g),Q=B!==null?de(s,B):void 0;if(Q){const S=n(Q,B!==null?((P=s.inv[B])==null?void 0:P.bonusAtk)??0:0);$=n(g,p.bonusAtk??0).val-S.val}}const T=n(g,p.bonusAtk??0).val,_=d===p.uid?-1:v&&(k||b)?0:k||b&&$>0?1:b?2:3,L=(g.kind==="item"?t.bought.length>0?120:15:T*10)+g.q*12+(p.bloodStage??0)*18;return{it:p,g,ok:k,sw:b,orderHit:v,swapDiff:$,tier:_,score:L}});a.sort((p,g)=>p.tier-g.tier||g.score-p.score);let c=!1;const u=t.bought.length>0&&i.some(p=>{var g;return((g=D[p.id])==null?void 0:g.kind)==="item"&&xt(s,t,D[p.id])})?`<div class="upsell-strip">😏 <b>趁热打铁 · 顺手搭售：</b>${x(Tt.item[(s.day+t.oid)%Tt.item.length])} <span class="gold">（消耗品容差 +18%）</span></div>`:"",h=a.map(({it:p,g,ok:k,sw:b,orderHit:v,tier:$})=>{var ne;let T="";$===3&&!c&&a.some(fe=>fe.tier<3)&&(c=!0,T='<div class="shelf-dim-divider"><span>以下暂不适配或装备槽已满</span></div>');const _=Math.max(8,Math.round(co(s,g,t.cls,p.uid)*go(s,g,p.uid,t))),L=this.pickedUid===p.uid,P=ee(s,p.uid),B=Ni(s,g),Q=!!s.gollum.gear.g_horn&&!s.gollum.loudUsedToday&&s.gollum.freeBoostUid!==p.uid,S=F(s,"C4")&&(s.reforgeUsedToday??0)<1&&g.kind!=="item"&&p.dur===1,j=s.gollum.freeBoostUid===p.uid,w=d===p.uid,C=l||d!==null&&d!==p.uid,G=p.bloodStage===2?`<span class="badge blood2">☠ 传世凶器×${p.kills}</span>`:p.bloodStage===1?`<span class="badge blood1">🩸 沾血×${p.kills}</span>`:"",W=p.mod?`<span class="badge mod-pill">${At(p.mod)}${nt[p.mod].name}</span>`:"",q=B?`<span class="badge ${B.tone==="dead"?"fake":"q2"}">${B.text}</span>`:"",z=p.origin==="recovered"?`<span class="badge recycled">沾灰回收${(p.recycledCount??1)>1?` ×${p.recycledCount}`:""}</span>`:p.boughtDay===s.day?'<span class="badge fresh">刚进新货</span>':"",I=v&&(k||b)?`<span class="badge custom-hit-pill">★ 定制命中 ${t.customOrder.priceMul}×</span>`:"",Y=g.kind==="weapon"?`攻 ${g.atk}${p.bonusAtk?`+${p.bonusAtk}`:""}${g.el!=="无"?`·${g.el}`:""} · ${g.cls.map(fe=>`${fe}×${(o.fit[fe]??1).toFixed(1)}`).join("/")}`:g.kind==="armor"?`防 ${g.def} · 护甲×${(g.perk==="mage_robe"&&t.cls==="法师"?1.4:o.fit.甲).toFixed(1)}${g.perk==="mage_robe"?"·免沉默":""}`:g.desc;let ce="";if(b){const fe=Ft(s,t,g),we=fe!==null?de(s,fe):void 0;if(we){const Le=n(we,fe!==null?((ne=s.inv[fe])==null?void 0:ne.bonusAtk)??0:0),$e=n(g,p.bonusAtk??0),ge=$e.val-Le.val,Z=ge>0?"grn":ge<0?"red":"dim-note",X=ge>0?`+${ge}`:`${ge}`;ce=`<div class="swap-diff-line">换下【${x(we.name)}】：${$e.label} ${Le.val} → <b>${$e.val}</b> <b class="${Z}">(${X})</b></div>`}}return`${T}
          <div class="item-row ${L?"on":""} ${v&&(k||b)?"order-hit-row":""} ${k||b?"":"dis"} ${w?"tut-spotlight pulse":C?"tut-dim dis":""}" data-pick-uid="${p.uid}">
            <div class="ic-box q${g.q}">${Be(g,P)}</div>
            <div class="item-mid">
              <div class="item-name">
                <span class="badge q${g.q}">${ts[g.q]}</span>
                ${x(g.name)}
                ${I}
                ${w?'<span class="badge rec">👆 点此议价</span>':""}
                ${G}
                ${W}
                ${q}
                ${z}
                ${P?`<span class="badge fake">${Ke[P].name}</span>`:""}
                ${j?'<span class="badge q5">喇叭+25%</span>':""}
                <span class="dim-note" style="font-size:11px">耐久 ${p.dur}</span>
              </div>
              <div class="item-meta">${x(Y)}</div>
              ${ce}
            </div>
            <div class="item-price" style="display:flex;flex-direction:column;align-items:flex-end;gap:3px">
              <div>${k?`约 ${_}G`:b?`<span class="swap-tag">以旧换新<br>${_}G</span>`:`<span class="red" style="font-size:11px">${gi(t,g)}</span>`}</div>
              ${Q&&(k||b)?`<button class="reserve-mini" data-use-horn="${p.uid}">📣喊+25%</button>`:""}
              ${S?`<button class="reserve-mini" data-reforge-uid="${p.uid}" title="地下验尸房免费敲直续命 +1 耐久">🔧续命+1耐</button>`:""}
            </div>
          </div>`}).join("");return u+h}renderInlineGoodsDrawer(t,s){const i=this.state,o=de(i,s);if(!o)return"";const r=ee(i,s),d=this.previewFakeLv??r,l=this.withPreviewFake(s,()=>ye(i,t,s));if(!l)return"";this.sliderPrice=se(this.sliderPrice||l.basePrice,l.minPrice,l.maxPrice);const n=_t(l,this.sliderPrice),a=d>0&&d!==r,c=a?Dt(i,d):{total:0},u=a&&i.cash<c.total,h=this.getTutStep();let m="";if(!Js(i)&&o.kind!=="item"){const B=so(i),Q=Math.abs(H.fakeCaught);m=`
        <div class="dim-note" style="margin-bottom:3px">暗格造假试贴（<b>切换预览不扣费</b>）· <span class="gold">${t.trait==="贪婪"?"此客眼力：见钱眼开（绝不验货 · 零穿帮）":t.trait==="自负"?"此客眼力：光顾吹牛（做旧/镀金极难识破）":t.trait==="谨慎"?"此客眼力：稳健细心（做旧极稳 · 高档略险）":"此客眼力：火眼金睛（老辣行家 · 假货高危）"}</span></div>
        <div class="craft-row">
          ${Ke.map(j=>{const w=Dt(i,j.lv),C=r===j.lv&&j.lv>0,G=j.lv?C?" (已贴)":` (${w.total}G)`:"",W=h==="d3_pick_fake"&&j.lv===1;return`<span class="craft-chip ${d===j.lv?"on":""} ${W?"tut-spotlight pulse":""}" data-craft="${s}:${j.lv}">
              ${W?"👆 ":""}${j.name}${j.lv?` ×${j.bookMul}`:""}${G}
            </span>`}).join("")}
        </div>
        ${d>0?`<div class="risk-strip">⚠ 赝品代价：成交 <b>风评 −${B}</b>（当场识破 <b>风评 −${Q}</b>）且留永久污点${a?` · 成交时扣除工艺费 <b>${c.total}G</b>${u?"（金币不足）":""}`:""}</div>`:""}`}const f=ve(i,t),g=(F(i,"A2")||!!this.meta.perks.memoryPrice)&&f?f.lastPaidByGoods[o.id]:void 0,k=l.basePrice>0?this.sliderPrice/l.basePrice:1,b=se(Math.round((k-1)*26),-16,18),v=n.zone==="angry"||n.zone==="insulted"||n.zone==="walkout"||n.zone==="skint",$=l.skint||u,T=i.inv[s],_=It.some(B=>Ot(i,B.id)),L=o.kind!=="item"&&_?`<div class="dim-note" style="margin:5px 0 3px">后屋黑心魔改（立即施工，附带阴损特效）：</div>
           <div class="craft-row">
             ${It.map(B=>{const Q=Ot(i,B.id),S=(T==null?void 0:T.mod)===B.id;return`<span class="craft-chip ${S?"on":""} ${Q?"":"locked"}" data-apply-mod="${s}:${B.id}" title="${x(Q?B.desc:B.reqText)}">
                 ${At(B.id)}${B.name}${S?" ✓":Q?` (${B.cost}G)`:" 🔒"}
               </span>`}).join("")}
           </div>`:"",P=Zt(i,"loan_street")&&l.skint&&o.kind==="weapon"&&!t.loanDeal;return`
      <div class="price-drawer">
        ${m}
        ${L}
        <div class="pd-top">
          <div style="display:flex;align-items:center;gap:10px">
            ${d>=2?ar(o,d):`<div id="brassScaleWrap">${Us(b,v)}</div>`}
            <div>
              <span class="dim-note">黄铜天平 · ${x(o.name)}</span>
              <div class="pd-price" id="pdPriceNum">${this.sliderPrice}G</div>
            </div>
          </div>
          <span class="pd-band ${n.zone}" id="pdBand">${n.bandLabel}</span>
        </div>
        <div class="pd-slider-wrap ${h==="d1_slide"?"tut-spotlight pulse":""}" id="pdSliderBox">
          ${h==="d1_slide"?'<div class="pd-slide-hint" id="pdSlideHint">👆 左右拖动滑块，看上方客人表情与报价反应！</div>':""}
          <input class="pd-range" id="pdSlider" type="range" min="${l.minPrice}" max="${l.maxPrice}" value="${this.sliderPrice}" ${l.skint?"disabled":""} />
        </div>
        <div class="pd-scale">
          <span>底 ${l.minPrice}G</span>
          <span>建议 ${l.basePrice}G</span>
          <span>钱袋余 ${l.purseLeft}G</span>
        </div>
        <div class="btn-row" style="margin-top:0;margin-bottom:8px">
          <button class="btn btn-ghost btn-sm" data-quick-k="0.8">友情</button>
          <button class="btn btn-ghost btn-sm" data-quick-k="1.0">建议</button>
          <button class="btn btn-ghost btn-sm" data-quick-k="1.35">高价</button>
          ${g?`<button class="btn btn-gold-outline btn-sm" data-quick-abs="${g}">记忆 ${g}G</button>`:""}
        </div>
        <div class="btn-row" style="margin-top:0">
          <button class="btn btn-ghost btn-sm ${h==="d1_deal"||h==="d1_slide"?"tut-dim":""}" style="flex:0.55" data-action="unpick">收起</button>
          ${P?'<button class="btn btn-stamp btn-sm" style="flex:1.45" data-action="offerLoan">签高利贷欠条赊给他进塔！</button>':`<button class="btn btn-stamp btn-sm ${h==="d1_deal"?"tut-spotlight pulse":h==="d1_slide"?"tut-dim":""}" style="flex:1.45" data-action="dealGoods" ${$||h==="d1_slide"?"disabled":""}>
                  ${l.skint?"他钱袋不够":u?`缺工艺费 ${c.total}G`:h==="d1_slide"?"请先拖动上方滑块试探报价":`${h==="d1_deal"?"👆 ":""}盖章成交 · ${this.sliderPrice}G${a?`（含工费−${c.total}G）`:"（概不退换）"}`}
                </button>`}
        </div>
      </div>
    `}renderIntelShelf(t){var d;const s=this.state;if(J[t.trait].noIntel)return Ee(s,`${t.trait}:buy`),Ee(s,`${t.trait}:iprice`),'<div class="card" style="text-align:center;color:var(--mut);padding:20px">「老子不需要别人教怎么打怪。」<br><span class="dim-note">他连纸条都没瞄一眼。</span></div>';if(t.intel)return'<div class="card" style="text-align:center;color:var(--mut);padding:18px">他已经买走了一条消息 —— 一个人只信一条。<br><span class="dim-note">现在可以直接点底部「送客出征」。</span></div>';const o=[];for(let l=1;l<=10;l++){const n=re[l-1];if(s.volumes[l]){if(s.volFake[l])continue;const c=ho(s,l),u=((d=this.pickedIntel)==null?void 0:d.isVol)&&this.pickedIntel.floor===l,h=s.hotIntelFloor===l?'<span class="badge fake">今日热销×1.4</span>':"";o.push(`
          <div class="item-row ${u?"on":""}" data-pick-intel="v:${l}:-1">
            <div class="ic-box q5">${Pt(l)}</div>
            <div class="item-mid">
              <div class="item-name"><span class="badge q5">整册</span>《${n.name}攻略》${h}</div>
              <div class="item-meta">三条合一 · ${s.volBlab[l]?"已被贪婪传开（六折）":"一次讲透弱点/抗性/机制"}</div>
            </div>
            <div class="item-price">${c}G</div>
          </div>`);continue}const a=s.codex[l];if(a)for(let c=0;c<3;c++){if(!a[c])continue;const u=`${l}-${c}`;if(!!s.intelFake[u])continue;const m=s.intelSold[u]??0,f=uo(s,l,c,t.trait),p=!!(this.pickedIntel&&!this.pickedIntel.isVol&&this.pickedIntel.floor===l&&this.pickedIntel.idx===c),g=s.hotIntelFloor===l?'<span class="badge fake">热销×1.4</span>':"";o.push(`
          <div class="item-row ${p?"on":""}" data-pick-intel="s:${l}:${c}">
            <div class="ic-box q3">${Pt(l)}</div>
            <div class="item-mid">
              <div class="item-name">${n.name} · ${n.intel[c].tag} ${g}</div>
              <div class="item-meta">${x(n.intel[c].short)}${m?` · 已卖 ${m} 次`:""}${s.intelBlab[u]?" · 六折外传":""}</div>
            </div>
            <div class="item-price">${f}G</div>
          </div>`)}}return o.length?(t.bought.length>0?`<div class="upsell-strip">😏 <b>趁热打铁 · 顺手搭售：</b>${x(Tt.intel[(s.day+t.oid)%Tt.intel.length])} <span class="gold">（情报容差 +18%）</span></div>`:"")+o.join(""):'<div class="card" style="text-align:center;color:var(--mut);padding:20px">手里还没有能卖的干净情报。<br><span class="dim-note">让客人死在塔里，尸体自然会带回消息。</span></div>'}renderInlineIntelDrawer(t,s){const i=this.state,o=J[t.trait],r=re[s.floor-1],d=Ls(i,t,s.floor,s.idx,s.isVol,this.fakeIntelToggle);o.noRip&&this.intelTierIdx===2&&(this.intelTierIdx=1);const l=s.isVol?"「把三样全说成反话 —— 骗他往最致命的坑里跳。」":r.intel[s.idx].fakeText,n=is.map((c,u)=>{const h=d.skint||!!o.noRip&&u===2,m=se(Math.round(d.basePrice*c.k),d.minPrice,d.maxPrice),f=_t(d,m);return`
        <div class="tier-card ${this.intelTierIdx===u?"on":""} ${h?"off":""}" data-intel-tier="${u}">
          <div style="font-weight:700">${c.name}</div>
          <div class="gold" style="font-size:15px;font-weight:800;margin:2px 0">${m}G</div>
          <div class="dim-note">${h?o.noRip&&u===2?"他拒接":"钱不够":f.bandLabel}</div>
        </div>`}).join(""),a=se(Math.round(d.basePrice*is[this.intelTierIdx].k),d.minPrice,d.maxPrice);return`
      <div class="price-drawer">
        <div class="rb-top" style="margin-bottom:6px">
          <b>${s.isVol?`《${r.name}攻略》整册`:`${r.name} · ${r.intel[s.idx].tag}`}</b>
          <label style="font-size:12px;color:${this.fakeIntelToggle?"var(--red)":"var(--mut)"};cursor:pointer">
            <input type="checkbox" id="chkFakeIntel" ${this.fakeIntelToggle?"checked":""} /> 改成反话（假情报）
          </label>
        </div>
        ${this.fakeIntelToggle?`<div class="pd-react" style="border-left-color:var(--red)">${x(l)}</div>
               <div class="dim-note" style="color:var(--red);margin-bottom:4px">☠ 后果预判：他会高估自己硬冲深层，<b>极易阵亡送回装备与掉落！</b></div>
               <div class="risk-strip">⚠ 假情报代价：成交 <b>风评 −${s.isVol?Ks:Math.abs(H.intelFake)}</b>（精明识破 <b>−${Math.abs(os)}</b> / 谨慎尸身翻出 <b>−${Math.abs(Qs)}</b>）且该条作废留污点</div>`:`<div class="dim-note" style="margin-bottom:4px;color:#9cd4a6">✦ 后果预判：他会见好就收<b>易生还带走装备</b>（风评 +${s.isVol?H.volTrue:H.intelTrue}，适合养常客/赚稳妥情报费）</div>`}
        <div class="tier-grid">${n}</div>
        <div class="btn-row" style="margin-top:4px">
          <button class="btn btn-ghost btn-sm" style="flex:0.6" data-action="unpick">收起</button>
          <button class="btn btn-main btn-sm" style="flex:1.4" data-action="dealIntel" ${d.skint?"disabled":""}>
            ${d.skint?"他钱袋不够":`卖出消息（${a}G）`}
          </button>
        </div>
      </div>
    `}renderExped(){const t=this.expedOut,s=this.expedCust;if(!t||!s)return"";const i=ve(this.state,s),o=J[s.trait],r=ct(this.state,s),d=this.expedStepShown>=t.steps.length,l={kill:"瞬 杀",pass:"通 过",win:"险 胜",grit:"苦 战",sneak:"潜 行",die:"阵 亡",flee:"逃 跑",escape:"卷轴逃生"},n=()=>t.repChanges.length?`<div class="rep-pill-list">${t.repChanges.map(h=>`<div class="rep-pill ${h.v>=0?"up":"down"}"><b>风评 ${h.v>=0?"+":"−"}${Math.abs(h.v)}</b> · ${x(h.reason)}</div>`).join("")}</div>`:"",c=t.steps.slice(0,this.expedStepShown).map(h=>`
          <div class="trail-node ${h.res}">
            <div class="trail-axis">
              <div class="trail-floor">${h.floor}F</div>
              <div class="trail-line"></div>
            </div>
            <div class="trail-entry">
              <div class="trail-head">
                <div class="trail-mon-ico">${Pt(h.floor)}</div>
                <div style="flex:1;min-width:0">
                  <div class="trail-mon-name">${h.monsterName}</div>
                  <div class="trail-stats">攻 ${h.A} / 敌威 ${h.T} · 防 ${h.D} / 敌伤 ${h.K}</div>
                </div>
                <span class="trail-stamp ${h.res}">${l[h.res]}</span>
              </div>
              ${h.notes.length?`<div class="trail-notes">${h.notes.map(x).join("<br>")}</div>`:""}
              ${h.res==="die"&&t.lastWords?`<div class="death-last-words">💬 <span>${x(t.lastWords)}</span></div>`:""}
            </div>
          </div>`).join("");let u="";if(d){if(!t.alive)u=`
          <div class="exped-receipt dead">
            <div class="receipt-seal">后门回执 · 阵亡第 ${t.deadFloor} 层</div>
            <div class="woodcut-frame" style="margin:8px 0">
              <img class="gollum-art-img" style="margin:0;border:none" src="${le.gollumDrag}" alt="小咕噜后门拖尸回收" />
            </div>
            <div class="receipt-headline dead">黑店血赚！掉落 +${t.dropGold}G · 回收 ${t.recoveredUids.length} 件${t.destroyedUids.length?`（碎 ${t.destroyedUids.length} 件）`:""}</div>
            <div class="receipt-report">${x(t.gollumReport)}</div>
            <div class="receipt-flavor">${x(t.flavorLine)}</div>
            ${t.sharpRevealedName?`<div class="receipt-dogtag">
                     ${Lt.精明.line.replace(/\{name\}/g,x(t.sharpRevealedName))}
                   </div>`:""}
            ${t.gainedIntelFloor?`<div class="receipt-intel">
                     <div>✦ 从兜里摸出残页：第 ${t.gainedIntelFloor} 层【${re[t.gainedIntelFloor-1].name}】情报！</div>
                     <button class="btn btn-ink-outline btn-sm pulse" style="margin-top:6px" data-open-monster-codex>翻开图鉴看看他怎么死的 ›</button>
                   </div>`:t.overflowGold?`<div class="receipt-bonus">📜 该层情报已满，遗书卖给说书人赚 <b>+${t.overflowGold}G</b>${t.scrapSynthFloor?` · 三份残页自动拼出第 ${t.scrapSynthFloor} 层新情报！`:`（残页 ${this.state.intelScrap}/3）`}</div>`:""}
            ${t.weaponAwakened?`<div class="receipt-intel" style="border-color:var(--red)">
                     <div>☠ <b>${t.weaponAwakened.stage===2?"传世凶器觉醒！":"凶器沾血觉醒！"}</b>【${x(t.weaponAwakened.name)}】已克死 ${t.weaponAwakened.kills} 任主人，身价暴涨！</div>
                   </div>`:""}
            ${t.bountyPaid?`<div class="receipt-bonus">☠ 暗花黑单兑现：后门塞进 <b>+${t.bountyPaid}G</b> 买命赏金！</div>`:""}
            ${t.monsterSacrificeReward?`<div class="receipt-bonus" style="border-color:#59c98f;color:#98f5c4">👁 ${x(t.monsterSacrificeReward)}</div>`:""}
            ${t.loanSettled?`<div class="receipt-bonus">📜 高利贷结算：<b>${x(t.loanSettled.note)}</b></div>`:""}
            ${t.betResult?`<div class="receipt-bonus" style="border-color:${t.betResult.won?"var(--gold)":"var(--red)"}">🎲 ${x(t.betResult.desc)}</div>`:""}
            ${t.clueFound?`<div class="receipt-bonus">✦ 意外截获商会密约：【${x(t.clueFound)}】！</div>`:""}
            ${n()}
          </div>`;else{const h=t.champWin?"深渊之心已破 —— 真结局达成！":t.escaped?"撕开传送卷轴脱身":t.fled?"他脚底抹油逃回来了":"糟了 —— 他居然活着走出了高塔！";u=`
          <div class="exped-receipt ${t.champWin?"champ":"alive-sting"}">
            <div class="receipt-seal">${t.champWin?"深渊捷报":"后门回执 · 空手而归"}</div>
            ${t.champWin?"":`<div class="woodcut-frame" style="margin:8px 0">
                     <img class="gollum-art-img" style="margin:0;border:none" src="${le.gollumEmpty}" alt="小咕噜空手而归" />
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
            ${n()}
          </div>`}t.consumedItemNames.length&&(u+=`<div class="ink-sub" style="text-align:center;margin-top:6px">一次性耗材已用尽：${t.consumedItemNames.join("、")}</div>`)}return`
      <div class="dock-scroll">
        <div class="exped-scroll">
          <div class="book-ribbon"></div>
          <div class="exped-header">
            ${tt(s.cls,s.trait,50)}
            <div style="flex:1;min-width:0">
              <div class="wax-badge">${t.champFinal?"深渊决战手记":"锁妖塔战地手记"}</div>
              <div class="exped-guest-name">
                ${x(r)} <span class="ink-sub">${s.cls}</span>
                <span class="trait-pill" style="background:${o.bgHex};border:1px solid ${o.edgeHex}">${s.trait}</span>
              </div>
              <div class="ink-sub">目标 <b>第 ${t.target} 层</b> / 开放 ${t.openFloors} 层</div>
            </div>
          </div>
          ${i?`<div class="exped-quote">“${x(i.impression)}”</div>`:""}

          <div class="tower-trail">
            ${c||'<div class="ink-sub" style="text-align:center;padding:18px 0">正推开塔门踏入第一层……</div>'}
          </div>

          ${u}
        </div>
      </div>

      <div class="sticky-foot dock-foot">
        ${d?'<button class="btn btn-stamp" data-action="expedDone">合上战报 · 收拾柜台</button>':`<div class="btn-row" style="margin-top:0">
                 <button class="btn btn-ghost btn-sm" data-action="expedSpeed">加速 ${this.expedSpeed}×</button>
                 <button class="btn btn-gold-outline btn-sm" data-action="expedSkip">跳过动画 ›</button>
               </div>`}
      </div>
    `}startExpedAnimation(){this.expedTimer&&window.clearTimeout(this.expedTimer);const t=this.expedOut;if(!t)return;if(this.expedStepShown>=t.steps.length){this.fireExpedFinaleClimax(t);return}const s=Math.round(520/this.expedSpeed);this.expedTimer=window.setTimeout(()=>{this.expedStepShown++;const i=t.steps[this.expedStepShown-1];(i==null?void 0:i.res)==="die"||(i==null?void 0:i.res)==="flee"?M.fail():M.clash(),this.render(),this.startExpedAnimation()},s)}renderDayEnd(){const t=this.state;let s=0;const i=t.ledger.map(a=>(s+=a.v,`<div class="lg-row"><span>${x(a.t)}${a.note?` <span class="dim-note">(${x(a.note)})</span>`:""}</span><b class="${a.v>=0?"grn":"red"}">${a.v>=0?"+":"−"}${Math.abs(Math.round(a.v))}G</b></div>`)).join(""),o=t.repLog.map(a=>`<div class="lg-row"><span>${x(a.t)}</span><b class="${a.v>=0?"grn":"red"}">${a.v>=0?"+":""}${a.v}</b></div>`).join(""),r=oe(t),d=Hn(t),l=rs(t),n=r.filter(a=>(a.bloodStage??0)>=2);return`
      <div class="daybook-sheet ${this.dayBookAnimPending?"unfolding":""}" id="dayBookSheet">
        <div class="book-ribbon"></div>
        <div class="wax-badge" style="margin-bottom:6px">日 终 账 簿 · 第 ${t.day} 天</div>
        <div class="pg-title ink-title" style="text-align:left;font-size:18px;letter-spacing:2px;margin:2px 0">吹灯算账</div>
        <div class="ink-sub" style="margin-bottom:10px">下次收租：第 ${l.day} 天 · 应交 <b>${l.due}G</b></div>
        <div class="parchment-box">
          ${i||'<div class="dim-note" style="text-align:center;padding:8px">今天一笔生意没开张。</div>'}
          <div class="lg-row total"><span>当日净收支</span><b class="${s>=0?"grn":"red"}">${s>=0?"+":"−"}${Math.abs(Math.round(s))}G</b></div>
          <div class="lg-row"><span>手头现金</span><b class="gold">${Math.round(t.cash)}G</b></div>
          <div class="lg-row"><span>图鉴 / 后屋 / 库存</span><b>${Me(t)}条 · ${pt(t)}项 · ${r.length}件</b></div>
          ${t.betProfitTotal>0?`<div class="lg-row"><span>本季盘口净赚</span><b class="gold">+${Math.round(t.betProfitTotal)}G</b></div>`:""}
          ${t.debt>0?`<div class="lg-row"><span class="red">滚利欠租</span><b class="red">${t.debt}G</b></div>`:""}
        </div>
        ${this.gollumDayLogs.length?`<div class="parchment-box"><div class="rb-top" style="margin-bottom:4px"><span class="gold">🐾 灰爪与金牙晚间汇报</span></div>${this.gollumDayLogs.map(a=>`<div class="dim-note" style="padding:2px 0">• ${x(a)}</div>`).join("")}</div>`:""}
        ${n.length?`<div class="parchment-box" style="border-color:var(--red)">
                 <div class="rb-top" style="margin-bottom:5px"><b class="red">☠ 传世凶器可上墙供奉！</b><span class="dim-note">全客钱袋+8% · 赔率+15%</span></div>
                 ${n.map(a=>{const c=D[a.id];return`<button class="btn btn-stamp btn-sm" style="margin-top:4px" data-enshrine-uid="${a.uid}">供奉《嗜血·${x(c.name)}》（克死 ${a.kills} 人）入镇店博物馆</button>`}).join("")}
               </div>`:""}
        ${o?`<div class="parchment-box"><div class="rb-top" style="margin-bottom:4px"><span class="gold">今日风评流水</span><span>当前 ${Math.round(t.rep)}</span></div>${o}</div>`:""}
        <div class="btn-row">
          <button class="btn btn-ink-outline btn-sm" data-open-overlay="upgrade">后屋 (${pt(t)}/${gt.length})</button>
          ${jt(t)?'<button class="btn btn-ink-outline btn-sm" data-open-overlay="gollum">咕噜窝</button>':""}
          <button class="btn btn-ink-ghost btn-sm" data-action="pawnStock" ${r.length?"":"disabled"}>
            ${r.length?`${Math.round(Mt(t)*100)/10}折出货 (+${d}G)`:"无货可当"}
          </button>
        </div>
        <button class="btn btn-stamp" style="margin-top:10px" data-action="nextDay">
          ${t.day===30?"合上账本 · 结算终期房租":"合上账本 · 吹灯歇息"}
        </button>
      </div>
    `}renderRent(){var n;const t=this.state,s=Lo(t),i=t.day===30&&!!((n=t.storyState)!=null&&n.finalRentDiscount),o=s+t.debt,r=Math.ceil(t.day/5),d=t.cash>=o,l=t.debtTimes<mt(t);return this.rentChoice==="pay"&&!d&&(this.rentChoice=l?"owe":"seize"),this.rentChoice==="owe"&&!l&&(this.rentChoice="seize"),`
      <div class="woodcut-frame" style="margin-bottom:10px">
        <img class="rent-art-img" src="${le.rentHand}" alt="收租官拍桌催租" />
      </div>
      <div class="pg-title">收 租 官 上 门</div>
      <div class="pg-sub">第 ${r} / 6 期 · 赛季第 ${t.day} / 30 天</div>
      <div class="card parchment-inline">
        <p style="margin-top:0">「这五天的铺租，<b class="gold">${s}G</b>${vt(t.season)>1?`（第 ${t.season} 周目地价 ×${vt(t.season)}）`:""}${i?"（霍克暗线密印 · 已享 8 折！）":""}。」铁戒重重砸在柜台上，油灯一晃。</p>
        ${t.debt>0?`<p class="red">连同前期滚利欠租 ${t.debt}G，合计应交 <b>${o}G</b>。</p>`:""}
        <div class="lg-row"><span>本期应交</span><b class="red">${o}G</b></div>
        <div class="lg-row"><span>手头金币</span><b class="gold">${Math.round(t.cash)}G</b></div>
        <div class="lg-row"><span>全季宽限已用</span><b>${t.debtTimes} / ${mt(t)} 次</b></div>
      </div>

      <div class="card ${this.rentChoice==="pay"?"highlight":""}" style="${d?"cursor:pointer":"opacity:.4"}" data-rent-pick="pay">
        <b>交清（余 ${Math.round(t.cash-o)}G）</b>
        <div class="dim-note">${d?"银货两讫，他收了钱便走。":`还差 ${o-Math.round(t.cash)}G。`}</div>
      </div>

      <div class="card ${this.rentChoice==="owe"?"highlight":""}" style="${l?"cursor:pointer":"opacity:.4"}" data-rent-pick="owe">
        <b>求他宽限（滚利两成 → ${Math.round(o*1.2)}G，风评 −3）</b>
        <div class="dim-note">${l?`全季累计限 ${mt(t)} 次，永不重置。`:"宽限次数已用尽，他不再听你求情。"}</div>
      </div>

      <div class="card ${this.rentChoice==="seize"?"highlight":""}" style="cursor:pointer" data-rent-pick="seize">
        <b class="red">交不出来，任由查封</b>
        <div class="dim-note">铁锁挂上门环，本季就此结束。</div>
      </div>

      <button class="btn btn-stamp" data-action="confirmRent">盖 印 落 实</button>
    `}renderEnding(){var n;const t=this.state,s=kt(t,t.ending==="bust",this.meta),i=t.champ?yt(t,t.champ.rid):void 0,o=i?$t(i):"",r=((n=He.find(a=>a.id===t.originStyle))==null?void 0:n.name)??"经典黑店",d=Rt(t,this.meta),l=Is(t,s.id,s.codexTotal);return`
      <div class="pg-title">终 局 · 第 ${t.season} 季</div>
      <div class="report-card-sheet">
        <div class="rc-grade-seal">${l.grade}</div>
        <div class="rc-tag">黑 店 结 业 密 账 成 绩 单</div>
        <div class="rc-ending">${s.def.name}</div>
        <div class="rc-title">掌柜称号：<b>「${x(l.proprietorTitle)}」</b></div>
        <div class="rc-roast">“${x(l.roastLine)}”</div>
        ${s.id==="champion"?`<div class="dim-note" style="margin-bottom:8px;color:#5c3d1e">踏穿深渊之人：<b>${x(o)}</b>${o==="陌生的"?" —— 你到最后也不知道他叫什么。":""}</div>`:""}
        <div class="rc-grid">
          <div class="rc-cell"><span>送客 / 坑死</span><b class="red">${l.sent} 送 / ${l.killed} 死</b><em>回收率 ${l.killRatePct}%</em></div>
          <div class="rc-cell"><span>终局现金</span><b class="gold">${Math.round(t.cash)}G</b><em>风评 ${Math.round(t.rep)} · 卖假 ${l.fakesSold} 次</em></div>
          <div class="rc-cell"><span>单笔最高宰客</span><b>${l.maxSingleDeal}G</b><em>黄铜天平巅峰价</em></div>
          <div class="rc-cell"><span>地下盘口净利</span><b class="gold">+${Math.round(t.betProfitTotal)}G</b><em>单注最高 ${l.maxSingleBetWin}G</em></div>
        </div>
        ${l.mostLethalWeapon?`<div class="rc-weapon">☠ 头号索命凶器：<b>【${x(l.mostLethalWeapon.name)}】</b>（克死 ${l.mostLethalWeapon.kills} 任主人：${x(l.mostLethalWeapon.victims.join("、")||"无名氏")}）</div>`:""}
        <div class="rc-foot-rows">
          <div class="lg-row"><span>流派 / 图鉴 / 后屋</span><b>${x(r)} · ${s.codexTotal}/30 · ${s.upTotal}项</b></div>
          <div class="lg-row"><span>商会密约 / 跨季传承</span><b class="gold">${d}/4 块 · +${s.legacyEarned} 传承点</b></div>
        </div>
      </div>
      <div class="btn-row" style="margin-top:8px">
        <button class="btn btn-gold-outline btn-sm" data-action="openShareCard">📜 生成成绩单分享长图</button>
      </div>
      <button class="btn btn-main" style="margin-top:8px" data-action="restartSeason">归档本季 · 开启下一季</button>
    `}renderOverlay(){const t=this.state;if(!this.overlay)return"";if(this.overlay==="rules")return mr();if(this.overlay==="rep")return br(t);if(this.overlay==="journal")return kr(t,this.meta);if(this.overlay==="codex")return gr(t,this.meta,this.codexTab);if(this.overlay==="upgrade"){const s=!t.skipTutor&&t.day===4&&!F(t,"B0")?"B0":void 0;return $r(t,this.meta,s,this.upgradeTab)}if(this.overlay==="gollum")return vr(t);if(this.overlay==="bet"){const s=this.currentCustomer();if(!s)return"";const i=ut(t.day,Bt(t,s),bt(t,s)),o=ds(t);return o.includes(this.betStake)||(this.betStake=o[0]),yr(t,s,i.min,this.betOptIdx,this.betStake)}if(this.overlay==="encounter")return xr(t);if(this.overlay==="storyBeat")return Lr(t);if(this.overlay==="shelfManager")return Tr(t);if(this.overlay==="thirdGollumComic")return _r();if(this.overlay==="underworld")return Cr(t);if(this.overlay==="pressure")return Gr(t);if(this.overlay==="gm")return Br(t,this.meta);if(this.overlay==="flavorDetail")return Mr(t);if(this.overlay==="trophyWall")return wr(t,this.meta);if(this.overlay==="shareCard"&&this.shareCardDataUrl)return`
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
        </div>`;if(this.overlay==="legacy")return Sr(this.meta);if(this.overlay==="guestCard"&&this.guestCardTargetIdx!==null){const s=t.customers[this.guestCardTargetIdx];if(!s)return"";const i=ve(t,s),o=J[s.trait],r=ct(t,s),d=s.trait==="自负"&&(i!=null&&i.known)?Lt.自负.line.replace(/\{name\}/g,x(i.name)):"";return`
        <div class="modal-card parchment-book">
          <div class="book-ribbon"></div>
          <div class="modal-tag">推 门 进 来 的 人</div>
          <div style="display:flex;align-items:center;gap:12px;margin-bottom:10px">
            ${tt(s.cls,s.trait,58)}
            <div>
              <div style="font-size:20px;font-weight:700;color:var(--gold)">${x(r)}</div>
              <div class="dim-note">${s.cls} · <span class="trait-pill" style="background:${o.bgHex};border:1px solid ${o.edgeHex}">${s.trait}</span> · 钱袋 ${s.purse}G</div>
            </div>
          </div>
          <div class="modal-body">
            ${i!=null&&i.known?"":'<p class="dim-note" style="margin-top:0">他还没报上名。名录先记作「陌生的」—— 但他一样是个活生生的人。</p>'}
            <div class="imp-quote">“${x((i==null?void 0:i.impression)??"")}”</div>
            ${d?`<div class="pd-react" style="border-left-color:var(--red)">${d}</div>`:""}
            ${s.returning?'<div class="gold" style="font-size:12px">他身上还穿着上回从你这儿买走的旧货 —— 这条漏网之鱼还能再榨一次。</div>':""}
            ${s.champ?'<div class="gold" style="font-size:12px;margin-top:4px">册子上封存的五连胜常客归来 —— 开门做生意，照样再卖他一笔！</div>':""}
            ${s.customOrder&&!s.customOrder.fulfilled?`<div class="custom-order-slip" style="margin-top:8px"><div class="cos-head"><span>${Ct(15)} <b>带着奇葩定制密单上门！</b></span><span class="cos-reward">${s.customOrder.priceMul}× + ${s.customOrder.bonusGold}G</span></div><div class="cos-want">${x(s.customOrder.wantDesc)}</div></div>`:""}
          </div>
          <div class="btn-row"><button class="btn btn-main" data-action="enterServe">请 他 进 来 ›</button></div>
        </div>`}if(this.overlay==="salvage"&&this.salvageCtx){const s=this.currentCustomer();if(!s)return"";const i={贪婪:"「再便宜点？我真心想要这玩意儿。」",自负:"「……你是不是看不起老子？」",精明:"「这价不对劲，我得凑近验验货。」",谨慎:"「算了，我再去别处转转。」他已经走到门边。"},o=s.salvageLeft>0,r=!this.salvageCtx.isIntel&&ko(t);return`
        <div class="modal-card parchment-book">
          <div class="modal-tag">谈 崩 了</div>
          <div class="modal-title">他 要 走 了</div>
          <div class="modal-body">
            <div class="imp-quote">${i[s.trait]}</div>
            <div class="btn-row" style="flex-direction:column">
              ${r?`<button class="btn btn-stamp" data-salvage="intimidate">☠【黑道拍桌恐吓】按 ${this.salvageCtx.price}G 强卖（今日免费 1 次）</button>`:""}
              ${o?`<button class="btn btn-gold-outline" data-salvage="yield">让步降回公道价（剩余 ${s.salvageLeft} 次）</button>`:""}
              ${this.salvageCtx.isIntel?"":`<button class="btn btn-main" data-salvage="retry">端茶留客（花 ${ht}G 维持 ${this.salvageCtx.price}G 再谈）</button>`}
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
        </div>`;if(this.overlay==="buyback"&&this.pendingBuyback){const s=this.pendingBuyback;return`
        <div class="modal-card parchment-book">
          <div class="modal-tag">以 旧 换 新 · 精 明</div>
          <div class="modal-title">半价回购旧货？</div>
          <div class="modal-body">
            <p>「这件【${x(s.goodsName)}】我还护着呢，按当初半价 <b class="gold">${s.price}G</b>，你收不收？」</p>
            <div class="lg-row"><span>回购花费</span><b class="red">−${s.price}G</b></div>
            <div class="lg-row"><span>收回耐久</span><b>${s.durAfter>0?`${s.durAfter} 点`:"归零碎裂"}</b></div>
          </div>
          <div class="btn-row">
            <button class="btn btn-ghost" data-buyback="no">不要（装备消失）</button>
            <button class="btn btn-main" data-buyback="yes" ${t.cash>=s.price?"":"disabled"}>掏钱收回</button>
          </div>
        </div>`}return this.overlay==="confirmClose"?`
        <div class="modal-card parchment-book">
          <div class="modal-tag">提 前 打 烊</div>
          <div class="modal-title">还有 ${t.customers.filter(i=>!i.done).length} 位客人没招待</div>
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
        </div>`:""}bindEvents(){var l;const t=this.root,s=t.querySelector("#chkSkipTutor");s&&(s.onchange=()=>{this.skipTutorDraft=s.checked,this.render()}),t.querySelectorAll("[data-pick-style]").forEach(n=>{n.onclick=()=>{var c;const a=n.dataset.pickStyle;if(!((c=this.meta.unlockedStyles)!=null&&c[a])){const u=He.find(h=>h.id===a);this.showToast(`尚未解锁：${(u==null?void 0:u.unlockHint)??""}`);return}this.selectedStyle=a,M.tick(),this.render()}}),t.querySelectorAll("[data-toggle-contract]").forEach(n=>{n.onclick=()=>{const a=n.dataset.toggleContract;this.selectedContracts.has(a)?this.selectedContracts.delete(a):this.selectedContracts.add(a),M.tick(),this.render()}}),(l=t.querySelector("[data-toggle-mute]"))==null||l.addEventListener("click",()=>{M.setMuted(!M.muted),this.render()}),t.querySelectorAll("[data-open-overlay]").forEach(n=>{n.onclick=()=>{M.page(),this.captureOrigin(n);const a=n.dataset.openOverlay;a==="codex"&&(this.nudgeBook=!1),a==="journal"&&(this.nudgeLog=!1),a==="gollum"&&(this.state.tutDone.gollumOpened=!0),a==="bet"&&(this.betOptIdx=0,this.betStake=ds(this.state)[0]??30),this.overlay=a,this.render()}}),t.querySelectorAll("[data-open-monster-codex]").forEach(n=>{n.onclick=()=>{M.page();const a=t.querySelector('[data-open-overlay="codex"]');this.captureOrigin(a??n),this.nudgeBook=!1,this.codexTab="monster",this.overlay="codex",this.render()}}),t.querySelectorAll("[data-close-overlay]").forEach(n=>{n.onclick=()=>{this.closeOverlayAnimated()}});const i=t.querySelector(".overlay");i&&(this.overlay==="journal"||this.overlay==="codex"||this.overlay==="rules"||this.overlay==="rep"||this.overlay==="upgrade"||this.overlay==="gollum"||this.overlay==="bet"||this.overlay==="flavorDetail"||this.overlay==="trophyWall"||this.overlay==="shareCard"||this.overlay==="legacy"||this.overlay==="shelfManager"||this.overlay==="underworld"||this.overlay==="gm")&&i.addEventListener("click",n=>{n.target===i&&this.closeOverlayAnimated()}),t.querySelectorAll("[data-codex-tab]").forEach(n=>{n.onclick=()=>{M.page(),this.codexTab=n.dataset.codexTab,this.render()}}),t.querySelectorAll("[data-up-tab]").forEach(n=>{n.onclick=()=>{M.page(),this.upgradeTab=n.dataset.upTab,this.render()}}),t.querySelectorAll("[data-open-blood-codex]").forEach(n=>{n.onclick=()=>{M.page(),this.codexTab="blood",this.overlay="codex",this.render()}}),t.querySelectorAll("[data-open-human-codex]").forEach(n=>{n.onclick=()=>{M.page(),this.codexTab="human",this.overlay="codex",this.render()}});const o=t.querySelector("#tbDayBtn");o&&(o.onclick=()=>{this.gmTapCount++,window.clearTimeout(this.gmTapTimer),this.gmTapCount>=5?(this.gmTapCount=0,M.page(),this.overlay="gm",this.render()):this.gmTapTimer=window.setTimeout(()=>{this.gmTapCount=0},1200)}),t.querySelectorAll("[data-reforge-uid]").forEach(n=>{n.onclick=a=>{a.stopPropagation();const c=Number(n.dataset.reforgeUid),u=tn(this.state,c);u.ok?(M.stamp(),this.showToast(u.msg),this.persist(),this.render()):this.showToast(u.msg)}}),t.querySelectorAll("[data-broker]").forEach(n=>{n.onclick=()=>{const[a,c]=n.dataset.broker.split("-").map(Number),u=jn(this.state,a,c);u.ok?(M.coin(),this.showToast(`买下第 ${a} 层一条情报！`),this.persist(),this.render()):this.showToast(u.err??"无法补缺")}}),t.querySelectorAll("[data-bind-vol]").forEach(n=>{n.onclick=()=>{const a=Number(n.dataset.bindVol),c=Nn(this.state,a);c.ok?(M.stamp(),this.showToast(c.cost?`火漆封册成功（−${c.cost}G）！可在卖情报栏整册高价出售`:"火漆封册成功（消息铺免工费）！"),this.persist(),this.render()):this.showToast(c.err??"装订失败")}}),t.querySelectorAll("[data-capital-act]").forEach(n=>{n.onclick=()=>{const a=n.dataset.capitalAct,c=a==="bribe"?ln(this.state):a==="commission"?an(this.state):dn(this.state);c.ok?(M.fanfare(),this.showToast(c.msg),this.persist(),this.render()):this.showToast(c.msg)}}),t.querySelectorAll("[data-buy-up]").forEach(n=>{n.onclick=()=>{const a=n.dataset.buyUp,c=Un(this.state,a,this.meta);c.ok?(M.stamp(),!this.state.skipTutor&&this.state.day===4&&a==="B0"?(this.overlay=null,this.showToast("后门暗窗落成！现在每位客人送塔前都能顺手「押一注」！")):this.showToast("后屋设施落成！"),this.persist(),this.render()):this.showToast(c.err??"无法动工")}}),t.querySelectorAll("[data-sell-up]").forEach(n=>{n.onclick=()=>{const a=Wn(this.state,n.dataset.sellUp,this.meta);a.ok&&(M.coin(),this.showToast(`拆卖设施，收回 +${a.back}G`),this.persist(),this.render())}}),t.querySelectorAll("[data-buy-perk]").forEach(n=>{n.onclick=()=>{const a=er(this.meta,n.dataset.buyPerk);a.ok?(M.fanfare(),this.showToast("永久传承已激活！"),this.render()):this.showToast(a.err??"无法兑换")}}),t.querySelectorAll("[data-event-act]").forEach(n=>{n.onclick=()=>{const a=Kn(this.state,n.dataset.eventAct);a.ok?(M.stamp(),this.showToast(a.msg),this.persist(),this.render()):this.showToast(a.msg)}}),t.querySelectorAll("[data-bet-audit]").forEach(n=>{n.onclick=()=>{const a=n.dataset.betAudit,c=Oi(this.state,a);this.showToast(c.msg),c.ok&&(M.stamp(),this.persist(),this.render())}}),t.querySelectorAll("[data-reserve-stock]").forEach(n=>{n.onclick=a=>{a.stopPropagation();const c=n.dataset.reserveStock,u=Hi(this.state,c);u.ok?(M.coin(),this.showToast(this.state.reservedStockId===c?"已付 10G 留货至明日货架！":"已取消明日留货"),this.persist(),this.render()):this.showToast(u.err??"留货失败")}}),t.querySelectorAll("[data-enc-choice]").forEach(n=>{n.onclick=()=>{const a=Qi(this.state,n.dataset.encChoice,this.meta);a.ok?(M.stamp(),this.overlay==="encounter"&&(this.overlay=null),this.showToast(a.msg),this.persist(),this.render()):this.showToast(a.msg)}}),t.querySelectorAll("[data-story-choice]").forEach(n=>{n.onclick=()=>{const a=yn(this.state,n.dataset.storyChoice,this.meta);a.ok?(M.stamp(),this.overlay==="storyBeat"&&(this.overlay=null),this.showToast(a.msg),this.persist(),this.render()):this.showToast(a.msg)}}),t.querySelectorAll("[data-pawn-single]").forEach(n=>{n.onclick=()=>{const a=Number(n.dataset.pawnSingle),c=So(this.state,a);c.ok&&(M.coin(),this.showToast(`单件清仓【${c.name}】腾出 1 格货架（+${c.goldEarned}G）`),this.persist(),this.render())}}),t.querySelectorAll("[data-uw-order]").forEach(n=>{n.onclick=()=>{const a=wn(this.state,n.dataset.uwOrder);a.ok?(M.stamp(),this.showToast(a.msg),this.persist(),this.render()):this.showToast(a.msg)}}),t.querySelectorAll("[data-pressure-choice]").forEach(n=>{n.onclick=()=>{const a=Ln(this.state,n.dataset.pressureChoice);a.ok?(M.stamp(),this.overlay==="pressure"&&(this.overlay=null),this.showToast(a.msg),this.persist(),this.render()):this.showToast(a.msg)}}),t.querySelectorAll("[data-gm]").forEach(n=>{n.onclick=()=>this.handleGmCommand(n.dataset.gm)}),t.querySelectorAll("[data-gollum-paw]").forEach(n=>{n.onclick=()=>{this.state.gollum.pawTask=n.dataset.gollumPaw,M.tick(),this.persist(),this.render()}}),t.querySelectorAll("[data-gollum-tooth]").forEach(n=>{n.onclick=()=>{this.state.gollum.toothTask=n.dataset.gollumTooth,M.tick(),this.persist(),this.render()}}),t.querySelectorAll("[data-buy-ggear]").forEach(n=>{n.onclick=()=>{const a=sn(this.state,n.dataset.buyGgear);a.ok?(M.coin(),this.showToast(`已给小咕噜装备【${a.name}】！`),this.persist(),this.render()):this.showToast(a.err??"购买失败")}}),t.querySelectorAll("[data-bet-opt]").forEach(n=>{n.onclick=()=>{this.betOptIdx=Number(n.dataset.betOpt),M.tick(),this.render()}}),t.querySelectorAll("[data-bet-stake]").forEach(n=>{n.onclick=()=>{this.betStake=Number(n.dataset.betStake),M.tick(),this.render()}}),t.querySelectorAll("[data-use-horn]").forEach(n=>{n.onclick=a=>{a.stopPropagation();const c=Number(n.dataset.useHorn),u=on(this.state,c);u.ok?(M.fanfare(),this.showToast("金牙举起红漆大喇叭沿街叫卖——该货今日身价 +25%！"),this.persist(),this.render()):this.showToast(u.err??"无法使用")}}),t.querySelectorAll("[data-apply-mod]").forEach(n=>{n.onclick=()=>{const[a,c]=n.dataset.applyMod.split(":"),u=Number(a),h=this.state.inv[u],m=(h==null?void 0:h.mod)===c?null:c,f=Yi(this.state,u,m);f.ok?(M.stamp(),this.showToast(m?`魔改【${nt[m].name}】施工完毕！`:"已卸下魔改"),this.persist(),this.render()):this.showToast(f.err??"魔改失败")}}),t.querySelectorAll("[data-enshrine-uid]").forEach(n=>{n.onclick=()=>{const a=Number(n.dataset.enshrineUid),c=Ji(this.state,a,this.meta);c.ok?(M.fanfare(),ze(this.meta),this.showToast(`已将 ${c.title} 供奉上墙！全客钱袋+8% · 赔率+15%`),this.persist(),this.render()):this.showToast(c.err??"供奉失败")}}),t.querySelectorAll("[data-pick-stock]").forEach(n=>{n.onclick=()=>{var u;if(n.classList.contains("dis"))return;const a=n.dataset.pickStock,c=!this.state.skipTutor&&(this.state.day===1&&a==="w3"||this.state.day===2&&a==="w6");if(this.morningSelected.has(a)){if(c){this.showToast(`教学首单必带【${((u=D[a])==null?void 0:u.name)??"此装备"}】，不可取消！可再自由挑 1 件或直接开门`);return}this.morningSelected.delete(a)}else this.morningSelected.add(a);M.tick(),this.render()}}),t.querySelectorAll("[data-open-cust]").forEach(n=>{n.onclick=()=>{const a=Number(n.dataset.openCust),c=this.state.customers[a];if(!c||c.done)return;if(n.classList.contains("dim")){this.showToast("先招待排在最前面的那一位客人");return}M.door(),c.trait==="自负"&&wt(this.state,c);const u=ve(this.state,c);u&&u.appears<=1||c.returning||c.champ?(this.guestCardTargetIdx=a,this.overlay="guestCard",this.render()):this.openServeScreen(a)}}),t.querySelectorAll("[data-serve-tab]").forEach(n=>{n.onclick=()=>{const a=n.dataset.serveTab;if(a==="intel"&&Ne(this.state)){this.showToast("第 1 天先把货卖明白 —— 明天解锁卖情报");return}M.page(),this.serveTab=a,this.pickedUid=null,this.previewFakeLv=null,this.pickedIntel=null,this.fakeIntelToggle=!1,this.stageSpecialBubble=null,this.render()}}),t.querySelectorAll("[data-pick-uid]").forEach(n=>{n.onclick=()=>{if(n.classList.contains("dis"))return;const a=Number(n.dataset.pickUid),c=this.currentCustomer();if(c){if(this.stageSpecialBubble=null,this.pickedUid===a)this.pickedUid=null,this.previewFakeLv=null;else{this.pickedUid=a,this.previewFakeLv=ee(this.state,a);const u=this.withPreviewFake(a,()=>ye(this.state,c,a));this.sliderPrice=u?se(u.basePrice,u.minPrice,u.maxPrice):10}M.tick(),this.render()}}}),t.querySelectorAll("[data-craft]").forEach(n=>{n.onclick=()=>{const[a,c]=n.dataset.craft.split(":"),u=Number(a),h=Number(c);this.previewFakeLv=h,M.tick();const m=this.currentCustomer();if(m){const f=this.withPreviewFake(u,()=>ye(this.state,m,u));f&&(this.sliderPrice=se(f.basePrice,f.minPrice,f.maxPrice))}this.render()}});const r=t.querySelector("#pdSlider");r&&(r.oninput=()=>{var c;const n=Number(r.value);this.sliderPrice=n,Math.abs(n-this.lastTickPrice)>=4&&(M.tick(),this.lastTickPrice=n);const a=this.currentCustomer();if(a&&this.pickedUid!==null){const u=this.withPreviewFake(this.pickedUid,()=>ye(this.state,a,this.pickedUid));if(u){const h=_t(u,n),m=t.querySelector("#pdPriceNum"),f=t.querySelector("#pdBand"),p=t.querySelector("#stageBubble"),g=t.querySelector("#stageCharWrap"),k=t.querySelector("#brassScaleWrap"),b=t.querySelector('[data-action="dealGoods"]');if(!this.d1DraggedSlider&&!this.state.skipTutor&&this.state.day===1){this.d1DraggedSlider=!0;const v=t.querySelector("#pdSliderBox");v==null||v.classList.remove("tut-spotlight","pulse"),(c=t.querySelector("#pdSlideHint"))==null||c.remove();const $=t.querySelector("#guideHintText");$&&($.textContent="教学 5/6：看到客人脸色随报价变化了吧？选好价格点高亮的【盖章成交】！"),b&&!u.skint&&(b.disabled=!1,b.classList.remove("tut-dim"),b.classList.add("tut-spotlight","pulse"))}if(m&&(m.textContent=`${n}G`),f&&(f.textContent=h.bandLabel,f.className=`pd-band ${h.zone}`),p&&(p.textContent=h.line),g&&(g.innerHTML=js(a.cls,a.trait,h.mood)),k){const v=u.basePrice>0?n/u.basePrice:1,$=se(Math.round((v-1)*26),-16,18),T=h.zone==="angry"||h.zone==="insulted"||h.zone==="walkout"||h.zone==="skint";k.innerHTML=Us($,T)}if(b&&!u.skint&&!b.disabled){const v=ee(this.state,this.pickedUid),$=this.previewFakeLv??v,T=$>0&&$!==v?Dt(this.state,$).total:0;b.textContent=`盖章成交 · ${n}G${T>0?`（含工费−${T}G）`:"（概不退换）"}`}}}}),t.querySelectorAll("[data-quick-k]").forEach(n=>{n.onclick=()=>{const a=this.currentCustomer();if(!a||this.pickedUid===null)return;const c=this.withPreviewFake(this.pickedUid,()=>ye(this.state,a,this.pickedUid));c&&(this.d1DraggedSlider=!0,this.sliderPrice=se(Math.round(c.basePrice*Number(n.dataset.quickK)),c.minPrice,c.maxPrice),M.tick(),this.render())}}),t.querySelectorAll("[data-quick-abs]").forEach(n=>{n.onclick=()=>{const a=this.currentCustomer();if(!a||this.pickedUid===null)return;const c=this.withPreviewFake(this.pickedUid,()=>ye(this.state,a,this.pickedUid));c&&(this.sliderPrice=se(Number(n.dataset.quickAbs),c.minPrice,c.maxPrice),M.tick(),this.render())}}),t.querySelectorAll("[data-pick-intel]").forEach(n=>{n.onclick=()=>{const[a,c,u]=n.dataset.pickIntel.split(":"),h=Number(c),m=Number(u),f=a==="v";this.pickedIntel&&this.pickedIntel.floor===h&&this.pickedIntel.idx===m&&this.pickedIntel.isVol===f?this.pickedIntel=null:(this.pickedIntel={floor:h,idx:m,isVol:f},this.fakeIntelToggle=!1,this.intelTierIdx=1),M.tick(),this.render()}});const d=t.querySelector("#chkFakeIntel");d&&(d.onchange=()=>{this.fakeIntelToggle=d.checked,M.tick(),this.render()}),t.querySelectorAll("[data-intel-tier]").forEach(n=>{n.onclick=()=>{n.classList.contains("off")||(this.intelTierIdx=Number(n.dataset.intelTier),M.tick(),this.render())}}),t.querySelectorAll("[data-salvage]").forEach(n=>{n.onclick=()=>this.handleSalvage(n.dataset.salvage)}),t.querySelectorAll("[data-buyback]").forEach(n=>{n.onclick=()=>{if(this.pendingBuyback){const a=n.dataset.buyback==="yes";Ai(this.state,this.pendingBuyback,a),this.showToast(a?"已半价回购旧货":"旧货已放弃"),this.pendingBuyback=null}this.overlay=null,this.persist(),this.render()}}),t.querySelectorAll("[data-rent-pick]").forEach(n=>{n.onclick=()=>{n.style.opacity!=="0.4"&&(this.rentChoice=n.dataset.rentPick,M.tick(),this.render())}}),t.querySelectorAll("[data-action]").forEach(n=>{n.onclick=a=>{a.stopPropagation(),this.handleAction(n.dataset.action)}})}openServeScreen(t){const s=this.state.customers[t];if(s){if(this.servingIdx=t,this.serveTab="goods",this.pickedUid=null,this.previewFakeLv=null,this.pickedIntel=null,this.fakeIntelToggle=!1,this.stageSpecialBubble=null,this.overlay=null,this.state.nextPurseBonus>0&&s.spent===0&&(s.purse=Math.round(s.purse*(1+this.state.nextPurseBonus)),this.state.nextPurseBonus=0,this.showToast("老主顾口碑生效，这位客人多带了一成金币！")),this.state.seenT[s.trait]=(this.state.seenT[s.trait]??0)+1,this.state.seenC[s.cls]=(this.state.seenC[s.cls]??0)+1,Ee(this.state,`${s.trait}:carry`),!this.state.skipTutor&&this.state.day===3&&t===0){const i=oe(this.state).find(o=>o.id==="w1");if(i){this.pickedUid=i.uid,this.previewFakeLv=ee(this.state,i.uid);const o=ye(this.state,s,i.uid);o&&(this.sliderPrice=o.basePrice)}}this.render()}}handleSalvage(t){var r;const s=this.currentCustomer(),i=this.salvageCtx;if(!s||!i)return;if(t==="letgo"){this.overlay=null,this.salvageCtx=null,Je(s)||(Jt(this.state,s),this.servingIdx=null,this.showToast("他空手推门走了")),this.persist(),this.render();return}const o=i.isIntel?Rn(this.state,s,i.floor,i.idx,!!i.isVol):t==="intimidate"?An(this.state,s,i.uid,i.price,Math.random,this.meta):t==="yield"?qn(this.state,s,i.uid,Math.random,this.meta):Fn(this.state,s,i.uid,i.price,Math.random,this.meta);if(this.salvageCtx=null,o.status==="sold"){if(M.coin(),this.pickedUid=null,this.previewFakeLv=null,this.pickedIntel=null,this.overlay=null,o.revealedName){const d=ve(this.state,s);d&&(this.stageSpecialBubble=Lt.谨慎.line.replace(/\{name\}/g,d.name),this.showToast(`他买完消息一紧张说漏了嘴 —— 原来叫【${d.name}】！`))}else this.showToast(o.message);(r=o.swapResult)!=null&&r.pendingBuyback&&(this.pendingBuyback=o.swapResult.pendingBuyback,this.overlay="buyback")}else o.status==="caught"&&o.caughtDetail?(M.fail(),this.pickedUid=null,this.previewFakeLv=null,this.pickedIntel=null,this.caughtInfo=o.caughtDetail,this.overlay="caught"):(M.fail(),this.overlay=null,this.showToast(o.message),Je(s)||(Jt(this.state,s),this.servingIdx=null));this.persist(),this.render()}handleAction(t){var i,o,r,d,l;const s=this.state;if(t==="continueRun"){const n=Rs();n&&(this.state=n,this.state.phase==="morning"&&(this.state.morningStockIds?this.morningStock=this.state.morningStockIds.map(a=>D[a]).filter(a=>!!a):(this.morningStock=$o(this.state,this.meta),this.state.morningStockIds=this.morningStock.map(a=>a.id)),this.morningSelected.clear()),M.door(),this.render());return}if(t==="startNew"){_o();const n=[...this.selectedContracts];if(this.state=et(this.meta,this.skipTutorDraft,this.selectedStyle,n),this.gollumDayLogs=[],this.d1DraggedSlider=!1,this.nudgeBook=!1,this.nudgeLog=!1,!this.state.skipTutor){this.prologueStep=0,this.state.phase="prologue",M.page(),this.render();return}const a=Ze(this.state,this.meta);this.morningStock=a.stock,this.morningSelected.clear(),M.door(),this.persist(),this.render();return}if(t==="pawnCheapest"){const n=zn(s);n.ok&&(M.coin(),this.showToast(`清理【${n.name}】腾出 1 格货架（+${n.goldEarned}G）`),this.persist(),this.render());return}if(t==="buyMysterySack"){const n=Zi(s);n.ok?(M.fanfare(),this.showToast(n.msg),this.persist(),this.render()):this.showToast(n.msg);return}if(t==="haggleMerchant"){const n=zi(s,this.morningStock);if(this.showToast(n.msg),n.ok){n.success?M.coin():M.fail();for(const a of[...this.morningSelected])this.morningStock.some(c=>c.id===a)||this.morningSelected.delete(a);this.persist(),this.render()}return}if(t==="confirmBet"){const n=this.currentCustomer();if(!n)return;const a=ut(s.day,Bt(s,n),bt(s,n)),c=cs(s,n,a.min),u=c[Math.min(this.betOptIdx,c.length-1)];if(!u)return;const h=Fi(s,n,u,this.betStake);h.ok?(M.coin(),this.overlay=null,s.day===4&&(s.tutDone.d4BetGuided=!0),this.showToast(`暗窗押注成功：「${u.label}」${this.betStake}G × ${u.odds}`),this.persist(),this.render()):this.showToast(h.err??"下注失败");return}if(t==="offerLoan"){const n=this.currentCustomer();if(!n||this.pickedUid===null)return;const a=En(s,n,this.pickedUid);a.status==="sold"?(M.stamp(),this.pickedUid=null,this.previewFakeLv=null,this.showToast(a.message),this.persist(),this.render()):this.showToast(a.message);return}if(t==="nextPrologue"){if(this.prologueStep<2){this.prologueStep++,M.page(),this.render();return}const n=Ze(this.state,this.meta);this.morningStock=n.stock,this.morningSelected.clear(),M.stamp(),this.persist(),this.render();return}if(t==="skipPrologue"){const n=Ze(this.state,this.meta);this.morningStock=n.stock,this.morningSelected.clear(),M.door(),this.persist(),this.render();return}if(t==="finishMorning"){const n=Bn(s,[...this.morningSelected]);if(!n.ok){this.showToast(n.err??"进货失败");return}this.morningSelected.clear(),M.coin(),n.bonusItemName&&this.showToast(`买满 2 件！货郎免费送了 1 件【${n.bonusItemName}】`),(i=s.underworld)!=null&&i.comicPending?(this.overlayOrigin={x:50,y:38},this.overlay="thirdGollumComic",M.door()):s.activeStoryBeat&&!s.activeStoryBeat.resolved?(this.overlayOrigin={x:50,y:40},this.overlay="storyBeat",M.door()):s.pressureEvent&&!s.pressureEvent.resolved?(this.overlayOrigin={x:50,y:40},this.overlay="pressure",M.fail()):s.dailyEncounter&&!s.dailyEncounter.resolved&&(this.overlayOrigin={x:50,y:42},this.overlay="encounter",M.door()),this.persist(),this.render();return}if(t==="finishThirdGollumComic"){s.underworld&&(s.underworld.comicPending=!1,s.underworld.comicSeen=!0),this.overlay="underworld",M.page(),this.persist(),this.render();return}if(t==="serveTea"){const n=this.currentCustomer();if(!n)return;const a=en(s,n);a.ok?(M.door(),this.stageSpecialBubble=a.revealedName?`「哈哈，好茶！行不更名坐不改姓，在下【${a.revealedName}】，掌柜今天给个痛快价！」`:"「这壶红茶真顺口！掌柜实在，买卖好商量！」",this.showToast(a.msg),this.persist(),this.render()):this.showToast(a.msg);return}if(t==="claimFlavor"){const n=hn(s);n.ok&&(M.coin(),this.overlay==="flavorDetail"&&(this.overlay=null),this.showToast(n.msg),this.persist(),this.render());return}if(t==="skipAllTutor"){s.skipTutor=!0,M.page(),this.showToast("已关闭强制步骤指引，现在可以自由经营！"),this.persist(),this.render();return}if(t==="claimAntic"){const n=pn(s);n.ok&&(((o=s.gollumAntic)==null?void 0:o.rewardKind)==="gold"?M.coin():((r=s.gollumAntic)==null?void 0:r.rewardKind)==="scrap"||((d=s.gollumAntic)==null?void 0:d.rewardKind)==="rep"?M.stamp():M.tick(),this.showToast(n.msg),this.persist(),this.render());return}if(t==="enterServe"&&this.guestCardTargetIdx!==null){const n=this.guestCardTargetIdx;this.guestCardTargetIdx=null,this.openServeScreen(n);return}if(t==="serveBack"){this.servingIdx=null,this.pickedUid=null,this.previewFakeLv=null,this.pickedIntel=null,this.stageSpecialBubble=null,M.page(),this.render();return}if(t==="unpick"){this.pickedUid=null,this.previewFakeLv=null,this.pickedIntel=null,this.render();return}if(t==="refuseCust"){const n=this.currentCustomer();if(!n)return;const a=Jt(s,n);if(a.blocked){this.showToast("他已经成交了，请直接点「送客进塔」！");return}this.servingIdx=null,this.pickedUid=null,this.previewFakeLv=null,this.pickedIntel=null,this.stageSpecialBubble=null,M.page(),this.showToast(a.empty?"货架空空，他自行离去":a.free?"客气地请走了这位客人":"撵走客人 · 风评 −1"),this.persist(),this.render();return}if(t==="dealGoods"){const n=this.currentCustomer();if(!n||this.pickedUid===null)return;const a=this.pickedUid,c=ee(s,a),u=this.previewFakeLv??c;if(u!==c){const m=Dn(s,a,u);if(!m.ok){this.showToast(m.err??"工艺费不足");return}}const h=Pn(s,n,a,this.sliderPrice,Math.random,this.meta);if(h.status==="sold"){M.stamp(),window.setTimeout(()=>M.coin(),90),this.pickedUid=null,this.previewFakeLv=null,this.stageSpecialBubble=null,this.showToast(h.message),h.swapResult&&(h.swapResult.pendingBuyback?(this.pendingBuyback=h.swapResult.pendingBuyback,this.overlay="buyback"):this.showToast(h.swapResult.line)),this.persist(),this.render(),this.showStampFlash("概不退换");return}else if(h.status==="caught"&&h.caughtDetail){this.pickedUid=null,this.previewFakeLv=null,this.caughtInfo=h.caughtDetail,this.overlay="caught",this.persist(),this.render(),this.triggerClimaxFX("busted",h.caughtDetail.title,`风评 −${h.caughtDetail.repLoss} · 封杀 ${h.caughtDetail.banDays} 天`);return}else h.status==="failed"?(M.fail(),this.salvageCtx={isIntel:!1,uid:a,price:this.sliderPrice},this.overlay="salvage"):this.showToast(h.message);this.persist(),this.render();return}if(t==="dealIntel"){const n=this.currentCustomer();if(!n||!this.pickedIntel)return;const{floor:a,idx:c,isVol:u}=this.pickedIntel,h=In(s,n,a,c,u,this.fakeIntelToggle,this.intelTierIdx,Math.random,this.meta);if(h.status==="sold")if(M.coin(),this.pickedIntel=null,this.fakeIntelToggle=!1,h.revealedName){const m=ve(s,n);m&&(this.stageSpecialBubble=Lt.谨慎.line.replace(/\{name\}/g,m.name),this.showToast(`他买完消息一紧张说漏了嘴 —— 原来叫【${m.name}】！`))}else this.showToast(h.message);else h.status==="caught"&&h.caughtDetail?(M.fail(),this.pickedIntel=null,this.fakeIntelToggle=!1,this.caughtInfo=h.caughtDetail,this.overlay="caught"):h.status==="failed"?(M.fail(),this.salvageCtx={isIntel:!0,floor:a,idx:c,isVol:u,price:h.price},this.overlay="salvage"):this.showToast(h.message);this.persist(),this.render();return}if(t==="sendExped"){const n=this.currentCustomer();if(!n||!Je(n))return;const a=On(s,n,Math.random,this.meta);a.gainedIntelFloor&&!s.nudgedCodex&&(this.nudgeBook=!0,s.nudgedCodex=!0),this.expedOut=a,this.expedCust=n,this.expedStepShown=0,this.expedSpeed=1,this.servingIdx=null,this.pickedUid=null,this.pickedIntel=null,s.phase="exped",this.persist(),this.render(),this.startExpedAnimation();return}if(t==="expedSpeed"){this.expedSpeed=this.expedSpeed===1?2:1,this.render();return}if(t==="expedSkip"){this.expedTimer&&window.clearTimeout(this.expedTimer),this.expedOut&&(this.expedStepShown=this.expedOut.steps.length,this.render(),this.fireExpedFinaleClimax(this.expedOut));return}if(t==="expedDone"){const n=this.expedOut;if(this.expedOut=null,this.expedCust=null,s.phase="counter",n&&!n.alive&&n.recoveredUids.length>0&&!s.tutDone.firstRecover&&!s.skipTutor)s.tutDone.firstRecover=!0,this.nudgeLog=!0,this.epiphanyContent={tag:"开 窍 了",title:"他死了。你的剑回来了！",body:`卖货钱进了腰包、小咕噜又把【沾灰回收】的铁剑扒了回来，还白捡 <b>+${n.dropGold}G</b> 掉落和一条怪物情报！<br><br>现在这把沾着灰的剑正躺回你货架上 —— <b>再卖给下一位倒霉蛋，一把剑赚两份钱！</b><br><br><span class="dim-note">提示：顶栏闪光的「账」可以数钱，「册」能查看他到底是怎么死的。</span>`},this.overlay="epiphany";else if(n&&n.alive&&!n.fled&&!n.escaped&&!n.champWin&&!s.tutDone.firstAliveSting&&!s.skipTutor)s.tutDone.firstAliveSting=!0,this.epiphanyContent={tag:"亏 大 发 了",title:"活着走出来 ≠ 你赢了！",body:"小咕噜在后门搜了一圈，一根毛也没找着 —— <b>他活着带走了你的装备，你再也收不回来卖第二遍了。</b><br><br>想在这条街活下去，前期别太实诚。顺便去顶栏「册」里看看他的脾气，摸清为什么他没死在里面。"},this.overlay="epiphany";else if(n!=null&&n.champHint3)this.epiphanyContent={tag:"账 本 边 上",title:"他已经连着活了三回……",body:"一直把客人送去死，真的是这家黑店的终点吗？<br><br>「连着五次携装活着回来的人，能踏进第 10 层深渊。」<br>你已经放他活着走出去了三趟 —— 下一趟，你打算继续保他，还是宰他？"},this.overlay="epiphany";else if(n!=null&&n.champSealed){const a=s.champ?yt(s,s.champ.rid):void 0;this.epiphanyContent={tag:"五 连 胜 · 封 存",title:"候补冠军已登记",body:`你在账本边角冷冷记了一笔：<b>${x($t(a))}</b> 连胜五回。<br><br><span class="gold">他将闭门修整，直到第 ${ps} 天深渊裂开时归店购买决战装备。</span>`},this.overlay="epiphany"}this.persist(),this.render();return}if(t==="askCloseDay"){s.customers.filter(a=>!a.done).length>0?(this.overlayOrigin={x:50,y:82},this.overlay="confirmClose",this.render()):(this.gollumDayLogs=Fs(s),this.dayBookAnimPending=!0,M.page(),this.persist(),this.render());return}if(t==="confirmCloseDay"){this.overlay=null,this.gollumDayLogs=Fs(s),this.dayBookAnimPending=!0,M.page(),this.persist(),this.render();return}if(t==="pawnStock"){const n=Zn(s);n.count>0&&(M.coin(),this.showToast(`行商收走 ${n.count} 件存货 · +${n.goldEarned}G · 风评 −1`),this.persist(),this.render());return}if(t==="nextDay"){const n=this.root.querySelector("#dayBookSheet"),a=()=>{const c=sr(s,this.meta);c.nextPhase==="morning"&&c.stock?(this.morningStock=c.stock,this.morningSelected.clear(),c.giftIntel&&this.showToast("昨夜抬尸人在后门丢下一条石像鬼情报！"),s.day===27&&(this.epiphanyContent={tag:"塔 在 震 动",title:"明天，第 10 层开启",body:"昨夜高塔深处轰鸣了一整夜。明天第 28 天，深渊之门即将洞开。"},this.overlay="epiphany")):c.nextPhase==="rent"&&(this.rentChoice="pay"),M.door(),this.persist(),this.render()};n&&!n.classList.contains("folding")?(M.page(),n.classList.remove("unfolding"),n.classList.add("folding"),window.setTimeout(a,240)):a();return}if(t==="confirmRent"){const n=Vn(s,this.rentChoice);if(n.status==="bust"){M.fail(),this.render();return}if(M.coin(),this.showToast(n.status==="paid"?`交清房租 −${n.due}G`:`宽限欠租，滚利至 ${n.debtAfter}G`),s.day>=30){kt(s,!1,this.meta),M.fanfare(),this.render();return}const a=Ze(s,this.meta);this.morningStock=a.stock,this.morningSelected.clear(),this.persist(),this.render();return}if(t==="openShareCard"){const n=kt(s,s.ending==="bust",this.meta),a=((l=He.find(h=>h.id===s.originStyle))==null?void 0:l.name)??"经典黑店",c=Rt(s,this.meta),u=Is(s,n.id,n.codexTotal);this.shareCardDataUrl=Pr({season:s.season,endingName:n.def.name,endingHint:n.def.hint,styleName:a,cash:s.cash,rep:s.rep,codexTotal:n.codexTotal,upTotal:n.upTotal,betProfitTotal:s.betProfitTotal,cluesCount:c,card:u}),this.overlayOrigin={x:50,y:50},this.overlay="shareCard",M.stamp(),this.render();return}t==="restartSeason"&&(or(s,this.meta),this.savedRunExists=!1,this.state=et(this.meta,this.skipTutorDraft,this.selectedStyle,[...this.selectedContracts]),this.gollumDayLogs=[],M.page(),this.render())}handleGmCommand(t){var i;if(t==="season2Ghost"){if(this.state.phase==="boot"||this.state.phase==="prologue"||this.state.phase==="end"){this.meta.totalSeasons=Math.max(1,this.meta.totalSeasons),this.meta.seasonNum=Math.max(2,this.meta.seasonNum),this.meta.thirdGollumUnlocked=!0,this.state=et(this.meta,!0,this.selectedStyle,[...this.selectedContracts]),this.state.day=6,this.state.cash=Math.max(this.state.cash,1200),this.state.up.B0=!0;const r=Ze(this.state,this.meta);this.morningStock=r.stock,this.morningSelected.clear(),this.state.phase="counter";for(const d of["w6","w7","a3","c4"]){const l=D[d];if(l){const n=++this.state.uidSeq;this.state.inv[n]={uid:n,id:l.id,dur:l.dur,fake:0,out:!1,origin:"bought",boughtDay:this.state.day},this.state.seenW[l.id]=!0}}}const o=qs(this.state,this.meta);ze(this.meta),this.persist(),M.fanfare(),this.overlay="thirdGollumComic",this.showToast(o),this.render();return}const s=this.state;if(t==="rerollUwOrders"){(i=s.underworld)!=null&&i.unlocked||qs(s,this.meta),Ms(s),ze(this.meta),this.persist(),M.page(),this.overlay="underworld",this.showToast("已重新刷出今日鬼舌怪物密单！"),this.render();return}if(t==="allKnowledge"){const o=Tn(s,this.meta);ze(this.meta),this.persist(),M.fanfare(),this.showToast(o),this.render();return}if(t==="triggerPressure"){s.lastPressureDay=-99,s.activeStoryBeat=null;const o=s.day,r=s.cash;s.day<7&&(s.day=10),s.cash<1800&&(s.cash=2200),s.pressureEvent=vo(s,()=>.01),s.day=o,s.cash=Math.max(r,s.cash),s.pressureEvent&&(this.overlay="pressure",M.fail(),this.showToast("外部强权敲门事件已立刻触发！")),this.persist(),this.render();return}if(t==="cash1000"||t==="cash5000"){const o=t==="cash5000"?5e3:1e3;s.cash+=o,M.coin(),this.showToast(`GM 发放 +${o}G`),this.persist(),this.render();return}if(t==="rep85"||t==="rep20"){s.rep=t==="rep85"?85:20,M.tick(),this.showToast(`GM 风评已设为 ${s.rep}`),this.persist(),this.render();return}if(t==="spawnBlood"){const o=++s.uidSeq;s.inv[o]={uid:o,id:"w6",dur:3,fake:0,out:!1,origin:"recovered",recycledCount:4,kills:4,bloodStage:2,victims:["铁牙格鲁","独眼罗杰","断剑杰克","酸嘴沃尔"]},s.seenW.w6=!0,M.fanfare(),this.showToast("GM 发放 4 杀传世凶器【嗜血·战锤】至货架！"),this.persist(),this.render();return}if(t==="giveCustomOrder"){const o=s.customers.find(d=>!d.done);if(!o){this.showToast("请先进入柜台开张后再给客人挂定制单！");return}const r=qt[Math.floor(Math.random()*qt.length)];o.customOrder={...r,fulfilled:!1},o.purse=Math.round(o.purse*1.35)+80,M.stamp(),this.overlay=null,this.showToast(`已给第一位客人挂上奇葩定制【${r.title}】！`),this.persist(),this.render();return}if(t==="unlockStyles"){this.meta.totalSeasons=Math.max(1,this.meta.totalSeasons),this.meta.unlockedStyles={classic:!0,fake_lord:!0,bookie:!0,blade_smith:!0},ze(this.meta),M.fanfare(),this.showToast("已永久解锁全部 4 大流派！"),this.render();return}if(t.startsWith("jump")){const o=Number(t.replace("jump",""));if(o>=1&&o<=30){(s.phase==="boot"||s.phase==="prologue"||s.phase==="end")&&(this.state=et(this.meta,!0,this.selectedStyle,[...this.selectedContracts])),this.state.day=o,this.state.skipTutor=!0;const r=Ze(this.state,this.meta);this.morningStock=r.stock,this.morningSelected.clear(),this.servingIdx=null,this.overlay=null,M.door(),this.showToast(`GM 已跳转至第 ${o} 天清晨！`),this.persist(),this.render()}}}}const Ws=document.getElementById("app");Ws&&new Ar(Ws);
