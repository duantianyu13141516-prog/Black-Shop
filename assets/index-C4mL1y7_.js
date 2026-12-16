var ri=Object.defineProperty;var li=(e,t,s)=>t in e?ri(e,t,{enumerable:!0,configurable:!0,writable:!0,value:s}):e[t]=s;var A=(e,t,s)=>li(e,typeof t!="symbol"?t+"":t,s);(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))i(o);new MutationObserver(o=>{for(const n of o)if(n.type==="childList")for(const l of n.addedNodes)l.tagName==="LINK"&&l.rel==="modulepreload"&&i(l)}).observe(document,{childList:!0,subtree:!0});function s(o){const n={};return o.integrity&&(n.integrity=o.integrity),o.referrerPolicy&&(n.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?n.credentials="include":o.crossOrigin==="anonymous"?n.credentials="omit":n.credentials="same-origin",n}function i(o){if(o.ep)return;o.ep=!0;const n=s(o);fetch(o.href,n)}})();const Ve=[{id:"剑士",code:"sword",av:"剑",color:"#8a5240",atk:8,def:5,magic:0,budget:255,slots:["weapon","armor"],fit:{锐:1.3,钝:1,法:.7,甲:1},mechName:"无短板",baseSummary:"钱袋充裕 · 攻防均衡 · 兵 + 甲",mechSummary:"没花招，但锐器钝器皆可驾驭，最稳的深层胚子"},{id:"守卫",code:"guard",av:"盾",color:"#4c6278",atk:3,def:10,magic:0,budget:225,slots:["weapon","armor","armor"],fit:{锐:.7,钝:1,法:.7,甲:1.3},mechName:"盾击苦战",baseSummary:"钱袋中等 · 防高攻低 · 兵 + 甲 + 甲",mechSummary:"防御的 55% 折算攻击；盾够厚时，输出差一口气也能举盾硬顶苦战通过"},{id:"法师",code:"mage",av:"法",color:"#64528a",atk:2,def:2,magic:10,budget:315,slots:["weapon","armor","item"],fit:{锐:.7,钝:.7,法:1.3,甲:1},mechName:"奥术过载",baseSummary:"钱袋最鼓 · 极高法爆脆身板 · 兵 + 甲 + 符",mechSummary:"法器起手爆发 ×2.2，极易瞬杀跳过生存检定；持物理兵器不触发过载，秒不掉就会碎"},{id:"盗贼",code:"thief",av:"匕",color:"#487058",atk:7,def:2,magic:0,budget:195,slots:["weapon","item"],fit:{锐:1.3,钝:.7,法:1,甲:.7},mechName:"潜行脱身",baseSummary:"钱袋偏紧 · 高攻无甲 · 兵 + 符",mechSummary:"首遇绝境绕道潜行，再遇才逃（丢半数装备但常顺手摸回情报）"},{id:"游侠",code:"ranger",av:"弓",color:"#786240",atk:6,def:3,magic:2,budget:235,slots:["weapon","armor","item"],fit:{锐:1,钝:.7,法:1.3,甲:1},mechName:"远射风筝",baseSummary:"钱袋中等 · 锐法皆通 · 兵 + 甲 + 符",mechSummary:"拉远距离接战，每层生存检定门槛降低 20%"}],qe=Object.fromEntries(Ve.map(e=>[e.id,e])),ze=[{id:"贪婪",code:"greed",bgHex:"#8a6f1a",edgeHex:"#c9a227",goodsK:1.45,defGoodsK:1.45,tol:85,freeYields:2,extraSlots:1,amb:1,gull:0,intelK:1.35,intelTol:80,ripTol:0,atkMul:1,killMul:1.5,noInspect:!0,blab:!0,bundleFrenzy:!0,temperLine:"见了好货就挪不开眼，价钱好商量，且爱往兜里塞满。"},{id:"自负",code:"pride",bgHex:"#8a322c",edgeHex:"#b8443c",goodsK:1.22,defGoodsK:1.22,tol:58,freeYields:1,extraSlots:1,amb:2,gull:0,intelK:0,intelTol:0,ripTol:0,atkMul:1.15,killMul:1.35,noArmor:!0,noIntel:!0,hateCheap:!0,temperLine:"只认最体面的家伙 —— 护甲是给胆小鬼穿的，太便宜反而看不起。"},{id:"精明",code:"smart",bgHex:"#3f5a45",edgeHex:"#5c8a63",goodsK:1,defGoodsK:1,tol:45,freeYields:1,extraSlots:0,amb:0,gull:0,intelK:.9,intelTol:45,ripTol:0,atkMul:1,killMul:1.5,sharp:!0,noRip:!0,tipster:!0,temperLine:"从不急着点头，先掂量成色再看价码。"},{id:"谨慎",code:"care",bgHex:"#3f5468",edgeHex:"#5a7a8c",goodsK:.82,defGoodsK:1.12,tol:32,freeYields:0,extraSlots:0,amb:0,gull:2,intelK:1.25,intelTol:99,ripTol:40,atkMul:.95,killMul:1.6,mustIntel:!0,careExpose:!0,temperLine:"买刀剑抠门得很，唯独肯在护身和消息上掏钱。"}],oe=Object.fromEntries(ze.map(e=>[e.id,e])),ai=["断剑杰克","独眼罗杰","抠门汤姆","铁锤巴特","铜板比尔","哑巴格雷","大胡子汉斯","老实霍克","歪帽皮特","急脚尼克","冷脸奥托","瘦猴里奥","瘸腿芬恩","酒鬼布朗","长腿凯特","灰袍莫林","半壶麦尔","憨厚布鲁","笑面维克","瞎砍卡尔","烂盾艾德","吝啬罗宾","破靴山姆","秃头乔治","欠账费利","酸嘴沃尔","铁牙格鲁","逃兵米勒","迷路阿瑟","碎甲诺曼","孤狼雷恩","银发莉娜"],di=["进门先把货架数了一遍，然后才看掌柜","靴子上还沾着上一层的灰，坚称是泥路上蹭的","把钱袋攥出了褶子，还是问了三遍价","推门时把武器举得太高，结结实实敲到了门梁","先问能不能开收据，再问能不能抹零头","斗篷袖口磨得发亮，偏说这是家族传下来的","进门先踢了踢门槛，像是在试木头结不结实","把头盔夹在腋下，一路上压根没戴过","数金币数到一半忘了数到哪，干脆从头再来","对着墙上的价目板点了点头，仿佛真看懂了","腰间挂了三个空皮袋，说万一战利品装不下","进门第一眼先找后门通向哪条巷子","剑鞘上刻着别人的名字，说是酒馆赌赢的","每开口讲价前都要先清两声嗓子","把披风反过来穿，说是里面那面还算体面","问完价又小声确认了一遍，生怕听错了数","靴带系了三回，迈进门还是散着","盯着架上那件泛金光的货看了很久，一言不发","口袋里露出半张酒馆欠条，赶紧又塞了回去","嘴上说是路过，其实这周已经路过了四回","背着把油布伞，可高塔里面从不下雨","握手前先把皮手套摘了，谈完又郑重戴回去","一进门就夸柜台橡木扎实，却不夸架上的货","把名字草草写在手心，临了还是没报出口","总提他师父下过深层，却说不清倒在了哪层","每走两步就回头张望一眼半掩的木门","铜扣擦得锃亮，进门先掂了掂腰间钱袋","腰带挂着七只空药瓶，说是留着装泉水","进门前借着铜灯照了照领口，才推门进来","极其认真地打听塔里到底有没有歇脚的茅房","站在天平前盯了半晌，怀疑你动了砝码手脚","把手按在刀柄上，可那柄刀连刃都没开"],ci=[["剑士","贪婪"],["游侠","谨慎"],["法师","贪婪"]],ui={贪婪:[1,2],自负:[1,2],精明:[2,2],谨慎:[2,2]},hi={贪婪:99,自负:99,精明:1,谨慎:1},pi={自负:{tag:"当场折断",line:"「这堆破铁也配跟着我？」他当着你的面把旧家伙掰成两截，头也不回地丢进墙角。"},贪婪:{tag:"寄回残货",line:"「这件先寄你柜台 —— 我下趟还来！」他把身上最寒酸的一件塞回给你，眼睛早盯住了新货。"},精明:{tag:"半价回购",line:"「这件我还护得好好的，按当初成交价的一半 —— {P}G，你收不收？」他报得比你账本还准。",limit:"「一趟只谈一件旧货。」他稳稳按住钱袋。"},谨慎:{tag:"悄悄收起",line:"他一声没吭，只是把旧的那件悄悄拢进斗篷里。等你盘点时，只剩柜台空着。"}},Rt={自负:{line:"「记住老子的名号 —— {name}！」他一脚顶开橡木门，嗓门震得烛火直晃。"},谨慎:{line:"「多谢掌柜……呃，我是说，{name} 不该多嘴。」他赶紧把钱袋勒紧。"},精明:{line:'两个小咕噜从他衣兜里摸出一块沾灰的铜牌：<b>{name}</b>。<br><span class="dim-note">你头一回知道他叫什么 —— 也是在名录上用红笔划掉他的那一刻。</span>'}},fi=[{k:"carry",t:"携带件数"},{k:"buy",t:"购买偏好"},{k:"gprice",t:"货物讲价"},{k:"iprice",t:"情报态度"},{k:"fake",t:"赝品反应"},{k:"floor",t:"进塔做派"}],mi={贪婪:{carry:"比职业常规槽多背一件，爱买满",buy:"来者不拒，越买越上头；消息也肯高价收",gprice:"价钱好商量，容忍度极宽",iprice:"转头就到处炫耀 —— 这条行情立刻大跌",fake:"光看卖相不验货",floor:"总想多贪一层，容易冲过头"},自负:{carry:"护甲槽彻底作废，腾出来多带一件攻具/耗材",buy:"绝不穿甲，绝不买情报，只认体面贵货",gprice:"报得太便宜反而觉得你轻视他",iprice:"一概拒收",fake:"按常规眼力掂量",floor:"出手最狠、极易瞬杀，但也最爱死冲深层"},精明:{carry:"严格按职业槽位配装",buy:"只认实货，不接宰客档",gprice:"溢价略高便推回，谈崩让步会当场验货",iprice:"假消息几乎必当场识破；真消息活着回来会分红",fake:"眼毒心细，极易当场掂出猫腻",floor:"极其克制，绝不轻易越过自身极限"},谨慎:{carry:"严格按职业槽位配装",buy:"武器砍价极抠，防具/消耗品和情报却舍得花钱",gprice:"不给免费让步，超底线转身就走",iprice:"消息必买且绝不外传；但假消息会让他死得极深并牵连店誉",fake:"按常规眼力掂量",floor:"平时步步为营，一旦轻信假消息便毫无刹车"}},Kt={1:"粗劣",2:"普通",3:"精良",4:"史诗",5:"传说"},st=[{lv:0,key:"real",name:"真货",bookMul:1,realMul:1,seeRate:0,seeSharpRate:0,unlockCost:0,matCost:0,desc:"不贴假标，货真价实"},{lv:1,key:"old",name:"做旧",bookMul:1.6,realMul:.7,seeRate:.05,seeSharpRate:.24,unlockCost:0,matCost:5,desc:"旧铁冒充老货 —— 风险极低，最适合稳健试探"},{lv:2,key:"gild",name:"镀金",bookMul:2.5,realMul:.45,seeRate:.14,seeSharpRate:.42,unlockCost:30,matCost:12,desc:"薄金水糊铁剑 —— 账面翻倍，进塔一碰就卷刃"},{lv:3,key:"master",name:"名匠仿造",bookMul:4,realMul:.25,seeRate:.24,seeSharpRate:.58,unlockCost:75,matCost:24,desc:"真印配废铁 —— 榨干钱袋的终极骗术，他必死在浅层"}],De={0:st[0],1:st[1],2:st[2],3:st[3]},bi={3:.03,4:.06,5:.08},vs=[{id:"w1",name:"生锈匕首",kind:"weapon",q:1,cls:["锐"],el:"无",atk:5,def:0,cost:10,dur:2,ic:"匕",desc:"便宜到令人发指 —— 贴上假标最划算的胚子"},{id:"w2",name:"短猎弓",kind:"weapon",q:2,cls:["锐"],el:"无",atk:10,def:0,cost:22,dur:3,ic:"弓",perk:"bow_range",desc:"远射先手：首层生存检定门槛 −10%"},{id:"w3",name:"铁剑",kind:"weapon",q:2,cls:["锐"],el:"无",atk:12,def:0,cost:26,dur:3,ic:"剑",desc:"塔下最常见的标配长剑，打石像鬼极易弹刀"},{id:"w4",name:"橡木法杖",kind:"weapon",q:2,cls:["法"],el:"火",atk:12,def:0,cost:30,dur:3,ic:"杖",desc:"附火元素，克制骸骨军团，但会被双头犬与熔岩巨像压制"},{id:"w5",name:"深潜灯",kind:"weapon",q:3,cls:["法","钝"],el:"光",atk:14,def:0,cost:65,dur:4,ic:"灯",perk:"lamp",minDay:7,desc:"进 5 层的门票：照破深渊之瞳迷雾并无视 5 层全部抗性"},{id:"w6",name:"战锤",kind:"weapon",q:3,cls:["钝"],el:"无",atk:18,def:0,cost:70,dur:3,ic:"锤",minDay:2,desc:"重钝破壳：敲石像鬼与巫妖的教科书解法"},{id:"w7",name:"冰晶法杖",kind:"weapon",q:3,cls:["法"],el:"冰",atk:20,def:0,cost:88,dur:3,ic:"冰",minDay:4,desc:"寒霜克制：克 3 层双头犬（并破其恐惧必杀）与 8 层熔岩巨像"},{id:"w8",name:"骨牙巨锤",kind:"weapon",q:3,cls:["钝"],el:"暗",atk:22,def:0,cost:100,dur:3,ic:"骨",perk:"dark_pierce",minDay:6,desc:"暗蚀穿透：使目标所有抗性减免效果减半"},{id:"w9",name:"雷神战锤",kind:"weapon",q:4,cls:["钝","法"],el:"雷",atk:30,def:0,cost:155,dur:4,ic:"雷",minDay:9,desc:"钝法双修：雷电不吃常规元素抗性，破深层多面手"},{id:"w10",name:"符文长剑",kind:"weapon",q:4,cls:["锐","法"],el:"雷",atk:28,def:0,cost:175,dur:4,ic:"符",minDay:9,desc:"锐法双修：法术被免疫或沉默时自动切换剑刃路径"},{id:"w11",name:"曙光之刃",kind:"weapon",q:4,cls:["锐"],el:"光",atk:32,def:0,cost:195,dur:4,ic:"曙",minDay:12,desc:"圣光高爆：单点输出极高，克制巫妖、深渊之瞳与美杜莎"},{id:"w12",name:"万象之杖",kind:"weapon",q:5,cls:["锐","钝","法"],el:"光",atk:42,def:0,cost:280,dur:5,ic:"万",perk:"omni",minDay:16,desc:"终局三修神器：锐/钝/法全适配，自动匹配怪物最弱路径并附半破抗性"},{id:"w13",name:"贪婪短剑",kind:"weapon",q:4,cls:["锐"],el:"暗",atk:22,def:0,cost:92,dur:2,ic:"贪",perk:"cursed_greed",blackMarket:!0,minDay:6,desc:"黑市诅咒：客人账面估值 ×1.8，但 3 层起令穿戴者防御 −40%"},{id:"w14",name:"噬魂巨斧",kind:"weapon",q:5,cls:["钝","锐"],el:"暗",atk:46,def:0,cost:240,dur:4,ic:"噬",perk:"cursed_axe",blackMarket:!0,minDay:14,desc:"黑市诅咒：无视一半抗性的恐怖巨斧，但战后回收耐久额外 −1"}],yo=[{id:"a1",name:"旧皮甲",kind:"armor",q:1,cls:["甲"],el:"无",atk:0,def:4,cost:10,dur:2,ic:"破",desc:"聊胜于无的破皮子 —— 凑槽位或给不想让他活太久的人"},{id:"a2",name:"皮甲",kind:"armor",q:2,cls:["甲"],el:"无",atk:0,def:9,cost:24,dur:3,ic:"皮",desc:"规整的基准皮甲，撑过浅层足够"},{id:"a3",name:"锁子甲",kind:"armor",q:3,cls:["甲"],el:"无",atk:0,def:16,cost:58,dur:3,ic:"锁",minDay:3,desc:"细密铁环织成，闯 3–4 层的保底护身符"},{id:"a4",name:"符文布袍",kind:"armor",q:3,cls:["甲"],el:"无",atk:0,def:13,cost:62,dur:3,ic:"袍",perk:"mage_robe",minDay:5,desc:"法师穿戴防御契合 ×1.4，且可抵御 9 层沉默压制"},{id:"a5",name:"秘银胸甲",kind:"armor",q:4,cls:["甲"],el:"无",atk:0,def:25,cost:135,dur:4,ic:"银",minDay:8,desc:"深层与养冠军核心防具，守卫披上它几乎不可击穿"}],$o=[{id:"c1",name:"磨刀石",kind:"item",q:2,cls:[],el:"无",atk:0,def:0,cost:14,dur:1,ic:"磨",eff:"atk",effVal:.22,minDay:3,desc:"一次性消耗：本趟有效攻击 +22%"},{id:"c2",name:"治疗药水",kind:"item",q:2,cls:[],el:"无",atk:0,def:0,cost:18,dur:1,ic:"药",eff:"heal",effVal:8,desc:"一次性消耗：本趟防御 +8，且险胜时不损装备耐久"},{id:"c3",name:"护盾符",kind:"item",q:3,cls:[],el:"无",atk:0,def:0,cost:26,dur:1,ic:"盾",eff:"shield",effVal:14,desc:"一次性消耗：本趟防御 +14，抵挡一次致命生存伤害"},{id:"c4",name:"冰霜符",kind:"item",q:3,cls:[],el:"冰",atk:0,def:0,cost:30,dur:1,ic:"霜",eff:"ice_ward",effVal:1.35,minDay:3,desc:"一次性消耗：免疫恐惧必杀，并对怕冰怪物附加 1.35× 寒霜伤害"},{id:"c5",name:"静心药剂",kind:"item",q:3,cls:[],el:"无",atk:0,def:0,cost:34,dur:1,ic:"静",eff:"calm",effVal:1,minDay:6,desc:"一次性消耗：彻底免疫石化凝视与法器沉默机制"},{id:"c6",name:"传送卷轴",kind:"item",q:4,cls:[],el:"无",atk:0,def:0,cost:42,dur:1,ic:"卷",eff:"escape",effVal:1,minDay:5,desc:"一次性消耗：检定失败不死，立刻传送逃生并带回全部装备"}],de=[...vs,...yo,...$o],E=Object.fromEntries(de.map(e=>[e.id,e])),ee=[{floor:1,name:"哥布林群",T:6,K:2,ic:"哥",weak:{钝:1.5},res:{},mech:"",mechDesc:"杂兵成群，谁都能过 —— 死在这里最亏（第 6 天起不回收装备）",drop:0,intel:[{tag:"弱点",short:"钝器 ×1.5",detail:"重棍抡下去比细刀更好清场",fakeText:"「它们最怕细匕首，抡锤子纯属浪费力气。」"},{tag:"抗性",short:"无显著抗性",detail:"随便什么家伙都能砍动",fakeText:"「表皮涂了黑油，普通铁刃根本砍不动。」"},{tag:"机制",short:"一哄而散",detail:"倒下几只其余就逃，威胁极低",fakeText:"「它们会在入口设伏，越往深处走越安全。」"}]},{floor:2,name:"石像鬼",T:18,K:11,ic:"石",weak:{钝:2,法:1.5},res:{锐:.3},mech:"petrify",mechDesc:"锐器弹刀（−70%）；残血石化期间钝/法伤害暴增",drop:55,intel:[{tag:"弱点",short:"钝器 ×2.0 / 法术 ×1.5",detail:"战锤、法杖都能敲碎石壳",fakeText:"「它石头里是空的，拿锋利铁剑一戳就碎。」"},{tag:"抗性",short:"锐器 −70%",detail:"长剑与匕首砍上去只会迸火星",fakeText:"「石像鬼根本没有硬壳，剑刃砍上去加倍疼。」"},{tag:"机制",short:"石化僵直",detail:"残血会短暂石化，此时更容易击碎",fakeText:"「它残血会逃跑，大胆追进下一层就行。」"}]},{floor:3,name:"双头犬",T:26,K:17,ic:"犬",weak:{冰:2},res:{火:.5},mech:"fear",mechDesc:"无冰系武器或冰霜符且未瞬杀时，狂暴恐惧令杀伤 K ×1.8",drop:85,intel:[{tag:"弱点",short:"冰 ×2.0",detail:"寒冰法杖或冰霜符能直接压死它",fakeText:"「双头犬怕火，带上火杖一烧就退。」"},{tag:"抗性",short:"火 −50%",detail:"火焰只会让它更躁动，伤害减半",fakeText:"「它浑身干毛，最怕火攻，绝不吃冰。」"},{tag:"机制",short:"狂暴恐惧",detail:"无冰系压制会触发高额恐惧反扑（K ×1.8）",fakeText:"「两颗头互相撕咬，硬扛三回合它自己就倒了。」"}]},{floor:4,name:"巫妖",T:54,K:34,ic:"妖",weak:{钝:1.8,光:1.8},res:{锐:.25,法:.25},mech:"summon",mechDesc:"锐器与纯法术均被削弱 75%；低输出拖久会被骷髅海耗死",drop:135,intel:[{tag:"弱点",short:"钝器 ×1.8 / 光 ×1.8",detail:"重锤与圣光是砸碎命匣的正解",fakeText:"「巫妖最怕法术对轰，钝器根本碰不到它。」"},{tag:"抗性",short:"锐器 −75% / 法术 −75%",detail:"普通剑刃与纯法术几乎刮痧",fakeText:"「它没穿护甲，拿长剑或法杖随便一发就倒。」"},{tag:"机制",short:"残血招骸",detail:"输出不足会被召唤骷髅活活围死",fakeText:"「残血时它会跪地求饶，慢慢磨就行。」"}]},{floor:5,name:"深渊之瞳",T:62,K:38,ic:"瞳",weak:{光:2},res:{火:.7,冰:.7,雷:.7,光:.7,暗:.7},mech:"fear",mechDesc:"无「深潜灯」照破迷雾则输出再打五折；携灯无视本层全抗性",drop:215,intel:[{tag:"弱点",short:"光 ×2.0 / 深潜灯破雾",detail:"持深潜灯可完全无视本层迷雾与元素抗性",fakeText:"「千万别点灯，亮光会把深渊之瞳彻底激怒。」"},{tag:"抗性",short:"全元素 −30% + 迷雾 −50%",detail:"不点灯进 5 层等于蒙眼挨打",fakeText:"「这层视野极好，元素法术能打全额伤害。」"},{tag:"机制",short:"凝视恐惧",detail:"无冰霜符压制时凝视会抬高生存威胁（K ×1.35）",fakeText:"「它只是个死靶子，盯着它看也不会受伤。」"}]},{floor:6,name:"骸骨军团",T:82,K:46,ic:"骸",weak:{钝:1.6,火:1.5},res:{锐:.5},mech:"summon",mechDesc:"骨群压境：锐器卡骨减半，钝器与烈火可迅速清场",drop:290,intel:[{tag:"弱点",short:"钝器 ×1.6 / 火 ×1.5",detail:"大锤横扫与火杖灼烧最克骨海",fakeText:"「骨头脆得很，细剑挑断关节最省力。」"},{tag:"抗性",short:"锐器 −50%",detail:"刀剑容易卡在肋骨缝里",fakeText:"「它们不怕钝击，锤子砸上去会弹开。」"},{tag:"机制",short:"波次叠加",detail:"输出不够稳会被尸海耗死",fakeText:"「每次只有三五只散兵，完全不用担心防御。」"}]},{floor:7,name:"石化美杜莎",T:112,K:62,ic:"蛇",weak:{法:1.8,光:1.8},res:{锐:.45,钝:.45},mech:"petrify",mechDesc:"物理减伤 55%；无静心药剂时石化凝视令本层防御 D ×0.72",drop:340,intel:[{tag:"弱点",short:"法术 ×1.8 / 光 ×1.8",detail:"法器与圣光能绕过鳞甲重创她",fakeText:"「美杜莎完全免疫法术，只能贴身硬砍。」"},{tag:"抗性",short:"物理 −55%",detail:"锐器与钝器都被蛇鳞挡去大半",fakeText:"「她的鳞片早脱光了，物理砍上去特别疼。」"},{tag:"机制",short:"石化凝视",detail:"未服静心药剂将被削减 28% 防御",fakeText:"「只要低头冲上去，凝视根本不起作用。」"}]},{floor:8,name:"熔岩巨像",T:128,K:70,ic:"岩",weak:{冰:2},res:{火:.2,钝:.7},mech:"",mechDesc:"烈焰免疫 80%，唯冰霜可令其碎裂",drop:390,intel:[{tag:"弱点",short:"冰 ×2.0",detail:"寒冰系能瞬间浇脆岩壳",fakeText:"「以毒攻毒，用火杖把它烧化就行。」"},{tag:"抗性",short:"火 −80% / 钝器 −30%",detail:"火系几乎归零",fakeText:"「熔岩怕重锤砸击，拿锤子稳过。」"},{tag:"机制",short:"灼热光环",detail:"高杀伤 K，防不够会直接融化",fakeText:"「它动作极慢，根本打不中人，不用穿甲。」"}]},{floor:9,name:"虚空祭司",T:152,K:82,ic:"虚",weak:{钝:1.8},res:{火:.55,冰:.55,雷:.55,光:.55,暗:.55},mech:"silence",mechDesc:"无静心药剂或符文布袍时开场沉默纯法器（法器伤害 ×0.25）",drop:440,intel:[{tag:"弱点",short:"钝器 ×1.8",detail:"重钝物理敲击最克制虚空法盾",fakeText:"「虚空祭司纯靠法术对拼才能赢。」"},{tag:"抗性",short:"全元素 −45%",detail:"一切元素伤害都被虚空吞去近半",fakeText:"「它极其脆弱，所有元素伤害翻倍。」"},{tag:"机制",short:"开场沉默",detail:"未带静心药剂/符文布袍则纯法器瘫痪",fakeText:"「它开场要吟唱六秒，法师正好全技能轰死。」"}]},{floor:10,name:"深渊之心",T:185,K:96,ic:"心",weak:{},res:{锐:.35,钝:.35,法:.35},mech:"fear",mechDesc:"全抗 65% + 恐惧压制（K ×1.25）；图鉴 ≥20 条可大幅削弱抗性并触发破防",drop:550,intel:[{tag:"弱点",short:"全知攻略破防",detail:"集齐 20 条以上图鉴可看穿弱点、削弱其全抗性",fakeText:"「它根本没有防御，冲进去砍一刀就赢。」"},{tag:"抗性",short:"全抗性 65%",detail:"未破防时一切伤害削至三成半；暗属性可再减半",fakeText:"「它抗性极低，普通铁剑都能切开。」"},{tag:"机制",short:"深渊恐惧",detail:"深渊压制 K ×1.25，带冰霜符或顶级防具可稳过",fakeText:"「它只会待在原地发呆，不穿甲也能过。」"}]}],vi=Object.fromEntries(ee.map(e=>[e.floor,e]));function me(e){return e<=3?3:e<=6?4:e<=10?5:e<=15?6:e<=20?7:e<=24?8:e<=27?9:10}function gi(e){if(e<=1)return null;const t=me(e),s=me(e-1);return t<=s?null:vi[t]??null}const St=30,eo=[5,10,15,20,25,30],Tt={5:450,10:850,15:1350,20:2100,25:2950,30:3650},ki=.012,yi=1.45,xo=35,$i=2,wo=7,xi=[58,96,108],Mo=.6,wi=.78,Mi=.92,ps=2,Si=.4,gs=-4,So=-5,ks=[{k:.75,name:"友情价",desc:"卖个人情，极易成交"},{k:1,name:"行情价",desc:"公事公办，照规矩来"},{k:1.45,name:"宰客价",desc:"往死里要 —— 成了暴利，崩了白搭"}],Ti=130,_i=45,Li=5,Ci=.18,_s=28,Gi=9,to=1,Bi=2,ht=[{min:85,name:"门庭若市",color:"#5c8a63",desc:"塔下人人夸这家铺子稳当，熟客争相登门。",cust:4,buy:5,pk:1.15},{min:70,name:"有口皆碑",color:"#5c8a63",desc:"活着回来的人替你传名 —— 老主顾开始带钱回头。",cust:4,buy:4,pk:1.06},{min:50,name:"过得去",color:"#c9a227",desc:"没人吹捧，也没人骂街。",cust:4,buy:3,pk:1},{min:30,name:"闲话渐起",color:"#c9a227",desc:"酒馆里已经有人嘀咕你卖假货的事。",cust:3,buy:3,pk:.85},{min:20,name:"风评转坏",color:"#b8443c",desc:"客人少了，肯掏的钱也薄了一截。",cust:2,buy:2,pk:.68},{min:0,name:"人人喊打",color:"#b8443c",desc:"门可罗雀 —— 连头一个上门的都带着放大镜试探。",cust:2,buy:2,pk:.5}],Z={live:2,liveKind:1,intelTrue:1,volTrue:2,intelFake:-3,volFake:-wo,fakePass:-2,fakeCaught:-6,refuse:-1,pawn:-1,stainCap:40,stainFake:1,stainIntel:2,stainVol:4,clean:2,cleanNeed:3,cleanLow:3,cellar:-1,cellarNeed:3,waryRep:20,warySee:.06,waryChance:.55,vipRep:70,vipPurse:1.28},so=[{id:"A",name:"柜 台",tone:"white",desc:"正经生意 —— 名声越响，客流与钱袋越厚"},{id:"B",name:"暗 室",tone:"neutral",desc:"消息生意 —— 整理攻略、安插眼线，谁都需要"},{id:"C",name:"地 窖",tone:"black",desc:"见不得光的活计 —— 只有名声臭下来才搭得起"},{id:"D",name:"铺 面",tone:"neutral",desc:"周转与底牌 —— 省下的金币就是赚到的"}],ot=[{id:"A1",line:"A",name:"擦亮柜台",cost:500,repMin:45,day:2,desc:"货物讲价容差 <b>×1.5</b> —— 同一件货能吃下更高的价",quote:"一块绒布、一盏油灯。光从你这边打过去，铁器就显得更利。"},{id:"A2",line:"A",name:"雇个伙计",cost:1100,repMin:55,day:6,desc:"每日进货上限 <b>+1</b> · 货架容量 <b>+2 格</b> · 钱袋 <b>+8%</b> · 解锁<b>老客记忆价</b>",quote:"伙计帮你记熟客上次肯掏多少钱，还能多摆两格货，省心又多赚。"},{id:"A3",line:"A",name:"金字招牌",cost:2050,repMin:65,day:10,desc:"每日多 <b>1 位</b>客人 · 钱袋再 <b>+8%</b> · <b>每日首位客升级豪客(+22%钱袋)</b>",quote:"整条塔下街都认这块牌子 —— 名声终于能直接换来一掷千金的豪客。"},{id:"A4",line:"A",name:"赏金茶座",cost:1450,repMin:58,day:8,desc:"招待页解锁主动技<b>【奉茶拉家常】</b>（每日 2 次）：当场套出真名、讲价容差 <b>+25%</b>，活着出塔再赏 <b>+25G 与 +1 风评</b>！",quote:"一壶红茶两碟花生——正经大掌柜套近乎的本事，比刀子还好使。"},{id:"B0",line:"B",name:"后门暗窗",cost:160,day:4,desc:"解锁<b>地下生死盘口</b> —— 送客进塔前可顺手押注死层/生还，一命三吃！",quote:"在后墙砖缝凿出一掌宽的暗窗，窗外就是后巷地下赌坊的筹码盘。"},{id:"B1",line:"B",name:"装订台",cost:500,day:3,desc:"整册《怪物攻略》售价倍率 <b>×1.45 → ×1.90</b> · 解锁魔改<b>【招怪响铃穗】</b>",quote:"三张散页用火漆装订成册，分量和身价立刻翻了一截。"},{id:"B2",line:"B",name:"线人网",cost:1e3,day:7,desc:"客人活着回来也有 <b>50%</b> 带回情报 · 情报商每日可补 <b>2</b> 条",quote:"酒馆里花点小钱，活着走出塔门的人嘴里自然会漏出风声。"},{id:"B3",line:"B",name:"消息铺子",cost:1850,day:10,desc:"情报三档售价 <b>×1.35</b> · 容差 <b>+20</b> · <b>装订整册免火漆工本费</b>",quote:"消息卖的不是字，是他心里的怕。铺子越像样，他越肯掏钱。"},{id:"B4",line:"B",name:"暗巷密档局",cost:1500,day:9,desc:"盘口押中死层赔率再 <b>+0.5×</b>、押空退还 <b>25%</b> 本金回扣；每装订 1 册整册攻略，全客钱袋永久 <b>+3%</b>（上限 +15%）！",quote:"情报档案与赌坊赔率表拼在同一张桌上，输赢早就在开盘前写好了。"},{id:"C1",line:"C",name:"做旧炉台",cost:360,repMax:68,day:2,desc:"三档赝品工艺<b>永久免费解锁</b> · 耗材费<b>减半</b> · 解锁魔改<b>【涂油防损蜡】【抹毒锈刃】</b>",quote:"一炉炭灰、几把酸刷。手艺捏在自己手里，不再受外人盘剥。"},{id:"C2",line:"C",name:"镀金熔炉",cost:980,repMax:50,day:7,desc:"赝品账面再 <b>×1.15</b> · 解锁魔改<b>【招怪响铃穗】【黏手诅咒胶】</b>",quote:"金水薄薄镀上一层，烛火下连老兵都分不出真假。"},{id:"C3",line:"C",name:"仿造名印",cost:1700,repMax:38,day:10,desc:"赝品识破率 <b>×0.65</b> · 骗成风评代价 <b>−2 → −1</b> · <b>全黑心魔改半价</b>",quote:"货是假的，印是真的 —— 出了事连工会也说不清。"},{id:"C4",line:"C",name:"地下验尸房",cost:1350,repMax:48,day:8,desc:"2 层以上阵亡额外榨出 <b>+30G 解剖金</b>且 <b>45% 拼出免费消耗品</b>回货架；解锁每日 1 次<b>【黑心续命】</b>把 1 耐残货敲直 +1 耐！",quote:"进塔前收他一道武器钱，抬回来再把浑身家当拆干净——物尽其用。"},{id:"D1",line:"D",name:"暗格金库",cost:820,day:3,desc:"每期房租 <b>−12%</b> · 全季欠租宽限 <b>2 → 3 次</b>",quote:"砖墙里掏出的铁箱。收租官敲门时，你腰杆能挺直三分。"},{id:"D2",line:"D",name:"后门当铺",cost:1300,day:8,desc:"存货变现 <b>四折 → 六二折</b> · 货架容量 <b>+3 格</b> · 拆设施 <b>55%</b> · 封杀少 1 天",quote:"后门那条黑巷，半夜也总有不问来路的收货人。"},{id:"D3",line:"D",name:"镇店凶器展壁",cost:580,day:6,desc:"精良以上武器仅需 <b>3 杀即可觉醒传世凶器</b>（原 4 杀）！每挂 1 件凶器，每日清晨额外收 <b>+35G 慕名瞻仰赏钱</b>！",quote:"暗红天鹅绒配黄铜挂钩，把沾满血气的凶兵堂而皇之挂在柜台正后方。"}],Ls=Object.fromEntries(ot.map(e=>[e.id,e])),ve={tol:1.5,purse:1.08,volMul:1.9,broker:2,intelP:1.35,intelTol:20,fakeCost:.5,fakeBook:1.15,fakeRep:1,rentCut:.12,pawn:.62,salvage:.4,salvageUp:.55,ban:2,liveIntel:.5,fleeIntel:.25},Di=[{id:"ev_discount",title:"货郎急着脱手",desc:"后门商队赶着出城，今天所有进货一律 <b>75 折</b>。",minDay:4,kind:"discount"},{id:"ev_rush",title:"酒馆悬赏热潮",desc:"昨晚有人吹嘘在塔里捡了大便宜 —— 今日额外多来 <b>1 位客人</b>，且全员钱袋 <b>+15%</b>。",minDay:6,kind:"rush"},{id:"ev_gargoyle",title:"石像鬼躁动",desc:"2 层异动，工会提高了悬赏：今日倒在 2 层的掉落 <b>+35G</b>，进货必刷一把战锤。",minDay:5,kind:"gargoyle_bounty"},{id:"ev_frost",title:"寒潮袭塔",desc:"塔内寒气外溢，冰系与防寒装备行情走高：今日冰系货品建议价 <b>+25%</b>。",minDay:8,kind:"frost_wave"},{id:"ev_inspect",title:"工会暗探巡街",desc:"工会巡查官敲响柜台，盯着你的账本和地窖门 —— 你打算怎么打发？",minDay:11,kind:"guild_inspect"},{id:"ev_box",title:"无主遗物箱",desc:"抬尸人半夜送来一口带锁铁箱，开口要 <b>85G</b> —— 里面多半躺着一件高阶装备。",minDay:9,kind:"mystery_box"},{id:"ev_rumor",title:"酒馆流言",desc:"一位游吟诗人愿意收 <b>70G</b> 替你在酒馆里唱两首好听的，洗回 <b>+6 风评</b>。",minDay:7,kind:"rumor"}],jt=[{id:"crimson_sovereign",name:"绯 红 之 夜 · 无 冕 之 王",hint:"锁妖塔下，白日刀兵听你定价，黑夜鬼怪听你号令，皇室与税吏的命门锁在你抽屉最底层——而今夜，绯红阁顶楼那盏暖灯，只为你一个人亮着。",tip:"三周目结识头牌「绯红·薇拉」后，集齐 ≥2 条权贵暗档、反杀强权/霍克 ≥2 次、递出邀函 ≥5 次并撑满 30 天解锁，永久获赠收藏品【真 · 绯红邀请函】！",legacyReward:7},{id:"mastermind",name:"幕 后 黑 手",hint:"四张商会密约拼合在一起——原来锁妖塔本就是商会拉动装备内需的绞肉机，而今整条塔下街改姓了你。",tip:"跨季集齐 4 张商会密约残页并撑满 30 天解锁隐藏终极结局。",legacyReward:6},{id:"champion",name:"深 渊 的 另 一 边",hint:"卖了三十天的死人，最后靠一个活人把塔走穿了。",tip:"让同一个携装出征的活人连胜五次，并在第 28 天踏穿第 10 层。",legacyReward:5},{id:"godfather",name:"暗 街 教 父",hint:"塔下街不再有人骂你黑心——因为没人敢。凶器挂满木墙，赌盘听你号令，连收租官进门都得先鞠一躬。",tip:"走黑道极恶路线（风评 ≤ 35）且建成 ≥ 2 项地窖设施，并满足盘口盈利 ≥ 600G 或供奉 ≥ 1 件传世凶器。",legacyReward:4},{id:"abyss",name:"深 渊 攻 略",hint:"你比高塔更了解高塔。",tip:"集齐至少 22 条怪物情报，把塔里的秘密全部装进册子。",legacyReward:3},{id:"estate",name:"黑 店 之 名",hint:"钱花出去才是店，攥在手里只是数字。",tip:"建成至少 7 项后屋设施，让这间铺子名震塔下。",legacyReward:3},{id:"buyout",name:"金 盆 洗 手",hint:"攒够一笔横财，把这家铺子盘了出去。",tip:"第 30 天交完终期房租后，手上留存至少 6,000G。",legacyReward:2},{id:"plain",name:"平 淡 收 摊",hint:"没发大财，也没被封门，高塔依然矗立。",tip:"撑过完整的三十个日夜。",legacyReward:1},{id:"bust",name:"查 封",hint:"交不出房租，工会把铁锁挂上了橡木门。",tip:"别让金箱在收租日见底。",legacyReward:1}],To=[{id:"extraStock",name:"加宽货架",cost:2,desc:"清晨进货可选货品 6 → 7 件"},{id:"startCash",name:"祖传私房钱",cost:2,desc:"开局初始金币 380G → 480G"},{id:"memoryPrice",name:"老账房记性",cost:2,desc:"开局即记住老客上次成交价（无需等雇伙计）"},{id:"craftMastery",name:"镀金旧手艺",cost:3,desc:"开局即解锁「镀金」工艺，省去 30G 解锁费"},{id:"blackMarket",name:"黑市暗线",cost:4,desc:"解锁 2 件黑市诅咒武器进入进货池（贪婪短剑 / 噬魂巨斧）"},{id:"upgradeDiscount",name:"熟人包工队",cost:4,desc:"所有后屋设施建造费用永久 −10%"}],Ai={sell:"卖 货",intel:"情 报",vol:"整 册",fake:"赝 品",buy:"进 货",pawn:"典 当",up:"后 屋",rent:"房 租",drop:"回 收",exped:"出 征",rep:"名 声",event:"风 声",bet:"盘 口",mod:"魔 改",gollum:"咕 噜",loan:"赊 账",misc:"杂 项"};function se(e,t,s){return Math.max(t,Math.min(s,e))}function O(e,t=Math.random){return e[Math.floor(t()*e.length)]}function fe(e,t){const s=e.inv[t];return s?E[s.id]:void 0}function ne(e){return Object.values(e.inv).filter(t=>!t.out)}function re(e,t){var s;return((s=e.inv[t])==null?void 0:s.fake)??0}function Ge(e){let t=0;for(const s of Object.values(e.codex))for(const i of s)i&&t++;return t}function Cs(e,t){const s=e.codex[t];return!!(s&&s[0]&&s[1]&&s[2])}function Je(e){return!e.skipTutor&&e.day<=1}function Gs(e){return!e.skipTutor&&e.day<=2}function W(e,t){return!!e.up[t]}function pt(e){return Object.values(e.up).filter(Boolean).length}function is(e,t){let s=0;for(const[i,o]of Object.entries(e.up))o&&i.startsWith(t)&&s++;return s}function Ei(e){return W(e,"A1")?ve.tol:1}function Pi(e){return W(e,"A2")?1:0}function Ii(e){return(W(e,"A2")?ve.purse:1)*(W(e,"A3")?ve.purse:1)}function Fi(e){return W(e,"A3")?1:0}function Ri(e){return W(e,"B1")?ve.volMul:yi}function _o(e){return W(e,"B2")?ve.broker:1}function Lo(e){return W(e,"B3")?ve.intelP:1}function qi(e){return W(e,"B3")?ve.intelTol:0}function Oi(e){return W(e,"C1")?ve.fakeCost:1}function Ni(e){return W(e,"C2")?ve.fakeBook:1}function ji(e){return W(e,"C3")?.65:1}function Pt(e){return 7+(W(e,"A2")?2:0)+(W(e,"D2")?3:0)}function kt(e){return e>=8&&e<=9?"gold_rush":e>=16&&e<=18?"crackdown":e>=24&&e<=26?"reckoning":"normal"}function Co(e){return W(e,"C3")?ve.fakeRep:Math.abs(Z.fakePass)}function ys(e){return W(e,"D1")?1-ve.rentCut:1}function It(e){return W(e,"D2")?ve.pawn:.4}function _t(e){return 2+(W(e,"D1")?1:0)}function oo(e){return W(e,"D2")?ve.ban:3}function Go(e){return W(e,"D2")?ve.salvageUp:ve.salvage}function Bs(e,t){return t!=null&&t.perks.upgradeDiscount?Math.round(e*.9):e}function ns(e){for(let t=0;t<ht.length;t++)if(e>=ht[t].min)return t;return ht.length-1}function Ds(e){return ht[ns(e.rep)]}function rs(e){return 100-Math.min(Z.stainCap,e.stain)}function Bo(e){return e.rep<Z.waryRep}function As(e){var g,m,k,S,L;const t=Ds(e),s=((g=e.dayEvent)==null?void 0:g.kind)==="rush"?1:0,i=((m=e.dayEvent)==null?void 0:m.kind)==="rush"?1.15:1,o=kt(e.day),n=o==="gold_rush"?1:0,l=o==="gold_rush"?1.2:o==="crackdown"?.95:o==="reckoning"?1.25:1,r=(k=e.gollum)!=null&&k.extraGreedTomorrow?1:0,c=1+Math.min(4,((S=e.enshrined)==null?void 0:S.length)??0)*.08,a=Object.values(e.volumes??{}).filter(Boolean).length,d=W(e,"B4")?1+Math.min(5,a)*.03:1,p=(L=e.contracts)!=null&&L.includes("loan_street")?.8:1,f=!e.skipTutor&&e.day===1,u=f?2:e.originStyle==="blade_smith"?1:t.buy+Pi(e),h=e.rep<=35||e.originStyle==="fake_lord",b=!f&&e.day>=5&&h?3:0,v=e.originStyle==="fake_lord"?Math.max(.85,t.pk):h&&e.day>=5?Math.max(.78,t.pk):t.pk;return{cust:f?3:Math.max(b,t.cust)+Fi(e)+s+n+r,buy:u,pk:v*Ii(e)*i*l*c*d*p}}function Ui(e){return 1+Math.max(0,e-1)*ki}function tt(e){return e<=1?1:e===2?1.25:1.45}function Qt(e){var o,n;const t=tt(e.season);for(let l=e.day;l<=30;l++)if(!(l===e.day&&e.phase!=="rent")&&Tt[l]){const r=l===30&&((o=e.storyState)!=null&&o.finalRentDiscount)?.8:1,c=Math.round(Tt[l]*ys(e)*t*r);return{day:l,base:c,due:c+e.debt}}const s=(n=e.storyState)!=null&&n.finalRentDiscount?.8:1,i=Math.round(Tt[30]*ys(e)*t*s);return{day:30,base:i,due:i+e.debt}}function Es(e,t=1,s=Math.random){if(e.intelScrap=(e.intelScrap??0)+t,e.intelScrap<3)return{synthFloor:null,monsterName:null};const i=me(e.day),o=[];for(let l=1;l<=i;l++){const r=e.codex[l]??[!1,!1,!1];for(let c=0;c<3;c++)r[c]||o.push({f:l,i:c})}if(!o.length)return e.intelScrap=2,{synthFloor:null,monsterName:null};const n=O(o,s);return e.codex[n.f]||(e.codex[n.f]=[!1,!1,!1]),e.codex[n.f][n.i]=!0,e.intelScrap=0,{synthFloor:n.f,monsterName:ee[n.f-1].name}}function Do(e){return Ti+e*_i}function Ut(e){return xi[e]??65}function Ao(e){return e<=0?1:e===1?.72:e===2?.48:.3}function Bt(e,t){return e.roster.find(s=>s.rid===t)}function $e(e,t){return t?Bt(e,t.rid):void 0}function Dt(e){return e&&e.known?e.name:"陌生的"}function xt(e,t){return Dt($e(e,t))}function ce(e,t){return t?`${xt(e,t)} · ${t.cls}·${t.trait}`:""}function T(e,t){const s={d:e.day,k:t.k,t:t.t,v:t.v??0,r:t.r??0,who:t.who??"",note:t.note??"",journalOnly:t.journalOnly};t.journalOnly||e.ledger.push(s),e.journal.push(s)}function rt(e,t){if(t<=0)return;e.stain+=t;const s=rs(e);e.rep>s&&(e.rep=s)}function I(e,t,s,i=""){if(!t||e.originStyle==="fake_lord"&&t>0)return 0;const o=rs(e),n=Math.min(e.rep,o);e.rep=se(n+t,0,o);const l=Math.round((e.rep-n)*100)/100;return Math.abs(l)>=.01&&(e.repLog.push({v:l,t:s}),T(e,{k:"rep",t:s,v:0,r:l,who:i,journalOnly:!0})),l}function We(e,t){e.unlockedRows[t]||(e.unlockedRows[t]=e.day)}function Eo(e,t,s=null){const i=qe[t.cls],o=oe[t.trait],n=!!(o.noArmor&&!t.veraInvited),l=o.extraSlots+(t.trait==="贪婪"&&t.veraInvited?1:0),r=i.slots.map(d=>({kind:d,uid:null,dead:!!(n&&d==="armor")}));for(let d=0;d<l;d++)r.push({kind:"any",uid:null,dead:!1});const c=s!==null?[...t.bought,s]:[...t.bought],a=[];for(const d of c){const p=fe(e,d);if(!p)continue;const f=r.find(u=>!u.dead&&u.kind===p.kind&&u.uid===null);f?f.uid=d:a.push(d)}for(const d of a){const p=fe(e,d);if(!p||n&&p.kind==="armor")continue;const f=r.find(u=>!u.dead&&u.kind==="any"&&u.uid===null);f&&(f.uid=d)}return r}function At(e,t,s){return oe[t.trait].noArmor&&!t.veraInvited&&s.kind==="armor"?!1:Eo(e,t,null).some(n=>!n.dead&&n.uid===null&&(n.kind===s.kind||n.kind==="any"))}function Hi(e,t){return oe[e.trait].noArmor&&!e.veraInvited&&t.kind==="armor"?"他不穿甲":"带不下"}function Wi(e,t){const s=qe[t];if(e.kind==="weapon"){let i=0;for(const o of e.cls)i=Math.max(i,e.atk*(s.fit[o]??1));return e.perk==="cursed_greed"&&(i*=1.8),i}if(e.kind==="armor"){const i=e.perk==="mage_robe"&&t==="法师"?1.4:s.fit.甲??1;return e.def*i}return e.cost*.65}function Vi(e,t,s,i){const o=i!==void 0?re(e,i):0,l=De[o].bookMul;return Wi(t,s)*l*(l>1?Ni(e):1)}function Po(e,t,s,i){var n;let o=Vi(e,t,s,i);return((n=e.dayEvent)==null?void 0:n.kind)==="frost_wave"&&t.el==="冰"&&(o*=1.25),Math.max(8,Math.round(o*4.5))}function zi(e,t,s,i){const o=re(e,t);if(o===0)return 0;const n=oe[s];if(n.noInspect)return 0;const l=De[o];let r=n.sharp?l.seeSharpRate:l.seeRate;s==="自负"&&o<=2&&(r*=.6),Bo(e)&&(r+=Z.warySee),kt(e.day)==="crackdown"&&(r+=.1);const c=fe(e,t),a=c?bi[c.q]??0:0;let d=se((r-a)*ji(e),.015,.95);return s==="精明"&&(i!=null&&i.veraInvited)&&(d*=.3),d}function Io(e,t,s,i){var d;const o=`${t}-${s}`,n=oe[i],l=e.intelSold[o]??0,r=e.intelBlab[o]?Mo:1,c=e.hotIntelFloor===t?1.4:1,a=((d=e.dailyFlavor)==null?void 0:d.fx)==="gossip_intel"?1.1:1;return Math.round(Ut(s)*Ao(l)*r*(n.intelK||1)*Lo(e)*c*a)}function Fo(e,t){if(!Cs(e,t))return 0;const s=e.volSold[t]??0,i=e.volBlab[t]?Mo:1,o=e.hotIntelFloor===t?1.4:1,n=Ut(0)+Ut(1)+Ut(2);return Math.round(n*Ri(e)*Ao(s)*i*Lo(e)*o)}const Te=2,He=2,Ps=2,mt=[{id:"sec_royal",target:"皇室征缴特使",title:"《特使军饷签账单》",short:"反杀皇室征缴 +180G",gossip:"表面高喊“为陛下筹饷”，上个月在绯红阁连点七晚《锁妖塔小夜曲》，全用北境军费挂账。"},{id:"sec_tax",target:"市政税务总稽查",title:"《税吏阴阳私账簿》",short:"免查税 + 3天免检章",gossip:"白天铁面无私查小店税册，晚上喝醉后把城东三家酒馆的免税私章全落在了薇拉梳妆匣里。"},{id:"sec_syndicate",target:"黑商会暗街大佬",title:"《暗通城卫军密信》",short:"反杀黑商会 +220G",gossip:"嘴上吹嘘最讲道义，私下给城卫军队长写信出卖自家堂口坐标，信封上还沾着红酒印。"},{id:"sec_landlord",target:"铁面收租官霍克",title:"《十壶烈酒赊账条》",short:"当期房租直接 6 折",gossip:"收租时拍桌子震天响，其实每月十五都躲在沙龙角落赊账买醉，至今还欠着薇拉十壶红葡萄酒。"},{id:"sec_auditor",target:"商会暗访打假员",title:"《包厢私卖真印条》",short:"暗档秘辛 · 风月把柄",gossip:"天天装成穷猎人来抓小店卖假货，自己却在沙龙包厢里兜售印歪的商会铜徽章。"},{id:"sec_senate",target:"王城商会元老院",title:"《绯红沙龙分红密契》",short:"暗档秘辛 · 终局线索",gossip:"锁妖塔下最赚钱的两门生意：塔里卖命的装备，塔外销金的温柔乡——后面盖着同一枚火漆印。"}];Object.fromEntries(mt.map(e=>[e.id,e]));const Is={贪婪:{quote:"“嘘！薇拉小姐私下约我独酌？这事和这条消息我绝不跟穷鬼乱讲——不够钱我去酒馆签条子，贵货全给我包起来！”",effectTitle:"贪婪封口 · 借钱扫高价货",effectDesc:"钱袋 +45% · 临时 +1 装备槽 · 讲价容差 +35%（清高价大件神器）· 本趟情报彻底封口不再贬值！"},自负:{quote:"“哈哈！头牌果然眼光毒辣！为了活着回去听她唱曲，这次老子破例穿副体面盔甲、顺便听听塔里消息！”",effectTitle:"护花榜一大哥 · 攻破双死穴",effectDesc:"破例开放护甲槽 + 肯买情报 · 活着回店分你 +35% 沙龙回扣；押他阵亡赔率再 +0.4×！"},精明:{quote:"“咳……薇拉小姐特意留了今晚头排雅座？我、我当然不能提着寒酸家伙去丢脸！”（耳根通红，默默收起了放大镜）",effectTitle:"精明上头 · 硬装阔佬",effectDesc:"验货率骤降 70%（镀金假货也难看穿）· 掏私房钱钱袋 +35% · 野心 +1 层强冲深层！"},谨慎:{quote:"“沙龙那帮人总笑我缩手缩脚……今晚有薇拉小姐作证，刀剑我也挑最体面的买！”",effectTitle:"谨慎破戒 · 甩开刹车",effectDesc:"武器愿付从 0.82× 飙升至 1.28× · 野心 +1 层 · 踩坑阵亡免除谨慎专属 −8 风评反噬！"}},Zi=["“早知道就不在薇拉面前吹牛单刷这一层了……”","“帮我告诉薇拉……下辈子我还给她点《锁妖塔小夜曲》……”","“可恶！这把闪闪发光的镀金剑怎么一砍就卷刃了！我面子往哪搁！”","“今晚绯红阁的头排雅座……便宜隔壁那个游侠了……”","“临出门还喷了半瓶香露，结果全喂了塔里的臭怪物！”","“掌柜……替我把兜里那张绯红邀请函烧了吧，别让她笑话我……”"],io=[{id:"flv_vera_song",icon:"🏮",title:"绯红阁昨夜又唱满堂彩",desc:"听说昨晚铁牙格鲁为了给薇拉多点一曲，把原本留着买锁子甲的钱全赏了出去，今早正满街借钱。",fx:"sunny_first",fxHint:"首位进店猎人虚荣心爆棚（钱袋 +12%）"},{id:"flv_vera_smith",icon:"🔨",title:"王铁匠半夜逛后巷",desc:"王铁匠白天嘴上天天骂红灯沙龙伤风败俗，昨晚却被金牙看见拎着新打的银发簪在绯红阁后门转了三圈。",fx:"none",fxHint:"全街男人的口是心非"},{id:"flv_vera_hock",icon:"💋",title:"收租官领口沾着一星胭脂",desc:"霍克收租官路过街口时领口蹭着一点暗红脂粉，被你似笑非笑盯了一眼，破天荒没拍柜台就匆匆走了。",fx:"hangover_tol",fxHint:"街坊都看乐了，今日讲价气氛松快"},{id:"flv_vera_fan",icon:"🪭",title:"蕾丝折扇的暗号",desc:"清晨开门时，门槛上不知谁搁着一片带着玫瑰与火漆味的红丝绒——街尾头牌今早心情不错。",fx:"cat_coin",fxHint:"拾到小费彩头 +15G"},{id:"flv_vera_brag",icon:"🍷",title:"酒桌吹牛比赛",desc:"绯红沙龙昨晚开了“谁进塔最深”的口头赌局，一群平时抠门的精明老客喝高后全拍了胸脯。",fx:"gossip_intel",fxHint:"醉话里漏出塔内碎片（情报残页 +1）"},{id:"flv_vera_perfume",icon:"🌹",title:"脂粉飘进橡木柜台",desc:"绯红阁的小厮路过洒了半盏玫瑰露，整个柜台都飘着若有若无的甜香，进门的猎人眼睛都直了。",fx:"hangover_tol",fxHint:"客人们被香气熏得晕乎乎"}];function Fs(){return{unlocked:!1,comicShown:!1,invites:0,lastInviteDay:0,blackmail:0,rentDiscountsUsed:0,auditExemptUntil:0,perfumeGoodsId:null,uwOrdersProgress:0,volSoldProgress:0,triggeredBloodKeys:{},triggeredChampIds:{},secretCodex:{},invitationsUsed:0,blackmailsUsed:0,vipRebateTotal:0,nightNote:"",whiteStreakDays:0}}const et={seal:"致：锁妖塔下唯一的老板",scentNote:"火漆尚带余温，暗红绒纸间漫开一缕微醺玫瑰酒香——宽檐丝绒帽檐下那道始终未曾露面的剪影，唇角微扬。",lines:["「这张邀请函，不再是塞给那些傻乎乎送命的可怜人儿的——而是专门留给你的……」","「今夜，请早点打烊，与我一起，共赴霓虹色的温柔乡吧，我亲爱的老板~」"],signature:"—— 绯红·薇拉 亲启"};function Ki(e){const t=e.salon;if(!(t!=null&&t.unlocked))return null;if(e.rep>=80&&e.dayFake===0){if(t.whiteStreakDays=(t.whiteStreakDays??0)+1,t.whiteStreakDays>=3){t.whiteStreakDays=0;const s="全城盛赞「百年清白良心铺」，大人物们都爱往你柜台寄放体面私物——薇拉笑着顺手送你 1 份权贵黑料！";return bt(e,"白道连清高誉名流引荐",s,"sec_auditor")?s:t.nightNote??s}}else t.whiteStreakDays=0;return null}function Qi(e){const t=e.salon;return t!=null&&t.unlocked?ls(e)>=2&&t.blackmailsUsed>=2&&t.invitationsUsed>=5:!1}function xe(e){return e.salon||(e.salon=Fs()),e.salon}function ls(e){var t;return Object.values(((t=e.salon)==null?void 0:t.secretCodex)??{}).filter(Boolean).length}function Rs(e){return e.rep>=75||e.rep<=25?2:3}function Yi(e,t){const s=xe(e);return s.unlocked||!(e.season>=3||((t==null?void 0:t.totalSeasons)??0)>=2)||e.day<3?!1:(s.unlocked=!0,s.invites=Math.min(Te,Math.max(1,s.invites+1)),s.lastInviteDay=e.day,s.nightNote="头牌「绯红·薇拉」派小厮送来第一封【绯红邀请函】——招待客人时可当场递出，看穿人心的虚荣把戏！",t&&(t.veraUnlocked=!0),!0)}function Xi(e,t=Math.random){const s=xe(e);if(!s.unlocked)return;s.perfumeGoodsId=null;const i=ne(e);i.length>0&&(s.invitationsUsed>0||s.blackmailsUsed>0)&&t()<.45&&(s.perfumeGoodsId=O(i,t).id);const o=Rs(e);e.day>s.lastInviteDay&&e.day-s.lastInviteDay>=o&&(s.invites<Te?(s.invites+=1,s.lastInviteDay=e.day,s.nightNote=`绯红阁小厮趁清晨送来 1 封【绯红邀请函】（现存 ${s.invites}/${Te} 封）：“薇拉小姐问掌柜，今儿打算抬举哪位冤大头？”`):(s.lastInviteDay=e.day,s.nightNote=`柜台抽屉已囤满 ${Te} 封【绯红邀请函】，香帕快散味了——今儿赶紧塞给哪位难缠客人吧！`))}function Ji(e,t){const s=xe(e);if(!s.unlocked)return{ok:!1,err:"尚未结识红灯沙龙头牌薇拉"};if(s.invites<=0)return{ok:!1,err:"手头暂无绯红邀请函（每 2–3 天刷新）"};if(t.done)return{ok:!1,err:"该客人已离开柜台"};if(t.veraInvited)return{ok:!1,err:"本趟已向这位客人递过邀请函"};if(s.invites-=1,s.invitationsUsed+=1,t.veraInvited=!0,t.trait==="精明"){const o=Math.round(t.purse*.35);t.purse+=o}else if(t.trait==="贪婪"){const o=Math.round(t.purse*.45);t.purse+=o}else t.trait==="谨慎"?t.purse+=Math.round(t.purse*.15):t.trait==="自负"&&(t.purse+=Math.round(t.purse*.2));const i=Is[t.trait];return T(e,{k:"event",t:`递出绯红邀请函 · ${t.cls}（${t.trait}）`,v:0,note:i.effectTitle,journalOnly:!0}),{ok:!0,quote:i.quote,effectTitle:i.effectTitle,effectDesc:i.effectDesc}}function bt(e,t,s,i){const o=xe(e);return o.unlocked?(i&&(o.secretCodex[i]=!0),o.blackmail>=He?(o.nightNote=`${s}（黑料已囤满 ${He}/${He} 份，下次强权敲门或收租日直接亮出来反杀！）`,!1):(o.blackmail+=1,o.nightNote=`${s}（免费获赠【权贵枕边黑料】×1，现存 ${o.blackmail}/${He} 份）`,T(e,{k:"event",t:`薇拉赠权贵黑料 · ${t}`,v:0,note:"可 100% 免费反杀下次外部强权或霍克收租 6 折",journalOnly:!0}),!0)):!1}function en(e,t,s,i){const o=xe(e);if(!o.unlocked)return null;const n=`${t}_st${i}`;if(o.triggeredBloodKeys[n])return null;o.triggeredBloodKeys[n]=!0;const l=i===2?"传世嗜血凶器":"沾血凶器",r=i===2?`薇拉深夜披黑斗篷观瞻【嗜血·${s}】，轻抚刃口笑叹：“饮过这么多血的名刃，比贵族胸前的勋章顺眼多了。”`:`听说店里出了沾血的【${s}】，薇拉悄然差人送来一封密札，并免费奉上权贵把柄！`;return bt(e,`观瞻${l}【${s}】`,r,i===2?"sec_senate":"sec_auditor")?`💋 薇拉夜访观瞻【${s}】，免费赠你 1 份【权贵枕边黑料】！`:null}function tn(e){const t=xe(e);return t.unlocked?(t.uwOrdersProgress+=1,t.uwOrdersProgress>=2?(t.uwOrdersProgress=0,bt(e,"鬼舌塔底奇珍献礼","老三鬼舌把塔底捡到的发光石像鬼泪晶托你转赠薇拉，头牌大喜过望，顺手塞回一份权贵黑料！")?"💋 鬼舌奇珍讨得薇拉欢心，回赠【权贵枕边黑料】×1！":null):null):null}function Ro(e,t,s){const i=xe(e);return i.unlocked?t==="streak"&&s!==void 0?i.triggeredChampIds[s]?null:(i.triggeredChampIds[s]=!0,bt(e,"引荐三连胜名宿入阁","你养出的 3 连胜高手凯旋后直奔绯红阁请客，薇拉开心给你塞来一份【权贵枕边黑料】！")?"💋 3连胜名宿捧场绯红阁，薇拉回赠【权贵枕边黑料】×1！":null):t==="volume"&&(i.volSoldProgress+=1,i.volSoldProgress>=2)?(i.volSoldProgress=0,bt(e,"全城热捧《怪物攻略》","你装订的整册攻略在绯红沙龙酒桌上被抢疯了，薇拉特意回赠 1 份【权贵枕边黑料】！")?"💋 攻略在沙龙爆火，薇拉回赠【权贵枕边黑料】×1！":null):null:null}function sn(e){const t=xe(e),s=e.pressureEvent;if(!s||s.resolved)return{ok:!1,msg:"当前没有强权敲门事件"};if(!t.unlocked||t.blackmail<=0)return{ok:!1,msg:"手头暂无【权贵枕边黑料】"};if(t.blackmail-=1,t.blackmailsUsed+=1,s.resolved=!0,s.kind==="royal_levy"){t.secretCodex.sec_royal=!0;const o=180;return e.cash+=o,T(e,{k:"event",t:"黑料反杀皇室特使 · 封口费",v:o,note:"亮出绯红阁军饷签账单，免缴且反赚"}),s.resultText=`你慢悠悠把《特使军饷签账单》推到烛火下！特使脸色惨白、当场撕毁征缴令，还哆哆嗦嗦塞给你 +${o}G 封口费仓皇逃走！`,{ok:!0,msg:s.resultText}}if(s.kind==="tax_audit")return t.secretCodex.sec_tax=!0,t.auditExemptUntil=e.day+3,I(e,2,"黑料拿捏税吏免税"),T(e,{k:"event",t:"黑料反杀市政税吏 · 免检通行章",v:0,note:"3日内商会打假员不查店 · 风评+2"}),s.resultText="你翻开薇拉给的《税吏阴阳私账簿》念了两行！税吏满头大汗当场免税，还颤着手给你盖了张「3 天免检通行章」（风评 +2）！",{ok:!0,msg:s.resultText};t.secretCodex.sec_syndicate=!0;const i=220;return e.cash+=i,I(e,3,"黑料震慑黑商会"),T(e,{k:"event",t:"黑料反杀黑商会 · 赔礼费",v:i,note:"亮出暗通城卫军密信，反赚 +220G"}),s.resultText=`你微笑着亮出黑商会头子暗通城卫军的密信副本！满脸横肉的打手瞬间软了膝盖，赔笑奉上 +${i}G 赔礼金（风评 +3）连夜滚蛋！`,{ok:!0,msg:s.resultText}}function Yt(e){const t=e.salon;return!!(t!=null&&t.unlocked&&t.blackmail>0&&t.rentDiscountsUsed<Ps)}function on(e){if(!Yt(e))return!1;const t=xe(e);return t.blackmail-=1,t.blackmailsUsed+=1,t.rentDiscountsUsed+=1,t.secretCodex.sec_landlord=!0,!0}function nn(e,t){t.totalSeasons=Math.max(2,t.totalSeasons),t.seasonNum=Math.max(3,t.seasonNum),t.veraUnlocked=!0,t.unlockedStyles={...t.unlockedStyles,classic:!0,fake_lord:!0},e.season=Math.max(3,e.season),e.skipTutor=!0,e.day<3&&(e.day=3);const s=xe(e);return s.unlocked=!0,s.comicShown=!0,s.invites=Math.max(1,s.invites),s.blackmail=Math.max(1,s.blackmail),s.lastInviteDay=e.day,"已进入第 3 周目并解锁头牌「绯红·薇拉」（附赠邀请函 ×1 + 权贵黑料 ×1）！"}const Ht={};function V(e){return Ht[e]??e}const F={shopStage:"./art/shop_counter_stage.jpg",gollumDrag:"./art/scene_gollum_drag.jpg",gollumEmpty:"./art/scene_gollum_empty.jpg",rentHand:"./art/scene_rent_hand.jpg",prologueTower:"./art/prologue_tower_hunters.jpg",prologueGollums:"./art/prologue_shop_gollums.jpg",bgWoodDesk:"./art/bg_wood_desk.jpg",bgParchment:"./art/bg_parchment.jpg",propFakeGoldSword:"./art/prop_fake_gold_sword.jpg",classSwordPng:"./art/class_sword.png",classGuardPng:"./art/class_guard.png",classMagePng:"./art/class_mage.png",classThiefPng:"./art/class_thief.png",classRangerPng:"./art/class_ranger.png",traitGreedPng:"./art/trait_greed.png",traitPridePng:"./art/trait_pride.png",traitSmartPng:"./art/trait_smart.png",traitCarePng:"./art/trait_care.png",gollumPawPng:"./art/gollum_paw.png",gollumToothPng:"./art/gollum_tooth.png",gollumTonguePng:"./art/gollum_tongue.png",comicThirdGollum:"./art/comic_secret_third_gollum.jpg",comicUw1:"./art/comic_uw_1.jpg",comicUw2:"./art/comic_uw_2.jpg",comicUw3:"./art/comic_uw_3.jpg",npcVeraPng:"./art/npc_vera.png",comicVeraSalon:"./art/comic_vera_salon.jpg",comicVera1:"./art/comic_vera_1.jpg",comicVera2:"./art/comic_vera_2.jpg",comicVera3:"./art/comic_vera_3.jpg"};function rn(){if(typeof document>"u")return;const e=document.getElementById("__HD_ART_DATA__");if(!(!e||!e.textContent))try{const t=JSON.parse(e.textContent),s=typeof URL<"u"&&typeof URL.createObjectURL=="function"&&typeof Blob<"u"&&typeof atob=="function";for(const[o,n]of Object.entries(t)){let l=n;if(s&&n.startsWith("data:"))try{const r=n.indexOf(","),a=n.slice(5,r).split(";")[0]||"application/octet-stream",d=atob(n.slice(r+1)),p=new Uint8Array(d.length);for(let f=0;f<d.length;f++)p[f]=d.charCodeAt(f);l=URL.createObjectURL(new Blob([p],{type:a}))}catch{l=n}Ht[o]=l}const i=F;for(const o of Object.keys(i)){const n=i[o];n&&Ht[n]&&(i[o]=Ht[n])}e.textContent=""}catch{}}const ln={剑士:F.classSwordPng,守卫:F.classGuardPng,法师:F.classMagePng,盗贼:F.classThiefPng,游侠:F.classRangerPng},an={贪婪:F.traitGreedPng,自负:F.traitPridePng,精明:F.traitSmartPng,谨慎:F.traitCarePng},no={贪婪:`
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
  `},dn={剑士:`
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
  `},cn={贪婪:`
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
  `};function qs(e,t){const s=an[e];return s?`<img class="${t}" src="${V(s)}" alt="${e}道具" draggable="false" />`:`<svg class="${t}" viewBox="0 0 64 64" aria-hidden="true">${cn[e]}</svg>`}function Os(e,t,s){const i=ln[e];return i?`
      <svg class="trait-bg-svg" viewBox="0 0 160 160" aria-hidden="true">${no[t]}</svg>
      <img class="${s} sprite-png" src="${V(i)}" alt="${e}" draggable="false" />
    `:`
    <svg class="${s}" viewBox="0 0 160 160" aria-hidden="true">
      ${no[t]}
      ${dn[e]}
    </svg>
  `}function ut(e,t,s=48){const i=oe[t],o=qe[e],n=Math.max(20,Math.round(s*.46)),l=s>=30?" zoomable-art":"",r=s>=30?` data-zoom-portrait="guest:${e}:${t}"`:"";return`
    <div class="av-wrap av-modular${l}"${r} style="--av-glow:${i.edgeHex};width:${s}px;height:${s}px;background:radial-gradient(circle at 50% 35%, ${i.bgHex}, #140f0a 88%);border:2px solid ${i.edgeHex};box-shadow:inset 0 0 12px rgba(0,0,0,.55), 0 2px 6px rgba(0,0,0,.5)" title="${e}·${t}" data-cls-color="${o.color}">
      ${Os(e,t,"av-base-layer")}
      <div class="av-trait-prop" style="width:${n}px;height:${n}px">
        ${qs(t,"trait-prop-el")}
      </div>
    </div>
  `}function ro(e,t,s="nod"){const i=oe[t],o=s==="frown"?'<span class="comic-fx fx-sweat">💧</span>':s==="dark"?'<span class="comic-fx fx-anger">💢</span>':s==="happy"?'<span class="comic-fx fx-spark">✦</span>':"";return`
    <div class="stage-char mood-${s}">
      <div class="stage-modular-frame" style="border-color:${i.edgeHex};background:radial-gradient(circle at 50% 38%, ${i.bgHex} 0%, #1d150e 74%, #100b07 100%)">
        ${Os(e,t,"stage-class-layer")}
        <div class="stage-trait-badge" style="border-color:${i.edgeHex}">
          ${qs(t,"stage-trait-prop")}
        </div>
      </div>
      ${o}
    </div>
  `}function un(e,t){return t>=2&&e.kind==="weapon"&&(e.id==="w3"||e.id==="w1"||e.cls.includes("锐"))?`<img class="fake-prop-img" src="${V(F.propFakeGoldSword)}" alt="劣质镀金假货" />`:Be(e,t)}const hn={w1:"./art/goods/w1.png",w2:"./art/goods/w2.png",w3:"./art/goods/w3.png",w4:"./art/goods/w4.png",w5:"./art/goods/w5.png",w6:"./art/goods/w6.png",w7:"./art/goods/w7.png",w8:"./art/goods/w8.png",w9:"./art/goods/w9.png",a5:"./art/goods/a5.png",c1:"./art/goods/c1.png",c2:"./art/goods/c2.png",c3:"./art/goods/c3.png",c4:"./art/goods/c4.png",c5:"./art/goods/c5.png",c6:"./art/goods/c6.png"},lo={w1:`<!-- 生锈匕首：缺口短弯刃 -->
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
    <circle cx="24" cy="23" r="3" fill="#b83228" stroke="#120d08" stroke-width="1.1"/>`};function Be(e,t=0){const s=hn[e.id];if(s){const n=t===1?'<span class="fake-dot old">旧</span>':t===2?'<span class="fake-dot gild">镀</span>':t===3?'<span class="fake-dot master">印</span>':"";return`<div class="goods-png-wrap"><img class="goods-png" src="${V(s)}" alt="${e.name}" draggable="false" />${n}</div>`}const i=lo[e.id]??lo.w3;let o="";return t===1?o='<circle cx="9" cy="10" r="2.6" fill="#7a4c21" stroke="#120d08" stroke-width="0.9"/><circle cx="27" cy="27" r="2.8" fill="#5e3717" stroke="#120d08" stroke-width="0.9"/>':t===2?o=`<path d="M6 6 L30 30" stroke="#f5d76e" stroke-width="1.5" stroke-dasharray="3 2.5"/>
               <polygon points="27,5 28.8,8.8 32.2,9.5 29.4,12 30.2,15.5 27,13.6 23.8,15.5 24.6,12 21.8,9.5 25.2,8.8" fill="#f5d76e" stroke="#120d08" stroke-width="1"/>`:t===3&&(o=`<circle cx="26" cy="26" r="7" fill="#b83b32" stroke="#120d08" stroke-width="1.6"/>
               <text x="26" y="29" font-size="8" fill="#fff2d6" text-anchor="middle" font-family="serif" font-weight="700">印</text>`),`<svg class="goods-svg" viewBox="0 0 36 36" width="34" height="34" aria-hidden="true">${i}${o}</svg>`}function Lt(e){const t={1:'<circle cx="20" cy="22" r="8" fill="#2e241b" stroke="#120d08" stroke-width="2"/><path d="M12 20 L6 14 M28 20 L34 14" stroke="#120d08" stroke-width="2.2"/><circle cx="17" cy="21" r="1.6" fill="#e8c758"/><circle cx="23" cy="21" r="1.6" fill="#e8c758"/>',2:'<path d="M6 13 L17 20 L23 20 L34 13 L29 29 L11 29 Z" fill="#4f4a43" stroke="#120d08" stroke-width="2.2"/><circle cx="20" cy="18" r="5.5" fill="#3a3630" stroke="#120d08" stroke-width="1.8"/><circle cx="18" cy="17" r="1.3" fill="#e8c758"/><circle cx="22" cy="17" r="1.3" fill="#e8c758"/>',3:'<circle cx="14" cy="21" r="6.5" fill="#40352b" stroke="#120d08" stroke-width="2"/><circle cx="26" cy="21" r="6.5" fill="#40352b" stroke="#120d08" stroke-width="2"/><circle cx="13" cy="20" r="1.6" fill="#d95a4f"/><circle cx="27" cy="20" r="1.6" fill="#d95a4f"/>',4:'<path d="M11 32 L15 11 L25 11 L29 32 Z" fill="#3b4d5c" stroke="#120d08" stroke-width="2.2"/><circle cx="20" cy="15" r="5.5" fill="#23313d" stroke="#120d08" stroke-width="1.8"/><circle cx="18" cy="15" r="1.5" fill="#8ad2e8"/><circle cx="22" cy="15" r="1.5" fill="#8ad2e8"/>',5:'<ellipse cx="20" cy="20" rx="14" ry="9.5" fill="#3b2c20" stroke="#120d08" stroke-width="2.2"/><circle cx="20" cy="20" r="5" fill="#b83b32" stroke="#120d08" stroke-width="1.6"/><circle cx="20" cy="20" r="1.8" fill="#120d08"/>',6:'<circle cx="14" cy="18" r="5" fill="#332b24" stroke="#120d08" stroke-width="2"/><circle cx="26" cy="18" r="5" fill="#332b24" stroke="#120d08" stroke-width="2"/><circle cx="20" cy="26" r="5.5" fill="#332b24" stroke="#120d08" stroke-width="2"/>',7:'<circle cx="20" cy="22" r="7.5" fill="#384d3b" stroke="#120d08" stroke-width="2.2"/><path d="M12 16 Q7 8 15 9 M20 14 Q20 6 24 9 M28 16 Q33 8 25 10" fill="none" stroke="#5e8f66" stroke-width="2.2"/>',8:'<polygon points="20,5 33,16 28,34 12,34 7,16" fill="#5e281d" stroke="#120d08" stroke-width="2.2"/><path d="M14 19 L26 19" stroke="#f5d76e" stroke-width="2.4"/>',9:'<path d="M20 6 L32 33 L8 33 Z" fill="#3a2f4d" stroke="#120d08" stroke-width="2.2"/><circle cx="20" cy="19" r="4" fill="#b79df7" stroke="#120d08" stroke-width="1.4"/>',10:'<circle cx="20" cy="20" r="13.5" fill="#1a0d0b" stroke="#b83b32" stroke-width="2.2" stroke-dasharray="4 2"/><circle cx="20" cy="20" r="6.5" fill="#b83b32"/><circle cx="20" cy="20" r="2.5" fill="#f5d76e"/>'};return`<svg class="mon-svg" viewBox="0 0 40 40" width="38" height="38" aria-hidden="true">${t[e]??t[1]}</svg>`}function ao(e,t){const s=t?"#c24b42":"#d4ad36";return`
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
  `}function $t(e){return e==="upgrade"?`<svg viewBox="0 0 20 20" width="14" height="14" aria-hidden="true">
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
  </svg>`}function $s(e,t=50){const s=t>=30?" zoomable-art":"",i=t>=30?` data-zoom-portrait="gollum:${e}"`:"";return e==="paw"?`
      <span class="gollum-av gollum-paw${s}"${i} style="--av-glow:#b59258;display:inline-flex;align-items:center;justify-content:center;width:${t}px;height:${t}px;border-radius:6px;border:2px solid #8f7245;background:radial-gradient(circle at 50% 40%, #3c4236, #171410);overflow:hidden;box-shadow:0 2px 8px rgba(0,0,0,.5);flex:0 0 auto">
        <img src="${V(F.gollumPawPng)}" alt="大咕噜·灰爪" draggable="false" style="width:100%;height:100%;object-fit:contain;display:block" />
      </span>`:`
    <span class="gollum-av gollum-tooth${s}"${i} style="--av-glow:#b59258;display:inline-flex;align-items:center;justify-content:center;width:${t}px;height:${t}px;border-radius:6px;border:2px solid #8f7245;background:radial-gradient(circle at 50% 38%, #4d3221, #17100c);overflow:hidden;box-shadow:0 2px 8px rgba(0,0,0,.5);flex:0 0 auto">
      <img src="${V(F.gollumToothPng)}" alt="二咕噜·金牙" draggable="false" style="width:100%;height:100%;object-fit:contain;display:block" />
    </span>`}function pn(e){const t={g_cart:'<rect x="6" y="13" width="20" height="10" rx="2" fill="#7d562d" stroke="#120d08" stroke-width="2"/><line x1="26" y1="15" x2="32" y2="10" stroke="#120d08" stroke-width="2.5"/><circle cx="12" cy="26" r="4.5" fill="#4f483e" stroke="#120d08" stroke-width="2"/><circle cx="24" cy="26" r="4.5" fill="#4f483e" stroke="#120d08" stroke-width="2"/>',g_sack:'<ellipse cx="18" cy="22" rx="11" ry="10" fill="#8c6838" stroke="#120d08" stroke-width="2.2"/><path d="M13 12 L10 6 L18 9 L26 6 L23 12 Z" fill="#a67c46" stroke="#120d08" stroke-width="2"/><line x1="12" y1="13" x2="24" y2="13" stroke="#d4ad36" stroke-width="2.4"/>',g_lockpick:'<path d="M9 28 L22 10 L27 12 L25 16" fill="none" stroke="#c8c2b6" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/><path d="M15 29 L26 17 L30 20" fill="none" stroke="#d4ad36" stroke-width="2.4" stroke-linecap="round"/>',g_pen:'<path d="M7 29 L11 21 L25 7 L29 11 L15 25 Z" fill="#3a332c" stroke="#120d08" stroke-width="2" stroke-linejoin="round"/><path d="M23 9 L27 13" stroke="#d4ad36" stroke-width="2"/><path d="M7 29 L12 27" stroke="#f0cf6b" stroke-width="2"/>',g_oil:'<path d="M13 14 L23 14 L26 28 L10 28 Z" fill="#b8842a" stroke="#120d08" stroke-width="2.2"/><rect x="15" y="8" width="6" height="6" fill="#6b4b28" stroke="#120d08" stroke-width="1.8"/><path d="M23 18 Q30 16 28 24" fill="none" stroke="#120d08" stroke-width="2.2"/>',g_horn:'<path d="M7 20 L25 9 L28 27 L7 23 Z" fill="#b83228" stroke="#120d08" stroke-width="2.2" stroke-linejoin="round"/><rect x="8" y="22" width="4" height="8" rx="1" fill="#47301d" stroke="#120d08" stroke-width="1.8"/><ellipse cx="26.5" cy="18" rx="2.8" ry="8.5" fill="#e8c758" stroke="#120d08" stroke-width="1.8"/>',g_smoke:'<circle cx="18" cy="21" r="9.5" fill="#3a3632" stroke="#120d08" stroke-width="2.2"/><path d="M18 11 Q21 5 26 7" fill="none" stroke="#c9a227" stroke-width="2.2"/><circle cx="27" cy="7" r="2.2" fill="#e8523e"/>',g_goldteeth:'<path d="M7 18 Q18 30 29 18 Q18 12 7 18 Z" fill="#4a1915" stroke="#120d08" stroke-width="2.2"/><rect x="11" y="16" width="4.5" height="6" fill="#f5d76e" stroke="#120d08" stroke-width="1.3"/><rect x="16" y="16" width="4.5" height="6.5" fill="#f5d76e" stroke="#120d08" stroke-width="1.3"/><rect x="21" y="16" width="4.5" height="6" fill="#f5d76e" stroke="#120d08" stroke-width="1.3"/>',g_coat:'<path d="M12 7 L24 7 L30 30 L21 30 L18 22 L15 30 L6 30 Z" fill="#4a3a2c" stroke="#120d08" stroke-width="2.2" stroke-linejoin="round"/><path d="M12 7 L18 15 L24 7" fill="#705841" stroke="#120d08" stroke-width="1.8"/>'};return`<svg viewBox="0 0 36 36" width="30" height="30" aria-hidden="true">${t[e]??t.g_sack}</svg>`}function Wt(e){return`<svg viewBox="0 0 20 20" width="14" height="14" style="vertical-align:-2px;margin-right:2px" aria-hidden="true">${{wax:'<circle cx="10" cy="10" r="8" fill="#d9a738" stroke="#120d08" stroke-width="1.6"/><path d="M10 5 Q14 10 10 15 Q6 10 10 5 Z" fill="#fff1c2" stroke="#120d08" stroke-width="1.2"/>',rust_poison:'<circle cx="10" cy="10" r="8" fill="#4a7038" stroke="#120d08" stroke-width="1.6"/><circle cx="8" cy="9" r="1.6" fill="#d5f29b"/><circle cx="12" cy="12" r="1.8" fill="#d5f29b"/>',bell:'<circle cx="10" cy="10" r="8" fill="#b84232" stroke="#120d08" stroke-width="1.6"/><path d="M10 5 C7.5 5.5 6.5 8 6.5 12 L13.5 12 C13.5 8 12.5 5.5 10 5 Z" fill="#f5d76e" stroke="#120d08" stroke-width="1.2"/>',glue:'<circle cx="10" cy="10" r="8" fill="#5e3a73" stroke="#120d08" stroke-width="1.6"/><path d="M6 12 Q10 5 14 12 Q10 15 6 12 Z" fill="#cfa8f0" stroke="#120d08" stroke-width="1.2"/>'}[e]}</svg>`}function Vt(e=18){return`<svg viewBox="0 0 24 24" width="${e}" height="${e}" style="vertical-align:-3px" aria-hidden="true">
    <circle cx="12" cy="12" r="10" fill="#d4ad36" stroke="#120d08" stroke-width="2"/>
    <circle cx="12" cy="12" r="6.8" fill="#7a241b" stroke="#120d08" stroke-width="1.4" stroke-dasharray="3 2"/>
    <text x="12" y="15.5" font-size="9.5" font-weight="900" fill="#fff2cf" text-anchor="middle" font-family="serif">押</text>
  </svg>`}function fn(e){const s={classic:{fill:"#7d4d1b",rim:"#f0cf6b",icon:'<line x1="16" y1="8" x2="16" y2="23" stroke="#fff0c4" stroke-width="2"/><line x1="8" y1="12" x2="24" y2="12" stroke="#fff0c4" stroke-width="2"/><path d="M7 18 Q10 21 13 18 Z M19 16 Q22 19 25 16 Z" fill="#f5d76e"/>'},fake_lord:{fill:"#8a1c16",rim:"#f2b8a8",icon:'<path d="M8 21 L9 12 L13 16 L16 10 L19 16 L23 12 L24 21 Z" fill="#f5d76e" stroke="#240806" stroke-width="1.3"/><line x1="10" y1="23" x2="22" y2="23" stroke="#fff0c4" stroke-width="2"/>'},bookie:{fill:"#8c6914",rim:"#fff0bd",icon:'<rect x="9" y="9" width="14" height="14" rx="2.5" transform="rotate(-10 16 16)" fill="#f5e6c4" stroke="#1a0f06" stroke-width="1.6"/><circle cx="13" cy="13" r="1.6" fill="#8f1e16"/><circle cx="19" cy="19" r="1.6" fill="#8f1e16"/><circle cx="16" cy="16" r="1.6" fill="#1a0f06"/>'},blade_smith:{fill:"#4a1d3d",rim:"#e3b2d9",icon:'<path d="M22 8 L14 19 L11 16 L19 7 Z" fill="#e8e2d5" stroke="#14090e" stroke-width="1.3"/><line x1="10" y1="15" x2="16" y2="21" stroke="#f0cf6b" stroke-width="2.2"/><path d="M10 21 Q8 24 10 25 Q12 24 10 21 Z" fill="#d9382e"/>'}}[e];return`<svg class="style-wax-svg" viewBox="0 0 32 32" width="30" height="30" aria-hidden="true">
    <path d="M16 2 C21 1.5 27 4 29 9.5 C31.5 14 30 21 26.5 25.5 C22.5 30 15 31 10 28.5 C4.5 26.5 1.5 20.5 2.5 14.5 C3.5 8 8.5 2.5 16 2 Z" fill="${s.fill}" stroke="#120a05" stroke-width="2"/>
    <circle cx="16" cy="16" r="10.5" fill="none" stroke="${s.rim}" stroke-width="1" stroke-dasharray="2.5 2" opacity="0.75"/>
    ${s.icon}
  </svg>`}function mn(){return`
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
  `}function bn(e,t=!1){return t?`<svg class="slot-ghost-svg" viewBox="0 0 36 36" aria-hidden="true">
      <line x1="7" y1="7" x2="29" y2="29" stroke="#a63228" stroke-width="2.6" stroke-linecap="round"/>
      <line x1="29" y1="7" x2="7" y2="29" stroke="#a63228" stroke-width="2.6" stroke-linecap="round"/>
    </svg>`:`<svg class="slot-ghost-svg" viewBox="0 0 36 36" aria-hidden="true">${{weapon:'<path d="M26 7 L29 10 L16 23 L19 26 L17 28 L13 24 L9 28 L7 26 L11 22 L7 18 L9 16 L12 19 Z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/>',armor:'<path d="M18 6 L28 10 L27 21 C26 26 22 29 18 31 C14 29 10 26 9 21 L8 10 Z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><line x1="18" y1="9" x2="18" y2="28" stroke="currentColor" stroke-width="1.1" opacity="0.6"/>',item:'<path d="M15 7 H21 V12 L26 22 C27 25 25 29 21 29 H15 C11 29 9 25 10 22 L15 12 Z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><line x1="13" y1="7" x2="23" y2="7" stroke="currentColor" stroke-width="1.8"/>',any:'<polygon points="18,6 21,15 30,18 21,21 18,30 15,21 6,18 15,15" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><circle cx="18" cy="18" r="2.2" fill="currentColor" opacity="0.55"/>'}[e]}</svg>`}function Ns(e,t=64){const i={roland:{bg:"#2b2416",edge:"#d4ab46",svg:`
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
      `}}[e],o=t>=30?" zoomable-art":"",n=t>=30?` data-zoom-portrait="story:${e}"`:"";return`
    <span class="story-npc-wrap${o}"${n} style="--av-glow:${i.edge};display:inline-flex;width:${t}px;height:${t}px;border-radius:6px;border:2px solid ${i.edge};background:${i.bg};box-shadow:0 3px 10px rgba(0,0,0,.45);overflow:hidden;flex:0 0 auto">
      <svg width="${t}" height="${t}" viewBox="0 0 64 64" class="story-npc-svg" style="display:block;width:100%;height:100%" aria-hidden="true">
        ${i.svg}
      </svg>
    </span>`}function qt(e=18){return`
    <svg width="${e}" height="${e}" viewBox="0 0 24 24" style="vertical-align:-3px;flex:0 0 auto" aria-hidden="true">
      <path d="M12 2 L15 4 L19 4 L20 8 L22 12 L20 16 L19 20 L15 20 L12 22 L9 20 L5 20 L4 16 L2 12 L4 8 L5 4 L9 4 Z" fill="#9e2a22" stroke="#f0c869" stroke-width="1.3"/>
      <circle cx="12" cy="12" r="5.5" fill="#7a1c15" stroke="#f0c869" stroke-width="1"/>
      <text x="12" y="15" font-size="8.5" font-weight="900" fill="#fce8b2" text-anchor="middle" font-family="serif">定</text>
    </svg>`}function js(e=56){const t=e>=30?" zoomable-art":"",s=e>=30?' data-zoom-portrait="gollum:tongue"':"";return`
    <span class="ghost-av${t}"${s} style="--av-glow:#59c98f;display:inline-flex;align-items:center;justify-content:center;width:${e}px;height:${e}px;border-radius:6px;border:2px solid #59c98f;background:radial-gradient(circle at 50% 38%, #19382c, #0b1612);overflow:hidden;box-shadow:0 3px 12px rgba(0,0,0,.55);flex:0 0 auto">
      <img src="${V(F.gollumTonguePng)}" alt="老三·鬼舌" draggable="false" style="width:100%;height:100%;object-fit:contain;display:block" />
    </span>`}function vn(){return`
    <div class="comic-triptych uw">
      ${[{src:V(F.comicUw1),title:"① 每晚钻塔底",sub:"偷运碎铁喂暗洞",cap:"灰爪和金牙每晚背着死人剩饭、碎铁皮和破靴子偷摸往锁妖塔底钻，原来根本不只是为了拾尸体……",color:"#f0cf7b"},{src:V(F.comicUw2),title:"② 塔底养大老三",sub:"和石像鬼双头犬称兄道弟",cap:"在塔底暗洞角落偷偷养大的第三只小咕噜「鬼舌」，早已跟石像鬼、双头犬全混成了哥们！",color:"#8effbe"},{src:V(F.comicUw3),title:"③ 人鬼两头通吃",sub:"递来红印怪物密单！",cap:"白天挣猎人的钱，夜里挣怪物的钱——老三每天从塔底暗门钻出来，递上热乎乎的红印怪物密单！",color:"#f5a298"}].map(t=>`
          <div class="comic-panel zoomable-art" data-zoom-img="${t.src}" data-zoom-title="二周目暗线 · ${t.title}" data-zoom-cap="${t.cap}">
            <div class="comic-panel-frame">
              <img src="${t.src}" alt="${t.title}" draggable="false" />
            </div>
            <div class="comic-panel-cap"><b style="color:${t.color}">${t.title}</b><span>${t.sub}</span></div>
          </div>`).join("")}
    </div>`}function Us(e=56){const t=e>=30?" zoomable-art":"",s=e>=30?' data-zoom-portrait="npc:vera"':"";return`
    <span class="vera-av${t}"${s} style="--av-glow:#d95b6a;display:inline-flex;align-items:center;justify-content:center;width:${e}px;height:${e}px;border-radius:6px;border:2px solid #d95b6a;background:radial-gradient(circle at 50% 35%, #4f1826, #14070b);overflow:hidden;box-shadow:0 3px 12px rgba(0,0,0,.58);flex:0 0 auto">
      <img src="${V(F.npcVeraPng)}" alt="头牌·绯红·薇拉" draggable="false" style="width:100%;height:100%;object-fit:contain;display:block" />
    </span>`}function gn(){return`
    <div class="comic-triptych vera">
      ${[{src:V(F.comicVera1),title:"① 香帕敲后门",sub:"红灯马车夜访黑店",cap:"午夜雨巷，一辆挂着暗红提灯的奢华马车停在黑店后门，一只戴黑蕾丝手套的纤手留下系着红丝带的火漆信。",color:"#f5a2ad"},{src:V(F.comicVera2),title:"② 枕边风猎人心",sub:"权贵猎人全在她掌心",cap:"绯红阁红幕暖灯下，头牌薇拉慢摇黑蕾丝扇——白天装阔的骑士与大腹便便的税吏，醉后全在她酒桌上吐真话。",color:"#ffd29d"},{src:V(F.comicVera3),title:"③ 邀函＋权贵黑料",sub:"破除难客 · 反杀强权！",cap:"油灯映照橡木柜台：一封玫瑰火漆【绯红邀请函】破除四大性格痛点，一卷红丝带【权贵黑料】反杀强权与高租！",color:"#f0cf7b"}].map(t=>`
          <div class="comic-panel zoomable-art" data-zoom-img="${t.src}" data-zoom-title="三周目暗线 · ${t.title}" data-zoom-cap="${t.cap}">
            <div class="comic-panel-frame">
              <img src="${t.src}" alt="${t.title}" draggable="false" />
            </div>
            <div class="comic-panel-cap"><b style="color:${t.color}">${t.title}</b><span>${t.sub}</span></div>
          </div>`).join("")}
    </div>`}const Hs={crimson_sovereign:{id:"crimson_sovereign",badge:"三周目隐藏终局",accent:"#e8788a",bgFrom:"#581224",bgTo:"#120408",sceneTitle:"绯红之夜 · 霓虹雅座",sceneDesc:"宽檐丝绒帽的剪影在暖红提灯下唇角微扬，将一封尚带余温的玫瑰火漆真邀函推至你面前。",svgInner:`
      <rect width="480" height="300" fill="url(#g)" />
      <circle cx="240" cy="116" r="88" fill="#8c1e38" opacity="0.32" />
      <path d="M90 290 C110 210 155 186 240 186 C325 186 370 210 390 290 Z" fill="#1b070d" stroke="#100407" stroke-width="4"/>
      <ellipse cx="240" cy="126" rx="112" ry="26" fill="#2a0914" stroke="#e8a46c" stroke-width="3"/>
      <path d="M168 122 C178 66 302 66 312 122 Z" fill="#3a0d1c" stroke="#100407" stroke-width="3.5"/>
      <path d="M294 94 C338 56 382 64 364 100 C338 110 314 110 294 112 Z" fill="#c93b56" stroke="#100407" stroke-width="3"/>
      <path d="M214 162 Q240 174 266 162" fill="none" stroke="#e64e66" stroke-width="4" stroke-linecap="round"/>
      <rect x="172" y="214" width="136" height="68" rx="4" fill="#f2dfc1" stroke="#5c2a18" stroke-width="3.5"/>
      <path d="M174 216 L240 256 L306 216" fill="none" stroke="#8a4b2a" stroke-width="2.5"/>
      <circle cx="240" cy="252" r="14" fill="#b8243a" stroke="#f0c869" stroke-width="2.5"/>
    `},mastermind:{id:"mastermind",badge:"隐藏真结局",accent:"#e6bd5c",bgFrom:"#3d2a12",bgTo:"#0f0a06",sceneTitle:"四页密约 · 绞肉机大股东",sceneDesc:"四张泛黄商会密约在桌面严丝合缝拼成完整地契，你在锁妖塔黑影上轻轻拨动黄金算盘。",svgInner:`
      <rect width="480" height="300" fill="url(#g)" />
      <polygon points="240,18 286,210 194,210" fill="#18120c" stroke="#c99c3c" stroke-width="2.5" opacity="0.72"/>
      <rect x="82" y="138" width="144" height="62" rx="3" fill="#e6cfa4" stroke="#22160c" stroke-width="3.5"/>
      <rect x="254" y="138" width="144" height="62" rx="3" fill="#dec492" stroke="#22160c" stroke-width="3.5"/>
      <rect x="82" y="210" width="144" height="62" rx="3" fill="#d9bc86" stroke="#22160c" stroke-width="3.5"/>
      <rect x="254" y="210" width="144" height="62" rx="3" fill="#e8d2a8" stroke="#22160c" stroke-width="3.5"/>
      <circle cx="240" cy="205" r="28" fill="#a82822" stroke="#f5d16c" stroke-width="3.5"/>
      <path d="M226 205 L240 191 L254 205 L240 219 Z" fill="#f5d16c"/>
      <path d="M126 164 H204 M276 164 H358 M116 238 H198 M282 238 H366" stroke="#5c3e1e" stroke-width="3" stroke-dasharray="10 6"/>
    `},champion:{id:"champion",badge:"白道巅峰结局",accent:"#7cd8a5",bgFrom:"#1b3a2e",bgTo:"#0b1411",sceneTitle:"残塔之巅 · 唯一生还者",sceneDesc:"崩裂的十层塔顶晨光破云，满身伤痕的胜者拄着你卖出的兵器回望塔下街，竟活着走穿深渊。",svgInner:`
      <rect width="480" height="300" fill="url(#g)" />
      <circle cx="240" cy="96" r="76" fill="#d4b464" opacity="0.24"/>
      <path d="M40 296 L150 184 L240 202 L330 176 L440 296 Z" fill="#18221e" stroke="#0b100e" stroke-width="4"/>
      <path d="M214 202 C214 148 228 126 242 126 C256 126 268 150 268 202 Z" fill="#2b3d35" stroke="#0c110f" stroke-width="3.5"/>
      <path d="M218 134 C202 152 178 156 154 176 C182 184 206 176 220 166 Z" fill="#8f2c26" stroke="#0c110f" stroke-width="3"/>
      <line x1="278" y1="86" x2="278" y2="218" stroke="#f0d98c" stroke-width="6" stroke-linecap="round"/>
      <line x1="262" y1="126" x2="294" y2="126" stroke="#c99a3a" stroke-width="5" stroke-linecap="round"/>
    `},godfather:{id:"godfather",badge:"黑道极恶结局",accent:"#d9534f",bgFrom:"#451212",bgTo:"#110707",sceneTitle:"凶器满墙 · 暗街教父",sceneDesc:"满壁寒光凛凛的嗜血凶器下，连不可一世的收租官霍克进门都得先躬身递上一根雪茄。",svgInner:`
      <rect width="480" height="300" fill="url(#g)" />
      <rect x="34" y="28" width="412" height="176" rx="6" fill="#23120e" stroke="#8a382c" stroke-width="3.5"/>
      <line x1="94" y1="54" x2="154" y2="178" stroke="#d9c6a8" stroke-width="7" stroke-linecap="round"/>
      <line x1="154" y1="54" x2="94" y2="178" stroke="#c93b35" stroke-width="6" stroke-linecap="round"/>
      <path d="M222 52 L258 52 L254 114 L226 114 Z" fill="#8a8c92" stroke="#120908" stroke-width="3"/>
      <line x1="240" y1="114" x2="240" y2="184" stroke="#6e4724" stroke-width="8"/>
      <path d="M326 62 C368 74 374 128 336 144 L348 182" fill="none" stroke="#e2b44b" stroke-width="7" stroke-linecap="round"/>
      <ellipse cx="240" cy="248" rx="152" ry="30" fill="#160a08" stroke="#c9922c" stroke-width="3"/>
      <circle cx="196" cy="246" r="14" fill="#e6bd4e" stroke="#160a08" stroke-width="2.5"/>
      <circle cx="240" cy="240" r="17" fill="#f2cf6b" stroke="#160a08" stroke-width="2.5"/>
      <circle cx="284" cy="248" r="13" fill="#d4a438" stroke="#160a08" stroke-width="2.5"/>
    `},abyss:{id:"abyss",badge:"智谋典藏结局",accent:"#6fb3e0",bgFrom:"#172d40",bgTo:"#091018",sceneTitle:"百怪密册 · 深渊全图",sceneDesc:"油灯下铺满十层怪物的剖面手绘与死穴红批，你甚至比造塔者更懂每一只怪物的脾气。",svgInner:`
      <rect width="480" height="300" fill="url(#g)" />
      <rect x="64" y="48" width="352" height="206" rx="8" fill="#e6d3ad" stroke="#241a10" stroke-width="4"/>
      <line x1="240" y1="48" x2="240" y2="254" stroke="#7d5c34" stroke-width="3.5"/>
      <circle cx="152" cy="134" r="44" fill="none" stroke="#2b455e" stroke-width="3.5" stroke-dasharray="6 4"/>
      <polygon points="152,102 178,154 126,154" fill="#32506b" opacity="0.72"/>
      <line x1="274" y1="88" x2="386" y2="88" stroke="#4a3723" stroke-width="4"/>
      <line x1="274" y1="116" x2="374" y2="116" stroke="#4a3723" stroke-width="3"/>
      <line x1="274" y1="144" x2="390" y2="144" stroke="#a82822" stroke-width="3.5"/>
      <line x1="274" y1="172" x2="362" y2="172" stroke="#4a3723" stroke-width="3"/>
      <circle cx="352" cy="212" r="18" fill="none" stroke="#a82822" stroke-width="3"/>
    `},estate:{id:"estate",badge:"基建大亨结局",accent:"#e0a952",bgFrom:"#3d2814",bgTo:"#120c07",sceneTitle:"三层商行 · 黑店招牌",sceneDesc:"当年破旧的小当铺早已扩成塔下最气派的三层商行，悬赏猎人天没亮就在门口排成长队。",svgInner:`
      <rect width="480" height="300" fill="url(#g)" />
      <polygon points="96,112 240,36 384,112" fill="#5c2c1c" stroke="#140c08" stroke-width="4"/>
      <rect x="118" y="112" width="244" height="162" fill="#3a2819" stroke="#140c08" stroke-width="4"/>
      <rect x="148" y="134" width="44" height="44" fill="#f2c45a" stroke="#140c08" stroke-width="3"/>
      <rect x="288" y="134" width="44" height="44" fill="#f2c45a" stroke="#140c08" stroke-width="3"/>
      <rect x="208" y="192" width="64" height="82" rx="4" fill="#6b4423" stroke="#e6bd5c" stroke-width="3"/>
      <rect x="176" y="82" width="128" height="34" rx="3" fill="#1c120b" stroke="#e6bd5c" stroke-width="3"/>
    `},buyout:{id:"buyout",badge:"富豪退休结局",accent:"#f0ce6e",bgFrom:"#3b3015",bgTo:"#120f08",sceneTitle:"金箱满车 · 金盆洗手",sceneDesc:"马车压得木轮吱呀作响，满箱金币随你驶离塔下街，身后那块旧招牌在风里悠悠晃荡。",svgInner:`
      <rect width="480" height="300" fill="url(#g)" />
      <rect x="116" y="106" width="224" height="110" rx="10" fill="#5e3b1c" stroke="#140c07" stroke-width="4"/>
      <path d="M126 112 Q228 66 330 112" fill="#825326" stroke="#140c07" stroke-width="4"/>
      <circle cx="170" cy="226" r="34" fill="#2e1e11" stroke="#d4a644" stroke-width="5"/>
      <circle cx="294" cy="226" r="34" fill="#2e1e11" stroke="#d4a644" stroke-width="5"/>
      <circle cx="228" cy="148" r="24" fill="#f2cf6b" stroke="#140c07" stroke-width="3"/>
      <circle cx="256" cy="160" r="18" fill="#d4a438" stroke="#140c07" stroke-width="3"/>
      <circle cx="196" cy="162" r="18" fill="#e6bd4e" stroke="#140c07" stroke-width="3"/>
    `},plain:{id:"plain",badge:"平庸生存结局",accent:"#b5a284",bgFrom:"#2d261e",bgTo:"#120f0c",sceneTitle:"薄雾半门 · 细水长流",sceneDesc:"黄昏微雨里你掩上半扇橡木门，油灯尚暖，不远处的锁妖高塔仍旧在云雾里静静矗立。",svgInner:`
      <rect width="480" height="300" fill="url(#g)" />
      <polygon points="354,40 388,216 320,216" fill="#1b1815" stroke="#6e6050" stroke-width="2"/>
      <rect x="92" y="76" width="164" height="198" fill="#3a2c1e" stroke="#140e09" stroke-width="4"/>
      <line x1="174" y1="76" x2="174" y2="274" stroke="#140e09" stroke-width="4"/>
      <circle cx="134" cy="162" r="22" fill="#e8b85a" opacity="0.72"/>
      <circle cx="134" cy="162" r="10" fill="#fff2c2"/>
    `},bust:{id:"bust",badge:"破产悲剧结局",accent:"#9c7d78",bgFrom:"#2c1c1a",bgTo:"#0e0909",sceneTitle:"铁锁封条 · 黯然收场",sceneDesc:"交不出房租的那天清晨，冰冷的铁锁与猩红工会封条交叉贴上橡木门，只剩小咕噜蹲着发呆。",svgInner:`
      <rect width="480" height="300" fill="url(#g)" />
      <rect x="116" y="42" width="248" height="226" fill="#332318" stroke="#120b08" stroke-width="4"/>
      <path d="M96 92 L384 218" stroke="#e8d6b4" stroke-width="26"/>
      <path d="M96 92 L384 218" stroke="#a62822" stroke-width="4" stroke-dasharray="14 8"/>
      <path d="M384 92 L96 218" stroke="#e8d6b4" stroke-width="26"/>
      <path d="M384 92 L96 218" stroke="#a62822" stroke-width="4" stroke-dasharray="14 8"/>
      <rect x="206" y="138" width="68" height="58" rx="8" fill="#4f545c" stroke="#120b08" stroke-width="4"/>
      <path d="M220 138 V116 C220 96 260 96 260 116 V138" fill="none" stroke="#6c727c" stroke-width="8"/>
    `}};function qo(e){const t=Hs[e];if(t.artKey)return V(F[t.artKey]);const s=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 300"><defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="${t.bgFrom}"/><stop offset="100%" stop-color="${t.bgTo}"/></linearGradient></defs>${t.svgInner}<rect x="6" y="6" width="468" height="288" rx="4" fill="none" stroke="${t.accent}" stroke-width="3" opacity="0.65"/></svg>`;return`data:image/svg+xml;charset=utf-8,${encodeURIComponent(s)}`}function kn(e,t,s){if(e==="crimson_sovereign")return Oo();const i=Hs[e],o=qo(e);return`
    <div class="ending-cg-frame" style="border-color:${i.accent}">
      <div class="ending-cg-visual zoomable-art" data-zoom-img="${o}" data-zoom-title="${i.badge} · ${t}" data-zoom-cap="${i.sceneDesc}">
        <img src="${o}" alt="${t}" draggable="false" />
      </div>
      <div class="ending-cg-foot">
        <b style="color:${i.accent}">✦ ${i.sceneTitle}</b>
        <span>${s}</span>
      </div>
    </div>`}function Oo(){const e=V(F.npcVeraPng);return`
    <div style="border-radius:7px;border:2px solid #e6a96c;background:radial-gradient(circle at 50% 35%, #5c1326 0%, #240710 65%, #120408 100%);overflow:hidden;box-shadow:0 8px 26px rgba(155,24,58,.52);margin:8px 0">
      <div class="zoomable-art" data-zoom-img="${e}" data-zoom-title="绯红之夜 · 头牌「绯红·薇拉」" data-zoom-cap="“今夜，请早点打烊，与我一起，共赴霓虹色的温柔乡吧，我亲爱的老板~”" style="display:flex;align-items:center;justify-content:center;gap:14px;padding:12px 14px 8px">
        <img src="${e}" alt="绯红·薇拉亲启" draggable="false" style="width:128px;height:128px;object-fit:contain;filter:drop-shadow(0 6px 14px rgba(0,0,0,.78));flex:0 0 auto" />
        <div style="flex:1;min-width:0;text-align:left">
          <div style="font-size:10.5px;letter-spacing:1.5px;color:#f2b483;font-weight:800;margin-bottom:4px">✦ 绯 红 之 夜 · 无 冕 之 王 ✦</div>
          <div style="font-family:'Songti SC',serif;font-size:14px;font-weight:900;color:#ffe4be;line-height:1.45;margin-bottom:6px">锁妖塔内塔外尽入掌中，<br>今夜红灯雅座只留给你。</div>
          <div style="font-size:10.5px;color:#e3b8c2;line-height:1.45">宽檐丝绒帽檐下那道始终未曾露面的剪影唇角微扬，将一封尚带余温的玫瑰火漆真邀请函推至你面前……</div>
        </div>
      </div>
      <div style="background:linear-gradient(90deg,#2c0813,#4d1022,#2c0813);border-top:1px solid #c94c6b;padding:6px 10px;text-align:center;font-size:11px;color:#ffe0bd;font-style:italic">
        “今夜，请早点打烊，与我一起，共赴霓虹色的温柔乡吧，我亲爱的老板~”
      </div>
    </div>`}function yn(e){if(e.startsWith("guest:")){const[,t,s]=e.split(":"),i=t,o=s,n=qe[i],l=oe[o];return!n||!l?null:{kind:"portrait",title:`${i} · ${o}`,cap:`${n.baseSummary} ｜ 【${o}】${l.temperLine}`,edgeColor:l.edgeHex,bgStyle:`radial-gradient(circle at 50% 36%, ${l.bgHex} 0%, #1d150e 72%, #0e0a06 100%)`,innerHtml:`
        ${Os(i,o,"lb-portrait-main")}
        <div class="lb-portrait-prop" style="border-color:${l.edgeHex}">
          ${qs(o,"lb-portrait-prop-el")}
        </div>
        <div class="lb-portrait-tag" style="border-color:${l.edgeHex};background:${l.bgHex}">${i} · ${o}</div>`}}if(e==="gollum:paw")return{kind:"portrait",title:"大咕噜 · 灰爪",cap:"粗壮驼背、肩扛补丁拖尸麻袋与锈铁铲的忠实苦力——天黑准点钻塔扒装备，从不问价钱。",edgeColor:"#a68852",bgStyle:"radial-gradient(circle at 50% 38%, #3c4236 0%, #1d1a14 70%, #0e0c09 100%)",innerHtml:`<img class="lb-portrait-main" src="${V(F.gollumPawPng)}" alt="大咕噜·灰爪" draggable="false" />`};if(e==="gollum:tooth")return{kind:"portrait",title:"二咕噜 · 金牙",cap:"歪戴插红羽侦察帽、咧嘴露贼亮大金门牙的机灵鬼——专干蹲点放风、偷抄情报与点冷烟。",edgeColor:"#a68852",bgStyle:"radial-gradient(circle at 50% 36%, #523420 0%, #20140d 70%, #0f0a07 100%)",innerHtml:`<img class="lb-portrait-main" src="${V(F.gollumToothPng)}" alt="二咕噜·金牙" draggable="false" />`};if(e==="gollum:tongue")return{kind:"portrait",title:"老三 · 鬼舌",cap:"被灰爪和金牙在锁妖塔底暗洞偷偷养大的第三只小咕噜——如今与满塔怪物称兄道弟，替掌柜人鬼两头通吃。",edgeColor:"#59c98f",bgStyle:"radial-gradient(circle at 50% 38%, #1d4233 0%, #0f211a 72%, #08120e 100%)",innerHtml:`<img class="lb-portrait-main" src="${V(F.gollumTonguePng)}" alt="老三·鬼舌" draggable="false" />`};if(e==="npc:vera")return{kind:"portrait",title:"红灯沙龙头牌 · 绯红·薇拉",cap:"宽檐丝绒羽帽永远压低遮眼，只露一抹绯红微唇。塔下男人们白天在柜台装阔，夜里全在她酒桌上吐真话。",edgeColor:"#e68c9a",bgStyle:"radial-gradient(circle at 50% 34%, #5c1629 0%, #240810 70%, #100307 100%)",innerHtml:`<img class="lb-portrait-main" src="${V(F.npcVeraPng)}" alt="头牌·绯红·薇拉" draggable="false" />`};if(e.startsWith("story:")){const t=e.slice(6),i={roland:{title:"菜鸟圣骑士 · 小罗兰",cap:"戴着略显肥大的歪斜圣殿铁盔，怀揣热血与轻信，总把黑店当成塔下最仁慈的补给站。",edge:"#d4ab46",bg:"radial-gradient(circle at 50% 36%, #3c301c 0%, #1b150d 72%, #0e0b07 100%)"},smith:{title:"街对面 · 王铁匠",cap:"浓密大胡子配厚皮围裙，成天举着冒火星的锻锤在街对面骂黑店卖破烂——暗地里手艺却硬得很。",edge:"#d46a34",bg:"radial-gradient(circle at 50% 36%, #452318 0%, #1c100b 72%, #0e0806 100%)"},landlord:{title:"铁面收租官 · 霍克",cap:"压低宽檐商会黑官帽，指节戴满冷冰冰的铁戒，每逢五日必准时来敲橡木柜台催收房租。",edge:"#6f96ba",bg:"radial-gradient(circle at 50% 36%, #1f3042 0%, #101821 72%, #080c11 100%)"}}[t];if(!i)return null;const o=Ns(t,280).replace(/data-zoom-portrait="[^"]*"/g,"").replace(/zoomable-art/g,"");return{kind:"portrait",title:i.title,cap:i.cap,edgeColor:i.edge,bgStyle:i.bg,innerHtml:`<div class="lb-portrait-svg-box">${o}</div>`}}return null}function co(e){const t=e==="prev"?' transform="translate(64 0) scale(-1 1)"':"",s=e==="prev"?"lbBrassPrev":"lbBrassNext";return`
    <svg class="lb-arrow-svg" viewBox="0 0 64 76" aria-hidden="true">
      <defs>
        <linearGradient id="${s}" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#f7df96"/>
          <stop offset="48%" stop-color="#cfa043"/>
          <stop offset="100%" stop-color="#875c1d"/>
        </linearGradient>
      </defs>
      <g${t}>
        <!-- 外层粗黑木刻墨线阴影轮廓（厚实饱满矛头盾章） -->
        <path d="M8 20 L25 20 L25 8 L58 38 L25 68 L25 56 L8 56 L15 38 Z"
              fill="#120b06" stroke="#080503" stroke-width="5" stroke-linejoin="round"/>
        <!-- 饱满厚重锻造黄铜箭身（单一平滑暖金渐变，绝无生硬黑白切割） -->
        <path d="M12 24 L28 24 L28 14 L53 38 L28 62 L28 52 L12 52 L19 38 Z"
              fill="url(#${s})" stroke="#1d1208" stroke-width="2.6" stroke-linejoin="round"/>
        <!-- 细微木刻内缘勾线与圆铆钉 -->
        <path d="M17 28 L31 28 L31 21 L47 38 L31 55 L31 48 L17 48 L22 38 Z"
              fill="none" stroke="#fff0be" stroke-width="1.4" stroke-linejoin="round" opacity="0.52"/>
        <circle cx="29" cy="38" r="3.4" fill="#fbe4a0" stroke="#241509" stroke-width="1.6"/>
        <path d="M35 32 L38 35 M35 44 L38 41" stroke="#3b240e" stroke-width="1.5" stroke-linecap="round" opacity="0.55"/>
      </g>
    </svg>`}function $n(e="vera"){return`
    <svg class="lbp-scroll-bg" viewBox="0 0 420 712" preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <linearGradient id="pWash_${e}" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#f2e1bc"/>
          <stop offset="48%" stop-color="#e4cc9d"/>
          <stop offset="100%" stop-color="#cfb07a"/>
        </linearGradient>
        <linearGradient id="pRoll_${e}" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#c9aa74"/>
          <stop offset="35%" stop-color="#f0dfba"/>
          <stop offset="72%" stop-color="#b69058"/>
          <stop offset="100%" stop-color="#6e4e26"/>
        </linearGradient>
        <radialGradient id="pVig_${e}" cx="50%" cy="50%" r="65%">
          <stop offset="68%" stop-color="#000" stop-opacity="0"/>
          <stop offset="100%" stop-color="#3a210c" stop-opacity="0.32"/>
        </radialGradient>
      </defs>

      <!-- 纸卷展开主体（手撕略微起伏毛边 + 两侧磨损小缺口，拒绝机械直角方框！） -->
      <path d="M 38 64 L 382 64
               C 386 116, 381 170, 384 218 L 376 226 L 385 235
               C 387 324, 381 428, 385 516 L 379 524 L 384 534
               C 385 578, 382 616, 382 648
               L 38 648
               C 36 594, 41 530, 37 466 L 45 458 L 36 448
               C 34 358, 40 264, 36 184 L 42 175 L 36 166
               C 35 124, 39 92, 38 64 Z"
            fill="url(#pWash_${e})" stroke="#140d07" stroke-width="5" stroke-linejoin="round"/>
      <!-- 纸面做旧暗角晕染 -->
      <path d="M 41 68 L 379 68 L 379 644 L 41 644 Z" fill="url(#pVig_${e})"/>

      <!-- 纸边暗黑木刻墨线排线阴影（呼应截图粗墨交叉笔触） -->
      <g stroke="#2a190b" stroke-width="1.8" stroke-linecap="round" opacity="0.52">
        <path d="M44 96 L64 94 M44 108 L58 107 M44 120 L66 118 M44 134 L56 133"/>
        <path d="M358 140 L377 138 M364 152 L377 151 M356 164 L377 162"/>
        <path d="M44 330 L60 329 M44 342 L55 341 M44 354 L62 353"/>
        <path d="M360 404 L378 403 M366 416 L378 415 M356 428 L378 426"/>
        <path d="M44 568 L66 566 M44 580 L59 579 M44 592 L70 590"/>
        <path d="M352 574 L377 572 M358 586 L377 585 M348 598 L377 596"/>
      </g>
      <!-- 上下卷筒投射在纸面上的深阴影 -->
      <rect x="41" y="68" width="338" height="24" fill="#3a220c" opacity="0.28"/>
      <rect x="41" y="618" width="338" height="26" fill="#3a220c" opacity="0.26"/>

      <!-- 顶部粗墨卷起羊皮纸筒（带两侧螺旋卷芯） -->
      <path d="M 20 34 C 20 14, 38 10, 56 12 L 364 12 C 386 10, 402 16, 402 36 C 402 58, 386 72, 366 72 L 54 72 C 34 72, 20 56, 20 34 Z"
            fill="url(#pRoll_${e})" stroke="#140d07" stroke-width="5" stroke-linejoin="round"/>
      <!-- 左侧螺旋卷心 -->
      <ellipse cx="32" cy="42" rx="14" ry="24" fill="#8b683b" stroke="#140d07" stroke-width="4"/>
      <path d="M 32 26 C 24 28, 22 44, 30 52 C 36 56, 41 48, 36 38 C 33 34, 29 36, 30 42" fill="none" stroke="#140d07" stroke-width="3" stroke-linecap="round"/>
      <!-- 右侧螺旋卷心 -->
      <ellipse cx="388" cy="42" rx="14" ry="24" fill="#6b4c26" stroke="#140d07" stroke-width="4"/>
      <path d="M 388 26 C 396 28, 398 44, 390 52 C 384 56, 379 48, 384 38" fill="none" stroke="#140d07" stroke-width="3" stroke-linecap="round"/>
      <!-- 顶筒排线 -->
      <g stroke="#241509" stroke-width="2" stroke-linecap="round" opacity="0.58">
        <line x1="78" y1="54" x2="132" y2="54"/>
        <line x1="88" y1="62" x2="164" y2="62"/>
        <line x1="256" y1="54" x2="342" y2="54"/>
        <line x1="278" y1="62" x2="352" y2="62"/>
      </g>

      <!-- 底部粗墨卷起羊皮纸筒（带两侧螺旋卷芯） -->
      <path d="M 20 676 C 20 656, 36 640, 56 640 L 364 640 C 386 640, 402 654, 402 676 C 402 696, 384 702, 364 700 L 56 700 C 36 702, 20 696, 20 676 Z"
            fill="url(#pRoll_${e})" stroke="#140d07" stroke-width="5" stroke-linejoin="round"/>
      <ellipse cx="32" cy="670" rx="14" ry="24" fill="#8b683b" stroke="#140d07" stroke-width="4"/>
      <path d="M 32 654 C 24 656, 22 672, 30 680 C 36 684, 41 676, 36 666" fill="none" stroke="#140d07" stroke-width="3" stroke-linecap="round"/>
      <ellipse cx="388" cy="670" rx="14" ry="24" fill="#6b4c26" stroke="#140d07" stroke-width="4"/>
      <path d="M 388 654 C 396 656, 398 672, 390 680 C 384 684, 379 676, 384 666" fill="none" stroke="#140d07" stroke-width="3" stroke-linecap="round"/>

      <!-- 解开垂落于右下卷轴上的丝带（直接呼应截图红丝带卷轴！） -->
      <path d="M 318 638 C 322 662, 320 684, 314 702 L 342 702 C 348 684, 348 660, 342 638 Z"
            fill="${e==="uw"?"#2c7d55":"#a82834"}" stroke="#140d07" stroke-width="4" stroke-linejoin="round"/>
      <path d="M 328 640 L 326 700" stroke="${e==="uw"?"#56b886":"#d6515e"}" stroke-width="2.5" opacity="0.65"/>
      <path d="M 342 668 C 364 676, 376 688, 386 706 L 366 708 C 358 696, 348 688, 336 682 Z"
            fill="${e==="uw"?"#194a32":"#66141d"}" stroke="#140d07" stroke-width="3.5" stroke-linejoin="round"/>
    </svg>`}function xn(e){return e==="gal_uw"?[{kind:"image",src:V(F.comicUw1),title:"塔底喂养老三 · ① 每晚钻塔底",cap:"灰爪和金牙每晚背着死人剩饭、碎铁皮和破靴子偷摸往锁妖塔底钻，原来根本不只是为了拾尸体……",ratio:"comic"},{kind:"image",src:V(F.comicUw2),title:"塔底喂养老三 · ② 塔底养大老三",cap:"在塔底暗洞角落偷偷养大的第三只小咕噜「鬼舌」，早已跟石像鬼、双头犬全混成了哥们！",ratio:"comic"},{kind:"image",src:V(F.comicUw3),title:"塔底喂养老三 · ③ 人鬼两头通吃",cap:"白天挣猎人的钱，夜里挣怪物的钱——老三每天从塔底暗门钻出来，递上热乎乎的红印怪物密单！",ratio:"comic"},{kind:"parchment",title:"塔底喂养老三 · ④ 暗洞旧事录",seal:"鬼",heading:"老三 · 鬼舌 自白",subtitle:"“原来灰爪和金牙每晚钻塔底，不只是为了拾尸体啊……”",paragraphs:["“老板您可算亲自钻暗洞来看我啦！以前灰爪和金牙每晚背着死人剩饭、碎铁皮和破靴子偷摸往塔底跑，全是在角落里喂我呢！”","“如今我跟锁妖塔里那帮怪物全混成哥们了——石像鬼怕战锤怕得睡不着，双头犬天天打听人类剑士和守卫的死穴，还有傻怪肯为了几串烤肉听咱安排、甚至互相打小报告出卖楼上老兄！”","“打今儿起，白天您在前面挣猎人的钱，夜里我替您挣怪物的钱——人鬼两头通吃，谁活谁死全听您一句准话！”"],signature:"—— 锁妖塔底地下买办 · 鬼舌",theme:"uw",ratio:"comic"}]:e==="gal_vera"?[{kind:"image",src:V(F.comicVera1),title:"香帕敲后门 · ① 香帕敲后门",cap:"午夜雨巷，一辆挂着暗红提灯的奢华马车停在黑店后门，一只戴黑蕾丝手套的纤手留下系着红丝带的火漆信。",ratio:"comic"},{kind:"image",src:V(F.comicVera2),title:"香帕敲后门 · ② 枕边风猎人心",cap:"绯红阁红幕暖灯下，头牌薇拉慢摇黑蕾丝扇——白天装阔的骑士与大腹便便的税吏，醉后全在她酒桌上吐真话。",ratio:"comic"},{kind:"image",src:V(F.comicVera3),title:"香帕敲后门 · ③ 邀函＋权贵黑料",cap:"油灯映照橡木柜台：一封玫瑰火漆【绯红邀请函】破除四大性格痛点，一卷红丝带【权贵黑料】反杀强权与高租！",ratio:"comic"},{kind:"parchment",title:"香帕敲后门 · ④ 暗巷夜访录",seal:"阁",heading:"头牌 · 绯红·薇拉 夜访",subtitle:"“一鬼掌塔底，一花掌人心——三周目的锁妖塔，该换您坐庄了。”",paragraphs:["“掌柜别紧张，我不是来买刀的——塔下的男人们白天在您柜台装阔，晚上都在我酒桌上吐真话。”","“贪婪的为了独酌肯封口借钱买满、自负的为了活着回来听曲甚至破例穿甲、精明的想在雅座前硬撑大款、谨慎的怕被姑娘笑胆小！”","“至于收租官和皇室税吏？您只管把染血凶器、鬼舌奇珍或三连胜名宿亮出来给我长脸——我免费赠您他们的枕边黑料，保您一分钱不花反手拿捏这帮大人物！”"],signature:"—— 街尾绯红沙龙头牌 · 薇拉",theme:"vera",ratio:"comic"}]:e==="gal_crimson"?[{kind:"image",src:V(F.npcVeraPng),title:"绯红之夜 · ① 头牌亲启剪影",cap:"宽檐丝绒帽下那道始终未曾露面的剪影唇角微扬，将一封尚带余温的玫瑰火漆真邀请函推至你面前……",ratio:"square"},{kind:"parchment",title:"绯红之夜 · ② 真 · 绯红邀请函",seal:"真",heading:et.seal,subtitle:et.scentNote,paragraphs:[...et.lines],signature:et.signature,theme:"crimson",ratio:"square"}]:null}const at={G2:98,Gs2:103.83,A2:110,Bb2:116.54,B2:123.47,C3:130.81,Cs3:138.59,D3:146.83,Eb3:155.56,E3:164.81,F3:174.61,Fs3:185,G3:196,Gs3:207.65,A3:220,Bb3:233.08,B3:246.94,C4:261.63,Cs4:277.18,D4:293.66,Eb4:311.13,E4:329.63,F4:349.23,Fs4:369.99,G4:392,Gs4:415.3,A4:440,Bb4:466.16,B4:493.88,C5:523.25,D5:587.33,Eb5:622.25,E5:659.25,F5:698.46,G5:783.99},wn={stepMs:305,drumEvery:3,leadType:"sine",pluckType:"triangle",bass:["A2",null,"E3","A2",null,"E3","F3",null,"C3","E3",null,"B2","D3",null,"A2","A2",null,"E3","B2",null,"E3","A2",null,"E3","F3",null,"C3","G3",null,"D3","A2",null,"E3","D3",null,"A2","F3",null,"D3","E3",null,"Gs3","E3",null,"B2","A2",null,"E3"],pluck:[null,"A3","C4",null,"A3","E4",null,"A3","C4",null,"Gs3","B3",null,"F3","A3",null,"A3","C4",null,"Gs3","B3",null,"A3","C4",null,"A3","C4",null,"B3","D4",null,"C4","E4",null,"A3","D4",null,"A3","F4",null,"B3","E4",null,"Gs3","D4",null,"A3","C4"],lead:["E4",null,"C4","B3","A3",null,"A3",null,"C4","B3",null,null,"D4",null,"F4","E4","C4",null,"B3","C4","B3","A3",null,null,"C5",null,"A4","B4","G4",null,"A4",null,"E4","F4","D4",null,"C4","D4","F4","E4",null,"Gs4","E4","D4","B3","A3",null,null]},Mn={stepMs:295,drumEvery:6,leadType:"triangle",pluckType:"triangle",bass:["D3",null,"A2","C3",null,"G2","D3",null,"A2","G2",null,"D3","Bb2",null,"F3","C3",null,"G2","A2",null,"E3","D3",null,"A2","F3",null,"C3","G3",null,"D3","A2",null,"E3","D3",null,"A2","Bb2",null,"F3","A2",null,"E3","A2",null,"Cs3","D3",null,"A2"],pluck:[null,"F3","A3",null,"E3","G3",null,"F3","A3",null,"D3","B3",null,"D3","F3",null,"E3","G3",null,"E3","A3",null,"F3","A3",null,"A3","C4",null,"B3","D4",null,"C4","E4",null,"A3","D4",null,"D4","F4",null,"C4","E4",null,"Cs4","E4",null,"A3","D4"],lead:["A4",null,"F4","G4","E4",null,"F4","G4","A4","B4",null,null,"F4",null,"D4","E4","G4",null,"E4",null,"Cs4","D4",null,null,"C5",null,"A4","B4","G4",null,"A4","G4","E4","F4","D4",null,"D4","F4","A4","G4",null,"E4","A4","G4","E4","D4",null,null]},Sn={stepMs:250,drumEvery:2,leadType:"sawtooth",pluckType:"triangle",bass:["A2","A2",null,"E3","A2","A2",null,"F3","E3","E3",null,"B2","A2",null,"G2","Gs2","D3","D3",null,"A2","F3","F3",null,"E3"],pluck:[null,"C4",null,"B3",null,"C4",null,"D4",null,"B3",null,"Gs3",null,"A3",null,"B3",null,"F4",null,"E4",null,"D4",null,"Gs3"],lead:["E4",null,"F4",null,"E4",null,"D4",null,"B3",null,null,"E4","C4",null,"B3",null,"F4",null,"E4","D4","C4",null,"B3",null]},Tn={stepMs:270,dripEvery:6,leadType:"triangle",pluckType:"square",bass:["E3",null,"F3",null,"E3",null,"B2",null,"E3",null,"G3","F3","E3",null,"D3",null,"C3",null,"D3",null,"F3",null,"E3","B2"],pluck:[null,"B3",null,"C4",null,"B3",null,"Gs3",null,"B3",null,"C4",null,"A3",null,"B3",null,"G3",null,"A3",null,"C4",null,"B3"],lead:["E4","F4",null,"E4",null,"B3","C4",null,"G4","F4","E4",null,"D4",null,"B3",null,"C4",null,"D4","F4","E4",null,null,null]},_n={stepMs:335,leadType:"sine",pluckType:"sine",bass:["G2",null,"D3","G2",null,"D3","C3",null,"G3","D3",null,"A2","Eb3",null,"Bb2","D3",null,"A2","G2",null,"D3","D3",null,"Fs3","C3",null,"G3","F3",null,"C3","Bb2",null,"F3","D3",null,"A2"],pluck:[null,"Bb3","D4",null,"Bb3","F4",null,"Eb4","G4",null,"C4","Fs4",null,"G3","Bb3",null,"C4","Fs4",null,"Bb3","D4",null,"A3","C4",null,"Eb4","G4",null,"A3","Eb4",null,"D4","F4",null,"C4","Fs4"],lead:["D4",null,"G4","Bb4","A4","G4","Eb5",null,"C5","A4",null,null,"G4","A4","Bb4","A4","Fs4","D4","G4",null,null,null,"A4","C5","Eb5",null,"D5","C5","A4",null,"D5",null,"Bb4","A4","Fs4",null]},Ln={stepMs:320,leadType:"triangle",pluckType:"sine",bass:["D3",null,"A2","Bb2",null,"F3","C3",null,"G3","A2",null,"E3","G2",null,"D3","A2",null,"E3","Bb2",null,"C3","D3",null,"A2"],pluck:[null,"F4","A4",null,"D4","F4",null,"E4","G4",null,"E4","A4",null,"D4","G4",null,"Cs4","E4",null,"F4","G4",null,"Fs4","A4"],lead:["A4",null,"D5","F5","E5","D5","E5",null,"C5","A4",null,null,"Bb4",null,"D5","A4",null,"E4","F4","G4","A4","D5",null,null]},uo="hd_v2_settings";class Cn{constructor(){A(this,"ctx",null);A(this,"bgmInput",null);A(this,"bgmGain",null);A(this,"bgmTimer",null);A(this,"bgmStep",0);A(this,"shopCycleCount",0);A(this,"bgmMood","shop");A(this,"curStepMs",305);A(this,"muted",!1);A(this,"bgmOn",!0);A(this,"sfxOn",!0);A(this,"bgmVol",.8);A(this,"sfxVol",.85);A(this,"defaultExpedSpeed",1);this.loadSettings()}loadSettings(){try{if(typeof window>"u"||!window.localStorage)return;const t=window.localStorage.getItem(uo);if(!t)return;const s=JSON.parse(t);typeof s.muted=="boolean"&&(this.muted=s.muted),typeof s.bgmOn=="boolean"&&(this.bgmOn=s.bgmOn),typeof s.sfxOn=="boolean"&&(this.sfxOn=s.sfxOn),typeof s.bgmVol=="number"&&!Number.isNaN(s.bgmVol)&&(this.bgmVol=Math.max(0,Math.min(1,s.bgmVol))),typeof s.sfxVol=="number"&&!Number.isNaN(s.sfxVol)&&(this.sfxVol=Math.max(0,Math.min(1,s.sfxVol))),(s.defaultExpedSpeed===1||s.defaultExpedSpeed===2||s.defaultExpedSpeed===3)&&(this.defaultExpedSpeed=s.defaultExpedSpeed)}catch{}}saveSettings(){try{if(typeof window>"u"||!window.localStorage)return;const t={muted:this.muted,bgmOn:this.bgmOn,sfxOn:this.sfxOn,bgmVol:this.bgmVol,sfxVol:this.sfxVol,defaultExpedSpeed:this.defaultExpedSpeed};window.localStorage.setItem(uo,JSON.stringify(t))}catch{}}ensure(){if(this.muted||typeof window>"u")return null;if(!this.ctx){const t=window.AudioContext||window.webkitAudioContext;if(!t)return null;this.ctx=new t}return this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{}),this.ctx}ensureBgmBus(t){if(!this.bgmInput||!this.bgmGain){const s=t.createBiquadFilter();s.type="lowpass",s.frequency.value=2300,s.Q.value=.6;const i=t.createGain();i.gain.value=this.bgmOn&&!this.muted?this.bgmVol*.92:0;const o=t.createDynamicsCompressor();o.threshold.value=-12,o.ratio.value=4,s.connect(i),i.connect(o),o.connect(t.destination),this.bgmInput=s,this.bgmGain=i}return this.bgmInput}syncBgmGain(){if(this.bgmGain&&this.ctx){const t=this.bgmOn&&!this.muted?this.bgmVol*.92:0;this.bgmGain.gain.setTargetAtTime(t,this.ctx.currentTime,.04)}}currentTrack(){return this.bgmMood==="tense"?Sn:this.bgmMood==="underworld"?Tn:this.bgmMood==="salon"?_n:this.bgmMood==="ending"?Ln:Math.floor(this.shopCycleCount/2)%2===0?wn:Mn}restartBgmTimer(t){typeof window>"u"||(this.bgmTimer!==null&&(window.clearInterval(this.bgmTimer),this.bgmTimer=null),this.curStepMs=t,this.bgmTimer=window.setInterval(()=>{if(this.muted||!this.bgmOn||this.bgmVol<=.001){this.stopBgm();return}this.playBgmBeat()},t))}startBgm(){if(typeof window>"u"||this.muted||!this.bgmOn||this.bgmVol<=.001)return;const t=this.ensure();if(!t||(this.ensureBgmBus(t),this.syncBgmGain(),this.bgmTimer!==null))return;const s=this.currentTrack();this.restartBgmTimer(s.stepMs)}stopBgm(){this.bgmTimer!==null&&typeof window<"u"&&(window.clearInterval(this.bgmTimer),this.bgmTimer=null),this.syncBgmGain()}setMood(t){if(this.bgmMood===t)return;this.bgmMood=t,this.bgmStep=0;const s=this.currentTrack();this.bgmTimer!==null&&s.stepMs!==this.curStepMs&&this.restartBgmTimer(s.stepMs)}getMood(){return this.bgmMood}setMuted(t){this.muted=t,t?this.stopBgm():this.bgmOn&&this.bgmVol>.001&&this.startBgm(),this.syncBgmGain(),this.saveSettings()}setBgmOn(t){this.bgmOn=t,t&&!this.muted&&this.bgmVol>.001?this.startBgm():this.stopBgm(),this.syncBgmGain(),this.saveSettings()}setSfxOn(t){this.sfxOn=t,this.saveSettings()}setBgmVol(t){this.bgmVol=Math.max(0,Math.min(1,t)),this.bgmVol>.001&&!this.muted?(this.bgmOn=!0,this.startBgm()):this.bgmVol<=.001&&this.stopBgm(),this.syncBgmGain(),this.saveSettings()}setSfxVol(t){this.sfxVol=Math.max(0,Math.min(1,t)),this.sfxVol>.001&&(this.sfxOn=!0),this.saveSettings()}setDefaultExpedSpeed(t){this.defaultExpedSpeed=t,this.saveSettings()}toggleBgm(){return this.setBgmOn(!this.bgmOn),this.bgmOn}playBgmBeat(){const t=this.ensure();if(!t||t.state!=="running")return;const s=this.ensureBgmBus(t),i=this.currentTrack(),o=i.bass.length,n=this.bgmStep%o;this.bgmStep++,this.bgmMood==="shop"&&n===o-1&&this.shopCycleCount++;const l=t.currentTime,r=i.bass[n];r&&at[r]&&this.bgmPluck(t,s,at[r],.46,"triangle",.28,l);const c=i.pluck[n];if(c&&at[c]){const p=i.pluckType==="square"?.09:.2;this.bgmPluck(t,s,at[c],.3,i.pluckType??"triangle",p,l+.012)}const a=i.lead[n],d=this.bgmMood==="shop"&&this.bgmStep%96>=72;if(a&&at[a]&&!d){const p=i.leadType==="sawtooth"?.075:this.bgmMood==="salon"?.17:.145;this.bgmReed(t,s,at[a],.52,p,l,i.leadType??"sine")}if(i.drumEvery&&n%i.drumEvery===0){const p=this.bgmMood==="tense"?.22:.09;this.bgmDrum(t,s,this.bgmMood==="tense"?78:96,p,l)}i.dripEvery&&n%i.dripEvery===3&&this.bgmPluck(t,s,1480+n%3*180,.14,"sine",.055,l+.04)}bgmDrum(t,s,i,o,n){const l=t.createOscillator(),r=t.createGain();l.type="sine",l.frequency.setValueAtTime(i,n),l.frequency.exponentialRampToValueAtTime(34,n+.14),r.gain.setValueAtTime(1e-4,n),r.gain.linearRampToValueAtTime(o,n+.008),r.gain.exponentialRampToValueAtTime(1e-4,n+.16),l.connect(r),r.connect(s),l.start(n),l.stop(n+.18)}bgmPluck(t,s,i,o,n,l,r){const c=t.createOscillator(),a=t.createGain();c.type=n,c.frequency.setValueAtTime(i,r),a.gain.setValueAtTime(1e-4,r),a.gain.linearRampToValueAtTime(l,r+.012),a.gain.exponentialRampToValueAtTime(1e-4,r+o),c.connect(a),a.connect(s),c.start(r),c.stop(r+o+.02)}bgmReed(t,s,i,o,n,l,r="sine"){const c=t.createOscillator(),a=t.createGain();c.type=r,c.frequency.setValueAtTime(i,l),a.gain.setValueAtTime(1e-4,l),a.gain.linearRampToValueAtTime(n,l+.055),a.gain.setValueAtTime(n*.82,l+o*.65),a.gain.exponentialRampToValueAtTime(1e-4,l+o),c.connect(a),a.connect(s),c.start(l),c.stop(l+o+.02)}tone(t,s,i="sine",o=.08,n=0,l){const r=this.ensure();if(!r||(this.bgmOn&&this.bgmVol>.001&&this.bgmTimer===null&&this.startBgm(),!this.sfxOn||this.sfxVol<=.001))return;const c=Math.max(5e-4,o*this.sfxVol*1.15),a=r.currentTime+n,d=r.createOscillator(),p=r.createGain();d.type=i,d.frequency.setValueAtTime(t,a),l!==void 0&&d.frequency.exponentialRampToValueAtTime(Math.max(20,l),a+s),p.gain.setValueAtTime(1e-4,a),p.gain.linearRampToValueAtTime(c,a+.01),p.gain.exponentialRampToValueAtTime(1e-4,a+s),d.connect(p),p.connect(r.destination),d.start(a),d.stop(a+s+.02)}coin(){this.tone(1320,.14,"triangle",.075,0),this.tone(1760,.22,"sine",.065,.06)}tick(){this.tone(540,.035,"square",.025,0,320)}page(){this.tone(260,.08,"triangle",.04,0,420)}door(){this.tone(180,.16,"sine",.06,0,120),this.tone(240,.12,"triangle",.04,.07,190)}stamp(){this.tone(140,.18,"triangle",.1,0,65),this.tone(420,.08,"sine",.04,.05)}clash(){this.tone(680,.09,"sawtooth",.045,0,210)}fail(){this.tone(210,.24,"sawtooth",.06,0,115),this.tone(155,.28,"triangle",.07,.12,85)}fanfare(){this.tone(523,.15,"triangle",.07,0),this.tone(659,.15,"triangle",.07,.12),this.tone(784,.28,"triangle",.08,.24)}quickDeal(){this.tone(880,.06,"triangle",.055,0),this.tone(1174,.07,"triangle",.06,.045),this.tone(150,.14,"triangle",.095,.08,70),this.tone(1568,.18,"sine",.065,.11)}veraKiss(){this.tone(392,.26,"sine",.07,0),this.tone(466.16,.28,"sine",.07,.07),this.tone(587.33,.34,"triangle",.075,.14),this.tone(783.99,.42,"sine",.065,.21,740)}ghostChuckle(){this.tone(130,.18,"triangle",.08,0,82),this.tone(330,.07,"square",.03,.1,390),this.tone(349,.07,"square",.03,.18,415),this.tone(311,.12,"triangle",.05,.26,240)}jackpot(){[1046,1318,1568,2093,1760,2349].forEach((s,i)=>this.tone(s,.18,"triangle",.08,i*.055)),this.tone(523,.45,"sine",.08,.28),this.tone(784,.45,"triangle",.07,.3)}bloodAwaken(){this.tone(110,.72,"triangle",.12,0,92),this.tone(164.8,.65,"sawtooth",.055,.04,158),this.tone(329.6,.52,"sine",.06,.14),this.tone(440,.48,"triangle",.05,.22)}busted(){this.tone(130,.22,"triangle",.14,0,52),this.tone(311,.24,"sawtooth",.07,.06,233),this.tone(233,.36,"sawtooth",.08,.18,138)}champFanfare(){this.tone(392,.18,"triangle",.08,0),this.tone(523.25,.18,"triangle",.085,.11),this.tone(659.25,.22,"triangle",.09,.22),this.tone(783.99,.55,"triangle",.1,.34),this.tone(1046.5,.6,"sine",.085,.36)}}const M=new Cn,Xt=[{id:"wax",name:"涂油防损蜡",cost:18,reqUps:["C1"],reqText:"需后屋【做旧炉台】",short:"回收免扣耐久",desc:"下次被小咕噜从塔底扒回来时不损耗耐久，摇钱树无限循环！"},{id:"rust_poison",name:"抹毒锈刃",cost:22,reqUps:["C1"],reqText:"需后屋【做旧炉台】",short:"1层×1.5 · 2层起×0.55",desc:"首层稳过不白死门口，进 2 层起武器脆裂伤害折半，精准控死收钱！"},{id:"bell",name:"招怪响铃穗",cost:25,reqUps:["B1","C2"],reqText:"需【装订台】或【镀金熔炉】",short:"强推多冲1层",desc:"进塔铛啷作响惊动强敌，强迫穿戴者野心 +1 层（专克怕死的精明/谨慎！）"},{id:"glue",name:"黏手诅咒胶",cost:28,reqUps:["C2"],reqText:"需后屋【镀金熔炉】",short:"防换装 · 逃跑必掉回",desc:"客人以旧换新时脱不下来，且盗贼逃跑时 100% 完整遗落回店。"}],vt=Object.fromEntries(Xt.map(e=>[e.id,e])),Gn=[{id:"scavenge",name:"塔底捡破烂",desc:"日终带回 25~70G 散碎铜板，25% 顺手摸回残缺装备"},{id:"guard_loot",name:"盯紧后门扒尸",desc:"今日阵亡回收装备 45% 概率手脚麻利免扣耐久"},{id:"flyer",name:"暗巷贴黑广告",desc:"明日额外招来 1 位贪婪肥羊（略增被暗访/无赖盯上概率）"}],Bn=[{id:"scout",name:"酒馆蹲点放风",desc:"明日清晨标红暗访便衣、预告大肥羊（穿风衣额外带回 1 份情报残页）"},{id:"polish",name:"擦亮招牌洗白",desc:"替铺子在街坊里美言几句，日终风评 +2（假牙套 +3）"},{id:"eavesdrop",name:"偷翻残页抄录",desc:"55% 概率套出 1 条未收录怪物情报（穿风衣必中 100%，全满换 +40G）"}],No=[{id:"g_lockpick",owner:"paw",ownerName:"灰爪",name:"撬锁铁丝",cost:160,desc:"阵亡客人掉落金币永久 <b>+25%</b>",quote:"再紧的死人钱袋也挡不住灰爪三秒。"},{id:"g_pencil",owner:"tooth",ownerName:"金牙",name:"记账小炭笔",cost:180,desc:"永久解锁所有老客的<b>记忆成交价</b>（黑道也能用！）",quote:"咬完金币顺手在墙根画个道道。"},{id:"g_sack",owner:"paw",ownerName:"灰爪",name:"暗夜大麻袋",cost:280,desc:"第 6 天起死在 1 层的客人也有 <b>70%</b> 概率把装备偷扒回来",quote:"趁抬尸人打盹，套上麻袋就往后巷拖。"},{id:"g_goldteeth",owner:"tooth",ownerName:"金牙",name:"镀金假牙套",cost:300,desc:"每日首客钱袋 <b>+15%</b> · 擦亮招牌回风评 <b>+2 → +3</b>",quote:"咧嘴一笑满口金光，看着像正经大商号。"},{id:"g_smoke",owner:"paw",ownerName:"灰爪",name:"臭鼬烟雾弹",cost:340,desc:"遇暗访罚款或帮派勒索时，破财金额永久<b>减半</b>",quote:"噗嗤一声满屋熏烟，趁乱只扔一半铜板。"},{id:"g_cart",owner:"paw",ownerName:"灰爪",name:"铁皮小推车",cost:460,desc:"灰爪「塔底捡破烂」金币收益翻倍，且高概率带回精良残货",quote:"一趟能拉俩大汉，轮子嘎吱响得欢。"},{id:"g_coat",owner:"both",ownerName:"双崽叠罗汉",name:"假胡子与风衣",cost:520,desc:"金牙「偷翻残页」升至 <b>100% 必出新情报</b>（全满改赚 +40G）；「蹲点放风」每日额外顺回 <b>1 份情报残页</b>",quote:"两只叠一起扮成矮胖老兵，酒馆里竟没人识破！"},{id:"g_horn",owner:"both",ownerName:"双崽合作",name:"红漆大喇叭",cost:680,desc:"每日免费激活 1 次「喊价热推」：令架上一件货当日建议价 <b>+25%</b>",quote:"「跳楼价！屠龙宝剑最后一把！」震得塔窗直晃。"}],Dn=Object.fromEntries(No.map(e=>[e.id,e])),xs=[{id:"enc_veteran_pawn",polarity:"pos",title:"落魄老兵典当脏物",speaker:"独臂老兵",cls:"守卫",trait:"谨慎",summary:"3 折狠收残装，或 6 折实诚收货顺带套出免费怪物情报。"},{id:"enc_bard_hype",polarity:"pos",title:"酒馆诗人接私活",speaker:"醉眼吟游诗人",cls:"游侠",trait:"贪婪",summary:"花 75G 买热搜编段子，令指定武器全城爆火溢价 +35%。"},{id:"enc_noble_flex",polarity:"pos",title:"贵族公子扫货摆阔",speaker:"镀金公子哥",cls:"剑士",trait:"自负",summary:"只认最贵不验真假，以 1.45× 溢价秒收架上最贵货品。"},{id:"enc_alchemist_swap",polarity:"pos",title:"行脚炼金匠换材料",speaker:"灰袍炼金匠",cls:"法师",trait:"精明",summary:"用一件沾灰回收旧货，换两件保命消耗品。"},{id:"enc_banner_gift",polarity:"pos",title:"幸存老客送锦旗",speaker:"满脸绷带的大侠",cls:"剑士",trait:"谨慎",summary:"活着回来的客人登门道谢：拿 90G 谢礼或假清高换大涨风评。"},{id:"enc_black_robe",polarity:"pos",title:"神秘黑袍人留孤品",speaker:"暗巷黑袍商",cls:"盗贼",trait:"精明",summary:"低价收进黑市违禁诅咒武器，暗藏商会密约线索。"},{id:"enc_avenger",polarity:"neg",title:"死者家属上门寻仇",speaker:"红眼复仇亲属",cls:"剑士",trait:"自负",summary:"质问死在塔里的亲人为何惨死——甩锅、封口、恶名吓走，或骗他也进塔团聚！"},{id:"enc_auditor_tip",polarity:"neg",title:"商会稽查暗访突袭",speaker:"神秘便衣客",cls:"守卫",trait:"精明",summary:"今天队列中混入了商会暗访打假员，卖真货过关有赏、卖假货当场重罚！"},{id:"enc_loan_shark",polarity:"neg",title:"穷鬼求签卖身赊账",speaker:"身无分文的亡命徒",cls:"盗贼",trait:"贪婪",summary:"0 元赊走武器签契约：活着双倍还钱，死了祖传金戒归你！"},{id:"enc_thug_extort",polarity:"neg",title:"黑蛇帮泼皮收保护费",speaker:"刀疤泼皮",cls:"盗贼",trait:"自负",summary:"破财消灾、塞把破假货打发他去送死，或黑道恶名直接镇住！"},{id:"enc_dark_bounty",polarity:"neg",title:"地下帮派暗花黑单",speaker:"蒙面传话人",cls:"游侠",trait:"精明",summary:"帮派出 220G 暗花，要求今天把指定狂妄大侠坑死在塔里。"},{id:"enc_rival_rumor",polarity:"neg",title:"隔壁良心铺子散谣言",speaker:"碎嘴街坊",cls:"法师",trait:"谨慎",summary:"雇小咕噜半夜涂黑对手招牌反涨风评，或忍气吞声降价促销。"}],je=[{id:"classic",name:"角落老掌柜",tag:"均衡标准",unlockHint:"默认解锁",pros:"全系统均衡开局，黑白双道自由转型。",cons:"无额外初始特权。"},{id:"fake_lord",name:"假货教父",tag:"极恶造假",unlockHint:"完成任意 1 季解锁",pros:"三档赝品工艺全免费且零耗材费！开局即走黑道，暗街买手首日就爱上门。",cons:"初始风评仅 35，且卖真货/活着回来不再涨风评。"},{id:"bookie",name:"地下大庄家",tag:"控盘操盘",unlockHint:"盘口累计盈利 ≥ 600G 解锁",pros:"开局自带【后门暗窗】，盘口押注上限翻倍且赔率额外 +30%！",cons:"商品直接售价强制打 82 折——靠精准控死操盘赚大钱！"},{id:"blade_smith",name:"养蛊铸剑师",tag:"饮血神兵",unlockHint:"觉醒 1 件传世凶器解锁",pros:"开局自带 1 把精良战锤起步；精良以上武器每克死 1 人不掉耐久，反而永久 +4 真实攻击力！",cons:"清晨货郎每天最多只给你进 1 件新货，全靠养凶器雪球。"}];Object.fromEntries(je.map(e=>[e.id,e]));const jo=[{id:"strict_audit",name:"《严打条例》",bonusPct:30,desc:"商会暗访打假员概率翻倍，但真货成交基础价 +15% · 终局传承点 +30%"},{id:"blood_moon",name:"《血月高塔》",bonusPct:30,desc:"所有怪物威胁与杀伤 +15%，但阵亡掉落金币 +40% · 终局传承点 +30%"},{id:"loan_street",name:"《高利贷街区》",bonusPct:30,desc:"所有客人初始钱袋 −20%，但允许对钱袋见底的客人直接签高利贷赊账 · 终局传承点 +30%"}],gt=[{id:"clue_audit",title:"残页一 · 稽查官的回扣单",source:"通过一次商会暗访打假员考验",text:"“塔下黑店的罚款，七成流进了商会元老的私人酒窖。”"},{id:"clue_veteran",title:"残页二 · 染血的补给清单",source:"从老兵典当或黑袍人处淘得",text:"“锁妖塔第 2 层石像鬼的铁皮，居然印着王城商会锻造厂的批次号……”"},{id:"clue_act3",title:"残页三 · 清算夜的密信",source:"度过第 24 天宿敌清算夜",text:"“怪物根本清不完——只要赏金榜还挂着，商会每天就往塔底补货。”"},{id:"clue_abyss",title:"残页四 · 深渊底部的账簿",source:"达成任意高阶终局（冠军/暗街教父/深渊攻略）",text:"“高塔不是天灾，是一座永不停转的合法绞肉机。而你，终于成了最大的股东。”"}],ho=[{id:"fl_cat",icon:"🐈",title:"肥橘猫霸占账本",desc:"巷口三花肥橘跳上柜台压住了账本，尾巴尖甩出一枚亮闪闪的旧铜币。",fx:"cat_coin",fxHint:"点一下撸猫顺走 +8G"},{id:"fl_rain",icon:"🌧",title:"塔顶飘落酸雨雾",desc:"黑云压在锁妖塔尖，大伙浑身湿冷发毛，进店都先往护甲和药水架子上瞅。",fx:"rain_def",fxHint:"今日防具/消耗品更好卖 (+10%)"},{id:"fl_hangover",icon:"🍺",title:"昨夜酒馆拼酒宿醉",desc:"塔下酒馆通宵打折，今天排队进门的猎人眼皮打架、算账全靠蒙。",fx:"hangover_tol",fxHint:"客人讲价脾气更温和 (+15%容差)"},{id:"fl_fog",icon:"🌫",title:"黑松林浓雾锁门",desc:"伸手不见五指的大雾天，灰爪直呼今天摸尸翻兜顺手得像在自家床底找袜子。",fx:"fog_drop",fxHint:"2层以上阵亡多摸 +10G"},{id:"fl_gossip",icon:"🗞",title:"茶摊热议高塔异响",desc:"听说昨夜高塔里传来闷雷似的咆哮，今天上门的客人都急着打听楼层底细。",fx:"gossip_intel",fxHint:"今日情报更好卖 (+10%)"},{id:"fl_sunny",icon:"☀",title:"难得放晴·赏金发薪日",desc:"城主府清晨刚结完一批清剿尾款，排在最前头那位客人钱包鼓得拉链都合不上。",fx:"sunny_first",fxHint:"首位来客钱袋更鼓 (+12%)"},{id:"fl_smith",icon:"🔨",title:"对面铁匠追打学徒",desc:"街对面王铁匠举着烧红火钳满街撵学徒：“谁让你把废铁卖给隔壁黑店掌柜的！”",fx:"none"},{id:"fl_bell",icon:"🔔",title:"锁妖塔晨钟连响三声",desc:"老规矩：响一声是开塔门，响两声是换班，响三声是昨晚又得抬走一整队新人。",fx:"none"},{id:"fl_bread",icon:"🥖",title:"面包房烤糊了一整炉",desc:"焦糊味飘了半条街，金牙居然从后门捡回两根硬得能敲晕哥布林的黑面包。",fx:"none"},{id:"fl_poster",icon:"📜",title:"悬赏榜又贴了三层新纸",desc:"厚得像千层饼——最底下那张被风吹翻一角，画着上周刚从咱这儿买假剑的大侠。",fx:"none"},{id:"fl_crow",icon:"🐦",title:"房檐停满胖乌鸦",desc:"三只肥得飞不动的乌鸦蹲在咱家「童叟无欺」匾额上打嗝，看着比你还像老板。",fx:"none"},{id:"fl_tea",icon:"🫖",title:"后厨熬了一壶隔夜苦茶",desc:"闻着像刷锅水，但摆在柜台边居然显得咱家老字号特别有历史底蕴。",fx:"none"}],An=[{id:"ga_coin",who:"paw",badge:"灰爪在抠地板缝…",text:"灰爪趴在门坎边抠了半天，傻笑着捧出一枚生绿锈的银币：“老板，昨晚那大个子靴底掉的！”（+14G）",rewardKind:"gold",val:14},{id:"ga_plane",who:"tooth",badge:"金牙在折纸飞机…",text:"金牙偷偷用废欠条折了架纸飞机射到街对面，结果引来两个看热闹的路人夸你家店门面气派。（风评 +1）",rewardKind:"rep",val:1},{id:"ga_scrap",who:"paw",badge:"灰爪啃着半张旧纸…",text:"你一把从灰爪嘴里抢下半张沾泥的笔记：“呸！这上面写着怪物的怪癖呢！”（情报残页 +1）",rewardKind:"scrap",val:1},{id:"ga_polish",who:"tooth",badge:"金牙在擦铜招牌…",text:"金牙哈着气把「童叟无欺」四个金字擦得锃亮，还顺手把角落里「概不退换」涂得更小了。（风评 +1）",rewardKind:"rep",val:1},{id:"ga_tip",who:"tooth",badge:"金牙鬼祟递来钱袋…",text:"金牙贼兮兮塞来一把散铜板：“刚才替醉醺醺的剑士指了条近路去锁妖塔，他给了小费！”（+18G）",rewardKind:"gold",val:18},{id:"ga_soup",who:"paw",badge:"灰爪拿铁盔煮蘑菇…",text:"灰爪用昨天捡回来的破头盔炖了一锅紫蘑菇汤，你赶紧一脚踢翻——差点把铺子薰成毒气塔！",rewardKind:"laugh",val:0},{id:"ga_dog",who:"tooth",badge:"金牙跟野狗对骂…",text:"金牙趴门缝冲巷口大黄狗龇出一口假金牙，把野狗吓得丢下一根带肉大骨头跑了，灰爪感动坏了。",rewardKind:"laugh",val:0},{id:"ga_bicker",who:"paw",badge:"俩咕噜在抢旧靴子…",text:"灰爪和金牙在柜台底下为了半只皮靴扭成一团，晃出一卷藏在鞋垫下的私房钱！（+12G）",rewardKind:"gold",val:12}],En={自负:["“听说一楼那只大泥巴怪挡了三波人？笑话，不够我热身！”","“别拿便宜货糊弄我，城里谁不知道我出塔从来不挂彩？”","“快点打包，酒馆那帮人还等着看我提怪物脑袋回去呢！”"],贪婪:["“老板，把最值钱的都摆出来！今天我要把塔里宝箱搬空！”","“多带两件准没错，万一里头宝贝太多我怕拿不下！”","“只要能帮我抢到头彩，价钱好商量——别让后面那人买走！”"],谨慎:["“我把家里的退路都留好了……老板，你这东西真没裂纹吧？”","“昨晚做梦梦见塔里吹冷风，我还是先看看保命的物件吧。”","“我不贪深层，挣够下个月房租我就立马回头。”"],精明:["“昨天隔壁铺子报的价可比你低一成，掌柜你悠着点开价。”","“我进塔前都会掂量成色——真货我认，掺水的我扭头就走。”","“买卖讲究个细水长流，给个实在价，下回我还带兄弟来。”"]},Pn={贪婪:["“掌柜！墙上挂着那柄【{weapon}】卖不卖？泛着血光一看就值大钱！”","“啧啧，你墙上供着【{weapon}】这种狠货，柜台里肯定还藏着宝贝吧？”"],自负:["“墙上那柄【{weapon}】挺唬人啊——放心，我可比它前几任倒霉主人强多了！”","“呵，克死几个人就敢称凶器？等我从深层回来，把我的家伙也挂你墙上！”"],谨慎:["“嘶……掌柜，你背后墙上那柄【{weapon}】怎么一股血锈味？我还是多买件甲吧……”","“盯着墙上那件【{weapon}】我后背发凉，今天一定得把防具配齐才进塔。”"],精明:["“敢把送走好几任主人的【{weapon}】挂在招牌底下，掌柜你这铺子有点东西。”","“墙上那柄【{weapon}】杀气太重，看来这间黑店的水比我想的还要深呐。”"]},Jt=[{id:"co_gilded",title:"酒馆求婚撑排面",tag:"只要亮闪闪镀金货",wantDesc:"卖任意【镀金 / 大师赝品】装备（免验货！）",quote:"“掌柜别废话！今晚我要去酒馆向老板娘求婚，能不能砍怪无所谓，只要够亮、金光闪闪！”",matcher:"gilded",priceMul:1.75,bonusGold:45,allowFakeNoInspect:!0},{id:"co_cheap_junk",title:"极限破烂闯塔赌约",tag:"只要粗劣/普通白板武器",wantDesc:"卖任意【粗劣(1星) / 普通(2星)】武器",quote:"“我跟酒馆赌了五百块，要用最寒酸的破烂兵器进塔！越便宜破旧我越赏你高价！”",matcher:"cheap_junk",priceMul:1.85,bonusGold:55},{id:"co_low_dur",title:"战损古董美学控",tag:"只要耐久=1的战损货",wantDesc:"卖任意【耐久仅剩 1】的战损装备",quote:"“崭新的货毫无灵魂！我要那种砍过三任主人、只剩最后一口耐久的沧桑战损货！”",matcher:"low_dur_antique",priceMul:1.9,bonusGold:65},{id:"co_fake_prop",title:"巡回剧团买假兵器",tag:"只要任意造假赝品",wantDesc:"卖任意【做旧 / 镀金 / 大师】赝品（免验货！）",quote:"“我们剧团演《勇者屠龙》，真铁剑太沉容易伤着演员——越假越轻巧，赏钱越丰厚！”",matcher:"fake_any",priceMul:1.65,bonusGold:50,allowFakeNoInspect:!0},{id:"co_blood",title:"邪典凶器收藏癖",tag:"只要沾血/传世凶器",wantDesc:"卖任意【沾血 / 传世凶器】",quote:"“嘘……听说你店里有送走过几任倒霉蛋的凶器？煞气越重我给价越疯！”",matcher:"blood_weapon",priceMul:1.65,bonusGold:90},{id:"co_ice",title:"怕热极寒发烧友",tag:"只要冰系/防寒装备",wantDesc:"卖任意【冰属性武器 或 冰霜符】",quote:"“塔里又闷又热，我这人最怕出汗！今天只要带冰碴子或霜气的家伙，钱不是问题！”",matcher:"ice_gear",priceMul:1.65,bonusGold:45},{id:"co_blunt",title:"专敲硬壳重锤党",tag:"只要钝器重锤",wantDesc:"卖任意【钝器】武器（战锤/流星锤等）",quote:"“刀剑划铁皮刺耳得要命！我就爱拎大锤听骨头碎响，今天只收钝器！”",matcher:"heavy_blunt",priceMul:1.6,bonusGold:40},{id:"co_armor",title:"铁桶保命胆小鬼",tag:"只要任意护甲",wantDesc:"卖任意【护甲】类装备",quote:"“攻击力都是虚的，皮厚才是硬道理！随便拿件结实甲给我套上，我另塞赏钱！”",matcher:"armor_only",priceMul:1.6,bonusGold:45},{id:"co_modded",title:"地下改装发烧友",tag:"只要后屋魔改货",wantDesc:"卖任意带【黑心魔改词条】的装备",quote:"“原厂货多没意思！听说你后屋会涂蜡、抹毒、挂响铃？给我整一件带手艺的！”",matcher:"modded_gear",priceMul:1.75,bonusGold:60},{id:"co_item",title:"药罐子杂货囤积狂",tag:"只要任意消耗品",wantDesc:"卖任意【药水 / 护符 / 卷轴】消耗品",quote:"“兜里不塞几瓶叮当响的药水护符我腿软！拿一件保命耗材来，我高价秒收！”",matcher:"consumable_bundle",priceMul:1.7,bonusGold:40},{id:"co_epic",title:"冤大头只买镇店尖货",tag:"只要史诗/传说装备",wantDesc:"卖任意【史诗(4星) / 传说(5星)】装备",quote:"“别拿地摊货污了本大爷的眼！把你压箱底的紫装金装抬出来，赏金另算！”",matcher:"high_epic",priceMul:1.55,bonusGold:85},{id:"co_cursed",title:"暗巷禁品猎奇买手",tag:"只要黑市/沾灰回收货",wantDesc:"卖任意【黑市禁品 或 沾灰回收】装备",quote:"“越是见不得光的脏货、沾过塔灰的死人兵器，我拿回暗市越值钱——开价吧！”",matcher:"cursed_black",priceMul:1.75,bonusGold:80}],Xe={fake_bend:["“这镀金剑怎么一敲怪脑门就弯成麻花了？！”","“黑心掌柜……那层金粉掉我一脸……”","“说好的神兵，怎么砍完只剩个木头柄？！”","“临死才看清，剑脊上写着‘道具勿劈’……”","“退钱……我做鬼也要来掀你算盘……”"],bell_mod:["“谁往剑穗里缝的铜铃铛？！整层怪全扑过来了！”","“铛啷啷吵死啦——怪全追着我屁股咬！”","“这破铃铛扯不下来！救命啊掌柜！”","“我就想逛一层，谁让我响成移动开饭铃的？！”"],rust_mod:["“一上二楼刀身怎么自己酥成铁渣了？！”","“刚还挺锋利，怎么突然断成两截了？！”","“掌柜你抹的哪门子神油，把刃都蚀空了！”","“一楼秒怪二楼脆断……你算计得真准啊！”"],floor_gargoyle:["“石头疙瘩震得我虎口发麻……早知道买锤子了……”","“刃口卷了！掌柜没告诉我这玩意儿弹刀啊！”","“铛的一声剑飞了……这石头怪还会笑？！”"],floor_cerberus:["“两张狗嘴一起嚎，腿软得拔不出来……”","“早知道顺手买张冰霜符了，好烫……”","“好大的狗……别咬我新买的靴子……”"],floor_deep:["“深层根本不是人待的地方，酒馆吹牛害死我！”","“早该在三楼就回头数钱的……”","“告诉巷口老板娘，我的酒钱记黑店账上……”","“这层怪比悬赏画上胖了整整三圈啊！”"],cursed_gear:["“这邪门家伙怎么还在吸我的血……好冷……”","“我就觉得这兵器看着发瘆，手松不开啊！”","“买黑市货果然折寿，下辈子老实种地……”"],byTrait:{贪婪:["“宝箱就在眼前两步……我就差一点点……”","“别抢我钱袋……那是我攒了半年的……”"],自负:["“不可能！一定是这层地板太滑了才害我翻车！”","“咳……传出去就说我是被十只怪偷袭的……”"],精明:["“算盘打了一辈子，临了竟栽在黑店账本上……”","“我明明算过这把稳赚不赔的啊……”"],谨慎:["“我就说出门前右眼皮一直在跳嘛……”","“早知道再多买两件甲和三瓶药水了……”"]}},Ot={item:["“剑都挑好了，顺手带瓶保命耗材吧？万一在塔里磕破皮多划不来！”","“大侠好眼力！再配个药水护符正好凑个吉利数，出门更踏实！”","“别光顾着挥家伙呀，兜里揣件消耗品，真翻车还能多喘两口气！”"],intel:["“家伙都配齐了，不顺手带张塔里怪物的底细？盲人摸象可容易白给！”","“买装备送门路——趁热打铁带条情报，免得拿好剑砍到弹刀硬壳上！”","“上回没买攻略那位，连二楼门朝哪开都没看清呢，顺手捎一张呗？”"]},Uo={roland:{name:"小罗兰",title:"菜鸟见习圣骑士",accent:"#c9a452",badge:"圣殿见习生"},smith:{name:"王铁匠",title:"街对面正派铁匠铺",accent:"#c86a3a",badge:"街坊老冤家"},landlord:{name:"霍克收租官",title:"王城商会铁面收租使",accent:"#7898b8",badge:"商会内幕人"}},In=["二","三","四","五","六","七","八","九","十"];function Ho(e,t,s){if(!e.length){e.push(...t);for(let i=e.length-1;i>0;i--){const o=Math.floor(s()*(i+1)),n=e[i];e[i]=e[o],e[o]=n}}return e.shift()}function Fn(e,t=Math.random){const s=Ho(e.nameDeck,ai,t);let i=s,o=0;for(;e.roster.some(n=>n.name===i);)i=`${s}·${In[o]??o+2}`,o++;return i}function Fe(e,t,s,i=0,o=Math.random){const n=t??O(Ve,o).id,l=s??O(ze,o).id,r={rid:++e.rosterSeq,name:Fn(e,o),impression:Ho(e.impDeck,di,o),cls:n,trait:l,known:!1,recorded:!1,dead:!1,status:"active",appears:0,visits:0,lastDay:0,nextDay:i||e.day,fixedDay:i,streak:0,grow:0,champ:!1,sealedDay:0,deadFloor:0,lastPaidByGoods:{},gear:[]};return e.roster.push(r),r}function Rn(e,t=Math.random){e.roster.length||ci.forEach(([o,n],l)=>{Fe(e,o,n,l+1,t)});const s=()=>e.roster.filter(o=>o.status==="active"&&!o.dead);let i=s();for(;i.length<Gi;){const o={贪婪:0,自负:0,精明:0,谨慎:0},n={剑士:0,守卫:0,法师:0,盗贼:0,游侠:0};for(const d of i)o[d.trait]++,n[d.cls]++;const l=Math.min(...ze.map(d=>o[d.id])),r=ze.filter(d=>o[d.id]<=l).map(d=>d.id),c=Math.min(...Ve.map(d=>n[d.id])),a=Ve.filter(d=>n[d.id]<=c).map(d=>d.id);Fe(e,O(a,t),O(r,t),0,t),i=s()}}function fs(e,t,s=Math.random){const[i,o]=ui[t.trait],n=i+Math.floor(s()*(o-i+1));t.lastDay=e.day,t.nextDay=e.day+n+1}function Et(e,t){const s=$e(e,t);return!s||s.known?!1:(s.known=!0,t.nameKnown=!0,t.justNamed=!0,!0)}function ft(e,t){const s=Ve.find(r=>r.id===t.cls),i=oe[t.trait],o=As(e),n=Math.round(s.budget*o.pk*Ui(e.day)),l={oid:++e.uidSeq,rid:t.rid,cls:t.cls,trait:t.trait,purse:n,spent:0,slots:[...s.slots],bought:[],paid:{},swapCount:0,returning:!1,grow:t.grow,champ:t.champ,vip:!1,waryLead:!1,nameKnown:t.known,justNamed:!1,kindDeal:!1,intel:null,done:!1,result:null,deadFloor:0,salvageLeft:i.freeYields};if(t.appears++,t.lastDay=e.day,t.gear.length){const r=[];for(const c of t.gear)e.inv[c.uid]&&(e.inv[c.uid].out=!0,l.bought.push(c.uid),c.paid&&(l.paid[c.uid]=c.paid),r.push(c));t.gear=r,r.length>0&&(l.returning=!0)}return l}function qn(e,t=Math.random){var y,_,D,q,j;Rn(e,t);const s=As(e).cust,i=[],o=new Set,n=x=>{const $=e.ban[`${x.cls}-${x.trait}`];return!!($&&e.day<=$)};if(e.champ&&!e.champ.returned&&e.day>=_s){const x=Bt(e,e.champ.rid);x&&!x.dead&&(x.status="active",x.nextDay=e.day,e.champ.returned=!0,e.champ.returnDay=e.day,i.push(x),o.add(x.rid))}if(!e.skipTutor&&e.day<=3){const x=e.roster.find($=>$.fixedDay===e.day&&$.status==="active"&&!$.dead&&!o.has($.rid));x&&(i.push(x),o.add(x.rid))}const l=Math.max(0,s-i.length),r=l>=2?1:0,c=to+Math.floor(t()*(Bi-to+1)),a=e.day<=4?Math.max(2,Math.min(l,c+1)):Math.max(0,Math.min(l-r,c)),d=e.roster.filter(x=>x.status==="active"&&!x.dead&&!o.has(x.rid)&&x.appears===0&&!n(x)&&(!x.fixedDay||x.fixedDay===e.day)),p=[],f=new Set,u=new Set;if(e.day<=4){for(const x of e.roster)x.appears>0&&(f.add(x.cls),u.add(x.trait));for(const x of i)f.add(x.cls),u.add(x.trait)}for(let x=0;x<a;x++){if(e.day<=4){const B=Ve.map(N=>N.id).filter(N=>!f.has(N)),U=ze.map(N=>N.id).filter(N=>!u.has(N));if(B.length>0||U.length>0){let N=d.findIndex(R=>!o.has(R.rid)&&B.includes(R.cls)&&U.includes(R.trait));N<0&&B.length>0&&U.length===0&&(N=d.findIndex(R=>!o.has(R.rid)&&B.includes(R.cls))),N<0&&U.length>0&&B.length===0&&(N=d.findIndex(R=>!o.has(R.rid)&&U.includes(R.trait)));let Y;if(N>=0)Y=d[N];else{const R=B[0]??O(Ve,t).id,X=U[0]??O(ze,t).id;Y=Fe(e,R,X,0,t)}p.push(Y),o.add(Y.rid),f.add(Y.cls),u.add(Y.trait);continue}}const $=d.find(B=>!o.has(B.rid));if($)p.push($),o.add($.rid);else{const B=Fe(e,void 0,void 0,0,t);p.push(B),o.add(B.rid)}}const h=x=>x==="精明"||x==="谨慎",b=()=>[...i,...p].filter(x=>h(x.trait)).length,v=e.roster.filter(x=>x.status==="active"&&!x.dead&&!o.has(x.rid)&&!n(x)&&x.lastDay<e.day-1&&x.nextDay<=e.day&&x.appears>0).sort((x,$)=>$.streak-x.streak||x.nextDay-$.nextDay||x.rid-$.rid),g=Math.max(0,s-i.length-p.length),m=[];let k=b();for(const x of v){if(m.length>=g)break;h(x.trait)&&x.streak<2&&k>=2||(m.push(x),o.add(x.rid),h(x.trait)&&k++)}let S=Math.max(0,s-i.length-p.length-m.length);if(S>0){const x=e.roster.filter($=>$.status==="active"&&!$.dead&&!o.has($.rid)&&!n($)&&$.lastDay<e.day-1&&(!$.fixedDay||$.fixedDay===e.day)).sort(($,B)=>{const U=h($.trait)&&k>=2?1:0,N=h(B.trait)&&k>=2?1:0;return U-N||$.nextDay-B.nextDay||$.rid-B.rid});for(const $ of x.slice(0,S))m.push($),o.add($.rid),h($.trait)&&k++,S--}for(;S>0;){const x=k>=2?O(["贪婪","自负"],t):void 0,$=Fe(e,void 0,x,0,t);p.push($),o.add($.rid),h($.trait)&&k++,S--}const L=!!((y=e.gollum)!=null&&y.extraGreedTomorrow),C=[...i,...m,...p].map(x=>ft(e,x));if(e.gollum&&(e.gollum.extraGreedTomorrow=!1),L&&C.length>0&&!C.some(x=>x.trait==="贪婪")){const x=Fe(e,void 0,"贪婪",0,t);C[C.length-1]=ft(e,x)}const G=e.rep<=35||e.originStyle==="fake_lord";if(e.day>3&&e.rep>=Z.vipRep&&e.vip.length>0&&!G){const x=O(e.vip,t),$=C.findIndex(B=>B.cls===x.cls&&B.trait===x.trait&&!B.champ);if($>=0){const[B]=C.splice($,1);B.vip=!0,B.purse=Math.round(B.purse*Z.vipPurse),C.unshift(B)}}else if(e.day>3&&Bo(e)&&t()<Z.waryChance){const x=C.findIndex($=>$.trait==="精明");if(x>0){const[$]=C.splice(x,1);$.waryLead=!0,C.unshift($)}else if(x===0)C[0].waryLead=!0;else{const B=e.roster.find(N=>N.status==="active"&&!N.dead&&N.trait==="精明"&&N.lastDay<e.day-1&&!C.some(Y=>Y.rid===N.rid))??Fe(e,void 0,"精明",0,t),U=C[0];if(U&&!U.champ){const N=Bt(e,U.rid);N&&(N.appears=Math.max(0,N.appears-1),N.lastDay=Math.max(0,N.lastDay-2));const Y=ft(e,B);Y.waryLead=!0,C[0]=Y}}}if(e.day>3&&G){const x=e.originStyle==="fake_lord"?2:1;let $=0;for(const B of C){if($>=x)break;!B.champ&&!B.waryLead&&!B.darkBuyer&&(B.darkBuyer=!0,B.purse=Math.round(B.purse*1.45),$++)}}if((D=(_=e.gollum)==null?void 0:_.gear)!=null&&D.g_goldteeth&&C[0]&&(C[0].purse=Math.round(C[0].purse*1.15)),(q=e.contracts)!=null&&q.includes("strict_audit")&&e.day>=6&&e.day!==28&&t()<.35){const x=C.find($=>!$.champ&&!$.darkBuyer&&!$.auditor);x&&(x.auditor=!0,((j=e.gollum)==null?void 0:j.toothTask)==="scout"&&(x.auditorFlagged=!0))}return C}function Ws(e,t,s){return!t.rid||!t.bought.length||oe[t.trait].noArmor&&s.kind==="armor"||t.swapCount>=hi[t.trait]?!1:es(e,t,s)!==null}function es(e,t,s){const i=t.bought.filter(l=>{var r;return!!e.inv[l]&&((r=e.inv[l])==null?void 0:r.mod)!=="glue"});if(!i.length)return null;const o=i.filter(l=>{var r;return((r=fe(e,l))==null?void 0:r.kind)===s.kind}),n=o.length?o:i;return n.sort((l,r)=>{var c,a;return(((c=fe(e,l))==null?void 0:c.cost)??0)-(((a=fe(e,r))==null?void 0:a.cost)??0)}),n[0]??null}function On(e,t,s){const i=es(e,t,s);if(i===null)return null;const o=e.inv[i],n=o?E[o.id]:void 0;if(!o||!n)return null;const l=t.paid[i]??n.cost,r={uid:i,id:o.id,dur:o.dur,fake:o.fake,kills:o.kills,victims:o.victims,bloodStage:o.bloodStage,bonusAtk:o.bonusAtk,mod:o.mod,recycledCount:(o.recycledCount??0)+1},c=t.bought.indexOf(i);c>=0&&t.bought.splice(c,1),delete t.paid[i],delete e.inv[i],t.swapCount++;const a=t.trait,d=pi[a],p=h=>{e.lost.push({uid:r.uid,id:r.id,name:n.name,day:e.day,why:h}),e.todayLost++};if(a==="自负")return p(d.tag),{trait:a,oldGoodsName:n.name,line:d.line};if(a==="贪婪"){const h=1-(r.fake?1:0);if(h>0){const b=++e.uidSeq;e.inv[b]={uid:b,id:r.id,dur:h,fake:r.fake,out:!1,origin:"recovered",recycledCount:r.recycledCount,kills:r.kills,victims:r.victims,bloodStage:r.bloodStage,bonusAtk:r.bonusAtk,mod:r.mod}}else p("假残货拿回来就碎了");return{trait:a,oldGoodsName:n.name,line:d.line}}if(a==="谨慎"){p("悄无声息被他藏起");const h=$e(e,t);return h&&(h.hidGearNote=!0),{trait:a,oldGoodsName:n.name,line:d.line}}const f=Math.max(1,Math.round(l/2)),u=r.dur-1-(r.fake?1:0);return{trait:a,oldGoodsName:n.name,line:d.line.replace("{P}",String(f)),pendingBuyback:{price:f,goodsId:r.id,goodsName:n.name,durAfter:u,fake:r.fake,snapUid:r.uid,kills:r.kills,victims:r.victims,bloodStage:r.bloodStage,bonusAtk:r.bonusAtk,mod:r.mod,recycledCount:r.recycledCount}}}function Nn(e,t,s){if(s&&e.cash>=t.price){if(e.cash-=t.price,t.durAfter>0){const i=++e.uidSeq;return e.inv[i]={uid:i,id:t.goodsId,dur:t.durAfter,fake:t.fake,out:!1,origin:"recovered",recycledCount:t.recycledCount??1,kills:t.kills,victims:t.victims,bloodStage:t.bloodStage,bonusAtk:t.bonusAtk,mod:t.mod},!0}return e.lost.push({uid:t.snapUid,id:t.goodsId,name:t.goodsName,day:e.day,why:"回购后耐久归零碎裂"}),e.todayLost++,!0}return e.lost.push({uid:t.snapUid,id:t.goodsId,name:t.goodsName,day:e.day,why:"未回购 · 装备流失"}),e.todayLost++,!1}function Ye(e){return e.rep<=35||e.originStyle==="fake_lord"}function jn(e){return e.rep>=65&&e.originStyle!=="fake_lord"}function as(e,t){return e.contracts.includes(t)}function Un(e){let t=0;for(const s of jo)e.contracts.includes(s.id)&&(t+=s.bonusPct);return 1+t/100}function ds(e){return Object.keys((e==null?void 0:e.bloodCollection)??{}).length>=6?4:3}function Hn(e){return 1+Math.min(4,e.enshrined.length)*.08}function Vs(e){return 1+Math.min(4,e.enshrined.length)*.15}function Wo(e){return Ye(e)&&!e.intimidateUsedToday}function Ze(e,t,s){if(!gt.some(l=>l.id===s))return null;const i=!!(t!=null&&t.secretClues[s]),o=e.cluesThisRun.includes(s);if(i&&o)return null;o||e.cluesThisRun.push(s),t&&(t.secretClues[s]=!0);const n=gt.find(l=>l.id===s);return T(e,{k:"event",t:`获得商会密约：${n.title}`,v:0,journalOnly:!0}),n.title}function ts(e,t){const s=new Set(e.cluesThisRun);if(t)for(const[i,o]of Object.entries(t.secretClues))o&&s.add(i);return s.size}function ss(e){return W(e,"B0")||e.originStyle==="bookie"}function ws(e){return Ye(e)||e.originStyle==="bookie"?[50,120,260]:[30,80,150]}function Ms(e,t,s){var S;const i=me(e.day),o=e.originStyle==="bookie"?1.3:1,n=e.day===8||e.day===9?1.35:1,l=Vs(e),r=o*n*l,c=t.bought.some(L=>{var C;return((C=fe(e,L))==null?void 0:C.eff)==="escape"}),a=t.cls==="盗贼"||c,d=t.trait==="精明"||t.trait==="谨慎",p=t.bought.some(L=>re(e,L)>0)||!!((S=t.intel)!=null&&S.fake),f=p?.45:0,u=se(Math.min(i,Math.max(1,s)),1,i),h=a?.75:d?.45:0,b=[],v=W(e,"B4")?.5:0,g=t.trait==="自负"&&t.veraInvited?.4:0;for(let L=1;L<=i;L++){const C=Math.abs(L-u),G=L>u?C*.35:C*.2,y=2+f*(L<=u+1?1:.65)+h+G,_=se(Math.round((y*r+v+g)*10)/10,1.8,6.2),D=a?`庄家觉得这泥鳅死不了，押死第 ${L} 层爆冷高赔！（假货/响铃/假情报可锁死退路）`:p&&L<=u?`庄家被假货账面糊弄住了，押死第 ${L} 层赔率飙升！`:L===u?`热门死层 · 精准命中第 ${L} 层阵亡即派彩`:L>u?`深层冷门 · 押他撑过浅层最终折在第 ${L} 层`:`浅层爆冷 · 押他提前折在第 ${L} 层`;b.push({kind:"die_floor",floor:L,odds:_,label:`必死第 ${L} 层`,desc:D})}const m=a?1.2:d&&!p?1.32:1.85+(u>=3?.2:0),k=Math.max(1.15,Math.min(3.5,Math.round(m*(a?Math.min(1.15,r):r)*10)/10));return b.push({kind:"live",floor:0,odds:k,label:"活着走出高塔（含逃生）",desc:a?"庄家认出他爱脚底抹油，生还只给微薄赔率（翻车死了血亏本金）":"只要没死在塔里（含逃跑/卷轴）一律算赢！"}),b}function Wn(e,t,s,i){var n;if(!ss(e))return{ok:!1,err:"尚未修建【后门暗窗】"};if(e.day<=e.betPausedUntil)return{ok:!1,err:`地下盘口整顿中（第 ${e.betPausedUntil+1} 天重开）`};if(i<=0||e.cash<i)return{ok:!1,err:`金币不足 ${i}G`};const o=t.bought.some(l=>re(e,l)>0)||!!((n=t.intel)!=null&&n.fake);return e.cash-=i,e.activeBet={customerOid:t.oid,kind:s.kind,floor:s.floor,stake:i,odds:s.odds,label:s.label,usingFake:o},T(e,{k:"bet",t:`盘口押注「${s.label}」（${s.odds}×）`,v:-i}),{ok:!0}}function Vn(e,t,s){const i=e.activeBet;if(!i||i.customerOid!==t.customerOid)return null;e.activeBet=null;let o=!1;i.kind==="die_floor"?o=!t.alive&&t.deadFloor===i.floor:i.kind==="live"?o=t.alive:i.kind==="flee"&&(o=t.alive&&(t.fled||t.escaped));const n=o?Math.round(i.stake*i.odds):0;let l=0;if(o){e.cash+=n;const r=n-i.stake;if(e.betProfitTotal+=r,e.enshrined.length>0){const a=Vs(e),d=Math.round(n*((a-1)/a));d>0&&(e.trophyBonusGold=(e.trophyBonusGold??0)+d)}e.stats&&n>e.stats.maxSingleBetWin&&(e.stats.maxSingleBetWin=Math.round(n)),s&&(s.bestBetProfit=Math.max(s.bestBetProfit,e.betProfitTotal),s.bestBetProfit>=600&&(s.unlockedStyles.bookie=!0)),T(e,{k:"bet",t:`盘口命中「${i.label}」派彩`,v:n,note:`净赚 +${r}G`});const c=i.kind==="die_floor"&&i.usingFake?Ye(e)?14:24:10;e.betSuspect=se(e.betSuspect+c,0,100),e.betSuspect>=100&&(e.betAuditPending=!0)}else e.betSuspect=Math.max(0,e.betSuspect-15),W(e,"B4")&&(l=Math.max(1,Math.round(i.stake*.25)),e.cash+=l,T(e,{k:"bet",t:`密档局押空回扣（${i.label}）`,v:l}));return{won:o,stake:i.stake,payout:o?n:l,desc:o?`后巷暗窗递进沉甸甸的筹码袋：押「${i.label}」命中，派彩 +${n}G！`:l>0?`后巷盘口押「${i.label}」落空，但【暗巷密档局】替你要回 ${l}G 本金回扣！`:`后巷盘口押「${i.label}」落空，${i.stake}G 打了水漂。`}}function zn(e,t){if(!e.betAuditPending)return{ok:!1,msg:"无须处理"};const i=!!e.gollum.gear.g_smoke?90:180;return t==="bribe"?e.cash<i?{ok:!1,msg:`金币不足 ${i}G`}:(e.cash-=i,e.betSuspect=0,e.betAuditPending=!1,T(e,{k:"bet",t:"孝敬地下庄家平息假赛风波",v:-i}),{ok:!0,msg:`塞了 ${i}G 封口，庄家笑着继续开盘！`}):(e.betSuspect=0,e.betPausedUntil=e.day+2,e.betAuditPending=!1,T(e,{k:"bet",t:"盘口避风头停盘 2 天",v:0,journalOnly:!0}),{ok:!0,msg:"关上暗窗避风头 2 天，省下了封口费。"})}function Zn(e,t=Math.random){if(e.day<4)return 0;const s=me(e.day);return 1+Math.floor(t()*Math.max(1,s))}function Kn(e,t){var i,o,n;if(t.kind==="item")return t.eff==="ice_ward"&&((i=e.codex[3])!=null&&i[2])?{text:"3F破恐惧·易活",tone:"live"}:t.eff==="calm"&&((o=e.codex[7])!=null&&o[2]||(n=e.codex[9])!=null&&n[2])?{text:"破石化沉默",tone:"live"}:null;if(t.kind!=="weapon")return null;const s=me(e.day);for(let l=2;l<=s;l++){const r=e.codex[l];if(!r)continue;const c=ee[l-1];if(r[0]&&(t.cls.some(d=>d!=="甲"&&!!c.weak[d])||t.el!=="无"&&!!c.weak[t.el]||l===5&&t.perk==="lamp"))return{text:`${l}F克制·易活`,tone:"live"};if(r[1]&&(t.cls.every(d=>d==="甲"||!!c.res[d])||t.el!=="无"&&!!c.res[t.el]))return{text:`${l}F弹刀·易死`,tone:"dead"}}return null}function Qn(e,t,s=Math.random){const i=15+t*5;e.cash+=i,T(e,{k:"intel",t:`${t}层遗书卖给说书人稿费`,v:i});const{synthFloor:o,monsterName:n}=Es(e,1,s);return o&&n&&T(e,{k:"intel",t:`三份残页拼出第 ${o} 层【${n}】新情报`,v:0,journalOnly:!0}),{goldEarned:i,synthFloor:o}}function Yn(e,t=Math.random){if(e.day<6||e.day===28||t()>.42)return null;const s=t();if(s<.2){const i=ne(e).length>0,o=Ge(e)>0;let n="";if(!i&&!o){const l=++e.uidSeq;e.inv[l]={uid:l,id:"w1",dur:2,fake:0,out:!1,origin:"event",boughtDay:e.day},e.seenW.w1=!0,n="（还好灰爪从墙角灰堆里翻出 1 把免费【生锈匕首】救急！）"}return{kind:"stomachache",title:"货郎拉肚子请假 · 今日断货！",desc:`后门贴着一张皱巴巴的纸条：「昨晚吃馊肉饼拉虚脱了，今日停供一天！」今天只能盘活存货、假货或卖情报。${n}`,resolved:!0}}return s<.42?{kind:"mystery_sack",title:"货郎拎来一只神秘盲盒麻袋",desc:"「里头啥家伙我也没翻，55G 一口价摸盲盒，可能出破皮甲也可能爆紫装，概不退换！」",resolved:!1,sackBought:!1}:s<.62?{kind:"price_hike",title:"铁矿塌方 · 今日进货涨价 20%",desc:"货郎搓着手叹气：「铁矿塌了，今天全车涨价两成——掌柜也可以试着跟我砍一刀？」",resolved:!1,haggleDone:!1,priceMul:1.2}:s<.82?{kind:"buy2_get1",title:"尾货清仓 · 买满 2 件送消耗品！",desc:"货郎急着赶下个镇集市：今天只要进货 ≥ 2 件，免费白送 1 件随机保命消耗品！",resolved:!0}:{kind:"smuggler",title:"夜行走私商夹带孤品",desc:"货车最底层藏了一件提前流出的高阶/黑市尖货，已摆上今日货架！",resolved:!0}}function Xn(e,t){if(e.day<4)return{ok:!1,err:"第 4 天起开放留货订金"};const s=E[t];return s?e.reservedStockId===t?(e.reservedStockId=null,{ok:!0}):e.cash<10?{ok:!1,err:"金币不足 10G 订金"}:(e.cash-=10,e.reservedStockId=t,T(e,{k:"buy",t:`付订金留货「${s.name}」至明日`,v:-10}),{ok:!0}):{ok:!1,err:"无效商品"}}function Jn(e,t=Math.random){const s=e.morningEvent;if(!s||s.kind!=="mystery_sack"||s.sackBought)return{ok:!1,msg:"盲盒已不可购买"};if(e.cash<55)return{ok:!1,msg:"金币不足 55G"};e.cash-=55,s.sackBought=!0,s.resolved=!0;const i=t(),o=i<.25?1:i<.7?3:4,n=de.filter(a=>a.q===o&&!a.blackMarket),l=O(n.length?n:de,t),r=++e.uidSeq;e.inv[r]={uid:r,id:l.id,dur:l.dur,fake:0,out:!1,origin:"event",boughtDay:e.day,recycledCount:0},e.seenW[l.id]=!0,T(e,{k:"buy",t:`开盲盒麻袋抽中【${l.name}】`,v:-55});const c=l.q>=4?"血赚爆紫装！":l.q===3?"小赚一件精良货！":"哈哈开出个破烂，血亏！";return{ok:!0,goods:l,msg:`麻袋打开是【${l.name}】—— ${c}`}}function er(e,t,s=Math.random){const i=e.morningEvent;return!i||i.kind!=="price_hike"||i.haggleDone?{ok:!1,success:!1,msg:"今日已砍过价"}:(i.haggleDone=!0,i.resolved=!0,s()<.6?(i.priceMul=.8,{ok:!0,success:!0,msg:"嘴皮子奏效！货郎咬牙给你打全场 8 折！"}):(i.priceMul=1.2,t.length>1?{ok:!0,success:!1,msg:`货郎翻脸收走了【${t.pop().name}】，其余仍按原涨价卖！`}:{ok:!0,success:!1,msg:"货郎冷笑一声拒绝降价！"}))}function Vo(e,t=Math.random){var p;if(!e.skipTutor&&e.day<=5||e.skipTutor&&e.day<=2||e.day===28)return null;const s=e.rep<30?.95:.85;if(t()>s)return null;const i=e.rep>=60?.7:e.rep>=30?.5:.3,o=t()<i?"pos":"neg";if((p=e.salon)!=null&&p.unlocked&&t()<.28){const u=O([...[{id:"enc_vera_umbrella",title:"夜雨檐下借伞",speaker:"红灯沙龙头牌 · 绯红·薇拉",quote:"「掌柜还没打烊？外头雨大得很，借把伞给我回绯红阁吧——你手里那把真绸伞，还是顺手卖我那把沾灰破伞？」"},{id:"enc_vera_watch",title:"错寄柜台的香帕与金表",speaker:"绯红阁跑腿小厮",quote:"「坏了！刚把城南贵族老爷送薇拉小姐的情诗和一块沉甸甸的金怀表错塞进您门缝了！掌柜您看是原封送还，还是……」"},{id:"enc_vera_tease",title:"头牌的深夜挑衅",speaker:"红灯沙龙头牌 · 绯红·薇拉",quote:"「全城猎人都说黑店掌柜心比铁硬——怎么，就不怕哪天我也把你名字写进沙龙的账本里？」（蕾丝扇轻点柜台）"}]],t);return e.seenEncounters[u.id]=(e.seenEncounters[u.id]??0)+1,{id:u.id,polarity:"pos",title:u.title,speaker:u.speaker,cls:"法师",trait:"精明",quote:u.quote,resolved:!1,meta:{}}}const n=e.roster.filter(f=>f.dead),l=ne(e),r=l.filter(f=>f.origin==="recovered"),c=xs.filter(f=>!(f.polarity!==o||f.id==="enc_avenger"&&n.length===0||f.id==="enc_noble_flex"&&l.length===0||f.id==="enc_alchemist_swap"&&r.length===0||f.id==="enc_bard_hype"&&l.length===0||f.id==="enc_dark_bounty"&&e.customers.length===0)),a=c.length?O(c,t):O(xs.filter(f=>f.id==="enc_veteran_pawn"||f.id==="enc_thug_extort"),t);e.seenEncounters[a.id]=(e.seenEncounters[a.id]??0)+1;const d={id:a.id,polarity:a.polarity,title:a.title,speaker:a.speaker,cls:a.cls,trait:a.trait,quote:"",resolved:!1,meta:{}};if(a.id==="enc_veteran_pawn"){const f=de.filter(h=>h.q===3&&!h.blackMarket&&h.kind!=="item"),u=O(f,t);d.meta={goodsId:u.id,price:Math.round(u.cost*.35)},d.quote=`「嘘……刚从塔底摸出件【${u.name}】，急着换酒钱。掌柜压价 ${d.meta.price}G 拿走，或者实诚点给 ${Math.round(u.cost*.65)}G 我附赠一条深层情报？」`}else if(a.id==="enc_bard_hype"){const f=O(l,t),u=E[f.id];d.meta={goodsId:u.id,price:75},d.quote=`「给 75G 润笔费，今晚我在酒馆唱一曲《${u.name}一刀劈裂石像鬼》，明天大侠们抢着加价 35% 买！」`}else if(a.id==="enc_noble_flex"){const f=[...l].sort((b,v)=>{var g,m;return(((g=E[v.id])==null?void 0:g.cost)??0)-(((m=E[b.id])==null?void 0:m.cost)??0)})[0],u=E[f.id],h=Math.round(u.cost*2.15);d.meta={goodsId:String(f.uid),price:h},d.quote=`「别拿寒酸货糊弄本少爷！架上那件【${u.name}】看着挺派头，我出 ${h}G 立刻包走，绝不验货！」`}else if(a.id==="enc_alchemist_swap"){const f=O(r,t),u=E[f.id];d.meta={goodsId:String(f.uid)},d.quote=`「你架上那件沾灰回收的【${u.name}】煞气十足，换我两瓶保命消耗品如何？」`}else if(a.id==="enc_banner_gift")d.quote="「全靠上次从您这儿买的货救了我一命！兄弟们凑了 90G 谢礼送来，掌柜快收下！」";else if(a.id==="enc_black_robe"){const f=O(de.filter(u=>u.blackMarket),t);d.meta={goodsId:f.id,price:Math.round(f.cost*.7),clueId:"clue_veteran"},d.quote=`「听说你胃口不小……这把黑市违禁的【${f.name}】只要 ${d.meta.price}G，里头还夹着半张商会密约。」`}else if(a.id==="enc_avenger"){const f=O(n,t),u=f.known?f.name:`倒在 ${f.deadFloor} 层的兄弟`;d.meta={victimName:u},d.quote=`「我亲戚【${u}】前两天刚买了你的家伙，怎么惨死在塔里尸骨无存？！今天必须给个说法！」`}else if(a.id==="enc_auditor_tip"){const f=e.customers.find(u=>!u.done&&!u.champ);f&&(f.auditor=!0,e.gollum.toothTask==="scout"&&(f.auditorFlagged=!0)),d.quote="街口传来急促哨声——「商会暗访打假员混进今天客流里了！识破卖真货有重赏，误卖假货当场重罚！」",d.resolved=!0,d.resultText=f!=null&&f.auditorFlagged?`金牙放风提前标红了暗访员（${f.cls}·${f.trait}）！千万别卖他假货！`:"小心辨认今天客人里的暗访便衣（老实卖真货即可安然过关）！"}else if(a.id==="enc_loan_shark")d.quote="「掌柜救命！我钱袋让人摸了，能不能先签卖身契赊把武器进塔？活着出来还 1.8 倍，死了这枚 95G 祖传金戒归你！」";else if(a.id==="enc_thug_extort"){const f=e.gollum.gear.g_smoke?45:90;d.meta={price:f},d.quote=`「黑蛇帮收平安费！掏 ${f}G 买个清净，不然明天往你门板上泼臭水！」`}else a.id==="enc_dark_bounty"?d.quote="「暗巷金主出 220G 暗花，买今天任意一位进塔大侠的命——只要今天有人死在 2 层以上，赏金立刻从后门塞进来！」":d.quote="「隔壁新开了家良心铁匠铺，正满街编排你卖的是死人回收货呢！」";return d}function tr(e,t){var i,o,n,l;const s=Ye(e);if(t.id==="enc_veteran_pawn"){const r=((i=t.meta)==null?void 0:i.price)??30,c=Math.round(r*1.85);return[{key:"low",label:`压价狠收（−${r}G）`,sub:"血赚捡漏精良货",tone:"main",disabled:e.cash<r},{key:"fair",label:`实诚收货（−${c}G）`,sub:"得货 + 免费深层情报 + 线索",tone:"ghost",disabled:e.cash<c},{key:"skip",label:"轰出门",sub:"不花一分钱",tone:"ghost"}]}if(t.id==="enc_bard_hype")return[{key:"buy",label:"掏 75G 买酒馆热搜",sub:"指定武器今日溢价 +35%",tone:"main",disabled:e.cash<75},{key:"skip",label:"省点铜板",sub:"婉拒离开",tone:"ghost"}];if(t.id==="enc_noble_flex")return[{key:"sell",label:`直接高价卖他（+${((o=t.meta)==null?void 0:o.price)??100}G）`,sub:"不验货秒成交！",tone:"stamp"},{key:"honest",label:"实话实说不坑他",sub:"风评 +2",tone:"ghost"}];if(t.id==="enc_alchemist_swap")return[{key:"swap",label:"拿回收旧货换 2 件保命耗材",sub:"稳赚高阶药水/符咒",tone:"main"},{key:"skip",label:"留着旧货自己卖",sub:"谢绝离开",tone:"ghost"}];if(t.id==="enc_banner_gift")return[{key:"cash",label:"笑纳谢礼（+90G · 风评 +2）",sub:"名利双收",tone:"main"},{key:"rep",label:"假装清高推辞",sub:"风评 +5 · 下位客人钱袋 +25%",tone:"ghost"}];if(t.id==="enc_black_robe"){const r=((n=t.meta)==null?void 0:n.price)??80;return[{key:"buy",label:`买下黑市诅咒孤品（−${r}G）`,sub:"得黑市武器 + 商会密约线索",tone:"stamp",disabled:e.cash<r},{key:"skip",label:"太邪门，不要",sub:"安全婉拒",tone:"ghost"}]}if(t.id==="enc_avenger"){const r=[{key:"recruit",label:"骗他也买把剑进塔报仇！",sub:"把复仇者加入今日待客队列！",tone:"stamp"},{key:"pay",label:"塞 65G 抚恤金封口",sub:"风评 +1",tone:"ghost",disabled:e.cash<65},{key:"shrug",label:"摊手“概不退换”",sub:"不花钱 · 风评 −2",tone:"ghost"}];return s&&r.unshift({key:"scare",label:"【黑道威慑】拍桌瞪眼吓跑",sub:"风评 ≤35 专属 · 零代价轰走！",tone:"dark"}),r}if(t.id==="enc_loan_shark")return[{key:"loan",label:"签卖身契赊把武器进塔！",sub:"活着双倍还钱，死了金戒 +95G 归你",tone:"stamp",disabled:!ne(e).some(c=>{var a;return((a=E[c.id])==null?void 0:a.kind)==="weapon"})},{key:"skip",label:"本店概不赊账",sub:"轰出门",tone:"ghost"}];if(t.id==="enc_thug_extort"){const r=((l=t.meta)==null?void 0:l.price)??90,c=[{key:"pay",label:`破财消灾（−${r}G）`,sub:"相安无事",tone:"ghost",disabled:e.cash<r},{key:"trick",label:"送他一把破剑忽悠去闯塔",sub:"把泼皮加入队列送去送死！",tone:"stamp"},{key:"resist",label:"硬扛不给",sub:"风评 −3",tone:"ghost"}];return s&&c.unshift({key:"scare",label:"【黑道教父】反手亮黑蛇帮关系",sub:"零代价吓退，反收 35G 孝敬！",tone:"dark"}),c}return t.id==="enc_vera_umbrella"?[{key:"silk",label:"递上干净真绸伞护送一程",sub:"免费提前刷新 1 封【绯红邀请函】（未满上限）+ 风评 +2",tone:"main"},{key:"junk_sell",label:"顺手兜售一把沾灰破旧油纸伞",sub:"薇拉掩扇轻笑“连我都算计” · 直接赏你 +120G！",tone:"stamp"}]:t.id==="enc_vera_watch"?[{key:"return_watch",label:"原封不动送还绯红阁",sub:"0 花费换取【权贵枕边黑料】×1 + 风评 +2",tone:"main"},{key:"pawn_watch",label:"昧下金怀表转手卖黑市！",sub:"立刻套现 +200G（风评 −2）",tone:"stamp"}]:t.id==="enc_vera_tease"?[{key:"invite_back",label:"“那请薇拉小姐常来后门查账”",sub:"获赠【绯红邀请函】×1（已满则改赏 +90G）",tone:"stamp"},{key:"business_only",label:"“各赚各的钱，谁也别欠谁”",sub:"今日全客讲价气氛松快 + 现金 +75G",tone:"main"}]:t.id==="enc_dark_bounty"?[{key:"accept",label:"接下 220G 暗花黑单！",sub:"今日只要有客人死于 2F 以上即领 220G",tone:"stamp"},{key:"skip",label:"不接买命钱",sub:"风评 +2",tone:"ghost"}]:[{key:"sabotage",label:"花 70G 派小咕噜半夜涂黑他招牌",sub:"反涨风评 +3",tone:"main",disabled:e.cash<70},{key:"ignore",label:"随他嚼舌根",sub:"风评 −2",tone:"ghost"}]}function sr(e,t,s,i=Math.random){var l,r,c,a,d,p,f,u,h,b,v;const o=e.dailyEncounter;if(!o||o.resolved)return{ok:!1,msg:"该事件已处理"};o.resolved=!0;const n=()=>{const g=me(e.day),m=[];for(let S=1;S<=g;S++){const L=e.codex[S]??[!1,!1,!1];for(let C=0;C<3;C++)L[C]||m.push({f:S,i:C})}if(!m.length)return null;const k=O(m,i);return e.codex[k.f]||(e.codex[k.f]=[!1,!1,!1]),e.codex[k.f][k.i]=!0,k.f};if(o.id==="enc_veteran_pawn"){const g=((l=o.meta)==null?void 0:l.goodsId)??"w6",m=E[g],k=((r=o.meta)==null?void 0:r.price)??Math.round(m.cost*.35),S=Math.round(k*1.85);if(t==="low"||t==="fair"){const L=t==="low"?k:S;if(e.cash<L)return o.resolved=!1,{ok:!1,msg:"金币不足"};e.cash-=L;const C=++e.uidSeq;e.inv[C]={uid:C,id:m.id,dur:Math.max(2,m.dur-(t==="low"?1:0)),fake:0,out:!1,origin:"event",boughtDay:e.day},e.seenW[m.id]=!0,T(e,{k:"event",t:`老兵典当收进【${m.name}】`,v:-L});let G="";if(t==="fair"){const y=n(),_=Ze(e,s,"clue_veteran");y&&(G+=`并套出第 ${y} 层情报！`),_&&(G+=`还意外发现【${_}】！`)}return o.resultText=`以 ${L}G 收进【${m.name}】${G}`,{ok:!0,msg:o.resultText}}return o.resultText="老兵叹了口气，转身消失在雾里。",{ok:!0,msg:o.resultText}}if(o.id==="enc_bard_hype"){if(t==="buy"){if(e.cash<75)return o.resolved=!1,{ok:!1,msg:"金币不足 75G"};e.cash-=75,e.hypedGoodsId=((c=o.meta)==null?void 0:c.goodsId)??null;const g=((a=E[e.hypedGoodsId??""])==null?void 0:a.name)??"货品";return T(e,{k:"event",t:`雇诗人炒作【${g}】热搜`,v:-75}),o.resultText=`全城酒馆都在传颂【${g}】神威——今日该货建议价 +35%！`,{ok:!0,msg:o.resultText}}return o.resultText="诗人耸耸肩去隔壁讨酒喝了。",{ok:!0,msg:o.resultText}}if(o.id==="enc_noble_flex"){if(t==="sell"){const g=Number((d=o.meta)==null?void 0:d.goodsId),m=e.inv[g],k=m?E[m.id]:void 0,S=((p=o.meta)==null?void 0:p.price)??100;return!m||m.out||!k?(o.resultText="那件货刚被卖走了，贵族公子撇了撇嘴拂袖离去。",{ok:!0,msg:o.resultText}):(delete e.inv[g],e.cash+=S,e.soldW[k.id]=(e.soldW[k.id]??0)+1,T(e,{k:"sell",t:`贵族公子高价扫走【${k.name}】`,v:S}),o.resultText=`贵族公子满意地拎着【${k.name}】走了，留下一袋 +${S}G！`,{ok:!0,msg:o.resultText})}return I(e,2,"对贵族公子坦诚相待"),o.resultText="贵族公子赞你是个老实掌柜（风评 +2）。",{ok:!0,msg:o.resultText}}if(o.id==="enc_alchemist_swap"){if(t==="swap"){const g=Number((f=o.meta)==null?void 0:f.goodsId),m=e.inv[g];if(!m||m.out)return o.resultText="那件回收旧货已经卖掉了，炼金匠摇头离开。",{ok:!0,msg:o.resultText};delete e.inv[g];const k=de.filter(L=>L.kind==="item"&&L.q>=3),S=[];for(let L=0;L<2;L++){const C=O(k,i),G=++e.uidSeq;e.inv[G]={uid:G,id:C.id,dur:1,fake:0,out:!1,origin:"event",boughtDay:e.day},e.seenW[C.id]=!0,S.push(C.name)}return T(e,{k:"event",t:`炼金匠以旧换新得 ${S.join("+")}`,v:0,journalOnly:!0}),o.resultText=`用沾灰旧货换得【${S.join("、")}】！`,{ok:!0,msg:o.resultText}}return o.resultText="炼金匠收起药箱告辞。",{ok:!0,msg:o.resultText}}if(o.id==="enc_banner_gift")return t==="cash"?(e.cash+=90,I(e,2,"幸存老客登门送谢礼"),T(e,{k:"event",t:"幸存老客送锦旗谢礼",v:90}),o.resultText="收下 90G 谢礼并挂起锦旗（风评 +2）！"):(I(e,5,"婉拒谢礼博得美名"),e.nextPurseBonus=Math.max(e.nextPurseBonus,.25),o.resultText="你故作淡然推回礼金，围观人群大赞义商（风评 +5，下客钱袋 +25%）！"),{ok:!0,msg:o.resultText};if(o.id==="enc_black_robe"){if(t==="buy"){const g=((u=o.meta)==null?void 0:u.price)??80,m=E[((h=o.meta)==null?void 0:h.goodsId)??"w13"];if(e.cash<g)return o.resolved=!1,{ok:!1,msg:"金币不足"};e.cash-=g;const k=++e.uidSeq;e.inv[k]={uid:k,id:m.id,dur:m.dur,fake:0,out:!1,origin:"event",boughtDay:e.day},e.seenW[m.id]=!0,T(e,{k:"buy",t:`黑袍人处收进【${m.name}】`,v:-g});const S=Ze(e,s,"clue_veteran");return o.resultText=`入手黑市孤品【${m.name}】！${S?`还夹出【${S}】！`:""}`,{ok:!0,msg:o.resultText}}return o.resultText="黑袍人冷笑一声退回阴影。",{ok:!0,msg:o.resultText}}if(o.id==="enc_avenger"){if(t==="scare")o.resultText="你猛拍橡木柜台露出墙上的凶器，复仇者脸色发白夺门而逃！";else if(t==="pay"){if(e.cash<65)return o.resolved=!1,{ok:!1,msg:"金币不足 65G"};e.cash-=65,I(e,1,"破财抚恤死者家属"),T(e,{k:"event",t:"抚恤死者家属封口费",v:-65}),o.resultText="塞了 65G 抚恤金平息风波（风评 +1）。"}else if(t==="recruit"){const g=Fe(e,"剑士","自负",0,i),m=ft(e,g);m.purse=Math.round(m.purse*1.15),m.avengingFor=(b=o.meta)==null?void 0:b.victimName,e.customers.push(m),o.resultText="三言两语忽悠成功！红眼复仇者气冲冲排进了今天买剑队列——送他们一家团聚！"}else I(e,-2,"冷血甩锅死者家属"),o.resultText="你指着“出门概不退换”的木牌耸了耸肩（风评 −2）。";return{ok:!0,msg:o.resultText}}if(o.id==="enc_loan_shark"){if(t==="loan"){const g=ne(e).find(L=>{var C;return((C=E[L.id])==null?void 0:C.kind)==="weapon"});if(!g)return o.resolved=!1,{ok:!1,msg:"架上没有武器可赊"};const m=E[g.id],k=Fe(e,"盗贼","贪婪",0,i),S=ft(e,k);return S.purse=0,S.bought.push(g.uid),g.out=!0,S.loanDeal={amount:Math.round(m.cost*2.4),collateral:95,goodsName:m.name},e.customers.push(S),T(e,{k:"loan",t:`签卖身契赊出【${m.name}】`,v:0,journalOnly:!0}),o.resultText=`签下高利贷契约！亡命徒已拿着【${m.name}】排在队尾，点他可直接送进塔验结果！`,{ok:!0,msg:o.resultText}}return o.resultText="你把穷鬼赶出了店门。",{ok:!0,msg:o.resultText}}if(o.id==="enc_thug_extort"){const g=((v=o.meta)==null?void 0:v.price)??90;if(t==="scare")e.cash+=35,T(e,{k:"event",t:"黑道威名反收泼皮孝敬",v:35}),o.resultText="刀疤泼皮认出你就是暗街大人物，当场赔笑奉上 +35G 孝敬！";else if(t==="pay"){if(e.cash<g)return o.resolved=!1,{ok:!1,msg:`金币不足 ${g}G`};e.cash-=g,T(e,{k:"event",t:"交黑蛇帮平安费",v:-g}),o.resultText=`交了 ${g}G 买个清净。`}else if(t==="trick"){const m=Fe(e,"盗贼","自负",0,i),k=ft(e,m);e.customers.push(k),o.resultText="你吹得天花乱坠，刀疤泼皮居然心动打算买把家伙自己去闯塔发财！已加入今日队列。"}else I(e,-3,"门口遭黑蛇帮泼脏水"),o.resultText="泼皮骂骂咧咧往招牌泼了桶臭水（风评 −3）。";return{ok:!0,msg:o.resultText}}if(o.id==="enc_vera_umbrella"){const g=xe(e);return t==="silk"?(I(e,2,"雨夜赠伞红灯头牌"),g.invites<Te?(g.invites+=1,o.resultText="薇拉接过伞回头一笑，指尖留下一封带着玫瑰火漆的【绯红邀请函】（+1 封，风评 +2）！",T(e,{k:"event",t:"夜雨赠伞薇拉 · 获绯红邀请函",v:0,journalOnly:!0})):(e.cash+=85,o.resultText="薇拉笑称你抽屉里邀请函还满着呢，顺手塞给你 +85G 茶水礼（风评 +2）！",T(e,{k:"event",t:"夜雨赠伞薇拉 · 茶水回礼",v:85}))):(e.cash+=120,T(e,{k:"event",t:"雨夜兜售破伞给薇拉 · 获赏金",v:120}),o.resultText="薇拉掩扇笑得花枝乱颤：“掌柜真是连我都敢坑！”临走往柜台拍下 +120G 赏钱！"),{ok:!0,msg:o.resultText}}if(o.id==="enc_vera_watch"){if(t==="return_watch"){I(e,2,"原物奉还绯红阁贵重金表");const g=bt(e,"归还错寄金怀表","薇拉赞你守规矩，顺手把那位贵族老爷在沙龙的丑闻账条送了你！","sec_senate");g||(e.cash+=110),o.resultText=g?"薇拉欣然收下金表，回赠你 1 份【权贵枕边黑料】（风评 +2）！":"黑料抽屉已满，薇拉改塞给你 +110G 跑腿赏金（风评 +2）！"}else e.cash+=200,I(e,-2,"私吞错寄金怀表转卖黑市"),T(e,{k:"event",t:"黑市脱手错寄金怀表",v:200}),o.resultText="后门暗巷立刻收走了金怀表，净赚 +200G（风评 −2）！";return{ok:!0,msg:o.resultText}}if(o.id==="enc_vera_tease"){const g=xe(e);return t==="invite_back"?g.invites<Te?(g.invites+=1,o.resultText="薇拉挑眉轻笑，往账本里夹进 1 封【绯红邀请函】：“一言为定，明天看掌柜好戏。”"):(e.cash+=90,T(e,{k:"event",t:"薇拉深夜赏茶水金",v:90}),o.resultText="薇拉拍下 +90G 笑道：“香帕都囤满啦，先拿这笔茶钱去进尖货吧！”"):(e.cash+=75,T(e,{k:"event",t:"与绯红阁各赚各钱分红",v:75}),e.dailyFlavor&&(e.dailyFlavor.fx="hangover_tol"),o.resultText="薇拉举扇致意，结清 +75G 沙龙引流茶钱，今日全店讲价也分外松快！"),{ok:!0,msg:o.resultText}}if(o.id==="enc_dark_bounty")return t==="accept"?(e.darkBounty={active:!0,reward:220,done:!1},o.resultText="接下暗花黑单！今天只要有任意一位客人死在第 2 层及以上，立刻结算 +220G 暗花！"):(I(e,2,"拒绝地下买命暗花"),o.resultText="你摆手拒绝了这单买命钱（风评 +2）。"),{ok:!0,msg:o.resultText};if(t==="sabotage"){if(e.cash<70)return o.resolved=!1,{ok:!1,msg:"金币不足 70G"};e.cash-=70,I(e,3,"小咕噜半夜抹黑对手招牌"),T(e,{k:"event",t:"抹黑竞争对手招牌",v:-70}),o.resultText="灰爪连夜把隔壁招牌涂成了“欠债跑路”，客流全回了你这儿（风评 +3）！"}else I(e,-2,"隔壁铺子散播流言"),o.resultText="街坊嘀咕了两天（风评 −2）。";return{ok:!0,msg:o.resultText}}function os(e,t){return vt[t].reqUps.some(i=>W(e,i))}function or(e,t,s){const i=e.inv[t];if(!i||i.out)return{ok:!1,err:"货品不在架上",paid:0};const o=E[i.id];if(!o||o.kind==="item")return{ok:!1,err:"消耗品无法魔改",paid:0};if(s===null)return i.mod=void 0,{ok:!0,paid:0};if(!os(e,s))return{ok:!1,err:vt[s].reqText,paid:0};if(i.mod===s)return{ok:!0,paid:0};const n=vt[s],l=s==="wax"&&(e.freeWaxUses??0)>0,r=l?0:W(e,"C3")?Math.round(n.cost*.5):n.cost;return e.cash<r?{ok:!1,err:`金币不足（需 ${r}G）`,paid:0}:(l&&(e.freeWaxUses=Math.max(0,(e.freeWaxUses??1)-1)),e.cash-=r,i.mod=s,T(e,{k:"mod",t:`魔改「${n.name}」（${o.name}）${l?"（收集奖励免费）":""}`,v:-r,journalOnly:r===0}),{ok:!0,paid:r})}function ir(e,t,s,i){const o=e.inv[t];if(!o)return null;const n=E[o.id];if(!n||n.kind!=="weapon"||n.q<3)return null;if(o.kills=(o.kills??0)+1,o.victims=[...o.victims??[],s].slice(-6),e.stats){const a=e.stats.mostLethalWeapon;(!a||o.kills>=a.kills)&&(e.stats.mostLethalWeapon={name:n.name,kills:o.kills,victims:[...o.victims]})}e.originStyle==="blade_smith"&&(o.bonusAtk=(o.bonusAtk??0)+4);const l=W(e,"D3")?3:4,r=o.bloodStage??0;let c=r;if(o.kills>=l?c=2:o.kills>=2&&(c=1),c===2&&i){i.everAwakenedWeapon=!0,i.unlockedStyles.blade_smith=!0,i.bloodCollection||(i.bloodCollection={});const a=i.bloodCollection[n.id];i.bloodCollection[n.id]={id:n.id,name:n.name,bestKills:Math.max(o.kills,(a==null?void 0:a.bestKills)??0),firstSeason:(a==null?void 0:a.firstSeason)??e.season,victims:[...o.victims??[]]}}return c>r?(o.bloodStage=c,en(e,t,n.name,c),{name:n.name,stage:c,kills:o.kills}):null}function po(e,t,s){const i=e.inv[t];if(!i||i.out)return{ok:!1,err:"该武器不在货架上"};const o=E[i.id];if(!o||(i.bloodStage??0)<2)return{ok:!1,err:"仅已觉醒的【传世凶器】可挂墙供奉"};const n=ds(s);if(e.enshrined.length>=n)return{ok:!1,err:`本季凶器展墙已挂满 ${n} 件（跨季收集 6 件不同凶器可扩至 4 格）`};const l=`《嗜血·${o.name}》`,r={uid:i.uid,id:o.id,name:l,season:e.season,kills:i.kills??4,victims:i.victims??[],mod:i.mod};if(delete e.inv[t],e.enshrined.push(r),s){s.museum.unshift(r),s.museum.length>24&&s.museum.pop(),s.everAwakenedWeapon=!0,s.unlockedStyles.blade_smith=!0,s.bloodCollection||(s.bloodCollection={});const c=s.bloodCollection[o.id];s.bloodCollection[o.id]={id:o.id,name:o.name,bestKills:Math.max(r.kills,(c==null?void 0:c.bestKills)??0),firstSeason:(c==null?void 0:c.firstSeason)??e.season,victims:[...r.victims]}}return T(e,{k:"event",t:`供奉镇店凶器 ${l} 上墙`,v:0,note:"全客钱袋+8% · 盘口赔率+15%",journalOnly:!0}),{ok:!0,title:l}}function nr(e,t){if(!W(e,"A4"))return{ok:!1,msg:"尚未修建白道【赏金茶座】"};const s=e.teaUsedToday??0;if(s>=2)return{ok:!1,msg:"今日热茶已奉完 2 壶，明日再来"};if(t.teaServed)return{ok:!1,msg:"这位客人已经喝过茶啦"};e.teaUsedToday=s+1,t.teaServed=!0;const i=e.roster.find(n=>n.rid===t.rid);let o;return i&&!i.known&&(Et(e,t),o=i.name),T(e,{k:"misc",t:`赏金茶座奉茶拉家常${o?`（套出真名：${o}）`:""}`,v:0,journalOnly:!0}),{ok:!0,revealedName:o,msg:o?`一壶红茶下肚，他笑呵呵报出大名【${o}】！本单讲价容差 +25%，活着回来再赏 +25G！`:"一壶红茶拉近了交情！本单讲价容差 +25%，活着回来再赏 +25G 与 +1 风评！"}}function rr(e,t){if(!W(e,"C4"))return{ok:!1,msg:"尚未修建黑道【地下验尸房】"};if((e.reforgeUsedToday??0)>=1)return{ok:!1,msg:"今日黑心续命已用过 1 次"};const s=e.inv[t];if(!s||s.out)return{ok:!1,msg:"货品不在架上"};const i=E[s.id];return!i||i.kind==="item"?{ok:!1,msg:"消耗品无法敲直续命"}:s.dur>1?{ok:!1,msg:"仅剩 1 点耐久的濒碎装备才需要续命"}:(e.reforgeUsedToday=(e.reforgeUsedToday??0)+1,s.dur+=1,s.reforged=!0,T(e,{k:"mod",t:`地下验尸房黑心续命【${i.name}】（耐久 1→2）`,v:0,journalOnly:!0}),{ok:!0,msg:`敲直刷漆完毕！【${i.name}】耐久 1→2（虽实攻微降 10%，但外表崭新照卖高价！）`})}function lt(e){return e.skipTutor||e.day>=5}function lr(e,t){const s=Dn[t];return s?e.gollum.gear[t]?{ok:!1,err:"小咕噜已经装备了"}:e.cash<s.cost?{ok:!1,err:`金币不足（还差 ${s.cost-Math.round(e.cash)}G）`}:(e.cash-=s.cost,e.gollum.gear[t]=!0,T(e,{k:"gollum",t:`给${s.ownerName}买【${s.name}】`,v:-s.cost}),{ok:!0,name:s.name}):{ok:!1,err:"无效道具"}}function ar(e,t){if(!e.gollum.gear.g_horn)return{ok:!1,err:"尚未购买【红漆大喇叭】"};if(e.gollum.loudUsedToday)return{ok:!1,err:"今天已经喊过一轮特卖了"};const s=e.inv[t];return!s||s.out?{ok:!1,err:"货品不在架上"}:(e.gollum.loudUsedToday=!0,e.gollum.freeBoostUid=t,{ok:!0})}function dr(e,t=Math.random){if(!lt(e))return[];const s=[],i=e.gollum;if(i.pawTask==="scavenge"){const n=!!i.gear.g_cart,l=25+Math.floor(t()*45),r=n?l*2:l;e.cash+=r,T(e,{k:"gollum",t:"灰爪塔底捡破烂换钱",v:r}),s.push(`灰爪从塔底砖缝掏回 +${r}G 散碎铜板`);const c=n?.55:.25;if(t()<c){const a=de.filter(f=>!f.blackMarket&&(n?f.q===2||f.q===3:f.q<=2)),d=O(a,t),p=++e.uidSeq;e.inv[p]={uid:p,id:d.id,dur:Math.max(1,d.dur-1),fake:0,out:!1,origin:"recovered",boughtDay:e.day,recycledCount:1},e.seenW[d.id]=!0,s.push(`还顺手拖回一件二手【${d.name}】！`)}}else i.pawTask==="flyer"&&(i.extraGreedTomorrow=!0,s.push("灰爪趁夜在暗巷贴满黑广告——明天将多来 1 位贪婪肥羊！"));const o=!!i.gear.g_coat;if(i.toothTask==="polish"){const n=i.gear.g_goldteeth?3:2;I(e,n,"金牙在街坊替铺子说好话"),s.push(`金牙满街吹嘘你家铺子稳当（风评 +${n}）`)}else if(i.toothTask==="eavesdrop"){const n=o?1:.55;if(t()<n){const l=me(e.day),r=[];for(let c=1;c<=l;c++){const a=e.codex[c]??[!1,!1,!1];for(let d=0;d<3;d++)a[d]||r.push({f:c,i:d})}if(r.length){const c=O(r,t);e.codex[c.f]||(e.codex[c.f]=[!1,!1,!1]),e.codex[c.f][c.i]=!0,T(e,{k:"gollum",t:`金牙${o?"穿风衣":""}偷听到第 ${c.f} 层情报`,v:0,journalOnly:!0}),s.push(`金牙${o?"裹着假胡子风衣混进酒馆，100% ":""}套出第 ${c.f} 层【${ee[c.f-1].name}】新情报！`)}else e.cash+=40,T(e,{k:"gollum",t:"金牙酒馆倒卖多余怪物八卦",v:40}),s.push("已开放楼层情报已全满！金牙顺手把酒馆八卦卖给说书人赚回 +40G！")}else s.push("金牙蹲酒馆桌底听了一晚上，醉汉光吹牛没漏出干货（穿上【假胡子与风衣】可 100% 套出情报）")}else if(i.toothTask==="scout"&&o){const{synthFloor:n,monsterName:l}=Es(e,1,t),r=n&&l?`（凑齐 3 份残页，拼出第 ${n} 层【${l}】新情报！）`:"";T(e,{k:"gollum",t:"金牙穿风衣放风顺手摸回情报残页",v:0,journalOnly:!0}),s.push(`金牙穿着【假胡子与风衣】放风归来，顺手摸回 1 份情报残页（现 ${e.intelScrap}/3）${r}`)}return s}function cr(e,t){if(e.actBanner=null,e.day===8)e.actBanner={day:8,title:"第一幕高潮 · 全城悬赏淘金节！",desc:"连开两天！全城赏金猎人涌向锁妖塔：每日客流 +1、钱袋 +20%，地下生死盘口赔率整体 ×1.35！"};else if(e.day===16){e.actBanner={day:16,title:"第二幕高潮 · 商会严打紧缩期（D16–D18）！",desc:"连查三天！全街验货警惕 +10%、假货被抓加罚 60G；但真货售价 +18%，侥幸蒙混的假货更是暴利 +20%，还有便衣暗访混入客流！"};const s=e.customers.find(i=>!i.done&&!i.champ);s&&(s.auditor=!0,e.gollum.toothTask==="scout"&&(s.auditorFlagged=!0))}else if(e.day===24){const s=Ze(e,t,"clue_act3");e.actBanner={day:24,title:"第三幕高潮 · 宿敌清算狂热期（D24–D26）！",desc:`连嗨三天！全员钱袋 +25%、阵亡掉落金币 +25%，最后七天终局冲刺拉满！${s?`（意外截获【${s}】！）`:""}`}}}function ur(e){if(e.day<10)return{ok:!1,msg:"第 10 天起开放打点酒馆风声"};if(e.bribeUsedDay===e.day)return{ok:!1,msg:"今天已经打点过酒馆了"};if(e.cash<240)return{ok:!1,msg:"金币不足 240G"};e.cash-=240,e.bribeUsedDay=e.day;const s=me(e.day);let i=Math.max(1,e.hotIntelFloor||1),o=-1;for(let l=s;l>=1;l--){const r=e.codex[l],c=r?r.filter(Boolean).length:0;c>o&&(o=c,i=l)}e.hotIntelFloor=i;let n=0;for(const l of e.customers)l.done||(l.purse=Math.round(l.purse*1.15),n++);return T(e,{k:"misc",t:`打点酒馆炒热第 ${i} 层并招揽肥客`,v:-240}),{ok:!0,msg:`酒馆说书人开始猛吹第 ${i} 层！今日热点已切换，且 ${n} 位未接待客人钱袋 +15%！`}}function hr(e,t=Math.random){if(e.day<12)return{ok:!1,msg:"第 12 天起开放暗巷私炉秘铸"};if(e.commissionLastDay&&e.day-e.commissionLastDay<3)return{ok:!1,msg:`铁匠炉火冷却中（第 ${e.commissionLastDay+3} 天可再订）`};if(e.cash<650)return{ok:!1,msg:"金币不足 650G"};const i=de.filter(l=>(l.kind==="weapon"||l.kind==="armor")&&l.q>=4&&(!l.minDay||l.minDay<=e.day+4)),o=O(i.length?i:de.filter(l=>l.q>=3),t);e.cash-=650,e.commissionLastDay=e.day;const n=++e.uidSeq;return e.inv[n]={uid:n,id:o.id,dur:o.dur+1,fake:0,out:!1,origin:"event",boughtDay:e.day,recycledCount:0,cond:"fine"},e.seenW[o.id]=!0,T(e,{k:"buy",t:`私炉秘铸顺手尖货【${o.name}】`,v:-650}),{ok:!0,goodsName:o.name,msg:`暗巷大师秘密送来顺手【${o.name}】（耐久 +1），已摆上货架！`}}function pr(e){const s=e.champTrainCount??0;if(s>=2)return{ok:!1,msg:"本季最多私下特训 2 次"};if(e.cash<460)return{ok:!1,msg:"金币不足 460G"};const i=(e.champ?e.roster.find(o=>o.rid===e.champ.rid&&!o.dead):void 0)??[...e.roster].filter(o=>!o.dead&&o.streak>=2).sort((o,n)=>n.streak-o.streak||n.grow-o.grow)[0];if(!i)return{ok:!1,msg:"尚无连胜 ≥ 2 的常客或封存冠军可供特训"};e.cash-=460,e.champTrainCount=s+1,i.grow=Math.round((i.grow+.14)*100)/100;for(const o of e.customers)o.rid===i.rid&&!o.done&&(o.grow=i.grow);return T(e,{k:"misc",t:`重金特训常客【${i.known?i.name:i.cls}】冲塔`,v:-460}),{ok:!0,msg:`砸下 460G 雇退役教头秘训！该常客永久攻防成长 +14%（当前 +${Math.round(i.grow*100)}%）！`}}function fr(e,t,s=null){const o=(s!==null&&!t.bought.includes(s)?[...t.bought,s]:[...t.bought]).map(d=>fe(e,d)).filter(d=>!!d),n=o.filter(d=>d.kind==="weapon"),l=o.some(d=>d.eff==="ice_ward"),r=o.some(d=>d.eff==="calm"),c=me(e.day),a=[];for(let d=2;d<=c&&a.length<2;d++){const p=e.codex[d];if(!p)continue;const f=ee[d-1];if(p[1]&&n.length>0&&n.every(h=>h.cls.every(b=>b==="甲"||!!f.res[b])||h.el!=="无"&&!!f.res[h.el])){a.push({text:`${d}F${f.name}弹刀·易死`,tone:"dead"});continue}if(p[0]&&n.length>0&&n.some(h=>h.cls.some(b=>b!=="甲"&&!!f.weak[b])||h.el!=="无"&&!!f.weak[h.el]||d===5&&h.perk==="lamp")){a.push({text:`${d}F${f.name}克制·易活`,tone:"live"});continue}p[2]&&(d===3&&!l?a.push({text:"3F缺冰霜护符·恐慌",tone:"warn"}):(d===7||d===9)&&!r&&a.push({text:`${d}F缺镇静药·吃控`,tone:"warn"}))}return a}function fo(e,t,s){const i=e.stats??{sent:0,killed:0,fled:0,survived:0,fakesSold:0,maxSingleDeal:0,maxSingleBetWin:0,mostLethalWeapon:null},o=i.sent>0?Math.round(i.killed/i.sent*100):0;let n="B";t==="crimson_sovereign"||t==="mastermind"||t==="champion"?n="S+":t==="godfather"||t==="abyss"||t==="buyout"||e.cash>=6e3?n="S":t==="estate"||e.cash>=3e3||s>=20?n="A":t==="bust"&&(n="C");let l="塔下老实算盘手",r="虽说手里沾了点灰，但跟整条黑巷相比你还算留了一手。";return t==="crimson_sovereign"?(l="绯红之夜 · 暗巷无冕之王",r="白天宰猎人、夜里卖怪物、抽屉压着皇室与税吏命门——今夜绯红阁顶楼那盏暖灯，只留给你一个人。"):t==="mastermind"?(l="锁妖塔幕后大股东",r="别人在塔里拼命，你在账房给怪物和猎人两边开工资。"):t==="champion"?(l="传奇铸造幕后推手",r="卖了半辈子坑货，最后竟然真亲手养出一位斩穿十层的活传奇！"):t==="godfather"||e.betProfitTotal>=800&&e.rep<=30?(l="暗巷赌盘活阎王",r="前厅卖假剑、后窗压死期，连锁妖塔里的石像鬼都想给你磕一个。"):t==="bust"?(l="倒贴路费慈善家",r="收租官把铁锁挂上门时都忍不住叹气：“没见过开黑店还能把自己开破产的。”"):o>=70&&i.killed>=12?(l="一把铁剑传三代",r=`送进塔 ${i.sent} 人、抬回来 ${i.killed} 具——灰爪和金牙这季跑断了八双草鞋！`):e.rep>=80&&i.fakesSold<=2?(l="黑巷里的白莲花",r="整条街都在造假，就你挂着“童叟无欺”还真干成了百年老字号！"):s>=24?(l="高塔百晓生大掌柜",r="塔里哪只怪怕火怕锤你比它亲妈还清楚，一本攻略卖穿整座城。"):e.betProfitTotal>=500&&(l="铁算盘地下大庄家",r="武器只挣个辛苦钱，真正让你数钱数到手抽筋的是后门那扇小暗窗。"),{grade:n,proprietorTitle:l,roastLine:r,sent:i.sent,killed:i.killed,fled:i.fled,survived:i.survived,killRatePct:o,fakesSold:i.fakesSold,maxSingleDeal:i.maxSingleDeal,maxSingleBetWin:i.maxSingleBetWin,mostLethalWeapon:i.mostLethalWeapon}}function zo(e,t,s,i){var r;let o=1;const n=e.inv[s];return e.originStyle==="bookie"&&(o*=.82),as(e,"strict_audit")&&re(e,s)===0&&(o*=1.15),e.hypedGoodsId&&e.hypedGoodsId===t.id&&(o*=1.35),e.gollum.freeBoostUid===s&&(o*=1.25),kt(e.day)==="crackdown"&&(o*=re(e,s)>0?1.2:1.18),n&&(n.bloodStage===2?o*=1.45:n.bloodStage===1&&(o*=1.2),e.originStyle==="blade_smith"&&(n.bloodStage??0)>0&&(o*=1.25),i.darkBuyer&&((n.bloodStage??0)>0||t.blackMarket)&&(o*=1.4)),((r=e.dailyFlavor)==null?void 0:r.fx)==="rain_def"&&(t.kind==="armor"||t.kind==="item")&&(o*=1.1),i.customOrder&&!i.customOrder.fulfilled&&n&&Ft(n,t,i.customOrder)&&(o*=i.customOrder.priceMul),o}function mr(e,t=Math.random){var o;if(e.day<2)return null;const s=(o=e.salon)!=null&&o.unlocked?[...ho,...io,...io]:ho,i=O(s,t);return{id:i.id,icon:i.icon,title:i.title,desc:i.desc,fx:i.fx,fxHint:i.fxHint,claimed:i.fx!=="cat_coin"}}function br(e){const t=e.dailyFlavor;return!t||t.fx!=="cat_coin"||t.claimed?{ok:!1,msg:"今天的小确幸已经领过啦"}:(t.claimed=!0,e.cash+=8,T(e,{k:"misc",t:"撸巷口肥橘猫顺走旧铜币",v:8}),{ok:!0,msg:"肥橘呼噜了两声翻了个身，你顺手揣走 +8G 铜币！"})}function vr(e,t=Math.random){return e.day<3||e.day===28||t()>.55?null:{...O(An,t),claimed:!1}}function gr(e,t=Math.random){const s=e.gollumAntic;if(!s||s.claimed)return{ok:!1,msg:"已经教训过小咕噜啦"};if(s.claimed=!0,s.rewardKind==="gold")return e.cash+=s.val,T(e,{k:"gollum",t:`${s.who==="paw"?"灰爪":"金牙"}柜台杂耍捡漏`,v:s.val}),{ok:!0,msg:s.text};if(s.rewardKind==="rep")return I(e,s.val,`${s.who==="paw"?"灰爪":"金牙"}日常活宝挣了点脸面`),{ok:!0,msg:s.text};if(s.rewardKind==="scrap"){const{synthFloor:i,monsterName:o}=Es(e,1,t),n=i&&o?`（凑齐 3 份残页，拼出第 ${i} 层【${o}】新情报！）`:"";return T(e,{k:"gollum",t:"从灰爪嘴里抢下半张情报残页",v:0,journalOnly:!0}),{ok:!0,msg:s.text+n}}return{ok:!0,msg:s.text}}function Ft(e,t,s){if(!s||s.fulfilled)return!1;switch(s.matcher){case"gilded":return e.fake>=2;case"cheap_junk":return t.kind==="weapon"&&t.q<=2;case"low_dur_antique":return t.kind!=="item"&&e.dur===1;case"fake_any":return e.fake>=1;case"blood_weapon":return(e.bloodStage??0)>=1;case"ice_gear":return t.el==="冰"||t.eff==="ice_ward";case"heavy_blunt":return t.kind==="weapon"&&t.cls.includes("钝");case"armor_only":return t.kind==="armor";case"modded_gear":return!!e.mod;case"consumable_bundle":return t.kind==="item";case"high_epic":return t.kind!=="item"&&t.q>=4;case"cursed_black":return!!t.blackMarket||t.kind!=="item"&&e.origin==="recovered";default:return!1}}function kr(e,t=Math.random){if(e.day<7||e.day===28||t()>.62)return;const s=e.customers.filter(r=>!r.done&&!r.champ&&!r.auditor);if(!s.length)return;const i=O(s,t),o=ne(e),n=Jt.filter(r=>r.matcher==="fake_any"&&o.some(c=>{var a;return((a=E[c.id])==null?void 0:a.kind)!=="item"})||r.matcher==="gilded"&&(e.fakeUnlocked[2]||e.originStyle==="fake_lord")&&o.some(c=>{var a;return((a=E[c.id])==null?void 0:a.kind)!=="item"})||r.matcher==="modded_gear"&&W(e,"C1")&&o.some(c=>{var a;return((a=E[c.id])==null?void 0:a.kind)!=="item"})?!0:o.some(c=>{const a=E[c.id];return a?Ft(c,a,{...r,fulfilled:!1}):!1})),l=n.length&&t()<.78?O(n,t):O(Jt,t);i.customOrder={...l,fulfilled:!1},i.purse=Math.round(i.purse*1.28)+45}function yr(e,t,s,i,o=Math.random){const n=i.map(d=>e.inv[d]).filter(d=>!!d),l=n.some(d=>d.fake>0),r=n.some(d=>d.mod==="bell"),c=n.some(d=>d.mod==="rust_poison"),a=n.some(d=>{const p=E[d.id];return!!(p!=null&&p.blackMarket||(p==null?void 0:p.perk)==="cursed_axe"||(p==null?void 0:p.perk)==="cursed_greed")});return t.veraInvited?O(Zi,o):r?O(Xe.bell_mod,o):c&&s>=2?O(Xe.rust_mod,o):l?O(Xe.fake_bend,o):a?O(Xe.cursed_gear,o):s===2&&o()<.75?O(Xe.floor_gargoyle,o):s===3&&o()<.75?O(Xe.floor_cerberus,o):s>=6&&o()<.7?O(Xe.floor_deep,o):O(Xe.byTrait[t.trait],o)}const $r=[{day:7,npcId:"roland",act:1},{day:9,npcId:"smith",act:1},{day:10,npcId:"landlord",act:1},{day:12,npcId:"roland",act:2},{day:14,npcId:"smith",act:2},{day:15,npcId:"landlord",act:2},{day:19,npcId:"roland",act:3},{day:20,npcId:"smith",act:3},{day:22,npcId:"landlord",act:3},{day:25,npcId:"landlord",act:4},{day:26,npcId:"smith",act:4},{day:27,npcId:"roland",act:4}];function Zo(e){e.storyState||(e.storyState={roland:0,smith:0,landlord:0});const t=$r.find(n=>n.day===e.day);if(!t||e.storyState[t.npcId]>=t.act)return null;const s=Uo[t.npcId];let i="",o="";if(t.npcId==="roland")if(t.act===1)i="第一幕 · 攒了半年饭钱的见习生",o="“掌柜您好！我叫小罗兰，刚通过圣殿笔试，攒了整整 80G 准备进锁妖塔扬名立万！求您帮我挑把趁手的好剑，我全听您的！”";else if(t.act===2){const n=e.storyState.rolandPath==="dark";i=n?"第二幕 · 拄着断剑一瘸一拐回来":"第二幕 · 灰头土脸却满眼星光",o=n?"“呜……掌柜，上次您卖我那把镀铜铁片一进二楼就弯了，我靠装死才爬出来！但我还是想再拼一次，您能借我点真家伙吗？”":"“掌柜！多亏上次您给我的厚道真剑，我硬生生砍翻了二楼石像鬼！这是我分到的一半赏金，今天想请您再指点指点！”"}else if(t.act===3){const n=e.storyState.rolandPath==="dark";i=n?"第三幕 · 赌上圣殿祖传徽章":"第三幕 · 冲刺深层的最后筹备",o=n?"“我没钱了……可圣殿下周就要考核！这枚祖传圣骑士金徽章押给您，换一件能闯进深层的神兵，求您了！”":"“我已被列为圣殿预备骑士，下周要单闯高层试炼！掌柜，您一直是我在塔下唯一信任的长辈，能帮我打点一套好装吗？”"}else{const n=e.storyState.rolandPath==="dark";i=n?"终幕 · 麻袋里掉出的圣殿徽章":"终幕 · 银光骑士登门挂匾",o=n?"灰爪半夜从塔底拖回一只沉重的旧铠甲袋——里面滚出小罗兰的圣殿金徽与整整一袋未拆封的考核悬赏金，夹着张歪歪扭扭的纸条：“掌柜，下辈子别卖我脆剑了……”":"街口号角齐鸣！身披银铠的小罗兰率队凯旋，亲自捧着一箱赏金与高层手绘地图停在你家黑店门口：“诸位！这位掌柜是整条街最有良心的恩人！”"}else if(t.npcId==="smith")if(t.act===1)i="第一幕 · 拎着火钳上门兴师问罪",o="“姓黑的！你给我出来！街坊都说你半夜从塔底扒死人铁片翻新卖，把整条街的兵器行价都搅臭了！今天咱俩把话摊开说！”";else if(t.act===2){const n=e.storyState.smithPath==="ally";i=n?"第二幕 · 后门悄悄递来的废铁胚":"第二幕 · 铁匠铺偷偷压价抢客",o=n?"“咳……别声张！上回聊完我想通了，老实打铁真赚不到钱。我炉子里废掉的精良铁坯，55G 全包给你拿去造假魔改，神不知鬼不觉！”":"“哼！听说你店里风头正盛？我刚在门口挂了全场八折大牌子——要么乖乖掏 90G 行业会费，要么咱俩拼个你死我活！”"}else if(t.act===3){const n=e.storyState.smithPath==="ally";i=n?"第三幕 · 严打风声下的深夜通风":"第三幕 · 铁匠带着稽查官指认黑店",o=n?"“掌柜快藏账本！商会稽查明天要突击抽查整条街，我刚替你把咱俩的进货单烧了，顺手从醉鬼巡查兜里摸出条高层情报！”":"“就是他！整条街最黑心的二道贩子！不过嘛……如果掌柜肯把那笔黑钱分我一点，我倒是可以改口说认错门了。”"}else{const n=e.storyState.smithPath==="ally";i=n?"终幕 · 塔下兵器联合垄断集团":"终幕 · 老铁匠关门清盘退隐",o=n?"“哈哈哈哈！整条锁妖塔大街现在全归咱俩说了算——我打真铁你卖假货，一条龙全包！这是本季咱俩的分成红利！”":"“我斗不过你这黑心算盘……明天我就把铺子盘出去回乡种地了。炉底最后一口压箱紫装，你要不要顺手吞了？”"}else if(t.act===1)i="第一幕 · 醉眼收租官漏了嘴",o="“收租前跟你说句掏心窝子的话……你真以为锁妖塔里的怪物杀不完是天灾？哼，昨晚我亲眼看见商会的黑马车往塔底卸货呢。”";else if(t.act===2)i="第二幕 · 账本夹层里的半张红单",o="“别瞪眼，我只是个替商会跑腿收租的。我手里正好扣着半张王城元老的私账——掏 120G 买我一壶好酒，这张密约归你。”";else if(t.act===3)i="第三幕 · 终期房租的桌面下交易",o="“第 30 天那笔 3650G 终期大租可不好凑吧？现在塞我 220G 打点上下，我提前把你的终期房租账单改掉两成（立减 20%）——干不干？”";else{const n=e.storyState.landlordPath==="bribe";i=n?"终幕 · 商会内幕红利悄然到账":"终幕 · 铁面官掀桌与街坊力挺",o=n?"“合作愉快，掌柜！第 30 天房租 8 折的批文我已经盖好火漆了，顺手把商会元老漏下来的 280G 尾款打进你暗账！”":"“哼，敬酒不吃吃罚酒！第 30 天少一个铜板我就封你的门！”——谁料门外围观的赏金猎人齐声喝彩，反倒把你捧成了硬骨头老字号！"}return{npcId:t.npcId,act:t.act,npcName:s.name,npcTitle:s.title,chapterTitle:i,quote:o,resolved:!1}}function xr(e,t){var i,o,n,l,r,c,a;const s=Ye(e);if(t.npcId==="roland")return t.act===1?[{key:"scam",label:"卖他一把刷漆脆铁片（+80G）",sub:"黑心线：立赚 80G · 风评 −2 · 埋下悲惨伏笔",tone:"stamp"},{key:"mentor",label:"实诚卖真铁剑并塞瓶药（+35G）",sub:"良心线：少赚点 · 风评 +3 · 帮菜鸟活下来",tone:"main"}]:t.act===2?((i=e.storyState)==null?void 0:i.rolandPath)==="dark"?[{key:"scam",label:"继续忽悠他签 95G 赊账条！",sub:"黑心线：立收 95G 押金 · 风评 −2",tone:"stamp"},{key:"mentor",label:"良心发现送他把精良护具（−40G）",sub:"转良心线：风评 +4 · 获得 1 条情报",tone:"main",disabled:e.cash<40}]:[{key:"mentor",label:"欣慰收下 90G 谢礼并继续关照",sub:"良心线：+90G · 风评 +2 · 得 1 条新情报",tone:"main"},{key:"scam",label:"趁他信任狠宰一笔 160G 假攻略！",sub:"转黑心线：+160G · 风评 −4",tone:"stamp"}]:t.act===3?[{key:"scam",label:"收走圣骑士金徽，塞他把脆刃（+150G）",sub:"黑心线：榨干最后价值 · 终幕收割巨额遗物",tone:"stamp"},{key:"mentor",label:"砸 110G 赞助他配齐精良战装",sub:"良心线：前期投入 · 终幕高额回报+风评大涨",tone:"main",disabled:e.cash<110}]:[{key:"finale",label:((o=e.storyState)==null?void 0:o.rolandPath)==="dark"?"默默锁好金徽与遗物（+420G）":"笑纳银光骑士谢礼与锦旗（+380G）",sub:"小罗兰四幕人物志 · 完结",tone:((n=e.storyState)==null?void 0:n.rolandPath)==="dark"?"stamp":"main"}];if(t.npcId==="smith"){if(t.act===1)return[{key:"ally",label:"拉他入伙：“咱们黑白分工发财”",sub:"合作线：风评 +1 · 日后低价供货",tone:"main"},{key:"crush",label:"拍柜台冷笑：“生意各凭本事！”",sub:"商战线：夺走他两单散客 +75G · 风评 −2",tone:"stamp"}];if(t.act===2){if(((l=e.storyState)==null?void 0:l.smithPath)==="ally")return[{key:"ally",label:"花 55G 吃进一箱高阶半成品",sub:"血赚 1 件精良装备 + 免费镀金机会",tone:"main",disabled:e.cash<55},{key:"crush",label:"反手举报他偷漏铁税（+110G 赏金）",sub:"转商战线：+110G · 风评 −3",tone:"stamp"}];const d=[{key:"ally",label:"掏 90G 握手言和谈合作",sub:"转合作线：风评 +2 · 化敌为友",tone:"ghost",disabled:e.cash<90},{key:"crush",label:"硬刚到底：半夜砸他折扣木牌",sub:"商战线：今日客人钱袋 +15% · 风评 −2",tone:"stamp"}];return s&&d.unshift({key:"dark_crush",label:"【黑道威慑】叫黑蛇帮堵他铺门！",sub:"零代价逼他退让 · 反收 +85G",tone:"dark"}),d}return t.act===3?((r=e.storyState)==null?void 0:r.smithPath)==="ally"?[{key:"ally",label:"接下通风报信（+180G + 高层情报）",sub:"铁哥们硬核助攻！",tone:"main"}]:[{key:"pay",label:"塞 100G 让他闭嘴改口",sub:"破财免灾",tone:"ghost",disabled:e.cash<100},{key:"crush",label:"反咬他私铸军械，双双挨训",sub:"省下 100G · 风评 −3",tone:"stamp"}]:[{key:"finale",label:((c=e.storyState)==null?void 0:c.smithPath)==="ally"?"签收联合垄断分红（+520G）":"花 180G 吞并炉底紫装并扫货（得史诗装+350G）",sub:"王铁匠四幕人物志 · 完结",tone:"main"}]}return t.act===1?[{key:"bribe",label:"递上一杯烈酒套近乎（−30G）",sub:"结盟线：套出 1 条新情报 · 开启商会暗线",tone:"main",disabled:e.cash<30},{key:"rebel",label:"冷脸应付：“少废话，租金我按时交”",sub:"硬刚线：不花钱 · 风评 +2",tone:"ghost"}]:t.act===2?[{key:"bribe",label:"掏 120G 买下商会私账密约",sub:"必得【商会密约残页】+ 1 条深层情报！",tone:"stamp",disabled:e.cash<120},{key:"rebel",label:"装糊涂拒收脏账",sub:"省钱 · 风评 +2",tone:"ghost"}]:t.act===3?[{key:"bribe",label:"塞 220G 暗中入股打点上下",sub:"第 30 天终期房租永久立减 20%（省 ~730G！）",tone:"stamp",disabled:e.cash<220},{key:"rebel",label:"当面撕毁黑协议！",sub:"风评 +5 · 收获街坊敬重",tone:"main"}]:[{key:"finale",label:((a=e.storyState)==null?void 0:a.landlordPath)==="bribe"?"收下内幕红利（+280G · D30房租8折）":"听着门外喝彩开门迎客（风评+6 · 今日客袋+18%）",sub:"霍克收租官四幕人物志 · 完结",tone:"main"}]}function wr(e,t,s,i=Math.random){var r;const o=e.activeStoryBeat;if(!o||o.resolved)return{ok:!1,msg:"该幕人物志已处理"};e.storyState||(e.storyState={roland:0,smith:0,landlord:0});const n=()=>{const c=me(e.day),a=[];for(let p=1;p<=c;p++){const f=e.codex[p]??[!1,!1,!1];for(let u=0;u<3;u++)f[u]||a.push({f:p,i:u})}if(!a.length)return null;const d=O(a,i);return e.codex[d.f]||(e.codex[d.f]=[!1,!1,!1]),e.codex[d.f][d.i]=!0,d.f};let l="";if(o.npcId==="roland")if(o.act===1)t==="scam"?(e.storyState.rolandPath="dark",e.cash+=80,I(e,-2,"坑了菜鸟见习生小罗兰"),T(e,{k:"event",t:"人物志 · 坑卖小罗兰刷漆脆铁片",v:80}),l="小罗兰欢天喜地捧着刷漆铁片进了塔，你顺手把 80G 扫进钱匣（风评 −2）。"):(e.storyState.rolandPath="mentor",e.cash+=35,I(e,3,"厚道照顾菜鸟圣骑士小罗兰"),T(e,{k:"event",t:"人物志 · 实诚帮小罗兰挑真剑",v:35}),l="小罗兰眼眶通红鞠了一躬，带着你的真剑和药水迈进塔门（+35G · 风评 +3）。");else if(o.act===2)if(t==="scam"){const c=e.storyState.rolandPath==="mentor"?160:95;e.storyState.rolandPath="dark",e.cash+=c,I(e,c===160?-4:-2,"继续在菜鸟小罗兰身上榨油水"),T(e,{k:"event",t:"人物志 · 再次狠宰小罗兰",v:c}),l=`你面不改色又从他身上榨出 +${c}G——小罗兰咬牙冲回塔里去了。`}else{if(e.storyState.rolandPath==="dark"){if(e.cash<40)return{ok:!1,msg:"金币不足 40G"};e.cash-=40,I(e,4,"良心发现资助小罗兰");const a=n();T(e,{k:"event",t:"人物志 · 良心发现送小罗兰好甲",v:-40}),l=`你破天荒掏 40G 补给他件结实货！小罗兰激动得送上${a?`第 ${a} 层情报`:"满口谢意"}（风评 +4）。`}else{e.cash+=90,I(e,2,"小罗兰凯旋返场分红");const a=n();T(e,{k:"event",t:"人物志 · 小罗兰分来赏金谢礼",v:90}),l=`小罗兰塞来 +90G 赏金谢礼${a?`，还兴奋地画了第 ${a} 层怪物弱点`:""}（风评 +2）！`}e.storyState.rolandPath="mentor"}else if(o.act===3)if(t==="scam")e.storyState.rolandPath="dark",e.cash+=150,I(e,-3,"收走小罗兰祖传圣殿金徽"),T(e,{k:"event",t:"人物志 · 扣下小罗兰圣殿金徽",v:150}),l="你一把扣下他沉甸甸的圣殿金徽（+150G），顺手塞了把脆弱假剑送他去深层……";else{if(e.cash<110)return{ok:!1,msg:"金币不足 110G"};e.storyState.rolandPath="mentor",e.cash-=110,I(e,4,"重金赞助小罗兰冲刺高层试炼"),T(e,{k:"event",t:"人物志 · 赞助小罗兰备战高层",v:-110}),l="小罗兰单膝跪地发誓必报此恩，意气风发奔向高塔深处（−110G · 风评 +4）！"}else if(e.storyState.rolandPath==="dark")e.cash+=420,I(e,-3,"私吞小罗兰阵亡悬赏遗物"),T(e,{k:"event",t:"人物志终幕 · 小罗兰阵亡遗物与赏金",v:420}),l="你默不作声地把 +420G 锁进铁匣，那枚染血的圣殿金徽在烛火下格外刺眼。";else{e.cash+=380,I(e,8,"银光骑士小罗兰亲自登门挂匾致谢");const c=n(),a=n();T(e,{k:"event",t:"人物志终幕 · 银光骑士小罗兰重金答谢",v:380}),l=`银光骑士小罗兰豪掷 +380G 谢礼、全街口碑暴涨（风评 +8）${c||a?"，还赠上高层绝密手绘图":""}！`}else if(o.npcId==="smith")if(o.act===1)t==="ally"?(e.storyState.smithPath="ally",I(e,1,"与街对面王铁匠谈笑化干戈"),T(e,{k:"event",t:"人物志 · 与王铁匠握手谈合作",v:0,journalOnly:!0}),l="王铁匠半信半疑放下火钳：“行，看你以后怎么分成！”（风评 +1）"):(e.storyState.smithPath="crush",e.cash+=75,I(e,-2,"与王铁匠当街撕破脸抢客"),T(e,{k:"event",t:"人物志 · 抢走王铁匠门前散客",v:75}),l="你冷笑着截胡了两单本来要去铁匠铺的买卖（+75G），王铁匠气得吹胡子瞪眼！");else if(o.act===2)if(t==="ally"){const c=e.storyState.smithPath==="crush",a=c?90:55;if(e.cash<a)return{ok:!1,msg:`金币不足 ${a}G`};if(e.cash-=a,e.storyState.smithPath="ally",c)I(e,2,"与王铁匠握手言和"),T(e,{k:"event",t:"人物志 · 掏钱与王铁匠言和",v:-a}),l="90G 换来一条街和平共处，王铁匠收起了八折竞争牌（风评 +2）。";else{const d=de.filter(u=>u.q===3&&u.kind!=="item"&&!u.blackMarket),p=O(d,i),f=++e.uidSeq;e.inv[f]={uid:f,id:p.id,dur:p.dur,fake:0,out:!1,origin:"event",boughtDay:e.day},e.seenW[p.id]=!0,T(e,{k:"event",t:`人物志 · 低价吃进王铁匠【${p.name}】`,v:-a}),l=`只花 55G 就搬回一件完好精良货【${p.name}】，血赚！`}}else if(t==="dark_crush")e.storyState.smithPath="crush",e.cash+=85,T(e,{k:"event",t:"人物志 · 黑道镇压王铁匠反收孝敬",v:85}),l="黑蛇帮几个壮汉往铁匠铺一蹲，王铁匠连夜送来 +85G 息事宁人！";else{const c=e.storyState.smithPath==="ally";if(e.storyState.smithPath="crush",c)e.cash+=110,I(e,-3,"背刺举报王铁匠偷税"),T(e,{k:"event",t:"人物志 · 举报王铁匠领赏金",v:110}),l="你反手把王铁匠卖了赚走 +110G 赏金，彻底与街对面结下死仇！";else{for(const a of e.customers)a.done||(a.purse=Math.round(a.purse*1.15));I(e,-2,"半夜砸烂王铁匠折扣牌"),T(e,{k:"event",t:"人物志 · 商战截流客人预算 +15%",v:0,journalOnly:!0}),l="没了隔壁分流，今天排队的客人钱袋全部更鼓了（+15% · 风评 −2）！"}}else if(o.act===3)if(t==="ally"){e.cash+=180;const c=n();T(e,{k:"event",t:"人物志 · 王铁匠通风报信送分红",v:180}),l=`王铁匠替你化解严打危机还塞来 +180G${c?` 与第 ${c} 层情报`:""}，够义气！`}else if(t==="pay"){if(e.cash<100)return{ok:!1,msg:"金币不足 100G"};e.cash-=100,T(e,{k:"event",t:"人物志 · 破财打发王铁匠",v:-100}),l="塞了 100G 堵住王铁匠的嘴，稽查官狐疑地走了。"}else I(e,-3,"与王铁匠当街互咬双双挨训"),T(e,{k:"event",t:"人物志 · 反咬王铁匠一毛不拔",v:0,journalOnly:!0}),l="你一张嘴反把王铁匠扯下水，省了 100G，就是街坊风评掉了 3 点。";else if(e.storyState.smithPath==="ally")e.cash+=520,T(e,{k:"event",t:"人物志终幕 · 塔下兵器联合垄断分红",v:520}),l="黑白双铺彻底垄断锁妖塔大街！王铁匠笑呵呵点齐 +520G 分红拍在柜台上！";else{e.cash+=170;const a=de.filter(f=>f.q===4&&f.kind!=="item"&&!f.blackMarket),d=O(a,i),p=++e.uidSeq;e.inv[p]={uid:p,id:d.id,dur:d.dur+1,fake:0,out:!1,origin:"event",boughtDay:e.day,cond:"fine"},e.seenW[d.id]=!0,T(e,{k:"event",t:`人物志终幕 · 吞并铁匠铺得【${d.name}】与净盈`,v:170}),l=`王铁匠黯然退隐！你低价吞下他的镇店史诗【${d.name}】（耐久 +1）并净赚 +170G！`}else if(o.act===1)if(t==="bribe"){if(e.cash<30)return{ok:!1,msg:"金币不足 30G"};e.cash-=30,e.storyState.landlordPath="bribe";const c=n();T(e,{k:"event",t:"人物志 · 请霍克收租官喝烈酒套话",v:-30}),l=`霍克喝得舌头打卷，漏出不少商会内幕${c?`并顺口说出第 ${c} 层情报`:""}！`}else e.storyState.landlordPath="rebel",I(e,2,"对收租官不卑不亢"),T(e,{k:"event",t:"人物志 · 冷脸打发收租官",v:0,journalOnly:!0}),l="霍克冷哼一声转身离去，门外看客反倒佩服你硬气（风评 +2）。";else if(o.act===2)if(t==="bribe"){if(e.cash<120)return{ok:!1,msg:"金币不足 120G"};e.cash-=120,e.storyState.landlordPath="bribe";const c=n(),a=((r=gt.find(p=>!e.cluesThisRun.includes(p.id)&&!(s!=null&&s.secretClues[p.id])))==null?void 0:r.id)??"clue_audit",d=Ze(e,s,a);T(e,{k:"event",t:"人物志 · 购得商会私账密约",v:-120}),l=`砸 120G 买下绝密私账！获得${d?`【${d}】`:"商会内线筹码"}${c?`与第 ${c} 层情报`:""}！`}else e.storyState.landlordPath="rebel",I(e,2,"拒收来路不明的商会脏账"),T(e,{k:"event",t:"人物志 · 拒买商会脏账",v:0,journalOnly:!0}),l="你干净利落地摆手回绝，保住了手头现金还涨了 2 点风评。";else if(o.act===3)if(t==="bribe"){if(e.cash<220)return{ok:!1,msg:"金币不足 220G"};e.cash-=220,e.storyState.landlordPath="bribe",e.storyState.finalRentDiscount=!0,T(e,{k:"event",t:"人物志 · 打点霍克锁定终期房租 8 折",v:-220}),l="霍克悄悄在你的第 30 天租单上敲了密印——终期房租永久立减 20%（狂省 ~730G）！"}else e.storyState.landlordPath="rebel",I(e,5,"当面撕毁商会黑租协议"),T(e,{k:"event",t:"人物志 · 当面撕毁收租官黑协议",v:0,journalOnly:!0}),l="你当众把黑协议撕了个粉碎！霍克铁青着脸走了，街坊口碑飙升 +5！";else if(e.storyState.landlordPath==="bribe")e.cash+=280,e.storyState.finalRentDiscount=!0,T(e,{k:"event",t:"人物志终幕 · 商会内幕尾款红利",v:280}),l="霍克悄声点清 +280G 暗账分红，你的第 30 天终期房租已稳享 8 折！";else{I(e,6,"硬刚商会铁面官，全街敬重");for(const c of e.customers)c.done||(c.purse=Math.round(c.purse*1.18));T(e,{k:"event",t:"人物志终幕 · 全街力挺今日客袋 +18%",v:0,journalOnly:!0}),l="整条街的猎人都慕名来捧你的场——风评 +6，今日所有客人钱袋 +18%！"}return o.resolved=!0,o.resultText=l,e.storyState[o.npcId]=o.act,{ok:!0,msg:l}}const Ke=[{id:"hw_sword_1",cls:"剑士",title:"架招震麻虎口",short:"格挡重击必松手",gossip:"“剑士最爱摆架子格挡，只要照着剑脊猛拍两下，他虎口震麻连剑都攥不住！”",battleNote:"怪物照着鬼舌递来的小纸条专拍剑脊，剑士虎口震麻防线大开！"},{id:"hw_sword_2",cls:"剑士",title:"贪刀露下盘",short:"猛劈时脚踝全空",gossip:"“这帮挥剑的莽夫劈爽了就忘了收脚，往小腿肚子挠一下准保跪！”",battleNote:"怪物听鬼舌支招贴地扫腿，剑士贪刀收不住脚当场跪了！"},{id:"hw_guard_1",cls:"守卫",title:"重盾转身死角",short:"破除「盾击苦战」保底",gossip:"“铁桶大汉举着门板大的盾，左后脚跟永远转不过来，绕后一口就破防！”",battleNote:"怪物按鬼舌画的红圈绕到盾牌死角，直接破了守卫的「盾击苦战」！"},{id:"hw_guard_2",cls:"守卫",title:"闷罐喘不上气",short:"护甲防御折损 −30%",gossip:"“他们穿得跟焖锅似的，专往头盔缝里吐口烟，铁甲再厚也得呛晕！”",battleNote:"怪物往守卫头盔缝里猛灌黑烟，厚重护甲瞬间成了闷罐（实防 −30%）！"},{id:"hw_mage_1",cls:"法师",title:"念咒闭眼两秒",short:"废掉「奥术过载」爆发",gossip:"“法师憋大招时非得闭着眼装深沉，趁那两秒扔块石子砸脑门，法术当场哑火！”",battleNote:"怪物照着黑店攻略趁法师闭眼念咒砸去一砖，直接打断「奥术过载」！"},{id:"hw_mage_2",cls:"法师",title:"蓝袍一撕就慌",short:"近身贴脸杀伤 +40%",gossip:"“看着唬人，其实袍子底下连块皮垫都没塞，贴到脸前他只会拿法杖乱捅！”",battleNote:"怪物听鬼舌的话直接贴脸扑上，法师手忙脚乱毫无招架之力！"},{id:"hw_thief_1",cls:"盗贼",title:"反潜撒石灰粉",short:"破除「潜行绕过」与逃跑",gossip:"“泥鳅最爱钻墙角阴影，往地板撒把白灰加荧光苔藓，脚印亮得跟灯笼似的！”",battleNote:"怪物按鬼舌教的撒了一地塔底荧光灰，盗贼潜行现形、退路彻底封死！"},{id:"hw_thief_2",cls:"盗贼",title:"贴左墙绊索癖",short:"锁死脚底抹油必掉装",gossip:"“这群贼跑路十个有九个贴左手边墙根溜，拉根鱼线一绊一个准！”",battleNote:"盗贼刚想脚底抹油贴左墙开溜，一头栽进怪物拉好的绊索里！"},{id:"hw_ranger_1",cls:"游侠",title:"贴身割断弓弦",short:"废掉「远射风筝」减伤",gossip:"“游侠就指望拉开距离放风筝，闷头贴上去扯断弓弦，他立马傻眼！”",battleNote:"怪物记着鬼舌的忠告闷头贴脸扯断弓弦，游侠「远射风筝」当场作废！"},{id:"hw_ranger_2",cls:"游侠",title:"堵死退路拐角",short:"杀伤 +35% 逼入绝境",gossip:"“游侠进门先瞄逃生口，派两只小怪堵住门框，他手抖得连箭都搭不上！”",battleNote:"怪物提前把石门拐角堵得严严实实，游侠退无可退惨遭围殴！"}];Object.fromEntries(Ke.map(e=>[e.id,e]));function zs(){return{unlocked:!1,comicPending:!1,comicSeen:!1,humanCodex:{},orders:[],floorWeakSold:{},floorRigged:{},floorBoosted:{},sacrificeQuest:null,totalDeals:0}}function yt(e){return e.underworld||(e.underworld=zs()),e.underworld}function cs(e){const t=e.underworld;return t?Object.values(t.humanCodex).filter(Boolean).length:0}function Mr(e,t){const s=yt(e),i=!!(t!=null&&t.thirdGollumUnlocked),o=e.season>=2||((t==null?void 0:t.totalSeasons)??0)>=1;return s.unlocked||!i&&!o||e.day<6?!1:(s.unlocked=!0,s.comicSeen||(s.comicPending=!0),t&&(t.thirdGollumUnlocked=!0),cs(e)===0&&(s.humanCodex.hw_sword_1=!0,s.humanCodex.hw_guard_1=!0),T(e,{k:"gollum",t:"地窖暗洞揭秘！第三只小咕噜【鬼舌】开启人鬼双边暗市",v:0,journalOnly:!0}),!0)}function Sr(e,t){const s=e.underworld;if(!s||!s.unlocked)return null;const i=Ke.filter(n=>n.cls===t&&!s.humanCodex[n.id]);if(!i.length)return null;const o=i[0];return s.humanCodex[o.id]=!0,T(e,{k:"gollum",t:`鬼舌蹲点记下【${t}死穴·${o.title}】`,v:0,journalOnly:!0}),o}function Zs(e,t=Math.random){const s=yt(e);if(s.orders=[],s.floorWeakSold={},s.floorRigged={},s.floorBoosted={},s.sacrificeQuest=null,!s.unlocked||e.day===28)return;const i=me(e.day),o=ne(e),n=ss(e),l=e.roster.some(h=>!h.dead&&h.streak>=2),r=[];for(let h=Math.min(i,8);h>=2;h--){const b=ee[h-1],v=o.find(g=>{const m=E[g.id];return m?m.kind==="weapon"?m.cls.some(k=>k!=="甲"&&!!b.weak[k])||m.el!=="无"&&!!b.weak[m.el]:h===3&&m.eff==="ice_ward":!1});if(v){const g=E[v.id],m=Math.max(45,Math.round(g.cost*1.8));r.push({id:`mo_counter_${e.day}_${h}`,kind:"buy_counter",floor:h,monsterName:b.name,title:`${h}F【${b.name}】高价买断【${g.name}】`,quote:`鬼舌学着${b.name}哆嗦的腔调：“老板快行行好！把架上那件【${g.name}】卖给我砸烂吧，我出 ${m}G 暗金，省得明天有人拿它敲我脑壳！”`,sub:`立刻卖掉【${g.name}】赚 +${m}G · 今日 ${h}F 怪物士气大涨（T/K +15%）`,targetUid:v.uid,targetGoodsName:g.name,goldDelta:m,resolved:!1});break}}const c=Ke.filter(h=>s.humanCodex[h.id]);if(c.length>0){const h=O(c,t),b=se(Math.min(i,2+Math.floor(t()*Math.max(1,i-1))),2,i),v=ee[b-1],g=115+b*18;r.push({id:`mo_weak_${e.day}_${b}`,kind:"buy_weakness",floor:b,monsterName:v.name,title:`${b}F【${v.name}】求购《${h.cls}死穴》`,quote:`鬼舌贼笑着压低声音：“${v.name}昨晚被${h.cls}气得直拍地板，托我出 ${g}G 买条《${h.title}》小抄——今天谁敢带${h.cls}上 ${b} 楼，包他回不来！”`,sub:`立赚 +${g}G · 今日 ${b}F 专克【${h.cls}】（${h.short}）`,weaknessId:h.id,targetCls:h.cls,goldDelta:g,resolved:!1})}if(n||l){const h=se(Math.min(i,2+Math.floor(t()*Math.max(1,i-1))),2,i),b=ee[h-1],v=85+h*20;r.push({id:`mo_throw_${e.day}_${h}`,kind:"throw_match",floor:h,monsterName:b.name,title:n?`买通 ${h}F【${b.name}】配合打假赛`:`买通 ${h}F【${b.name}】对老客手下留情`,quote:n?`鬼舌拍胸脯打包票：“我跟 ${h} 楼那位混熟了！老板您掏 ${v}G 买两筐烤肉，今天咱家客一进门它就假装崴脚放水——您再去后门暗窗押他活着走出高塔，稳稳通吃！”`:`鬼舌压低嗓门：“您店里那位连胜老客快冲深层啦！掏 ${v}G 给 ${h} 楼${b.name}买两筐烤肉，见着咱家老客它直接装晕放行，保他连胜冲冠！”`,sub:n?`花费 −${v}G · 今日 ${h}F 配合打假赛（T/K −35%，可配后门赌坊押生还/保冠军）`:`花费 −${v}G · 今日 ${h}F 怪物装晕放水（T/K −35%，专保连胜老客与风评）`,goldDelta:-v,resolved:!1})}{const h=se(Math.min(i,2+Math.floor(t()*Math.max(1,i-1))),2,i),b=ee[h-1],v=!Gs(e)&&t()<.45,g=t(),m=g<.45?"epic":g<.85?"intel":"clue",k=m==="epic"?"顺手高阶装备 1 件":m==="intel"?"高层怪物情报 2 条":"商会绝密残页 + 90G";r.push({id:`mo_sac_${e.day}_${h}`,kind:"bounty_sacrifice",floor:h,monsterName:b.name,title:`${h}F【${b.name}】以宝换命黑单`,quote:`鬼舌舔了舔嘴唇：“${b.name}蹲在 ${h} 楼闷得发慌，说只要今天老板送 1 个${v?"拿着假货的倒霉蛋":"倒霉大侠"}死在它手底下解闷，它就把窝里藏的【${k}】托我捎上来！”`,sub:`0 成本接单 · 今日有客死在 ${h}F 即刻领奖【${k}】`,goldDelta:0,needFake:v,rewardKind:m,rewardLabel:k,resolved:!1})}if(e.rep<94){const h=75+Math.min(40,Math.floor(e.day/5)*10);r.push({id:`mo_launder_${e.day}`,kind:"rumor_launder",floor:1,monsterName:"哥布林群",title:"雇 1F【哥布林群】门口演戏吹捧神兵",quote:`鬼舌捂着嘴乐得直抖：“老板您给 ${h}G 买几串烤蜥蜴，我叫五只哥布林一早跑咱店对面大喊‘这家黑店的剑太凶啦快逃命呀’，街坊听完包准夸咱铺子货真价实！”`,sub:`花费 −${h}G · 立刻提升店铺风评 +4（哪怕走黑道也能花钱买名声！）`,goldDelta:-h,repDelta:4,resolved:!1})}const a=[];for(let h=2;h<=i;h++)(e.codex[h]??[!1,!1,!1]).some(v=>!v)&&a.push(h);if(a.length>0){const h=O(a,t),b=ee[h-1],v=h>1?h-1:1,g=ee[v-1],m=60+h*10;r.push({id:`mo_gossip_${e.day}_${h}`,kind:"monster_gossip",floor:v,monsterName:g.name,snitchFloor:h,title:`${v}F【${g.name}】偷卖楼上老兄底细`,quote:`鬼舌眉飞色舞：“笑死啦老板！${v} 楼的${g.name}嫌楼上【${b.name}】整夜打呼噜震掉灰，只要 ${m}G 宵夜钱，它愿意把楼上老兄的 1 条绝密情报全抖出来！”`,sub:`花费 −${m}G · 立刻解锁第 ${h} 层【${b.name}】1 条新情报（比情报商便宜一大截！）`,goldDelta:-m,resolved:!1})}const d=o.find(h=>{const b=E[h.id];return b&&b.kind!=="item"&&(b.q<=2||h.dur===1)});if(d){const h=E[d.id],b=se(Math.min(i,2+Math.floor(t()*Math.max(1,i-1))),2,i),v=ee[b-1];r.push({id:`mo_barter_${e.day}_${d.uid}`,kind:"monster_barter",floor:b,monsterName:v.name,targetUid:d.uid,targetGoodsName:h.name,title:`${b}F【${v.name}】拿窝藏私货换你破烂`,quote:`鬼舌拎着一串叮当响的药瓶钻出洞：“${b} 楼的${v.name}拿窝里捡来的【2 件随机保命耗材 + 45G】，想换你架上那件【${h.name}】回去磨牙垫窝，换不换？”`,sub:`交出【${h.name}】→ 立刻到手 +45G 与 2 件随机消耗品（血赚清破烂！）`,goldDelta:45,resolved:!1})}const p=[],f=r.filter(h=>h.goldDelta>0||h.kind==="bounty_sacrifice"),u=r.filter(h=>h.goldDelta<=0&&h.kind!=="bounty_sacrifice");for(f.length&&p.push(O(f,t)),u.length&&p.push(O(u,t));p.length<2&&r.length>p.length;){const h=r.filter(b=>!p.some(v=>v.id===b.id));if(!h.length)break;p.push(O(h,t))}s.orders=p}function Tr(e,t,s=Math.random){const i=yt(e),o=i.orders.find(l=>l.id===t);if(!o||o.resolved)return{ok:!1,msg:"该怪物密单已处理"};const n=l=>{const r=tn(e);return{ok:!0,msg:r?`${l}
${r}`:l}};if(o.kind==="buy_counter"){const l=o.targetUid,r=l!==void 0?e.inv[l]:void 0;return!r||r.out?(o.resolved=!0,o.resultText="那件克制家伙刚被前厅卖走了，鬼舌只好摊手回去赔笑。",{ok:!1,msg:o.resultText}):(delete e.inv[l],e.cash+=o.goldDelta,i.floorBoosted[o.floor]=!0,i.totalDeals++,o.resolved=!0,o.resultText=`鬼舌连夜把【${o.targetGoodsName}】扛进 ${o.floor}F 砸成废铁，带回 +${o.goldDelta}G 暗金！${o.monsterName}今天士气爆棚！`,T(e,{k:"gollum",t:`鬼舌暗市 · 卖断【${o.targetGoodsName}】给 ${o.floor}F ${o.monsterName}`,v:o.goldDelta}),n(o.resultText))}if(o.kind==="buy_weakness")return e.cash+=o.goldDelta,i.floorWeakSold[o.floor]||(i.floorWeakSold[o.floor]=[]),o.targetCls&&!i.floorWeakSold[o.floor].includes(o.targetCls)&&i.floorWeakSold[o.floor].push(o.targetCls),i.totalDeals++,o.resolved=!0,o.resultText=`交易成交（+${o.goldDelta}G）！${o.floor}F【${o.monsterName}】把《${o.targetCls}死穴》背得滚瓜烂熟，今天专盯${o.targetCls}下狠手！`,T(e,{k:"gollum",t:`鬼舌暗市 · 兜售《${o.targetCls}死穴》给 ${o.floor}F ${o.monsterName}`,v:o.goldDelta}),n(o.resultText);if(o.kind==="throw_match"){const l=Math.abs(o.goldDelta);return e.cash<l?{ok:!1,msg:`金币不足 ${l}G`}:(e.cash-=l,i.floorRigged[o.floor]=!0,i.totalDeals++,o.resolved=!0,o.resultText=`烤肉送到！${o.floor}F【${o.monsterName}】拍着肚子保证：今天咱店里的客人一进门它就假装崴脚放水（T/K −35%）！`,T(e,{k:"gollum",t:`鬼舌暗市 · 买通 ${o.floor}F ${o.monsterName} 放水演戏`,v:-l}),n(o.resultText))}if(o.kind==="rumor_launder"){const l=Math.abs(o.goldDelta);if(e.cash<l)return{ok:!1,msg:`金币不足 ${l}G`};e.cash-=l;const r=o.repDelta??4;return I(e,r,"雇哥布林群在门前演戏吹捧神兵"),i.totalDeals++,o.resolved=!0,o.resultText=`五只哥布林演技炸裂！沿街哭喊你家兵器太凶，围观猎人啧啧称奇——风评立刻 +${r}！`,T(e,{k:"gollum",t:"鬼舌暗市 · 雇哥布林门前演戏洗白招牌",v:-l}),n(o.resultText)}if(o.kind==="monster_gossip"){const l=Math.abs(o.goldDelta);if(e.cash<l)return{ok:!1,msg:`金币不足 ${l}G`};e.cash-=l;const r=o.snitchFloor??Math.min(me(e.day),o.floor+1);e.codex[r]||(e.codex[r]=[!1,!1,!1]);const c=e.codex[r].findIndex(d=>!d);let a="";if(c>=0){e.codex[r][c]=!0;const d=ee[r-1];a=`解锁第 ${r} 层【${d.name}】的「${d.intel[c].tag}」情报！`}else e.cash+=l+35,a="那层情报你早已集齐，鬼舌顺手把宵夜钱和 +35G 八卦费退回来了！";return i.totalDeals++,o.resolved=!0,o.resultText=`小报告到手！${a}`,T(e,{k:"gollum",t:`鬼舌暗市 · 买通怪物打小报告得 ${r}F 情报`,v:-l}),n(o.resultText)}if(o.kind==="monster_barter"){const l=o.targetUid,r=l!==void 0?e.inv[l]:void 0;if(!r||r.out)return o.resolved=!0,o.resultText="那件旧货刚被前厅卖掉了，鬼舌只好把药瓶拎回暗洞。",{ok:!1,msg:o.resultText};delete e.inv[l],e.cash+=o.goldDelta;const c=de.filter(d=>d.kind==="item"),a=[];for(let d=0;d<2;d++){const p=O(c,s),f=++e.uidSeq;e.inv[f]={uid:f,id:p.id,dur:1,fake:0,out:!1,origin:"event",boughtDay:e.day},e.seenW[p.id]=!0,a.push(p.name)}return i.totalDeals++,o.resolved=!0,o.resultText=`血赚置换！用【${o.targetGoodsName}】换回 +${o.goldDelta}G 与【${a.join("、")}】！`,T(e,{k:"gollum",t:`鬼舌暗市 · 破烂换怪物窝藏（得${a.join("/")}）`,v:o.goldDelta}),n(o.resultText)}return i.sacrificeQuest={floor:o.floor,monsterName:o.monsterName,needFake:!!o.needFake,rewardKind:o.rewardKind??"epic",rewardLabel:o.rewardLabel??"顺手高阶装备 1 件",done:!1},i.totalDeals++,o.resolved=!0,o.resultText=`已接下以宝换命黑单：今日送 1 位${o.needFake?"带假货的":""}倒霉蛋死在 ${o.floor}F，鬼舌立刻捎回【${o.rewardLabel}】！`,T(e,{k:"gollum",t:`鬼舌暗市 · 接下 ${o.floor}F ${o.monsterName} 换宝黑单`,v:0,journalOnly:!0}),n(o.resultText)}function _r(e,t,s,i,o=Math.random){var c,a;const n=(c=e.underworld)==null?void 0:c.sacrificeQuest;if(!n||n.done||t!==n.floor||n.needFake&&!s)return null;if(n.done=!0,n.rewardKind==="epic"){const d=de.filter(u=>u.kind!=="item"&&u.q>=3&&u.q<=4&&!u.blackMarket),p=O(d,o),f=++e.uidSeq;return e.inv[f]={uid:f,id:p.id,dur:p.dur+1,fake:0,out:!1,origin:"event",boughtDay:e.day,cond:"fine"},e.seenW[p.id]=!0,T(e,{k:"gollum",t:`鬼舌捎回 ${n.floor}F 怪物谢礼【${p.name}】(+1耐)`,v:0,journalOnly:!0}),`鬼舌乐滋滋从暗洞递出 ${n.monsterName} 的私藏谢礼：顺手【${p.name}】（耐久 +1）已摆上货架！`}if(n.rewardKind==="intel"){const d=me(e.day);let p=0;for(let u=d;u>=1&&p<2;u--){e.codex[u]||(e.codex[u]=[!1,!1,!1]);for(let h=0;h<3&&p<2;h++)e.codex[u][h]||(e.codex[u][h]=!0,p++)}const f=p<2?(2-p)*75:0;return f>0&&(e.cash+=f),T(e,{k:"gollum",t:`鬼舌换回 ${p} 条高层怪物情报${f?` + ${f}G`:""}`,v:f}),`鬼舌把 ${n.monsterName} 窝里的旧笔记全顺回来了：白赚 ${p} 条高层情报${f?` + ${f}G`:""}！`}e.cash+=90;const l=((a=gt.find(d=>!e.cluesThisRun.includes(d.id)&&!(i!=null&&i.secretClues[d.id])))==null?void 0:a.id)??"clue_veteran",r=Ze(e,i,l);return T(e,{k:"gollum",t:`鬼舌换回怪物私藏黑金${r?`与【${r}】`:""}`,v:90}),`鬼舌从 ${n.monsterName} 牙齿缝里抠出 +90G 黑金${r?`，还夹着绝密【${r}】`:""}！`}function Ko(e,t=Math.random){var r;if(e.day===28||e.day===30||e.activeStoryBeat&&!e.activeStoryBeat.resolved)return null;const s=e.season>=2||!!((r=e.underworld)!=null&&r.unlocked);if(!s&&(e.day<14||e.cash<1800)||s&&e.day<7)return null;const i=e.lastPressureDay??-99;if(e.day-i<6||t()>(s?.55:.42))return null;e.lastPressureDay=e.day;const n=O(["royal_levy","tax_audit","syndicate_cut"],t);if(n==="royal_levy"){const c=Math.max(180,Math.round(110+e.cash*.14));return{kind:n,title:"皇室战时军饷征缴令",speaker:"王城军需传令官",quote:`传令官一脚踹开店门，亮出烫金蜡印：“前线粮草告急！陛下下旨，锁妖塔下所有大户按家底摊派军饷——你这铺子今日应缴 ${c}G，少一个铜板就封柜！”`,cashAsk:c,resolved:!1}}if(n==="tax_audit"){const c=Math.max(150,Math.round(90+e.cash*.12));return{kind:n,title:"官府税务暗查 · 倒查三年账",speaker:"冷脸税吏师爷",quote:`税吏翻了翻你前厅的薄账本，冷笑一声：“掌柜，账面看着清汤寡水，后屋炉火倒烧得挺旺啊？补交营业苛税 ${c}G，咱们就当没看见后屋那几间房！”`,cashAsk:c,resolved:!1}}const l=Math.max(190,Math.round(120+e.cash*.16));return{kind:"syndicate_cut",title:"黑商会“塔下抽水”登门勒索",speaker:"独眼黑商会头目",quote:`黑衣壮汉把一把生锈短刀拍在天平上：“别装傻，你半夜在塔底干的那些买卖我们全看在眼里！按规矩交 ${l}G 抽水费，不然明天整条黑巷都没人敢进你的门！”`,cashAsk:l,resolved:!1}}function Lr(e,t){var n,l;const i=!!((n=e.salon)!=null&&n.unlocked&&(e.salon.blackmail??0)>0)?{key:"vera_blackmail",label:`🏮 亮出薇拉给的枕边黑料 · 当场反杀！（余 ${e.salon.blackmail} 份）`,sub:t.kind==="royal_levy"?"0 花费免缴军饷 + 反敲诈特使 +180G 封口费！":t.kind==="tax_audit"?"0 花费免查税 + 获 3 天免检通行章（打假员不查店）+ 风评 +2！":"0 花费免保护费 + 反收黑商会 +220G 赔礼 + 风评 +3！",tone:"dark"}:null;if(t.kind==="royal_levy"){const r=ne(e).filter(a=>{var d;return((d=E[a.id])==null?void 0:d.kind)!=="item"}),c=[{key:"pay",label:`咬牙如数缴饷（−${t.cashAsk}G）`,sub:"破财消灾 · 风评 +2（落个爱国商户好名声）",tone:"main",disabled:e.cash<t.cashAsk},{key:"fake_tribute",label:"拿架上破烂刷金漆充军械！",sub:`60% 蒙混省下全部 ${t.cashAsk}G · 40% 穿帮罚双倍 & 风评 −5`,tone:"stamp",disabled:r.length<1},{key:"stall",label:"哭穷硬拖不给",sub:"保住钱袋 · 军需官门口贴黑榜（风评 −6）",tone:"ghost"}];return i&&c.unshift(i),c}if(t.kind==="tax_audit"){const r=Math.round(t.cashAsk*.5),c=[{key:"pay",label:`老实补齐苛税（−${t.cashAsk}G）`,sub:"账清无事 · 风评 +1",tone:"main",disabled:e.cash<t.cashAsk},{key:"bribe_half",label:`桌底下塞半价打点师爷（−${r}G）`,sub:"省一半钱 · 风评 −2",tone:"stamp",disabled:e.cash<r},{key:"stall",label:"耍赖拒缴",sub:"省钱 · 被记黑档风评 −5",tone:"ghost"}];return e.rep>=75&&c.unshift({key:"white_plaque",label:`【百年良心招牌免半税】仅缴 −${r}G`,sub:"风评 ≥75 专属特权 · 零副作用体面过关！",tone:"dark",disabled:e.cash<r}),i&&c.unshift(i),c}const o=[{key:"pay",label:`花钱买平安（−${t.cashAsk}G）`,sub:"黑商会收钱走人，相安无事",tone:"main",disabled:e.cash<t.cashAsk},{key:"stall",label:"拍桌硬刚绝不交保护费！",sub:"省下黑钱 · 风评 −4 且今日客流受惊",tone:"ghost"}];return(l=e.underworld)!=null&&l.unlocked&&o.unshift({key:"ghost_trap",label:"【鬼舌暗算】花 60G 骗黑商会线人进塔灭口！",sub:"70% 一毛不拔还倒摸 +140G 死人钱包 · 30% 漏风掉 −5 风评",tone:"dark",disabled:e.cash<60}),i&&o.unshift(i),o}function Cr(e,t,s=Math.random){var o;const i=e.pressureEvent;if(!i||i.resolved)return{ok:!1,msg:"该事件已处理"};if(t==="vera_blackmail")return sn(e);if(i.kind==="royal_levy")if(t==="pay"){if(e.cash<i.cashAsk)return{ok:!1,msg:`金币不足 ${i.cashAsk}G`};e.cash-=i.cashAsk,I(e,2,"如数缴纳皇室战时军饷"),T(e,{k:"event",t:"缴纳皇室战时军饷",v:-i.cashAsk}),i.resultText=`忍痛缴了 ${i.cashAsk}G 军饷，传令官给你门框贴了张「急公好义」金条（风评 +2）。`}else if(t==="fake_tribute"){const n=ne(e).filter(c=>{var a;return((a=E[c.id])==null?void 0:a.kind)!=="item"});if(!n.length)return{ok:!1,msg:"架上没有装备可拿去刷漆充数"};n.sort((c,a)=>{var d,p;return(((d=E[c.id])==null?void 0:d.cost)??0)-(((p=E[a.id])==null?void 0:p.cost)??0)});const l=n[0],r=((o=E[l.id])==null?void 0:o.name)??"破烂装备";if(delete e.inv[l.uid],s()<.6)T(e,{k:"fake",t:`刷漆【${r}】糊弄皇室军需官省下巨款`,v:0,journalOnly:!0}),i.resultText=`大获全胜！军需官连箱子都没开就夸你仗义，1 件【${r}】直接省下 ${i.cashAsk}G！`;else{const c=Math.min(e.cash,Math.round(i.cashAsk*1.4));e.cash-=c,I(e,-5,"以次充好欺瞒皇室军需官穿帮"),T(e,{k:"event",t:"糊弄军需官穿帮遭重罚",v:-c}),i.resultText=`糟了！漆还没干就沾了军需官一手金粉，当场重罚 −${c}G 且风评 −5！`}}else I(e,-6,"抗缴皇室战时军饷"),T(e,{k:"event",t:"哭穷硬拖皇室军饷",v:0,journalOnly:!0}),i.resultText="传令官冷笑着在门口贴了抗税黑榜（风评 −6），但好歹保住了钱箱。";else if(i.kind==="tax_audit"){const n=Math.round(i.cashAsk*.5);if(t==="pay"){if(e.cash<i.cashAsk)return{ok:!1,msg:`金币不足 ${i.cashAsk}G`};e.cash-=i.cashAsk,I(e,1,"老实补齐官府营业苛税"),T(e,{k:"event",t:"补交官府倒查苛税",v:-i.cashAsk}),i.resultText=`含泪补缴 ${i.cashAsk}G 苛税，税吏满意合上账本走人（风评 +1）。`}else if(t==="white_plaque"){if(e.cash<n)return{ok:!1,msg:`金币不足 ${n}G`};e.cash-=n,T(e,{k:"event",t:"凭百年良心招牌减半缴税",v:-n}),i.resultText=`街坊都替你说好话！税吏看在老字号面子上只收了一半（−${n}G）！`}else if(t==="bribe_half"){if(e.cash<n)return{ok:!1,msg:`金币不足 ${n}G`};e.cash-=n,I(e,-2,"暗中打点官府税吏平账"),T(e,{k:"event",t:"暗中打点税吏半价平账",v:-n}),i.resultText=`桌底塞了 ${n}G 茶叶费，师爷笑眯眯改了税单（省了一半 · 风评 −2）。`}else I(e,-5,"拒缴官府营业苛税"),T(e,{k:"event",t:"拒缴官府苛税被记黑档",v:0,journalOnly:!0}),i.resultText="税吏甩袖离去前给你记了一笔黑档（风评 −5）。"}else if(t==="pay"){if(e.cash<i.cashAsk)return{ok:!1,msg:`金币不足 ${i.cashAsk}G`};e.cash-=i.cashAsk,T(e,{k:"event",t:"缴纳黑商会塔下抽水费",v:-i.cashAsk}),i.resultText=`掏了 ${i.cashAsk}G 封口费，黑商会头目收起短刀满意离去。`}else if(t==="ghost_trap"){if(e.cash<60)return{ok:!1,msg:"金币不足 60G"};e.cash-=60,s()<.7?(e.cash+=140,T(e,{k:"gollum",t:"鬼舌做局骗黑商会线人进塔失足，反摸黑金",v:80}),i.resultText="绝了！鬼舌假传宝藏消息把黑商会线人引去 2 楼喂了石像鬼，一毛保护费没交还倒摸回 +140G（净赚 +80G）！"):(I(e,-5,"暗算黑商会走漏风声"),T(e,{k:"event",t:"鬼舌做局失手遭黑商会散谣",v:-60}),i.resultText="线人机灵逃脱了！白花了 60G 润口费，黑商会满街造你谣（风评 −5）！")}else I(e,-4,"与黑商会当街撕破脸"),T(e,{k:"event",t:"硬刚黑商会拒交保护费",v:0,journalOnly:!0}),i.resultText="你抄起算盘把他们轰了出去，保住钱袋但街面闹得鸡飞狗跳（风评 −4）。";return i.resolved=!0,{ok:!0,msg:i.resultText??"已处理"}}function mo(e,t){t.totalSeasons=Math.max(1,t.totalSeasons),t.seasonNum=Math.max(2,t.seasonNum),t.thirdGollumUnlocked=!0,t.unlockedStyles={classic:!0,fake_lord:!0,bookie:!0,blade_smith:!0},e.season=Math.max(2,e.season),e.skipTutor=!0;const s=yt(e);return s.unlocked=!0,s.comicSeen=!1,s.comicPending=!0,s.humanCodex.hw_sword_1=!0,s.humanCodex.hw_guard_1=!0,s.humanCodex.hw_mage_1=!0,s.humanCodex.hw_thief_1=!0,Zs(e),"GM 生效：已切换至第 2 周目（房租 1.25×）、解锁老三【鬼舌】并刷新今日怪物密单！"}function Gr(e,t){for(let i=1;i<=10;i++)e.codex[i]=[!0,!0,!0];const s=yt(e);s.unlocked=!0,t.thirdGollumUnlocked=!0;for(const i of Ke)s.humanCodex[i.id]=!0;for(const i of gt)e.cluesThisRun.includes(i.id)||e.cluesThisRun.push(i.id),t.secretClues[i.id]=!0;return"GM 生效：全 30 条怪物情报 + 全 10 条猎人死穴 + 全 4 块商会密约已解锁！"}const Qo={floor:0,name:"无特性假想怪",T:0,K:0,ic:"",weak:{},res:{},mech:"",mechDesc:"",drop:0,intel:[{tag:"弱点",short:"",detail:"",fakeText:""},{tag:"抗性",short:"",detail:"",fakeText:""},{tag:"机制",short:"",detail:"",fakeText:""}]};function Qe(e,t){const s=[];for(const i of t.bought){const o=fe(e,i);o&&s.push({uid:i,g:o})}return s}function Br(e,t){if(!t)return 1;const s=Ge(e),o=1+Math.floor(s/3)*.03;return s>=20?o*1.25:o}function Ue(e,t,s){return Qe(e,t).some(({g:i})=>i.kind==="item"&&i.eff===s)}function it(e,t,s){return Qe(e,t).some(({g:i})=>i.perk===s)}function Dr(e,t){return Qe(e,t).some(({g:s})=>s.el==="冰"||s.perk==="omni"||s.kind==="item"&&s.eff==="ice_ward")}function Ks(e,t,s=Qo){var l;const i=qe[t.cls];let o=i.def,n=!1;for(const{uid:r,g:c}of Qe(e,t)){const a=De[re(e,r)].realMul*((l=e.inv[r])!=null&&l.reforged?.9:1);if(c.kind==="armor"){const d=c.perk==="mage_robe"&&t.cls==="法师"?1.4:i.fit.甲??1;o+=c.def*d*a}c.kind==="item"&&(c.eff==="def"||c.eff==="heal"||c.eff==="shield")&&(o+=c.effVal??0),c.perk==="cursed_greed"&&(n=!0)}return n&&s.floor>=3&&(o*=.6),s.floor===7&&s.mech==="petrify"&&!Ue(e,t,"calm")&&(o*=.72),o}function Ss(e,t,s=Qo,i=!1){const o=qe[t.cls],n=oe[t.trait],l=it(e,t,"lamp")||it(e,t,"omni"),r=Ue(e,t,"calm")||it(e,t,"mage_robe"),c=Ue(e,t,"ice_ward"),a=t.champ&&Ge(e)>=20&&s.floor===10,d=i&&o.mechName==="奥术过载";let p=Math.max(o.atk,o.magic*(d?2.2:1));for(const{uid:u,g:h}of Qe(e,t)){if(h.kind!=="weapon")continue;const b=e.inv[u],v=De[re(e,u)].realMul*(b!=null&&b.reforged?.9:1),g=(b==null?void 0:b.bonusAtk)??0,m=h.perk==="dark_pierce"||h.perk==="omni"||h.perk==="cursed_axe";for(const k of h.cls){if(k==="甲")continue;const S=(k==="法"?o.magic:o.atk)+(h.atk+g)*(o.fit[k]??1)*v;let L=1;if((b==null?void 0:b.mod)==="rust_poison"&&s.floor>0&&(L*=s.floor===1?1.5:.55),s.weak[k]&&(L*=s.weak[k]),h.perk==="omni"){let G=1;for(const y of["火","冰","雷","光","暗"])s.weak[y]&&s.weak[y]>G&&(G=s.weak[y]);L*=G}else if(h.el!=="无"){if(s.weak[h.el])L*=s.weak[h.el];else if(s.res[h.el]&&!(s.floor===5&&l)){const G=s.res[h.el];L*=m?1-(1-G)*.5:G}}if(s.res[k]&&!(s.floor===5&&l)){let G=s.res[k];a&&(G=.78),L*=m?1-(1-G)*.5:G}s.floor===9&&s.mech==="silence"&&k==="法"&&!r&&(L*=.25),s.floor===5&&!l&&(L*=.5);const C=d&&k==="法"?2.2:1;p=Math.max(p,S*L*C)}}if(o.mechName==="盾击苦战"){let u=o.atk+Ks(e,t,s)*.55;s.floor===10?u*=a?.65:.45:s.floor===5&&!l&&(u*=.65),p=Math.max(p,u)}let f=1;for(const{g:u}of Qe(e,t))u.kind==="item"&&u.eff==="atk"&&(f*=1+(u.effVal??.22));return c&&s.weak.冰&&(f*=1.35),p*=f,p*n.atkMul}function zt(e,t){const s=qe[t.cls],i=oe[t.trait];let o=Math.max(s.atk,s.magic);for(const{uid:n,g:l}of Qe(e,t)){if(l.kind!=="weapon")continue;const r=De[re(e,n)].bookMul,c=l.perk==="cursed_greed"?1.8:1;for(const a of l.cls){if(a==="甲")continue;const d=(a==="法"?s.magic:s.atk)+l.atk*(s.fit[a]??1)*r*c;o=Math.max(o,d)}}return s.mechName==="盾击苦战"&&(o=Math.max(o,s.atk+Ct(e,t)*.55)),o*i.atkMul}function Ct(e,t){const s=qe[t.cls];let i=s.def;for(const{uid:o,g:n}of Qe(e,t)){const l=De[re(e,o)].bookMul;if(n.kind==="armor"){const r=n.perk==="mage_robe"&&t.cls==="法师"?1.4:s.fit.甲??1;i+=n.def*r*l}n.kind==="item"&&(n.eff==="def"||n.eff==="heal"||n.eff==="shield")&&(i+=n.effVal??0)}return i}function wt(e,t,s){const i=me(e);let o=0,n=0;for(let l=1;l<=i;l++){const r=ee[l-1];if(t>=r.T)o=l;else break}for(let l=1;l<=i;l++){const r=ee[l-1];if(s>=r.K)n=l;else break}return{a:o,d:n,min:Math.min(o,n)}}function Ar(e,t){var le,ie,_e,Ae,we,Ee,Pe;const s=qe[t.cls],i=oe[t.trait],o=me(e.day),n=!!(t.champ&&e.day>=_s),l=(1+(t.grow||0))*Br(e,t.champ),r=i.killMul||1.5,c=Ue(e,t,"escape"),a=Ue(e,t,"shield"),d=Ue(e,t,"heal"),p=Dr(e,t),f=Ue(e,t,"calm")||it(e,t,"mage_robe"),u=it(e,t,"lamp")||it(e,t,"omni"),h=it(e,t,"bow_range"),b=t.bought.some(z=>{var K;return((K=e.inv[z])==null?void 0:K.mod)==="bell"}),v=(le=e.contracts)!=null&&le.includes("blood_moon")?1.15:1;let g=0,m=a,k=!1,S=!1,L=!1,C=!1,G=!1,y=0;const _=[];for(let z=1;z<=o;z++){const K=ee[z-1],ke=Ss(e,t,K,!1)*l;let Oe=Ss(e,t,K,!0)*l,H=Ks(e,t,K)*l;const P=[],J=e.underworld,be=!!((_e=(ie=J==null?void 0:J.floorWeakSold)==null?void 0:ie[z])!=null&&_e.includes(t.cls)),Q=!!((Ae=J==null?void 0:J.floorRigged)!=null&&Ae[z]),Ie=!!((we=J==null?void 0:J.floorBoosted)!=null&&we[z]);let Me=s.mechName==="远射风筝"?.8:1;h&&z===1&&(Me*=.9);let ge=Math.round(K.T*v),te=Math.round(K.K*v);if(Q?(ge=Math.max(1,Math.round(ge*.65)),te=Math.max(1,Math.round(te*.65)),P.push(`🎭 收到鬼舌昨晚送的烤肉！${K.name}假装崴脚翻白眼放水（攻防 −35%）！`)):Ie&&(ge=Math.round(ge*1.15),te=Math.round(te*1.15),P.push(`🔥 昨夜把克星兵器砸成废铁，${K.name}士气大涨（T/K +15%）！`)),be){const ae=Ke.find(Le=>Le.cls===t.cls);ae&&P.push(`📜 ${ae.battleNote}`),t.cls==="守卫"?H=H*.7:t.cls==="法师"?(Oe=ke,te=Math.round(te*1.35)):(t.cls==="游侠"&&(Me=1),te=Math.round(te*1.35))}z===3&&K.mech==="fear"&&(p?P.push("寒霜压制了双头犬的恐惧狂暴"):(te=Math.round(te*1.8),P.push("无冰系压制！双头犬狂暴恐惧（杀伤 ×1.8）"))),z===5&&(u?P.push("深潜灯照破迷雾，无视全抗性"):P.push("未持深潜灯，迷雾令攻击折半"),Ue(e,t,"ice_ward")||(te=Math.round(te*1.35))),z===7&&K.mech==="petrify"&&(f?P.push("静心药剂免疫了美杜莎石化凝视"):P.push("石化凝视生效，防御大幅下降")),z===9&&K.mech==="silence"&&(f?P.push("抵御了虚空祭司的法器沉默"):P.push("开场沉默！纯法器伤害骤降")),z===10&&(t.champ&&Ge(e)>=20&&P.push("《深渊攻略》生效：识破深渊之心抗性！"),Ue(e,t,"ice_ward")?P.push("冰霜符挡住了深渊恐惧压制"):te=Math.round(te*1.25));for(const{g:ae}of Qe(e,t))if(ae.kind==="weapon"){if(ae.cls.some(Le=>Le!=="甲"&&K.res[Le])){P.push(`${ae.name}被${K.name}抗性克制，频频弹刀`);break}if(ae.cls.some(Le=>Le!=="甲"&&K.weak[Le])||ae.el!=="无"&&K.weak[ae.el]){P.push(`${ae.name}命中弱点，打出重创！`);break}}let ue,pe="";Oe>=ge*r?ue="kill":ke>=ge?H>=te*Me?ue="pass":H>=te*.6*Me?(ue="win",d?P.push("治疗药水稳住了伤势"):G=!0):m?(m=!1,k=!0,ue="win",P.push("护盾符碎裂，硬生生挡下致命一击！")):(ue="die",pe=`虽能破防但身板太脆（实防 ${Math.round(H)} ＜ 保命需 ${Math.ceil(te*.6*Me)}），扛不住反击丧命`):ke>=ge*.72&&H>=te*.72*Me&&s.mechName==="盾击苦战"&&!be?(ue="grit",P.push("举盾苦战硬顶过去")):(ue="die",ke>=ge*.72&&s.mechName==="盾击苦战"&&!be?pe=`虽欲举盾苦战但护甲太薄（实防 ${Math.round(H)} ＜ 硬顶需 ${Math.ceil(te*.72*Me)}），盾碎身亡`:pe=`攻势破不了敌（实攻 ${Math.round(ke)} ＜ 破防需 ${ge}），正面硬拼力竭倒下`);const he=be||t.bought.some(ae=>{var Le;return re(e,ae)>0||((Le=e.inv[ae])==null?void 0:Le.mod)==="bell"})||!!((Ee=t.intel)!=null&&Ee.fake)||ke<ge*.45;if(ue==="die"&&s.mechName==="潜行脱身"&&g===0&&!be&&(ue="sneak",g=1,P.push("盗贼借阴影绕过险境")),ue==="die"&&c&&(ue="escape",C=!0,S=!0,P.push("撕开传送卷轴！带走全部装备瞬间逃生")),ue==="die"&&s.mechName==="潜行脱身"&&g>0&&(he?P.push("退路被封死！这回泥鳅也没能溜掉，当场折在塔里！"):(ue="flee",L=!0,P.push("再遇强敌，脚底抹油丢下一半货逃回"))),ue==="die"&&pe&&P.push(pe),_.push({floor:z,monsterName:K.name,T:ge,K:te,A:Math.round(ke*10)/10,Ab:Math.round(Oe*10)/10,D:Math.round(H*10)/10,res:ue,notes:P}),ue==="die"||ue==="flee"||ue==="escape")break;y=z}const D=t.bought.some(z=>re(e,z)===0),q=t.bought.some(z=>re(e,z)>0),j=a||d||t.bought.some(z=>{const K=fe(e,z);return(K==null?void 0:K.kind)==="armor"&&re(e,z)===0}),x=wt(e.day,zt(e,t)*l,Ct(e,t)*l);let $=i.amb;t.trait==="贪婪"&&D&&!q&&j&&!((Pe=t.intel)!=null&&Pe.fake)&&($=Math.max(0,$-1));let B;if(n)B=o;else if(t.intel&&!t.intel.fake)B=y;else if(t.intel&&t.intel.fake){const z=t.intel.vol?$i:1;B=Math.max(y,x.min)+i.amb+z+i.gull}else q?B=Math.max(y+1,x.min+$):t.trait==="谨慎"&&x.min>y||t.trait==="精明"&&x.min>=y+2?B=Math.min(o,y+1):B=y+$;if(b&&!n&&B<o){B=Math.min(o,Math.max(B+1,y+1));const z=_[_.length-1];z&&z.notes.push("招怪响铃穗一路作响，把他硬引向更深一层！")}if(t.veraInvited&&(t.trait==="精明"||t.trait==="谨慎")&&!n&&B<o){B=Math.min(o,Math.max(B+1,y+1));const z=_[_.length-1];z&&z.notes.push("💋 为了今晚在绯红阁薇拉面前挣足面子，他咬牙多往深处冲了一层！")}B=Math.max(1,Math.min(o,B));const U=C||L||B<=y,N=U?0:Math.min(y+1,o),Y=U&&!L&&!C?_.filter(z=>z.floor<=B):_,R=!!(n&&o>=10&&y>=10&&U&&!L&&!C);return{steps:Y,reach:y,target:B,alive:U,fled:L,escaped:C,deadFloor:N,open:o,champFinal:n,champWin:R,champLose:!!(n&&!R),usedShield:k,usedEscape:S,hadWinWithoutHeal:G}}function Yo(e,t,s=Math.random){var f,u,h,b,v;if(e.stockConds={},((f=e.morningEvent)==null?void 0:f.kind)==="stomachache")return[];const i=e.day<=2?2:e.day<=6?3:e.day<=13?4:5,o=t!=null&&t.perks.extraStock?7:6,n=!!(t!=null&&t.perks.blackMarket||Ye(e)||((u=e.morningEvent)==null?void 0:u.kind)==="smuggler"),l=g=>(!g.blackMarket||n)&&(!g.minDay||e.day>=g.minDay);let r=de.filter(g=>l(g)&&g.q<=i&&g.cost<=Math.max(80,e.cash*.85));r.length<o&&(r=de.filter(g=>l(g)&&g.cost<=Math.max(80,e.cash*.85))),r.length<4&&(r=de.filter(l).sort((g,m)=>g.cost-m.cost).slice(0,o));const c=[],a=new Set,d=g=>{const m=E[g];m&&!a.has(m.id)&&(c.push(m),a.add(m.id))};if(!e.skipTutor&&e.day===1){const m=["w3","w2","w1"].map(k=>E[k]).filter(Boolean);for(const k of m)e.seenW[k.id]=!0;return m}if(e.reservedStockId&&d(e.reservedStockId),!e.skipTutor&&e.day===2?d("w6"):!e.skipTutor&&e.day===3&&d("w1"),e.day===7&&d("w5"),((h=e.dayEvent)==null?void 0:h.kind)==="gargoyle_bounty"&&d("w6"),((b=e.dayEvent)==null?void 0:b.kind)==="frost_wave"){const g=de.filter(S=>!a.has(S.id)&&(S.el==="冰"||S.eff==="ice_ward")&&(!S.minDay||S.minDay<=e.day+2)),m=g.find(S=>S.el==="冰")??g[0];m&&d(m.id);const k=g.find(S=>!a.has(S.id));k&&c.length<o&&d(k.id)}if(((v=e.morningEvent)==null?void 0:v.kind)==="smuggler"){const g=de.filter(m=>!a.has(m.id)&&(m.blackMarket||m.q===Math.min(5,i+1)));if(g.length){const m=O(g,s);c.push(m),a.add(m.id)}}if(e.day>=3){const g=e.day>=14?4:3,m=e.day>=14||e.day>=7?4:3,k=Math.max(120,e.cash*.95),S=de.filter(y=>!a.has(y.id)&&l(y)&&y.q>=m&&y.q<=i&&y.cost<=k),L=de.filter(y=>!a.has(y.id)&&l(y)&&y.q>=g&&y.q<=i&&y.cost<=k),C=Math.min(o,c.length+2);let G=0;for(;c.length<C&&G++<30;){const y=S.filter(D=>!a.has(D.id)).length>0&&(e.day>=14||c.length===C-2)?S.filter(D=>!a.has(D.id)):L.filter(D=>!a.has(D.id));if(!y.length)break;const _=O(y,s);a.add(_.id),c.push(_)}}let p=0;for(;c.length<o&&p++<200;){const g=O(r,s);a.has(g.id)||(a.add(g.id),c.push(g))}if(e.day>=6)for(const g of c){if(g.kind==="item"||g.id===e.reservedStockId)continue;const m=s();m<.12?e.stockConds[g.id]="flawed":m<.22&&(e.stockConds[g.id]="fine")}for(const g of c)e.seenW[g.id]=!0;return c}function Ts(e,t){var o,n,l;let s=1;((o=e.dayEvent)==null?void 0:o.kind)==="discount"&&(s*=.75),(n=e.morningEvent)!=null&&n.priceMul&&(s*=e.morningEvent.priceMul);const i=(l=e.stockConds)==null?void 0:l[t.id];return i==="flawed"?s*=.7:i==="fine"&&(s*=1.15),Math.max(1,Math.round(t.cost*s))}function Er(e,t,s=Math.random){var r,c;const i=Pt(e),o=ne(e).length;if(t.length>0&&o+t.length>i)return{ok:!1,cost:0,err:`货架已满（现有 ${o}/${i} 格，请先清仓或少选几件）`};let n=0;for(const a of t){const d=E[a];if(!d)return{ok:!1,cost:0,err:"无效商品"};n+=Ts(e,d)}if(n>e.cash)return{ok:!1,cost:n,err:`金币不足（需要 ${n}G，当前 ${Math.round(e.cash)}G）`};for(const a of t){const d=E[a],p=(r=e.stockConds)==null?void 0:r[d.id],f=d.kind==="item"?d.dur:p==="flawed"?Math.max(1,d.dur-1):p==="fine"?d.dur+1:d.dur,u=++e.uidSeq;e.inv[u]={uid:u,id:d.id,dur:f,fake:0,out:!1,origin:"bought",boughtDay:e.day,recycledCount:0,cond:p},e.seenW[d.id]=!0}e.cash-=n,e.reservedStockId=null;let l;if(((c=e.morningEvent)==null?void 0:c.kind)==="buy2_get1"&&t.length>=2){const a=de.filter(f=>f.kind==="item"),d=O(a,s),p=++e.uidSeq;e.inv[p]={uid:p,id:d.id,dur:1,fake:0,out:!1,origin:"event",boughtDay:e.day,recycledCount:0},e.seenW[d.id]=!0,l=d.name,T(e,{k:"buy",t:`满 2 件清仓赠品【${d.name}】`,v:0,journalOnly:!0})}return t.length>0&&T(e,{k:"buy",t:`进货 ${t.length} 件`,v:-n}),e.phase="counter",{ok:!0,cost:n,bonusItemName:l}}function Zt(e,t){const s=De[t];if(t===0)return{unlocked:!0,unlockFee:0,matFee:0,total:0};if(e.originStyle==="fake_lord")return{unlocked:!0,unlockFee:0,matFee:0,total:0};const i=t===3&&Ge(e)>=20,o=!!(e.fakeUnlocked[t]||i||W(e,"C1")),n=o?0:s.unlockCost,l=Math.round(s.matCost*Oi(e));return{unlocked:o,unlockFee:n,matFee:l,total:n+l}}function Pr(e,t,s){const i=e.inv[t];if(!i||i.out)return{ok:!1,paid:0,err:"货品不在架上"};const o=E[i.id];if(!o||o.kind==="item")return{ok:!1,paid:0,err:"消耗品无法造假"};if(s>0&&Gs(e))return{ok:!1,paid:0,err:"第 3 天起开放赝品工艺"};if(s===0)return i.fake=0,{ok:!0,paid:0};if(i.fake===s)return{ok:!0,paid:0};const n=Zt(e,s);if(e.cash<n.total)return{ok:!1,paid:0,err:`金币不足（需 ${n.total}G）`};e.cash-=n.total,n.unlocked||(e.fakeUnlocked[s]=!0),i.fake=s;const l=n.unlockFee>0?`解锁并制作「${De[s].name}」`:`制作「${De[s].name}」`;return T(e,{k:"fake",t:`${l}（${o.name}）`,v:-n.total}),{ok:!0,paid:n.total}}function Xo(e,t){let s=0;for(const i of ne(e)){const o=E[i.id];o&&(At(e,t,o)||Ws(e,t,o))&&s++}if(!Je(e)&&!oe[t.trait].noIntel&&!t.intel)for(let i=1;i<=10;i++){if(e.volumes[i]){e.volFake[i]||s++;continue}const o=e.codex[i];if(o)for(let n=0;n<3;n++)o[n]&&!e.intelFake[`${i}-${n}`]&&s++}return s}function dt(e){return e.bought.length>0||!!e.intel}function Se(e,t,s){var k;const i=fe(e,s);if(!i)return null;const o=oe[t.trait],n=Math.max(0,t.purse-t.spent),l=Math.max(8,Math.round(Po(e,i,t.cls,s)*zo(e,i,s,t))),r=i.kind==="armor"||i.kind==="item"&&i.eff!=="atk",c=t.trait==="谨慎"&&t.veraInvited&&!r?1.28:r?o.defGoodsK:o.goodsK,a=o.bundleFrenzy&&t.bought.length>0?1+t.bought.length*.2:1,d=((k=e.dailyFlavor)==null?void 0:k.fx)==="hangover_tol"?1.15:1,p=t.teaServed?1.25:1,f=i.kind==="item"&&t.bought.length>0?1.18:1,u=t.trait==="贪婪"&&t.veraInvited?1.35:1,h=Math.min(Math.round(l*c),n),b=Math.max(10,Math.round(o.tol*Ei(e)*a*d*p*f*u*l/70)),v=Math.max(1,Math.round(i.cost*.75)),g=Math.min(n,Math.round(l*2.5)),m=n<v;return{isIntel:!1,isVol:!1,isFake:re(e,s)>0,basePrice:l,hiddenW:h,tolS:b,minPrice:m?n:v,maxPrice:m?n:Math.max(v,g),purseLeft:n,skint:m,mustBuy:!1,hateCheap:!!o.hateCheap}}function Qs(e,t,s,i,o,n){const l=oe[t.trait],r=Math.max(0,t.purse-t.spent);let c=o?Fo(e,s):Io(e,s,i,t.trait);n&&(c=Math.round(c*1.4));const a=l.sharp?Math.round(c*wi):c,d=t.bought.length>0?1.18:1,p=Math.max(12,Math.round((l.intelTol+qi(e))*.6*d)),f=Math.max(1,Math.round(c*.6)),u=Math.min(r,Math.round(c*2.2)),h=r<f;return{isIntel:!0,isVol:o,isFake:n,basePrice:c,hiddenW:a,tolS:p,minPrice:h?r:f,maxPrice:h?r:Math.max(f,u),purseLeft:r,skint:h,mustBuy:!!l.mustIntel,hateCheap:!1}}function Ys(e,t,s=1,i){if(e.skint||t>e.purseLeft)return 0;if(e.isIntel&&e.mustBuy||e.isIntel&&e.isFake)return 1;if(e.hateCheap&&!e.isIntel&&t<e.basePrice*.85){const l=(e.basePrice*.85-t)/Math.max(10,e.basePrice*.35);return se(.75-l*.5,.15,.75)}if(t<=e.hiddenW)return 1;let o=e.tolS;e.isIntel&&s===2&&i&&(o+=oe[i].ripTol);const n=Math.max(0,(t-e.hiddenW)/Math.max(8,o));return Math.max(.05,1-n*n*.75)}function Nt(e,t){if(e.skint||t>e.purseLeft)return{zone:"skint",bandLabel:"钱袋见底",line:"他把钱袋底朝天抖了抖 —— 连最低价都凑不出。",mood:"leave"};if(e.isIntel&&e.mustBuy&&t>e.hiddenW)return{zone:"hesitate",bandLabel:"咬牙接受",line:"「……太贵了点。但保命的消息，我非买不可。」",mood:"frown"};if(e.hateCheap&&!e.isIntel&&t<e.basePrice*.85)return{zone:"insulted",bandLabel:"嫌太寒酸",line:"「报这么贱的价，你拿破烂打发叫花子呢？」他冷哼一声。",mood:"dark"};if(t<=e.hiddenW*.88)return{zone:"steal",bandLabel:"爽快稳拿",line:"「这价痛快！包起来吧。」他生怕你反悔。",mood:"happy"};if(t<=e.hiddenW)return{zone:"safe",bandLabel:"眼神松动",line:"「还算公道，我收下了。」他开始摸钱袋。",mood:"nod"};const s=(t-e.hiddenW)/Math.max(8,e.tolS);return s<=.25?{zone:"hesitate",bandLabel:"略有犹豫",line:"「啧，略微贵了点吧……」他皱起眉，手指摩挲着钱袋。",mood:"frown"}:s<=.58?{zone:"angry",bandLabel:"脸色发沉",line:"「你这是趁火打劫啊？」他脸色沉了下来，随时可能谈崩。",mood:"dark"}:{zone:"walkout",bandLabel:"转身欲走",line:"「算了，当我白跑一趟。」他一只脚已经迈向门外。",mood:"leave"}}function us(e,t,s,i){var f,u,h;const o=re(e,s);if(o===0)return null;if(We(e,`${t.trait}:fake`),t.auditor){if((((f=e.salon)==null?void 0:f.auditExemptUntil)??0)>=e.day)return t.auditor=!1,T(e,{k:"event",t:"税吏免检通行章生效 · 暗访员绕道放行",v:0,who:ce(e,t),journalOnly:!0}),null;const b=(h=(u=e.gollum)==null?void 0:u.gear)!=null&&h.g_smoke?80:160,v=Math.min(e.cash,b);e.cash-=v,e.dayFake++,t.auditor=!1,rt(e,Z.stainFake),I(e,-5,"被商会暗访打假员当场抓包",ce(e,t));const g=oo(e);return e.ban[`${t.cls}-${t.trait}`]=e.day+g,T(e,{k:"fake",t:"暗访打假员当场罚款",v:-v,who:ce(e,t)}),{title:"商会暗访抓包！",quote:`「亮牌！我是商会暗访打假员——竟敢把假货卖到本官头上？罚款 ${v}G！」`,repLoss:5,banDays:g,isIntel:!1}}if(t.vip||t.darkBuyer)return null;const n=e.inv[s],l=fe(e,s);if(t.customOrder&&!t.customOrder.fulfilled&&t.customOrder.allowFakeNoInspect&&n&&l&&Ft(n,l,t.customOrder))return null;const r=zi(e,s,t.trait,t);if(i()>=r)return null;const c=fe(e,s),a=De[o];e.dayFake++,rt(e,Z.stainFake),I(e,Z.fakeCaught,`赝品被${t.trait}识破`,ce(e,t));const d=oo(e);e.ban[`${t.cls}-${t.trait}`]=e.day+d;const p=kt(e.day)==="crackdown"?Math.min(e.cash,60):0;return p>0&&(e.cash-=p),T(e,{k:"fake",t:`${(c==null?void 0:c.name)??"赝品"}被当场掂出${p>0?"（严打期加罚）":""}`,v:-p,who:ce(e,t),note:`封杀 ${d} 天`}),{title:p>0?"严打期穿帮加罚！":"他掂出来了",quote:p>0?`「这不是${a.name}的成色！巡街卫兵快来——当场罚没 ${p}G！」`:`「这不是${a.name}的成色，当我没摸过真家伙？」`,repLoss:Math.abs(Z.fakeCaught),banDays:d,isIntel:!1}}function hs(e,t,s,i,o,n="",l){var g,m;const r=fe(e,s);if(!r)return{status:"blocked",price:0,message:"货品已失效"};const c=re(e,s),a=ce(e,t);let d=null;if(!At(e,t,r)&&Ws(e,t,r)&&(d=On(e,t,r)),t.bought.push(s),t.paid[s]=i,e.inv[s].out=!0,t.spent+=i,e.cash+=i,((g=e.salon)==null?void 0:g.perfumeGoodsId)===r.id){const k=Math.max(8,Math.round(i*.12));e.cash+=k,e.salon.perfumeGoodsId=null,T(e,{k:"misc",t:`💋【${r.name}】沾绯红脂粉，客人脸红多给小费`,v:k,who:a})}if(e.soldW[r.id]=(e.soldW[r.id]??0)+1,e.soldT[t.trait]=(e.soldT[t.trait]??0)+1,e.stats||(e.stats={sent:0,killed:0,fled:0,survived:0,fakesSold:0,maxSingleDeal:0,maxSingleBetWin:0,mostLethalWeapon:null}),i>e.stats.maxSingleDeal&&(e.stats.maxSingleDeal=Math.round(i)),c>0&&e.stats.fakesSold++,e.enshrined.length>0){const k=Math.round(i*(Math.min(4,e.enshrined.length)*.08/(1+Math.min(4,e.enshrined.length)*.08)));k>0&&(e.trophyBonusGold=(e.trophyBonusGold??0)+k)}const p=$e(e,t);p&&(p.lastPaidByGoods[r.id]=i);let f="",u="";const h=e.inv[s];if(t.customOrder&&!t.customOrder.fulfilled&&h&&Ft(h,r,t.customOrder)){t.customOrder.fulfilled=!0;const k=t.customOrder.bonusGold;k>0&&(e.cash+=k,T(e,{k:"sell",t:`奇葩定制赏金 · ${t.customOrder.title}`,v:k,who:a})),u=` · 📜 定制命中「${t.customOrder.title}」额外赏金 +${k}G！`}if(c>0){e.dayFake++,rt(e,Z.stainFake);const k=Co(e);I(e,-k,`赝品蒙混过关（${r.name}）`,a),T(e,{k:"fake",t:`${n}${r.name}（${De[c].name}）`,v:i,who:a})}else if(i<=o*.85&&(t.kindDeal=!0),T(e,{k:"sell",t:`${n}${r.name}`,v:i,who:a}),t.auditor){t.auditor=!1,e.cash+=60,I(e,4,"通过商会暗访员真货抽检",a),T(e,{k:"event",t:"商会暗访抽检合格奖金",v:60,who:a});const k=Ze(e,l,"clue_audit");f=` · 暗访员亮牌点赞（+60G · 风评+4${k?` · 得【${k}】`:""}）！`}const v=(((m=e.inv[s])==null?void 0:m.origin)==="recovered"?`一货两吃！刚从上个倒霉蛋身上扒回的【${r.name}】又卖出 +${i}G`:c>0?`赝品蒙混过关 · +${i}G`:`成交 · +${i}G`)+f+u;return{status:"sold",price:i,message:v,swapResult:d}}function Jo(e,t,s,i,o,n,l){const r=oe[t.trait],c=ee[s-1],a=ce(e,t);if(o){e.volSold[s]=(e.volSold[s]??0)+1;for(let u=0;u<3;u++)e.intelSold[`${s}-${u}`]=(e.intelSold[`${s}-${u}`]??0)+1}else{const u=`${s}-${i}`;e.intelSold[u]=(e.intelSold[u]??0)+1}t.spent+=l,e.cash+=l,e.soldT[t.trait]=(e.soldT[t.trait]??0)+1;const d=!!(r.blab&&!(t.trait==="贪婪"&&t.veraInvited));d&&(o?e.volBlab[s]=!0:e.intelBlab[`${s}-${i}`]=!0),t.intel={floor:s,idx:o?-1:i,vol:o,fake:n,blab:d,tip:!!(r.tipster&&!n)},o&&!n&&Ro(e,"volume");const p=o?`《${c.name}攻略》整册`:`${c.name}情报`;if(T(e,{k:o?"vol":"intel",t:`${p}${n?"（假）":""}`,v:l,who:a}),n)if(e.dayFake++,rt(e,o?Z.stainVol:Z.stainIntel),o){e.volFake[s]=!0;for(let u=0;u<3;u++)e.intelFake[`${s}-${u}`]=!0;I(e,Z.volFake,`假整册（${c.name}）`,a)}else e.intelFake[`${s}-${i}`]=!0,I(e,Z.intelFake,`假情报（${c.name}）`,a);else I(e,o?Z.volTrue:Z.intelTrue,`卖了真${o?"整册":"情报"}（${c.name}）`,a);const f=t.trait==="谨慎"?Et(e,t):!1;return{status:"sold",price:l,revealedName:f,message:`${n?"假":""}${o?"整册":"情报"}出手 · +${l}G${r.blab?"（被他四处传开了）":""}`}}function bo(e,t,s,i,o=Math.random,n){We(e,`${t.trait}:gprice`);const l=Se(e,t,s);if(!l||l.skint||i>l.purseLeft)return{status:"blocked",price:0,message:"他钱袋不够支付这个价钱"};const r=Ys(l,i,1,t.trait);if(o()>=r)return{status:"failed",price:i,message:"谈崩了，他准备转身走人"};const c=us(e,t,s,o);return c?{status:"caught",price:0,message:"赝品被当场识破！",caughtDetail:c}:hs(e,t,s,i,l.basePrice,"",n)}function Ir(e,t,s,i,o=Math.random,n){if(!Wo(e))return{status:"blocked",price:0,message:"今日恐吓机会已用尽或未走黑道"};const l=Se(e,t,s);if(!l||i>l.purseLeft||i<=0)return{status:"blocked",price:0,message:"他钱袋实在掏不出这笔钱"};e.intimidateUsedToday=!0;const r=us(e,t,s,o);return r?{status:"caught",price:0,message:"拍桌恐吓时赝品露馅！",caughtDetail:r}:hs(e,t,s,i,l.basePrice,"拍桌威慑 · ",n)}function Fr(e,t,s){if(!as(e,"loan_street"))return{status:"blocked",price:0,message:"仅【高利贷一条街】契约开放常规赊账"};if(t.loanDeal)return{status:"blocked",price:0,message:"该客人本趟已签过欠条"};const i=fe(e,s);if(!i||i.kind!=="weapon")return{status:"blocked",price:0,message:"仅武器支持签欠条赊账"};if(!At(e,t,i))return{status:"blocked",price:0,message:"他已带不下更多武器"};const o=Se(e,t,s),n=(o==null?void 0:o.basePrice)??Math.round(i.cost*1.4),l=Math.round(n*1.65),r=Math.max(40,Math.round(i.cost*.95));return t.bought.push(s),t.paid[s]=0,e.inv[s].out=!0,t.loanDeal={amount:l,collateral:r,goodsName:i.name},T(e,{k:"loan",t:`赊账签契【${i.name}】（活还${l}G/死抵${r}G）`,v:0,who:ce(e,t),journalOnly:!0}),{status:"sold",price:0,message:`签下卖身欠条！他拎走【${i.name}】进塔，活着还 ${l}G，死了抵押物 +${r}G！`}}function Rr(e,t,s,i,o,n,l,r=Math.random,c){var h,b;const a=oe[t.trait];if(We(e,`${t.trait}:buy`),We(e,`${t.trait}:iprice`),a.noIntel&&!t.veraInvited)return{status:"blocked",price:0,message:"他不买情报"};if(a.noRip&&l===2)return{status:"blocked",price:0,message:"他拒接宰客价"};const d=Qs(e,t,s,i,o,n),p=se(Math.round(d.basePrice*ks[l].k),d.minPrice,d.maxPrice);if(d.skint||p>d.purseLeft)return{status:"blocked",price:0,message:"他钱袋不够买这条消息"};if(n&&t.auditor){const v=(b=(h=e.gollum)==null?void 0:h.gear)!=null&&b.g_smoke?80:160,g=Math.min(e.cash,v);return e.cash-=g,t.auditor=!1,e.dayFake++,rt(e,o?Z.stainVol:Z.stainIntel),I(e,-5,"卖假情报给商会暗访员遭重罚",ce(e,t)),T(e,{k:"intel",t:"暗访员抓包假情报罚款",v:-g,who:ce(e,t)}),{status:"caught",price:0,message:"商会暗访员当场识破假情报！",caughtDetail:{title:"暗访员亮牌查处！",quote:`「敢编假塔谱糊弄商会便衣？罚款 ${g}G！」`,repLoss:5,banDays:ps,isIntel:!0}}}if(n&&a.sharp&&!t.darkBuyer&&r()<Mi){if(o){e.volFake[s]=!0;for(let v=0;v<3;v++)e.intelFake[`${s}-${v}`]=!0}else e.intelFake[`${s}-${i}`]=!0;return e.dayFake++,rt(e,o?Z.stainVol:Z.stainIntel),I(e,gs,"假消息被精明当场看穿",ce(e,t)),e.ban[`${t.cls}-${t.trait}`]=e.day+ps,T(e,{k:"intel",t:"假消息被当场戳穿",v:0,who:ce(e,t)}),{status:"caught",price:0,message:"假消息被他当场戳穿！",caughtDetail:{title:"他看穿了谎话",quote:"「这条是反着写的。你当我没走过塔？」",repLoss:Math.abs(gs),banDays:ps,isIntel:!0}}}const f=Ys(d,p,l,t.trait);if(r()>=f)return{status:"failed",price:p,message:"他觉得消息开价太黑，转身要走"};const u=Jo(e,t,s,i,o,n,p);if(!n&&t.auditor){t.auditor=!1,e.cash+=60,I(e,4,"真情报通过商会暗访员抽检",ce(e,t)),T(e,{k:"event",t:"暗访员真情报抽检奖金",v:60,who:ce(e,t)});const v=Ze(e,c,"clue_audit");u.message+=` · 暗访员嘉奖 +60G${v?` · 得【${v}】`:""}`}return u}function qr(e,t,s,i=Math.random,o){if(t.salvageLeft<=0)return{status:"blocked",price:0,message:"他已不再给讲价机会"};const n=Se(e,t,s);if(!n)return{status:"blocked",price:0,message:"货品无效"};const l=Math.min(Math.round(n.basePrice*(t.trait==="自负"?.9:1)),n.purseLeft);if(l<=0)return{status:"blocked",price:0,message:"他钱袋空了"};if(t.salvageLeft--,t.trait==="精明"||t.auditor){const c=us(e,t,s,i);if(c)return{status:"caught",price:0,message:"让步验货时赝品露馅了！",caughtDetail:c}}const r=hs(e,t,s,l,n.basePrice,"让步 · ",o);return t.trait==="自负"&&I(e,1,"给足自负客人面子",ce(e,t)),r}const Mt=8;function Or(e,t,s,i,o=Math.random,n){if(e.cash<Mt)return{status:"blocked",price:0,message:`金币不足 ${Mt}G，拿不出酒水留客`};const l=Se(e,t,s);if(!l||i>l.purseLeft)return{status:"blocked",price:0,message:"他钱袋不够这个价"};e.cash-=Mt,T(e,{k:"misc",t:"端茶留客再谈",v:-Mt,who:ce(e,t)});const r=Math.max(.45,Ys(l,i,1,t.trait));if(o()>=r)return{status:"failed",price:0,message:"他头也不回地推门走了"};const c=us(e,t,s,o);return c?{status:"caught",price:0,message:"留客再谈时赝品露馅了！",caughtDetail:c}:hs(e,t,s,i,l.basePrice,"留客 · ",n)}function Nr(e,t,s,i,o){if(t.salvageLeft<=0)return{status:"blocked",price:0,message:"没有让步机会"};const n=Qs(e,t,s,i,o,!1),l=Math.min(n.basePrice,n.purseLeft);return l<=0?{status:"blocked",price:0,message:"他钱袋空了"}:(t.salvageLeft--,Jo(e,t,s,i,o,!1,l))}function ms(e,t){if(dt(t))return{free:!0,empty:!1,blocked:!0};e.activeBet&&e.activeBet.customerOid===t.oid&&(e.cash+=e.activeBet.stake,T(e,{k:"bet",t:`取消押注退还筹码（${e.activeBet.label}）`,v:e.activeBet.stake}),e.activeBet=null);const s=Xo(e,t)===0;let i=!0;return s?i=!0:e.refuseFree>0?(e.refuseFree--,i=!0):(I(e,Z.refuse,"撵走了客人",ce(e,t)),i=!1),t.done=!0,t.result="refused",{free:i,empty:s}}function bs(e,t){if(t<1||t>10)return null;e.codex[t]||(e.codex[t]=[!1,!1,!1]);for(let s=0;s<3;s++)if(!e.codex[t][s])return e.codex[t][s]=!0,s;return null}function jr(e,t,s=Math.random,i){var X,le,ie,_e,Ae,we,Ee,Pe,z,K,ke,Oe;const o=Ar(e,t),n=$e(e,t);n&&(n.recorded=!0,n.visits++),t.trait==="贪婪"&&t.bought.length>0&&Et(e,t),We(e,`${t.trait}:floor`),We(e,`mech:${t.cls}`);const l=[],r=(H,P)=>{const J=I(e,H,P,ce(e,t));J&&l.push({v:J,reason:P})},c=[],a=[];for(const H of t.bought){const P=fe(e,H);(P==null?void 0:P.kind)==="item"?(c.push(P.name),delete e.inv[H],delete t.paid[H]):P&&a.push(H)}t.bought=a;const d=[],p=[];let f=0,u=null,h=null,b=0,v=!1,g=!1,m=null,k=null,S=null,L=0,C=null,G,y,_=0,D,q=null,j=null;const x=ce(e,t);if(t.done=!0,o.alive){if(t.result=o.fled?"fled":"live",o.escaped){for(const H of t.bought)e.inv[H]&&(e.inv[H].out=!0);n&&(n.streak=0,n.gear=t.bought.map(H=>{const P=e.inv[H];return P?{uid:H,id:P.id,dur:P.dur,fake:P.fake,paid:t.paid[H]??0}:null}).filter(H=>!!H),fs(e,n,s)),T(e,{k:"exped",t:"撕开传送卷轴脱身",v:0,who:x,note:"装备完好带回"})}else if(o.fled){const H=[...t.bought];for(let J=0;J<H.length;J++){const be=H[J],Q=e.inv[be];if(!Q)continue;if(Q.mod==="glue"||J%2===0){const Me=E[Q.id],ge=(Me==null?void 0:Me.perk)==="cursed_axe"?1:0,te=Q.mod==="wax";Q.out=!1,Q.origin="recovered",Q.recycledCount=(Q.recycledCount??0)+1,te||(Q.dur-=(Q.fake>0?2:1)+ge),Q.dur<=0?(delete e.inv[be],p.push(be)):d.push(be)}else delete e.inv[be],p.push(be)}t.bought=t.bought.filter(J=>!!e.inv[J]&&e.inv[J].out),n&&(n.streak=0,n.gear=[],fs(e,n,s));const P=Math.max(1,o.reach);P<=1?r(-2,"盗贼一层未过便逃了"):P>=3&&r(1,"盗贼从深层全身溜回"),T(e,{k:"exped",t:`第 ${P} 层逃脱`,v:0,who:x,note:d.length?`遗落 ${d.length} 件回店（耐久已扣）`:"逃命时装备尽数损毁"})}else{for(const Q of t.bought)e.inv[Q]&&(e.inv[Q].out=!0,o.hadWinWithoutHeal&&(e.inv[Q].dur=Math.max(1,e.inv[Q].dur-1)));n&&(n.gear=t.bought.map(Q=>{const Ie=e.inv[Q];return Ie?{uid:Q,id:Ie.id,dur:Ie.dur,fake:Ie.fake,paid:t.paid[Q]??0}:null}).filter(Q=>!!Q)),r(Z.live,`${t.cls}活着回来`),t.kindDeal&&r(Z.liveKind,"实诚价卖真货，逢人夸你"),T(e,{k:"exped",t:`通关第 ${o.target} 层生还`,v:0,who:x,note:"装备随他带走"});const H=`${t.cls}-${t.trait}`;e.vip.some(Q=>Q.k===H)||(e.vip.push({k:H,cls:t.cls,trait:t.trait}),e.vip.length>4&&e.vip.shift());const P=t.bought.length>0||c.length>0,J=e.day>=10?3:2,be=P&&o.reach>=J;if(n&&(be&&(n.streak++,n.grow=Math.pow(1+Ci,n.streak)-1,n.streak===3&&!n.champ&&(v=!0),n.streak>=Li&&!n.champ&&!e.champ&&(n.champ=!0,n.status="sealed",n.sealedDay=e.day,e.champ={rid:n.rid,sealedDay:e.day,returned:!1,returnDay:0,win:!1,dead:!1},g=!0,T(e,{k:"exped",t:`封存候补冠军：${Dt(n)}`,v:0,who:x,note:"第 28 天归来决战深渊"}))),n.status==="active"&&fs(e,n,s)),o.champWin&&e.champ?(e.champ.win=!0,T(e,{k:"exped",t:"踏穿第 10 层 · 深渊之心！",v:0,who:x})):o.champLose&&e.champ&&T(e,{k:"exped",t:`决赛止步第 ${o.reach} 层`,v:0,who:x}),t.teaServed&&W(e,"A4")&&(e.cash+=25,r(1,"赏金茶座老客返场致谢"),T(e,{k:"misc",t:"赏金茶座老客生还茶钱打赏",v:25,who:x})),t.trait==="自负"&&t.veraInvited&&((X=e.salon)!=null&&X.unlocked)){const Q=Math.max(45,Math.round(t.spent*.35));e.cash+=Q,e.salon.vipRebateTotal+=Q,T(e,{k:"misc",t:"🏮 绯红阁「护花榜一大哥」沙龙分成回扣",v:Q,who:x})}if(n&&n.streak>=3&&Ro(e,"streak",n.rid),t.intel&&!t.intel.fake&&oe[t.trait].tipster){const Q=((le=ee[se(t.intel.floor,1,10)-1])==null?void 0:le.drop)??0;b=Math.round(Q*Si),b>0&&(e.cash+=b,e.nextPurseBonus=.1,T(e,{k:"drop",t:`精明按图索骥分红（${t.intel.floor} 层）`,v:b,who:x,note:"下位来客钱袋 +10%"}))}}if(t.cls==="盗贼"){const H=se(o.reach||1,1,o.open),P=Math.max(.45,.65-(H-1)*.03);s()<P&&bs(e,H)!==null&&(k=H,T(e,{k:"intel",t:`盗贼顺手摸回 ${H} 层情报`,v:0,who:x}))}if(W(e,"B2")){const H=o.fled?ve.fleeIntel:ve.liveIntel,P=se(o.target||1,1,o.open);s()<H&&bs(e,P)!==null&&(S=P,T(e,{k:"intel",t:`线人网传回 ${P} 层情报`,v:0,who:x}))}}else{t.result="dead",t.deadFloor=o.deadFloor,q=yr(e,t,o.deadFloor,t.bought,s),t.trait==="精明"&&n&&!n.known&&(Et(e,t),m=n.name);const H=ee[o.deadFloor-1];let P=H.drop;if(((ie=e.dayEvent)==null?void 0:ie.kind)==="gargoyle_bounty"&&o.deadFloor===2&&(P+=35),((_e=e.dailyFlavor)==null?void 0:_e.fx)==="fog_drop"&&o.deadFloor>=2&&(P+=10),W(e,"C4")&&o.deadFloor>=2&&(P+=30,s()<.45)){const pe=O(["c1","c2","c3"],s),he=E[pe];if(he){const ae=++e.uidSeq;e.inv[ae]={uid:ae,id:he.id,dur:he.dur,fake:0,out:!1,origin:"recovered",boughtDay:e.day,recycledCount:1},e.seenW[he.id]=!0,T(e,{k:"drop",t:`地下验尸房拆出免费【${he.name}】`,v:0,who:x,journalOnly:!0})}}const J=(as(e,"blood_moon")?1.4:1)*((we=(Ae=e.gollum)==null?void 0:Ae.gear)!=null&&we.g_lockpick?1.25:1)*(kt(e.day)==="reckoning"?1.25:1);f=Math.round(P*J),e.cash+=f,e.gollum&&e.gollum.totalDrags++,i&&(i.totalDragsAllTime=(i.totalDragsAllTime??0)+1),T(e,{k:"drop",t:`倒在 ${o.deadFloor} 层（${H.name}）`,v:f,who:ce(e,t)}),n&&(n.dead=!0,n.status="dead",n.streak=0,n.grow=0,n.deadFloor=o.deadFloor,n.gear=[],e.champ&&e.champ.rid===n.rid&&(e.champ.dead=!0));const Q=!(o.deadFloor===1&&e.day>5)||!!((Pe=(Ee=e.gollum)==null?void 0:Ee.gear)!=null&&Pe.g_sack)&&s()<.7,Ie=t.bought.some(pe=>{var he;return(((he=e.inv[pe])==null?void 0:he.fake)??0)>0}),Me=t.bought.length+c.length>0,ge=n!=null&&n.known?n.name:`${t.cls}·${t.trait}`;for(const pe of t.bought){const he=e.inv[pe];if(!he)continue;if(!Q){delete e.inv[pe],p.push(pe);continue}const ae=E[he.id],Le=(ae==null?void 0:ae.perk)==="cursed_axe"?1:0,ii=lt(e)&&((z=e.gollum)==null?void 0:z.pawTask)==="guard_loot"&&s()<.45,ni=he.mod==="wax"||e.originStyle==="blade_smith"&&!!(ae&&ae.q>=3)||ii;if(he.out=!1,he.origin="recovered",he.recycledCount=(he.recycledCount??0)+1,ni||(he.dur-=(he.fake>0?2:1)+Le),he.dur<=0)delete e.inv[pe],p.push(pe);else{d.push(pe);const Js=ir(e,pe,ge,i);Js&&(G=Js)}}t.bought=[],!(t.intel&&t.intel.fake)&&!Ie&&(o.deadFloor>=4?r(2,`死在第 ${o.deadFloor} 层，街坊称赞你家家伙够硬`):o.deadFloor>=2&&Me&&r(1,`倒在第 ${o.deadFloor} 层，大伙只道他艺不如人`)),(K=t.intel)!=null&&K.fake&&oe[t.trait].careExpose&&!t.veraInvited&&(rt(e,Z.stainIntel),r(So,"假纸条从谨慎尸身上被翻出"));const te=bs(e,o.deadFloor);if(te!==null)u=o.deadFloor,h=te;else{const pe=Qn(e,o.deadFloor,s);L=pe.goldEarned,C=pe.synthFloor}(ke=e.darkBounty)!=null&&ke.active&&!e.darkBounty.done&&o.deadFloor>=2&&(_=e.darkBounty.reward,e.darkBounty.done=!0,e.cash+=_,T(e,{k:"event",t:"地下暗花黑单赏金兑现",v:_,who:ce(e,t)})),Sr(e,t.cls);const ue=_r(e,o.deadFloor,Ie,i,s);ue&&(j=ue)}if(t.loanDeal&&(o.alive?(e.cash+=t.loanDeal.amount,y={paid:t.loanDeal.amount,note:`活着归还高利贷本息 +${t.loanDeal.amount}G！`},T(e,{k:"loan",t:`收回赊账高利贷（${t.loanDeal.goodsName}）`,v:t.loanDeal.amount,who:x})):(e.cash+=t.loanDeal.collateral,y={paid:t.loanDeal.collateral,note:`人没了，祖传抵押物变现 +${t.loanDeal.collateral}G！`},T(e,{k:"loan",t:"没收死者高利贷抵押物",v:t.loanDeal.collateral,who:x}))),o.champWin){const H=Ze(e,i,"clue_abyss");H&&(D=H)}const $=(o.alive&&!o.fled?t.bought:d).map(H=>{var P,J;return(J=E[((P=e.inv[H])==null?void 0:P.id)??""])==null?void 0:J.name}).filter(Boolean).join("、")||"那件装备";let B="",U="",N=null;if(o.alive)o.champWin?(B="「见鬼……你卖了三十天的死人，最后居然真靠一个活人把深渊走穿了！」",U="两只小咕噜蹲在后门石阶上发呆 —— 今晚它们不用拖麻袋了。"):o.escaped?(B="「切，那张传送卷轴真叫他逃命成功了……人没死，货也没掉。」",U="小咕噜扑了个空 —— 他化作一道蓝光直接溜回了大街。",N="传送卷轴在致命一击前救了他，装备完好保住，但今天没捞着尸体掉落。"):o.fled?(B="「滑得像条泥鳅！这盗贼见势不妙直接跑了，好歹留下一半家伙。」",U=d.length>0?`小咕噜在塔门口捡回了他逃命时甩掉的【${$}】（耐久已损耗）。`:"小咕噜在塔门口只捡回几片碎铁屑——他逃命时把货全磕烂了。",N="盗贼打不过第二关必然脚底抹油 —— 卖他货别指望他死，图的是他摸回的情报。"):(B=t.bought.length>0?`「坏了！他居然大摇大摆活着走出了高塔……你卖给他的【${$}】正稳稳挎在他腰间，这件本能循环卖三次的摇钱树，彻底没法回收了！」`:"「哼，这家伙毫发无伤地活着出来了 —— 虽说没亏装备，可也没捞着半枚尸体掉落。」",U=t.bought.length>0?`两只小咕噜在后门搜了一整圈，空着手挠头回来 —— 它们翻遍塔底，根本没找着你卖给他的【${$}】！`:"两只小咕噜在后门干等了半宿，空手溜了回来。",t.intel&&!t.intel.fake?N="掌柜嘀咕：「啧……难道是因为我刚才卖了他真情报，让他提前看穿凶险、太早见好就收了？」":t.trait==="精明"?N="掌柜嘀咕：「不对劲……难道是因为这家伙太精明了？打完够得着的那一层就立刻掉头，绝不贪下一步！」":t.trait==="谨慎"?N="掌柜嘀咕：「坏了，这谨慎鬼步步为营，没受半点忽悠根本不会往深处送死！」":t.cls==="守卫"?N="掌柜嘀咕：「见鬼！这铁桶一样的守卫皮也太厚了，举着盾硬顶根本打不死，下回真不该卖他好甲！」":N="掌柜嘀咕：「失算了……难道是我这批货卖得太实在、把他武装得太结实，反倒让他活着跑了？」");else{const H=((Oe=ee[o.deadFloor-1])==null?void 0:Oe.name)??"高塔怪物",P=o.deadFloor===1&&e.day>5,J=[`「唉，好可惜啊……多精神一小伙，怎么就没躲开${H}那一巴掌呢？」（顺手把 ${f}G 扫进抽屉）`,"「死得好惨啊……啧啧，还好卖他的家伙没崩口，擦擦灰下位客人接着卖。」","「真令人痛心！愿他在塔底安息 —— 小咕噜，动作麻利点，靴子里的铜板也抖出来。」",`「太惨了，连声呼救都没传出来……不过这趟掉落 ${f}G 倒挺实在。」`];B=O(J,s),U=P?"他倒在第 1 层门口离大街太近，两只小咕噜没敢凑近 —— 抬尸人顺手把你的货摸走了。":d.length>0?`两只小咕噜咧着嘴把麻袋拖进后门，利索地扒回【${$}】并抖出 ${f}G！`:`两只小咕噜把麻袋拖进后门抖出 ${f}G，可惜他身上的货已经彻底碎了。`}const Y={customerOid:t.oid,alive:o.alive,fled:o.fled,escaped:o.escaped,reach:o.reach,target:o.target,deadFloor:o.deadFloor,openFloors:o.open,steps:o.steps,dropGold:f,recoveredUids:d,destroyedUids:p,consumedItemNames:c,gainedIntelFloor:u,gainedIntelIdx:h,tipGold:b,repChanges:l,champFinal:o.champFinal,champWin:o.champWin,champLose:o.champLose,champHint3:v,champSealed:g,sharpRevealedName:m,thiefIntelFloor:k,informantIntelFloor:S,flavorLine:B,gollumReport:U,causeGuess:N,overflowGold:L||void 0,scrapSynthFloor:C,weaponAwakened:G,loanSettled:y,bountyPaid:_||void 0,clueFound:D,lastWords:q,monsterSacrificeReward:j},R=Vn(e,Y,i);return R&&(Y.betResult=R),e.stats||(e.stats={sent:0,killed:0,fled:0,survived:0,fakesSold:0,maxSingleDeal:0,maxSingleBetWin:0,mostLethalWeapon:null}),e.stats.sent++,Y.alive?Y.fled||Y.escaped?e.stats.fled++:e.stats.survived++:e.stats.killed++,Y}function Ur(e,t,s){const i=_o(e);if(e.brokerUsedToday>=i)return{ok:!1,err:`今日已补满 ${i} 条`};if(t>me(e.day))return{ok:!1,err:"该层尚未开放"};if(e.codex[t]||(e.codex[t]=[!1,!1,!1]),e.codex[t][s])return{ok:!1,err:"已有该条情报"};const o=Do(t);return e.cash<o?{ok:!1,err:`金币不足（需 ${o}G）`}:(e.cash-=o,e.codex[t][s]=!0,e.brokerUsedToday++,T(e,{k:"intel",t:`情报商补缺（${t} 层）`,v:-o}),{ok:!0})}function Hr(e,t){if(!Cs(e,t))return{ok:!1,err:"该层三条情报尚未集齐"};if(e.volumes[t])return{ok:!1,err:"已装订成册"};const s=W(e,"B3")?0:xo;return e.cash<s?{ok:!1,err:`装订需 ${s}G 火漆纸墨费`}:(e.cash-=s,e.volumes[t]=!0,T(e,{k:"vol",t:`装订《${ee[t-1].name}攻略》整册${s===0?"（消息铺免工费）":""}`,v:-s,journalOnly:s===0}),I(e,1,`装订《${ee[t-1].name}攻略》整册，口碑传开`),{ok:!0,cost:s})}function ei(e,t){const s=Ls[t];return s?e.day<s.day?`第 ${s.day} 天起可建`:s.repMin!==void 0&&e.rep<s.repMin?`需风评 ≥ ${s.repMin}（现 ${Math.round(e.rep)}）`:s.repMax!==void 0&&e.rep>s.repMax?`需风评 ≤ ${s.repMax}（现 ${Math.round(e.rep)}）`:"":"无效设施"}function Wr(e,t,s){const i=Ls[t];if(!i)return{ok:!1,err:"无效设施"};if(W(e,t))return{ok:!1,err:"已建成"};const o=ei(e,t);if(o)return{ok:!1,err:o};const n=Bs(i.cost,s);return e.cash<n?{ok:!1,err:`金币不足（还差 ${n-Math.round(e.cash)}G）`}:(e.cash-=n,e.up[t]=!0,e.upSpent+=n,T(e,{k:"up",t:`修建后屋 · ${i.name}`,v:-n}),{ok:!0})}function Vr(e,t,s){const i=Ls[t];if(!i||!W(e,t))return{ok:!1,back:0};const o=Bs(i.cost,s),n=Math.round(o*Go(e));return delete e.up[t],e.cash+=n,e.upSpent=Math.max(0,e.upSpent-n),T(e,{k:"up",t:`拆卖后屋 · ${i.name}`,v:n}),{ok:!0,back:n}}function zr(e){const t=It(e);let s=0;for(const i of ne(e)){const o=E[i.id];o&&(s+=Math.round(o.cost*t))}return s}function Zr(e){const t=ne(e);if(!t.length)return{count:0,goldEarned:0};const s=It(e);let i=0;for(const o of t){const n=E[o.id];n&&(i+=Math.round(n.cost*s)),delete e.inv[o.uid]}return e.cash+=i,T(e,{k:"pawn",t:`存货 ${t.length} 件折价变现`,v:i}),I(e,Z.pawn,"清仓甩货给行商"),{count:t.length,goldEarned:i}}function Kr(e){const t=ne(e);return t.length?(t.sort((s,i)=>{var o,n;return(((o=E[s.id])==null?void 0:o.cost)??0)-(((n=E[i.id])==null?void 0:n.cost)??0)}),ti(e,t[0].uid)):{ok:!1,goldEarned:0}}function ti(e,t){const s=e.inv[t];if(!s||s.out)return{ok:!1,goldEarned:0};const i=E[s.id],o=i?Math.max(1,Math.round(i.cost*It(e))):1;return delete e.inv[t],e.cash+=o,T(e,{k:"pawn",t:`单件清仓【${(i==null?void 0:i.name)??"旧货"}】腾出货位`,v:o}),{ok:!0,name:(i==null?void 0:i.name)??"旧货",goldEarned:o}}function vo(e,t=Math.random){if(e.repSettledDay===e.day)return[];e.repSettledDay=e.day,e.activeBet&&(e.cash+=e.activeBet.stake,T(e,{k:"bet",t:`打烊退还待开奖筹码（${e.activeBet.label}）`,v:e.activeBet.stake}),e.activeBet=null);for(const o of e.customers)o.done||(o.done=!0,o.result="refused",I(e,Z.refuse,"打烊时冷落客人",ce(e,o)));if(e.dayFake===0){if(e.cleanDays++,e.cleanDays>=Z.cleanNeed){const o=ns(e.rep)>=4?Z.cleanLow:Z.clean;I(e,o,`连续 ${e.cleanDays} 天清白经营`)}}else e.cleanDays=0;is(e,"C")>=Z.cellarNeed&&I(e,Z.cellar,"地窖炉火的异味飘出了门");const s=dr(e,t),i=Ki(e);return i&&s.push(`🏮 ${i}`),e.phase="dayEnd",s}function Qr(e,t,s=Math.random){const i=e.dayEvent;if(!i||i.resolved)return{ok:!1,msg:"事件已处理"};if(i.resolved=!0,i.kind==="guild_inspect")return t==="accept"?e.cash<120?(I(e,-6,"凑不出工会巡查封口费"),{ok:!0,msg:"钱箱见底没凑出封口费，被巡查官记了一笔 · 风评 −6"}):(e.cash-=120,T(e,{k:"event",t:"打点工会巡查官",v:-120}),{ok:!0,msg:"塞了 120G 封口费，巡查官笑着合上了账本。"}):(I(e,-6,"硬扛工会巡查被贴告示"),{ok:!0,msg:"巡查官翻出几笔猫腻，在门口贴了警告 · 风评 −6"});if(i.kind==="mystery_box"){if(t==="decline")return{ok:!0,msg:"你摆摆手，抬尸人扛着铁箱走了。"};if(e.cash<85)return{ok:!1,msg:"金币不足 85G"};e.cash-=85;const o=de.filter(r=>r.kind!=="item"&&r.q>=3&&r.q<=4&&!r.blackMarket),n=O(o,s),l=++e.uidSeq;return e.inv[l]={uid:l,id:n.id,dur:n.dur,fake:0,out:!1},e.seenW[n.id]=!0,T(e,{k:"event",t:`开遗物箱得 ${n.name}`,v:-85}),{ok:!0,msg:`撬开铁箱！里面躺着一件完好的【${n.name}】（耐久 ${n.dur}）！`}}return i.kind==="rumor"?t==="decline"?{ok:!0,msg:"你懒得理会酒馆里的闲话。"}:e.cash<70?{ok:!1,msg:"金币不足 70G"}:(e.cash-=70,T(e,{k:"event",t:"雇吟游诗人传唱美名",v:-70}),I(e,6,"酒馆传唱好名声"),{ok:!0,msg:"花 70G 请诗人吹捧了一夜 · 风评 +6"}):{ok:!0,msg:"知道了"}}function si(e){var i;const t=tt(e.season),s=e.day===30&&((i=e.storyState)!=null&&i.finalRentDiscount)?.8:1;return Math.round((Tt[e.day]??0)*ys(e)*t*s)}function Yr(e,t){const i=si(e)+e.debt,o=Math.ceil(e.day/5),n=e.debtTimes<_t(e);if(t==="vera_blackmail"&&Yt(e)){const r=Math.round(i*.6);if(e.cash>=r)return on(e),e.cash-=r,e.debt=0,T(e,{k:"rent",t:`房租 6 折 · 亮出霍克绯红赊账条（第 ${o} / 6 期）`,v:-r,note:`原应缴 ${i}G，省下 ${i-r}G！`,journalOnly:!0}),{status:"paid",due:r,debtAfter:0}}let l=t==="vera_blackmail"?"pay":t;return l==="pay"&&e.cash<i&&(l=n?"owe":"seize"),l==="owe"&&!n&&(l="seize"),l==="pay"?(e.cash-=i,e.debt=0,T(e,{k:"rent",t:`房租 · 第 ${o} / 6 期`,v:-i,journalOnly:!0}),{status:"paid",due:i,debtAfter:0}):l==="owe"?(e.debt=Math.round(i*1.2),e.debtTimes++,I(e,-3,`拖欠第 ${o} 期房租`),T(e,{k:"rent",t:`欠租宽限 · 第 ${o} / 6 期`,v:0,note:`滚利至 ${e.debt}G（已用 ${e.debtTimes}/${_t(e)} 次）`,journalOnly:!0}),{status:"owed",due:i,debtAfter:e.debt}):(T(e,{k:"rent",t:"交不出房租 · 店铺查封",v:0,journalOnly:!0}),e.ending="bust",e.phase="end",{status:"bust",due:i,debtAfter:i})}function Gt(e,t=!1,s){var h,b;const i=Ge(e),o=pt(e),n=!!((h=e.champ)!=null&&h.win&&!t),l=!t&&Ye(e)&&is(e,"C")>=2&&((e.betProfitTotal??0)>=500||(((b=e.enshrined)==null?void 0:b.length)??0)>=1),r=ts(e,s),c=!t&&r>=4&&(s?s.totalSeasons>=1:!0),a=!t&&Qi(e);let d;t||e.ending==="bust"?d="bust":a?d="crimson_sovereign":c?d="mastermind":n?d="champion":l?d="godfather":i>=22?d="abyss":o>=7?d="estate":e.cash>=6e3?d="buyout":d="plain",d==="crimson_sovereign"&&s&&(s.trueVeraInviteUnlocked=!0,s.trueVeraInviteSeason=s.trueVeraInviteSeason??e.season),!t&&(d==="crimson_sovereign"||d==="champion"||d==="godfather"||d==="abyss")&&Ze(e,s,"clue_abyss"),e.ending=d,e.phase="end";const p=jt.find(v=>v.id===d),f=p.legacyReward+(i>=15?1:0)+(o>=4?1:0),u=Math.round(f*Un(e));return{id:d,def:p,codexTotal:i,upTotal:o,legacyEarned:u}}const Xs="hd_v2_run",oi="hd_v2_meta";function nt(){return{legacyPoints:0,totalSeasons:0,endings:{},perks:{},archive:[],seasonNum:1,museum:[],bloodCollection:{},secretClues:{},bestBetProfit:0,everAwakenedWeapon:!1,unlockedStyles:{classic:!0,fake_lord:!1,bookie:!1,blade_smith:!1},thirdGollumUnlocked:!1,veraUnlocked:!1,totalDragsAllTime:0}}function Xr(e){var l,r,c,a;const t=nt();if(!e)return t;const s=e.totalSeasons??0,i={classic:!0,fake_lord:!!((l=e.unlockedStyles)!=null&&l.fake_lord),bookie:!!((r=e.unlockedStyles)!=null&&r.bookie),blade_smith:!!((c=e.unlockedStyles)!=null&&c.blade_smith)};s>=1&&(i.fake_lord=!0),(e.bestBetProfit??0)>=600&&(i.bookie=!0),(e.everAwakenedWeapon||Array.isArray(e.museum)&&e.museum.length>0)&&(i.blade_smith=!0);const o=Array.isArray(e.museum)?e.museum:[],n={...e.bloodCollection??{}};for(const d of o){const p=n[d.id];(!p||d.kills>p.bestKills)&&(n[d.id]={id:d.id,name:d.name.replace(/^《嗜血·|》$/g,""),bestKills:Math.max(d.kills,(p==null?void 0:p.bestKills)??0),firstSeason:(p==null?void 0:p.firstSeason)??d.season??1,victims:(a=d.victims)!=null&&a.length?[...d.victims]:(p==null?void 0:p.victims)??[]})}return{...t,...e,perks:{...e.perks??{}},endings:{...e.endings??{}},archive:Array.isArray(e.archive)?e.archive:[],museum:o,bloodCollection:n,secretClues:{...e.secretClues??{}},bestBetProfit:e.bestBetProfit??0,everAwakenedWeapon:!!e.everAwakenedWeapon,unlockedStyles:i,thirdGollumUnlocked:!!e.thirdGollumUnlocked,veraUnlocked:!!e.veraUnlocked,totalDragsAllTime:e.totalDragsAllTime??0}}function Jr(e){var o,n,l,r,c,a,d,p,f,u,h,b,v,g,m,k,S,L,C,G,y,_,D,q;if(!e||e.version!==2)return null;const t=Ce(nt(),!!e.skipTutor),s={...t.gollum,...e.gollum??{},gear:{...((o=e.gollum)==null?void 0:o.gear)??{}}},i={...t,...e,gollum:s,contracts:Array.isArray(e.contracts)?e.contracts:[],enshrined:Array.isArray(e.enshrined)?e.enshrined:[],stockConds:e.stockConds??{},seenEncounters:e.seenEncounters??{},cluesThisRun:Array.isArray(e.cluesThisRun)?e.cluesThisRun:[],dailyFlavor:e.dailyFlavor??null,gollumAntic:e.gollumAntic??null,stats:{sent:((n=e.stats)==null?void 0:n.sent)??0,killed:((l=e.stats)==null?void 0:l.killed)??0,fled:((r=e.stats)==null?void 0:r.fled)??0,survived:((c=e.stats)==null?void 0:c.survived)??0,fakesSold:((a=e.stats)==null?void 0:a.fakesSold)??0,maxSingleDeal:((d=e.stats)==null?void 0:d.maxSingleDeal)??0,maxSingleBetWin:((p=e.stats)==null?void 0:p.maxSingleBetWin)??0,mostLethalWeapon:((f=e.stats)==null?void 0:f.mostLethalWeapon)??null},teaUsedToday:e.teaUsedToday??0,reforgeUsedToday:e.reforgeUsedToday??0,freeWaxUses:e.freeWaxUses??0,trophyBonusGold:e.trophyBonusGold??0,storyState:{roland:((u=e.storyState)==null?void 0:u.roland)??0,smith:((h=e.storyState)==null?void 0:h.smith)??0,landlord:((b=e.storyState)==null?void 0:b.landlord)??0,rolandPath:(v=e.storyState)==null?void 0:v.rolandPath,smithPath:(g=e.storyState)==null?void 0:g.smithPath,landlordPath:(m=e.storyState)==null?void 0:m.landlordPath,finalRentDiscount:(k=e.storyState)==null?void 0:k.finalRentDiscount},activeStoryBeat:e.activeStoryBeat??null,underworld:{...zs(),...e.underworld??{},humanCodex:{...((S=e.underworld)==null?void 0:S.humanCodex)??{}},orders:Array.isArray((L=e.underworld)==null?void 0:L.orders)?e.underworld.orders:[],floorWeakSold:{...((C=e.underworld)==null?void 0:C.floorWeakSold)??{}},floorRigged:{...((G=e.underworld)==null?void 0:G.floorRigged)??{}},floorBoosted:{...((y=e.underworld)==null?void 0:y.floorBoosted)??{}}},pressureEvent:e.pressureEvent??null,lastPressureDay:e.lastPressureDay,salon:{...Fs(),...e.salon??{},triggeredBloodKeys:{...((_=e.salon)==null?void 0:_.triggeredBloodKeys)??{}},triggeredChampIds:{...((D=e.salon)==null?void 0:D.triggeredChampIds)??{}},secretCodex:{...((q=e.salon)==null?void 0:q.secretCodex)??{}}}};return i.phase==="exped"&&(i.phase="counter"),i.season>=2&&(i.skipTutor=!0),i}function el(){try{if(typeof window>"u"||!window.localStorage)return nt();const e=window.localStorage.getItem(oi);if(!e)return nt();const t=JSON.parse(e);return Xr(t)}catch{return nt()}}function ye(e){try{typeof window<"u"&&window.localStorage&&window.localStorage.setItem(oi,JSON.stringify(e))}catch{}}function tl(e){try{typeof window<"u"&&window.localStorage&&window.localStorage.setItem(Xs,JSON.stringify(e))}catch{}}function go(){try{if(typeof window>"u"||!window.localStorage)return null;const e=window.localStorage.getItem(Xs);if(!e)return null;const t=JSON.parse(e);return Jr(t)}catch{return null}}function ct(){try{typeof window<"u"&&window.localStorage&&window.localStorage.removeItem(Xs)}catch{}}function sl(e,t){const s=To.find(i=>i.id===t);return s?e.perks[t]?{ok:!1,err:"已拥有"}:e.legacyPoints<s.cost?{ok:!1,err:`传承点不足（需 ${s.cost} 点）`}:(e.legacyPoints-=s.cost,e.perks[t]=!0,ye(e),{ok:!0}):{ok:!1,err:"无效传承"}}function Ce(e=nt(),t=!1,s="classic",i=[]){const o=e.perks.startCash?480:380,n={1:!0};e.perks.craftMastery&&(n[2]=!0),s==="fake_lord"&&(n[1]=!0,n[2]=!0,n[3]=!0);const l={};s==="bookie"&&(l.B0=!0);const r=e.seasonNum||1,c=r>=2||e.totalSeasons>=1,a={version:2,season:r,day:1,cash:o,rep:s==="fake_lord"?35:55,stain:0,cleanDays:0,dayFake:0,debt:0,debtTimes:0,uidSeq:0,rosterSeq:0,inv:{},codex:{},volumes:{},volSold:{},volFake:{},volBlab:{},intelSold:{},intelFake:{},intelBlab:{},fakeUnlocked:n,ban:{},customers:[],refuseFree:1,brokerUsedToday:0,up:l,upSpent:0,seenW:{},soldW:{},seenT:{},soldT:{},seenC:{},unlockedRows:{},roster:[],nameDeck:[],impDeck:[],vip:[],champ:null,lost:[],todayLost:0,ledger:[],journal:[],repLog:[],repSettledDay:0,dayEvent:null,triggeredEvents:{},nextPurseBonus:0,skipTutor:t||c||s!=="classic",tutDone:{},phase:"boot",ending:null,originStyle:s,contracts:[...i],activeBet:null,betSuspect:0,betPausedUntil:0,betAuditPending:!1,betProfitTotal:0,hotIntelFloor:0,intelScrap:0,morningEvent:null,reservedStockId:null,stockConds:{},dailyEncounter:null,seenEncounters:{},hypedGoodsId:null,darkBounty:null,intimidateUsedToday:!1,enshrined:[],gollum:{pawTask:"guard_loot",toothTask:"scout",gear:{},extraGreedTomorrow:!1,loudUsedToday:!1,freeBoostUid:null,scoutNote:"",totalDrags:0},actBanner:null,cluesThisRun:[],dailyFlavor:null,gollumAntic:null,stats:{sent:0,killed:0,fled:0,survived:0,fakesSold:0,maxSingleDeal:0,maxSingleBetWin:0,mostLethalWeapon:null},teaUsedToday:0,reforgeUsedToday:0,freeWaxUses:Object.keys(e.bloodCollection??{}).length>=3?1:0,trophyBonusGold:0,storyState:{roland:0,smith:0,landlord:0},activeStoryBeat:null,underworld:zs(),pressureEvent:null,lastPressureDay:-99,salon:Fs()};if(s==="blade_smith"){const d=E.w6,p=++a.uidSeq;a.inv[p]={uid:p,id:d.id,dur:d.dur,fake:0,out:!1,origin:"bought",boughtDay:1,recycledCount:0},a.seenW[d.id]=!0}return a}function ol(e,t){if(e.dayEvent=null,e.day<4||e.day===27||e.day===28||e.day%3!==1&&t()>.35)return;const s=Di.filter(o=>{if(e.day<o.minDay)return!1;const n=e.triggeredEvents[o.id]??-99;return!(e.day-n<7||o.kind==="guild_inspect"&&e.rep>=65&&is(e,"C")===0||o.kind==="rumor"&&e.rep>=80)});if(!s.length)return;const i=O(s,t);e.triggeredEvents[i.id]=e.day,e.dayEvent={id:i.id,title:i.title,desc:i.desc,kind:i.kind,resolved:i.kind==="discount"||i.kind==="rush"||i.kind==="gargoyle_bounty"||i.kind==="frost_wave"}}function Ne(e,t,s=Math.random){var n;if(e.refuseFree=1,e.brokerUsedToday=0,e.ledger=[],e.repLog=[],e.dayFake=0,e.todayLost=0,e.nextPurseBonus=0,e.activeBet=null,e.intimidateUsedToday=!1,e.teaUsedToday=0,e.reforgeUsedToday=0,e.hypedGoodsId=null,e.darkBounty=null,e.gollum.loudUsedToday=!1,e.gollum.freeBoostUid=null,e.gollum.scoutNote="",ol(e,s),e.hotIntelFloor=Zn(e,s),e.morningEvent=Yn(e,s),e.dailyFlavor=mr(e,s),e.gollumAntic=vr(e,s),e.customers=qn(e,s),((n=e.dailyFlavor)==null?void 0:n.fx)==="sunny_first"&&e.customers.length>0&&(e.customers[0].purse=Math.round(e.customers[0].purse*1.12)),W(e,"A3")&&e.customers.length>0&&(e.customers[0].purse=Math.round(e.customers[0].purse*1.22),e.customers[0].vip=!0),W(e,"D3")&&e.enshrined.length>0){const l=e.enshrined.length*35;e.cash+=l,e.trophyBonusGold=(e.trophyBonusGold??0)+l,T(e,{k:"event",t:`镇店凶器展壁慕名瞻仰赏钱（${e.enshrined.length}件）`,v:l})}if(cr(e,t),Mr(e,t),Zs(e,s),Yi(e,t),Xi(e,s),e.activeStoryBeat=Zo(e),e.pressureEvent=e.activeStoryBeat?null:Ko(e,s),e.dailyEncounter=e.activeStoryBeat||e.pressureEvent?null:Vo(e,s),kr(e,s),lt(e)&&e.gollum.toothTask==="scout"&&e.customers.length>0){const l=e.customers.find(r=>r.auditor);if(l)l.auditorFlagged=!0,e.gollum.scoutNote=`金牙压低嗓门：「掌柜当心！今天那位【${l.cls}·${l.trait}】衣领里别着商会铜牌，是暗访打假员！」`;else{const r=[...e.customers].sort((c,a)=>a.purse-c.purse)[0];e.gollum.scoutNote=`金牙蹲门廊瞅了一圈：「今天排队的【${r.cls}·${r.trait}】钱袋最鼓（约 ${r.purse}G），留件尖货宰他！」`}}let i=!1;if(!e.skipTutor&&e.day===2&&Ge(e)===0&&(e.codex[2]=[!0,!1,!1],i=!0),!e.skipTutor&&e.day===3&&!Object.values(e.inv).some(r=>!r.out&&r.id==="w1")){const r=E.w1,c=++e.uidSeq;e.inv[c]={uid:c,id:r.id,dur:r.dur,fake:0,out:!1},e.seenW[r.id]=!0}const o=Yo(e,t,s);return e.morningStockIds=o.map(l=>l.id),e.phase="morning",{stock:o,giftIntel:i}}function il(e,t,s=Math.random){if(e.day===St&&e.phase==="dayEnd")return e.phase="rent",{nextPhase:"rent"};if(e.day++,e.day>St)return Gt(e,!1,t),{nextPhase:"end"};if(Tt[e.day]&&e.day<St)return e.phase="rent",{nextPhase:"rent"};const i=Ne(e,t,s);return{nextPhase:"morning",stock:i.stock,giftIntel:i.giftIntel}}function nl(e,t){const s=Gt(e,e.ending==="bust",t);t.endings[s.id]=!0,t.legacyPoints+=s.legacyEarned,t.totalSeasons++,t.unlockedStyles||(t.unlockedStyles={classic:!0,fake_lord:!1,bookie:!1,blade_smith:!1}),t.unlockedStyles.classic=!0,s.id!=="bust"&&(t.unlockedStyles.fake_lord=!0),(e.betProfitTotal>=600||t.bestBetProfit>=600)&&(t.bestBetProfit=Math.max(t.bestBetProfit,e.betProfitTotal),t.unlockedStyles.bookie=!0),(e.enshrined.length>0||t.everAwakenedWeapon)&&(t.everAwakenedWeapon=!0,t.unlockedStyles.blade_smith=!0);for(const c of e.cluesThisRun)t.secretClues[c]=!0;const i=e.season,o=t.archive.filter(c=>c.s!==i),n=e.journal.map(c=>({...c,s:i})),l=[...o,...n],r=Math.max(1,i-2);t.archive=l.filter(c=>(c.s??1)>=r),t.seasonNum=i+1,ye(t),ct()}function w(e){return String(e).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;")}function rl(){return`
    <div class="modal-card parchment-book">
      <div class="book-ribbon"></div>
      <div class="modal-tag">掌 柜 店 规 · v4.7</div>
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
          <b>⑤ 九种结局与四块商会密约</b><br>
          <span class="dim-note">除了养五连胜冠军冲穿第 10 层、当黑道教父或图鉴宗师，跨周目集齐 4 块「商会密约」或通关三周目红灯暗线，更能解锁隐藏终局！</span>
        </div>
      </div>
      <div class="btn-row">
        <button class="btn btn-ink-outline btn-sm" style="flex:0.65" data-open-overlay="settings">⚙ 游戏设置</button>
        <button class="btn btn-main btn-sm" style="flex:1.35" data-close-overlay>明白了</button>
      </div>
    </div>
  `}function ll(e){const t=ns(e.rep),s=rs(e),i=Ye(e),o=jn(e),n=ht.map((l,r)=>`
      <div class="lg-row" style="${r===t?"background:rgba(212,173,54,.16);padding:5px 6px;border-radius:5px":""}">
        <span><b style="color:${l.color}">${l.min}+ ${l.name}</b></span>
        <span class="dim-note">客${l.cust} · 进${l.buy} · 钱袋×${l.pk}</span>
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
        ${n}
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
  `}function al(e,t){const s=[...e.journal.map(o=>({e:o,s:e.season})),...t.archive.map(o=>({e:o,s:o.s??1}))];let i="";if(!s.length)i='<div class="card" style="text-align:center;color:var(--mut);padding:26px 12px">账本还是空的。<br>开门做两单，这里就会有字。</div>';else{const o=new Map;for(const r of s){const c=`${r.s}:${r.e.d}`;o.has(c)||o.set(c,{s:r.s,d:r.e.d,items:[]}),o.get(c).items.push(r.e)}const n=[...o.values()].sort((r,c)=>c.s-r.s||c.d-r.d),l=n.some(r=>r.s===e.season&&r.d===e.day);i=n.map((r,c)=>{const a=r.s<e.season,d=r.s===e.season&&r.d===e.day,p=d||!l&&c===0;let f=0,u=0;for(const b of r.items)f+=b.v,u+=b.r;const h=r.items.map(b=>{const v=Ai[b.k]??"杂项",g=`${b.who?`${b.who} · `:""}${b.t}${b.note?`（${b.note}）`:""}`,m=b.k==="rep"?`<b class="${b.r>=0?"grn":"red"}">${b.r>=0?"+":""}${Math.round(b.r*10)/10}</b>`:b.v===0?'<b class="dim-note">—</b>':`<b class="${b.v>0?"grn":"red"}">${b.v>0?"+":"−"}${Math.abs(Math.round(b.v))}G</b>`;return`<div class="lg-row"><span class="badge q1">${v}</span><span style="flex:1;min-width:0;font-size:11.5px">${w(g)}</span>${m}</div>`}).join("");return`
          <details class="journal-day ${p?"today":""}" ${p?"open":""}>
            <summary class="journal-day-head">
              <span class="jd-title">
                <span class="jd-chevron">▸</span>
                <b class="gold">${a?`第 ${r.s} 季 · `:""}第 ${r.d} 天</b>
                ${d?'<span class="badge fresh">今日</span>':""}
              </span>
              <span class="jd-sum">
                ${r.items.length}笔 · <b class="${f>=0?"grn":"red"}">${f>=0?"+":"−"}${Math.abs(Math.round(f))}G</b> · 誉${u>=0?"+":""}${Math.round(u*10)/10}
              </span>
            </summary>
            <div class="journal-day-body">${h}</div>
          </details>`}).join("")}return`
    <div class="modal-card parchment-book">
      <div class="book-ribbon"></div>
      <div class="modal-tag">经 营 账 本</div>
      <div class="modal-title">逐笔买卖与风评流水</div>
      <div class="dim-note" style="font-size:11px;margin:-4px 0 8px">默认仅展开当日流水，点按往日条目可翻开细查</div>
      <div class="modal-body">${i}</div>
      <div class="btn-row"><button class="btn btn-stamp" data-close-overlay>合上账本</button></div>
    </div>
  `}function dl(e,t,s,i=null){var h,b,v,g,m,k;const o=!!((h=e.underworld)!=null&&h.unlocked),n=!!((b=e.salon)!=null&&b.unlocked),l=s==="human"&&!o||s==="secret"&&!n?"weapon":s,r=[["weapon","货品"],["monster","怪物"],["people","客谱"],["blood","凶器"],["lore","见闻"]];o&&r.push(["human","死穴"]),n&&r.push(["secret","暗档"]),r.push(["ending","结局"]);const c=r.map(([S,L])=>{const C=l===S;let G="";return i==="to_monster"?G=S==="monster"?"tut-spotlight pulse":S==="weapon"?"":"tut-dim":i==="to_people"?G=S==="people"?"tut-spotlight pulse":S==="weapon"||S==="monster"?"":"tut-dim":i==="done_close"&&(G=S==="weapon"||S==="monster"||S==="people"?"":"tut-dim"),`<div class="tab ${C?"on":""} ${S==="human"?"human-codex-tab":""} ${S==="secret"?"secret-codex-tab":""} ${G}" data-codex-tab="${S}" style="padding:6px 0;font-size:11px">${i==="to_monster"&&S==="monster"||i==="to_people"&&S==="people"?"👆":""}${L}</div>`}).join(""),a=i==="to_monster"?`<div class="codex-tut-banner">
           <b>📖 图鉴导览 1/3 · 【货品】页签</b><br>
           这里记录所有武器、护甲与消耗品的<b>攻防数值、属性特技与参考底价</b>，进货选品和定价心里都有底！<br>
           <span class="gold">👉 接下来请点击上方高亮的【怪物】页签</span>
         </div>`:i==="to_people"?`<div class="codex-tut-banner">
             <b>📖 图鉴导览 2/3 · 【怪物】页签</b><br>
             客人阵亡后扒回的<b>楼层怪物弱点、抗性与必杀机制</b>都会汇总于此！第 2 天起还能拿这些情报卖钱、装订成册！<br>
             <span class="gold">👉 接下来请点击上方高亮的【客谱】页签</span>
           </div>`:i==="done_close"?`<div class="codex-tut-banner">
               <b>📖 图鉴导览 3/3 · 【客谱】页签</b><br>
               随时翻查 <b>5 大职业装备槽/绝技</b> 与 <b>4 种性格脾气</b>（谁不验货、谁爱砍价、谁最容易冲深层送死一目了然）！<br>
               <span class="gold">✔ 核心三页已全部认识！点击底部高亮的【合上图鉴】即可打烊结算</span>
             </div>`:"";let d="";if(l==="weapon")d=[["武 器",vs],["护 甲",yo],["消 耗 品",$o]].map(([L,C])=>{const G=C.map(y=>{if(!e.seenW[y.id])return'<div class="lg-row" style="opacity:.45"><span>？？？</span><span class="dim-note">未见过</span></div>';const _=e.soldW[y.id]??0,D=y.kind==="item"?y.desc:`${y.kind==="weapon"?`攻 ${y.atk}`:`防 ${y.def}`} · ${y.cls.join("/")}${y.el!=="无"?` · ${y.el}`:""} · 进价 ${y.cost}G`;return`
              <div class="item-row" style="cursor:default;margin-bottom:5px;padding:7px 8px">
                <div class="ic-box q${y.q}">${Be(y,0)}</div>
                <div class="item-mid">
                  <div class="item-name">${w(y.name)} ${_?`<span class="badge q5">卖过 ${_} 次</span>`:""}</div>
                  <div class="item-meta">${w(D)}</div>
                </div>
              </div>`}).join("");return`<div class="card"><div class="rb-top" style="margin-bottom:6px"><span class="gold">${L}</span></div>${G}</div>`}).join("");else if(s==="monster"){const S=me(e.day),L=_o(e),C=Math.max(0,L-e.brokerUsedToday),G=e.intelScrap??0;d=`<div class="card" style="padding:8px 10px;margin-bottom:8px">
         <div class="rb-top"><span>已收录 <b class="gold">${Ge(e)} / 30</b> 条 · 开放至 <b>${S}F</b></span><span class="dim-note">${Je(e)?"":`可补 ${C} 条`}</span></div>
         <div class="dim-note" style="margin-top:3px">溢出遗书残页：<b class="gold">${G} / 3</b>（满 3 份自动拼出 1 条已开放高层新情报）${e.hotIntelFloor?` · 今日热销 <b class="red">${e.hotIntelFloor}F ×1.4</b>`:""}</div>
       </div>`+ee.map(y=>{const _=e.codex[y.floor]??[!1,!1,!1],D=_.filter(Boolean).length;if(y.floor>S)return`<div class="card" style="opacity:.5"><div class="rb-top"><span>${y.floor}层 · ${y.name}</span><span class="dim-note">未开放</span></div></div>`;const q=y.intel.map((B,U)=>{if(_[U])return`<div class="lg-row"><span class="badge q3">${B.tag}</span><span style="flex:1;font-size:11.5px">${w(B.short)} — <span class="dim-note">${w(B.detail)}</span></span></div>`;const N=Do(y.floor),Y=!Je(e)&&C>0&&e.cash>=N;return`
              <div class="lg-row">
                <span class="badge q1">${B.tag}</span>
                <span class="dim-note" style="flex:1">？？？</span>
                ${Je(e)?"":`<button class="btn btn-gold-outline btn-sm" style="width:auto;padding:3px 8px;font-size:11px" data-broker="${y.floor}-${U}" ${Y?"":"disabled"}>${C<=0?"明日再来":`补 ${N}G`}</button>`}
              </div>`}).join(""),j=D===2?'<span class="badge rec">只差 1 条即可封册！</span>':"",x=W(e,"B3")?0:xo,$=Cs(e,y.floor)?e.volumes[y.floor]?`<div class="dim-note" style="margin-top:6px;color:var(--gold)">✓ 已装订《${y.name}攻略》整册（单条已封存）</div>`:`<button class="btn btn-gold-outline btn-sm" style="margin-top:6px" data-bind-vol="${y.floor}" ${e.cash<x?"disabled":""}>装订为《${y.name}攻略》整册（${x>0?`火漆费 ${x}G`:"消息铺免工费"}）</button>`:"";return`
          <div class="card" style="${D===2?"border-color:var(--gold)":""}">
            <div style="display:flex;align-items:center;gap:8px;margin-bottom:6px">
              ${Lt(y.floor)}
              <div style="flex:1">
                <div class="rb-top"><span>${y.floor}层 · ${y.name} ${j}</span><span class="gold">${D}/3</span></div>
                <div class="dim-note">威胁 T${y.T} / 杀伤 K${y.K} · 掉落 ${y.drop}G</div>
              </div>
            </div>
            ${q}
            ${$}
          </div>`}).join("")}else if(s==="people"){const S=e.roster.filter(y=>y.recorded).slice().reverse(),L=S.length?S.map(y=>{const _=Dt(y),D=y.dead?`<span class="red">倒在第 ${y.deadFloor} 层</span>`:y.champ?'<span class="gold">已封存 · 第 28 天决战归来</span>':`出征 ${y.visits} 次 · 连胜 ${y.streak}/5`;return`
              <div class="card" style="${y.dead?"opacity:.65;border-left:3px solid var(--red)":y.champ?"border-color:var(--gold)":""}">
                <div style="display:flex;align-items:center;gap:9px">
                  ${ut(y.cls,y.trait,38)}
                  <div style="flex:1;min-width:0">
                    <div style="font-weight:700;${y.dead?"text-decoration:line-through;text-decoration-color:var(--red);text-decoration-thickness:2px":""}">${w(_)} <span class="dim-note" style="font-weight:400">${y.cls}·${y.trait}</span></div>
                    <div class="dim-note">${D}</div>
                    <div class="dim-note" style="font-style:italic">“${w(y.impression)}”</div>
                  </div>
                </div>
              </div>`}).join(""):'<div class="card" style="text-align:center;color:var(--mut);padding:14px">还没送走过一位客人。送他进塔才会记上常客名录。</div>',C=ze.map(y=>{const _=e.seenT[y.id]??0,D=fi.map(q=>{const j=!!e.unlockedRows[`${y.id}:${q.k}`];return`<div class="lg-row"><span class="badge q1">${q.t}</span><span style="flex:1;font-size:11.5px;${j?"":"color:var(--dim);font-style:italic"}">${j?w(mi[y.id][q.k]??""):"未　知"}</span></div>`}).join("");return`
        <div class="card">
          <div class="rb-top" style="margin-bottom:5px">
            <span class="trait-pill" style="background:${y.bgHex};border:1px solid ${y.edgeHex}">${y.id}</span>
            <span class="dim-note">${_?`招待 ${_} 次 · 成交 ${e.soldT[y.id]??0} 次`:"尚未登门"}</span>
          </div>
          ${D}
        </div>`}).join(""),G='<div class="card"><div class="rb-top" style="margin-bottom:5px"><span class="gold">五 种 职 业</span></div>'+Ve.map(y=>{const _=!!e.seenC[y.id],D=!!e.unlockedRows[`mech:${y.id}`];return`
          <div style="padding:5px 0;border-top:1px dashed var(--line2)">
            <b>${y.id}</b> <span class="dim-note">${_?y.baseSummary:"未见过"}</span>
            <div class="dim-note" style="margin-top:2px">看家本事：${D?y.mechSummary:"未　知"}</div>
          </div>`}).join("")+"</div>";d=`<div class="gold" style="font-size:12px;margin:2px 0 6px">常 客 名 录（${S.length}）</div>${L}<div class="gold" style="font-size:12px;margin:10px 0 6px">四 性 格 脾 气</div>${C}${G}`}else if(s==="blood"){const S=vs.filter(x=>x.q>=3),L=t.bloodCollection??{},C=S.filter(x=>!!L[x.id]).length,G=ds(t),y=ne(e).filter(x=>(x.kills??0)>0),_=y.length?y.map(x=>{const $=E[x.id],B=(x.bloodStage??0)>=2&&e.enshrined.length<G,U=x.bloodStage===2?"☠ 传世凶器（+45% 售价）":x.bloodStage===1?"🩸 沾血（+20% 售价）":`已克死 ${x.kills} 人`;return`<div class="card" style="border-left:3px solid var(--red)">
              <div class="rb-top"><b>${w($.name)}</b><span class="red">${U}</span></div>
              <div class="dim-note">亡魂名册：${(x.victims??[]).map(w).join("、")||"无名氏"}${x.bonusAtk?` · 血铸攻击 +${x.bonusAtk}`:""}</div>
              ${B?`<button class="btn btn-stamp btn-sm" style="margin-top:6px" data-enshrine-uid="${x.uid}">立即挂上柜台凶器墙（${e.enshrined.length}/${G}）</button>`:""}
            </div>`}).join(""):'<div class="card dim-note" style="text-align:center">精良(蓝)及以上武器回收并克死 2/4 任主人后觉醒凶器（建【凶器展壁】仅需 3 杀）！</div>',D=`
      <div class="card" style="border-color:var(--gold)">
        <div class="rb-top" style="margin-bottom:4px">
          <b class="gold">跨 季 凶 器 收 集 里 程 碑</b>
          <span class="badge q5">${C} / ${S.length} 件</span>
        </div>
        <div class="lg-row" style="padding:3px 0"><span class="${C>=1?"grn":"dim-note"}">${C>=1?"✓":"○"} 收集 1 件</span><span class="dim-note">解锁【养蛊铸剑师】流派</span></div>
        <div class="lg-row" style="padding:3px 0"><span class="${C>=3?"grn":"dim-note"}">${C>=3?"✓":"○"} 收集 3 件</span><span class="dim-note">每季开局免费送 1 次【涂油防损蜡】</span></div>
        <div class="lg-row" style="padding:3px 0"><span class="${C>=6?"grn":"dim-note"}">${C>=6?"✓":"○"} 收集 6 件</span><span class="dim-note">墙面凶器展架扩容 3 → 4 格 + 隐藏称号</span></div>
      </div>`,q=`
      <div class="blood-gallery-grid">
        ${S.map(x=>{const $=L[x.id];return $?`
              <div class="bg-card lit">
                <div class="bg-ico">${Be(x,0)}</div>
                <div class="bg-info">
                  <b>《嗜血·${w(x.name)}》</b>
                  <span class="red">最高 ${$.bestKills} 杀 · S${$.firstSeason} 首醒</span>
                  <em>${w($.victims.slice(0,3).join("、")||"无名氏")}</em>
                </div>
              </div>`:`
                <div class="bg-card locked">
                  <div class="bg-ico silhouette">${Be(x,0)}</div>
                  <div class="bg-info">
                    <b>？？？</b>
                    <span>尚未觉醒传世凶器</span>
                  </div>
                </div>`}).join("")}
      </div>`,j=Xt.map(x=>{const $=os(e,x.id);return`<div class="lg-row" style="padding:5px 0">
        <span>${Wt(x.id)}<b>${x.name}</b> <span class="dim-note">(${x.cost}G)</span></span>
        <span class="dim-note" style="text-align:right;max-width:56%">${$?x.short:`🔒 ${x.reqText}`}</span>
      </div>`}).join("");d=`
      ${D}
      <div class="gold" style="font-size:12px;margin:8px 0 5px">暗 巷 凶 器 陈 列 室（永久收集 ${C}/${S.length}）</div>
      ${q}
      <div class="gold" style="font-size:12px;margin:10px 0 5px">本 季 架 上 凶 器（${y.length}）· 墙上已挂 ${e.enshrined.length}/${G}</div>
      ${_}
      <div class="card" style="margin-top:6px"><div class="gold" style="font-size:12px;margin-bottom:4px">四 种 黑 心 魔 改 手 艺</div>${j}</div>
    `}else if(s==="lore"){const S=!!(t.thirdGollumUnlocked||(v=e.underworld)!=null&&v.unlocked),L=!!(t.veraUnlocked||(g=e.salon)!=null&&g.unlocked),C=!!(t.trueVeraInviteUnlocked||t.endings.crimson_sovereign),G=[{id:"gal_p1",title:"锁妖塔现世",tag:"序幕 · 一",src:V(F.prologueTower),cap:"荒原尽头矗起锁妖高塔，满城赏金猎人扛着生锈铁片蜂拥而至。",unlocked:!0,lockHint:"",pageCount:1},{id:"gal_p2",title:"两只家养小咕噜",tag:"序幕 · 二",src:V(F.prologueGollums),cap:"淘金热里最稳的是卖铲子——还有灰爪与金牙天黑钻塔扒破烂的怪癖。",unlocked:!0,lockHint:"",pageCount:1},{id:"gal_p3",title:"开门大吉 · 橡木黑店",tag:"序幕 · 三",src:V(F.shopStage),cap:"「欢迎各位大侠！货真价实、童叟无欺——顺带一提，出门概不退换。」",unlocked:!0,lockHint:"",pageCount:1},{id:"gal_uw",title:"塔底喂养老三",tag:"二周目画册",src:V(F.comicUw1),cap:"",unlocked:S,lockHint:"二周目深入塔底解锁",albumId:"gal_uw",pageCount:4,thumbPanels:[V(F.comicUw1),V(F.comicUw2),V(F.comicUw3)]},{id:"gal_vera",title:"香帕敲后门",tag:"三周目画册",src:V(F.comicVera1),cap:"",unlocked:L,lockHint:"三周目暗巷夜访解锁",albumId:"gal_vera",pageCount:4,thumbPanels:[V(F.comicVera1),V(F.comicVera2),V(F.comicVera3)]},{id:"gal_crimson",title:"绯红之夜 · 致老板",tag:"三周目终局",src:V(F.npcVeraPng),cap:"",unlocked:C,lockHint:"达成三周目隐藏终局解锁",albumId:"gal_crimson",pageCount:2,portraitThumb:!0}],y=G.filter(x=>x.unlocked).length,_=`
      <div class="comic-gallery-grid">
        ${G.map(x=>{if(!x.unlocked)return`
                <div class="cg-card locked">
                  <div class="cg-thumb locked-box">🔒</div>
                  <div class="cg-meta">
                    <div class="cg-meta-top"><b>？？？</b><em>${w(x.tag)}</em></div>
                    <span class="cg-tap-tip">${w(x.lockHint)}</span>
                  </div>
                </div>`;const $=x.albumId?`data-zoom-album="${x.albumId}"`:`data-zoom-img="${x.src}" data-zoom-title="${w(x.tag+" · "+x.title)}" data-zoom-cap="${w(x.cap)}"`,B=x.thumbPanels?`<div class="cg-thumb cg-thumb-triptych">
                  ${x.thumbPanels.map((U,N)=>`
                    <div class="cg-tri-cell">
                      <img src="${U}" alt="${w(x.title)} 第${N+1}格" draggable="false" />
                    </div>`).join("")}
                </div>`:`<div class="cg-thumb ${x.portraitThumb?"is-portrait":""}">
                  <img src="${x.src}" alt="${w(x.title)}" draggable="false" />
                </div>`;return`
              <div class="cg-card lit zoomable-art" ${$}>
                ${B}
                <div class="cg-meta">
                  <div class="cg-meta-top"><b>${w(x.title)}</b><em>${w(x.tag)}</em></div>
                  <span class="cg-tap-tip">${x.pageCount>1?`共 ${x.pageCount} 页画册 · 轻点翻阅`:"单幅画卷 · 轻点赏鉴"}</span>
                </div>
              </div>`}).join("")}
      </div>`,D=ts(e,t),q=gt.map(x=>{const $=!!(t.secretClues[x.id]||e.cluesThisRun.includes(x.id));return`<div class="lg-row" style="padding:5px 0">
        <span class="${$?"gold":"dim-note"}">${$?"✦":"◇"} <b>${$?x.title:"？？？"}</b></span>
        <span class="dim-note" style="font-size:11px;text-align:right;max-width:54%">${w($?x.text:x.source)}</span>
      </div>`}).join(""),j=xs.map(x=>{const $=e.seenEncounters[x.id]??0,B=x.polarity==="pos"?'<span class="badge q2">正向</span>':'<span class="badge fake">暗黑</span>';return`<div class="lg-row" style="padding:4px 0;${$?"":"opacity:.5"}">
        <span>${B} <b>${$?x.title:"？？？"}</b></span>
        <span class="dim-note">${$?`遇过 ${$} 次`:"未触发"}</span>
      </div>`}).join("");d=`
      <div class="card" style="border-color:#c98a3a">
        <div class="rb-top" style="margin-bottom:6px"><b class="gold">🎞 暗 黑 画 卷 · 漫 画 藏 馆（${y} / ${G.length}）</b><span class="dim-note">点图全屏放大</span></div>
        ${_}
      </div>
      <div class="card" style="border-color:var(--gold)">
        <div class="rb-top" style="margin-bottom:4px"><b class="gold">商 会 密 约 拼 图（${D} / 4）</b><span class="dim-note">集齐解锁真结局</span></div>
        ${q}
      </div>
      <div class="card">
        <div class="rb-top" style="margin-bottom:4px"><b class="gold">塔 下 12 奇 遇 见 闻</b><span class="dim-note">D6 起随风评触发</span></div>
        ${j}
      </div>
    `}else if(l==="human"&&o){const S=((m=e.underworld)==null?void 0:m.humanCodex)??{},L=cs(e),C=Ve.map(G=>{const y=Ke.filter(D=>D.cls===G.id),_=y.map(D=>!S[D.id]?`<div class="lg-row" style="opacity:.52;padding:5px 0"><span>🔒 未偷学</span><span class="dim-note">坑死【${G.id}】后由鬼舌记录</span></div>`:`
            <div style="padding:6px 0;border-top:1px dashed var(--line2)">
              <div class="rb-top"><b class="red">☠ ${w(D.title)}</b><span class="badge fake">${w(D.short)}</span></div>
              <div class="dim-note" style="margin-top:3px;font-size:11.5px">${w(D.gossip)}</div>
            </div>`).join("");return`<div class="card" style="border-left:3px solid #59c98f"><div class="rb-top" style="margin-bottom:3px"><b>${G.id} · 猎人死穴</b><span class="dim-note">${y.filter(D=>S[D.id]).length}/2</span></div>${_}</div>`}).join("");d=`
      <div class="card" style="background:#172721;border-color:#59c98f;color:#d8f2e4">
        <div class="rb-top"><b style="color:#8effbe">👁 塔底黑档 · 猎人死穴（${L} / ${Ke.length}）</b></div>
        <div style="font-size:11.5px;margin-top:4px;color:#b8dec9">这是老三「鬼舌」蹲在塔底偷学的人类破绽！在顶栏【鬼】暗市里把这些死穴卖给高塔怪物，既能赚黑钱，又能精准废掉该职业的看家绝技！</div>
      </div>
      ${C}
    `}else if(l==="secret"&&n){const S=((k=e.salon)==null?void 0:k.secretCodex)??{},L=ls(e),C=mt.map(y=>!S[y.id]?`<div class="card" style="opacity:.62;border-left:3px solid #9e4350"><div class="rb-top"><b>🔒 ${w(y.target)} · 未揭秘</b><span class="dim-note">${w(y.short)}</span></div><div class="dim-note" style="font-size:11px;margin-top:3px">通过凶器观瞻/鬼舌奇珍/反制强权收集该权贵黑料</div></div>`:`
        <div class="card" style="border-left:3px solid #d95b6a">
          <div class="rb-top"><b style="color:#b82334">🏮 ${w(y.title)}</b><span class="badge fake">${w(y.target)}</span></div>
          <div class="dim-note" style="margin-top:4px;font-size:11.5px">${w(y.gossip)}</div>
        </div>`).join(""),G=t.trueVeraInviteUnlocked?`<div class="card true-invite-shelf-card" data-open-overlay="trueVeraInvite" style="cursor:pointer">
           <div class="rb-top"><b style="color:#ffd89c">💌 跨季孤品收藏 · 《真 · 绯红邀请函》</b><span class="badge vera">点此拆阅 ›</span></div>
           <div style="font-size:11px;color:#f0cbd3;margin-top:4px">“这张邀请函，不再是塞给那些傻乎乎送命的可怜人儿的——而是专门留给你的……”</div>
         </div>`:"";d=`
      <div class="card" style="background:#261016;border-color:#d95b6a;color:#f5d5da">
        <div class="rb-top"><b style="color:#ffd29d">🏮 绯红暗档 · 权贵黑历史（${L} / ${mt.length}）</b></div>
        <div style="font-size:11.5px;margin-top:4px;color:#e5bcc4">这是头牌「绯红·薇拉」在酒桌上攒下的大人物把柄！每反杀一位强权或拿捏收租官霍克，即可永久点亮对应红灯丑闻！</div>
      </div>
      ${G}
      ${C}
    `}else{const S=jt.filter(y=>t.endings[y.id]).length,L=t.trueVeraInviteUnlocked?`<div class="card true-invite-shelf-card" data-open-overlay="trueVeraInvite" style="cursor:pointer">
           <div class="rb-top"><b style="color:#ffd89c">💌 终局收藏品 · 《真 · 绯红邀请函》已入手</b><span class="badge vera">拆阅信笺 ›</span></div>
           <div style="font-size:11px;color:#f0cbd3;margin-top:4px">三周目【绯红之夜 · 无冕之王】专属永久孤品，跨季永存！</div>
         </div>`:"",C=`
      <div class="card" style="border-color:#c98a3a;margin-bottom:8px">
        <div class="rb-top">
          <b class="gold">🏛 终 局 画 卷 · 九 大 结 局 典 藏（${S} / ${jt.length}）</b>
          <span class="dim-note">点已解锁画卷全屏赏鉴</span>
        </div>
      </div>`,G=jt.map(y=>{const _=!!t.endings[y.id],D=Hs[y.id],q=y.id==="crimson_sovereign"&&!D.artKey?V(F.npcVeraPng):qo(y.id);return _?`
        <div class="ending-cg-card lit" style="border-color:${D.accent}">
          <div class="ending-cg-thumb zoomable-art ${y.id==="crimson_sovereign"&&!D.artKey?"is-portrait":""}" data-zoom-img="${q}" data-zoom-title="${w(D.badge+" · "+y.name)}" data-zoom-cap="${w(y.hint)}">
            <img src="${q}" alt="${w(y.name)}" draggable="false" />
          </div>
          <div class="ending-cg-body">
            <div class="rb-top">
              <b style="color:${D.accent}">${y.name}</b>
              <span class="badge q5">已典藏</span>
            </div>
            <div class="dim-note" style="margin-top:4px">${w(y.hint)}</div>
          </div>
        </div>`:`
          <div class="ending-cg-card locked">
            <div class="ending-cg-thumb locked-box">
              <span class="ending-lock-seal">🔒</span>
              <em>${w(D.badge)}</em>
            </div>
            <div class="ending-cg-body">
              <div class="rb-top">
                <span>？ ？ ？</span>
                <span class="dim-note">+${y.legacyReward} 传承点</span>
              </div>
              <div class="dim-note" style="margin-top:4px">${w(y.tip)}</div>
            </div>
          </div>`}).join("");d=`${L}${C}<div class="ending-cg-list">${G}</div>`}const p=i==="to_monster"||i==="to_people";return`
    <div class="modal-card parchment-book">
      <div class="book-ribbon"></div>
      <div class="modal-tag">黑 店 图 鉴</div>
      <div class="tabs" style="margin-bottom:8px">${c}</div>
      ${a}
      <div class="modal-body">${d}</div>
      <div class="btn-row"><button class="${i==="done_close"?"btn btn-stamp tut-spotlight pulse":p?"btn btn-stamp tut-dim":"btn btn-stamp"}" data-close-overlay ${p?"disabled":""}>${i==="done_close"?"👆 看明白了，合上图鉴":p?"请先依次点看上方高亮页签":"合上图鉴"}</button></div>
    </div>
  `}function cl(e){const t=e.gollum,s=Gn.map(n=>`
      <div class="gollum-task-chip ${t.pawTask===n.id?"on":""}" data-gollum-paw="${n.id}">
        <b>${n.name}</b>
        <div class="dim-note">${n.desc}</div>
      </div>`).join(""),i=Bn.map(n=>`
      <div class="gollum-task-chip ${t.toothTask===n.id?"on":""}" data-gollum-tooth="${n.id}">
        <b>${n.name}</b>
        <div class="dim-note">${n.desc}</div>
      </div>`).join(""),o=No.map(n=>{const l=!!t.gear[n.id],r=!l&&e.cash>=n.cost;return`
      <div class="lg-row" style="align-items:center;padding:6px 0;gap:8px">
        <div class="ic-box q${l?5:2}" style="width:36px;height:36px">${pn(n.id)}</div>
        <div style="flex:1;min-width:0">
          <div style="font-weight:700;font-size:12.5px">${n.name} <span class="badge q1">${n.ownerName}</span></div>
          <div class="dim-note" style="font-size:11px">${n.desc}</div>
        </div>
        ${l?'<span class="badge q5">已装备</span>':`<button class="btn btn-gold-outline btn-sm" style="width:auto;padding:4px 9px;font-size:11.5px" data-buy-ggear="${n.id}" ${r?"":"disabled"}>${n.cost}G</button>`}
      </div>`}).join("");return`
    <div class="modal-card parchment-book">
      <div class="book-ribbon"></div>
      <div class="modal-tag">后 院 · 咕 噜 窝</div>
      <div class="modal-title">灰爪与金牙 · 累计拖尸 ${t.totalDrags} 趟</div>
      <div class="modal-body">
        <div class="card">
          <div style="display:flex;align-items:center;gap:10px;margin-bottom:6px">
            ${$s("paw",44)}
            <div><b>大咕噜 · 灰爪</b><div class="dim-note">力大耐操，负责后门拖尸与夜班跑腿</div></div>
          </div>
          <div class="gollum-task-grid">${s}</div>
        </div>

        <div class="card">
          <div style="display:flex;align-items:center;gap:10px;margin-bottom:6px">
            ${$s("tooth",44)}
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
  `}function ul(e,t,s,i,o){const n=e.day<=e.betPausedUntil,l=Ms(e,t,s),r=ws(e),c=Math.min(i,Math.max(0,l.length-1)),a=l[c],d=e.activeBet&&e.activeBet.customerOid===t.oid?e.activeBet:null,p=l.map((g,m)=>({o:g,i:m})).filter(({o:g})=>g.kind==="die_floor"),f=l.map((g,m)=>({o:g,i:m})).find(({o:g})=>g.kind==="live"),u=`
    <div class="dim-note" style="margin:6px 0 4px">自选阵亡楼层（当前已开放 1~${p.length} 层，算准哪层直接押）：</div>
    <div class="bet-floor-grid">
      ${p.map(({o:g,i:m})=>`
            <button class="bet-floor-chip ${c===m?"on":""}" data-bet-opt="${m}">
              <b>死 ${g.floor}F</b>
              <span>${g.odds}×</span>
            </button>`).join("")}
    </div>
    ${a&&a.kind==="die_floor"?`<div class="bet-sel-desc">🎯 已选 <b>${w(a.label)}</b>（${a.odds}×）— ${w(a.desc)}</div>`:""}`,h=f?`<div class="bet-opt-row ${c===f.i?"on":""}" data-bet-opt="${f.i}" style="margin-top:7px">
         <div>
           <b>${w(f.o.label)}</b>
           <div class="dim-note" style="font-size:11px">${w(f.o.desc)}</div>
         </div>
         <span class="bet-odds-tag">${f.o.odds}×</span>
       </div>`:"",b=u+h,v=r.map(g=>`
        <button class="btn ${o===g?"btn-stamp":"btn-ink-outline"} btn-sm" data-bet-stake="${g}" ${e.cash<g?"disabled":""}>
          ${g}G
        </button>`).join("");return`
    <div class="modal-card parchment-book bet-modal">
      <div class="modal-tag">${Vt(16)} 后 门 暗 窗 · 生 死 盘 口</div>
      <div class="modal-title" style="font-size:16px">顺手押一注，送进塔立刻派彩</div>
      <div class="modal-body">
        <div class="lg-row" style="padding:3px 0">
          <span class="dim-note">庄家怀疑度（满100查账）</span>
          <b class="${e.betSuspect>=75?"red":"gold"}">${e.betSuspect} / 100</b>
        </div>
        ${n?`<div class="card red" style="text-align:center">地下盘口避风头停盘中，第 ${e.betPausedUntil+1} 天重开。</div>`:d?`<div class="card" style="border-color:var(--gold);text-align:center">
                   <b>本单已下注：「${w(d.label)}」</b><br>
                   <span class="dim-note">押金 ${d.stake}G · 赔率 ${d.odds}× · 命中派彩 <b class="gold">${Math.round(d.stake*d.odds)}G</b></span>
                 </div>`:`${b}
                 <div class="dim-note" style="margin:8px 0 4px">选择赌注筹码（手头 ${Math.round(e.cash)}G）：</div>
                 <div class="btn-row" style="margin-top:0">${v}</div>
                 ${a?`<div class="dim-note" style="text-align:center;margin-top:6px">若命中将派彩 <b class="gold">+${Math.round(o*a.odds)}G</b></div>`:""}`}
      </div>
      <div class="btn-row">
        <button class="btn btn-ink-ghost btn-sm" data-close-overlay>收起暗窗</button>
        ${!n&&!d&&a?`<button class="btn btn-stamp btn-sm" data-action="confirmBet" ${e.cash<o?"disabled":""}>拍筹码下注（−${o}G）</button>`:""}
      </div>
    </div>
  `}function hl(e,t,s,i="all"){const o=Qt(e),n=e.cash<o.due?`<div class="event-banner" style="border-color:var(--red);margin-bottom:8px">手头金币还差 <b class="red">${o.due-Math.round(e.cash)}G</b> 才够第 ${o.day} 天交租。此时动工是在赌店门。</div>`:"",l=s?"all":i,r=s?"":`<div class="tabs" style="margin-bottom:8px">
        ${[["all","全部"],["A","白道"],["B","暗室"],["C","黑道"],["D","铺面"]].map(([k,S])=>`<div class="tab ${l===k?"on":""}" data-up-tab="${k}" style="padding:5px 0;font-size:11.5px">${S}</div>`).join("")}
      </div>`,a=(l==="all"?so:so.filter(k=>k.id===l)).map(k=>{const S=ot.filter(G=>G.line===k.id),L=S.map(G=>{const y=W(e,G.id),_=Bs(G.cost,t),D=y?"":ei(e,G.id),q=Math.round(_*Go(e)),j=s===G.id&&!y;return`
          <div class="lg-row ${j?"tut-spotlight":s?"tut-dim":""}" style="align-items:flex-start;padding:7px 6px;border-radius:4px">
            <div style="flex:1;min-width:0;padding-right:8px">
              <div style="font-weight:700;font-size:13px">${G.name}${j?' <span class="badge rec">👈 教学必建</span>':""}</div>
              <div class="dim-note" style="margin-top:2px">${G.desc}</div>
              ${D?`<div class="red" style="font-size:11px;margin-top:2px">${D}</div>`:""}
            </div>
            <div style="flex:0 0 auto">
              ${y?`<div class="gold" style="font-size:11px;text-align:center;margin-bottom:4px">已建成</div>
                     <button class="btn btn-danger btn-sm" style="padding:4px 8px;font-size:11px" data-sell-up="${G.id}">拆 +${q}G</button>`:`<button class="btn ${j?"btn-stamp pulse":"btn-gold-outline"} btn-sm" style="padding:5px 10px;font-size:12px" data-buy-up="${G.id}" ${D||e.cash<_?"disabled":""}>${_}G</button>`}
            </div>
          </div>`}).join(""),C=s?S.some(G=>G.id===s):!1;return`
      <div class="card" style="${s&&!C?"opacity:0.45":""}">
        <div class="rb-top" style="margin-bottom:4px">
          <span class="gold">${k.name}</span>
          <span class="dim-note">${is(e,k.id)} / ${S.length}</span>
        </div>
        <div class="dim-note" style="margin-bottom:4px">${k.desc}</div>
        ${L}
      </div>`}).join(""),d=ne(e).length,p=Pt(e),f=e.day>=10&&e.bribeUsedDay!==e.day&&e.cash>=240,u=e.commissionLastDay?Math.max(0,e.commissionLastDay+3-e.day):0,h=e.day>=12&&u===0&&e.cash>=650,b=!!(e.champ&&e.roster.some(k=>k.rid===e.champ.rid&&!k.dead)||e.roster.some(k=>!k.dead&&k.streak>=2)),v=e.champTrainCount??0,g=b&&v<2&&e.cash>=460,m=s||l!=="all"&&l!=="D"?"":`
    <div class="card" style="border-left:3px solid var(--gold)">
      <div class="rb-top" style="margin-bottom:4px">
        <span class="gold">💰 掌柜资本运作（中后期投资）</span>
        <span class="dim-note">货架 ${d}/${p} 格</span>
      </div>
      <div class="lg-row" style="align-items:center;padding:5px 0">
        <div style="flex:1;min-width:0;padding-right:8px">
          <div style="font-weight:700;font-size:12.5px">打点酒馆风声</div>
          <div class="dim-note">将热点楼层切为你最熟的层，今日未接待客钱袋 +15%（D10起·每日1次）</div>
        </div>
        <button class="btn btn-gold-outline btn-sm" style="width:auto;padding:4px 9px;font-size:11.5px" data-capital-act="bribe" ${f?"":"disabled"}>${e.bribeUsedDay===e.day?"今日已打点":"240G"}</button>
      </div>
      <div class="lg-row" style="align-items:center;padding:5px 0">
        <div style="flex:1;min-width:0;padding-right:8px">
          <div style="font-weight:700;font-size:12.5px">暗巷私炉秘铸</div>
          <div class="dim-note">向铁匠大师私订 1 件顺手(+1耐)史诗/传说尖货（D12起·每3天1次）</div>
        </div>
        <button class="btn btn-gold-outline btn-sm" style="width:auto;padding:4px 9px;font-size:11.5px" data-capital-act="commission" ${h?"":"disabled"}>${u>0?`冷却${u}天`:"650G"}</button>
      </div>
      <div class="lg-row" style="align-items:center;padding:5px 0">
        <div style="flex:1;min-width:0;padding-right:8px">
          <div style="font-weight:700;font-size:12.5px">重金特训常客冲塔（${v}/2）</div>
          <div class="dim-note">给连胜 ≥ 2 常客或封存冠军永久攻防 +14%，助力击穿第 10 层！</div>
        </div>
        <button class="btn btn-gold-outline btn-sm" style="width:auto;padding:4px 9px;font-size:11.5px" data-capital-act="train" ${g?"":"disabled"}>${v>=2?"已满2次":b?"460G":"无2连胜客"}</button>
      </div>
    </div>`;return`
    <div class="modal-card parchment-book">
      <div class="book-ribbon"></div>
      <div class="modal-tag">后 屋 设 施（${pt(e)} / ${ot.length}）· 货架 ${d}/${p}</div>
      <div class="modal-title">现金 ${Math.round(e.cash)}G · 下次交租第 ${o.day} 天（${o.due}G）</div>
      ${r}
      <div class="modal-body">${n}${m}${a}</div>
      <div class="btn-row"><button class="btn btn-main" data-close-overlay>回前厅</button></div>
    </div>
  `}function pl(e){const t=e.dailyEncounter;if(!t)return"";const s=tr(e,t),i=t.polarity==="pos";return`
    <div class="modal-card parchment-book enc-theater-modal ${t.polarity}">
      <div class="book-ribbon"></div>
      <div class="enc-theater-banner ${t.polarity}">
        <span>${i?"✦ 开 门 插 曲 · 塔 下 奇 闻":"☠ 开 门 风 波 · 暗 巷 访 客"}</span>
        <span class="enc-theater-day">第 ${e.day} 天</span>
      </div>
      <div class="enc-theater-hero">
        <div class="enc-theater-portrait">${ut(t.cls,t.trait,62)}</div>
        <div style="flex:1;min-width:0">
          <div class="enc-theater-title">${w(t.title)}</div>
          <div class="enc-theater-speaker">${w(t.speaker)} · <b>${t.cls}</b></div>
          <div class="dim-note" style="font-size:11px;margin-top:2px">刚卸下门板，此人便抢在客流前闪身挤进了铺子——</div>
        </div>
      </div>
      <div class="modal-body">
        <div class="enc-theater-quote">${w(t.quote)}</div>
        <div class="enc-choices">
          ${s.map(o=>`
                <button class="enc-btn ${o.tone}" data-enc-choice="${o.key}" ${o.disabled?"disabled":""}>
                  <b>${w(o.label)}</b>
                  <span>${w(o.sub)}</span>
                </button>`).join("")}
        </div>
      </div>
      <div class="btn-row" style="margin-top:8px">
        <button class="btn btn-ghost btn-sm" data-close-overlay>先看一眼货架，稍后再拍板</button>
      </div>
    </div>
  `}function fl(e,t){const s=ds(t),i=e.enshrined.length,o=Math.round((Hn(e)-1)*100),n=Math.round((Vs(e)-1)*100),l=W(e,"D3"),r=ne(e).filter(p=>(p.bloodStage??0)>=2),c=Math.round(e.trophyBonusGold??0),a=i?e.enshrined.map(p=>{const f=E[p.id];return`
            <div class="card" style="border-left:3px solid var(--red);background:#f3e5c7">
              <div style="display:flex;align-items:center;gap:10px">
                <div class="ic-box q${(f==null?void 0:f.q)??3}" style="box-shadow:0 0 10px rgba(168,32,24,.55)">${f?Be(f,0):""}</div>
                <div style="flex:1;min-width:0">
                  <div class="rb-top">
                    <b class="red" style="font-size:14px">${w(p.name)}</b>
                    <span class="badge blood2">☠ ${p.kills} 杀</span>
                  </div>
                  <div class="dim-note" style="font-size:11px;margin-top:2px">亡魂名录：${p.victims.map(w).join("、")||"无名氏"}</div>
                </div>
              </div>
            </div>`}).join(""):`<div class="card dim-note" style="text-align:center;padding:14px 10px">墙上天鹅绒挂架还空着。<br>把精良(蓝)以上武器养到 <b>${l?3:4} 杀传世凶器</b>，即可直接挂在柜台正后方震慑全街！</div>`,d=r.length&&i<s?`<div class="card" style="border-color:var(--red)">
           <div class="red" style="font-weight:800;font-size:12px;margin-bottom:5px">🩸 货架上有传世凶器可立即挂墙！</div>
           ${r.map(p=>{const f=E[p.id];return`<button class="btn btn-stamp btn-sm" style="margin-top:4px" data-enshrine-uid="${p.uid}">挂上《嗜血·${w(f.name)}》（☠ ${p.kills} 杀 · 永久生效）</button>`}).join("")}
         </div>`:"";return`
    <div class="modal-card parchment-book" style="max-width:360px">
      <div class="book-ribbon"></div>
      <div class="modal-tag">镇 店 凶 器 展 壁（${i} / ${s} 格）</div>
      <div class="modal-title">墙上凶兵 · 实时光环收益</div>
      <div class="modal-body">
        <div class="card" style="border-color:var(--gold)">
          <div class="lg-row"><span>全街上门客人钱袋加成</span><b class="gold">+${o}%</b></div>
          <div class="lg-row"><span>地下生死盘口赔率加成</span><b class="gold">+${n}%</b></div>
          <div class="lg-row"><span>每日清晨慕名瞻仰赏钱</span><b class="${l?"grn":"dim-note"}">${l?`+${i*35}G/天`:"建【凶器展壁】解锁"}</b></div>
          <div class="lg-row total"><span>本季凶器墙已为你多吸金</span><b class="red">约 +${c}G</b></div>
        </div>
        ${d}
        ${a}
      </div>
      <div class="btn-row">
        <button class="btn btn-gold-outline btn-sm" data-open-blood-codex>去凶器陈列室 ›</button>
        <button class="btn btn-main btn-sm" data-close-overlay>合上</button>
      </div>
    </div>
  `}function ml(e){const t=e.dailyFlavor;if(!t)return"";const s=t.fx==="cat_coin"&&!t.claimed;return`
    <div class="modal-card parchment-book" style="max-width:348px">
      <div class="book-ribbon"></div>
      <div class="modal-tag">塔 下 市 井 闲 闻 · 第 ${e.day} 天</div>
      <div class="modal-title" style="display:flex;align-items:center;gap:8px">
        <span style="font-size:24px">${t.icon}</span>
        <span>${w(t.title)}</span>
      </div>
      <div class="modal-body">
        <div class="imp-quote" style="margin:6px 0 10px;font-style:normal;line-height:1.65">${w(t.desc)}</div>
        ${t.fxHint?`<div class="card" style="padding:7px 10px;border-left:3px solid var(--gold)"><b>今日影响：</b>${w(t.fxHint)}</div>`:'<div class="dim-note" style="font-size:11.5px">（纯市井生活见闻，博掌柜一乐）</div>'}
      </div>
      <div class="btn-row">
        ${s?'<button class="btn btn-stamp btn-sm" data-action="claimFlavor">伸手撸猫 · 顺走 +8G</button>':""}
        <button class="btn btn-main btn-sm" data-close-overlay>知道了</button>
      </div>
    </div>
  `}function bl(e){const t=To.map(s=>{const i=!!e.perks[s.id];return`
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
  `}function vl(e){const t=e.activeStoryBeat;if(!t)return"";const s=Uo[t.npcId],i=xr(e,t),o=[1,2,3,4].map(n=>`<span class="story-act-dot ${n<t.act?"done":n===t.act?"cur":""}"></span>`).join("");return`
    <div class="modal-card story-theater-modal">
      <div class="story-theater-banner">
        <span>✦ 塔 下 人 物 志 · 第 ${t.act} / 4 幕</span>
        <div class="story-act-dots">${o}</div>
      </div>
      <div class="story-theater-hero">
        <div class="story-theater-portrait">${Ns(t.npcId,66)}</div>
        <div style="flex:1;min-width:0">
          <div class="story-npc-badge" style="border-color:${s.accent};color:${s.accent}">${w(s.badge)}</div>
          <div class="story-npc-name">${w(t.npcName)} <span class="story-npc-sub">${w(t.npcTitle)}</span></div>
          <div class="story-chapter-title">${w(t.chapterTitle)}</div>
        </div>
      </div>
      <div class="modal-body">
        <div class="story-quote-box">${w(t.quote)}</div>
        <div class="enc-choices">
          ${i.map(n=>`
                <button class="enc-btn story-btn ${n.tone}" data-story-choice="${n.key}" ${n.disabled?"disabled":""}>
                  <b>${w(n.label)}</b>
                  <span>${w(n.sub)}</span>
                </button>`).join("")}
        </div>
      </div>
      <div class="btn-row" style="margin-top:8px">
        <button class="btn btn-ghost btn-sm" data-close-overlay>先收起，稍后在柜台顶部继续</button>
      </div>
    </div>
  `}function gl(e){const t=ne(e),s=Pt(e),i=It(e),o=t.length?t.map(n=>{var a,d;const l=E[n.id];if(!l)return"";const r=Math.max(1,Math.round(l.cost*i)),c=[];return n.origin==="recovered"&&c.push("沾灰回收"),n.fake>0&&c.push(((a=st[n.fake])==null?void 0:a.name)??"赝品"),n.mod&&c.push(((d=vt[n.mod])==null?void 0:d.name)??"魔改"),(n.bloodStage??0)>=2?c.push("☠传世凶器"):(n.bloodStage??0)===1&&c.push("🩸沾血"),`
            <div class="shelf-mgr-row">
              <div class="ic-box q${l.q}" style="width:36px;height:36px">${Be(l,n.fake)}</div>
              <div style="flex:1;min-width:0">
                <div style="font-weight:700;font-size:12.5px">
                  <span class="badge q${l.q}">${Kt[l.q]}</span> ${w(l.name)}
                </div>
                <div class="dim-note" style="font-size:10.5px">
                  耐久 ${n.dur}${c.length?` · ${c.join(" / ")}`:""}
                </div>
              </div>
              <button class="btn btn-gold-outline btn-sm" style="width:auto;padding:4px 9px;font-size:11.5px;flex:0 0 auto" data-pawn-single="${n.uid}">典当 +${r}G</button>
            </div>`}).join(""):'<div class="dim-note" style="text-align:center;padding:18px 0">货架目前空空如也。</div>';return`
    <div class="modal-card parchment-book">
      <div class="book-ribbon"></div>
      <div class="modal-tag">货 架 管 理 · 自 选 单 件 清 仓</div>
      <div class="modal-title">当前在架 ${t.length} / ${s} 格（${Math.round(i*100)/10} 折典当 · 不扣风评）</div>
      <div class="modal-body">${o}</div>
      <div class="btn-row"><button class="btn btn-main" data-close-overlay>完成并返回</button></div>
    </div>
  `}const kl=!0;function Re(e){return String(e).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;")}function yl(){return`
    <div class="modal-card uw-theater-modal">
      <div class="uw-theater-banner">
        <span>👁 塔 底 秘 密 揭 晓 · 第 三 只 小 咕 噜</span>
        <span class="uw-badge">二周目暗线</span>
      </div>
      <div style="margin-bottom:10px">${vn()}</div>
      <div class="uw-hero">
        ${js(54)}
        <div style="flex:1;min-width:0">
          <div class="uw-name">老三 · 鬼舌 <span class="uw-sub">锁妖塔底地下买办</span></div>
          <div class="uw-tag-line">“原来灰爪和金牙每晚钻塔底，不只是为了拾尸体啊……”</div>
        </div>
      </div>
      <div class="modal-body">
        <div class="uw-quote">
          “老板您可算亲自钻暗洞来看我啦！以前灰爪和金牙每晚背着死人剩饭、碎铁皮和破靴子偷摸往塔底跑，全是在角落里喂我呢！<br><br>
          如今我跟锁妖塔里那帮怪物全混成哥们了——<b>石像鬼怕战锤怕得睡不着，双头犬天天打听人类剑士和守卫的死穴，还有傻怪肯为了几串烤肉听咱安排、甚至互相打小报告出卖楼上老兄！</b><br><br>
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
  `}function $l(e){var l;const t=yt(e),s=cs(e),i=tt(e.season),o=[];for(const[r,c]of Object.entries(t.floorWeakSold))c.length&&o.push(`📜 ${r}F 怪物已背熟【${c.join("/")}】死穴`);for(const[r,c]of Object.entries(t.floorRigged))c&&o.push(`🎭 ${r}F【${((l=ee[Number(r)-1])==null?void 0:l.name)??"怪物"}】已收烤肉配合打假赛（T/K −35%）`);for(const[r,c]of Object.entries(t.floorBoosted))c&&o.push(`🔥 ${r}F 克星兵器已砸烂，士气暴涨（T/K +15%）`);if(t.sacrificeQuest){const r=t.sacrificeQuest;o.push(r.done?`✓ ${r.floor}F 换宝黑单已兑现【${r.rewardLabel}】`:`☠ 换宝进行中：今日送 1 位${r.needFake?"带假货的":""}倒霉蛋死在 ${r.floor}F → 领【${r.rewardLabel}】`)}const n=t.orders.length?t.orders.map(r=>{const c=r.kind==="buy_counter"?"🔨 买断克星兵器":r.kind==="buy_weakness"?"📜 兜售猎人死穴":r.kind==="throw_match"?r.title.includes("假赛")?"🎭 贿赂打假赛":"🎭 买通手下留情":r.kind==="rumor_launder"?"📣 雇怪演戏洗白":r.kind==="monster_gossip"?"👂 怪物打小报告":r.kind==="monster_barter"?"🎒 窝藏以物易物":"☠ 以宝换命黑单",a=r.kind==="monster_barter"?`拿【${r.targetGoodsName}】换 +${r.goldDelta}G & 2件耗材`:r.kind==="rumor_launder"?`掏烤蜥蜴钱 −${Math.abs(r.goldDelta)}G（风评 +${r.repDelta??4}）`:r.kind==="monster_gossip"?`掏宵夜钱 −${Math.abs(r.goldDelta)}G（买新情报）`:r.goldDelta>0?`成交 · 净赚 +${r.goldDelta}G`:r.goldDelta<0?`塞烤肉钱 · −${Math.abs(r.goldDelta)}G`:"接下换宝黑单（0 成本）",d=r.goldDelta<0&&e.cash<Math.abs(r.goldDelta);return`
            <div class="uw-order-card ${r.resolved?"done":""}">
              <div class="uw-order-top">
                <span class="uw-kind-pill">${c}</span>
                <b style="color:${r.goldDelta>0?"#7dffb8":r.goldDelta<0?"#f0c85d":"#f4a296"}">
                  ${r.goldDelta>0?`+${r.goldDelta}G`:r.goldDelta<0?`−${Math.abs(r.goldDelta)}G`:"以命换宝"}
                </b>
              </div>
              <div class="uw-order-title">${Re(r.title)}</div>
              <div class="uw-order-quote">${Re(r.quote)}</div>
              ${r.resolved?`<div class="uw-order-done">✓ ${Re(r.resultText??"已办妥")}</div>`:`<div class="uw-order-sub">${Re(r.sub)}</div>
                     <button class="btn ${r.goldDelta<0?"btn-gold-outline":"btn-uw-main"} btn-sm" style="margin-top:6px" data-uw-order="${r.id}" ${d?"disabled":""}>
                       ${d?`金币不足 ${Math.abs(r.goldDelta)}G`:a}
                     </button>`}
            </div>`}).join(""):'<div class="uw-quote" style="text-align:center">鬼舌蹲在暗洞里打了个哈欠：“今儿塔里怪物都在补觉，明早再给你递新单子！”</div>';return`
    <div class="modal-card uw-theater-modal">
      <div class="uw-theater-banner">
        <span>👁 鬼 舌 · 塔 底 怪 物 暗 市</span>
        <span class="uw-badge">第 ${e.season} 周目 · 房租 ×${i}</span>
      </div>
      <div class="uw-hero">
        ${js(48)}
        <div style="flex:1;min-width:0">
          <div class="uw-name">老三 · 鬼舌 <span class="uw-sub">已撮合 ${t.totalDeals} 笔人鬼黑单</span></div>
          <div class="uw-tag-line">已偷学猎人死穴 <b>${s} / ${Ke.length}</b> 条 · 现金 <b class="gold">${Math.round(e.cash)}G</b></div>
        </div>
      </div>
      <div class="modal-body">
        ${o.length?`<div class="uw-fx-bar">${o.map(r=>`<div>${Re(r)}</div>`).join("")}</div>`:""}
        ${n}
      </div>
      <div class="btn-row" style="margin-top:6px">
        <button class="btn btn-ghost btn-sm" data-open-human-codex>📖 猎人死穴 (${s}/10)</button>
        <button class="btn btn-ghost btn-sm" data-open-overlay="thirdGollumComic">重温揭秘漫画</button>
        <button class="btn btn-uw-main btn-sm" data-close-overlay>合上暗洞门</button>
      </div>
    </div>
  `}function xl(e){const t=e.pressureEvent;if(!t)return"";const s=Lr(e,t),i=t.kind==="royal_levy"?"👑":t.kind==="tax_audit"?"⚖":"🐍";return`
    <div class="modal-card pressure-theater-modal">
      <div class="pressure-banner">
        <span>${i} 强 权 压 境 · 财 税 敲 门</span>
        <span class="pressure-day">第 ${e.day} 天</span>
      </div>
      <div class="pressure-head">
        <div class="pressure-ic">${i}</div>
        <div style="flex:1;min-width:0">
          <div class="pressure-title">${Re(t.title)}</div>
          <div class="pressure-speaker">${Re(t.speaker)} · 盯上了你 <b>${Math.round(e.cash)}G</b> 的肥钱箱</div>
        </div>
      </div>
      <div class="modal-body">
        <div class="pressure-quote">${Re(t.quote)}</div>
        <div class="enc-choices">
          ${s.map(o=>`
                <button class="enc-btn pressure-btn ${o.tone}" data-pressure-choice="${o.key}" ${o.disabled?"disabled":""}>
                  <b>${Re(o.label)}</b>
                  <span>${Re(o.sub)}</span>
                </button>`).join("")}
        </div>
      </div>
      <div class="btn-row" style="margin-top:8px">
        <button class="btn btn-ghost btn-sm" data-close-overlay>先收起，稍后在柜台顶部处理</button>
      </div>
    </div>
  `}const wl=[{title:"① 剧情直跳与时间推进",hint:"快捷跳至各周目关键节点或解锁全流派",buttons:[{cmd:"season3Vera",label:"💋 三周目直跳D3看薇拉漫画",tone:"danger"},{cmd:"season2Ghost",label:"👁️ 二周目直跳D6看老三漫画",tone:"uw"},{cmd:"nextDay",label:"⏩ 立即推进 +1 天",tone:"ghost",needRun:!0},{cmd:"jump10",label:"📅 跳至第 10 天（高阶/收租）",tone:"ghost"},{cmd:"unlockStyles",label:"🔓 永久解锁全部 4 大流派",tone:"ghost",full:!0}]},{title:"② 装备、嗜血凶器与挂墙测试",hint:"快速验证血红凶器特效、店堂挂墙装饰、高阶装备与奇葩定制",buttons:[{cmd:"spawnBlood",label:"🩸 货架刷嗜血凶器（4杀觉醒）",tone:"danger",needRun:!0},{cmd:"enshrineBloodNow",label:"🏆 嗜血凶器直接挂上柜台墙",tone:"warm",needRun:!0},{cmd:"grantGearPack",label:"⚔️ 发放高阶装备包 ×5",tone:"ghost",needRun:!0},{cmd:"giveCustomOrder",label:"🎁 给首客挂奇葩定制单",tone:"ghost",needRun:!0}]},{title:"③ 经济、风评与后屋建造",buttons:[{cmd:"cash1000",label:"💰 现金 +1,000G",tone:"ghost",needRun:!0},{cmd:"cash5000",label:"💰 现金 +5,000G",tone:"ghost",needRun:!0},{cmd:"rep85",label:"😇 风评设 85（高口碑）",tone:"ghost",needRun:!0},{cmd:"rep15",label:"😈 风评设 15（极恶黑店）",tone:"ghost",needRun:!0},{cmd:"buildAllUpgrades",label:"🏚️ 一键建满全部后屋（含赌坊/茶座/验尸房）",tone:"warm",needRun:!0,full:!0}]},{title:"④ 暗线、绯红沙龙与随机事件",buttons:[{cmd:"grantVeraKit",label:"💋 赐予薇拉邀请函+黑料各1",tone:"danger",needRun:!0},{cmd:"allKnowledge",label:"📖 解锁全图鉴与猎人死穴",tone:"ghost",needRun:!0},{cmd:"rerollUwOrders",label:"📜 刷新今日鬼舌怪物密单",tone:"uw",needRun:!0},{cmd:"triggerPressure",label:"👑 立刻触发强权压榨",tone:"ghost",needRun:!0},{cmd:"triggerFlavorEvent",label:"🎭 立刻触发微剧场 / 连载",tone:"ghost",needRun:!0,full:!0}]}];function Ml(e,t,s=!1){var p,f,u;const i=Math.round(M.bgmVol*100),o=Math.round(M.sfxVol*100),n=e.phase!=="boot"&&e.phase!=="prologue",l=!!((p=e.underworld)!=null&&p.unlocked),r=!!((f=e.salon)!=null&&f.unlocked),c=((u=e.enshrined)==null?void 0:u.length)??0,a=wl.map(h=>{const b=h.buttons.map(v=>{const g=!!(v.needRun&&!n),m=v.tone==="uw"?"btn btn-uw-main btn-sm":v.tone==="warm"?"btn btn-stamp btn-sm":v.tone==="danger"?"btn btn-danger btn-sm":"btn btn-ghost btn-sm",k=v.full?'style="grid-column:1 / -1"':"";return`<button class="${m}" ${k} data-gm="${v.cmd}" ${g?'disabled title="请先点击「推门营业」进入对局后使用"':""}>${v.label}</button>`}).join("");return`
      <div class="gm-group">
        <div class="gm-group-head">${h.title}</div>
        ${h.hint?`<div class="gm-group-hint">${h.hint}</div>`:""}
        <div class="gm-grid">${b}</div>
      </div>`}).join(""),d=`
      <details class="set-gm-fold" ${s?"open":""}>
        <summary>⚙ 开发者测试工具（GM · 正式上线版将一键移除）</summary>
        <div class="set-gm-inner">
          <div class="gm-status-bar">
            第 <b>${e.season}</b> 周目 · 第 <b>${e.day}</b> 天 · 现金 <b class="gold">${Math.round(e.cash)}G</b> · 凶器墙 <b>${c}</b> · 鬼舌 <b>${l?"开":"未"}</b> · 薇拉 <b>${r?"开":"未"}</b>
          </div>
          <div class="gm-group">
            <div class="gm-group-head">🎯 选择进入周目（一键干净开荒）</div>
            <div class="gm-group-hint">一周目含完整新手引导；二、三周目自动去除教学，从第 1 天起按完整节奏体验！</div>
            <div class="gm-season-tri">
              <button class="btn btn-stamp btn-sm gm-tri-btn ${t.seasonNum===1?"cur":""}" data-gm="resetSeason1">
                <b>🌱 一周目</b>
                <span>新手完整教学</span>
              </button>
              <button class="btn btn-uw-main btn-sm gm-tri-btn ${t.seasonNum===2?"cur":""}" data-gm="cleanSeason2">
                <b>👁️ 二周目</b>
                <span>D6鬼舌 · 租×1.25</span>
              </button>
              <button class="btn btn-vera-main btn-sm gm-tri-btn ${t.seasonNum>=3?"cur":""}" data-gm="cleanSeason3">
                <b>🏮 三周目</b>
                <span>D3薇拉 · 租×1.45</span>
              </button>
            </div>
          </div>
          ${n?"":'<div class="gm-group-hint" style="margin-bottom:6px">提示：带灰显的局内指令需先点「推门营业」进入对局后生效；周目切换类按钮随时可用。</div>'}
          ${a}
        </div>
      </details>`;return`
    <div class="modal-card parchment-book settings-modal">
      <div class="book-ribbon"></div>
      <div class="modal-tag">掌 柜 设 置 · 音 效 与 偏 好</div>
      <div class="modal-title">游戏设置</div>
      <div class="modal-body">
        <div class="set-card">
          <div class="set-head">
            <b>🔊 音频与背景音乐</b>
            <button class="set-pill-btn ${M.muted?"off":"on"}" data-set-toggle="mute">
              ${M.muted?"已全部静音":"声音开启中"}
            </button>
          </div>

          <div class="set-slider-row">
            <div class="set-slider-top">
              <span>🎵 背景音乐（暗黑酒馆 BGM）</span>
              <span style="display:flex;align-items:center;gap:6px">
                <b id="setBgmPct">${i}%</b>
                <button class="set-mini-sw ${M.bgmOn&&!M.muted?"on":""}" data-set-toggle="bgm">${M.bgmOn?"开":"关"}</button>
              </span>
            </div>
            <input class="set-range" id="setBgmRange" type="range" min="0" max="100" value="${i}" ${M.muted?"disabled":""} />
          </div>

          <div class="set-slider-row" style="margin-bottom:0">
            <div class="set-slider-top">
              <span>🪙 拟声音效（金币 / 盖章 / 拨珠）</span>
              <span style="display:flex;align-items:center;gap:6px">
                <b id="setSfxPct">${o}%</b>
                <button class="set-mini-sw ${M.sfxOn&&!M.muted?"on":""}" data-set-toggle="sfx">${M.sfxOn?"开":"关"}</button>
              </span>
            </div>
            <input class="set-range" id="setSfxRange" type="range" min="0" max="100" value="${o}" ${M.muted?"disabled":""} />
          </div>
        </div>

        <div class="set-card">
          <div class="set-head" style="margin-bottom:6px"><b>⚡ 出征战报默认播速</b></div>
          <div class="set-speed-row">
            ${[1,2,3].map(h=>`<button class="set-speed-btn ${M.defaultExpedSpeed===h?"on":""}" data-set-speed="${h}">${h}× ${h===1?"细看":h===2?"畅快":"极速"}</button>`).join("")}
          </div>
          ${n?e.season<=1?`<div class="set-head" style="margin-top:10px;margin-bottom:0;padding-top:8px;border-top:1px dashed var(--p-line)">
                     <span>一周目跳过新手强制引导</span>
                     <button class="set-mini-sw ${e.skipTutor?"on":""}" data-set-toggle="skipTutor">${e.skipTutor?"已跳过":"开启中"}</button>
                   </div>`:`<div class="dim-note" style="margin-top:9px;padding-top:7px;border-top:1px dashed var(--p-line);font-size:11px">
                     ✦ 当前为第 ${e.season} 周目，已自动关闭全部新手教学引导
                   </div>`:""}
        </div>

        ${n?`<div class="set-card">
                 <div class="set-head" style="margin-bottom:6px"><b>📂 对局与存档（第 ${e.season} 季 · 已通关 ${t.totalSeasons} 季）</b></div>
                 <div class="btn-row" style="margin-top:0">
                   <button class="btn btn-ink-outline btn-sm" data-set-act="backToBoot">保存并回标题页</button>
                   <button class="btn btn-danger btn-sm" data-set-act="resetRun">放弃本局重开</button>
                 </div>
               </div>`:""}

        ${d}
      </div>
      <div class="btn-row" style="margin-top:8px">
        <button class="btn btn-main btn-sm" data-close-overlay>保存并关闭</button>
      </div>
    </div>
  `}function Sl(){return`
    <div class="modal-card vera-modal">
      <div class="vera-banner">
        <span>🏮 三 周 目 暗 线 · 红 灯 沙 龙 头 牌</span>
        <span class="vera-badge">香 帕 敲 后 门</span>
      </div>
      ${gn()}
      <div class="vera-head" style="margin-top:10px">
        ${Us(54)}
        <div style="flex:1;min-width:0">
          <div style="font-weight:900;color:#ffd29d;font-size:14.5px">头牌 · 绯红·薇拉 <span style="font-size:11px;color:#f2a6b2;font-weight:400">街尾绯红沙龙当红歌姬</span></div>
          <div style="font-size:11.5px;color:#dfb8c0;margin-top:2px">“一鬼掌塔底，一花掌人心——三周目的锁妖塔，该换您坐庄了。”</div>
        </div>
      </div>
      <div class="modal-body" style="max-height:42vh">
        <div class="vera-speech">
          “掌柜别紧张，我不是来买刀的——塔下的男人们白天在您柜台装阔，晚上都在我酒桌上吐真话。<br><br>
          <b>贪婪</b>的为了独酌肯封口借钱买满、<b>自负</b>的为了活着回来听曲甚至破例穿甲、<b>精明</b>的想在雅座前硬撑大款、<b>谨慎</b>的怕被姑娘笑胆小！<br><br>
          至于收租官和皇室税吏？您只管把<b>染血凶器</b>、<b>鬼舌奇珍</b>或<b>三连胜名宿</b>亮出来给我长脸——我免费赠您他们的<b>枕边黑料</b>，保您一分钱不花反手拿捏这帮大人物！”
        </div>
        <div class="vera-unlock-tip">
          <div>✦ 已获赠首封 <b>【绯红邀请函】×1</b>（招待客人时点击递出，精准爆破四大性格痛点！）</div>
          <div>✦ 已解锁隐藏图鉴 <b>【暗档】</b> + 顶栏 <b>【🏮 阁】</b> 绯红徽章！</div>
        </div>
      </div>
      <div class="btn-row" style="margin-top:8px">
        <button class="btn btn-vera-main" data-action="finishVeraComic">推开绯红帷幕 · 查收首封邀请函 ›</button>
      </div>
    </div>
  `}function Tl(e){var a;const t=xe(e),s=tt(e.season),i=Rs(e),o=Math.max(0,i-(e.day-t.lastInviteDay)),n=ls(e),l=Math.max(0,t.auditExemptUntil-e.day),r=ze.map(d=>{const p=d.id,f=Is[p];return`
        <div class="vera-trait-row">
          <div class="vera-trait-top"><b>递给【${p}】</b><span>${w(f.effectTitle)}</span></div>
          <div class="vera-trait-desc">${w(f.effectDesc)}</div>
        </div>`}).join(""),c=(a=e.underworld)!=null&&a.unlocked?'<div class="vera-jealous">👁 <b>老三·鬼舌在暗洞里嘀咕：</b>“老板，那个喷玫瑰露的红衣娘们昨晚又来后门瞧您啦！怪物们托我问您，咱塔底的生意您可不能忘啊！”</div>':"";return`
    <div class="modal-card vera-modal">
      <div class="vera-banner">
        <span>🏮 绯 红 沙 龙 · 薇 拉 暗 阁</span>
        <span class="vera-badge">第 ${e.season} 周目 · 房租 ×${s}</span>
      </div>
      <div class="vera-head">
        ${Us(52)}
        <div style="flex:1;min-width:0">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:6px">
            <b style="color:#ffd29d;font-size:14px">头牌 · 绯红·薇拉</b>
            <span style="font-size:11px;color:#f2a6b2">已递邀函 ${t.invitationsUsed} 次 · 反杀 ${t.blackmailsUsed} 次</span>
          </div>
          <div style="font-size:11px;color:#e8c5cc;margin-top:3px">
            权贵暗档 <b>${n} / ${mt.length}</b> · 榜一大哥分成累计 <b class="gold">+${Math.round(t.vipRebateTotal)}G</b>
          </div>
        </div>
      </div>

      <div class="modal-body">
        <div class="vera-stock-grid">
          <div class="vera-stock-box">
            <div class="vsb-tag">💋 绯红邀请函</div>
            <div class="vsb-num">${t.invites} <span>/ ${Te} 封</span></div>
            <div class="vsb-sub">${t.invites>=Te?"已囤满！去招待页递给难缠客人":`每 ${i} 天刷新（距下封约 ${o} 天）`}</div>
          </div>
          <div class="vera-stock-box">
            <div class="vsb-tag">📜 权贵枕边黑料</div>
            <div class="vsb-num">${t.blackmail} <span>/ ${He} 份</span></div>
            <div class="vsb-sub">霍克 6 折已用 ${t.rentDiscountsUsed}/${Ps} 次${l>0?` · 免检余${l}天`:""}</div>
          </div>
        </div>

        ${t.nightNote?`<div class="vera-note-box">🌹 ${w(t.nightNote)}</div>`:""}
        ${c}

        <div class="vera-card">
          <div class="vera-sec-title">零金币获取【权贵枕边黑料】三轨途径（100% 反杀强权 / 霍克房租 6 折）</div>
          <div class="vera-track"><span>🩸 <b>主轴 · 凶器夜访观瞻</b></span><em>每诞生 1 件 2 杀沾血 / 3–4 杀传世凶器即赠 1 份！</em></div>
          <div class="vera-track"><span>👁 <b>三线联动 · 鬼舌奇珍</b></span><em>鬼舌密单进度 <b>${t.uwOrdersProgress} / 2</b>（满 2 单送 1 份）</em></div>
          <div class="vera-track"><span>📖 <b>白道保底 · 名流引荐</b></span><em>养出 3 连胜活客、卖整册攻略 <b>${t.volSoldProgress} / 2</b>，或连保 3 天清白高誉 <b>${t.whiteStreakDays??0} / 3</b></em></div>
        </div>

        <div class="vera-card">
          <div class="vera-sec-title">招待页递出【绯红邀请函】四大性格痛点爆破表</div>
          ${r}
        </div>
      </div>

      <div class="btn-row" style="margin-top:8px">
        <button class="btn btn-ghost btn-sm" data-open-secret-codex>📖 权贵暗档 (${n}/${mt.length})</button>
        <button class="btn btn-ghost btn-sm" data-rewatch-vera-comic>重温揭秘漫画</button>
        <button class="btn btn-vera-main btn-sm" data-close-overlay>合上绯红帷幕</button>
      </div>
    </div>
  `}function _l(e){return`
    <div class="modal-card vera-modal true-invite-modal">
      <div class="vera-banner">
        <span>💌 珍 藏 孤 品 · 真 · 绯 红 邀 请 函</span>
        <span class="vera-badge">第 ${e.trueVeraInviteSeason??3} 季 亲 启</span>
      </div>
      ${Oo()}
      <div class="modal-body" style="max-height:44vh">
        <div class="true-invite-paper">
          <div class="tip-wax-seal">真</div>
          <div class="tip-to">${w(et.seal)}</div>
          <div class="tip-scent">${w(et.scentNote)}</div>
          <div class="tip-body">
            ${et.lines.map(s=>`<p>${w(s)}</p>`).join("")}
          </div>
          <div class="tip-sign">${w(et.signature)}</div>
        </div>
      </div>
      <div class="btn-row" style="margin-top:8px">
        <button class="btn btn-vera-main" data-close-overlay>收进贴身暗袋 · 今夜赴约 ›</button>
      </div>
    </div>
  `}function Ll(e,t){var u,h,b;const s=e.phase==="boot"||e.phase==="prologue",i=je.find(v=>v.id===e.originStyle)??je[0],o=Qt(e),n=Ds(e),l=Math.max(0,o.due-Math.round(e.cash)),r=!!((u=e.underworld)!=null&&u.unlocked),c=(((h=e.underworld)==null?void 0:h.orders)??[]).filter(v=>!v.resolved).length,a=!!((b=e.salon)!=null&&b.unlocked),d=e.salon,p=e.ledger.slice(-10).reverse().map(v=>`
        <div class="dp-lg-row">
          <span class="dp-lg-t">${w(v.t)}</span>
          <b class="${v.v>=0?"grn":"red"}">${v.v>=0?"+":"−"}${Math.abs(Math.round(v.v))}G</b>
        </div>`).join(""),f=t.trueVeraInviteUnlocked?`<button class="dp-collect-btn" data-open-overlay="trueVeraInvite">
         <span>💌 珍藏孤品 · 真 · 绯红邀请函</span>
         <em>拆阅 ›</em>
       </button>`:"";return s?`
      <aside class="desktop-pane dp-left" aria-label="掌柜跨季总账">
        <div class="dp-box">
          <div class="dp-title">📜 掌柜跨季档案</div>
          <div class="dp-kv"><span>当前周目</span><b class="gold">第 ${t.seasonNum} 周目</b></div>
          <div class="dp-kv"><span>已解锁结局</span><b>${Object.keys(t.endings).length} / 9</b></div>
          <div class="dp-kv"><span>祖传传承点</span><b class="gold">${t.legacyPoints} 点</b></div>
          <div class="dp-kv"><span>商会密约残页</span><b>${Object.keys(t.secretClues??{}).length} / 4</b></div>
          <div class="dp-kv"><span>传世凶器收藏</span><b>${Object.keys(t.bloodCollection??{}).length} 件</b></div>
        </div>
        ${f}
        <div class="dp-box">
          <div class="dp-title">🏮 三周目权力阶梯</div>
          <div class="dp-step ${t.seasonNum===1?"on":""}"><b>一周目 · 街角奸商</b><span>学读客、贴假标、建赌坊与养冠军</span></div>
          <div class="dp-step ${t.seasonNum===2?"on":""}"><b>二周目 · 塔底鬼舌</b><span>租 ×1.25 · 白天卖人、夜里卖怪物</span></div>
          <div class="dp-step ${t.seasonNum>=3?"on":""}"><b>三周目 · 绯红薇拉</b><span>租 ×1.45 · 递邀函破痛点、黑料反杀权贵</span></div>
        </div>
        <div class="dp-tip">✦ PC 宽屏桌面工作台已启用：左侧常驻账本与暗线，右侧常驻怪物弱点与客谱速查！</div>
      </aside>`:`
    <aside class="desktop-pane dp-left" aria-label="掌柜速览手账">
      <div class="dp-box">
        <div class="dp-title">📒 掌柜速览手账 · 第 ${e.season} 周目</div>
        <div class="dp-kv"><span>门道流派</span><b>${w(i.name)}</b></div>
        <div class="dp-kv"><span>当前招牌</span><b style="color:${n.color}">${n.name} (${Math.round(e.rep)})</b></div>
        <div class="dp-kv"><span>下期交租 (D${o.day})</span><b class="${l>0?"red":"grn"}">${o.due}G${tt(e.season)>1?` (×${tt(e.season)})`:""}</b></div>
        ${l>0?`<div class="dp-warn">距离交租还差 <b>${l}G</b>（余 ${Math.max(0,o.day-e.day)} 天）</div>`:'<div class="dp-ok">✓ 本期房租现金已稳够</div>'}
        <div class="dp-kv"><span>后屋 / 图鉴 / 凶器墙</span><b>${pt(e)}项 · ${Ge(e)}条 · ${e.enshrined.length}件</b></div>
      </div>

      ${a||r||lt(e)?`<div class="dp-box">
               <div class="dp-title">🗝 暗线与帮手捷径</div>
               ${a&&d?`<button class="dp-shortcut vera" data-open-overlay="salon">
                        <span>🏮 绯红沙龙</span>
                        <b>邀函 ${d.invites}/${Te} · 黑料 ${d.blackmail}/${He}</b>
                      </button>`:""}
               ${r?`<button class="dp-shortcut uw" data-open-overlay="underworld">
                        <span>👁 鬼舌怪物暗市</span>
                        <b>${c>0?`待看 ${c} 单`:"今日已清"}</b>
                      </button>`:""}
               ${lt(e)?`<button class="dp-shortcut" data-open-overlay="gollum">
                        <span>🐾 咕噜窝派工</span>
                        <b>灰爪 / 金牙</b>
                      </button>`:""}
             </div>`:""}

      ${f}

      <div class="dp-box dp-ledger-box">
        <div class="dp-title" style="display:flex;justify-content:space-between;align-items:center">
          <span>💰 今日实时流水</span>
          <button class="dp-mini-link" data-open-overlay="journal">全账 ›</button>
        </div>
        <div class="dp-ledger-list">
          ${p||'<div class="dp-empty">今日尚未开张记账</div>'}
        </div>
      </div>
    </aside>
  `}function Cl(e,t){var l,r;const s=me(e.day),i=ne(e),o=Pt(e);let n="";if(t==="monster"){const c=[];for(let a=1;a<=s;a++){const d=ee[a-1],p=e.codex[a]??[!1,!1,!1],f=p.filter(Boolean).length,u=[0,1,2].map(h=>p[h]?`<div class="dp-intel-ln"><b>${d.intel[h].tag}：</b>${w(d.intel[h].short)}</div>`:`<div class="dp-intel-ln lock">${d.intel[h].tag}：未探明</div>`).join("");c.push(`
        <div class="dp-mon-card">
          <div class="dp-mon-hd">
            <div class="dp-mon-ic">${Lt(a)}</div>
            <div style="flex:1;min-width:0">
              <b>${a}F · ${w(d.name)}</b>
              <div class="dp-mon-sub">情报 ${f}/3 · 掉落 ${d.drop}G</div>
            </div>
            ${e.volumes[a]?'<span class="badge q5">整册</span>':""}
          </div>
          ${u}
        </div>`)}n=c.join("")}else if(t==="people")n=ze.map(c=>`
        <div class="dp-trait-card" style="border-left:3px solid ${c.edgeHex}">
          <div class="dp-trait-hd">
            <span class="trait-pill" style="background:${c.bgHex};border:1px solid ${c.edgeHex}">${c.id}</span>
            <b>${w(c.temperLine)}</b>
          </div>
          <div class="dp-trait-meta">
            ${c.noInspect?"• 绝不验货（贴假标最佳肥羊）":c.sharp?"• 极擅验假货（需邀函破防）":"• 验货警惕适中"}<br>
            ${c.noArmor?"• 默认拒穿护甲 / 拒买情报":c.id==="谨慎"?"• 偏爱防具 · 武器抠门 · 死假情报 −8 誉":c.blab?"• 买真情报后易大嘴巴传开贬值":"• 活着回来给 40% 按图分红"}
          </div>
        </div>`).join("");else{const c=i.length?i.map(p=>{const f=E[p.id];return`
              <div class="dp-inv-row">
                <div class="dp-inv-ic q${f.q}">${Be(f,p.fake)}</div>
                <div style="flex:1;min-width:0">
                  <div class="dp-inv-nm"><span class="badge q${f.q}">${Kt[f.q]}</span> ${w(f.name)}</div>
                  <div class="dp-inv-sub">耐久 ${p.dur}${p.bloodStage===2?" · ☠凶器":p.bloodStage===1?" · 🩸沾血":""}${p.origin==="recovered"?" · 回收":""}</div>
                </div>
              </div>`}).join(""):'<div class="dp-empty">货架目前空空如也</div>',a=(l=e.underworld)!=null&&l.unlocked?`<div class="dp-kv" style="margin-top:6px"><span>👁 猎人死穴</span><b style="color:#8effbe">${cs(e)} / ${Ke.length}</b></div>`:"",d=(r=e.salon)!=null&&r.unlocked?`<div class="dp-kv"><span>🏮 权贵暗档</span><b style="color:#ffd29d">${ls(e)} / ${mt.length}</b></div>`:"";n=`
      <div class="dp-box" style="margin-bottom:8px">
        <div class="dp-title">📦 货架库存（${i.length} / ${o} 格）</div>
        ${a}${d}
      </div>
      ${c}
    `}return`
    <aside class="desktop-pane dp-right" aria-label="常驻黑店密册速查">
      <div class="dp-tabs">
        <button class="dp-tab ${t==="monster"?"on":""}" data-dp-tab="monster">怪物 (${s}F)</button>
        <button class="dp-tab ${t==="people"?"on":""}" data-dp-tab="people">四性格</button>
        <button class="dp-tab ${t==="shelf"?"on":""}" data-dp-tab="shelf">货架 (${i.length}/${o})</button>
      </div>
      <div class="dp-scroll">${n}</div>
    </aside>
  `}function Gl(e,t,s){const i=[];let o="";for(const n of t){const l=o+n;e.measureText(l).width>s&&o.length>0?(i.push(o),o=n):o=l}return o&&i.push(o),i}function Bl(e){const i=document.createElement("canvas");i.width=720,i.height=1120;const o=i.getContext("2d");if(!o)return"";const n=o.createLinearGradient(0,0,0,1120);n.addColorStop(0,"#1e150d"),n.addColorStop(1,"#120c07"),o.fillStyle=n,o.fillRect(0,0,720,1120);const l=28,r=l,c=l,a=720-l*2,d=1120-l*2,p=o.createLinearGradient(r,c,r,c+d);p.addColorStop(0,"#f2e5c6"),p.addColorStop(.5,"#e8d7b0"),p.addColorStop(1,"#dac395"),o.fillStyle=p,o.fillRect(r,c,a,d),o.strokeStyle="#3d2815",o.lineWidth=4,o.strokeRect(r+12,c+12,a-24,d-24),o.strokeStyle="#8f6927",o.lineWidth=1.5,o.strokeRect(r+20,c+20,a-40,d-40),o.fillStyle="#1b120b",o.fillRect(r+28,c+32,a-56,118),o.strokeStyle="#d4ad36",o.lineWidth=2,o.strokeRect(r+33,c+37,a-66,108),o.fillStyle="#e7c152",o.font='bold 46px "Songti SC", "STSong", Georgia, serif',o.textAlign="center",o.fillText("黑   店",720/2,c+94),o.fillStyle="#d5c19a",o.font='600 18px "PingFang SC", "Microsoft YaHei", sans-serif',o.fillText(`THE BLACK SHOP · 第 ${e.season} 季结业密账成绩单`,720/2,c+128),o.save(),o.translate(602,c+218),o.rotate(-.18),o.beginPath(),o.arc(0,0,52,0,Math.PI*2),o.fillStyle="rgba(156, 36, 27, 0.14)",o.fill(),o.strokeStyle="#9c241b",o.lineWidth=4,o.stroke(),o.beginPath(),o.arc(0,0,44,0,Math.PI*2),o.lineWidth=1.5,o.stroke(),o.fillStyle="#9c241b",o.font='900 44px "Songti SC", Georgia, serif',o.textAlign="center",o.textBaseline="middle",o.fillText(e.card.grade,0,2),o.restore(),o.textBaseline="alphabetic",o.textAlign="left",o.fillStyle="#7d5312",o.font='700 18px "PingFang SC", "Microsoft YaHei", sans-serif',o.fillText(`结局达成：${e.endingName}（${e.styleName}）`,r+44,c+194),o.fillStyle="#24160b",o.font='900 34px "Songti SC", "STSong", serif',o.fillText(`「${e.card.proprietorTitle}」`,r+36,c+244);const f=c+272;o.fillStyle="rgba(92, 62, 28, 0.11)",o.fillRect(r+42,f,a-84,86),o.fillStyle="#9c241b",o.fillRect(r+42,f,6,86),o.fillStyle="#332011",o.font='italic 600 20px "PingFang SC", "Microsoft YaHei", sans-serif',Gl(o,`“${e.card.roastLine}”`,a-116).slice(0,2).forEach((S,L)=>{o.fillText(S,r+62,f+35+L*30)});const h=f+112,b=(a-104)/2,v=98;[{label:"送客进塔 / 坑死人数",val:`${e.card.sent} 送 / ${e.card.killed} 死`,sub:`阵亡回收率 ${e.card.killRatePct}%`,accent:"#9c241b"},{label:"终局手头金币",val:`${Math.round(e.cash)} G`,sub:`最终风评 ${Math.round(e.rep)} · 卖假 ${e.card.fakesSold} 次`,accent:"#8c5c0c"},{label:"单笔最高宰客",val:`${e.card.maxSingleDeal} G`,sub:"黄铜天平巅峰一刀",accent:"#24160b"},{label:"地下盘口战绩",val:`+${Math.round(e.betProfitTotal)} G`,sub:`单注最高派彩 ${e.card.maxSingleBetWin}G`,accent:"#8c5c0c"},{label:"怪物图鉴收录",val:`${e.codexTotal} / 30 条`,sub:`后屋设施 ${e.upTotal} 项`,accent:"#285d35"},{label:"商会密约线索",val:`${e.cluesCount} / 4 块`,sub:`逃跑 ${e.card.fled} 人 · 生还 ${e.card.survived} 人`,accent:"#45305c"}].forEach((S,L)=>{const C=L%2,G=Math.floor(L/2),y=r+42+C*(b+20),_=h+G*(v+16);o.fillStyle="rgba(255, 250, 236, 0.65)",o.fillRect(y,_,b,v),o.strokeStyle="rgba(94, 65, 32, 0.38)",o.lineWidth=1.5,o.strokeRect(y,_,b,v),o.fillStyle="#6b4f31",o.font='600 16px "PingFang SC", "Microsoft YaHei", sans-serif',o.fillText(S.label,y+16,_+28),o.fillStyle=S.accent,o.font='900 28px "Songti SC", Georgia, serif',o.fillText(S.val,y+16,_+63),o.fillStyle="#745b3e",o.font='500 14px "PingFang SC", "Microsoft YaHei", sans-serif',o.fillText(S.sub,y+16,_+86)});const m=h+3*(v+16)+10;if(o.fillStyle="#26180f",o.fillRect(r+42,m,a-84,118),o.strokeStyle="#b58d33",o.lineWidth=2,o.strokeRect(r+46,m+4,a-92,110),o.fillStyle="#e7c152",o.font='700 18px "Songti SC", serif',o.fillText("☠ 本季头号索命凶器",r+64,m+36),e.card.mostLethalWeapon){const S=e.card.mostLethalWeapon;o.fillStyle="#fff1d4",o.font='900 26px "Songti SC", serif',o.fillText(`【${S.name}】 · 共克死 ${S.kills} 任主人`,r+64,m+72),o.fillStyle="#cbb792",o.font='500 16px "PingFang SC", "Microsoft YaHei", sans-serif',o.fillText(`亡魂名录：${S.victims.join("、")||"无名氏"}`,r+64,m+100)}else o.fillStyle="#d4c3a4",o.font='600 20px "PingFang SC", "Microsoft YaHei", sans-serif',o.fillText("本季尚未养出沾血精良凶器 —— 掌柜手下留情了！",r+64,m+76);const k=c+d-52;return o.strokeStyle="rgba(74, 48, 22, 0.35)",o.lineWidth=1.5,o.beginPath(),o.moveTo(r+42,k-30),o.lineTo(r+a-42,k-30),o.stroke(),o.fillStyle="#5c4124",o.font='600 17px "PingFang SC", "Microsoft YaHei", sans-serif',o.textAlign="left",o.fillText("「一间开在锁妖塔脚下的正经装备铺 · 概不退换」",r+44,k),o.fillStyle="#9c241b",o.fillRect(578,k-22,92,30),o.fillStyle="#fff3dd",o.font='800 16px "Songti SC", serif',o.textAlign="center",o.fillText("童叟无欺",624,k-1),i.toDataURL("image/png")}class Dl{constructor(t){A(this,"root");A(this,"meta");A(this,"state");A(this,"savedRunExists",!1);A(this,"morningStock",[]);A(this,"morningSelected",new Set);A(this,"servingIdx",null);A(this,"serveTab","goods");A(this,"pickedUid",null);A(this,"previewFakeLv",null);A(this,"pickedIntel",null);A(this,"fakeIntelToggle",!1);A(this,"sliderPrice",0);A(this,"intelTierIdx",1);A(this,"lastTickPrice",-1);A(this,"d1DraggedSlider",!1);A(this,"gmTapCount",0);A(this,"gmTapTimer",0);A(this,"stageSpecialBubble",null);A(this,"lastShownRep",50);A(this,"expedOut",null);A(this,"shareCardDataUrl",null);A(this,"expedCust",null);A(this,"expedStepShown",0);A(this,"expedTimer",null);A(this,"expedSpeed",M.defaultExpedSpeed);A(this,"settingsExpandGm",!1);A(this,"rentChoice","pay");A(this,"overlay",null);A(this,"lastRenderedOverlay",null);A(this,"overlayOrigin",{x:70,y:4});A(this,"overlayClosing",!1);A(this,"dayBookAnimPending",!1);A(this,"codexTab","weapon");A(this,"upgradeTab","all");A(this,"desktopRightTab","monster");A(this,"lightboxEl",null);A(this,"lightboxKeyHandler",null);A(this,"guestCardTargetIdx",null);A(this,"salvageCtx",null);A(this,"caughtInfo",null);A(this,"pendingBuyback",null);A(this,"epiphanyContent",null);A(this,"toastMsg","");A(this,"toastTimer",null);A(this,"skipTutorDraft",!1);A(this,"selectedStyle","classic");A(this,"selectedContracts",new Set);A(this,"betOptIdx",0);A(this,"betStake",30);A(this,"gollumDayLogs",[]);A(this,"prologueStep",0);A(this,"nudgeBook",!1);A(this,"nudgeLog",!1);this.root=t,this.meta=el();const s=go();this.savedRunExists=!!(s&&s.phase!=="boot"&&s.phase!=="end"),this.state=Ce(this.meta,!1),this.render()}withPreviewFake(t,s){if(t===null||this.previewFakeLv===null)return s();const i=this.state.inv[t];if(!i||i.fake===this.previewFakeLv)return s();const o=i.fake;i.fake=this.previewFakeLv;try{return s()}finally{i.fake=o}}flashRepDelta(t){const s=this.root.querySelector(".phone"),i=this.root.querySelector(".tb-rep");if(!s||!i)return;i.classList.remove("rep-pop-up","rep-pop-down"),i.offsetWidth,i.classList.add(t>0?"rep-pop-up":"rep-pop-down");const o=s.getBoundingClientRect(),n=i.getBoundingClientRect(),l=document.createElement("div");l.className=`rep-float ${t>0?"up":"down"}`,l.textContent=`风评 ${t>0?"+":"−"}${Math.abs(t)}`,l.style.left=`${Math.round(n.left-o.left+n.width/2)}px`,l.style.top=`${Math.round(n.bottom-o.top+4)}px`,s.appendChild(l),window.setTimeout(()=>l.remove(),1450)}showStampFlash(t="概不退换"){const s=this.root.querySelector(".phone");if(!s)return;const i=s.querySelector(".stamp-flash");i&&i.remove();const o=document.createElement("div");o.className="stamp-flash",o.innerHTML=`<div class="stamp-seal-inner">${w(t)}</div>`,s.appendChild(o),window.setTimeout(()=>o.remove(),760)}captureOrigin(t){const s=this.root.querySelector(".phone");if(!s||!t){this.overlayOrigin={x:72,y:5};return}const i=s.getBoundingClientRect(),o=t.getBoundingClientRect(),n=se(Math.round((o.left+o.width/2-i.left)/Math.max(1,i.width)*100),8,92),l=se(Math.round((o.top+o.height/2-i.top)/Math.max(1,i.height)*100),3,92);this.overlayOrigin={x:n,y:l}}closeOverlayAnimated(t){if(!this.overlay||this.overlayClosing){t==null||t();return}const s=this.root.querySelector(".overlay");if(!s){this.overlay=null,this.render(),t==null||t();return}this.overlayClosing=!0,M.page(),s.classList.add("closing"),window.setTimeout(()=>{this.overlayClosing=!1,this.overlay=null,this.render(),t==null||t()},230)}showToast(t){var o;this.toastMsg=t;const s=this.root.querySelector(".toast");s&&s.remove();const i=document.createElement("div");i.className="toast",i.textContent=t,(o=this.root.querySelector(".phone"))==null||o.appendChild(i),this.toastTimer&&window.clearTimeout(this.toastTimer),this.toastTimer=window.setTimeout(()=>{i.remove(),this.toastMsg=""},2e3)}triggerClimaxFX(t,s,i){const o=this.root.querySelector(".phone");if(!o)return;o.querySelectorAll(".climax-fx-layer").forEach(c=>c.remove()),t==="jackpot"?M.jackpot():t==="blood"?M.bloodAwaken():t==="busted"?M.busted():M.champFanfare(),o.classList.remove("shake-hit","shake-heavy"),o.offsetWidth,o.classList.add(t==="busted"||t==="blood"?"shake-heavy":"shake-hit"),window.setTimeout(()=>o.classList.remove("shake-hit","shake-heavy"),520);const n=t==="jackpot"?["🪙","✦","🪙","★","🪙"]:t==="blood"?["🩸","☠","✦","🩸","⚔"]:t==="busted"?["⚠","⚖","✕","⚠","⚖"]:["👑","✦","🏆","★","👑"],l=Array.from({length:14},(c,a)=>{const d=a/14*Math.PI*2+a%3*.14,p=70+a%4*32,f=Math.round(Math.cos(d)*p),u=Math.round(Math.sin(d)*p),h=(a%2===0?1:-1)*(40+a*18);return`<span class="climax-part" style="--dx:${f}px;--dy:${u}px;--rot:${h}deg">${n[a%n.length]}</span>`}).join(""),r=document.createElement("div");r.className=`climax-fx-layer ${t}`,r.innerHTML=`
      <div class="climax-burst">${l}</div>
      <div class="climax-stamp">
        <div class="climax-stamp-title">${w(s)}</div>
        <div class="climax-stamp-sub">${w(i)}</div>
      </div>
    `,o.appendChild(r),window.setTimeout(()=>r.remove(),1850)}fireExpedFinaleClimax(t){var s;t.champWin?this.triggerClimaxFX("champ","冠军斩穿十层！","深渊已破 · 掌柜名震全城"):t.weaponAwakened?this.triggerClimaxFX("blood",t.weaponAwakened.stage===2?"传世凶器觉醒！":"兵刃饮血觉醒！",`【${t.weaponAwakened.name}】已克死 ${t.weaponAwakened.kills} 任主人`):(s=t.betResult)!=null&&s.won&&t.betResult.payout>=150?this.triggerClimaxFX("jackpot",`盘口大胜 +${t.betResult.payout}G！`,"暗窗筹码哗啦啦倒进腰包"):t.alive?M.page():M.coin()}persist(){this.state.phase!=="boot"&&this.state.phase!=="end"&&tl(this.state)}currentCustomer(){return this.servingIdx!==null?this.state.customers[this.servingIdx]??null:null}getTutStep(){var s,i,o,n,l,r,c;const t=this.state;if(t.skipTutor||t.phase==="boot"||t.phase==="prologue"||t.phase==="end")return null;if(t.day===1){if(t.phase==="morning")return this.morningSelected.has("w3")?"d1_open_shop":"d1_pick_sword";if(t.phase==="counter"&&this.servingIdx===null&&!((s=t.customers[0])!=null&&s.done))return"d1_pick_cust";if(t.phase==="counter"&&this.servingIdx===0&&!((i=t.customers[0])!=null&&i.done))return t.customers[0].bought.length?"d1_send":this.pickedUid===null?"d1_pick_item":this.d1DraggedSlider?"d1_deal":"d1_slide";if(t.phase==="counter"&&this.servingIdx===null&&t.customers.length>0&&t.customers.every(a=>a.done)&&!t.tutDone.d1CodexGuided)return this.overlay!=="codex"?"d1_open_codex":t.tutDone.d1CodexMonster?t.tutDone.d1CodexPeople?"d1_codex_close":"d1_codex_people":"d1_codex_monster"}if(t.day===2){if(t.phase==="morning"&&this.morningStock.some(a=>a.id==="w6"))return this.morningSelected.has("w6")?"d2_open_shop":"d2_pick_hammer";if(t.phase==="counter"&&this.servingIdx===null&&!((o=t.customers[0])!=null&&o.done))return"d2_pick_cust";if(t.phase==="counter"&&this.servingIdx===0&&this.serveTab==="goods"&&!((n=t.customers[0])!=null&&n.intel)&&!((l=t.customers[0])!=null&&l.done))return"d2_tab_intel"}if(t.day===3){if(t.phase==="counter"&&this.servingIdx===null&&!((r=t.customers[0])!=null&&r.done))return"d3_pick_cust";if(t.phase==="counter"&&this.servingIdx===0&&this.pickedUid!==null&&(this.previewFakeLv??0)===0&&!((c=t.customers[0])!=null&&c.bought.length))return"d3_pick_fake"}if(t.day===4){if(!W(t,"B0")&&t.cash>=160&&(t.phase==="morning"||t.phase==="counter"))return this.overlay==="upgrade"?"d4_buy_b0":"d4_open_up";if(W(t,"B0")&&t.phase==="counter"&&this.servingIdx!==null){const a=this.currentCustomer();if(a&&dt(a)&&!t.activeBet&&!t.tutDone.d4BetGuided)return"d4_pick_bet"}}return null}getGuideHint(){var i;const t=this.state;if(t.phase==="boot"||t.phase==="prologue"||t.phase==="end")return null;const s=this.getTutStep();return s==="d1_pick_sword"?"教学 1/6：先点高亮的【铁剑】加入必进清单。":s==="d1_open_shop"?"教学 2/6：【铁剑】已锁定！可自由再多挑 1 件进货，或直接点底部【买下并开门迎客】！":s==="d1_pick_cust"?"教学 3/6：点击高亮的第一位【贪婪剑士】招待他。":s==="d1_pick_item"?"教学 4/6：点击货架高亮的【铁剑】，展开黄铜天平议价台。":s==="d1_slide"?"教学 5/6：左右拖动高亮的【黄铜天平滑块】，盯着上方客人表情试探他能接受的最高价！":s==="d1_deal"?"教学 5/6：看到客人脸色随报价变化了吧？选好价格点高亮的【盖章成交】！":s==="d1_send"?"教学 6/6：点底部高亮的【送客进塔 ›】，看他进塔后会发生什么！":s==="d1_open_codex"?"打烊前最后一课：点顶栏高亮的【册】翻开图鉴！货品底价、怪物弱点与客人脾气全在里面！":s==="d1_codex_monster"?"图鉴导览 1/3：【货品】记着所有装备攻防与底价；现在点高亮的【怪物】页签看看！":s==="d1_codex_people"?"图鉴导览 2/3：【怪物】记着弱点抗性与必杀机制；现在点高亮的【客谱】页签！":s==="d1_codex_close"?"图鉴导览 3/3：【客谱】记着各职业与性格脾气！看明白就点【合上图鉴】去打烊吧！":s==="d2_pick_hammer"?"第 2 天教学：先点高亮的【战锤】（钝器克石像鬼）加入进货单。":s==="d2_open_shop"?"【战锤】已锁定！可自由再选其他货品，或点底部【买下并开门迎客】体验卖情报！":s==="d2_pick_cust"?"点击第一位【谨慎游侠】，体验卖怪物情报。":s==="d2_tab_intel"?"点击高亮的【卖情报】页签 —— 消息零成本，真假由你定！":s==="d3_pick_cust"?"第 3 天教学：点击第一位【贪婪法师】（不验货），体验贴假标暴利！":s==="d3_pick_fake"?"点击高亮的【做旧】贴假标 —— 看账面飙升后直接盖章成交！":s==="d4_open_up"?"第 4 天赌坊教学：先点顶栏高亮的【屋】进后屋建赌坊，今天每位客都能押注！":s==="d4_buy_b0"?"点击高亮的【后门暗窗 160G】动工，立刻开启地下生死盘口！":s==="d4_pick_bet"?"暗窗已开！点底部高亮的【押一注】，顺手赌他死在哪层再送进塔！":!t.skipTutor&&t.day===1&&t.phase==="counter"&&this.servingIdx===null&&((i=t.customers[0])!=null&&i.done)?t.customers.every(n=>n.done)&&t.tutDone.d1CodexGuided?"三大核心图鉴都摸熟啦！现在点底部【打烊结算】进入第 2 天！":ne(t).some(n=>n.origin==="recovered")&&t.customers.some(n=>!n.done)?"看见那把【沾灰回收】的铁剑了吗？再卖给下一位客人，一把剑赚两份钱！":"头一单开张漂亮！可继续接待剩余客人，送走后一起看看图鉴再打烊。":!t.skipTutor&&t.day===5&&!t.tutDone.gollumOpened&&t.phase==="counter"&&this.servingIdx===null?"第 5 天解锁【咕噜窝】！点下方去给灰爪与金牙派工、买件顺手装备吧。":!t.skipTutor&&t.day===6&&t.dailyEncounter&&!t.dailyEncounter.resolved&&t.phase==="counter"&&this.servingIdx===null?"第 6 天起：塔下奇遇微剧场开张！精良(蓝)以上武器克死主人还会觉醒【凶器】！":null}render(){var k,S,L,C,G;const t=this.state,s=t.phase==="boot"||t.phase==="prologue",i=this.getGuideHint(),o=this.getTutStep(),n=t.day>=2||t.skipTutor,l=!!((k=t.underworld)!=null&&k.unlocked),r=(((S=t.underworld)==null?void 0:S.orders)??[]).filter(y=>!y.resolved).length,c=!!((L=t.salon)!=null&&L.unlocked),a=(((C=t.salon)==null?void 0:C.invites)??0)+(((G=t.salon)==null?void 0:G.blackmail)??0),d=o==="d1_open_codex",p=s?"":`
        <header class="topbar">
          <div class="tb-l ${d?"tut-dim":""}">
            <span class="tb-day" id="tbDayBtn" title="连续点击 5 次快捷展开开发者工具">第<b>${t.day}</b>天</span>
            <div class="tb-stats">
              <span class="tb-gold">${Math.round(t.cash)}G</span>
              <span class="tb-rep" data-open-overlay="rep" style="color:${t.rep<20?"var(--red)":t.rep<30?"var(--gold)":"var(--ink)"}">誉<b>${Math.round(t.rep)}</b></span>
            </div>
          </div>
          <div class="tb-actions">
            ${c?`<button class="tb-btn tb-charm-vera ${a>0?"pulse":""} ${d?"tut-dim":""}" data-open-overlay="salon" title="绯红沙龙 · 头牌薇拉暗阁">
                     <span style="font-size:12px;line-height:1">🏮</span><span>阁</span>${a>0?`<em class="tb-cnt vera-cnt">${a}</em>`:""}
                   </button>`:""}
            ${l?`<button class="tb-btn tb-charm-uw ${r>0?"pulse":""} ${d?"tut-dim":""}" data-open-overlay="underworld" title="鬼舌 · 塔底怪物暗市">
                     <span style="font-size:13px;line-height:1">👁</span><span>鬼</span>${r>0?`<em class="tb-cnt uw-cnt">${r}</em>`:""}
                   </button>`:""}
            ${n?`<button class="tb-btn tb-charm-up ${o==="d4_open_up"?"tut-spotlight pulse":d?"tut-dim":""}" data-open-overlay="upgrade" title="后屋动工（随时可建）">
                     ${$t("upgrade")}<span>屋</span>
                   </button>`:""}
            <button class="tb-btn tb-charm-ledger ${this.nudgeLog?"nudge-glow":""} ${d?"tut-dim":""}" data-open-overlay="journal" title="经营账本">
              ${$t("ledger")}<span>账</span><em class="tb-cnt">${t.journal.filter(y=>y.d===t.day).length}</em>
            </button>
            <button class="tb-btn tb-charm-codex ${d?"tut-spotlight pulse":this.nudgeBook?"nudge-glow":""}" data-open-overlay="codex" title="黑店图鉴">
              ${$t("codex")}<span>册</span><em class="tb-cnt">${Ge(t)}</em>
            </button>
            <button class="tb-btn tb-charm-rules ${d?"tut-dim":""}" data-open-overlay="rules" title="掌柜店规">${$t("rules")}</button>
            <button class="tb-btn tb-charm-sound ${M.muted?"muted":""} ${d?"tut-dim":""}" data-open-overlay="settings" title="游戏设置与音量调节">${$t(M.muted?"muted":"sound")}</button>
          </div>
        </header>
        <div class="season-bar ${d?"tut-dim":""}">
          <span>赛季</span>
          <div class="sb-cells">
            ${eo.map((y,_)=>{const D=t.day>y,q=!D&&(_===0||t.day>eo[_-1]);return`<div class="sb-cell ${D?"done":""} ${q?"cur":""} ${_===5?"final":""}"></div>`}).join("")}
          </div>
          <span>${t.day} / 30</span>
          ${(()=>{const y=kt(t.day);return y==="gold_rush"?'<span class="badge q5" style="margin-left:3px">🔥淘金景气</span>':y==="crackdown"?'<span class="badge fake" style="margin-left:3px">⚖严打紧缩</span>':y==="reckoning"?'<span class="badge blood1" style="margin-left:3px">🩸清算狂热</span>':""})()}
        </div>
        ${i?`<div class="guide-strip">
                 <span class="guide-tag">${o?"步骤指引":"掌柜便签"}</span>
                 <span id="guideHintText" style="flex:1;min-width:0">${i}</span>
                 ${t.skipTutor?"":'<button class="guide-skip" data-action="skipAllTutor">跳过</button>'}
               </div>`:""}
      `,f=t.phase==="counter"||t.phase==="morning"||t.phase==="exped";let u="";t.phase==="boot"?u=this.renderBoot():t.phase==="prologue"?u=this.renderPrologue():t.phase==="morning"?u=this.renderMorning():t.phase==="counter"&&this.servingIdx!==null?u=this.renderServe():t.phase==="counter"?u=this.renderCounter():t.phase==="exped"?u=this.renderExped():t.phase==="dayEnd"?u=this.renderDayEnd():t.phase==="rent"?u=this.renderRent():t.phase==="end"&&(u=this.renderEnding());const h=this.renderOverlay(),b=!!h&&this.overlay!==this.lastRenderedOverlay;this.lastRenderedOverlay=h?this.overlay:null;const v=Ll(t,this.meta),g=Cl(t,this.desktopRightTab);this.root.innerHTML=`
      <div class="stage ${s?"is-boot":""}">
        ${v}
        <div class="phone" style="--bg-wood-url:url('${F.bgWoodDesk}');--bg-parchment-url:url('${F.bgParchment}')">
          ${p}
          ${f?`<div class="pov-layout" id="mainScreen">${u}</div>`:`<main class="screen ${t.phase==="boot"?"boot-screen":""}" id="mainScreen">${u}</main>`}
          ${h?`<div class="overlay ${b?"is-entering":""}" style="--origin-x:${this.overlayOrigin.x}%;--origin-y:${this.overlayOrigin.y}%">${h}</div>`:""}
        </div>
        ${g}
      </div>
    `,this.dayBookAnimPending=!1,this.overlay==="salon"||this.overlay==="veraComic"||this.overlay==="trueVeraInvite"?M.setMood("salon"):this.overlay==="underworld"||this.overlay==="thirdGollumComic"?M.setMood("underworld"):t.phase==="end"?M.setMood(t.ending==="crimson_sovereign"?"salon":"ending"):t.phase==="rent"||t.phase==="exped"||this.overlay==="pressure"?M.setMood("tense"):M.setMood("shop"),this.bindEvents();const m=Math.round(t.rep);if(!s&&m!==this.lastShownRep){const y=m-this.lastShownRep;this.lastShownRep=m,Math.abs(y)>0&&Math.abs(y)<=30&&this.flashRepDelta(y)}else s&&(this.lastShownRep=m)}renderPrologue(){const t=[{tag:"序 幕 · 一",img:F.prologueTower,title:"锁妖塔现世，满城尽是发财梦",body:"荒原尽头一夜之间矗起一座直插云霄的锁妖高塔。商会把怪物悬赏令贴满了十字路口的公告牌——斩一层妖物赏金管饱半年，杀穿顶层更是封爵发财。<br><br>消息一出，四面八方的赏金猎人、落魄剑士、游侠与学徒扛着生锈铁片蜂拥而至，人人都觉着自己就是下一个屠龙大侠。",btn:"继续 ›"},{tag:"序 幕 · 二",img:F.prologueGollums,title:"淘金热里，最稳的生意是卖铲子",body:"你没那进塔送命的莽劲，倒是在塔门正对面盘下了这间歪脖子装备铺——趁着这波赏金大潮，高低得先发一笔横财。<br><br>铺子里还养着两只你从后巷捡回来的<b>小咕噜</b>。平时它们乖乖帮你擦头盔、扫灰尘、咬金币验成色——就是有个怪癖：<b>天一擦黑就爱钻进塔底乱翻，别人落下的破烂总被它们悄悄拖回后门。</b>",btn:"继续 ›"},{tag:"序 幕 · 三",img:F.shopStage,title:"离收租还有五天，开门大吉！",body:'窗外已排起长队，每个人的钱袋都叮当作响。商会收租官五天后就会敲门，能不能在这黄金时代赚个盆满钵满，全看今天头一单。<br><br>你点亮柜台油灯，擦净黄铜天平，挂起木招牌清了清嗓子：<br><b class="gold">「欢迎各位大侠！货真价实、童叟无欺——顺带一提，出门概不退换。」</b>',btn:"点灯 · 开张大吉"}],s=t[this.prologueStep]??t[0];return`
      <div class="prologue-wrap">
        <div class="parchment-panel">
          <div class="rb-top" style="margin-bottom:8px">
            <span class="wax-badge">${s.tag}</span>
            <button class="btn btn-ink-ghost btn-sm" style="width:auto;padding:4px 10px;font-size:11px" data-action="skipPrologue">跳过序幕</button>
          </div>
          <div class="woodcut-frame zoomable-art" data-zoom-img="${s.img}" data-zoom-title="${w(s.tag+" · "+s.title)}" data-zoom-cap="${w(s.title)}">
            <img class="prologue-art" src="${s.img}" alt="${s.title}" />
          </div>
          <div class="pg-title ink-title" style="text-align:left;letter-spacing:1.5px;font-size:18px;margin:10px 0 8px">${s.title}</div>
          <div class="prologue-copy">${s.body}</div>
        </div>
        <button class="btn btn-stamp" data-action="nextPrologue">${s.btn}</button>
      </div>
    `}renderBoot(){const t=je.find(o=>o.id===this.selectedStyle)??je[0],s=je.map((o,n)=>{var c;const l=!!((c=this.meta.unlockedStyles)!=null&&c[o.id]),r=this.selectedStyle===o.id;return`
        <div class="style-card ${r?"on":""} ${l?"":"locked"} tilt-${n%4}" data-pick-style="${o.id}">
          <span class="style-pin"></span>
          ${fn(o.id)}
          <div class="style-card-body">
            <div class="style-card-name">${o.name}${l?"":' <span class="style-lock-ic">🔒</span>'}</div>
            <div class="style-card-sub">${l?o.tag:o.unlockHint}</div>
          </div>
          ${r?'<span class="style-stamp">定</span>':""}
        </div>`}).join(""),i=jo.map((o,n)=>{const l=this.selectedContracts.has(o.id);return`
        <div class="contract-slip ${l?"on":""} ct-${n}" data-toggle-contract="${o.id}">
          <div class="ct-head"><b>${o.name}</b><span class="ct-pct">+${o.bonusPct}%</span></div>
          <div class="ct-desc">${o.desc}</div>
          ${l?'<span class="ct-seal">契</span>':""}
        </div>`}).join("");return`
      <div class="boot-wrap">
        <div class="boot-backdrop" style="background-image:url('${F.prologueTower}')"></div>
        <div class="boot-inner">
          <div class="game-logo-hang">
            ${mn()}
          </div>
          <p class="boot-quote">「货真价实，童叟无欺 —— 出门概不退换。」</p>
          ${this.savedRunExists?`<button class="btn btn-stamp" style="margin-bottom:8px" data-action="continueRun">继续上次营业</button>
                 <button class="btn btn-gold-outline" data-action="startNew">重新开一季</button>`:'<button class="btn btn-stamp" data-action="startNew">推 门 营 业</button>'}
          <div class="btn-row" style="width:100%">
            <button class="btn btn-wood btn-sm" data-open-overlay="legacy">祖传账房（${this.meta.legacyPoints} 点）</button>
            <button class="btn btn-wood btn-sm" data-open-overlay="rules">掌柜店规</button>
            <button class="btn btn-wood btn-sm" style="flex:0.6" data-open-overlay="settings" title="音量调节与游戏设置">⚙ 设置</button>
          </div>
          ${this.meta.trueVeraInviteUnlocked?'<button class="btn btn-vera-main btn-sm" style="width:100%;margin-top:6px" data-open-overlay="trueVeraInvite">💌 珍藏孤品 · 拆阅《真 · 绯红邀请函》</button>':""}
          <div class="boot-board">
            <div class="boot-board-ribbon"><span>择 一 路 掌 柜 门 道</span></div>
            <div class="style-deck">${s}</div>
            <div class="style-brief">
              <b>✦ ${t.name}：</b>${w(t.pros)}
              ${t.cons!=="无额外初始特权。"?`<span class="red">（${w(t.cons)}）</span>`:""}
            </div>
            ${this.meta.totalSeasons>=1||this.skipTutorDraft?`<div class="boot-board-ribbon" style="margin-top:10px"><span>黑 市 血 契 · 叠 加 传 承</span></div>
                   <div class="contract-deck">${i}</div>`:""}
          </div>
          ${this.meta.seasonNum>=2||this.meta.totalSeasons>=1?`<div class="boot-opts" style="opacity:0.9;cursor:default">
                   ✦ 第 ${this.meta.seasonNum} 周目 · 已自动去除全部新手引导，开局即完整黑店进程
                 </div>`:`<label class="boot-opts">
                   <input type="checkbox" id="chkSkipTutor" ${this.skipTutorDraft?"checked":""} />
                   跳过新手教学（老掌柜模式：跳过开场与前 4 日引导，直接开放血契）
                 </label>`}
          <div class="boot-foot">第 ${this.meta.seasonNum} 季 · 结局 ${Object.keys(this.meta.endings).length}/9 · 密约 ${Object.keys(this.meta.secretClues??{}).length}/4 · v4.6</div>
        </div>
      </div>
    `}renderMorning(){const t=this.state,s=As(t);let i=0;for(const _ of this.morningSelected){const D=E[_];D&&(i+=Ts(t,D))}const o=gi(t.day),n=o?`<div class="event-banner act-banner">
           <div class="event-title">🗼 锁妖塔第 ${o.floor} 层封印松动 · 【${o.name}】现身！</div>
           <div>${o.floor===10?"深渊潮涌！塔顶 10 层【深渊之心】全面开启，全城最强冒险者与终局冠军将在此决战！":`高塔雾气又散开一层，第 ${o.floor} 层已可深入探索；清晨货郎已同步运来一批更高阶的新货！`}</div>
         </div>`:"",l=t.actBanner?`<div class="event-banner act-banner">
           <div class="event-title">🔥 ${w(t.actBanner.title)}</div>
           <div>${w(t.actBanner.desc)}</div>
         </div>`:"",r=t.betAuditPending?`<div class="event-banner" style="border-color:var(--red)">
           <div class="event-title">⚠ 地下庄家登门查假赛！</div>
           <div>盘口怀疑度已爆表！庄家带人敲开后门暗窗，不平息风波无法继续押注。</div>
           <div class="btn-row">
             <button class="btn btn-stamp btn-sm" data-bet-audit="bribe">塞 ${t.gollum.gear.g_smoke?90:180}G 封口继续开盘</button>
             <button class="btn btn-ghost btn-sm" data-bet-audit="pause">关暗窗避风头 2 天</button>
           </div>
         </div>`:"",c=t.gollum.scoutNote?`<div class="scout-strip">🐾 ${w(t.gollum.scoutNote)}</div>`:"",a=t.morningEvent,d=a?`<div class="event-banner ${a.kind==="stomachache"?"warn-banner":""}">
           <div class="event-title">货郎今日异动 · ${w(a.title)}</div>
           <div>${w(a.desc)}</div>
           ${a.kind==="mystery_sack"&&!a.sackBought?`<div class="btn-row"><button class="btn btn-stamp btn-sm" data-action="buyMysterySack" ${t.cash<55?"disabled":""}>掏 55G 摸盲盒麻袋！</button></div>`:""}
           ${a.kind==="price_hike"&&!a.haggleDone?'<div class="btn-row"><button class="btn btn-gold-outline btn-sm" data-action="haggleMerchant">跟货郎砍一刀（60% 打 8 折 / 40% 收走 1 件）</button></div>':""}
         </div>`:"",p=t.dayEvent,f=p?`
        <div class="event-banner">
          <div class="event-title">塔下风声 · ${w(p.title)}</div>
          <div>${p.desc}</div>
          ${p.resolved?"":`<div class="btn-row">
                   <button class="btn btn-main btn-sm" data-event-act="accept">${p.kind==="guild_inspect"?"塞 120G 封口":p.kind==="mystery_box"?"花 85G 买下铁箱":"花 70G 请诗人"}</button>
                   <button class="btn btn-ghost btn-sm" data-event-act="decline">${p.kind==="guild_inspect"?"硬扛（−6 风评）":"算了"}</button>
                 </div>`}
        </div>`:"",u=ne(t).length,h=Pt(t),b=Math.max(0,h-u),v=Math.min(s.buy,b),g=this.getTutStep(),m=g==="d1_pick_sword"?"w3":g==="d2_pick_hammer"?"w6":null,k=g==="d1_open_shop"||g==="d2_open_shop",S=g==="d4_open_up",L=this.morningStock.length===0?'<div class="card" style="text-align:center;padding:22px 12px;color:var(--mut)">货郎今天拉肚子歇业，后门空空如也。<br><span class="dim-note">盘活手头存货、贴假标或卖情报撑过今天吧！</span></div>':this.morningStock.map(_=>{var _e;const D=Ts(t,_),q=this.morningSelected.has(_.id),j=!q&&this.morningSelected.size>=v,x=!q&&i+D>t.cash,$=!t.skipTutor&&(t.day===1&&_.id==="w3"&&q||t.day===2&&_.id==="w6"&&q),B=S||m!==null&&_.id!==m,U=m===_.id&&!q,N=j||x||B,Y=(_e=t.stockConds)==null?void 0:_e[_.id],R=t.reservedStockId===_.id,X=_.kind==="item"?_.dur:Y==="flawed"?Math.max(1,_.dur-1):Y==="fine"?_.dur+1:_.dur,le=!t.skipTutor&&(t.day===1&&_.id==="w3"||t.day===2&&_.id==="w6"||t.day===3&&_.id==="w1"),ie=_.kind==="weapon"?`攻 ${_.atk} · ${_.cls.join("/")}${_.el!=="无"?` · ${_.el}`:""} · 耐久 ${X}`:_.kind==="armor"?`防 ${_.def} · 耐久 ${X}`:_.desc;return`
                <div class="item-row ${q?"on":""} ${N?"dis":""} ${U?"tut-spotlight pulse":B?"tut-dim":""}" data-pick-stock="${_.id}">
                  <div class="ic-box q${_.q}">${Be(_,0)}</div>
                  <div class="item-mid">
                    <div class="item-name">
                      <span class="badge q${_.q}">${Kt[_.q]}</span>
                      ${w(_.name)}
                      ${U?'<span class="badge rec">👆 点此选中</span>':$?'<span class="badge q5">🔒 教学必带</span>':le?`<span class="badge rec">${t.day===3?"造假用":"推荐先买"}</span>`:""}
                      ${_.blackMarket?'<span class="badge fake">黑市</span>':""}
                      ${Y==="flawed"?'<span class="badge q1">微瑕7折</span>':""}
                      ${Y==="fine"?'<span class="badge q5">顺手+1耐</span>':""}
                      ${R?'<span class="badge q3">明日留货</span>':""}
                    </div>
                    <div class="item-meta">${w(ie)}</div>
                  </div>
                  <div class="item-price" style="display:flex;flex-direction:column;align-items:flex-end;gap:3px">
                    <div>${D}G${D!==_.cost?`<span class="dim-note" style="text-decoration:line-through;margin-left:3px;font-size:10px">${_.cost}G</span>`:""}</div>
                    ${t.day>=4&&!q&&!B?`<button class="reserve-mini ${R?"on":""}" data-reserve-stock="${_.id}" title="付10G留到明天货架">${R?"已留":"留10G"}</button>`:""}
                  </div>
                </div>`}).join(""),C=this.morningSelected.size===0?u>0?"不进货，直接开门":"空架开门迎客":`买下 ${this.morningSelected.size} 件（−${i}G），开门迎客`,G=u>=h?`<div class="event-banner warn-banner">
             <div class="event-title">📦 货架已摆满（${u} / ${h} 格）</div>
             <div>建【雇个伙计】或【后门当铺】可扩货架，或先挑不需要的滞销货腾格（无风评惩罚）：</div>
             <div class="btn-row">
               <button class="btn btn-stamp btn-sm" data-open-overlay="shelfManager">📦 自选单件清仓</button>
               <button class="btn btn-gold-outline btn-sm" data-action="pawnCheapest">一键清最便宜 1 件</button>
             </div>
           </div>`:"",y=m!==null||S;return`
      <div class="dock-scroll">
        <div class="pg-title">清 晨 · 进 货</div>
        <div class="pg-sub" style="display:flex;align-items:center;justify-content:center;gap:8px;flex-wrap:wrap">
          <span>货架 <b>${u}/${h}</b> 格 · 本日最多再进 ${v} 件（档位上限 ${s.buy}）</span>
          ${u>0&&!S&&m===null?'<button class="shelf-mgr-mini" data-open-overlay="shelfManager">📦 管货/自选清仓</button>':""}
        </div>
        ${l}
        ${n}
        ${r}
        ${c}
        ${G}
        ${d}
        ${f}
        ${L}
      </div>
      <div class="sticky-foot dock-foot">
        <div class="dim-note" style="text-align:center;margin-bottom:6px">
          已选 <b>${this.morningSelected.size} / ${v}</b> · 合计 <b class="gold">${i}G</b> · 购后余 <b>${Math.round(t.cash-i)}G</b>
        </div>
        <button class="btn btn-main ${k?"tut-spotlight pulse":y?"tut-dim":""}" data-action="finishMorning" ${y?"disabled":""}>${C}</button>
      </div>
    `}renderCounter(){var q,j,x;const t=this.state,s=Ds(t),i=ns(t.rep),o=ht[i+1],n=rs(t),l=t.customers.filter($=>!$.done).length,r=!t.skipTutor&&t.day<=3&&t.customers[0]&&!t.customers[0].done,c=t.rep<30,a=Ye(t),d=Qt(t);let p="";if(t.activeStoryBeat){const $=t.activeStoryBeat;$.resolved?$.resultText&&(p=`<div class="story-done-strip">✦ <b>${w($.npcName)} · 第 ${$.act} 幕</b>：${w($.resultText)}</div>`):p=`
          <div class="story-pending-bar" data-open-overlay="storyBeat">
            ${Ns($.npcId,34)}
            <div style="flex:1;min-width:0">
              <div class="story-pending-title">✦ 塔下人物志 · ${w($.npcName)}（第 ${$.act}/4 幕）</div>
              <div class="story-pending-sub">${w($.chapterTitle)}</div>
            </div>
            <span class="story-pending-cta">开演 ›</span>
          </div>`}let f="";if(t.pressureEvent){const $=t.pressureEvent;$.resolved?$.resultText&&(f=`<div class="story-done-strip" style="border-left-color:var(--red)">⚖ <b>${w($.title)}</b>：${w($.resultText)}</div>`):f=`
          <div class="pressure-pending-bar" data-open-overlay="pressure">
            <span style="font-size:22px">${$.kind==="royal_levy"?"👑":$.kind==="tax_audit"?"⚖":"🐍"}</span>
            <div style="flex:1;min-width:0">
              <div class="pressure-pending-title">${w($.title)}</div>
              <div class="pressure-pending-sub">${w($.speaker)} 拍着天平催缴 ${$.cashAsk}G</div>
            </div>
            <span class="pressure-pending-cta">应对 ›</span>
          </div>`}const u=[];if((q=t.underworld)!=null&&q.unlocked){const $=t.underworld.orders.filter(B=>!B.resolved).length;u.push(`
        <button class="dl-pill uw ${$>0?"lit":""}" data-open-overlay="underworld">
          ${js(22)}
          <span><b>鬼舌暗市</b><em>${$>0?`${$} 密单待看`:"今日已清"}</em></span>
        </button>`)}if((j=t.salon)!=null&&j.unlocked){const $=t.salon;u.push(`
        <button class="dl-pill vera ${$.invites>0||$.blackmail>0?"lit":""}" data-open-overlay="salon">
          ${Us(22)}
          <span><b>绯红沙龙</b><em>函${$.invites}/${Te} · 料${$.blackmail}/${He}</em></span>
        </button>`)}const h=u.length?`<div class="darkline-dock">${u.join("")}</div>`:"";let b="";if(t.dailyEncounter){const $=t.dailyEncounter;$.resolved?$.resultText&&(b=`<div class="enc-done-strip">${$.polarity==="pos"?"✦":"☠"} <b>${w($.title)}</b>：${w($.resultText)}</div>`):b=`
          <div class="enc-pending-bar ${$.polarity}" data-open-overlay="encounter">
            ${ut($.cls,$.trait,30)}
            <div style="flex:1;min-width:0">
              <div class="enc-pending-title">${$.polarity==="pos"?"✦ 门前奇闻":"☠ 暗巷风波"} · ${w($.title)}</div>
              <div class="dim-note" style="font-size:10.5px">${w($.speaker)} 正在柜台边等你拍板</div>
            </div>
            <span class="enc-pending-cta">处理 ›</span>
          </div>`}let v="";if(t.dailyFlavor){const $=t.dailyFlavor,B=$.fx==="cat_coin"&&!$.claimed;v=`
        <div class="street-flavor-strip ${B?"clickable":""}" data-open-overlay="flavorDetail" title="点击查看完整市井闲闻">
          <span class="sf-ic">${$.icon}</span>
          <div class="sf-body">
            <b>${w($.title)}</b>
            <span>${w($.fxHint&&!B?$.fxHint:$.desc)}</span>
          </div>
          ${B?'<button class="sf-cta" data-action="claimFlavor">撸猫 +8G</button>':'<span class="sf-more">全文 ›</span>'}
        </div>`}const g=t.gollumAntic&&!t.gollumAntic.claimed?`<button class="gollum-antic-pill" data-action="claimAntic" title="点一下看看小咕噜在搞什么鬼">
             ${$s(t.gollumAntic.who,22)}
             <span>${w(t.gollumAntic.badge)}</span>
           </button>`:"",m=this.getTutStep(),k=m==="d4_open_up",S=m==="d1_open_codex",L=m==="d1_pick_cust"||m==="d2_pick_cust"||m==="d3_pick_cust",C=t.customers.map(($,B)=>{const U=$e(t,$),N=oe[$.trait],Y=xt(t,$),R=k||(r||L)&&B>0,X=!k&&(r||L)&&B===0;let le=X?'<span class="gold">👆 先招待 ›</span>':'<span class="gold">款待 ›</span>';return $.done&&($.result==="dead"?le=`<span class="red">死 ${$.deadFloor} 层</span>`:$.result==="refused"?le='<span class="dim-note">已婉拒</span>':$.result==="fled"?le='<span class="gold">逃回</span>':le='<span class="grn">活着回来</span>'),`
          <div class="cust-row ${$.done?"done":""} ${R?"dim tut-dim":""} ${X?"highlight tut-spotlight pulse":""}" data-open-cust="${B}">
            ${ut($.cls,$.trait,40)}
            <div class="cust-mid">
              <div class="cust-name">
                <span>${w(Y)}</span>
                <span class="dim-note" style="font-weight:400">${$.cls}</span>
                <span class="trait-pill" style="background:${N.bgHex};border:1px solid ${N.edgeHex}">${$.trait}</span>
                ${$.returning?'<span class="badge q5">穿着旧货</span>':""}
                ${$.champ?'<span class="badge fake">封存冠军</span>':""}
                ${$.vip?'<span class="badge q3">老主顾</span>':""}
                ${$.darkBuyer?'<span class="badge dark-pill">黑道金主</span>':""}
                ${$.auditorFlagged?'<span class="badge fake">⚠ 暗访便衣</span>':""}
                ${$.avengingFor?'<span class="badge fake">来报仇</span>':""}
                ${$.loanDeal?'<span class="badge q5">赊账进塔</span>':""}
                ${$.waryLead?'<span class="badge fake">带戒心</span>':""}
                ${$.veraInvited?'<span class="badge vera">💋 持绯红邀函</span>':""}
                ${$.customOrder&&!$.customOrder.fulfilled?`<span class="badge custom-order-pill">${qt(13)} 定制 ${$.customOrder.priceMul}×</span>`:""}
              </div>
              <div class="cust-meta">钱袋 <b class="gold">${$.purse-$.spent}G</b>${U&&U.streak>0?` · 连胜 ${U.streak}/5`:""}${$.customOrder&&!$.customOrder.fulfilled?` · <span class="custom-order-teaser">📜 ${w($.customOrder.tag)} (+${$.customOrder.bonusGold}G赏)</span>`:U?` · <span class="cust-imp-inline">“${w(U.impression)}”</span>`:""}</div>
            </div>
            <div style="font-size:12px;flex:0 0 auto">${le}</div>
          </div>`}).join(""),G=ne(t),y=G.length?G.map($=>{var U;const B=$.bloodStage===2?"(凶器)":$.bloodStage===1?"(沾血)":$.origin==="recovered"?"(回收)":"";return`${((U=E[$.id])==null?void 0:U.name)??"?"}${B}×${$.dur}`}).join("　"):'<span class="red">货架已空</span>';!t.skipTutor&&t.day===4&&W(t,"B0");const _=!t.skipTutor&&t.day===5&&!t.tutDone.gollumOpened,D=this.renderShopTrophyRack(!1);return`
      <div class="pov-stage stage-counter ${S?"tut-dim":""}" style="background-image:url('${F.shopStage}')">
        <div class="wall-plaque ${c?"rotten":""}" data-open-overlay="rep">
          <div class="wall-plaque-tag">${a?"☠ 黑道招牌 · 恶名特权":c?"🍅 泼了烂菜 · 风评":"柜台招牌 · 风评"}</div>
          <div class="wall-plaque-val" style="color:${s.color}">${s.name} · ${Math.round(t.rep)}${n<100?`/${n}`:""}</div>
          <div class="dim-note" style="font-size:9.5px">${a?"黑道买手+恐吓已开启":o?`再掉 ${Math.max(1,Math.ceil(t.rep-o.min))} 点降档`:"已跌到底"}</div>
        </div>
        ${D}
        <div class="stage-rent-pill">
          <div>第 ${d.day} 天收租</div>
          <b class="gold">${d.due}G</b>
        </div>
        ${g}
        <div class="stage-nameplate stage-wait-pill">
          ${l>0?`门外候着 <b class="gold">${l}</b> 位待宰客人`:"今日客人都已打发完毕"}
        </div>
      </div>

      <div class="pov-desk ${S?"tut-dim":""}">
        ${v}
        ${p}
        ${f}
        ${h}
        ${b}
        ${(x=t.darkBounty)!=null&&x.active&&!t.darkBounty.done?'<div class="scout-strip">☠ 暗花生效中：今日只要有客人死在第 2 层及以上，立刻结算 +220G！</div>':""}
        ${C}
        <div class="dim-note" style="text-align:center;margin:8px 0">架上货品：${y}</div>
        <div class="btn-row">
          <button class="btn btn-gold-outline btn-sm ${this.nudgeBook&&!S?"pulse":""} ${k||L||S?"tut-dim":""}" data-open-overlay="codex">图鉴 (${Ge(t)})</button>
          <button class="btn ${k?"btn-stamp tut-spotlight pulse":"btn-gold-outline"} btn-sm ${L||S?"tut-dim":""}" data-open-overlay="upgrade">${k?"👆 先建后门暗窗":`后屋 (${pt(t)}/${ot.length})`}</button>
          ${lt(t)?`<button class="btn btn-gold-outline btn-sm ${_?"pulse":""} ${k||L||S?"tut-dim":""}" data-open-overlay="gollum">咕噜窝</button>`:""}
        </div>
        <button class="btn ${l===0?"btn-main":"btn-ghost"} ${k||L||S?"tut-dim":""}" style="margin-top:8px" data-action="askCloseDay" ${S?"disabled":""}>
          ${l>0?`打烊结算（尚余 ${l} 位）`:"打 烊 结 算"}
        </button>
      </div>
    `}renderShopTrophyRack(t){const s=this.state,i=ds(this.meta),o=ne(s).some(r=>(r.bloodStage??0)>=2);if(s.enshrined.length===0&&!o&&!W(s,"D3"))return"";const n=s.enshrined.slice(0,i).map(r=>{const c=E[r.id];return`<div class="tw-slot lit" title="${w(r.name)}（克死 ${r.kills} 人）">
          ${c?Be(c,0):""}
          <em>☠${r.kills}</em>
        </div>`}).join(""),l=o&&s.enshrined.length<i?'<div class="tw-slot ready pulse" title="点击把架上4杀传世凶器挂上墙！"><b>+挂墙</b></div>':s.enshrined.length===0?'<div class="tw-slot empty"><span>展壁</span></div>':"";return`
      <div class="trophy-wall-rack ${t?"on-serve":"on-counter"}" data-open-overlay="trophyWall" title="镇店凶器展壁：点击查看实时光环与亡魂履历">
        ${n}${l}
      </div>`}renderServe(){const t=this.state,s=this.currentCustomer();if(!s)return"";const i=$e(t,s),o=oe[s.trait],n=s.purse-s.spent,l=[...s.bought];this.serveTab==="goods"&&this.pickedUid!==null&&(s.bought=[...l,this.pickedUid]);const{A:r,D:c,BA:a,BD:d}=this.withPreviewFake(this.pickedUid,()=>({A:Ss(t,s),D:Ks(t,s),BA:zt(t,s),BD:Ct(t,s)}));s.bought=l;const p=wt(t.day,r,c),f=wt(t.day,a,d),u=this.pickedUid!==null?this.previewFakeLv??re(t,this.pickedUid):0,h=l.some(R=>re(t,R)>0)||u>0,b=En[s.trait]??[],v=Pn[s.trait]??[];let g=b.length>0&&(t.day+s.oid)%2===0?b[(t.day+s.oid)%b.length]:`「${i?i.impression:o.temperLine}」`;if(t.enshrined.length>0&&v.length>0&&(t.day+s.oid)%2===1){const R=t.enshrined[(t.day+s.oid)%t.enshrined.length];g=v[(t.day+s.oid)%v.length].replace(/\{weapon\}/g,R.name)}s.customOrder&&!s.customOrder.fulfilled&&(g=s.customOrder.quote);let m="nod",k=this.stageSpecialBubble??g;if(this.serveTab==="goods"&&this.pickedUid!==null){const R=this.withPreviewFake(this.pickedUid,()=>Se(t,s,this.pickedUid));if(R){const X=se(this.sliderPrice||R.basePrice,R.minPrice,R.maxPrice),le=Nt(R,X);m=le.mood,k=le.line}}else!this.stageSpecialBubble&&s.bought.length>0&&(m="happy",k="「家伙挑得不错！还卖不卖别的，还是送我进塔？」");const S=Eo(t,s,this.serveTab==="goods"?this.pickedUid:null),L={weapon:"兵",armor:"甲",item:"符",any:"随"},C=S.map(R=>{const X=R.uid!==null?fe(t,R.uid):void 0,le=this.pickedUid!==null&&R.uid===this.pickedUid,ie=R.uid!==null?t.inv[R.uid]:void 0,_e=le?this.previewFakeLv??(ie==null?void 0:ie.fake)??0:(ie==null?void 0:ie.fake)??0,Ae=X?`q${X.q}`:"",we=((ie==null?void 0:ie.bloodStage)??0)>=1?"blood-glow":"",Ee=R.dead?"dead":le?"prev":X?"on":"empty",Pe=ie!=null&&ie.mod?`<span class="slot-mod-dot">${Wt(ie.mod)}</span>`:"";return`
          <div class="slot-unit ${Ee}" title="${X?w(X.name):R.dead?"不穿护甲":`${L[R.kind]}槽（空）`}">
            <div class="slot-box ${Ee} ${Ae} ${we}">
              <span class="slot-corner">${L[R.kind]}</span>
              ${X?`<div class="slot-item-embed">${Be(X,_e)}</div>${Pe}`:bn(R.kind,R.dead)}
            </div>
            <div class="slot-cap">${R.dead?"作废":X?w(X.name):"空"}</div>
          </div>`}).join("");let G="";this.serveTab==="goods"&&this.pickedUid!==null?G=this.renderInlineGoodsDrawer(s,this.pickedUid):this.serveTab==="intel"&&this.pickedIntel!==null&&(G=this.renderInlineIntelDrawer(s,this.pickedIntel));const y=this.serveTab==="goods"?this.renderGoodsShelf(s):this.renderIntelShelf(s),_=dt(s),q=!_&&Xo(t,s)===0?"请改天来（免费）":t.refuseFree>0?"婉拒（免费1次）":"婉拒（风评 −1）",j=this.getTutStep(),x=j==="d2_tab_intel",$=j==="d1_send",B=j==="d4_pick_bet",U=this.renderShopTrophyRack(!0),N=W(t,"A4")&&!s.teaServed&&(t.teaUsedToday??0)<2,Y=Math.max(0,2-(t.teaUsedToday??0));return`
      <div class="pov-stage stage-serve" style="background-image:url('${F.shopStage}')">
        <div class="stage-bubble" id="stageBubble">${w(k)}</div>
        ${U}
        <div id="stageCharWrap">${ro(s.cls,s.trait,m)}</div>
        <div class="stage-nameplate">
          <b>${w(xt(t,s))}</b> · ${s.cls}
          <span class="trait-pill" style="background:${o.bgHex};border:1px solid ${o.edgeHex};margin-left:3px">${s.trait}</span>
        </div>
        <div class="stage-pouch">钱袋 ${n}G</div>
      </div>

      <div class="pov-desk">
        <div class="power-strip">
          <div class="ps-num">实际 攻 <b>${Math.round(r)}</b> · 防 <b>${Math.round(c)}</b></div>
          <div style="text-align:right">
            <div>约打到 <b class="${p.min===0?"red":"gold"}">${p.min===0?"1层难过":`第 ${p.min} 层`}</b></div>
            ${h?`<div class="red" style="font-size:10.5px">他以为：攻${Math.round(a)} 防${Math.round(d)}（${f.min}层）</div>`:'<div class="dim-note" style="font-size:10.5px">不含怪物克制/机制</div>'}
          </div>
        </div>
        ${s.customOrder?s.customOrder.fulfilled?`<div class="custom-order-slip done">
                   ${qt(16)}
                   <span><b>定制已达成 · ${w(s.customOrder.title)}</b>（已享 ${s.customOrder.priceMul}× 溢价 + ${s.customOrder.bonusGold}G 赏金！）</span>
                 </div>`:`<div class="custom-order-slip">
                   <div class="cos-head">
                     <span>${qt(16)} <b>奇葩定制密单 · ${w(s.customOrder.title)}</b></span>
                     <span class="cos-reward">${s.customOrder.priceMul}× 价 + ${s.customOrder.bonusGold}G 赏</span>
                   </div>
                   <div class="cos-want">${w(s.customOrder.wantDesc)}</div>
                 </div>`:""}
        ${N?`<div class="tea-action-bar" data-action="serveTea">
                 <span>🍵 <b>赏金茶座 · 奉茶拉家常</b>（当场套出真名 + 容差+25% + 生还赏25G）</span>
                 <span class="tea-cta">奉茶 (剩${Y})</span>
               </div>`:s.teaServed?'<div class="tea-action-bar done">🍵 已奉红茶拉近交情：本单讲价容差 +25%，活着出塔再赏 +25G & +1风评</div>':""}
        ${(()=>{var ie;if(!((ie=t.salon)!=null&&ie.unlocked)||s.done)return"";const R=Is[s.trait];if(s.veraInvited)return`<div class="vera-invited-strip">💋 <b>已递绯红邀请函 · ${w(R.effectTitle)}</b><br><span>${w(R.effectDesc)}</span></div>`;if(t.salon.invites>0)return`<div class="vera-invite-bar" data-action="giveVeraInvite">
              <div style="flex:1;min-width:0">
                <b>💋 递出【绯红邀请函】→ ${w(R.effectTitle)}</b>
                <div class="vera-invite-sub">${w(R.effectDesc)}</div>
              </div>
              <span class="vera-invite-cta">递函 (${t.salon.invites}/${Te})</span>
            </div>`;const X=Rs(t);return`<div class="vera-invite-bar empty" data-open-overlay="salon">
            <span>💋 绯红邀请函已用完（约 ${Math.max(1,X-(t.day-t.salon.lastInviteDay))} 天后薇拉小厮再送来）</span>
            <span class="vera-invite-sub">查暗阁 ›</span>
          </div>`})()}
        ${(()=>{const R=fr(t,s,this.serveTab==="goods"?this.pickedUid:null);return R.length?`<div class="known-matchup-bar">📖 已探情报：${R.map(X=>`<span class="badge ${X.tone==="dead"?"fake":X.tone==="live"?"q2":"q5"}">${w(X.text)}</span>`).join(" ")}</div>`:""})()}

        <div class="slots-row">${C}</div>

        <div class="tabs">
          <div class="tab ${this.serveTab==="goods"?"on":""} ${x?"tut-dim":""}" data-serve-tab="goods">卖 货</div>
          <div class="tab ${this.serveTab==="intel"?"on":""} ${Je(t)?"locked":""} ${x?"tut-spotlight pulse":""}" data-serve-tab="intel">
            ${x?"👆 卖情报":`卖情报${Je(t)?"（第2天）":""}`}
          </div>
        </div>

        ${G}
        ${y}
      </div>

      <div class="sticky-foot dock-foot">
        ${ss(t)&&_&&t.day>t.betPausedUntil&&!t.betAuditPending?t.activeBet&&t.activeBet.customerOid===s.oid?`<div class="bet-remind-bar staked" data-open-overlay="bet">
                   <span>${Vt(16)} 已下注「<b>${w(t.activeBet.label)}</b>」· ${t.activeBet.stake}G × ${t.activeBet.odds}</span>
                   <b class="gold">中奖 +${Math.round(t.activeBet.stake*t.activeBet.odds)}G</b>
                 </div>`:(()=>{const R=Ms(t,s,f.min).sort((X,le)=>le.odds-X.odds)[0];return`<div class="bet-remind-bar prompt ${B?"tut-spotlight":""}" data-open-overlay="bet">
                    <span>${Vt(16)} <b>别忘押注！</b>暗窗开盘中${R?`（${w(R.label)} 最高 <b>${R.odds}×</b>）`:""}</span>
                    <span class="bet-remind-cta">${B?"👆 押一注":"押一注 ›"}</span>
                  </div>`})():""}
        <div class="btn-row" style="margin-top:0">
          <button class="btn btn-ghost btn-sm ${$||B||x?"tut-dim":""}" style="flex:0.65" data-action="serveBack">回柜台</button>
          <button class="btn btn-ghost btn-sm ${$||B||x?"tut-dim":""}" style="flex:0.85" data-action="refuseCust" ${_?"disabled":""}>${_?"已成交":q}</button>
          ${ss(t)?`<button class="btn ${t.activeBet&&t.activeBet.customerOid===s.oid?"btn-stamp":B?"btn-stamp tut-spotlight pulse":"btn-gold-outline"} btn-sm" style="flex:0.82" data-open-overlay="bet">
                   ${Vt(15)} ${t.activeBet&&t.activeBet.customerOid===s.oid?`已押 ${t.activeBet.odds}×`:"押一注"}
                 </button>`:""}
          <button class="btn btn-main btn-sm ${$?"tut-spotlight pulse":B?"tut-dim":""}" style="flex:1.25" data-action="sendExped" ${_&&!B?"":"disabled"}>
            ${s.bought.length?$?"👆 送客进塔 ›":"送客进塔 ›":s.intel?"空手进塔 ›":"请先成交"}
          </button>
        </div>
      </div>
    `}renderGoodsShelf(t){var v,g;const s=this.state,i=ne(s);if(!i.length)return`<div class="card" style="text-align:center;color:var(--mut);padding:18px 10px">货架空了 —— ${Je(s)?"今天只能请他改天再来了。":"可以切去「卖情报」做无本买卖。"}</div>`;const o=qe[t.cls],n=$e(s,t),l=W(s,"A2")||!!this.meta.perks.memoryPrice||!!s.gollum.gear.g_pencil,r=Math.max(0,t.purse-t.spent),c=this.getTutStep(),a=c==="d1_pick_item"?((v=i.find(m=>m.id==="w3"))==null?void 0:v.uid)??((g=i[0])==null?void 0:g.uid)??null:null,d=c==="d2_tab_intel"||c==="d1_send"||c==="d4_pick_bet",p=(m,k=0)=>{if(m.kind==="weapon"){const S=Math.max(...m.cls.map(L=>o.fit[L]??1));return{label:"实攻",val:Math.round((m.atk+k)*S)}}if(m.kind==="armor"){const S=m.perk==="mage_robe"&&t.cls==="法师"?1.4:o.fit.甲??1;return{label:"实防",val:Math.round(m.def*S)}}return{label:"效用",val:0}},f=i.map(m=>{var q;const k=E[m.id],S=At(s,t,k),L=!S&&Ws(s,t,k),C=!!(t.customOrder&&!t.customOrder.fulfilled&&Ft(m,k,t.customOrder));let G=0;if(L){const j=es(s,t,k),x=j!==null?fe(s,j):void 0;if(x){const $=p(x,j!==null?((q=s.inv[j])==null?void 0:q.bonusAtk)??0:0);G=p(k,m.bonusAtk??0).val-$.val}}const y=p(k,m.bonusAtk??0).val,_=a===m.uid?-1:C&&(S||L)?0:S||L&&G>0?1:L?2:3,D=(k.kind==="item"?t.bought.length>0?120:15:y*10)+k.q*12+(m.bloodStage??0)*18;return{it:m,g:k,ok:S,sw:L,orderHit:C,swapDiff:G,tier:_,score:D}});f.sort((m,k)=>m.tier-k.tier||k.score-m.score);let u=!1;const h=t.bought.length>0&&i.some(m=>{var k;return((k=E[m.id])==null?void 0:k.kind)==="item"&&At(s,t,E[m.id])})?`<div class="upsell-strip">😏 <b>趁热打铁 · 顺手搭售：</b>${w(Ot.item[(s.day+t.oid)%Ot.item.length])} <span class="gold">（消耗品容差 +18%）</span></div>`:"",b=f.map(({it:m,g:k,ok:S,sw:L,orderHit:C,tier:G})=>{var Pe,z;let y="";G===3&&!u&&f.some(K=>K.tier<3)&&(u=!0,y='<div class="shelf-dim-divider"><span>以下暂不适配或装备槽已满</span></div>');const _=Math.max(8,Math.round(Po(s,k,t.cls,m.uid)*zo(s,k,m.uid,t))),D=this.pickedUid===m.uid,q=re(s,m.uid),j=Kn(s,k),x=!!s.gollum.gear.g_horn&&!s.gollum.loudUsedToday&&s.gollum.freeBoostUid!==m.uid,$=W(s,"C4")&&(s.reforgeUsedToday??0)<1&&k.kind!=="item"&&m.dur===1,B=s.gollum.freeBoostUid===m.uid,U=a===m.uid,N=d||a!==null&&a!==m.uid,Y=m.bloodStage===2?`<span class="badge blood2">☠ 传世凶器×${m.kills}</span>`:m.bloodStage===1?`<span class="badge blood1">🩸 沾血×${m.kills}</span>`:"",R=m.mod?`<span class="badge mod-pill">${Wt(m.mod)}${vt[m.mod].name}</span>`:"",X=j?`<span class="badge ${j.tone==="dead"?"fake":"q2"}">${j.text}</span>`:"",le=m.origin==="recovered"?`<span class="badge recycled">沾灰回收${(m.recycledCount??1)>1?` ×${m.recycledCount}`:""}</span>`:m.boughtDay===s.day?'<span class="badge fresh">刚进新货</span>':"",ie=C&&(S||L)?`<span class="badge custom-hit-pill">★ 定制命中 ${t.customOrder.priceMul}×</span>`:"",_e=k.kind==="weapon"?`攻 ${k.atk}${m.bonusAtk?`+${m.bonusAtk}`:""}${k.el!=="无"?`·${k.el}`:""} · ${k.cls.map(K=>`${K}×${(o.fit[K]??1).toFixed(1)}`).join("/")}`:k.kind==="armor"?`防 ${k.def} · 护甲×${(k.perk==="mage_robe"&&t.cls==="法师"?1.4:o.fit.甲).toFixed(1)}${k.perk==="mage_robe"?"·免沉默":""}`:k.desc;let Ae="";if(L){const K=es(s,t,k),ke=K!==null?fe(s,K):void 0;if(ke){const Oe=p(ke,K!==null?((Pe=s.inv[K])==null?void 0:Pe.bonusAtk)??0:0),H=p(k,m.bonusAtk??0),P=H.val-Oe.val,J=P>0?"grn":P<0?"red":"dim-note",be=P>0?`+${P}`:`${P}`;Ae=`<div class="swap-diff-line">换下【${w(ke.name)}】：${H.label} ${Oe.val} → <b>${H.val}</b> <b class="${J}">(${be})</b></div>`}}const we=l&&n?n.lastPaidByGoods[k.id]:void 0,Ee=!!(we&&we>0&&we<=r)&&(S||L)&&!N&&a===null;return`${y}
          <div class="item-row ${D?"on":""} ${C&&(S||L)?"order-hit-row":""} ${S||L?"":"dis"} ${U?"tut-spotlight pulse":N?"tut-dim dis":""}" data-pick-uid="${m.uid}">
            <div class="ic-box q${k.q}">${Be(k,q)}</div>
            <div class="item-mid">
              <div class="item-name">
                <span class="badge q${k.q}">${Kt[k.q]}</span>
                ${w(k.name)}
                ${ie}
                ${U?'<span class="badge rec">👆 点此议价</span>':""}
                ${Y}
                ${R}
                ${X}
                ${le}
                ${q?`<span class="badge fake">${st[q].name}</span>`:""}
                ${((z=s.salon)==null?void 0:z.perfumeGoodsId)===m.id?'<span class="badge vera">💋 沾脂粉+12%</span>':""}
                ${B?'<span class="badge q5">喇叭+25%</span>':""}
                <span class="dim-note" style="font-size:11px">耐久 ${m.dur}</span>
              </div>
              <div class="item-meta">${w(_e)}</div>
              ${Ae}
            </div>
            <div class="item-price" style="display:flex;flex-direction:column;align-items:flex-end;gap:3px">
              <div>${S?`约 ${_}G`:L?`<span class="swap-tag">以旧换新<br>${_}G</span>`:`<span class="red" style="font-size:11px">${Hi(t,k)}</span>`}</div>
              ${Ee?`<button class="reserve-mini quick-mem" data-quick-mem="${m.uid}:${we}" title="按该老客上次掏过的记忆价一键成交">⚡记忆 ${we}G</button>`:""}
              ${x&&(S||L)?`<button class="reserve-mini" data-use-horn="${m.uid}">📣喊+25%</button>`:""}
              ${$?`<button class="reserve-mini" data-reforge-uid="${m.uid}" title="地下验尸房免费敲直续命 +1 耐久">🔧续命+1耐</button>`:""}
            </div>
          </div>`}).join("");return h+b}renderInlineGoodsDrawer(t,s){const i=this.state,o=fe(i,s);if(!o)return"";const n=re(i,s),l=this.previewFakeLv??n,r=this.withPreviewFake(s,()=>Se(i,t,s));if(!r)return"";this.sliderPrice=se(this.sliderPrice||r.basePrice,r.minPrice,r.maxPrice);const c=Nt(r,this.sliderPrice),a=l>0&&l!==n,d=a?Zt(i,l):{total:0},p=a&&i.cash<d.total,f=this.getTutStep();let u="";if(!Gs(i)&&o.kind!=="item"){const _=Co(i),D=Math.abs(Z.fakeCaught);u=`
        <div class="dim-note" style="margin-bottom:3px">暗格造假试贴（<b>切换预览不扣费</b>）· <span class="gold">${t.trait==="贪婪"?"此客眼力：见钱眼开（绝不验货 · 零穿帮）":t.trait==="自负"?"此客眼力：光顾吹牛（做旧/镀金极难识破）":t.trait==="谨慎"?"此客眼力：稳健细心（做旧极稳 · 高档略险）":"此客眼力：火眼金睛（老辣行家 · 假货高危）"}</span></div>
        <div class="craft-row">
          ${st.map(j=>{const x=Zt(i,j.lv),$=n===j.lv&&j.lv>0,B=j.lv?$?" (已贴)":` (${x.total}G)`:"",U=f==="d3_pick_fake"&&j.lv===1;return`<span class="craft-chip ${l===j.lv?"on":""} ${U?"tut-spotlight pulse":""}" data-craft="${s}:${j.lv}">
              ${U?"👆 ":""}${j.name}${j.lv?` ×${j.bookMul}`:""}${B}
            </span>`}).join("")}
        </div>
        ${l>0?`<div class="risk-strip">⚠ 赝品代价：成交 <b>风评 −${_}</b>（当场识破 <b>风评 −${D}</b>）且留永久污点${a?` · 成交时扣除工艺费 <b>${d.total}G</b>${p?"（金币不足）":""}`:""}</div>`:""}`}const h=$e(i,t),v=(W(i,"A2")||!!this.meta.perks.memoryPrice)&&h?h.lastPaidByGoods[o.id]:void 0,g=r.basePrice>0?this.sliderPrice/r.basePrice:1,m=se(Math.round((g-1)*26),-16,18),k=c.zone==="angry"||c.zone==="insulted"||c.zone==="walkout"||c.zone==="skint",S=r.skint||p,L=i.inv[s],C=Xt.some(_=>os(i,_.id)),G=o.kind!=="item"&&C?`<div class="dim-note" style="margin:5px 0 3px">后屋黑心魔改（立即施工，附带阴损特效）：</div>
           <div class="craft-row">
             ${Xt.map(_=>{const D=os(i,_.id),q=(L==null?void 0:L.mod)===_.id;return`<span class="craft-chip ${q?"on":""} ${D?"":"locked"}" data-apply-mod="${s}:${_.id}" title="${w(D?_.desc:_.reqText)}">
                 ${Wt(_.id)}${_.name}${q?" ✓":D?` (${_.cost}G)`:" 🔒"}
               </span>`}).join("")}
           </div>`:"",y=as(i,"loan_street")&&r.skint&&o.kind==="weapon"&&!t.loanDeal;return`
      <div class="price-drawer">
        ${u}
        ${G}
        <div class="pd-top">
          <div style="display:flex;align-items:center;gap:10px">
            ${l>=2?un(o,l):`<div id="brassScaleWrap">${ao(m,k)}</div>`}
            <div>
              <span class="dim-note">黄铜天平 · ${w(o.name)}</span>
              <div class="pd-price" id="pdPriceNum">${this.sliderPrice}G</div>
            </div>
          </div>
          <span class="pd-band ${c.zone}" id="pdBand">${c.bandLabel}</span>
        </div>
        <div class="pd-slider-wrap ${f==="d1_slide"?"tut-spotlight pulse":""}" id="pdSliderBox">
          ${f==="d1_slide"?'<div class="pd-slide-hint" id="pdSlideHint">👆 左右拖动滑块，看上方客人表情与报价反应！</div>':""}
          <input class="pd-range" id="pdSlider" type="range" min="${r.minPrice}" max="${r.maxPrice}" value="${this.sliderPrice}" ${r.skint?"disabled":""} />
        </div>
        <div class="pd-scale">
          <span>底 ${r.minPrice}G</span>
          <span>建议 ${r.basePrice}G</span>
          <span>钱袋余 ${r.purseLeft}G</span>
        </div>
        <div class="btn-row" style="margin-top:0;margin-bottom:8px">
          <button class="btn btn-ghost btn-sm" data-quick-k="0.8">友情</button>
          <button class="btn btn-ghost btn-sm" data-quick-k="1.0">建议</button>
          <button class="btn btn-ghost btn-sm" data-quick-k="1.35">高价</button>
          ${v?`<button class="btn btn-gold-outline btn-sm" data-quick-abs="${v}">记忆 ${v}G</button>`:""}
        </div>
        <div class="btn-row" style="margin-top:0">
          <button class="btn btn-ghost btn-sm ${f==="d1_deal"||f==="d1_slide"?"tut-dim":""}" style="flex:0.55" data-action="unpick">收起</button>
          ${y?'<button class="btn btn-stamp btn-sm" style="flex:1.45" data-action="offerLoan">签高利贷欠条赊给他进塔！</button>':`<button class="btn btn-stamp btn-sm ${f==="d1_deal"?"tut-spotlight pulse":f==="d1_slide"?"tut-dim":""}" style="flex:1.45" data-action="dealGoods" ${S||f==="d1_slide"?"disabled":""}>
                  ${r.skint?"他钱袋不够":p?`缺工艺费 ${d.total}G`:f==="d1_slide"?"请先拖动上方滑块试探报价":`${f==="d1_deal"?"👆 ":""}盖章成交 · ${this.sliderPrice}G${a?`（含工费−${d.total}G）`:"（概不退换）"}`}
                </button>`}
        </div>
      </div>
    `}renderIntelShelf(t){var l;const s=this.state;if(oe[t.trait].noIntel&&!t.veraInvited)return We(s,`${t.trait}:buy`),We(s,`${t.trait}:iprice`),'<div class="card" style="text-align:center;color:var(--mut);padding:20px">「老子不需要别人教怎么打怪。」<br><span class="dim-note">他连纸条都没瞄一眼。</span></div>';if(t.intel)return'<div class="card" style="text-align:center;color:var(--mut);padding:18px">他已经买走了一条消息 —— 一个人只信一条。<br><span class="dim-note">现在可以直接点底部「送客出征」。</span></div>';const o=[];for(let r=1;r<=10;r++){const c=ee[r-1];if(s.volumes[r]){if(s.volFake[r])continue;const d=Fo(s,r),p=((l=this.pickedIntel)==null?void 0:l.isVol)&&this.pickedIntel.floor===r,f=s.hotIntelFloor===r?'<span class="badge fake">今日热销×1.4</span>':"";o.push(`
          <div class="item-row ${p?"on":""}" data-pick-intel="v:${r}:-1">
            <div class="ic-box q5">${Lt(r)}</div>
            <div class="item-mid">
              <div class="item-name"><span class="badge q5">整册</span>《${c.name}攻略》${f}</div>
              <div class="item-meta">三条合一 · ${s.volBlab[r]?"已被贪婪传开（六折）":"一次讲透弱点/抗性/机制"}</div>
            </div>
            <div class="item-price">${d}G</div>
          </div>`);continue}const a=s.codex[r];if(a)for(let d=0;d<3;d++){if(!a[d])continue;const p=`${r}-${d}`;if(!!s.intelFake[p])continue;const u=s.intelSold[p]??0,h=Io(s,r,d,t.trait),b=!!(this.pickedIntel&&!this.pickedIntel.isVol&&this.pickedIntel.floor===r&&this.pickedIntel.idx===d),v=s.hotIntelFloor===r?'<span class="badge fake">热销×1.4</span>':"";o.push(`
          <div class="item-row ${b?"on":""}" data-pick-intel="s:${r}:${d}">
            <div class="ic-box q3">${Lt(r)}</div>
            <div class="item-mid">
              <div class="item-name">${c.name} · ${c.intel[d].tag} ${v}</div>
              <div class="item-meta">${w(c.intel[d].short)}${u?` · 已卖 ${u} 次`:""}${s.intelBlab[p]?" · 六折外传":""}</div>
            </div>
            <div class="item-price">${h}G</div>
          </div>`)}}return o.length?(t.trait==="自负"&&t.veraInvited?'<div class="vera-invited-strip" style="margin-bottom:6px">💋 <b>面子护身：</b>为了活着回来赴薇拉的歌姬雅座，这位自负大侠破天荒肯低头买你一条塔谱！</div>':t.bought.length>0?`<div class="upsell-strip">😏 <b>趁热打铁 · 顺手搭售：</b>${w(Ot.intel[(s.day+t.oid)%Ot.intel.length])} <span class="gold">（情报容差 +18%）</span></div>`:"")+o.join(""):'<div class="card" style="text-align:center;color:var(--mut);padding:20px">手里还没有能卖的干净情报。<br><span class="dim-note">让客人死在塔里，尸体自然会带回消息。</span></div>'}renderInlineIntelDrawer(t,s){const i=this.state,o=oe[t.trait],n=ee[s.floor-1],l=Qs(i,t,s.floor,s.idx,s.isVol,this.fakeIntelToggle);o.noRip&&this.intelTierIdx===2&&(this.intelTierIdx=1);const r=s.isVol?"「把三样全说成反话 —— 骗他往最致命的坑里跳。」":n.intel[s.idx].fakeText,c=ks.map((d,p)=>{const f=l.skint||!!o.noRip&&p===2,u=se(Math.round(l.basePrice*d.k),l.minPrice,l.maxPrice),h=Nt(l,u);return`
        <div class="tier-card ${this.intelTierIdx===p?"on":""} ${f?"off":""}" data-intel-tier="${p}">
          <div style="font-weight:700">${d.name}</div>
          <div class="gold" style="font-size:15px;font-weight:800;margin:2px 0">${u}G</div>
          <div class="dim-note">${f?o.noRip&&p===2?"他拒接":"钱不够":h.bandLabel}</div>
        </div>`}).join(""),a=se(Math.round(l.basePrice*ks[this.intelTierIdx].k),l.minPrice,l.maxPrice);return`
      <div class="price-drawer">
        <div class="rb-top" style="margin-bottom:6px">
          <b>${s.isVol?`《${n.name}攻略》整册`:`${n.name} · ${n.intel[s.idx].tag}`}</b>
          <label style="font-size:12px;color:${this.fakeIntelToggle?"var(--red)":"var(--mut)"};cursor:pointer">
            <input type="checkbox" id="chkFakeIntel" ${this.fakeIntelToggle?"checked":""} /> 改成反话（假情报）
          </label>
        </div>
        ${this.fakeIntelToggle?`<div class="pd-react" style="border-left-color:var(--red)">${w(r)}</div>
               <div class="dim-note" style="color:var(--red);margin-bottom:4px">☠ 后果预判：他会高估自己硬冲深层，<b>极易阵亡送回装备与掉落！</b></div>
               <div class="risk-strip">⚠ 假情报代价：成交 <b>风评 −${s.isVol?wo:Math.abs(Z.intelFake)}</b>（精明识破 <b>−${Math.abs(gs)}</b> / 谨慎尸身翻出 <b>−${Math.abs(So)}</b>）且该条作废留污点</div>`:`<div class="dim-note" style="margin-bottom:4px;color:#9cd4a6">✦ 后果预判：他会见好就收<b>易生还带走装备</b>（风评 +${s.isVol?Z.volTrue:Z.intelTrue}，适合养常客/赚稳妥情报费）</div>`}
        <div class="tier-grid">${c}</div>
        <div class="btn-row" style="margin-top:4px">
          <button class="btn btn-ghost btn-sm" style="flex:0.6" data-action="unpick">收起</button>
          <button class="btn btn-main btn-sm" style="flex:1.4" data-action="dealIntel" ${l.skint?"disabled":""}>
            ${l.skint?"他钱袋不够":`卖出消息（${a}G）`}
          </button>
        </div>
      </div>
    `}renderExped(){const t=this.expedOut,s=this.expedCust;if(!t||!s)return"";const i=$e(this.state,s),o=oe[s.trait],n=xt(this.state,s),l=this.expedStepShown>=t.steps.length,r={kill:"瞬 杀",pass:"通 过",win:"险 胜",grit:"苦 战",sneak:"潜 行",die:"阵 亡",flee:"逃 跑",escape:"卷轴逃生"},c=()=>t.repChanges.length?`<div class="rep-pill-list">${t.repChanges.map(f=>`<div class="rep-pill ${f.v>=0?"up":"down"}"><b>风评 ${f.v>=0?"+":"−"}${Math.abs(f.v)}</b> · ${w(f.reason)}</div>`).join("")}</div>`:"",d=t.steps.slice(0,this.expedStepShown).map(f=>`
          <div class="trail-node ${f.res}">
            <div class="trail-axis">
              <div class="trail-floor">${f.floor}F</div>
              <div class="trail-line"></div>
            </div>
            <div class="trail-entry">
              <div class="trail-head">
                <div class="trail-mon-ico">${Lt(f.floor)}</div>
                <div style="flex:1;min-width:0">
                  <div class="trail-mon-name">${f.monsterName}</div>
                  <div class="trail-stats">攻 ${f.A} / 敌威 ${f.T} · 防 ${f.D} / 敌伤 ${f.K}</div>
                </div>
                <span class="trail-stamp ${f.res}">${r[f.res]}</span>
              </div>
              ${f.notes.length?`<div class="trail-notes">${f.notes.map(w).join("<br>")}</div>`:""}
              ${f.res==="die"&&t.lastWords?`<div class="death-last-words">💬 <span>${w(t.lastWords)}</span></div>`:""}
            </div>
          </div>`).join("");let p="";if(l){if(!t.alive)p=`
          <div class="exped-receipt dead">
            <div class="receipt-seal">后门回执 · 阵亡第 ${t.deadFloor} 层</div>
            <div class="woodcut-frame zoomable-art" style="margin:8px 0" data-zoom-img="${F.gollumDrag}" data-zoom-title="后门回收 · 灰爪与金牙夜拖战利品" data-zoom-cap="${w(t.gollumReport)}">
              <img class="gollum-art-img" style="margin:0;border:none" src="${F.gollumDrag}" alt="小咕噜后门拖尸回收" />
            </div>
            <div class="receipt-headline dead">黑店血赚！掉落 +${t.dropGold}G · 回收 ${t.recoveredUids.length} 件${t.destroyedUids.length?`（碎 ${t.destroyedUids.length} 件）`:""}</div>
            <div class="receipt-report">${w(t.gollumReport)}</div>
            <div class="receipt-flavor">${w(t.flavorLine)}</div>
            ${t.sharpRevealedName?`<div class="receipt-dogtag">
                     ${Rt.精明.line.replace(/\{name\}/g,w(t.sharpRevealedName))}
                   </div>`:""}
            ${t.gainedIntelFloor?`<div class="receipt-intel">
                     <div>✦ 从兜里摸出残页：第 ${t.gainedIntelFloor} 层【${ee[t.gainedIntelFloor-1].name}】情报！</div>
                     <button class="btn btn-ink-outline btn-sm pulse" style="margin-top:6px" data-open-monster-codex>翻开图鉴看看他怎么死的 ›</button>
                   </div>`:t.overflowGold?`<div class="receipt-bonus">📜 该层情报已满，遗书卖给说书人赚 <b>+${t.overflowGold}G</b>${t.scrapSynthFloor?` · 三份残页自动拼出第 ${t.scrapSynthFloor} 层新情报！`:`（残页 ${this.state.intelScrap}/3）`}</div>`:""}
            ${t.weaponAwakened?`<div class="receipt-intel" style="border-color:var(--red)">
                     <div>☠ <b>${t.weaponAwakened.stage===2?"传世凶器觉醒！":"凶器沾血觉醒！"}</b>【${w(t.weaponAwakened.name)}】已克死 ${t.weaponAwakened.kills} 任主人，身价暴涨！</div>
                   </div>`:""}
            ${t.bountyPaid?`<div class="receipt-bonus">☠ 暗花黑单兑现：后门塞进 <b>+${t.bountyPaid}G</b> 买命赏金！</div>`:""}
            ${t.monsterSacrificeReward?`<div class="receipt-bonus" style="border-color:#59c98f;color:#98f5c4">👁 ${w(t.monsterSacrificeReward)}</div>`:""}
            ${t.loanSettled?`<div class="receipt-bonus">📜 高利贷结算：<b>${w(t.loanSettled.note)}</b></div>`:""}
            ${t.betResult?`<div class="receipt-bonus" style="border-color:${t.betResult.won?"var(--gold)":"var(--red)"}">🎲 ${w(t.betResult.desc)}</div>`:""}
            ${t.clueFound?`<div class="receipt-bonus">✦ 意外截获商会密约：【${w(t.clueFound)}】！</div>`:""}
            ${c()}
          </div>`;else{const f=t.champWin?"深渊之心已破 —— 真结局达成！":t.escaped?"撕开传送卷轴脱身":t.fled?"他脚底抹油逃回来了":"糟了 —— 他居然活着走出了高塔！";p=`
          <div class="exped-receipt ${t.champWin?"champ":"alive-sting"}">
            <div class="receipt-seal">${t.champWin?"深渊捷报":"后门回执 · 空手而归"}</div>
            ${t.champWin?"":`<div class="woodcut-frame zoomable-art" style="margin:8px 0" data-zoom-img="${F.gollumEmpty}" data-zoom-title="后门回执 · 小咕噜空手而归" data-zoom-cap="${w(t.gollumReport)}">
                     <img class="gollum-art-img" style="margin:0;border:none" src="${F.gollumEmpty}" alt="小咕噜空手而归" />
                   </div>`}
            <div class="receipt-headline ${t.champWin?"champ":"dead"}">${f}</div>
            <div class="receipt-report">${w(t.gollumReport)}</div>
            <div class="receipt-flavor">${w(t.flavorLine)}</div>
            ${t.causeGuess?`<div class="receipt-cause">${w(t.causeGuess)}</div>`:""}
            ${t.tipGold?`<div class="receipt-bonus">✦ 精明按图索骥分红 <b>+${t.tipGold}G</b>（下位客人钱袋 +10%）</div>`:""}
            ${t.thiefIntelFloor?`<div class="receipt-bonus">✦ 盗贼顺手摸回了第 ${t.thiefIntelFloor} 层情报！</div>`:""}
            ${t.informantIntelFloor?`<div class="receipt-bonus">✦ 线人网传回第 ${t.informantIntelFloor} 层情报！</div>`:""}
            ${t.loanSettled?`<div class="receipt-bonus">📜 高利贷收回：<b>${w(t.loanSettled.note)}</b></div>`:""}
            ${t.betResult?`<div class="receipt-bonus" style="border-color:${t.betResult.won?"var(--gold)":"var(--red)"}">🎲 ${w(t.betResult.desc)}</div>`:""}
            ${t.clueFound?`<div class="receipt-bonus">✦ 获得商会密约：【${w(t.clueFound)}】！</div>`:""}
            ${c()}
          </div>`}t.consumedItemNames.length&&(p+=`<div class="ink-sub" style="text-align:center;margin-top:6px">一次性耗材已用尽：${t.consumedItemNames.join("、")}</div>`)}return`
      <div class="dock-scroll">
        <div class="exped-scroll">
          <div class="book-ribbon"></div>
          <div class="exped-header">
            ${ut(s.cls,s.trait,50)}
            <div style="flex:1;min-width:0">
              <div class="wax-badge">${t.champFinal?"深渊决战手记":"锁妖塔战地手记"}</div>
              <div class="exped-guest-name">
                ${w(n)} <span class="ink-sub">${s.cls}</span>
                <span class="trait-pill" style="background:${o.bgHex};border:1px solid ${o.edgeHex}">${s.trait}</span>
              </div>
              <div class="ink-sub">目标 <b>第 ${t.target} 层</b> / 开放 ${t.openFloors} 层</div>
            </div>
          </div>
          ${i?`<div class="exped-quote">“${w(i.impression)}”</div>`:""}

          <div class="tower-trail">
            ${d||'<div class="ink-sub" style="text-align:center;padding:18px 0">正推开塔门踏入第一层……</div>'}
          </div>

          ${p}
        </div>
      </div>

      <div class="sticky-foot dock-foot">
        ${l?'<button class="btn btn-stamp" data-action="expedDone">合上战报 · 收拾柜台</button>':`<div class="btn-row" style="margin-top:0">
                 <button class="btn btn-ghost btn-sm" data-action="expedSpeed">加速 ${this.expedSpeed}×</button>
                 <button class="btn btn-gold-outline btn-sm" data-action="expedSkip">跳过动画 ›</button>
               </div>`}
      </div>
    `}startExpedAnimation(){this.expedTimer&&window.clearTimeout(this.expedTimer);const t=this.expedOut;if(!t)return;if(this.expedStepShown>=t.steps.length){this.fireExpedFinaleClimax(t);return}const s=Math.round(520/this.expedSpeed);this.expedTimer=window.setTimeout(()=>{this.expedStepShown++;const i=t.steps[this.expedStepShown-1];(i==null?void 0:i.res)==="die"||(i==null?void 0:i.res)==="flee"?M.fail():M.clash(),this.render(),this.startExpedAnimation()},s)}renderDayEnd(){const t=this.state;let s=0;const i=t.ledger.map(a=>(s+=a.v,`<div class="lg-row"><span>${w(a.t)}${a.note?` <span class="dim-note">(${w(a.note)})</span>`:""}</span><b class="${a.v>=0?"grn":"red"}">${a.v>=0?"+":"−"}${Math.abs(Math.round(a.v))}G</b></div>`)).join(""),o=t.repLog.map(a=>`<div class="lg-row"><span>${w(a.t)}</span><b class="${a.v>=0?"grn":"red"}">${a.v>=0?"+":""}${a.v}</b></div>`).join(""),n=ne(t),l=zr(t),r=Qt(t),c=n.filter(a=>(a.bloodStage??0)>=2);return`
      <div class="daybook-sheet ${this.dayBookAnimPending?"unfolding":""}" id="dayBookSheet">
        <div class="book-ribbon"></div>
        <div class="wax-badge" style="margin-bottom:6px">日 终 账 簿 · 第 ${t.day} 天</div>
        <div class="pg-title ink-title" style="text-align:left;font-size:18px;letter-spacing:2px;margin:2px 0">吹灯算账</div>
        <div class="ink-sub" style="margin-bottom:10px">下次收租：第 ${r.day} 天 · 应交 <b>${r.due}G</b></div>
        <div class="parchment-box">
          ${i||'<div class="dim-note" style="text-align:center;padding:8px">今天一笔生意没开张。</div>'}
          <div class="lg-row total"><span>当日净收支</span><b class="${s>=0?"grn":"red"}">${s>=0?"+":"−"}${Math.abs(Math.round(s))}G</b></div>
          <div class="lg-row"><span>手头现金</span><b class="gold">${Math.round(t.cash)}G</b></div>
          <div class="lg-row"><span>图鉴 / 后屋 / 库存</span><b>${Ge(t)}条 · ${pt(t)}项 · ${n.length}件</b></div>
          ${t.betProfitTotal>0?`<div class="lg-row"><span>本季盘口净赚</span><b class="gold">+${Math.round(t.betProfitTotal)}G</b></div>`:""}
          ${t.debt>0?`<div class="lg-row"><span class="red">滚利欠租</span><b class="red">${t.debt}G</b></div>`:""}
        </div>
        ${this.gollumDayLogs.length?`<div class="parchment-box"><div class="rb-top" style="margin-bottom:4px"><span class="gold">🐾 灰爪与金牙晚间汇报</span></div>${this.gollumDayLogs.map(a=>`<div class="dim-note" style="padding:2px 0">• ${w(a)}</div>`).join("")}</div>`:""}
        ${c.length?`<div class="parchment-box" style="border-color:var(--red)">
                 <div class="rb-top" style="margin-bottom:5px"><b class="red">☠ 传世凶器可上墙供奉！</b><span class="dim-note">全客钱袋+8% · 赔率+15%</span></div>
                 ${c.map(a=>{const d=E[a.id];return`<button class="btn btn-stamp btn-sm" style="margin-top:4px" data-enshrine-uid="${a.uid}">供奉《嗜血·${w(d.name)}》（克死 ${a.kills} 人）入镇店博物馆</button>`}).join("")}
               </div>`:""}
        ${o?`<div class="parchment-box"><div class="rb-top" style="margin-bottom:4px"><span class="gold">今日风评流水</span><span>当前 ${Math.round(t.rep)}</span></div>${o}</div>`:""}
        <div class="btn-row">
          <button class="btn btn-ink-outline btn-sm" data-open-overlay="upgrade">后屋 (${pt(t)}/${ot.length})</button>
          ${lt(t)?'<button class="btn btn-ink-outline btn-sm" data-open-overlay="gollum">咕噜窝</button>':""}
          <button class="btn btn-ink-ghost btn-sm" data-action="pawnStock" ${n.length?"":"disabled"}>
            ${n.length?`${Math.round(It(t)*100)/10}折出货 (+${l}G)`:"无货可当"}
          </button>
        </div>
        <button class="btn btn-stamp" style="margin-top:10px" data-action="nextDay">
          ${t.day===30?"合上账本 · 结算终期房租":"合上账本 · 吹灯歇息"}
        </button>
      </div>
    `}renderRent(){var p,f;const t=this.state,s=si(t),i=t.day===30&&!!((p=t.storyState)!=null&&p.finalRentDiscount),o=s+t.debt,n=Math.ceil(t.day/5),l=t.cash>=o,r=t.debtTimes<_t(t),c=Yt(t),a=Math.round(o*.6),d=c&&t.cash>=a;return this.rentChoice==="vera_blackmail"&&!d&&(this.rentChoice=l?"pay":r?"owe":"seize"),this.rentChoice==="pay"&&!l&&(this.rentChoice=d?"vera_blackmail":r?"owe":"seize"),this.rentChoice==="owe"&&!r&&(this.rentChoice=d?"vera_blackmail":"seize"),`
      <div class="woodcut-frame zoomable-art" style="margin-bottom:10px" data-zoom-img="${F.rentHand}" data-zoom-title="收租官上门 · 铁戒拍桌催租" data-zoom-cap="第 ${n} / 6 期 · 应付 ${o}G">
        <img class="rent-art-img" src="${F.rentHand}" alt="收租官拍桌催租" />
      </div>
      <div class="pg-title">收 租 官 上 门</div>
      <div class="pg-sub">第 ${n} / 6 期 · 赛季第 ${t.day} / 30 天</div>
      <div class="card parchment-inline">
        <p style="margin-top:0">「这五天的铺租，<b class="gold">${s}G</b>${tt(t.season)>1?`（第 ${t.season} 周目地价 ×${tt(t.season)}）`:""}${i?"（霍克暗线密印 · 已享 8 折！）":""}。」铁戒重重砸在柜台上，油灯一晃。</p>
        ${t.debt>0?`<p class="red">连同前期滚利欠租 ${t.debt}G，合计应交 <b>${o}G</b>。</p>`:""}
        <div class="lg-row"><span>本期应交</span><b class="red">${o}G</b></div>
        <div class="lg-row"><span>手头金币</span><b class="gold">${Math.round(t.cash)}G</b></div>
        <div class="lg-row"><span>全季宽限已用</span><b>${t.debtTimes} / ${_t(t)} 次</b></div>
      </div>

      ${c?`<div class="card vera-rent-card ${this.rentChoice==="vera_blackmail"?"highlight":""}" style="${d?"cursor:pointer":"opacity:.4"}" data-rent-pick="vera_blackmail">
               <b style="color:#ffd29d">🏮 亮出霍克绯红赊账条 · 6 折体面交租（−${a}G，立省 ${o-a}G！）</b>
               <div class="dim-note" style="color:#e8c5cc">${d?`消耗 1 份权贵黑料（本季已用 ${((f=t.salon)==null?void 0:f.rentDiscountsUsed)??0}/${Ps} 次），霍克脸色一僵当场打 6 折、不扣风评！`:`6 折后仍需 ${a}G（还差 ${a-Math.round(t.cash)}G）。`}</div>
             </div>`:""}

      <div class="card ${this.rentChoice==="pay"?"highlight":""}" style="${l?"cursor:pointer":"opacity:.4"}" data-rent-pick="pay">
        <b>交清（余 ${Math.round(t.cash-o)}G）</b>
        <div class="dim-note">${l?"银货两讫，他收了钱便走。":`还差 ${o-Math.round(t.cash)}G。`}</div>
      </div>

      <div class="card ${this.rentChoice==="owe"?"highlight":""}" style="${r?"cursor:pointer":"opacity:.4"}" data-rent-pick="owe">
        <b>求他宽限（滚利两成 → ${Math.round(o*1.2)}G，风评 −3）</b>
        <div class="dim-note">${r?`全季累计限 ${_t(t)} 次，永不重置。`:"宽限次数已用尽，他不再听你求情。"}</div>
      </div>

      <div class="card ${this.rentChoice==="seize"?"highlight":""}" style="cursor:pointer" data-rent-pick="seize">
        <b class="red">交不出来，任由查封</b>
        <div class="dim-note">铁锁挂上门环，本季就此结束。</div>
      </div>

      <button class="btn btn-stamp" data-action="confirmRent">盖 印 落 实</button>
    `}renderEnding(){var c;const t=this.state,s=Gt(t,t.ending==="bust",this.meta),i=t.champ?Bt(t,t.champ.rid):void 0,o=i?Dt(i):"",n=((c=je.find(a=>a.id===t.originStyle))==null?void 0:c.name)??"经典黑店",l=ts(t,this.meta),r=fo(t,s.id,s.codexTotal);return`
      <div class="pg-title">终 局 · 第 ${t.season} 季</div>
      <div class="report-card-sheet">
        <div class="rc-grade-seal">${r.grade}</div>
        <div class="rc-tag">黑 店 结 业 密 账 成 绩 单</div>
        <div class="rc-ending">${s.def.name}</div>
        <div class="rc-title">掌柜称号：<b>「${w(r.proprietorTitle)}」</b></div>
        <div class="rc-roast">“${w(r.roastLine)}”</div>
        ${kn(s.id,s.def.name,s.def.hint)}
        ${s.id==="crimson_sovereign"?'<button class="btn btn-vera-main btn-sm pulse" style="width:100%;margin-bottom:8px" data-open-overlay="trueVeraInvite">💌 拆阅永久收藏品：《真 · 绯红邀请函》</button>':s.id==="champion"?`<div class="dim-note" style="margin-bottom:8px;color:#5c3d1e">踏穿深渊之人：<b>${w(o)}</b>${o==="陌生的"?" —— 你到最后也不知道他叫什么。":""}</div>`:""}
        <div class="rc-grid">
          <div class="rc-cell"><span>送客 / 坑死</span><b class="red">${r.sent} 送 / ${r.killed} 死</b><em>回收率 ${r.killRatePct}%</em></div>
          <div class="rc-cell"><span>终局现金</span><b class="gold">${Math.round(t.cash)}G</b><em>风评 ${Math.round(t.rep)} · 卖假 ${r.fakesSold} 次</em></div>
          <div class="rc-cell"><span>单笔最高宰客</span><b>${r.maxSingleDeal}G</b><em>黄铜天平巅峰价</em></div>
          <div class="rc-cell"><span>地下盘口净利</span><b class="gold">+${Math.round(t.betProfitTotal)}G</b><em>单注最高 ${r.maxSingleBetWin}G</em></div>
        </div>
        ${r.mostLethalWeapon?`<div class="rc-weapon">☠ 头号索命凶器：<b>【${w(r.mostLethalWeapon.name)}】</b>（克死 ${r.mostLethalWeapon.kills} 任主人：${w(r.mostLethalWeapon.victims.join("、")||"无名氏")}）</div>`:""}
        <div class="rc-foot-rows">
          <div class="lg-row"><span>流派 / 图鉴 / 后屋</span><b>${w(n)} · ${s.codexTotal}/30 · ${s.upTotal}项</b></div>
          <div class="lg-row"><span>商会密约 / 跨季传承</span><b class="gold">${l}/4 块 · +${s.legacyEarned} 传承点</b></div>
        </div>
      </div>
      <div class="btn-row" style="margin-top:8px">
        <button class="btn btn-gold-outline btn-sm" data-action="openShareCard">📜 生成成绩单分享长图</button>
      </div>
      <button class="btn btn-main" style="margin-top:8px" data-action="restartSeason">归档本季 · 开启下一季</button>
    `}renderOverlay(){const t=this.state;if(!this.overlay)return"";if(this.overlay==="rules")return rl();if(this.overlay==="rep")return ll(t);if(this.overlay==="journal")return al(t,this.meta);if(this.overlay==="codex"){const s=this.getTutStep(),i=s==="d1_codex_monster"?"to_monster":s==="d1_codex_people"?"to_people":s==="d1_codex_close"?"done_close":null;return dl(t,this.meta,this.codexTab,i)}if(this.overlay==="upgrade"){const s=!t.skipTutor&&t.day===4&&!W(t,"B0")?"B0":void 0;return hl(t,this.meta,s,this.upgradeTab)}if(this.overlay==="gollum")return cl(t);if(this.overlay==="bet"){const s=this.currentCustomer();if(!s)return"";const i=wt(t.day,zt(t,s),Ct(t,s)),o=ws(t);return o.includes(this.betStake)||(this.betStake=o[0]),ul(t,s,i.min,this.betOptIdx,this.betStake)}if(this.overlay==="encounter")return pl(t);if(this.overlay==="storyBeat")return vl(t);if(this.overlay==="shelfManager")return gl(t);if(this.overlay==="thirdGollumComic")return yl();if(this.overlay==="underworld")return $l(t);if(this.overlay==="veraComic")return Sl();if(this.overlay==="salon")return Tl(t);if(this.overlay==="trueVeraInvite")return _l(this.meta);if(this.overlay==="pressure")return xl(t);if(this.overlay==="settings")return Ml(t,this.meta,this.settingsExpandGm);if(this.overlay==="flavorDetail")return ml(t);if(this.overlay==="trophyWall")return fl(t,this.meta);if(this.overlay==="shareCard"&&this.shareCardDataUrl)return`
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
        </div>`;if(this.overlay==="legacy")return bl(this.meta);if(this.overlay==="guestCard"&&this.guestCardTargetIdx!==null){const s=t.customers[this.guestCardTargetIdx];if(!s)return"";const i=$e(t,s),o=oe[s.trait],n=xt(t,s),l=s.trait==="自负"&&(i!=null&&i.known)?Rt.自负.line.replace(/\{name\}/g,w(i.name)):"";return`
        <div class="modal-card parchment-book">
          <div class="book-ribbon"></div>
          <div class="modal-tag">推 门 进 来 的 人</div>
          <div style="display:flex;align-items:center;gap:12px;margin-bottom:10px">
            ${ut(s.cls,s.trait,58)}
            <div>
              <div style="font-size:20px;font-weight:700;color:var(--gold)">${w(n)}</div>
              <div class="dim-note">${s.cls} · <span class="trait-pill" style="background:${o.bgHex};border:1px solid ${o.edgeHex}">${s.trait}</span> · 钱袋 ${s.purse}G</div>
            </div>
          </div>
          <div class="modal-body">
            ${i!=null&&i.known?"":'<p class="dim-note" style="margin-top:0">他还没报上名。名录先记作「陌生的」—— 但他一样是个活生生的人。</p>'}
            <div class="imp-quote">“${w((i==null?void 0:i.impression)??"")}”</div>
            ${l?`<div class="pd-react" style="border-left-color:var(--red)">${l}</div>`:""}
            ${s.returning?'<div class="gold" style="font-size:12px">他身上还穿着上回从你这儿买走的旧货 —— 这条漏网之鱼还能再榨一次。</div>':""}
            ${s.champ?'<div class="gold" style="font-size:12px;margin-top:4px">册子上封存的五连胜常客归来 —— 开门做生意，照样再卖他一笔！</div>':""}
            ${s.customOrder&&!s.customOrder.fulfilled?`<div class="custom-order-slip" style="margin-top:8px"><div class="cos-head"><span>${qt(15)} <b>带着奇葩定制密单上门！</b></span><span class="cos-reward">${s.customOrder.priceMul}× + ${s.customOrder.bonusGold}G</span></div><div class="cos-want">${w(s.customOrder.wantDesc)}</div></div>`:""}
          </div>
          <div class="btn-row"><button class="btn btn-main" data-action="enterServe">请 他 进 来 ›</button></div>
        </div>`}if(this.overlay==="salvage"&&this.salvageCtx){const s=this.currentCustomer();if(!s)return"";const i={贪婪:"「再便宜点？我真心想要这玩意儿。」",自负:"「……你是不是看不起老子？」",精明:"「这价不对劲，我得凑近验验货。」",谨慎:"「算了，我再去别处转转。」他已经走到门边。"},o=s.salvageLeft>0,n=!this.salvageCtx.isIntel&&Wo(t);return`
        <div class="modal-card parchment-book">
          <div class="modal-tag">谈 崩 了</div>
          <div class="modal-title">他 要 走 了</div>
          <div class="modal-body">
            <div class="imp-quote">${i[s.trait]}</div>
            <div class="btn-row" style="flex-direction:column">
              ${n?`<button class="btn btn-stamp" data-salvage="intimidate">☠【黑道拍桌恐吓】按 ${this.salvageCtx.price}G 强卖（今日免费 1 次）</button>`:""}
              ${o?`<button class="btn btn-gold-outline" data-salvage="yield">让步降回公道价（剩余 ${s.salvageLeft} 次）</button>`:""}
              ${this.salvageCtx.isIntel?"":`<button class="btn btn-main" data-salvage="retry">端茶留客（花 ${Mt}G 维持 ${this.salvageCtx.price}G 再谈）</button>`}
              <button class="btn btn-ghost" data-salvage="letgo">放他走</button>
            </div>
          </div>
        </div>`}if(this.overlay==="caught"&&this.caughtInfo)return`
        <div class="modal-card parchment-book" style="border-left-color:var(--red)">
          <div class="modal-tag" style="color:var(--red)">当 场 穿 帮</div>
          <div class="modal-title">${w(this.caughtInfo.title)}</div>
          <div class="modal-body">
            <div class="imp-quote" style="border-color:var(--red)">${w(this.caughtInfo.quote)}</div>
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
            <p>「这件【${w(s.goodsName)}】我还护着呢，按当初半价 <b class="gold">${s.price}G</b>，你收不收？」</p>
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
        </div>`:""}bindEvents(){var f;const t=this.root,s=t.querySelector("#chkSkipTutor");s&&(s.onchange=()=>{this.skipTutorDraft=s.checked,this.render()}),t.querySelectorAll("[data-pick-style]").forEach(u=>{u.onclick=()=>{var b;const h=u.dataset.pickStyle;if(!((b=this.meta.unlockedStyles)!=null&&b[h])){const v=je.find(g=>g.id===h);this.showToast(`尚未解锁：${(v==null?void 0:v.unlockHint)??""}`);return}this.selectedStyle=h,M.tick(),this.render()}}),t.querySelectorAll("[data-toggle-contract]").forEach(u=>{u.onclick=()=>{const h=u.dataset.toggleContract;this.selectedContracts.has(h)?this.selectedContracts.delete(h):this.selectedContracts.add(h),M.tick(),this.render()}}),(f=t.querySelector("[data-toggle-mute]"))==null||f.addEventListener("click",()=>{M.setMuted(!M.muted),this.render()}),t.querySelectorAll("[data-open-overlay]").forEach(u=>{u.onclick=()=>{const h=u.dataset.openOverlay;h==="salon"||h==="trueVeraInvite"?M.veraKiss():h==="underworld"?M.ghostChuckle():M.page(),this.captureOrigin(u),h==="codex"&&(this.nudgeBook=!1,this.getTutStep()==="d1_open_codex"&&(this.codexTab="weapon",this.state.tutDone.d1CodexWeapon=!0,this.state.tutDone.d1CodexMonster=!1,this.state.tutDone.d1CodexPeople=!1)),h==="journal"&&(this.nudgeLog=!1),h==="gollum"&&(this.state.tutDone.gollumOpened=!0),h==="bet"&&(this.betOptIdx=0,this.betStake=ws(this.state)[0]??30),h==="settings"&&(this.settingsExpandGm=!1),this.overlay=h,this.render()}}),t.querySelectorAll("[data-open-monster-codex]").forEach(u=>{u.onclick=()=>{M.page();const h=t.querySelector('[data-open-overlay="codex"]');this.captureOrigin(h??u),this.nudgeBook=!1,this.codexTab="monster",this.overlay="codex",this.render()}}),t.querySelectorAll("[data-close-overlay]").forEach(u=>{u.onclick=()=>{const h=this.getTutStep();this.overlay==="codex"&&(h==="d1_codex_monster"||h==="d1_codex_people")||(this.overlay==="codex"&&h==="d1_codex_close"&&(this.state.tutDone.d1CodexGuided=!0,this.persist(),this.showToast("图鉴导览完成！以后随时点顶栏【册】都能速查货品、怪物与客谱！")),this.closeOverlayAnimated())}});const i=t.querySelector(".overlay"),o=this.overlay==="codex"&&(this.getTutStep()==="d1_codex_monster"||this.getTutStep()==="d1_codex_people");i&&!o&&(this.overlay==="journal"||this.overlay==="codex"||this.overlay==="rules"||this.overlay==="rep"||this.overlay==="upgrade"||this.overlay==="gollum"||this.overlay==="bet"||this.overlay==="flavorDetail"||this.overlay==="trophyWall"||this.overlay==="shareCard"||this.overlay==="legacy"||this.overlay==="shelfManager"||this.overlay==="underworld"||this.overlay==="salon"||this.overlay==="trueVeraInvite"||this.overlay==="settings")&&i.addEventListener("click",u=>{u.target===i&&(this.overlay==="codex"&&this.getTutStep()==="d1_codex_close"&&(this.state.tutDone.d1CodexGuided=!0,this.persist()),this.closeOverlayAnimated())}),t.querySelectorAll("[data-codex-tab]").forEach(u=>{u.onclick=()=>{const h=u.dataset.codexTab,b=this.getTutStep();b==="d1_codex_monster"&&h!=="monster"&&h!=="weapon"||b==="d1_codex_people"&&h!=="people"&&h!=="monster"&&h!=="weapon"||(M.page(),this.codexTab=h,b==="d1_codex_monster"&&h==="monster"?(this.state.tutDone.d1CodexMonster=!0,this.persist()):b==="d1_codex_people"&&h==="people"&&(this.state.tutDone.d1CodexPeople=!0,this.persist()),this.render())}}),t.querySelectorAll("[data-up-tab]").forEach(u=>{u.onclick=()=>{M.page(),this.upgradeTab=u.dataset.upTab,this.render()}}),t.querySelectorAll("[data-open-blood-codex]").forEach(u=>{u.onclick=()=>{M.page(),this.codexTab="blood",this.overlay="codex",this.render()}}),t.querySelectorAll("[data-open-human-codex]").forEach(u=>{u.onclick=()=>{M.page(),this.codexTab="human",this.overlay="codex",this.render()}}),t.querySelectorAll("[data-open-secret-codex]").forEach(u=>{u.onclick=()=>{M.page(),this.codexTab="secret",this.overlay="codex",this.render()}}),t.querySelectorAll("[data-rewatch-vera-comic]").forEach(u=>{u.onclick=()=>{M.page(),this.overlay="veraComic",this.render()}});const n=t.querySelector("#tbDayBtn");n&&kl&&(n.onclick=()=>{this.gmTapCount++,window.clearTimeout(this.gmTapTimer),this.gmTapCount>=5?(this.gmTapCount=0,M.page(),this.settingsExpandGm=!0,this.overlay="settings",this.render()):this.gmTapTimer=window.setTimeout(()=>{this.gmTapCount=0},1200)});const l=t.querySelector("#setBgmRange");l&&(l.oninput=()=>{const u=Number(l.value);M.setBgmVol(u/100);const h=t.querySelector("#setBgmPct");h&&(h.textContent=`${u}%`)});const r=t.querySelector("#setSfxRange");r&&(r.oninput=()=>{const u=Number(r.value);M.setSfxVol(u/100);const h=t.querySelector("#setSfxPct");h&&(h.textContent=`${u}%`)},r.onchange=()=>{M.coin()}),t.querySelectorAll("[data-set-toggle]").forEach(u=>{u.onclick=()=>{const h=u.dataset.setToggle;h==="mute"?M.setMuted(!M.muted):h==="bgm"?M.setBgmOn(!M.bgmOn):h==="sfx"?(M.setSfxOn(!M.sfxOn),M.sfxOn&&M.coin()):h==="skipTutor"&&(this.state.skipTutor=!this.state.skipTutor,this.persist()),this.render()}}),t.querySelectorAll("[data-set-speed]").forEach(u=>{u.onclick=()=>{const h=Number(u.dataset.setSpeed);M.setDefaultExpedSpeed(h),this.expedSpeed=h,M.tick(),this.render()}}),t.querySelectorAll("[data-set-act]").forEach(u=>{u.onclick=()=>{const h=u.dataset.setAct;if(h==="backToBoot")this.persist(),this.savedRunExists=!0,this.servingIdx=null,this.overlay=null,this.state=Ce(this.meta,this.skipTutorDraft,this.selectedStyle,[...this.selectedContracts]),this.state.phase="boot",M.page(),this.render();else if(h==="resetRun"){if(typeof window<"u"&&!window.confirm("确认放弃当前这一季进度并回到标题页？（跨季传承与图鉴记录保留）"))return;ct(),this.savedRunExists=!1,this.servingIdx=null,this.overlay=null,this.state=Ce(this.meta,this.skipTutorDraft,this.selectedStyle,[...this.selectedContracts]),this.state.phase="boot",M.page(),this.showToast("已重置本局，可重新开张！"),this.render()}}}),t.querySelectorAll("[data-reforge-uid]").forEach(u=>{u.onclick=h=>{h.stopPropagation();const b=Number(u.dataset.reforgeUid),v=rr(this.state,b);v.ok?(M.stamp(),this.showToast(v.msg),this.persist(),this.render()):this.showToast(v.msg)}}),t.querySelectorAll("[data-broker]").forEach(u=>{u.onclick=()=>{const[h,b]=u.dataset.broker.split("-").map(Number),v=Ur(this.state,h,b);v.ok?(M.coin(),this.showToast(`买下第 ${h} 层一条情报！`),this.persist(),this.render()):this.showToast(v.err??"无法补缺")}}),t.querySelectorAll("[data-bind-vol]").forEach(u=>{u.onclick=()=>{const h=Number(u.dataset.bindVol),b=Hr(this.state,h);b.ok?(M.stamp(),this.showToast(b.cost?`火漆封册成功（−${b.cost}G）！可在卖情报栏整册高价出售`:"火漆封册成功（消息铺免工费）！"),this.persist(),this.render()):this.showToast(b.err??"装订失败")}}),t.querySelectorAll("[data-capital-act]").forEach(u=>{u.onclick=()=>{const h=u.dataset.capitalAct,b=h==="bribe"?ur(this.state):h==="commission"?hr(this.state):pr(this.state);b.ok?(M.fanfare(),this.showToast(b.msg),this.persist(),this.render()):this.showToast(b.msg)}}),t.querySelectorAll("[data-buy-up]").forEach(u=>{u.onclick=()=>{const h=u.dataset.buyUp,b=Wr(this.state,h,this.meta);b.ok?(M.stamp(),!this.state.skipTutor&&this.state.day===4&&h==="B0"?(this.overlay=null,this.showToast("后门暗窗落成！现在每位客人送塔前都能顺手「押一注」！")):this.showToast("后屋设施落成！"),this.persist(),this.render()):this.showToast(b.err??"无法动工")}}),t.querySelectorAll("[data-sell-up]").forEach(u=>{u.onclick=()=>{const h=Vr(this.state,u.dataset.sellUp,this.meta);h.ok&&(M.coin(),this.showToast(`拆卖设施，收回 +${h.back}G`),this.persist(),this.render())}}),t.querySelectorAll("[data-buy-perk]").forEach(u=>{u.onclick=()=>{const h=sl(this.meta,u.dataset.buyPerk);h.ok?(M.fanfare(),this.showToast("永久传承已激活！"),this.render()):this.showToast(h.err??"无法兑换")}}),t.querySelectorAll("[data-event-act]").forEach(u=>{u.onclick=()=>{const h=Qr(this.state,u.dataset.eventAct);h.ok?(M.stamp(),this.showToast(h.msg),this.persist(),this.render()):this.showToast(h.msg)}}),t.querySelectorAll("[data-bet-audit]").forEach(u=>{u.onclick=()=>{const h=u.dataset.betAudit,b=zn(this.state,h);this.showToast(b.msg),b.ok&&(M.stamp(),this.persist(),this.render())}}),t.querySelectorAll("[data-reserve-stock]").forEach(u=>{u.onclick=h=>{h.stopPropagation();const b=u.dataset.reserveStock,v=Xn(this.state,b);v.ok?(M.coin(),this.showToast(this.state.reservedStockId===b?"已付 10G 留货至明日货架！":"已取消明日留货"),this.persist(),this.render()):this.showToast(v.err??"留货失败")}}),t.querySelectorAll("[data-enc-choice]").forEach(u=>{u.onclick=()=>{const h=sr(this.state,u.dataset.encChoice,this.meta);h.ok?(M.stamp(),this.overlay==="encounter"&&(this.overlay=null),this.showToast(h.msg),this.persist(),this.render()):this.showToast(h.msg)}}),t.querySelectorAll("[data-story-choice]").forEach(u=>{u.onclick=()=>{const h=wr(this.state,u.dataset.storyChoice,this.meta);h.ok?(M.stamp(),this.overlay==="storyBeat"&&(this.overlay=null),this.showToast(h.msg),this.persist(),this.render()):this.showToast(h.msg)}}),t.querySelectorAll("[data-pawn-single]").forEach(u=>{u.onclick=()=>{const h=Number(u.dataset.pawnSingle),b=ti(this.state,h);b.ok&&(M.coin(),this.showToast(`单件清仓【${b.name}】腾出 1 格货架（+${b.goldEarned}G）`),this.persist(),this.render())}}),t.querySelectorAll("[data-uw-order]").forEach(u=>{u.onclick=()=>{const h=Tr(this.state,u.dataset.uwOrder);h.ok?(M.stamp(),this.showToast(h.msg),this.persist(),this.render()):this.showToast(h.msg)}}),t.querySelectorAll("[data-pressure-choice]").forEach(u=>{u.onclick=()=>{const h=Cr(this.state,u.dataset.pressureChoice);h.ok?(M.stamp(),this.overlay==="pressure"&&(this.overlay=null),this.showToast(h.msg),this.persist(),this.render()):this.showToast(h.msg)}}),t.querySelectorAll("[data-gm]").forEach(u=>{u.onclick=()=>this.handleGmCommand(u.dataset.gm)});const c=t.querySelectorAll("[data-gollum-paw]");c.forEach(u=>{u.onclick=()=>{const h=u.dataset.gollumPaw;this.state.gollum.pawTask!==h&&(this.state.gollum.pawTask=h,c.forEach(b=>b.classList.toggle("on",b===u)),M.tick(),this.persist())}});const a=t.querySelectorAll("[data-gollum-tooth]");a.forEach(u=>{u.onclick=()=>{const h=u.dataset.gollumTooth;this.state.gollum.toothTask!==h&&(this.state.gollum.toothTask=h,a.forEach(b=>b.classList.toggle("on",b===u)),M.tick(),this.persist())}}),t.querySelectorAll("[data-buy-ggear]").forEach(u=>{u.onclick=()=>{const h=lr(this.state,u.dataset.buyGgear);h.ok?(M.coin(),this.showToast(`已给小咕噜装备【${h.name}】！`),this.persist(),this.render()):this.showToast(h.err??"购买失败")}}),t.querySelectorAll("[data-bet-opt]").forEach(u=>{u.onclick=()=>{this.betOptIdx=Number(u.dataset.betOpt),M.tick(),this.render()}}),t.querySelectorAll("[data-bet-stake]").forEach(u=>{u.onclick=()=>{this.betStake=Number(u.dataset.betStake),M.tick(),this.render()}}),t.querySelectorAll("[data-zoom-img]").forEach(u=>{u.onclick=h=>{h.stopPropagation();const b=u.dataset.zoomImg;b&&(M.page(),this.openArtLightbox([{kind:"image",src:b,title:u.dataset.zoomTitle||"暗黑木刻画卷",cap:u.dataset.zoomCap||""}],0,u))}}),this.bindPortraitZoomTriggers(t),t.querySelectorAll("[data-dp-tab]").forEach(u=>{u.onclick=()=>{M.page(),this.desktopRightTab=u.dataset.dpTab,this.render()}}),t.querySelectorAll("[data-quick-mem]").forEach(u=>{u.onclick=h=>{h.stopPropagation();const b=this.currentCustomer();if(!b)return;const[v,g]=u.dataset.quickMem.split(":"),m=Number(v),k=Number(g),S=bo(this.state,b,m,k,Math.random,this.meta);S.status==="sold"?(M.quickDeal(),this.pickedUid=null,this.previewFakeLv=null,this.stageSpecialBubble="「老价钱最痛快！包好我这就提走！」",this.showToast(`⚡ 老客记忆价速成交：${S.message}`),S.swapResult&&(S.swapResult.pendingBuyback?(this.pendingBuyback=S.swapResult.pendingBuyback,this.overlay="buyback"):this.showToast(S.swapResult.line)),this.persist(),this.render(),this.showStampFlash("老客熟价")):S.status==="caught"&&S.caughtDetail?(this.caughtInfo=S.caughtDetail,this.overlay="caught",this.persist(),this.render(),this.triggerClimaxFX("busted",S.caughtDetail.title,`风评 −${S.caughtDetail.repLoss} · 封杀 ${S.caughtDetail.banDays} 天`)):S.status==="failed"?(M.fail(),this.salvageCtx={isIntel:!1,uid:m,price:k},this.overlay="salvage",this.persist(),this.render()):this.showToast(S.message)}}),t.querySelectorAll("[data-use-horn]").forEach(u=>{u.onclick=h=>{h.stopPropagation();const b=Number(u.dataset.useHorn),v=ar(this.state,b);v.ok?(M.fanfare(),this.showToast("金牙举起红漆大喇叭沿街叫卖——该货今日身价 +25%！"),this.persist(),this.render()):this.showToast(v.err??"无法使用")}}),t.querySelectorAll("[data-apply-mod]").forEach(u=>{u.onclick=()=>{const[h,b]=u.dataset.applyMod.split(":"),v=Number(h),g=this.state.inv[v],m=(g==null?void 0:g.mod)===b?null:b,k=or(this.state,v,m);k.ok?(M.stamp(),this.showToast(m?`魔改【${vt[m].name}】施工完毕！`:"已卸下魔改"),this.persist(),this.render()):this.showToast(k.err??"魔改失败")}}),t.querySelectorAll("[data-enshrine-uid]").forEach(u=>{u.onclick=()=>{const h=Number(u.dataset.enshrineUid),b=po(this.state,h,this.meta);b.ok?(M.fanfare(),ye(this.meta),this.showToast(`已将 ${b.title} 供奉上墙！全客钱袋+8% · 赔率+15%`),this.persist(),this.render()):this.showToast(b.err??"供奉失败")}}),t.querySelectorAll("[data-pick-stock]").forEach(u=>{u.onclick=()=>{var v;if(u.classList.contains("dis"))return;const h=u.dataset.pickStock,b=!this.state.skipTutor&&(this.state.day===1&&h==="w3"||this.state.day===2&&h==="w6");if(this.morningSelected.has(h)){if(b){this.showToast(`教学首单必带【${((v=E[h])==null?void 0:v.name)??"此装备"}】，不可取消！可再自由挑 1 件或直接开门`);return}this.morningSelected.delete(h)}else this.morningSelected.add(h);M.tick(),this.render()}}),t.querySelectorAll("[data-open-cust]").forEach(u=>{u.onclick=()=>{const h=Number(u.dataset.openCust),b=this.state.customers[h];if(!b||b.done)return;if(u.classList.contains("dim")){this.showToast("先招待排在最前面的那一位客人");return}M.door(),b.trait==="自负"&&Et(this.state,b);const v=$e(this.state,b);v&&v.appears<=1||b.returning||b.champ?(this.guestCardTargetIdx=h,this.overlay="guestCard",this.render()):this.openServeScreen(h)}}),t.querySelectorAll("[data-serve-tab]").forEach(u=>{u.onclick=()=>{const h=u.dataset.serveTab;if(h==="intel"&&Je(this.state)){this.showToast("第 1 天先把货卖明白 —— 明天解锁卖情报");return}M.page(),this.serveTab=h,this.pickedUid=null,this.previewFakeLv=null,this.pickedIntel=null,this.fakeIntelToggle=!1,this.stageSpecialBubble=null,this.render()}}),t.querySelectorAll("[data-pick-uid]").forEach(u=>{u.onclick=()=>{if(u.classList.contains("dis"))return;const h=Number(u.dataset.pickUid),b=this.currentCustomer();if(b){if(this.stageSpecialBubble=null,this.pickedUid===h)this.pickedUid=null,this.previewFakeLv=null;else{this.pickedUid=h,this.previewFakeLv=re(this.state,h);const v=this.withPreviewFake(h,()=>Se(this.state,b,h));this.sliderPrice=v?se(v.basePrice,v.minPrice,v.maxPrice):10}M.tick(),this.render()}}}),t.querySelectorAll("[data-craft]").forEach(u=>{u.onclick=()=>{const[h,b]=u.dataset.craft.split(":"),v=Number(h),g=Number(b);this.previewFakeLv=g,M.tick();const m=this.currentCustomer();if(m){const k=this.withPreviewFake(v,()=>Se(this.state,m,v));k&&(this.sliderPrice=se(k.basePrice,k.minPrice,k.maxPrice))}this.render()}});const d=t.querySelector("#pdSlider");d&&(d.oninput=()=>{var b;const u=Number(d.value);this.sliderPrice=u,Math.abs(u-this.lastTickPrice)>=4&&(M.tick(),this.lastTickPrice=u);const h=this.currentCustomer();if(h&&this.pickedUid!==null){const v=this.withPreviewFake(this.pickedUid,()=>Se(this.state,h,this.pickedUid));if(v){const g=Nt(v,u),m=t.querySelector("#pdPriceNum"),k=t.querySelector("#pdBand"),S=t.querySelector("#stageBubble"),L=t.querySelector("#stageCharWrap"),C=t.querySelector("#brassScaleWrap"),G=t.querySelector('[data-action="dealGoods"]');if(!this.d1DraggedSlider&&!this.state.skipTutor&&this.state.day===1){this.d1DraggedSlider=!0;const y=t.querySelector("#pdSliderBox");y==null||y.classList.remove("tut-spotlight","pulse"),(b=t.querySelector("#pdSlideHint"))==null||b.remove();const _=t.querySelector("#guideHintText");_&&(_.textContent="教学 5/6：看到客人脸色随报价变化了吧？选好价格点高亮的【盖章成交】！"),G&&!v.skint&&(G.disabled=!1,G.classList.remove("tut-dim"),G.classList.add("tut-spotlight","pulse"))}if(m&&(m.textContent=`${u}G`),k&&(k.textContent=g.bandLabel,k.className=`pd-band ${g.zone}`),S&&(S.textContent=g.line),L&&(L.innerHTML=ro(h.cls,h.trait,g.mood)),C){const y=v.basePrice>0?u/v.basePrice:1,_=se(Math.round((y-1)*26),-16,18),D=g.zone==="angry"||g.zone==="insulted"||g.zone==="walkout"||g.zone==="skint";C.innerHTML=ao(_,D)}if(G&&!v.skint&&!G.disabled){const y=re(this.state,this.pickedUid),_=this.previewFakeLv??y,D=_>0&&_!==y?Zt(this.state,_).total:0;G.textContent=`盖章成交 · ${u}G${D>0?`（含工费−${D}G）`:"（概不退换）"}`}}}}),t.querySelectorAll("[data-quick-k]").forEach(u=>{u.onclick=()=>{const h=this.currentCustomer();if(!h||this.pickedUid===null)return;const b=this.withPreviewFake(this.pickedUid,()=>Se(this.state,h,this.pickedUid));b&&(this.d1DraggedSlider=!0,this.sliderPrice=se(Math.round(b.basePrice*Number(u.dataset.quickK)),b.minPrice,b.maxPrice),M.tick(),this.render())}}),t.querySelectorAll("[data-quick-abs]").forEach(u=>{u.onclick=()=>{const h=this.currentCustomer();if(!h||this.pickedUid===null)return;const b=this.withPreviewFake(this.pickedUid,()=>Se(this.state,h,this.pickedUid));b&&(this.sliderPrice=se(Number(u.dataset.quickAbs),b.minPrice,b.maxPrice),M.tick(),this.render())}}),t.querySelectorAll("[data-pick-intel]").forEach(u=>{u.onclick=()=>{const[h,b,v]=u.dataset.pickIntel.split(":"),g=Number(b),m=Number(v),k=h==="v";this.pickedIntel&&this.pickedIntel.floor===g&&this.pickedIntel.idx===m&&this.pickedIntel.isVol===k?this.pickedIntel=null:(this.pickedIntel={floor:g,idx:m,isVol:k},this.fakeIntelToggle=!1,this.intelTierIdx=1),M.tick(),this.render()}});const p=t.querySelector("#chkFakeIntel");p&&(p.onchange=()=>{this.fakeIntelToggle=p.checked,M.tick(),this.render()}),t.querySelectorAll("[data-intel-tier]").forEach(u=>{u.onclick=()=>{u.classList.contains("off")||(this.intelTierIdx=Number(u.dataset.intelTier),M.tick(),this.render())}}),t.querySelectorAll("[data-salvage]").forEach(u=>{u.onclick=()=>this.handleSalvage(u.dataset.salvage)}),t.querySelectorAll("[data-buyback]").forEach(u=>{u.onclick=()=>{if(this.pendingBuyback){const h=u.dataset.buyback==="yes";Nn(this.state,this.pendingBuyback,h),this.showToast(h?"已半价回购旧货":"旧货已放弃"),this.pendingBuyback=null}this.overlay=null,this.persist(),this.render()}}),t.querySelectorAll("[data-rent-pick]").forEach(u=>{u.onclick=()=>{u.style.opacity!=="0.4"&&(this.rentChoice=u.dataset.rentPick,M.tick(),this.render())}}),t.querySelectorAll("[data-action]").forEach(u=>{u.onclick=h=>{h.stopPropagation(),this.handleAction(u.dataset.action)}})}openServeScreen(t){const s=this.state.customers[t];if(s){if(this.servingIdx=t,this.serveTab="goods",this.pickedUid=null,this.previewFakeLv=null,this.pickedIntel=null,this.fakeIntelToggle=!1,this.stageSpecialBubble=null,this.overlay=null,this.state.nextPurseBonus>0&&s.spent===0&&(s.purse=Math.round(s.purse*(1+this.state.nextPurseBonus)),this.state.nextPurseBonus=0,this.showToast("老主顾口碑生效，这位客人多带了一成金币！")),this.state.seenT[s.trait]=(this.state.seenT[s.trait]??0)+1,this.state.seenC[s.cls]=(this.state.seenC[s.cls]??0)+1,We(this.state,`${s.trait}:carry`),!this.state.skipTutor&&this.state.day===3&&t===0){const i=ne(this.state).find(o=>o.id==="w1");if(i){this.pickedUid=i.uid,this.previewFakeLv=re(this.state,i.uid);const o=Se(this.state,s,i.uid);o&&(this.sliderPrice=o.basePrice)}}this.render()}}handleSalvage(t){var n;const s=this.currentCustomer(),i=this.salvageCtx;if(!s||!i)return;if(t==="letgo"){this.overlay=null,this.salvageCtx=null,dt(s)||(ms(this.state,s),this.servingIdx=null,this.showToast("他空手推门走了")),this.persist(),this.render();return}const o=i.isIntel?Nr(this.state,s,i.floor,i.idx,!!i.isVol):t==="intimidate"?Ir(this.state,s,i.uid,i.price,Math.random,this.meta):t==="yield"?qr(this.state,s,i.uid,Math.random,this.meta):Or(this.state,s,i.uid,i.price,Math.random,this.meta);if(this.salvageCtx=null,o.status==="sold"){if(M.coin(),this.pickedUid=null,this.previewFakeLv=null,this.pickedIntel=null,this.overlay=null,o.revealedName){const l=$e(this.state,s);l&&(this.stageSpecialBubble=Rt.谨慎.line.replace(/\{name\}/g,l.name),this.showToast(`他买完消息一紧张说漏了嘴 —— 原来叫【${l.name}】！`))}else this.showToast(o.message);(n=o.swapResult)!=null&&n.pendingBuyback&&(this.pendingBuyback=o.swapResult.pendingBuyback,this.overlay="buyback")}else o.status==="caught"&&o.caughtDetail?(M.fail(),this.pickedUid=null,this.previewFakeLv=null,this.pickedIntel=null,this.caughtInfo=o.caughtDetail,this.overlay="caught"):(M.fail(),this.overlay=null,this.showToast(o.message),dt(s)||(ms(this.state,s),this.servingIdx=null));this.persist(),this.render()}handleAction(t){var i,o,n,l,r,c;const s=this.state;if(t==="continueRun"){const a=go();a&&(this.state=a,this.state.phase==="morning"&&(this.state.morningStockIds?this.morningStock=this.state.morningStockIds.map(d=>E[d]).filter(d=>!!d):(this.morningStock=Yo(this.state,this.meta),this.state.morningStockIds=this.morningStock.map(d=>d.id)),this.morningSelected.clear()),M.door(),this.render());return}if(t==="startNew"){ct();const a=[...this.selectedContracts];if(this.state=Ce(this.meta,this.skipTutorDraft,this.selectedStyle,a),this.gollumDayLogs=[],this.d1DraggedSlider=!1,this.nudgeBook=!1,this.nudgeLog=!1,!this.state.skipTutor){this.prologueStep=0,this.state.phase="prologue",M.page(),this.render();return}const d=Ne(this.state,this.meta);this.morningStock=d.stock,this.morningSelected.clear(),M.door(),this.persist(),this.render();return}if(t==="pawnCheapest"){const a=Kr(s);a.ok&&(M.coin(),this.showToast(`清理【${a.name}】腾出 1 格货架（+${a.goldEarned}G）`),this.persist(),this.render());return}if(t==="buyMysterySack"){const a=Jn(s);a.ok?(M.fanfare(),this.showToast(a.msg),this.persist(),this.render()):this.showToast(a.msg);return}if(t==="haggleMerchant"){const a=er(s,this.morningStock);if(this.showToast(a.msg),a.ok){a.success?M.coin():M.fail();for(const d of[...this.morningSelected])this.morningStock.some(p=>p.id===d)||this.morningSelected.delete(d);this.persist(),this.render()}return}if(t==="confirmBet"){const a=this.currentCustomer();if(!a)return;const d=wt(s.day,zt(s,a),Ct(s,a)),p=Ms(s,a,d.min),f=p[Math.min(this.betOptIdx,p.length-1)];if(!f)return;const u=Wn(s,a,f,this.betStake);u.ok?(M.coin(),this.overlay=null,s.day===4&&(s.tutDone.d4BetGuided=!0),this.showToast(`暗窗押注成功：「${f.label}」${this.betStake}G × ${f.odds}`),this.persist(),this.render()):this.showToast(u.err??"下注失败");return}if(t==="offerLoan"){const a=this.currentCustomer();if(!a||this.pickedUid===null)return;const d=Fr(s,a,this.pickedUid);d.status==="sold"?(M.stamp(),this.pickedUid=null,this.previewFakeLv=null,this.showToast(d.message),this.persist(),this.render()):this.showToast(d.message);return}if(t==="nextPrologue"){if(this.prologueStep<2){this.prologueStep++,M.page(),this.render();return}const a=Ne(this.state,this.meta);this.morningStock=a.stock,this.morningSelected.clear(),M.stamp(),this.persist(),this.render();return}if(t==="skipPrologue"){const a=Ne(this.state,this.meta);this.morningStock=a.stock,this.morningSelected.clear(),M.door(),this.persist(),this.render();return}if(t==="finishMorning"){const a=Er(s,[...this.morningSelected]);if(!a.ok){this.showToast(a.err??"进货失败");return}this.morningSelected.clear(),M.coin(),a.bonusItemName&&this.showToast(`买满 2 件！货郎免费送了 1 件【${a.bonusItemName}】`),(i=s.salon)!=null&&i.unlocked&&!s.salon.comicShown?(this.overlayOrigin={x:50,y:38},this.overlay="veraComic",M.door()):(o=s.underworld)!=null&&o.comicPending?(this.overlayOrigin={x:50,y:38},this.overlay="thirdGollumComic",M.door()):s.activeStoryBeat&&!s.activeStoryBeat.resolved?(this.overlayOrigin={x:50,y:40},this.overlay="storyBeat",M.door()):s.pressureEvent&&!s.pressureEvent.resolved?(this.overlayOrigin={x:50,y:40},this.overlay="pressure",M.fail()):s.dailyEncounter&&!s.dailyEncounter.resolved&&(this.overlayOrigin={x:50,y:42},this.overlay="encounter",M.door()),this.persist(),this.render();return}if(t==="finishVeraComic"){s.salon&&(s.salon.comicShown=!0),this.overlay="salon",M.page(),this.persist(),this.render();return}if(t==="giveVeraInvite"){const a=this.currentCustomer();if(!a)return;const d=Ji(s,a);if(!d.ok){this.showToast(d.err??"无法递出邀请函");return}M.veraKiss(),this.stageSpecialBubble=d.quote??"「这、这是绯红阁的亲笔邀函？！掌柜，快挑家伙！」",this.showToast(`💋 ${d.effectTitle}：${d.effectDesc}`),this.persist(),this.render();return}if(t==="finishThirdGollumComic"){s.underworld&&(s.underworld.comicPending=!1,s.underworld.comicSeen=!0),this.overlay="underworld",M.page(),this.persist(),this.render();return}if(t==="serveTea"){const a=this.currentCustomer();if(!a)return;const d=nr(s,a);d.ok?(M.door(),this.stageSpecialBubble=d.revealedName?`「哈哈，好茶！行不更名坐不改姓，在下【${d.revealedName}】，掌柜今天给个痛快价！」`:"「这壶红茶真顺口！掌柜实在，买卖好商量！」",this.showToast(d.msg),this.persist(),this.render()):this.showToast(d.msg);return}if(t==="claimFlavor"){const a=br(s);a.ok&&(M.coin(),this.overlay==="flavorDetail"&&(this.overlay=null),this.showToast(a.msg),this.persist(),this.render());return}if(t==="skipAllTutor"){s.skipTutor=!0,M.page(),this.showToast("已关闭强制步骤指引，现在可以自由经营！"),this.persist(),this.render();return}if(t==="claimAntic"){const a=gr(s);a.ok&&(((n=s.gollumAntic)==null?void 0:n.rewardKind)==="gold"?M.coin():((l=s.gollumAntic)==null?void 0:l.rewardKind)==="scrap"||((r=s.gollumAntic)==null?void 0:r.rewardKind)==="rep"?M.stamp():M.tick(),this.showToast(a.msg),this.persist(),this.render());return}if(t==="enterServe"&&this.guestCardTargetIdx!==null){const a=this.guestCardTargetIdx;this.guestCardTargetIdx=null,this.openServeScreen(a);return}if(t==="serveBack"){this.servingIdx=null,this.pickedUid=null,this.previewFakeLv=null,this.pickedIntel=null,this.stageSpecialBubble=null,M.page(),this.render();return}if(t==="unpick"){this.pickedUid=null,this.previewFakeLv=null,this.pickedIntel=null,this.render();return}if(t==="refuseCust"){const a=this.currentCustomer();if(!a)return;const d=ms(s,a);if(d.blocked){this.showToast("他已经成交了，请直接点「送客进塔」！");return}this.servingIdx=null,this.pickedUid=null,this.previewFakeLv=null,this.pickedIntel=null,this.stageSpecialBubble=null,M.page(),this.showToast(d.empty?"货架空空，他自行离去":d.free?"客气地请走了这位客人":"撵走客人 · 风评 −1"),this.persist(),this.render();return}if(t==="dealGoods"){const a=this.currentCustomer();if(!a||this.pickedUid===null)return;const d=this.pickedUid,p=re(s,d),f=this.previewFakeLv??p;if(f!==p){const h=Pr(s,d,f);if(!h.ok){this.showToast(h.err??"工艺费不足");return}}const u=bo(s,a,d,this.sliderPrice,Math.random,this.meta);if(u.status==="sold"){M.stamp(),window.setTimeout(()=>M.coin(),90),this.pickedUid=null,this.previewFakeLv=null,this.stageSpecialBubble=null,this.showToast(u.message),u.swapResult&&(u.swapResult.pendingBuyback?(this.pendingBuyback=u.swapResult.pendingBuyback,this.overlay="buyback"):this.showToast(u.swapResult.line)),this.persist(),this.render(),this.showStampFlash("概不退换");return}else if(u.status==="caught"&&u.caughtDetail){this.pickedUid=null,this.previewFakeLv=null,this.caughtInfo=u.caughtDetail,this.overlay="caught",this.persist(),this.render(),this.triggerClimaxFX("busted",u.caughtDetail.title,`风评 −${u.caughtDetail.repLoss} · 封杀 ${u.caughtDetail.banDays} 天`);return}else u.status==="failed"?(M.fail(),this.salvageCtx={isIntel:!1,uid:d,price:this.sliderPrice},this.overlay="salvage"):this.showToast(u.message);this.persist(),this.render();return}if(t==="dealIntel"){const a=this.currentCustomer();if(!a||!this.pickedIntel)return;const{floor:d,idx:p,isVol:f}=this.pickedIntel,u=Rr(s,a,d,p,f,this.fakeIntelToggle,this.intelTierIdx,Math.random,this.meta);if(u.status==="sold")if(M.coin(),this.pickedIntel=null,this.fakeIntelToggle=!1,u.revealedName){const h=$e(s,a);h&&(this.stageSpecialBubble=Rt.谨慎.line.replace(/\{name\}/g,h.name),this.showToast(`他买完消息一紧张说漏了嘴 —— 原来叫【${h.name}】！`))}else this.showToast(u.message);else u.status==="caught"&&u.caughtDetail?(M.fail(),this.pickedIntel=null,this.fakeIntelToggle=!1,this.caughtInfo=u.caughtDetail,this.overlay="caught"):u.status==="failed"?(M.fail(),this.salvageCtx={isIntel:!0,floor:d,idx:p,isVol:f,price:u.price},this.overlay="salvage"):this.showToast(u.message);this.persist(),this.render();return}if(t==="sendExped"){const a=this.currentCustomer();if(!a||!dt(a))return;const d=jr(s,a,Math.random,this.meta);d.gainedIntelFloor&&!s.nudgedCodex&&(this.nudgeBook=!0,s.nudgedCodex=!0),this.expedOut=d,this.expedCust=a,this.expedStepShown=0,this.expedSpeed=M.defaultExpedSpeed,this.servingIdx=null,this.pickedUid=null,this.pickedIntel=null,s.phase="exped",this.persist(),this.render(),this.startExpedAnimation();return}if(t==="expedSpeed"){this.expedSpeed=this.expedSpeed===1?2:this.expedSpeed===2?3:1,this.render();return}if(t==="expedSkip"){this.expedTimer&&window.clearTimeout(this.expedTimer),this.expedOut&&(this.expedStepShown=this.expedOut.steps.length,this.render(),this.fireExpedFinaleClimax(this.expedOut));return}if(t==="expedDone"){const a=this.expedOut;if(this.expedOut=null,this.expedCust=null,s.phase="counter",a&&!a.alive&&a.recoveredUids.length>0&&!s.tutDone.firstRecover&&!s.skipTutor)s.tutDone.firstRecover=!0,this.nudgeLog=!0,this.epiphanyContent={tag:"开 窍 了",title:"他死了。你的剑回来了！",body:`卖货钱进了腰包、小咕噜又把【沾灰回收】的铁剑扒了回来，还白捡 <b>+${a.dropGold}G</b> 掉落和一条怪物情报！<br><br>现在这把沾着灰的剑正躺回你货架上 —— <b>再卖给下一位倒霉蛋，一把剑赚两份钱！</b><br><br><span class="dim-note">提示：顶栏闪光的「账」可以数钱，「册」能查看他到底是怎么死的。</span>`},this.overlay="epiphany";else if(a&&a.alive&&!a.fled&&!a.escaped&&!a.champWin&&!s.tutDone.firstAliveSting&&!s.skipTutor)s.tutDone.firstAliveSting=!0,this.epiphanyContent={tag:"亏 大 发 了",title:"活着走出来 ≠ 你赢了！",body:"小咕噜在后门搜了一圈，一根毛也没找着 —— <b>他活着带走了你的装备，你再也收不回来卖第二遍了。</b><br><br>想在这条街活下去，前期别太实诚。顺便去顶栏「册」里看看他的脾气，摸清为什么他没死在里面。"},this.overlay="epiphany";else if(a!=null&&a.champHint3)this.epiphanyContent={tag:"账 本 边 上",title:"他已经连着活了三回……",body:"一直把客人送去死，真的是这家黑店的终点吗？<br><br>「连着五次携装活着回来的人，能踏进第 10 层深渊。」<br>你已经放他活着走出去了三趟 —— 下一趟，你打算继续保他，还是宰他？"},this.overlay="epiphany";else if(a!=null&&a.champSealed){const d=s.champ?Bt(s,s.champ.rid):void 0;this.epiphanyContent={tag:"五 连 胜 · 封 存",title:"候补冠军已登记",body:`你在账本边角冷冷记了一笔：<b>${w(Dt(d))}</b> 连胜五回。<br><br><span class="gold">他将闭门修整，直到第 ${_s} 天深渊裂开时归店购买决战装备。</span>`},this.overlay="epiphany"}this.persist(),this.render();return}if(t==="askCloseDay"){s.customers.filter(d=>!d.done).length>0?(this.overlayOrigin={x:50,y:82},this.overlay="confirmClose",this.render()):(this.gollumDayLogs=vo(s),this.dayBookAnimPending=!0,M.page(),this.persist(),this.render());return}if(t==="confirmCloseDay"){this.overlay=null,this.gollumDayLogs=vo(s),this.dayBookAnimPending=!0,M.page(),this.persist(),this.render();return}if(t==="pawnStock"){const a=Zr(s);a.count>0&&(M.coin(),this.showToast(`行商收走 ${a.count} 件存货 · +${a.goldEarned}G · 风评 −1`),this.persist(),this.render());return}if(t==="nextDay"){const a=this.root.querySelector("#dayBookSheet"),d=()=>{const p=il(s,this.meta);p.nextPhase==="morning"&&p.stock?(this.morningStock=p.stock,this.morningSelected.clear(),p.giftIntel&&this.showToast("昨夜抬尸人在后门丢下一条石像鬼情报！"),s.day===27&&(this.epiphanyContent={tag:"塔 在 震 动",title:"明天，第 10 层开启",body:"昨夜高塔深处轰鸣了一整夜。明天第 28 天，深渊之门即将洞开。"},this.overlay="epiphany")):p.nextPhase==="rent"&&(this.rentChoice=Yt(s)?"vera_blackmail":"pay"),M.door(),this.persist(),this.render()};a&&!a.classList.contains("folding")?(M.page(),a.classList.remove("unfolding"),a.classList.add("folding"),window.setTimeout(d,240)):d();return}if(t==="confirmRent"){const a=this.rentChoice==="vera_blackmail",d=Yr(s,this.rentChoice);if(d.status==="bust"){M.fail(),this.render();return}if(M.coin(),this.showToast(d.status==="paid"?a?`🏮 亮出霍克绯红赊账条！6 折交清房租 −${d.due}G`:`交清房租 −${d.due}G`:`宽限欠租，滚利至 ${d.debtAfter}G`),s.day>=30){Gt(s,!1,this.meta),M.fanfare(),this.render();return}const p=Ne(s,this.meta);this.morningStock=p.stock,this.morningSelected.clear(),this.persist(),this.render();return}if(t==="openShareCard"){const a=Gt(s,s.ending==="bust",this.meta),d=((c=je.find(u=>u.id===s.originStyle))==null?void 0:c.name)??"经典黑店",p=ts(s,this.meta),f=fo(s,a.id,a.codexTotal);this.shareCardDataUrl=Bl({season:s.season,endingName:a.def.name,endingHint:a.def.hint,styleName:d,cash:s.cash,rep:s.rep,codexTotal:a.codexTotal,upTotal:a.upTotal,betProfitTotal:s.betProfitTotal,cluesCount:p,card:f}),this.overlayOrigin={x:50,y:50},this.overlay="shareCard",M.stamp(),this.render();return}t==="restartSeason"&&(nl(s,this.meta),this.savedRunExists=!1,this.state=Ce(this.meta,this.skipTutorDraft,this.selectedStyle,[...this.selectedContracts]),this.gollumDayLogs=[],M.page(),this.render())}handleGmCommand(t){var o,n,l;if(t==="resetSeason1"){ct(),this.savedRunExists=!1,this.meta=nt(),ye(this.meta),this.skipTutorDraft=!1,this.selectedStyle="classic",this.selectedContracts.clear(),this.servingIdx=null,this.pickedUid=null,this.previewFakeLv=null,this.pickedIntel=null,this.overlay=null,this.state=Ce(this.meta,!1,"classic",[]),this.state.phase="boot",M.page(),this.showToast("已返回第 1 周目全新开局！点「推门营业」可完整体验开场与全部新手教学。"),this.render();return}if(t==="cleanSeason2"){ct(),this.savedRunExists=!1,this.meta.totalSeasons=Math.max(1,this.meta.totalSeasons),this.meta.seasonNum=2,this.meta.legacyPoints=Math.max(4,this.meta.legacyPoints),this.meta.unlockedStyles={...this.meta.unlockedStyles,classic:!0,fake_lord:!0},this.meta.thirdGollumUnlocked=!1,this.meta.totalDragsAllTime=0,ye(this.meta),this.skipTutorDraft=!0,this.servingIdx=null,this.pickedUid=null,this.previewFakeLv=null,this.pickedIntel=null,this.overlay=null,this.state=Ce(this.meta,!0,this.selectedStyle,[...this.selectedContracts]),this.state.phase="boot",M.fanfare(),this.showToast("已进入第 2 周目（自动关闭新手教学）！点「推门营业」从第 1 天正常开荒，第 6 天自然揭秘老三！"),this.render();return}if(t==="cleanSeason3"){ct(),this.savedRunExists=!1,this.meta.totalSeasons=Math.max(2,this.meta.totalSeasons),this.meta.seasonNum=3,this.meta.legacyPoints=Math.max(8,this.meta.legacyPoints),this.meta.unlockedStyles={...this.meta.unlockedStyles,classic:!0,fake_lord:!0,bookie:!0},this.meta.thirdGollumUnlocked=!1,this.meta.veraUnlocked=!1,this.meta.totalDragsAllTime=0,ye(this.meta),this.skipTutorDraft=!0,this.servingIdx=null,this.pickedUid=null,this.previewFakeLv=null,this.pickedIntel=null,this.overlay=null,this.state=Ce(this.meta,!0,this.selectedStyle,[...this.selectedContracts]),this.state.phase="boot",M.fanfare(),this.showToast("已进入第 3 周目（免教学 · 租×1.45）！点「推门营业」开荒：第 3 天红灯沙龙头牌薇拉上门，第 6 天鬼舌现身！"),this.render();return}if(t==="season3Vera"){if(this.state.phase==="boot"||this.state.phase==="prologue"||this.state.phase==="end"){this.meta.totalSeasons=Math.max(2,this.meta.totalSeasons),this.meta.seasonNum=Math.max(3,this.meta.seasonNum),this.meta.veraUnlocked=!0,this.state=Ce(this.meta,!0,this.selectedStyle,[...this.selectedContracts]),this.state.day=3,this.state.cash=Math.max(this.state.cash,1100),this.state.up.B0=!0;const c=Ne(this.state,this.meta);this.morningStock=c.stock,this.morningSelected.clear(),this.state.phase="counter";for(const a of["w3","w6","a2","a3"]){const d=E[a];if(d){const p=++this.state.uidSeq;this.state.inv[p]={uid:p,id:d.id,dur:d.dur,fake:0,out:!1,origin:"bought",boughtDay:this.state.day},this.state.seenW[d.id]=!0}}}const r=nn(this.state,this.meta);ye(this.meta),this.persist(),M.fanfare(),this.overlay="veraComic",this.showToast(r),this.render();return}if(t==="grantVeraKit"){const r=this.state,c=xe(r);c.unlocked=!0,c.comicShown=!0,c.invites=Math.min(Te,c.invites+1),c.blackmail=Math.min(He,c.blackmail+1),c.lastInviteDay=r.day,this.meta.veraUnlocked=!0,ye(this.meta),this.persist(),M.fanfare(),this.showToast(`💋 GM 赐予薇拉套装！现存邀请函 ${c.invites}/${Te} 封 · 黑料 ${c.blackmail}/${He} 份！`),this.render();return}if(t==="season2Ghost"){if(this.state.phase==="boot"||this.state.phase==="prologue"||this.state.phase==="end"){this.meta.totalSeasons=Math.max(1,this.meta.totalSeasons),this.meta.seasonNum=Math.max(2,this.meta.seasonNum),this.meta.thirdGollumUnlocked=!0,this.state=Ce(this.meta,!0,this.selectedStyle,[...this.selectedContracts]),this.state.day=6,this.state.cash=Math.max(this.state.cash,1200),this.state.up.B0=!0;const c=Ne(this.state,this.meta);this.morningStock=c.stock,this.morningSelected.clear(),this.state.phase="counter";for(const a of["w6","w7","a3","c4"]){const d=E[a];if(d){const p=++this.state.uidSeq;this.state.inv[p]={uid:p,id:d.id,dur:d.dur,fake:0,out:!1,origin:"bought",boughtDay:this.state.day},this.state.seenW[d.id]=!0}}}const r=mo(this.state,this.meta);ye(this.meta),this.persist(),M.fanfare(),this.overlay="thirdGollumComic",this.showToast(r),this.render();return}const s=this.state,i=s.phase!=="boot"&&s.phase!=="prologue"&&s.phase!=="end";if(t==="nextDay"){if(!i){this.showToast("请先进入营业对局后再推进天数！");return}if(s.day>=St){this.showToast(`当前已是本季最后一天（第 ${St} 天）！`);return}s.day+=1;const r=Ne(s,this.meta);this.morningStock=r.stock,this.morningSelected.clear(),this.servingIdx=null,this.pickedUid=null,this.overlay=null,M.door(),this.showToast(`GM 已推进至第 ${s.day} 天清晨！`),this.persist(),this.render();return}if(t==="rerollUwOrders"){(o=s.underworld)!=null&&o.unlocked||mo(s,this.meta),Zs(s),ye(this.meta),this.persist(),M.page(),this.overlay="underworld",this.showToast("已重新刷出今日鬼舌怪物密单！"),this.render();return}if(t==="allKnowledge"){const r=Gr(s,this.meta);ye(this.meta),this.persist(),M.fanfare(),this.showToast(r),this.render();return}if(t==="triggerPressure"){s.lastPressureDay=-99,s.activeStoryBeat=null;const r=s.day,c=s.cash;s.day<7&&(s.day=10),s.cash<1800&&(s.cash=2200),s.pressureEvent=Ko(s,()=>.01),s.day=r,s.cash=Math.max(c,s.cash),s.pressureEvent&&(this.overlay="pressure",M.fail(),this.showToast("外部强权敲门事件已立刻触发！")),this.persist(),this.render();return}if(t==="triggerFlavorEvent"){if(!i){this.showToast("请先进入营业对局后再触发微剧场 / 连载！");return}const r=s.day,c=s.skipTutor;s.skipTutor=!0;let a=null;for(const d of[7,9,10,12,14,15,19,20,22,25,26,27])if(s.day=d,a=Zo(s),a)break;if(a)s.day=r,s.skipTutor=c,s.activeStoryBeat=a,this.overlay="storyBeat",M.page(),this.showToast(`已触发连载剧情：【${a.npcName} · ${a.chapterTitle}】`);else{s.day=Math.max(8,r);const d=Vo(s,()=>.05);s.day=r,s.skipTutor=c,d?(s.dailyEncounter=d,this.overlay="encounter",M.page(),this.showToast(`已触发柜台微剧场：【${d.title}】`)):this.showToast("当前微剧场与连载均已看遍！")}this.persist(),this.render();return}if(t==="cash1000"||t==="cash5000"){const r=t==="cash5000"?5e3:1e3;s.cash+=r,M.coin(),this.showToast(`GM 发放 +${r}G`),this.persist(),this.render();return}if(t==="rep85"||t==="rep20"||t==="rep15"){s.rep=t==="rep85"?85:t==="rep15"?15:20,M.tick(),this.showToast(`GM 风评已设为 ${s.rep}${s.rep<=25?"（极恶黑店路线生效）":""}`),this.persist(),this.render();return}if(t==="buildAllUpgrades"){for(const r of ot)s.up[r.id]=!0;s.fakeUnlocked={1:!0,2:!0,3:!0},s.tutDone.d4BetGuided=!0,M.fanfare(),this.showToast(`GM 已一键建满全部 ${ot.length} 项后屋建筑（含赌坊、茶座、验尸房与全套手艺）！`),this.persist(),this.render();return}if(t==="grantGearPack"){const r=["w10","w7","a5","c2","c6"];for(const c of r){const a=E[c];if(!a)continue;const d=++s.uidSeq;s.inv[d]={uid:d,id:a.id,dur:a.dur,fake:0,out:!1,origin:"bought",boughtDay:s.day},s.seenW[a.id]=!0}M.coin(),this.showToast("GM 发放高阶装备包（符文长剑 / 冰晶法杖 / 秘银胸甲 / 护盾符 / 传送卷轴）至货架！"),this.persist(),this.render();return}if(t==="spawnBlood"||t==="enshrineBloodNow"){const r=["w6","w3","w7","w9","w14"],c=new Set([...s.enshrined.map(u=>u.id),...Object.values(s.inv).filter(u=>(u.bloodStage??0)>=2).map(u=>u.id)]),a=r.find(u=>!c.has(u))??r[s.uidSeq%r.length],d=E[a]??E.w6,p=++s.uidSeq,f=["铁牙格鲁","独眼罗杰","断剑杰克","酸嘴沃尔"];if(s.inv[p]={uid:p,id:d.id,dur:Math.max(3,d.dur),fake:0,out:!1,origin:"recovered",recycledCount:4,kills:4,bloodStage:2,victims:f},s.seenW[d.id]=!0,this.meta.everAwakenedWeapon=!0,this.meta.unlockedStyles.blade_smith=!0,this.meta.bloodCollection||(this.meta.bloodCollection={}),this.meta.bloodCollection[d.id]={id:d.id,name:d.name,bestKills:Math.max(4,((n=this.meta.bloodCollection[d.id])==null?void 0:n.bestKills)??0),firstSeason:((l=this.meta.bloodCollection[d.id])==null?void 0:l.firstSeason)??s.season,victims:f},t==="enshrineBloodNow"){const u=po(s,p,this.meta);ye(this.meta),this.persist(),u.ok?(M.fanfare(),this.overlay=null,this.showToast(`GM 已将 4 杀传世凶器 ${u.title} 直接挂上柜台墙！快看店堂背景展壁！`)):this.showToast(`凶器已放货架（${u.err??"展墙已满"}）`),this.render();return}ye(this.meta),M.fanfare(),this.showToast(`GM 发放 4 杀传世凶器【嗜血·${d.name}】至货架！可卖客看血红特效，或进图鉴→凶器挂墙！`),this.persist(),this.render();return}if(t==="giveCustomOrder"){const r=s.customers.find(a=>!a.done);if(!r){this.showToast("请先进入柜台开张后再给客人挂定制单！");return}const c=Jt[Math.floor(Math.random()*Jt.length)];r.customOrder={...c,fulfilled:!1},r.purse=Math.round(r.purse*1.35)+80,M.stamp(),this.overlay=null,this.showToast(`已给第一位客人挂上奇葩定制【${c.title}】！`),this.persist(),this.render();return}if(t==="unlockStyles"){this.meta.totalSeasons=Math.max(1,this.meta.totalSeasons),this.meta.unlockedStyles={classic:!0,fake_lord:!0,bookie:!0,blade_smith:!0},ye(this.meta),M.fanfare(),this.showToast("已永久解锁全部 4 大流派！"),this.render();return}if(t.startsWith("jump")){const r=Number(t.replace("jump",""));if(r>=1&&r<=30){(s.phase==="boot"||s.phase==="prologue"||s.phase==="end")&&(this.state=Ce(this.meta,!0,this.selectedStyle,[...this.selectedContracts])),this.state.day=r,this.state.skipTutor=!0;const c=Ne(this.state,this.meta);this.morningStock=c.stock,this.morningSelected.clear(),this.servingIdx=null,this.overlay=null,M.door(),this.showToast(`GM 已跳转至第 ${r} 天清晨！`),this.persist(),this.render()}}}bindPortraitZoomTriggers(t){t.querySelectorAll("[data-zoom-album]").forEach(s=>{s.onclick=i=>{i.stopPropagation();const o=s.dataset.zoomAlbum;if(!o)return;const n=xn(o);if(!(n!=null&&n.length))return;M.page();const l=Number(s.dataset.zoomPage??0)||0;this.openArtLightbox(n,l,s)}}),t.querySelectorAll("[data-zoom-portrait]").forEach(s=>{s.onclick=i=>{i.stopPropagation();const o=s.dataset.zoomPortrait;if(!o)return;const n=yn(o);n&&(M.page(),this.openArtLightbox([n],0,s))}})}openArtLightbox(t,s=0,i){var h,b;if(!t.length)return;this.lightboxEl&&(this.lightboxEl.remove(),this.lightboxEl=null),this.lightboxKeyHandler&&(window.removeEventListener("keydown",this.lightboxKeyHandler),this.lightboxKeyHandler=null);let o=se(s,0,t.length-1);const n=t.length>1,l=document.createElement("div");l.className="art-lightbox",l.setAttribute("role","dialog");let r=0,c=0;if(i){const g=(i.querySelector("img")??i).getBoundingClientRect();g.width>0&&g.height>0&&(r=Math.round((g.left+g.width/2-window.innerWidth/2)*.32),c=Math.round((g.top+g.height/2-window.innerHeight/2)*.32))}l.style.setProperty("--lb-dx",`${r}px`),l.style.setProperty("--lb-dy",`${c}px`);const a=(v,g)=>{const m=g==="next"?"flip-next":g==="prev"?"flip-prev":"",k=l.querySelector(".lb-title"),S=l.querySelector(".lb-page-badge"),L=l.querySelector(".lb-card-slot"),C=l.querySelector(".lb-cap"),G=l.querySelector(".lb-nav-prev"),y=l.querySelector(".lb-nav-next"),_=l.querySelector(".lb-dots");if(l.setAttribute("aria-label",v.title),k&&(k.textContent=v.title),S&&(S.textContent=`${o+1} / ${t.length}`),L)if(v.kind==="image"){const D=v.ratio==="comic"?"ratio-comic":v.ratio==="square"?"ratio-square":"";L.innerHTML=`<img class="lb-img ${D} ${m}" src="${v.src}" alt="${w(v.title)}" draggable="false" />`}else if(v.kind==="portrait")L.innerHTML=`
            <div class="lb-portrait-card ${m}" style="border-color:${v.edgeColor};background:${v.bgStyle}">
              ${v.innerHtml}
            </div>`;else{const D=v.theme??"vera",q=v.ratio==="square"?"ratio-square":"ratio-comic";L.innerHTML=`
            <div class="lb-parchment-page theme-${D} ${q} ${m}">
              ${$n(D)}
              <div class="lbp-inner">
                <div class="lbp-seal">${w(v.seal)}</div>
                <div class="lbp-head">${w(v.heading)}</div>
                ${v.subtitle?`<div class="lbp-sub">${w(v.subtitle)}</div>`:""}
                <div class="lbp-rule"></div>
                <div class="lbp-body">
                  ${v.paragraphs.map(j=>`<p>${w(j)}</p>`).join("")}
                </div>
                ${v.signature?`<div class="lbp-sign">${w(v.signature)}</div>`:""}
              </div>
            </div>`}if(C){const D=v.kind==="image"||v.kind==="portrait"?v.cap??"":"";C.textContent=D,C.style.display=D?"":"none"}G&&(G.classList.toggle("is-hidden",!n||o<=0),G.disabled=!n||o<=0),y&&(y.classList.toggle("is-hidden",!n||o>=t.length-1),y.disabled=!n||o>=t.length-1),_&&(_.innerHTML=n?t.map((D,q)=>`<span class="lb-dot ${q===o?"on":""}"></span>`).join(""):"")},d=v=>{const g=o+v;g<0||g>=t.length||(o=g,M.page(),a(t[o],v>0?"next":"prev"))};l.innerHTML=`
      <div class="lb-top-bar">
        <span class="lb-title"></span>
        <div class="lb-top-right">
          ${n?'<span class="lb-page-badge"></span>':""}
          <span class="lb-close-hint">轻点收起</span>
        </div>
      </div>
      <div class="lb-stage">
        <div class="lb-book-wrap ${n?"is-multi":""}">
          ${n?`<button type="button" class="lb-nav-btn lb-nav-prev" aria-label="上一页">${co("prev")}</button>`:""}
          <div class="lb-card-slot"></div>
          ${n?`<button type="button" class="lb-nav-btn lb-nav-next" aria-label="下一页">${co("next")}</button>`:""}
        </div>
      </div>
      <div class="lb-bottom-bar">
        ${n?'<div class="lb-dots"></div>':""}
        <div class="lb-cap"></div>
      </div>
    `,(h=l.querySelector(".lb-nav-prev"))==null||h.addEventListener("click",v=>{v.stopPropagation(),d(-1)}),(b=l.querySelector(".lb-nav-next"))==null||b.addEventListener("click",v=>{v.stopPropagation(),d(1)});let p=0,f=0,u=!1;l.addEventListener("touchstart",v=>{!n||v.touches.length!==1||(p=v.touches[0].clientX,f=v.touches[0].clientY,u=!1)},{passive:!0}),l.addEventListener("touchend",v=>{if(!n||v.changedTouches.length!==1)return;const g=v.changedTouches[0].clientX-p,m=v.changedTouches[0].clientY-f;Math.abs(g)>42&&Math.abs(g)>Math.abs(m)*1.3&&(u=!0,d(g<0?1:-1))},{passive:!0}),l.addEventListener("click",()=>{if(u){u=!1;return}this.closeArtLightbox()}),a(t[o],"none"),document.body.appendChild(l),this.lightboxEl=l,this.lightboxKeyHandler=v=>{v.key==="Escape"?this.closeArtLightbox():n&&v.key==="ArrowRight"?d(1):n&&v.key==="ArrowLeft"&&d(-1)},window.addEventListener("keydown",this.lightboxKeyHandler),requestAnimationFrame(()=>{this.lightboxEl===l&&l.classList.add("is-open")})}closeArtLightbox(){const t=this.lightboxEl;!t||t.dataset.closing==="1"||(t.dataset.closing="1",M.page(),t.querySelectorAll(".flip-next, .flip-prev").forEach(s=>s.classList.remove("flip-next","flip-prev")),t.classList.remove("is-open"),t.classList.add("is-closing"),this.lightboxKeyHandler&&(window.removeEventListener("keydown",this.lightboxKeyHandler),this.lightboxKeyHandler=null),window.setTimeout(()=>{t.remove(),this.lightboxEl===t&&(this.lightboxEl=null)},170))}}function ko(){rn();const e=document.getElementById("app");e&&(new Dl(e),globalThis.__HD_BOOTED__=!0)}typeof document<"u"&&document.readyState==="loading"?document.addEventListener("DOMContentLoaded",ko,{once:!0}):ko();
