var Xi=Object.defineProperty;var Ji=(e,t,i)=>t in e?Xi(e,t,{enumerable:!0,configurable:!0,writable:!0,value:i}):e[t]=i;var _=(e,t,i)=>Ji(e,typeof t!="symbol"?t+"":t,i);(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))o(s);new MutationObserver(s=>{for(const n of s)if(n.type==="childList")for(const a of n.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&o(a)}).observe(document,{childList:!0,subtree:!0});function i(s){const n={};return s.integrity&&(n.integrity=s.integrity),s.referrerPolicy&&(n.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?n.credentials="include":s.crossOrigin==="anonymous"?n.credentials="omit":n.credentials="same-origin",n}function o(s){if(s.ep)return;s.ep=!0;const n=i(s);fetch(s.href,n)}})();class es{constructor(){_(this,"ctx",null);_(this,"muted",!1)}ensure(){if(this.muted||typeof window>"u")return null;if(!this.ctx){const t=window.AudioContext||window.webkitAudioContext;if(!t)return null;this.ctx=new t}return this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{}),this.ctx}tone(t,i,o="sine",s=.08,n=0,a){const r=this.ensure();if(!r)return;const d=r.currentTime+n,l=r.createOscillator(),c=r.createGain();l.type=o,l.frequency.setValueAtTime(t,d),a!==void 0&&l.frequency.exponentialRampToValueAtTime(Math.max(20,a),d+i),c.gain.setValueAtTime(1e-4,d),c.gain.linearRampToValueAtTime(s,d+.01),c.gain.exponentialRampToValueAtTime(1e-4,d+i),l.connect(c),c.connect(r.destination),l.start(d),l.stop(d+i+.02)}coin(){this.tone(1320,.14,"triangle",.07,0),this.tone(1760,.22,"sine",.06,.06)}tick(){this.tone(540,.035,"square",.025,0,320)}page(){this.tone(260,.08,"triangle",.04,0,420)}door(){this.tone(180,.16,"sine",.06,0,120),this.tone(240,.12,"triangle",.04,.07,190)}stamp(){this.tone(140,.18,"triangle",.1,0,65),this.tone(420,.08,"sine",.04,.05)}clash(){this.tone(680,.09,"sawtooth",.045,0,210)}fail(){this.tone(210,.24,"sawtooth",.06,0,115),this.tone(155,.28,"triangle",.07,.12,85)}fanfare(){this.tone(523,.15,"triangle",.07,0),this.tone(659,.15,"triangle",.07,.12),this.tone(784,.28,"triangle",.08,.24)}}const v=new es,ts={1:"粗劣",2:"普通",3:"精良",4:"史诗",5:"传说"},_e=[{lv:0,key:"real",name:"真货",bookMul:1,realMul:1,seeRate:0,seeSharpRate:0,unlockCost:0,matCost:0,desc:"不贴假标，货真价实"},{lv:1,key:"old",name:"做旧",bookMul:1.6,realMul:.7,seeRate:.1,seeSharpRate:.35,unlockCost:0,matCost:5,desc:"旧铁冒充老货 —— 风险最低，溢价温和"},{lv:2,key:"gild",name:"镀金",bookMul:2.5,realMul:.45,seeRate:.18,seeSharpRate:.5,unlockCost:30,matCost:12,desc:"薄金水糊铁剑 —— 账面翻倍，进塔一碰就卷刃"},{lv:3,key:"master",name:"名匠仿造",bookMul:4,realMul:.25,seeRate:.28,seeSharpRate:.65,unlockCost:75,matCost:24,desc:"真印配废铁 —— 榨干钱袋的终极骗术，他必死在浅层"}],he={0:_e[0],1:_e[1],2:_e[2],3:_e[3]},is={3:.03,4:.06,5:.08},ci=[{id:"w1",name:"生锈匕首",kind:"weapon",q:1,cls:["锐"],el:"无",atk:5,def:0,cost:10,dur:2,ic:"匕",desc:"便宜到令人发指 —— 贴上假标最划算的胚子"},{id:"w2",name:"短猎弓",kind:"weapon",q:2,cls:["锐"],el:"无",atk:10,def:0,cost:22,dur:3,ic:"弓",perk:"bow_range",desc:"远射先手：首层生存检定门槛 −10%"},{id:"w3",name:"铁剑",kind:"weapon",q:2,cls:["锐"],el:"无",atk:12,def:0,cost:26,dur:3,ic:"剑",desc:"塔下最常见的标配长剑，打石像鬼极易弹刀"},{id:"w4",name:"橡木法杖",kind:"weapon",q:2,cls:["法"],el:"火",atk:12,def:0,cost:30,dur:3,ic:"杖",desc:"附火元素，克制骸骨军团，但会被双头犬与熔岩巨像压制"},{id:"w5",name:"深潜灯",kind:"weapon",q:3,cls:["法","钝"],el:"光",atk:14,def:0,cost:65,dur:4,ic:"灯",perk:"lamp",minDay:8,desc:"进 5 层的门票：照破深渊之瞳迷雾并无视 5 层全部抗性"},{id:"w6",name:"战锤",kind:"weapon",q:3,cls:["钝"],el:"无",atk:18,def:0,cost:70,dur:3,ic:"锤",minDay:2,desc:"重钝破壳：敲石像鬼与巫妖的教科书解法"},{id:"w7",name:"冰晶法杖",kind:"weapon",q:3,cls:["法"],el:"冰",atk:20,def:0,cost:88,dur:3,ic:"冰",minDay:4,desc:"寒霜克制：克 3 层双头犬（并破其恐惧必杀）与 8 层熔岩巨像"},{id:"w8",name:"骨牙巨锤",kind:"weapon",q:3,cls:["钝"],el:"暗",atk:22,def:0,cost:100,dur:3,ic:"骨",perk:"dark_pierce",minDay:7,desc:"暗蚀穿透：使目标所有抗性减免效果减半"},{id:"w9",name:"雷神战锤",kind:"weapon",q:4,cls:["钝","法"],el:"雷",atk:30,def:0,cost:155,dur:4,ic:"雷",minDay:11,desc:"钝法双修：雷电不吃常规元素抗性，破深层多面手"},{id:"w10",name:"符文长剑",kind:"weapon",q:4,cls:["锐","法"],el:"雷",atk:28,def:0,cost:175,dur:4,ic:"符",minDay:11,desc:"锐法双修：法术被免疫或沉默时自动切换剑刃路径"},{id:"w11",name:"曙光之刃",kind:"weapon",q:4,cls:["锐"],el:"光",atk:32,def:0,cost:195,dur:4,ic:"曙",minDay:15,desc:"圣光高爆：单点输出极高，克制巫妖、深渊之瞳与美杜莎"},{id:"w12",name:"万象之杖",kind:"weapon",q:5,cls:["锐","钝","法"],el:"光",atk:42,def:0,cost:280,dur:5,ic:"万",perk:"omni",minDay:20,desc:"终局三修神器：锐/钝/法全适配，自动匹配怪物最弱路径并附半破抗性"},{id:"w13",name:"贪婪短剑",kind:"weapon",q:4,cls:["锐"],el:"暗",atk:22,def:0,cost:92,dur:2,ic:"贪",perk:"cursed_greed",blackMarket:!0,minDay:6,desc:"黑市诅咒：客人账面估值 ×1.8，但 3 层起令穿戴者防御 −40%"},{id:"w14",name:"噬魂巨斧",kind:"weapon",q:5,cls:["钝","锐"],el:"暗",atk:46,def:0,cost:240,dur:4,ic:"噬",perk:"cursed_axe",blackMarket:!0,minDay:16,desc:"黑市诅咒：无视一半抗性的恐怖巨斧，但战后回收耐久额外 −1"}],ui=[{id:"a1",name:"旧皮甲",kind:"armor",q:1,cls:["甲"],el:"无",atk:0,def:4,cost:10,dur:2,ic:"破",desc:"聊胜于无的破皮子 —— 凑槽位或给不想让他活太久的人"},{id:"a2",name:"皮甲",kind:"armor",q:2,cls:["甲"],el:"无",atk:0,def:9,cost:24,dur:3,ic:"皮",desc:"规整的基准皮甲，撑过浅层足够"},{id:"a3",name:"锁子甲",kind:"armor",q:3,cls:["甲"],el:"无",atk:0,def:16,cost:58,dur:3,ic:"锁",minDay:3,desc:"细密铁环织成，闯 3–4 层的保底护身符"},{id:"a4",name:"符文布袍",kind:"armor",q:3,cls:["甲"],el:"无",atk:0,def:13,cost:62,dur:3,ic:"袍",perk:"mage_robe",minDay:5,desc:"法师穿戴防御契合 ×1.4，且可抵御 9 层沉默压制"},{id:"a5",name:"秘银胸甲",kind:"armor",q:4,cls:["甲"],el:"无",atk:0,def:25,cost:135,dur:4,ic:"银",minDay:10,desc:"深层与养冠军核心防具，守卫披上它几乎不可击穿"}],hi=[{id:"c1",name:"磨刀石",kind:"item",q:2,cls:[],el:"无",atk:0,def:0,cost:14,dur:1,ic:"磨",eff:"atk",effVal:.22,desc:"一次性消耗：本趟有效攻击 +22%"},{id:"c2",name:"治疗药水",kind:"item",q:2,cls:[],el:"无",atk:0,def:0,cost:18,dur:1,ic:"药",eff:"heal",effVal:8,desc:"一次性消耗：本趟防御 +8，且险胜时不损装备耐久"},{id:"c3",name:"护盾符",kind:"item",q:3,cls:[],el:"无",atk:0,def:0,cost:26,dur:1,ic:"盾",eff:"shield",effVal:14,desc:"一次性消耗：本趟防御 +14，抵挡一次致命生存伤害"},{id:"c4",name:"冰霜符",kind:"item",q:3,cls:[],el:"冰",atk:0,def:0,cost:30,dur:1,ic:"霜",eff:"ice_ward",effVal:1.35,minDay:3,desc:"一次性消耗：免疫恐惧必杀，并对怕冰怪物附加 1.35× 寒霜伤害"},{id:"c5",name:"静心药剂",kind:"item",q:3,cls:[],el:"无",atk:0,def:0,cost:34,dur:1,ic:"静",eff:"calm",effVal:1,minDay:6,desc:"一次性消耗：彻底免疫石化凝视与法器沉默机制"},{id:"c6",name:"传送卷轴",kind:"item",q:4,cls:[],el:"无",atk:0,def:0,cost:42,dur:1,ic:"卷",eff:"escape",effVal:1,minDay:5,desc:"一次性消耗：检定失败不死，立刻传送逃生并带回全部装备"}],le=[...ci,...ui,...hi],A=Object.fromEntries(le.map(e=>[e.id,e])),te=[{floor:1,name:"哥布林群",T:6,K:2,ic:"哥",weak:{钝:1.5},res:{},mech:"",mechDesc:"杂兵成群，谁都能过 —— 死在这里最亏（第 6 天起不回收装备）",drop:0,intel:[{tag:"弱点",short:"钝器 ×1.5",detail:"重棍抡下去比细刀更好清场",fakeText:"「它们最怕细匕首，抡锤子纯属浪费力气。」"},{tag:"抗性",short:"无显著抗性",detail:"随便什么家伙都能砍动",fakeText:"「表皮涂了黑油，普通铁刃根本砍不动。」"},{tag:"机制",short:"一哄而散",detail:"倒下几只其余就逃，威胁极低",fakeText:"「它们会在入口设伏，越往深处走越安全。」"}]},{floor:2,name:"石像鬼",T:18,K:11,ic:"石",weak:{钝:2,法:1.5},res:{锐:.3},mech:"petrify",mechDesc:"锐器弹刀（−70%）；残血石化期间钝/法伤害暴增",drop:55,intel:[{tag:"弱点",short:"钝器 ×2.0 / 法术 ×1.5",detail:"战锤、法杖都能敲碎石壳",fakeText:"「它石头里是空的，拿锋利铁剑一戳就碎。」"},{tag:"抗性",short:"锐器 −70%",detail:"长剑与匕首砍上去只会迸火星",fakeText:"「石像鬼根本没有硬壳，剑刃砍上去加倍疼。」"},{tag:"机制",short:"石化僵直",detail:"残血会短暂石化，此时更容易击碎",fakeText:"「它残血会逃跑，大胆追进下一层就行。」"}]},{floor:3,name:"双头犬",T:32,K:20,ic:"犬",weak:{冰:2},res:{火:.5},mech:"fear",mechDesc:"无冰系武器或冰霜符且未瞬杀时，狂暴恐惧令杀伤 K ×1.8",drop:85,intel:[{tag:"弱点",short:"冰 ×2.0",detail:"寒冰法杖或冰霜符能直接压死它",fakeText:"「双头犬怕火，带上火杖一烧就退。」"},{tag:"抗性",short:"火 −50%",detail:"火焰只会让它更躁动，伤害减半",fakeText:"「它浑身干毛，最怕火攻，绝不吃冰。」"},{tag:"机制",short:"狂暴恐惧",detail:"无冰系压制会触发高额恐惧反扑（K ×1.8）",fakeText:"「两颗头互相撕咬，硬扛三回合它自己就倒了。」"}]},{floor:4,name:"巫妖",T:50,K:32,ic:"妖",weak:{钝:2,光:1.8},res:{锐:.25,法:.25},mech:"summon",mechDesc:"锐器与纯法术均被削弱 75%；低输出拖久会被骷髅海耗死",drop:135,intel:[{tag:"弱点",short:"钝器 ×2.0 / 光 ×1.8",detail:"重锤与圣光是砸碎命匣的正解",fakeText:"「巫妖最怕法术对轰，钝器根本碰不到它。」"},{tag:"抗性",short:"锐器 −75% / 法术 −75%",detail:"普通剑刃与纯法术几乎刮痧",fakeText:"「它没穿护甲，拿长剑或法杖随便一发就倒。」"},{tag:"机制",short:"残血招骸",detail:"输出不足会被召唤骷髅活活围死",fakeText:"「残血时它会跪地求饶，慢慢磨就行。」"}]},{floor:5,name:"深渊之瞳",T:74,K:46,ic:"瞳",weak:{光:2},res:{火:.7,冰:.7,雷:.7,光:.7,暗:.7},mech:"fear",mechDesc:"无「深潜灯」照破迷雾则输出再打五折；携灯无视本层全抗性",drop:215,intel:[{tag:"弱点",short:"光 ×2.0 / 深潜灯破雾",detail:"持深潜灯可完全无视本层迷雾与元素抗性",fakeText:"「千万别点灯，亮光会把深渊之瞳彻底激怒。」"},{tag:"抗性",short:"全元素 −30% + 迷雾 −50%",detail:"不点灯进 5 层等于蒙眼挨打",fakeText:"「这层视野极好，元素法术能打全额伤害。」"},{tag:"机制",short:"凝视恐惧",detail:"无冰霜符压制时凝视会抬高生存威胁（K ×1.35）",fakeText:"「它只是个死靶子，盯着它看也不会受伤。」"}]},{floor:6,name:"骸骨军团",T:96,K:52,ic:"骸",weak:{钝:1.6,火:1.5},res:{锐:.5},mech:"summon",mechDesc:"骨群压境：锐器卡骨减半，钝器与烈火可迅速清场",drop:290,intel:[{tag:"弱点",short:"钝器 ×1.6 / 火 ×1.5",detail:"大锤横扫与火杖灼烧最克骨海",fakeText:"「骨头脆得很，细剑挑断关节最省力。」"},{tag:"抗性",short:"锐器 −50%",detail:"刀剑容易卡在肋骨缝里",fakeText:"「它们不怕钝击，锤子砸上去会弹开。」"},{tag:"机制",short:"波次叠加",detail:"输出不够稳会被尸海耗死",fakeText:"「每次只有三五只散兵，完全不用担心防御。」"}]},{floor:7,name:"石化美杜莎",T:118,K:64,ic:"蛇",weak:{法:1.8,光:1.8},res:{锐:.45,钝:.45},mech:"petrify",mechDesc:"物理减伤 55%；无静心药剂时石化凝视令本层防御 D ×0.72",drop:340,intel:[{tag:"弱点",short:"法术 ×1.8 / 光 ×1.8",detail:"法器与圣光能绕过鳞甲重创她",fakeText:"「美杜莎完全免疫法术，只能贴身硬砍。」"},{tag:"抗性",short:"物理 −55%",detail:"锐器与钝器都被蛇鳞挡去大半",fakeText:"「她的鳞片早脱光了，物理砍上去特别疼。」"},{tag:"机制",short:"石化凝视",detail:"未服静心药剂将被削减 28% 防御",fakeText:"「只要低头冲上去，凝视根本不起作用。」"}]},{floor:8,name:"熔岩巨像",T:140,K:76,ic:"岩",weak:{冰:2},res:{火:.2,钝:.7},mech:"",mechDesc:"烈焰免疫 80%，唯冰霜可令其碎裂",drop:390,intel:[{tag:"弱点",short:"冰 ×2.0",detail:"寒冰系能瞬间浇脆岩壳",fakeText:"「以毒攻毒，用火杖把它烧化就行。」"},{tag:"抗性",short:"火 −80% / 钝器 −30%",detail:"火系几乎归零",fakeText:"「熔岩怕重锤砸击，拿锤子稳过。」"},{tag:"机制",short:"灼热光环",detail:"高杀伤 K，防不够会直接融化",fakeText:"「它动作极慢，根本打不中人，不用穿甲。」"}]},{floor:9,name:"虚空祭司",T:162,K:86,ic:"虚",weak:{钝:1.8},res:{火:.55,冰:.55,雷:.55,光:.55,暗:.55},mech:"silence",mechDesc:"无静心药剂或符文布袍时开场沉默纯法器（法器伤害 ×0.25）",drop:440,intel:[{tag:"弱点",short:"钝器 ×1.8",detail:"重钝物理敲击最克制虚空法盾",fakeText:"「虚空祭司纯靠法术对拼才能赢。」"},{tag:"抗性",short:"全元素 −45%",detail:"一切元素伤害都被虚空吞去近半",fakeText:"「它极其脆弱，所有元素伤害翻倍。」"},{tag:"机制",short:"开场沉默",detail:"未带静心药剂/符文布袍则纯法器瘫痪",fakeText:"「它开场要吟唱六秒，法师正好全技能轰死。」"}]},{floor:10,name:"深渊之心",T:185,K:96,ic:"心",weak:{},res:{锐:.35,钝:.35,法:.35},mech:"fear",mechDesc:"全抗 65% + 恐惧压制（K ×1.25）；图鉴 ≥20 条可大幅削弱抗性并触发破防",drop:550,intel:[{tag:"弱点",short:"全知攻略破防",detail:"集齐 20 条以上图鉴可看穿弱点、削弱其全抗性",fakeText:"「它根本没有防御，冲进去砍一刀就赢。」"},{tag:"抗性",short:"全抗性 65%",detail:"未破防时一切伤害削至三成半；暗属性可再减半",fakeText:"「它抗性极低，普通铁剑都能切开。」"},{tag:"机制",short:"深渊恐惧",detail:"深渊压制 K ×1.25，带冰霜符或顶级防具可稳过",fakeText:"「它只会待在原地发呆，不穿甲也能过。」"}]}];Object.fromEntries(te.map(e=>[e.floor,e]));function pe(e){return e<=4?3:e<=9?4:e<=15?5:e<=21?6:e<=27?7:10}const Ie=[{id:"剑士",code:"sword",av:"剑",color:"#8a5240",atk:8,def:5,magic:0,budget:255,slots:["weapon","armor"],fit:{锐:1.3,钝:1,法:.7,甲:1},mechName:"无短板",baseSummary:"钱袋充裕 · 攻防均衡 · 兵 + 甲",mechSummary:"没花招，但锐器钝器皆可驾驭，最稳的深层胚子"},{id:"守卫",code:"guard",av:"盾",color:"#4c6278",atk:3,def:10,magic:0,budget:225,slots:["weapon","armor","armor"],fit:{锐:.7,钝:1,法:.7,甲:1.3},mechName:"盾击苦战",baseSummary:"钱袋中等 · 防高攻低 · 兵 + 甲 + 甲",mechSummary:"防御的 55% 折算攻击；输出差一口气也能靠盾硬顶苦战通过"},{id:"法师",code:"mage",av:"法",color:"#64528a",atk:2,def:2,magic:10,budget:315,slots:["weapon","armor","item"],fit:{锐:.7,钝:.7,法:1.3,甲:1},mechName:"奥术过载",baseSummary:"钱袋最鼓 · 极高法爆脆身板 · 兵 + 甲 + 符",mechSummary:"起手爆发 ×2.5，极易瞬杀跳过生存检定；一旦秒不掉就会碎"},{id:"盗贼",code:"thief",av:"匕",color:"#487058",atk:7,def:2,magic:0,budget:195,slots:["weapon","item"],fit:{锐:1.3,钝:.7,法:1,甲:.7},mechName:"潜行脱身",baseSummary:"钱袋偏紧 · 高攻无甲 · 兵 + 符",mechSummary:"首遇绝境绕道潜行，再遇才逃（丢半数装备但常顺手摸回情报）"},{id:"游侠",code:"ranger",av:"弓",color:"#786240",atk:6,def:3,magic:2,budget:235,slots:["weapon","armor","item"],fit:{锐:1,钝:.7,法:1.3,甲:1},mechName:"远射风筝",baseSummary:"钱袋中等 · 锐法皆通 · 兵 + 甲 + 符",mechSummary:"拉远距离接战，每层生存检定门槛降低 20%"}],ge=Object.fromEntries(Ie.map(e=>[e.id,e])),Ve=[{id:"贪婪",code:"greed",bgHex:"#8a6f1a",edgeHex:"#c9a227",goodsK:1.45,defGoodsK:1.45,tol:85,freeYields:2,extraSlots:1,amb:1,gull:0,intelK:1.35,intelTol:80,ripTol:0,atkMul:1,killMul:1.5,noInspect:!0,blab:!0,bundleFrenzy:!0,temperLine:"见了好货就挪不开眼，价钱好商量，且爱往兜里塞满。"},{id:"自负",code:"pride",bgHex:"#8a322c",edgeHex:"#b8443c",goodsK:1.22,defGoodsK:1.22,tol:58,freeYields:1,extraSlots:1,amb:2,gull:0,intelK:0,intelTol:0,ripTol:0,atkMul:1.15,killMul:1.35,noArmor:!0,noIntel:!0,hateCheap:!0,temperLine:"只认最体面的家伙 —— 护甲是给胆小鬼穿的，太便宜反而看不起。"},{id:"精明",code:"smart",bgHex:"#3f5a45",edgeHex:"#5c8a63",goodsK:1,defGoodsK:1,tol:45,freeYields:1,extraSlots:0,amb:0,gull:0,intelK:.9,intelTol:45,ripTol:0,atkMul:1,killMul:1.5,sharp:!0,noRip:!0,tipster:!0,temperLine:"从不急着点头，先掂量成色再看价码。"},{id:"谨慎",code:"care",bgHex:"#3f5468",edgeHex:"#5a7a8c",goodsK:.82,defGoodsK:1.12,tol:32,freeYields:0,extraSlots:0,amb:0,gull:2,intelK:1.25,intelTol:99,ripTol:40,atkMul:.95,killMul:1.6,mustIntel:!0,careExpose:!0,temperLine:"买刀剑抠门得很，唯独肯在护身和消息上掏钱。"}],U=Object.fromEntries(Ve.map(e=>[e.id,e])),ss=["断剑杰克","独眼罗杰","抠门汤姆","铁锤巴特","铜板比尔","哑巴格雷","大胡子汉斯","老实霍克","歪帽皮特","急脚尼克","冷脸奥托","瘦猴里奥","瘸腿芬恩","酒鬼布朗","长腿凯特","灰袍莫林","半壶麦尔","憨厚布鲁","笑面维克","瞎砍卡尔","烂盾艾德","吝啬罗宾","破靴山姆","秃头乔治","欠账费利","酸嘴沃尔","铁牙格鲁","逃兵米勒","迷路阿瑟","碎甲诺曼","孤狼雷恩","银发莉娜"],os=["进门先把货架数了一遍，然后才看掌柜","靴子上还沾着上一层的灰，坚称是泥路上蹭的","把钱袋攥出了褶子，还是问了三遍价","推门时把武器举得太高，结结实实敲到了门梁","先问能不能开收据，再问能不能抹零头","斗篷袖口磨得发亮，偏说这是家族传下来的","进门先踢了踢门槛，像是在试木头结不结实","把头盔夹在腋下，一路上压根没戴过","数金币数到一半忘了数到哪，干脆从头再来","对着墙上的价目板点了点头，仿佛真看懂了","腰间挂了三个空皮袋，说万一战利品装不下","进门第一眼先找后门通向哪条巷子","剑鞘上刻着别人的名字，说是酒馆赌赢的","每开口讲价前都要先清两声嗓子","把披风反过来穿，说是里面那面还算体面","问完价又小声确认了一遍，生怕听错了数","靴带系了三回，迈进门还是散着","盯着架上那件泛金光的货看了很久，一言不发","口袋里露出半张酒馆欠条，赶紧又塞了回去","嘴上说是路过，其实这周已经路过了四回","背着把油布伞，可高塔里面从不下雨","握手前先把皮手套摘了，谈完又郑重戴回去","一进门就夸柜台橡木扎实，却不夸架上的货","把名字草草写在手心，临了还是没报出口","总提他师父下过深层，却说不清倒在了哪层","每走两步就回头张望一眼半掩的木门","钱袋瘪得厉害，铜扣却擦得锃亮","腰带挂着七只空药瓶，说是留着装泉水","进门前借着铜灯照了照领口，才推门进来","极其认真地打听塔里到底有没有歇脚的茅房","站在天平前盯了半晌，怀疑你动了砝码手脚","把手按在刀柄上，可那柄刀连刃都没开"],ns=[["剑士","贪婪"],["游侠","谨慎"],["法师","贪婪"]],rs={贪婪:[1,2],自负:[1,2],精明:[2,2],谨慎:[2,2]},as={贪婪:99,自负:99,精明:1,谨慎:1},ls={自负:{tag:"当场折断",line:"「这堆破铁也配跟着我？」他当着你的面把旧家伙掰成两截，头也不回地丢进墙角。"},贪婪:{tag:"寄回残货",line:"「这件先寄你柜台 —— 我下趟还来！」他把身上最寒酸的一件塞回给你，眼睛早盯住了新货。"},精明:{tag:"半价回购",line:"「这件我还护得好好的，按当初成交价的一半 —— {P}G，你收不收？」他报得比你账本还准。",limit:"「一趟只谈一件旧货。」他稳稳按住钱袋。"},谨慎:{tag:"悄悄收起",line:"他一声没吭，只是把旧的那件悄悄拢进斗篷里。等你盘点时，只剩柜台空着。"}},tt={自负:{line:"「记住老子的名号 —— {name}！」他一脚顶开橡木门，嗓门震得烛火直晃。"},谨慎:{line:"「多谢掌柜……呃，我是说，{name} 不该多嘴。」他赶紧把钱袋勒紧。"},精明:{line:'两个小咕噜从他衣兜里摸出一块沾灰的铜牌：<b>{name}</b>。<br><span class="dim-note">你头一回知道他叫什么 —— 也是在名录上用红笔划掉他的那一刻。</span>'}},ds=[{k:"carry",t:"携带件数"},{k:"buy",t:"购买偏好"},{k:"gprice",t:"货物讲价"},{k:"iprice",t:"情报态度"},{k:"fake",t:"赝品反应"},{k:"floor",t:"进塔做派"}],cs={贪婪:{carry:"比职业常规槽多背一件，爱买满",buy:"来者不拒，越买越上头；消息也肯高价收",gprice:"价钱好商量，容忍度极宽",iprice:"转头就到处炫耀 —— 这条行情立刻大跌",fake:"光看卖相不验货",floor:"总想多贪一层，容易冲过头"},自负:{carry:"护甲槽彻底作废，腾出来多带一件攻具/耗材",buy:"绝不穿甲，绝不买情报，只认体面贵货",gprice:"报得太便宜反而觉得你轻视他",iprice:"一概拒收",fake:"按常规眼力掂量",floor:"出手最狠、极易瞬杀，但也最爱死冲深层"},精明:{carry:"严格按职业槽位配装",buy:"只认实货，不接宰客档",gprice:"溢价略高便推回，谈崩让步会当场验货",iprice:"假消息几乎必当场识破；真消息活着回来会分红",fake:"眼毒心细，极易当场掂出猫腻",floor:"极其克制，绝不轻易越过自身极限"},谨慎:{carry:"严格按职业槽位配装",buy:"武器砍价极抠，防具/消耗品和情报却舍得花钱",gprice:"不给免费让步，超底线转身就走",iprice:"消息必买且绝不外传；但假消息会让他死得极深并牵连店誉",fake:"按常规眼力掂量",floor:"平时步步为营，一旦轻信假消息便毫无刹车"}},Lt=30,Jt=[5,10,15,20,25,30],Ce={5:450,10:850,15:1350,20:1850,25:2250,30:2350},us=.012,hs=1.45,fs=2,fi=7,ps=[65,115,125],pi=.6,ks=.78,ms=.92,St=2,bs=.4,Gt=-4,ki=-5,Bt=[{k:.75,name:"友情价",desc:"卖个人情，极易成交"},{k:1,name:"行情价",desc:"公事公办，照规矩来"},{k:1.45,name:"宰客价",desc:"往死里要 —— 成了暴利，崩了白搭"}],gs=130,vs=45,ys=5,xs=.18,Ft=28,$s=9,ei=1,ws=2,Ge=[{min:85,name:"门庭若市",color:"#5c8a63",desc:"塔下人人夸这家铺子稳当，熟客争相登门。",cust:4,buy:5,pk:1.15},{min:70,name:"有口皆碑",color:"#5c8a63",desc:"活着回来的人替你传名 —— 老主顾开始带钱回头。",cust:4,buy:4,pk:1.06},{min:50,name:"过得去",color:"#c9a227",desc:"没人吹捧，也没人骂街。",cust:4,buy:3,pk:1},{min:30,name:"闲话渐起",color:"#c9a227",desc:"酒馆里已经有人嘀咕你卖假货的事。",cust:3,buy:3,pk:.85},{min:20,name:"风评转坏",color:"#b8443c",desc:"客人少了，肯掏的钱也薄了一截。",cust:2,buy:2,pk:.68},{min:0,name:"人人喊打",color:"#b8443c",desc:"门可罗雀 —— 连头一个上门的都带着放大镜试探。",cust:2,buy:2,pk:.5}],R={live:2,liveKind:1,intelTrue:1,volTrue:2,intelFake:-3,volFake:-fi,fakePass:-2,fakeCaught:-6,refuse:-1,pawn:-1,stainCap:40,stainFake:1,stainIntel:2,stainVol:4,clean:2,cleanNeed:3,cleanLow:3,cellar:-1,cellarNeed:3,waryRep:20,warySee:.06,waryChance:.55,vipRep:70,vipPurse:1.28},Ms=[{id:"A",name:"柜 台",tone:"white",desc:"正经生意 —— 名声越响，客流与钱袋越厚"},{id:"B",name:"暗 室",tone:"neutral",desc:"消息生意 —— 整理攻略、安插眼线，谁都需要"},{id:"C",name:"地 窖",tone:"black",desc:"见不得光的活计 —— 只有名声臭下来才搭得起"},{id:"D",name:"铺 面",tone:"neutral",desc:"周转与底牌 —— 省下的金币就是赚到的"}],Ke=[{id:"A1",line:"A",name:"擦亮柜台",cost:500,repMin:45,day:2,desc:"货物讲价容差 <b>×1.5</b> —— 同一件货能吃下更高的价",quote:"一块绒布、一盏油灯。光从你这边打过去，铁器就显得更利。"},{id:"A2",line:"A",name:"雇个伙计",cost:1300,repMin:55,day:6,desc:"每日进货上限 <b>+1</b> · 客人钱袋 <b>+8%</b> · 解锁<b>老客记忆价</b>减负",quote:"伙计帮你记熟客上次肯掏多少钱，省心又多赚。"},{id:"A3",line:"A",name:"金字招牌",cost:2800,repMin:65,day:12,desc:"每日多 <b>1 位</b>客人 · 钱袋再 <b>+8%</b>",quote:"整条塔下街都认这块牌子 —— 名声终于能直接换金币。"},{id:"B0",line:"B",name:"后门暗窗",cost:160,day:4,desc:"解锁<b>地下生死盘口</b> —— 送客进塔前可顺手押注死层/生还，一命三吃！",quote:"在后墙砖缝凿出一掌宽的暗窗，窗外就是后巷地下赌坊的筹码盘。"},{id:"B1",line:"B",name:"装订台",cost:500,day:3,desc:"整册《怪物攻略》售价倍率 <b>×1.45 → ×1.90</b> · 解锁魔改<b>【招怪响铃穗】</b>",quote:"三张散页用火漆装订成册，分量和身价立刻翻了一截。"},{id:"B2",line:"B",name:"线人网",cost:1200,day:7,desc:"客人活着回来也有 <b>50%</b> 带回情报 · 情报商每日可补 <b>2</b> 条",quote:"酒馆里花点小钱，活着走出塔门的人嘴里自然会漏出风声。"},{id:"B3",line:"B",name:"消息铺子",cost:2500,day:13,desc:"情报三档售价 <b>×1.35</b> · 情报容差 <b>+20</b>",quote:"消息卖的不是字，是他心里的怕。铺子越像样，他越肯掏钱。"},{id:"C1",line:"C",name:"做旧炉台",cost:360,repMax:68,day:2,desc:"三档赝品工艺<b>永久免费解锁</b> · 耗材费<b>减半</b> · 解锁魔改<b>【涂油防损蜡】【抹毒锈刃】</b>",quote:"一炉炭灰、几把酸刷。手艺捏在自己手里，不再受外人盘剥。"},{id:"C2",line:"C",name:"镀金熔炉",cost:1150,repMax:50,day:7,desc:"赝品账面再 <b>×1.15</b> · 解锁魔改<b>【招怪响铃穗】【黏手诅咒胶】</b>",quote:"金水薄薄镀上一层，烛火下连老兵都分不出真假。"},{id:"C3",line:"C",name:"仿造名印",cost:2300,repMax:38,day:13,desc:"赝品识破率 <b>×0.7</b> · 骗成风评代价 <b>−2 → −1</b>",quote:"货是假的，印是真的 —— 出了事连工会也说不清。"},{id:"D1",line:"D",name:"暗格金库",cost:820,day:3,desc:"每期房租 <b>−12%</b> · 全季欠租宽限 <b>2 → 3 次</b>",quote:"砖墙里掏出的铁箱。收租官敲门时，你腰杆能挺直三分。"},{id:"D2",line:"D",name:"后门当铺",cost:1650,day:8,desc:"存货变现 <b>四折 → 六二折</b> · 拆设施回收 <b>55%</b> · 封杀少 1 天",quote:"后门那条黑巷，半夜也总有不问来路的收货人。"}],Ot=Object.fromEntries(Ke.map(e=>[e.id,e])),ee={tol:1.5,purse:1.08,volMul:1.9,broker:2,intelP:1.35,intelTol:20,fakeCost:.5,fakeBook:1.15,detect:.7,fakeRep:1,rentCut:.12,pawn:.62,salvage:.4,salvageUp:.55,ban:2,liveIntel:.5,fleeIntel:.25},Ls=[{id:"ev_discount",title:"货郎急着脱手",desc:"后门商队赶着出城，今天所有进货一律 <b>75 折</b>。",minDay:4,kind:"discount"},{id:"ev_rush",title:"酒馆悬赏热潮",desc:"昨晚有人吹嘘在塔里捡了大便宜 —— 今日额外多来 <b>1 位客人</b>，且全员钱袋 <b>+15%</b>。",minDay:6,kind:"rush"},{id:"ev_gargoyle",title:"石像鬼躁动",desc:"2 层异动，工会提高了悬赏：今日倒在 2 层的掉落 <b>+35G</b>，进货必刷一把战锤。",minDay:5,kind:"gargoyle_bounty"},{id:"ev_frost",title:"寒潮袭塔",desc:"塔内寒气外溢，冰系与防寒装备行情走高：今日冰系货品建议价 <b>+25%</b>。",minDay:8,kind:"frost_wave"},{id:"ev_inspect",title:"工会暗探巡街",desc:"工会巡查官敲响柜台，盯着你的账本和地窖门 —— 你打算怎么打发？",minDay:11,kind:"guild_inspect"},{id:"ev_box",title:"无主遗物箱",desc:"抬尸人半夜送来一口带锁铁箱，开口要 <b>85G</b> —— 里面多半躺着一件高阶装备。",minDay:9,kind:"mystery_box"},{id:"ev_rumor",title:"酒馆流言",desc:"一位游吟诗人愿意收 <b>70G</b> 替你在酒馆里唱两首好听的，洗回 <b>+6 风评</b>。",minDay:7,kind:"rumor"}],mi=[{id:"mastermind",name:"幕 后 黑 手",hint:"四张商会密约拼合在一起——原来锁妖塔本就是商会拉动装备内需的绞肉机，而今整条塔下街改姓了你。",tip:"跨季集齐 4 张商会密约残页并撑满 30 天解锁隐藏终极结局。",legacyReward:6},{id:"champion",name:"深 渊 的 另 一 边",hint:"卖了三十天的死人，最后靠一个活人把塔走穿了。",tip:"让同一个携装出征的活人连胜五次，并在第 28 天踏穿第 10 层。",legacyReward:5},{id:"godfather",name:"暗 街 教 父",hint:"塔下街不再有人骂你黑心——因为没人敢。凶器挂满木墙，赌盘听你号令，连收租官进门都得先鞠一躬。",tip:"走黑道极恶路线（风评 ≤ 35）且建成 ≥ 2 项地窖设施，并满足盘口盈利 ≥ 600G 或供奉 ≥ 1 件传世凶器。",legacyReward:4},{id:"abyss",name:"深 渊 攻 略",hint:"你比高塔更了解高塔。",tip:"集齐至少 22 条怪物情报，把塔里的秘密全部装进册子。",legacyReward:3},{id:"estate",name:"黑 店 之 名",hint:"钱花出去才是店，攥在手里只是数字。",tip:"建成至少 7 项后屋设施，让这间铺子名震塔下。",legacyReward:3},{id:"buyout",name:"金 盆 洗 手",hint:"攒够一笔横财，把这家铺子盘了出去。",tip:"第 30 天交完终期房租后，手上留存至少 6,000G。",legacyReward:2},{id:"plain",name:"平 淡 收 摊",hint:"没发大财，也没被封门，高塔依然矗立。",tip:"撑过完整的三十个日夜。",legacyReward:1},{id:"bust",name:"查 封",hint:"交不出房租，工会把铁锁挂上了橡木门。",tip:"别让金箱在收租日见底。",legacyReward:1}],bi=[{id:"extraStock",name:"加宽货架",cost:2,desc:"清晨进货可选货品 6 → 7 件"},{id:"startCash",name:"祖传私房钱",cost:2,desc:"开局初始金币 380G → 480G"},{id:"memoryPrice",name:"老账房记性",cost:2,desc:"开局即记住老客上次成交价（无需等雇伙计）"},{id:"craftMastery",name:"镀金旧手艺",cost:3,desc:"开局即解锁「镀金」工艺，省去 30G 解锁费"},{id:"blackMarket",name:"黑市暗线",cost:4,desc:"解锁 2 件黑市诅咒武器进入进货池（贪婪短剑 / 噬魂巨斧）"},{id:"upgradeDiscount",name:"熟人包工队",cost:4,desc:"所有后屋设施建造费用永久 −10%"}],Ss={sell:"卖 货",intel:"情 报",vol:"整 册",fake:"赝 品",buy:"进 货",pawn:"典 当",up:"后 屋",rent:"房 租",drop:"回 收",exped:"出 征",rep:"名 声",event:"风 声",bet:"盘 口",mod:"魔 改",gollum:"咕 噜",loan:"赊 账",misc:"杂 项"};function K(e,t,i){return Math.max(t,Math.min(i,e))}function Z(e,t=Math.random){return e[Math.floor(t()*e.length)]}function ie(e,t){const i=e.inv[t];return i?A[i.id]:void 0}function oe(e){return Object.values(e.inv).filter(t=>!t.out)}function z(e,t){var i;return((i=e.inv[t])==null?void 0:i.fake)??0}function ue(e){let t=0;for(const i of Object.values(e.codex))for(const o of i)o&&t++;return t}function Nt(e,t){const i=e.codex[t];return!!(i&&i[0]&&i[1]&&i[2])}function ve(e){return!e.skipTutor&&e.day<=1}function gi(e){return!e.skipTutor&&e.day<=2}function N(e,t){return!!e.up[t]}function He(e){return Object.values(e.up).filter(Boolean).length}function mt(e,t){let i=0;for(const[o,s]of Object.entries(e.up))s&&o.startsWith(t)&&i++;return i}function Ts(e){return N(e,"A1")?ee.tol:1}function _s(e){return N(e,"A2")?1:0}function Cs(e){return(N(e,"A2")?ee.purse:1)*(N(e,"A3")?ee.purse:1)}function Gs(e){return N(e,"A3")?1:0}function Bs(e){return N(e,"B1")?ee.volMul:hs}function vi(e){return N(e,"B2")?ee.broker:1}function yi(e){return N(e,"B3")?ee.intelP:1}function Ps(e){return N(e,"B3")?ee.intelTol:0}function Is(e){return N(e,"C1")?ee.fakeCost:1}function Ds(e){return N(e,"C2")?ee.fakeBook:1}function Es(e){return N(e,"C3")?ee.detect:1}function xi(e){return N(e,"C3")?ee.fakeRep:Math.abs(R.fakePass)}function dt(e){return N(e,"D1")?1-ee.rentCut:1}function jt(e){return N(e,"D2")?ee.pawn:.4}function We(e){return 2+(N(e,"D1")?1:0)}function ti(e){return N(e,"D2")?ee.ban:3}function $i(e){return N(e,"D2")?ee.salvageUp:ee.salvage}function Ut(e,t){return t!=null&&t.perks.upgradeDiscount?Math.round(e*.9):e}function bt(e){for(let t=0;t<Ge.length;t++)if(e>=Ge[t].min)return t;return Ge.length-1}function wi(e){return Ge[bt(e.rep)]}function gt(e){return 100-Math.min(R.stainCap,e.stain)}function Mi(e){return e.rep<R.waryRep}function Zt(e){var m,L,g,p,f;const t=wi(e),i=((m=e.dayEvent)==null?void 0:m.kind)==="rush"?1:0,o=((L=e.dayEvent)==null?void 0:L.kind)==="rush"?1.15:1,s=e.day===8||e.day===9?1:0,n=e.day===8||e.day===9?1.2:e.day===24?1.25:1,a=(g=e.gollum)!=null&&g.extraGreedTomorrow?1:0,r=1+Math.min(3,((p=e.enshrined)==null?void 0:p.length)??0)*.08,d=(f=e.contracts)!=null&&f.includes("loan_street")?.8:1,l=!e.skipTutor&&e.day===1,c=l?2:e.originStyle==="blade_smith"?1:t.buy+_s(e),u=e.rep<=35||e.originStyle==="fake_lord",h=!l&&e.day>=5&&u?3:0,k=e.originStyle==="fake_lord"?Math.max(.85,t.pk):u&&e.day>=5?Math.max(.78,t.pk):t.pk;return{cust:l?3:Math.max(h,t.cust)+Gs(e)+i+s+a,buy:c,pk:k*Cs(e)*o*n*r*d}}function As(e){return 1+Math.max(0,e-1)*us}function Pt(e){for(let i=e.day;i<=30;i++)if(!(i===e.day&&e.phase!=="rent")&&Ce[i]){const o=Math.round(Ce[i]*dt(e));return{day:i,base:o,due:o+e.debt}}const t=Math.round(Ce[30]*dt(e));return{day:30,base:t,due:t+e.debt}}function Li(e){return gs+e*vs}function ot(e){return ps[e]??65}function Si(e){return e<=0?1:e===1?.7:.4}function Qe(e,t){return e.roster.find(i=>i.rid===t)}function re(e,t){return t?Qe(e,t.rid):void 0}function Ye(e){return e&&e.known?e.name:"陌生的"}function Fe(e,t){return Ye(re(e,t))}function Y(e,t){return t?`${Fe(e,t)} · ${t.cls}·${t.trait}`:""}function M(e,t){const i={d:e.day,k:t.k,t:t.t,v:t.v??0,r:t.r??0,who:t.who??"",note:t.note??"",journalOnly:t.journalOnly};t.journalOnly||e.ledger.push(i),e.journal.push(i)}function $e(e,t){if(t<=0)return;e.stain+=t;const i=gt(e);e.rep>i&&(e.rep=i)}function F(e,t,i,o=""){if(!t||e.originStyle==="fake_lord"&&t>0)return 0;const s=gt(e),n=Math.min(e.rep,s);e.rep=K(n+t,0,s);const a=Math.round((e.rep-n)*100)/100;return Math.abs(a)>=.01&&(e.repLog.push({v:a,t:i}),M(e,{k:"rep",t:i,v:0,r:a,who:o,journalOnly:!0})),a}function me(e,t){e.unlockedRows[t]||(e.unlockedRows[t]=e.day)}function Ti(e,t,i=null){const o=ge[t.cls],s=U[t.trait],n=o.slots.map(d=>({kind:d,uid:null,dead:!!(s.noArmor&&d==="armor")}));for(let d=0;d<s.extraSlots;d++)n.push({kind:"any",uid:null,dead:!1});const a=i!==null?[...t.bought,i]:[...t.bought],r=[];for(const d of a){const l=ie(e,d);if(!l)continue;const c=n.find(u=>!u.dead&&u.kind===l.kind&&u.uid===null);c?c.uid=d:r.push(d)}for(const d of r){const l=ie(e,d);if(!l||s.noArmor&&l.kind==="armor")continue;const c=n.find(u=>!u.dead&&u.kind==="any"&&u.uid===null);c&&(c.uid=d)}return n}function vt(e,t,i){return U[t.trait].noArmor&&i.kind==="armor"?!1:Ti(e,t,null).some(n=>!n.dead&&n.uid===null&&(n.kind===i.kind||n.kind==="any"))}function Rs(e,t){return U[e.trait].noArmor&&t.kind==="armor"?"他不穿甲":"带不下"}function qs(e,t){const i=ge[t];if(e.kind==="weapon"){let o=0;for(const s of e.cls)o=Math.max(o,e.atk*(i.fit[s]??1));return e.perk==="cursed_greed"&&(o*=1.8),o}if(e.kind==="armor"){const o=e.perk==="mage_robe"&&t==="法师"?1.4:i.fit.甲??1;return e.def*o}return e.cost*.65}function Fs(e,t,i,o){const s=o!==void 0?z(e,o):0,a=he[s].bookMul;return qs(t,i)*a*(a>1?Ds(e):1)}function _i(e,t,i,o){var n;let s=Fs(e,t,i,o);return((n=e.dayEvent)==null?void 0:n.kind)==="frost_wave"&&t.el==="冰"&&(s*=1.25),Math.max(8,Math.round(s*4.5))}function Os(e,t,i){const o=z(e,t);if(o===0)return 0;const s=U[i];if(s.noInspect)return 0;const n=he[o];let a=s.sharp?n.seeSharpRate:n.seeRate;Mi(e)&&(a+=R.warySee);const r=ie(e,t),d=r?is[r.q]??0:0;return K((a-d)*Es(e),.015,.95)}function Ci(e,t,i,o){const s=`${t}-${i}`,n=U[o],a=e.intelSold[s]??0,r=e.intelBlab[s]?pi:1,d=e.hotIntelFloor===t?1.4:1;return Math.round(ot(i)*Si(a)*r*(n.intelK||1)*yi(e)*d)}function Gi(e,t){if(!Nt(e,t))return 0;const i=e.volSold[t]??0,o=e.volBlab[t]?pi:1,s=e.hotIntelFloor===t?1.4:1,n=ot(0)+ot(1)+ot(2);return Math.round(n*Bs(e)*Si(i)*o*yi(e)*s)}const Bi={floor:0,name:"无特性假想怪",T:0,K:0,ic:"",weak:{},res:{},mech:"",mechDesc:"",drop:0,intel:[{tag:"弱点",short:"",detail:"",fakeText:""},{tag:"抗性",short:"",detail:"",fakeText:""},{tag:"机制",short:"",detail:"",fakeText:""}]};function be(e,t){const i=[];for(const o of t.bought){const s=ie(e,o);s&&i.push({uid:o,g:s})}return i}function Ns(e,t){if(!t)return 1;const i=ue(e),s=1+Math.floor(i/3)*.03;return i>=20?s*1.25:s}function ke(e,t,i){return be(e,t).some(({g:o})=>o.kind==="item"&&o.eff===i)}function xe(e,t,i){return be(e,t).some(({g:o})=>o.perk===i)}function js(e,t){return be(e,t).some(({g:i})=>i.el==="冰"||i.perk==="omni"||i.kind==="item"&&i.eff==="ice_ward")}function Ht(e,t,i=Bi){const o=ge[t.cls];let s=o.def,n=!1;for(const{uid:a,g:r}of be(e,t)){const d=he[z(e,a)].realMul;if(r.kind==="armor"){const l=r.perk==="mage_robe"&&t.cls==="法师"?1.4:o.fit.甲??1;s+=r.def*l*d}r.kind==="item"&&(r.eff==="def"||r.eff==="heal"||r.eff==="shield")&&(s+=r.effVal??0),r.perk==="cursed_greed"&&(n=!0)}return n&&i.floor>=3&&(s*=.6),i.floor===7&&i.mech==="petrify"&&!ke(e,t,"calm")&&(s*=.72),s}function It(e,t,i=Bi,o=!1){const s=ge[t.cls],n=U[t.trait],a=xe(e,t,"lamp")||xe(e,t,"omni"),r=ke(e,t,"calm")||xe(e,t,"mage_robe"),d=ke(e,t,"ice_ward"),l=t.champ&&ue(e)>=20&&i.floor===10;let c=Math.max(s.atk,s.magic);for(const{uid:h,g:k}of be(e,t)){if(k.kind!=="weapon")continue;const m=e.inv[h],L=he[z(e,h)].realMul,g=(m==null?void 0:m.bonusAtk)??0,p=k.perk==="dark_pierce"||k.perk==="omni"||k.perk==="cursed_axe";for(const f of k.cls){if(f==="甲")continue;const x=(f==="法"?s.magic:s.atk)+(k.atk+g)*(s.fit[f]??1)*L;let $=1;if((m==null?void 0:m.mod)==="rust_poison"&&i.floor>0&&($*=i.floor===1?1.5:.55),i.weak[f]&&($*=i.weak[f]),k.perk==="omni"){let T=1;for(const B of["火","冰","雷","光","暗"])i.weak[B]&&i.weak[B]>T&&(T=i.weak[B]);$*=T}else if(k.el!=="无"){if(i.weak[k.el])$*=i.weak[k.el];else if(i.res[k.el]&&!(i.floor===5&&a)){const T=i.res[k.el];$*=p?1-(1-T)*.5:T}}if(i.res[f]&&!(i.floor===5&&a)){let T=i.res[f];l&&(T=.78),$*=p?1-(1-T)*.5:T}i.floor===9&&i.mech==="silence"&&f==="法"&&!r&&($*=.25),i.floor===5&&!a&&($*=.5),c=Math.max(c,x*$)}}if(s.mechName==="盾击苦战"){let h=s.atk+Ht(e,t,i)*.55;i.floor===10?h*=l?.65:.45:i.floor===5&&!a&&(h*=.65),c=Math.max(c,h)}let u=1;for(const{g:h}of be(e,t))h.kind==="item"&&h.eff==="atk"&&(u*=1+(h.effVal??.22));return d&&i.weak.冰&&(u*=1.35),c*=u,o&&s.mechName==="奥术过载"&&(c*=2.5),c*n.atkMul}function nt(e,t){const i=ge[t.cls],o=U[t.trait];let s=Math.max(i.atk,i.magic);for(const{uid:n,g:a}of be(e,t)){if(a.kind!=="weapon")continue;const r=he[z(e,n)].bookMul,d=a.perk==="cursed_greed"?1.8:1;for(const l of a.cls){if(l==="甲")continue;const c=(l==="法"?i.magic:i.atk)+a.atk*(i.fit[l]??1)*r*d;s=Math.max(s,c)}}return i.mechName==="盾击苦战"&&(s=Math.max(s,i.atk+ze(e,t)*.55)),s*o.atkMul}function ze(e,t){const i=ge[t.cls];let o=i.def;for(const{uid:s,g:n}of be(e,t)){const a=he[z(e,s)].bookMul;if(n.kind==="armor"){const r=n.perk==="mage_robe"&&t.cls==="法师"?1.4:i.fit.甲??1;o+=n.def*r*a}n.kind==="item"&&(n.eff==="def"||n.eff==="heal"||n.eff==="shield")&&(o+=n.effVal??0)}return o}function Oe(e,t,i){const o=pe(e);let s=0,n=0;for(let a=1;a<=o;a++){const r=te[a-1];if(t>=r.T)s=a;else break}for(let a=1;a<=o;a++){const r=te[a-1];if(i>=r.K)n=a;else break}return{a:s,d:n,min:Math.min(s,n)}}function Us(e,t){var Ee,Ae;const i=ge[t.cls],o=U[t.trait],s=pe(e.day),n=!!(t.champ&&e.day>=Ft),a=(1+(t.grow||0))*Ns(e,t.champ),r=o.killMul||1.5,d=ke(e,t,"escape"),l=ke(e,t,"shield"),c=ke(e,t,"heal"),u=js(e,t),h=ke(e,t,"calm")||xe(e,t,"mage_robe"),k=xe(e,t,"lamp")||xe(e,t,"omni"),m=xe(e,t,"bow_range"),L=t.bought.some(O=>{var W;return((W=e.inv[O])==null?void 0:W.mod)==="bell"}),g=(Ee=e.contracts)!=null&&Ee.includes("blood_moon")?1.15:1;let p=0,f=l,x=!1,$=!1,T=!1,B=!1,H=!1,I=0;const C=[];for(let O=1;O<=s;O++){const W=te[O-1],Le=It(e,t,W,!1)*a,Re=It(e,t,W,!0)*a,Se=Ht(e,t,W)*a,S=[];let E=i.mechName==="远射风筝"?.8:1;m&&O===1&&(E*=.9);const j=Math.round(W.T*g);let J=Math.round(W.K*g);O===3&&W.mech==="fear"&&(u?S.push("寒霜压制了双头犬的恐惧狂暴"):(J=Math.round(J*1.8),S.push("无冰系压制！双头犬狂暴恐惧（杀伤 ×1.8）"))),O===5&&(k?S.push("深潜灯照破迷雾，无视全抗性"):S.push("未持深潜灯，迷雾令攻击折半"),ke(e,t,"ice_ward")||(J=Math.round(J*1.35))),O===7&&W.mech==="petrify"&&(h?S.push("静心药剂免疫了美杜莎石化凝视"):S.push("石化凝视生效，防御大幅下降")),O===9&&W.mech==="silence"&&(h?S.push("抵御了虚空祭司的法器沉默"):S.push("开场沉默！纯法器伤害骤降")),O===10&&(t.champ&&ue(e)>=20&&S.push("《深渊攻略》生效：识破深渊之心抗性！"),ke(e,t,"ice_ward")?S.push("冰霜符挡住了深渊恐惧压制"):J=Math.round(J*1.25));for(const{g:se}of be(e,t))if(se.kind==="weapon"){if(se.cls.some(ce=>ce!=="甲"&&W.res[ce])){S.push(`${se.name}被${W.name}抗性克制，频频弹刀`);break}if(se.cls.some(ce=>ce!=="甲"&&W.weak[ce])||se.el!=="无"&&W.weak[se.el]){S.push(`${se.name}命中弱点，打出重创！`);break}}let G;if(Re>=j*r?G="kill":Le>=j?Se>=J*E?G="pass":Se>=J*.6*E?(G="win",c?S.push("治疗药水稳住了伤势"):H=!0):f?(f=!1,x=!0,G="win",S.push("护盾符碎裂，硬生生挡下致命一击！")):G="die":Le>=j*.6&&i.mechName==="盾击苦战"?(G="grit",S.push("举盾苦战硬顶过去")):G="die",G==="die"&&i.mechName==="潜行脱身"&&p===0&&(G="sneak",p=1,S.push("盗贼借阴影绕过险境")),G==="die"&&d&&(G="escape",B=!0,$=!0,S.push("撕开传送卷轴！带走全部装备瞬间逃生")),G==="die"&&i.mechName==="潜行脱身"&&p>0&&(G="flee",T=!0,S.push("再遇强敌，脚底抹油丢下一半货逃回")),C.push({floor:O,monsterName:W.name,T:j,K:J,A:Math.round(Le*10)/10,Ab:Math.round(Re*10)/10,D:Math.round(Se*10)/10,res:G,notes:S}),G==="die"||G==="flee"||G==="escape")break;I=O}const b=t.bought.some(O=>z(e,O)===0),w=t.bought.some(O=>z(e,O)>0),P=l||c||t.bought.some(O=>{const W=ie(e,O);return(W==null?void 0:W.kind)==="armor"&&z(e,O)===0}),V=Oe(e.day,nt(e,t)*a,ze(e,t)*a);let D=o.amb;t.trait==="贪婪"&&b&&!w&&P&&!((Ae=t.intel)!=null&&Ae.fake)&&(D=Math.max(0,D-1));let q;if(n)q=s;else if(t.intel&&!t.intel.fake)q=I;else if(t.intel&&t.intel.fake){const O=t.intel.vol?fs:1;q=Math.max(I,V.min)+o.amb+O+o.gull}else w?q=Math.max(I+1,V.min+D):q=I+D;if(L&&!n&&q<s){q=Math.min(s,Math.max(q+1,I+1));const O=C[C.length-1];O&&O.notes.push("招怪响铃穗一路作响，把他硬引向更深一层！")}q=Math.max(1,Math.min(s,q));const X=B||T||q<=I,Me=X?0:Math.min(I+1,s),Je=X&&!T&&!B?C.filter(O=>O.floor<=q):C,De=!!(n&&s>=10&&I>=10&&X&&!T&&!B);return{steps:Je,reach:I,target:q,alive:X,fled:T,escaped:B,deadFloor:Me,open:s,champFinal:n,champWin:De,champLose:!!(n&&!De),usedShield:x,usedEscape:$,hadWinWithoutHeal:H}}const ct=[{id:"wax",name:"涂油防损蜡",cost:18,reqUps:["C1"],reqText:"需后屋【做旧炉台】",short:"回收免扣耐久",desc:"下次被小咕噜从塔底扒回来时不损耗耐久，摇钱树无限循环！"},{id:"rust_poison",name:"抹毒锈刃",cost:22,reqUps:["C1"],reqText:"需后屋【做旧炉台】",short:"1层×1.5 · 2层起×0.55",desc:"首层稳过不白死门口，进 2 层起武器脆裂伤害折半，精准控死收钱！"},{id:"bell",name:"招怪响铃穗",cost:25,reqUps:["B1","C2"],reqText:"需【装订台】或【镀金熔炉】",short:"强推多冲1层",desc:"进塔铛啷作响惊动强敌，强迫穿戴者野心 +1 层（专克怕死的精明/谨慎！）"},{id:"glue",name:"黏手诅咒胶",cost:28,reqUps:["C2"],reqText:"需后屋【镀金熔炉】",short:"防换装 · 逃跑必掉回",desc:"客人以旧换新时脱不下来，且盗贼逃跑时 100% 完整遗落回店。"}],Xe=Object.fromEntries(ct.map(e=>[e.id,e])),Zs=[{id:"scavenge",name:"塔底捡破烂",desc:"日终带回 25~70G 散碎铜板，25% 顺手摸回残缺装备"},{id:"guard_loot",name:"盯紧后门扒尸",desc:"今日阵亡回收装备 45% 概率手脚麻利免扣耐久"},{id:"flyer",name:"暗巷贴黑广告",desc:"明日额外招来 1 位贪婪肥羊（略增被暗访/无赖盯上概率）"}],Hs=[{id:"scout",name:"酒馆蹲点放风",desc:"明日清晨递来密报：标红商会暗访打假员并预告大肥羊"},{id:"polish",name:"擦亮招牌洗白",desc:"替铺子在街坊里美言几句，日终风评 +2（假牙套 +3）"},{id:"eavesdrop",name:"偷翻残页抄录",desc:"45% 概率从醉汉嘴里套出 1 条未收录怪物情报"}],Pi=[{id:"g_lockpick",owner:"paw",ownerName:"灰爪",name:"撬锁铁丝",cost:160,desc:"阵亡客人掉落金币永久 <b>+25%</b>",quote:"再紧的死人钱袋也挡不住灰爪三秒。"},{id:"g_pencil",owner:"tooth",ownerName:"金牙",name:"记账小炭笔",cost:180,desc:"永久解锁所有老客的<b>记忆成交价</b>（黑道也能用！）",quote:"咬完金币顺手在墙根画个道道。"},{id:"g_sack",owner:"paw",ownerName:"灰爪",name:"暗夜大麻袋",cost:280,desc:"第 6 天起死在 1 层的客人也有 <b>70%</b> 概率把装备偷扒回来",quote:"趁抬尸人打盹，套上麻袋就往后巷拖。"},{id:"g_goldteeth",owner:"tooth",ownerName:"金牙",name:"镀金假牙套",cost:300,desc:"每日首客钱袋 <b>+15%</b> · 擦亮招牌回风评 <b>+2 → +3</b>",quote:"咧嘴一笑满口金光，看着像正经大商号。"},{id:"g_smoke",owner:"paw",ownerName:"灰爪",name:"臭鼬烟雾弹",cost:340,desc:"遇暗访罚款或帮派勒索时，破财金额永久<b>减半</b>",quote:"噗嗤一声满屋熏烟，趁乱只扔一半铜板。"},{id:"g_cart",owner:"paw",ownerName:"灰爪",name:"铁皮小推车",cost:460,desc:"灰爪「塔底捡破烂」金币收益翻倍，且高概率带回精良残货",quote:"一趟能拉俩大汉，轮子嘎吱响得欢。"},{id:"g_coat",owner:"both",ownerName:"双崽叠罗汉",name:"假胡子与风衣",cost:520,desc:"金牙蹲点放风时 <b>100%</b> 顺手带回 1 条未收录怪物情报",quote:"两只叠一起扮成矮胖老兵，酒馆里竟没人识破！"},{id:"g_horn",owner:"both",ownerName:"双崽合作",name:"红漆大喇叭",cost:680,desc:"每日免费激活 1 次「喊价热推」：令架上一件货当日建议价 <b>+25%</b>",quote:"「跳楼价！屠龙宝剑最后一把！」震得塔窗直晃。"}],Ws=Object.fromEntries(Pi.map(e=>[e.id,e])),Dt=[{id:"enc_veteran_pawn",polarity:"pos",title:"落魄老兵典当脏物",speaker:"独臂老兵",cls:"守卫",trait:"谨慎",summary:"3 折狠收残装，或 6 折实诚收货顺带套出免费怪物情报。"},{id:"enc_bard_hype",polarity:"pos",title:"酒馆诗人接私活",speaker:"醉眼吟游诗人",cls:"游侠",trait:"贪婪",summary:"花 75G 买热搜编段子，令指定武器全城爆火溢价 +35%。"},{id:"enc_noble_flex",polarity:"pos",title:"贵族公子扫货摆阔",speaker:"镀金公子哥",cls:"剑士",trait:"自负",summary:"只认最贵不验真假，以 1.45× 溢价秒收架上最贵货品。"},{id:"enc_alchemist_swap",polarity:"pos",title:"行脚炼金匠换材料",speaker:"灰袍炼金匠",cls:"法师",trait:"精明",summary:"用一件沾灰回收旧货，换两件保命消耗品。"},{id:"enc_banner_gift",polarity:"pos",title:"幸存老客送锦旗",speaker:"满脸绷带的大侠",cls:"剑士",trait:"谨慎",summary:"活着回来的客人登门道谢：拿 90G 谢礼或假清高换大涨风评。"},{id:"enc_black_robe",polarity:"pos",title:"神秘黑袍人留孤品",speaker:"暗巷黑袍商",cls:"盗贼",trait:"精明",summary:"低价收进黑市违禁诅咒武器，暗藏商会密约线索。"},{id:"enc_avenger",polarity:"neg",title:"死者家属上门寻仇",speaker:"红眼复仇亲属",cls:"剑士",trait:"自负",summary:"质问死在塔里的亲人为何惨死——甩锅、封口、恶名吓走，或骗他也进塔团聚！"},{id:"enc_auditor_tip",polarity:"neg",title:"商会稽查暗访突袭",speaker:"神秘便衣客",cls:"守卫",trait:"精明",summary:"今天队列中混入了商会暗访打假员，卖真货过关有赏、卖假货当场重罚！"},{id:"enc_loan_shark",polarity:"neg",title:"穷鬼求签卖身赊账",speaker:"身无分文的亡命徒",cls:"盗贼",trait:"贪婪",summary:"0 元赊走武器签契约：活着双倍还钱，死了祖传金戒归你！"},{id:"enc_thug_extort",polarity:"neg",title:"黑蛇帮泼皮收保护费",speaker:"刀疤泼皮",cls:"盗贼",trait:"自负",summary:"破财消灾、塞把破假货打发他去送死，或黑道恶名直接镇住！"},{id:"enc_dark_bounty",polarity:"neg",title:"地下帮派暗花黑单",speaker:"蒙面传话人",cls:"游侠",trait:"精明",summary:"帮派出 220G 暗花，要求今天把指定狂妄大侠坑死在塔里。"},{id:"enc_rival_rumor",polarity:"neg",title:"隔壁良心铺子散谣言",speaker:"碎嘴街坊",cls:"法师",trait:"谨慎",summary:"雇小咕噜半夜涂黑对手招牌反涨风评，或忍气吞声降价促销。"}],Te=[{id:"classic",name:"角落老掌柜",tag:"均衡标准",unlockHint:"默认解锁",pros:"全系统均衡开局，黑白双道自由转型。",cons:"无额外初始特权。"},{id:"fake_lord",name:"假货教父",tag:"极恶造假",unlockHint:"完成任意 1 季解锁",pros:"三档赝品工艺全免费且零耗材费！开局即走黑道，暗街买手首日就爱上门。",cons:"初始风评仅 35，且卖真货/活着回来不再涨风评。"},{id:"bookie",name:"地下大庄家",tag:"控盘操盘",unlockHint:"盘口累计盈利 ≥ 600G 解锁",pros:"开局自带【后门暗窗】，盘口押注上限翻倍且赔率额外 +30%！",cons:"商品直接售价强制打 75 折——靠精准控死操盘赚大钱！"},{id:"blade_smith",name:"养蛊铸剑师",tag:"饮血神兵",unlockHint:"觉醒 1 件传世凶器解锁",pros:"精良以上武器每克死 1 人不掉耐久，反而永久 +4 真实攻击力！",cons:"清晨货郎每天最多只给你进 1 件新货，全靠养凶器雪球。"}];Object.fromEntries(Te.map(e=>[e.id,e]));const Ii=[{id:"strict_audit",name:"《严打条例》",bonusPct:30,desc:"商会暗访打假员概率翻倍，但真货成交基础价 +15% · 终局传承点 +30%"},{id:"blood_moon",name:"《血月高塔》",bonusPct:30,desc:"所有怪物威胁与杀伤 +15%，但阵亡掉落金币 +40% · 终局传承点 +30%"},{id:"loan_street",name:"《高利贷街区》",bonusPct:30,desc:"所有客人初始钱袋 −20%，但允许对钱袋见底的客人直接签高利贷赊账 · 终局传承点 +30%"}],Et=[{id:"clue_audit",title:"残页一 · 稽查官的回扣单",source:"通过一次商会暗访打假员考验",text:"“塔下黑店的罚款，七成流进了商会元老的私人酒窖。”"},{id:"clue_veteran",title:"残页二 · 染血的补给清单",source:"从老兵典当或黑袍人处淘得",text:"“锁妖塔第 2 层石像鬼的铁皮，居然印着王城商会锻造厂的批次号……”"},{id:"clue_act3",title:"残页三 · 清算夜的密信",source:"度过第 24 天宿敌清算夜",text:"“怪物根本清不完——只要赏金榜还挂着，商会每天就往塔底补货。”"},{id:"clue_abyss",title:"残页四 · 深渊底部的账簿",source:"达成任意高阶终局（冠军/暗街教父/深渊攻略）",text:"“高塔不是天灾，是一座永不停转的合法绞肉机。而你，终于成了最大的股东。”"}],zs=["二","三","四","五","六","七","八","九","十"];function Di(e,t,i){if(!e.length){e.push(...t);for(let o=e.length-1;o>0;o--){const s=Math.floor(i()*(o+1)),n=e[o];e[o]=e[s],e[s]=n}}return e.shift()}function Vs(e,t=Math.random){const i=Di(e.nameDeck,ss,t);let o=i,s=0;for(;e.roster.some(n=>n.name===o);)o=`${i}·${zs[s]??s+2}`,s++;return o}function fe(e,t,i,o=0,s=Math.random){const n=t??Z(Ie,s).id,a=i??Z(Ve,s).id,r={rid:++e.rosterSeq,name:Vs(e,s),impression:Di(e.impDeck,os,s),cls:n,trait:a,known:!1,recorded:!1,dead:!1,status:"active",appears:0,visits:0,lastDay:0,nextDay:o||e.day,fixedDay:o,streak:0,grow:0,champ:!1,sealedDay:0,deadFloor:0,lastPaidByGoods:{},gear:[]};return e.roster.push(r),r}function Ks(e,t=Math.random){e.roster.length||ns.forEach(([o,s],n)=>{fe(e,o,s,n+1,t)});let i=e.roster.filter(o=>o.status==="active"&&!o.dead).length;for(;i<$s;)fe(e,void 0,void 0,0,t),i++}function Tt(e,t,i=Math.random){const[o,s]=rs[t.trait],n=o+Math.floor(i()*(s-o+1));t.lastDay=e.day,t.nextDay=e.day+n+1}function ut(e,t){const i=re(e,t);return!i||i.known?!1:(i.known=!0,t.nameKnown=!0,t.justNamed=!0,!0)}function Be(e,t){const i=Ie.find(r=>r.id===t.cls),o=U[t.trait],s=Zt(e),n=Math.round(i.budget*s.pk*As(e.day)),a={oid:++e.uidSeq,rid:t.rid,cls:t.cls,trait:t.trait,purse:n,spent:0,slots:[...i.slots],bought:[],paid:{},swapCount:0,returning:!1,grow:t.grow,champ:t.champ,vip:!1,waryLead:!1,nameKnown:t.known,justNamed:!1,kindDeal:!1,intel:null,done:!1,result:null,deadFloor:0,salvageLeft:o.freeYields};if(t.appears++,t.lastDay=e.day,t.gear.length){const r=[];for(const d of t.gear)e.inv[d.uid]&&(e.inv[d.uid].out=!0,a.bought.push(d.uid),d.paid&&(a.paid[d.uid]=d.paid),r.push(d));t.gear=r,r.length>0&&(a.returning=!0)}return a}function Qs(e,t=Math.random){var T,B,H,I,C;Ks(e,t);const i=Zt(e).cust,o=[],s=new Set,n=b=>{const w=e.ban[`${b.cls}-${b.trait}`];return!!(w&&e.day<=w)};if(e.champ&&!e.champ.returned&&e.day>=Ft){const b=Qe(e,e.champ.rid);b&&!b.dead&&(b.status="active",b.nextDay=e.day,e.champ.returned=!0,e.champ.returnDay=e.day,o.push(b),s.add(b.rid))}if(!e.skipTutor&&e.day<=3){const b=e.roster.find(w=>w.fixedDay===e.day&&w.status==="active"&&!w.dead&&!s.has(w.rid));b&&(o.push(b),s.add(b.rid))}const a=Math.max(0,i-o.length),r=a>=2?1:0,d=ei+Math.floor(t()*(ws-ei+1)),l=e.day<=4?Math.max(2,Math.min(a,d+1)):Math.max(0,Math.min(a-r,d)),c=e.roster.filter(b=>b.status==="active"&&!b.dead&&!s.has(b.rid)&&b.appears===0&&!n(b)&&(!b.fixedDay||b.fixedDay===e.day)),u=[],h=new Set,k=new Set;if(e.day<=4){for(const b of e.roster)b.appears>0&&(h.add(b.cls),k.add(b.trait));for(const b of o)h.add(b.cls),k.add(b.trait)}for(let b=0;b<l;b++){if(e.day<=4){const P=Ie.map(D=>D.id).filter(D=>!h.has(D)),V=Ve.map(D=>D.id).filter(D=>!k.has(D));if(P.length>0||V.length>0){let D=c.findIndex(X=>!s.has(X.rid)&&P.includes(X.cls)&&V.includes(X.trait));D<0&&P.length>0&&V.length===0&&(D=c.findIndex(X=>!s.has(X.rid)&&P.includes(X.cls))),D<0&&V.length>0&&P.length===0&&(D=c.findIndex(X=>!s.has(X.rid)&&V.includes(X.trait)));let q;if(D>=0)q=c[D];else{const X=P[0]??Z(Ie,t).id,Me=V[0]??Z(Ve,t).id;q=fe(e,X,Me,0,t)}u.push(q),s.add(q.rid),h.add(q.cls),k.add(q.trait);continue}}const w=c.find(P=>!s.has(P.rid));if(w)u.push(w),s.add(w.rid);else{const P=fe(e,void 0,void 0,0,t);u.push(P),s.add(P.rid)}}const m=e.roster.filter(b=>b.status==="active"&&!b.dead&&!s.has(b.rid)&&!n(b)&&b.lastDay<e.day-1&&b.nextDay<=e.day&&b.appears>0).sort((b,w)=>w.streak-b.streak||b.nextDay-w.nextDay||b.rid-w.rid),L=Math.max(0,i-o.length-u.length),g=m.slice(0,L);g.forEach(b=>s.add(b.rid));let p=Math.max(0,i-o.length-u.length-g.length);if(p>0){const b=e.roster.filter(w=>w.status==="active"&&!w.dead&&!s.has(w.rid)&&!n(w)&&w.lastDay<e.day-1&&w.lastDay>0&&(!w.fixedDay||w.fixedDay===e.day)).sort((w,P)=>w.nextDay-P.nextDay||w.rid-P.rid);for(const w of b.slice(0,p))g.push(w),s.add(w.rid),p--}for(;p>0;){const b=fe(e,void 0,void 0,0,t);u.push(b),s.add(b.rid),p--}const f=!!((T=e.gollum)!=null&&T.extraGreedTomorrow),x=[...o,...g,...u].map(b=>Be(e,b));if(e.gollum&&(e.gollum.extraGreedTomorrow=!1),f&&x.length>0&&!x.some(b=>b.trait==="贪婪")){const b=fe(e,void 0,"贪婪",0,t);x[x.length-1]=Be(e,b)}const $=e.rep<=35||e.originStyle==="fake_lord";if(e.day>3&&e.rep>=R.vipRep&&e.vip.length>0&&!$){const b=Z(e.vip,t),w=x.findIndex(P=>P.cls===b.cls&&P.trait===b.trait&&!P.champ);if(w>=0){const[P]=x.splice(w,1);P.vip=!0,P.purse=Math.round(P.purse*R.vipPurse),x.unshift(P)}}else if(e.day>3&&Mi(e)&&t()<R.waryChance){const b=x.findIndex(w=>w.trait==="精明");if(b>0){const[w]=x.splice(b,1);w.waryLead=!0,x.unshift(w)}else if(b===0)x[0].waryLead=!0;else{const P=e.roster.find(D=>D.status==="active"&&!D.dead&&D.trait==="精明"&&D.lastDay<e.day-1&&!x.some(q=>q.rid===D.rid))??fe(e,void 0,"精明",0,t),V=x[0];if(V&&!V.champ){const D=Qe(e,V.rid);D&&(D.appears=Math.max(0,D.appears-1),D.lastDay=Math.max(0,D.lastDay-2));const q=Be(e,P);q.waryLead=!0,x[0]=q}}}if(e.day>3&&$){const b=e.originStyle==="fake_lord"?2:1;let w=0;for(const P of x){if(w>=b)break;!P.champ&&!P.waryLead&&!P.darkBuyer&&(P.darkBuyer=!0,P.purse=Math.round(P.purse*1.45),w++)}}if((H=(B=e.gollum)==null?void 0:B.gear)!=null&&H.g_goldteeth&&x[0]&&(x[0].purse=Math.round(x[0].purse*1.15)),(I=e.contracts)!=null&&I.includes("strict_audit")&&e.day>=6&&e.day!==28&&t()<.35){const b=x.find(w=>!w.champ&&!w.darkBuyer&&!w.auditor);b&&(b.auditor=!0,((C=e.gollum)==null?void 0:C.toothTask)==="scout"&&(b.auditorFlagged=!0))}return x}function Wt(e,t,i){return!t.rid||!t.bought.length||U[t.trait].noArmor&&i.kind==="armor"||t.swapCount>=as[t.trait]?!1:Ei(e,t,i)!==null}function Ei(e,t,i){const o=t.bought.filter(a=>{var r;return!!e.inv[a]&&((r=e.inv[a])==null?void 0:r.mod)!=="glue"});if(!o.length)return null;const s=o.filter(a=>{var r;return((r=ie(e,a))==null?void 0:r.kind)===i.kind}),n=s.length?s:o;return n.sort((a,r)=>{var d,l;return(((d=ie(e,a))==null?void 0:d.cost)??0)-(((l=ie(e,r))==null?void 0:l.cost)??0)}),n[0]??null}function Ys(e,t,i){const o=Ei(e,t,i);if(o===null)return null;const s=e.inv[o],n=s?A[s.id]:void 0;if(!s||!n)return null;const a=t.paid[o]??n.cost,r={uid:o,id:s.id,dur:s.dur,fake:s.fake,kills:s.kills,victims:s.victims,bloodStage:s.bloodStage,bonusAtk:s.bonusAtk,mod:s.mod,recycledCount:(s.recycledCount??0)+1},d=t.bought.indexOf(o);d>=0&&t.bought.splice(d,1),delete t.paid[o],delete e.inv[o],t.swapCount++;const l=t.trait,c=ls[l],u=m=>{e.lost.push({uid:r.uid,id:r.id,name:n.name,day:e.day,why:m}),e.todayLost++};if(l==="自负")return u(c.tag),{trait:l,oldGoodsName:n.name,line:c.line};if(l==="贪婪"){const m=1-(r.fake?1:0);if(m>0){const L=++e.uidSeq;e.inv[L]={uid:L,id:r.id,dur:m,fake:r.fake,out:!1,origin:"recovered",recycledCount:r.recycledCount,kills:r.kills,victims:r.victims,bloodStage:r.bloodStage,bonusAtk:r.bonusAtk,mod:r.mod}}else u("假残货拿回来就碎了");return{trait:l,oldGoodsName:n.name,line:c.line}}if(l==="谨慎"){u("悄无声息被他藏起");const m=re(e,t);return m&&(m.hidGearNote=!0),{trait:l,oldGoodsName:n.name,line:c.line}}const h=Math.max(1,Math.round(a/2)),k=r.dur-1-(r.fake?1:0);return{trait:l,oldGoodsName:n.name,line:c.line.replace("{P}",String(h)),pendingBuyback:{price:h,goodsId:r.id,goodsName:n.name,durAfter:k,fake:r.fake,snapUid:r.uid,kills:r.kills,victims:r.victims,bloodStage:r.bloodStage,bonusAtk:r.bonusAtk,mod:r.mod,recycledCount:r.recycledCount}}}function Xs(e,t,i){if(i&&e.cash>=t.price){if(e.cash-=t.price,t.durAfter>0){const o=++e.uidSeq;return e.inv[o]={uid:o,id:t.goodsId,dur:t.durAfter,fake:t.fake,out:!1,origin:"recovered",recycledCount:t.recycledCount??1,kills:t.kills,victims:t.victims,bloodStage:t.bloodStage,bonusAtk:t.bonusAtk,mod:t.mod},!0}return e.lost.push({uid:t.snapUid,id:t.goodsId,name:t.goodsName,day:e.day,why:"回购后耐久归零碎裂"}),e.todayLost++,!0}return e.lost.push({uid:t.snapUid,id:t.goodsId,name:t.goodsName,day:e.day,why:"未回购 · 装备流失"}),e.todayLost++,!1}function ye(e){return e.rep<=35||e.originStyle==="fake_lord"}function Js(e){return e.rep>=65&&e.originStyle!=="fake_lord"}function yt(e,t){return e.contracts.includes(t)}function eo(e){let t=0;for(const i of Ii)e.contracts.includes(i.id)&&(t+=i.bonusPct);return 1+t/100}function to(e){return 1+Math.min(3,e.enshrined.length)*.15}function Ai(e){return ye(e)&&!e.intimidateUsedToday}function we(e,t,i){if(!Et.some(a=>a.id===i))return null;const o=!!(t!=null&&t.secretClues[i]),s=e.cluesThisRun.includes(i);if(o&&s)return null;s||e.cluesThisRun.push(i),t&&(t.secretClues[i]=!0);const n=Et.find(a=>a.id===i);return M(e,{k:"event",t:`获得商会密约：${n.title}`,v:0,journalOnly:!0}),n.title}function zt(e,t){const i=new Set(e.cluesThisRun);if(t)for(const[o,s]of Object.entries(t.secretClues))s&&i.add(o);return i.size}function Ri(e){return N(e,"B0")||e.originStyle==="bookie"}function At(e){return ye(e)||e.originStyle==="bookie"?[50,120,260]:[30,80,150]}function qi(e,t,i){var g;const o=pe(e.day),s=e.originStyle==="bookie"?1.3:1,n=e.day===8||e.day===9?1.35:1,a=to(e),r=s*n*a,d=K(Math.min(o,Math.max(1,i)),1,o),l=K(Math.min(o,d+1),1,o),c=t.bought.some(p=>z(e,p)>0)||!!((g=t.intel)!=null&&g.fake),u=c?.45:0,h=[],k=Math.min(4.2,Math.round((2.1+u+(i>=d?.3:0))*r*10)/10);if(h.push({kind:"die_floor",floor:d,odds:k,label:`必死第 ${d} 层`,desc:c?"庄家被假货账面糊弄住了，赔率飙升！":`精准命中第 ${d} 层阵亡即派彩`}),l!==d){const p=Math.min(4.5,Math.round((2.3+u*.7)*r*10)/10);h.push({kind:"die_floor",floor:l,odds:p,label:`必死第 ${l} 层`,desc:`押他撑过 ${d} 层但折在 ${l} 层`})}const m=Math.min(3.5,Math.round((1.75+(d>=3?.25:0))*r*10)/10);h.push({kind:"live",floor:0,odds:m,label:"居然活着出来",desc:"养冠军或卖神装时，顺手反押他生还赚外快"});const L=t.bought.some(p=>{var f;return((f=ie(e,p))==null?void 0:f.eff)==="escape"});if(t.cls==="盗贼"||L){const p=Math.min(3.4,Math.round(2.1*r*10)/10);h.push({kind:"flee",floor:0,odds:p,label:"半路溜回来",desc:"专赌盗贼潜逃或撕传送卷轴逃命"})}return h}function io(e,t,i,o){var n;if(!Ri(e))return{ok:!1,err:"尚未修建【后门暗窗】"};if(e.day<=e.betPausedUntil)return{ok:!1,err:`地下盘口整顿中（第 ${e.betPausedUntil+1} 天重开）`};if(o<=0||e.cash<o)return{ok:!1,err:`金币不足 ${o}G`};const s=t.bought.some(a=>z(e,a)>0)||!!((n=t.intel)!=null&&n.fake);return e.cash-=o,e.activeBet={customerOid:t.oid,kind:i.kind,floor:i.floor,stake:o,odds:i.odds,label:i.label,usingFake:s},M(e,{k:"bet",t:`盘口押注「${i.label}」（${i.odds}×）`,v:-o}),{ok:!0}}function so(e,t,i){const o=e.activeBet;if(!o||o.customerOid!==t.customerOid)return null;e.activeBet=null;let s=!1;o.kind==="die_floor"?s=!t.alive&&t.deadFloor===o.floor:o.kind==="live"?s=t.alive&&!t.fled&&!t.escaped:o.kind==="flee"&&(s=t.alive&&(t.fled||t.escaped));const n=s?Math.round(o.stake*o.odds):0;if(s){e.cash+=n;const a=n-o.stake;e.betProfitTotal+=a,i&&(i.bestBetProfit=Math.max(i.bestBetProfit,e.betProfitTotal),i.bestBetProfit>=600&&(i.unlockedStyles.bookie=!0)),M(e,{k:"bet",t:`盘口命中「${o.label}」派彩`,v:n,note:`净赚 +${a}G`});const r=o.kind==="die_floor"&&o.usingFake?ye(e)?14:24:10;e.betSuspect=K(e.betSuspect+r,0,100),e.betSuspect>=100&&(e.betAuditPending=!0)}else e.betSuspect=Math.max(0,e.betSuspect-15);return{won:s,stake:o.stake,payout:n,desc:s?`后巷暗窗递进沉甸甸的筹码袋：押「${o.label}」命中，派彩 +${n}G！`:`后巷盘口押「${o.label}」落空，${o.stake}G 打了水漂。`}}function oo(e,t){if(!e.betAuditPending)return{ok:!1,msg:"无须处理"};const o=!!e.gollum.gear.g_smoke?90:180;return t==="bribe"?e.cash<o?{ok:!1,msg:`金币不足 ${o}G`}:(e.cash-=o,e.betSuspect=0,e.betAuditPending=!1,M(e,{k:"bet",t:"孝敬地下庄家平息假赛风波",v:-o}),{ok:!0,msg:`塞了 ${o}G 封口，庄家笑着继续开盘！`}):(e.betSuspect=0,e.betPausedUntil=e.day+2,e.betAuditPending=!1,M(e,{k:"bet",t:"盘口避风头停盘 2 天",v:0,journalOnly:!0}),{ok:!0,msg:"关上暗窗避风头 2 天，省下了封口费。"})}function no(e,t=Math.random){if(e.day<4)return 0;const i=pe(e.day);return 1+Math.floor(t()*Math.max(1,i))}function ro(e,t){var o,s,n;if(t.kind==="item")return t.eff==="ice_ward"&&((o=e.codex[3])!=null&&o[2])?{text:"3F破恐惧·易活",tone:"live"}:t.eff==="calm"&&((s=e.codex[7])!=null&&s[2]||(n=e.codex[9])!=null&&n[2])?{text:"破石化沉默",tone:"live"}:null;if(t.kind!=="weapon")return null;const i=pe(e.day);for(let a=2;a<=i;a++){const r=e.codex[a];if(!r)continue;const d=te[a-1];if(r[0]&&(t.cls.some(c=>c!=="甲"&&!!d.weak[c])||t.el!=="无"&&!!d.weak[t.el]||a===5&&t.perk==="lamp"))return{text:`${a}F克制·易活`,tone:"live"};if(r[1]&&(t.cls.every(c=>c==="甲"||!!d.res[c])||t.el!=="无"&&!!d.res[t.el]))return{text:`${a}F弹刀·易死`,tone:"dead"}}return null}function ao(e,t,i=Math.random){const o=15+t*5;e.cash+=o,M(e,{k:"intel",t:`${t}层遗书卖给说书人稿费`,v:o}),e.intelScrap=(e.intelScrap??0)+1;let s=null;if(e.intelScrap>=3){const n=pe(e.day),a=[];for(let r=1;r<=n;r++){const d=e.codex[r]??[!1,!1,!1];for(let l=0;l<3;l++)d[l]||a.push({f:r,i:l})}if(a.length>0){const r=Z(a,i);e.codex[r.f]||(e.codex[r.f]=[!1,!1,!1]),e.codex[r.f][r.i]=!0,e.intelScrap=0,s=r.f,M(e,{k:"intel",t:`三份残页拼出第 ${r.f} 层【${te[r.f-1].name}】新情报`,v:0,journalOnly:!0})}else e.intelScrap=2}return{goldEarned:o,synthFloor:s}}function lo(e,t=Math.random){if(e.day<6||e.day===28||t()>.42)return null;const i=t();if(i<.2){const o=oe(e).length>0,s=ue(e)>0;let n="";if(!o&&!s){const a=++e.uidSeq;e.inv[a]={uid:a,id:"w1",dur:2,fake:0,out:!1,origin:"event",boughtDay:e.day},e.seenW.w1=!0,n="（还好灰爪从墙角灰堆里翻出 1 把免费【生锈匕首】救急！）"}return{kind:"stomachache",title:"货郎拉肚子请假 · 今日断货！",desc:`后门贴着一张皱巴巴的纸条：「昨晚吃馊肉饼拉虚脱了，今日停供一天！」今天只能盘活存货、假货或卖情报。${n}`,resolved:!0}}return i<.42?{kind:"mystery_sack",title:"货郎拎来一只神秘盲盒麻袋",desc:"「里头啥家伙我也没翻，55G 一口价摸盲盒，可能出破皮甲也可能爆紫装，概不退换！」",resolved:!1,sackBought:!1}:i<.62?{kind:"price_hike",title:"铁矿塌方 · 今日进货涨价 20%",desc:"货郎搓着手叹气：「铁矿塌了，今天全车涨价两成——掌柜也可以试着跟我砍一刀？」",resolved:!1,haggleDone:!1,priceMul:1.2}:i<.82?{kind:"buy2_get1",title:"尾货清仓 · 买满 2 件送消耗品！",desc:"货郎急着赶下个镇集市：今天只要进货 ≥ 2 件，免费白送 1 件随机保命消耗品！",resolved:!0}:{kind:"smuggler",title:"夜行走私商夹带孤品",desc:"货车最底层藏了一件提前流出的高阶/黑市尖货，已摆上今日货架！",resolved:!0}}function co(e,t){if(e.day<4)return{ok:!1,err:"第 4 天起开放留货订金"};const i=A[t];return i?e.reservedStockId===t?(e.reservedStockId=null,{ok:!0}):e.cash<10?{ok:!1,err:"金币不足 10G 订金"}:(e.cash-=10,e.reservedStockId=t,M(e,{k:"buy",t:`付订金留货「${i.name}」至明日`,v:-10}),{ok:!0}):{ok:!1,err:"无效商品"}}function uo(e,t=Math.random){const i=e.morningEvent;if(!i||i.kind!=="mystery_sack"||i.sackBought)return{ok:!1,msg:"盲盒已不可购买"};if(e.cash<55)return{ok:!1,msg:"金币不足 55G"};e.cash-=55,i.sackBought=!0,i.resolved=!0;const o=t(),s=o<.25?1:o<.7?3:4,n=le.filter(l=>l.q===s&&!l.blackMarket),a=Z(n.length?n:le,t),r=++e.uidSeq;e.inv[r]={uid:r,id:a.id,dur:a.dur,fake:0,out:!1,origin:"event",boughtDay:e.day,recycledCount:0},e.seenW[a.id]=!0,M(e,{k:"buy",t:`开盲盒麻袋抽中【${a.name}】`,v:-55});const d=a.q>=4?"血赚爆紫装！":a.q===3?"小赚一件精良货！":"哈哈开出个破烂，血亏！";return{ok:!0,goods:a,msg:`麻袋打开是【${a.name}】—— ${d}`}}function ho(e,t,i=Math.random){const o=e.morningEvent;return!o||o.kind!=="price_hike"||o.haggleDone?{ok:!1,success:!1,msg:"今日已砍过价"}:(o.haggleDone=!0,o.resolved=!0,i()<.6?(o.priceMul=.8,{ok:!0,success:!0,msg:"嘴皮子奏效！货郎咬牙给你打全场 8 折！"}):(o.priceMul=1.2,t.length>1?{ok:!0,success:!1,msg:`货郎翻脸收走了【${t.pop().name}】，其余仍按原涨价卖！`}:{ok:!0,success:!1,msg:"货郎冷笑一声拒绝降价！"}))}function fo(e,t=Math.random){if(!e.skipTutor&&e.day<=5||e.skipTutor&&e.day<=2||e.day===28)return null;const i=e.rep<30?.95:.85;if(t()>i)return null;const o=e.rep>=60?.7:e.rep>=30?.5:.3,s=t()<o?"pos":"neg",n=e.roster.filter(u=>u.dead),a=oe(e),r=a.filter(u=>u.origin==="recovered"),d=Dt.filter(u=>!(u.polarity!==s||u.id==="enc_avenger"&&n.length===0||u.id==="enc_noble_flex"&&a.length===0||u.id==="enc_alchemist_swap"&&r.length===0||u.id==="enc_bard_hype"&&a.length===0||u.id==="enc_dark_bounty"&&e.customers.length===0)),l=d.length?Z(d,t):Z(Dt.filter(u=>u.id==="enc_veteran_pawn"||u.id==="enc_thug_extort"),t);e.seenEncounters[l.id]=(e.seenEncounters[l.id]??0)+1;const c={id:l.id,polarity:l.polarity,title:l.title,speaker:l.speaker,cls:l.cls,trait:l.trait,quote:"",resolved:!1,meta:{}};if(l.id==="enc_veteran_pawn"){const u=le.filter(k=>k.q===3&&!k.blackMarket&&k.kind!=="item"),h=Z(u,t);c.meta={goodsId:h.id,price:Math.round(h.cost*.35)},c.quote=`「嘘……刚从塔底摸出件【${h.name}】，急着换酒钱。掌柜压价 ${c.meta.price}G 拿走，或者实诚点给 ${Math.round(h.cost*.65)}G 我附赠一条深层情报？」`}else if(l.id==="enc_bard_hype"){const u=Z(a,t),h=A[u.id];c.meta={goodsId:h.id,price:75},c.quote=`「给 75G 润笔费，今晚我在酒馆唱一曲《${h.name}一刀劈裂石像鬼》，明天大侠们抢着加价 35% 买！」`}else if(l.id==="enc_noble_flex"){const u=[...a].sort((m,L)=>{var g,p;return(((g=A[L.id])==null?void 0:g.cost)??0)-(((p=A[m.id])==null?void 0:p.cost)??0)})[0],h=A[u.id],k=Math.round(h.cost*2.15);c.meta={goodsId:String(u.uid),price:k},c.quote=`「别拿寒酸货糊弄本少爷！架上那件【${h.name}】看着挺派头，我出 ${k}G 立刻包走，绝不验货！」`}else if(l.id==="enc_alchemist_swap"){const u=Z(r,t),h=A[u.id];c.meta={goodsId:String(u.uid)},c.quote=`「你架上那件沾灰回收的【${h.name}】煞气十足，换我两瓶保命消耗品如何？」`}else if(l.id==="enc_banner_gift")c.quote="「全靠上次从您这儿买的货救了我一命！兄弟们凑了 90G 谢礼送来，掌柜快收下！」";else if(l.id==="enc_black_robe"){const u=Z(le.filter(h=>h.blackMarket),t);c.meta={goodsId:u.id,price:Math.round(u.cost*.7),clueId:"clue_veteran"},c.quote=`「听说你胃口不小……这把黑市违禁的【${u.name}】只要 ${c.meta.price}G，里头还夹着半张商会密约。」`}else if(l.id==="enc_avenger"){const u=Z(n,t),h=u.known?u.name:`倒在 ${u.deadFloor} 层的兄弟`;c.meta={victimName:h},c.quote=`「我亲戚【${h}】前两天刚买了你的家伙，怎么惨死在塔里尸骨无存？！今天必须给个说法！」`}else if(l.id==="enc_auditor_tip"){const u=e.customers.find(h=>!h.done&&!h.champ);u&&(u.auditor=!0,e.gollum.toothTask==="scout"&&(u.auditorFlagged=!0)),c.quote="街口传来急促哨声——「商会暗访打假员混进今天客流里了！识破卖真货有重赏，误卖假货当场重罚！」",c.resolved=!0,c.resultText=u!=null&&u.auditorFlagged?`金牙放风提前标红了暗访员（${u.cls}·${u.trait}）！千万别卖他假货！`:"小心辨认今天客人里的暗访便衣（老实卖真货即可安然过关）！"}else if(l.id==="enc_loan_shark")c.quote="「掌柜救命！我钱袋让人摸了，能不能先签卖身契赊把武器进塔？活着出来还 1.8 倍，死了这枚 95G 祖传金戒归你！」";else if(l.id==="enc_thug_extort"){const u=e.gollum.gear.g_smoke?45:90;c.meta={price:u},c.quote=`「黑蛇帮收平安费！掏 ${u}G 买个清净，不然明天往你门板上泼臭水！」`}else l.id==="enc_dark_bounty"?c.quote="「暗巷金主出 220G 暗花，买今天任意一位进塔大侠的命——只要今天有人死在 2 层以上，赏金立刻从后门塞进来！」":c.quote="「隔壁新开了家良心铁匠铺，正满街编排你卖的是死人回收货呢！」";return c}function po(e,t){var o,s,n,a;const i=ye(e);if(t.id==="enc_veteran_pawn"){const r=((o=t.meta)==null?void 0:o.price)??30,d=Math.round(r*1.85);return[{key:"low",label:`压价狠收（−${r}G）`,sub:"血赚捡漏精良货",tone:"main",disabled:e.cash<r},{key:"fair",label:`实诚收货（−${d}G）`,sub:"得货 + 免费深层情报 + 线索",tone:"ghost",disabled:e.cash<d},{key:"skip",label:"轰出门",sub:"不花一分钱",tone:"ghost"}]}if(t.id==="enc_bard_hype")return[{key:"buy",label:"掏 75G 买酒馆热搜",sub:"指定武器今日溢价 +35%",tone:"main",disabled:e.cash<75},{key:"skip",label:"省点铜板",sub:"婉拒离开",tone:"ghost"}];if(t.id==="enc_noble_flex")return[{key:"sell",label:`直接高价卖他（+${((s=t.meta)==null?void 0:s.price)??100}G）`,sub:"不验货秒成交！",tone:"stamp"},{key:"honest",label:"实话实说不坑他",sub:"风评 +2",tone:"ghost"}];if(t.id==="enc_alchemist_swap")return[{key:"swap",label:"拿回收旧货换 2 件保命耗材",sub:"稳赚高阶药水/符咒",tone:"main"},{key:"skip",label:"留着旧货自己卖",sub:"谢绝离开",tone:"ghost"}];if(t.id==="enc_banner_gift")return[{key:"cash",label:"笑纳谢礼（+90G · 风评 +2）",sub:"名利双收",tone:"main"},{key:"rep",label:"假装清高推辞",sub:"风评 +5 · 下位客人钱袋 +25%",tone:"ghost"}];if(t.id==="enc_black_robe"){const r=((n=t.meta)==null?void 0:n.price)??80;return[{key:"buy",label:`买下黑市诅咒孤品（−${r}G）`,sub:"得黑市武器 + 商会密约线索",tone:"stamp",disabled:e.cash<r},{key:"skip",label:"太邪门，不要",sub:"安全婉拒",tone:"ghost"}]}if(t.id==="enc_avenger"){const r=[{key:"recruit",label:"骗他也买把剑进塔报仇！",sub:"把复仇者加入今日待客队列！",tone:"stamp"},{key:"pay",label:"塞 65G 抚恤金封口",sub:"风评 +1",tone:"ghost",disabled:e.cash<65},{key:"shrug",label:"摊手“概不退换”",sub:"不花钱 · 风评 −2",tone:"ghost"}];return i&&r.unshift({key:"scare",label:"【黑道威慑】拍桌瞪眼吓跑",sub:"风评 ≤35 专属 · 零代价轰走！",tone:"dark"}),r}if(t.id==="enc_loan_shark")return[{key:"loan",label:"签卖身契赊把武器进塔！",sub:"活着双倍还钱，死了金戒 +95G 归你",tone:"stamp",disabled:!oe(e).some(d=>{var l;return((l=A[d.id])==null?void 0:l.kind)==="weapon"})},{key:"skip",label:"本店概不赊账",sub:"轰出门",tone:"ghost"}];if(t.id==="enc_thug_extort"){const r=((a=t.meta)==null?void 0:a.price)??90,d=[{key:"pay",label:`破财消灾（−${r}G）`,sub:"相安无事",tone:"ghost",disabled:e.cash<r},{key:"trick",label:"送他一把破剑忽悠去闯塔",sub:"把泼皮加入队列送去送死！",tone:"stamp"},{key:"resist",label:"硬扛不给",sub:"风评 −3",tone:"ghost"}];return i&&d.unshift({key:"scare",label:"【黑道教父】反手亮黑蛇帮关系",sub:"零代价吓退，反收 35G 孝敬！",tone:"dark"}),d}return t.id==="enc_dark_bounty"?[{key:"accept",label:"接下 220G 暗花黑单！",sub:"今日只要有客人死于 2F 以上即领 220G",tone:"stamp"},{key:"skip",label:"不接买命钱",sub:"风评 +2",tone:"ghost"}]:[{key:"sabotage",label:"花 70G 派小咕噜半夜涂黑他招牌",sub:"反涨风评 +3",tone:"main",disabled:e.cash<70},{key:"ignore",label:"随他嚼舌根",sub:"风评 −2",tone:"ghost"}]}function ko(e,t,i,o=Math.random){var a,r,d,l,c,u,h,k,m,L,g;const s=e.dailyEncounter;if(!s||s.resolved)return{ok:!1,msg:"该事件已处理"};s.resolved=!0;const n=()=>{const p=pe(e.day),f=[];for(let $=1;$<=p;$++){const T=e.codex[$]??[!1,!1,!1];for(let B=0;B<3;B++)T[B]||f.push({f:$,i:B})}if(!f.length)return null;const x=Z(f,o);return e.codex[x.f]||(e.codex[x.f]=[!1,!1,!1]),e.codex[x.f][x.i]=!0,x.f};if(s.id==="enc_veteran_pawn"){const p=((a=s.meta)==null?void 0:a.goodsId)??"w6",f=A[p],x=((r=s.meta)==null?void 0:r.price)??Math.round(f.cost*.35),$=Math.round(x*1.85);if(t==="low"||t==="fair"){const T=t==="low"?x:$;if(e.cash<T)return s.resolved=!1,{ok:!1,msg:"金币不足"};e.cash-=T;const B=++e.uidSeq;e.inv[B]={uid:B,id:f.id,dur:Math.max(2,f.dur-(t==="low"?1:0)),fake:0,out:!1,origin:"event",boughtDay:e.day},e.seenW[f.id]=!0,M(e,{k:"event",t:`老兵典当收进【${f.name}】`,v:-T});let H="";if(t==="fair"){const I=n(),C=we(e,i,"clue_veteran");I&&(H+=`并套出第 ${I} 层情报！`),C&&(H+=`还意外发现【${C}】！`)}return s.resultText=`以 ${T}G 收进【${f.name}】${H}`,{ok:!0,msg:s.resultText}}return s.resultText="老兵叹了口气，转身消失在雾里。",{ok:!0,msg:s.resultText}}if(s.id==="enc_bard_hype"){if(t==="buy"){if(e.cash<75)return s.resolved=!1,{ok:!1,msg:"金币不足 75G"};e.cash-=75,e.hypedGoodsId=((d=s.meta)==null?void 0:d.goodsId)??null;const p=((l=A[e.hypedGoodsId??""])==null?void 0:l.name)??"货品";return M(e,{k:"event",t:`雇诗人炒作【${p}】热搜`,v:-75}),s.resultText=`全城酒馆都在传颂【${p}】神威——今日该货建议价 +35%！`,{ok:!0,msg:s.resultText}}return s.resultText="诗人耸耸肩去隔壁讨酒喝了。",{ok:!0,msg:s.resultText}}if(s.id==="enc_noble_flex"){if(t==="sell"){const p=Number((c=s.meta)==null?void 0:c.goodsId),f=e.inv[p],x=f?A[f.id]:void 0,$=((u=s.meta)==null?void 0:u.price)??100;return!f||f.out||!x?(s.resultText="那件货刚被卖走了，贵族公子撇了撇嘴拂袖离去。",{ok:!0,msg:s.resultText}):(delete e.inv[p],e.cash+=$,e.soldW[x.id]=(e.soldW[x.id]??0)+1,M(e,{k:"sell",t:`贵族公子高价扫走【${x.name}】`,v:$}),s.resultText=`贵族公子满意地拎着【${x.name}】走了，留下一袋 +${$}G！`,{ok:!0,msg:s.resultText})}return F(e,2,"对贵族公子坦诚相待"),s.resultText="贵族公子赞你是个老实掌柜（风评 +2）。",{ok:!0,msg:s.resultText}}if(s.id==="enc_alchemist_swap"){if(t==="swap"){const p=Number((h=s.meta)==null?void 0:h.goodsId),f=e.inv[p];if(!f||f.out)return s.resultText="那件回收旧货已经卖掉了，炼金匠摇头离开。",{ok:!0,msg:s.resultText};delete e.inv[p];const x=le.filter(T=>T.kind==="item"&&T.q>=3),$=[];for(let T=0;T<2;T++){const B=Z(x,o),H=++e.uidSeq;e.inv[H]={uid:H,id:B.id,dur:1,fake:0,out:!1,origin:"event",boughtDay:e.day},e.seenW[B.id]=!0,$.push(B.name)}return M(e,{k:"event",t:`炼金匠以旧换新得 ${$.join("+")}`,v:0,journalOnly:!0}),s.resultText=`用沾灰旧货换得【${$.join("、")}】！`,{ok:!0,msg:s.resultText}}return s.resultText="炼金匠收起药箱告辞。",{ok:!0,msg:s.resultText}}if(s.id==="enc_banner_gift")return t==="cash"?(e.cash+=90,F(e,2,"幸存老客登门送谢礼"),M(e,{k:"event",t:"幸存老客送锦旗谢礼",v:90}),s.resultText="收下 90G 谢礼并挂起锦旗（风评 +2）！"):(F(e,5,"婉拒谢礼博得美名"),e.nextPurseBonus=Math.max(e.nextPurseBonus,.25),s.resultText="你故作淡然推回礼金，围观人群大赞义商（风评 +5，下客钱袋 +25%）！"),{ok:!0,msg:s.resultText};if(s.id==="enc_black_robe"){if(t==="buy"){const p=((k=s.meta)==null?void 0:k.price)??80,f=A[((m=s.meta)==null?void 0:m.goodsId)??"w13"];if(e.cash<p)return s.resolved=!1,{ok:!1,msg:"金币不足"};e.cash-=p;const x=++e.uidSeq;e.inv[x]={uid:x,id:f.id,dur:f.dur,fake:0,out:!1,origin:"event",boughtDay:e.day},e.seenW[f.id]=!0,M(e,{k:"buy",t:`黑袍人处收进【${f.name}】`,v:-p});const $=we(e,i,"clue_veteran");return s.resultText=`入手黑市孤品【${f.name}】！${$?`还夹出【${$}】！`:""}`,{ok:!0,msg:s.resultText}}return s.resultText="黑袍人冷笑一声退回阴影。",{ok:!0,msg:s.resultText}}if(s.id==="enc_avenger"){if(t==="scare")s.resultText="你猛拍橡木柜台露出墙上的凶器，复仇者脸色发白夺门而逃！";else if(t==="pay"){if(e.cash<65)return s.resolved=!1,{ok:!1,msg:"金币不足 65G"};e.cash-=65,F(e,1,"破财抚恤死者家属"),M(e,{k:"event",t:"抚恤死者家属封口费",v:-65}),s.resultText="塞了 65G 抚恤金平息风波（风评 +1）。"}else if(t==="recruit"){const p=fe(e,"剑士","自负",0,o),f=Be(e,p);f.purse=Math.round(f.purse*1.15),f.avengingFor=(L=s.meta)==null?void 0:L.victimName,e.customers.push(f),s.resultText="三言两语忽悠成功！红眼复仇者气冲冲排进了今天买剑队列——送他们一家团聚！"}else F(e,-2,"冷血甩锅死者家属"),s.resultText="你指着“出门概不退换”的木牌耸了耸肩（风评 −2）。";return{ok:!0,msg:s.resultText}}if(s.id==="enc_loan_shark"){if(t==="loan"){const p=oe(e).find(T=>{var B;return((B=A[T.id])==null?void 0:B.kind)==="weapon"});if(!p)return s.resolved=!1,{ok:!1,msg:"架上没有武器可赊"};const f=A[p.id],x=fe(e,"盗贼","贪婪",0,o),$=Be(e,x);return $.purse=0,$.bought.push(p.uid),p.out=!0,$.loanDeal={amount:Math.round(f.cost*2.4),collateral:95,goodsName:f.name},e.customers.push($),M(e,{k:"loan",t:`签卖身契赊出【${f.name}】`,v:0,journalOnly:!0}),s.resultText=`签下高利贷契约！亡命徒已拿着【${f.name}】排在队尾，点他可直接送进塔验结果！`,{ok:!0,msg:s.resultText}}return s.resultText="你把穷鬼赶出了店门。",{ok:!0,msg:s.resultText}}if(s.id==="enc_thug_extort"){const p=((g=s.meta)==null?void 0:g.price)??90;if(t==="scare")e.cash+=35,M(e,{k:"event",t:"黑道威名反收泼皮孝敬",v:35}),s.resultText="刀疤泼皮认出你就是暗街大人物，当场赔笑奉上 +35G 孝敬！";else if(t==="pay"){if(e.cash<p)return s.resolved=!1,{ok:!1,msg:`金币不足 ${p}G`};e.cash-=p,M(e,{k:"event",t:"交黑蛇帮平安费",v:-p}),s.resultText=`交了 ${p}G 买个清净。`}else if(t==="trick"){const f=fe(e,"盗贼","自负",0,o),x=Be(e,f);e.customers.push(x),s.resultText="你吹得天花乱坠，刀疤泼皮居然心动打算买把家伙自己去闯塔发财！已加入今日队列。"}else F(e,-3,"门口遭黑蛇帮泼脏水"),s.resultText="泼皮骂骂咧咧往招牌泼了桶臭水（风评 −3）。";return{ok:!0,msg:s.resultText}}if(s.id==="enc_dark_bounty")return t==="accept"?(e.darkBounty={active:!0,reward:220,done:!1},s.resultText="接下暗花黑单！今天只要有任意一位客人死在第 2 层及以上，立刻结算 +220G 暗花！"):(F(e,2,"拒绝地下买命暗花"),s.resultText="你摆手拒绝了这单买命钱（风评 +2）。"),{ok:!0,msg:s.resultText};if(t==="sabotage"){if(e.cash<70)return s.resolved=!1,{ok:!1,msg:"金币不足 70G"};e.cash-=70,F(e,3,"小咕噜半夜抹黑对手招牌"),M(e,{k:"event",t:"抹黑竞争对手招牌",v:-70}),s.resultText="灰爪连夜把隔壁招牌涂成了“欠债跑路”，客流全回了你这儿（风评 +3）！"}else F(e,-2,"隔壁铺子散播流言"),s.resultText="街坊嘀咕了两天（风评 −2）。";return{ok:!0,msg:s.resultText}}function ht(e,t){return Xe[t].reqUps.some(o=>N(e,o))}function mo(e,t,i){const o=e.inv[t];if(!o||o.out)return{ok:!1,err:"货品不在架上",paid:0};const s=A[o.id];if(!s||s.kind==="item")return{ok:!1,err:"消耗品无法魔改",paid:0};if(i===null)return o.mod=void 0,{ok:!0,paid:0};if(!ht(e,i))return{ok:!1,err:Xe[i].reqText,paid:0};if(o.mod===i)return{ok:!0,paid:0};const n=Xe[i];return e.cash<n.cost?{ok:!1,err:`金币不足（需 ${n.cost}G）`,paid:0}:(e.cash-=n.cost,o.mod=i,M(e,{k:"mod",t:`魔改「${n.name}」（${s.name}）`,v:-n.cost}),{ok:!0,paid:n.cost})}function bo(e,t,i,o){const s=e.inv[t];if(!s)return null;const n=A[s.id];if(!n||n.kind!=="weapon"||n.q<3)return null;s.kills=(s.kills??0)+1,s.victims=[...s.victims??[],i].slice(-6),e.originStyle==="blade_smith"&&(s.bonusAtk=(s.bonusAtk??0)+4);const a=s.bloodStage??0;let r=a;return s.kills>=4?r=2:s.kills>=2&&(r=1),r>a?(s.bloodStage=r,r===2&&o&&(o.everAwakenedWeapon=!0,o.unlockedStyles.blade_smith=!0),{name:n.name,stage:r,kills:s.kills}):null}function go(e,t,i){const o=e.inv[t];if(!o||o.out)return{ok:!1,err:"该武器不在货架上"};const s=A[o.id];if(!s||(o.bloodStage??0)<2)return{ok:!1,err:"仅克死 4 任主人的【传世凶器】可上墙供奉"};const n=`《嗜血·${s.name}》`,a={uid:o.uid,id:s.id,name:n,season:e.season,kills:o.kills??4,victims:o.victims??[],mod:o.mod};return delete e.inv[t],e.enshrined.push(a),i&&(i.museum.unshift(a),i.museum.length>24&&i.museum.pop(),i.everAwakenedWeapon=!0,i.unlockedStyles.blade_smith=!0),M(e,{k:"event",t:`供奉镇店凶器 ${n} 上墙`,v:0,note:"全客钱袋+8% · 盘口赔率+15%",journalOnly:!0}),{ok:!0,title:n}}function ft(e){return e.skipTutor||e.day>=5}function vo(e,t){const i=Ws[t];return i?e.gollum.gear[t]?{ok:!1,err:"小咕噜已经装备了"}:e.cash<i.cost?{ok:!1,err:`金币不足（还差 ${i.cost-Math.round(e.cash)}G）`}:(e.cash-=i.cost,e.gollum.gear[t]=!0,M(e,{k:"gollum",t:`给${i.ownerName}买【${i.name}】`,v:-i.cost}),{ok:!0,name:i.name}):{ok:!1,err:"无效道具"}}function yo(e,t){if(!e.gollum.gear.g_horn)return{ok:!1,err:"尚未购买【红漆大喇叭】"};if(e.gollum.loudUsedToday)return{ok:!1,err:"今天已经喊过一轮特卖了"};const i=e.inv[t];return!i||i.out?{ok:!1,err:"货品不在架上"}:(e.gollum.loudUsedToday=!0,e.gollum.freeBoostUid=t,{ok:!0})}function xo(e,t=Math.random){if(!ft(e))return[];const i=[],o=e.gollum;if(o.pawTask==="scavenge"){const s=!!o.gear.g_cart,n=25+Math.floor(t()*45),a=s?n*2:n;e.cash+=a,M(e,{k:"gollum",t:"灰爪塔底捡破烂换钱",v:a}),i.push(`灰爪从塔底砖缝掏回 +${a}G 散碎铜板`);const r=s?.55:.25;if(t()<r){const d=le.filter(u=>!u.blackMarket&&(s?u.q===2||u.q===3:u.q<=2)),l=Z(d,t),c=++e.uidSeq;e.inv[c]={uid:c,id:l.id,dur:Math.max(1,l.dur-1),fake:0,out:!1,origin:"recovered",boughtDay:e.day,recycledCount:1},e.seenW[l.id]=!0,i.push(`还顺手拖回一件二手【${l.name}】！`)}}else o.pawTask==="flyer"&&(o.extraGreedTomorrow=!0,i.push("灰爪趁夜在暗巷贴满黑广告——明天将多来 1 位贪婪肥羊！"));if(o.toothTask==="polish"){const s=o.gear.g_goldteeth?3:2;F(e,s,"金牙在街坊替铺子说好话"),i.push(`金牙满街吹嘘你家铺子稳当（风评 +${s}）`)}else if(o.toothTask==="eavesdrop"||o.toothTask==="scout"&&o.gear.g_coat){const s=o.gear.g_coat?1:.45;if(t()<s){const n=pe(e.day),a=[];for(let r=1;r<=n;r++){const d=e.codex[r]??[!1,!1,!1];for(let l=0;l<3;l++)d[l]||a.push({f:r,i:l})}if(a.length){const r=Z(a,t);e.codex[r.f]||(e.codex[r.f]=[!1,!1,!1]),e.codex[r.f][r.i]=!0,M(e,{k:"gollum",t:`金牙酒馆偷听到第 ${r.f} 层情报`,v:0,journalOnly:!0}),i.push(`金牙从醉汉嘴里套出第 ${r.f} 层【${te[r.f-1].name}】新情报！`)}}}return i}function $o(e,t){if(e.actBanner=null,e.day===8)e.actBanner={day:8,title:"第一幕高潮 · 全城悬赏淘金节！",desc:"连开两天！全城赏金猎人涌向锁妖塔：每日客流 +1、钱袋 +20%，地下生死盘口赔率整体 ×1.35！"};else if(e.day===16){e.actBanner={day:16,title:"第二幕高潮 · 商会突击打假周！",desc:"连查两天！商会便衣暗访员已混入今日客流：老实卖真货稳拿风评 +4 与 60G 奖金，手滑卖假货重罚 160G！"};const i=e.customers.find(o=>!o.done&&!o.champ);i&&(i.auditor=!0,e.gollum.toothTask==="scout"&&(i.auditorFlagged=!0))}else if(e.day===24){const i=we(e,t,"clue_act3");e.actBanner={day:24,title:"第三幕高潮 · 宿敌清算夜！",desc:`二十四天积攒的恩怨涌到门前！今夜全员钱袋 +25%，黑道恶名或白道口碑将迎来终极考验。${i?`（意外截获【${i}】！）`:""}`}}}function Fi(e,t,i,o){let s=1;const n=e.inv[i];return e.originStyle==="bookie"&&(s*=.82),yt(e,"strict_audit")&&z(e,i)===0&&(s*=1.15),e.hypedGoodsId&&e.hypedGoodsId===t.id&&(s*=1.35),e.gollum.freeBoostUid===i&&(s*=1.25),n&&(n.bloodStage===2?s*=1.45:n.bloodStage===1&&(s*=1.2),o.darkBuyer&&((n.bloodStage??0)>0||t.blackMarket)&&(s*=1.4)),s}function Oi(e,t,i=Math.random){var h,k,m,L;if(e.stockConds={},((h=e.morningEvent)==null?void 0:h.kind)==="stomachache")return[];const o=e.day<=4?2:e.day<=9?3:e.day<=18?4:5,s=t!=null&&t.perks.extraStock?7:6,n=!!(t!=null&&t.perks.blackMarket||ye(e)||((k=e.morningEvent)==null?void 0:k.kind)==="smuggler"),a=g=>(!g.blackMarket||n)&&(!g.minDay||e.day>=g.minDay);let r=le.filter(g=>a(g)&&g.q<=o&&g.cost<=Math.max(80,e.cash*.85));r.length<s&&(r=le.filter(g=>a(g)&&g.cost<=Math.max(80,e.cash*.85))),r.length<4&&(r=le.filter(a).sort((g,p)=>g.cost-p.cost).slice(0,s));const d=[],l=new Set,c=g=>{const p=A[g];p&&!l.has(p.id)&&(d.push(p),l.add(p.id))};if(!e.skipTutor&&e.day===1){const p=["w3","w2","w1"].map(f=>A[f]).filter(Boolean);for(const f of p)e.seenW[f.id]=!0;return p}if(e.reservedStockId&&c(e.reservedStockId),!e.skipTutor&&e.day===2?c("w6"):!e.skipTutor&&e.day===3&&c("w1"),((m=e.dayEvent)==null?void 0:m.kind)==="gargoyle_bounty"&&c("w6"),((L=e.morningEvent)==null?void 0:L.kind)==="smuggler"){const g=le.filter(p=>!l.has(p.id)&&(p.blackMarket||p.q===Math.min(5,o+1)));if(g.length){const p=Z(g,i);d.push(p),l.add(p.id)}}let u=0;for(;d.length<s&&u++<200;){const g=Z(r,i);l.has(g.id)||(l.add(g.id),d.push(g))}if(e.day>=6)for(const g of d){if(g.kind==="item"||g.id===e.reservedStockId)continue;const p=i();p<.12?e.stockConds[g.id]="flawed":p<.22&&(e.stockConds[g.id]="fine")}for(const g of d)e.seenW[g.id]=!0;return d}function Rt(e,t){var s,n,a;let i=1;((s=e.dayEvent)==null?void 0:s.kind)==="discount"&&(i*=.75),(n=e.morningEvent)!=null&&n.priceMul&&(i*=e.morningEvent.priceMul);const o=(a=e.stockConds)==null?void 0:a[t.id];return o==="flawed"?i*=.7:o==="fine"&&(i*=1.15),Math.max(1,Math.round(t.cost*i))}function wo(e,t,i=Math.random){var n,a;let o=0;for(const r of t){const d=A[r];if(!d)return{ok:!1,cost:0,err:"无效商品"};o+=Rt(e,d)}if(o>e.cash)return{ok:!1,cost:o,err:`金币不足（需要 ${o}G，当前 ${Math.round(e.cash)}G）`};for(const r of t){const d=A[r],l=(n=e.stockConds)==null?void 0:n[d.id],c=d.kind==="item"?d.dur:l==="flawed"?Math.max(1,d.dur-1):l==="fine"?d.dur+1:d.dur,u=++e.uidSeq;e.inv[u]={uid:u,id:d.id,dur:c,fake:0,out:!1,origin:"bought",boughtDay:e.day,recycledCount:0,cond:l},e.seenW[d.id]=!0}e.cash-=o,e.reservedStockId=null;let s;if(((a=e.morningEvent)==null?void 0:a.kind)==="buy2_get1"&&t.length>=2){const r=le.filter(c=>c.kind==="item"),d=Z(r,i),l=++e.uidSeq;e.inv[l]={uid:l,id:d.id,dur:1,fake:0,out:!1,origin:"event",boughtDay:e.day,recycledCount:0},e.seenW[d.id]=!0,s=d.name,M(e,{k:"buy",t:`满 2 件清仓赠品【${d.name}】`,v:0,journalOnly:!0})}return t.length>0&&M(e,{k:"buy",t:`进货 ${t.length} 件`,v:-o}),e.phase="counter",{ok:!0,cost:o,bonusItemName:s}}function rt(e,t){const i=he[t];if(t===0)return{unlocked:!0,unlockFee:0,matFee:0,total:0};if(e.originStyle==="fake_lord")return{unlocked:!0,unlockFee:0,matFee:0,total:0};const o=t===3&&ue(e)>=20,s=!!(e.fakeUnlocked[t]||o||N(e,"C1")),n=s?0:i.unlockCost,a=Math.round(i.matCost*Is(e));return{unlocked:s,unlockFee:n,matFee:a,total:n+a}}function Mo(e,t,i){const o=e.inv[t];if(!o||o.out)return{ok:!1,paid:0,err:"货品不在架上"};const s=A[o.id];if(!s||s.kind==="item")return{ok:!1,paid:0,err:"消耗品无法造假"};if(i>0&&gi(e))return{ok:!1,paid:0,err:"第 3 天起开放赝品工艺"};if(i===0)return o.fake=0,{ok:!0,paid:0};if(o.fake===i)return{ok:!0,paid:0};const n=rt(e,i);if(e.cash<n.total)return{ok:!1,paid:0,err:`金币不足（需 ${n.total}G）`};e.cash-=n.total,n.unlocked||(e.fakeUnlocked[i]=!0),o.fake=i;const a=n.unlockFee>0?`解锁并制作「${he[i].name}」`:`制作「${he[i].name}」`;return M(e,{k:"fake",t:`${a}（${s.name}）`,v:-n.total}),{ok:!0,paid:n.total}}function Ni(e,t){let i=0;for(const o of oe(e)){const s=A[o.id];s&&(vt(e,t,s)||Wt(e,t,s))&&i++}if(!ve(e)&&!U[t.trait].noIntel&&!t.intel)for(let o=1;o<=10;o++){if(e.volumes[o]){e.volFake[o]||i++;continue}const s=e.codex[o];if(s)for(let n=0;n<3;n++)s[n]&&!e.intelFake[`${o}-${n}`]&&i++}return i}function Ne(e){return e.bought.length>0||!!e.intel}function ae(e,t,i){const o=ie(e,i);if(!o)return null;const s=U[t.trait],n=Math.max(0,t.purse-t.spent),a=Math.max(8,Math.round(_i(e,o,t.cls,i)*Fi(e,o,i,t))),d=o.kind==="armor"||o.kind==="item"&&o.eff!=="atk"?s.defGoodsK:s.goodsK,l=s.bundleFrenzy&&t.bought.length>0?1+t.bought.length*.2:1,c=Math.min(Math.round(a*d),n),u=Math.max(10,Math.round(s.tol*Ts(e)*l*a/70)),h=Math.max(1,Math.round(o.cost*.75)),k=Math.min(n,Math.round(a*2.5)),m=n<h;return{isIntel:!1,isVol:!1,isFake:z(e,i)>0,basePrice:a,hiddenW:c,tolS:u,minPrice:m?n:h,maxPrice:m?n:Math.max(h,k),purseLeft:n,skint:m,mustBuy:!1,hateCheap:!!s.hateCheap}}function Vt(e,t,i,o,s,n){const a=U[t.trait],r=Math.max(0,t.purse-t.spent);let d=s?Gi(e,i):Ci(e,i,o,t.trait);n&&(d=Math.round(d*1.4));const l=a.sharp?Math.round(d*ks):d,c=Math.max(12,Math.round((a.intelTol+Ps(e))*.6)),u=Math.max(1,Math.round(d*.6)),h=Math.min(r,Math.round(d*2.2)),k=r<u;return{isIntel:!0,isVol:s,isFake:n,basePrice:d,hiddenW:l,tolS:c,minPrice:k?r:u,maxPrice:k?r:Math.max(u,h),purseLeft:r,skint:k,mustBuy:!!a.mustIntel,hateCheap:!1}}function Kt(e,t,i=1,o){if(e.skint||t>e.purseLeft)return 0;if(e.isIntel&&e.mustBuy||e.isIntel&&e.isFake)return 1;if(e.hateCheap&&!e.isIntel&&t<e.basePrice*.85){const a=(e.basePrice*.85-t)/Math.max(10,e.basePrice*.35);return K(.75-a*.5,.15,.75)}if(t<=e.hiddenW)return 1;let s=e.tolS;e.isIntel&&i===2&&o&&(s+=U[o].ripTol);const n=Math.max(0,(t-e.hiddenW)/Math.max(8,s));return Math.max(.05,1-n*n*.75)}function it(e,t){if(e.skint||t>e.purseLeft)return{zone:"skint",bandLabel:"钱袋见底",line:"他把钱袋底朝天抖了抖 —— 连最低价都凑不出。",mood:"leave"};if(e.isIntel&&e.mustBuy&&t>e.hiddenW)return{zone:"hesitate",bandLabel:"咬牙接受",line:"「……太贵了点。但保命的消息，我非买不可。」",mood:"frown"};if(e.hateCheap&&!e.isIntel&&t<e.basePrice*.85)return{zone:"insulted",bandLabel:"嫌太寒酸",line:"「报这么贱的价，你拿破烂打发叫花子呢？」他冷哼一声。",mood:"dark"};if(t<=e.hiddenW*.88)return{zone:"steal",bandLabel:"爽快稳拿",line:"「这价痛快！包起来吧。」他生怕你反悔。",mood:"happy"};if(t<=e.hiddenW)return{zone:"safe",bandLabel:"眼神松动",line:"「还算公道，我收下了。」他开始摸钱袋。",mood:"nod"};const i=(t-e.hiddenW)/Math.max(8,e.tolS);return i<=.25?{zone:"hesitate",bandLabel:"略有犹豫",line:"「啧，略微贵了点吧……」他皱起眉，手指摩挲着钱袋。",mood:"frown"}:i<=.58?{zone:"angry",bandLabel:"脸色发沉",line:"「你这是趁火打劫啊？」他脸色沉了下来，随时可能谈崩。",mood:"dark"}:{zone:"walkout",bandLabel:"转身欲走",line:"「算了，当我白跑一趟。」他一只脚已经迈向门外。",mood:"leave"}}function xt(e,t,i,o){var d,l;const s=z(e,i);if(s===0)return null;if(me(e,`${t.trait}:fake`),t.auditor){const c=(l=(d=e.gollum)==null?void 0:d.gear)!=null&&l.g_smoke?80:160,u=Math.min(e.cash,c);e.cash-=u,e.dayFake++,t.auditor=!1,$e(e,R.stainFake),F(e,-5,"被商会暗访打假员当场抓包",Y(e,t));const h=ti(e);return e.ban[`${t.cls}-${t.trait}`]=e.day+h,M(e,{k:"fake",t:"暗访打假员当场罚款",v:-u,who:Y(e,t)}),{title:"商会暗访抓包！",quote:`「亮牌！我是商会暗访打假员——竟敢把假货卖到本官头上？罚款 ${u}G！」`,repLoss:5,banDays:h,isIntel:!1}}if(t.vip||t.darkBuyer||o()>=Os(e,i,t.trait))return null;const n=ie(e,i),a=he[s];e.dayFake++,$e(e,R.stainFake),F(e,R.fakeCaught,`赝品被${t.trait}识破`,Y(e,t));const r=ti(e);return e.ban[`${t.cls}-${t.trait}`]=e.day+r,M(e,{k:"fake",t:`${(n==null?void 0:n.name)??"赝品"}被当场掂出`,v:0,who:Y(e,t),note:`封杀 ${r} 天`}),{title:"他掂出来了",quote:`「这不是${a.name}的成色，当我没摸过真家伙？」`,repLoss:Math.abs(R.fakeCaught),banDays:r,isIntel:!1}}function $t(e,t,i,o,s,n="",a){var L;const r=ie(e,i);if(!r)return{status:"blocked",price:0,message:"货品已失效"};const d=z(e,i),l=Y(e,t);let c=null;!vt(e,t,r)&&Wt(e,t,r)&&(c=Ys(e,t,r)),t.bought.push(i),t.paid[i]=o,e.inv[i].out=!0,t.spent+=o,e.cash+=o,e.soldW[r.id]=(e.soldW[r.id]??0)+1,e.soldT[t.trait]=(e.soldT[t.trait]??0)+1;const u=re(e,t);u&&(u.lastPaidByGoods[r.id]=o);let h="";if(d>0){e.dayFake++,$e(e,R.stainFake);const g=xi(e);F(e,-g,`赝品蒙混过关（${r.name}）`,l),M(e,{k:"fake",t:`${n}${r.name}（${he[d].name}）`,v:o,who:l})}else if(o<=s*.85&&(t.kindDeal=!0),M(e,{k:"sell",t:`${n}${r.name}`,v:o,who:l}),t.auditor){t.auditor=!1,e.cash+=60,F(e,4,"通过商会暗访员真货抽检",l),M(e,{k:"event",t:"商会暗访抽检合格奖金",v:60,who:l});const g=we(e,a,"clue_audit");h=` · 暗访员亮牌点赞（+60G · 风评+4${g?` · 得【${g}】`:""}）！`}const m=(((L=e.inv[i])==null?void 0:L.origin)==="recovered"?`一货两吃！刚从上个倒霉蛋身上扒回的【${r.name}】又卖出 +${o}G`:d>0?`赝品蒙混过关 · +${o}G`:`成交 · +${o}G`)+h;return{status:"sold",price:o,message:m,swapResult:c}}function ji(e,t,i,o,s,n,a){const r=U[t.trait],d=te[i-1],l=Y(e,t);if(s){e.volSold[i]=(e.volSold[i]??0)+1;for(let h=0;h<3;h++)e.intelSold[`${i}-${h}`]=(e.intelSold[`${i}-${h}`]??0)+1}else{const h=`${i}-${o}`;e.intelSold[h]=(e.intelSold[h]??0)+1}t.spent+=a,e.cash+=a,e.soldT[t.trait]=(e.soldT[t.trait]??0)+1,r.blab&&(s?e.volBlab[i]=!0:e.intelBlab[`${i}-${o}`]=!0),t.intel={floor:i,idx:s?-1:o,vol:s,fake:n,blab:!!r.blab,tip:!!(r.tipster&&!n)};const c=s?`《${d.name}攻略》整册`:`${d.name}情报`;if(M(e,{k:s?"vol":"intel",t:`${c}${n?"（假）":""}`,v:a,who:l}),n)if(e.dayFake++,$e(e,s?R.stainVol:R.stainIntel),s){e.volFake[i]=!0;for(let h=0;h<3;h++)e.intelFake[`${i}-${h}`]=!0;F(e,R.volFake,`假整册（${d.name}）`,l)}else e.intelFake[`${i}-${o}`]=!0,F(e,R.intelFake,`假情报（${d.name}）`,l);else F(e,s?R.volTrue:R.intelTrue,`卖了真${s?"整册":"情报"}（${d.name}）`,l);const u=t.trait==="谨慎"?ut(e,t):!1;return{status:"sold",price:a,revealedName:u,message:`${n?"假":""}${s?"整册":"情报"}出手 · +${a}G${r.blab?"（被他四处传开了）":""}`}}function Lo(e,t,i,o,s=Math.random,n){me(e,`${t.trait}:gprice`);const a=ae(e,t,i);if(!a||a.skint||o>a.purseLeft)return{status:"blocked",price:0,message:"他钱袋不够支付这个价钱"};const r=Kt(a,o,1,t.trait);if(s()>=r)return{status:"failed",price:o,message:"谈崩了，他准备转身走人"};const d=xt(e,t,i,s);return d?{status:"caught",price:0,message:"赝品被当场识破！",caughtDetail:d}:$t(e,t,i,o,a.basePrice,"",n)}function So(e,t,i,o,s=Math.random,n){if(!Ai(e))return{status:"blocked",price:0,message:"今日恐吓机会已用尽或未走黑道"};const a=ae(e,t,i);if(!a||o>a.purseLeft||o<=0)return{status:"blocked",price:0,message:"他钱袋实在掏不出这笔钱"};e.intimidateUsedToday=!0;const r=xt(e,t,i,s);return r?{status:"caught",price:0,message:"拍桌恐吓时赝品露馅！",caughtDetail:r}:$t(e,t,i,o,a.basePrice,"拍桌威慑 · ",n)}function To(e,t,i){if(!yt(e,"loan_street"))return{status:"blocked",price:0,message:"仅【高利贷一条街】契约开放常规赊账"};if(t.loanDeal)return{status:"blocked",price:0,message:"该客人本趟已签过欠条"};const o=ie(e,i);if(!o||o.kind!=="weapon")return{status:"blocked",price:0,message:"仅武器支持签欠条赊账"};if(!vt(e,t,o))return{status:"blocked",price:0,message:"他已带不下更多武器"};const s=ae(e,t,i),n=(s==null?void 0:s.basePrice)??Math.round(o.cost*1.4),a=Math.round(n*1.65),r=Math.max(40,Math.round(o.cost*.95));return t.bought.push(i),t.paid[i]=0,e.inv[i].out=!0,t.loanDeal={amount:a,collateral:r,goodsName:o.name},M(e,{k:"loan",t:`赊账签契【${o.name}】（活还${a}G/死抵${r}G）`,v:0,who:Y(e,t),journalOnly:!0}),{status:"sold",price:0,message:`签下卖身欠条！他拎走【${o.name}】进塔，活着还 ${a}G，死了抵押物 +${r}G！`}}function _o(e,t,i,o,s,n,a,r=Math.random,d){var m,L;const l=U[t.trait];if(me(e,`${t.trait}:buy`),me(e,`${t.trait}:iprice`),l.noIntel)return{status:"blocked",price:0,message:"他不买情报"};if(l.noRip&&a===2)return{status:"blocked",price:0,message:"他拒接宰客价"};const c=Vt(e,t,i,o,s,n),u=K(Math.round(c.basePrice*Bt[a].k),c.minPrice,c.maxPrice);if(c.skint||u>c.purseLeft)return{status:"blocked",price:0,message:"他钱袋不够买这条消息"};if(n&&t.auditor){const g=(L=(m=e.gollum)==null?void 0:m.gear)!=null&&L.g_smoke?80:160,p=Math.min(e.cash,g);return e.cash-=p,t.auditor=!1,e.dayFake++,$e(e,s?R.stainVol:R.stainIntel),F(e,-5,"卖假情报给商会暗访员遭重罚",Y(e,t)),M(e,{k:"intel",t:"暗访员抓包假情报罚款",v:-p,who:Y(e,t)}),{status:"caught",price:0,message:"商会暗访员当场识破假情报！",caughtDetail:{title:"暗访员亮牌查处！",quote:`「敢编假塔谱糊弄商会便衣？罚款 ${p}G！」`,repLoss:5,banDays:St,isIntel:!0}}}if(n&&l.sharp&&!t.darkBuyer&&r()<ms){if(s){e.volFake[i]=!0;for(let g=0;g<3;g++)e.intelFake[`${i}-${g}`]=!0}else e.intelFake[`${i}-${o}`]=!0;return e.dayFake++,$e(e,s?R.stainVol:R.stainIntel),F(e,Gt,"假消息被精明当场看穿",Y(e,t)),e.ban[`${t.cls}-${t.trait}`]=e.day+St,M(e,{k:"intel",t:"假消息被当场戳穿",v:0,who:Y(e,t)}),{status:"caught",price:0,message:"假消息被他当场戳穿！",caughtDetail:{title:"他看穿了谎话",quote:"「这条是反着写的。你当我没走过塔？」",repLoss:Math.abs(Gt),banDays:St,isIntel:!0}}}const h=Kt(c,u,a,t.trait);if(r()>=h)return{status:"failed",price:u,message:"他觉得消息开价太黑，转身要走"};const k=ji(e,t,i,o,s,n,u);if(!n&&t.auditor){t.auditor=!1,e.cash+=60,F(e,4,"真情报通过商会暗访员抽检",Y(e,t)),M(e,{k:"event",t:"暗访员真情报抽检奖金",v:60,who:Y(e,t)});const g=we(e,d,"clue_audit");k.message+=` · 暗访员嘉奖 +60G${g?` · 得【${g}】`:""}`}return k}function Co(e,t,i,o=Math.random,s){if(t.salvageLeft<=0)return{status:"blocked",price:0,message:"他已不再给讲价机会"};const n=ae(e,t,i);if(!n)return{status:"blocked",price:0,message:"货品无效"};const a=Math.min(Math.round(n.basePrice*(t.trait==="自负"?.9:1)),n.purseLeft);if(a<=0)return{status:"blocked",price:0,message:"他钱袋空了"};if(t.salvageLeft--,t.trait==="精明"||t.auditor){const d=xt(e,t,i,o);if(d)return{status:"caught",price:0,message:"让步验货时赝品露馅了！",caughtDetail:d}}const r=$t(e,t,i,a,n.basePrice,"让步 · ",s);return t.trait==="自负"&&F(e,1,"给足自负客人面子",Y(e,t)),r}const je=8;function Go(e,t,i,o,s=Math.random,n){if(e.cash<je)return{status:"blocked",price:0,message:`金币不足 ${je}G，拿不出酒水留客`};const a=ae(e,t,i);if(!a||o>a.purseLeft)return{status:"blocked",price:0,message:"他钱袋不够这个价"};e.cash-=je,M(e,{k:"misc",t:"端茶留客再谈",v:-je,who:Y(e,t)});const r=Math.max(.45,Kt(a,o,1,t.trait));if(s()>=r)return{status:"failed",price:0,message:"他头也不回地推门走了"};const d=xt(e,t,i,s);return d?{status:"caught",price:0,message:"留客再谈时赝品露馅了！",caughtDetail:d}:$t(e,t,i,o,a.basePrice,"留客 · ",n)}function Bo(e,t,i,o,s){if(t.salvageLeft<=0)return{status:"blocked",price:0,message:"没有让步机会"};const n=Vt(e,t,i,o,s,!1),a=Math.min(n.basePrice,n.purseLeft);return a<=0?{status:"blocked",price:0,message:"他钱袋空了"}:(t.salvageLeft--,ji(e,t,i,o,s,!1,a))}function _t(e,t){if(Ne(t))return{free:!0,empty:!1,blocked:!0};e.activeBet&&e.activeBet.customerOid===t.oid&&(e.cash+=e.activeBet.stake,M(e,{k:"bet",t:`取消押注退还筹码（${e.activeBet.label}）`,v:e.activeBet.stake}),e.activeBet=null);const i=Ni(e,t)===0;let o=!0;return i?o=!0:e.refuseFree>0?(e.refuseFree--,o=!0):(F(e,R.refuse,"撵走了客人",Y(e,t)),o=!1),t.done=!0,t.result="refused",{free:o,empty:i}}function Ct(e,t){if(t<1||t>10)return null;e.codex[t]||(e.codex[t]=[!1,!1,!1]);for(let i=0;i<3;i++)if(!e.codex[t][i])return e.codex[t][i]=!0,i;return null}function Po(e,t,i=Math.random,o){var Je,De,wt,Ee,Ae,O,W,Le,Re,Se;const s=Us(e,t),n=re(e,t);n&&(n.recorded=!0,n.visits++),t.trait==="贪婪"&&t.bought.length>0&&ut(e,t),me(e,`${t.trait}:floor`),me(e,`mech:${t.cls}`);const a=[],r=(S,E)=>{const j=F(e,S,E,Y(e,t));j&&a.push({v:j,reason:E})},d=[],l=[];for(const S of t.bought){const E=ie(e,S);(E==null?void 0:E.kind)==="item"?(d.push(E.name),delete e.inv[S],delete t.paid[S]):E&&l.push(S)}t.bought=l;const c=[],u=[];let h=0,k=null,m=null,L=0,g=!1,p=!1,f=null,x=null,$=null,T=0,B=null,H,I,C=0,b;const w=Y(e,t);if(t.done=!0,s.alive){if(t.result=s.fled?"fled":"live",s.escaped){for(const S of t.bought)e.inv[S]&&(e.inv[S].out=!0);n&&(n.streak=0,n.gear=t.bought.map(S=>{const E=e.inv[S];return E?{uid:S,id:E.id,dur:E.dur,fake:E.fake,paid:t.paid[S]??0}:null}).filter(S=>!!S),Tt(e,n,i)),M(e,{k:"exped",t:"撕开传送卷轴脱身",v:0,who:w,note:"装备完好带回"})}else if(s.fled){const S=[...t.bought];for(let j=0;j<S.length;j++){const J=S[j],G=e.inv[J];if(!G)continue;if(G.mod==="glue"||j%2===0){const ce=A[G.id],Mt=(ce==null?void 0:ce.perk)==="cursed_axe"?1:0,et=G.mod==="wax";G.out=!1,G.origin="recovered",G.recycledCount=(G.recycledCount??0)+1,et||(G.dur-=(G.fake>0?2:1)+Mt),G.dur<=0?(delete e.inv[J],u.push(J)):c.push(J)}else delete e.inv[J],u.push(J)}t.bought=t.bought.filter(j=>!!e.inv[j]&&e.inv[j].out),n&&(n.streak=0,n.gear=[],Tt(e,n,i));const E=Math.max(1,s.reach);E<=1?r(-2,"盗贼一层未过便逃了"):E>=3&&r(1,"盗贼从深层全身溜回"),M(e,{k:"exped",t:`第 ${E} 层逃脱`,v:0,who:w,note:c.length?`遗落 ${c.length} 件回店（耐久已扣）`:"逃命时装备尽数损毁"})}else{for(const G of t.bought)e.inv[G]&&(e.inv[G].out=!0,s.hadWinWithoutHeal&&(e.inv[G].dur=Math.max(1,e.inv[G].dur-1)));n&&(n.gear=t.bought.map(G=>{const se=e.inv[G];return se?{uid:G,id:se.id,dur:se.dur,fake:se.fake,paid:t.paid[G]??0}:null}).filter(G=>!!G)),r(R.live,`${t.cls}活着回来`),t.kindDeal&&r(R.liveKind,"实诚价卖真货，逢人夸你"),M(e,{k:"exped",t:`通关第 ${s.target} 层生还`,v:0,who:w,note:"装备随他带走"});const S=`${t.cls}-${t.trait}`;e.vip.some(G=>G.k===S)||(e.vip.push({k:S,cls:t.cls,trait:t.trait}),e.vip.length>4&&e.vip.shift());const E=t.bought.length>0||d.length>0,j=e.day>=10?3:2,J=E&&s.reach>=j;if(n&&(J&&(n.streak++,n.grow=Math.pow(1+xs,n.streak)-1,n.streak===3&&!n.champ&&(g=!0),n.streak>=ys&&!n.champ&&!e.champ&&(n.champ=!0,n.status="sealed",n.sealedDay=e.day,e.champ={rid:n.rid,sealedDay:e.day,returned:!1,returnDay:0,win:!1,dead:!1},p=!0,M(e,{k:"exped",t:`封存候补冠军：${Ye(n)}`,v:0,who:w,note:"第 28 天归来决战深渊"}))),n.status==="active"&&Tt(e,n,i)),s.champWin&&e.champ?(e.champ.win=!0,M(e,{k:"exped",t:"踏穿第 10 层 · 深渊之心！",v:0,who:w})):s.champLose&&e.champ&&M(e,{k:"exped",t:`决赛止步第 ${s.reach} 层`,v:0,who:w}),t.intel&&!t.intel.fake&&U[t.trait].tipster){const G=((Je=te[K(t.intel.floor,1,10)-1])==null?void 0:Je.drop)??0;L=Math.round(G*bs),L>0&&(e.cash+=L,e.nextPurseBonus=.1,M(e,{k:"drop",t:`精明按图索骥分红（${t.intel.floor} 层）`,v:L,who:w,note:"下位来客钱袋 +10%"}))}}if(t.cls==="盗贼"){const S=K(s.reach||1,1,s.open),E=Math.max(.45,.65-(S-1)*.03);i()<E&&Ct(e,S)!==null&&(x=S,M(e,{k:"intel",t:`盗贼顺手摸回 ${S} 层情报`,v:0,who:w}))}if(N(e,"B2")){const S=s.fled?ee.fleeIntel:ee.liveIntel,E=K(s.target||1,1,s.open);i()<S&&Ct(e,E)!==null&&($=E,M(e,{k:"intel",t:`线人网传回 ${E} 层情报`,v:0,who:w}))}}else{t.result="dead",t.deadFloor=s.deadFloor,t.trait==="精明"&&n&&!n.known&&(ut(e,t),f=n.name);const S=te[s.deadFloor-1];let E=S.drop;((De=e.dayEvent)==null?void 0:De.kind)==="gargoyle_bounty"&&s.deadFloor===2&&(E+=35);const j=(yt(e,"blood_moon")?1.4:1)*((Ee=(wt=e.gollum)==null?void 0:wt.gear)!=null&&Ee.g_lockpick?1.25:1);h=Math.round(E*j),e.cash+=h,e.gollum&&e.gollum.totalDrags++,M(e,{k:"drop",t:`倒在 ${s.deadFloor} 层（${S.name}）`,v:h,who:Y(e,t)}),n&&(n.dead=!0,n.status="dead",n.streak=0,n.grow=0,n.deadFloor=s.deadFloor,n.gear=[],e.champ&&e.champ.rid===n.rid&&(e.champ.dead=!0));const G=!(s.deadFloor===1&&e.day>5)||!!((O=(Ae=e.gollum)==null?void 0:Ae.gear)!=null&&O.g_sack)&&i()<.7,se=t.bought.some(de=>{var ne;return(((ne=e.inv[de])==null?void 0:ne.fake)??0)>0}),ce=t.bought.length+d.length>0,Mt=n!=null&&n.known?n.name:`${t.cls}·${t.trait}`;for(const de of t.bought){const ne=e.inv[de];if(!ne)continue;if(!G){delete e.inv[de],u.push(de);continue}const qe=A[ne.id],Ki=(qe==null?void 0:qe.perk)==="cursed_axe"?1:0,Qi=ft(e)&&((W=e.gollum)==null?void 0:W.pawTask)==="guard_loot"&&i()<.45,Yi=ne.mod==="wax"||e.originStyle==="blade_smith"&&!!(qe&&qe.q>=3)||Qi;if(ne.out=!1,ne.origin="recovered",ne.recycledCount=(ne.recycledCount??0)+1,Yi||(ne.dur-=(ne.fake>0?2:1)+Ki),ne.dur<=0)delete e.inv[de],u.push(de);else{c.push(de);const Xt=bo(e,de,Mt,o);Xt&&(H=Xt)}}t.bought=[],!(t.intel&&t.intel.fake)&&!se&&(s.deadFloor>=4?r(2,`死在第 ${s.deadFloor} 层，街坊称赞你家家伙够硬`):s.deadFloor>=2&&ce&&r(1,`倒在第 ${s.deadFloor} 层，大伙只道他艺不如人`)),(Le=t.intel)!=null&&Le.fake&&U[t.trait].careExpose&&($e(e,R.stainIntel),r(ki,"假纸条从谨慎尸身上被翻出"));const et=Ct(e,s.deadFloor);if(et!==null)k=s.deadFloor,m=et;else{const de=ao(e,s.deadFloor,i);T=de.goldEarned,B=de.synthFloor}(Re=e.darkBounty)!=null&&Re.active&&!e.darkBounty.done&&s.deadFloor>=2&&(C=e.darkBounty.reward,e.darkBounty.done=!0,e.cash+=C,M(e,{k:"event",t:"地下暗花黑单赏金兑现",v:C,who:Y(e,t)}))}if(t.loanDeal&&(s.alive?(e.cash+=t.loanDeal.amount,I={paid:t.loanDeal.amount,note:`活着归还高利贷本息 +${t.loanDeal.amount}G！`},M(e,{k:"loan",t:`收回赊账高利贷（${t.loanDeal.goodsName}）`,v:t.loanDeal.amount,who:w})):(e.cash+=t.loanDeal.collateral,I={paid:t.loanDeal.collateral,note:`人没了，祖传抵押物变现 +${t.loanDeal.collateral}G！`},M(e,{k:"loan",t:"没收死者高利贷抵押物",v:t.loanDeal.collateral,who:w}))),s.champWin){const S=we(e,o,"clue_abyss");S&&(b=S)}const P=(s.alive&&!s.fled?t.bought:c).map(S=>{var E,j;return(j=A[((E=e.inv[S])==null?void 0:E.id)??""])==null?void 0:j.name}).filter(Boolean).join("、")||"那件装备";let V="",D="",q=null;if(s.alive)s.champWin?(V="「见鬼……你卖了三十天的死人，最后居然真靠一个活人把深渊走穿了！」",D="两只小咕噜蹲在后门石阶上发呆 —— 今晚它们不用拖麻袋了。"):s.escaped?(V="「切，那张传送卷轴真叫他逃命成功了……人没死，货也没掉。」",D="小咕噜扑了个空 —— 他化作一道蓝光直接溜回了大街。",q="传送卷轴在致命一击前救了他，装备完好保住，但今天没捞着尸体掉落。"):s.fled?(V="「滑得像条泥鳅！这盗贼见势不妙直接跑了，好歹留下一半家伙。」",D=c.length>0?`小咕噜在塔门口捡回了他逃命时甩掉的【${P}】（耐久已损耗）。`:"小咕噜在塔门口只捡回几片碎铁屑——他逃命时把货全磕烂了。",q="盗贼打不过第二关必然脚底抹油 —— 卖他货别指望他死，图的是他摸回的情报。"):(V=t.bought.length>0?`「坏了！他居然大摇大摆活着走出了高塔……你卖给他的【${P}】正稳稳挎在他腰间，这件本能循环卖三次的摇钱树，彻底没法回收了！」`:"「哼，这家伙毫发无伤地活着出来了 —— 虽说没亏装备，可也没捞着半枚尸体掉落。」",D=t.bought.length>0?`两只小咕噜在后门搜了一整圈，空着手挠头回来 —— 它们翻遍塔底，根本没找着你卖给他的【${P}】！`:"两只小咕噜在后门干等了半宿，空手溜了回来。",t.intel&&!t.intel.fake?q="掌柜嘀咕：「啧……难道是因为我刚才卖了他真情报，让他提前看穿凶险、太早见好就收了？」":t.trait==="精明"?q="掌柜嘀咕：「不对劲……难道是因为这家伙太精明了？打完够得着的那一层就立刻掉头，绝不贪下一步！」":t.trait==="谨慎"?q="掌柜嘀咕：「坏了，这谨慎鬼步步为营，没受半点忽悠根本不会往深处送死！」":t.cls==="守卫"?q="掌柜嘀咕：「见鬼！这铁桶一样的守卫皮也太厚了，举着盾硬顶根本打不死，下回真不该卖他好甲！」":q="掌柜嘀咕：「失算了……难道是我这批货卖得太实在、把他武装得太结实，反倒让他活着跑了？」");else{const S=((Se=te[s.deadFloor-1])==null?void 0:Se.name)??"高塔怪物",E=s.deadFloor===1&&e.day>5,j=[`「唉，好可惜啊……多精神一小伙，怎么就没躲开${S}那一巴掌呢？」（顺手把 ${h}G 扫进抽屉）`,"「死得好惨啊……啧啧，还好卖他的家伙没崩口，擦擦灰下位客人接着卖。」","「真令人痛心！愿他在塔底安息 —— 小咕噜，动作麻利点，靴子里的铜板也抖出来。」",`「太惨了，连声呼救都没传出来……不过这趟掉落 ${h}G 倒挺实在。」`];V=Z(j,i),D=E?"他倒在第 1 层门口离大街太近，两只小咕噜没敢凑近 —— 抬尸人顺手把你的货摸走了。":c.length>0?`两只小咕噜咧着嘴把麻袋拖进后门，利索地扒回【${P}】并抖出 ${h}G！`:`两只小咕噜把麻袋拖进后门抖出 ${h}G，可惜他身上的货已经彻底碎了。`}const X={customerOid:t.oid,alive:s.alive,fled:s.fled,escaped:s.escaped,reach:s.reach,target:s.target,deadFloor:s.deadFloor,openFloors:s.open,steps:s.steps,dropGold:h,recoveredUids:c,destroyedUids:u,consumedItemNames:d,gainedIntelFloor:k,gainedIntelIdx:m,tipGold:L,repChanges:a,champFinal:s.champFinal,champWin:s.champWin,champLose:s.champLose,champHint3:g,champSealed:p,sharpRevealedName:f,thiefIntelFloor:x,informantIntelFloor:$,flavorLine:V,gollumReport:D,causeGuess:q,overflowGold:T||void 0,scrapSynthFloor:B,weaponAwakened:H,loanSettled:I,bountyPaid:C||void 0,clueFound:b},Me=so(e,X,o);return Me&&(X.betResult=Me),X}function Io(e,t,i){const o=vi(e);if(e.brokerUsedToday>=o)return{ok:!1,err:`今日已补满 ${o} 条`};if(t>pe(e.day))return{ok:!1,err:"该层尚未开放"};if(e.codex[t]||(e.codex[t]=[!1,!1,!1]),e.codex[t][i])return{ok:!1,err:"已有该条情报"};const s=Li(t);return e.cash<s?{ok:!1,err:`金币不足（需 ${s}G）`}:(e.cash-=s,e.codex[t][i]=!0,e.brokerUsedToday++,M(e,{k:"intel",t:`情报商补缺（${t} 层）`,v:-s}),{ok:!0})}function Do(e,t){return Nt(e,t)?e.volumes[t]?{ok:!1,err:"已装订成册"}:(e.volumes[t]=!0,M(e,{k:"vol",t:`装订《${te[t-1].name}攻略》整册`,v:0,journalOnly:!0}),F(e,1,`装订《${te[t-1].name}攻略》整册，口碑传开`),{ok:!0}):{ok:!1,err:"该层三条情报尚未集齐"}}function Ui(e,t){const i=Ot[t];return i?e.day<i.day?`第 ${i.day} 天起可建`:i.repMin!==void 0&&e.rep<i.repMin?`需风评 ≥ ${i.repMin}（现 ${Math.round(e.rep)}）`:i.repMax!==void 0&&e.rep>i.repMax?`需风评 ≤ ${i.repMax}（现 ${Math.round(e.rep)}）`:"":"无效设施"}function Eo(e,t,i){const o=Ot[t];if(!o)return{ok:!1,err:"无效设施"};if(N(e,t))return{ok:!1,err:"已建成"};const s=Ui(e,t);if(s)return{ok:!1,err:s};const n=Ut(o.cost,i);return e.cash<n?{ok:!1,err:`金币不足（还差 ${n-Math.round(e.cash)}G）`}:(e.cash-=n,e.up[t]=!0,e.upSpent+=n,M(e,{k:"up",t:`修建后屋 · ${o.name}`,v:-n}),{ok:!0})}function Ao(e,t,i){const o=Ot[t];if(!o||!N(e,t))return{ok:!1,back:0};const s=Ut(o.cost,i),n=Math.round(s*$i(e));return delete e.up[t],e.cash+=n,e.upSpent=Math.max(0,e.upSpent-n),M(e,{k:"up",t:`拆卖后屋 · ${o.name}`,v:n}),{ok:!0,back:n}}function Ro(e){const t=jt(e);let i=0;for(const o of oe(e)){const s=A[o.id];s&&(i+=Math.round(s.cost*t))}return i}function qo(e){const t=oe(e);if(!t.length)return{count:0,goldEarned:0};const i=jt(e);let o=0;for(const s of t){const n=A[s.id];n&&(o+=Math.round(n.cost*i)),delete e.inv[s.uid]}return e.cash+=o,M(e,{k:"pawn",t:`存货 ${t.length} 件折价变现`,v:o}),F(e,R.pawn,"清仓甩货给行商"),{count:t.length,goldEarned:o}}function ii(e,t=Math.random){if(e.repSettledDay===e.day)return[];e.repSettledDay=e.day,e.activeBet&&(e.cash+=e.activeBet.stake,M(e,{k:"bet",t:`打烊退还待开奖筹码（${e.activeBet.label}）`,v:e.activeBet.stake}),e.activeBet=null);for(const o of e.customers)o.done||(o.done=!0,o.result="refused",F(e,R.refuse,"打烊时冷落客人",Y(e,o)));if(e.dayFake===0){if(e.cleanDays++,e.cleanDays>=R.cleanNeed){const o=bt(e.rep)>=4?R.cleanLow:R.clean;F(e,o,`连续 ${e.cleanDays} 天清白经营`)}}else e.cleanDays=0;mt(e,"C")>=R.cellarNeed&&F(e,R.cellar,"地窖炉火的异味飘出了门");const i=xo(e,t);return e.phase="dayEnd",i}function Fo(e,t,i=Math.random){const o=e.dayEvent;if(!o||o.resolved)return{ok:!1,msg:"事件已处理"};if(o.resolved=!0,o.kind==="guild_inspect")return t==="accept"?e.cash<120?(F(e,-6,"凑不出工会巡查封口费"),{ok:!0,msg:"钱箱见底没凑出封口费，被巡查官记了一笔 · 风评 −6"}):(e.cash-=120,M(e,{k:"event",t:"打点工会巡查官",v:-120}),{ok:!0,msg:"塞了 120G 封口费，巡查官笑着合上了账本。"}):(F(e,-6,"硬扛工会巡查被贴告示"),{ok:!0,msg:"巡查官翻出几笔猫腻，在门口贴了警告 · 风评 −6"});if(o.kind==="mystery_box"){if(t==="decline")return{ok:!0,msg:"你摆摆手，抬尸人扛着铁箱走了。"};if(e.cash<85)return{ok:!1,msg:"金币不足 85G"};e.cash-=85;const s=le.filter(r=>r.kind!=="item"&&r.q>=3&&r.q<=4&&!r.blackMarket),n=Z(s,i),a=++e.uidSeq;return e.inv[a]={uid:a,id:n.id,dur:n.dur,fake:0,out:!1},e.seenW[n.id]=!0,M(e,{k:"event",t:`开遗物箱得 ${n.name}`,v:-85}),{ok:!0,msg:`撬开铁箱！里面躺着一件完好的【${n.name}】（耐久 ${n.dur}）！`}}return o.kind==="rumor"?t==="decline"?{ok:!0,msg:"你懒得理会酒馆里的闲话。"}:e.cash<70?{ok:!1,msg:"金币不足 70G"}:(e.cash-=70,M(e,{k:"event",t:"雇吟游诗人传唱美名",v:-70}),F(e,6,"酒馆传唱好名声"),{ok:!0,msg:"花 70G 请诗人吹捧了一夜 · 风评 +6"}):{ok:!0,msg:"知道了"}}function Oo(e,t){const o=Math.round((Ce[e.day]??0)*dt(e))+e.debt,s=Math.ceil(e.day/5),n=e.debtTimes<We(e);let a=t;return a==="pay"&&e.cash<o&&(a=n?"owe":"seize"),a==="owe"&&!n&&(a="seize"),a==="pay"?(e.cash-=o,e.debt=0,M(e,{k:"rent",t:`房租 · 第 ${s} / 6 期`,v:-o,journalOnly:!0}),{status:"paid",due:o,debtAfter:0}):a==="owe"?(e.debt=Math.round(o*1.2),e.debtTimes++,F(e,-3,`拖欠第 ${s} 期房租`),M(e,{k:"rent",t:`欠租宽限 · 第 ${s} / 6 期`,v:0,note:`滚利至 ${e.debt}G（已用 ${e.debtTimes}/${We(e)} 次）`,journalOnly:!0}),{status:"owed",due:o,debtAfter:e.debt}):(M(e,{k:"rent",t:"交不出房租 · 店铺查封",v:0,journalOnly:!0}),e.ending="bust",e.phase="end",{status:"bust",due:o,debtAfter:o})}function pt(e,t=!1,i){var k,m;const o=ue(e),s=He(e),n=!!((k=e.champ)!=null&&k.win&&!t),a=!t&&ye(e)&&mt(e,"C")>=2&&((e.betProfitTotal??0)>=500||(((m=e.enshrined)==null?void 0:m.length)??0)>=1),r=zt(e,i),d=!t&&r>=4&&(i?i.totalSeasons>=1:!0);let l;t||e.ending==="bust"?l="bust":d?l="mastermind":n?l="champion":a?l="godfather":o>=22?l="abyss":s>=7?l="estate":e.cash>=6e3?l="buyout":l="plain",!t&&(l==="champion"||l==="godfather"||l==="abyss")&&we(e,i,"clue_abyss"),e.ending=l,e.phase="end";const c=mi.find(L=>L.id===l),u=c.legacyReward+(o>=15?1:0)+(s>=4?1:0),h=Math.round(u*eo(e));return{id:l,def:c,codexTotal:o,upTotal:s,legacyEarned:h}}const Qt="hd_v2_run",Zi="hd_v2_meta";function Pe(){return{legacyPoints:0,totalSeasons:0,endings:{},perks:{},archive:[],seasonNum:1,museum:[],secretClues:{},bestBetProfit:0,everAwakenedWeapon:!1,unlockedStyles:{classic:!0,fake_lord:!1,bookie:!1,blade_smith:!1}}}function No(e){var s,n,a;const t=Pe();if(!e)return t;const i=e.totalSeasons??0,o={classic:!0,fake_lord:!!((s=e.unlockedStyles)!=null&&s.fake_lord),bookie:!!((n=e.unlockedStyles)!=null&&n.bookie),blade_smith:!!((a=e.unlockedStyles)!=null&&a.blade_smith)};return i>=1&&(o.fake_lord=!0),(e.bestBetProfit??0)>=600&&(o.bookie=!0),(e.everAwakenedWeapon||Array.isArray(e.museum)&&e.museum.length>0)&&(o.blade_smith=!0),{...t,...e,perks:{...e.perks??{}},endings:{...e.endings??{}},archive:Array.isArray(e.archive)?e.archive:[],museum:Array.isArray(e.museum)?e.museum:[],secretClues:{...e.secretClues??{}},bestBetProfit:e.bestBetProfit??0,everAwakenedWeapon:!!e.everAwakenedWeapon,unlockedStyles:o}}function jo(e){var s;if(!e||e.version!==2)return null;const t=at(Pe(),!!e.skipTutor),i={...t.gollum,...e.gollum??{},gear:{...((s=e.gollum)==null?void 0:s.gear)??{}}},o={...t,...e,gollum:i,contracts:Array.isArray(e.contracts)?e.contracts:[],enshrined:Array.isArray(e.enshrined)?e.enshrined:[],stockConds:e.stockConds??{},seenEncounters:e.seenEncounters??{},cluesThisRun:Array.isArray(e.cluesThisRun)?e.cluesThisRun:[]};return o.phase==="exped"&&(o.phase="counter"),o}function Uo(){try{if(typeof window>"u"||!window.localStorage)return Pe();const e=window.localStorage.getItem(Zi);if(!e)return Pe();const t=JSON.parse(e);return No(t)}catch{return Pe()}}function Yt(e){try{typeof window<"u"&&window.localStorage&&window.localStorage.setItem(Zi,JSON.stringify(e))}catch{}}function Zo(e){try{typeof window<"u"&&window.localStorage&&window.localStorage.setItem(Qt,JSON.stringify(e))}catch{}}function si(){try{if(typeof window>"u"||!window.localStorage)return null;const e=window.localStorage.getItem(Qt);if(!e)return null;const t=JSON.parse(e);return jo(t)}catch{return null}}function Hi(){try{typeof window<"u"&&window.localStorage&&window.localStorage.removeItem(Qt)}catch{}}function Ho(e,t){const i=bi.find(o=>o.id===t);return i?e.perks[t]?{ok:!1,err:"已拥有"}:e.legacyPoints<i.cost?{ok:!1,err:`传承点不足（需 ${i.cost} 点）`}:(e.legacyPoints-=i.cost,e.perks[t]=!0,Yt(e),{ok:!0}):{ok:!1,err:"无效传承"}}function at(e=Pe(),t=!1,i="classic",o=[]){const s=e.perks.startCash?480:380,n={1:!0};e.perks.craftMastery&&(n[2]=!0),i==="fake_lord"&&(n[1]=!0,n[2]=!0,n[3]=!0);const a={};i==="bookie"&&(a.B0=!0);const r={version:2,season:e.seasonNum||1,day:1,cash:s,rep:i==="fake_lord"?35:55,stain:0,cleanDays:0,dayFake:0,debt:0,debtTimes:0,uidSeq:0,rosterSeq:0,inv:{},codex:{},volumes:{},volSold:{},volFake:{},volBlab:{},intelSold:{},intelFake:{},intelBlab:{},fakeUnlocked:n,ban:{},customers:[],refuseFree:1,brokerUsedToday:0,up:a,upSpent:0,seenW:{},soldW:{},seenT:{},soldT:{},seenC:{},unlockedRows:{},roster:[],nameDeck:[],impDeck:[],vip:[],champ:null,lost:[],todayLost:0,ledger:[],journal:[],repLog:[],repSettledDay:0,dayEvent:null,triggeredEvents:{},nextPurseBonus:0,skipTutor:t||i!=="classic",tutDone:{},phase:"boot",ending:null,originStyle:i,contracts:[...o],activeBet:null,betSuspect:0,betPausedUntil:0,betAuditPending:!1,betProfitTotal:0,hotIntelFloor:0,intelScrap:0,morningEvent:null,reservedStockId:null,stockConds:{},dailyEncounter:null,seenEncounters:{},hypedGoodsId:null,darkBounty:null,intimidateUsedToday:!1,enshrined:[],gollum:{pawTask:"guard_loot",toothTask:"scout",gear:{},extraGreedTomorrow:!1,loudUsedToday:!1,freeBoostUid:null,scoutNote:"",totalDrags:0},actBanner:null,cluesThisRun:[]};if(r.skipTutor){const d=i==="blade_smith"?["w6","a1","c1"]:["w2","a1","c1"];for(const l of d){const c=A[l],u=++r.uidSeq;r.inv[u]={uid:u,id:c.id,dur:c.dur,fake:0,out:!1,origin:"bought",boughtDay:1,recycledCount:0},r.seenW[c.id]=!0}}return r}function Wo(e,t){if(e.dayEvent=null,e.day<4||e.day===27||e.day===28||e.day%3!==1&&t()>.35)return;const i=Ls.filter(s=>{if(e.day<s.minDay)return!1;const n=e.triggeredEvents[s.id]??-99;return!(e.day-n<7||s.kind==="guild_inspect"&&e.rep>=65&&mt(e,"C")===0||s.kind==="rumor"&&e.rep>=80)});if(!i.length)return;const o=Z(i,t);e.triggeredEvents[o.id]=e.day,e.dayEvent={id:o.id,title:o.title,desc:o.desc,kind:o.kind,resolved:o.kind==="discount"||o.kind==="rush"||o.kind==="gargoyle_bounty"||o.kind==="frost_wave"}}function Ue(e,t,i=Math.random){if(e.refuseFree=1,e.brokerUsedToday=0,e.ledger=[],e.repLog=[],e.dayFake=0,e.todayLost=0,e.nextPurseBonus=0,e.activeBet=null,e.intimidateUsedToday=!1,e.hypedGoodsId=null,e.darkBounty=null,e.gollum.loudUsedToday=!1,e.gollum.freeBoostUid=null,e.gollum.scoutNote="",Wo(e,i),e.hotIntelFloor=no(e,i),e.morningEvent=lo(e,i),e.customers=Qs(e,i),$o(e,t),e.dailyEncounter=fo(e,i),e.gollum.toothTask==="scout"&&e.day>=5&&e.customers.length>0){const n=e.customers.find(a=>a.auditor);if(n)n.auditorFlagged=!0,e.gollum.scoutNote=`金牙压低嗓门：「掌柜当心！今天那位【${n.cls}·${n.trait}】衣领里别着商会铜牌，是暗访打假员！」`;else{const a=[...e.customers].sort((r,d)=>d.purse-r.purse)[0];e.gollum.scoutNote=`金牙蹲门廊瞅了一圈：「今天排队的【${a.cls}·${a.trait}】钱袋最鼓（约 ${a.purse}G），留件尖货宰他！」`}}let o=!1;if(!e.skipTutor&&e.day===2&&ue(e)===0&&(e.codex[2]=[!0,!1,!1],o=!0),!e.skipTutor&&e.day===3&&!Object.values(e.inv).some(a=>!a.out&&a.id==="w1")){const a=A.w1,r=++e.uidSeq;e.inv[r]={uid:r,id:a.id,dur:a.dur,fake:0,out:!1},e.seenW[a.id]=!0}const s=Oi(e,t,i);return e.morningStockIds=s.map(n=>n.id),e.phase="morning",{stock:s,giftIntel:o}}function zo(e,t,i=Math.random){if(e.day===Lt&&e.phase==="dayEnd")return e.phase="rent",{nextPhase:"rent"};if(e.day++,e.day>Lt)return pt(e,!1,t),{nextPhase:"end"};if(Ce[e.day]&&e.day<Lt)return e.phase="rent",{nextPhase:"rent"};const o=Ue(e,t,i);return{nextPhase:"morning",stock:o.stock,giftIntel:o.giftIntel}}function Vo(e,t){const i=pt(e,e.ending==="bust",t);t.endings[i.id]=!0,t.legacyPoints+=i.legacyEarned,t.totalSeasons++,t.unlockedStyles||(t.unlockedStyles={classic:!0,fake_lord:!1,bookie:!1,blade_smith:!1}),t.unlockedStyles.classic=!0,i.id!=="bust"&&(t.unlockedStyles.fake_lord=!0),(e.betProfitTotal>=600||t.bestBetProfit>=600)&&(t.bestBetProfit=Math.max(t.bestBetProfit,e.betProfitTotal),t.unlockedStyles.bookie=!0),(e.enshrined.length>0||t.everAwakenedWeapon)&&(t.everAwakenedWeapon=!0,t.unlockedStyles.blade_smith=!0);for(const d of e.cluesThisRun)t.secretClues[d]=!0;const o=e.season,s=t.archive.filter(d=>d.s!==o),n=e.journal.map(d=>({...d,s:o})),a=[...s,...n],r=Math.max(1,o-2);t.archive=a.filter(d=>(d.s??1)>=r),t.seasonNum=o+1,Yt(t),Hi()}const Q={shopStage:"./art/shop_counter_stage.jpg",gollumDrag:"./art/scene_gollum_drag.jpg",gollumEmpty:"./art/scene_gollum_empty.jpg",rentHand:"./art/scene_rent_hand.jpg",prologueTower:"./art/prologue_tower_hunters.jpg",prologueGollums:"./art/prologue_shop_gollums.jpg",bgWoodDesk:"./art/bg_wood_desk.jpg",bgParchment:"./art/bg_parchment.jpg",propFakeGoldSword:"./art/prop_fake_gold_sword.jpg",classSwordPng:"./art/class_sword.png",classGuardPng:"./art/class_guard.png",classMagePng:"./art/class_mage.png",classThiefPng:"./art/class_thief.png",classRangerPng:"./art/class_ranger.png",traitGreedPng:"./art/trait_greed.png",traitPridePng:"./art/trait_pride.png",traitSmartPng:"./art/trait_smart.png",traitCarePng:"./art/trait_care.png"},Ko={剑士:Q.classSwordPng,守卫:Q.classGuardPng,法师:Q.classMagePng,盗贼:Q.classThiefPng,游侠:Q.classRangerPng},Qo={贪婪:Q.traitGreedPng,自负:Q.traitPridePng,精明:Q.traitSmartPng,谨慎:Q.traitCarePng},oi={贪婪:`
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
  `},Yo={剑士:`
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
  `},Xo={贪婪:`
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
  `};function Wi(e,t){const i=Qo[e];return i?`<img class="${t}" src="${i}" alt="${e}道具" draggable="false" />`:`<svg class="${t}" viewBox="0 0 64 64" aria-hidden="true">${Xo[e]}</svg>`}function zi(e,t,i){const o=Ko[e];return o?`
      <svg class="trait-bg-svg" viewBox="0 0 160 160" aria-hidden="true">${oi[t]}</svg>
      <img class="${i} sprite-png" src="${o}" alt="${e}" draggable="false" />
    `:`
    <svg class="${i}" viewBox="0 0 160 160" aria-hidden="true">
      ${oi[t]}
      ${Yo[e]}
    </svg>
  `}function Ze(e,t,i=48){const o=U[t],s=ge[e],n=Math.max(20,Math.round(i*.46));return`
    <div class="av-wrap av-modular" style="width:${i}px;height:${i}px;background:radial-gradient(circle at 50% 35%, ${o.bgHex}, #140f0a 88%);border:2px solid ${o.edgeHex};box-shadow:inset 0 0 12px rgba(0,0,0,.55), 0 2px 6px rgba(0,0,0,.5)" title="${e}·${t}" data-cls-color="${s.color}">
      ${zi(e,t,"av-base-layer")}
      <div class="av-trait-prop" style="width:${n}px;height:${n}px">
        ${Wi(t,"trait-prop-el")}
      </div>
    </div>
  `}function ni(e,t,i="nod"){const o=U[t],s=i==="frown"?'<span class="comic-fx fx-sweat">💧</span>':i==="dark"?'<span class="comic-fx fx-anger">💢</span>':i==="happy"?'<span class="comic-fx fx-spark">✦</span>':"";return`
    <div class="stage-char mood-${i}">
      <div class="stage-modular-frame" style="border-color:${o.edgeHex};background:radial-gradient(circle at 50% 38%, ${o.bgHex} 0%, #1d150e 74%, #100b07 100%)">
        ${zi(e,t,"stage-class-layer")}
        <div class="stage-trait-badge" style="border-color:${o.edgeHex}">
          ${Wi(t,"stage-trait-prop")}
        </div>
      </div>
      ${s}
    </div>
  `}function Jo(e,t){return t>=2&&e.kind==="weapon"&&(e.id==="w3"||e.id==="w1"||e.cls.includes("锐"))?`<img class="fake-prop-img" src="${Q.propFakeGoldSword}" alt="劣质镀金假货" />`:kt(e,t)}const en={w1:"./art/goods/w1.png",w2:"./art/goods/w2.png",w3:"./art/goods/w3.png",w4:"./art/goods/w4.png",w5:"./art/goods/w5.png",w6:"./art/goods/w6.png",w7:"./art/goods/w7.png",w8:"./art/goods/w8.png",w9:"./art/goods/w9.png",a5:"./art/goods/a5.png",c1:"./art/goods/c1.png",c2:"./art/goods/c2.png",c3:"./art/goods/c3.png",c4:"./art/goods/c4.png",c5:"./art/goods/c5.png",c6:"./art/goods/c6.png"},ri={w1:`<!-- 生锈匕首：缺口短弯刃 -->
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
    <polyline points="23,6 19,12 24,12 20,17" fill="none" stroke="#b8d0ff" stroke-width="2" stroke-linecap="round"/>`,w10:`<!-- 符文长剑：刻满雷纹的狭长魔剑 -->
    <path d="M11 25 L29 5 L31 7 L14 28 Z" fill="#8b9cc7" stroke="#120d08" stroke-width="2"/>
    <path d="M17 19 L25 10" stroke="#e0ebff" stroke-width="1.5" stroke-dasharray="2.5 2"/>
    <path d="M9 18 L20 29" stroke="#120d08" stroke-width="4.5" stroke-linecap="round"/>
    <path d="M9 18 L20 29" stroke="#9b78d6" stroke-width="2.2" stroke-linecap="round"/>
    <circle cx="14.5" cy="23.5" r="2.3" fill="#d4ad36" stroke="#120d08" stroke-width="1"/>`,w11:`<!-- 曙光之刃：太阳羽翼圣光剑 -->
    <path d="M12 24 L29 5 L31 8 L15 27 Z" fill="#fae287" stroke="#120d08" stroke-width="2"/>
    <path d="M8 17 C13 21 15 23 20 29" fill="none" stroke="#120d08" stroke-width="5" stroke-linecap="round"/>
    <path d="M8 17 C13 21 15 23 20 29" fill="none" stroke="#e8b838" stroke-width="2.6" stroke-linecap="round"/>
    <circle cx="14" cy="23" r="3" fill="#fff6cc" stroke="#120d08" stroke-width="1.2"/>`,w12:`<!-- 万象之杖：双环星仪神器 -->
    <line x1="7" y1="31" x2="21" y2="16" stroke="#120d08" stroke-width="4.8" stroke-linecap="round"/>
    <line x1="7" y1="31" x2="21" y2="16" stroke="#d4ad36" stroke-width="2.2" stroke-linecap="round"/>
    <circle cx="24" cy="12" r="8" fill="none" stroke="#120d08" stroke-width="3.6"/>
    <circle cx="24" cy="12" r="8" fill="none" stroke="#f5d76e" stroke-width="1.8"/>
    <ellipse cx="24" cy="12" rx="8" ry="3.2" transform="rotate(-35 24 12)" fill="none" stroke="#7ecce8" stroke-width="1.4"/>
    <circle cx="24" cy="12" r="3" fill="#fff2b0" stroke="#120d08" stroke-width="1.2"/>`,w13:`<!-- 贪婪短剑：镶金骷髅诅咒暗匕 -->
    <path d="M12 24 C18 15 24 11 30 6 C27 14 23 20 15 27 Z" fill="#5e3c6b" stroke="#120d08" stroke-width="2"/>
    <line x1="10" y1="19" x2="19" y2="28" stroke="#dfb540" stroke-width="3.2" stroke-linecap="round"/>
    <circle cx="14.5" cy="23.5" r="2.8" fill="#c9443b" stroke="#120d08" stroke-width="1.2"/>`,w14:`<!-- 噬魂巨斧：猩红裂口双刃巨斧 -->
    <line x1="8" y1="31" x2="26" y2="8" stroke="#120d08" stroke-width="5" stroke-linecap="round"/>
    <line x1="8" y1="31" x2="26" y2="8" stroke="#63352b" stroke-width="2.4" stroke-linecap="round"/>
    <path d="M16 7 C24 5 31 11 29 21 C24 17 20 15 16 14 Z" fill="#8f2922" stroke="#120d08" stroke-width="2" stroke-linejoin="round"/>
    <path d="M14 14 C10 17 11 23 16 25 C17 21 17 17 19 15 Z" fill="#63201b" stroke="#120d08" stroke-width="1.8"/>`,a1:`<!-- 旧皮甲：打补丁破皮坎肩 -->
    <path d="M9 10 L14 7 L22 7 L27 10 L25 27 L11 27 Z" fill="#6e5339" stroke="#120d08" stroke-width="2.2" stroke-linejoin="round"/>
    <rect x="13" y="15" width="7" height="6" fill="#8c6d4d" stroke="#120d08" stroke-width="1.3"/>
    <path d="M18 8 L18 14 M22 21 L25 24" stroke="#120d08" stroke-width="1.6"/>`,a2:`<!-- 皮甲：规整绑带硬皮甲 -->
    <path d="M8 10 L14 6 L22 6 L28 10 L26 28 L10 28 Z" fill="#875c34" stroke="#120d08" stroke-width="2.2" stroke-linejoin="round"/>
    <path d="M14 12 L22 12 M14 17 L22 17 M14 22 L22 22" stroke="#24160a" stroke-width="1.8"/>
    <line x1="18" y1="8" x2="18" y2="27" stroke="#d4ad36" stroke-width="1.6"/>`,a3:`<!-- 锁子甲：灰铁环编织甲 -->
    <path d="M7 11 L14 6 L22 6 L29 11 L27 28 L9 28 Z" fill="#707880" stroke="#120d08" stroke-width="2.2" stroke-linejoin="round"/>
    <path d="M11 13 H25 M11 18 H25 M11 23 H25 M14 10 V26 M22 10 V26" stroke="#2b3036" stroke-width="1.3" stroke-dasharray="2 2"/>
    <rect x="10" y="21" width="16" height="3.5" fill="#5e3d21" stroke="#120d08" stroke-width="1.2"/>`,a4:`<!-- 符文布袍：兜帽星纹法袍 -->
    <path d="M12 7 L18 5 L24 7 L29 29 L7 29 Z" fill="#4f3b66" stroke="#120d08" stroke-width="2.2" stroke-linejoin="round"/>
    <path d="M15 7 L18 28 L21 7" fill="#322342" stroke="#dfb540" stroke-width="1.4"/>
    <circle cx="18" cy="16" r="2.2" fill="#a8d8f0"/>`,a5:`<!-- 秘银胸甲：银蓝雕花重板甲 -->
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
    <circle cx="24" cy="23" r="3" fill="#b83228" stroke="#120d08" stroke-width="1.1"/>`};function kt(e,t=0){const i=en[e.id];if(i){const n=t===1?'<span class="fake-dot old">旧</span>':t===2?'<span class="fake-dot gild">镀</span>':t===3?'<span class="fake-dot master">印</span>':"";return`<div class="goods-png-wrap"><img class="goods-png" src="${i}" alt="${e.name}" draggable="false" />${n}</div>`}const o=ri[e.id]??ri.w3;let s="";return t===1?s='<circle cx="9" cy="10" r="2.6" fill="#7a4c21" stroke="#120d08" stroke-width="0.9"/><circle cx="27" cy="27" r="2.8" fill="#5e3717" stroke="#120d08" stroke-width="0.9"/>':t===2?s=`<path d="M6 6 L30 30" stroke="#f5d76e" stroke-width="1.5" stroke-dasharray="3 2.5"/>
               <polygon points="27,5 28.8,8.8 32.2,9.5 29.4,12 30.2,15.5 27,13.6 23.8,15.5 24.6,12 21.8,9.5 25.2,8.8" fill="#f5d76e" stroke="#120d08" stroke-width="1"/>`:t===3&&(s=`<circle cx="26" cy="26" r="7" fill="#b83b32" stroke="#120d08" stroke-width="1.6"/>
               <text x="26" y="29" font-size="8" fill="#fff2d6" text-anchor="middle" font-family="serif" font-weight="700">印</text>`),`<svg class="goods-svg" viewBox="0 0 36 36" width="34" height="34" aria-hidden="true">${o}${s}</svg>`}function lt(e){const t={1:'<circle cx="20" cy="22" r="8" fill="#2e241b" stroke="#120d08" stroke-width="2"/><path d="M12 20 L6 14 M28 20 L34 14" stroke="#120d08" stroke-width="2.2"/><circle cx="17" cy="21" r="1.6" fill="#e8c758"/><circle cx="23" cy="21" r="1.6" fill="#e8c758"/>',2:'<path d="M6 13 L17 20 L23 20 L34 13 L29 29 L11 29 Z" fill="#4f4a43" stroke="#120d08" stroke-width="2.2"/><circle cx="20" cy="18" r="5.5" fill="#3a3630" stroke="#120d08" stroke-width="1.8"/><circle cx="18" cy="17" r="1.3" fill="#e8c758"/><circle cx="22" cy="17" r="1.3" fill="#e8c758"/>',3:'<circle cx="14" cy="21" r="6.5" fill="#40352b" stroke="#120d08" stroke-width="2"/><circle cx="26" cy="21" r="6.5" fill="#40352b" stroke="#120d08" stroke-width="2"/><circle cx="13" cy="20" r="1.6" fill="#d95a4f"/><circle cx="27" cy="20" r="1.6" fill="#d95a4f"/>',4:'<path d="M11 32 L15 11 L25 11 L29 32 Z" fill="#3b4d5c" stroke="#120d08" stroke-width="2.2"/><circle cx="20" cy="15" r="5.5" fill="#23313d" stroke="#120d08" stroke-width="1.8"/><circle cx="18" cy="15" r="1.5" fill="#8ad2e8"/><circle cx="22" cy="15" r="1.5" fill="#8ad2e8"/>',5:'<ellipse cx="20" cy="20" rx="14" ry="9.5" fill="#3b2c20" stroke="#120d08" stroke-width="2.2"/><circle cx="20" cy="20" r="5" fill="#b83b32" stroke="#120d08" stroke-width="1.6"/><circle cx="20" cy="20" r="1.8" fill="#120d08"/>',6:'<circle cx="14" cy="18" r="5" fill="#332b24" stroke="#120d08" stroke-width="2"/><circle cx="26" cy="18" r="5" fill="#332b24" stroke="#120d08" stroke-width="2"/><circle cx="20" cy="26" r="5.5" fill="#332b24" stroke="#120d08" stroke-width="2"/>',7:'<circle cx="20" cy="22" r="7.5" fill="#384d3b" stroke="#120d08" stroke-width="2.2"/><path d="M12 16 Q7 8 15 9 M20 14 Q20 6 24 9 M28 16 Q33 8 25 10" fill="none" stroke="#5e8f66" stroke-width="2.2"/>',8:'<polygon points="20,5 33,16 28,34 12,34 7,16" fill="#5e281d" stroke="#120d08" stroke-width="2.2"/><path d="M14 19 L26 19" stroke="#f5d76e" stroke-width="2.4"/>',9:'<path d="M20 6 L32 33 L8 33 Z" fill="#3a2f4d" stroke="#120d08" stroke-width="2.2"/><circle cx="20" cy="19" r="4" fill="#b79df7" stroke="#120d08" stroke-width="1.4"/>',10:'<circle cx="20" cy="20" r="13.5" fill="#1a0d0b" stroke="#b83b32" stroke-width="2.2" stroke-dasharray="4 2"/><circle cx="20" cy="20" r="6.5" fill="#b83b32"/><circle cx="20" cy="20" r="2.5" fill="#f5d76e"/>'};return`<svg class="mon-svg" viewBox="0 0 40 40" width="38" height="38" aria-hidden="true">${t[e]??t[1]}</svg>`}function ai(e,t){const i=t?"#c24b42":"#d4ad36";return`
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
  `}function st(e){return e==="ledger"?`<svg viewBox="0 0 20 20" width="15" height="15" aria-hidden="true">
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
  </svg>`}function li(e,t=46){return e==="paw"?`
      <svg class="gollum-av" viewBox="0 0 64 64" width="${t}" height="${t}" aria-hidden="true">
        <rect x="2" y="2" width="60" height="60" rx="12" fill="#2c251d" stroke="#8c6d2c" stroke-width="2.5"/>
        <!-- 麻袋轮廓 -->
        <path d="M36 22 Q54 20 55 44 L36 52 Z" fill="#6b5234" stroke="#120d08" stroke-width="2.5"/>
        <path d="M40 24 L48 16 L51 23" fill="#826541" stroke="#120d08" stroke-width="2"/>
        <!-- 灰爪本体：尖大耳 + 灰绿皮 + 贼亮黄眼 -->
        <path d="M10 24 L22 26 L18 34 Z" fill="#596350" stroke="#120d08" stroke-width="2.4" stroke-linejoin="round"/>
        <path d="M44 24 L32 26 L36 34 Z" fill="#596350" stroke="#120d08" stroke-width="2.4" stroke-linejoin="round"/>
        <ellipse cx="27" cy="34" rx="14" ry="13" fill="#68735d" stroke="#120d08" stroke-width="2.6"/>
        <path d="M16 46 Q27 42 38 46 L40 60 L14 60 Z" fill="#473a2c" stroke="#120d08" stroke-width="2.4"/>
        <circle cx="22" cy="32" r="3.4" fill="#f0cf6b" stroke="#120d08" stroke-width="1.6"/>
        <circle cx="32" cy="32" r="3.4" fill="#f0cf6b" stroke="#120d08" stroke-width="1.6"/>
        <circle cx="22.5" cy="32" r="1.2" fill="#120d08"/>
        <circle cx="32.5" cy="32" r="1.2" fill="#120d08"/>
        <path d="M21 40 Q27 44 33 39" fill="none" stroke="#120d08" stroke-width="2.2" stroke-linecap="round"/>
      </svg>`:`
    <svg class="gollum-av" viewBox="0 0 64 64" width="${t}" height="${t}" aria-hidden="true">
      <rect x="2" y="2" width="60" height="60" rx="12" fill="#2a1f18" stroke="#c9a227" stroke-width="2.5"/>
      <!-- 侦察破毡帽 -->
      <path d="M14 24 Q32 8 50 24 Z" fill="#4d3927" stroke="#120d08" stroke-width="2.5"/>
      <path d="M10 25 Q32 19 54 25" fill="none" stroke="#120d08" stroke-width="3.2" stroke-linecap="round"/>
      <!-- 尖耳 + 狡黠面孔 + 闪亮金牙 -->
      <path d="M12 28 L20 30 L17 37 Z" fill="#6b7054" stroke="#120d08" stroke-width="2.2"/>
      <path d="M52 28 L44 30 L47 37 Z" fill="#6b7054" stroke="#120d08" stroke-width="2.2"/>
      <ellipse cx="32" cy="36" rx="13" ry="12" fill="#777d5f" stroke="#120d08" stroke-width="2.6"/>
      <path d="M19 48 Q32 44 45 48 L48 60 L16 60 Z" fill="#593524" stroke="#120d08" stroke-width="2.4"/>
      <path d="M24 32 L29 34 M40 32 L35 34" stroke="#120d08" stroke-width="2.2" stroke-linecap="round"/>
      <circle cx="27" cy="34" r="2.6" fill="#f5d76e" stroke="#120d08" stroke-width="1.3"/>
      <circle cx="37" cy="34" r="2.6" fill="#f5d76e" stroke="#120d08" stroke-width="1.3"/>
      <path d="M23 41 Q32 47 41 41 Z" fill="#1a0d0a" stroke="#120d08" stroke-width="1.8"/>
      <rect x="29" y="41" width="4" height="3.6" fill="#f5d76e" stroke="#120d08" stroke-width="1"/>
      <rect x="34" y="41" width="3.5" height="3.2" fill="#e8e0cf" stroke="#120d08" stroke-width="1"/>
    </svg>`}function tn(e){const t={g_cart:'<rect x="6" y="13" width="20" height="10" rx="2" fill="#7d562d" stroke="#120d08" stroke-width="2"/><line x1="26" y1="15" x2="32" y2="10" stroke="#120d08" stroke-width="2.5"/><circle cx="12" cy="26" r="4.5" fill="#4f483e" stroke="#120d08" stroke-width="2"/><circle cx="24" cy="26" r="4.5" fill="#4f483e" stroke="#120d08" stroke-width="2"/>',g_sack:'<ellipse cx="18" cy="22" rx="11" ry="10" fill="#8c6838" stroke="#120d08" stroke-width="2.2"/><path d="M13 12 L10 6 L18 9 L26 6 L23 12 Z" fill="#a67c46" stroke="#120d08" stroke-width="2"/><line x1="12" y1="13" x2="24" y2="13" stroke="#d4ad36" stroke-width="2.4"/>',g_lockpick:'<path d="M9 28 L22 10 L27 12 L25 16" fill="none" stroke="#c8c2b6" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/><path d="M15 29 L26 17 L30 20" fill="none" stroke="#d4ad36" stroke-width="2.4" stroke-linecap="round"/>',g_oil:'<path d="M13 14 L23 14 L26 28 L10 28 Z" fill="#b8842a" stroke="#120d08" stroke-width="2.2"/><rect x="15" y="8" width="6" height="6" fill="#6b4b28" stroke="#120d08" stroke-width="1.8"/><path d="M23 18 Q30 16 28 24" fill="none" stroke="#120d08" stroke-width="2.2"/>',g_horn:'<path d="M7 20 L25 9 L28 27 L7 23 Z" fill="#b83228" stroke="#120d08" stroke-width="2.2" stroke-linejoin="round"/><rect x="8" y="22" width="4" height="8" rx="1" fill="#47301d" stroke="#120d08" stroke-width="1.8"/><ellipse cx="26.5" cy="18" rx="2.8" ry="8.5" fill="#e8c758" stroke="#120d08" stroke-width="1.8"/>',g_smoke:'<circle cx="18" cy="21" r="9.5" fill="#3a3632" stroke="#120d08" stroke-width="2.2"/><path d="M18 11 Q21 5 26 7" fill="none" stroke="#c9a227" stroke-width="2.2"/><circle cx="27" cy="7" r="2.2" fill="#e8523e"/>',g_goldteeth:'<path d="M7 18 Q18 30 29 18 Q18 12 7 18 Z" fill="#4a1915" stroke="#120d08" stroke-width="2.2"/><rect x="11" y="16" width="4.5" height="6" fill="#f5d76e" stroke="#120d08" stroke-width="1.3"/><rect x="16" y="16" width="4.5" height="6.5" fill="#f5d76e" stroke="#120d08" stroke-width="1.3"/><rect x="21" y="16" width="4.5" height="6" fill="#f5d76e" stroke="#120d08" stroke-width="1.3"/>',g_coat:'<path d="M12 7 L24 7 L30 30 L21 30 L18 22 L15 30 L6 30 Z" fill="#4a3a2c" stroke="#120d08" stroke-width="2.2" stroke-linejoin="round"/><path d="M12 7 L18 15 L24 7" fill="#705841" stroke="#120d08" stroke-width="1.8"/>'};return`<svg viewBox="0 0 36 36" width="30" height="30" aria-hidden="true">${t[e]??t.g_sack}</svg>`}function qt(e){return`<svg viewBox="0 0 20 20" width="14" height="14" style="vertical-align:-2px;margin-right:2px" aria-hidden="true">${{wax:'<circle cx="10" cy="10" r="8" fill="#d9a738" stroke="#120d08" stroke-width="1.6"/><path d="M10 5 Q14 10 10 15 Q6 10 10 5 Z" fill="#fff1c2" stroke="#120d08" stroke-width="1.2"/>',rust_poison:'<circle cx="10" cy="10" r="8" fill="#4a7038" stroke="#120d08" stroke-width="1.6"/><circle cx="8" cy="9" r="1.6" fill="#d5f29b"/><circle cx="12" cy="12" r="1.8" fill="#d5f29b"/>',bell:'<circle cx="10" cy="10" r="8" fill="#b84232" stroke="#120d08" stroke-width="1.6"/><path d="M10 5 C7.5 5.5 6.5 8 6.5 12 L13.5 12 C13.5 8 12.5 5.5 10 5 Z" fill="#f5d76e" stroke="#120d08" stroke-width="1.2"/>',glue:'<circle cx="10" cy="10" r="8" fill="#5e3a73" stroke="#120d08" stroke-width="1.6"/><path d="M6 12 Q10 5 14 12 Q10 15 6 12 Z" fill="#cfa8f0" stroke="#120d08" stroke-width="1.2"/>'}[e]}</svg>`}function Vi(e=18){return`<svg viewBox="0 0 24 24" width="${e}" height="${e}" style="vertical-align:-3px" aria-hidden="true">
    <circle cx="12" cy="12" r="10" fill="#d4ad36" stroke="#120d08" stroke-width="2"/>
    <circle cx="12" cy="12" r="6.8" fill="#7a241b" stroke="#120d08" stroke-width="1.4" stroke-dasharray="3 2"/>
    <text x="12" y="15.5" font-size="9.5" font-weight="900" fill="#fff2cf" text-anchor="middle" font-family="serif">押</text>
  </svg>`}function sn(e){const i={classic:{fill:"#7d4d1b",rim:"#f0cf6b",icon:'<line x1="16" y1="8" x2="16" y2="23" stroke="#fff0c4" stroke-width="2"/><line x1="8" y1="12" x2="24" y2="12" stroke="#fff0c4" stroke-width="2"/><path d="M7 18 Q10 21 13 18 Z M19 16 Q22 19 25 16 Z" fill="#f5d76e"/>'},fake_lord:{fill:"#8a1c16",rim:"#f2b8a8",icon:'<path d="M8 21 L9 12 L13 16 L16 10 L19 16 L23 12 L24 21 Z" fill="#f5d76e" stroke="#240806" stroke-width="1.3"/><line x1="10" y1="23" x2="22" y2="23" stroke="#fff0c4" stroke-width="2"/>'},bookie:{fill:"#8c6914",rim:"#fff0bd",icon:'<rect x="9" y="9" width="14" height="14" rx="2.5" transform="rotate(-10 16 16)" fill="#f5e6c4" stroke="#1a0f06" stroke-width="1.6"/><circle cx="13" cy="13" r="1.6" fill="#8f1e16"/><circle cx="19" cy="19" r="1.6" fill="#8f1e16"/><circle cx="16" cy="16" r="1.6" fill="#1a0f06"/>'},blade_smith:{fill:"#4a1d3d",rim:"#e3b2d9",icon:'<path d="M22 8 L14 19 L11 16 L19 7 Z" fill="#e8e2d5" stroke="#14090e" stroke-width="1.3"/><line x1="10" y1="15" x2="16" y2="21" stroke="#f0cf6b" stroke-width="2.2"/><path d="M10 21 Q8 24 10 25 Q12 24 10 21 Z" fill="#d9382e"/>'}}[e];return`<svg class="style-wax-svg" viewBox="0 0 32 32" width="30" height="30" aria-hidden="true">
    <path d="M16 2 C21 1.5 27 4 29 9.5 C31.5 14 30 21 26.5 25.5 C22.5 30 15 31 10 28.5 C4.5 26.5 1.5 20.5 2.5 14.5 C3.5 8 8.5 2.5 16 2 Z" fill="${i.fill}" stroke="#120a05" stroke-width="2"/>
    <circle cx="16" cy="16" r="10.5" fill="none" stroke="${i.rim}" stroke-width="1" stroke-dasharray="2.5 2" opacity="0.75"/>
    ${i.icon}
  </svg>`}function on(){return`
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
  `}function y(e){return String(e).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;")}function nn(){return`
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
  `}function rn(e){const t=bt(e.rep),i=gt(e),o=ye(e),s=Js(e),n=Ge.map((a,r)=>`
      <div class="lg-row" style="${r===t?"background:rgba(212,173,54,.16);padding:5px 6px;border-radius:5px":""}">
        <span><b style="color:${a.color}">${a.min}+ ${a.name}</b></span>
        <span class="dim-note">客${a.cust} · 进${a.buy} · 钱袋×${a.pk}</span>
      </div>`).join("");return`
    <div class="modal-card parchment-book">
      <div class="book-ribbon"></div>
      <div class="modal-tag">风 评 · 黑 白 双 道</div>
      <div class="modal-title">${o?"☠ 当前路线：黑道恶名":s?"✦ 当前路线：白道口碑":"⚖ 当前路线：灰市游走"}</div>
      <div class="modal-body">
        <div class="card" style="border-left:3px solid ${s?"var(--grn)":"var(--line)"}">
          <b style="color:#467a52">✦ 白道口碑（风评 ≥ 65）</b>
          <div class="dim-note">老主顾高预算登门不验货 · 奇遇 70% 偏向捡漏/锦旗 · 解锁门面 A 线扩客流。</div>
        </div>
        <div class="card" style="border-left:3px solid ${o?"var(--red)":"var(--line)"}">
          <b style="color:var(--red)">☠ 黑道恶名（风评 ≤ 35）</b>
          <div class="dim-note">必来不验货的<b>黑道重金买手</b>（见凶器/黑市溢价 +40%）· 每日免费 1 次<b>拍桌恐吓</b>强卖 · 盘口筹码翻倍且怀疑增速减半 · 可直通【地下教父】结局！</div>
        </div>
        ${n}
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
  `}function an(e,t){const i=[...e.journal.map(s=>({e:s,s:e.season})),...t.archive.map(s=>({e:s,s:s.s??1}))];let o="";if(!i.length)o='<div class="card" style="text-align:center;color:var(--mut);padding:26px 12px">账本还是空的。<br>开门做两单，这里就会有字。</div>';else{const s=new Map;for(const a of i){const r=`${a.s}:${a.e.d}`;s.has(r)||s.set(r,{s:a.s,d:a.e.d,items:[]}),s.get(r).items.push(a.e)}o=[...s.values()].sort((a,r)=>r.s-a.s||r.d-a.d).map(a=>{const r=a.s<e.season;let d=0,l=0;for(const u of a.items)d+=u.v,l+=u.r;const c=a.items.map(u=>{const h=Ss[u.k]??"杂项",k=`${u.who?`${u.who} · `:""}${u.t}${u.note?`（${u.note}）`:""}`,m=u.k==="rep"?`<b class="${u.r>=0?"grn":"red"}">${u.r>=0?"+":""}${Math.round(u.r*10)/10}</b>`:u.v===0?'<b class="dim-note">—</b>':`<b class="${u.v>0?"grn":"red"}">${u.v>0?"+":"−"}${Math.abs(Math.round(u.v))}G</b>`;return`<div class="lg-row"><span class="badge q1">${h}</span><span style="flex:1;min-width:0;font-size:11.5px">${y(k)}</span>${m}</div>`}).join("");return`
          <div class="card">
            <div class="rb-top" style="margin-bottom:6px">
              <span class="gold">${r?`第 ${a.s} 季 · `:""}第 ${a.d} 天</span>
              <span class="dim-note">${a.items.length} 笔 · 净 ${d>=0?"+":"−"}${Math.abs(Math.round(d))}G · 誉 ${l>=0?"+":""}${Math.round(l*10)/10}</span>
            </div>
            ${c}
          </div>`}).join("")}return`
    <div class="modal-card parchment-book">
      <div class="book-ribbon"></div>
      <div class="modal-tag">经 营 账 本</div>
      <div class="modal-title">逐笔买卖与风评流水</div>
      <div class="modal-body">${o}</div>
      <div class="btn-row"><button class="btn btn-stamp" data-close-overlay>合上账本</button></div>
    </div>
  `}function ln(e,t,i){const o=[["weapon","货品"],["monster","怪物"],["people","客谱"],["blood","凶器"],["lore","见闻"],["ending","结局"]].map(([n,a])=>`<div class="tab ${i===n?"on":""}" data-codex-tab="${n}" style="padding:6px 0;font-size:11.5px">${a}</div>`).join("");let s="";if(i==="weapon")s=[["武 器",ci],["护 甲",ui],["消 耗 品",hi]].map(([a,r])=>{const d=r.map(l=>{if(!e.seenW[l.id])return'<div class="lg-row" style="opacity:.45"><span>？？？</span><span class="dim-note">未见过</span></div>';const c=e.soldW[l.id]??0,u=l.kind==="item"?l.desc:`${l.kind==="weapon"?`攻 ${l.atk}`:`防 ${l.def}`} · ${l.cls.join("/")}${l.el!=="无"?` · ${l.el}`:""} · 进价 ${l.cost}G`;return`
              <div class="item-row" style="cursor:default;margin-bottom:5px;padding:7px 8px">
                <div class="ic-box q${l.q}">${kt(l,0)}</div>
                <div class="item-mid">
                  <div class="item-name">${y(l.name)} ${c?`<span class="badge q5">卖过 ${c} 次</span>`:""}</div>
                  <div class="item-meta">${y(u)}</div>
                </div>
              </div>`}).join("");return`<div class="card"><div class="rb-top" style="margin-bottom:6px"><span class="gold">${a}</span></div>${d}</div>`}).join("");else if(i==="monster"){const n=pe(e.day),a=vi(e),r=Math.max(0,a-e.brokerUsedToday),d=e.intelScrap??0;s=`<div class="card" style="padding:8px 10px;margin-bottom:8px">
         <div class="rb-top"><span>已收录 <b class="gold">${ue(e)} / 30</b> 条 · 开放至 <b>${n}F</b></span><span class="dim-note">${ve(e)?"":`可补 ${r} 条`}</span></div>
         <div class="dim-note" style="margin-top:3px">溢出遗书残页：<b class="gold">${d} / 3</b>（满 3 份自动拼出 1 条已开放高层新情报）${e.hotIntelFloor?` · 今日热销 <b class="red">${e.hotIntelFloor}F ×1.4</b>`:""}</div>
       </div>`+te.map(l=>{const c=e.codex[l.floor]??[!1,!1,!1],u=c.filter(Boolean).length;if(l.floor>n)return`<div class="card" style="opacity:.5"><div class="rb-top"><span>${l.floor}层 · ${l.name}</span><span class="dim-note">未开放</span></div></div>`;const h=l.intel.map((L,g)=>{if(c[g])return`<div class="lg-row"><span class="badge q3">${L.tag}</span><span style="flex:1;font-size:11.5px">${y(L.short)} — <span class="dim-note">${y(L.detail)}</span></span></div>`;const p=Li(l.floor),f=!ve(e)&&r>0&&e.cash>=p;return`
              <div class="lg-row">
                <span class="badge q1">${L.tag}</span>
                <span class="dim-note" style="flex:1">？？？</span>
                ${ve(e)?"":`<button class="btn btn-gold-outline btn-sm" style="width:auto;padding:3px 8px;font-size:11px" data-broker="${l.floor}-${g}" ${f?"":"disabled"}>${r<=0?"明日再来":`补 ${p}G`}</button>`}
              </div>`}).join(""),k=u===2?'<span class="badge rec">只差 1 条即可封册！</span>':"",m=Nt(e,l.floor)?e.volumes[l.floor]?`<div class="dim-note" style="margin-top:6px;color:var(--gold)">✓ 已装订《${l.name}攻略》整册（单条已封存）</div>`:`<button class="btn btn-gold-outline btn-sm" style="margin-top:6px" data-bind-vol="${l.floor}">装订为《${l.name}攻略》整册（封住单条零售）</button>`:"";return`
          <div class="card" style="${u===2?"border-color:var(--gold)":""}">
            <div style="display:flex;align-items:center;gap:8px;margin-bottom:6px">
              ${lt(l.floor)}
              <div style="flex:1">
                <div class="rb-top"><span>${l.floor}层 · ${l.name} ${k}</span><span class="gold">${u}/3</span></div>
                <div class="dim-note">威胁 T${l.T} / 杀伤 K${l.K} · 掉落 ${l.drop}G</div>
              </div>
            </div>
            ${h}
            ${m}
          </div>`}).join("")}else if(i==="people"){const n=e.roster.filter(l=>l.recorded).slice().reverse(),a=n.length?n.map(l=>{const c=Ye(l),u=l.dead?`<span class="red">倒在第 ${l.deadFloor} 层</span>`:l.champ?'<span class="gold">已封存 · 第 28 天决战归来</span>':`出征 ${l.visits} 次 · 连胜 ${l.streak}/5`;return`
              <div class="card" style="${l.dead?"opacity:.65;border-left:3px solid var(--red)":l.champ?"border-color:var(--gold)":""}">
                <div style="display:flex;align-items:center;gap:9px">
                  ${Ze(l.cls,l.trait,38)}
                  <div style="flex:1;min-width:0">
                    <div style="font-weight:700;${l.dead?"text-decoration:line-through;text-decoration-color:var(--red);text-decoration-thickness:2px":""}">${y(c)} <span class="dim-note" style="font-weight:400">${l.cls}·${l.trait}</span></div>
                    <div class="dim-note">${u}</div>
                    <div class="dim-note" style="font-style:italic">“${y(l.impression)}”</div>
                  </div>
                </div>
              </div>`}).join(""):'<div class="card" style="text-align:center;color:var(--mut);padding:14px">还没送走过一位客人。送他进塔才会记上常客名录。</div>',r=Ve.map(l=>{const c=e.seenT[l.id]??0,u=ds.map(h=>{const k=!!e.unlockedRows[`${l.id}:${h.k}`];return`<div class="lg-row"><span class="badge q1">${h.t}</span><span style="flex:1;font-size:11.5px;${k?"":"color:var(--dim);font-style:italic"}">${k?y(cs[l.id][h.k]??""):"未　知"}</span></div>`}).join("");return`
        <div class="card">
          <div class="rb-top" style="margin-bottom:5px">
            <span class="trait-pill" style="background:${l.bgHex};border:1px solid ${l.edgeHex}">${l.id}</span>
            <span class="dim-note">${c?`招待 ${c} 次 · 成交 ${e.soldT[l.id]??0} 次`:"尚未登门"}</span>
          </div>
          ${u}
        </div>`}).join(""),d='<div class="card"><div class="rb-top" style="margin-bottom:5px"><span class="gold">五 种 职 业</span></div>'+Ie.map(l=>{const c=!!e.seenC[l.id],u=!!e.unlockedRows[`mech:${l.id}`];return`
          <div style="padding:5px 0;border-top:1px dashed var(--line2)">
            <b>${l.id}</b> <span class="dim-note">${c?l.baseSummary:"未见过"}</span>
            <div class="dim-note" style="margin-top:2px">看家本事：${u?l.mechSummary:"未　知"}</div>
          </div>`}).join("")+"</div>";s=`<div class="gold" style="font-size:12px;margin:2px 0 6px">常 客 名 录（${n.length}）</div>${a}<div class="gold" style="font-size:12px;margin:10px 0 6px">四 性 格 脾 气</div>${r}${d}`}else if(i==="blood"){const n=oe(e).filter(l=>(l.kills??0)>0),a=n.length?n.map(l=>{const c=A[l.id],u=l.bloodStage===2?"☠ 传世凶器（+45% 售价）":l.bloodStage===1?"🩸 沾血（+20% 售价）":`已克死 ${l.kills} 人`;return`<div class="card" style="border-left:3px solid var(--red)">
              <div class="rb-top"><b>${y(c.name)}</b><span class="red">${u}</span></div>
              <div class="dim-note">亡魂名册：${(l.victims??[]).map(y).join("、")||"无名氏"}${l.bonusAtk?` · 血铸攻击 +${l.bonusAtk}`:""}</div>
            </div>`}).join(""):'<div class="card dim-note" style="text-align:center">精良(蓝)及以上武器回收并克死 2/4 任主人后，将觉醒凶器履历！</div>',r=t.museum.length?t.museum.map(l=>`<div class="card" style="border-color:var(--gold)">
              <div class="rb-top"><b class="gold">${y(l.name)}</b><span class="dim-note">第 ${l.season} 季 · 克死 ${l.kills} 人</span></div>
              <div class="dim-note">亡魂：${l.victims.map(y).join("、")||"无名氏"}</div>
            </div>`).join(""):'<div class="card dim-note" style="text-align:center">尚未供奉过传世凶器。武器克死 4 任主人后可在日终供奉上墙，永久珍藏！</div>',d=ct.map(l=>{const c=ht(e,l.id);return`<div class="lg-row" style="padding:5px 0">
        <span>${qt(l.id)}<b>${l.name}</b> <span class="dim-note">(${l.cost}G)</span></span>
        <span class="dim-note" style="text-align:right;max-width:56%">${c?l.short:`🔒 ${l.reqText}`}</span>
      </div>`}).join("");s=`
      <div class="gold" style="font-size:12px;margin:2px 0 6px">本 季 凶 器（架上 ${n.length} / 已上墙 ${e.enshrined.length}）</div>
      ${a}
      <div class="card"><div class="gold" style="font-size:12px;margin-bottom:4px">四 种 黑 心 魔 改 手 艺</div>${d}</div>
      <div class="gold" style="font-size:12px;margin:8px 0 6px">跨 季 镇 店 凶 器 博 物 馆（${t.museum.length}）</div>
      ${r}
    `}else if(i==="lore"){const n=zt(e,t),a=Et.map(d=>{const l=!!(t.secretClues[d.id]||e.cluesThisRun.includes(d.id));return`<div class="lg-row" style="padding:5px 0">
        <span class="${l?"gold":"dim-note"}">${l?"✦":"◇"} <b>${l?d.title:"？？？"}</b></span>
        <span class="dim-note" style="font-size:11px;text-align:right;max-width:54%">${y(l?d.text:d.source)}</span>
      </div>`}).join(""),r=Dt.map(d=>{const l=e.seenEncounters[d.id]??0,c=d.polarity==="pos"?'<span class="badge q2">正向</span>':'<span class="badge fake">暗黑</span>';return`<div class="lg-row" style="padding:4px 0;${l?"":"opacity:.5"}">
        <span>${c} <b>${l?d.title:"？？？"}</b></span>
        <span class="dim-note">${l?`遇过 ${l} 次`:"未触发"}</span>
      </div>`}).join("");s=`
      <div class="card" style="border-color:var(--gold)">
        <div class="rb-top" style="margin-bottom:4px"><b class="gold">商 会 密 约 拼 图（${n} / 4）</b><span class="dim-note">集齐解锁真结局</span></div>
        ${a}
      </div>
      <div class="card">
        <div class="rb-top" style="margin-bottom:4px"><b class="gold">塔 下 12 奇 遇 见 闻</b><span class="dim-note">D6 起随风评触发</span></div>
        ${r}
      </div>
    `}else s=mi.map(n=>{const a=!!t.endings[n.id];return`
        <div class="card" style="${a?"border-color:var(--gold)":"opacity:.6"}">
          <div class="rb-top">
            <span class="${a?"gold":""}">${a?n.name:"？ ？ ？"}</span>
            ${a?'<span class="badge q5">已达成</span>':`<span class="dim-note">+${n.legacyReward} 传承点</span>`}
          </div>
          <div class="dim-note" style="margin-top:4px">${y(a?n.hint:n.tip)}</div>
        </div>`}).join("");return`
    <div class="modal-card parchment-book">
      <div class="book-ribbon"></div>
      <div class="modal-tag">黑 店 图 鉴</div>
      <div class="tabs" style="margin-bottom:8px">${o}</div>
      <div class="modal-body">${s}</div>
      <div class="btn-row"><button class="btn btn-stamp" data-close-overlay>合上图鉴</button></div>
    </div>
  `}function dn(e){const t=e.gollum,i=Zs.map(n=>`
      <div class="gollum-task-chip ${t.pawTask===n.id?"on":""}" data-gollum-paw="${n.id}">
        <b>${n.name}</b>
        <div class="dim-note">${n.desc}</div>
      </div>`).join(""),o=Hs.map(n=>`
      <div class="gollum-task-chip ${t.toothTask===n.id?"on":""}" data-gollum-tooth="${n.id}">
        <b>${n.name}</b>
        <div class="dim-note">${n.desc}</div>
      </div>`).join(""),s=Pi.map(n=>{const a=!!t.gear[n.id],r=!a&&e.cash>=n.cost;return`
      <div class="lg-row" style="align-items:center;padding:6px 0;gap:8px">
        <div class="ic-box q${a?5:2}" style="width:36px;height:36px">${tn(n.id)}</div>
        <div style="flex:1;min-width:0">
          <div style="font-weight:700;font-size:12.5px">${n.name} <span class="badge q1">${n.ownerName}</span></div>
          <div class="dim-note" style="font-size:11px">${n.desc}</div>
        </div>
        ${a?'<span class="badge q5">已装备</span>':`<button class="btn btn-gold-outline btn-sm" style="width:auto;padding:4px 9px;font-size:11.5px" data-buy-ggear="${n.id}" ${r?"":"disabled"}>${n.cost}G</button>`}
      </div>`}).join("");return`
    <div class="modal-card parchment-book">
      <div class="book-ribbon"></div>
      <div class="modal-tag">后 院 · 咕 噜 窝</div>
      <div class="modal-title">灰爪与金牙 · 累计拖尸 ${t.totalDrags} 趟</div>
      <div class="modal-body">
        <div class="card">
          <div style="display:flex;align-items:center;gap:10px;margin-bottom:6px">
            ${li("paw",44)}
            <div><b>大咕噜 · 灰爪</b><div class="dim-note">力大耐操，负责后门拖尸与夜班跑腿</div></div>
          </div>
          <div class="gollum-task-grid">${i}</div>
        </div>

        <div class="card">
          <div style="display:flex;align-items:center;gap:10px;margin-bottom:6px">
            ${li("tooth",44)}
            <div><b>二咕噜 · 金牙</b><div class="dim-note">鬼精话多，负责门廊放风与打听情报</div></div>
          </div>
          <div class="gollum-task-grid">${o}</div>
        </div>

        <div class="card">
          <div class="rb-top" style="margin-bottom:4px"><b class="gold">咕 噜 装 备 铺</b><span class="dim-note">手头 ${Math.round(e.cash)}G</span></div>
          ${s}
        </div>
      </div>
      <div class="btn-row"><button class="btn btn-stamp" data-close-overlay>拍拍它们回前厅</button></div>
    </div>
  `}function cn(e,t,i,o,s){const n=e.day<=e.betPausedUntil,a=qi(e,t,i),r=At(e),d=Math.min(o,Math.max(0,a.length-1)),l=a[d],c=e.activeBet&&e.activeBet.customerOid===t.oid?e.activeBet:null,u=a.map((k,m)=>`
        <div class="bet-opt-row ${d===m?"on":""}" data-bet-opt="${m}">
          <div>
            <b>${y(k.label)}</b>
            <div class="dim-note" style="font-size:11px">${y(k.desc)}</div>
          </div>
          <span class="bet-odds-tag">${k.odds}×</span>
        </div>`).join(""),h=r.map(k=>`
        <button class="btn ${s===k?"btn-stamp":"btn-ink-outline"} btn-sm" data-bet-stake="${k}" ${e.cash<k?"disabled":""}>
          ${k}G
        </button>`).join("");return`
    <div class="modal-card parchment-book bet-modal">
      <div class="modal-tag">${Vi(16)} 后 门 暗 窗 · 生 死 盘 口</div>
      <div class="modal-title" style="font-size:16px">顺手押一注，送进塔立刻派彩</div>
      <div class="modal-body">
        <div class="lg-row" style="padding:3px 0">
          <span class="dim-note">庄家怀疑度（满100查账）</span>
          <b class="${e.betSuspect>=75?"red":"gold"}">${e.betSuspect} / 100</b>
        </div>
        ${n?`<div class="card red" style="text-align:center">地下盘口避风头停盘中，第 ${e.betPausedUntil+1} 天重开。</div>`:c?`<div class="card" style="border-color:var(--gold);text-align:center">
                   <b>本单已下注：「${y(c.label)}」</b><br>
                   <span class="dim-note">押金 ${c.stake}G · 赔率 ${c.odds}× · 命中派彩 <b class="gold">${Math.round(c.stake*c.odds)}G</b></span>
                 </div>`:`${u}
                 <div class="dim-note" style="margin:8px 0 4px">选择赌注筹码（手头 ${Math.round(e.cash)}G）：</div>
                 <div class="btn-row" style="margin-top:0">${h}</div>
                 ${l?`<div class="dim-note" style="text-align:center;margin-top:6px">若命中将派彩 <b class="gold">+${Math.round(s*l.odds)}G</b></div>`:""}`}
      </div>
      <div class="btn-row">
        <button class="btn btn-ink-ghost btn-sm" data-close-overlay>收起暗窗</button>
        ${!n&&!c&&l?`<button class="btn btn-stamp btn-sm" data-action="confirmBet" ${e.cash<s?"disabled":""}>拍筹码下注（−${s}G）</button>`:""}
      </div>
    </div>
  `}function un(e,t){const i=Pt(e),o=e.cash<i.due?`<div class="event-banner" style="border-color:var(--red);margin-bottom:8px">手头金币还差 <b class="red">${i.due-Math.round(e.cash)}G</b> 才够第 ${i.day} 天交租。此时动工是在赌店门。</div>`:"",s=Ms.map(n=>{const a=Ke.filter(d=>d.line===n.id),r=a.map(d=>{const l=N(e,d.id),c=Ut(d.cost,t),u=l?"":Ui(e,d.id),h=Math.round(c*$i(e));return`
          <div class="lg-row" style="align-items:flex-start;padding:7px 0">
            <div style="flex:1;min-width:0;padding-right:8px">
              <div style="font-weight:700;font-size:13px">${d.name}</div>
              <div class="dim-note" style="margin-top:2px">${d.desc}</div>
              ${u?`<div class="red" style="font-size:11px;margin-top:2px">${u}</div>`:""}
            </div>
            <div style="flex:0 0 auto">
              ${l?`<div class="gold" style="font-size:11px;text-align:center;margin-bottom:4px">已建成</div>
                     <button class="btn btn-danger btn-sm" style="padding:4px 8px;font-size:11px" data-sell-up="${d.id}">拆 +${h}G</button>`:`<button class="btn btn-gold-outline btn-sm" style="padding:5px 10px;font-size:12px" data-buy-up="${d.id}" ${u||e.cash<c?"disabled":""}>${c}G</button>`}
            </div>
          </div>`}).join("");return`
      <div class="card">
        <div class="rb-top" style="margin-bottom:4px">
          <span class="gold">${n.name}</span>
          <span class="dim-note">${mt(e,n.id)} / ${a.length}</span>
        </div>
        <div class="dim-note" style="margin-bottom:4px">${n.desc}</div>
        ${r}
      </div>`}).join("");return`
    <div class="modal-card parchment-book">
      <div class="book-ribbon"></div>
      <div class="modal-tag">后 屋 设 施（${He(e)} / ${Ke.length}）</div>
      <div class="modal-title">现金 ${Math.round(e.cash)}G · 下次交租第 ${i.day} 天（${i.due}G）</div>
      <div class="modal-body">${o}${s}</div>
      <div class="btn-row"><button class="btn btn-main" data-close-overlay>回前厅</button></div>
    </div>
  `}function hn(e){const t=bi.map(i=>{const o=!!e.perks[i.id];return`
      <div class="card" style="${o?"border-color:var(--gold)":""}">
        <div class="rb-top">
          <b>${i.name}</b>
          ${o?'<span class="badge q5">已永久解锁</span>':`<button class="btn btn-gold-outline btn-sm" style="width:auto;padding:4px 10px;font-size:11.5px" data-buy-perk="${i.id}" ${e.legacyPoints<i.cost?"disabled":""}>${i.cost} 传承点</button>`}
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
  `}class fn{constructor(t){_(this,"root");_(this,"meta");_(this,"state");_(this,"savedRunExists",!1);_(this,"morningStock",[]);_(this,"morningSelected",new Set);_(this,"servingIdx",null);_(this,"serveTab","goods");_(this,"pickedUid",null);_(this,"previewFakeLv",null);_(this,"pickedIntel",null);_(this,"fakeIntelToggle",!1);_(this,"sliderPrice",0);_(this,"intelTierIdx",1);_(this,"lastTickPrice",-1);_(this,"stageSpecialBubble",null);_(this,"lastShownRep",50);_(this,"expedOut",null);_(this,"expedCust",null);_(this,"expedStepShown",0);_(this,"expedTimer",null);_(this,"expedSpeed",1);_(this,"rentChoice","pay");_(this,"overlay",null);_(this,"overlayOrigin",{x:70,y:4});_(this,"overlayClosing",!1);_(this,"dayBookAnimPending",!1);_(this,"codexTab","weapon");_(this,"guestCardTargetIdx",null);_(this,"salvageCtx",null);_(this,"caughtInfo",null);_(this,"pendingBuyback",null);_(this,"epiphanyContent",null);_(this,"toastMsg","");_(this,"toastTimer",null);_(this,"skipTutorDraft",!1);_(this,"selectedStyle","classic");_(this,"selectedContracts",new Set);_(this,"betOptIdx",0);_(this,"betStake",30);_(this,"gollumDayLogs",[]);_(this,"prologueStep",0);_(this,"nudgeBook",!1);_(this,"nudgeLog",!1);this.root=t,this.meta=Uo();const i=si();this.savedRunExists=!!(i&&i.phase!=="boot"&&i.phase!=="end"),this.state=at(this.meta,!1),this.render()}withPreviewFake(t,i){if(t===null||this.previewFakeLv===null)return i();const o=this.state.inv[t];if(!o||o.fake===this.previewFakeLv)return i();const s=o.fake;o.fake=this.previewFakeLv;try{return i()}finally{o.fake=s}}flashRepDelta(t){const i=this.root.querySelector(".phone"),o=this.root.querySelector(".tb-rep");if(!i||!o)return;o.classList.remove("rep-pop-up","rep-pop-down"),o.offsetWidth,o.classList.add(t>0?"rep-pop-up":"rep-pop-down");const s=i.getBoundingClientRect(),n=o.getBoundingClientRect(),a=document.createElement("div");a.className=`rep-float ${t>0?"up":"down"}`,a.textContent=`风评 ${t>0?"+":"−"}${Math.abs(t)}`,a.style.left=`${Math.round(n.left-s.left+n.width/2)}px`,a.style.top=`${Math.round(n.bottom-s.top+4)}px`,i.appendChild(a),window.setTimeout(()=>a.remove(),1450)}showStampFlash(t="概不退换"){const i=this.root.querySelector(".phone");if(!i)return;const o=i.querySelector(".stamp-flash");o&&o.remove();const s=document.createElement("div");s.className="stamp-flash",s.innerHTML=`<div class="stamp-seal-inner">${y(t)}</div>`,i.appendChild(s),window.setTimeout(()=>s.remove(),760)}captureOrigin(t){const i=this.root.querySelector(".phone");if(!i||!t){this.overlayOrigin={x:72,y:5};return}const o=i.getBoundingClientRect(),s=t.getBoundingClientRect(),n=K(Math.round((s.left+s.width/2-o.left)/Math.max(1,o.width)*100),8,92),a=K(Math.round((s.top+s.height/2-o.top)/Math.max(1,o.height)*100),3,92);this.overlayOrigin={x:n,y:a}}closeOverlayAnimated(t){if(!this.overlay||this.overlayClosing){t==null||t();return}const i=this.root.querySelector(".overlay");if(!i){this.overlay=null,this.render(),t==null||t();return}this.overlayClosing=!0,v.page(),i.classList.add("closing"),window.setTimeout(()=>{this.overlayClosing=!1,this.overlay=null,this.render(),t==null||t()},230)}showToast(t){var s;this.toastMsg=t;const i=this.root.querySelector(".toast");i&&i.remove();const o=document.createElement("div");o.className="toast",o.textContent=t,(s=this.root.querySelector(".phone"))==null||s.appendChild(o),this.toastTimer&&window.clearTimeout(this.toastTimer),this.toastTimer=window.setTimeout(()=>{o.remove(),this.toastMsg=""},2e3)}persist(){this.state.phase!=="boot"&&this.state.phase!=="end"&&Zo(this.state)}currentCustomer(){return this.servingIdx!==null?this.state.customers[this.servingIdx]??null:null}getGuideHint(){var i,o,s;const t=this.state;if(t.phase==="boot"||t.phase==="prologue"||t.phase==="end")return null;if(!t.skipTutor&&t.day===4&&!N(t,"B0"))return"第 4 天新玩法：点下方【后屋】花 160G 修建【后门暗窗】，解锁地下生死盘口边卖货边下暗注！";if(!t.skipTutor&&t.day===4&&N(t,"B0")&&this.servingIdx!==null&&!t.activeBet)return"暗窗已开！点底部黄色筹码【押一注】，顺手赌这位客人死在哪层再送进塔！";if(!t.skipTutor&&t.day===5&&!t.tutDone.gollumOpened&&t.phase==="counter"&&this.servingIdx===null)return"第 5 天解锁【咕噜窝】！点下方去给灰爪与金牙派工、买件顺手装备吧。";if(!t.skipTutor&&t.day===6&&t.dailyEncounter&&!t.dailyEncounter.resolved&&t.phase==="counter"&&this.servingIdx===null)return"第 6 天起：塔下奇遇微剧场开张！处理柜台前的特殊来客，精良(蓝)以上武器克死主人还会觉醒【凶器】！";if(t.skipTutor||t.day>3)return null;if(t.day===1){if(t.phase==="morning")return"第 1 步：只进 1~2 把剑（推荐先买【铁剑】），再点「开门迎客」。";if(t.phase==="counter"&&this.servingIdx===null)return(i=t.customers[0])!=null&&i.done?oe(t).some(a=>a.origin==="recovered")&&t.customers.some(a=>!a.done)?"看见那把【沾灰回收】的铁剑了吗？再卖给下一位客人，一把剑赚两份钱！":"头一单开张漂亮！可继续卖货，或点「打烊结算」进入第 2 天。":"第 2 步：点击第一位【贪婪剑士】，把刚进的铁剑卖给他。";if(this.servingIdx!==null){const n=this.currentCustomer();return n&&!n.bought.length?this.pickedUid===null?"第 3 步：点击下面刚买回来的【铁剑】，展开天平讲价台。":"第 4 步：往右拉动天平，盯着柜台对面他那张贪婪的脸 —— 盖章成交！":"第 5 步：点底部「送客出征」，看他进塔后会发生什么！"}}if(t.day===2){if(t.phase==="morning")return"第 2 天：货架刷出了【战锤】（钝器克石像鬼），买下它再开门。";if(t.phase==="counter"&&this.servingIdx===null&&!((o=t.customers[0])!=null&&o.done))return"新玩法「卖情报」已开！点击第一位【谨慎游侠】，试着卖他一条消息。";if(this.servingIdx===0&&this.serveTab==="goods")return"切到「卖情报」页签 —— 消息零成本，还能决定卖真话还是说反话。"}if(t.day===3){if(t.phase==="morning")return"第 3 天：今天解锁「赝品工艺」！买下便宜货或直接开门。";if(t.phase==="counter"&&this.servingIdx===null&&!((s=t.customers[0])!=null&&s.done))return"点击第一位【贪婪法师】（钱袋最鼓且不验货），体验贴假标赚剪刀差！";if(this.servingIdx===0)return"选中【生锈匕首】→ 在下方点「做旧」贴标 → 看账面飙升后直接卖给他！"}return null}render(){const t=this.state,i=t.phase==="boot"||t.phase==="prologue",o=this.getGuideHint(),s=i?"":`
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
              ${st("ledger")}<span>账</span><em class="tb-cnt">${t.journal.filter(l=>l.d===t.day).length}</em>
            </button>
            <button class="tb-btn tb-charm-codex ${this.nudgeBook?"nudge-glow":""}" data-open-overlay="codex" title="黑店图鉴">
              ${st("codex")}<span>册</span><em class="tb-cnt">${ue(t)}</em>
            </button>
            <button class="tb-btn tb-charm-rules" data-open-overlay="rules" title="掌柜店规">${st("rules")}</button>
            <button class="tb-btn tb-charm-sound ${v.muted?"muted":""}" data-toggle-mute title="音效开关">${st(v.muted?"muted":"sound")}</button>
          </div>
        </header>
        <div class="season-bar">
          <span>赛季</span>
          <div class="sb-cells">
            ${Jt.map((l,c)=>{const u=t.day>l,h=!u&&(c===0||t.day>Jt[c-1]);return`<div class="sb-cell ${u?"done":""} ${h?"cur":""} ${c===5?"final":""}"></div>`}).join("")}
          </div>
          <span>${t.day} / 30</span>
        </div>
        ${o?`<div class="guide-strip"><span class="guide-tag">掌柜便签</span><span>${o}</span></div>`:""}
      `,n=t.phase==="counter";let a="";t.phase==="boot"?a=this.renderBoot():t.phase==="prologue"?a=this.renderPrologue():t.phase==="morning"?a=this.renderMorning():t.phase==="counter"&&this.servingIdx!==null?a=this.renderServe():t.phase==="counter"?a=this.renderCounter():t.phase==="exped"?a=this.renderExped():t.phase==="dayEnd"?a=this.renderDayEnd():t.phase==="rent"?a=this.renderRent():t.phase==="end"&&(a=this.renderEnding());const r=this.renderOverlay();this.root.innerHTML=`
      <div class="stage">
        <div class="phone" style="--bg-wood-url:url('${Q.bgWoodDesk}');--bg-parchment-url:url('${Q.bgParchment}')">
          ${s}
          ${n?`<div class="pov-layout" id="mainScreen">${a}</div>`:`<main class="screen ${t.phase==="boot"?"boot-screen":""}" id="mainScreen">${a}</main>`}
          ${r?`<div class="overlay" style="--origin-x:${this.overlayOrigin.x}%;--origin-y:${this.overlayOrigin.y}%">${r}</div>`:""}
        </div>
      </div>
    `,this.dayBookAnimPending=!1,this.bindEvents();const d=Math.round(t.rep);if(!i&&d!==this.lastShownRep){const l=d-this.lastShownRep;this.lastShownRep=d,Math.abs(l)>0&&Math.abs(l)<=30&&this.flashRepDelta(l)}else i&&(this.lastShownRep=d)}renderPrologue(){const t=[{tag:"序 幕 · 一",img:Q.prologueTower,title:"锁妖塔现世，满城尽是发财梦",body:"荒原尽头一夜之间矗起一座直插云霄的锁妖高塔。商会把怪物悬赏令贴满了十字路口的公告牌——斩一层妖物赏金管饱半年，杀穿顶层更是封爵发财。<br><br>消息一出，四面八方的赏金猎人、落魄剑士、游侠与学徒扛着生锈铁片蜂拥而至，人人都觉着自己就是下一个屠龙大侠。",btn:"继续 ›"},{tag:"序 幕 · 二",img:Q.prologueGollums,title:"淘金热里，最稳的生意是卖铲子",body:"你没那进塔送命的莽劲，倒是在塔门正对面盘下了这间歪脖子装备铺——趁着这波赏金大潮，高低得先发一笔横财。<br><br>铺子里还养着两只你从后巷捡回来的<b>小咕噜</b>。平时它们乖乖帮你擦头盔、扫灰尘、咬金币验成色——就是有个怪癖：<b>天一擦黑就爱钻进塔底乱翻，别人落下的破烂总被它们悄悄拖回后门。</b>",btn:"继续 ›"},{tag:"序 幕 · 三",img:Q.shopStage,title:"离收租还有五天，开门大吉！",body:'窗外已排起长队，每个人的钱袋都叮当作响。商会收租官五天后就会敲门，能不能在这黄金时代赚个盆满钵满，全看今天头一单。<br><br>你点亮柜台油灯，擦净黄铜天平，挂起木招牌清了清嗓子：<br><b class="gold">「欢迎各位大侠！货真价实、童叟无欺——顺带一提，出门概不退换。」</b>',btn:"点灯 · 开张大吉"}],i=t[this.prologueStep]??t[0];return`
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
    `}renderBoot(){const t=Te.find(s=>s.id===this.selectedStyle)??Te[0],i=Te.map((s,n)=>{var d;const a=!!((d=this.meta.unlockedStyles)!=null&&d[s.id]),r=this.selectedStyle===s.id;return`
        <div class="style-card ${r?"on":""} ${a?"":"locked"} tilt-${n%4}" data-pick-style="${s.id}">
          <span class="style-pin"></span>
          ${sn(s.id)}
          <div class="style-card-body">
            <div class="style-card-name">${s.name}${a?"":' <span class="style-lock-ic">🔒</span>'}</div>
            <div class="style-card-sub">${a?s.tag:s.unlockHint}</div>
          </div>
          ${r?'<span class="style-stamp">定</span>':""}
        </div>`}).join(""),o=Ii.map((s,n)=>{const a=this.selectedContracts.has(s.id);return`
        <div class="contract-slip ${a?"on":""} ct-${n}" data-toggle-contract="${s.id}">
          <div class="ct-head"><b>${s.name}</b><span class="ct-pct">+${s.bonusPct}%</span></div>
          <div class="ct-desc">${s.desc}</div>
          ${a?'<span class="ct-seal">契</span>':""}
        </div>`}).join("");return`
      <div class="boot-wrap">
        <div class="boot-backdrop" style="background-image:url('${Q.prologueTower}')"></div>
        <div class="boot-inner">
          <div class="game-logo-hang">
            ${on()}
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
              <b>✦ ${t.name}：</b>${y(t.pros)}
              ${t.cons!=="无额外初始特权。"?`<span class="red">（${y(t.cons)}）</span>`:""}
            </div>
            ${this.meta.totalSeasons>=1||this.skipTutorDraft?`<div class="boot-board-ribbon" style="margin-top:10px"><span>黑 市 血 契 · 叠 加 传 承</span></div>
                   <div class="contract-deck">${o}</div>`:""}
          </div>
          <label class="boot-opts">
            <input type="checkbox" id="chkSkipTutor" ${this.skipTutorDraft?"checked":""} />
            老掌柜模式（跳过前 3 日引导，直接开放全部血契）
          </label>
          <div class="boot-foot">第 ${this.meta.seasonNum} 季 · 结局 ${Object.keys(this.meta.endings).length}/8 · 密约 ${Object.keys(this.meta.secretClues??{}).length}/4 · v3.0</div>
        </div>
      </div>
    `}renderMorning(){const t=this.state,i=Zt(t);let o=0;for(const m of this.morningSelected){const L=A[m];L&&(o+=Rt(t,L))}const s=t.actBanner?`<div class="event-banner act-banner">
           <div class="event-title">🔥 ${y(t.actBanner.title)}</div>
           <div>${y(t.actBanner.desc)}</div>
         </div>`:"",n=t.betAuditPending?`<div class="event-banner" style="border-color:var(--red)">
           <div class="event-title">⚠ 地下庄家登门查假赛！</div>
           <div>盘口怀疑度已爆表！庄家带人敲开后门暗窗，不平息风波无法继续押注。</div>
           <div class="btn-row">
             <button class="btn btn-stamp btn-sm" data-bet-audit="bribe">塞 ${t.gollum.gear.g_smoke?90:180}G 封口继续开盘</button>
             <button class="btn btn-ghost btn-sm" data-bet-audit="pause">关暗窗避风头 2 天</button>
           </div>
         </div>`:"",a=t.gollum.scoutNote?`<div class="scout-strip">🐾 ${y(t.gollum.scoutNote)}</div>`:"",r=t.morningEvent,d=r?`<div class="event-banner ${r.kind==="stomachache"?"warn-banner":""}">
           <div class="event-title">货郎今日异动 · ${y(r.title)}</div>
           <div>${y(r.desc)}</div>
           ${r.kind==="mystery_sack"&&!r.sackBought?`<div class="btn-row"><button class="btn btn-stamp btn-sm" data-action="buyMysterySack" ${t.cash<55?"disabled":""}>掏 55G 摸盲盒麻袋！</button></div>`:""}
           ${r.kind==="price_hike"&&!r.haggleDone?'<div class="btn-row"><button class="btn btn-gold-outline btn-sm" data-action="haggleMerchant">跟货郎砍一刀（60% 打 8 折 / 40% 收走 1 件）</button></div>':""}
         </div>`:"",l=t.dayEvent,c=l?`
        <div class="event-banner">
          <div class="event-title">塔下风声 · ${y(l.title)}</div>
          <div>${l.desc}</div>
          ${l.resolved?"":`<div class="btn-row">
                   <button class="btn btn-main btn-sm" data-event-act="accept">${l.kind==="guild_inspect"?"塞 120G 封口":l.kind==="mystery_box"?"花 85G 买下铁箱":"花 70G 请诗人"}</button>
                   <button class="btn btn-ghost btn-sm" data-event-act="decline">${l.kind==="guild_inspect"?"硬扛（−6 风评）":"算了"}</button>
                 </div>`}
        </div>`:"",u=this.morningStock.length===0?'<div class="card" style="text-align:center;padding:22px 12px;color:var(--mut)">货郎今天拉肚子歇业，后门空空如也。<br><span class="dim-note">盘活手头存货、贴假标或卖情报撑过今天吧！</span></div>':this.morningStock.map(m=>{var C;const L=Rt(t,m),g=this.morningSelected.has(m.id),p=!g&&this.morningSelected.size>=i.buy,f=!g&&o+L>t.cash,x=p||f,$=(C=t.stockConds)==null?void 0:C[m.id],T=t.reservedStockId===m.id,B=m.kind==="item"?m.dur:$==="flawed"?Math.max(1,m.dur-1):$==="fine"?m.dur+1:m.dur,H=!t.skipTutor&&(t.day===1&&m.id==="w3"||t.day===2&&m.id==="w6"||t.day===3&&m.id==="w1"),I=m.kind==="weapon"?`攻 ${m.atk} · ${m.cls.join("/")}${m.el!=="无"?` · ${m.el}`:""} · 耐久 ${B}`:m.kind==="armor"?`防 ${m.def} · 耐久 ${B}`:m.desc;return`
                <div class="item-row ${g?"on":""} ${x?"dis":""} ${H&&!g?"pulse":""}" data-pick-stock="${m.id}">
                  <div class="ic-box q${m.q}">${kt(m,0)}</div>
                  <div class="item-mid">
                    <div class="item-name">
                      <span class="badge q${m.q}">${ts[m.q]}</span>
                      ${y(m.name)}
                      ${H?`<span class="badge rec">${t.day===3?"造假用":"推荐先买"}</span>`:""}
                      ${m.blackMarket?'<span class="badge fake">黑市</span>':""}
                      ${$==="flawed"?'<span class="badge q1">微瑕7折</span>':""}
                      ${$==="fine"?'<span class="badge q5">顺手+1耐</span>':""}
                      ${T?'<span class="badge q3">明日留货</span>':""}
                    </div>
                    <div class="item-meta">${y(I)}</div>
                  </div>
                  <div class="item-price" style="display:flex;flex-direction:column;align-items:flex-end;gap:3px">
                    <div>${L}G${L!==m.cost?`<span class="dim-note" style="text-decoration:line-through;margin-left:3px;font-size:10px">${m.cost}G</span>`:""}</div>
                    ${t.day>=4&&!g?`<button class="reserve-mini ${T?"on":""}" data-reserve-stock="${m.id}" title="付10G留到明天货架">${T?"已留":"留10G"}</button>`:""}
                  </div>
                </div>`}).join(""),h=oe(t).length,k=this.morningSelected.size===0?h>0?"不进货，直接开门":"空架开门迎客":`买下 ${this.morningSelected.size} 件（−${o}G），开门迎客`;return`
      <div class="pg-title">清 晨 · 进 货</div>
      <div class="pg-sub">货郎在后门候着 · 现有库存 ${h} 件 · 最多再进 ${i.buy} 件</div>
      ${s}
      ${n}
      ${a}
      ${d}
      ${c}
      ${u}
      <div class="sticky-foot">
        <div class="dim-note" style="text-align:center;margin-bottom:6px">
          已选 <b>${this.morningSelected.size} / ${i.buy}</b> · 合计 <b class="gold">${o}G</b> · 购后余 <b>${Math.round(t.cash-o)}G</b>
        </div>
        <button class="btn btn-main" data-action="finishMorning">${k}</button>
      </div>
    `}renderCounter(){var p;const t=this.state,i=wi(t),o=bt(t.rep),s=Ge[o+1],n=gt(t),a=t.customers.filter(f=>!f.done).length,r=!t.skipTutor&&t.day<=3&&t.customers[0]&&!t.customers[0].done,d=t.rep<30,l=ye(t),c=Pt(t);let u="";if(t.dailyEncounter){const f=t.dailyEncounter;if(f.resolved)f.resultText&&(u=`<div class="enc-done-strip">${f.polarity==="pos"?"✦":"☠"} <b>${y(f.title)}</b>：${y(f.resultText)}</div>`);else{const x=po(t,f);u=`
          <div class="encounter-card ${f.polarity}">
            <div class="enc-head">
              ${Ze(f.cls,f.trait,38)}
              <div style="flex:1;min-width:0">
                <div class="rb-top">
                  <span class="enc-tag">${f.polarity==="pos"?"✦ 塔下奇遇":"☠ 暗街风波"} · ${y(f.title)}</span>
                </div>
                <div class="dim-note" style="font-size:11px">${y(f.speaker)}</div>
              </div>
            </div>
            <div class="enc-quote">${y(f.quote)}</div>
            <div class="enc-choices">
              ${x.map($=>`
                    <button class="enc-btn ${$.tone}" data-enc-choice="${$.key}" ${$.disabled?"disabled":""}>
                      <b>${y($.label)}</b>
                      <span>${y($.sub)}</span>
                    </button>`).join("")}
            </div>
          </div>`}}const h=t.customers.map((f,x)=>{const $=re(t,f),T=U[f.trait],B=Fe(t,f),H=r&&x>0,I=r&&x===0;let C=I?'<span class="gold">先招待他 ›</span>':'<span class="gold">款待 ›</span>';return f.done&&(f.result==="dead"?C=`<span class="red">死 ${f.deadFloor} 层</span>`:f.result==="refused"?C='<span class="dim-note">已婉拒</span>':f.result==="fled"?C='<span class="gold">逃回</span>':C='<span class="grn">活着回来</span>'),`
          <div class="cust-row ${f.done?"done":""} ${H?"dim":""} ${I?"highlight pulse":""}" data-open-cust="${x}">
            ${Ze(f.cls,f.trait,46)}
            <div class="cust-mid">
              <div class="cust-name">
                <span>${y(B)}</span>
                <span class="dim-note" style="font-weight:400">${f.cls}</span>
                <span class="trait-pill" style="background:${T.bgHex};border:1px solid ${T.edgeHex}">${f.trait}</span>
                ${f.returning?'<span class="badge q5">穿着旧货</span>':""}
                ${f.champ?'<span class="badge fake">封存冠军</span>':""}
                ${f.vip?'<span class="badge q3">老主顾</span>':""}
                ${f.darkBuyer?'<span class="badge dark-pill">黑道金主</span>':""}
                ${f.auditorFlagged?'<span class="badge fake">⚠ 暗访便衣</span>':""}
                ${f.avengingFor?'<span class="badge fake">来报仇</span>':""}
                ${f.loanDeal?'<span class="badge q5">赊账进塔</span>':""}
                ${f.waryLead?'<span class="badge fake">带戒心</span>':""}
              </div>
              <div class="cust-meta">钱袋 <b class="gold">${f.purse-f.spent}G</b>${$&&$.streak>0?` · 连胜 ${$.streak}/5`:""}</div>
              ${$?`<div class="cust-imp">“${y($.impression)}”</div>`:""}
            </div>
            <div style="font-size:12px;flex:0 0 auto">${C}</div>
          </div>`}).join(""),k=oe(t),m=k.length?k.map(f=>{var $;const x=f.bloodStage===2?"(凶器)":f.bloodStage===1?"(沾血)":f.origin==="recovered"?"(回收)":"";return`${(($=A[f.id])==null?void 0:$.name)??"?"}${x}×${f.dur}`}).join("　"):'<span class="red">货架已空</span>',L=!t.skipTutor&&t.day===4&&!N(t,"B0"),g=!t.skipTutor&&t.day===5&&!t.tutDone.gollumOpened;return`
      <div class="pov-stage" style="background-image:url('${Q.shopStage}')">
        <div class="wall-plaque ${d?"rotten":""}" data-open-overlay="rep">
          <div class="wall-plaque-tag">${l?"☠ 黑道招牌 · 恶名特权":d?"🍅 墙上被人泼了烂菜 · 风评":"柜台招牌 · 风评"}</div>
          <div class="wall-plaque-val" style="color:${i.color}">${i.name} · ${Math.round(t.rep)}${n<100?`/${n}`:""}</div>
          <div class="dim-note" style="font-size:10px">${l?"黑道买手+恐吓已开启":s?`再掉 ${Math.max(1,Math.ceil(t.rep-s.min))} 点降档`:"已跌到底"}</div>
        </div>
        <div class="stage-rent-pill">
          <div>第 ${c.day} 天收租</div>
          <b class="gold">${c.due}G</b>
        </div>
        <div class="stage-nameplate" style="left:50%;transform:translateX(-50%);bottom:10px;text-align:center;min-width:210px">
          ${a>0?`门外候着 <b class="gold">${a}</b> 位待宰客人`:"今日客人都已打发完毕"}
        </div>
      </div>

      <div class="pov-desk">
        ${u}
        ${(p=t.darkBounty)!=null&&p.active&&!t.darkBounty.done?'<div class="scout-strip">☠ 暗花生效中：今日只要有客人死在第 2 层及以上，立刻结算 +220G！</div>':""}
        ${h}
        <div class="dim-note" style="text-align:center;margin:8px 0">架上货品：${m}</div>
        <div class="btn-row">
          <button class="btn btn-gold-outline btn-sm ${this.nudgeBook?"pulse":""}" data-open-overlay="codex">图鉴 (${ue(t)})</button>
          <button class="btn btn-gold-outline btn-sm ${L?"pulse":""}" data-open-overlay="upgrade">后屋 (${He(t)}/${Ke.length})</button>
          ${ft(t)?`<button class="btn btn-gold-outline btn-sm ${g?"pulse":""}" data-open-overlay="gollum">咕噜窝</button>`:""}
        </div>
        <button class="btn ${a===0?"btn-main":"btn-ghost"}" style="margin-top:8px" data-action="askCloseDay">
          ${a>0?`打烊结算（尚余 ${a} 位）`:"打 烊 结 算"}
        </button>
      </div>
    `}renderServe(){const t=this.state,i=this.currentCustomer();if(!i)return"";const o=re(t,i),s=U[i.trait],n=i.purse-i.spent,a=[...i.bought];this.serveTab==="goods"&&this.pickedUid!==null&&(i.bought=[...a,this.pickedUid]);const{A:r,D:d,BA:l,BD:c}=this.withPreviewFake(this.pickedUid,()=>({A:It(t,i),D:Ht(t,i),BA:nt(t,i),BD:ze(t,i)}));i.bought=a;const u=Oe(t.day,r,d),h=Oe(t.day,l,c),k=this.pickedUid!==null?this.previewFakeLv??z(t,this.pickedUid):0,m=a.some(C=>z(t,C)>0)||k>0;let L="nod",g=this.stageSpecialBubble??`「${o?o.impression:s.temperLine}」`;if(this.serveTab==="goods"&&this.pickedUid!==null){const C=this.withPreviewFake(this.pickedUid,()=>ae(t,i,this.pickedUid));if(C){const b=K(this.sliderPrice||C.basePrice,C.minPrice,C.maxPrice),w=it(C,b);L=w.mood,g=w.line}}else!this.stageSpecialBubble&&i.bought.length>0&&(L="happy",g="「家伙挑得不错！还卖不卖别的，还是送我进塔？」");const p=Ti(t,i,this.serveTab==="goods"?this.pickedUid:null),f={weapon:"兵",armor:"甲",item:"符",any:"随"},x=p.map(C=>{const b=C.uid!==null?ie(t,C.uid):void 0,w=this.pickedUid!==null&&C.uid===this.pickedUid;return`
          <div class="slot-cell ${C.dead?"dead":w?"prev":b?"on":""}">
            <div class="slot-k">${f[C.kind]}</div>
            <div class="slot-n">${C.dead?"作废":b?y(b.name):"空"}</div>
          </div>`}).join("");let $="";this.serveTab==="goods"&&this.pickedUid!==null?$=this.renderInlineGoodsDrawer(i,this.pickedUid):this.serveTab==="intel"&&this.pickedIntel!==null&&($=this.renderInlineIntelDrawer(i,this.pickedIntel));const T=this.serveTab==="goods"?this.renderGoodsShelf(i):this.renderIntelShelf(i),B=Ne(i),I=!B&&Ni(t,i)===0?"请改天来（免费）":t.refuseFree>0?"婉拒（免费1次）":"婉拒（风评 −1）";return`
      <div class="pov-stage" style="background-image:url('${Q.shopStage}')">
        <div class="stage-bubble" id="stageBubble">${y(g)}</div>
        <div id="stageCharWrap">${ni(i.cls,i.trait,L)}</div>
        <div class="stage-nameplate">
          <b>${y(Fe(t,i))}</b> · ${i.cls}
          <span class="trait-pill" style="background:${s.bgHex};border:1px solid ${s.edgeHex};margin-left:3px">${i.trait}</span>
        </div>
        <div class="stage-pouch">钱袋 ${n}G</div>
      </div>

      <div class="pov-desk">
        <div class="power-strip">
          <div class="ps-num">实际 攻 <b>${Math.round(r)}</b> · 防 <b>${Math.round(d)}</b></div>
          <div style="text-align:right">
            <div>约打到 <b class="${u.min===0?"red":"gold"}">${u.min===0?"1层难过":`第 ${u.min} 层`}</b></div>
            ${m?`<div class="red" style="font-size:10.5px">他以为：攻${Math.round(l)} 防${Math.round(c)}（${h.min}层）</div>`:'<div class="dim-note" style="font-size:10.5px">不含怪物克制/机制</div>'}
          </div>
        </div>

        <div class="slots-row">${x}</div>

        <div class="tabs">
          <div class="tab ${this.serveTab==="goods"?"on":""}" data-serve-tab="goods">卖 货</div>
          <div class="tab ${this.serveTab==="intel"?"on":""} ${ve(t)?"locked":""}" data-serve-tab="intel">
            卖情报${ve(t)?"（第2天）":""}
          </div>
        </div>

        ${$}
        ${T}

        <div class="sticky-foot">
          <div class="btn-row" style="margin-top:0">
            <button class="btn btn-ghost btn-sm" style="flex:0.65" data-action="serveBack">回柜台</button>
            <button class="btn btn-ghost btn-sm" style="flex:0.85" data-action="refuseCust" ${B?"disabled":""}>${B?"已成交":I}</button>
            ${Ri(t)?`<button class="btn ${t.activeBet&&t.activeBet.customerOid===i.oid?"btn-stamp":"btn-gold-outline"} btn-sm" style="flex:0.82" data-open-overlay="bet">
                     ${Vi(15)} ${t.activeBet&&t.activeBet.customerOid===i.oid?`已押 ${t.activeBet.odds}×`:"押一注"}
                   </button>`:""}
            <button class="btn btn-main btn-sm" style="flex:1.25" data-action="sendExped" ${B?"":"disabled"}>
              ${i.bought.length?"送客进塔 ›":i.intel?"空手进塔 ›":"请先成交"}
            </button>
          </div>
        </div>
      </div>
    `}renderGoodsShelf(t){const i=this.state,o=oe(i);if(!o.length)return`<div class="card" style="text-align:center;color:var(--mut);padding:18px 10px">货架空了 —— ${ve(i)?"今天只能请他改天再来了。":"可以切去「卖情报」做无本买卖。"}</div>`;const s=ge[t.cls];return o.map(n=>{const a=A[n.id],r=vt(i,t,a),d=!r&&Wt(i,t,a),l=Math.max(8,Math.round(_i(i,a,t.cls,n.uid)*Fi(i,a,n.uid,t))),c=this.pickedUid===n.uid,u=z(i,n.uid),h=ro(i,a),k=!!i.gollum.gear.g_horn&&!i.gollum.loudUsedToday&&i.gollum.freeBoostUid!==n.uid,m=i.gollum.freeBoostUid===n.uid,L=n.bloodStage===2?`<span class="badge blood2">☠ 传世凶器×${n.kills}</span>`:n.bloodStage===1?`<span class="badge blood1">🩸 沾血×${n.kills}</span>`:"",g=n.mod?`<span class="badge mod-pill">${qt(n.mod)}${Xe[n.mod].name}</span>`:"",p=h?`<span class="badge ${h.tone==="dead"?"fake":"q2"}">${h.text}</span>`:"",f=n.origin==="recovered"?`<span class="badge recycled">沾灰回收${(n.recycledCount??1)>1?` ×${n.recycledCount}`:""}</span>`:n.boughtDay===i.day?'<span class="badge fresh">刚进新货</span>':"",x=a.kind==="weapon"?a.cls.map($=>`${$}×${(s.fit[$]??1).toFixed(1)}`).join(" "):a.kind==="armor"?`护甲×${(a.perk==="mage_robe"&&t.cls==="法师"?1.4:s.fit.甲).toFixed(1)}`:a.desc;return`
          <div class="item-row ${c?"on":""} ${r||d?"":"dis"}" data-pick-uid="${n.uid}">
            <div class="ic-box q${a.q}">${kt(a,u)}</div>
            <div class="item-mid">
              <div class="item-name">
                ${y(a.name)}
                ${L}
                ${g}
                ${p}
                ${f}
                ${u?`<span class="badge fake">${_e[u].name}</span>`:""}
                ${m?'<span class="badge q5">喇叭+25%</span>':""}
                <span class="dim-note" style="font-size:11px">耐久 ${n.dur}</span>
              </div>
              <div class="item-meta">${y(x)}${n.bonusAtk?` · 血铸攻+${n.bonusAtk}`:""}</div>
            </div>
            <div class="item-price" style="display:flex;flex-direction:column;align-items:flex-end;gap:3px">
              <div>${r?`约 ${l}G`:d?`<span class="gold" style="font-size:11px">以旧换新<br>${l}G</span>`:`<span class="red" style="font-size:11px">${Rs(t,a)}</span>`}</div>
              ${k&&(r||d)?`<button class="reserve-mini" data-use-horn="${n.uid}">📣喊+25%</button>`:""}
            </div>
          </div>`}).join("")}renderInlineGoodsDrawer(t,i){const o=this.state,s=ie(o,i);if(!s)return"";const n=z(o,i),a=this.previewFakeLv??n,r=this.withPreviewFake(i,()=>ae(o,t,i));if(!r)return"";this.sliderPrice=K(this.sliderPrice||r.basePrice,r.minPrice,r.maxPrice);const d=it(r,this.sliderPrice),l=a>0&&a!==n,c=l?rt(o,a):{total:0},u=l&&o.cash<c.total;let h="";if(!gi(o)&&s.kind!=="item"){const I=xi(o),C=Math.abs(R.fakeCaught);h=`
        <div class="dim-note" style="margin-bottom:3px">暗格造假试贴（账面暴涨 · 进塔卷刃 · <b>切换预览不扣费</b>）：</div>
        <div class="craft-row">
          ${_e.map(b=>{const w=rt(o,b.lv),P=n===b.lv&&b.lv>0,V=b.lv?P?" (已贴)":` (${w.total}G)`:"";return`<span class="craft-chip ${a===b.lv?"on":""}" data-craft="${i}:${b.lv}">
              ${b.name}${b.lv?` ×${b.bookMul}`:""}${V}
            </span>`}).join("")}
        </div>
        ${a>0?`<div class="risk-strip">⚠ 赝品代价：成交 <b>风评 −${I}</b>（当场识破 <b>风评 −${C}</b>）且留永久污点${l?` · 成交时扣除工艺费 <b>${c.total}G</b>${u?"（金币不足）":""}`:""}</div>`:""}`}const k=re(o,t),L=(N(o,"A2")||!!this.meta.perks.memoryPrice)&&k?k.lastPaidByGoods[s.id]:void 0,g=r.basePrice>0?this.sliderPrice/r.basePrice:1,p=K(Math.round((g-1)*26),-16,18),f=d.zone==="angry"||d.zone==="insulted"||d.zone==="walkout"||d.zone==="skint",x=r.skint||u,$=o.inv[i],T=ct.some(I=>ht(o,I.id)),B=s.kind!=="item"&&T?`<div class="dim-note" style="margin:5px 0 3px">后屋黑心魔改（立即施工，附带阴损特效）：</div>
           <div class="craft-row">
             ${ct.map(I=>{const C=ht(o,I.id),b=($==null?void 0:$.mod)===I.id;return`<span class="craft-chip ${b?"on":""} ${C?"":"locked"}" data-apply-mod="${i}:${I.id}" title="${y(C?I.desc:I.reqText)}">
                 ${qt(I.id)}${I.name}${b?" ✓":C?` (${I.cost}G)`:" 🔒"}
               </span>`}).join("")}
           </div>`:"",H=yt(o,"loan_street")&&r.skint&&s.kind==="weapon"&&!t.loanDeal;return`
      <div class="price-drawer">
        ${h}
        ${B}
        <div class="pd-top">
          <div style="display:flex;align-items:center;gap:10px">
            ${a>=2?Jo(s,a):`<div id="brassScaleWrap">${ai(p,f)}</div>`}
            <div>
              <span class="dim-note">黄铜天平 · ${y(s.name)}</span>
              <div class="pd-price" id="pdPriceNum">${this.sliderPrice}G</div>
            </div>
          </div>
          <span class="pd-band ${d.zone}" id="pdBand">${d.bandLabel}</span>
        </div>
        <input class="pd-range" id="pdSlider" type="range" min="${r.minPrice}" max="${r.maxPrice}" value="${this.sliderPrice}" ${r.skint?"disabled":""} />
        <div class="pd-scale">
          <span>底 ${r.minPrice}G</span>
          <span>建议 ${r.basePrice}G</span>
          <span>钱袋余 ${r.purseLeft}G</span>
        </div>
        <div class="btn-row" style="margin-top:0;margin-bottom:8px">
          <button class="btn btn-ghost btn-sm" data-quick-k="0.8">友情</button>
          <button class="btn btn-ghost btn-sm" data-quick-k="1.0">建议</button>
          <button class="btn btn-ghost btn-sm" data-quick-k="1.35">高价</button>
          ${L?`<button class="btn btn-gold-outline btn-sm" data-quick-abs="${L}">记忆 ${L}G</button>`:""}
        </div>
        <div class="btn-row" style="margin-top:0">
          <button class="btn btn-ghost btn-sm" style="flex:0.55" data-action="unpick">收起</button>
          ${H?'<button class="btn btn-stamp btn-sm" style="flex:1.45" data-action="offerLoan">签高利贷欠条赊给他进塔！</button>':`<button class="btn btn-stamp btn-sm" style="flex:1.45" data-action="dealGoods" ${x?"disabled":""}>
                  ${r.skint?"他钱袋不够":u?`缺工艺费 ${c.total}G`:`盖章成交 · ${this.sliderPrice}G${l?`（含工费−${c.total}G）`:"（概不退换）"}`}
                </button>`}
        </div>
      </div>
    `}renderIntelShelf(t){var n;const i=this.state;if(U[t.trait].noIntel)return me(i,`${t.trait}:buy`),me(i,`${t.trait}:iprice`),'<div class="card" style="text-align:center;color:var(--mut);padding:20px">「老子不需要别人教怎么打怪。」<br><span class="dim-note">他连纸条都没瞄一眼。</span></div>';if(t.intel)return'<div class="card" style="text-align:center;color:var(--mut);padding:18px">他已经买走了一条消息 —— 一个人只信一条。<br><span class="dim-note">现在可以直接点底部「送客出征」。</span></div>';const s=[];for(let a=1;a<=10;a++){const r=te[a-1];if(i.volumes[a]){if(i.volFake[a])continue;const l=Gi(i,a),c=((n=this.pickedIntel)==null?void 0:n.isVol)&&this.pickedIntel.floor===a,u=i.hotIntelFloor===a?'<span class="badge fake">今日热销×1.4</span>':"";s.push(`
          <div class="item-row ${c?"on":""}" data-pick-intel="v:${a}:-1">
            <div class="ic-box q5">${lt(a)}</div>
            <div class="item-mid">
              <div class="item-name"><span class="badge q5">整册</span>《${r.name}攻略》${u}</div>
              <div class="item-meta">三条合一 · ${i.volBlab[a]?"已被贪婪传开（六折）":"一次讲透弱点/抗性/机制"}</div>
            </div>
            <div class="item-price">${l}G</div>
          </div>`);continue}const d=i.codex[a];if(d)for(let l=0;l<3;l++){if(!d[l])continue;const c=`${a}-${l}`;if(!!i.intelFake[c])continue;const h=i.intelSold[c]??0,k=Ci(i,a,l,t.trait),m=!!(this.pickedIntel&&!this.pickedIntel.isVol&&this.pickedIntel.floor===a&&this.pickedIntel.idx===l),L=i.hotIntelFloor===a?'<span class="badge fake">热销×1.4</span>':"";s.push(`
          <div class="item-row ${m?"on":""}" data-pick-intel="s:${a}:${l}">
            <div class="ic-box q3">${lt(a)}</div>
            <div class="item-mid">
              <div class="item-name">${r.name} · ${r.intel[l].tag} ${L}</div>
              <div class="item-meta">${y(r.intel[l].short)}${h?` · 已卖 ${h} 次`:""}${i.intelBlab[c]?" · 六折外传":""}</div>
            </div>
            <div class="item-price">${k}G</div>
          </div>`)}}return s.length?s.join(""):'<div class="card" style="text-align:center;color:var(--mut);padding:20px">手里还没有能卖的干净情报。<br><span class="dim-note">让客人死在塔里，尸体自然会带回消息。</span></div>'}renderInlineIntelDrawer(t,i){const o=this.state,s=U[t.trait],n=te[i.floor-1],a=Vt(o,t,i.floor,i.idx,i.isVol,this.fakeIntelToggle);s.noRip&&this.intelTierIdx===2&&(this.intelTierIdx=1);const r=i.isVol?"「把三样全说成反话 —— 骗他往最致命的坑里跳。」":n.intel[i.idx].fakeText,d=Bt.map((c,u)=>{const h=a.skint||!!s.noRip&&u===2,k=K(Math.round(a.basePrice*c.k),a.minPrice,a.maxPrice),m=it(a,k);return`
        <div class="tier-card ${this.intelTierIdx===u?"on":""} ${h?"off":""}" data-intel-tier="${u}">
          <div style="font-weight:700">${c.name}</div>
          <div class="gold" style="font-size:15px;font-weight:800;margin:2px 0">${k}G</div>
          <div class="dim-note">${h?s.noRip&&u===2?"他拒接":"钱不够":m.bandLabel}</div>
        </div>`}).join(""),l=K(Math.round(a.basePrice*Bt[this.intelTierIdx].k),a.minPrice,a.maxPrice);return`
      <div class="price-drawer">
        <div class="rb-top" style="margin-bottom:6px">
          <b>${i.isVol?`《${n.name}攻略》整册`:`${n.name} · ${n.intel[i.idx].tag}`}</b>
          <label style="font-size:12px;color:${this.fakeIntelToggle?"var(--red)":"var(--mut)"};cursor:pointer">
            <input type="checkbox" id="chkFakeIntel" ${this.fakeIntelToggle?"checked":""} /> 改成反话（假情报）
          </label>
        </div>
        ${this.fakeIntelToggle?`<div class="pd-react" style="border-left-color:var(--red)">${y(r)}</div>
               <div class="dim-note" style="color:var(--red);margin-bottom:4px">☠ 后果预判：他会高估自己硬冲深层，<b>极易阵亡送回装备与掉落！</b></div>
               <div class="risk-strip">⚠ 假情报代价：成交 <b>风评 −${i.isVol?fi:Math.abs(R.intelFake)}</b>（精明识破 <b>−${Math.abs(Gt)}</b> / 谨慎尸身翻出 <b>−${Math.abs(ki)}</b>）且该条作废留污点</div>`:`<div class="dim-note" style="margin-bottom:4px;color:#9cd4a6">✦ 后果预判：他会见好就收<b>易生还带走装备</b>（风评 +${i.isVol?R.volTrue:R.intelTrue}，适合养常客/赚稳妥情报费）</div>`}
        <div class="tier-grid">${d}</div>
        <div class="btn-row" style="margin-top:4px">
          <button class="btn btn-ghost btn-sm" style="flex:0.6" data-action="unpick">收起</button>
          <button class="btn btn-main btn-sm" style="flex:1.4" data-action="dealIntel" ${a.skint?"disabled":""}>
            ${a.skint?"他钱袋不够":`卖出消息（${l}G）`}
          </button>
        </div>
      </div>
    `}renderExped(){const t=this.expedOut,i=this.expedCust;if(!t||!i)return"";const o=re(this.state,i),s=U[i.trait],n=Fe(this.state,i),a=this.expedStepShown>=t.steps.length,r={kill:"瞬 杀",pass:"通 过",win:"险 胜",grit:"苦 战",sneak:"潜 行",die:"阵 亡",flee:"逃 跑",escape:"卷轴逃生"},d=()=>t.repChanges.length?`<div class="rep-pill-list">${t.repChanges.map(h=>`<div class="rep-pill ${h.v>=0?"up":"down"}"><b>风评 ${h.v>=0?"+":"−"}${Math.abs(h.v)}</b> · ${y(h.reason)}</div>`).join("")}</div>`:"",c=t.steps.slice(0,this.expedStepShown).map(h=>`
          <div class="trail-node ${h.res}">
            <div class="trail-axis">
              <div class="trail-floor">${h.floor}F</div>
              <div class="trail-line"></div>
            </div>
            <div class="trail-entry">
              <div class="trail-head">
                <div class="trail-mon-ico">${lt(h.floor)}</div>
                <div style="flex:1;min-width:0">
                  <div class="trail-mon-name">${h.monsterName}</div>
                  <div class="trail-stats">攻 ${h.A} / 敌威 ${h.T} · 防 ${h.D} / 敌伤 ${h.K}</div>
                </div>
                <span class="trail-stamp ${h.res}">${r[h.res]}</span>
              </div>
              ${h.notes.length?`<div class="trail-notes">${h.notes.map(y).join("<br>")}</div>`:""}
            </div>
          </div>`).join("");let u="";if(a){if(!t.alive)u=`
          <div class="exped-receipt dead">
            <div class="receipt-seal">后门回执 · 阵亡第 ${t.deadFloor} 层</div>
            <div class="woodcut-frame" style="margin:8px 0">
              <img class="gollum-art-img" style="margin:0;border:none" src="${Q.gollumDrag}" alt="小咕噜后门拖尸回收" />
            </div>
            <div class="receipt-headline dead">黑店血赚！掉落 +${t.dropGold}G · 回收 ${t.recoveredUids.length} 件${t.destroyedUids.length?`（碎 ${t.destroyedUids.length} 件）`:""}</div>
            <div class="receipt-report">${y(t.gollumReport)}</div>
            <div class="receipt-flavor">${y(t.flavorLine)}</div>
            ${t.sharpRevealedName?`<div class="receipt-dogtag">
                     ${tt.精明.line.replace(/\{name\}/g,y(t.sharpRevealedName))}
                   </div>`:""}
            ${t.gainedIntelFloor?`<div class="receipt-intel">
                     <div>✦ 从兜里摸出残页：第 ${t.gainedIntelFloor} 层【${te[t.gainedIntelFloor-1].name}】情报！</div>
                     <button class="btn btn-ink-outline btn-sm pulse" style="margin-top:6px" data-open-monster-codex>翻开图鉴看看他怎么死的 ›</button>
                   </div>`:t.overflowGold?`<div class="receipt-bonus">📜 该层情报已满，遗书卖给说书人赚 <b>+${t.overflowGold}G</b>${t.scrapSynthFloor?` · 三份残页自动拼出第 ${t.scrapSynthFloor} 层新情报！`:`（残页 ${this.state.intelScrap}/3）`}</div>`:""}
            ${t.weaponAwakened?`<div class="receipt-intel" style="border-color:var(--red)">
                     <div>☠ <b>${t.weaponAwakened.stage===2?"传世凶器觉醒！":"凶器沾血觉醒！"}</b>【${y(t.weaponAwakened.name)}】已克死 ${t.weaponAwakened.kills} 任主人，身价暴涨！</div>
                   </div>`:""}
            ${t.bountyPaid?`<div class="receipt-bonus">☠ 暗花黑单兑现：后门塞进 <b>+${t.bountyPaid}G</b> 买命赏金！</div>`:""}
            ${t.loanSettled?`<div class="receipt-bonus">📜 高利贷结算：<b>${y(t.loanSettled.note)}</b></div>`:""}
            ${t.betResult?`<div class="receipt-bonus" style="border-color:${t.betResult.won?"var(--gold)":"var(--red)"}">🎲 ${y(t.betResult.desc)}</div>`:""}
            ${t.clueFound?`<div class="receipt-bonus">✦ 意外截获商会密约：【${y(t.clueFound)}】！</div>`:""}
            ${d()}
          </div>`;else{const h=t.champWin?"深渊之心已破 —— 真结局达成！":t.escaped?"撕开传送卷轴脱身":t.fled?"他脚底抹油逃回来了":"糟了 —— 他居然活着走出了高塔！";u=`
          <div class="exped-receipt ${t.champWin?"champ":"alive-sting"}">
            <div class="receipt-seal">${t.champWin?"深渊捷报":"后门回执 · 空手而归"}</div>
            ${t.champWin?"":`<div class="woodcut-frame" style="margin:8px 0">
                     <img class="gollum-art-img" style="margin:0;border:none" src="${Q.gollumEmpty}" alt="小咕噜空手而归" />
                   </div>`}
            <div class="receipt-headline ${t.champWin?"champ":"dead"}">${h}</div>
            <div class="receipt-report">${y(t.gollumReport)}</div>
            <div class="receipt-flavor">${y(t.flavorLine)}</div>
            ${t.causeGuess?`<div class="receipt-cause">${y(t.causeGuess)}</div>`:""}
            ${t.tipGold?`<div class="receipt-bonus">✦ 精明按图索骥分红 <b>+${t.tipGold}G</b>（下位客人钱袋 +10%）</div>`:""}
            ${t.thiefIntelFloor?`<div class="receipt-bonus">✦ 盗贼顺手摸回了第 ${t.thiefIntelFloor} 层情报！</div>`:""}
            ${t.informantIntelFloor?`<div class="receipt-bonus">✦ 线人网传回第 ${t.informantIntelFloor} 层情报！</div>`:""}
            ${t.loanSettled?`<div class="receipt-bonus">📜 高利贷收回：<b>${y(t.loanSettled.note)}</b></div>`:""}
            ${t.betResult?`<div class="receipt-bonus" style="border-color:${t.betResult.won?"var(--gold)":"var(--red)"}">🎲 ${y(t.betResult.desc)}</div>`:""}
            ${t.clueFound?`<div class="receipt-bonus">✦ 获得商会密约：【${y(t.clueFound)}】！</div>`:""}
            ${d()}
          </div>`}t.consumedItemNames.length&&(u+=`<div class="ink-sub" style="text-align:center;margin-top:6px">一次性耗材已用尽：${t.consumedItemNames.join("、")}</div>`)}return`
      <div class="exped-scroll">
        <div class="book-ribbon"></div>
        <div class="exped-header">
          ${Ze(i.cls,i.trait,50)}
          <div style="flex:1;min-width:0">
            <div class="wax-badge">${t.champFinal?"深渊决战手记":"锁妖塔战地手记"}</div>
            <div class="exped-guest-name">
              ${y(n)} <span class="ink-sub">${i.cls}</span>
              <span class="trait-pill" style="background:${s.bgHex};border:1px solid ${s.edgeHex}">${i.trait}</span>
            </div>
            <div class="ink-sub">目标 <b>第 ${t.target} 层</b> / 开放 ${t.openFloors} 层</div>
          </div>
        </div>
        ${o?`<div class="exped-quote">“${y(o.impression)}”</div>`:""}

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
    `}startExpedAnimation(){this.expedTimer&&window.clearTimeout(this.expedTimer);const t=this.expedOut;if(!t)return;if(this.expedStepShown>=t.steps.length){t.alive?t.champWin?v.fanfare():v.page():v.coin();return}const i=Math.round(520/this.expedSpeed);this.expedTimer=window.setTimeout(()=>{this.expedStepShown++;const o=t.steps[this.expedStepShown-1];(o==null?void 0:o.res)==="die"||(o==null?void 0:o.res)==="flee"?v.fail():v.clash(),this.render(),this.startExpedAnimation()},i)}renderDayEnd(){const t=this.state;let i=0;const o=t.ledger.map(l=>(i+=l.v,`<div class="lg-row"><span>${y(l.t)}${l.note?` <span class="dim-note">(${y(l.note)})</span>`:""}</span><b class="${l.v>=0?"grn":"red"}">${l.v>=0?"+":"−"}${Math.abs(Math.round(l.v))}G</b></div>`)).join(""),s=t.repLog.map(l=>`<div class="lg-row"><span>${y(l.t)}</span><b class="${l.v>=0?"grn":"red"}">${l.v>=0?"+":""}${l.v}</b></div>`).join(""),n=oe(t),a=Ro(t),r=Pt(t),d=n.filter(l=>(l.bloodStage??0)>=2);return`
      <div class="daybook-sheet ${this.dayBookAnimPending?"unfolding":""}" id="dayBookSheet">
        <div class="book-ribbon"></div>
        <div class="wax-badge" style="margin-bottom:6px">日 终 账 簿 · 第 ${t.day} 天</div>
        <div class="pg-title ink-title" style="text-align:left;font-size:18px;letter-spacing:2px;margin:2px 0">吹灯算账</div>
        <div class="ink-sub" style="margin-bottom:10px">下次收租：第 ${r.day} 天 · 应交 <b>${r.due}G</b></div>
        <div class="parchment-box">
          ${o||'<div class="dim-note" style="text-align:center;padding:8px">今天一笔生意没开张。</div>'}
          <div class="lg-row total"><span>当日净收支</span><b class="${i>=0?"grn":"red"}">${i>=0?"+":"−"}${Math.abs(Math.round(i))}G</b></div>
          <div class="lg-row"><span>手头现金</span><b class="gold">${Math.round(t.cash)}G</b></div>
          <div class="lg-row"><span>图鉴 / 后屋 / 库存</span><b>${ue(t)}条 · ${He(t)}项 · ${n.length}件</b></div>
          ${t.betProfitTotal>0?`<div class="lg-row"><span>本季盘口净赚</span><b class="gold">+${Math.round(t.betProfitTotal)}G</b></div>`:""}
          ${t.debt>0?`<div class="lg-row"><span class="red">滚利欠租</span><b class="red">${t.debt}G</b></div>`:""}
        </div>
        ${this.gollumDayLogs.length?`<div class="parchment-box"><div class="rb-top" style="margin-bottom:4px"><span class="gold">🐾 灰爪与金牙晚间汇报</span></div>${this.gollumDayLogs.map(l=>`<div class="dim-note" style="padding:2px 0">• ${y(l)}</div>`).join("")}</div>`:""}
        ${d.length?`<div class="parchment-box" style="border-color:var(--red)">
                 <div class="rb-top" style="margin-bottom:5px"><b class="red">☠ 传世凶器可上墙供奉！</b><span class="dim-note">全客钱袋+8% · 赔率+15%</span></div>
                 ${d.map(l=>{const c=A[l.id];return`<button class="btn btn-stamp btn-sm" style="margin-top:4px" data-enshrine-uid="${l.uid}">供奉《嗜血·${y(c.name)}》（克死 ${l.kills} 人）入镇店博物馆</button>`}).join("")}
               </div>`:""}
        ${s?`<div class="parchment-box"><div class="rb-top" style="margin-bottom:4px"><span class="gold">今日风评流水</span><span>当前 ${Math.round(t.rep)}</span></div>${s}</div>`:""}
        <div class="btn-row">
          <button class="btn btn-ink-outline btn-sm" data-open-overlay="upgrade">后屋 (${He(t)}/${Ke.length})</button>
          ${ft(t)?'<button class="btn btn-ink-outline btn-sm" data-open-overlay="gollum">咕噜窝</button>':""}
          <button class="btn btn-ink-ghost btn-sm" data-action="pawnStock" ${n.length?"":"disabled"}>
            ${n.length?`${Math.round(jt(t)*100)/10}折出货 (+${a}G)`:"无货可当"}
          </button>
        </div>
        <button class="btn btn-stamp" style="margin-top:10px" data-action="nextDay">
          ${t.day===30?"合上账本 · 结算终期房租":"合上账本 · 吹灯歇息"}
        </button>
      </div>
    `}renderRent(){const t=this.state,i=Math.round((Ce[t.day]??0)*dt(t)),o=i+t.debt,s=Math.ceil(t.day/5),n=t.cash>=o,a=t.debtTimes<We(t);return this.rentChoice==="pay"&&!n&&(this.rentChoice=a?"owe":"seize"),this.rentChoice==="owe"&&!a&&(this.rentChoice="seize"),`
      <div class="woodcut-frame" style="margin-bottom:10px">
        <img class="rent-art-img" src="${Q.rentHand}" alt="收租官拍桌催租" />
      </div>
      <div class="pg-title">收 租 官 上 门</div>
      <div class="pg-sub">第 ${s} / 6 期 · 赛季第 ${t.day} / 30 天</div>
      <div class="card parchment-inline">
        <p style="margin-top:0">「这五天的铺租，<b class="gold">${i}G</b>。」铁戒重重砸在柜台上，油灯一晃。</p>
        ${t.debt>0?`<p class="red">连同前期滚利欠租 ${t.debt}G，合计应交 <b>${o}G</b>。</p>`:""}
        <div class="lg-row"><span>本期应交</span><b class="red">${o}G</b></div>
        <div class="lg-row"><span>手头金币</span><b class="gold">${Math.round(t.cash)}G</b></div>
        <div class="lg-row"><span>全季宽限已用</span><b>${t.debtTimes} / ${We(t)} 次</b></div>
      </div>

      <div class="card ${this.rentChoice==="pay"?"highlight":""}" style="${n?"cursor:pointer":"opacity:.4"}" data-rent-pick="pay">
        <b>交清（余 ${Math.round(t.cash-o)}G）</b>
        <div class="dim-note">${n?"银货两讫，他收了钱便走。":`还差 ${o-Math.round(t.cash)}G。`}</div>
      </div>

      <div class="card ${this.rentChoice==="owe"?"highlight":""}" style="${a?"cursor:pointer":"opacity:.4"}" data-rent-pick="owe">
        <b>求他宽限（滚利两成 → ${Math.round(o*1.2)}G，风评 −3）</b>
        <div class="dim-note">${a?`全季累计限 ${We(t)} 次，永不重置。`:"宽限次数已用尽，他不再听你求情。"}</div>
      </div>

      <div class="card ${this.rentChoice==="seize"?"highlight":""}" style="cursor:pointer" data-rent-pick="seize">
        <b class="red">交不出来，任由查封</b>
        <div class="dim-note">铁锁挂上门环，本季就此结束。</div>
      </div>

      <button class="btn btn-stamp" data-action="confirmRent">盖 印 落 实</button>
    `}renderEnding(){var r;const t=this.state,i=pt(t,t.ending==="bust",this.meta),o=t.champ?Qe(t,t.champ.rid):void 0,s=o?Ye(o):"",n=((r=Te.find(d=>d.id===t.originStyle))==null?void 0:r.name)??"经典黑店",a=zt(t,this.meta);return`
      <div class="pg-title">终 局 · 第 ${t.season} 季</div>
      <div class="card highlight" style="text-align:center;padding:18px 14px">
        <div style="font-family:'Songti SC',serif;font-size:24px;letter-spacing:5px;color:var(--gold);margin-bottom:8px">${i.def.name}</div>
        <p style="font-style:italic;color:var(--ink)">「${y(i.def.hint)}」</p>
        ${i.id==="champion"?`<p class="dim-note">踏穿深渊之人：<b>${y(s)}</b>${s==="陌生的"?" —— 你到最后也不知道他叫什么。":""}</p>`:""}
        <div class="lg-row"><span>开局流派</span><b>${y(n)}${t.contracts.length?` · ${t.contracts.length} 契约`:""}</b></div>
        <div class="lg-row"><span>终局金币</span><b class="gold">${Math.round(t.cash)}G</b></div>
        <div class="lg-row"><span>怪物图鉴</span><b>${i.codexTotal} / 30 条</b></div>
        <div class="lg-row"><span>后屋设施 / 凶器上墙</span><b>${i.upTotal} 项 · ${t.enshrined.length} 件</b></div>
        <div class="lg-row"><span>盘口累计净利 / 商会密约</span><b>+${Math.round(t.betProfitTotal)}G · ${a}/4</b></div>
        <div class="lg-row"><span>最终风评</span><b>${Math.round(t.rep)}</b></div>
        <div class="lg-row total"><span>获得跨季传承点</span><b class="gold">+${i.legacyEarned} 点</b></div>
      </div>
      <button class="btn btn-main" data-action="restartSeason">归档本季 · 开启下一季</button>
    `}renderOverlay(){const t=this.state;if(!this.overlay)return"";if(this.overlay==="rules")return nn();if(this.overlay==="rep")return rn(t);if(this.overlay==="journal")return an(t,this.meta);if(this.overlay==="codex")return ln(t,this.meta,this.codexTab);if(this.overlay==="upgrade")return un(t,this.meta);if(this.overlay==="gollum")return dn(t);if(this.overlay==="bet"){const i=this.currentCustomer();if(!i)return"";const o=Oe(t.day,nt(t,i),ze(t,i)),s=At(t);return s.includes(this.betStake)||(this.betStake=s[0]),cn(t,i,o.min,this.betOptIdx,this.betStake)}if(this.overlay==="legacy")return hn(this.meta);if(this.overlay==="guestCard"&&this.guestCardTargetIdx!==null){const i=t.customers[this.guestCardTargetIdx];if(!i)return"";const o=re(t,i),s=U[i.trait],n=Fe(t,i),a=i.trait==="自负"&&(o!=null&&o.known)?tt.自负.line.replace(/\{name\}/g,y(o.name)):"";return`
        <div class="modal-card parchment-book">
          <div class="book-ribbon"></div>
          <div class="modal-tag">推 门 进 来 的 人</div>
          <div style="display:flex;align-items:center;gap:12px;margin-bottom:10px">
            ${Ze(i.cls,i.trait,58)}
            <div>
              <div style="font-size:20px;font-weight:700;color:var(--gold)">${y(n)}</div>
              <div class="dim-note">${i.cls} · <span class="trait-pill" style="background:${s.bgHex};border:1px solid ${s.edgeHex}">${i.trait}</span> · 钱袋 ${i.purse}G</div>
            </div>
          </div>
          <div class="modal-body">
            ${o!=null&&o.known?"":'<p class="dim-note" style="margin-top:0">他还没报上名。名录先记作「陌生的」—— 但他一样是个活生生的人。</p>'}
            <div class="imp-quote">“${y((o==null?void 0:o.impression)??"")}”</div>
            ${a?`<div class="pd-react" style="border-left-color:var(--red)">${a}</div>`:""}
            ${i.returning?'<div class="gold" style="font-size:12px">他身上还穿着上回从你这儿买走的旧货 —— 这条漏网之鱼还能再榨一次。</div>':""}
            ${i.champ?'<div class="gold" style="font-size:12px;margin-top:4px">册子上封存的五连胜常客归来 —— 开门做生意，照样再卖他一笔！</div>':""}
          </div>
          <div class="btn-row"><button class="btn btn-main" data-action="enterServe">请 他 进 来 ›</button></div>
        </div>`}if(this.overlay==="salvage"&&this.salvageCtx){const i=this.currentCustomer();if(!i)return"";const o={贪婪:"「再便宜点？我真心想要这玩意儿。」",自负:"「……你是不是看不起老子？」",精明:"「这价不对劲，我得凑近验验货。」",谨慎:"「算了，我再去别处转转。」他已经走到门边。"},s=i.salvageLeft>0,n=!this.salvageCtx.isIntel&&Ai(t);return`
        <div class="modal-card parchment-book">
          <div class="modal-tag">谈 崩 了</div>
          <div class="modal-title">他 要 走 了</div>
          <div class="modal-body">
            <div class="imp-quote">${o[i.trait]}</div>
            <div class="btn-row" style="flex-direction:column">
              ${n?`<button class="btn btn-stamp" data-salvage="intimidate">☠【黑道拍桌恐吓】按 ${this.salvageCtx.price}G 强卖（今日免费 1 次）</button>`:""}
              ${s?`<button class="btn btn-gold-outline" data-salvage="yield">让步降回公道价（剩余 ${i.salvageLeft} 次）</button>`:""}
              ${this.salvageCtx.isIntel?"":`<button class="btn btn-main" data-salvage="retry">端茶留客（花 ${je}G 维持 ${this.salvageCtx.price}G 再谈）</button>`}
              <button class="btn btn-ghost" data-salvage="letgo">放他走</button>
            </div>
          </div>
        </div>`}if(this.overlay==="caught"&&this.caughtInfo)return`
        <div class="modal-card parchment-book" style="border-left-color:var(--red)">
          <div class="modal-tag" style="color:var(--red)">当 场 穿 帮</div>
          <div class="modal-title">${y(this.caughtInfo.title)}</div>
          <div class="modal-body">
            <div class="imp-quote" style="border-color:var(--red)">${y(this.caughtInfo.quote)}</div>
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
            <p>「这件【${y(i.goodsName)}】我还护着呢，按当初半价 <b class="gold">${i.price}G</b>，你收不收？」</p>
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
          <div class="modal-title">还有 ${t.customers.filter(o=>!o.done).length} 位客人没招待</div>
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
        </div>`:""}bindEvents(){var a;const t=this.root,i=t.querySelector("#chkSkipTutor");i&&(i.onchange=()=>{this.skipTutorDraft=i.checked,this.render()}),t.querySelectorAll("[data-pick-style]").forEach(r=>{r.onclick=()=>{var l;const d=r.dataset.pickStyle;if(!((l=this.meta.unlockedStyles)!=null&&l[d])){const c=Te.find(u=>u.id===d);this.showToast(`尚未解锁：${(c==null?void 0:c.unlockHint)??""}`);return}this.selectedStyle=d,v.tick(),this.render()}}),t.querySelectorAll("[data-toggle-contract]").forEach(r=>{r.onclick=()=>{const d=r.dataset.toggleContract;this.selectedContracts.has(d)?this.selectedContracts.delete(d):this.selectedContracts.add(d),v.tick(),this.render()}}),(a=t.querySelector("[data-toggle-mute]"))==null||a.addEventListener("click",()=>{v.muted=!v.muted,this.render()}),t.querySelectorAll("[data-open-overlay]").forEach(r=>{r.onclick=()=>{v.page(),this.captureOrigin(r);const d=r.dataset.openOverlay;d==="codex"&&(this.nudgeBook=!1),d==="journal"&&(this.nudgeLog=!1),d==="gollum"&&(this.state.tutDone.gollumOpened=!0),d==="bet"&&(this.betOptIdx=0,this.betStake=At(this.state)[0]??30),this.overlay=d,this.render()}}),t.querySelectorAll("[data-open-monster-codex]").forEach(r=>{r.onclick=()=>{v.page();const d=t.querySelector('[data-open-overlay="codex"]');this.captureOrigin(d??r),this.nudgeBook=!1,this.codexTab="monster",this.overlay="codex",this.render()}}),t.querySelectorAll("[data-close-overlay]").forEach(r=>{r.onclick=()=>{this.closeOverlayAnimated()}});const o=t.querySelector(".overlay");o&&(this.overlay==="journal"||this.overlay==="codex"||this.overlay==="rules"||this.overlay==="rep"||this.overlay==="upgrade"||this.overlay==="gollum"||this.overlay==="bet"||this.overlay==="legacy")&&o.addEventListener("click",r=>{r.target===o&&this.closeOverlayAnimated()}),t.querySelectorAll("[data-codex-tab]").forEach(r=>{r.onclick=()=>{v.page(),this.codexTab=r.dataset.codexTab,this.render()}}),t.querySelectorAll("[data-broker]").forEach(r=>{r.onclick=()=>{const[d,l]=r.dataset.broker.split("-").map(Number),c=Io(this.state,d,l);c.ok?(v.coin(),this.showToast(`买下第 ${d} 层一条情报！`),this.persist(),this.render()):this.showToast(c.err??"无法补缺")}}),t.querySelectorAll("[data-bind-vol]").forEach(r=>{r.onclick=()=>{const d=Number(r.dataset.bindVol);Do(this.state,d).ok&&(v.stamp(),this.showToast("火漆封册成功！可在卖情报栏整册高价出售"),this.persist(),this.render())}}),t.querySelectorAll("[data-buy-up]").forEach(r=>{r.onclick=()=>{const d=Eo(this.state,r.dataset.buyUp,this.meta);d.ok?(v.stamp(),this.showToast("后屋设施落成！"),this.persist(),this.render()):this.showToast(d.err??"无法动工")}}),t.querySelectorAll("[data-sell-up]").forEach(r=>{r.onclick=()=>{const d=Ao(this.state,r.dataset.sellUp,this.meta);d.ok&&(v.coin(),this.showToast(`拆卖设施，收回 +${d.back}G`),this.persist(),this.render())}}),t.querySelectorAll("[data-buy-perk]").forEach(r=>{r.onclick=()=>{const d=Ho(this.meta,r.dataset.buyPerk);d.ok?(v.fanfare(),this.showToast("永久传承已激活！"),this.render()):this.showToast(d.err??"无法兑换")}}),t.querySelectorAll("[data-event-act]").forEach(r=>{r.onclick=()=>{const d=Fo(this.state,r.dataset.eventAct);d.ok?(v.stamp(),this.showToast(d.msg),this.persist(),this.render()):this.showToast(d.msg)}}),t.querySelectorAll("[data-bet-audit]").forEach(r=>{r.onclick=()=>{const d=r.dataset.betAudit,l=oo(this.state,d);this.showToast(l.msg),l.ok&&(v.stamp(),this.persist(),this.render())}}),t.querySelectorAll("[data-reserve-stock]").forEach(r=>{r.onclick=d=>{d.stopPropagation();const l=r.dataset.reserveStock,c=co(this.state,l);c.ok?(v.coin(),this.showToast(this.state.reservedStockId===l?"已付 10G 留货至明日货架！":"已取消明日留货"),this.persist(),this.render()):this.showToast(c.err??"留货失败")}}),t.querySelectorAll("[data-enc-choice]").forEach(r=>{r.onclick=()=>{const d=ko(this.state,r.dataset.encChoice,this.meta);d.ok?(v.stamp(),this.showToast(d.msg),this.persist(),this.render()):this.showToast(d.msg)}}),t.querySelectorAll("[data-gollum-paw]").forEach(r=>{r.onclick=()=>{this.state.gollum.pawTask=r.dataset.gollumPaw,v.tick(),this.persist(),this.render()}}),t.querySelectorAll("[data-gollum-tooth]").forEach(r=>{r.onclick=()=>{this.state.gollum.toothTask=r.dataset.gollumTooth,v.tick(),this.persist(),this.render()}}),t.querySelectorAll("[data-buy-ggear]").forEach(r=>{r.onclick=()=>{const d=vo(this.state,r.dataset.buyGgear);d.ok?(v.coin(),this.showToast(`已给小咕噜装备【${d.name}】！`),this.persist(),this.render()):this.showToast(d.err??"购买失败")}}),t.querySelectorAll("[data-bet-opt]").forEach(r=>{r.onclick=()=>{this.betOptIdx=Number(r.dataset.betOpt),v.tick(),this.render()}}),t.querySelectorAll("[data-bet-stake]").forEach(r=>{r.onclick=()=>{this.betStake=Number(r.dataset.betStake),v.tick(),this.render()}}),t.querySelectorAll("[data-use-horn]").forEach(r=>{r.onclick=d=>{d.stopPropagation();const l=Number(r.dataset.useHorn),c=yo(this.state,l);c.ok?(v.fanfare(),this.showToast("金牙举起红漆大喇叭沿街叫卖——该货今日身价 +25%！"),this.persist(),this.render()):this.showToast(c.err??"无法使用")}}),t.querySelectorAll("[data-apply-mod]").forEach(r=>{r.onclick=()=>{const[d,l]=r.dataset.applyMod.split(":"),c=Number(d),u=this.state.inv[c],h=(u==null?void 0:u.mod)===l?null:l,k=mo(this.state,c,h);k.ok?(v.stamp(),this.showToast(h?`魔改【${Xe[h].name}】施工完毕！`:"已卸下魔改"),this.persist(),this.render()):this.showToast(k.err??"魔改失败")}}),t.querySelectorAll("[data-enshrine-uid]").forEach(r=>{r.onclick=()=>{const d=Number(r.dataset.enshrineUid),l=go(this.state,d,this.meta);l.ok?(v.fanfare(),Yt(this.meta),this.showToast(`已将 ${l.title} 供奉上墙！全客钱袋+8% · 赔率+15%`),this.persist(),this.render()):this.showToast(l.err??"供奉失败")}}),t.querySelectorAll("[data-pick-stock]").forEach(r=>{r.onclick=()=>{if(r.classList.contains("dis"))return;const d=r.dataset.pickStock;this.morningSelected.has(d)?this.morningSelected.delete(d):this.morningSelected.add(d),v.tick(),this.render()}}),t.querySelectorAll("[data-open-cust]").forEach(r=>{r.onclick=()=>{const d=Number(r.dataset.openCust),l=this.state.customers[d];if(!l||l.done)return;if(r.classList.contains("dim")){this.showToast("先招待排在最前面的那一位客人");return}v.door(),l.trait==="自负"&&ut(this.state,l);const c=re(this.state,l);c&&c.appears<=1||l.returning||l.champ?(this.guestCardTargetIdx=d,this.overlay="guestCard",this.render()):this.openServeScreen(d)}}),t.querySelectorAll("[data-serve-tab]").forEach(r=>{r.onclick=()=>{const d=r.dataset.serveTab;if(d==="intel"&&ve(this.state)){this.showToast("第 1 天先把货卖明白 —— 明天解锁卖情报");return}v.page(),this.serveTab=d,this.pickedUid=null,this.previewFakeLv=null,this.pickedIntel=null,this.fakeIntelToggle=!1,this.stageSpecialBubble=null,this.render()}}),t.querySelectorAll("[data-pick-uid]").forEach(r=>{r.onclick=()=>{if(r.classList.contains("dis"))return;const d=Number(r.dataset.pickUid),l=this.currentCustomer();if(l){if(this.stageSpecialBubble=null,this.pickedUid===d)this.pickedUid=null,this.previewFakeLv=null;else{this.pickedUid=d,this.previewFakeLv=z(this.state,d);const c=this.withPreviewFake(d,()=>ae(this.state,l,d));this.sliderPrice=c?K(c.basePrice,c.minPrice,c.maxPrice):10}v.tick(),this.render()}}}),t.querySelectorAll("[data-craft]").forEach(r=>{r.onclick=()=>{const[d,l]=r.dataset.craft.split(":"),c=Number(d),u=Number(l);this.previewFakeLv=u,v.tick();const h=this.currentCustomer();if(h){const k=this.withPreviewFake(c,()=>ae(this.state,h,c));k&&(this.sliderPrice=K(k.basePrice,k.minPrice,k.maxPrice))}this.render()}});const s=t.querySelector("#pdSlider");s&&(s.oninput=()=>{const r=Number(s.value);this.sliderPrice=r,Math.abs(r-this.lastTickPrice)>=4&&(v.tick(),this.lastTickPrice=r);const d=this.currentCustomer();if(d&&this.pickedUid!==null){const l=this.withPreviewFake(this.pickedUid,()=>ae(this.state,d,this.pickedUid));if(l){const c=it(l,r),u=t.querySelector("#pdPriceNum"),h=t.querySelector("#pdBand"),k=t.querySelector("#stageBubble"),m=t.querySelector("#stageCharWrap"),L=t.querySelector("#brassScaleWrap"),g=t.querySelector('[data-action="dealGoods"]');if(u&&(u.textContent=`${r}G`),h&&(h.textContent=c.bandLabel,h.className=`pd-band ${c.zone}`),k&&(k.textContent=c.line),m&&(m.innerHTML=ni(d.cls,d.trait,c.mood)),L){const p=l.basePrice>0?r/l.basePrice:1,f=K(Math.round((p-1)*26),-16,18),x=c.zone==="angry"||c.zone==="insulted"||c.zone==="walkout"||c.zone==="skint";L.innerHTML=ai(f,x)}if(g&&!l.skint&&!g.disabled){const p=z(this.state,this.pickedUid),f=this.previewFakeLv??p,x=f>0&&f!==p?rt(this.state,f).total:0;g.textContent=`盖章成交 · ${r}G${x>0?`（含工费−${x}G）`:"（概不退换）"}`}}}}),t.querySelectorAll("[data-quick-k]").forEach(r=>{r.onclick=()=>{const d=this.currentCustomer();if(!d||this.pickedUid===null)return;const l=this.withPreviewFake(this.pickedUid,()=>ae(this.state,d,this.pickedUid));l&&(this.sliderPrice=K(Math.round(l.basePrice*Number(r.dataset.quickK)),l.minPrice,l.maxPrice),v.tick(),this.render())}}),t.querySelectorAll("[data-quick-abs]").forEach(r=>{r.onclick=()=>{const d=this.currentCustomer();if(!d||this.pickedUid===null)return;const l=this.withPreviewFake(this.pickedUid,()=>ae(this.state,d,this.pickedUid));l&&(this.sliderPrice=K(Number(r.dataset.quickAbs),l.minPrice,l.maxPrice),v.tick(),this.render())}}),t.querySelectorAll("[data-pick-intel]").forEach(r=>{r.onclick=()=>{const[d,l,c]=r.dataset.pickIntel.split(":"),u=Number(l),h=Number(c),k=d==="v";this.pickedIntel&&this.pickedIntel.floor===u&&this.pickedIntel.idx===h&&this.pickedIntel.isVol===k?this.pickedIntel=null:(this.pickedIntel={floor:u,idx:h,isVol:k},this.fakeIntelToggle=!1,this.intelTierIdx=1),v.tick(),this.render()}});const n=t.querySelector("#chkFakeIntel");n&&(n.onchange=()=>{this.fakeIntelToggle=n.checked,v.tick(),this.render()}),t.querySelectorAll("[data-intel-tier]").forEach(r=>{r.onclick=()=>{r.classList.contains("off")||(this.intelTierIdx=Number(r.dataset.intelTier),v.tick(),this.render())}}),t.querySelectorAll("[data-salvage]").forEach(r=>{r.onclick=()=>this.handleSalvage(r.dataset.salvage)}),t.querySelectorAll("[data-buyback]").forEach(r=>{r.onclick=()=>{if(this.pendingBuyback){const d=r.dataset.buyback==="yes";Xs(this.state,this.pendingBuyback,d),this.showToast(d?"已半价回购旧货":"旧货已放弃"),this.pendingBuyback=null}this.overlay=null,this.persist(),this.render()}}),t.querySelectorAll("[data-rent-pick]").forEach(r=>{r.onclick=()=>{r.style.opacity!=="0.4"&&(this.rentChoice=r.dataset.rentPick,v.tick(),this.render())}}),t.querySelectorAll("[data-action]").forEach(r=>{r.onclick=()=>this.handleAction(r.dataset.action)})}openServeScreen(t){const i=this.state.customers[t];if(i){if(this.servingIdx=t,this.serveTab="goods",this.pickedUid=null,this.previewFakeLv=null,this.pickedIntel=null,this.fakeIntelToggle=!1,this.stageSpecialBubble=null,this.overlay=null,this.state.nextPurseBonus>0&&i.spent===0&&(i.purse=Math.round(i.purse*(1+this.state.nextPurseBonus)),this.state.nextPurseBonus=0,this.showToast("老主顾口碑生效，这位客人多带了一成金币！")),this.state.seenT[i.trait]=(this.state.seenT[i.trait]??0)+1,this.state.seenC[i.cls]=(this.state.seenC[i.cls]??0)+1,me(this.state,`${i.trait}:carry`),!this.state.skipTutor&&this.state.day===3&&t===0){const o=oe(this.state).find(s=>s.id==="w1");if(o){this.pickedUid=o.uid,this.previewFakeLv=z(this.state,o.uid);const s=ae(this.state,i,o.uid);s&&(this.sliderPrice=s.basePrice)}}this.render()}}handleSalvage(t){var n;const i=this.currentCustomer(),o=this.salvageCtx;if(!i||!o)return;if(t==="letgo"){this.overlay=null,this.salvageCtx=null,Ne(i)||(_t(this.state,i),this.servingIdx=null,this.showToast("他空手推门走了")),this.persist(),this.render();return}const s=o.isIntel?Bo(this.state,i,o.floor,o.idx,!!o.isVol):t==="intimidate"?So(this.state,i,o.uid,o.price,Math.random,this.meta):t==="yield"?Co(this.state,i,o.uid,Math.random,this.meta):Go(this.state,i,o.uid,o.price,Math.random,this.meta);if(this.salvageCtx=null,s.status==="sold"){if(v.coin(),this.pickedUid=null,this.previewFakeLv=null,this.pickedIntel=null,this.overlay=null,s.revealedName){const a=re(this.state,i);a&&(this.stageSpecialBubble=tt.谨慎.line.replace(/\{name\}/g,a.name),this.showToast(`他买完消息一紧张说漏了嘴 —— 原来叫【${a.name}】！`))}else this.showToast(s.message);(n=s.swapResult)!=null&&n.pendingBuyback&&(this.pendingBuyback=s.swapResult.pendingBuyback,this.overlay="buyback")}else s.status==="caught"&&s.caughtDetail?(v.fail(),this.pickedUid=null,this.previewFakeLv=null,this.pickedIntel=null,this.caughtInfo=s.caughtDetail,this.overlay="caught"):(v.fail(),this.overlay=null,this.showToast(s.message),Ne(i)||(_t(this.state,i),this.servingIdx=null));this.persist(),this.render()}handleAction(t){const i=this.state;if(t==="continueRun"){const o=si();o&&(this.state=o,this.state.phase==="morning"&&(this.state.morningStockIds?this.morningStock=this.state.morningStockIds.map(s=>A[s]).filter(s=>!!s):(this.morningStock=Oi(this.state,this.meta),this.state.morningStockIds=this.morningStock.map(s=>s.id)),this.morningSelected.clear()),v.door(),this.render());return}if(t==="startNew"){Hi();const o=[...this.selectedContracts];if(this.state=at(this.meta,this.skipTutorDraft,this.selectedStyle,o),this.gollumDayLogs=[],this.nudgeBook=!1,this.nudgeLog=!1,!this.state.skipTutor){this.prologueStep=0,this.state.phase="prologue",v.page(),this.render();return}const s=Ue(this.state,this.meta);this.morningStock=s.stock,this.morningSelected.clear(),v.door(),this.persist(),this.render();return}if(t==="buyMysterySack"){const o=uo(i);o.ok?(v.fanfare(),this.showToast(o.msg),this.persist(),this.render()):this.showToast(o.msg);return}if(t==="haggleMerchant"){const o=ho(i,this.morningStock);if(this.showToast(o.msg),o.ok){o.success?v.coin():v.fail();for(const s of[...this.morningSelected])this.morningStock.some(n=>n.id===s)||this.morningSelected.delete(s);this.persist(),this.render()}return}if(t==="confirmBet"){const o=this.currentCustomer();if(!o)return;const s=Oe(i.day,nt(i,o),ze(i,o)),n=qi(i,o,s.min),a=n[Math.min(this.betOptIdx,n.length-1)];if(!a)return;const r=io(i,o,a,this.betStake);r.ok?(v.coin(),this.overlay=null,this.showToast(`暗窗押注成功：「${a.label}」${this.betStake}G × ${a.odds}`),this.persist(),this.render()):this.showToast(r.err??"下注失败");return}if(t==="offerLoan"){const o=this.currentCustomer();if(!o||this.pickedUid===null)return;const s=To(i,o,this.pickedUid);s.status==="sold"?(v.stamp(),this.pickedUid=null,this.previewFakeLv=null,this.showToast(s.message),this.persist(),this.render()):this.showToast(s.message);return}if(t==="nextPrologue"){if(this.prologueStep<2){this.prologueStep++,v.page(),this.render();return}const o=Ue(this.state,this.meta);this.morningStock=o.stock,this.morningSelected.clear(),v.stamp(),this.persist(),this.render();return}if(t==="skipPrologue"){const o=Ue(this.state,this.meta);this.morningStock=o.stock,this.morningSelected.clear(),v.door(),this.persist(),this.render();return}if(t==="finishMorning"){const o=wo(i,[...this.morningSelected]);if(!o.ok){this.showToast(o.err??"进货失败");return}this.morningSelected.clear(),v.coin(),o.bonusItemName&&this.showToast(`买满 2 件！货郎免费送了 1 件【${o.bonusItemName}】`),this.persist(),this.render();return}if(t==="enterServe"&&this.guestCardTargetIdx!==null){const o=this.guestCardTargetIdx;this.guestCardTargetIdx=null,this.openServeScreen(o);return}if(t==="serveBack"){this.servingIdx=null,this.pickedUid=null,this.previewFakeLv=null,this.pickedIntel=null,this.stageSpecialBubble=null,v.page(),this.render();return}if(t==="unpick"){this.pickedUid=null,this.previewFakeLv=null,this.pickedIntel=null,this.render();return}if(t==="refuseCust"){const o=this.currentCustomer();if(!o)return;const s=_t(i,o);if(s.blocked){this.showToast("他已经成交了，请直接点「送客进塔」！");return}this.servingIdx=null,this.pickedUid=null,this.previewFakeLv=null,this.pickedIntel=null,this.stageSpecialBubble=null,v.page(),this.showToast(s.empty?"货架空空，他自行离去":s.free?"客气地请走了这位客人":"撵走客人 · 风评 −1"),this.persist(),this.render();return}if(t==="dealGoods"){const o=this.currentCustomer();if(!o||this.pickedUid===null)return;const s=this.pickedUid,n=z(i,s),a=this.previewFakeLv??n;if(a!==n){const d=Mo(i,s,a);if(!d.ok){this.showToast(d.err??"工艺费不足");return}}const r=Lo(i,o,s,this.sliderPrice,Math.random,this.meta);if(r.status==="sold"){v.stamp(),window.setTimeout(()=>v.coin(),90),this.pickedUid=null,this.previewFakeLv=null,this.stageSpecialBubble=null,this.showToast(r.message),r.swapResult&&(r.swapResult.pendingBuyback?(this.pendingBuyback=r.swapResult.pendingBuyback,this.overlay="buyback"):this.showToast(r.swapResult.line)),this.persist(),this.render(),this.showStampFlash("概不退换");return}else r.status==="caught"&&r.caughtDetail?(v.fail(),this.pickedUid=null,this.previewFakeLv=null,this.caughtInfo=r.caughtDetail,this.overlay="caught"):r.status==="failed"?(v.fail(),this.salvageCtx={isIntel:!1,uid:s,price:this.sliderPrice},this.overlay="salvage"):this.showToast(r.message);this.persist(),this.render();return}if(t==="dealIntel"){const o=this.currentCustomer();if(!o||!this.pickedIntel)return;const{floor:s,idx:n,isVol:a}=this.pickedIntel,r=_o(i,o,s,n,a,this.fakeIntelToggle,this.intelTierIdx,Math.random,this.meta);if(r.status==="sold")if(v.coin(),this.pickedIntel=null,this.fakeIntelToggle=!1,r.revealedName){const d=re(i,o);d&&(this.stageSpecialBubble=tt.谨慎.line.replace(/\{name\}/g,d.name),this.showToast(`他买完消息一紧张说漏了嘴 —— 原来叫【${d.name}】！`))}else this.showToast(r.message);else r.status==="caught"&&r.caughtDetail?(v.fail(),this.pickedIntel=null,this.fakeIntelToggle=!1,this.caughtInfo=r.caughtDetail,this.overlay="caught"):r.status==="failed"?(v.fail(),this.salvageCtx={isIntel:!0,floor:s,idx:n,isVol:a,price:r.price},this.overlay="salvage"):this.showToast(r.message);this.persist(),this.render();return}if(t==="sendExped"){const o=this.currentCustomer();if(!o||!Ne(o))return;const s=Po(i,o,Math.random,this.meta);s.gainedIntelFloor&&!i.nudgedCodex&&(this.nudgeBook=!0,i.nudgedCodex=!0),this.expedOut=s,this.expedCust=o,this.expedStepShown=0,this.expedSpeed=1,this.servingIdx=null,this.pickedUid=null,this.pickedIntel=null,i.phase="exped",this.persist(),this.render(),this.startExpedAnimation();return}if(t==="expedSpeed"){this.expedSpeed=this.expedSpeed===1?2:1,this.render();return}if(t==="expedSkip"){this.expedTimer&&window.clearTimeout(this.expedTimer),this.expedOut&&(this.expedStepShown=this.expedOut.steps.length,this.expedOut.alive||v.coin(),this.render());return}if(t==="expedDone"){const o=this.expedOut;if(this.expedOut=null,this.expedCust=null,i.phase="counter",o&&!o.alive&&o.recoveredUids.length>0&&!i.tutDone.firstRecover&&!i.skipTutor)i.tutDone.firstRecover=!0,this.nudgeLog=!0,this.epiphanyContent={tag:"开 窍 了",title:"他死了。你的剑回来了！",body:`卖货钱进了腰包、小咕噜又把【沾灰回收】的铁剑扒了回来，还白捡 <b>+${o.dropGold}G</b> 掉落和一条怪物情报！<br><br>现在这把沾着灰的剑正躺回你货架上 —— <b>再卖给下一位倒霉蛋，一把剑赚两份钱！</b><br><br><span class="dim-note">提示：顶栏闪光的「账」可以数钱，「册」能查看他到底是怎么死的。</span>`},this.overlay="epiphany";else if(o&&o.alive&&!o.fled&&!o.escaped&&!o.champWin&&!i.tutDone.firstAliveSting&&!i.skipTutor)i.tutDone.firstAliveSting=!0,this.epiphanyContent={tag:"亏 大 发 了",title:"活着走出来 ≠ 你赢了！",body:"小咕噜在后门搜了一圈，一根毛也没找着 —— <b>他活着带走了你的装备，你再也收不回来卖第二遍了。</b><br><br>想在这条街活下去，前期别太实诚。顺便去顶栏「册」里看看他的脾气，摸清为什么他没死在里面。"},this.overlay="epiphany";else if(o!=null&&o.champHint3)this.epiphanyContent={tag:"账 本 边 上",title:"他已经连着活了三回……",body:"一直把客人送去死，真的是这家黑店的终点吗？<br><br>「连着五次携装活着回来的人，能踏进第 10 层深渊。」<br>你已经放他活着走出去了三趟 —— 下一趟，你打算继续保他，还是宰他？"},this.overlay="epiphany";else if(o!=null&&o.champSealed){const s=i.champ?Qe(i,i.champ.rid):void 0;this.epiphanyContent={tag:"五 连 胜 · 封 存",title:"候补冠军已登记",body:`你在账本边角冷冷记了一笔：<b>${y(Ye(s))}</b> 连胜五回。<br><br><span class="gold">他将闭门修整，直到第 ${Ft} 天深渊裂开时归店购买决战装备。</span>`},this.overlay="epiphany"}this.persist(),this.render();return}if(t==="askCloseDay"){i.customers.filter(s=>!s.done).length>0?(this.overlayOrigin={x:50,y:82},this.overlay="confirmClose",this.render()):(this.gollumDayLogs=ii(i),this.dayBookAnimPending=!0,v.page(),this.persist(),this.render());return}if(t==="confirmCloseDay"){this.overlay=null,this.gollumDayLogs=ii(i),this.dayBookAnimPending=!0,v.page(),this.persist(),this.render();return}if(t==="pawnStock"){const o=qo(i);o.count>0&&(v.coin(),this.showToast(`行商收走 ${o.count} 件存货 · +${o.goldEarned}G · 风评 −1`),this.persist(),this.render());return}if(t==="nextDay"){const o=this.root.querySelector("#dayBookSheet"),s=()=>{const n=zo(i,this.meta);n.nextPhase==="morning"&&n.stock?(this.morningStock=n.stock,this.morningSelected.clear(),n.giftIntel&&this.showToast("昨夜抬尸人在后门丢下一条石像鬼情报！"),i.day===27&&(this.epiphanyContent={tag:"塔 在 震 动",title:"明天，第 10 层开启",body:"昨夜高塔深处轰鸣了一整夜。明天第 28 天，深渊之门即将洞开。"},this.overlay="epiphany")):n.nextPhase==="rent"&&(this.rentChoice="pay"),v.door(),this.persist(),this.render()};o&&!o.classList.contains("folding")?(v.page(),o.classList.remove("unfolding"),o.classList.add("folding"),window.setTimeout(s,240)):s();return}if(t==="confirmRent"){const o=Oo(i,this.rentChoice);if(o.status==="bust"){v.fail(),this.render();return}if(v.coin(),this.showToast(o.status==="paid"?`交清房租 −${o.due}G`:`宽限欠租，滚利至 ${o.debtAfter}G`),i.day>=30){pt(i,!1,this.meta),v.fanfare(),this.render();return}const s=Ue(i,this.meta);this.morningStock=s.stock,this.morningSelected.clear(),this.persist(),this.render();return}t==="restartSeason"&&(Vo(i,this.meta),this.savedRunExists=!1,this.state=at(this.meta,this.skipTutorDraft,this.selectedStyle,[...this.selectedContracts]),this.gollumDayLogs=[],v.page(),this.render())}}const di=document.getElementById("app");di&&new fn(di);
