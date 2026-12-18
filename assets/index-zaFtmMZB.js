var An=Object.defineProperty;var Pn=(e,t,s)=>t in e?An(e,t,{enumerable:!0,configurable:!0,writable:!0,value:s}):e[t]=s;var V=(e,t,s)=>Pn(e,typeof t!="symbol"?t+"":t,s);(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))n(o);new MutationObserver(o=>{for(const i of o)if(i.type==="childList")for(const r of i.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&n(r)}).observe(document,{childList:!0,subtree:!0});function s(o){const i={};return o.integrity&&(i.integrity=o.integrity),o.referrerPolicy&&(i.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?i.credentials="include":o.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function n(o){if(o.ep)return;o.ep=!0;const i=s(o);fetch(o.href,i)}})();const Ue=[{id:"剑士",code:"sword",av:"剑",color:"#8a5240",atk:8,def:5,magic:0,budget:255,slots:["weapon","armor"],fit:{锐:1.3,钝:1,法:.7,甲:1},mechName:"无短板",baseSummary:"钱袋充裕 · 攻防均衡 · 兵 + 甲",mechSummary:"没花招，但锐器钝器皆可驾驭，最稳的深层胚子"},{id:"守卫",code:"guard",av:"盾",color:"#4c6278",atk:3,def:10,magic:0,budget:225,slots:["weapon","armor","armor"],fit:{锐:.7,钝:1,法:.7,甲:1.3},mechName:"盾击苦战",baseSummary:"钱袋中等 · 防高攻低 · 兵 + 甲 + 甲",mechSummary:"防御的 55% 折算攻击；盾够厚时，输出差一口气也能举盾硬顶苦战通过"},{id:"法师",code:"mage",av:"法",color:"#64528a",atk:2,def:2,magic:10,budget:315,slots:["weapon","armor","item"],fit:{锐:.7,钝:.7,法:1.3,甲:1},mechName:"奥术过载",baseSummary:"钱袋最鼓 · 极高法爆脆身板 · 兵 + 甲 + 符",mechSummary:"法器起手爆发 ×2.2，极易瞬杀跳过生存检定；持物理兵器不触发过载，秒不掉就会碎"},{id:"盗贼",code:"thief",av:"匕",color:"#487058",atk:7,def:2,magic:0,budget:195,slots:["weapon","item"],fit:{锐:1.3,钝:.7,法:1,甲:.7},mechName:"潜行脱身",baseSummary:"钱袋偏紧 · 高攻无甲 · 兵 + 符",mechSummary:"首遇绝境绕道潜行，再遇才逃（丢半数装备但常顺手摸回情报）"},{id:"游侠",code:"ranger",av:"弓",color:"#786240",atk:6,def:3,magic:2,budget:235,slots:["weapon","armor","item"],fit:{锐:1,钝:.7,法:1.3,甲:1},mechName:"远射风筝",baseSummary:"钱袋中等 · 锐法皆通 · 兵 + 甲 + 符",mechSummary:"拉远距离接战，每层生存检定门槛降低 20%"}],He=Object.fromEntries(Ue.map(e=>[e.id,e])),lt=[{id:"贪婪",code:"greed",bgHex:"#8a6f1a",edgeHex:"#c9a227",goodsK:1.45,defGoodsK:1.45,tol:85,freeYields:2,extraSlots:1,amb:1,gull:0,intelK:1.35,intelTol:80,ripTol:0,atkMul:1,killMul:1.5,noInspect:!0,blab:!0,bundleFrenzy:!0,temperLine:"见了好货就挪不开眼，价钱好商量，且爱往兜里塞满。"},{id:"自负",code:"pride",bgHex:"#8a322c",edgeHex:"#b8443c",goodsK:1.22,defGoodsK:1.22,tol:58,freeYields:1,extraSlots:1,amb:2,gull:0,intelK:0,intelTol:0,ripTol:0,atkMul:1.15,killMul:1.35,noArmor:!0,noIntel:!0,hateCheap:!0,temperLine:"只认最体面的家伙 —— 护甲是给胆小鬼穿的，太便宜反而看不起。"},{id:"精明",code:"smart",bgHex:"#3f5a45",edgeHex:"#5c8a63",goodsK:1,defGoodsK:1,tol:45,freeYields:1,extraSlots:0,amb:0,gull:0,intelK:.9,intelTol:45,ripTol:0,atkMul:1,killMul:1.5,sharp:!0,noRip:!0,tipster:!0,temperLine:"从不急着点头，先掂量成色再看价码。"},{id:"谨慎",code:"care",bgHex:"#3f5468",edgeHex:"#5a7a8c",goodsK:.82,defGoodsK:1.12,tol:32,freeYields:0,extraSlots:0,amb:0,gull:2,intelK:1.25,intelTol:99,ripTol:40,atkMul:.95,killMul:1.6,mustIntel:!0,careExpose:!0,temperLine:"买刀剑抠门得很，唯独肯在护身和消息上掏钱。"}],ve=Object.fromEntries(lt.map(e=>[e.id,e])),Rn=["断剑杰克","独眼罗杰","抠门汤姆","铁锤巴特","铜板比尔","哑巴格雷","大胡子汉斯","老实霍克","歪帽皮特","急脚尼克","冷脸奥托","瘦猴里奥","瘸腿芬恩","酒鬼布朗","长腿凯特","灰袍莫林","半壶麦尔","憨厚布鲁","笑面维克","瞎砍卡尔","烂盾艾德","吝啬罗宾","破靴山姆","秃头乔治","欠账费利","酸嘴沃尔","铁牙格鲁","逃兵米勒","迷路阿瑟","碎甲诺曼","孤狼雷恩","银发莉娜"],In=["进门先把货架数了一遍，然后才看掌柜","靴子上还沾着上一层的灰，坚称是泥路上蹭的","把钱袋攥出了褶子，还是问了三遍价","推门时把武器举得太高，结结实实敲到了门梁","先问能不能开收据，再问能不能抹零头","斗篷袖口磨得发亮，偏说这是家族传下来的","进门先踢了踢门槛，像是在试木头结不结实","把头盔夹在腋下，一路上压根没戴过","数金币数到一半忘了数到哪，干脆从头再来","对着墙上的价目板点了点头，仿佛真看懂了","腰间挂了三个空皮袋，说万一战利品装不下","进门第一眼先找后门通向哪条巷子","剑鞘上刻着别人的名字，说是酒馆赌赢的","每开口讲价前都要先清两声嗓子","把披风反过来穿，说是里面那面还算体面","问完价又小声确认了一遍，生怕听错了数","靴带系了三回，迈进门还是散着","盯着架上那件泛金光的货看了很久，一言不发","口袋里露出半张酒馆欠条，赶紧又塞了回去","嘴上说是路过，其实这周已经路过了四回","背着把油布伞，可高塔里面从不下雨","握手前先把皮手套摘了，谈完又郑重戴回去","一进门就夸柜台橡木扎实，却不夸架上的货","把名字草草写在手心，临了还是没报出口","总提他师父下过深层，却说不清倒在了哪层","每走两步就回头张望一眼半掩的木门","铜扣擦得锃亮，进门先掂了掂腰间钱袋","腰带挂着七只空药瓶，说是留着装泉水","进门前借着铜灯照了照领口，才推门进来","极其认真地打听塔里到底有没有歇脚的茅房","站在天平前盯了半晌，怀疑你动了砝码手脚","把手按在刀柄上，可那柄刀连刃都没开"],qn=[["剑士","贪婪"],["游侠","谨慎"],["法师","贪婪"]],Fn={贪婪:[1,2],自负:[1,2],精明:[2,2],谨慎:[2,2]},On={贪婪:99,自负:99,精明:1,谨慎:1},Nn={自负:{tag:"当场折断",line:"「这堆破铁也配跟着我？」他当着你的面把旧家伙掰成两截，头也不回地丢进墙角。"},贪婪:{tag:"寄回残货",line:"「这件先寄你柜台 —— 我下趟还来！」他把身上最寒酸的一件塞回给你，眼睛早盯住了新货。"},精明:{tag:"半价回购",line:"「这件我还护得好好的，按当初成交价的一半 —— {P}G，你收不收？」他报得比你账本还准。",limit:"「一趟只谈一件旧货。」他稳稳按住钱袋。"},谨慎:{tag:"悄悄收起",line:"他一声没吭，只是把旧的那件悄悄拢进斗篷里。等你盘点时，只剩柜台空着。"}},Qt={自负:{line:"「记住老子的名号 —— {name}！」他一脚顶开橡木门，嗓门震得烛火直晃。"},谨慎:{line:"「多谢掌柜……呃，我是说，{name} 不该多嘴。」他赶紧把钱袋勒紧。"},精明:{line:'两个小咕噜从他衣兜里摸出一块沾灰的铜牌：<b>{name}</b>。<br><span class="dim-note">你头一回知道他叫什么 —— 也是在名录上用红笔划掉他的那一刻。</span>'}},Un=[{k:"carry",t:"携带件数"},{k:"buy",t:"购买偏好"},{k:"gprice",t:"货物讲价"},{k:"iprice",t:"情报态度"},{k:"fake",t:"赝品反应"},{k:"floor",t:"进塔做派"}],jn={贪婪:{carry:"比职业常规槽多背一件，爱买满",buy:"来者不拒，越买越上头；消息也肯高价收",gprice:"价钱好商量，容忍度极宽",iprice:"转头就到处炫耀 —— 这条行情立刻大跌",fake:"光看卖相不验货",floor:"总想多贪一层，容易冲过头"},自负:{carry:"护甲槽彻底作废，腾出来多带一件攻具/耗材",buy:"绝不穿甲，绝不买情报，只认体面贵货",gprice:"报得太便宜反而觉得你轻视他",iprice:"一概拒收",fake:"按常规眼力掂量",floor:"出手最狠、极易瞬杀，但也最爱死冲深层"},精明:{carry:"严格按职业槽位配装",buy:"只认实货，不接宰客档",gprice:"溢价略高便推回，谈崩让步会当场验货",iprice:"假消息几乎必当场识破；真消息活着回来会分红",fake:"眼毒心细，极易当场掂出猫腻",floor:"极其克制，绝不轻易越过自身极限"},谨慎:{carry:"严格按职业槽位配装",buy:"武器砍价极抠，防具/消耗品和情报却舍得花钱",gprice:"不给免费让步，超底线转身就走",iprice:"消息必买且绝不外传；但假消息会让他死得极深并牵连店誉",fake:"按常规眼力掂量",floor:"平时步步为营，一旦轻信假消息便毫无刹车"}},ls={1:"粗劣",2:"普通",3:"精良",4:"史诗",5:"传说"},ut=[{lv:0,key:"real",name:"真货",bookMul:1,realMul:1,seeRate:0,seeSharpRate:0,unlockCost:0,matCost:0,desc:"不贴假标，货真价实"},{lv:1,key:"old",name:"做旧",bookMul:1.6,realMul:.7,seeRate:.05,seeSharpRate:.24,unlockCost:0,matCost:5,desc:"旧铁冒充老货 —— 风险极低，最适合稳健试探"},{lv:2,key:"gild",name:"镀金",bookMul:2.5,realMul:.45,seeRate:.14,seeSharpRate:.42,unlockCost:30,matCost:12,desc:"薄金水糊铁剑 —— 账面翻倍，进塔一碰就卷刃"},{lv:3,key:"master",name:"名匠仿造",bookMul:4,realMul:.25,seeRate:.24,seeSharpRate:.58,unlockCost:75,matCost:24,desc:"真印配废铁 —— 榨干钱袋的终极骗术，他必死在浅层"}],qe={0:ut[0],1:ut[1],2:ut[2],3:ut[3]},Hn={3:.03,4:.06,5:.08},ds=[{id:"w1",name:"生锈匕首",kind:"weapon",q:1,cls:["锐"],el:"无",atk:5,def:0,cost:10,dur:2,ic:"匕",desc:"便宜到令人发指 —— 贴上假标最划算的胚子"},{id:"w2",name:"短猎弓",kind:"weapon",q:2,cls:["锐"],el:"无",atk:10,def:0,cost:22,dur:3,ic:"弓",perk:"bow_range",desc:"远射先手：首层生存检定门槛 −10%"},{id:"w3",name:"铁剑",kind:"weapon",q:2,cls:["锐"],el:"无",atk:12,def:0,cost:26,dur:3,ic:"剑",desc:"塔下最常见的标配长剑，打石像鬼极易弹刀"},{id:"w4",name:"橡木法杖",kind:"weapon",q:2,cls:["法"],el:"火",atk:12,def:0,cost:30,dur:3,ic:"杖",desc:"附火元素，克制骸骨军团，但会被双头犬与熔岩巨像压制"},{id:"w5",name:"深潜灯",kind:"weapon",q:3,cls:["法","钝"],el:"光",atk:14,def:0,cost:65,dur:4,ic:"灯",perk:"lamp",minDay:7,desc:"进 5 层的门票：照破深渊之瞳迷雾并无视 5 层全部抗性"},{id:"w6",name:"战锤",kind:"weapon",q:3,cls:["钝"],el:"无",atk:18,def:0,cost:70,dur:3,ic:"锤",minDay:2,desc:"重钝破壳：敲石像鬼与巫妖的教科书解法"},{id:"w7",name:"冰晶法杖",kind:"weapon",q:3,cls:["法"],el:"冰",atk:20,def:0,cost:88,dur:3,ic:"冰",minDay:4,desc:"寒霜克制：克 3 层双头犬（并破其恐惧必杀）与 8 层熔岩巨像"},{id:"w8",name:"骨牙巨锤",kind:"weapon",q:3,cls:["钝"],el:"暗",atk:22,def:0,cost:100,dur:3,ic:"骨",perk:"dark_pierce",minDay:6,desc:"暗蚀穿透：使目标所有抗性减免效果减半"},{id:"w9",name:"雷神战锤",kind:"weapon",q:4,cls:["钝","法"],el:"雷",atk:30,def:0,cost:155,dur:4,ic:"雷",minDay:9,desc:"钝法双修：雷电不吃常规元素抗性，破深层多面手"},{id:"w10",name:"符文长剑",kind:"weapon",q:4,cls:["锐","法"],el:"雷",atk:28,def:0,cost:175,dur:4,ic:"符",minDay:9,desc:"锐法双修：法术被免疫或沉默时自动切换剑刃路径"},{id:"w11",name:"曙光之刃",kind:"weapon",q:4,cls:["锐"],el:"光",atk:32,def:0,cost:195,dur:4,ic:"曙",minDay:12,desc:"圣光高爆：单点输出极高，克制巫妖、深渊之瞳与美杜莎"},{id:"w12",name:"万象之杖",kind:"weapon",q:5,cls:["锐","钝","法"],el:"光",atk:42,def:0,cost:280,dur:5,ic:"万",perk:"omni",minDay:16,desc:"终局三修神器：锐/钝/法全适配，自动匹配怪物最弱路径并附半破抗性"},{id:"w13",name:"贪婪短剑",kind:"weapon",q:4,cls:["锐"],el:"暗",atk:22,def:0,cost:92,dur:2,ic:"贪",perk:"cursed_greed",blackMarket:!0,minDay:6,desc:"黑市诅咒：客人账面估值 ×1.8，但 3 层起令穿戴者防御 −40%"},{id:"w14",name:"噬魂巨斧",kind:"weapon",q:5,cls:["钝","锐"],el:"暗",atk:46,def:0,cost:240,dur:4,ic:"噬",perk:"cursed_axe",blackMarket:!0,minDay:14,desc:"黑市诅咒：无视一半抗性的恐怖巨斧，但战后回收耐久额外 −1"}],zo=[{id:"a1",name:"旧皮甲",kind:"armor",q:1,cls:["甲"],el:"无",atk:0,def:4,cost:10,dur:2,ic:"破",desc:"聊胜于无的破皮子 —— 凑槽位或给不想让他活太久的人"},{id:"a2",name:"皮甲",kind:"armor",q:2,cls:["甲"],el:"无",atk:0,def:9,cost:24,dur:3,ic:"皮",desc:"规整的基准皮甲，撑过浅层足够"},{id:"a3",name:"锁子甲",kind:"armor",q:3,cls:["甲"],el:"无",atk:0,def:16,cost:58,dur:3,ic:"锁",minDay:3,desc:"细密铁环织成，闯 3–4 层的保底护身符"},{id:"a4",name:"符文布袍",kind:"armor",q:3,cls:["甲"],el:"无",atk:0,def:13,cost:62,dur:3,ic:"袍",perk:"mage_robe",minDay:5,desc:"法师穿戴防御契合 ×1.4，且可抵御 9 层沉默压制"},{id:"a5",name:"秘银胸甲",kind:"armor",q:4,cls:["甲"],el:"无",atk:0,def:25,cost:135,dur:4,ic:"银",minDay:8,desc:"深层与养冠军核心防具，守卫披上它几乎不可击穿"}],Wo=[{id:"c1",name:"磨刀石",kind:"item",q:2,cls:[],el:"无",atk:0,def:0,cost:14,dur:1,ic:"磨",eff:"atk",effVal:.22,minDay:3,desc:"一次性消耗：本趟有效攻击 +22%"},{id:"c2",name:"治疗药水",kind:"item",q:2,cls:[],el:"无",atk:0,def:0,cost:18,dur:1,ic:"药",eff:"heal",effVal:8,desc:"一次性消耗：本趟防御 +8，且险胜时不损装备耐久"},{id:"c3",name:"护盾符",kind:"item",q:3,cls:[],el:"无",atk:0,def:0,cost:26,dur:1,ic:"盾",eff:"shield",effVal:14,desc:"一次性消耗：本趟防御 +14，抵挡一次致命生存伤害"},{id:"c4",name:"冰霜符",kind:"item",q:3,cls:[],el:"冰",atk:0,def:0,cost:30,dur:1,ic:"霜",eff:"ice_ward",effVal:1.35,minDay:3,desc:"一次性消耗：免疫恐惧必杀，并对怕冰怪物附加 1.35× 寒霜伤害"},{id:"c5",name:"静心药剂",kind:"item",q:3,cls:[],el:"无",atk:0,def:0,cost:34,dur:1,ic:"静",eff:"calm",effVal:1,minDay:6,desc:"一次性消耗：彻底免疫石化凝视与法器沉默机制"},{id:"c6",name:"传送卷轴",kind:"item",q:4,cls:[],el:"无",atk:0,def:0,cost:42,dur:1,ic:"卷",eff:"escape",effVal:1,minDay:5,desc:"一次性消耗：检定失败不死，立刻传送逃生并带回全部装备"}],ye=[...ds,...zo,...Wo],U=Object.fromEntries(ye.map(e=>[e.id,e])),pe=[{floor:1,name:"哥布林群",T:6,K:2,ic:"哥",weak:{钝:1.5},res:{},mech:"",mechDesc:"杂兵成群，谁都能过 —— 死在这里最亏（第 6 天起不回收装备）",drop:0,intel:[{tag:"弱点",short:"钝器 ×1.5",detail:"重棍抡下去比细刀更好清场",fakeText:"「它们最怕细匕首，抡锤子纯属浪费力气。」"},{tag:"抗性",short:"无显著抗性",detail:"随便什么家伙都能砍动",fakeText:"「表皮涂了黑油，普通铁刃根本砍不动。」"},{tag:"机制",short:"一哄而散",detail:"倒下几只其余就逃，威胁极低",fakeText:"「它们会在入口设伏，越往深处走越安全。」"}]},{floor:2,name:"石像鬼",T:18,K:11,ic:"石",weak:{钝:2,法:1.5},res:{锐:.3},mech:"petrify",mechDesc:"锐器弹刀（−70%）；残血石化期间钝/法伤害暴增",drop:55,intel:[{tag:"弱点",short:"钝器 ×2.0 / 法术 ×1.5",detail:"战锤、法杖都能敲碎石壳",fakeText:"「它石头里是空的，拿锋利铁剑一戳就碎。」"},{tag:"抗性",short:"锐器 −70%",detail:"长剑与匕首砍上去只会迸火星",fakeText:"「石像鬼根本没有硬壳，剑刃砍上去加倍疼。」"},{tag:"机制",short:"石化僵直",detail:"残血会短暂石化，此时更容易击碎",fakeText:"「它残血会逃跑，大胆追进下一层就行。」"}]},{floor:3,name:"双头犬",T:26,K:17,ic:"犬",weak:{冰:2},res:{火:.5},mech:"fear",mechDesc:"无冰系武器或冰霜符且未瞬杀时，狂暴恐惧令杀伤 K ×1.8",drop:85,intel:[{tag:"弱点",short:"冰 ×2.0",detail:"寒冰法杖或冰霜符能直接压死它",fakeText:"「双头犬怕火，带上火杖一烧就退。」"},{tag:"抗性",short:"火 −50%",detail:"火焰只会让它更躁动，伤害减半",fakeText:"「它浑身干毛，最怕火攻，绝不吃冰。」"},{tag:"机制",short:"狂暴恐惧",detail:"无冰系压制会触发高额恐惧反扑（K ×1.8）",fakeText:"「两颗头互相撕咬，硬扛三回合它自己就倒了。」"}]},{floor:4,name:"巫妖",T:54,K:34,ic:"妖",weak:{钝:1.8,光:1.8},res:{锐:.25,法:.25},mech:"summon",mechDesc:"锐器与纯法术均被削弱 75%；低输出拖久会被骷髅海耗死",drop:135,intel:[{tag:"弱点",short:"钝器 ×1.8 / 光 ×1.8",detail:"重锤与圣光是砸碎命匣的正解",fakeText:"「巫妖最怕法术对轰，钝器根本碰不到它。」"},{tag:"抗性",short:"锐器 −75% / 法术 −75%",detail:"普通剑刃与纯法术几乎刮痧",fakeText:"「它没穿护甲，拿长剑或法杖随便一发就倒。」"},{tag:"机制",short:"残血招骸",detail:"输出不足会被召唤骷髅活活围死",fakeText:"「残血时它会跪地求饶，慢慢磨就行。」"}]},{floor:5,name:"深渊之瞳",T:62,K:38,ic:"瞳",weak:{光:2},res:{火:.7,冰:.7,雷:.7,光:.7,暗:.7},mech:"fear",mechDesc:"无「深潜灯」照破迷雾则输出再打五折；携灯无视本层全抗性",drop:215,intel:[{tag:"弱点",short:"光 ×2.0 / 深潜灯破雾",detail:"持深潜灯可完全无视本层迷雾与元素抗性",fakeText:"「千万别点灯，亮光会把深渊之瞳彻底激怒。」"},{tag:"抗性",short:"全元素 −30% + 迷雾 −50%",detail:"不点灯进 5 层等于蒙眼挨打",fakeText:"「这层视野极好，元素法术能打全额伤害。」"},{tag:"机制",short:"凝视恐惧",detail:"无冰霜符压制时凝视会抬高生存威胁（K ×1.35）",fakeText:"「它只是个死靶子，盯着它看也不会受伤。」"}]},{floor:6,name:"骸骨军团",T:82,K:46,ic:"骸",weak:{钝:1.6,火:1.5},res:{锐:.5},mech:"summon",mechDesc:"骨群压境：锐器卡骨减半，钝器与烈火可迅速清场",drop:290,intel:[{tag:"弱点",short:"钝器 ×1.6 / 火 ×1.5",detail:"大锤横扫与火杖灼烧最克骨海",fakeText:"「骨头脆得很，细剑挑断关节最省力。」"},{tag:"抗性",short:"锐器 −50%",detail:"刀剑容易卡在肋骨缝里",fakeText:"「它们不怕钝击，锤子砸上去会弹开。」"},{tag:"机制",short:"波次叠加",detail:"输出不够稳会被尸海耗死",fakeText:"「每次只有三五只散兵，完全不用担心防御。」"}]},{floor:7,name:"石化美杜莎",T:112,K:62,ic:"蛇",weak:{法:1.8,光:1.8},res:{锐:.45,钝:.45},mech:"petrify",mechDesc:"物理减伤 55%；无静心药剂时石化凝视令本层防御 D ×0.72",drop:340,intel:[{tag:"弱点",short:"法术 ×1.8 / 光 ×1.8",detail:"法器与圣光能绕过鳞甲重创她",fakeText:"「美杜莎完全免疫法术，只能贴身硬砍。」"},{tag:"抗性",short:"物理 −55%",detail:"锐器与钝器都被蛇鳞挡去大半",fakeText:"「她的鳞片早脱光了，物理砍上去特别疼。」"},{tag:"机制",short:"石化凝视",detail:"未服静心药剂将被削减 28% 防御",fakeText:"「只要低头冲上去，凝视根本不起作用。」"}]},{floor:8,name:"熔岩巨像",T:128,K:70,ic:"岩",weak:{冰:2},res:{火:.2,钝:.7},mech:"",mechDesc:"烈焰免疫 80%，唯冰霜可令其碎裂",drop:390,intel:[{tag:"弱点",short:"冰 ×2.0",detail:"寒冰系能瞬间浇脆岩壳",fakeText:"「以毒攻毒，用火杖把它烧化就行。」"},{tag:"抗性",short:"火 −80% / 钝器 −30%",detail:"火系几乎归零",fakeText:"「熔岩怕重锤砸击，拿锤子稳过。」"},{tag:"机制",short:"灼热光环",detail:"高杀伤 K，防不够会直接融化",fakeText:"「它动作极慢，根本打不中人，不用穿甲。」"}]},{floor:9,name:"虚空祭司",T:152,K:82,ic:"虚",weak:{钝:1.8},res:{火:.55,冰:.55,雷:.55,光:.55,暗:.55},mech:"silence",mechDesc:"无静心药剂或符文布袍时开场沉默纯法器（法器伤害 ×0.25）",drop:440,intel:[{tag:"弱点",short:"钝器 ×1.8",detail:"重钝物理敲击最克制虚空法盾",fakeText:"「虚空祭司纯靠法术对拼才能赢。」"},{tag:"抗性",short:"全元素 −45%",detail:"一切元素伤害都被虚空吞去近半",fakeText:"「它极其脆弱，所有元素伤害翻倍。」"},{tag:"机制",short:"开场沉默",detail:"未带静心药剂/符文布袍则纯法器瘫痪",fakeText:"「它开场要吟唱六秒，法师正好全技能轰死。」"}]},{floor:10,name:"深渊之心",T:185,K:96,ic:"心",weak:{},res:{锐:.35,钝:.35,法:.35},mech:"fear",mechDesc:"全抗 65% + 恐惧压制（K ×1.25）；图鉴 ≥20 条可大幅削弱抗性并触发破防",drop:550,intel:[{tag:"弱点",short:"全知攻略破防",detail:"集齐 20 条以上图鉴可看穿弱点、削弱其全抗性",fakeText:"「它根本没有防御，冲进去砍一刀就赢。」"},{tag:"抗性",short:"全抗性 65%",detail:"未破防时一切伤害削至三成半；暗属性可再减半",fakeText:"「它抗性极低，普通铁剑都能切开。」"},{tag:"机制",short:"深渊恐惧",detail:"深渊压制 K ×1.25，带冰霜符或顶级防具可稳过",fakeText:"「它只会待在原地发呆，不穿甲也能过。」"}]}],zn=Object.fromEntries(pe.map(e=>[e.floor,e]));function Te(e){return e<=3?3:e<=6?4:e<=10?5:e<=15?6:e<=20?7:e<=24?8:e<=27?9:10}function Wn(e){if(e<=1)return null;const t=Te(e),s=Te(e-1);return t<=s?null:zn[t]??null}const qt=30,Mo=[5,10,15,20,25,30],Ft={5:450,10:850,15:1350,20:2100,25:2950,30:3650},Vn=.012,Zn=1.45,Ys=35,Kn=2,Vo=7,Yn=[58,96,108],Zo=.6,Qn=.78,Xn=.92,Ps=2,Jn=.4,Fs=-4,Ko=-5,Os=[{k:.75,name:"友情价",desc:"卖个人情，极易成交"},{k:1,name:"行情价",desc:"公事公办，照规矩来"},{k:1.45,name:"宰客价",desc:"往死里要 —— 成了暴利，崩了白搭"}],ei=130,ti=45,si=5,oi=.18,Qs=28,ni=9,_o=1,ii=2,St=[{min:85,name:"门庭若市",color:"#5c8a63",desc:"塔下人人夸这家铺子稳当，熟客争相登门。",cust:4,buy:5,pk:1.15},{min:70,name:"有口皆碑",color:"#5c8a63",desc:"活着回来的人替你传名 —— 老主顾开始带钱回头。",cust:4,buy:4,pk:1.06},{min:50,name:"过得去",color:"#c9a227",desc:"没人吹捧，也没人骂街。",cust:4,buy:3,pk:1},{min:30,name:"闲话渐起",color:"#c9a227",desc:"酒馆里已经有人嘀咕你卖假货的事。",cust:3,buy:3,pk:.85},{min:20,name:"风评转坏",color:"#b8443c",desc:"客人少了，肯掏的钱也薄了一截。",cust:2,buy:2,pk:.68},{min:0,name:"人人喊打",color:"#b8443c",desc:"门可罗雀 —— 连头一个上门的都带着放大镜试探。",cust:2,buy:2,pk:.5}],le={live:1,liveKind:1,intelTrue:1,volTrue:2,intelFake:-3,volFake:-Vo,fakePass:-2,fakeCaught:-6,refuse:-1,pawn:-1,stainCap:40,stainFake:1,stainIntel:2,stainVol:4,clean:2,cleanNeed:3,cleanLow:3,cellar:-1,cellarNeed:3,waryRep:20,warySee:.06,waryChance:.55,vipRep:70,vipPurse:1.28},To=[{id:"A",name:"柜 台",tone:"white",desc:"正经生意 —— 名声越响，客流与钱袋越厚"},{id:"B",name:"暗 室",tone:"neutral",desc:"消息生意 —— 整理攻略、安插眼线，谁都需要"},{id:"C",name:"地 窖",tone:"black",desc:"见不得光的活计 —— 只有名声臭下来才搭得起"},{id:"D",name:"铺 面",tone:"neutral",desc:"周转与底牌 —— 省下的金币就是赚到的"}],Ze=[{id:"A1",line:"A",name:"擦亮柜台",cost:500,repMin:45,day:2,desc:"货物讲价容差 <b>×1.5</b> —— 同一件货能吃下更高的价",quote:"一块绒布、一盏油灯。光从你这边打过去，铁器就显得更利。"},{id:"A2",line:"A",name:"雇个伙计",cost:1100,repMin:55,day:6,desc:"每日进货上限 <b>+1</b> · 货架容量 <b>+2 格</b> · 钱袋 <b>+8%</b> · 解锁<b>老客记忆价</b>",quote:"伙计帮你记熟客上次肯掏多少钱，还能多摆两格货，省心又多赚。"},{id:"A4",line:"A",name:"赏金茶座",cost:1450,repMin:58,day:8,desc:"招待页解锁主动技<b>【奉茶拉家常】</b>（每日 2 次）：当场套出真名、讲价容差 <b>+25%</b>，活着出塔再赏 <b>+25G 与 +1 风评</b>！",quote:"一壶红茶两碟花生——正经大掌柜套近乎的本事，比刀子还好使。"},{id:"A3",line:"A",name:"金字招牌",cost:2050,repMin:65,day:10,desc:"每日多 <b>1 位</b>客人 · 钱袋再 <b>+8%</b> · <b>每日首位客升级豪客(+22%钱袋)</b>",quote:"整条塔下街都认这块牌子 —— 名声终于能直接换来一掷千金的豪客。"},{id:"B0",line:"B",name:"后门暗窗",cost:160,day:4,desc:"解锁<b>地下生死盘口</b> —— 送客进塔前可顺手押注死层/生还，一命三吃！",quote:"在后墙砖缝凿出一掌宽的暗窗，窗外就是后巷地下赌坊的筹码盘。"},{id:"B1",line:"B",name:"装订台",cost:500,day:3,desc:"整册《怪物攻略》售价倍率 <b>×1.45 → ×1.90</b> · 解锁魔改<b>【招怪响铃穗】</b>",quote:"三张散页用火漆装订成册，分量和身价立刻翻了一截。"},{id:"B2",line:"B",name:"线人网",cost:1e3,day:7,desc:"客人活着回来也有 <b>50%</b> 带回情报 · 情报商每日可补 <b>2</b> 条",quote:"酒馆里花点小钱，活着走出塔门的人嘴里自然会漏出风声。"},{id:"B4",line:"B",name:"暗巷密档局",cost:1500,day:9,desc:"盘口押中死层赔率再 <b>+0.5×</b>、押空退还 <b>25%</b> 本金回扣；每装订 1 册整册攻略，全客钱袋永久 <b>+3%</b>（上限 +15%）！",quote:"情报档案与赌坊赔率表拼在同一张桌上，输赢早就在开盘前写好了。"},{id:"B3",line:"B",name:"消息铺子",cost:1850,day:10,desc:"情报三档售价 <b>×1.35</b> · 容差 <b>+20</b> · <b>装订整册免火漆工本费</b>",quote:"消息卖的不是字，是他心里的怕。铺子越像样，他越肯掏钱。"},{id:"C1",line:"C",name:"做旧炉台",cost:360,repMax:68,day:2,desc:"三档赝品工艺<b>永久免费解锁</b> · 耗材费<b>减半</b> · 解锁魔改<b>【涂油防损蜡】【抹毒锈刃】</b>",quote:"一炉炭灰、几把酸刷。手艺捏在自己手里，不再受外人盘剥。"},{id:"C2",line:"C",name:"镀金熔炉",cost:980,repMax:50,day:7,desc:"赝品账面再 <b>×1.15</b> · 解锁魔改<b>【招怪响铃穗】【黏手诅咒胶】</b>",quote:"金水薄薄镀上一层，烛火下连老兵都分不出真假。"},{id:"C4",line:"C",name:"地下验尸房",cost:1350,repMax:48,day:8,desc:"2 层以上阵亡额外榨出 <b>+30G 解剖金</b>且 <b>45% 拼出免费消耗品</b>回货架；解锁每日 1 次<b>【黑心续命】</b>把 1 耐残货敲直 +1 耐！",quote:"进塔前收他一道武器钱，抬回来再把浑身家当拆干净——物尽其用。"},{id:"C3",line:"C",name:"仿造名印",cost:1700,repMax:38,day:10,desc:"赝品识破率 <b>×0.65</b> · 骗成风评代价 <b>−2 → −1</b> · <b>全黑心魔改半价</b>",quote:"货是假的，印是真的 —— 出了事连工会也说不清。"},{id:"D1",line:"D",name:"暗格金库",cost:820,day:3,desc:"每期房租 <b>−12%</b> · 全季欠租宽限 <b>2 → 3 次</b>",quote:"砖墙里掏出的铁箱。收租官敲门时，你腰杆能挺直三分。"},{id:"D3",line:"D",name:"镇店凶器展壁",cost:580,day:6,desc:"精良以上武器仅需 <b>3 杀即可觉醒传世凶器</b>（原 4 杀）！每挂 1 件凶器，每日清晨额外收 <b>+35G 慕名瞻仰赏钱</b>！",quote:"暗红天鹅绒配黄铜挂钩，把沾满血气的凶兵堂而皇之挂在柜台正后方。"},{id:"D2",line:"D",name:"后门当铺",cost:1300,day:8,desc:"存货变现 <b>四折 → 六二折</b> · 货架容量 <b>+3 格</b> · 拆设施 <b>55%</b> · 封杀少 1 天",quote:"后门那条黑巷，半夜也总有不问来路的收货人。"}],Xs=Object.fromEntries(Ze.map(e=>[e.id,e])),Ce={tol:1.5,purse:1.08,volMul:1.9,broker:2,intelP:1.35,intelTol:20,fakeCost:.5,fakeBook:1.15,fakeRep:1,rentCut:.12,pawn:.62,salvage:.4,salvageUp:.55,ban:2,liveIntel:.5,fleeIntel:.25},ai=[{id:"ev_discount",title:"货郎急着脱手",desc:"后门商队赶着出城，今天所有进货一律 <b>75 折</b>。",minDay:4,kind:"discount"},{id:"ev_rush",title:"酒馆悬赏热潮",desc:"昨晚有人吹嘘在塔里捡了大便宜 —— 今日额外多来 <b>1 位客人</b>，且全员钱袋 <b>+15%</b>。",minDay:6,kind:"rush"},{id:"ev_gargoyle",title:"石像鬼躁动",desc:"2 层异动，工会提高了悬赏：今日倒在 2 层的掉落 <b>+35G</b>，进货必刷一把战锤。",minDay:5,kind:"gargoyle_bounty"},{id:"ev_frost",title:"寒潮袭塔",desc:"塔内寒气外溢，冰系与防寒装备行情走高：今日冰系货品建议价 <b>+25%</b>。",minDay:8,kind:"frost_wave"},{id:"ev_inspect",title:"工会暗探巡街",desc:"工会巡查官敲响柜台，盯着你的账本和地窖门 —— 你打算怎么打发？",minDay:11,kind:"guild_inspect"},{id:"ev_box",title:"无主遗物箱",desc:"抬尸人半夜送来一口带锁铁箱，开口要 <b>85G</b> —— 里面多半躺着一件高阶装备。",minDay:9,kind:"mystery_box"},{id:"ev_rumor",title:"酒馆流言",desc:"一位游吟诗人愿意收 <b>70G</b> 替你在酒馆里唱两首好听的，洗回 <b>+6 风评</b>。",minDay:7,kind:"rumor"}],Ne=[{id:"plain",name:"平 淡 收 摊",hint:"没发大财，也没被封门，高塔依然矗立。",tip:"撑过完整的三十个日夜。",legacyReward:1},{id:"bust",name:"查 封",hint:"交不出房租，工会把铁锁挂上了橡木门。",tip:"别让金箱在收租日见底。",legacyReward:1},{id:"buyout",name:"金 盆 洗 手",hint:"攒够一笔横财，把这家铺子盘了出去。",tip:"第 30 天交完终期房租后，手上留存至少 6,000G。",legacyReward:2},{id:"estate",name:"黑 店 之 名",hint:"钱花出去才是店，攥在手里只是数字。",tip:"建成至少 7 项后屋设施，让这间铺子名震塔下。",legacyReward:3},{id:"abyss",name:"深 渊 攻 略",hint:"你比高塔更了解高塔。",tip:"集齐至少 22 条怪物情报，把塔里的秘密全部装进册子。",legacyReward:3},{id:"godfather",name:"暗 街 教 父",hint:"塔下街不再有人骂你黑心——因为没人敢。凶器挂满木墙，赌盘听你号令，连收租官进门都得先鞠一躬。",tip:"走黑道极恶路线（风评 ≤ 35）且建成 ≥ 2 项地窖设施，并满足盘口盈利 ≥ 600G 或供奉 ≥ 1 件传世凶器。",legacyReward:4},{id:"champion",name:"深 渊 的 另 一 边",hint:"卖了三十天的死人，最后靠一个活人把塔走穿了。",tip:"让同一个携装出征的活人连胜五次，并在第 28 天踏穿第 10 层。",legacyReward:5},{id:"mastermind",name:"幕 后 黑 手",hint:"四张商会密约拼合在一起——原来锁妖塔本就是商会拉动装备内需的绞肉机，而今整条塔下街改姓了你。",tip:"跨季集齐 4 张商会密约残页并撑满 30 天解锁隐藏终极结局。",legacyReward:6},{id:"crimson_sovereign",name:"绯 红 之 夜 · 无 冕 之 王",hint:"锁妖塔下，白日刀兵听你定价，黑夜鬼怪听你号令，皇室与税吏的命门锁在你抽屉最底层——而今夜，绯红阁顶楼那盏暖灯，只为你一个人亮着。",tip:"三周目结识头牌「绯红·薇拉」后，集齐 ≥2 条权贵暗档、反杀强权/霍克 ≥2 次、递出邀函 ≥5 次并撑满 30 天解锁。",legacyReward:7}],Yo=[{id:"extraStock",name:"加宽货架",cost:2,desc:"清晨进货可选货品 6 → 7 件"},{id:"startCash",name:"祖传私房钱",cost:2,desc:"开局初始金币 380G → 480G"},{id:"memoryPrice",name:"老账房记性",cost:2,desc:"开局即记住老客上次成交价（无需等雇伙计）"},{id:"craftMastery",name:"镀金旧手艺",cost:3,desc:"开局即解锁「镀金」工艺，省去 30G 解锁费"},{id:"blackMarket",name:"黑市暗线",cost:4,desc:"解锁 2 件黑市诅咒武器进入进货池（贪婪短剑 / 噬魂巨斧）"},{id:"upgradeDiscount",name:"熟人包工队",cost:4,desc:"所有后屋设施建造费用永久 −10%"},{id:"doubleReserve",name:"暗门双留货",cost:5,desc:"清晨进货可同时付订金锁定 2 件明日必出货品（发国难财囤货利器）"},{id:"startIntel",name:"祖传暗账本",cost:6,desc:"新季开局直接自带 2 条随机 1–3 层怪物绝密情报"},{id:"rentDiscount5",name:"黑巷老字号名帖",cost:8,desc:"每期房租永久额外 −5%（多周目抗通胀底牌）"}],ri={sell:"卖 货",intel:"情 报",vol:"整 册",fake:"赝 品",buy:"进 货",pawn:"典 当",up:"后 屋",rent:"房 租",drop:"回 收",exped:"出 征",rep:"名 声",event:"风 声",bet:"盘 口",mod:"魔 改",gollum:"咕 噜",loan:"赊 账",misc:"杂 项"};function he(e,t,s){return Math.max(t,Math.min(s,e))}function Y(e,t=Math.random){return e[Math.floor(t()*e.length)]}function Se(e,t){const s=e.inv[t];return s?U[s.id]:void 0}function fe(e){return Object.values(e.inv).filter(t=>!t.out)}function $e(e,t){var s;return((s=e.inv[t])==null?void 0:s.fake)??0}function De(e){let t=0;for(const s of Object.values(e.codex))for(const n of s)n&&t++;return t}function ys(e,t){const s=e.codex[t];return!!(s&&s[0]&&s[1]&&s[2])}function ot(e){return!e.skipTutor&&e.day<=1}function Js(e){return!e.skipTutor&&e.day<=2}function X(e,t){return!!e.up[t]}function at(e){return Object.values(e.up).filter(Boolean).length}function $s(e,t){let s=0;for(const[n,o]of Object.entries(e.up))o&&n.startsWith(t)&&s++;return s}function li(e){return X(e,"A1")?Ce.tol:1}function di(e){return X(e,"A2")?1:0}function ci(e){return(X(e,"A2")?Ce.purse:1)*(X(e,"A3")?Ce.purse:1)}function ui(e){return X(e,"A3")?1:0}function hi(e){return X(e,"B1")?Ce.volMul:Zn}function Qo(e){return X(e,"B2")?Ce.broker:1}function Xo(e){return X(e,"B3")?Ce.intelP:1}function pi(e){return X(e,"B3")?Ce.intelTol:0}function fi(e){return X(e,"C1")?Ce.fakeCost:1}function mi(e){return X(e,"C2")?Ce.fakeBook:1}function bi(e){return X(e,"C3")?.65:1}function Vt(e){return 7+(X(e,"A2")?2:0)+(X(e,"D2")?3:0)}function Bt(e){return e>=8&&e<=9?"gold_rush":e>=16&&e<=18?"crackdown":e>=24&&e<=26?"reckoning":"normal"}function Jo(e){return X(e,"C3")?Ce.fakeRep:Math.abs(le.fakePass)}function Ns(e){return X(e,"D1")?1-Ce.rentCut:1}function Zt(e){return X(e,"D2")?Ce.pawn:.4}function Ot(e){return 2+(X(e,"D1")?1:0)}function Co(e){return X(e,"D2")?Ce.ban:3}function en(e){return X(e,"D2")?Ce.salvageUp:Ce.salvage}function eo(e,t){return t!=null&&t.perks.upgradeDiscount?Math.round(e*.9):e}function xs(e){for(let t=0;t<St.length;t++)if(e>=St[t].min)return t;return St.length-1}function to(e){return St[xs(e.rep)]}function ws(e){return 100-Math.min(le.stainCap,e.stain)}function tn(e){return e.rep<le.waryRep}function so(e){var k,g,v,$,y;const t=to(e),s=((k=e.dayEvent)==null?void 0:k.kind)==="rush"?1:0,n=((g=e.dayEvent)==null?void 0:g.kind)==="rush"?1.15:1,o=Bt(e.day),i=o==="gold_rush"?1:0,r=o==="gold_rush"?1.2:o==="crackdown"?.95:o==="reckoning"?1.25:1,a=(v=e.gollum)!=null&&v.extraGreedTomorrow?1:0,u=1+Math.min(4,(($=e.enshrined)==null?void 0:$.length)??0)*.08,l=Object.values(e.volumes??{}).filter(Boolean).length,d=X(e,"B4")?1+Math.min(5,l)*.03:1,h=(y=e.contracts)!=null&&y.includes("loan_street")?.8:1,f=!e.skipTutor&&e.day===1,b=f?2:e.originStyle==="blade_smith"?1:t.buy+di(e),c=e.rep<=35||e.originStyle==="fake_lord",p=!f&&e.day>=5&&c?3:0,m=e.originStyle==="fake_lord"?Math.max(.85,t.pk):c&&e.day>=5?Math.max(.78,t.pk):t.pk;return{cust:f?3:Math.max(p,t.cust)+ui(e)+s+i+a,buy:b,pk:m*ci(e)*n*r*u*d*h}}function gi(e){return 1+Math.max(0,e-1)*Vn}function dt(e){return e<=1?1:e===2?1.25:1.45}function cs(e){var o,i;const t=dt(e.season);for(let r=e.day;r<=30;r++)if(!(r===e.day&&e.phase!=="rent")&&Ft[r]){const a=r===30&&((o=e.storyState)!=null&&o.finalRentDiscount)?.8:1,u=Math.round(Ft[r]*Ns(e)*t*a);return{day:r,base:u,due:u+e.debt}}const s=(i=e.storyState)!=null&&i.finalRentDiscount?.8:1,n=Math.round(Ft[30]*Ns(e)*t*s);return{day:30,base:n,due:n+e.debt}}function oo(e,t=1,s=Math.random){if(e.intelScrap=(e.intelScrap??0)+t,e.intelScrap<3)return{synthFloor:null,monsterName:null};const n=Te(e.day),o=[];for(let r=1;r<=n;r++){const a=e.codex[r]??[!1,!1,!1];for(let u=0;u<3;u++)a[u]||o.push({f:r,i:u})}if(!o.length)return e.intelScrap=2,{synthFloor:null,monsterName:null};const i=Y(o,s);return e.codex[i.f]||(e.codex[i.f]=[!1,!1,!1]),e.codex[i.f][i.i]=!0,e.intelScrap=0,{synthFloor:i.f,monsterName:pe[i.f-1].name}}function sn(e){return ei+e*ti}function ts(e){return Yn[e]??65}function on(e){return e<=0?1:e===1?.72:e===2?.48:.3}function _t(e,t){return e.roster.find(s=>s.rid===t)}function Be(e,t){return t?_t(e,t.rid):void 0}function Tt(e){return e&&e.known?e.name:"陌生的"}function At(e,t){return Tt(Be(e,t))}function we(e,t){return t?`${At(e,t)} · ${t.cls}·${t.trait}`:""}function M(e,t){const s={d:e.day,k:t.k,t:t.t,v:t.v??0,r:t.r??0,who:t.who??"",note:t.note??"",journalOnly:t.journalOnly};t.journalOnly||e.ledger.push(s),e.journal.push(s)}function vt(e,t){if(t<=0)return;e.stain+=t;const s=ws(e);e.rep>s&&(e.rep=s)}function z(e,t,s,n=""){if(!t||e.originStyle==="fake_lord"&&t>0)return 0;const o=ws(e),i=Math.min(e.rep,o);e.rep=he(i+t,0,o);const r=Math.round((e.rep-i)*100)/100;return Math.abs(r)>=.01&&(e.repLog.push({v:r,t:s}),M(e,{k:"rep",t:s,v:0,r,who:n,journalOnly:!0})),r}function Ye(e,t){e.unlockedRows[t]||(e.unlockedRows[t]=e.day)}function nn(e,t,s=null){const n=He[t.cls],o=ve[t.trait],i=!!(o.noArmor&&!t.veraInvited),r=o.extraSlots+(t.trait==="贪婪"&&t.veraInvited?1:0),a=n.slots.map(d=>({kind:d,uid:null,dead:!!(i&&d==="armor")}));for(let d=0;d<r;d++)a.push({kind:"any",uid:null,dead:!1});const u=s!==null?[...t.bought,s]:[...t.bought],l=[];for(const d of u){const h=Se(e,d);if(!h)continue;const f=a.find(b=>!b.dead&&b.kind===h.kind&&b.uid===null);f?f.uid=d:l.push(d)}for(const d of l){const h=Se(e,d);if(!h||i&&h.kind==="armor")continue;const f=a.find(b=>!b.dead&&b.kind==="any"&&b.uid===null);f&&(f.uid=d)}return a}function zt(e,t,s){return ve[t.trait].noArmor&&!t.veraInvited&&s.kind==="armor"?!1:nn(e,t,null).some(i=>!i.dead&&i.uid===null&&(i.kind===s.kind||i.kind==="any"))}function vi(e,t){return ve[e.trait].noArmor&&!e.veraInvited&&t.kind==="armor"?"他不穿甲":"带不下"}function ki(e,t){const s=He[t];if(e.kind==="weapon"){let n=0;for(const o of e.cls)n=Math.max(n,e.atk*(s.fit[o]??1));return e.perk==="cursed_greed"&&(n*=1.8),n}if(e.kind==="armor"){const n=e.perk==="mage_robe"&&t==="法师"?1.4:s.fit.甲??1;return e.def*n}return e.cost*.65}function yi(e,t,s,n){const o=n!==void 0?$e(e,n):0,r=qe[o].bookMul;return ki(t,s)*r*(r>1?mi(e):1)}function an(e,t,s,n){var i;let o=yi(e,t,s,n);return((i=e.dayEvent)==null?void 0:i.kind)==="frost_wave"&&t.el==="冰"&&(o*=1.25),Math.max(8,Math.round(o*4.5))}function $i(e,t,s,n){var f;const o=$e(e,t);if(o===0)return 0;const i=ve[s];if(i.noInspect)return 0;const r=qe[o];let a=i.sharp?r.seeSharpRate:r.seeRate;s==="自负"&&o<=2&&(a*=.6),tn(e)&&(a+=le.warySee),Bt(e.day)==="crackdown"&&(a+=.1);const u=Se(e,t),l=u?Hn[u.q]??0:0;let d=he((a-l)*bi(e),.015,.95);if(s==="精明"&&(n!=null&&n.veraInvited)&&(d*=.3),u&&e.crisis){const b=e.crisis.category;(b==="armor_ice"&&(u.kind==="armor"||u.el==="冰"||u.eff==="ice_ward")||b==="consumable"&&u.kind==="item"||b==="blunt"&&u.kind==="weapon"&&u.cls.includes("钝")||b==="weapon"&&u.kind==="weapon"||b==="armor"&&u.kind==="armor")&&(d*=.5)}const h=((f=e.inv[t])==null?void 0:f.craftBonus)??0;return h>0&&(d=he(d-h,.015,.95)),d}function rn(e,t,s,n){var d;const o=`${t}-${s}`,i=ve[n],r=e.intelSold[o]??0,a=e.intelBlab[o]?Zo:1,u=e.hotIntelFloor===t?1.4:1,l=((d=e.dailyFlavor)==null?void 0:d.fx)==="gossip_intel"?1.1:1;return Math.round(ts(s)*on(r)*a*(i.intelK||1)*Xo(e)*u*l)}function ln(e,t){if(!ys(e,t))return 0;const s=e.volSold[t]??0,n=e.volBlab[t]?Zo:1,o=e.hotIntelFloor===t?1.4:1,i=ts(0)+ts(1)+ts(2);return Math.round(i*hi(e)*on(s)*n*Xo(e)*o)}const Ae=2,Ke=2,no=2,Ct=[{id:"sec_royal",target:"皇室征缴特使",title:"《特使军饷签账单》",short:"反杀皇室征缴 +180G",gossip:"表面高喊“为陛下筹饷”，上个月在绯红阁连点七晚《锁妖塔小夜曲》，全用北境军费挂账。"},{id:"sec_tax",target:"市政税务总稽查",title:"《税吏阴阳私账簿》",short:"免查税 + 3天免检章",gossip:"白天铁面无私查小店税册，晚上喝醉后把城东三家酒馆的免税私章全落在了薇拉梳妆匣里。"},{id:"sec_syndicate",target:"黑商会暗街大佬",title:"《暗通城卫军密信》",short:"反杀黑商会 +220G",gossip:"嘴上吹嘘最讲道义，私下给城卫军队长写信出卖自家堂口坐标，信封上还沾着红酒印。"},{id:"sec_landlord",target:"铁面收租官霍克",title:"《十壶烈酒赊账条》",short:"当期房租直接 6 折",gossip:"收租时拍桌子震天响，其实每月十五都躲在沙龙角落赊账买醉，至今还欠着薇拉十壶红葡萄酒。"},{id:"sec_auditor",target:"商会暗访打假员",title:"《包厢私卖真印条》",short:"暗档秘辛 · 风月把柄",gossip:"天天装成穷猎人来抓小店卖假货，自己却在沙龙包厢里兜售印歪的商会铜徽章。"},{id:"sec_senate",target:"王城商会元老院",title:"《绯红沙龙分红密契》",short:"暗档秘辛 · 终局线索",gossip:"锁妖塔下最赚钱的两门生意：塔里卖命的装备，塔外销金的温柔乡——后面盖着同一枚火漆印。"}];Object.fromEntries(Ct.map(e=>[e.id,e]));const io={贪婪:{quote:"“嘘！薇拉小姐私下约我独酌？这事和这条消息我绝不跟穷鬼乱讲——不够钱我去酒馆签条子，贵货全给我包起来！”",effectTitle:"贪婪封口 · 借钱扫高价货",effectDesc:"钱袋 +45% · 临时 +1 装备槽 · 讲价容差 +35%（清高价大件神器）· 本趟情报彻底封口不再贬值！"},自负:{quote:"“哈哈！头牌果然眼光毒辣！为了活着回去听她唱曲，这次老子破例穿副体面盔甲、顺便听听塔里消息！”",effectTitle:"护花榜一大哥 · 攻破双死穴",effectDesc:"破例开放护甲槽 + 肯买情报 · 活着回店分你 +35% 沙龙回扣；押他阵亡赔率再 +0.4×！"},精明:{quote:"“咳……薇拉小姐特意留了今晚头排雅座？我、我当然不能提着寒酸家伙去丢脸！”（耳根通红，默默收起了放大镜）",effectTitle:"精明上头 · 硬装阔佬",effectDesc:"验货率骤降 70%（镀金假货也难看穿）· 掏私房钱钱袋 +35% · 野心 +1 层强冲深层！"},谨慎:{quote:"“沙龙那帮人总笑我缩手缩脚……今晚有薇拉小姐作证，刀剑我也挑最体面的买！”",effectTitle:"谨慎破戒 · 甩开刹车",effectDesc:"武器愿付从 0.82× 飙升至 1.28× · 野心 +1 层 · 踩坑阵亡免除谨慎专属 −8 风评反噬！"}},xi=["“早知道就不在薇拉面前吹牛单刷这一层了……”","“帮我告诉薇拉……下辈子我还给她点《锁妖塔小夜曲》……”","“可恶！这把闪闪发光的镀金剑怎么一砍就卷刃了！我面子往哪搁！”","“今晚绯红阁的头排雅座……便宜隔壁那个游侠了……”","“临出门还喷了半瓶香露，结果全喂了塔里的臭怪物！”","“掌柜……替我把兜里那张绯红邀请函烧了吧，别让她笑话我……”"],Lo=[{id:"flv_vera_song",icon:"🏮",title:"绯红阁昨夜又唱满堂彩",desc:"听说昨晚铁牙格鲁为了给薇拉多点一曲，把原本留着买锁子甲的钱全赏了出去，今早正满街借钱。",fx:"sunny_first",fxHint:"首位进店猎人虚荣心爆棚（钱袋 +12%）"},{id:"flv_vera_smith",icon:"🔨",title:"王铁匠半夜逛后巷",desc:"王铁匠白天嘴上天天骂红灯沙龙伤风败俗，昨晚却被金牙看见拎着新打的银发簪在绯红阁后门转了三圈。",fx:"none",fxHint:"全街男人的口是心非"},{id:"flv_vera_hock",icon:"💋",title:"收租官领口沾着一星胭脂",desc:"霍克收租官路过街口时领口蹭着一点暗红脂粉，被你似笑非笑盯了一眼，破天荒没拍柜台就匆匆走了。",fx:"hangover_tol",fxHint:"街坊都看乐了，今日讲价气氛松快"},{id:"flv_vera_fan",icon:"🪭",title:"蕾丝折扇的暗号",desc:"清晨开门时，门槛上不知谁搁着一片带着玫瑰与火漆味的红丝绒——街尾头牌今早心情不错。",fx:"cat_coin",fxHint:"拾到小费彩头 +15G"},{id:"flv_vera_brag",icon:"🍷",title:"酒桌吹牛比赛",desc:"绯红沙龙昨晚开了“谁进塔最深”的口头赌局，一群平时抠门的精明老客喝高后全拍了胸脯。",fx:"gossip_intel",fxHint:"醉话里漏出塔内碎片（情报残页 +1）"},{id:"flv_vera_perfume",icon:"🌹",title:"脂粉飘进橡木柜台",desc:"绯红阁的小厮路过洒了半盏玫瑰露，整个柜台都飘着若有若无的甜香，进门的猎人眼睛都直了。",fx:"hangover_tol",fxHint:"客人们被香气熏得晕乎乎"}];function ao(){return{unlocked:!1,comicShown:!1,invites:0,lastInviteDay:0,blackmail:0,rentDiscountsUsed:0,auditExemptUntil:0,perfumeGoodsId:null,uwOrdersProgress:0,volSoldProgress:0,triggeredBloodKeys:{},triggeredChampIds:{},secretCodex:{},invitationsUsed:0,blackmailsUsed:0,vipRebateTotal:0,nightNote:"",whiteStreakDays:0,wineCount:0,wineLastDay:0,privateNightCount:0,privateNightLastDay:0,vipStockBoostDay:0}}const wi="“掌柜算盘打得太精，眼里却只映着铜板——莫非这温柔乡里的酒，还不如账本上的墨香迷人？罢了，今夜这盏灯，先替你留着吧。”",ht=450,pt=1100,Si=3,Go=["薇拉执起琉璃杯隔着轻纱轻轻一碰：“好久没见过花钱不眨眼的掌柜了，今夜的酒，算我替阁楼谢您。”","暗红丝绒袖口拂过你手背，留下半缕微醺玫瑰香：“白日里跟那群满身铁锈味的猎人打交道累坏了吧？喝完这壶，别急着回账房。”","她掩唇低笑，帽檐暗影里只露出微扬的唇角：“这般挥金如土……老板，您就不怕哪天我真把那封只给您的信，塞进您口袋里？”","酒液摇曳如暖红霓虹，薇拉轻声叹息：“满城豪客来来去去，唯有您肯把真金白银花在虚无缥缈的温柔上——真是位可爱的坏老板。”"];function Mi(e){const t=Ge(e);if(!t.unlocked)return{ok:!1,msg:"尚未结识头牌「绯红·薇拉」"};if(t.wineLastDay===e.day)return{ok:!1,msg:"今晚已饮过猩红陈酿，明日再赴佳约"};if(e.cash<ht)return{ok:!1,msg:`手头还差 ${Math.ceil(ht-e.cash)}G 才够点一壶猩红陈酿`};e.cash-=ht,t.wineCount=(t.wineCount??0)+1,t.wineLastDay=e.day;const s=e.rep<=25;s||z(e,2,"绯红阁一掷千金饮陈酿");const n=Go[(t.wineCount-1)%Go.length];return t.nightNote=n,M(e,{k:"event",t:`绯红夜宴 · 点一壶猩红陈酿（第 ${t.wineCount} 壶）`,v:-ht,note:s?"黑道教父夜夜笙歌 · 黑名稳守不洗白":"纯消费 · 风评 +2"}),{ok:!0,msg:`${n}（${s?"黑名如铁 · 不洗白":"风评 +2"}）`}}function _i(e){const t=Ge(e);if(!t.unlocked)return{ok:!1,msg:"尚未结识头牌「绯红·薇拉」"};const s=t.privateNightCount??0;if(s>=2)return{ok:!1,msg:"本季包场红灯已挂满 2 次，留点悬念给下季吧"};const n=t.privateNightLastDay??0;if(n>0&&e.day-n<4)return{ok:!1,msg:`雅座整修余香未散（还需等 ${4-(e.day-n)} 天）`};if(e.cash<pt)return{ok:!1,msg:`手头还差 ${Math.ceil(pt-e.cash)}G 才够包场挂红灯`};e.cash-=pt,t.privateNightCount=s+1,t.privateNightLastDay=e.day,t.vipStockBoostDay=e.day+1;const o=e.rep<=25;o||z(e,3,"绯红阁包场挂红灯声震塔下"),e.vanity||(e.vanity={}),e.vanity.bonusScore=(e.vanity.bonusScore??0)+3;const i="绯红阁今夜大门早早落锁、只挂一盏专属暖红灯！消息连夜传遍黑巷——货郎听说您手笔惊人，明早必先把压箱底的高阶顺手尖货挑来孝敬您！";return t.nightNote=i,M(e,{k:"event",t:`绯红夜宴 · 今夜包场挂红灯（${t.privateNightCount}/2）`,v:-pt,note:o?"次日进货必出高阶顺手尖货 · 黑道排面不洗白":"次日进货必出高阶顺手尖货 · 风评 +3"}),{ok:!0,msg:i}}function dn(e){var t;return cn(e)&&(((t=e.salon)==null?void 0:t.wineCount)??0)>=Si}const nt={seal:"致：锁妖塔下唯一的老板",scentNote:"火漆尚带余温，暗红绒纸间漫开一缕微醺玫瑰酒香——宽檐丝绒帽檐下那道始终未曾露面的剪影，唇角微扬。",lines:["「这张邀请函，不再是塞给那些傻乎乎送命的可怜人儿的——而是专门留给你的……」","「今夜，请早点打烊，与我一起，共赴霓虹色的温柔乡吧，我亲爱的老板~」"],signature:"—— 绯红·薇拉 亲启"};function Ti(e){const t=e.salon;if(!(t!=null&&t.unlocked))return null;if(e.rep>=80&&e.dayFake===0){if(t.whiteStreakDays=(t.whiteStreakDays??0)+1,t.whiteStreakDays>=3){t.whiteStreakDays=0;const s="全城盛赞「百年清白良心铺」，大人物们都爱往你柜台寄放体面私物——薇拉笑着顺手送你 1 份权贵黑料！";return Lt(e,"白道连清高誉名流引荐",s,"sec_auditor")?s:t.nightNote??s}}else t.whiteStreakDays=0;return null}function cn(e){const t=e.salon;return t!=null&&t.unlocked?Ss(e)>=2&&t.blackmailsUsed>=2&&t.invitationsUsed>=5:!1}function Ge(e){return e.salon||(e.salon=ao()),e.salon}function Ss(e){var t;return Object.values(((t=e.salon)==null?void 0:t.secretCodex)??{}).filter(Boolean).length}function ro(e){return e.rep>=75||e.rep<=25?3:4}function Ci(e,t){const s=Ge(e);return s.unlocked||!(e.season>=3||((t==null?void 0:t.totalSeasons)??0)>=2)||e.day<3?!1:(s.unlocked=!0,s.invites=Math.min(Ae,Math.max(1,s.invites+1)),s.lastInviteDay=e.day,s.nightNote="头牌「绯红·薇拉」派小厮送来第一封【绯红邀请函】——招待客人时可当场递出，看穿人心的虚荣把戏！",t&&(t.veraUnlocked=!0),!0)}function Li(e,t=Math.random){const s=Ge(e);if(!s.unlocked)return;s.perfumeGoodsId=null;const n=fe(e);n.length>0&&(s.invitationsUsed>0||s.blackmailsUsed>0)&&t()<.45&&(s.perfumeGoodsId=Y(n,t).id);const o=ro(e);e.day>s.lastInviteDay&&e.day-s.lastInviteDay>=o&&(s.invites<Ae?(s.invites+=1,s.lastInviteDay=e.day,s.nightNote=`绯红阁小厮趁清晨送来 1 封【绯红邀请函】（现存 ${s.invites}/${Ae} 封）：“薇拉小姐问掌柜，今儿打算抬举哪位冤大头？”`):(s.lastInviteDay=e.day,s.nightNote=`柜台抽屉已囤满 ${Ae} 封【绯红邀请函】，香帕快散味了——今儿赶紧塞给哪位难缠客人吧！`))}function Gi(e,t,s){const n=Ge(e);if(!n.unlocked)return{ok:!1,err:"尚未结识红灯沙龙头牌薇拉"};if(n.invites<=0)return{ok:!1,err:"手头暂无绯红邀请函（每 2–3 天刷新）"};if(t.done)return{ok:!1,err:"该客人已离开柜台"};if(t.veraInvited)return{ok:!1,err:"本趟已向这位客人递过邀请函"};if(n.invites-=1,n.invitationsUsed+=1,t.veraInvited=!0,s&&(s.veraInvitedTraits||(s.veraInvitedTraits={}),s.veraInvitedTraits[t.trait]=!0),t.trait==="精明"){const i=Math.round(t.purse*.25);t.purse+=i}else if(t.trait==="贪婪"){const i=Math.round(t.purse*.3);t.purse+=i}else t.trait==="谨慎"?t.purse+=Math.round(t.purse*.12):t.trait==="自负"&&(t.purse+=Math.round(t.purse*.16));const o=io[t.trait];return M(e,{k:"event",t:`递出绯红邀请函 · ${t.cls}（${t.trait}）`,v:0,note:o.effectTitle,journalOnly:!0}),{ok:!0,quote:o.quote,effectTitle:o.effectTitle,effectDesc:o.effectDesc}}function Lt(e,t,s,n){const o=Ge(e);return o.unlocked?(n&&(o.secretCodex[n]=!0),o.blackmail>=Ke?(o.nightNote=`${s}（黑料已囤满 ${Ke}/${Ke} 份，下次强权敲门或收租日直接亮出来反杀！）`,!1):(o.blackmail+=1,o.nightNote=`${s}（免费获赠【权贵枕边黑料】×1，现存 ${o.blackmail}/${Ke} 份）`,M(e,{k:"event",t:`薇拉赠权贵黑料 · ${t}`,v:0,note:"可 100% 免费反杀下次外部强权或霍克收租 6 折",journalOnly:!0}),!0)):!1}function Bi(e,t,s,n){const o=Ge(e);if(!o.unlocked)return null;const i=`${t}_st${n}`;if(o.triggeredBloodKeys[i])return null;o.triggeredBloodKeys[i]=!0;const r=n===2?"传世嗜血凶器":"沾血凶器",a=n===2?`薇拉深夜披黑斗篷观瞻【嗜血·${s}】，轻抚刃口笑叹：“饮过这么多血的名刃，比贵族胸前的勋章顺眼多了。”`:`听说店里出了沾血的【${s}】，薇拉悄然差人送来一封密札，并免费奉上权贵把柄！`;return Lt(e,`观瞻${r}【${s}】`,a,n===2?"sec_senate":"sec_auditor")?`💋 薇拉夜访观瞻【${s}】，免费赠你 1 份【权贵枕边黑料】！`:null}function Di(e){const t=Ge(e);return t.unlocked?(t.uwOrdersProgress+=1,t.uwOrdersProgress>=3?(t.uwOrdersProgress=0,Lt(e,"鬼舌塔底奇珍献礼","老三鬼舌把塔底捡到的发光石像鬼泪晶托你转赠薇拉，头牌大喜过望，顺手塞回一份权贵黑料！")?"💋 鬼舌奇珍讨得薇拉欢心，回赠【权贵枕边黑料】×1！":null):null):null}function un(e,t,s){const n=Ge(e);return n.unlocked?t==="streak"&&s!==void 0?n.triggeredChampIds[s]?null:(n.triggeredChampIds[s]=!0,Lt(e,"引荐三连胜名宿入阁","你养出的 3 连胜高手凯旋后直奔绯红阁请客，薇拉开心给你塞来一份【权贵枕边黑料】！")?"💋 3连胜名宿捧场绯红阁，薇拉回赠【权贵枕边黑料】×1！":null):t==="volume"&&(n.volSoldProgress+=1,n.volSoldProgress>=3)?(n.volSoldProgress=0,Lt(e,"全城热捧《怪物攻略》","你装订的整册攻略在绯红沙龙酒桌上被抢疯了，薇拉特意回赠 1 份【权贵枕边黑料】！")?"💋 攻略在沙龙爆火，薇拉回赠【权贵枕边黑料】×1！":null):null:null}function Ei(e){const t=Ge(e),s=e.pressureEvent;if(!s||s.resolved)return{ok:!1,msg:"当前没有强权敲门事件"};if(!t.unlocked||t.blackmail<=0)return{ok:!1,msg:"手头暂无【权贵枕边黑料】"};if(t.blackmail-=1,t.blackmailsUsed+=1,s.resolved=!0,s.kind==="royal_levy"){t.secretCodex.sec_royal=!0;const o=100;return e.cash+=o,M(e,{k:"event",t:"黑料反杀皇室特使 · 封口费",v:o,note:"亮出绯红阁军饷签账单，免缴且反赚"}),s.resultText=`你慢悠悠把《特使军饷签账单》推到烛火下！特使脸色惨白、当场撕毁征缴令，还哆哆嗦嗦塞给你 +${o}G 封口费仓皇逃走！`,{ok:!0,msg:s.resultText}}if(s.kind==="tax_audit")return t.secretCodex.sec_tax=!0,t.auditExemptUntil=e.day+3,z(e,2,"黑料拿捏税吏免税"),M(e,{k:"event",t:"黑料反杀市政税吏 · 免检通行章",v:0,note:"3日内商会打假员不查店 · 风评+2"}),s.resultText="你翻开薇拉给的《税吏阴阳私账簿》念了两行！税吏满头大汗当场免税，还颤着手给你盖了张「3 天免检通行章」（风评 +2）！",{ok:!0,msg:s.resultText};t.secretCodex.sec_syndicate=!0;const n=120;return e.cash+=n,z(e,3,"黑料震慑黑商会"),M(e,{k:"event",t:"黑料反杀黑商会 · 赔礼费",v:n,note:"亮出暗通城卫军密信，反赚 +120G"}),s.resultText=`你微笑着亮出黑商会头子暗通城卫军的密信副本！满脸横肉的打手瞬间软了膝盖，赔笑奉上 +${n}G 赔礼金（风评 +3）连夜滚蛋！`,{ok:!0,msg:s.resultText}}function us(e){const t=e.salon;return!!(t!=null&&t.unlocked&&t.blackmail>0&&t.rentDiscountsUsed<no)}function Ai(e){if(!us(e))return!1;const t=Ge(e);return t.blackmail-=1,t.blackmailsUsed+=1,t.rentDiscountsUsed+=1,t.secretCodex.sec_landlord=!0,!0}function Pi(e,t){t.totalSeasons=Math.max(2,t.totalSeasons),t.seasonNum=Math.max(3,t.seasonNum),t.veraUnlocked=!0,t.unlockedStyles={...t.unlockedStyles,classic:!0,fake_lord:!0},e.season=Math.max(3,e.season),e.skipTutor=!0,e.day<3&&(e.day=3);const s=Ge(e);return s.unlocked=!0,s.comicShown=!0,s.invites=Math.max(1,s.invites),s.blackmail=Math.max(1,s.blackmail),s.lastInviteDay=e.day,"已进入第 3 周目并解锁头牌「绯红·薇拉」（附赠邀请函 ×1 + 权贵黑料 ×1）！"}const ss={};function ee(e){return ss[e]??e}const K={shopStage:"./art/shop_counter_stage.jpg",gollumDrag:"./art/scene_gollum_drag.jpg",gollumEmpty:"./art/scene_gollum_empty.jpg",rentHand:"./art/scene_rent_hand.jpg",prologueTower:"./art/prologue_tower_hunters.jpg",prologueGollums:"./art/prologue_shop_gollums.jpg",bgWoodDesk:"./art/bg_wood_desk.jpg",bgParchment:"./art/bg_parchment.jpg",bgParchmentScroll:"./art/bg_parchment_scroll.png",propFakeGoldSword:"./art/prop_fake_gold_sword.jpg",endingCrimsonSovereign:"./art/ending_crimson_sovereign.jpg",endingMastermind:"./art/ending_mastermind.jpg",endingChampion:"./art/ending_champion.jpg",classSwordPng:"./art/class_sword.png",classGuardPng:"./art/class_guard.png",classMagePng:"./art/class_mage.png",classThiefPng:"./art/class_thief.png",classRangerPng:"./art/class_ranger.png",traitGreedPng:"./art/trait_greed.png",traitPridePng:"./art/trait_pride.png",traitSmartPng:"./art/trait_smart.png",traitCarePng:"./art/trait_care.png",gollumPawPng:"./art/gollum_paw.png",gollumToothPng:"./art/gollum_tooth.png",gollumTonguePng:"./art/gollum_tongue.png",comicThirdGollum:"./art/comic_secret_third_gollum.jpg",comicUw1:"./art/comic_uw_1.jpg",comicUw2:"./art/comic_uw_2.jpg",comicUw3:"./art/comic_uw_3.jpg",npcVeraPng:"./art/npc_vera.png",npcLandlordPng:"./art/npc_landlord.png",npcSmithPng:"./art/npc_smith.png",npcRolandPng:"./art/npc_roland.png",npcVeteranPng:"./art/npc_veteran.png",comicVeraSalon:"./art/comic_vera_salon.jpg",comicVera1:"./art/comic_vera_1.jpg",comicVera2:"./art/comic_vera_2.jpg",comicVera3:"./art/comic_vera_3.jpg"};function Ri(){if(typeof document>"u")return;const e=document.getElementById("__HD_ART_DATA__");if(!(!e||!e.textContent))try{const t=JSON.parse(e.textContent),s=typeof URL<"u"&&typeof URL.createObjectURL=="function"&&typeof Blob<"u"&&typeof atob=="function";for(const[o,i]of Object.entries(t)){let r=i;if(s&&i.startsWith("data:"))try{const a=i.indexOf(","),l=i.slice(5,a).split(";")[0]||"application/octet-stream",d=atob(i.slice(a+1)),h=new Uint8Array(d.length);for(let f=0;f<d.length;f++)h[f]=d.charCodeAt(f);r=URL.createObjectURL(new Blob([h],{type:l}))}catch{r=i}ss[o]=r}const n=K;for(const o of Object.keys(n)){const i=n[o];i&&ss[i]&&(n[o]=ss[i])}e.textContent=""}catch{}}const Ii={剑士:K.classSwordPng,守卫:K.classGuardPng,法师:K.classMagePng,盗贼:K.classThiefPng,游侠:K.classRangerPng},qi={贪婪:K.traitGreedPng,自负:K.traitPridePng,精明:K.traitSmartPng,谨慎:K.traitCarePng},Bo={贪婪:`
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
  `},Fi={剑士:`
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
  `},Oi={贪婪:`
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
  `};function lo(e,t){const s=qi[e];return s?`<img class="${t}" src="${ee(s)}" alt="${e}道具" draggable="false" />`:`<svg class="${t}" viewBox="0 0 64 64" aria-hidden="true">${Oi[e]}</svg>`}function co(e,t,s){const n=Ii[e];return n?`
      <svg class="trait-bg-svg" viewBox="0 0 160 160" aria-hidden="true">${Bo[t]}</svg>
      <img class="${s} sprite-png" src="${ee(n)}" alt="${e}" draggable="false" />
    `:`
    <svg class="${s}" viewBox="0 0 160 160" aria-hidden="true">
      ${Bo[t]}
      ${Fi[e]}
    </svg>
  `}function wt(e,t,s=48){const n=ve[t],o=He[e],i=Math.max(20,Math.round(s*.46)),r=s>=30?" zoomable-art":"",a=s>=30?` data-zoom-portrait="guest:${e}:${t}"`:"";return`
    <div class="av-wrap av-modular${r}"${a} style="--av-glow:${n.edgeHex};width:${s}px;height:${s}px;background:radial-gradient(circle at 50% 35%, ${n.bgHex}, #140f0a 88%);border:2px solid ${n.edgeHex};box-shadow:inset 0 0 12px rgba(0,0,0,.55), 0 2px 6px rgba(0,0,0,.5)" title="${e}·${t}" data-cls-color="${o.color}">
      ${co(e,t,"av-base-layer")}
      <div class="av-trait-prop" style="width:${i}px;height:${i}px">
        ${lo(t,"trait-prop-el")}
      </div>
    </div>
  `}function Do(e,t,s="nod"){const n=ve[t],o=s==="frown"?'<span class="comic-fx fx-sweat">💧</span>':s==="dark"?'<span class="comic-fx fx-anger">💢</span>':s==="happy"?'<span class="comic-fx fx-spark">✦</span>':"";return`
    <div class="stage-char mood-${s}">
      <div class="stage-modular-frame" style="border-color:${n.edgeHex};background:radial-gradient(circle at 50% 38%, ${n.bgHex} 0%, #1d150e 74%, #100b07 100%)">
        ${co(e,t,"stage-class-layer")}
        <div class="stage-trait-badge" style="border-color:${n.edgeHex}">
          ${lo(t,"stage-trait-prop")}
        </div>
      </div>
      ${o}
    </div>
  `}function Ni(e,t){return t>=2&&e.kind==="weapon"&&(e.id==="w3"||e.id==="w1"||e.cls.includes("锐"))?`<img class="fake-prop-img" src="${ee(K.propFakeGoldSword)}" alt="劣质镀金假货" />`:Re(e,t)}const hn={w1:"./art/goods/w1.png",w2:"./art/goods/w2.png",w3:"./art/goods/w3.png",w4:"./art/goods/w4.png",w5:"./art/goods/w5.png",w6:"./art/goods/w6.png",w7:"./art/goods/w7.png",w8:"./art/goods/w8.png",w9:"./art/goods/w9.png",w10:"./art/goods/w10.png",w11:"./art/goods/w11.png",w12:"./art/goods/w12.png",w13:"./art/goods/w13.png",w14:"./art/goods/w14.png",a1:"./art/goods/a1.png",a2:"./art/goods/a2.png",a3:"./art/goods/a3.png",a4:"./art/goods/a4.png",a5:"./art/goods/a5.png",c1:"./art/goods/c1.png",c2:"./art/goods/c2.png",c3:"./art/goods/c3.png",c4:"./art/goods/c4.png",c5:"./art/goods/c5.png",c6:"./art/goods/c6.png"},Eo={w1:`<!-- 生锈匕首：缺口短弯刃 -->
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
    <circle cx="24" cy="23" r="3" fill="#b83228" stroke="#120d08" stroke-width="1.1"/>`};function Ui(e){const t=hn[e];return t?ee(t):null}function Re(e,t=0){const s=hn[e.id];if(s){const i=t===1?'<span class="fake-dot old">旧</span>':t===2?'<span class="fake-dot gild">镀</span>':t===3?'<span class="fake-dot master">印</span>':"";return`<div class="goods-png-wrap"><img class="goods-png" src="${ee(s)}" alt="${e.name}" draggable="false" />${i}</div>`}const n=Eo[e.id]??Eo.w3;let o="";return t===1?o='<circle cx="9" cy="10" r="2.6" fill="#7a4c21" stroke="#120d08" stroke-width="0.9"/><circle cx="27" cy="27" r="2.8" fill="#5e3717" stroke="#120d08" stroke-width="0.9"/>':t===2?o=`<path d="M6 6 L30 30" stroke="#f5d76e" stroke-width="1.5" stroke-dasharray="3 2.5"/>
               <polygon points="27,5 28.8,8.8 32.2,9.5 29.4,12 30.2,15.5 27,13.6 23.8,15.5 24.6,12 21.8,9.5 25.2,8.8" fill="#f5d76e" stroke="#120d08" stroke-width="1"/>`:t===3&&(o=`<circle cx="26" cy="26" r="7" fill="#b83b32" stroke="#120d08" stroke-width="1.6"/>
               <text x="26" y="29" font-size="8" fill="#fff2d6" text-anchor="middle" font-family="serif" font-weight="700">印</text>`),`<svg class="goods-svg" viewBox="0 0 36 36" width="34" height="34" aria-hidden="true">${n}${o}</svg>`}function Nt(e){const t={1:'<circle cx="20" cy="22" r="8" fill="#2e241b" stroke="#120d08" stroke-width="2"/><path d="M12 20 L6 14 M28 20 L34 14" stroke="#120d08" stroke-width="2.2"/><circle cx="17" cy="21" r="1.6" fill="#e8c758"/><circle cx="23" cy="21" r="1.6" fill="#e8c758"/>',2:'<path d="M6 13 L17 20 L23 20 L34 13 L29 29 L11 29 Z" fill="#4f4a43" stroke="#120d08" stroke-width="2.2"/><circle cx="20" cy="18" r="5.5" fill="#3a3630" stroke="#120d08" stroke-width="1.8"/><circle cx="18" cy="17" r="1.3" fill="#e8c758"/><circle cx="22" cy="17" r="1.3" fill="#e8c758"/>',3:'<circle cx="14" cy="21" r="6.5" fill="#40352b" stroke="#120d08" stroke-width="2"/><circle cx="26" cy="21" r="6.5" fill="#40352b" stroke="#120d08" stroke-width="2"/><circle cx="13" cy="20" r="1.6" fill="#d95a4f"/><circle cx="27" cy="20" r="1.6" fill="#d95a4f"/>',4:'<path d="M11 32 L15 11 L25 11 L29 32 Z" fill="#3b4d5c" stroke="#120d08" stroke-width="2.2"/><circle cx="20" cy="15" r="5.5" fill="#23313d" stroke="#120d08" stroke-width="1.8"/><circle cx="18" cy="15" r="1.5" fill="#8ad2e8"/><circle cx="22" cy="15" r="1.5" fill="#8ad2e8"/>',5:'<ellipse cx="20" cy="20" rx="14" ry="9.5" fill="#3b2c20" stroke="#120d08" stroke-width="2.2"/><circle cx="20" cy="20" r="5" fill="#b83b32" stroke="#120d08" stroke-width="1.6"/><circle cx="20" cy="20" r="1.8" fill="#120d08"/>',6:'<circle cx="14" cy="18" r="5" fill="#332b24" stroke="#120d08" stroke-width="2"/><circle cx="26" cy="18" r="5" fill="#332b24" stroke="#120d08" stroke-width="2"/><circle cx="20" cy="26" r="5.5" fill="#332b24" stroke="#120d08" stroke-width="2"/>',7:'<circle cx="20" cy="22" r="7.5" fill="#384d3b" stroke="#120d08" stroke-width="2.2"/><path d="M12 16 Q7 8 15 9 M20 14 Q20 6 24 9 M28 16 Q33 8 25 10" fill="none" stroke="#5e8f66" stroke-width="2.2"/>',8:'<polygon points="20,5 33,16 28,34 12,34 7,16" fill="#5e281d" stroke="#120d08" stroke-width="2.2"/><path d="M14 19 L26 19" stroke="#f5d76e" stroke-width="2.4"/>',9:'<path d="M20 6 L32 33 L8 33 Z" fill="#3a2f4d" stroke="#120d08" stroke-width="2.2"/><circle cx="20" cy="19" r="4" fill="#b79df7" stroke="#120d08" stroke-width="1.4"/>',10:'<circle cx="20" cy="20" r="13.5" fill="#1a0d0b" stroke="#b83b32" stroke-width="2.2" stroke-dasharray="4 2"/><circle cx="20" cy="20" r="6.5" fill="#b83b32"/><circle cx="20" cy="20" r="2.5" fill="#f5d76e"/>'};return`<svg class="mon-svg" viewBox="0 0 40 40" width="38" height="38" aria-hidden="true">${t[e]??t[1]}</svg>`}function Ao(e,t){const s=t?"#c24b42":"#d4ad36";return`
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
  `}function Et(e){return e==="upgrade"?`<svg viewBox="0 0 20 20" width="14" height="14" aria-hidden="true">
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
  </svg>`}function Us(e,t=50){const s=t>=30?" zoomable-art":"",n=t>=30?` data-zoom-portrait="gollum:${e}"`:"";return e==="paw"?`
      <span class="gollum-av gollum-paw${s}"${n} style="--av-glow:#b59258;display:inline-flex;align-items:center;justify-content:center;width:${t}px;height:${t}px;border-radius:6px;border:2px solid #8f7245;background:radial-gradient(circle at 50% 40%, #3c4236, #171410);overflow:hidden;box-shadow:0 2px 8px rgba(0,0,0,.5);flex:0 0 auto">
        <img src="${ee(K.gollumPawPng)}" alt="大咕噜·灰爪" draggable="false" style="width:100%;height:100%;object-fit:contain;display:block" />
      </span>`:`
    <span class="gollum-av gollum-tooth${s}"${n} style="--av-glow:#b59258;display:inline-flex;align-items:center;justify-content:center;width:${t}px;height:${t}px;border-radius:6px;border:2px solid #8f7245;background:radial-gradient(circle at 50% 38%, #4d3221, #17100c);overflow:hidden;box-shadow:0 2px 8px rgba(0,0,0,.5);flex:0 0 auto">
      <img src="${ee(K.gollumToothPng)}" alt="二咕噜·金牙" draggable="false" style="width:100%;height:100%;object-fit:contain;display:block" />
    </span>`}function ji(e){const t={g_cart:'<rect x="6" y="13" width="20" height="10" rx="2" fill="#7d562d" stroke="#120d08" stroke-width="2"/><line x1="26" y1="15" x2="32" y2="10" stroke="#120d08" stroke-width="2.5"/><circle cx="12" cy="26" r="4.5" fill="#4f483e" stroke="#120d08" stroke-width="2"/><circle cx="24" cy="26" r="4.5" fill="#4f483e" stroke="#120d08" stroke-width="2"/>',g_sack:'<ellipse cx="18" cy="22" rx="11" ry="10" fill="#8c6838" stroke="#120d08" stroke-width="2.2"/><path d="M13 12 L10 6 L18 9 L26 6 L23 12 Z" fill="#a67c46" stroke="#120d08" stroke-width="2"/><line x1="12" y1="13" x2="24" y2="13" stroke="#d4ad36" stroke-width="2.4"/>',g_lockpick:'<path d="M9 28 L22 10 L27 12 L25 16" fill="none" stroke="#c8c2b6" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/><path d="M15 29 L26 17 L30 20" fill="none" stroke="#d4ad36" stroke-width="2.4" stroke-linecap="round"/>',g_pen:'<path d="M7 29 L11 21 L25 7 L29 11 L15 25 Z" fill="#3a332c" stroke="#120d08" stroke-width="2" stroke-linejoin="round"/><path d="M23 9 L27 13" stroke="#d4ad36" stroke-width="2"/><path d="M7 29 L12 27" stroke="#f0cf6b" stroke-width="2"/>',g_oil:'<path d="M13 14 L23 14 L26 28 L10 28 Z" fill="#b8842a" stroke="#120d08" stroke-width="2.2"/><rect x="15" y="8" width="6" height="6" fill="#6b4b28" stroke="#120d08" stroke-width="1.8"/><path d="M23 18 Q30 16 28 24" fill="none" stroke="#120d08" stroke-width="2.2"/>',g_horn:'<path d="M7 20 L25 9 L28 27 L7 23 Z" fill="#b83228" stroke="#120d08" stroke-width="2.2" stroke-linejoin="round"/><rect x="8" y="22" width="4" height="8" rx="1" fill="#47301d" stroke="#120d08" stroke-width="1.8"/><ellipse cx="26.5" cy="18" rx="2.8" ry="8.5" fill="#e8c758" stroke="#120d08" stroke-width="1.8"/>',g_smoke:'<circle cx="18" cy="21" r="9.5" fill="#3a3632" stroke="#120d08" stroke-width="2.2"/><path d="M18 11 Q21 5 26 7" fill="none" stroke="#c9a227" stroke-width="2.2"/><circle cx="27" cy="7" r="2.2" fill="#e8523e"/>',g_goldteeth:'<path d="M7 18 Q18 30 29 18 Q18 12 7 18 Z" fill="#4a1915" stroke="#120d08" stroke-width="2.2"/><rect x="11" y="16" width="4.5" height="6" fill="#f5d76e" stroke="#120d08" stroke-width="1.3"/><rect x="16" y="16" width="4.5" height="6.5" fill="#f5d76e" stroke="#120d08" stroke-width="1.3"/><rect x="21" y="16" width="4.5" height="6" fill="#f5d76e" stroke="#120d08" stroke-width="1.3"/>',g_coat:'<path d="M12 7 L24 7 L30 30 L21 30 L18 22 L15 30 L6 30 Z" fill="#4a3a2c" stroke="#120d08" stroke-width="2.2" stroke-linejoin="round"/><path d="M12 7 L18 15 L24 7" fill="#705841" stroke="#120d08" stroke-width="1.8"/>'};return`<svg viewBox="0 0 36 36" width="30" height="30" aria-hidden="true">${t[e]??t.g_sack}</svg>`}function os(e){return`<svg viewBox="0 0 20 20" width="14" height="14" style="vertical-align:-2px;margin-right:2px" aria-hidden="true">${{wax:'<circle cx="10" cy="10" r="8" fill="#d9a738" stroke="#120d08" stroke-width="1.6"/><path d="M10 5 Q14 10 10 15 Q6 10 10 5 Z" fill="#fff1c2" stroke="#120d08" stroke-width="1.2"/>',rust_poison:'<circle cx="10" cy="10" r="8" fill="#4a7038" stroke="#120d08" stroke-width="1.6"/><circle cx="8" cy="9" r="1.6" fill="#d5f29b"/><circle cx="12" cy="12" r="1.8" fill="#d5f29b"/>',bell:'<circle cx="10" cy="10" r="8" fill="#b84232" stroke="#120d08" stroke-width="1.6"/><path d="M10 5 C7.5 5.5 6.5 8 6.5 12 L13.5 12 C13.5 8 12.5 5.5 10 5 Z" fill="#f5d76e" stroke="#120d08" stroke-width="1.2"/>',glue:'<circle cx="10" cy="10" r="8" fill="#5e3a73" stroke="#120d08" stroke-width="1.6"/><path d="M6 12 Q10 5 14 12 Q10 15 6 12 Z" fill="#cfa8f0" stroke="#120d08" stroke-width="1.2"/>'}[e]}</svg>`}function ns(e=18){return`<svg viewBox="0 0 24 24" width="${e}" height="${e}" style="vertical-align:-3px" aria-hidden="true">
    <circle cx="12" cy="12" r="10" fill="#d4ad36" stroke="#120d08" stroke-width="2"/>
    <circle cx="12" cy="12" r="6.8" fill="#7a241b" stroke="#120d08" stroke-width="1.4" stroke-dasharray="3 2"/>
    <text x="12" y="15.5" font-size="9.5" font-weight="900" fill="#fff2cf" text-anchor="middle" font-family="serif">押</text>
  </svg>`}function Hi(e){const s={classic:{fill:"#7d4d1b",rim:"#f0cf6b",icon:'<line x1="16" y1="8" x2="16" y2="23" stroke="#fff0c4" stroke-width="2"/><line x1="8" y1="12" x2="24" y2="12" stroke="#fff0c4" stroke-width="2"/><path d="M7 18 Q10 21 13 18 Z M19 16 Q22 19 25 16 Z" fill="#f5d76e"/>'},fake_lord:{fill:"#8a1c16",rim:"#f2b8a8",icon:'<path d="M8 21 L9 12 L13 16 L16 10 L19 16 L23 12 L24 21 Z" fill="#f5d76e" stroke="#240806" stroke-width="1.3"/><line x1="10" y1="23" x2="22" y2="23" stroke="#fff0c4" stroke-width="2"/>'},bookie:{fill:"#8c6914",rim:"#fff0bd",icon:'<rect x="9" y="9" width="14" height="14" rx="2.5" transform="rotate(-10 16 16)" fill="#f5e6c4" stroke="#1a0f06" stroke-width="1.6"/><circle cx="13" cy="13" r="1.6" fill="#8f1e16"/><circle cx="19" cy="19" r="1.6" fill="#8f1e16"/><circle cx="16" cy="16" r="1.6" fill="#1a0f06"/>'},blade_smith:{fill:"#4a1d3d",rim:"#e3b2d9",icon:'<path d="M22 8 L14 19 L11 16 L19 7 Z" fill="#e8e2d5" stroke="#14090e" stroke-width="1.3"/><line x1="10" y1="15" x2="16" y2="21" stroke="#f0cf6b" stroke-width="2.2"/><path d="M10 21 Q8 24 10 25 Q12 24 10 21 Z" fill="#d9382e"/>'}}[e];return`<svg class="style-wax-svg" viewBox="0 0 32 32" width="30" height="30" aria-hidden="true">
    <path d="M16 2 C21 1.5 27 4 29 9.5 C31.5 14 30 21 26.5 25.5 C22.5 30 15 31 10 28.5 C4.5 26.5 1.5 20.5 2.5 14.5 C3.5 8 8.5 2.5 16 2 Z" fill="${s.fill}" stroke="#120a05" stroke-width="2"/>
    <circle cx="16" cy="16" r="10.5" fill="none" stroke="${s.rim}" stroke-width="1" stroke-dasharray="2.5 2" opacity="0.75"/>
    ${s.icon}
  </svg>`}function zi(){return`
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
  `}function Wi(e,t=!1){return t?`<svg class="slot-ghost-svg" viewBox="0 0 36 36" aria-hidden="true">
      <line x1="7" y1="7" x2="29" y2="29" stroke="#a63228" stroke-width="2.6" stroke-linecap="round"/>
      <line x1="29" y1="7" x2="7" y2="29" stroke="#a63228" stroke-width="2.6" stroke-linecap="round"/>
    </svg>`:`<svg class="slot-ghost-svg" viewBox="0 0 36 36" aria-hidden="true">${{weapon:'<path d="M26 7 L29 10 L16 23 L19 26 L17 28 L13 24 L9 28 L7 26 L11 22 L7 18 L9 16 L12 19 Z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/>',armor:'<path d="M18 6 L28 10 L27 21 C26 26 22 29 18 31 C14 29 10 26 9 21 L8 10 Z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><line x1="18" y1="9" x2="18" y2="28" stroke="currentColor" stroke-width="1.1" opacity="0.6"/>',item:'<path d="M15 7 H21 V12 L26 22 C27 25 25 29 21 29 H15 C11 29 9 25 10 22 L15 12 Z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><line x1="13" y1="7" x2="23" y2="7" stroke="currentColor" stroke-width="1.8"/>',any:'<polygon points="18,6 21,15 30,18 21,21 18,30 15,21 6,18 15,15" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><circle cx="18" cy="18" r="2.2" fill="currentColor" opacity="0.55"/>'}[e]}</svg>`}function Po(e,t=20){return`<svg class="class-emblem-svg" width="${t}" height="${t}" viewBox="0 0 24 24" aria-hidden="true">${{剑士:`
      <path d="M19.5 4.5 L16 5.2 L8.8 12.4 L11.6 15.2 L18.8 8 Z" fill="currentColor"/>
      <path d="M7.2 10.8 L13.2 16.8" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"/>
      <path d="M8.8 15.2 L5.4 18.6" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>
      <circle cx="4.8" cy="19.2" r="1.4" fill="currentColor"/>
    `,守卫:`
      <path d="M12 3.2 L19 5.6 V11.4 C19 15.8 15.9 19 12 20.8 C8.1 19 5 15.8 5 11.4 V5.6 Z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>
      <path d="M12 5.4 V18.6 M7.4 10.6 H16.6" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>
      <circle cx="12" cy="10.6" r="1.5" fill="currentColor"/>
    `,法师:`
      <path d="M6.2 19.4 L14.8 10.8" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"/>
      <polygon points="17.2,4.2 20,7 17.2,9.8 14.4,7" fill="currentColor"/>
      <path d="M12.4 8.2 C13.2 5.4 15.4 3.4 18.4 3.2" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
      <circle cx="17.2" cy="7" r="0.9" fill="#f3e6cc"/>
    `,盗贼:`
      <path d="M5.4 6.2 L8.8 6.4 L14.4 12 L12 14.4 L6.4 8.8 Z" fill="currentColor"/>
      <path d="M18.6 6.2 L15.2 6.4 L9.6 12 L12 14.4 L17.6 8.8 Z" fill="currentColor"/>
      <path d="M13.6 13.6 L18 18 M10.4 13.6 L6 18" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
      <path d="M12 15.2 L14.8 12.4 M12 15.2 L9.2 12.4" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/>
    `,游侠:`
      <path d="M7.2 4.6 C14.6 6.4 17.6 10.8 16.6 19.2" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"/>
      <path d="M7.2 4.6 L16.6 19.2" stroke="currentColor" stroke-width="1.1" stroke-dasharray="2 1.5" opacity="0.72"/>
      <path d="M5.6 18.4 L18.6 5.4" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/>
      <polygon points="19.6,4.4 15.6,5.2 18.8,8.4" fill="currentColor"/>
    `}[e]}</svg>`}function uo(e,t=64){const n={roland:{bg:"#2b2416",edge:"#d4ab46",svg:`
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
      `}}[e],o=t>=30?" zoomable-art":"",i=t>=30?` data-zoom-portrait="story:${e}"`:"",r=e==="landlord"?ee(K.npcLandlordPng):e==="smith"?ee(K.npcSmithPng):e==="roland"?ee(K.npcRolandPng):"";return r?`
    <span class="story-npc-wrap${o}"${i} style="--av-glow:${n.edge};display:inline-flex;align-items:center;justify-content:center;width:${t}px;height:${t}px;border-radius:6px;border:2px solid ${n.edge};background:radial-gradient(circle at 50% 35%, ${n.bg} 0%, #0d0907 100%);box-shadow:0 3px 10px rgba(0,0,0,.45);overflow:hidden;flex:0 0 auto">
      <img src="${r}" alt="${e}" draggable="false" style="width:100%;height:100%;object-fit:contain;object-position:center bottom;display:block;filter:drop-shadow(0 2px 3px rgba(0,0,0,.72))" />
    </span>`:`
    <span class="story-npc-wrap${o}"${i} style="--av-glow:${n.edge};display:inline-flex;width:${t}px;height:${t}px;border-radius:6px;border:2px solid ${n.edge};background:${n.bg};box-shadow:0 3px 10px rgba(0,0,0,.45);overflow:hidden;flex:0 0 auto">
      <svg width="${t}" height="${t}" viewBox="0 0 64 64" class="story-npc-svg" style="display:block;width:100%;height:100%" aria-hidden="true">
        ${n.svg}
      </svg>
    </span>`}function Vi(e=62){const t=ee(K.npcVeteranPng),s=e>=30?" zoomable-art":"",n=e>=30?' data-zoom-portrait="npc:veteran"':"";return`
    <span class="story-npc-wrap${s}"${n} style="--av-glow:#9c8462;display:inline-flex;align-items:center;justify-content:center;width:${e}px;height:${e}px;border-radius:6px;border:2px solid #9c8462;background:radial-gradient(circle at 50% 35%, #30261b 0%, #110d09 100%);box-shadow:0 3px 10px rgba(0,0,0,.48);overflow:hidden;flex:0 0 auto">
      <img src="${t}" alt="神秘旧货老兵" draggable="false" style="width:100%;height:100%;object-fit:contain;object-position:center bottom;display:block;filter:drop-shadow(0 2px 3px rgba(0,0,0,.75))" />
    </span>`}function Xt(e=18){return`
    <svg width="${e}" height="${e}" viewBox="0 0 24 24" style="vertical-align:-3px;flex:0 0 auto" aria-hidden="true">
      <path d="M12 2 L15 4 L19 4 L20 8 L22 12 L20 16 L19 20 L15 20 L12 22 L9 20 L5 20 L4 16 L2 12 L4 8 L5 4 L9 4 Z" fill="#9e2a22" stroke="#f0c869" stroke-width="1.3"/>
      <circle cx="12" cy="12" r="5.5" fill="#7a1c15" stroke="#f0c869" stroke-width="1"/>
      <text x="12" y="15" font-size="8.5" font-weight="900" fill="#fce8b2" text-anchor="middle" font-family="serif">定</text>
    </svg>`}function ho(e=56){const t=e>=30?" zoomable-art":"",s=e>=30?' data-zoom-portrait="gollum:tongue"':"";return`
    <span class="ghost-av${t}"${s} style="--av-glow:#59c98f;display:inline-flex;align-items:center;justify-content:center;width:${e}px;height:${e}px;border-radius:6px;border:2px solid #59c98f;background:radial-gradient(circle at 50% 38%, #19382c, #0b1612);overflow:hidden;box-shadow:0 3px 12px rgba(0,0,0,.55);flex:0 0 auto">
      <img src="${ee(K.gollumTonguePng)}" alt="老三·鬼舌" draggable="false" style="width:100%;height:100%;object-fit:contain;display:block" />
    </span>`}function Zi(){return`
    <div class="comic-triptych uw">
      ${[{src:ee(K.comicUw1),title:"① 每晚钻塔底",sub:"偷运碎铁喂暗洞",cap:"灰爪和金牙每晚背着死人剩饭、碎铁皮和破靴子偷摸往锁妖塔底钻，原来根本不只是为了拾尸体……",color:"#f0cf7b"},{src:ee(K.comicUw2),title:"② 塔底养大老三",sub:"和石像鬼双头犬称兄道弟",cap:"在塔底暗洞角落偷偷养大的第三只小咕噜「鬼舌」，早已跟石像鬼、双头犬全混成了哥们！",color:"#8effbe"},{src:ee(K.comicUw3),title:"③ 人鬼两头通吃",sub:"递来红印怪物密单！",cap:"白天挣猎人的钱，夜里挣怪物的钱——老三每天从塔底暗门钻出来，递上热乎乎的红印怪物密单！",color:"#f5a298"}].map(t=>`
          <div class="comic-panel zoomable-art" data-zoom-img="${t.src}" data-zoom-ratio="comic" data-zoom-title="二周目暗线 · ${t.title}" data-zoom-cap="${t.cap}">
            <div class="comic-panel-frame">
              <img src="${t.src}" alt="${t.title}" draggable="false" />
            </div>
            <div class="comic-panel-cap"><b style="color:${t.color}">${t.title}</b><span>${t.sub}</span></div>
          </div>`).join("")}
    </div>`}function po(e=56){const t=e>=30?" zoomable-art":"",s=e>=30?' data-zoom-portrait="npc:vera"':"";return`
    <span class="vera-av${t}"${s} style="--av-glow:#d95b6a;display:inline-flex;align-items:center;justify-content:center;width:${e}px;height:${e}px;border-radius:6px;border:2px solid #d95b6a;background:radial-gradient(circle at 50% 35%, #4f1826, #14070b);overflow:hidden;box-shadow:0 3px 12px rgba(0,0,0,.58);flex:0 0 auto">
      <img src="${ee(K.npcVeraPng)}" alt="头牌·绯红·薇拉" draggable="false" style="width:100%;height:100%;object-fit:contain;display:block" />
    </span>`}function Ki(){return`
    <div class="comic-triptych vera">
      ${[{src:ee(K.comicVera1),title:"① 香帕敲后门",sub:"红灯马车夜访黑店",cap:"午夜雨巷，一辆挂着暗红提灯的奢华马车停在黑店后门，一只戴黑蕾丝手套的纤手留下系着红丝带的火漆信。",color:"#f5a2ad"},{src:ee(K.comicVera2),title:"② 枕边风猎人心",sub:"权贵猎人全在她掌心",cap:"绯红阁红幕暖灯下，头牌薇拉慢摇黑蕾丝扇——白天装阔的骑士与大腹便便的税吏，醉后全在她酒桌上吐真话。",color:"#ffd29d"},{src:ee(K.comicVera3),title:"③ 邀函＋权贵黑料",sub:"破除难客 · 反杀强权！",cap:"油灯映照橡木柜台：一封玫瑰火漆【绯红邀请函】破除四大性格痛点，一卷红丝带【权贵黑料】反杀强权与高租！",color:"#f0cf7b"}].map(t=>`
          <div class="comic-panel zoomable-art" data-zoom-img="${t.src}" data-zoom-ratio="comic" data-zoom-title="三周目暗线 · ${t.title}" data-zoom-cap="${t.cap}">
            <div class="comic-panel-frame">
              <img src="${t.src}" alt="${t.title}" draggable="false" />
            </div>
            <div class="comic-panel-cap"><b style="color:${t.color}">${t.title}</b><span>${t.sub}</span></div>
          </div>`).join("")}
    </div>`}const fo={crimson_sovereign:{id:"crimson_sovereign",badge:"三周目隐藏终局",accent:"#e8788a",bgFrom:"#581224",bgTo:"#120408",artKey:"endingCrimsonSovereign",sceneTitle:"绯红之夜 · 霓虹雅座",sceneDesc:"宽檐丝绒帽的剪影在暖红提灯下唇角微扬，将一封尚带余温的玫瑰火漆真邀函推至你面前。",svgInner:`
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
    `},mastermind:{id:"mastermind",badge:"隐藏真结局",accent:"#e6bd5c",bgFrom:"#3d2a12",bgTo:"#0f0a06",artKey:"endingMastermind",sceneTitle:"四页密约 · 绞肉机大股东",sceneDesc:"四张泛黄商会密约在桌面严丝合缝拼成完整地契，你在锁妖塔黑影上轻轻拨动黄金算盘。",svgInner:`
      <rect width="480" height="300" fill="url(#g)" />
      <polygon points="240,18 286,210 194,210" fill="#18120c" stroke="#c99c3c" stroke-width="2.5" opacity="0.72"/>
      <rect x="82" y="138" width="144" height="62" rx="3" fill="#e6cfa4" stroke="#22160c" stroke-width="3.5"/>
      <rect x="254" y="138" width="144" height="62" rx="3" fill="#dec492" stroke="#22160c" stroke-width="3.5"/>
      <rect x="82" y="210" width="144" height="62" rx="3" fill="#d9bc86" stroke="#22160c" stroke-width="3.5"/>
      <rect x="254" y="210" width="144" height="62" rx="3" fill="#e8d2a8" stroke="#22160c" stroke-width="3.5"/>
      <circle cx="240" cy="205" r="28" fill="#a82822" stroke="#f5d16c" stroke-width="3.5"/>
      <path d="M226 205 L240 191 L254 205 L240 219 Z" fill="#f5d16c"/>
      <path d="M126 164 H204 M276 164 H358 M116 238 H198 M282 238 H366" stroke="#5c3e1e" stroke-width="3" stroke-dasharray="10 6"/>
    `},champion:{id:"champion",badge:"白道巅峰结局",accent:"#7cd8a5",bgFrom:"#1b3a2e",bgTo:"#0b1411",artKey:"endingChampion",sceneTitle:"残塔之巅 · 唯一生还者",sceneDesc:"崩裂的十层塔顶晨光破云，满身伤痕的胜者拄着你卖出的兵器回望塔下街，竟活着走穿深渊。",svgInner:`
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
    `}};function mo(e){const t=fo[e];if(t.artKey)return ee(K[t.artKey]);const s=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 300"><defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="${t.bgFrom}"/><stop offset="100%" stop-color="${t.bgTo}"/></linearGradient></defs>${t.svgInner}<rect x="6" y="6" width="468" height="288" rx="4" fill="none" stroke="${t.accent}" stroke-width="3" opacity="0.65"/></svg>`;return`data:image/svg+xml;charset=utf-8,${encodeURIComponent(s)}`}function Yi(e,t,s){if(e==="crimson_sovereign")return pn();const n=fo[e],o=mo(e),i=!!n.artKey;return`
    <div class="ending-cg-frame" style="border-color:${n.accent}">
      <div class="ending-cg-ambient" style="background-image:url('${o}')"></div>
      <div class="ending-cg-visual ${i?"is-cinematic":""} zoomable-art" data-zoom-img="${o}" data-zoom-ratio="wide" data-zoom-badge="${n.badge}" data-zoom-title="${t}" data-zoom-cap="${n.sceneDesc}">
        <img src="${o}" alt="${t}" draggable="false" />
      </div>
      <div class="ending-cg-foot">
        <b style="color:${n.accent}">✦ ${n.sceneTitle}</b>
        <span>${s}</span>
      </div>
    </div>`}function pn(){const e=ee(K.endingCrimsonSovereign);return`
    <div class="ending-cg-frame is-crimson" style="border-color:#e6a96c">
      <div class="ending-cg-ambient" style="background-image:url('${e}')"></div>
      <div class="ending-cg-visual is-cinematic zoomable-art" data-zoom-img="${e}" data-zoom-ratio="wide" data-zoom-badge="三周目隐藏终局" data-zoom-title="绯红之夜 · 无冕之王" data-zoom-cap="“今夜，请早点打烊，与我一起，共赴霓虹色的温柔乡吧，我亲爱的老板~”">
        <img src="${e}" alt="绯红之夜·无冕之王" draggable="false" />
      </div>
      <div class="ending-cg-foot is-crimson-foot">
        <span>“今夜，请早点打烊，与我一起，共赴霓虹色的温柔乡吧，我亲爱的老板~”</span>
      </div>
    </div>`}function Qi(e){if(e.startsWith("guest:")){const[,t,s]=e.split(":"),n=t,o=s,i=He[n],r=ve[o];return!i||!r?null:{kind:"portrait",title:`${n} · ${o}`,cap:`${i.baseSummary} ｜ 【${o}】${r.temperLine}`,edgeColor:r.edgeHex,bgStyle:`radial-gradient(circle at 50% 36%, ${r.bgHex} 0%, #1d150e 72%, #0e0a06 100%)`,innerHtml:`
        ${co(n,o,"lb-portrait-main")}
        <div class="lb-portrait-prop" style="border-color:${r.edgeHex}">
          ${lo(o,"lb-portrait-prop-el")}
        </div>
        <div class="lb-portrait-tag" style="border-color:${r.edgeHex};background:${r.bgHex}">${n} · ${o}</div>`}}if(e==="gollum:paw")return{kind:"portrait",title:"大咕噜 · 灰爪",cap:"粗壮驼背、肩扛补丁拖尸麻袋与锈铁铲的忠实苦力——天黑准点钻塔扒装备，从不问价钱。",edgeColor:"#a68852",bgStyle:"radial-gradient(circle at 50% 38%, #3c4236 0%, #1d1a14 70%, #0e0c09 100%)",innerHtml:`<img class="lb-portrait-main" src="${ee(K.gollumPawPng)}" alt="大咕噜·灰爪" draggable="false" />`};if(e==="gollum:tooth")return{kind:"portrait",title:"二咕噜 · 金牙",cap:"歪戴插红羽侦察帽、咧嘴露贼亮大金门牙的机灵鬼——专干蹲点放风、偷抄情报与点冷烟。",edgeColor:"#a68852",bgStyle:"radial-gradient(circle at 50% 36%, #523420 0%, #20140d 70%, #0f0a07 100%)",innerHtml:`<img class="lb-portrait-main" src="${ee(K.gollumToothPng)}" alt="二咕噜·金牙" draggable="false" />`};if(e==="gollum:tongue")return{kind:"portrait",title:"老三 · 鬼舌",cap:"被灰爪和金牙在锁妖塔底暗洞偷偷养大的第三只小咕噜——如今与满塔怪物称兄道弟，替掌柜人鬼两头通吃。",edgeColor:"#59c98f",bgStyle:"radial-gradient(circle at 50% 38%, #1d4233 0%, #0f211a 72%, #08120e 100%)",innerHtml:`<img class="lb-portrait-main" src="${ee(K.gollumTonguePng)}" alt="老三·鬼舌" draggable="false" />`};if(e==="npc:vera")return{kind:"portrait",title:"红灯沙龙头牌 · 绯红·薇拉",cap:"宽檐丝绒羽帽永远压低遮眼，只露一抹绯红微唇。塔下男人们白天在柜台装阔，夜里全在她酒桌上吐真话。",edgeColor:"#e68c9a",bgStyle:"radial-gradient(circle at 50% 34%, #5c1629 0%, #240810 70%, #100307 100%)",innerHtml:`<img class="lb-portrait-main" src="${ee(K.npcVeraPng)}" alt="头牌·绯红·薇拉" draggable="false" />`};if(e==="npc:veteran")return{kind:"portrait",title:"神秘旧货老兵",cap:"兜帽与破盔压住双眼，怀里总揣着沾血麻袋、半截古剑与来路不明的商会暗账残页。",edgeColor:"#9c8462",bgStyle:"radial-gradient(circle at 50% 34%, #3c3022 0%, #18130d 70%, #0b0806 100%)",innerHtml:`<img class="lb-portrait-main" src="${ee(K.npcVeteranPng)}" alt="神秘旧货老兵" draggable="false" />`};if(e.startsWith("story:")){const t=e.slice(6),n={roland:{title:"菜鸟圣骑士 · 小罗兰",cap:"戴着略显肥大的歪斜圣殿铁盔，怀揣热血与轻信，总把黑店当成塔下最仁慈的补给站。",edge:"#d4ab46",bg:"radial-gradient(circle at 50% 36%, #3c301c 0%, #1b150d 72%, #0e0b07 100%)",png:ee(K.npcRolandPng)},smith:{title:"街对面 · 王铁匠",cap:"浓密大胡子配厚皮围裙，成天举着锻锤和铁钳在街对面骂黑店卖破烂——暗地里手艺却硬得很。",edge:"#d46a34",bg:"radial-gradient(circle at 50% 36%, #452318 0%, #1c100b 72%, #0e0806 100%)",png:ee(K.npcSmithPng)},landlord:{title:"铁面收租官 · 霍克",cap:"压低宽檐商会黑官帽，手里攥着生锈大铁锁与红火漆租契账本，每逢五日必准时来敲橡木柜台。",edge:"#6f96ba",bg:"radial-gradient(circle at 50% 36%, #1f3042 0%, #101821 72%, #080c11 100%)",png:ee(K.npcLandlordPng)}}[t];if(!n)return null;if(n.png)return{kind:"portrait",title:n.title,cap:n.cap,edgeColor:n.edge,bgStyle:n.bg,innerHtml:`<img class="lb-portrait-main" src="${n.png}" alt="${n.title}" draggable="false" />`};const o=uo(t,280).replace(/data-zoom-portrait="[^"]*"/g,"").replace(/zoomable-art/g,"");return{kind:"portrait",title:n.title,cap:n.cap,edgeColor:n.edge,bgStyle:n.bg,innerHtml:`<div class="lb-portrait-svg-box">${o}</div>`}}return null}function Ro(e){const t=e==="prev"?' transform="translate(64 0) scale(-1 1)"':"",s=e==="prev"?"lbBrassPrev":"lbBrassNext";return`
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
    </svg>`}function Xi(e="vera"){return`<img class="lbp-scroll-bg" src="${ee(K.bgParchmentScroll)}" alt="" draggable="false" />`}function Ji(e){return e==="gal_uw"?[{kind:"image",src:ee(K.comicUw1),title:"塔底喂养老三 · ① 每晚钻塔底",cap:"灰爪和金牙每晚背着死人剩饭、碎铁皮和破靴子偷摸往锁妖塔底钻，原来根本不只是为了拾尸体……",ratio:"comic"},{kind:"image",src:ee(K.comicUw2),title:"塔底喂养老三 · ② 塔底养大老三",cap:"在塔底暗洞角落偷偷养大的第三只小咕噜「鬼舌」，早已跟石像鬼、双头犬全混成了哥们！",ratio:"comic"},{kind:"image",src:ee(K.comicUw3),title:"塔底喂养老三 · ③ 人鬼两头通吃",cap:"白天挣猎人的钱，夜里挣怪物的钱——老三每天从塔底暗门钻出来，递上热乎乎的红印怪物密单！",ratio:"comic"},{kind:"parchment",title:"塔底喂养老三 · ④ 暗洞旧事录",seal:"鬼",heading:"老三 · 鬼舌 自白",subtitle:"“原来灰爪和金牙每晚钻塔底，不只是为了拾尸体啊……”",paragraphs:["“老板您可算亲自钻暗洞来看我啦！以前灰爪和金牙每晚背着死人剩饭、碎铁皮和破靴子偷摸往塔底跑，全是在角落里喂我呢！”","“如今我跟锁妖塔里那帮怪物全混成哥们了——石像鬼怕战锤怕得睡不着，双头犬天天打听人类剑士和守卫的死穴，还有傻怪肯为了几串烤肉听咱安排、甚至互相打小报告出卖楼上老兄！”","“打今儿起，白天您在前面挣猎人的钱，夜里我替您挣怪物的钱——人鬼两头通吃，谁活谁死全听您一句准话！”"],signature:"—— 锁妖塔底地下买办 · 鬼舌",theme:"uw",ratio:"comic"}]:e==="gal_vera"?[{kind:"image",src:ee(K.comicVera1),title:"香帕敲后门 · ① 香帕敲后门",cap:"午夜雨巷，一辆挂着暗红提灯的奢华马车停在黑店后门，一只戴黑蕾丝手套的纤手留下系着红丝带的火漆信。",ratio:"comic"},{kind:"image",src:ee(K.comicVera2),title:"香帕敲后门 · ② 枕边风猎人心",cap:"绯红阁红幕暖灯下，头牌薇拉慢摇黑蕾丝扇——白天装阔的骑士与大腹便便的税吏，醉后全在她酒桌上吐真话。",ratio:"comic"},{kind:"image",src:ee(K.comicVera3),title:"香帕敲后门 · ③ 邀函＋权贵黑料",cap:"油灯映照橡木柜台：一封玫瑰火漆【绯红邀请函】破除四大性格痛点，一卷红丝带【权贵黑料】反杀强权与高租！",ratio:"comic"},{kind:"parchment",title:"香帕敲后门 · ④ 暗巷夜访录",seal:"阁",heading:"头牌 · 绯红·薇拉 夜访",subtitle:"“一鬼掌塔底，一花掌人心——三周目的锁妖塔，该换您坐庄了。”",paragraphs:["“掌柜别紧张，我不是来买刀的——塔下的男人们白天在您柜台装阔，晚上都在我酒桌上吐真话。”","“贪婪的为了独酌肯封口借钱买满、自负的为了活着回来听曲甚至破例穿甲、精明的想在雅座前硬撑大款、谨慎的怕被姑娘笑胆小！”","“至于收租官和皇室税吏？您只管把染血凶器、鬼舌奇珍或三连胜名宿亮出来给我长脸——我免费赠您他们的枕边黑料，保您一分钱不花反手拿捏这帮大人物！”"],signature:"—— 街尾绯红沙龙头牌 · 薇拉",theme:"vera",ratio:"comic"}]:e==="gal_crimson"?[{kind:"image",src:ee(K.endingCrimsonSovereign),title:"绯红之夜 · ① 绯红阁雅座亲启",cap:"宽檐丝绒帽下那道始终未曾露面的剪影唇角微扬，将一封尚带余温的玫瑰火漆真邀请函推至你面前……"},{kind:"parchment",title:"绯红之夜 · ② 真 · 绯红邀请函",seal:"真",heading:nt.seal,subtitle:nt.scentNote,paragraphs:[...nt.lines],signature:nt.signature,theme:"crimson",ratio:"comic"}]:null}const yt={G2:98,Gs2:103.83,A2:110,Bb2:116.54,B2:123.47,C3:130.81,Cs3:138.59,D3:146.83,Eb3:155.56,E3:164.81,F3:174.61,Fs3:185,G3:196,Gs3:207.65,A3:220,Bb3:233.08,B3:246.94,C4:261.63,Cs4:277.18,D4:293.66,Eb4:311.13,E4:329.63,F4:349.23,Fs4:369.99,G4:392,Gs4:415.3,A4:440,Bb4:466.16,B4:493.88,C5:523.25,D5:587.33,Eb5:622.25,E5:659.25,F5:698.46,G5:783.99},ea={stepMs:305,drumEvery:3,leadType:"sine",pluckType:"triangle",bass:["A2",null,"E3","A2",null,"E3","F3",null,"C3","E3",null,"B2","D3",null,"A2","A2",null,"E3","B2",null,"E3","A2",null,"E3","F3",null,"C3","G3",null,"D3","A2",null,"E3","D3",null,"A2","F3",null,"D3","E3",null,"Gs3","E3",null,"B2","A2",null,"E3"],pluck:[null,"A3","C4",null,"A3","E4",null,"A3","C4",null,"Gs3","B3",null,"F3","A3",null,"A3","C4",null,"Gs3","B3",null,"A3","C4",null,"A3","C4",null,"B3","D4",null,"C4","E4",null,"A3","D4",null,"A3","F4",null,"B3","E4",null,"Gs3","D4",null,"A3","C4"],lead:["E4",null,"C4","B3","A3",null,"A3",null,"C4","B3",null,null,"D4",null,"F4","E4","C4",null,"B3","C4","B3","A3",null,null,"C5",null,"A4","B4","G4",null,"A4",null,"E4","F4","D4",null,"C4","D4","F4","E4",null,"Gs4","E4","D4","B3","A3",null,null]},ta={stepMs:295,drumEvery:6,leadType:"triangle",pluckType:"triangle",bass:["D3",null,"A2","C3",null,"G2","D3",null,"A2","G2",null,"D3","Bb2",null,"F3","C3",null,"G2","A2",null,"E3","D3",null,"A2","F3",null,"C3","G3",null,"D3","A2",null,"E3","D3",null,"A2","Bb2",null,"F3","A2",null,"E3","A2",null,"Cs3","D3",null,"A2"],pluck:[null,"F3","A3",null,"E3","G3",null,"F3","A3",null,"D3","B3",null,"D3","F3",null,"E3","G3",null,"E3","A3",null,"F3","A3",null,"A3","C4",null,"B3","D4",null,"C4","E4",null,"A3","D4",null,"D4","F4",null,"C4","E4",null,"Cs4","E4",null,"A3","D4"],lead:["A4",null,"F4","G4","E4",null,"F4","G4","A4","B4",null,null,"F4",null,"D4","E4","G4",null,"E4",null,"Cs4","D4",null,null,"C5",null,"A4","B4","G4",null,"A4","G4","E4","F4","D4",null,"D4","F4","A4","G4",null,"E4","A4","G4","E4","D4",null,null]},sa={stepMs:250,drumEvery:2,leadType:"sawtooth",pluckType:"triangle",bass:["A2","A2",null,"E3","A2","A2",null,"F3","E3","E3",null,"B2","A2",null,"G2","Gs2","D3","D3",null,"A2","F3","F3",null,"E3"],pluck:[null,"C4",null,"B3",null,"C4",null,"D4",null,"B3",null,"Gs3",null,"A3",null,"B3",null,"F4",null,"E4",null,"D4",null,"Gs3"],lead:["E4",null,"F4",null,"E4",null,"D4",null,"B3",null,null,"E4","C4",null,"B3",null,"F4",null,"E4","D4","C4",null,"B3",null]},oa={stepMs:270,dripEvery:6,leadType:"triangle",pluckType:"square",bass:["E3",null,"F3",null,"E3",null,"B2",null,"E3",null,"G3","F3","E3",null,"D3",null,"C3",null,"D3",null,"F3",null,"E3","B2"],pluck:[null,"B3",null,"C4",null,"B3",null,"Gs3",null,"B3",null,"C4",null,"A3",null,"B3",null,"G3",null,"A3",null,"C4",null,"B3"],lead:["E4","F4",null,"E4",null,"B3","C4",null,"G4","F4","E4",null,"D4",null,"B3",null,"C4",null,"D4","F4","E4",null,null,null]},na={stepMs:335,leadType:"sine",pluckType:"sine",bass:["G2",null,"D3","G2",null,"D3","C3",null,"G3","D3",null,"A2","Eb3",null,"Bb2","D3",null,"A2","G2",null,"D3","D3",null,"Fs3","C3",null,"G3","F3",null,"C3","Bb2",null,"F3","D3",null,"A2"],pluck:[null,"Bb3","D4",null,"Bb3","F4",null,"Eb4","G4",null,"C4","Fs4",null,"G3","Bb3",null,"C4","Fs4",null,"Bb3","D4",null,"A3","C4",null,"Eb4","G4",null,"A3","Eb4",null,"D4","F4",null,"C4","Fs4"],lead:["D4",null,"G4","Bb4","A4","G4","Eb5",null,"C5","A4",null,null,"G4","A4","Bb4","A4","Fs4","D4","G4",null,null,null,"A4","C5","Eb5",null,"D5","C5","A4",null,"D5",null,"Bb4","A4","Fs4",null]},ia={stepMs:320,leadType:"triangle",pluckType:"sine",bass:["D3",null,"A2","Bb2",null,"F3","C3",null,"G3","A2",null,"E3","G2",null,"D3","A2",null,"E3","Bb2",null,"C3","D3",null,"A2"],pluck:[null,"F4","A4",null,"D4","F4",null,"E4","G4",null,"E4","A4",null,"D4","G4",null,"Cs4","E4",null,"F4","G4",null,"Fs4","A4"],lead:["A4",null,"D5","F5","E5","D5","E5",null,"C5","A4",null,null,"Bb4",null,"D5","A4",null,"E4","F4","G4","A4","D5",null,null]},Io="hd_v2_settings";class aa{constructor(){V(this,"ctx",null);V(this,"bgmInput",null);V(this,"bgmGain",null);V(this,"bgmTimer",null);V(this,"bgmStep",0);V(this,"shopCycleCount",0);V(this,"bgmMood","shop");V(this,"curStepMs",305);V(this,"muted",!1);V(this,"bgmOn",!0);V(this,"sfxOn",!0);V(this,"bgmVol",.8);V(this,"sfxVol",.85);V(this,"defaultExpedSpeed",1);this.loadSettings()}loadSettings(){try{if(typeof window>"u"||!window.localStorage)return;const t=window.localStorage.getItem(Io);if(!t)return;const s=JSON.parse(t);typeof s.muted=="boolean"&&(this.muted=s.muted),typeof s.bgmOn=="boolean"&&(this.bgmOn=s.bgmOn),typeof s.sfxOn=="boolean"&&(this.sfxOn=s.sfxOn),typeof s.bgmVol=="number"&&!Number.isNaN(s.bgmVol)&&(this.bgmVol=Math.max(0,Math.min(1,s.bgmVol))),typeof s.sfxVol=="number"&&!Number.isNaN(s.sfxVol)&&(this.sfxVol=Math.max(0,Math.min(1,s.sfxVol))),(s.defaultExpedSpeed===1||s.defaultExpedSpeed===2||s.defaultExpedSpeed===3)&&(this.defaultExpedSpeed=s.defaultExpedSpeed)}catch{}}saveSettings(){try{if(typeof window>"u"||!window.localStorage)return;const t={muted:this.muted,bgmOn:this.bgmOn,sfxOn:this.sfxOn,bgmVol:this.bgmVol,sfxVol:this.sfxVol,defaultExpedSpeed:this.defaultExpedSpeed};window.localStorage.setItem(Io,JSON.stringify(t))}catch{}}ensure(){if(this.muted||typeof window>"u")return null;if(!this.ctx){const t=window.AudioContext||window.webkitAudioContext;if(!t)return null;this.ctx=new t}return this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{}),this.ctx}ensureBgmBus(t){if(!this.bgmInput||!this.bgmGain){const s=t.createBiquadFilter();s.type="lowpass",s.frequency.value=2300,s.Q.value=.6;const n=t.createGain();n.gain.value=this.bgmOn&&!this.muted?this.bgmVol*.92:0;const o=t.createDynamicsCompressor();o.threshold.value=-12,o.ratio.value=4,s.connect(n),n.connect(o),o.connect(t.destination),this.bgmInput=s,this.bgmGain=n}return this.bgmInput}syncBgmGain(){if(this.bgmGain&&this.ctx){const t=this.bgmOn&&!this.muted?this.bgmVol*.92:0;this.bgmGain.gain.setTargetAtTime(t,this.ctx.currentTime,.04)}}currentTrack(){return this.bgmMood==="tense"?sa:this.bgmMood==="underworld"?oa:this.bgmMood==="salon"?na:this.bgmMood==="ending"?ia:Math.floor(this.shopCycleCount/2)%2===0?ea:ta}restartBgmTimer(t){typeof window>"u"||(this.bgmTimer!==null&&(window.clearInterval(this.bgmTimer),this.bgmTimer=null),this.curStepMs=t,this.bgmTimer=window.setInterval(()=>{if(this.muted||!this.bgmOn||this.bgmVol<=.001){this.stopBgm();return}this.playBgmBeat()},t))}startBgm(){if(typeof window>"u"||this.muted||!this.bgmOn||this.bgmVol<=.001)return;const t=this.ensure();if(!t||(this.ensureBgmBus(t),this.syncBgmGain(),this.bgmTimer!==null))return;const s=this.currentTrack();this.restartBgmTimer(s.stepMs)}stopBgm(){this.bgmTimer!==null&&typeof window<"u"&&(window.clearInterval(this.bgmTimer),this.bgmTimer=null),this.syncBgmGain()}setMood(t){if(this.bgmMood===t)return;this.bgmMood=t,this.bgmStep=0;const s=this.currentTrack();this.bgmTimer!==null&&s.stepMs!==this.curStepMs&&this.restartBgmTimer(s.stepMs)}getMood(){return this.bgmMood}setMuted(t){this.muted=t,t?this.stopBgm():this.bgmOn&&this.bgmVol>.001&&this.startBgm(),this.syncBgmGain(),this.saveSettings()}setBgmOn(t){this.bgmOn=t,t&&!this.muted&&this.bgmVol>.001?this.startBgm():this.stopBgm(),this.syncBgmGain(),this.saveSettings()}setSfxOn(t){this.sfxOn=t,this.saveSettings()}setBgmVol(t){this.bgmVol=Math.max(0,Math.min(1,t)),this.bgmVol>.001&&!this.muted?(this.bgmOn=!0,this.startBgm()):this.bgmVol<=.001&&this.stopBgm(),this.syncBgmGain(),this.saveSettings()}setSfxVol(t){this.sfxVol=Math.max(0,Math.min(1,t)),this.sfxVol>.001&&(this.sfxOn=!0),this.saveSettings()}setDefaultExpedSpeed(t){this.defaultExpedSpeed=t,this.saveSettings()}toggleBgm(){return this.setBgmOn(!this.bgmOn),this.bgmOn}playBgmBeat(){const t=this.ensure();if(!t||t.state!=="running")return;const s=this.ensureBgmBus(t),n=this.currentTrack(),o=n.bass.length,i=this.bgmStep%o;this.bgmStep++,this.bgmMood==="shop"&&i===o-1&&this.shopCycleCount++;const r=t.currentTime,a=n.bass[i];a&&yt[a]&&this.bgmPluck(t,s,yt[a],.46,"triangle",.28,r);const u=n.pluck[i];if(u&&yt[u]){const h=n.pluckType==="square"?.09:.2;this.bgmPluck(t,s,yt[u],.3,n.pluckType??"triangle",h,r+.012)}const l=n.lead[i],d=this.bgmMood==="shop"&&this.bgmStep%96>=72;if(l&&yt[l]&&!d){const h=n.leadType==="sawtooth"?.075:this.bgmMood==="salon"?.17:.145;this.bgmReed(t,s,yt[l],.52,h,r,n.leadType??"sine")}if(n.drumEvery&&i%n.drumEvery===0){const h=this.bgmMood==="tense"?.22:.09;this.bgmDrum(t,s,this.bgmMood==="tense"?78:96,h,r)}n.dripEvery&&i%n.dripEvery===3&&this.bgmPluck(t,s,1480+i%3*180,.14,"sine",.055,r+.04)}bgmDrum(t,s,n,o,i){const r=t.createOscillator(),a=t.createGain();r.type="sine",r.frequency.setValueAtTime(n,i),r.frequency.exponentialRampToValueAtTime(34,i+.14),a.gain.setValueAtTime(1e-4,i),a.gain.linearRampToValueAtTime(o,i+.008),a.gain.exponentialRampToValueAtTime(1e-4,i+.16),r.connect(a),a.connect(s),r.start(i),r.stop(i+.18)}bgmPluck(t,s,n,o,i,r,a){const u=t.createOscillator(),l=t.createGain();u.type=i,u.frequency.setValueAtTime(n,a),l.gain.setValueAtTime(1e-4,a),l.gain.linearRampToValueAtTime(r,a+.012),l.gain.exponentialRampToValueAtTime(1e-4,a+o),u.connect(l),l.connect(s),u.start(a),u.stop(a+o+.02)}bgmReed(t,s,n,o,i,r,a="sine"){const u=t.createOscillator(),l=t.createGain();u.type=a,u.frequency.setValueAtTime(n,r),l.gain.setValueAtTime(1e-4,r),l.gain.linearRampToValueAtTime(i,r+.055),l.gain.setValueAtTime(i*.82,r+o*.65),l.gain.exponentialRampToValueAtTime(1e-4,r+o),u.connect(l),l.connect(s),u.start(r),u.stop(r+o+.02)}tone(t,s,n="sine",o=.08,i=0,r){const a=this.ensure();if(!a||(this.bgmOn&&this.bgmVol>.001&&this.bgmTimer===null&&this.startBgm(),!this.sfxOn||this.sfxVol<=.001))return;const u=Math.max(5e-4,o*this.sfxVol*1.15),l=a.currentTime+i,d=a.createOscillator(),h=a.createGain();d.type=n,d.frequency.setValueAtTime(t,l),r!==void 0&&d.frequency.exponentialRampToValueAtTime(Math.max(20,r),l+s),h.gain.setValueAtTime(1e-4,l),h.gain.linearRampToValueAtTime(u,l+.01),h.gain.exponentialRampToValueAtTime(1e-4,l+s),d.connect(h),h.connect(a.destination),d.start(l),d.stop(l+s+.02)}coin(){this.tone(1320,.14,"triangle",.075,0),this.tone(1760,.22,"sine",.065,.06)}tick(){this.tone(540,.035,"square",.025,0,320)}page(){this.tone(260,.08,"triangle",.04,0,420)}door(){this.tone(180,.16,"sine",.06,0,120),this.tone(240,.12,"triangle",.04,.07,190)}stamp(){this.tone(140,.18,"triangle",.1,0,65),this.tone(420,.08,"sine",.04,.05)}clash(){this.tone(680,.09,"sawtooth",.045,0,210)}fail(){this.tone(210,.24,"sawtooth",.06,0,115),this.tone(155,.28,"triangle",.07,.12,85)}fanfare(){this.tone(523,.15,"triangle",.07,0),this.tone(659,.15,"triangle",.07,.12),this.tone(784,.28,"triangle",.08,.24)}quickDeal(){this.tone(880,.06,"triangle",.055,0),this.tone(1174,.07,"triangle",.06,.045),this.tone(150,.14,"triangle",.095,.08,70),this.tone(1568,.18,"sine",.065,.11)}veraKiss(){this.tone(392,.26,"sine",.07,0),this.tone(466.16,.28,"sine",.07,.07),this.tone(587.33,.34,"triangle",.075,.14),this.tone(783.99,.42,"sine",.065,.21,740)}ghostChuckle(){this.tone(130,.18,"triangle",.08,0,82),this.tone(330,.07,"square",.03,.1,390),this.tone(349,.07,"square",.03,.18,415),this.tone(311,.12,"triangle",.05,.26,240)}jackpot(){[1046,1318,1568,2093,1760,2349].forEach((s,n)=>this.tone(s,.18,"triangle",.08,n*.055)),this.tone(523,.45,"sine",.08,.28),this.tone(784,.45,"triangle",.07,.3)}bloodAwaken(){this.tone(110,.72,"triangle",.12,0,92),this.tone(164.8,.65,"sawtooth",.055,.04,158),this.tone(329.6,.52,"sine",.06,.14),this.tone(440,.48,"triangle",.05,.22)}busted(){this.tone(130,.22,"triangle",.14,0,52),this.tone(311,.24,"sawtooth",.07,.06,233),this.tone(233,.36,"sawtooth",.08,.18,138)}champFanfare(){this.tone(392,.18,"triangle",.08,0),this.tone(523.25,.18,"triangle",.085,.11),this.tone(659.25,.22,"triangle",.09,.22),this.tone(783.99,.55,"triangle",.1,.34),this.tone(1046.5,.6,"sine",.085,.36)}}const S=new aa,hs=[{id:"wax",name:"涂油防损蜡",cost:18,reqUps:["C1"],reqText:"需后屋【做旧炉台】",short:"回收免扣耐久",desc:"下次被小咕噜从塔底扒回来时不损耗耐久，摇钱树无限循环！"},{id:"rust_poison",name:"抹毒锈刃",cost:22,reqUps:["C1"],reqText:"需后屋【做旧炉台】",short:"1层×1.5 · 2层起×0.55",desc:"首层稳过不白死门口，进 2 层起武器脆裂伤害折半，精准控死收钱！"},{id:"bell",name:"招怪响铃穗",cost:25,reqUps:["B1","C2"],reqText:"需【装订台】或【镀金熔炉】",short:"强推多冲1层",desc:"进塔铛啷作响惊动强敌，强迫穿戴者野心 +1 层（专克怕死的精明/谨慎！）"},{id:"glue",name:"黏手诅咒胶",cost:28,reqUps:["C2"],reqText:"需后屋【镀金熔炉】",short:"防换装 · 逃跑必掉回",desc:"客人以旧换新时脱不下来，且盗贼逃跑时 100% 完整遗落回店。"}],Gt=Object.fromEntries(hs.map(e=>[e.id,e])),ra=[{id:"scavenge",name:"塔底捡破烂",desc:"日终带回 25~70G 散碎铜板，25% 顺手摸回残缺装备"},{id:"guard_loot",name:"盯紧后门扒尸",desc:"今日阵亡回收装备 45% 概率手脚麻利免扣耐久"},{id:"flyer",name:"暗巷贴黑广告",desc:"明日额外招来 1 位贪婪肥羊（略增被暗访/无赖盯上概率）"}],la=[{id:"scout",name:"酒馆蹲点放风",desc:"明日清晨标红暗访便衣、预告大肥羊（穿风衣额外带回 1 份情报残页）"},{id:"polish",name:"擦亮招牌洗白",desc:"替铺子在街坊里美言几句，日终风评 +2（假牙套 +3）"},{id:"eavesdrop",name:"偷翻残页抄录",desc:"55% 概率套出 1 条未收录怪物情报（穿风衣必中 100%，全满换 +40G）"}],fn=[{id:"g_lockpick",owner:"paw",ownerName:"灰爪",name:"撬锁铁丝",cost:160,desc:"阵亡客人掉落金币永久 <b>+25%</b>",quote:"再紧的死人钱袋也挡不住灰爪三秒。"},{id:"g_pencil",owner:"tooth",ownerName:"金牙",name:"记账小炭笔",cost:180,desc:"永久解锁所有老客的<b>记忆成交价</b>（黑道也能用！）",quote:"咬完金币顺手在墙根画个道道。"},{id:"g_sack",owner:"paw",ownerName:"灰爪",name:"暗夜大麻袋",cost:280,desc:"第 6 天起死在 1 层的客人也有 <b>70%</b> 概率把装备偷扒回来",quote:"趁抬尸人打盹，套上麻袋就往后巷拖。"},{id:"g_goldteeth",owner:"tooth",ownerName:"金牙",name:"镀金假牙套",cost:300,desc:"每日首客钱袋 <b>+15%</b> · 擦亮招牌回风评 <b>+2 → +3</b>",quote:"咧嘴一笑满口金光，看着像正经大商号。"},{id:"g_smoke",owner:"paw",ownerName:"灰爪",name:"臭鼬烟雾弹",cost:340,desc:"遇暗访罚款或帮派勒索时，破财金额永久<b>减半</b>",quote:"噗嗤一声满屋熏烟，趁乱只扔一半铜板。"},{id:"g_cart",owner:"paw",ownerName:"灰爪",name:"铁皮小推车",cost:460,desc:"灰爪「塔底捡破烂」金币收益翻倍，且高概率带回精良残货",quote:"一趟能拉俩大汉，轮子嘎吱响得欢。"},{id:"g_coat",owner:"both",ownerName:"双崽叠罗汉",name:"假胡子与风衣",cost:520,desc:"金牙「偷翻残页」升至 <b>100% 必出新情报</b>（全满改赚 +40G）；「蹲点放风」每日额外顺回 <b>1 份情报残页</b>",quote:"两只叠一起扮成矮胖老兵，酒馆里竟没人识破！"},{id:"g_horn",owner:"both",ownerName:"双崽合作",name:"红漆大喇叭",cost:680,desc:"每日免费激活 1 次「喊价热推」：令架上一件货当日建议价 <b>+25%</b>",quote:"「跳楼价！屠龙宝剑最后一把！」震得塔窗直晃。"}],da=Object.fromEntries(fn.map(e=>[e.id,e])),js=[{id:"enc_veteran_pawn",polarity:"pos",title:"落魄老兵典当脏物",speaker:"独臂老兵",cls:"守卫",trait:"谨慎",summary:"3 折狠收残装，或 6 折实诚收货顺带套出免费怪物情报。"},{id:"enc_bard_hype",polarity:"pos",title:"酒馆诗人接私活",speaker:"醉眼吟游诗人",cls:"游侠",trait:"贪婪",summary:"花 75G 买热搜编段子，令指定武器全城爆火溢价 +35%。"},{id:"enc_noble_flex",polarity:"pos",title:"贵族公子扫货摆阔",speaker:"镀金公子哥",cls:"剑士",trait:"自负",summary:"只认最贵不验真假，以 1.45× 溢价秒收架上最贵货品。"},{id:"enc_alchemist_swap",polarity:"pos",title:"行脚炼金匠换材料",speaker:"灰袍炼金匠",cls:"法师",trait:"精明",summary:"用一件沾灰回收旧货，换两件保命消耗品。"},{id:"enc_banner_gift",polarity:"pos",title:"幸存老客送锦旗",speaker:"满脸绷带的大侠",cls:"剑士",trait:"谨慎",summary:"活着回来的客人登门道谢：拿 90G 谢礼或假清高换大涨风评。"},{id:"enc_black_robe",polarity:"pos",title:"神秘黑袍人留孤品",speaker:"暗巷黑袍商",cls:"盗贼",trait:"精明",summary:"低价收进黑市违禁诅咒武器，暗藏商会密约线索。"},{id:"enc_avenger",polarity:"neg",title:"死者家属上门寻仇",speaker:"红眼复仇亲属",cls:"剑士",trait:"自负",summary:"质问死在塔里的亲人为何惨死——甩锅、封口、恶名吓走，或骗他也进塔团聚！"},{id:"enc_auditor_tip",polarity:"neg",title:"商会稽查暗访突袭",speaker:"神秘便衣客",cls:"守卫",trait:"精明",summary:"今天队列中混入了商会暗访打假员，卖真货过关有赏、卖假货当场重罚！"},{id:"enc_loan_shark",polarity:"neg",title:"穷鬼求签卖身赊账",speaker:"身无分文的亡命徒",cls:"盗贼",trait:"贪婪",summary:"0 元赊走武器签契约：活着双倍还钱，死了祖传金戒归你！"},{id:"enc_thug_extort",polarity:"neg",title:"黑蛇帮泼皮收保护费",speaker:"刀疤泼皮",cls:"盗贼",trait:"自负",summary:"破财消灾、塞把破假货打发他去送死，或黑道恶名直接镇住！"},{id:"enc_dark_bounty",polarity:"neg",title:"地下帮派暗花黑单",speaker:"蒙面传话人",cls:"游侠",trait:"精明",summary:"帮派出 220G 暗花，要求今天把指定狂妄大侠坑死在塔里。"},{id:"enc_rival_rumor",polarity:"neg",title:"隔壁良心铺子散谣言",speaker:"碎嘴街坊",cls:"法师",trait:"谨慎",summary:"雇小咕噜半夜涂黑对手招牌反涨风评，或忍气吞声降价促销。"}],We=[{id:"classic",name:"角落老掌柜",tag:"均衡标准",unlockHint:"默认解锁",pros:"全系统均衡开局，黑白双道自由转型。",cons:"无额外初始特权。"},{id:"fake_lord",name:"假货教父",tag:"极恶造假",unlockHint:"完成任意 1 季解锁",pros:"三档赝品工艺全免费且零耗材费！开局即走黑道，暗街买手首日就爱上门。",cons:"初始风评仅 35，且卖真货/活着回来不再涨风评。"},{id:"bookie",name:"地下大庄家",tag:"控盘操盘",unlockHint:"盘口累计盈利 ≥ 600G 解锁",pros:"开局自带【后门暗窗】，盘口押注上限翻倍且赔率额外 +30%！",cons:"商品直接售价强制打 82 折——靠精准控死操盘赚大钱！"},{id:"blade_smith",name:"养蛊铸剑师",tag:"饮血神兵",unlockHint:"觉醒 1 件传世凶器解锁",pros:"开局自带 1 把精良战锤起步；精良以上武器每克死 1 人不掉耐久，反而永久 +4 真实攻击力！",cons:"清晨货郎每天最多只给你进 1 件新货，全靠养凶器雪球。"}];Object.fromEntries(We.map(e=>[e.id,e]));const mn=[{id:"strict_audit",name:"《严打条例》",bonusPct:30,desc:"商会暗访打假员概率翻倍，但真货成交基础价 +15% · 终局传承点 +30%"},{id:"blood_moon",name:"《血月高塔》",bonusPct:30,desc:"所有怪物威胁与杀伤 +15%，但阵亡掉落金币 +40% · 终局传承点 +30%"},{id:"loan_street",name:"《高利贷街区》",bonusPct:30,desc:"所有客人初始钱袋 −20%，但允许对钱袋见底的客人直接签高利贷赊账 · 终局传承点 +30%"}],ct=[{id:"clue_audit",title:"残页一 · 稽查官的回扣单",source:"通过一次商会暗访打假员考验",text:"“塔下黑店的罚款，七成流进了商会元老的私人酒窖。”"},{id:"clue_veteran",title:"残页二 · 染血的补给清单",source:"从老兵典当或黑袍人处淘得",text:"“锁妖塔第 2 层石像鬼的铁皮，居然印着王城商会锻造厂的批次号……”"},{id:"clue_act3",title:"残页三 · 清算夜的密信",source:"度过第 24 天宿敌清算夜",text:"“怪物根本清不完——只要赏金榜还挂着，商会每天就往塔底补货。”"},{id:"clue_abyss",title:"残页四 · 深渊底部的账簿",source:"达成任意高阶终局（冠军/暗街教父/深渊攻略）",text:"“高塔不是天灾，是一座永不停转的合法绞肉机。而你，终于成了最大的股东。”"}],qo=[{id:"fl_cat",icon:"🐈",title:"肥橘猫霸占账本",desc:"巷口三花肥橘跳上柜台压住了账本，尾巴尖甩出一枚亮闪闪的旧铜币。",fx:"cat_coin",fxHint:"点一下撸猫顺走 +8G"},{id:"fl_rain",icon:"🌧",title:"塔顶飘落酸雨雾",desc:"黑云压在锁妖塔尖，大伙浑身湿冷发毛，进店都先往护甲和药水架子上瞅。",fx:"rain_def",fxHint:"今日防具/消耗品更好卖 (+10%)"},{id:"fl_hangover",icon:"🍺",title:"昨夜酒馆拼酒宿醉",desc:"塔下酒馆通宵打折，今天排队进门的猎人眼皮打架、算账全靠蒙。",fx:"hangover_tol",fxHint:"客人讲价脾气更温和 (+15%容差)"},{id:"fl_fog",icon:"🌫",title:"黑松林浓雾锁门",desc:"伸手不见五指的大雾天，灰爪直呼今天摸尸翻兜顺手得像在自家床底找袜子。",fx:"fog_drop",fxHint:"2层以上阵亡多摸 +10G"},{id:"fl_gossip",icon:"🗞",title:"茶摊热议高塔异响",desc:"听说昨夜高塔里传来闷雷似的咆哮，今天上门的客人都急着打听楼层底细。",fx:"gossip_intel",fxHint:"今日情报更好卖 (+10%)"},{id:"fl_sunny",icon:"☀",title:"难得放晴·赏金发薪日",desc:"城主府清晨刚结完一批清剿尾款，排在最前头那位客人钱包鼓得拉链都合不上。",fx:"sunny_first",fxHint:"首位来客钱袋更鼓 (+12%)"},{id:"fl_smith",icon:"🔨",title:"对面铁匠追打学徒",desc:"街对面王铁匠举着烧红火钳满街撵学徒：“谁让你把废铁卖给隔壁黑店掌柜的！”",fx:"none"},{id:"fl_bell",icon:"🔔",title:"锁妖塔晨钟连响三声",desc:"老规矩：响一声是开塔门，响两声是换班，响三声是昨晚又得抬走一整队新人。",fx:"none"},{id:"fl_bread",icon:"🥖",title:"面包房烤糊了一整炉",desc:"焦糊味飘了半条街，金牙居然从后门捡回两根硬得能敲晕哥布林的黑面包。",fx:"none"},{id:"fl_poster",icon:"📜",title:"悬赏榜又贴了三层新纸",desc:"厚得像千层饼——最底下那张被风吹翻一角，画着上周刚从咱这儿买假剑的大侠。",fx:"none"},{id:"fl_crow",icon:"🐦",title:"房檐停满胖乌鸦",desc:"三只肥得飞不动的乌鸦蹲在咱家「童叟无欺」匾额上打嗝，看着比你还像老板。",fx:"none"},{id:"fl_tea",icon:"🫖",title:"后厨熬了一壶隔夜苦茶",desc:"闻着像刷锅水，但摆在柜台边居然显得咱家老字号特别有历史底蕴。",fx:"none"}],ca=[{id:"ga_coin",who:"paw",badge:"灰爪在抠地板缝…",text:"灰爪趴在门坎边抠了半天，傻笑着捧出一枚生绿锈的银币：“老板，昨晚那大个子靴底掉的！”（+14G）",rewardKind:"gold",val:14},{id:"ga_plane",who:"tooth",badge:"金牙在折纸飞机…",text:"金牙偷偷用废欠条折了架纸飞机射到街对面，结果引来两个看热闹的路人夸你家店门面气派。（风评 +1）",rewardKind:"rep",val:1},{id:"ga_scrap",who:"paw",badge:"灰爪啃着半张旧纸…",text:"你一把从灰爪嘴里抢下半张沾泥的笔记：“呸！这上面写着怪物的怪癖呢！”（情报残页 +1）",rewardKind:"scrap",val:1},{id:"ga_polish",who:"tooth",badge:"金牙在擦铜招牌…",text:"金牙哈着气把「童叟无欺」四个金字擦得锃亮，还顺手把角落里「概不退换」涂得更小了。（风评 +1）",rewardKind:"rep",val:1},{id:"ga_tip",who:"tooth",badge:"金牙鬼祟递来钱袋…",text:"金牙贼兮兮塞来一把散铜板：“刚才替醉醺醺的剑士指了条近路去锁妖塔，他给了小费！”（+18G）",rewardKind:"gold",val:18},{id:"ga_soup",who:"paw",badge:"灰爪拿铁盔煮蘑菇…",text:"灰爪用昨天捡回来的破头盔炖了一锅紫蘑菇汤，你赶紧一脚踢翻——差点把铺子薰成毒气塔！",rewardKind:"laugh",val:0},{id:"ga_dog",who:"tooth",badge:"金牙跟野狗对骂…",text:"金牙趴门缝冲巷口大黄狗龇出一口假金牙，把野狗吓得丢下一根带肉大骨头跑了，灰爪感动坏了。",rewardKind:"laugh",val:0},{id:"ga_bicker",who:"paw",badge:"俩咕噜在抢旧靴子…",text:"灰爪和金牙在柜台底下为了半只皮靴扭成一团，晃出一卷藏在鞋垫下的私房钱！（+12G）",rewardKind:"gold",val:12}],ua={自负:["“听说一楼那只大泥巴怪挡了三波人？笑话，不够我热身！”","“别拿便宜货糊弄我，城里谁不知道我出塔从来不挂彩？”","“快点打包，酒馆那帮人还等着看我提怪物脑袋回去呢！”"],贪婪:["“老板，把最值钱的都摆出来！今天我要把塔里宝箱搬空！”","“多带两件准没错，万一里头宝贝太多我怕拿不下！”","“只要能帮我抢到头彩，价钱好商量——别让后面那人买走！”"],谨慎:["“我把家里的退路都留好了……老板，你这东西真没裂纹吧？”","“昨晚做梦梦见塔里吹冷风，我还是先看看保命的物件吧。”","“我不贪深层，挣够下个月房租我就立马回头。”"],精明:["“昨天隔壁铺子报的价可比你低一成，掌柜你悠着点开价。”","“我进塔前都会掂量成色——真货我认，掺水的我扭头就走。”","“买卖讲究个细水长流，给个实在价，下回我还带兄弟来。”"]},ha={贪婪:["“掌柜！墙上挂着那柄【{weapon}】卖不卖？泛着血光一看就值大钱！”","“啧啧，你墙上供着【{weapon}】这种狠货，柜台里肯定还藏着宝贝吧？”"],自负:["“墙上那柄【{weapon}】挺唬人啊——放心，我可比它前几任倒霉主人强多了！”","“呵，克死几个人就敢称凶器？等我从深层回来，把我的家伙也挂你墙上！”"],谨慎:["“嘶……掌柜，你背后墙上那柄【{weapon}】怎么一股血锈味？我还是多买件甲吧……”","“盯着墙上那件【{weapon}】我后背发凉，今天一定得把防具配齐才进塔。”"],精明:["“敢把送走好几任主人的【{weapon}】挂在招牌底下，掌柜你这铺子有点东西。”","“墙上那柄【{weapon}】杀气太重，看来这间黑店的水比我想的还要深呐。”"]},ps=[{id:"co_gilded",title:"酒馆求婚撑排面",tag:"只要亮闪闪镀金货",wantDesc:"卖任意【镀金 / 大师赝品】装备（免验货！）",quote:"“掌柜别废话！今晚我要去酒馆向老板娘求婚，能不能砍怪无所谓，只要够亮、金光闪闪！”",matcher:"gilded",priceMul:1.75,bonusGold:45,allowFakeNoInspect:!0},{id:"co_cheap_junk",title:"极限破烂闯塔赌约",tag:"只要粗劣/普通白板武器",wantDesc:"卖任意【粗劣(1星) / 普通(2星)】武器",quote:"“我跟酒馆赌了五百块，要用最寒酸的破烂兵器进塔！越便宜破旧我越赏你高价！”",matcher:"cheap_junk",priceMul:1.85,bonusGold:55},{id:"co_low_dur",title:"战损古董美学控",tag:"只要耐久=1的战损货",wantDesc:"卖任意【耐久仅剩 1】的战损装备",quote:"“崭新的货毫无灵魂！我要那种砍过三任主人、只剩最后一口耐久的沧桑战损货！”",matcher:"low_dur_antique",priceMul:1.9,bonusGold:65},{id:"co_fake_prop",title:"巡回剧团买假兵器",tag:"只要任意造假赝品",wantDesc:"卖任意【做旧 / 镀金 / 大师】赝品（免验货！）",quote:"“我们剧团演《勇者屠龙》，真铁剑太沉容易伤着演员——越假越轻巧，赏钱越丰厚！”",matcher:"fake_any",priceMul:1.65,bonusGold:50,allowFakeNoInspect:!0},{id:"co_blood",title:"邪典凶器收藏癖",tag:"只要沾血/传世凶器",wantDesc:"卖任意【沾血 / 传世凶器】",quote:"“嘘……听说你店里有送走过几任倒霉蛋的凶器？煞气越重我给价越疯！”",matcher:"blood_weapon",priceMul:1.65,bonusGold:90},{id:"co_ice",title:"怕热极寒发烧友",tag:"只要冰系/防寒装备",wantDesc:"卖任意【冰属性武器 或 冰霜符】",quote:"“塔里又闷又热，我这人最怕出汗！今天只要带冰碴子或霜气的家伙，钱不是问题！”",matcher:"ice_gear",priceMul:1.65,bonusGold:45},{id:"co_blunt",title:"专敲硬壳重锤党",tag:"只要钝器重锤",wantDesc:"卖任意【钝器】武器（战锤/流星锤等）",quote:"“刀剑划铁皮刺耳得要命！我就爱拎大锤听骨头碎响，今天只收钝器！”",matcher:"heavy_blunt",priceMul:1.6,bonusGold:40},{id:"co_armor",title:"铁桶保命胆小鬼",tag:"只要任意护甲",wantDesc:"卖任意【护甲】类装备",quote:"“攻击力都是虚的，皮厚才是硬道理！随便拿件结实甲给我套上，我另塞赏钱！”",matcher:"armor_only",priceMul:1.6,bonusGold:45},{id:"co_modded",title:"地下改装发烧友",tag:"只要后屋魔改货",wantDesc:"卖任意带【黑心魔改词条】的装备",quote:"“原厂货多没意思！听说你后屋会涂蜡、抹毒、挂响铃？给我整一件带手艺的！”",matcher:"modded_gear",priceMul:1.75,bonusGold:60},{id:"co_item",title:"药罐子杂货囤积狂",tag:"只要任意消耗品",wantDesc:"卖任意【药水 / 护符 / 卷轴】消耗品",quote:"“兜里不塞几瓶叮当响的药水护符我腿软！拿一件保命耗材来，我高价秒收！”",matcher:"consumable_bundle",priceMul:1.7,bonusGold:40},{id:"co_epic",title:"冤大头只买镇店尖货",tag:"只要史诗/传说装备",wantDesc:"卖任意【史诗(4星) / 传说(5星)】装备",quote:"“别拿地摊货污了本大爷的眼！把你压箱底的紫装金装抬出来，赏金另算！”",matcher:"high_epic",priceMul:1.55,bonusGold:85},{id:"co_cursed",title:"暗巷禁品猎奇买手",tag:"只要黑市/沾灰回收货",wantDesc:"卖任意【黑市禁品 或 沾灰回收】装备",quote:"“越是见不得光的脏货、沾过塔灰的死人兵器，我拿回暗市越值钱——开价吧！”",matcher:"cursed_black",priceMul:1.75,bonusGold:80}],st={fake_bend:["“这镀金剑怎么一敲怪脑门就弯成麻花了？！”","“黑心掌柜……那层金粉掉我一脸……”","“说好的神兵，怎么砍完只剩个木头柄？！”","“临死才看清，剑脊上写着‘道具勿劈’……”","“退钱……我做鬼也要来掀你算盘……”"],bell_mod:["“谁往剑穗里缝的铜铃铛？！整层怪全扑过来了！”","“铛啷啷吵死啦——怪全追着我屁股咬！”","“这破铃铛扯不下来！救命啊掌柜！”","“我就想逛一层，谁让我响成移动开饭铃的？！”"],rust_mod:["“一上二楼刀身怎么自己酥成铁渣了？！”","“刚还挺锋利，怎么突然断成两截了？！”","“掌柜你抹的哪门子神油，把刃都蚀空了！”","“一楼秒怪二楼脆断……你算计得真准啊！”"],floor_gargoyle:["“石头疙瘩震得我虎口发麻……早知道买锤子了……”","“刃口卷了！掌柜没告诉我这玩意儿弹刀啊！”","“铛的一声剑飞了……这石头怪还会笑？！”"],floor_cerberus:["“两张狗嘴一起嚎，腿软得拔不出来……”","“早知道顺手买张冰霜符了，好烫……”","“好大的狗……别咬我新买的靴子……”"],floor_deep:["“深层根本不是人待的地方，酒馆吹牛害死我！”","“早该在三楼就回头数钱的……”","“告诉巷口老板娘，我的酒钱记黑店账上……”","“这层怪比悬赏画上胖了整整三圈啊！”"],cursed_gear:["“这邪门家伙怎么还在吸我的血……好冷……”","“我就觉得这兵器看着发瘆，手松不开啊！”","“买黑市货果然折寿，下辈子老实种地……”"],byTrait:{贪婪:["“宝箱就在眼前两步……我就差一点点……”","“别抢我钱袋……那是我攒了半年的……”"],自负:["“不可能！一定是这层地板太滑了才害我翻车！”","“咳……传出去就说我是被十只怪偷袭的……”"],精明:["“算盘打了一辈子，临了竟栽在黑店账本上……”","“我明明算过这把稳赚不赔的啊……”"],谨慎:["“我就说出门前右眼皮一直在跳嘛……”","“早知道再多买两件甲和三瓶药水了……”"]}},Jt={item:["“剑都挑好了，顺手带瓶保命耗材吧？万一在塔里磕破皮多划不来！”","“大侠好眼力！再配个药水护符正好凑个吉利数，出门更踏实！”","“别光顾着挥家伙呀，兜里揣件消耗品，真翻车还能多喘两口气！”"],intel:["“家伙都配齐了，不顺手带张塔里怪物的底细？盲人摸象可容易白给！”","“买装备送门路——趁热打铁带条情报，免得拿好剑砍到弹刀硬壳上！”","“上回没买攻略那位，连二楼门朝哪开都没看清呢，顺手捎一张呗？”"]},bn={roland:{name:"小罗兰",title:"菜鸟见习圣骑士",accent:"#c9a452",badge:"圣殿见习生"},smith:{name:"王铁匠",title:"街对面正派铁匠铺",accent:"#c86a3a",badge:"街坊老冤家"},landlord:{name:"霍克收租官",title:"王城商会铁面收租使",accent:"#7898b8",badge:"商会内幕人"}},pa=["二","三","四","五","六","七","八","九","十"];function gn(e,t,s){if(!e.length){e.push(...t);for(let n=e.length-1;n>0;n--){const o=Math.floor(s()*(n+1)),i=e[n];e[n]=e[o],e[o]=i}}return e.shift()}function fa(e,t=Math.random){const s=gn(e.nameDeck,Rn,t);let n=s,o=0;for(;e.roster.some(i=>i.name===n);)n=`${s}·${pa[o]??o+2}`,o++;return n}function Fe(e,t,s,n=0,o=Math.random){const i=t??Y(Ue,o).id,r=s??Y(lt,o).id,a={rid:++e.rosterSeq,name:fa(e,o),impression:gn(e.impDeck,In,o),cls:i,trait:r,known:!1,recorded:!1,dead:!1,status:"active",appears:0,visits:0,lastDay:0,nextDay:n||e.day,fixedDay:n,streak:0,grow:0,champ:!1,sealedDay:0,deadFloor:0,lastPaidByGoods:{},gear:[]};return e.roster.push(a),a}function ma(e,t=Math.random){e.roster.length||qn.forEach(([o,i],r)=>{Fe(e,o,i,r+1,t)});const s=()=>e.roster.filter(o=>o.status==="active"&&!o.dead);let n=s();for(;n.length<ni;){const o={贪婪:0,自负:0,精明:0,谨慎:0},i={剑士:0,守卫:0,法师:0,盗贼:0,游侠:0};for(const d of n)o[d.trait]++,i[d.cls]++;const r=Math.min(...lt.map(d=>o[d.id])),a=lt.filter(d=>o[d.id]<=r).map(d=>d.id),u=Math.min(...Ue.map(d=>i[d.id])),l=Ue.filter(d=>i[d.id]<=u).map(d=>d.id);Fe(e,Y(l,t),Y(a,t),0,t),n=s()}}function Rs(e,t,s=Math.random){const[n,o]=Fn[t.trait],i=n+Math.floor(s()*(o-n+1));t.lastDay=e.day,t.nextDay=e.day+i+1}function Wt(e,t){const s=Be(e,t);return!s||s.known?!1:(s.known=!0,t.nameKnown=!0,t.justNamed=!0,!0)}function Mt(e,t){const s=Ue.find(a=>a.id===t.cls),n=ve[t.trait],o=so(e),i=Math.round(s.budget*o.pk*gi(e.day)),r={oid:++e.uidSeq,rid:t.rid,cls:t.cls,trait:t.trait,purse:i,spent:0,slots:[...s.slots],bought:[],paid:{},swapCount:0,returning:!1,grow:t.grow,champ:t.champ,vip:!1,waryLead:!1,nameKnown:t.known,justNamed:!1,kindDeal:!1,intel:null,done:!1,result:null,deadFloor:0,salvageLeft:n.freeYields};if(t.appears++,t.lastDay=e.day,t.gear.length){const a=[];for(const u of t.gear)e.inv[u.uid]&&(e.inv[u.uid].out=!0,r.bought.push(u.uid),u.paid&&(r.paid[u.uid]=u.paid),a.push(u));t.gear=a,a.length>0&&(r.returning=!0)}return r}function ba(e,t=Math.random){var q,R,Z,T,H;ma(e,t);const s=so(e).cust,n=[],o=new Set,i=B=>{const F=e.ban[`${B.cls}-${B.trait}`];return!!(F&&e.day<=F)};if(e.champ&&!e.champ.returned&&e.day>=Qs){const B=_t(e,e.champ.rid);B&&!B.dead&&(B.status="active",B.nextDay=e.day,e.champ.returned=!0,e.champ.returnDay=e.day,n.push(B),o.add(B.rid))}if(!e.skipTutor&&e.day<=3){const B=e.roster.find(F=>F.fixedDay===e.day&&F.status==="active"&&!F.dead&&!o.has(F.rid));B&&(n.push(B),o.add(B.rid))}const r=Math.max(0,s-n.length),a=r>=2?1:0,u=_o+Math.floor(t()*(ii-_o+1)),l=e.day<=4?Math.max(2,Math.min(r,u+1)):Math.max(0,Math.min(r-a,u)),d=B=>B==="精明"||B==="谨慎",h=e.day<=2,f=h?1:2,b=B=>!h||B!=="盗贼",c=e.roster.filter(B=>B.status==="active"&&!B.dead&&!o.has(B.rid)&&B.appears===0&&!i(B)&&b(B.cls)&&(!B.fixedDay||B.fixedDay===e.day)),p=[],m=()=>[...n,...p].filter(B=>d(B.trait)).length,k=new Set,g=new Set;if(e.day<=4){for(const B of e.roster)B.appears>0&&(k.add(B.cls),g.add(B.trait));for(const B of n)k.add(B.cls),g.add(B.trait)}for(let B=0;B<l;B++){const F=m()>=f,_=W=>!F||!d(W),A=h?Ue.filter(W=>W.id!=="盗贼"):Ue,j=F?["贪婪","自负"]:lt.map(W=>W.id);if(e.day<=4){const W=A.map(te=>te.id).filter(te=>!k.has(te)),re=j.filter(te=>!g.has(te));if(W.length>0||re.length>0){let te=c.findIndex(ie=>!o.has(ie.rid)&&_(ie.trait)&&W.includes(ie.cls)&&re.includes(ie.trait));te<0&&W.length>0&&re.length===0&&(te=c.findIndex(ie=>!o.has(ie.rid)&&_(ie.trait)&&W.includes(ie.cls))),te<0&&re.length>0&&W.length===0&&(te=c.findIndex(ie=>!o.has(ie.rid)&&_(ie.trait)&&re.includes(ie.trait)));let de;if(te>=0)de=c[te];else{const ie=W[0]??Y(A,t).id,ge=re[0]??Y(j,t);de=Fe(e,ie,ge,0,t)}p.push(de),o.add(de.rid),k.add(de.cls),g.add(de.trait);continue}}const Q=c.find(W=>!o.has(W.rid)&&_(W.trait));if(Q)p.push(Q),o.add(Q.rid);else{const W=h?Y(A,t).id:void 0,re=F?Y(["贪婪","自负"],t):void 0,te=Fe(e,W,re,0,t);p.push(te),o.add(te.rid)}}const v=e.roster.filter(B=>B.status==="active"&&!B.dead&&!o.has(B.rid)&&!i(B)&&b(B.cls)&&B.lastDay<e.day-1&&B.nextDay<=e.day&&B.appears>0).sort((B,F)=>F.streak-B.streak||B.nextDay-F.nextDay||B.rid-F.rid),$=Math.max(0,s-n.length-p.length),y=[];let C=m();for(const B of v){if(y.length>=$)break;d(B.trait)&&B.streak<2&&C>=f||(y.push(B),o.add(B.rid),d(B.trait)&&C++)}let x=Math.max(0,s-n.length-p.length-y.length);if(x>0){const B=e.roster.filter(F=>F.status==="active"&&!F.dead&&!o.has(F.rid)&&!i(F)&&b(F.cls)&&F.lastDay<e.day-1&&(!F.fixedDay||F.fixedDay===e.day)).sort((F,_)=>{const A=d(F.trait)&&C>=f?1:0,j=d(_.trait)&&C>=f?1:0;return A-j||F.nextDay-_.nextDay||F.rid-_.rid});for(const F of B.slice(0,x))h&&d(F.trait)&&C>=f||(y.push(F),o.add(F.rid),d(F.trait)&&C++,x--)}for(;x>0;){const B=h?Y(Ue.filter(A=>A.id!=="盗贼"),t).id:void 0,F=C>=f?Y(["贪婪","自负"],t):void 0,_=Fe(e,B,F,0,t);p.push(_),o.add(_.rid),d(_.trait)&&C++,x--}const G=!!((q=e.gollum)!=null&&q.extraGreedTomorrow),L=[...n,...y,...p].map(B=>Mt(e,B));if(e.gollum&&(e.gollum.extraGreedTomorrow=!1),G&&L.length>0&&!L.some(B=>B.trait==="贪婪")){const B=Fe(e,void 0,"贪婪",0,t);L[L.length-1]=Mt(e,B)}const E=e.rep<=35||e.originStyle==="fake_lord";if(e.day>3&&e.rep>=le.vipRep&&e.vip.length>0&&!E){const B=Y(e.vip,t),F=L.findIndex(_=>_.cls===B.cls&&_.trait===B.trait&&!_.champ);if(F>=0){const[_]=L.splice(F,1);_.vip=!0,_.purse=Math.round(_.purse*le.vipPurse),L.unshift(_)}}else if(e.day>3&&tn(e)&&t()<le.waryChance){const B=L.findIndex(F=>F.trait==="精明");if(B>0){const[F]=L.splice(B,1);F.waryLead=!0,L.unshift(F)}else if(B===0)L[0].waryLead=!0;else{const _=e.roster.find(j=>j.status==="active"&&!j.dead&&j.trait==="精明"&&j.lastDay<e.day-1&&!L.some(Q=>Q.rid===j.rid))??Fe(e,void 0,"精明",0,t),A=L[0];if(A&&!A.champ){const j=_t(e,A.rid);j&&(j.appears=Math.max(0,j.appears-1),j.lastDay=Math.max(0,j.lastDay-2));const Q=Mt(e,_);Q.waryLead=!0,L[0]=Q}}}if(e.day>3&&E){const B=e.originStyle==="fake_lord"?2:1;let F=0;for(const _ of L){if(F>=B)break;!_.champ&&!_.waryLead&&!_.darkBuyer&&(_.darkBuyer=!0,_.purse=Math.round(_.purse*1.45),F++)}}if((Z=(R=e.gollum)==null?void 0:R.gear)!=null&&Z.g_goldteeth&&L[0]&&(L[0].purse=Math.round(L[0].purse*1.15)),(T=e.contracts)!=null&&T.includes("strict_audit")&&e.day>=6&&e.day!==28&&t()<.35){const B=L.find(F=>!F.champ&&!F.darkBuyer&&!F.auditor);B&&(B.auditor=!0,((H=e.gollum)==null?void 0:H.toothTask)==="scout"&&(B.auditorFlagged=!0))}return L}function bo(e,t,s){return!t.rid||!t.bought.length||ve[t.trait].noArmor&&s.kind==="armor"||t.swapCount>=On[t.trait]?!1:fs(e,t,s)!==null}function fs(e,t,s){const n=t.bought.filter(r=>{var a;return!!e.inv[r]&&((a=e.inv[r])==null?void 0:a.mod)!=="glue"});if(!n.length)return null;const o=n.filter(r=>{var a;return((a=Se(e,r))==null?void 0:a.kind)===s.kind}),i=o.length?o:n;return i.sort((r,a)=>{var u,l;return(((u=Se(e,r))==null?void 0:u.cost)??0)-(((l=Se(e,a))==null?void 0:l.cost)??0)}),i[0]??null}function ga(e,t,s){const n=fs(e,t,s);if(n===null)return null;const o=e.inv[n],i=o?U[o.id]:void 0;if(!o||!i)return null;const r=t.paid[n]??i.cost,a={uid:n,id:o.id,dur:o.dur,fake:o.fake,kills:o.kills,victims:o.victims,bloodStage:o.bloodStage,bonusAtk:o.bonusAtk,mod:o.mod,recycledCount:(o.recycledCount??0)+1},u=t.bought.indexOf(n);u>=0&&t.bought.splice(u,1),delete t.paid[n],delete e.inv[n],t.swapCount++;const l=t.trait,d=Nn[l],h=c=>{e.lost.push({uid:a.uid,id:a.id,name:i.name,day:e.day,why:c}),e.todayLost++};if(l==="自负")return h(d.tag),{trait:l,oldGoodsName:i.name,line:d.line};if(l==="贪婪"){const c=1-(a.fake?1:0);if(c>0){const p=++e.uidSeq;e.inv[p]={uid:p,id:a.id,dur:c,fake:a.fake,out:!1,origin:"recovered",recycledCount:a.recycledCount,kills:a.kills,victims:a.victims,bloodStage:a.bloodStage,bonusAtk:a.bonusAtk,mod:a.mod}}else h("假残货拿回来就碎了");return{trait:l,oldGoodsName:i.name,line:d.line}}if(l==="谨慎"){h("悄无声息被他藏起");const c=Be(e,t);return c&&(c.hidGearNote=!0),{trait:l,oldGoodsName:i.name,line:d.line}}const f=Math.max(1,Math.round(r/2)),b=a.dur-1-(a.fake?1:0);return{trait:l,oldGoodsName:i.name,line:d.line.replace("{P}",String(f)),pendingBuyback:{price:f,goodsId:a.id,goodsName:i.name,durAfter:b,fake:a.fake,snapUid:a.uid,kills:a.kills,victims:a.victims,bloodStage:a.bloodStage,bonusAtk:a.bonusAtk,mod:a.mod,recycledCount:a.recycledCount}}}function va(e,t,s){if(s&&e.cash>=t.price){if(e.cash-=t.price,t.durAfter>0){const n=++e.uidSeq;return e.inv[n]={uid:n,id:t.goodsId,dur:t.durAfter,fake:t.fake,out:!1,origin:"recovered",recycledCount:t.recycledCount??1,kills:t.kills,victims:t.victims,bloodStage:t.bloodStage,bonusAtk:t.bonusAtk,mod:t.mod},!0}return e.lost.push({uid:t.snapUid,id:t.goodsId,name:t.goodsName,day:e.day,why:"回购后耐久归零碎裂"}),e.todayLost++,!0}return e.lost.push({uid:t.snapUid,id:t.goodsId,name:t.goodsName,day:e.day,why:"未回购 · 装备流失"}),e.todayLost++,!1}function et(e){return e.rep<=35||e.originStyle==="fake_lord"}function ka(e){return e.rep>=65&&e.originStyle!=="fake_lord"}function Ms(e,t){return e.contracts.includes(t)}function ya(e){let t=0;for(const s of mn)e.contracts.includes(s.id)&&(t+=s.bonusPct);return 1+t/100}function _s(e){return Object.keys((e==null?void 0:e.bloodCollection)??{}).length>=6?4:3}function $a(e){return 1+Math.min(4,e.enshrined.length)*.08}function go(e){return 1+Math.min(4,e.enshrined.length)*.15}function vn(e){return et(e)&&!e.intimidateUsedToday}function Qe(e,t,s){if(!ct.some(r=>r.id===s))return null;const n=!!(t!=null&&t.secretClues[s]),o=e.cluesThisRun.includes(s);if(n&&o)return null;o||e.cluesThisRun.push(s),t&&(t.secretClues[s]=!0);const i=ct.find(r=>r.id===s);return M(e,{k:"event",t:`获得商会密约：${i.title}`,v:0,journalOnly:!0}),i.title}function ms(e,t){const s=new Set(e.cluesThisRun);if(t)for(const[n,o]of Object.entries(t.secretClues))o&&s.add(n);return s.size}function bs(e){return X(e,"B0")||e.originStyle==="bookie"}function is(e){return et(e)||e.originStyle==="bookie"?[50,120,260]:[30,80,150]}function Hs(e,t,s){var $;const n=Te(e.day),o=e.originStyle==="bookie"?1.3:1,i=e.day===8||e.day===9?1.35:1,r=go(e),a=o*i*r,u=t.bought.some(y=>{var C;return((C=Se(e,y))==null?void 0:C.eff)==="escape"}),l=t.cls==="盗贼"||u,d=t.trait==="精明"||t.trait==="谨慎",h=t.bought.some(y=>$e(e,y)>0)||!!(($=t.intel)!=null&&$.fake),f=h?.45:0,b=he(Math.min(n,Math.max(1,s)),1,n),c=l?.75:d?.45:0,p=[],m=X(e,"B4")?.5:0,k=t.trait==="自负"&&t.veraInvited?.4:0;for(let y=1;y<=n;y++){const C=Math.abs(y-b),x=y>b?C*.35:C*.2,G=2+f*(y<=b+1?1:.65)+c+x,L=he(Math.round((G*a+m+k)*10)/10,1.8,6.2),E=l?`庄家觉得这泥鳅死不了，押死第 ${y} 层爆冷高赔！（假货/响铃/假情报可锁死退路）`:h&&y<=b?`庄家被假货账面糊弄住了，押死第 ${y} 层赔率飙升！`:y===b?`热门死层 · 精准命中第 ${y} 层阵亡即派彩`:y>b?`深层冷门 · 押他撑过浅层最终折在第 ${y} 层`:`浅层爆冷 · 押他提前折在第 ${y} 层`;p.push({kind:"die_floor",floor:y,odds:L,label:`必死第 ${y} 层`,desc:E})}const g=l?1.2:d&&!h?1.32:1.85+(b>=3?.2:0),v=Math.max(1.15,Math.min(3.5,Math.round(g*(l?Math.min(1.15,a):a)*10)/10));return p.push({kind:"live",floor:0,odds:v,label:"活着走出高塔（含逃生）",desc:l?"庄家认出他爱脚底抹油，生还只给微薄赔率（翻车死了血亏本金）":"只要没死在塔里（含逃跑/卷轴）一律算赢！"}),p}function xa(e,t,s,n){var i;if(!bs(e))return{ok:!1,err:"尚未修建【后门暗窗】"};if(e.day<=e.betPausedUntil)return{ok:!1,err:`地下盘口整顿中（第 ${e.betPausedUntil+1} 天重开）`};if(n<=0||e.cash<n)return{ok:!1,err:`金币不足 ${n}G`};const o=t.bought.some(r=>$e(e,r)>0)||!!((i=t.intel)!=null&&i.fake);return e.cash-=n,e.activeBet={customerOid:t.oid,kind:s.kind,floor:s.floor,stake:n,odds:s.odds,label:s.label,usingFake:o},M(e,{k:"bet",t:`盘口押注「${s.label}」（${s.odds}×）`,v:-n}),{ok:!0}}function wa(e,t,s){const n=e.activeBet;if(!n||n.customerOid!==t.customerOid)return null;e.activeBet=null;let o=!1;n.kind==="die_floor"?o=!t.alive&&t.deadFloor===n.floor:n.kind==="live"?o=t.alive:n.kind==="flee"&&(o=t.alive&&(t.fled||t.escaped));const i=o?Math.round(n.stake*n.odds):0;let r=0;if(o){e.cash+=i;const a=i-n.stake;if(e.betProfitTotal+=a,e.enshrined.length>0){const l=go(e),d=Math.round(i*((l-1)/l));d>0&&(e.trophyBonusGold=(e.trophyBonusGold??0)+d)}e.stats&&i>e.stats.maxSingleBetWin&&(e.stats.maxSingleBetWin=Math.round(i)),s&&(s.bestBetProfit=Math.max(s.bestBetProfit,e.betProfitTotal),s.bestBetProfit>=600&&(s.unlockedStyles.bookie=!0)),M(e,{k:"bet",t:`盘口命中「${n.label}」派彩`,v:i,note:`净赚 +${a}G`});const u=n.kind==="die_floor"&&n.usingFake?et(e)?14:24:10;e.betSuspect=he(e.betSuspect+u,0,100),e.betSuspect>=100&&(e.betAuditPending=!0)}else e.betSuspect=Math.max(0,e.betSuspect-15),X(e,"B4")&&(r=Math.max(1,Math.round(n.stake*.25)),e.cash+=r,M(e,{k:"bet",t:`密档局押空回扣（${n.label}）`,v:r}));return{won:o,stake:n.stake,payout:o?i:r,desc:o?`后巷暗窗递进沉甸甸的筹码袋：押「${n.label}」命中，派彩 +${i}G！`:r>0?`后巷盘口押「${n.label}」落空，但【暗巷密档局】替你要回 ${r}G 本金回扣！`:`后巷盘口押「${n.label}」落空，${n.stake}G 打了水漂。`}}function Sa(e,t){if(!e.betAuditPending)return{ok:!1,msg:"无须处理"};const n=!!e.gollum.gear.g_smoke?90:180;return t==="bribe"?e.cash<n?{ok:!1,msg:`金币不足 ${n}G`}:(e.cash-=n,e.betSuspect=0,e.betAuditPending=!1,M(e,{k:"bet",t:"孝敬地下庄家平息假赛风波",v:-n}),{ok:!0,msg:`塞了 ${n}G 封口，庄家笑着继续开盘！`}):(e.betSuspect=0,e.betPausedUntil=e.day+2,e.betAuditPending=!1,M(e,{k:"bet",t:"盘口避风头停盘 2 天",v:0,journalOnly:!0}),{ok:!0,msg:"关上暗窗避风头 2 天，省下了封口费。"})}function Ma(e,t=Math.random){if(e.day<4)return 0;const s=Te(e.day);return 1+Math.floor(t()*Math.max(1,s))}function _a(e,t){var n,o,i;if(t.kind==="item")return t.eff==="ice_ward"&&((n=e.codex[3])!=null&&n[2])?{text:"3F破恐惧·易活",tone:"live"}:t.eff==="calm"&&((o=e.codex[7])!=null&&o[2]||(i=e.codex[9])!=null&&i[2])?{text:"破石化沉默",tone:"live"}:null;if(t.kind!=="weapon")return null;const s=Te(e.day);for(let r=2;r<=s;r++){const a=e.codex[r];if(!a)continue;const u=pe[r-1];if(a[0]&&(t.cls.some(d=>d!=="甲"&&!!u.weak[d])||t.el!=="无"&&!!u.weak[t.el]||r===5&&t.perk==="lamp"))return{text:`${r}F克制·易活`,tone:"live"};if(a[1]&&(t.cls.every(d=>d==="甲"||!!u.res[d])||t.el!=="无"&&!!u.res[t.el]))return{text:`${r}F弹刀·易死`,tone:"dead"}}return null}function Ta(e,t,s=Math.random){const n=15+t*5;e.cash+=n,M(e,{k:"intel",t:`${t}层遗书卖给说书人稿费`,v:n});const{synthFloor:o,monsterName:i}=oo(e,1,s);return o&&i&&M(e,{k:"intel",t:`三份残页拼出第 ${o} 层【${i}】新情报`,v:0,journalOnly:!0}),{goldEarned:n,synthFloor:o}}function Ca(e,t=Math.random){if(e.day<6||e.day===28||t()>.42)return null;const s=t();if(s<.2){const n=fe(e).length>0,o=De(e)>0;let i="";if(!n&&!o){const r=++e.uidSeq;e.inv[r]={uid:r,id:"w1",dur:2,fake:0,out:!1,origin:"event",boughtDay:e.day},e.seenW.w1=!0,i="（还好灰爪从墙角灰堆里翻出 1 把免费【生锈匕首】救急！）"}return{kind:"stomachache",title:"货郎拉肚子请假 · 今日断货！",desc:`后门贴着一张皱巴巴的纸条：「昨晚吃馊肉饼拉虚脱了，今日停供一天！」今天只能盘活存货、假货或卖情报。${i}`,resolved:!0}}return s<.42?{kind:"mystery_sack",title:"货郎拎来一只神秘盲盒麻袋",desc:"「里头啥家伙我也没翻，55G 一口价摸盲盒，可能出破皮甲也可能爆紫装，概不退换！」",resolved:!1,sackBought:!1}:s<.62?{kind:"price_hike",title:"铁矿塌方 · 今日进货涨价 20%",desc:"货郎搓着手叹气：「铁矿塌了，今天全车涨价两成——掌柜也可以试着跟我砍一刀？」",resolved:!1,haggleDone:!1,priceMul:1.2}:s<.82?{kind:"buy2_get1",title:"尾货清仓 · 买满 2 件送消耗品！",desc:"货郎急着赶下个镇集市：今天只要进货 ≥ 2 件，免费白送 1 件随机保命消耗品！",resolved:!0}:{kind:"smuggler",title:"夜行走私商夹带孤品",desc:"货车最底层藏了一件提前流出的高阶/黑市尖货，已摆上今日货架！",resolved:!0}}function gs(e){const t=Array.isArray(e.reservedStockIds)?[...e.reservedStockIds]:[];return e.reservedStockId&&!t.includes(e.reservedStockId)&&t.unshift(e.reservedStockId),t}function La(e,t,s){var a;if(e.day<4)return{ok:!1,err:"第 4 天起开放留货订金"};const n=U[t];if(!n)return{ok:!1,err:"无效商品"};const o=(a=s==null?void 0:s.perks)!=null&&a.doubleReserve?2:1,i=gs(e),r=i.indexOf(t);return r>=0?(i.splice(r,1),e.reservedStockIds=i,e.reservedStockId=i[0]??null,{ok:!0}):e.cash<10?{ok:!1,err:"金币不足 10G 订金"}:(e.cash-=10,i.length>=o&&i.shift(),i.push(t),e.reservedStockIds=i,e.reservedStockId=i[0]??null,M(e,{k:"buy",t:`付订金留货「${n.name}」至明日`,v:-10}),{ok:!0})}function Ga(e,t=Math.random){const s=e.morningEvent;if(!s||s.kind!=="mystery_sack"||s.sackBought)return{ok:!1,msg:"盲盒已不可购买"};if(e.cash<55)return{ok:!1,msg:"金币不足 55G"};e.cash-=55,s.sackBought=!0,s.resolved=!0;const n=t(),o=n<.25?1:n<.7?3:4,i=ye.filter(l=>l.q===o&&!l.blackMarket),r=Y(i.length?i:ye,t),a=++e.uidSeq;e.inv[a]={uid:a,id:r.id,dur:r.dur,fake:0,out:!1,origin:"event",boughtDay:e.day,recycledCount:0},e.seenW[r.id]=!0,M(e,{k:"buy",t:`开盲盒麻袋抽中【${r.name}】`,v:-55});const u=r.q>=4?"血赚爆紫装！":r.q===3?"小赚一件精良货！":"哈哈开出个破烂，血亏！";return{ok:!0,goods:r,msg:`麻袋打开是【${r.name}】—— ${u}`}}function Ba(e,t,s=Math.random){const n=e.morningEvent;return!n||n.kind!=="price_hike"||n.haggleDone?{ok:!1,success:!1,msg:"今日已砍过价"}:(n.haggleDone=!0,n.resolved=!0,s()<.6?(n.priceMul=.8,{ok:!0,success:!0,msg:"嘴皮子奏效！货郎咬牙给你打全场 8 折！"}):(n.priceMul=1.2,t.length>1?{ok:!0,success:!1,msg:`货郎翻脸收走了【${t.pop().name}】，其余仍按原涨价卖！`}:{ok:!0,success:!1,msg:"货郎冷笑一声拒绝降价！"}))}function kn(e,t=Math.random){var h;if(!e.skipTutor&&e.day<=5||e.skipTutor&&e.day<=2||e.day===28)return null;const s=e.rep<30?.95:.85;if(t()>s)return null;const n=e.rep>=60?.7:e.rep>=30?.5:.3,o=t()<n?"pos":"neg";if((h=e.salon)!=null&&h.unlocked&&t()<.28){const b=Y([...[{id:"enc_vera_umbrella",title:"夜雨檐下借伞",speaker:"红灯沙龙头牌 · 绯红·薇拉",quote:"「掌柜还没打烊？外头雨大得很，借把伞给我回绯红阁吧——你手里那把真绸伞，还是顺手卖我那把沾灰破伞？」"},{id:"enc_vera_watch",title:"错寄柜台的香帕与金表",speaker:"绯红阁跑腿小厮",quote:"「坏了！刚把城南贵族老爷送薇拉小姐的情诗和一块沉甸甸的金怀表错塞进您门缝了！掌柜您看是原封送还，还是……」"},{id:"enc_vera_tease",title:"头牌的深夜挑衅",speaker:"红灯沙龙头牌 · 绯红·薇拉",quote:"「全城猎人都说黑店掌柜心比铁硬——怎么，就不怕哪天我也把你名字写进沙龙的账本里？」（蕾丝扇轻点柜台）"}]],t);return e.seenEncounters[b.id]=(e.seenEncounters[b.id]??0)+1,{id:b.id,polarity:"pos",title:b.title,speaker:b.speaker,cls:"法师",trait:"精明",quote:b.quote,resolved:!1,meta:{}}}const i=e.roster.filter(f=>f.dead),r=fe(e),a=r.filter(f=>f.origin==="recovered"),u=js.filter(f=>!(f.polarity!==o||f.id==="enc_avenger"&&i.length===0||f.id==="enc_noble_flex"&&r.length===0||f.id==="enc_alchemist_swap"&&a.length===0||f.id==="enc_bard_hype"&&r.length===0||f.id==="enc_dark_bounty"&&e.customers.length===0)),l=u.length?Y(u,t):Y(js.filter(f=>f.id==="enc_veteran_pawn"||f.id==="enc_thug_extort"),t);e.seenEncounters[l.id]=(e.seenEncounters[l.id]??0)+1;const d={id:l.id,polarity:l.polarity,title:l.title,speaker:l.speaker,cls:l.cls,trait:l.trait,quote:"",resolved:!1,meta:{}};if(l.id==="enc_veteran_pawn"){const f=ye.filter(c=>c.q===3&&!c.blackMarket&&c.kind!=="item"),b=Y(f,t);d.meta={goodsId:b.id,price:Math.round(b.cost*.35)},d.quote=`「嘘……刚从塔底摸出件【${b.name}】，急着换酒钱。掌柜压价 ${d.meta.price}G 拿走，或者实诚点给 ${Math.round(b.cost*.65)}G 我附赠一条深层情报？」`}else if(l.id==="enc_bard_hype"){const f=Y(r,t),b=U[f.id];d.meta={goodsId:b.id,price:75},d.quote=`「给 75G 润笔费，今晚我在酒馆唱一曲《${b.name}一刀劈裂石像鬼》，明天大侠们抢着加价 35% 买！」`}else if(l.id==="enc_noble_flex"){const f=[...r].sort((p,m)=>{var k,g;return(((k=U[m.id])==null?void 0:k.cost)??0)-(((g=U[p.id])==null?void 0:g.cost)??0)})[0],b=U[f.id],c=Math.round(b.cost*2.15);d.meta={goodsId:String(f.uid),price:c},d.quote=`「别拿寒酸货糊弄本少爷！架上那件【${b.name}】看着挺派头，我出 ${c}G 立刻包走，绝不验货！」`}else if(l.id==="enc_alchemist_swap"){const f=Y(a,t),b=U[f.id];d.meta={goodsId:String(f.uid)},d.quote=`「你架上那件沾灰回收的【${b.name}】煞气十足，换我两瓶保命消耗品如何？」`}else if(l.id==="enc_banner_gift")d.quote="「全靠上次从您这儿买的货救了我一命！兄弟们凑了 90G 谢礼送来，掌柜快收下！」";else if(l.id==="enc_black_robe"){const f=Y(ye.filter(b=>b.blackMarket),t);d.meta={goodsId:f.id,price:Math.round(f.cost*.7),clueId:"clue_veteran"},d.quote=`「听说你胃口不小……这把黑市违禁的【${f.name}】只要 ${d.meta.price}G，里头还夹着半张商会密约。」`}else if(l.id==="enc_avenger"){const f=Y(i,t),b=f.known?f.name:`倒在 ${f.deadFloor} 层的兄弟`;d.meta={victimName:b},d.quote=`「我亲戚【${b}】前两天刚买了你的家伙，怎么惨死在塔里尸骨无存？！今天必须给个说法！」`}else if(l.id==="enc_auditor_tip"){const f=e.customers.find(b=>!b.done&&!b.champ);f&&(f.auditor=!0,e.gollum.toothTask==="scout"&&(f.auditorFlagged=!0)),d.quote="街口传来急促哨声——「商会暗访打假员混进今天客流里了！识破卖真货有重赏，误卖假货当场重罚！」",d.resolved=!0,d.resultText=f!=null&&f.auditorFlagged?`金牙放风提前标红了暗访员（${f.cls}·${f.trait}）！千万别卖他假货！`:"小心辨认今天客人里的暗访便衣（老实卖真货即可安然过关）！"}else if(l.id==="enc_loan_shark")d.quote="「掌柜救命！我钱袋让人摸了，能不能先签卖身契赊把武器进塔？活着出来还 1.8 倍，死了这枚 95G 祖传金戒归你！」";else if(l.id==="enc_thug_extort"){const f=e.gollum.gear.g_smoke?45:90;d.meta={price:f},d.quote=`「黑蛇帮收平安费！掏 ${f}G 买个清净，不然明天往你门板上泼臭水！」`}else l.id==="enc_dark_bounty"?d.quote="「暗巷金主出 220G 暗花，买今天任意一位进塔大侠的命——只要今天有人死在 2 层以上，赏金立刻从后门塞进来！」":d.quote="「隔壁新开了家良心铁匠铺，正满街编排你卖的是死人回收货呢！」";return d}function Da(e,t){var n,o,i,r;const s=et(e);if(t.id==="enc_veteran_pawn"){const a=((n=t.meta)==null?void 0:n.price)??30,u=Math.round(a*1.85);return[{key:"low",label:`压价狠收（−${a}G）`,sub:"血赚捡漏精良货",tone:"main",disabled:e.cash<a},{key:"fair",label:`实诚收货（−${u}G）`,sub:"得货 + 免费深层情报 + 线索",tone:"ghost",disabled:e.cash<u},{key:"skip",label:"轰出门",sub:"不花一分钱",tone:"ghost"}]}if(t.id==="enc_bard_hype")return[{key:"buy",label:"掏 75G 买酒馆热搜",sub:"指定武器今日溢价 +35%",tone:"main",disabled:e.cash<75},{key:"skip",label:"省点铜板",sub:"婉拒离开",tone:"ghost"}];if(t.id==="enc_noble_flex")return[{key:"sell",label:`直接高价卖他（+${((o=t.meta)==null?void 0:o.price)??100}G）`,sub:"不验货秒成交！",tone:"stamp"},{key:"honest",label:"实话实说不坑他",sub:"风评 +2",tone:"ghost"}];if(t.id==="enc_alchemist_swap")return[{key:"swap",label:"拿回收旧货换 2 件保命耗材",sub:"稳赚高阶药水/符咒",tone:"main"},{key:"skip",label:"留着旧货自己卖",sub:"谢绝离开",tone:"ghost"}];if(t.id==="enc_banner_gift")return[{key:"cash",label:"笑纳谢礼（+90G · 风评 +2）",sub:"名利双收",tone:"main"},{key:"rep",label:"假装清高推辞",sub:"风评 +5 · 下位客人钱袋 +25%",tone:"ghost"}];if(t.id==="enc_black_robe"){const a=((i=t.meta)==null?void 0:i.price)??80;return[{key:"buy",label:`买下黑市诅咒孤品（−${a}G）`,sub:"得黑市武器 + 商会密约线索",tone:"stamp",disabled:e.cash<a},{key:"skip",label:"太邪门，不要",sub:"安全婉拒",tone:"ghost"}]}if(t.id==="enc_avenger"){const a=[{key:"recruit",label:"骗他也买把剑进塔报仇！",sub:"把复仇者加入今日待客队列！",tone:"stamp"},{key:"pay",label:"塞 65G 抚恤金封口",sub:"风评 +1",tone:"ghost",disabled:e.cash<65},{key:"shrug",label:"摊手“概不退换”",sub:"不花钱 · 风评 −2",tone:"ghost"}];return s&&a.unshift({key:"scare",label:"【黑道威慑】拍桌瞪眼吓跑",sub:"风评 ≤35 专属 · 零代价轰走！",tone:"dark"}),a}if(t.id==="enc_loan_shark")return[{key:"loan",label:"签卖身契赊把武器进塔！",sub:"活着双倍还钱，死了金戒 +95G 归你",tone:"stamp",disabled:!fe(e).some(u=>{var l;return((l=U[u.id])==null?void 0:l.kind)==="weapon"})},{key:"skip",label:"本店概不赊账",sub:"轰出门",tone:"ghost"}];if(t.id==="enc_thug_extort"){const a=((r=t.meta)==null?void 0:r.price)??90,u=[{key:"pay",label:`破财消灾（−${a}G）`,sub:"相安无事",tone:"ghost",disabled:e.cash<a},{key:"trick",label:"送他一把破剑忽悠去闯塔",sub:"把泼皮加入队列送去送死！",tone:"stamp"},{key:"resist",label:"硬扛不给",sub:"风评 −3",tone:"ghost"}];return s&&u.unshift({key:"scare",label:"【黑道教父】反手亮黑蛇帮关系",sub:"零代价吓退，反收 35G 孝敬！",tone:"dark"}),u}return t.id==="enc_vera_umbrella"?[{key:"silk",label:"递上干净真绸伞护送一程",sub:"免费提前刷新 1 封【绯红邀请函】（未满上限）+ 风评 +2",tone:"main"},{key:"junk_sell",label:"顺手兜售一把沾灰破旧油纸伞",sub:"薇拉掩扇轻笑“连我都算计” · 直接赏你 +120G！",tone:"stamp"}]:t.id==="enc_vera_watch"?[{key:"return_watch",label:"原封不动送还绯红阁",sub:"0 花费换取【权贵枕边黑料】×1 + 风评 +2",tone:"main"},{key:"pawn_watch",label:"昧下金怀表转手卖黑市！",sub:"立刻套现 +200G（风评 −2）",tone:"stamp"}]:t.id==="enc_vera_tease"?[{key:"invite_back",label:"“那请薇拉小姐常来后门查账”",sub:"获赠【绯红邀请函】×1（已满则改赏 +90G）",tone:"stamp"},{key:"business_only",label:"“各赚各的钱，谁也别欠谁”",sub:"今日全客讲价气氛松快 + 现金 +75G",tone:"main"}]:t.id==="enc_dark_bounty"?[{key:"accept",label:"接下 220G 暗花黑单！",sub:"今日只要有客人死于 2F 以上即领 220G",tone:"stamp"},{key:"skip",label:"不接买命钱",sub:"风评 +2",tone:"ghost"}]:[{key:"sabotage",label:"花 70G 派小咕噜半夜涂黑他招牌",sub:"反涨风评 +3",tone:"main",disabled:e.cash<70},{key:"ignore",label:"随他嚼舌根",sub:"风评 −2",tone:"ghost"}]}function Ea(e,t,s,n=Math.random){var r,a,u,l,d,h,f,b,c,p,m;const o=e.dailyEncounter;if(!o||o.resolved)return{ok:!1,msg:"该事件已处理"};o.resolved=!0;const i=()=>{const k=Te(e.day),g=[];for(let $=1;$<=k;$++){const y=e.codex[$]??[!1,!1,!1];for(let C=0;C<3;C++)y[C]||g.push({f:$,i:C})}if(!g.length)return null;const v=Y(g,n);return e.codex[v.f]||(e.codex[v.f]=[!1,!1,!1]),e.codex[v.f][v.i]=!0,v.f};if(o.id==="enc_veteran_pawn"){const k=((r=o.meta)==null?void 0:r.goodsId)??"w6",g=U[k],v=((a=o.meta)==null?void 0:a.price)??Math.round(g.cost*.35),$=Math.round(v*1.85);if(t==="low"||t==="fair"){const y=t==="low"?v:$;if(e.cash<y)return o.resolved=!1,{ok:!1,msg:"金币不足"};e.cash-=y;const C=++e.uidSeq;e.inv[C]={uid:C,id:g.id,dur:Math.max(2,g.dur-(t==="low"?1:0)),fake:0,out:!1,origin:"event",boughtDay:e.day},e.seenW[g.id]=!0,M(e,{k:"event",t:`老兵典当收进【${g.name}】`,v:-y});let x="";if(t==="fair"){const G=i(),L=Qe(e,s,"clue_veteran");G&&(x+=`并套出第 ${G} 层情报！`),L&&(x+=`还意外发现【${L}】！`)}return o.resultText=`以 ${y}G 收进【${g.name}】${x}`,{ok:!0,msg:o.resultText}}return o.resultText="老兵叹了口气，转身消失在雾里。",{ok:!0,msg:o.resultText}}if(o.id==="enc_bard_hype"){if(t==="buy"){if(e.cash<75)return o.resolved=!1,{ok:!1,msg:"金币不足 75G"};e.cash-=75,e.hypedGoodsId=((u=o.meta)==null?void 0:u.goodsId)??null;const k=((l=U[e.hypedGoodsId??""])==null?void 0:l.name)??"货品";return M(e,{k:"event",t:`雇诗人炒作【${k}】热搜`,v:-75}),o.resultText=`全城酒馆都在传颂【${k}】神威——今日该货建议价 +35%！`,{ok:!0,msg:o.resultText}}return o.resultText="诗人耸耸肩去隔壁讨酒喝了。",{ok:!0,msg:o.resultText}}if(o.id==="enc_noble_flex"){if(t==="sell"){const k=Number((d=o.meta)==null?void 0:d.goodsId),g=e.inv[k],v=g?U[g.id]:void 0,$=((h=o.meta)==null?void 0:h.price)??100;return!g||g.out||!v?(o.resultText="那件货刚被卖走了，贵族公子撇了撇嘴拂袖离去。",{ok:!0,msg:o.resultText}):(delete e.inv[k],e.cash+=$,e.soldW[v.id]=(e.soldW[v.id]??0)+1,M(e,{k:"sell",t:`贵族公子高价扫走【${v.name}】`,v:$}),o.resultText=`贵族公子满意地拎着【${v.name}】走了，留下一袋 +${$}G！`,{ok:!0,msg:o.resultText})}return z(e,2,"对贵族公子坦诚相待"),o.resultText="贵族公子赞你是个老实掌柜（风评 +2）。",{ok:!0,msg:o.resultText}}if(o.id==="enc_alchemist_swap"){if(t==="swap"){const k=Number((f=o.meta)==null?void 0:f.goodsId),g=e.inv[k];if(!g||g.out)return o.resultText="那件回收旧货已经卖掉了，炼金匠摇头离开。",{ok:!0,msg:o.resultText};delete e.inv[k];const v=ye.filter(y=>y.kind==="item"&&y.q>=3),$=[];for(let y=0;y<2;y++){const C=Y(v,n),x=++e.uidSeq;e.inv[x]={uid:x,id:C.id,dur:1,fake:0,out:!1,origin:"event",boughtDay:e.day},e.seenW[C.id]=!0,$.push(C.name)}return M(e,{k:"event",t:`炼金匠以旧换新得 ${$.join("+")}`,v:0,journalOnly:!0}),o.resultText=`用沾灰旧货换得【${$.join("、")}】！`,{ok:!0,msg:o.resultText}}return o.resultText="炼金匠收起药箱告辞。",{ok:!0,msg:o.resultText}}if(o.id==="enc_banner_gift")return t==="cash"?(e.cash+=90,z(e,2,"幸存老客登门送谢礼"),M(e,{k:"event",t:"幸存老客送锦旗谢礼",v:90}),o.resultText="收下 90G 谢礼并挂起锦旗（风评 +2）！"):(z(e,5,"婉拒谢礼博得美名"),e.nextPurseBonus=Math.max(e.nextPurseBonus,.25),o.resultText="你故作淡然推回礼金，围观人群大赞义商（风评 +5，下客钱袋 +25%）！"),{ok:!0,msg:o.resultText};if(o.id==="enc_black_robe"){if(t==="buy"){const k=((b=o.meta)==null?void 0:b.price)??80,g=U[((c=o.meta)==null?void 0:c.goodsId)??"w13"];if(e.cash<k)return o.resolved=!1,{ok:!1,msg:"金币不足"};e.cash-=k;const v=++e.uidSeq;e.inv[v]={uid:v,id:g.id,dur:g.dur,fake:0,out:!1,origin:"event",boughtDay:e.day},e.seenW[g.id]=!0,M(e,{k:"buy",t:`黑袍人处收进【${g.name}】`,v:-k});const $=Qe(e,s,"clue_veteran");return o.resultText=`入手黑市孤品【${g.name}】！${$?`还夹出【${$}】！`:""}`,{ok:!0,msg:o.resultText}}return o.resultText="黑袍人冷笑一声退回阴影。",{ok:!0,msg:o.resultText}}if(o.id==="enc_avenger"){if(t==="scare")o.resultText="你猛拍橡木柜台露出墙上的凶器，复仇者脸色发白夺门而逃！";else if(t==="pay"){if(e.cash<65)return o.resolved=!1,{ok:!1,msg:"金币不足 65G"};e.cash-=65,z(e,1,"破财抚恤死者家属"),M(e,{k:"event",t:"抚恤死者家属封口费",v:-65}),o.resultText="塞了 65G 抚恤金平息风波（风评 +1）。"}else if(t==="recruit"){const k=Fe(e,"剑士","自负",0,n),g=Mt(e,k);g.purse=Math.round(g.purse*1.15),g.avengingFor=(p=o.meta)==null?void 0:p.victimName,e.customers.push(g),o.resultText="三言两语忽悠成功！红眼复仇者气冲冲排进了今天买剑队列——送他们一家团聚！"}else z(e,-2,"冷血甩锅死者家属"),o.resultText="你指着“出门概不退换”的木牌耸了耸肩（风评 −2）。";return{ok:!0,msg:o.resultText}}if(o.id==="enc_loan_shark"){if(t==="loan"){const k=fe(e).find(y=>{var C;return((C=U[y.id])==null?void 0:C.kind)==="weapon"});if(!k)return o.resolved=!1,{ok:!1,msg:"架上没有武器可赊"};const g=U[k.id],v=Fe(e,"盗贼","贪婪",0,n),$=Mt(e,v);return $.purse=0,$.bought.push(k.uid),k.out=!0,$.loanDeal={amount:Math.round(g.cost*2.4),collateral:95,goodsName:g.name},e.customers.push($),M(e,{k:"loan",t:`签卖身契赊出【${g.name}】`,v:0,journalOnly:!0}),o.resultText=`签下高利贷契约！亡命徒已拿着【${g.name}】排在队尾，点他可直接送进塔验结果！`,{ok:!0,msg:o.resultText}}return o.resultText="你把穷鬼赶出了店门。",{ok:!0,msg:o.resultText}}if(o.id==="enc_thug_extort"){const k=((m=o.meta)==null?void 0:m.price)??90;if(t==="scare")e.cash+=35,M(e,{k:"event",t:"黑道威名反收泼皮孝敬",v:35}),o.resultText="刀疤泼皮认出你就是暗街大人物，当场赔笑奉上 +35G 孝敬！";else if(t==="pay"){if(e.cash<k)return o.resolved=!1,{ok:!1,msg:`金币不足 ${k}G`};e.cash-=k,M(e,{k:"event",t:"交黑蛇帮平安费",v:-k}),o.resultText=`交了 ${k}G 买个清净。`}else if(t==="trick"){const g=Fe(e,"盗贼","自负",0,n),v=Mt(e,g);e.customers.push(v),o.resultText="你吹得天花乱坠，刀疤泼皮居然心动打算买把家伙自己去闯塔发财！已加入今日队列。"}else z(e,-3,"门口遭黑蛇帮泼脏水"),o.resultText="泼皮骂骂咧咧往招牌泼了桶臭水（风评 −3）。";return{ok:!0,msg:o.resultText}}if(o.id==="enc_vera_umbrella"){const k=Ge(e);return t==="silk"?(z(e,2,"雨夜赠伞红灯头牌"),k.invites<Ae?(k.invites+=1,o.resultText="薇拉接过伞回头一笑，指尖留下一封带着玫瑰火漆的【绯红邀请函】（+1 封，风评 +2）！",M(e,{k:"event",t:"夜雨赠伞薇拉 · 获绯红邀请函",v:0,journalOnly:!0})):(e.cash+=85,o.resultText="薇拉笑称你抽屉里邀请函还满着呢，顺手塞给你 +85G 茶水礼（风评 +2）！",M(e,{k:"event",t:"夜雨赠伞薇拉 · 茶水回礼",v:85}))):(e.cash+=120,M(e,{k:"event",t:"雨夜兜售破伞给薇拉 · 获赏金",v:120}),o.resultText="薇拉掩扇笑得花枝乱颤：“掌柜真是连我都敢坑！”临走往柜台拍下 +120G 赏钱！"),{ok:!0,msg:o.resultText}}if(o.id==="enc_vera_watch"){if(t==="return_watch"){z(e,2,"原物奉还绯红阁贵重金表");const k=Lt(e,"归还错寄金怀表","薇拉赞你守规矩，顺手把那位贵族老爷在沙龙的丑闻账条送了你！","sec_senate");k||(e.cash+=110),o.resultText=k?"薇拉欣然收下金表，回赠你 1 份【权贵枕边黑料】（风评 +2）！":"黑料抽屉已满，薇拉改塞给你 +110G 跑腿赏金（风评 +2）！"}else e.cash+=200,z(e,-2,"私吞错寄金怀表转卖黑市"),M(e,{k:"event",t:"黑市脱手错寄金怀表",v:200}),o.resultText="后门暗巷立刻收走了金怀表，净赚 +200G（风评 −2）！";return{ok:!0,msg:o.resultText}}if(o.id==="enc_vera_tease"){const k=Ge(e);return t==="invite_back"?k.invites<Ae?(k.invites+=1,o.resultText="薇拉挑眉轻笑，往账本里夹进 1 封【绯红邀请函】：“一言为定，明天看掌柜好戏。”"):(e.cash+=90,M(e,{k:"event",t:"薇拉深夜赏茶水金",v:90}),o.resultText="薇拉拍下 +90G 笑道：“香帕都囤满啦，先拿这笔茶钱去进尖货吧！”"):(e.cash+=75,M(e,{k:"event",t:"与绯红阁各赚各钱分红",v:75}),e.dailyFlavor&&(e.dailyFlavor.fx="hangover_tol"),o.resultText="薇拉举扇致意，结清 +75G 沙龙引流茶钱，今日全店讲价也分外松快！"),{ok:!0,msg:o.resultText}}if(o.id==="enc_dark_bounty")return t==="accept"?(e.darkBounty={active:!0,reward:220,done:!1},o.resultText="接下暗花黑单！今天只要有任意一位客人死在第 2 层及以上，立刻结算 +220G 暗花！"):(z(e,2,"拒绝地下买命暗花"),o.resultText="你摆手拒绝了这单买命钱（风评 +2）。"),{ok:!0,msg:o.resultText};if(t==="sabotage"){if(e.cash<70)return o.resolved=!1,{ok:!1,msg:"金币不足 70G"};e.cash-=70,z(e,3,"小咕噜半夜抹黑对手招牌"),M(e,{k:"event",t:"抹黑竞争对手招牌",v:-70}),o.resultText="灰爪连夜把隔壁招牌涂成了“欠债跑路”，客流全回了你这儿（风评 +3）！"}else z(e,-2,"隔壁铺子散播流言"),o.resultText="街坊嘀咕了两天（风评 −2）。";return{ok:!0,msg:o.resultText}}function vs(e,t){return Gt[t].reqUps.some(n=>X(e,n))}function Aa(e,t,s){const n=e.inv[t];if(!n||n.out)return{ok:!1,err:"货品不在架上",paid:0};const o=U[n.id];if(!o||o.kind==="item")return{ok:!1,err:"消耗品无法魔改",paid:0};if(s===null)return n.mod=void 0,{ok:!0,paid:0};if(!vs(e,s))return{ok:!1,err:Gt[s].reqText,paid:0};if(n.mod===s)return{ok:!0,paid:0};const i=Gt[s],r=s==="wax"&&(e.freeWaxUses??0)>0,a=r?0:X(e,"C3")?Math.round(i.cost*.5):i.cost;return e.cash<a?{ok:!1,err:`金币不足（需 ${a}G）`,paid:0}:(r&&(e.freeWaxUses=Math.max(0,(e.freeWaxUses??1)-1)),e.cash-=a,n.mod=s,M(e,{k:"mod",t:`魔改「${i.name}」（${o.name}）${r?"（收集奖励免费）":""}`,v:-a,journalOnly:a===0}),{ok:!0,paid:a})}function Pa(e,t,s,n){const o=e.inv[t];if(!o)return null;const i=U[o.id];if(!i||i.kind!=="weapon"||i.q<3)return null;if(o.kills=(o.kills??0)+1,o.victims=[...o.victims??[],s].slice(-6),e.stats){const l=e.stats.mostLethalWeapon;(!l||o.kills>=l.kills)&&(e.stats.mostLethalWeapon={name:i.name,kills:o.kills,victims:[...o.victims]})}e.originStyle==="blade_smith"&&(o.bonusAtk=(o.bonusAtk??0)+4);const r=X(e,"D3")?3:4,a=o.bloodStage??0;let u=a;if(o.kills>=r?u=2:o.kills>=2&&(u=1),u===2&&n){n.everAwakenedWeapon=!0,n.unlockedStyles.blade_smith=!0,n.bloodCollection||(n.bloodCollection={});const l=n.bloodCollection[i.id];n.bloodCollection[i.id]={id:i.id,name:i.name,bestKills:Math.max(o.kills,(l==null?void 0:l.bestKills)??0),firstSeason:(l==null?void 0:l.firstSeason)??e.season,victims:[...o.victims??[]]}}return u>a?(o.bloodStage=u,Bi(e,t,i.name,u),{name:i.name,stage:u,kills:o.kills}):null}function Fo(e,t,s){const n=e.inv[t];if(!n||n.out)return{ok:!1,err:"该武器不在货架上"};const o=U[n.id];if(!o||(n.bloodStage??0)<2)return{ok:!1,err:"仅已觉醒的【传世凶器】可挂墙供奉"};const i=_s(s);if(e.enshrined.length>=i)return{ok:!1,err:`本季凶器展墙已挂满 ${i} 件（跨季收集 6 件不同凶器可扩至 4 格）`};const r=`《嗜血·${o.name}》`,a={uid:n.uid,id:o.id,name:r,season:e.season,kills:n.kills??4,victims:n.victims??[],mod:n.mod};if(delete e.inv[t],e.enshrined.push(a),s){s.museum.unshift(a),s.museum.length>24&&s.museum.pop(),s.everAwakenedWeapon=!0,s.unlockedStyles.blade_smith=!0,s.bloodCollection||(s.bloodCollection={});const u=s.bloodCollection[o.id];s.bloodCollection[o.id]={id:o.id,name:o.name,bestKills:Math.max(a.kills,(u==null?void 0:u.bestKills)??0),firstSeason:(u==null?void 0:u.firstSeason)??e.season,victims:[...a.victims]}}return M(e,{k:"event",t:`供奉镇店凶器 ${r} 上墙`,v:0,note:"全客钱袋+8% · 盘口赔率+15%",journalOnly:!0}),{ok:!0,title:r}}function Ra(e,t){if(!X(e,"A4"))return{ok:!1,msg:"尚未修建白道【赏金茶座】"};const s=e.teaUsedToday??0;if(s>=2)return{ok:!1,msg:"今日热茶已奉完 2 壶，明日再来"};if(t.teaServed)return{ok:!1,msg:"这位客人已经喝过茶啦"};e.teaUsedToday=s+1,t.teaServed=!0;const n=e.roster.find(i=>i.rid===t.rid);let o;return n&&!n.known&&(Wt(e,t),o=n.name),M(e,{k:"misc",t:`赏金茶座奉茶拉家常${o?`（套出真名：${o}）`:""}`,v:0,journalOnly:!0}),{ok:!0,revealedName:o,msg:o?`一壶红茶下肚，他笑呵呵报出大名【${o}】！本单讲价容差 +25%，活着回来再赏 +25G！`:"一壶红茶拉近了交情！本单讲价容差 +25%，活着回来再赏 +25G 与 +1 风评！"}}function Ia(e,t){if(!X(e,"C4"))return{ok:!1,msg:"尚未修建黑道【地下验尸房】"};if((e.reforgeUsedToday??0)>=1)return{ok:!1,msg:"今日黑心续命已用过 1 次"};const s=e.inv[t];if(!s||s.out)return{ok:!1,msg:"货品不在架上"};const n=U[s.id];return!n||n.kind==="item"?{ok:!1,msg:"消耗品无法敲直续命"}:s.dur>1?{ok:!1,msg:"仅剩 1 点耐久的濒碎装备才需要续命"}:(e.reforgeUsedToday=(e.reforgeUsedToday??0)+1,s.dur+=1,s.reforged=!0,M(e,{k:"mod",t:`地下验尸房黑心续命【${n.name}】（耐久 1→2）`,v:0,journalOnly:!0}),{ok:!0,msg:`敲直刷漆完毕！【${n.name}】耐久 1→2（虽实攻微降 10%，但外表崭新照卖高价！）`})}function je(e){return e.skipTutor||e.day>=5}function qa(e,t){const s=da[t];return s?e.gollum.gear[t]?{ok:!1,err:"小咕噜已经装备了"}:e.cash<s.cost?{ok:!1,err:`金币不足（还差 ${s.cost-Math.round(e.cash)}G）`}:(e.cash-=s.cost,e.gollum.gear[t]=!0,M(e,{k:"gollum",t:`给${s.ownerName}买【${s.name}】`,v:-s.cost}),{ok:!0,name:s.name}):{ok:!1,err:"无效道具"}}function Fa(e,t){if(!e.gollum.gear.g_horn)return{ok:!1,err:"尚未购买【红漆大喇叭】"};if(e.gollum.loudUsedToday)return{ok:!1,err:"今天已经喊过一轮特卖了"};const s=e.inv[t];return!s||s.out?{ok:!1,err:"货品不在架上"}:(e.gollum.loudUsedToday=!0,e.gollum.freeBoostUid=t,{ok:!0})}function Oa(e,t=Math.random){if(!je(e))return[];const s=[],n=e.gollum;if(n.pawTask==="scavenge"){const i=!!n.gear.g_cart,r=25+Math.floor(t()*45),a=i?r*2:r;e.cash+=a,M(e,{k:"gollum",t:"灰爪塔底捡破烂换钱",v:a}),s.push(`灰爪从塔底砖缝掏回 +${a}G 散碎铜板`);const u=i?.55:.25;if(t()<u){const l=ye.filter(f=>!f.blackMarket&&(i?f.q===2||f.q===3:f.q<=2)),d=Y(l,t),h=++e.uidSeq;e.inv[h]={uid:h,id:d.id,dur:Math.max(1,d.dur-1),fake:0,out:!1,origin:"recovered",boughtDay:e.day,recycledCount:1},e.seenW[d.id]=!0,s.push(`还顺手拖回一件二手【${d.name}】！`)}if(e.crisis&&!e.crisis.isManMade){const l=ye.filter(f=>!f.blackMarket&&(f.kind==="item"||f.q<=2)),d=Y(l,t),h=++e.uidSeq;e.inv[h]={uid:h,id:d.id,dur:d.dur,fake:0,out:!1,origin:"recovered",boughtDay:e.day,recycledCount:1},e.seenW[d.id]=!0,s.push(`趁【${e.crisis.title}】混乱，灰爪从逃命猎人脚边白捡回 1 件【${d.name}】！`)}}else n.pawTask==="flyer"&&(n.extraGreedTomorrow=!0,s.push("灰爪趁夜在暗巷贴满黑广告——明天将多来 1 位贪婪肥羊！"));const o=!!n.gear.g_coat;if(n.toothTask==="polish"){const i=n.gear.g_goldteeth?3:2;z(e,i,"金牙在街坊替铺子说好话"),s.push(`金牙满街吹嘘你家铺子稳当（风评 +${i}）`)}else if(n.toothTask==="eavesdrop"){const i=o?1:.55;if(t()<i){const r=Te(e.day),a=[];for(let u=1;u<=r;u++){const l=e.codex[u]??[!1,!1,!1];for(let d=0;d<3;d++)l[d]||a.push({f:u,i:d})}if(a.length){const u=Y(a,t);e.codex[u.f]||(e.codex[u.f]=[!1,!1,!1]),e.codex[u.f][u.i]=!0,M(e,{k:"gollum",t:`金牙${o?"穿风衣":""}偷听到第 ${u.f} 层情报`,v:0,journalOnly:!0}),s.push(`金牙${o?"裹着假胡子风衣混进酒馆，100% ":""}套出第 ${u.f} 层【${pe[u.f-1].name}】新情报！`)}else e.cash+=40,M(e,{k:"gollum",t:"金牙酒馆倒卖多余怪物八卦",v:40}),s.push("已开放楼层情报已全满！金牙顺手把酒馆八卦卖给说书人赚回 +40G！")}else s.push("金牙蹲酒馆桌底听了一晚上，醉汉光吹牛没漏出干货（穿上【假胡子与风衣】可 100% 套出情报）")}else if(n.toothTask==="scout"&&o){const{synthFloor:i,monsterName:r}=oo(e,1,t),a=i&&r?`（凑齐 3 份残页，拼出第 ${i} 层【${r}】新情报！）`:"";M(e,{k:"gollum",t:"金牙穿风衣放风顺手摸回情报残页",v:0,journalOnly:!0}),s.push(`金牙穿着【假胡子与风衣】放风归来，顺手摸回 1 份情报残页（现 ${e.intelScrap}/3）${a}`)}return s}function Na(e,t){if(e.actBanner=null,e.day===8)e.actBanner={day:8,title:"第一幕高潮 · 全城悬赏淘金节！",desc:"连开两天！全城赏金猎人涌向锁妖塔：每日客流 +1、钱袋 +20%，地下生死盘口赔率整体 ×1.35！"};else if(e.day===16){e.actBanner={day:16,title:"第二幕高潮 · 商会严打紧缩期（D16–D18）！",desc:"连查三天！全街验货警惕 +10%、假货被抓加罚 60G；但真货售价 +18%，侥幸蒙混的假货更是暴利 +20%，还有便衣暗访混入客流！"};const s=e.customers.find(n=>!n.done&&!n.champ);s&&(s.auditor=!0,e.gollum.toothTask==="scout"&&(s.auditorFlagged=!0))}else if(e.day===24){const s=Qe(e,t,"clue_act3");e.actBanner={day:24,title:"第三幕高潮 · 宿敌清算狂热期（D24–D26）！",desc:`连嗨三天！全员钱袋 +25%、阵亡掉落金币 +25%，最后七天终局冲刺拉满！${s?`（意外截获【${s}】！）`:""}`}}}function Ua(e){if(e.day<10)return{ok:!1,msg:"第 10 天起开放打点酒馆风声"};if(e.bribeUsedDay===e.day)return{ok:!1,msg:"今天已经打点过酒馆了"};if(e.cash<240)return{ok:!1,msg:"金币不足 240G"};e.cash-=240,e.bribeUsedDay=e.day;const s=Te(e.day);let n=Math.max(1,e.hotIntelFloor||1),o=-1;for(let r=s;r>=1;r--){const a=e.codex[r],u=a?a.filter(Boolean).length:0;u>o&&(o=u,n=r)}e.hotIntelFloor=n;let i=0;for(const r of e.customers)r.done||(r.purse=Math.round(r.purse*1.15),i++);return M(e,{k:"misc",t:`打点酒馆炒热第 ${n} 层并招揽肥客`,v:-240}),{ok:!0,msg:`酒馆说书人开始猛吹第 ${n} 层！今日热点已切换，且 ${i} 位未接待客人钱袋 +15%！`}}function ja(e,t=Math.random){if(e.day<12)return{ok:!1,msg:"第 12 天起开放暗巷私炉秘铸"};if(e.commissionLastDay&&e.day-e.commissionLastDay<3)return{ok:!1,msg:`铁匠炉火冷却中（第 ${e.commissionLastDay+3} 天可再订）`};if(e.cash<650)return{ok:!1,msg:"金币不足 650G"};const n=ye.filter(r=>(r.kind==="weapon"||r.kind==="armor")&&r.q>=4&&(!r.minDay||r.minDay<=e.day+4)),o=Y(n.length?n:ye.filter(r=>r.q>=3),t);e.cash-=650,e.commissionLastDay=e.day;const i=++e.uidSeq;return e.inv[i]={uid:i,id:o.id,dur:o.dur+1,fake:0,out:!1,origin:"event",boughtDay:e.day,recycledCount:0,cond:"fine"},e.seenW[o.id]=!0,M(e,{k:"buy",t:`私炉秘铸顺手尖货【${o.name}】`,v:-650}),{ok:!0,goodsName:o.name,msg:`暗巷大师秘密送来顺手【${o.name}】（耐久 +1），已摆上货架！`}}function Ha(e){const s=e.champTrainCount??0;if(s>=2)return{ok:!1,msg:"本季最多私下特训 2 次"};if(e.cash<460)return{ok:!1,msg:"金币不足 460G"};const n=(e.champ?e.roster.find(o=>o.rid===e.champ.rid&&!o.dead):void 0)??[...e.roster].filter(o=>!o.dead&&o.streak>=2).sort((o,i)=>i.streak-o.streak||i.grow-o.grow)[0];if(!n)return{ok:!1,msg:"尚无连胜 ≥ 2 的常客或封存冠军可供特训"};e.cash-=460,e.champTrainCount=s+1,n.grow=Math.round((n.grow+.14)*100)/100;for(const o of e.customers)o.rid===n.rid&&!o.done&&(o.grow=n.grow);return M(e,{k:"misc",t:`重金特训常客【${n.known?n.name:n.cls}】冲塔`,v:-460}),{ok:!0,msg:`砸下 460G 雇退役教头秘训！该常客永久攻防成长 +14%（当前 +${Math.round(n.grow*100)}%）！`}}function za(e,t,s=null){const o=(s!==null&&!t.bought.includes(s)?[...t.bought,s]:[...t.bought]).map(d=>Se(e,d)).filter(d=>!!d),i=o.filter(d=>d.kind==="weapon"),r=o.some(d=>d.eff==="ice_ward"),a=o.some(d=>d.eff==="calm"),u=Te(e.day),l=[];for(let d=2;d<=u&&l.length<2;d++){const h=e.codex[d];if(!h)continue;const f=pe[d-1];if(h[1]&&i.length>0&&i.every(c=>c.cls.every(p=>p==="甲"||!!f.res[p])||c.el!=="无"&&!!f.res[c.el])){l.push({text:`${d}F${f.name}弹刀·易死`,tone:"dead"});continue}if(h[0]&&i.length>0&&i.some(c=>c.cls.some(p=>p!=="甲"&&!!f.weak[p])||c.el!=="无"&&!!f.weak[c.el]||d===5&&c.perk==="lamp")){l.push({text:`${d}F${f.name}克制·易活`,tone:"live"});continue}h[2]&&(d===3&&!r?l.push({text:"3F缺冰霜护符·恐慌",tone:"warn"}):(d===7||d===9)&&!a&&l.push({text:`${d}F缺镇静药·吃控`,tone:"warn"}))}return l}function zs(e,t,s){var L,E,q,R,Z;const n=e.stats??{sent:0,killed:0,fled:0,survived:0,fakesSold:0,maxSingleDeal:0,maxSingleBetWin:0,mostLethalWeapon:null},o=n.sent>0?Math.round(n.killed/n.sent*100):0,i=t==="crimson_sovereign"||t==="mastermind"||t==="champion",r=t==="bust"?0:i?30:t==="godfather"||t==="abyss"?26:t==="buyout"||t==="estate"?22:14,a=Math.min(25,Math.round(Math.max(0,e.cash)/160)),u=at(e),l=Math.min(10,Math.round(s/25*10))+Math.min(10,Math.round(u/8*10)),d=Math.min(6,Math.round(o/10)),h=Math.min(5,Math.round(Math.max(0,e.betProfitTotal)/100)),f=Math.min(4,(((L=e.enshrined)==null?void 0:L.length)??0)*2+((((E=n.mostLethalWeapon)==null?void 0:E.kills)??0)>=2?1:0)),b=Math.min(15,d+h+f),c=((q=e.contracts)==null?void 0:q.length)??0,p=e.season>=3?6:e.season===2?3:0,m=Math.min(10,((R=e.vanity)==null?void 0:R.bonusScore)??0),k=Math.min(15,c*4+p+m),g=r+a+l+b+k,v=t==="bust"?Math.min(44,g):i?Math.max(95,g):g;let $="B",y="";t==="bust"?($="C",y="撑过第 30 天并交清全部 6 期房租，即可评定 B~S+ 掌柜等级！"):v>=95?($="S+",y="已登顶最高评级 S+ · 塔下传奇大掌柜！"):v>=80?($="S",y=`距离巅峰 S+（95 分）还差 ${95-v} 分（可冲击高难结局或勾选血契！）`):v>=65?($="A",y=`距离 S 级（80 分）还差 ${80-v} 分（多攒现金、补齐图鉴或建后屋即可突破！）`):v>=45?($="B",y=`距离 A 级（65 分）还差 ${65-v} 分`):($="C",y=`距离 B 级（45 分）还差 ${45-v} 分`);const C=[{label:"结局含金量",score:r,max:30,detail:i?"巅峰隐藏/冠军终局":t==="bust"?"查封破产":"通关终局定档"},{label:"终局财富",score:a,max:25,detail:`余 ${Math.round(e.cash)}G（每 160G 得 1 分）`},{label:"图鉴与基建",score:l,max:20,detail:`图鉴 ${s}/30 · 后屋 ${u} 项`},{label:"黑心手腕",score:b,max:15,detail:`坑杀 ${o}% · 盘口 +${Math.round(e.betProfitTotal)}G · 凶器 ${((Z=e.enshrined)==null?void 0:Z.length)??0} 件`},{label:"难度与排面",score:k,max:15,detail:`血契 ${c} 条 · 第 ${e.season} 周目${m>0?` · 销金排面 +${m}`:""}`}];let x="塔下老实算盘手",G="虽说手里沾了点灰，但跟整条黑巷相比你还算留了一手。";return t==="crimson_sovereign"?(x="绯红之夜 · 暗巷无冕之王",G="白天宰猎人、夜里卖怪物、抽屉压着皇室与税吏命门——今夜绯红阁顶楼那盏暖灯，只留给你一个人。"):t==="mastermind"?(x="锁妖塔幕后大股东",G="别人在塔里拼命，你在账房给怪物和猎人两边开工资。"):t==="champion"?(x="传奇铸造幕后推手",G="卖了半辈子坑货，最后竟然真亲手养出一位斩穿十层的活传奇！"):t==="godfather"||e.betProfitTotal>=800&&e.rep<=30?(x="暗巷赌盘活阎王",G="前厅卖假剑、后窗压死期，连锁妖塔里的石像鬼都想给你磕一个。"):t==="bust"?(x="倒贴路费慈善家",G="收租官把铁锁挂上门时都忍不住叹气：“没见过开黑店还能把自己开破产的。”"):o>=70&&n.killed>=12?(x="一把铁剑传三代",G=`送进塔 ${n.sent} 人、抬回来 ${n.killed} 具——灰爪和金牙这季跑断了八双草鞋！`):e.rep>=80&&n.fakesSold<=2?(x="黑巷里的白莲花",G="整条街都在造假，就你挂着“童叟无欺”还真干成了百年老字号！"):s>=24?(x="高塔百晓生大掌柜",G="塔里哪只怪怕火怕锤你比它亲妈还清楚，一本攻略卖穿整座城。"):e.betProfitTotal>=500&&(x="铁算盘地下大庄家",G="武器只挣个辛苦钱，真正让你数钱数到手抽筋的是后门那扇小暗窗。"),{grade:$,score:v,nextGradeHint:y,breakdown:C,proprietorTitle:x,roastLine:G,sent:n.sent,killed:n.killed,fled:n.fled,survived:n.survived,killRatePct:o,fakesSold:n.fakesSold,maxSingleDeal:n.maxSingleDeal,maxSingleBetWin:n.maxSingleBetWin,mostLethalWeapon:n.mostLethalWeapon}}function yn(e,t,s,n){var a;let o=1;const i=e.inv[s];return e.originStyle==="bookie"&&(o*=.82),Ms(e,"strict_audit")&&$e(e,s)===0&&(o*=1.15),e.hypedGoodsId&&e.hypedGoodsId===t.id&&(o*=1.35),e.gollum.freeBoostUid===s&&(o*=1.25),Bt(e.day)==="crackdown"&&(o*=$e(e,s)>0?1.2:1.18),i&&(i.bloodStage===2?o*=1.45:i.bloodStage===1&&(o*=1.2),e.originStyle==="blade_smith"&&(i.bloodStage??0)>0&&(o*=1.25),n.darkBuyer&&((i.bloodStage??0)>0||t.blackMarket)&&(o*=1.4)),((a=e.dailyFlavor)==null?void 0:a.fx)==="rain_def"&&(t.kind==="armor"||t.kind==="item")&&(o*=1.1),n.customOrder&&!n.customOrder.fulfilled&&i&&Kt(i,t,n.customOrder)&&(o*=n.customOrder.priceMul),o}function Wa(e,t=Math.random){var o;if(e.day<2)return null;const s=(o=e.salon)!=null&&o.unlocked?[...qo,...Lo,...Lo]:qo,n=Y(s,t);return{id:n.id,icon:n.icon,title:n.title,desc:n.desc,fx:n.fx,fxHint:n.fxHint,claimed:n.fx!=="cat_coin"}}function Va(e){const t=e.dailyFlavor;return!t||t.fx!=="cat_coin"||t.claimed?{ok:!1,msg:"今天的小确幸已经领过啦"}:(t.claimed=!0,e.cash+=8,e.stats&&(e.stats.catPetted=!0),M(e,{k:"misc",t:"撸巷口肥橘猫顺走旧铜币",v:8}),{ok:!0,msg:"肥橘呼噜了两声翻了个身，你顺手揣走 +8G 铜币！"})}function Za(e,t=Math.random){return e.day<3||e.day===28||t()>.55?null:{...Y(ca,t),claimed:!1}}function Ka(e,t=Math.random){const s=e.gollumAntic;if(!s||s.claimed)return{ok:!1,msg:"已经教训过小咕噜啦"};if(s.claimed=!0,s.rewardKind==="gold")return e.cash+=s.val,M(e,{k:"gollum",t:`${s.who==="paw"?"灰爪":"金牙"}柜台杂耍捡漏`,v:s.val}),{ok:!0,msg:s.text};if(s.rewardKind==="rep")return z(e,s.val,`${s.who==="paw"?"灰爪":"金牙"}日常活宝挣了点脸面`),{ok:!0,msg:s.text};if(s.rewardKind==="scrap"){const{synthFloor:n,monsterName:o}=oo(e,1,t),i=n&&o?`（凑齐 3 份残页，拼出第 ${n} 层【${o}】新情报！）`:"";return M(e,{k:"gollum",t:"从灰爪嘴里抢下半张情报残页",v:0,journalOnly:!0}),{ok:!0,msg:s.text+i}}return{ok:!0,msg:s.text}}function Kt(e,t,s){if(!s||s.fulfilled)return!1;switch(s.matcher){case"gilded":return e.fake>=2;case"cheap_junk":return t.kind==="weapon"&&t.q<=2;case"low_dur_antique":return t.kind!=="item"&&e.dur===1;case"fake_any":return e.fake>=1;case"blood_weapon":return(e.bloodStage??0)>=1;case"ice_gear":return t.el==="冰"||t.eff==="ice_ward";case"heavy_blunt":return t.kind==="weapon"&&t.cls.includes("钝");case"armor_only":return t.kind==="armor";case"modded_gear":return!!e.mod;case"consumable_bundle":return t.kind==="item";case"high_epic":return t.kind!=="item"&&t.q>=4;case"cursed_black":return!!t.blackMarket||t.kind!=="item"&&e.origin==="recovered";default:return!1}}function Ya(e,t=Math.random){if(e.day<7||e.day===28||t()>.62)return;const s=e.customers.filter(a=>!a.done&&!a.champ&&!a.auditor);if(!s.length)return;const n=Y(s,t),o=fe(e),i=ps.filter(a=>a.matcher==="fake_any"&&o.some(u=>{var l;return((l=U[u.id])==null?void 0:l.kind)!=="item"})||a.matcher==="gilded"&&(e.fakeUnlocked[2]||e.originStyle==="fake_lord")&&o.some(u=>{var l;return((l=U[u.id])==null?void 0:l.kind)!=="item"})||a.matcher==="modded_gear"&&X(e,"C1")&&o.some(u=>{var l;return((l=U[u.id])==null?void 0:l.kind)!=="item"})?!0:o.some(u=>{const l=U[u.id];return l?Kt(u,l,{...a,fulfilled:!1}):!1})),r=i.length&&t()<.78?Y(i,t):Y(ps,t);n.customOrder={...r,fulfilled:!1},n.purse=Math.round(n.purse*1.28)+45}function Qa(e,t,s,n,o=Math.random){const i=n.map(d=>e.inv[d]).filter(d=>!!d),r=i.some(d=>d.fake>0),a=i.some(d=>d.mod==="bell"),u=i.some(d=>d.mod==="rust_poison"),l=i.some(d=>{const h=U[d.id];return!!(h!=null&&h.blackMarket||(h==null?void 0:h.perk)==="cursed_axe"||(h==null?void 0:h.perk)==="cursed_greed")});return t.veraInvited?Y(xi,o):a?Y(st.bell_mod,o):u&&s>=2?Y(st.rust_mod,o):r?Y(st.fake_bend,o):l?Y(st.cursed_gear,o):s===2&&o()<.75?Y(st.floor_gargoyle,o):s===3&&o()<.75?Y(st.floor_cerberus,o):s>=6&&o()<.7?Y(st.floor_deep,o):Y(st.byTrait[t.trait],o)}const Xa=[{day:7,npcId:"roland",act:1},{day:9,npcId:"smith",act:1},{day:10,npcId:"landlord",act:1},{day:12,npcId:"roland",act:2},{day:14,npcId:"smith",act:2},{day:15,npcId:"landlord",act:2},{day:19,npcId:"roland",act:3},{day:20,npcId:"smith",act:3},{day:22,npcId:"landlord",act:3},{day:25,npcId:"landlord",act:4},{day:26,npcId:"smith",act:4},{day:27,npcId:"roland",act:4}];function $n(e){e.storyState||(e.storyState={roland:0,smith:0,landlord:0});const t=Xa.find(i=>i.day===e.day);if(!t||e.storyState[t.npcId]>=t.act)return null;const s=bn[t.npcId];let n="",o="";if(t.npcId==="roland")if(t.act===1)n="第一幕 · 攒了半年饭钱的见习生",o="“掌柜您好！我叫小罗兰，刚通过圣殿笔试，攒了整整 80G 准备进锁妖塔扬名立万！求您帮我挑把趁手的好剑，我全听您的！”";else if(t.act===2){const i=e.storyState.rolandPath==="dark";n=i?"第二幕 · 拄着断剑一瘸一拐回来":"第二幕 · 灰头土脸却满眼星光",o=i?"“呜……掌柜，上次您卖我那把镀铜铁片一进二楼就弯了，我靠装死才爬出来！但我还是想再拼一次，您能借我点真家伙吗？”":"“掌柜！多亏上次您给我的厚道真剑，我硬生生砍翻了二楼石像鬼！这是我分到的一半赏金，今天想请您再指点指点！”"}else if(t.act===3){const i=e.storyState.rolandPath==="dark";n=i?"第三幕 · 赌上圣殿祖传徽章":"第三幕 · 冲刺深层的最后筹备",o=i?"“我没钱了……可圣殿下周就要考核！这枚祖传圣骑士金徽章押给您，换一件能闯进深层的神兵，求您了！”":"“我已被列为圣殿预备骑士，下周要单闯高层试炼！掌柜，您一直是我在塔下唯一信任的长辈，能帮我打点一套好装吗？”"}else{const i=e.storyState.rolandPath==="dark";n=i?"终幕 · 麻袋里掉出的圣殿徽章":"终幕 · 银光骑士登门挂匾",o=i?"灰爪半夜从塔底拖回一只沉重的旧铠甲袋——里面滚出小罗兰的圣殿金徽与整整一袋未拆封的考核悬赏金，夹着张歪歪扭扭的纸条：“掌柜，下辈子别卖我脆剑了……”":"街口号角齐鸣！身披银铠的小罗兰率队凯旋，亲自捧着一箱赏金与高层手绘地图停在你家黑店门口：“诸位！这位掌柜是整条街最有良心的恩人！”"}else if(t.npcId==="smith")if(t.act===1)n="第一幕 · 拎着火钳上门兴师问罪",o="“姓黑的！你给我出来！街坊都说你半夜从塔底扒死人铁片翻新卖，把整条街的兵器行价都搅臭了！今天咱俩把话摊开说！”";else if(t.act===2){const i=e.storyState.smithPath==="ally";n=i?"第二幕 · 后门悄悄递来的废铁胚":"第二幕 · 铁匠铺偷偷压价抢客",o=i?"“咳……别声张！上回聊完我想通了，老实打铁真赚不到钱。我炉子里废掉的精良铁坯，55G 全包给你拿去造假魔改，神不知鬼不觉！”":"“哼！听说你店里风头正盛？我刚在门口挂了全场八折大牌子——要么乖乖掏 90G 行业会费，要么咱俩拼个你死我活！”"}else if(t.act===3){const i=e.storyState.smithPath==="ally";n=i?"第三幕 · 严打风声下的深夜通风":"第三幕 · 铁匠带着稽查官指认黑店",o=i?"“掌柜快藏账本！商会稽查明天要突击抽查整条街，我刚替你把咱俩的进货单烧了，顺手从醉鬼巡查兜里摸出条高层情报！”":"“就是他！整条街最黑心的二道贩子！不过嘛……如果掌柜肯把那笔黑钱分我一点，我倒是可以改口说认错门了。”"}else{const i=e.storyState.smithPath==="ally";n=i?"终幕 · 塔下兵器联合垄断集团":"终幕 · 老铁匠关门清盘退隐",o=i?"“哈哈哈哈！整条锁妖塔大街现在全归咱俩说了算——我打真铁你卖假货，一条龙全包！这是本季咱俩的分成红利！”":"“我斗不过你这黑心算盘……明天我就把铺子盘出去回乡种地了。炉底最后一口压箱紫装，你要不要顺手吞了？”"}else if(t.act===1)n="第一幕 · 醉眼收租官漏了嘴",o="“收租前跟你说句掏心窝子的话……你真以为锁妖塔里的怪物杀不完是天灾？哼，昨晚我亲眼看见商会的黑马车往塔底卸货呢。”";else if(t.act===2)n="第二幕 · 账本夹层里的半张红单",o="“别瞪眼，我只是个替商会跑腿收租的。我手里正好扣着半张王城元老的私账——掏 120G 买我一壶好酒，这张密约归你。”";else if(t.act===3)n="第三幕 · 终期房租的桌面下交易",o="“第 30 天那笔 3650G 终期大租可不好凑吧？现在塞我 220G 打点上下，我提前把你的终期房租账单改掉两成（立减 20%）——干不干？”";else{const i=e.storyState.landlordPath==="bribe";n=i?"终幕 · 商会内幕红利悄然到账":"终幕 · 铁面官掀桌与街坊力挺",o=i?"“合作愉快，掌柜！第 30 天房租 8 折的批文我已经盖好火漆了，顺手把商会元老漏下来的 280G 尾款打进你暗账！”":"“哼，敬酒不吃吃罚酒！第 30 天少一个铜板我就封你的门！”——谁料门外围观的赏金猎人齐声喝彩，反倒把你捧成了硬骨头老字号！"}return{npcId:t.npcId,act:t.act,npcName:s.name,npcTitle:s.title,chapterTitle:n,quote:o,resolved:!1}}function Ja(e,t){var n,o,i,r,a,u,l;const s=et(e);if(t.npcId==="roland")return t.act===1?[{key:"scam",label:"卖他一把刷漆脆铁片（+80G）",sub:"黑心线：立赚 80G · 风评 −2 · 埋下悲惨伏笔",tone:"stamp"},{key:"mentor",label:"实诚卖真铁剑并塞瓶药（+35G）",sub:"良心线：少赚点 · 风评 +3 · 帮菜鸟活下来",tone:"main"}]:t.act===2?((n=e.storyState)==null?void 0:n.rolandPath)==="dark"?[{key:"scam",label:"继续忽悠他签 95G 赊账条！",sub:"黑心线：立收 95G 押金 · 风评 −2",tone:"stamp"},{key:"mentor",label:"良心发现送他把精良护具（−40G）",sub:"转良心线：风评 +4 · 获得 1 条情报",tone:"main",disabled:e.cash<40}]:[{key:"mentor",label:"欣慰收下 90G 谢礼并继续关照",sub:"良心线：+90G · 风评 +2 · 得 1 条新情报",tone:"main"},{key:"scam",label:"趁他信任狠宰一笔 160G 假攻略！",sub:"转黑心线：+160G · 风评 −4",tone:"stamp"}]:t.act===3?[{key:"scam",label:"收走圣骑士金徽，塞他把脆刃（+150G）",sub:"黑心线：榨干最后价值 · 终幕收割巨额遗物",tone:"stamp"},{key:"mentor",label:"砸 110G 赞助他配齐精良战装",sub:"良心线：前期投入 · 终幕高额回报+风评大涨",tone:"main",disabled:e.cash<110}]:[{key:"finale",label:((o=e.storyState)==null?void 0:o.rolandPath)==="dark"?"默默锁好金徽与遗物（+420G）":"笑纳银光骑士谢礼与锦旗（+380G）",sub:"小罗兰四幕人物志 · 完结",tone:((i=e.storyState)==null?void 0:i.rolandPath)==="dark"?"stamp":"main"}];if(t.npcId==="smith"){if(t.act===1)return[{key:"ally",label:"拉他入伙：“咱们黑白分工发财”",sub:"合作线：风评 +1 · 日后低价供货",tone:"main"},{key:"crush",label:"拍柜台冷笑：“生意各凭本事！”",sub:"商战线：夺走他两单散客 +75G · 风评 −2",tone:"stamp"}];if(t.act===2){if(((r=e.storyState)==null?void 0:r.smithPath)==="ally")return[{key:"ally",label:"花 55G 吃进一箱高阶半成品",sub:"血赚 1 件精良装备 + 免费镀金机会",tone:"main",disabled:e.cash<55},{key:"crush",label:"反手举报他偷漏铁税（+110G 赏金）",sub:"转商战线：+110G · 风评 −3",tone:"stamp"}];const d=[{key:"ally",label:"掏 90G 握手言和谈合作",sub:"转合作线：风评 +2 · 化敌为友",tone:"ghost",disabled:e.cash<90},{key:"crush",label:"硬刚到底：半夜砸他折扣木牌",sub:"商战线：今日客人钱袋 +15% · 风评 −2",tone:"stamp"}];return s&&d.unshift({key:"dark_crush",label:"【黑道威慑】叫黑蛇帮堵他铺门！",sub:"零代价逼他退让 · 反收 +85G",tone:"dark"}),d}return t.act===3?((a=e.storyState)==null?void 0:a.smithPath)==="ally"?[{key:"ally",label:"接下通风报信（+180G + 高层情报）",sub:"铁哥们硬核助攻！",tone:"main"}]:[{key:"pay",label:"塞 100G 让他闭嘴改口",sub:"破财免灾",tone:"ghost",disabled:e.cash<100},{key:"crush",label:"反咬他私铸军械，双双挨训",sub:"省下 100G · 风评 −3",tone:"stamp"}]:[{key:"finale",label:((u=e.storyState)==null?void 0:u.smithPath)==="ally"?"签收联合垄断分红（+520G）":"花 180G 吞并炉底紫装并扫货（得史诗装+350G）",sub:"王铁匠四幕人物志 · 完结",tone:"main"}]}return t.act===1?[{key:"bribe",label:"递上一杯烈酒套近乎（−30G）",sub:"结盟线：套出 1 条新情报 · 开启商会暗线",tone:"main",disabled:e.cash<30},{key:"rebel",label:"冷脸应付：“少废话，租金我按时交”",sub:"硬刚线：不花钱 · 风评 +2",tone:"ghost"}]:t.act===2?[{key:"bribe",label:"掏 120G 买下商会私账密约",sub:"必得【商会密约残页】+ 1 条深层情报！",tone:"stamp",disabled:e.cash<120},{key:"rebel",label:"装糊涂拒收脏账",sub:"省钱 · 风评 +2",tone:"ghost"}]:t.act===3?[{key:"bribe",label:"塞 220G 暗中入股打点上下",sub:"第 30 天终期房租永久立减 20%（省 ~730G！）",tone:"stamp",disabled:e.cash<220},{key:"rebel",label:"当面撕毁黑协议！",sub:"风评 +5 · 收获街坊敬重",tone:"main"}]:[{key:"finale",label:((l=e.storyState)==null?void 0:l.landlordPath)==="bribe"?"收下内幕红利（+280G · D30房租8折）":"听着门外喝彩开门迎客（风评+6 · 今日客袋+18%）",sub:"霍克收租官四幕人物志 · 完结",tone:"main"}]}function er(e,t,s,n=Math.random){var a;const o=e.activeStoryBeat;if(!o||o.resolved)return{ok:!1,msg:"该幕人物志已处理"};e.storyState||(e.storyState={roland:0,smith:0,landlord:0});const i=()=>{const u=Te(e.day),l=[];for(let h=1;h<=u;h++){const f=e.codex[h]??[!1,!1,!1];for(let b=0;b<3;b++)f[b]||l.push({f:h,i:b})}if(!l.length)return null;const d=Y(l,n);return e.codex[d.f]||(e.codex[d.f]=[!1,!1,!1]),e.codex[d.f][d.i]=!0,d.f};let r="";if(o.npcId==="roland")if(o.act===1)t==="scam"?(e.storyState.rolandPath="dark",e.cash+=80,z(e,-2,"坑了菜鸟见习生小罗兰"),M(e,{k:"event",t:"人物志 · 坑卖小罗兰刷漆脆铁片",v:80}),r="小罗兰欢天喜地捧着刷漆铁片进了塔，你顺手把 80G 扫进钱匣（风评 −2）。"):(e.storyState.rolandPath="mentor",e.cash+=35,z(e,3,"厚道照顾菜鸟圣骑士小罗兰"),M(e,{k:"event",t:"人物志 · 实诚帮小罗兰挑真剑",v:35}),r="小罗兰眼眶通红鞠了一躬，带着你的真剑和药水迈进塔门（+35G · 风评 +3）。");else if(o.act===2)if(t==="scam"){const u=e.storyState.rolandPath==="mentor"?160:95;e.storyState.rolandPath="dark",e.cash+=u,z(e,u===160?-4:-2,"继续在菜鸟小罗兰身上榨油水"),M(e,{k:"event",t:"人物志 · 再次狠宰小罗兰",v:u}),r=`你面不改色又从他身上榨出 +${u}G——小罗兰咬牙冲回塔里去了。`}else{if(e.storyState.rolandPath==="dark"){if(e.cash<40)return{ok:!1,msg:"金币不足 40G"};e.cash-=40,z(e,4,"良心发现资助小罗兰");const l=i();M(e,{k:"event",t:"人物志 · 良心发现送小罗兰好甲",v:-40}),r=`你破天荒掏 40G 补给他件结实货！小罗兰激动得送上${l?`第 ${l} 层情报`:"满口谢意"}（风评 +4）。`}else{e.cash+=90,z(e,2,"小罗兰凯旋返场分红");const l=i();M(e,{k:"event",t:"人物志 · 小罗兰分来赏金谢礼",v:90}),r=`小罗兰塞来 +90G 赏金谢礼${l?`，还兴奋地画了第 ${l} 层怪物弱点`:""}（风评 +2）！`}e.storyState.rolandPath="mentor"}else if(o.act===3)if(t==="scam")e.storyState.rolandPath="dark",e.cash+=150,z(e,-3,"收走小罗兰祖传圣殿金徽"),M(e,{k:"event",t:"人物志 · 扣下小罗兰圣殿金徽",v:150}),r="你一把扣下他沉甸甸的圣殿金徽（+150G），顺手塞了把脆弱假剑送他去深层……";else{if(e.cash<110)return{ok:!1,msg:"金币不足 110G"};e.storyState.rolandPath="mentor",e.cash-=110,z(e,4,"重金赞助小罗兰冲刺高层试炼"),M(e,{k:"event",t:"人物志 · 赞助小罗兰备战高层",v:-110}),r="小罗兰单膝跪地发誓必报此恩，意气风发奔向高塔深处（−110G · 风评 +4）！"}else if(e.storyState.rolandPath==="dark")e.cash+=420,z(e,-3,"私吞小罗兰阵亡悬赏遗物"),M(e,{k:"event",t:"人物志终幕 · 小罗兰阵亡遗物与赏金",v:420}),r="你默不作声地把 +420G 锁进铁匣，那枚染血的圣殿金徽在烛火下格外刺眼。";else{e.cash+=380,z(e,8,"银光骑士小罗兰亲自登门挂匾致谢");const u=i(),l=i();M(e,{k:"event",t:"人物志终幕 · 银光骑士小罗兰重金答谢",v:380}),r=`银光骑士小罗兰豪掷 +380G 谢礼、全街口碑暴涨（风评 +8）${u||l?"，还赠上高层绝密手绘图":""}！`}else if(o.npcId==="smith")if(o.act===1)t==="ally"?(e.storyState.smithPath="ally",z(e,1,"与街对面王铁匠谈笑化干戈"),M(e,{k:"event",t:"人物志 · 与王铁匠握手谈合作",v:0,journalOnly:!0}),r="王铁匠半信半疑放下火钳：“行，看你以后怎么分成！”（风评 +1）"):(e.storyState.smithPath="crush",e.cash+=75,z(e,-2,"与王铁匠当街撕破脸抢客"),M(e,{k:"event",t:"人物志 · 抢走王铁匠门前散客",v:75}),r="你冷笑着截胡了两单本来要去铁匠铺的买卖（+75G），王铁匠气得吹胡子瞪眼！");else if(o.act===2)if(t==="ally"){const u=e.storyState.smithPath==="crush",l=u?90:55;if(e.cash<l)return{ok:!1,msg:`金币不足 ${l}G`};if(e.cash-=l,e.storyState.smithPath="ally",u)z(e,2,"与王铁匠握手言和"),M(e,{k:"event",t:"人物志 · 掏钱与王铁匠言和",v:-l}),r="90G 换来一条街和平共处，王铁匠收起了八折竞争牌（风评 +2）。";else{const d=ye.filter(b=>b.q===3&&b.kind!=="item"&&!b.blackMarket),h=Y(d,n),f=++e.uidSeq;e.inv[f]={uid:f,id:h.id,dur:h.dur,fake:0,out:!1,origin:"event",boughtDay:e.day},e.seenW[h.id]=!0,M(e,{k:"event",t:`人物志 · 低价吃进王铁匠【${h.name}】`,v:-l}),r=`只花 55G 就搬回一件完好精良货【${h.name}】，血赚！`}}else if(t==="dark_crush")e.storyState.smithPath="crush",e.cash+=85,M(e,{k:"event",t:"人物志 · 黑道镇压王铁匠反收孝敬",v:85}),r="黑蛇帮几个壮汉往铁匠铺一蹲，王铁匠连夜送来 +85G 息事宁人！";else{const u=e.storyState.smithPath==="ally";if(e.storyState.smithPath="crush",u)e.cash+=110,z(e,-3,"背刺举报王铁匠偷税"),M(e,{k:"event",t:"人物志 · 举报王铁匠领赏金",v:110}),r="你反手把王铁匠卖了赚走 +110G 赏金，彻底与街对面结下死仇！";else{for(const l of e.customers)l.done||(l.purse=Math.round(l.purse*1.15));z(e,-2,"半夜砸烂王铁匠折扣牌"),M(e,{k:"event",t:"人物志 · 商战截流客人预算 +15%",v:0,journalOnly:!0}),r="没了隔壁分流，今天排队的客人钱袋全部更鼓了（+15% · 风评 −2）！"}}else if(o.act===3)if(t==="ally"){e.cash+=180;const u=i();M(e,{k:"event",t:"人物志 · 王铁匠通风报信送分红",v:180}),r=`王铁匠替你化解严打危机还塞来 +180G${u?` 与第 ${u} 层情报`:""}，够义气！`}else if(t==="pay"){if(e.cash<100)return{ok:!1,msg:"金币不足 100G"};e.cash-=100,M(e,{k:"event",t:"人物志 · 破财打发王铁匠",v:-100}),r="塞了 100G 堵住王铁匠的嘴，稽查官狐疑地走了。"}else z(e,-3,"与王铁匠当街互咬双双挨训"),M(e,{k:"event",t:"人物志 · 反咬王铁匠一毛不拔",v:0,journalOnly:!0}),r="你一张嘴反把王铁匠扯下水，省了 100G，就是街坊风评掉了 3 点。";else if(e.storyState.smithPath==="ally")e.cash+=520,M(e,{k:"event",t:"人物志终幕 · 塔下兵器联合垄断分红",v:520}),r="黑白双铺彻底垄断锁妖塔大街！王铁匠笑呵呵点齐 +520G 分红拍在柜台上！";else{e.cash+=170;const l=ye.filter(f=>f.q===4&&f.kind!=="item"&&!f.blackMarket),d=Y(l,n),h=++e.uidSeq;e.inv[h]={uid:h,id:d.id,dur:d.dur+1,fake:0,out:!1,origin:"event",boughtDay:e.day,cond:"fine"},e.seenW[d.id]=!0,M(e,{k:"event",t:`人物志终幕 · 吞并铁匠铺得【${d.name}】与净盈`,v:170}),r=`王铁匠黯然退隐！你低价吞下他的镇店史诗【${d.name}】（耐久 +1）并净赚 +170G！`}else if(o.act===1)if(t==="bribe"){if(e.cash<30)return{ok:!1,msg:"金币不足 30G"};e.cash-=30,e.storyState.landlordPath="bribe";const u=i();M(e,{k:"event",t:"人物志 · 请霍克收租官喝烈酒套话",v:-30}),r=`霍克喝得舌头打卷，漏出不少商会内幕${u?`并顺口说出第 ${u} 层情报`:""}！`}else e.storyState.landlordPath="rebel",z(e,2,"对收租官不卑不亢"),M(e,{k:"event",t:"人物志 · 冷脸打发收租官",v:0,journalOnly:!0}),r="霍克冷哼一声转身离去，门外看客反倒佩服你硬气（风评 +2）。";else if(o.act===2)if(t==="bribe"){if(e.cash<120)return{ok:!1,msg:"金币不足 120G"};e.cash-=120,e.storyState.landlordPath="bribe";const u=i(),l=((a=ct.find(h=>!e.cluesThisRun.includes(h.id)&&!(s!=null&&s.secretClues[h.id])))==null?void 0:a.id)??"clue_audit",d=Qe(e,s,l);M(e,{k:"event",t:"人物志 · 购得商会私账密约",v:-120}),r=`砸 120G 买下绝密私账！获得${d?`【${d}】`:"商会内线筹码"}${u?`与第 ${u} 层情报`:""}！`}else e.storyState.landlordPath="rebel",z(e,2,"拒收来路不明的商会脏账"),M(e,{k:"event",t:"人物志 · 拒买商会脏账",v:0,journalOnly:!0}),r="你干净利落地摆手回绝，保住了手头现金还涨了 2 点风评。";else if(o.act===3)if(t==="bribe"){if(e.cash<220)return{ok:!1,msg:"金币不足 220G"};e.cash-=220,e.storyState.landlordPath="bribe",e.storyState.finalRentDiscount=!0,M(e,{k:"event",t:"人物志 · 打点霍克锁定终期房租 8 折",v:-220}),r="霍克悄悄在你的第 30 天租单上敲了密印——终期房租永久立减 20%（狂省 ~730G）！"}else e.storyState.landlordPath="rebel",z(e,5,"当面撕毁商会黑租协议"),M(e,{k:"event",t:"人物志 · 当面撕毁收租官黑协议",v:0,journalOnly:!0}),r="你当众把黑协议撕了个粉碎！霍克铁青着脸走了，街坊口碑飙升 +5！";else if(e.storyState.landlordPath==="bribe")e.cash+=280,e.storyState.finalRentDiscount=!0,M(e,{k:"event",t:"人物志终幕 · 商会内幕尾款红利",v:280}),r="霍克悄声点清 +280G 暗账分红，你的第 30 天终期房租已稳享 8 折！";else{z(e,6,"硬刚商会铁面官，全街敬重");for(const u of e.customers)u.done||(u.purse=Math.round(u.purse*1.18));M(e,{k:"event",t:"人物志终幕 · 全街力挺今日客袋 +18%",v:0,journalOnly:!0}),r="整条街的猎人都慕名来捧你的场——风评 +6，今日所有客人钱袋 +18%！"}return o.resolved=!0,o.resultText=r,e.storyState[o.npcId]=o.act,{ok:!0,msg:r}}const ft=900,mt=1500;function tr(e){return e.day<16?{ok:!1,msg:"第 16 天起开放大掌柜排面消费"}:(e.vanity||(e.vanity={}),e.vanity.monumentBuilt?{ok:!1,msg:"本季《锁妖塔烈士遗孤碑》已立在街口，全城皆知你是大善人！"}:e.cash<ft?{ok:!1,msg:`手头还差 ${Math.ceil(ft-e.cash)}G 才够捐建遗孤碑`}:(e.cash-=ft,e.vanity.monumentBuilt=!0,e.vanity.bonusScore=(e.vanity.bonusScore??0)+3,z(e,8,"匿名捐建《锁妖塔烈士遗孤碑》并刻自己大名"),M(e,{k:"event",t:"大掌柜排面 · 捐建《锁妖塔烈士遗孤碑》",v:-ft,note:"表面大善人 · 风评 +8"}),{ok:!0,msg:"石碑落成！街坊们流着泪夸您是「塔下大善人」（风评 +8）——没人敢细数碑上有一半名字都是买过您假货的。"}))}function sr(e){return e.day<16?{ok:!1,msg:"第 16 天起开放大掌柜排面消费"}:(e.vanity||(e.vanity={}),e.vanity.gollumBows?{ok:!1,msg:"两只小咕噜脖子上的真金镶钻领结已经亮瞎整条黑巷了！"}:e.cash<mt?{ok:!1,msg:`手头还差 ${Math.ceil(mt-e.cash)}G 才够定制真金镶钻领结`}:(e.cash-=mt,e.vanity.gollumBows=!0,e.vanity.bonusScore=(e.vanity.bonusScore??0)+4,M(e,{k:"event",t:"大掌柜排面 · 定制咕噜真金镶钻小领结",v:-mt,note:"零数值加成 · 纯炫富显摆排场"}),{ok:!0,msg:"灰爪和金牙系着亮瞎眼的真金镶钻小领结去街对面溜达了一圈——王铁匠当场气得把烧红铁钳捏成了麻花！（零战力加成）"}))}function vo(e){return fe(e).filter(t=>{const s=U[t.id];return!!(s&&s.q<=2&&s.kind!=="item")}).sort((t,s)=>{const n=U[t.id],o=U[s.id];return n.q!==o.q?n.q-o.q:n.cost-o.cost})}function or(e){return(e.day>=6||X(e,"C1"))&&vo(e).length>=2}function nr(e,t=Math.random){if(e.day<6&&!X(e,"C1"))return{ok:!1,msg:"第 6 天起（或先建成地窖【做旧炉台】）即可启炉回铸残货"};const s=vo(e);if(s.length<2)return{ok:!1,msg:"货架上至少需要 2 件粗劣/普通武器或护甲才能投炉重铸"};const[n,o]=[s[0],s[1]],i=U[n.id],r=U[o.id];delete e.inv[n.uid],delete e.inv[o.uid];const a=ye.filter(b=>b.q===3&&b.kind==="weapon"&&!b.blackMarket),u=Y(a,t),l=t(),d=++e.uidSeq;let h="火候正好，成色完好！",f={uid:d,id:u.id,dur:u.dur,fake:0,out:!1,origin:"event",boughtDay:e.day,recycledCount:0};return l<.15?(f.dur=u.dur+1,f.cond="fine",h="炭火猛得邪门，竟敲出了「顺手（+1 耐久）」极品货！"):l<.3&&(f.cond="flawed",f.kills=1,f.victims=["炉底怨铁"],h="虽略带焦黑微瑕，但融进了前任旧铁的煞气——天生自带 1 杀血气底子，更快觉醒凶器！"),e.inv[d]=f,e.seenW[u.id]=!0,e.scrapReforgedCount=(e.scrapReforgedCount??0)+1,M(e,{k:"mod",t:`地窖回炉：${i.name}+${r.name} → 【${u.name}】`,v:0,note:h,journalOnly:!0}),{ok:!0,newItem:f,newGoods:u,msg:`咣当！把【${i.name}】与【${r.name}】扔进炭炉，竟熔出精良【${u.name}】——${h}`}}const Ws=[{id:"crisis_frost",title:"寒潮封塔 · 护甲冰符断供",desc:"刺骨寒风灌满锁妖塔！今日货郎的【护甲与冰系】全线断供，上门猎人恐慌抢购（溢价 ×1.50，假货识破率减半）！",category:"armor_ice",categoryLabel:"护甲 / 冰系",priceMul:1.5,isManMade:!1},{id:"crisis_miasma",title:"毒瘴漫街 · 药水卷轴抢疯",desc:"塔底泛起紫绿毒瘴！今日货郎的【消耗品】全线断供，冒险者发疯抢购药水与卷轴（溢价 ×1.55，假货识破率减半）！",category:"consumable",categoryLabel:"药水 / 消耗品",priceMul:1.55,isManMade:!1},{id:"crisis_gargoyle",title:"石像鬼暴走 · 钝器一锤难求",desc:"整群石像鬼堵死了塔廊！今日货郎的【钝器重锤】全线断供，猎人们捧着钱袋急求破甲重锤（溢价 ×1.48，假货识破率减半）！",category:"blunt",categoryLabel:"钝器 / 重锤",priceMul:1.48,isManMade:!1}];function Ts(e,t){return t==="armor_ice"?e.kind==="armor"||e.el==="冰"||e.eff==="ice_ward":t==="consumable"?e.kind==="item":t==="blunt"?e.kind==="weapon"&&e.cls.includes("钝"):t==="weapon"?e.kind==="weapon":t==="armor"?e.kind==="armor":!1}function xn(e){const t=[{category:"weapon",label:"武器",count:0,value:0},{category:"armor",label:"护甲",count:0,value:0},{category:"consumable",label:"消耗品",count:0,value:0}];for(const n of fe(e)){const o=U[n.id];if(!o)continue;const i=o.kind==="weapon"?t[0]:o.kind==="armor"?t[1]:t[2];i.count+=1,i.value+=o.cost}t.sort((n,o)=>o.count!==n.count?o.count-n.count:o.value-n.value);const s=t[0];return{category:s.category,label:s.label,count:s.count}}function ir(e,t=Math.random){var s;if(!((s=e.underworld)!=null&&s.unlocked)){e.crisis=null,e.pendingCrisis=null;return}if(e.rumorBacklashDay&&e.day===e.rumorBacklashDay&&(e.rumorBacklashDay=void 0,z(e,-2,"前日塔下妖潮谣言穿帮，街坊嘀咕是你家小鬼干的"),M(e,{k:"rep",t:"暗巷谣言穿帮 · 街坊议论纷纷",v:0,r:-2,note:"风评 −2，不过前天赚进腰包的国难财早已落袋！",journalOnly:!0})),e.pendingCrisis?(e.crisis={...e.pendingCrisis},e.pendingCrisis=null):e.crisis=null,!e.crisis&&e.day>=6&&e.day<27){const n=e.day%5===1?.85:.24;if(t()<n){const o=Y(Ws,t);if(e.pendingCrisis={...o,previewed:!1},je(e)&&e.gollum.toothTask==="scout"){e.pendingCrisis.previewed=!0;const i=`🌪 金牙提前打听到风声：明日恐有【${o.title}】，今晚不妨多囤点【${o.categoryLabel}】准备发国难财！`;e.gollum.scoutNote=e.gollum.scoutNote?`${e.gollum.scoutNote}
${i}`:i}}}}const it=60;function ar(e){var s,n;if(!((s=e.underworld)!=null&&s.unlocked))return{ok:!1,msg:"二周目解锁塔底老三「鬼舌」后，方可联手搅局发国难财"};if(!je(e))return{ok:!1,msg:"解锁咕噜窝后方可使用"};if((e.rumorCooldownUntil??0)>e.day)return{ok:!1,msg:`塔底怪物刚被吵醒过，还需等 ${(e.rumorCooldownUntil??0)-e.day} 天再闹`};if((n=e.pendingCrisis)!=null&&n.isManMade)return{ok:!1,msg:"今晚双崽已经出发去塔门口敲盆造谣了，明早坐等发财！"};const t=xn(e);return t.count<=0?{ok:!1,msg:"货架空空如也！先囤点货再让双崽联手造势吧"}:e.cash<it?{ok:!1,msg:`手头还差 ${Math.ceil(it-e.cash)}G 买臭鱼烂虾道具`}:(e.cash-=it,e.rumorCooldownUntil=e.day+5,e.rumorBacklashDay=e.day+3,e.pendingCrisis={id:`rumor_${e.day}_${t.category}`,title:`暗巷惊怪谣言 · 【${t.label}】恐慌抢购`,desc:`昨晚灰爪往塔门口倒臭鱼敲铁盆把怪吵疯，金牙天亮就在酒馆吹成妖潮爆发！今日全城猎人集体上当疯抢【${t.label}】（溢价 ×1.40，假货识破率减半）！`,category:t.category,categoryLabel:t.label,priceMul:1.4,isManMade:!0,previewed:!0},M(e,{k:"gollum",t:`双崽暗巷搅局 · 炒作【${t.label}】恐慌`,v:-it,note:"明日该品类溢价 ×1.40（2 天后谣言穿帮风评 −2）"}),{ok:!0,msg:`成交！今晚灰爪去塔底敲盆惊怪、金牙去酒馆煽风点火——明早全城猎人将恐慌抢购你架上囤得最多的【${t.label}】（×1.40）！`})}const Xe=[{id:"hw_sword_1",cls:"剑士",title:"架招震麻虎口",short:"格挡重击必松手",gossip:"“剑士最爱摆架子格挡，只要照着剑脊猛拍两下，他虎口震麻连剑都攥不住！”",battleNote:"怪物照着鬼舌递来的小纸条专拍剑脊，剑士虎口震麻防线大开！"},{id:"hw_sword_2",cls:"剑士",title:"贪刀露下盘",short:"猛劈时脚踝全空",gossip:"“这帮挥剑的莽夫劈爽了就忘了收脚，往小腿肚子挠一下准保跪！”",battleNote:"怪物听鬼舌支招贴地扫腿，剑士贪刀收不住脚当场跪了！"},{id:"hw_guard_1",cls:"守卫",title:"重盾转身死角",short:"破除「盾击苦战」保底",gossip:"“铁桶大汉举着门板大的盾，左后脚跟永远转不过来，绕后一口就破防！”",battleNote:"怪物按鬼舌画的红圈绕到盾牌死角，直接破了守卫的「盾击苦战」！"},{id:"hw_guard_2",cls:"守卫",title:"闷罐喘不上气",short:"护甲防御折损 −30%",gossip:"“他们穿得跟焖锅似的，专往头盔缝里吐口烟，铁甲再厚也得呛晕！”",battleNote:"怪物往守卫头盔缝里猛灌黑烟，厚重护甲瞬间成了闷罐（实防 −30%）！"},{id:"hw_mage_1",cls:"法师",title:"念咒闭眼两秒",short:"废掉「奥术过载」爆发",gossip:"“法师憋大招时非得闭着眼装深沉，趁那两秒扔块石子砸脑门，法术当场哑火！”",battleNote:"怪物照着黑店攻略趁法师闭眼念咒砸去一砖，直接打断「奥术过载」！"},{id:"hw_mage_2",cls:"法师",title:"蓝袍一撕就慌",short:"近身贴脸杀伤 +40%",gossip:"“看着唬人，其实袍子底下连块皮垫都没塞，贴到脸前他只会拿法杖乱捅！”",battleNote:"怪物听鬼舌的话直接贴脸扑上，法师手忙脚乱毫无招架之力！"},{id:"hw_thief_1",cls:"盗贼",title:"反潜撒石灰粉",short:"破除「潜行绕过」与逃跑",gossip:"“泥鳅最爱钻墙角阴影，往地板撒把白灰加荧光苔藓，脚印亮得跟灯笼似的！”",battleNote:"怪物按鬼舌教的撒了一地塔底荧光灰，盗贼潜行现形、退路彻底封死！"},{id:"hw_thief_2",cls:"盗贼",title:"贴左墙绊索癖",short:"锁死脚底抹油必掉装",gossip:"“这群贼跑路十个有九个贴左手边墙根溜，拉根鱼线一绊一个准！”",battleNote:"盗贼刚想脚底抹油贴左墙开溜，一头栽进怪物拉好的绊索里！"},{id:"hw_ranger_1",cls:"游侠",title:"贴身割断弓弦",short:"废掉「远射风筝」减伤",gossip:"“游侠就指望拉开距离放风筝，闷头贴上去扯断弓弦，他立马傻眼！”",battleNote:"怪物记着鬼舌的忠告闷头贴脸扯断弓弦，游侠「远射风筝」当场作废！"},{id:"hw_ranger_2",cls:"游侠",title:"堵死退路拐角",short:"杀伤 +35% 逼入绝境",gossip:"“游侠进门先瞄逃生口，派两只小怪堵住门框，他手抖得连箭都搭不上！”",battleNote:"怪物提前把石门拐角堵得严严实实，游侠退无可退惨遭围殴！"}];Object.fromEntries(Xe.map(e=>[e.id,e]));function ko(){return{unlocked:!1,comicPending:!1,comicSeen:!1,humanCodex:{},orders:[],floorWeakSold:{},floorRigged:{},floorBoosted:{},sacrificeQuest:null,totalDeals:0}}function Dt(e){return e.underworld||(e.underworld=ko()),e.underworld}function Yt(e){const t=e.underworld;return t?Object.values(t.humanCodex).filter(Boolean).length:0}function rr(e,t){const s=Dt(e),n=!!(t!=null&&t.thirdGollumUnlocked),o=e.season>=2||((t==null?void 0:t.totalSeasons)??0)>=1;return s.unlocked||!n&&!o||e.day<6?!1:(s.unlocked=!0,s.comicSeen||(s.comicPending=!0),t&&(t.thirdGollumUnlocked=!0),Yt(e)===0&&(s.humanCodex.hw_sword_1=!0,s.humanCodex.hw_guard_1=!0),M(e,{k:"gollum",t:"地窖暗洞揭秘！第三只小咕噜【鬼舌】开启人鬼双边暗市",v:0,journalOnly:!0}),!0)}function lr(e,t){const s=e.underworld;if(!s||!s.unlocked)return null;const n=Xe.filter(i=>i.cls===t&&!s.humanCodex[i.id]);if(!n.length)return null;const o=n[0];return s.humanCodex[o.id]=!0,M(e,{k:"gollum",t:`鬼舌蹲点记下【${t}死穴·${o.title}】`,v:0,journalOnly:!0}),o}function yo(e,t=Math.random){const s=Dt(e);if(s.orders=[],s.floorWeakSold={},s.floorRigged={},s.floorBoosted={},s.sacrificeQuest=null,!s.unlocked||e.day===28)return;const n=Te(e.day),o=fe(e),i=bs(e),r=e.roster.some(c=>!c.dead&&c.streak>=2),a=[];for(let c=Math.min(n,8);c>=2;c--){const p=pe[c-1],m=o.find(k=>{const g=U[k.id];return g?g.kind==="weapon"?g.cls.some(v=>v!=="甲"&&!!p.weak[v])||g.el!=="无"&&!!p.weak[g.el]:c===3&&g.eff==="ice_ward":!1});if(m){const k=U[m.id],g=Math.max(45,Math.round(k.cost*1.8));a.push({id:`mo_counter_${e.day}_${c}`,kind:"buy_counter",floor:c,monsterName:p.name,title:`${c}F【${p.name}】高价买断【${k.name}】`,quote:`鬼舌学着${p.name}哆嗦的腔调：“老板快行行好！把架上那件【${k.name}】卖给我砸烂吧，我出 ${g}G 暗金，省得明天有人拿它敲我脑壳！”`,sub:`立刻卖掉【${k.name}】赚 +${g}G · 今日 ${c}F 怪物士气大涨（T/K +15%）`,targetUid:m.uid,targetGoodsName:k.name,goldDelta:g,resolved:!1});break}}const u=Xe.filter(c=>s.humanCodex[c.id]);if(u.length>0){const c=Y(u,t),p=he(Math.min(n,2+Math.floor(t()*Math.max(1,n-1))),2,n),m=pe[p-1],k=115+p*18;a.push({id:`mo_weak_${e.day}_${p}`,kind:"buy_weakness",floor:p,monsterName:m.name,title:`${p}F【${m.name}】求购《${c.cls}死穴》`,quote:`鬼舌贼笑着压低声音：“${m.name}昨晚被${c.cls}气得直拍地板，托我出 ${k}G 买条《${c.title}》小抄——今天谁敢带${c.cls}上 ${p} 楼，包他回不来！”`,sub:`立赚 +${k}G · 今日 ${p}F 专克【${c.cls}】（${c.short}）`,weaknessId:c.id,targetCls:c.cls,goldDelta:k,resolved:!1})}if(i||r){const c=he(Math.min(n,2+Math.floor(t()*Math.max(1,n-1))),2,n),p=pe[c-1],m=85+c*20;a.push({id:`mo_throw_${e.day}_${c}`,kind:"throw_match",floor:c,monsterName:p.name,title:i?`买通 ${c}F【${p.name}】配合打假赛`:`买通 ${c}F【${p.name}】对老客手下留情`,quote:i?`鬼舌拍胸脯打包票：“我跟 ${c} 楼那位混熟了！老板您掏 ${m}G 买两筐烤肉，今天咱家客一进门它就假装崴脚放水——您再去后门暗窗押他活着走出高塔，稳稳通吃！”`:`鬼舌压低嗓门：“您店里那位连胜老客快冲深层啦！掏 ${m}G 给 ${c} 楼${p.name}买两筐烤肉，见着咱家老客它直接装晕放行，保他连胜冲冠！”`,sub:i?`花费 −${m}G · 今日 ${c}F 配合打假赛（T/K −35%，可配后门赌坊押生还/保冠军）`:`花费 −${m}G · 今日 ${c}F 怪物装晕放水（T/K −35%，专保连胜老客与风评）`,goldDelta:-m,resolved:!1})}{const c=he(Math.min(n,2+Math.floor(t()*Math.max(1,n-1))),2,n),p=pe[c-1],m=!Js(e)&&t()<.45,k=t(),g=k<.45?"epic":k<.85?"intel":"clue",v=g==="epic"?"顺手高阶装备 1 件":g==="intel"?"高层怪物情报 2 条":"商会绝密残页 + 90G";a.push({id:`mo_sac_${e.day}_${c}`,kind:"bounty_sacrifice",floor:c,monsterName:p.name,title:`${c}F【${p.name}】以宝换命黑单`,quote:`鬼舌舔了舔嘴唇：“${p.name}蹲在 ${c} 楼闷得发慌，说只要今天老板送 1 个${m?"拿着假货的倒霉蛋":"倒霉大侠"}死在它手底下解闷，它就把窝里藏的【${v}】托我捎上来！”`,sub:`0 成本接单 · 今日有客死在 ${c}F 即刻领奖【${v}】`,goldDelta:0,needFake:m,rewardKind:g,rewardLabel:v,resolved:!1})}if(e.rep<94){const c=75+Math.min(40,Math.floor(e.day/5)*10);a.push({id:`mo_launder_${e.day}`,kind:"rumor_launder",floor:1,monsterName:"哥布林群",title:"雇 1F【哥布林群】门口演戏吹捧神兵",quote:`鬼舌捂着嘴乐得直抖：“老板您给 ${c}G 买几串烤蜥蜴，我叫五只哥布林一早跑咱店对面大喊‘这家黑店的剑太凶啦快逃命呀’，街坊听完包准夸咱铺子货真价实！”`,sub:`花费 −${c}G · 立刻提升店铺风评 +4（哪怕走黑道也能花钱买名声！）`,goldDelta:-c,repDelta:4,resolved:!1})}const l=[];for(let c=2;c<=n;c++)(e.codex[c]??[!1,!1,!1]).some(m=>!m)&&l.push(c);if(l.length>0){const c=Y(l,t),p=pe[c-1],m=c>1?c-1:1,k=pe[m-1],g=60+c*10;a.push({id:`mo_gossip_${e.day}_${c}`,kind:"monster_gossip",floor:m,monsterName:k.name,snitchFloor:c,title:`${m}F【${k.name}】偷卖楼上老兄底细`,quote:`鬼舌眉飞色舞：“笑死啦老板！${m} 楼的${k.name}嫌楼上【${p.name}】整夜打呼噜震掉灰，只要 ${g}G 宵夜钱，它愿意把楼上老兄的 1 条绝密情报全抖出来！”`,sub:`花费 −${g}G · 立刻解锁第 ${c} 层【${p.name}】1 条新情报（比情报商便宜一大截！）`,goldDelta:-g,resolved:!1})}const d=o.find(c=>{const p=U[c.id];return p&&p.kind!=="item"&&(p.q<=2||c.dur===1)});if(d){const c=U[d.id],p=he(Math.min(n,2+Math.floor(t()*Math.max(1,n-1))),2,n),m=pe[p-1];a.push({id:`mo_barter_${e.day}_${d.uid}`,kind:"monster_barter",floor:p,monsterName:m.name,targetUid:d.uid,targetGoodsName:c.name,title:`${p}F【${m.name}】拿窝藏私货换你破烂`,quote:`鬼舌拎着一串叮当响的药瓶钻出洞：“${p} 楼的${m.name}拿窝里捡来的【2 件随机保命耗材 + 45G】，想换你架上那件【${c.name}】回去磨牙垫窝，换不换？”`,sub:`交出【${c.name}】→ 立刻到手 +45G 与 2 件随机消耗品（血赚清破烂！）`,goldDelta:45,resolved:!1})}const h=[],f=a.filter(c=>c.goldDelta>0||c.kind==="bounty_sacrifice"),b=a.filter(c=>c.goldDelta<=0&&c.kind!=="bounty_sacrifice");for(f.length&&h.push(Y(f,t)),b.length&&h.push(Y(b,t));h.length<2&&a.length>h.length;){const c=a.filter(p=>!h.some(m=>m.id===p.id));if(!c.length)break;h.push(Y(c,t))}s.orders=h}function dr(e,t,s=Math.random){const n=Dt(e),o=n.orders.find(r=>r.id===t);if(!o||o.resolved)return{ok:!1,msg:"该怪物密单已处理"};const i=r=>{const a=Di(e);return{ok:!0,msg:a?`${r}
${a}`:r}};if(o.kind==="buy_counter"){const r=o.targetUid,a=r!==void 0?e.inv[r]:void 0;return!a||a.out?(o.resolved=!0,o.resultText="那件克制家伙刚被前厅卖走了，鬼舌只好摊手回去赔笑。",{ok:!1,msg:o.resultText}):(delete e.inv[r],e.cash+=o.goldDelta,n.floorBoosted[o.floor]=!0,n.totalDeals++,o.resolved=!0,o.resultText=`鬼舌连夜把【${o.targetGoodsName}】扛进 ${o.floor}F 砸成废铁，带回 +${o.goldDelta}G 暗金！${o.monsterName}今天士气爆棚！`,M(e,{k:"gollum",t:`鬼舌暗市 · 卖断【${o.targetGoodsName}】给 ${o.floor}F ${o.monsterName}`,v:o.goldDelta}),i(o.resultText))}if(o.kind==="buy_weakness")return e.cash+=o.goldDelta,n.floorWeakSold[o.floor]||(n.floorWeakSold[o.floor]=[]),o.targetCls&&!n.floorWeakSold[o.floor].includes(o.targetCls)&&n.floorWeakSold[o.floor].push(o.targetCls),n.totalDeals++,o.resolved=!0,o.resultText=`交易成交（+${o.goldDelta}G）！${o.floor}F【${o.monsterName}】把《${o.targetCls}死穴》背得滚瓜烂熟，今天专盯${o.targetCls}下狠手！`,M(e,{k:"gollum",t:`鬼舌暗市 · 兜售《${o.targetCls}死穴》给 ${o.floor}F ${o.monsterName}`,v:o.goldDelta}),i(o.resultText);if(o.kind==="throw_match"){const r=Math.abs(o.goldDelta);return e.cash<r?{ok:!1,msg:`金币不足 ${r}G`}:(e.cash-=r,n.floorRigged[o.floor]=!0,n.totalDeals++,o.resolved=!0,o.resultText=`烤肉送到！${o.floor}F【${o.monsterName}】拍着肚子保证：今天咱店里的客人一进门它就假装崴脚放水（T/K −35%）！`,M(e,{k:"gollum",t:`鬼舌暗市 · 买通 ${o.floor}F ${o.monsterName} 放水演戏`,v:-r}),i(o.resultText))}if(o.kind==="rumor_launder"){const r=Math.abs(o.goldDelta);if(e.cash<r)return{ok:!1,msg:`金币不足 ${r}G`};e.cash-=r;const a=o.repDelta??4;return z(e,a,"雇哥布林群在门前演戏吹捧神兵"),n.totalDeals++,o.resolved=!0,o.resultText=`五只哥布林演技炸裂！沿街哭喊你家兵器太凶，围观猎人啧啧称奇——风评立刻 +${a}！`,M(e,{k:"gollum",t:"鬼舌暗市 · 雇哥布林门前演戏洗白招牌",v:-r}),i(o.resultText)}if(o.kind==="monster_gossip"){const r=Math.abs(o.goldDelta);if(e.cash<r)return{ok:!1,msg:`金币不足 ${r}G`};e.cash-=r;const a=o.snitchFloor??Math.min(Te(e.day),o.floor+1);e.codex[a]||(e.codex[a]=[!1,!1,!1]);const u=e.codex[a].findIndex(d=>!d);let l="";if(u>=0){e.codex[a][u]=!0;const d=pe[a-1];l=`解锁第 ${a} 层【${d.name}】的「${d.intel[u].tag}」情报！`}else e.cash+=r+35,l="那层情报你早已集齐，鬼舌顺手把宵夜钱和 +35G 八卦费退回来了！";return n.totalDeals++,o.resolved=!0,o.resultText=`小报告到手！${l}`,M(e,{k:"gollum",t:`鬼舌暗市 · 买通怪物打小报告得 ${a}F 情报`,v:-r}),i(o.resultText)}if(o.kind==="monster_barter"){const r=o.targetUid,a=r!==void 0?e.inv[r]:void 0;if(!a||a.out)return o.resolved=!0,o.resultText="那件旧货刚被前厅卖掉了，鬼舌只好把药瓶拎回暗洞。",{ok:!1,msg:o.resultText};delete e.inv[r],e.cash+=o.goldDelta;const u=ye.filter(d=>d.kind==="item"),l=[];for(let d=0;d<2;d++){const h=Y(u,s),f=++e.uidSeq;e.inv[f]={uid:f,id:h.id,dur:1,fake:0,out:!1,origin:"event",boughtDay:e.day},e.seenW[h.id]=!0,l.push(h.name)}return n.totalDeals++,o.resolved=!0,o.resultText=`血赚置换！用【${o.targetGoodsName}】换回 +${o.goldDelta}G 与【${l.join("、")}】！`,M(e,{k:"gollum",t:`鬼舌暗市 · 破烂换怪物窝藏（得${l.join("/")}）`,v:o.goldDelta}),i(o.resultText)}return n.sacrificeQuest={floor:o.floor,monsterName:o.monsterName,needFake:!!o.needFake,rewardKind:o.rewardKind??"epic",rewardLabel:o.rewardLabel??"顺手高阶装备 1 件",done:!1},n.totalDeals++,o.resolved=!0,o.resultText=`已接下以宝换命黑单：今日送 1 位${o.needFake?"带假货的":""}倒霉蛋死在 ${o.floor}F，鬼舌立刻捎回【${o.rewardLabel}】！`,M(e,{k:"gollum",t:`鬼舌暗市 · 接下 ${o.floor}F ${o.monsterName} 换宝黑单`,v:0,journalOnly:!0}),i(o.resultText)}function cr(e,t,s,n,o=Math.random){var u,l;const i=(u=e.underworld)==null?void 0:u.sacrificeQuest;if(!i||i.done||t!==i.floor||i.needFake&&!s)return null;if(i.done=!0,i.rewardKind==="epic"){const d=ye.filter(b=>b.kind!=="item"&&b.q>=3&&b.q<=4&&!b.blackMarket),h=Y(d,o),f=++e.uidSeq;return e.inv[f]={uid:f,id:h.id,dur:h.dur+1,fake:0,out:!1,origin:"event",boughtDay:e.day,cond:"fine"},e.seenW[h.id]=!0,M(e,{k:"gollum",t:`鬼舌捎回 ${i.floor}F 怪物谢礼【${h.name}】(+1耐)`,v:0,journalOnly:!0}),`鬼舌乐滋滋从暗洞递出 ${i.monsterName} 的私藏谢礼：顺手【${h.name}】（耐久 +1）已摆上货架！`}if(i.rewardKind==="intel"){const d=Te(e.day);let h=0;for(let b=d;b>=1&&h<2;b--){e.codex[b]||(e.codex[b]=[!1,!1,!1]);for(let c=0;c<3&&h<2;c++)e.codex[b][c]||(e.codex[b][c]=!0,h++)}const f=h<2?(2-h)*75:0;return f>0&&(e.cash+=f),M(e,{k:"gollum",t:`鬼舌换回 ${h} 条高层怪物情报${f?` + ${f}G`:""}`,v:f}),`鬼舌把 ${i.monsterName} 窝里的旧笔记全顺回来了：白赚 ${h} 条高层情报${f?` + ${f}G`:""}！`}e.cash+=90;const r=((l=ct.find(d=>!e.cluesThisRun.includes(d.id)&&!(n!=null&&n.secretClues[d.id])))==null?void 0:l.id)??"clue_veteran",a=Qe(e,n,r);return M(e,{k:"gollum",t:`鬼舌换回怪物私藏黑金${a?`与【${a}】`:""}`,v:90}),`鬼舌从 ${i.monsterName} 牙齿缝里抠出 +90G 黑金${a?`，还夹着绝密【${a}】`:""}！`}function wn(e,t=Math.random){var a;if(e.day===28||e.day===30||e.activeStoryBeat&&!e.activeStoryBeat.resolved)return null;const s=e.season>=2||!!((a=e.underworld)!=null&&a.unlocked);if(!s&&(e.day<14||e.cash<1800)||s&&e.day<7)return null;const n=e.lastPressureDay??-99;if(e.day-n<6||t()>(s?.55:.42))return null;e.lastPressureDay=e.day;const i=Y(["royal_levy","tax_audit","syndicate_cut"],t);if(i==="royal_levy"){const u=Math.max(180,Math.round(110+e.cash*.14));return{kind:i,title:"皇室战时军饷征缴令",speaker:"王城军需传令官",quote:`传令官一脚踹开店门，亮出烫金蜡印：“前线粮草告急！陛下下旨，锁妖塔下所有大户按家底摊派军饷——你这铺子今日应缴 ${u}G，少一个铜板就封柜！”`,cashAsk:u,resolved:!1}}if(i==="tax_audit"){const u=Math.max(150,Math.round(90+e.cash*.12));return{kind:i,title:"官府税务暗查 · 倒查三年账",speaker:"冷脸税吏师爷",quote:`税吏翻了翻你前厅的薄账本，冷笑一声：“掌柜，账面看着清汤寡水，后屋炉火倒烧得挺旺啊？补交营业苛税 ${u}G，咱们就当没看见后屋那几间房！”`,cashAsk:u,resolved:!1}}const r=Math.max(190,Math.round(120+e.cash*.16));return{kind:"syndicate_cut",title:"黑商会“塔下抽水”登门勒索",speaker:"独眼黑商会头目",quote:`黑衣壮汉把一把生锈短刀拍在天平上：“别装傻，你半夜在塔底干的那些买卖我们全看在眼里！按规矩交 ${r}G 抽水费，不然明天整条黑巷都没人敢进你的门！”`,cashAsk:r,resolved:!1}}function ur(e,t){var i,r;const n=!!((i=e.salon)!=null&&i.unlocked&&(e.salon.blackmail??0)>0)?{key:"vera_blackmail",label:`🏮 亮出薇拉给的枕边黑料 · 当场反杀！（余 ${e.salon.blackmail} 份）`,sub:t.kind==="royal_levy"?"0 花费免缴军饷 + 反敲诈特使 +180G 封口费！":t.kind==="tax_audit"?"0 花费免查税 + 获 3 天免检通行章（打假员不查店）+ 风评 +2！":"0 花费免保护费 + 反收黑商会 +220G 赔礼 + 风评 +3！",tone:"dark"}:null;if(t.kind==="royal_levy"){const a=fe(e).filter(l=>{var d;return((d=U[l.id])==null?void 0:d.kind)!=="item"}),u=[{key:"pay",label:`咬牙如数缴饷（−${t.cashAsk}G）`,sub:"破财消灾 · 风评 +2（落个爱国商户好名声）",tone:"main",disabled:e.cash<t.cashAsk},{key:"fake_tribute",label:"拿架上破烂刷金漆充军械！",sub:`60% 蒙混省下全部 ${t.cashAsk}G · 40% 穿帮罚双倍 & 风评 −5`,tone:"stamp",disabled:a.length<1},{key:"stall",label:"哭穷硬拖不给",sub:"保住钱袋 · 军需官门口贴黑榜（风评 −6）",tone:"ghost"}];return n&&u.unshift(n),u}if(t.kind==="tax_audit"){const a=Math.round(t.cashAsk*.5),u=[{key:"pay",label:`老实补齐苛税（−${t.cashAsk}G）`,sub:"账清无事 · 风评 +1",tone:"main",disabled:e.cash<t.cashAsk},{key:"bribe_half",label:`桌底下塞半价打点师爷（−${a}G）`,sub:"省一半钱 · 风评 −2",tone:"stamp",disabled:e.cash<a},{key:"stall",label:"耍赖拒缴",sub:"省钱 · 被记黑档风评 −5",tone:"ghost"}];return e.rep>=75&&u.unshift({key:"white_plaque",label:`【百年良心招牌免半税】仅缴 −${a}G`,sub:"风评 ≥75 专属特权 · 零副作用体面过关！",tone:"dark",disabled:e.cash<a}),n&&u.unshift(n),u}const o=[{key:"pay",label:`花钱买平安（−${t.cashAsk}G）`,sub:"黑商会收钱走人，相安无事",tone:"main",disabled:e.cash<t.cashAsk},{key:"stall",label:"拍桌硬刚绝不交保护费！",sub:"省下黑钱 · 风评 −4 且今日客流受惊",tone:"ghost"}];return(r=e.underworld)!=null&&r.unlocked&&o.unshift({key:"ghost_trap",label:"【鬼舌暗算】花 60G 骗黑商会线人进塔灭口！",sub:"70% 一毛不拔还倒摸 +140G 死人钱包 · 30% 漏风掉 −5 风评",tone:"dark",disabled:e.cash<60}),n&&o.unshift(n),o}function hr(e,t,s=Math.random){var o;const n=e.pressureEvent;if(!n||n.resolved)return{ok:!1,msg:"该事件已处理"};if(t==="vera_blackmail")return Ei(e);if(n.kind==="royal_levy")if(t==="pay"){if(e.cash<n.cashAsk)return{ok:!1,msg:`金币不足 ${n.cashAsk}G`};e.cash-=n.cashAsk,z(e,2,"如数缴纳皇室战时军饷"),M(e,{k:"event",t:"缴纳皇室战时军饷",v:-n.cashAsk}),n.resultText=`忍痛缴了 ${n.cashAsk}G 军饷，传令官给你门框贴了张「急公好义」金条（风评 +2）。`}else if(t==="fake_tribute"){const i=fe(e).filter(u=>{var l;return((l=U[u.id])==null?void 0:l.kind)!=="item"});if(!i.length)return{ok:!1,msg:"架上没有装备可拿去刷漆充数"};i.sort((u,l)=>{var d,h;return(((d=U[u.id])==null?void 0:d.cost)??0)-(((h=U[l.id])==null?void 0:h.cost)??0)});const r=i[0],a=((o=U[r.id])==null?void 0:o.name)??"破烂装备";if(delete e.inv[r.uid],s()<.6)M(e,{k:"fake",t:`刷漆【${a}】糊弄皇室军需官省下巨款`,v:0,journalOnly:!0}),n.resultText=`大获全胜！军需官连箱子都没开就夸你仗义，1 件【${a}】直接省下 ${n.cashAsk}G！`;else{const u=Math.min(e.cash,Math.round(n.cashAsk*1.4));e.cash-=u,z(e,-5,"以次充好欺瞒皇室军需官穿帮"),M(e,{k:"event",t:"糊弄军需官穿帮遭重罚",v:-u}),n.resultText=`糟了！漆还没干就沾了军需官一手金粉，当场重罚 −${u}G 且风评 −5！`}}else z(e,-6,"抗缴皇室战时军饷"),M(e,{k:"event",t:"哭穷硬拖皇室军饷",v:0,journalOnly:!0}),n.resultText="传令官冷笑着在门口贴了抗税黑榜（风评 −6），但好歹保住了钱箱。";else if(n.kind==="tax_audit"){const i=Math.round(n.cashAsk*.5);if(t==="pay"){if(e.cash<n.cashAsk)return{ok:!1,msg:`金币不足 ${n.cashAsk}G`};e.cash-=n.cashAsk,z(e,1,"老实补齐官府营业苛税"),M(e,{k:"event",t:"补交官府倒查苛税",v:-n.cashAsk}),n.resultText=`含泪补缴 ${n.cashAsk}G 苛税，税吏满意合上账本走人（风评 +1）。`}else if(t==="white_plaque"){if(e.cash<i)return{ok:!1,msg:`金币不足 ${i}G`};e.cash-=i,M(e,{k:"event",t:"凭百年良心招牌减半缴税",v:-i}),n.resultText=`街坊都替你说好话！税吏看在老字号面子上只收了一半（−${i}G）！`}else if(t==="bribe_half"){if(e.cash<i)return{ok:!1,msg:`金币不足 ${i}G`};e.cash-=i,z(e,-2,"暗中打点官府税吏平账"),M(e,{k:"event",t:"暗中打点税吏半价平账",v:-i}),n.resultText=`桌底塞了 ${i}G 茶叶费，师爷笑眯眯改了税单（省了一半 · 风评 −2）。`}else z(e,-5,"拒缴官府营业苛税"),M(e,{k:"event",t:"拒缴官府苛税被记黑档",v:0,journalOnly:!0}),n.resultText="税吏甩袖离去前给你记了一笔黑档（风评 −5）。"}else if(t==="pay"){if(e.cash<n.cashAsk)return{ok:!1,msg:`金币不足 ${n.cashAsk}G`};e.cash-=n.cashAsk,M(e,{k:"event",t:"缴纳黑商会塔下抽水费",v:-n.cashAsk}),n.resultText=`掏了 ${n.cashAsk}G 封口费，黑商会头目收起短刀满意离去。`}else if(t==="ghost_trap"){if(e.cash<60)return{ok:!1,msg:"金币不足 60G"};e.cash-=60,s()<.7?(e.cash+=140,M(e,{k:"gollum",t:"鬼舌做局骗黑商会线人进塔失足，反摸黑金",v:80}),n.resultText="绝了！鬼舌假传宝藏消息把黑商会线人引去 2 楼喂了石像鬼，一毛保护费没交还倒摸回 +140G（净赚 +80G）！"):(z(e,-5,"暗算黑商会走漏风声"),M(e,{k:"event",t:"鬼舌做局失手遭黑商会散谣",v:-60}),n.resultText="线人机灵逃脱了！白花了 60G 润口费，黑商会满街造你谣（风评 −5）！")}else z(e,-4,"与黑商会当街撕破脸"),M(e,{k:"event",t:"硬刚黑商会拒交保护费",v:0,journalOnly:!0}),n.resultText="你抄起算盘把他们轰了出去，保住钱袋但街面闹得鸡飞狗跳（风评 −4）。";return n.resolved=!0,{ok:!0,msg:n.resultText??"已处理"}}function Oo(e,t){t.totalSeasons=Math.max(1,t.totalSeasons),t.seasonNum=Math.max(2,t.seasonNum),t.thirdGollumUnlocked=!0,t.unlockedStyles={classic:!0,fake_lord:!0,bookie:!0,blade_smith:!0},e.season=Math.max(2,e.season),e.skipTutor=!0;const s=Dt(e);return s.unlocked=!0,s.comicSeen=!1,s.comicPending=!0,s.humanCodex.hw_sword_1=!0,s.humanCodex.hw_guard_1=!0,s.humanCodex.hw_mage_1=!0,s.humanCodex.hw_thief_1=!0,yo(e),"GM 生效：已切换至第 2 周目（房租 1.25×）、解锁老三【鬼舌】并刷新今日怪物密单！"}function pr(e,t){for(let n=1;n<=10;n++)e.codex[n]=[!0,!0,!0];const s=Dt(e);s.unlocked=!0,t.thirdGollumUnlocked=!0;for(const n of Xe)s.humanCodex[n.id]=!0;for(const n of ct)e.cluesThisRun.includes(n.id)||e.cluesThisRun.push(n.id),t.secretClues[n.id]=!0;return"GM 生效：全 30 条怪物情报 + 全 10 条猎人死穴 + 全 4 块商会密约已解锁！"}const Sn={floor:0,name:"无特性假想怪",T:0,K:0,ic:"",weak:{},res:{},mech:"",mechDesc:"",drop:0,intel:[{tag:"弱点",short:"",detail:"",fakeText:""},{tag:"抗性",short:"",detail:"",fakeText:""},{tag:"机制",short:"",detail:"",fakeText:""}]};function Je(e,t){const s=[];for(const n of t.bought){const o=Se(e,n);o&&s.push({uid:n,g:o})}return s}function fr(e,t){if(!t)return 1;const s=De(e),o=1+Math.floor(s/3)*.03;return s>=20?o*1.25:o}function Ve(e,t,s){return Je(e,t).some(({g:n})=>n.kind==="item"&&n.eff===s)}function bt(e,t,s){return Je(e,t).some(({g:n})=>n.perk===s)}function mr(e,t){return Je(e,t).some(({g:s})=>s.el==="冰"||s.perk==="omni"||s.kind==="item"&&s.eff==="ice_ward")}function $o(e,t,s=Sn){var r;const n=He[t.cls];let o=n.def,i=!1;for(const{uid:a,g:u}of Je(e,t)){const l=qe[$e(e,a)].realMul*((r=e.inv[a])!=null&&r.reforged?.9:1);if(u.kind==="armor"){const d=u.perk==="mage_robe"&&t.cls==="法师"?1.4:n.fit.甲??1;o+=u.def*d*l}u.kind==="item"&&(u.eff==="def"||u.eff==="heal"||u.eff==="shield")&&(o+=u.effVal??0),u.perk==="cursed_greed"&&(i=!0)}return i&&s.floor>=3&&(o*=.6),s.floor===7&&s.mech==="petrify"&&!Ve(e,t,"calm")&&(o*=.72),o}function Vs(e,t,s=Sn,n=!1){const o=He[t.cls],i=ve[t.trait],r=bt(e,t,"lamp")||bt(e,t,"omni"),a=Ve(e,t,"calm")||bt(e,t,"mage_robe"),u=Ve(e,t,"ice_ward"),l=t.champ&&De(e)>=20&&s.floor===10,d=n&&o.mechName==="奥术过载";let h=Math.max(o.atk,o.magic*(d?2.2:1));for(const{uid:b,g:c}of Je(e,t)){if(c.kind!=="weapon")continue;const p=e.inv[b],m=qe[$e(e,b)].realMul*(p!=null&&p.reforged?.9:1),k=(p==null?void 0:p.bonusAtk)??0,g=c.perk==="dark_pierce"||c.perk==="omni"||c.perk==="cursed_axe";for(const v of c.cls){if(v==="甲")continue;const $=(v==="法"?o.magic:o.atk)+(c.atk+k)*(o.fit[v]??1)*m;let y=1;if((p==null?void 0:p.mod)==="rust_poison"&&s.floor>0&&(y*=s.floor===1?1.5:.55),s.weak[v]&&(y*=s.weak[v]),c.perk==="omni"){let x=1;for(const G of["火","冰","雷","光","暗"])s.weak[G]&&s.weak[G]>x&&(x=s.weak[G]);y*=x}else if(c.el!=="无"){if(s.weak[c.el])y*=s.weak[c.el];else if(s.res[c.el]&&!(s.floor===5&&r)){const x=s.res[c.el];y*=g?1-(1-x)*.5:x}}if(s.res[v]&&!(s.floor===5&&r)){let x=s.res[v];l&&(x=.78),y*=g?1-(1-x)*.5:x}s.floor===9&&s.mech==="silence"&&v==="法"&&!a&&(y*=.25),s.floor===5&&!r&&(y*=.5);const C=d&&v==="法"?2.2:1;h=Math.max(h,$*y*C)}}if(o.mechName==="盾击苦战"){let b=o.atk+$o(e,t,s)*.55;s.floor===10?b*=l?.65:.45:s.floor===5&&!r&&(b*=.65),h=Math.max(h,b)}let f=1;for(const{g:b}of Je(e,t))b.kind==="item"&&b.eff==="atk"&&(f*=1+(b.effVal??.22));return u&&s.weak.冰&&(f*=1.35),h*=f,h*i.atkMul}function as(e,t){const s=He[t.cls],n=ve[t.trait];let o=Math.max(s.atk,s.magic);for(const{uid:i,g:r}of Je(e,t)){if(r.kind!=="weapon")continue;const a=qe[$e(e,i)].bookMul,u=r.perk==="cursed_greed"?1.8:1;for(const l of r.cls){if(l==="甲")continue;const d=(l==="法"?s.magic:s.atk)+r.atk*(s.fit[l]??1)*a*u;o=Math.max(o,d)}}return s.mechName==="盾击苦战"&&(o=Math.max(o,s.atk+Ut(e,t)*.55)),o*n.atkMul}function Ut(e,t){const s=He[t.cls];let n=s.def;for(const{uid:o,g:i}of Je(e,t)){const r=qe[$e(e,o)].bookMul;if(i.kind==="armor"){const a=i.perk==="mage_robe"&&t.cls==="法师"?1.4:s.fit.甲??1;n+=i.def*a*r}i.kind==="item"&&(i.eff==="def"||i.eff==="heal"||i.eff==="shield")&&(n+=i.effVal??0)}return n}function Pt(e,t,s){const n=Te(e);let o=0,i=0;for(let r=1;r<=n;r++){const a=pe[r-1];if(t>=a.T)o=r;else break}for(let r=1;r<=n;r++){const a=pe[r-1];if(s>=a.K)i=r;else break}return{a:o,d:i,min:Math.min(o,i)}}function br(e,t){var Q,W,re,te,de,ie,ge;const s=He[t.cls],n=ve[t.trait],o=Te(e.day),i=!!(t.champ&&e.day>=Qs),r=(1+(t.grow||0))*fr(e,t.champ),a=n.killMul||1.5,u=Ve(e,t,"escape"),l=Ve(e,t,"shield"),d=Ve(e,t,"heal"),h=mr(e,t),f=Ve(e,t,"calm")||bt(e,t,"mage_robe"),b=bt(e,t,"lamp")||bt(e,t,"omni"),c=bt(e,t,"bow_range"),p=t.bought.some(J=>{var se;return((se=e.inv[J])==null?void 0:se.mod)==="bell"}),m=(Q=e.contracts)!=null&&Q.includes("blood_moon")?1.15:1;let k=0,g=l,v=!1,$=!1,y=!1,C=!1,x=!1,G=0;const L=[];for(let J=1;J<=o;J++){const se=pe[J-1],xe=Vs(e,t,se,!1)*r;let _e=Vs(e,t,se,!0)*r,P=$o(e,t,se)*r;const D=[],O=e.underworld,I=!!((re=(W=O==null?void 0:O.floorWeakSold)==null?void 0:W[J])!=null&&re.includes(t.cls)),N=!!((te=O==null?void 0:O.floorRigged)!=null&&te[J]),oe=!!((de=O==null?void 0:O.floorBoosted)!=null&&de[J]);let ne=s.mechName==="远射风筝"?.8:1;c&&J===1&&(ne*=.9);let ce=Math.round(se.T*m),ae=Math.round(se.K*m);if(N?(ce=Math.max(1,Math.round(ce*.65)),ae=Math.max(1,Math.round(ae*.65)),D.push(`🎭 收到鬼舌昨晚送的烤肉！${se.name}假装崴脚翻白眼放水（攻防 −35%）！`)):oe&&(ce=Math.round(ce*1.15),ae=Math.round(ae*1.15),D.push(`🔥 昨夜把克星兵器砸成废铁，${se.name}士气大涨（T/K +15%）！`)),I){const be=Xe.find(Le=>Le.cls===t.cls);be&&D.push(`📜 ${be.battleNote}`),t.cls==="守卫"?P=P*.7:t.cls==="法师"?(_e=xe,ae=Math.round(ae*1.35)):(t.cls==="游侠"&&(ne=1),ae=Math.round(ae*1.35))}J===3&&se.mech==="fear"&&(h?D.push("寒霜压制了双头犬的恐惧狂暴"):(ae=Math.round(ae*1.8),D.push("无冰系压制！双头犬狂暴恐惧（杀伤 ×1.8）"))),J===5&&(b?D.push("深潜灯照破迷雾，无视全抗性"):D.push("未持深潜灯，迷雾令攻击折半"),Ve(e,t,"ice_ward")||(ae=Math.round(ae*1.35))),J===7&&se.mech==="petrify"&&(f?D.push("静心药剂免疫了美杜莎石化凝视"):D.push("石化凝视生效，防御大幅下降")),J===9&&se.mech==="silence"&&(f?D.push("抵御了虚空祭司的法器沉默"):D.push("开场沉默！纯法器伤害骤降")),J===10&&(t.champ&&De(e)>=20&&D.push("《深渊攻略》生效：识破深渊之心抗性！"),Ve(e,t,"ice_ward")?D.push("冰霜符挡住了深渊恐惧压制"):ae=Math.round(ae*1.25));for(const{g:be}of Je(e,t))if(be.kind==="weapon"){if(be.cls.some(Le=>Le!=="甲"&&se.res[Le])){D.push(`${be.name}被${se.name}抗性克制，频频弹刀`);break}if(be.cls.some(Le=>Le!=="甲"&&se.weak[Le])||be.el!=="无"&&se.weak[be.el]){D.push(`${be.name}命中弱点，打出重创！`);break}}let ke,me="";_e>=ce*a?ke="kill":xe>=ce?P>=ae*ne?ke="pass":P>=ae*.6*ne?(ke="win",d?D.push("治疗药水稳住了伤势"):x=!0):g?(g=!1,v=!0,ke="win",D.push("护盾符碎裂，硬生生挡下致命一击！")):(ke="die",me=`虽能破防但身板太脆（实防 ${Math.round(P)} ＜ 保命需 ${Math.ceil(ae*.6*ne)}），扛不住反击丧命`):xe>=ce*.72&&P>=ae*.72*ne&&s.mechName==="盾击苦战"&&!I?(ke="grit",D.push("举盾苦战硬顶过去")):(ke="die",xe>=ce*.72&&s.mechName==="盾击苦战"&&!I?me=`虽欲举盾苦战但护甲太薄（实防 ${Math.round(P)} ＜ 硬顶需 ${Math.ceil(ae*.72*ne)}），盾碎身亡`:me=`攻势破不了敌（实攻 ${Math.round(xe)} ＜ 破防需 ${ce}），正面硬拼力竭倒下`);const ue=I||t.bought.some(be=>{var Le;return $e(e,be)>0||((Le=e.inv[be])==null?void 0:Le.mod)==="bell"})||!!((ie=t.intel)!=null&&ie.fake)||xe<ce*.45;if(ke==="die"&&s.mechName==="潜行脱身"&&k===0&&!I&&(ke="sneak",k=1,D.push("盗贼借阴影绕过险境")),ke==="die"&&u&&(ke="escape",C=!0,$=!0,D.push("撕开传送卷轴！带走全部装备瞬间逃生")),ke==="die"&&s.mechName==="潜行脱身"&&k>0&&(ue?D.push("退路被封死！这回泥鳅也没能溜掉，当场折在塔里！"):(ke="flee",y=!0,D.push("再遇强敌，脚底抹油丢下一半货逃回"))),ke==="die"&&me&&D.push(me),L.push({floor:J,monsterName:se.name,T:ce,K:ae,A:Math.round(xe*10)/10,Ab:Math.round(_e*10)/10,D:Math.round(P*10)/10,res:ke,notes:D}),ke==="die"||ke==="flee"||ke==="escape")break;G=J}const E=t.bought.some(J=>$e(e,J)===0),q=t.bought.some(J=>$e(e,J)>0),R=l||d||t.bought.some(J=>{const se=Se(e,J);return(se==null?void 0:se.kind)==="armor"&&$e(e,J)===0}),Z=Pt(e.day,as(e,t)*r,Ut(e,t)*r);let T=n.amb;t.trait==="贪婪"&&E&&!q&&R&&!((ge=t.intel)!=null&&ge.fake)&&(T=Math.max(0,T-1));let H;if(i)H=o;else if(t.intel&&!t.intel.fake)H=G;else if(t.intel&&t.intel.fake){const J=t.intel.vol?Kn:1;H=Math.max(G,Z.min)+n.amb+J+n.gull}else q?H=Math.max(G+1,Z.min+T):t.trait==="谨慎"&&Z.min>G||t.trait==="精明"&&Z.min>=G+2?H=Math.min(o,G+1):H=G+T;if(p&&!i&&H<o){H=Math.min(o,Math.max(H+1,G+1));const J=L[L.length-1];J&&J.notes.push("招怪响铃穗一路作响，把他硬引向更深一层！")}if(t.veraInvited&&(t.trait==="精明"||t.trait==="谨慎")&&!i&&H<o){H=Math.min(o,Math.max(H+1,G+1));const J=L[L.length-1];J&&J.notes.push("💋 为了今晚在绯红阁薇拉面前挣足面子，他咬牙多往深处冲了一层！")}H=Math.max(1,Math.min(o,H));const B=C||y||H<=G,F=B?0:Math.min(G+1,o),_=B&&!y&&!C?L.filter(J=>J.floor<=H):L,A=!!(i&&o>=10&&G>=10&&B&&!y&&!C);return{steps:_,reach:G,target:H,alive:B,fled:y,escaped:C,deadFloor:F,open:o,champFinal:i,champWin:A,champLose:!!(i&&!A),usedShield:v,usedEscape:$,hadWinWithoutHeal:x}}const gr=[{id:"trade",name:"黑心商道",desc:"从坑人回收到假货与盘口的发财手艺"},{id:"tower",name:"高塔与手艺",desc:"凶器养蛊、黑心魔改与百怪深探"},{id:"darkline",name:"多周目暗线",desc:"串联一/二/三周目的塔底鬼道与绯红沙龙"},{id:"humor",name:"黑色幽默整活",desc:"越离谱越上头的隐藏彩蛋与白金试炼"}],Ie=[{id:"ach_first_recycle",cat:"trade",icon:"♻",name:"第一桶死人财",desc:"成功将一件从阵亡客人身上回收的旧装备二次卖给新冤大头。",rewardLegacy:1},{id:"ach_heirloom_blade",cat:"trade",icon:"⚔",name:"一把铁剑传三代",desc:"单件兵器累计克死至少 3 任主人仍被回收在架。",rewardLegacy:1},{id:"ach_perfect_con",cat:"trade",icon:"🎭",name:"童叟无欺（才怪）",desc:"单季售出至少 10 件假货且当季从未被客人当场识破。",rewardLegacy:1},{id:"ach_big_bet",cat:"trade",icon:"🎲",name:"暗窗大庄家",desc:"在地下生死盘口中单注净赢或派彩达到 300G 以上。",rewardLegacy:1},{id:"ach_white_lotus",cat:"trade",icon:"🕊",name:"黑巷白莲花",desc:"一季内零造假、零假情报、风评达到 100 且安稳撑满第 30 天。",rewardLegacy:1},{id:"ach_notorious",cat:"trade",icon:"☠",name:"恶名昭彰",desc:"风评降至 15 以下走极端黑道路线，仍硬气缴清当期房租。",rewardLegacy:1},{id:"ach_blood_smith",cat:"tower",icon:"🩸",name:"养蛊铸剑师",desc:"亲手养出 1 件传世凶器并将其挂上柜台后方的镇店凶器展壁。",rewardLegacy:1},{id:"ach_blood_wall3",cat:"tower",icon:"🏛",name:"满壁血刃",desc:"单季同时在镇店凶器展壁上挂满至少 3 件传世凶器。",rewardLegacy:1},{id:"ach_all_mods",cat:"tower",icon:"🧪",name:"缺德手艺人",desc:"单季将封蜡、锈毒、招怪响铃、黏手咒胶 4 种魔改全部成功卖出过。",rewardLegacy:1},{id:"ach_thief_killer",cat:"tower",icon:"🗡",name:"泥鳅克星",desc:"成功在塔内坑死 1 位自带潜行脱身、极难身亡的「盗贼」。",rewardLegacy:1},{id:"ach_codex_full",cat:"tower",icon:"📖",name:"百怪百科",desc:"单季集齐全部 30 / 30 条高塔怪物情报。",rewardLegacy:1},{id:"ach_tycoon_build",cat:"tower",icon:"🔨",name:"大兴土木",desc:"单季建成至少 10 项后屋设施，把小当铺扩成塔下霸主。",rewardLegacy:1},{id:"ach_story_complete",cat:"darkline",icon:"📜",name:"塔下老熟人",desc:"完整走完任意 1 位塔下常驻 NPC（小罗兰/王铁匠/霍克）的全部 4 幕人物志。",rewardLegacy:1},{id:"ach_both_sides",cat:"darkline",icon:"👁",name:"人鬼两头通吃",desc:"跨季累计通过老三「鬼舌」完成 10 笔塔底怪物暗市密单。",rewardLegacy:1},{id:"ach_human_weak_all",cat:"darkline",icon:"💀",name:"猎人死穴大全",desc:"让鬼舌偷学齐全部 10 / 10 条人类职业死穴。",rewardLegacy:1},{id:"ach_vera_all_traits",cat:"darkline",icon:"💋",name:"红颜破防",desc:"三周目用【绯红邀请函】成功破防贪婪、自负、精明、谨慎全部 4 种性格。",rewardLegacy:1},{id:"ach_vera_all_bigwigs",cat:"darkline",icon:"🏮",name:"权贵把柄在手",desc:"用薇拉的权贵黑料反杀过皇室特使、税务稽查、黑商会打手与收租官霍克。",rewardLegacy:1},{id:"ach_crimson_night",cat:"darkline",icon:"💌",name:"今夜早点打烊",desc:"达成三周目终局【绯红之夜 · 无冕之王】，并赢得薇拉亲手留给你的《真·绯红邀请函》。",secret:!0,secretHint:"三周目的霓虹灯火深处，或许藏着一份只留给舍得挥金之人的暗香回礼……",rewardLegacy:1},{id:"ach_charity_bust",cat:"humor",icon:"🔒",name:"倒贴路费慈善家",desc:"开黑店竟然把自己开到交不出房租、被工会铁锁查封。",secret:!0,secretHint:"连收租官都忍不住叹气的经营奇才……",rewardLegacy:1},{id:"ach_loan_reclaim",cat:"humor",icon:"🧾",name:"人死债消（想得美）",desc:"赊账放客人进塔结果他死了，被小咕噜连装备带金币一并扒回来。",secret:!0,secretHint:"签了欠条还想一死了之？小咕噜可不答应。",rewardLegacy:1},{id:"ach_nameless_champ",cat:"humor",icon:"👑",name:"你甚至连他名字都不知道",desc:"养出五连胜冠军踏穿第 10 层，但直到终局他依然叫「陌生的」。",secret:!0,secretHint:"最传奇的胜者，掌柜却始终懒得打听他姓甚名谁。",rewardLegacy:1},{id:"ach_pet_cat",cat:"humor",icon:"🐈",name:"顺手撸猫",desc:"在塔下市井闲话里伸手撸走黑猫叼来的 8G 零钱。",secret:!0,secretHint:"连路过门口的野猫嘴里都敢抠铜板。",rewardLegacy:1},{id:"ach_three_contracts",cat:"humor",icon:"🔥",name:"三契压顶仍发财",desc:"同时勾选全部 3 项高难血契并成功撑满第 30 天交清终期房租。",secret:!0,secretHint:"最苛刻的三条血契全接下，还能站着数钱。",rewardLegacy:1},{id:"ach_all_endings",cat:"humor",icon:"🏆",name:"九面掌柜",desc:"跨季累计解锁全部 9 / 9 大结局，达成《黑店》终极白金典藏！",rewardLegacy:1}],vr=Object.fromEntries(Ie.map(e=>[e.id,e]));function rt(e){const t=e.achievements??{};return Ie.filter(s=>!!t[s.id]).length}function Zs(e,t,s){var p,m,k,g;t.achievements||(t.achievements={});const n=[],o=e.stats,i=(v,$)=>{if(!$||t.achievements[v])return;const y=vr[v];y&&(t.achievements[v]={season:e.season,day:e.day},t.legacyPoints+=y.rewardLegacy,n.push(y))};i("ach_first_recycle",((o==null?void 0:o.recycledSold)??0)>=1);const r=Math.max(((p=o==null?void 0:o.mostLethalWeapon)==null?void 0:p.kills)??0,...Object.values(e.inv).map(v=>v.kills??0),...e.enshrined.map(v=>v.kills??0));i("ach_heirloom_blade",r>=3),i("ach_perfect_con",((o==null?void 0:o.fakesSold)??0)>=10&&((o==null?void 0:o.fakesCaught)??0)===0),i("ach_big_bet",((o==null?void 0:o.maxSingleBetWin)??0)>=300),i("ach_white_lotus",!!(s!=null&&s.isEnding&&s.endingId!=="bust"&&e.rep>=100&&((o==null?void 0:o.fakesSold)??0)===0&&((o==null?void 0:o.fakeIntelSold)??0)===0)),i("ach_notorious",!!(o!=null&&o.darkLowRepSurvivedRent)),i("ach_blood_smith",e.enshrined.length>=1||t.museum.length>=1),i("ach_blood_wall3",e.enshrined.length>=3);const a=(o==null?void 0:o.modsSold)??{};i("ach_all_mods",!!(a.wax&&a.rust_poison&&a.bell&&a.glue)),i("ach_thief_killer",((o==null?void 0:o.thiefKilled)??0)>=1),i("ach_codex_full",De(e)>=30),i("ach_tycoon_build",at(e)>=10);const u=e.storyState,l=!!(u&&(u.roland>=4||u.smith>=4||u.landlord>=4));i("ach_story_complete",l);const d=Math.max(t.uwOrdersAllTime??0,((m=e.underworld)==null?void 0:m.totalDeals)??0);i("ach_both_sides",d>=10),i("ach_human_weak_all",Yt(e)>=10);const h=t.veraInvitedTraits??{};i("ach_vera_all_traits",!!(h.贪婪&&h.自负&&h.精明&&h.谨慎));const f=((k=e.salon)==null?void 0:k.secretCodex)??{},b=t.veraCounterTargets??{};i("ach_vera_all_bigwigs",!!((b.royal_levy||f.sec_royal)&&(b.tax_audit||f.sec_tax)&&(b.syndicate||f.sec_syndicate)&&(b.landlord||f.sec_landlord))),i("ach_crimson_night",!!t.trueVeraInviteUnlocked),i("ach_charity_bust",!!(s!=null&&s.isEnding&&s.endingId==="bust")),i("ach_loan_reclaim",((o==null?void 0:o.loanDeadRecovered)??0)>=1),i("ach_nameless_champ",!!(s!=null&&s.isEnding&&s.endingId==="champion"&&s.champUnknownName)),i("ach_pet_cat",!!(o!=null&&o.catPetted)),i("ach_three_contracts",!!(s!=null&&s.isEnding&&s.endingId!=="bust"&&(((g=e.contracts)==null?void 0:g.length)??0)>=3));const c=Ne.filter(v=>!!t.endings[v.id]).length;return i("ach_all_endings",c>=Ne.length),n}const Mn=[{id:"core_trade",title:"死了赚钱，活了亏货",body:"客人倒在锁妖塔里，两只小咕噜半夜会把他的装备扒回货架（耐久 −1，能接着再卖）、顺手捡回掉落金币与该层见闻；要是他活着走出来，家伙就永远归他了。",check:e=>{var t;return(((t=e.stats)==null?void 0:t.sent)??0)>=1||Object.keys(e.soldW).length>0}},{id:"codex_intel",title:"情报比铁器更值钱",body:"摸清塔内怪物的克制与死穴后，既能看准卖对或卖错家伙，也能把情报单条或装订成册高价卖给进塔的客人——真假全凭掌柜拿捏。",check:e=>De(e)>=1},{id:"fake_craft",title:"炭灰刷漆，真假难辨",body:"粗劣残货抹上炭灰、刷层金漆，照样能当体面高价货卖进塔里；只是精明与谨慎两路客人眼神毒，当场看穿不仅没收假货，还得挨骂掉风评。",check:e=>{var t;return e.day>=3||(((t=e.stats)==null?void 0:t.fakesSold)??0)>=1||X(e,"C1")}},{id:"bet_window",title:"后门暗窗，一命三吃",body:"后屋修起【后门暗窗】后，送客进塔前可顺手押注他倒在第几层或居然活着回来——自己亲手挑的货、自己押的盘口，赚得比正经卖货还快。",check:e=>e.day>=4||X(e,"B0")||e.betProfitTotal>0},{id:"rent_hawk",title:"五日一租，铁面霍克",body:"铁面收租官霍克每逢五日准时上门拍桌收租，且每期水涨船高；手头真凑不齐最多宽限两次，再欠就得贴封条关门大吉。",check:e=>e.day>=5||e.debtTimes>0},{id:"gollum_nest",title:"灰爪扒尸，金牙放风",body:"后院【咕噜窝】可每日分派灰爪与金牙干活，还能添置撬锁铁丝、假胡子风衣等行头——一个管后门捡漏扒尸，一个管街口打探风声。",check:e=>je(e)},{id:"blood_weapon",title:"饮血凶兵，镇店招牌",body:"精良及以上武器若克死多位主人，便会沾染煞气觉醒为【沾血/传世凶器】——既能高价钓黑道金主，挂进后屋展壁还能日日收慕名赏钱。",check:(e,t)=>t.everAwakenedWeapon||Object.keys(t.bloodCollection??{}).length>0||e.enshrined.length>0||Object.values(e.inv).some(s=>(s.kills??0)>=2)},{id:"alignment_path",title:"黑白双道，各有生财门路",body:"守住好口碑（风评 ≥ 65）会引来出手阔绰的老主顾与正经门面升级；名声臭透（风评 ≤ 35）反倒招来不验货的黑道重金买手、拍桌恐吓与黑市违禁货。",check:e=>e.rep>=65||e.rep<=35},{id:"champion_streak",title:"连胜活客，可叩深渊",body:"竟有客人连着几趟活着走出高塔！若是铁了心给连胜老客配齐好货、保他一路攒满五连胜，或许真能养出一位敢叩击锁妖塔最深处的传奇人物。",check:(e,t)=>!!e.champ||!!t.endings.champion||e.roster.some(s=>!s.dead&&s.streak>=2)},{id:"secret_clues",title:"泛黄密约，暗藏真局",body:"残页上盖着商会暗红火漆印——锁妖塔下的买卖水深得很，若是几季下来攒齐全部四页残片，或许能窥见这座绞肉机背后的真正东家。",check:(e,t)=>{var s;return(((s=e.cluesThisRun)==null?void 0:s.length)??0)>0||Object.keys(t.secretClues??{}).length>0}},{id:"ghost_tongue",title:"塔底老三，人鬼两头通吃",body:"原来灰爪和金牙每晚钻塔底，还偷偷养大了与怪物称兄道弟的老三「鬼舌」——从此白天做猎人的生意，夜里接怪物的红印密单，还能趁灾情发笔国难财。",check:(e,t)=>{var s;return!!((s=e.underworld)!=null&&s.unlocked)||!!t.thirdGollumUnlocked}},{id:"vera_salon",title:"绯红阁里，邀函与枕边风",body:"红灯沙龙头牌薇拉手握【绯红邀请函】与【权贵枕边黑料】：邀函专治各路难缠客人的脾气，黑料能反杀强权压榨与高额房租；偶尔去阁楼小酌，或许另有回响。",check:(e,t)=>{var s;return!!((s=e.salon)!=null&&s.unlocked)||!!t.veraUnlocked}}];function kr(e,t){if(e.phase==="boot"||e.phase==="prologue")return[];t.discoveredRules||(t.discoveredRules={});const s=[];for(const n of Mn)t.discoveredRules[n.id]||n.check(e,t)&&(t.discoveredRules[n.id]=!0,s.push(n));return s}function yr(e){const t=e.discoveredRules??{};return Mn.filter(s=>!!t[s.id])}function _n(e,t,s=Math.random){var c,p,m,k,g,v;if(e.stockConds={},((c=e.morningEvent)==null?void 0:c.kind)==="stomachache")return[];const n=e.day<=2?2:e.day<=6?3:e.day<=13?4:5,o=t!=null&&t.perks.extraStock?7:6,i=!!(t!=null&&t.perks.blackMarket||et(e)||((p=e.morningEvent)==null?void 0:p.kind)==="smuggler"),r=$=>!!(e.crisis&&!e.crisis.isManMade&&Ts($,e.crisis.category)),a=$=>(!$.blackMarket||i)&&(!$.minDay||e.day>=$.minDay)&&!r($);let u=ye.filter($=>a($)&&$.q<=n&&$.cost<=Math.max(80,e.cash*.85));u.length<o&&(u=ye.filter($=>a($)&&$.cost<=Math.max(80,e.cash*.85))),u.length<4&&(u=ye.filter(a).sort(($,y)=>$.cost-y.cost).slice(0,o));const l=[],d=new Set,h=$=>{const y=U[$];y&&!d.has(y.id)&&(l.push(y),d.add(y.id))};if(!e.skipTutor&&e.day===1){const y=["w3","w2","w1"].map(C=>U[C]).filter(Boolean);for(const C of y)e.seenW[C.id]=!0;return y}const f=gs(e);for(const $ of f)h($);if(e.reservedStockIds=[],e.reservedStockId=null,((m=e.salon)==null?void 0:m.vipStockBoostDay)===e.day){const $=ye.filter(y=>!d.has(y.id)&&a(y)&&y.kind!=="item"&&y.q>=(e.day>=12?4:3)&&y.q<=n);for(let y=0;y<2&&l.length<o;y++){const C=$.filter(G=>!d.has(G.id));if(!C.length)break;const x=Y(C,s);h(x.id),e.stockConds[x.id]="fine"}}if(!e.skipTutor&&e.day===2?h("w6"):!e.skipTutor&&e.day===3&&h("w1"),e.day===7&&h("w5"),((k=e.dayEvent)==null?void 0:k.kind)==="gargoyle_bounty"&&h("w6"),((g=e.dayEvent)==null?void 0:g.kind)==="frost_wave"){const $=ye.filter(x=>!d.has(x.id)&&(x.el==="冰"||x.eff==="ice_ward")&&(!x.minDay||x.minDay<=e.day+2)),y=$.find(x=>x.el==="冰")??$[0];y&&h(y.id);const C=$.find(x=>!d.has(x.id));C&&l.length<o&&h(C.id)}if(((v=e.morningEvent)==null?void 0:v.kind)==="smuggler"){const $=ye.filter(y=>!d.has(y.id)&&(y.blackMarket||y.q===Math.min(5,n+1)));if($.length){const y=Y($,s);l.push(y),d.add(y.id)}}if(e.day>=3){const $=e.day>=14?4:3,y=e.day>=14||e.day>=7?4:3,C=Math.max(120,e.cash*.95),x=ye.filter(q=>!d.has(q.id)&&a(q)&&q.q>=y&&q.q<=n&&q.cost<=C),G=ye.filter(q=>!d.has(q.id)&&a(q)&&q.q>=$&&q.q<=n&&q.cost<=C),L=Math.min(o,l.length+2);let E=0;for(;l.length<L&&E++<30;){const q=x.filter(Z=>!d.has(Z.id)).length>0&&(e.day>=14||l.length===L-2)?x.filter(Z=>!d.has(Z.id)):G.filter(Z=>!d.has(Z.id));if(!q.length)break;const R=Y(q,s);d.add(R.id),l.push(R)}}let b=0;for(;l.length<o&&b++<200;){const $=Y(u,s);d.has($.id)||(d.add($.id),l.push($))}if(e.day>=6)for(const $ of l){if($.kind==="item"||e.stockConds[$.id]||f.includes($.id))continue;const y=s();y<.12?e.stockConds[$.id]="flawed":y<.22&&(e.stockConds[$.id]="fine")}for(const $ of l)e.seenW[$.id]=!0;return l}function Ks(e,t){var o,i,r;let s=1;((o=e.dayEvent)==null?void 0:o.kind)==="discount"&&(s*=.75),(i=e.morningEvent)!=null&&i.priceMul&&(s*=e.morningEvent.priceMul);const n=(r=e.stockConds)==null?void 0:r[t.id];return n==="flawed"?s*=.7:n==="fine"&&(s*=1.15),Math.max(1,Math.round(t.cost*s))}function $r(e,t,s=Math.random){var a,u;const n=Vt(e),o=fe(e).length;if(t.length>0&&o+t.length>n)return{ok:!1,cost:0,err:`货架已满（现有 ${o}/${n} 格，请先清仓或少选几件）`};let i=0;for(const l of t){const d=U[l];if(!d)return{ok:!1,cost:0,err:"无效商品"};i+=Ks(e,d)}if(i>e.cash)return{ok:!1,cost:i,err:`金币不足（需要 ${i}G，当前 ${Math.round(e.cash)}G）`};for(const l of t){const d=U[l],h=(a=e.stockConds)==null?void 0:a[d.id],f=d.kind==="item"?d.dur:h==="flawed"?Math.max(1,d.dur-1):h==="fine"?d.dur+1:d.dur,b=++e.uidSeq;e.inv[b]={uid:b,id:d.id,dur:f,fake:0,out:!1,origin:"bought",boughtDay:e.day,recycledCount:0,cond:h},e.seenW[d.id]=!0}e.cash-=i,e.reservedStockId=null;let r;if(((u=e.morningEvent)==null?void 0:u.kind)==="buy2_get1"&&t.length>=2){const l=ye.filter(f=>f.kind==="item"),d=Y(l,s),h=++e.uidSeq;e.inv[h]={uid:h,id:d.id,dur:1,fake:0,out:!1,origin:"event",boughtDay:e.day,recycledCount:0},e.seenW[d.id]=!0,r=d.name,M(e,{k:"buy",t:`满 2 件清仓赠品【${d.name}】`,v:0,journalOnly:!0})}if(t.length>0&&M(e,{k:"buy",t:`进货 ${t.length} 件`,v:-i}),!e.skipTutor&&e.day===3&&!fe(e).some(l=>l.id==="w1")){const l=U.w1,d=++e.uidSeq;e.inv[d]={uid:d,id:l.id,dur:l.dur,fake:0,out:!1,origin:"event",boughtDay:e.day,recycledCount:0},e.seenW[l.id]=!0}return e.phase="counter",{ok:!0,cost:i,bonusItemName:r}}function Rt(e,t){const s=qe[t];if(t===0)return{unlocked:!0,unlockFee:0,matFee:0,total:0};if(e.originStyle==="fake_lord")return{unlocked:!0,unlockFee:0,matFee:0,total:0};const n=t===3&&De(e)>=20,o=!!(e.fakeUnlocked[t]||n||X(e,"C1")),i=o?0:s.unlockCost,r=Math.round(s.matCost*fi(e));return{unlocked:o,unlockFee:i,matFee:r,total:i+r}}function xr(e,t,s,n=0){const o=e.inv[t];if(!o||o.out)return{ok:!1,paid:0,err:"货品不在架上"};const i=U[o.id];if(!i||i.kind==="item")return{ok:!1,paid:0,err:"消耗品无法造假"};if(s>0&&Js(e))return{ok:!1,paid:0,err:"第 3 天起开放赝品工艺"};if(s===0)return o.fake=0,o.craftBonus=0,{ok:!0,paid:0};if(o.fake===s)return{ok:!0,paid:0};const r=Rt(e,s);if(e.cash<r.total)return{ok:!1,paid:0,err:`金币不足（需 ${r.total}G）`};e.cash-=r.total,r.unlocked||(e.fakeUnlocked[s]=!0),o.fake=s,n>0&&(o.craftBonus=n);const a=r.unlockFee>0?`解锁并制作「${qe[s].name}」`:`制作「${qe[s].name}」`;return M(e,{k:"fake",t:`${a}（${i.name}）`,v:-r.total}),{ok:!0,paid:r.total}}function Tn(e,t){let s=0;for(const n of fe(e)){const o=U[n.id];o&&(zt(e,t,o)||bo(e,t,o))&&s++}if(!ot(e)&&!ve[t.trait].noIntel&&!t.intel)for(let n=1;n<=10;n++){if(e.volumes[n]){e.volFake[n]||s++;continue}const o=e.codex[n];if(o)for(let i=0;i<3;i++)o[i]&&!e.intelFake[`${n}-${i}`]&&s++}return s}function $t(e){return e.bought.length>0||!!e.intel}function Ee(e,t,s){var C;const n=Se(e,s);if(!n)return null;const o=ve[t.trait],i=Math.max(0,t.purse-t.spent),r=!!(e.crisis&&Ts(n,e.crisis.category)),a=r&&e.crisis?e.crisis.priceMul:1,u=Math.max(8,Math.round(an(e,n,t.cls,s)*yn(e,n,s,t)*a)),l=n.kind==="armor"||n.kind==="item"&&n.eff!=="atk",d=t.trait==="谨慎"&&t.veraInvited&&!l?1.28:l?o.defGoodsK:o.goodsK,h=o.bundleFrenzy&&t.bought.length>0?1+t.bought.length*.2:1,f=((C=e.dailyFlavor)==null?void 0:C.fx)==="hangover_tol"?1.15:1,b=t.teaServed?1.25:1,c=n.kind==="item"&&t.bought.length>0?1.18:1,p=t.trait==="贪婪"&&t.veraInvited?1.35:1,m=r?1.25:1,k=Math.min(Math.round(u*d),i),g=Math.max(10,Math.round(o.tol*li(e)*h*f*b*c*p*m*u/70)),v=Math.max(1,Math.round(n.cost*.75)),$=Math.min(i,Math.round(u*2.5)),y=i<v;return{isIntel:!1,isVol:!1,isFake:$e(e,s)>0,basePrice:u,hiddenW:k,tolS:g,minPrice:y?i:v,maxPrice:y?i:Math.max(v,$),purseLeft:i,skint:y,mustBuy:!1,hateCheap:!!o.hateCheap}}function xo(e,t,s,n,o,i){var m;const r=ve[t.trait],a=Math.max(0,t.purse-t.spent);let u=o?ln(e,s):rn(e,s,n,t.trait);i&&(u=Math.round(u*1.4));const l=r.sharp?Math.round(u*Qn):u,d=t.bought.length>0?1.18:1,h=o&&((m=e.volSealBonus)!=null&&m[s])?6:0,f=Math.max(12,Math.round((r.intelTol+pi(e))*.6*d)+h),b=Math.max(1,Math.round(u*.6)),c=Math.min(a,Math.round(u*2.2)),p=a<b;return{isIntel:!0,isVol:o,isFake:i,basePrice:u,hiddenW:l,tolS:f,minPrice:p?a:b,maxPrice:p?a:Math.max(b,c),purseLeft:a,skint:p,mustBuy:!!r.mustIntel,hateCheap:!1}}function wo(e,t,s=1,n){if(e.skint||t>e.purseLeft)return 0;if(e.isIntel&&e.mustBuy||e.isIntel&&e.isFake)return 1;if(e.hateCheap&&!e.isIntel&&t<e.basePrice*.85){const r=(e.basePrice*.85-t)/Math.max(10,e.basePrice*.35);return he(.75-r*.5,.15,.75)}if(t<=e.hiddenW)return 1;let o=e.tolS;e.isIntel&&s===2&&n&&(o+=ve[n].ripTol);const i=Math.max(0,(t-e.hiddenW)/Math.max(8,o));return Math.max(.05,1-i*i*.75)}function es(e,t){if(e.skint||t>e.purseLeft)return{zone:"skint",bandLabel:"钱袋见底",line:"他把钱袋底朝天抖了抖 —— 连最低价都凑不出。",mood:"leave"};if(e.isIntel&&e.mustBuy&&t>e.hiddenW)return{zone:"hesitate",bandLabel:"咬牙接受",line:"「……太贵了点。但保命的消息，我非买不可。」",mood:"frown"};if(e.hateCheap&&!e.isIntel&&t<e.basePrice*.85)return{zone:"insulted",bandLabel:"嫌太寒酸",line:"「报这么贱的价，你拿破烂打发叫花子呢？」他冷哼一声。",mood:"dark"};if(t<=e.hiddenW*.88)return{zone:"steal",bandLabel:"爽快稳拿",line:"「这价痛快！包起来吧。」他生怕你反悔。",mood:"happy"};if(t<=e.hiddenW)return{zone:"safe",bandLabel:"眼神松动",line:"「还算公道，我收下了。」他开始摸钱袋。",mood:"nod"};const s=(t-e.hiddenW)/Math.max(8,e.tolS);return s<=.25?{zone:"hesitate",bandLabel:"略有犹豫",line:"「啧，略微贵了点吧……」他皱起眉，手指摩挲着钱袋。",mood:"frown"}:s<=.58?{zone:"angry",bandLabel:"脸色发沉",line:"「你这是趁火打劫啊？」他脸色沉了下来，随时可能谈崩。",mood:"dark"}:{zone:"walkout",bandLabel:"转身欲走",line:"「算了，当我白跑一趟。」他一只脚已经迈向门外。",mood:"leave"}}function Cs(e,t,s,n){var f,b,c;const o=$e(e,s);if(o===0)return null;if(Ye(e,`${t.trait}:fake`),t.auditor){if((((f=e.salon)==null?void 0:f.auditExemptUntil)??0)>=e.day)return t.auditor=!1,M(e,{k:"event",t:"税吏免检通行章生效 · 暗访员绕道放行",v:0,who:we(e,t),journalOnly:!0}),null;const p=(c=(b=e.gollum)==null?void 0:b.gear)!=null&&c.g_smoke?80:160,m=Math.min(e.cash,p);e.cash-=m,e.dayFake++,t.auditor=!1,vt(e,le.stainFake),z(e,-5,"被商会暗访打假员当场抓包",we(e,t));const k=Co(e);return e.ban[`${t.cls}-${t.trait}`]=e.day+k,M(e,{k:"fake",t:"暗访打假员当场罚款",v:-m,who:we(e,t)}),{title:"商会暗访抓包！",quote:`「亮牌！我是商会暗访打假员——竟敢把假货卖到本官头上？罚款 ${m}G！」`,repLoss:5,banDays:k,isIntel:!1}}if(t.vip||t.darkBuyer)return null;const i=e.inv[s],r=Se(e,s);if(t.customOrder&&!t.customOrder.fulfilled&&t.customOrder.allowFakeNoInspect&&i&&r&&Kt(i,r,t.customOrder))return null;const a=$i(e,s,t.trait,t);if(n()>=a)return null;const u=Se(e,s),l=qe[o];e.stats||(e.stats={sent:0,killed:0,fled:0,survived:0,fakesSold:0,maxSingleDeal:0,maxSingleBetWin:0,mostLethalWeapon:null}),e.stats.fakesCaught=(e.stats.fakesCaught??0)+1,e.dayFake++,vt(e,le.stainFake),z(e,le.fakeCaught,`赝品被${t.trait}识破`,we(e,t));const d=Co(e);e.ban[`${t.cls}-${t.trait}`]=e.day+d;const h=Bt(e.day)==="crackdown"?Math.min(e.cash,60):0;return h>0&&(e.cash-=h),M(e,{k:"fake",t:`${(u==null?void 0:u.name)??"赝品"}被当场掂出${h>0?"（严打期加罚）":""}`,v:-h,who:we(e,t),note:`封杀 ${d} 天`}),{title:h>0?"严打期穿帮加罚！":"他掂出来了",quote:h>0?`「这不是${l.name}的成色！巡街卫兵快来——当场罚没 ${h}G！」`:`「这不是${l.name}的成色，当我没摸过真家伙？」`,repLoss:Math.abs(le.fakeCaught),banDays:d,isIntel:!1}}function Ls(e,t,s,n,o,i="",r){var v,$;const a=Se(e,s);if(!a)return{status:"blocked",price:0,message:"货品已失效"};const u=$e(e,s),l=we(e,t);let d=null;if(!zt(e,t,a)&&bo(e,t,a)&&(d=ga(e,t,a)),t.bought.push(s),t.paid[s]=n,e.inv[s].out=!0,t.spent+=n,e.cash+=n,((v=e.salon)==null?void 0:v.perfumeGoodsId)===a.id){const y=Math.max(8,Math.round(n*.12));e.cash+=y,e.salon.perfumeGoodsId=null,M(e,{k:"misc",t:`💋【${a.name}】沾绯红脂粉，客人脸红多给小费`,v:y,who:l})}e.soldW[a.id]=(e.soldW[a.id]??0)+1,e.soldT[t.trait]=(e.soldT[t.trait]??0)+1,e.stats||(e.stats={sent:0,killed:0,fled:0,survived:0,fakesSold:0,maxSingleDeal:0,maxSingleBetWin:0,mostLethalWeapon:null}),n>e.stats.maxSingleDeal&&(e.stats.maxSingleDeal=Math.round(n)),u>0&&e.stats.fakesSold++;const h=e.inv[s];if((h==null?void 0:h.origin)==="recovered"&&(e.stats.recycledSold=(e.stats.recycledSold??0)+1),h!=null&&h.mod&&(e.stats.modsSold||(e.stats.modsSold={}),e.stats.modsSold[h.mod]=!0),e.enshrined.length>0){const y=Math.round(n*(Math.min(4,e.enshrined.length)*.08/(1+Math.min(4,e.enshrined.length)*.08)));y>0&&(e.trophyBonusGold=(e.trophyBonusGold??0)+y)}const f=Be(e,t);f&&(f.lastPaidByGoods[a.id]=n);let b="",c="",p="";if(e.crisis&&Ts(a,e.crisis.category)){const y=Math.max(8,Math.round(o/e.crisis.priceMul));u>0?(z(e,-2,`趁【${e.crisis.title}】卖假货发绝户国难财`,l),p=" · ☠ 趁火打劫卖假货（绝户国难财 · 风评 −2）"):n<=Math.round(y*1.05)?(z(e,3,`灾情日平价放货救灾（${a.name}）`,l),p=" · 🕊 良心平价救灾（全街称颂 · 风评 +3）"):n>=Math.round(y*1.25)&&(z(e,-1,`趁【${e.crisis.title}】高价发国难财`,l),p=" · 💰 囤积居奇发国难财（暴利落袋 · 风评 −1）")}const m=e.inv[s];if(t.customOrder&&!t.customOrder.fulfilled&&m&&Kt(m,a,t.customOrder)){t.customOrder.fulfilled=!0;const y=t.customOrder.bonusGold;y>0&&(e.cash+=y,M(e,{k:"sell",t:`奇葩定制赏金 · ${t.customOrder.title}`,v:y,who:l})),c=` · 📜 定制命中「${t.customOrder.title}」额外赏金 +${y}G！`}if(u>0){e.dayFake++,vt(e,le.stainFake);const y=Jo(e);z(e,-y,`赝品蒙混过关（${a.name}）`,l),M(e,{k:"fake",t:`${i}${a.name}（${qe[u].name}）`,v:n,who:l})}else if(n<=o*.85&&(t.kindDeal=!0),M(e,{k:"sell",t:`${i}${a.name}`,v:n,who:l}),t.auditor){t.auditor=!1,e.cash+=60,z(e,4,"通过商会暗访员真货抽检",l),M(e,{k:"event",t:"商会暗访抽检合格奖金",v:60,who:l});const y=Qe(e,r,"clue_audit");b=` · 暗访员亮牌点赞（+60G · 风评+4${y?` · 得【${y}】`:""}）！`}const g=((($=e.inv[s])==null?void 0:$.origin)==="recovered"?`一货两吃！刚从上个倒霉蛋身上扒回的【${a.name}】又卖出 +${n}G`:u>0?`赝品蒙混过关 · +${n}G`:`成交 · +${n}G`)+b+c+p;return{status:"sold",price:n,message:g,swapResult:d}}function Cn(e,t,s,n,o,i,r){const a=ve[t.trait],u=pe[s-1],l=we(e,t);if(o){e.volSold[s]=(e.volSold[s]??0)+1;for(let b=0;b<3;b++)e.intelSold[`${s}-${b}`]=(e.intelSold[`${s}-${b}`]??0)+1}else{const b=`${s}-${n}`;e.intelSold[b]=(e.intelSold[b]??0)+1}t.spent+=r,e.cash+=r,e.soldT[t.trait]=(e.soldT[t.trait]??0)+1,i&&(e.stats||(e.stats={sent:0,killed:0,fled:0,survived:0,fakesSold:0,maxSingleDeal:0,maxSingleBetWin:0,mostLethalWeapon:null}),e.stats.fakeIntelSold=(e.stats.fakeIntelSold??0)+1);const d=!!(a.blab&&!(t.trait==="贪婪"&&t.veraInvited));d&&(o?e.volBlab[s]=!0:e.intelBlab[`${s}-${n}`]=!0),t.intel={floor:s,idx:o?-1:n,vol:o,fake:i,blab:d,tip:!!(a.tipster&&!i)},o&&!i&&un(e,"volume");const h=o?`《${u.name}攻略》整册`:`${u.name}情报`;if(M(e,{k:o?"vol":"intel",t:`${h}${i?"（假）":""}`,v:r,who:l}),i)if(e.dayFake++,vt(e,o?le.stainVol:le.stainIntel),o){e.volFake[s]=!0;for(let b=0;b<3;b++)e.intelFake[`${s}-${b}`]=!0;z(e,le.volFake,`假整册（${u.name}）`,l)}else e.intelFake[`${s}-${n}`]=!0,z(e,le.intelFake,`假情报（${u.name}）`,l);else z(e,o?le.volTrue:le.intelTrue,`卖了真${o?"整册":"情报"}（${u.name}）`,l);const f=t.trait==="谨慎"?Wt(e,t):!1;return{status:"sold",price:r,revealedName:f,message:`${i?"假":""}${o?"整册":"情报"}出手 · +${r}G${a.blab?"（被他四处传开了）":""}`}}function No(e,t,s,n,o=Math.random,i){Ye(e,`${t.trait}:gprice`);const r=Ee(e,t,s);if(!r||r.skint||n>r.purseLeft)return{status:"blocked",price:0,message:"他钱袋不够支付这个价钱"};const a=wo(r,n,1,t.trait);if(o()>=a)return{status:"failed",price:n,message:"谈崩了，他准备转身走人"};const u=Cs(e,t,s,o);return u?{status:"caught",price:0,message:"赝品被当场识破！",caughtDetail:u}:Ls(e,t,s,n,r.basePrice,"",i)}function wr(e,t,s,n,o=Math.random,i){if(!vn(e))return{status:"blocked",price:0,message:"今日恐吓机会已用尽或未走黑道"};const r=Ee(e,t,s);if(!r||n>r.purseLeft||n<=0)return{status:"blocked",price:0,message:"他钱袋实在掏不出这笔钱"};e.intimidateUsedToday=!0;const a=Cs(e,t,s,o);return a?{status:"caught",price:0,message:"拍桌恐吓时赝品露馅！",caughtDetail:a}:Ls(e,t,s,n,r.basePrice,"拍桌威慑 · ",i)}function Sr(e,t,s){if(!Ms(e,"loan_street"))return{status:"blocked",price:0,message:"仅【高利贷一条街】契约开放常规赊账"};if(t.loanDeal)return{status:"blocked",price:0,message:"该客人本趟已签过欠条"};const n=Se(e,s);if(!n||n.kind!=="weapon")return{status:"blocked",price:0,message:"仅武器支持签欠条赊账"};if(!zt(e,t,n))return{status:"blocked",price:0,message:"他已带不下更多武器"};const o=Ee(e,t,s),i=(o==null?void 0:o.basePrice)??Math.round(n.cost*1.4),r=Math.round(i*1.65),a=Math.max(40,Math.round(n.cost*.95));return t.bought.push(s),t.paid[s]=0,e.inv[s].out=!0,t.loanDeal={amount:r,collateral:a,goodsName:n.name},M(e,{k:"loan",t:`赊账签契【${n.name}】（活还${r}G/死抵${a}G）`,v:0,who:we(e,t),journalOnly:!0}),{status:"sold",price:0,message:`签下卖身欠条！他拎走【${n.name}】进塔，活着还 ${r}G，死了抵押物 +${a}G！`}}function Mr(e,t,s,n,o,i,r,a=Math.random,u){var c,p;const l=ve[t.trait];if(Ye(e,`${t.trait}:buy`),Ye(e,`${t.trait}:iprice`),l.noIntel&&!t.veraInvited)return{status:"blocked",price:0,message:"他不买情报"};if(l.noRip&&r===2)return{status:"blocked",price:0,message:"他拒接宰客价"};const d=xo(e,t,s,n,o,i),h=he(Math.round(d.basePrice*Os[r].k),d.minPrice,d.maxPrice);if(d.skint||h>d.purseLeft)return{status:"blocked",price:0,message:"他钱袋不够买这条消息"};if(i&&t.auditor){const m=(p=(c=e.gollum)==null?void 0:c.gear)!=null&&p.g_smoke?80:160,k=Math.min(e.cash,m);return e.cash-=k,t.auditor=!1,e.dayFake++,vt(e,o?le.stainVol:le.stainIntel),z(e,-5,"卖假情报给商会暗访员遭重罚",we(e,t)),M(e,{k:"intel",t:"暗访员抓包假情报罚款",v:-k,who:we(e,t)}),{status:"caught",price:0,message:"商会暗访员当场识破假情报！",caughtDetail:{title:"暗访员亮牌查处！",quote:`「敢编假塔谱糊弄商会便衣？罚款 ${k}G！」`,repLoss:5,banDays:Ps,isIntel:!0}}}if(i&&l.sharp&&!t.darkBuyer&&a()<Xn){if(o){e.volFake[s]=!0;for(let m=0;m<3;m++)e.intelFake[`${s}-${m}`]=!0}else e.intelFake[`${s}-${n}`]=!0;return e.dayFake++,vt(e,o?le.stainVol:le.stainIntel),z(e,Fs,"假消息被精明当场看穿",we(e,t)),e.ban[`${t.cls}-${t.trait}`]=e.day+Ps,M(e,{k:"intel",t:"假消息被当场戳穿",v:0,who:we(e,t)}),{status:"caught",price:0,message:"假消息被他当场戳穿！",caughtDetail:{title:"他看穿了谎话",quote:"「这条是反着写的。你当我没走过塔？」",repLoss:Math.abs(Fs),banDays:Ps,isIntel:!0}}}const f=wo(d,h,r,t.trait);if(a()>=f)return{status:"failed",price:h,message:"他觉得消息开价太黑，转身要走"};const b=Cn(e,t,s,n,o,i,h);if(!i&&t.auditor){t.auditor=!1,e.cash+=60,z(e,4,"真情报通过商会暗访员抽检",we(e,t)),M(e,{k:"event",t:"暗访员真情报抽检奖金",v:60,who:we(e,t)});const m=Qe(e,u,"clue_audit");b.message+=` · 暗访员嘉奖 +60G${m?` · 得【${m}】`:""}`}return b}function _r(e,t,s,n=Math.random,o){if(t.salvageLeft<=0)return{status:"blocked",price:0,message:"他已不再给讲价机会"};const i=Ee(e,t,s);if(!i)return{status:"blocked",price:0,message:"货品无效"};const r=Math.min(Math.round(i.basePrice*(t.trait==="自负"?.9:1)),i.purseLeft);if(r<=0)return{status:"blocked",price:0,message:"他钱袋空了"};if(t.salvageLeft--,t.trait==="精明"||t.auditor){const u=Cs(e,t,s,n);if(u)return{status:"caught",price:0,message:"让步验货时赝品露馅了！",caughtDetail:u}}const a=Ls(e,t,s,r,i.basePrice,"让步 · ",o);return t.trait==="自负"&&z(e,1,"给足自负客人面子",we(e,t)),a}const It=8;function Tr(e,t,s,n,o=Math.random,i){if(e.cash<It)return{status:"blocked",price:0,message:`金币不足 ${It}G，拿不出酒水留客`};const r=Ee(e,t,s);if(!r||n>r.purseLeft)return{status:"blocked",price:0,message:"他钱袋不够这个价"};e.cash-=It,M(e,{k:"misc",t:"端茶留客再谈",v:-It,who:we(e,t)});const a=Math.max(.45,wo(r,n,1,t.trait));if(o()>=a)return{status:"failed",price:0,message:"他头也不回地推门走了"};const u=Cs(e,t,s,o);return u?{status:"caught",price:0,message:"留客再谈时赝品露馅了！",caughtDetail:u}:Ls(e,t,s,n,r.basePrice,"留客 · ",i)}function Cr(e,t,s,n,o){if(t.salvageLeft<=0)return{status:"blocked",price:0,message:"没有让步机会"};const i=xo(e,t,s,n,o,!1),r=Math.min(i.basePrice,i.purseLeft);return r<=0?{status:"blocked",price:0,message:"他钱袋空了"}:(t.salvageLeft--,Cn(e,t,s,n,o,!1,r))}function Is(e,t){if($t(t))return{free:!0,empty:!1,blocked:!0};e.activeBet&&e.activeBet.customerOid===t.oid&&(e.cash+=e.activeBet.stake,M(e,{k:"bet",t:`取消押注退还筹码（${e.activeBet.label}）`,v:e.activeBet.stake}),e.activeBet=null);const s=Tn(e,t)===0;let n=!0;return s?n=!0:e.refuseFree>0?(e.refuseFree--,n=!0):(z(e,le.refuse,"撵走了客人",we(e,t)),n=!1),t.done=!0,t.result="refused",{free:n,empty:s}}function qs(e,t){if(t<1||t>10)return null;e.codex[t]||(e.codex[t]=[!1,!1,!1]);for(let s=0;s<3;s++)if(!e.codex[t][s])return e.codex[t][s]=!0,s;return null}function Lr(e,t,s=Math.random,n){var j,Q,W,re,te,de,ie,ge,J,se,xe,_e;const o=br(e,t),i=Be(e,t);i&&(i.recorded=!0,i.visits++),t.trait==="贪婪"&&t.bought.length>0&&Wt(e,t),Ye(e,`${t.trait}:floor`),Ye(e,`mech:${t.cls}`);const r=[],a=(P,D)=>{const O=z(e,P,D,we(e,t));O&&r.push({v:O,reason:D})},u=[],l=[];for(const P of t.bought){const D=Se(e,P);(D==null?void 0:D.kind)==="item"?(u.push(D.name),delete e.inv[P],delete t.paid[P]):D&&l.push(P)}t.bought=l;const d=[],h=[];let f=0,b=null,c=null,p=0,m=!1,k=!1,g=null,v=null,$=null,y=0,C=null,x,G,L=0,E,q=null,R=null;const Z=we(e,t);if(t.done=!0,o.alive){if(t.result=o.fled?"fled":"live",o.escaped){for(const P of t.bought)e.inv[P]&&(e.inv[P].out=!0);i&&(i.streak=0,i.gear=t.bought.map(P=>{const D=e.inv[P];return D?{uid:P,id:D.id,dur:D.dur,fake:D.fake,paid:t.paid[P]??0}:null}).filter(P=>!!P),Rs(e,i,s)),M(e,{k:"exped",t:"撕开传送卷轴脱身",v:0,who:Z,note:"装备完好带回"})}else if(o.fled){const P=[...t.bought];for(let O=0;O<P.length;O++){const I=P[O],N=e.inv[I];if(!N)continue;if(N.mod==="glue"||O%2===0){const ne=U[N.id],ce=(ne==null?void 0:ne.perk)==="cursed_axe"?1:0,ae=N.mod==="wax";N.out=!1,N.origin="recovered",N.recycledCount=(N.recycledCount??0)+1,ae||(N.dur-=(N.fake>0?2:1)+ce),N.dur<=0?(delete e.inv[I],h.push(I)):d.push(I)}else delete e.inv[I],h.push(I)}t.bought=t.bought.filter(O=>!!e.inv[O]&&e.inv[O].out),i&&(i.streak=0,i.gear=[],Rs(e,i,s));const D=Math.max(1,o.reach);D<=1?a(-2,"盗贼一层未过便逃了"):D>=3&&a(1,"盗贼从深层全身溜回"),M(e,{k:"exped",t:`第 ${D} 层逃脱`,v:0,who:Z,note:d.length?`遗落 ${d.length} 件回店（耐久已扣）`:"逃命时装备尽数损毁"})}else{for(const N of t.bought)e.inv[N]&&(e.inv[N].out=!0,o.hadWinWithoutHeal&&(e.inv[N].dur=Math.max(1,e.inv[N].dur-1)));i&&(i.gear=t.bought.map(N=>{const oe=e.inv[N];return oe?{uid:N,id:oe.id,dur:oe.dur,fake:oe.fake,paid:t.paid[N]??0}:null}).filter(N=>!!N)),a(le.live,`${t.cls}活着回来`),t.kindDeal&&a(le.liveKind,"实诚价卖真货，逢人夸你"),M(e,{k:"exped",t:`通关第 ${o.target} 层生还`,v:0,who:Z,note:"装备随他带走"});const P=`${t.cls}-${t.trait}`;e.vip.some(N=>N.k===P)||(e.vip.push({k:P,cls:t.cls,trait:t.trait}),e.vip.length>4&&e.vip.shift());const D=t.bought.length>0||u.length>0,O=e.day>=10?3:2,I=D&&o.reach>=O;if(i&&(I&&(i.streak++,i.grow=Math.pow(1+oi,i.streak)-1,i.streak===3&&!i.champ&&(m=!0),i.streak>=si&&!i.champ&&!e.champ&&(i.champ=!0,i.status="sealed",i.sealedDay=e.day,e.champ={rid:i.rid,sealedDay:e.day,returned:!1,returnDay:0,win:!1,dead:!1},k=!0,M(e,{k:"exped",t:`封存候补冠军：${Tt(i)}`,v:0,who:Z,note:"第 28 天归来决战深渊"}))),i.status==="active"&&Rs(e,i,s)),o.champWin&&e.champ?(e.champ.win=!0,M(e,{k:"exped",t:"踏穿第 10 层 · 深渊之心！",v:0,who:Z})):o.champLose&&e.champ&&M(e,{k:"exped",t:`决赛止步第 ${o.reach} 层`,v:0,who:Z}),t.teaServed&&X(e,"A4")&&(e.cash+=25,a(1,"赏金茶座老客返场致谢"),M(e,{k:"misc",t:"赏金茶座老客生还茶钱打赏",v:25,who:Z})),t.trait==="自负"&&t.veraInvited&&((j=e.salon)!=null&&j.unlocked)){const N=Math.max(45,Math.round(t.spent*.35));e.cash+=N,e.salon.vipRebateTotal+=N,M(e,{k:"misc",t:"🏮 绯红阁「护花榜一大哥」沙龙分成回扣",v:N,who:Z})}if(i&&i.streak>=3&&un(e,"streak",i.rid),t.intel&&!t.intel.fake&&ve[t.trait].tipster){const N=((Q=pe[he(t.intel.floor,1,10)-1])==null?void 0:Q.drop)??0;p=Math.round(N*Jn),p>0&&(e.cash+=p,e.nextPurseBonus=.1,M(e,{k:"drop",t:`精明按图索骥分红（${t.intel.floor} 层）`,v:p,who:Z,note:"下位来客钱袋 +10%"}))}}if(t.cls==="盗贼"){const P=he(o.reach||1,1,o.open),D=Math.max(.45,.65-(P-1)*.03);s()<D&&qs(e,P)!==null&&(v=P,M(e,{k:"intel",t:`盗贼顺手摸回 ${P} 层情报`,v:0,who:Z}))}if(X(e,"B2")){const P=o.fled?Ce.fleeIntel:Ce.liveIntel,D=he(o.target||1,1,o.open);s()<P&&qs(e,D)!==null&&($=D,M(e,{k:"intel",t:`线人网传回 ${D} 层情报`,v:0,who:Z}))}}else{t.result="dead",t.deadFloor=o.deadFloor,q=Qa(e,t,o.deadFloor,t.bought,s),t.trait==="精明"&&i&&!i.known&&(Wt(e,t),g=i.name);const P=pe[o.deadFloor-1];let D=P.drop;if(((W=e.dayEvent)==null?void 0:W.kind)==="gargoyle_bounty"&&o.deadFloor===2&&(D+=35),((re=e.dailyFlavor)==null?void 0:re.fx)==="fog_drop"&&o.deadFloor>=2&&(D+=10),X(e,"C4")&&o.deadFloor>=2&&(D+=30,s()<.45)){const me=Y(["c1","c2","c3"],s),ue=U[me];if(ue){const be=++e.uidSeq;e.inv[be]={uid:be,id:ue.id,dur:ue.dur,fake:0,out:!1,origin:"recovered",boughtDay:e.day,recycledCount:1},e.seenW[ue.id]=!0,M(e,{k:"drop",t:`地下验尸房拆出免费【${ue.name}】`,v:0,who:Z,journalOnly:!0})}}const O=(Ms(e,"blood_moon")?1.4:1)*((de=(te=e.gollum)==null?void 0:te.gear)!=null&&de.g_lockpick?1.25:1)*(Bt(e.day)==="reckoning"?1.25:1);f=Math.round(D*O),e.cash+=f,e.gollum&&e.gollum.totalDrags++,n&&(n.totalDragsAllTime=(n.totalDragsAllTime??0)+1),M(e,{k:"drop",t:`倒在 ${o.deadFloor} 层（${P.name}）`,v:f,who:we(e,t)}),i&&(i.dead=!0,i.status="dead",i.streak=0,i.grow=0,i.deadFloor=o.deadFloor,i.gear=[],e.champ&&e.champ.rid===i.rid&&(e.champ.dead=!0));const N=!(o.deadFloor===1&&e.day>5)||!!((ge=(ie=e.gollum)==null?void 0:ie.gear)!=null&&ge.g_sack)&&s()<.7,oe=t.bought.some(me=>{var ue;return(((ue=e.inv[me])==null?void 0:ue.fake)??0)>0}),ne=t.bought.length+u.length>0,ce=i!=null&&i.known?i.name:`${t.cls}·${t.trait}`;for(const me of t.bought){const ue=e.inv[me];if(!ue)continue;if(!N){delete e.inv[me],h.push(me);continue}const be=U[ue.id],Le=(be==null?void 0:be.perk)==="cursed_axe"?1:0,tt=je(e)&&((J=e.gollum)==null?void 0:J.pawTask)==="guard_loot"&&s()<.45,Gs=ue.mod==="wax"||e.originStyle==="blade_smith"&&!!(be&&be.q>=3)||tt;if(ue.out=!1,ue.origin="recovered",ue.recycledCount=(ue.recycledCount??0)+1,Gs||(ue.dur-=(ue.fake>0?2:1)+Le),ue.dur<=0)delete e.inv[me],h.push(me);else{d.push(me);const kt=Pa(e,me,ce,n);kt&&(x=kt)}}t.bought=[],!(t.intel&&t.intel.fake)&&!oe&&(o.deadFloor>=4?a(2,`死在第 ${o.deadFloor} 层，街坊称赞你家家伙够硬`):o.deadFloor>=2&&ne&&a(1,`倒在第 ${o.deadFloor} 层，大伙只道他艺不如人`)),(se=t.intel)!=null&&se.fake&&ve[t.trait].careExpose&&!t.veraInvited&&(vt(e,le.stainIntel),a(Ko,"假纸条从谨慎尸身上被翻出"));const ae=qs(e,o.deadFloor);if(ae!==null)b=o.deadFloor,c=ae;else{const me=Ta(e,o.deadFloor,s);y=me.goldEarned,C=me.synthFloor}(xe=e.darkBounty)!=null&&xe.active&&!e.darkBounty.done&&o.deadFloor>=2&&(L=e.darkBounty.reward,e.darkBounty.done=!0,e.cash+=L,M(e,{k:"event",t:"地下暗花黑单赏金兑现",v:L,who:we(e,t)})),lr(e,t.cls);const ke=cr(e,o.deadFloor,oe,n,s);ke&&(R=ke)}if(t.loanDeal&&(o.alive?(e.cash+=t.loanDeal.amount,G={paid:t.loanDeal.amount,note:`活着归还高利贷本息 +${t.loanDeal.amount}G！`},M(e,{k:"loan",t:`收回赊账高利贷（${t.loanDeal.goodsName}）`,v:t.loanDeal.amount,who:Z})):(e.cash+=t.loanDeal.collateral,G={paid:t.loanDeal.collateral,note:`人没了，祖传抵押物变现 +${t.loanDeal.collateral}G！`},M(e,{k:"loan",t:"没收死者高利贷抵押物",v:t.loanDeal.collateral,who:Z}))),o.champWin){const P=Qe(e,n,"clue_abyss");P&&(E=P)}const T=(o.alive&&!o.fled?t.bought:d).map(P=>{var D,O;return(O=U[((D=e.inv[P])==null?void 0:D.id)??""])==null?void 0:O.name}).filter(Boolean).join("、")||"那件装备";let H="",B="",F=null;if(o.alive)o.champWin?(H="「见鬼……你卖了三十天的死人，最后居然真靠一个活人把深渊走穿了！」",B="两只小咕噜蹲在后门石阶上发呆 —— 今晚它们不用拖麻袋了。"):o.escaped?(H="「切，那张传送卷轴真叫他逃命成功了……人没死，货也没掉。」",B="小咕噜扑了个空 —— 他化作一道蓝光直接溜回了大街。",F="传送卷轴在致命一击前救了他，装备完好保住，但今天没捞着尸体掉落。"):o.fled?(H="「滑得像条泥鳅！这盗贼见势不妙直接跑了，好歹留下一半家伙。」",B=d.length>0?`小咕噜在塔门口捡回了他逃命时甩掉的【${T}】（耐久已损耗）。`:"小咕噜在塔门口只捡回几片碎铁屑——他逃命时把货全磕烂了。",F="盗贼打不过第二关必然脚底抹油 —— 卖他货别指望他死，图的是他摸回的情报。"):(H=t.bought.length>0?`「坏了！他居然大摇大摆活着走出了高塔……你卖给他的【${T}】正稳稳挎在他腰间，这件本能循环卖三次的摇钱树，彻底没法回收了！」`:"「哼，这家伙毫发无伤地活着出来了 —— 虽说没亏装备，可也没捞着半枚尸体掉落。」",B=t.bought.length>0?`两只小咕噜在后门搜了一整圈，空着手挠头回来 —— 它们翻遍塔底，根本没找着你卖给他的【${T}】！`:"两只小咕噜在后门干等了半宿，空手溜了回来。",t.intel&&!t.intel.fake?F="掌柜嘀咕：「啧……难道是因为我刚才卖了他真情报，让他提前看穿凶险、太早见好就收了？」":t.trait==="精明"?F="掌柜嘀咕：「不对劲……难道是因为这家伙太精明了？打完够得着的那一层就立刻掉头，绝不贪下一步！」":t.trait==="谨慎"?F="掌柜嘀咕：「坏了，这谨慎鬼步步为营，没受半点忽悠根本不会往深处送死！」":t.cls==="守卫"?F="掌柜嘀咕：「见鬼！这铁桶一样的守卫皮也太厚了，举着盾硬顶根本打不死，下回真不该卖他好甲！」":F="掌柜嘀咕：「失算了……难道是我这批货卖得太实在、把他武装得太结实，反倒让他活着跑了？」");else{const P=((_e=pe[o.deadFloor-1])==null?void 0:_e.name)??"高塔怪物",D=o.deadFloor===1&&e.day>5,O=[`「唉，好可惜啊……多精神一小伙，怎么就没躲开${P}那一巴掌呢？」（顺手把 ${f}G 扫进抽屉）`,"「死得好惨啊……啧啧，还好卖他的家伙没崩口，擦擦灰下位客人接着卖。」","「真令人痛心！愿他在塔底安息 —— 小咕噜，动作麻利点，靴子里的铜板也抖出来。」",`「太惨了，连声呼救都没传出来……不过这趟掉落 ${f}G 倒挺实在。」`];H=Y(O,s),B=D?"他倒在第 1 层门口离大街太近，两只小咕噜没敢凑近 —— 抬尸人顺手把你的货摸走了。":d.length>0?`两只小咕噜咧着嘴把麻袋拖进后门，利索地扒回【${T}】并抖出 ${f}G！`:`两只小咕噜把麻袋拖进后门抖出 ${f}G，可惜他身上的货已经彻底碎了。`}const _={customerOid:t.oid,alive:o.alive,fled:o.fled,escaped:o.escaped,reach:o.reach,target:o.target,deadFloor:o.deadFloor,openFloors:o.open,steps:o.steps,dropGold:f,recoveredUids:d,destroyedUids:h,consumedItemNames:u,gainedIntelFloor:b,gainedIntelIdx:c,tipGold:p,repChanges:r,champFinal:o.champFinal,champWin:o.champWin,champLose:o.champLose,champHint3:m,champSealed:k,sharpRevealedName:g,thiefIntelFloor:v,informantIntelFloor:$,flavorLine:H,gollumReport:B,causeGuess:F,overflowGold:y||void 0,scrapSynthFloor:C,weaponAwakened:x,loanSettled:G,bountyPaid:L||void 0,clueFound:E,lastWords:q,monsterSacrificeReward:R},A=wa(e,_,n);return A&&(_.betResult=A),e.stats||(e.stats={sent:0,killed:0,fled:0,survived:0,fakesSold:0,maxSingleDeal:0,maxSingleBetWin:0,mostLethalWeapon:null}),e.stats.sent++,_.alive?_.fled||_.escaped?e.stats.fled++:e.stats.survived++:(e.stats.killed++,t.cls==="盗贼"&&(e.stats.thiefKilled=(e.stats.thiefKilled??0)+1),t.loanDeal&&_.recoveredUids.length>0&&(e.stats.loanDeadRecovered=(e.stats.loanDeadRecovered??0)+1)),_}function Gr(e,t,s){const n=Qo(e);if(e.brokerUsedToday>=n)return{ok:!1,err:`今日已补满 ${n} 条`};if(t>Te(e.day))return{ok:!1,err:"该层尚未开放"};if(e.codex[t]||(e.codex[t]=[!1,!1,!1]),e.codex[t][s])return{ok:!1,err:"已有该条情报"};const o=sn(t);return e.cash<o?{ok:!1,err:`金币不足（需 ${o}G）`}:(e.cash-=o,e.codex[t][s]=!0,e.brokerUsedToday++,M(e,{k:"intel",t:`情报商补缺（${t} 层）`,v:-o}),{ok:!0})}function Br(e,t,s=!1){if(!ys(e,t))return{ok:!1,err:"该层三条情报尚未集齐"};if(e.volumes[t])return{ok:!1,err:"已装订成册"};const n=X(e,"B3")?0:Ys;return e.cash<n?{ok:!1,err:`装订需 ${n}G 火漆纸墨费`}:(e.cash-=n,e.volumes[t]=!0,s&&(e.volSealBonus||(e.volSealBonus={}),e.volSealBonus[t]=!0),M(e,{k:"vol",t:`装订《${pe[t-1].name}攻略》整册${n===0?"（消息铺免工费）":""}`,v:-n,journalOnly:n===0}),z(e,1,`装订《${pe[t-1].name}攻略》整册，口碑传开`),{ok:!0,cost:n})}function Ln(e,t){const s=Xs[t];return s?e.day<s.day?`第 ${s.day} 天起可建`:s.repMin!==void 0&&e.rep<s.repMin?`需风评 ≥ ${s.repMin}（现 ${Math.round(e.rep)}）`:s.repMax!==void 0&&e.rep>s.repMax?`需风评 ≤ ${s.repMax}（现 ${Math.round(e.rep)}）`:"":"无效设施"}function Dr(e,t,s){const n=Xs[t];if(!n)return{ok:!1,err:"无效设施"};if(X(e,t))return{ok:!1,err:"已建成"};const o=Ln(e,t);if(o)return{ok:!1,err:o};const i=eo(n.cost,s);return e.cash<i?{ok:!1,err:`金币不足（还差 ${i-Math.round(e.cash)}G）`}:(e.cash-=i,e.up[t]=!0,e.upSpent+=i,M(e,{k:"up",t:`修建后屋 · ${n.name}`,v:-i}),{ok:!0})}function Er(e,t,s){const n=Xs[t];if(!n||!X(e,t))return{ok:!1,back:0};const o=eo(n.cost,s),i=Math.round(o*en(e));return delete e.up[t],e.cash+=i,e.upSpent=Math.max(0,e.upSpent-i),M(e,{k:"up",t:`拆卖后屋 · ${n.name}`,v:i}),{ok:!0,back:i}}function Ar(e){const t=Zt(e);let s=0;for(const n of fe(e)){const o=U[n.id];o&&(s+=Math.round(o.cost*t))}return s}function Pr(e){const t=fe(e);if(!t.length)return{count:0,goldEarned:0};const s=Zt(e);let n=0;for(const o of t){const i=U[o.id];i&&(n+=Math.round(i.cost*s)),delete e.inv[o.uid]}return e.cash+=n,M(e,{k:"pawn",t:`存货 ${t.length} 件折价变现`,v:n}),z(e,le.pawn,"清仓甩货给行商"),{count:t.length,goldEarned:n}}function Rr(e){const t=fe(e);return t.length?(t.sort((s,n)=>{var o,i;return(((o=U[s.id])==null?void 0:o.cost)??0)-(((i=U[n.id])==null?void 0:i.cost)??0)}),Gn(e,t[0].uid)):{ok:!1,goldEarned:0}}function Gn(e,t){const s=e.inv[t];if(!s||s.out)return{ok:!1,goldEarned:0};const n=U[s.id],o=n?Math.max(1,Math.round(n.cost*Zt(e))):1;return delete e.inv[t],e.cash+=o,M(e,{k:"pawn",t:`单件清仓【${(n==null?void 0:n.name)??"旧货"}】腾出货位`,v:o}),{ok:!0,name:(n==null?void 0:n.name)??"旧货",goldEarned:o}}function Uo(e,t=Math.random){if(e.repSettledDay===e.day)return[];e.repSettledDay=e.day,e.activeBet&&(e.cash+=e.activeBet.stake,M(e,{k:"bet",t:`打烊退还待开奖筹码（${e.activeBet.label}）`,v:e.activeBet.stake}),e.activeBet=null);for(const o of e.customers)o.done||(o.done=!0,o.result="refused",z(e,le.refuse,"打烊时冷落客人",we(e,o)));if(e.dayFake===0){if(e.cleanDays++,e.cleanDays>=le.cleanNeed){const o=xs(e.rep)>=4?le.cleanLow:le.clean;z(e,o,`连续 ${e.cleanDays} 天清白经营`)}}else e.cleanDays=0;$s(e,"C")>=le.cellarNeed&&z(e,le.cellar,"地窖炉火的异味飘出了门");const s=Oa(e,t),n=Ti(e);return n&&s.push(`🏮 ${n}`),e.phase="dayEnd",s}function Ir(e,t,s=Math.random){const n=e.dayEvent;if(!n||n.resolved)return{ok:!1,msg:"事件已处理"};if(n.resolved=!0,n.kind==="guild_inspect")return t==="accept"?e.cash<120?(z(e,-6,"凑不出工会巡查封口费"),{ok:!0,msg:"钱箱见底没凑出封口费，被巡查官记了一笔 · 风评 −6"}):(e.cash-=120,M(e,{k:"event",t:"打点工会巡查官",v:-120}),{ok:!0,msg:"塞了 120G 封口费，巡查官笑着合上了账本。"}):(z(e,-6,"硬扛工会巡查被贴告示"),{ok:!0,msg:"巡查官翻出几笔猫腻，在门口贴了警告 · 风评 −6"});if(n.kind==="mystery_box"){if(t==="decline")return{ok:!0,msg:"你摆摆手，抬尸人扛着铁箱走了。"};if(e.cash<85)return{ok:!1,msg:"金币不足 85G"};e.cash-=85;const o=ye.filter(a=>a.kind!=="item"&&a.q>=3&&a.q<=4&&!a.blackMarket),i=Y(o,s),r=++e.uidSeq;return e.inv[r]={uid:r,id:i.id,dur:i.dur,fake:0,out:!1},e.seenW[i.id]=!0,M(e,{k:"event",t:`开遗物箱得 ${i.name}`,v:-85}),{ok:!0,msg:`撬开铁箱！里面躺着一件完好的【${i.name}】（耐久 ${i.dur}）！`}}return n.kind==="rumor"?t==="decline"?{ok:!0,msg:"你懒得理会酒馆里的闲话。"}:e.cash<70?{ok:!1,msg:"金币不足 70G"}:(e.cash-=70,M(e,{k:"event",t:"雇吟游诗人传唱美名",v:-70}),z(e,6,"酒馆传唱好名声"),{ok:!0,msg:"花 70G 请诗人吹捧了一夜 · 风评 +6"}):{ok:!0,msg:"知道了"}}function Bn(e){var o;const t=dt(e.season),s=e.day===30&&((o=e.storyState)!=null&&o.finalRentDiscount)?.8:1,n=e.perkRentDiscount5?.95:1;return Math.round((Ft[e.day]??0)*Ns(e)*t*s*n)}function qr(e,t){const n=Bn(e)+e.debt,o=Math.ceil(e.day/5),i=e.debtTimes<Ot(e);if(t==="vera_blackmail"&&us(e)){const a=Math.round(n*.75);if(e.cash>=a)return Ai(e),e.cash-=a,e.debt=0,e.rep<=15&&e.stats&&(e.stats.darkLowRepSurvivedRent=!0),M(e,{k:"rent",t:`房租 75 折 · 亮出霍克绯红赊账条（第 ${o} / 6 期）`,v:-a,note:`原应缴 ${n}G，省下 ${n-a}G！`,journalOnly:!0}),{status:"paid",due:a,debtAfter:0}}let r=t==="vera_blackmail"?"pay":t;return r==="pay"&&e.cash<n&&(r=i?"owe":"seize"),r==="owe"&&!i&&(r="seize"),r==="pay"?(e.cash-=n,e.debt=0,e.rep<=15&&e.stats&&(e.stats.darkLowRepSurvivedRent=!0),M(e,{k:"rent",t:`房租 · 第 ${o} / 6 期`,v:-n,journalOnly:!0}),{status:"paid",due:n,debtAfter:0}):r==="owe"?(e.debt=Math.round(n*1.2),e.debtTimes++,z(e,-3,`拖欠第 ${o} 期房租`),M(e,{k:"rent",t:`欠租宽限 · 第 ${o} / 6 期`,v:0,note:`滚利至 ${e.debt}G（已用 ${e.debtTimes}/${Ot(e)} 次）`,journalOnly:!0}),{status:"owed",due:n,debtAfter:e.debt}):(M(e,{k:"rent",t:"交不出房租 · 店铺查封",v:0,journalOnly:!0}),e.ending="bust",e.phase="end",{status:"bust",due:n,debtAfter:n})}function jt(e,t=!1,s){var c,p;const n=De(e),o=at(e),i=!!((c=e.champ)!=null&&c.win&&!t),r=!t&&et(e)&&$s(e,"C")>=2&&((e.betProfitTotal??0)>=500||(((p=e.enshrined)==null?void 0:p.length)??0)>=1),a=ms(e,s),u=!t&&a>=4&&(s?s.totalSeasons>=1:!0),l=!t&&cn(e);let d;t||e.ending==="bust"?d="bust":l?d="crimson_sovereign":u?d="mastermind":i?d="champion":r?d="godfather":n>=22?d="abyss":o>=7?d="estate":e.cash>=6e3?d="buyout":d="plain",d==="crimson_sovereign"&&s&&dn(e)&&(s.trueVeraInviteUnlocked=!0,s.trueVeraInviteSeason=s.trueVeraInviteSeason??e.season),!t&&(d==="crimson_sovereign"||d==="champion"||d==="godfather"||d==="abyss")&&Qe(e,s,"clue_abyss"),e.ending=d,e.phase="end";const h=Ne.find(m=>m.id===d),f=h.legacyReward+(n>=15?1:0)+(o>=4?1:0),b=Math.round(f*ya(e));return{id:d,def:h,codexTotal:n,upTotal:o,legacyEarned:b}}const So="hd_v2_run",Dn="hd_v2_meta";function gt(){return{legacyPoints:0,totalSeasons:0,endings:{},perks:{},archive:[],seasonNum:1,museum:[],bloodCollection:{},secretClues:{},bestBetProfit:0,everAwakenedWeapon:!1,unlockedStyles:{classic:!0,fake_lord:!1,bookie:!1,blade_smith:!1},thirdGollumUnlocked:!1,veraUnlocked:!1,totalDragsAllTime:0,achievements:{},bestScore:0,bestGrade:void 0,uwOrdersAllTime:0,veraInvitedTraits:{},veraCounterTargets:{},pendingFortune:null,fortuneDraws:0,discoveredRules:{}}}function Fr(e){var r,a,u,l;const t=gt();if(!e)return t;const s=e.totalSeasons??0,n={classic:!0,fake_lord:!!((r=e.unlockedStyles)!=null&&r.fake_lord),bookie:!!((a=e.unlockedStyles)!=null&&a.bookie),blade_smith:!!((u=e.unlockedStyles)!=null&&u.blade_smith)};s>=1&&(n.fake_lord=!0),(e.bestBetProfit??0)>=600&&(n.bookie=!0),(e.everAwakenedWeapon||Array.isArray(e.museum)&&e.museum.length>0)&&(n.blade_smith=!0);const o=Array.isArray(e.museum)?e.museum:[],i={...e.bloodCollection??{}};for(const d of o){const h=i[d.id];(!h||d.kills>h.bestKills)&&(i[d.id]={id:d.id,name:d.name.replace(/^《嗜血·|》$/g,""),bestKills:Math.max(d.kills,(h==null?void 0:h.bestKills)??0),firstSeason:(h==null?void 0:h.firstSeason)??d.season??1,victims:(l=d.victims)!=null&&l.length?[...d.victims]:(h==null?void 0:h.victims)??[]})}return{...t,...e,perks:{...e.perks??{}},endings:{...e.endings??{}},archive:Array.isArray(e.archive)?e.archive:[],museum:o,bloodCollection:i,secretClues:{...e.secretClues??{}},bestBetProfit:e.bestBetProfit??0,everAwakenedWeapon:!!e.everAwakenedWeapon,unlockedStyles:n,thirdGollumUnlocked:!!e.thirdGollumUnlocked,veraUnlocked:!!e.veraUnlocked,totalDragsAllTime:e.totalDragsAllTime??0,achievements:{...e.achievements??{}},bestScore:e.bestScore??0,bestGrade:e.bestGrade,uwOrdersAllTime:e.uwOrdersAllTime??0,veraInvitedTraits:{...e.veraInvitedTraits??{}},veraCounterTargets:{...e.veraCounterTargets??{}},pendingFortune:e.pendingFortune??null,fortuneDraws:e.fortuneDraws??0,discoveredRules:{...e.discoveredRules??{}}}}function Or(e){var o,i,r,a,u,l,d,h,f,b,c,p,m,k,g,v,$,y,C,x,G,L,E,q;if(!e||e.version!==2)return null;const t=Pe(gt(),!!e.skipTutor),s={...t.gollum,...e.gollum??{},gear:{...((o=e.gollum)==null?void 0:o.gear)??{}}},n={...t,...e,gollum:s,contracts:Array.isArray(e.contracts)?e.contracts:[],enshrined:Array.isArray(e.enshrined)?e.enshrined:[],stockConds:e.stockConds??{},seenEncounters:e.seenEncounters??{},cluesThisRun:Array.isArray(e.cluesThisRun)?e.cluesThisRun:[],dailyFlavor:e.dailyFlavor??null,gollumAntic:e.gollumAntic??null,stats:{sent:((i=e.stats)==null?void 0:i.sent)??0,killed:((r=e.stats)==null?void 0:r.killed)??0,fled:((a=e.stats)==null?void 0:a.fled)??0,survived:((u=e.stats)==null?void 0:u.survived)??0,fakesSold:((l=e.stats)==null?void 0:l.fakesSold)??0,maxSingleDeal:((d=e.stats)==null?void 0:d.maxSingleDeal)??0,maxSingleBetWin:((h=e.stats)==null?void 0:h.maxSingleBetWin)??0,mostLethalWeapon:((f=e.stats)==null?void 0:f.mostLethalWeapon)??null},teaUsedToday:e.teaUsedToday??0,reforgeUsedToday:e.reforgeUsedToday??0,freeWaxUses:e.freeWaxUses??0,trophyBonusGold:e.trophyBonusGold??0,storyState:{roland:((b=e.storyState)==null?void 0:b.roland)??0,smith:((c=e.storyState)==null?void 0:c.smith)??0,landlord:((p=e.storyState)==null?void 0:p.landlord)??0,rolandPath:(m=e.storyState)==null?void 0:m.rolandPath,smithPath:(k=e.storyState)==null?void 0:k.smithPath,landlordPath:(g=e.storyState)==null?void 0:g.landlordPath,finalRentDiscount:(v=e.storyState)==null?void 0:v.finalRentDiscount},activeStoryBeat:e.activeStoryBeat??null,underworld:{...ko(),...e.underworld??{},humanCodex:{...(($=e.underworld)==null?void 0:$.humanCodex)??{}},orders:Array.isArray((y=e.underworld)==null?void 0:y.orders)?e.underworld.orders:[],floorWeakSold:{...((C=e.underworld)==null?void 0:C.floorWeakSold)??{}},floorRigged:{...((x=e.underworld)==null?void 0:x.floorRigged)??{}},floorBoosted:{...((G=e.underworld)==null?void 0:G.floorBoosted)??{}}},pressureEvent:e.pressureEvent??null,lastPressureDay:e.lastPressureDay,salon:{...ao(),...e.salon??{},triggeredBloodKeys:{...((L=e.salon)==null?void 0:L.triggeredBloodKeys)??{}},triggeredChampIds:{...((E=e.salon)==null?void 0:E.triggeredChampIds)??{}},secretCodex:{...((q=e.salon)==null?void 0:q.secretCodex)??{}}},reservedStockIds:Array.isArray(e.reservedStockIds)?[...e.reservedStockIds]:[],vanity:{...e.vanity??{}},crisis:e.crisis??null,pendingCrisis:e.pendingCrisis??null,rumorCooldownUntil:e.rumorCooldownUntil,rumorBacklashDay:e.rumorBacklashDay,scrapReforgedCount:e.scrapReforgedCount??0,perkRentDiscount5:!!e.perkRentDiscount5};return n.phase==="exped"&&(n.phase="counter"),n.season>=2&&(n.skipTutor=!0),n}function Nr(){try{if(typeof window>"u"||!window.localStorage)return gt();const e=window.localStorage.getItem(Dn);if(!e)return gt();const t=JSON.parse(e);return Fr(t)}catch{return gt()}}function Me(e){try{typeof window<"u"&&window.localStorage&&window.localStorage.setItem(Dn,JSON.stringify(e))}catch{}}function Ur(e){try{typeof window<"u"&&window.localStorage&&window.localStorage.setItem(So,JSON.stringify(e))}catch{}}function jo(){try{if(typeof window>"u"||!window.localStorage)return null;const e=window.localStorage.getItem(So);if(!e)return null;const t=JSON.parse(e);return Or(t)}catch{return null}}function xt(){try{typeof window<"u"&&window.localStorage&&window.localStorage.removeItem(So)}catch{}}function jr(e,t){const s=Yo.find(n=>n.id===t);return s?e.perks[t]?{ok:!1,err:"已拥有"}:e.legacyPoints<s.cost?{ok:!1,err:`传承点不足（需 ${s.cost} 点）`}:(e.legacyPoints-=s.cost,e.perks[t]=!0,Me(e),{ok:!0}):{ok:!1,err:"无效传承"}}const Hr=[{id:"cash",title:"上上签 · 横财私房袋",desc:"下季开局直接多揣 +90G 现银！"},{id:"intel",title:"中上签 · 酒馆漏风纸",desc:"下季开局白嫖 1 条 2–3 层怪物绝密情报！"},{id:"gear",title:"奇门签 · 货底顺手货",desc:"下季开局货架自带 1 把完好精良战锤！"},{id:"rep",title:"体面签 · 老街顺风牌",desc:"下季开局初始风评 +10（白道起跑）！"}];function zr(e,t=Math.random){if(e.legacyPoints<2)return{ok:!1,err:`传承点不足（需 2 点，当前 ${e.legacyPoints} 点）`};if(e.pendingFortune)return{ok:!1,err:`已抽中【${e.pendingFortune.title}】，开新局兑现后可再抽！`};e.legacyPoints-=2;const s=Y(Hr,t);return e.pendingFortune={...s},e.fortuneDraws=(e.fortuneDraws??0)+1,Me(e),{ok:!0,stick:s}}function Pe(e=gt(),t=!1,s="classic",n=[]){const o=e.perks.startCash?480:380,i={1:!0};e.perks.craftMastery&&(i[2]=!0),s==="fake_lord"&&(i[1]=!0,i[2]=!0,i[3]=!0);const r={};s==="bookie"&&(r.B0=!0);const a=e.seasonNum||1,u=a>=2||e.totalSeasons>=1,l={version:2,season:a,day:1,cash:o,rep:s==="fake_lord"?35:50,stain:0,cleanDays:0,dayFake:0,debt:0,debtTimes:0,uidSeq:0,rosterSeq:0,inv:{},codex:{},volumes:{},volSold:{},volFake:{},volBlab:{},intelSold:{},intelFake:{},intelBlab:{},fakeUnlocked:i,ban:{},customers:[],refuseFree:1,brokerUsedToday:0,up:r,upSpent:0,seenW:{},soldW:{},seenT:{},soldT:{},seenC:{},unlockedRows:{},roster:[],nameDeck:[],impDeck:[],vip:[],champ:null,lost:[],todayLost:0,ledger:[],journal:[],repLog:[],repSettledDay:0,dayEvent:null,triggeredEvents:{},nextPurseBonus:0,skipTutor:t||u||s!=="classic",tutDone:{},phase:"boot",ending:null,originStyle:s,contracts:[...n],activeBet:null,betSuspect:0,betPausedUntil:0,betAuditPending:!1,betProfitTotal:0,hotIntelFloor:0,intelScrap:0,morningEvent:null,reservedStockId:null,stockConds:{},dailyEncounter:null,seenEncounters:{},hypedGoodsId:null,darkBounty:null,intimidateUsedToday:!1,enshrined:[],gollum:{pawTask:"guard_loot",toothTask:"scout",gear:{},extraGreedTomorrow:!1,loudUsedToday:!1,freeBoostUid:null,scoutNote:"",totalDrags:0},actBanner:null,cluesThisRun:[],dailyFlavor:null,gollumAntic:null,stats:{sent:0,killed:0,fled:0,survived:0,fakesSold:0,maxSingleDeal:0,maxSingleBetWin:0,mostLethalWeapon:null},teaUsedToday:0,reforgeUsedToday:0,freeWaxUses:Object.keys(e.bloodCollection??{}).length>=3?1:0,trophyBonusGold:0,storyState:{roland:0,smith:0,landlord:0},activeStoryBeat:null,underworld:ko(),pressureEvent:null,lastPressureDay:-99,salon:ao(),reservedStockIds:[],vanity:{},crisis:null,pendingCrisis:null,scrapReforgedCount:0,perkRentDiscount5:!!e.perks.rentDiscount5};if(e.perks.startIntel&&(l.codex[2]=[!0,!1,!1],l.codex[3]=[!1,!0,!1]),e.pendingFortune){const d=e.pendingFortune;if(d.id==="cash")l.cash+=90;else if(d.id==="rep")l.rep=Math.min(100,l.rep+10);else if(d.id==="intel")l.codex[2]||(l.codex[2]=[!1,!1,!1]),l.codex[2][1]=!0;else if(d.id==="gear"){const h=U.w6,f=++l.uidSeq;l.inv[f]={uid:f,id:h.id,dur:h.dur,fake:0,out:!1,origin:"event",boughtDay:1,recycledCount:0},l.seenW[h.id]=!0}e.pendingFortune=null,Me(e)}if(s==="blade_smith"){const d=U.w6,h=++l.uidSeq;l.inv[h]={uid:h,id:d.id,dur:d.dur,fake:0,out:!1,origin:"bought",boughtDay:1,recycledCount:0},l.seenW[d.id]=!0}return l}function Wr(e,t){if(e.dayEvent=null,e.day<4||e.day===27||e.day===28||e.day%3!==1&&t()>.35)return;const s=ai.filter(o=>{if(e.day<o.minDay)return!1;const i=e.triggeredEvents[o.id]??-99;return!(e.day-i<7||o.kind==="guild_inspect"&&e.rep>=65&&$s(e,"C")===0||o.kind==="rumor"&&e.rep>=80)});if(!s.length)return;const n=Y(s,t);e.triggeredEvents[n.id]=e.day,e.dayEvent={id:n.id,title:n.title,desc:n.desc,kind:n.kind,resolved:n.kind==="discount"||n.kind==="rush"||n.kind==="gargoyle_bounty"||n.kind==="frost_wave"}}function ze(e,t,s=Math.random){var i;if(e.refuseFree=1,e.brokerUsedToday=0,e.ledger=[],e.repLog=[],e.dayFake=0,e.todayLost=0,e.nextPurseBonus=0,e.activeBet=null,e.intimidateUsedToday=!1,e.teaUsedToday=0,e.reforgeUsedToday=0,e.hypedGoodsId=null,e.darkBounty=null,e.gollum.loudUsedToday=!1,e.gollum.freeBoostUid=null,e.gollum.scoutNote="",Wr(e,s),e.hotIntelFloor=Ma(e,s),e.morningEvent=Ca(e,s),e.dailyFlavor=Wa(e,s),e.gollumAntic=Za(e,s),e.customers=ba(e,s),((i=e.dailyFlavor)==null?void 0:i.fx)==="sunny_first"&&e.customers.length>0&&(e.customers[0].purse=Math.round(e.customers[0].purse*1.12)),X(e,"A3")&&e.customers.length>0&&(e.customers[0].purse=Math.round(e.customers[0].purse*1.22),e.customers[0].vip=!0),X(e,"D3")&&e.enshrined.length>0){const r=e.enshrined.length*35;e.cash+=r,e.trophyBonusGold=(e.trophyBonusGold??0)+r,M(e,{k:"event",t:`镇店凶器展壁慕名瞻仰赏钱（${e.enshrined.length}件）`,v:r})}if(Na(e,t),rr(e,t),yo(e,s),Ci(e,t),Li(e,s),ir(e,s),e.activeStoryBeat=$n(e),e.pressureEvent=e.activeStoryBeat?null:wn(e,s),e.dailyEncounter=e.activeStoryBeat||e.pressureEvent?null:kn(e,s),Ya(e,s),je(e)&&e.gollum.toothTask==="scout"&&e.customers.length>0){const r=e.customers.find(a=>a.auditor);if(r)r.auditorFlagged=!0,e.gollum.scoutNote=`金牙压低嗓门：「掌柜当心！今天那位【${r.cls}·${r.trait}】衣领里别着商会铜牌，是暗访打假员！」`;else{const a=[...e.customers].sort((u,l)=>l.purse-u.purse)[0];e.gollum.scoutNote=`金牙蹲门廊瞅了一圈：「今天排队的【${a.cls}·${a.trait}】钱袋最鼓（约 ${a.purse}G），留件尖货宰他！」`}}let n=!1;!e.skipTutor&&e.day===2&&De(e)===0&&(e.codex[2]=[!0,!1,!1],n=!0);const o=_n(e,t,s);return e.morningStockIds=o.map(r=>r.id),e.phase="morning",{stock:o,giftIntel:n}}function Vr(e,t,s=Math.random){if(e.day===qt&&e.phase==="dayEnd")return e.phase="rent",{nextPhase:"rent"};if(e.day++,e.day>qt)return jt(e,!1,t),{nextPhase:"end"};if(Ft[e.day]&&e.day<qt)return e.phase="rent",{nextPhase:"rent"};const n=ze(e,t,s);return{nextPhase:"morning",stock:n.stock,giftIntel:n.giftIntel}}function Zr(e,t){var h,f;const s=jt(e,e.ending==="bust",t);t.endings[s.id]=!0,t.legacyPoints+=s.legacyEarned,t.totalSeasons++,t.unlockedStyles||(t.unlockedStyles={classic:!0,fake_lord:!1,bookie:!1,blade_smith:!1}),t.unlockedStyles.classic=!0,s.id!=="bust"&&(t.unlockedStyles.fake_lord=!0),(e.betProfitTotal>=600||t.bestBetProfit>=600)&&(t.bestBetProfit=Math.max(t.bestBetProfit,e.betProfitTotal),t.unlockedStyles.bookie=!0),(e.enshrined.length>0||t.everAwakenedWeapon)&&(t.everAwakenedWeapon=!0,t.unlockedStyles.blade_smith=!0);for(const b of e.cluesThisRun)t.secretClues[b]=!0;(h=e.underworld)!=null&&h.totalDeals&&(t.uwOrdersAllTime=(t.uwOrdersAllTime??0)+e.underworld.totalDeals),(f=e.salon)!=null&&f.secretCodex&&(t.veraCounterTargets||(t.veraCounterTargets={}),e.salon.secretCodex.sec_royal&&(t.veraCounterTargets.royal_levy=!0),e.salon.secretCodex.sec_tax&&(t.veraCounterTargets.tax_audit=!0),e.salon.secretCodex.sec_syndicate&&(t.veraCounterTargets.syndicate=!0),e.salon.secretCodex.sec_landlord&&(t.veraCounterTargets.landlord=!0));const n=zs(e,s.id,s.codexTotal);n.score>=(t.bestScore??0)&&(t.bestScore=n.score,t.bestGrade=n.grade);const o=e.champ?_t(e,e.champ.rid):void 0,i=!!(o&&Tt(o)==="陌生的");Zs(e,t,{endingId:s.id,isEnding:!0,champUnknownName:i});const r=e.season,a=t.archive.filter(b=>b.s!==r),u=e.journal.map(b=>({...b,s:r})),l=[...a,...u],d=Math.max(1,r-2);t.archive=l.filter(b=>(b.s??1)>=d),t.seasonNum=r+1,Me(t),xt()}const En="hd_tactile_enabled";function Ht(){try{return typeof window>"u"||!window.localStorage?!0:window.localStorage.getItem(En)!=="0"}catch{return!0}}function ks(e){try{typeof window<"u"&&window.localStorage&&window.localStorage.setItem(En,e?"1":"0")}catch{}}function rs(e){return String(e).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function Kr(e){return`
    <svg width="56" height="56" viewBox="0 0 64 64" aria-hidden="true">
      <!-- 收腰胡桃木刻刷柄（带木纹与挂绳孔） -->
      <path d="M47 6 C51 4 56 8 54 13 C50 21 41 28 33 35 L25 27 C32 19 39 10 47 6 Z"
            fill="#693e20" stroke="#160c06" stroke-width="2.4" stroke-linejoin="round"/>
      <path d="M46 11 C42 16 36 22 30 28" stroke="#996134" stroke-width="1.6" stroke-linecap="round" opacity="0.72"/>
      <circle cx="49.5" cy="10.5" r="1.8" fill="#211208" stroke="#c99a42" stroke-width="1"/>
      <!-- 锻造古铜金属箍圈 + 双铆钉 -->
      <path d="M25 27 L33 35 L26.5 41.5 L18.5 33.5 Z"
            fill="#b58d47" stroke="#160c06" stroke-width="2.3" stroke-linejoin="round"/>
      <path d="M22.5 31.5 L29.5 38.5" stroke="#edd08a" stroke-width="1.3" opacity="0.75"/>
      <circle cx="24" cy="34" r="1.1" fill="#2c1908"/>
      <circle cx="27.5" cy="37.5" r="1.1" fill="#2c1908"/>
      <!-- 分层浓密猪鬃刷毛束 -->
      <path d="M18.5 33.5 L26.5 41.5 C23 48 16.5 53.5 9.5 54.5 C7.2 54.8 5.5 53.2 6 50.8 C7.5 44 12.2 37.5 18.5 33.5 Z"
            fill="${e===1?"#45372a":e===2?"#d99e26":"#cf7f1e"}" stroke="#160c06" stroke-width="2.3" stroke-linejoin="round"/>
      <!-- 刷毛分叉细纹 -->
      <path d="M17.5 38 L10.5 47.5 M20.5 40.5 L13.5 50.5 M23 43.2 L17.5 51.2"
            stroke="#1d1109" stroke-width="1.25" stroke-linecap="round" opacity="0.58"/>
      <!-- 刷尖蘸满炭灰 / 浓稠暖金漆滴 -->
      <path d="M12.5 43.5 C15.2 44.8 17.6 47.2 18.2 50.2 C15 52.8 11.4 54.2 8.2 54.2 C6.8 53.8 6.2 52.4 6.7 50.6 C7.7 47.6 9.8 45.2 12.5 43.5 Z"
            fill="${e===1?"#6e5a46":e===2?"#f7d25b":"#f5b041"}"/>
      <path d="M9.6 49.4 C11 47.4 12.8 46.2 14.5 45.8" stroke="${e===1?"#a89680":"#fff3b8"}" stroke-width="1.8" stroke-linecap="round" opacity="0.9"/>
    </svg>`}function Yr(e){var xe,_e;if(typeof document>"u"){e.onComplete({craftBonus:0,remark:""});return}const t=qe[e.fakeLv],s=e.fakeLv===1?"lv-ash":e.fakeLv===2?"lv-gold":"lv-seal",n=e.fakeLv===1?"蘸炭灰刷出陈旧包浆":e.fakeLv===2?"亲手刷满厚实金漆":"刷满鎏金漆并落仿造名印",o=e.fakeLv===1?"#8c7a64":e.fakeLv===2?"#f5cb5c":"#f29e4c",i=Ui(e.goods.id),r=document.createElement("div");r.className="tactile-backdrop",r.setAttribute("role","dialog"),r.innerHTML=`
    <div class="tactile-card fake-bench ${s}">
      <div class="tactile-tag">暗 台 手 艺 · ${rs(t.name)}</div>
      <div class="tactile-title">给【${rs(e.goods.name)}】${rs(n)}</div>
      <div class="tactile-sub">按住货品表面顺着兵器走向反复涂刷，把铁皮彻底抹匀（工本费 ${e.cost}G）</div>
      <div class="fake-bench-stage" style="background-image:url('${ee(K.bgWoodDesk)}')">
        <div class="fake-bench-vignette"></div>
        <div class="fake-bench-canvas-wrap">
          <div class="fake-bench-base-item">
            ${Re(e.goods,0)}
          </div>
          <canvas class="fake-paint-canvas" width="220" height="220"></canvas>
          ${e.fakeLv===3?'<div class="fake-bench-mark">御 制</div>':""}
        </div>
        <div class="fake-bench-particles"></div>
        <div class="fake-bench-brush">${Kr(e.fakeLv)}</div>
        <div class="fake-bench-guide">🖌 按住兵器来回涂刷</div>
      </div>
      <div class="tactile-meter-wrap">
        <div class="tactile-meter-bar"><i class="tactile-meter-fill"></i></div>
        <span class="tactile-meter-pct">0%</span>
      </div>
      <div class="tactile-remark"></div>
      <div class="tactile-foot">
        <label class="tactile-skip-chk">
          <input type="checkbox" class="tactile-skip-input" />
          <span>老手免擦直出</span>
        </label>
        <div class="tactile-foot-btns">
          <button type="button" class="btn btn-ink-outline btn-sm tactile-cancel-btn">先不做了</button>
          <button type="button" class="btn btn-wood btn-sm tactile-instant-btn">⚡ 跳过本单</button>
        </div>
      </div>
    </div>
  `,document.body.appendChild(r),requestAnimationFrame(()=>r.classList.add("is-open"));const a=r.querySelector(".fake-bench-stage"),u=r.querySelector(".fake-bench-canvas-wrap"),d=r.querySelector(".fake-paint-canvas").getContext("2d"),h=r.querySelector(".fake-bench-brush"),f=r.querySelector(".fake-bench-guide"),b=r.querySelector(".fake-bench-particles"),c=r.querySelector(".tactile-meter-fill"),p=r.querySelector(".tactile-meter-pct"),m=r.querySelector(".tactile-remark"),k=r.querySelector(".tactile-skip-input"),g=220,v=document.createElement("canvas");v.width=g,v.height=g;const $=v.getContext("2d");let y=null,C=!1;const x=16,G=new Uint8Array(x*x),L=new Uint8Array(x*x);let E=0,q=0;const R=()=>{E=0;for(let P=3;P<x-3;P++)for(let D=3;D<x-3;D++)G[P*x+D]=1,E++};R();const Z=e.fakeLv===1?{base:"rgba(54, 41, 29, 0.34)",bristles:["rgba(32, 24, 18, 0.42)","rgba(92, 72, 48, 0.36)","rgba(128, 108, 82, 0.28)"]}:e.fakeLv===2?{base:"rgba(224, 174, 52, 0.44)",bristles:["rgba(248, 212, 92, 0.52)","rgba(255, 240, 168, 0.44)","rgba(176, 120, 22, 0.42)"]}:{base:"rgba(232, 164, 42, 0.48)",bristles:["rgba(255, 216, 98, 0.56)","rgba(255, 244, 186, 0.46)","rgba(186, 104, 24, 0.46)"]},T=(P=-1)=>{if(d){if(d.clearRect(0,0,g,g),d.globalCompositeOperation="source-over",d.drawImage(v,0,0),P>=0&&P<=1){d.save(),d.translate(g/2,g/2),d.rotate(.42);const D=-g*.95+P*(g*1.9),O=d.createLinearGradient(D-34,0,D+34,0);O.addColorStop(0,"rgba(255, 246, 206, 0)"),O.addColorStop(.5,e.fakeLv===1?"rgba(240, 224, 192, 0.72)":"rgba(255, 248, 212, 0.92)"),O.addColorStop(1,"rgba(255, 246, 206, 0)"),d.fillStyle=O,d.fillRect(D-34,-g,68,g*2),d.restore()}C&&y&&(d.globalCompositeOperation="destination-in",d.drawImage(y,12,12,g-24,g-24),d.globalCompositeOperation="source-over")}};if(i){const P=new Image;P.onload=()=>{y=P,C=!0;const D=document.createElement("canvas");D.width=x,D.height=x;const O=D.getContext("2d");if(O){O.drawImage(P,1,1,x-2,x-2);try{const I=O.getImageData(0,0,x,x).data,N=new Uint8Array(x*x);for(let oe=0;oe<x*x;oe++)(I[oe*4+3]??0)>28&&(N[oe]=1);G.fill(0),E=0;for(let oe=0;oe<x;oe++)for(let ne=0;ne<x;ne++){let ce=N[oe*x+ne]===1;if(!ce)for(let ae=-1;ae<=1&&!ce;ae++)for(let ke=-1;ke<=1&&!ce;ke++){const me=ne+ke,ue=oe+ae;me>=0&&me<x&&ue>=0&&ue<x&&N[ue*x+me]===1&&(ce=!0)}ce&&(G[oe*x+ne]=1,E++)}E<12&&R()}catch{R()}}T()},P.src=i}let H=!1,B=0,F=0,_=0,A=0,j=!1,Q=0;const W=()=>{r.classList.remove("is-open"),window.setTimeout(()=>r.remove(),170)},re=(P,D)=>{const O=u.getBoundingClientRect(),I=g/Math.max(1,O.width),N=g/Math.max(1,O.height);return{x:(P-O.left)*I,y:(D-O.top)*N}},te=(P,D,O)=>{const I=a.getBoundingClientRect(),N=P-I.left,oe=D-I.top;h.style.left=`${N.toFixed(1)}px`,h.style.top=`${oe.toFixed(1)}px`,h.style.transform=`translate(-16%, -82%) rotate(${O.toFixed(1)}deg)`},de=(P,D,O)=>{const I=a.getBoundingClientRect(),N=P-I.left,oe=D-I.top,ne=document.createElement("span");ne.className="brush-spark";const ce=O*14+(Math.random()-.5)*20,ae=(Math.random()-.5)*18-4;ne.style.left=`${N}px`,ne.style.top=`${oe}px`,ne.style.background=o,ne.style.setProperty("--sx",`${ce.toFixed(1)}px`),ne.style.setProperty("--sy",`${ae.toFixed(1)}px`),b.appendChild(ne),window.setTimeout(()=>ne.remove(),420)},ie=(P,D,O,I)=>{if(!$)return;const N=O-P,oe=I-D,ne=Math.hypot(N,oe);if(ne<1)return;const ce=-oe/ne,ae=N/ne;$.save(),$.lineCap="round",$.lineJoin="round",$.strokeStyle=Z.base,$.lineWidth=26,$.beginPath(),$.moveTo(P,D),$.lineTo(O,I),$.stroke(),[-11,-5.5,0,5.5,11].forEach((ue,be)=>{const Le=(Math.random()-.5)*2.2,tt=ue+Le;$.strokeStyle=Z.bristles[be%Z.bristles.length],$.lineWidth=be===2?4.4:2.6+be%2*1.1,$.beginPath(),$.moveTo(P+ce*tt,D+ae*tt),$.lineTo(O+ce*tt,I+ae*tt),$.stroke()}),$.restore();const me=Math.max(1,Math.ceil(ne/8));for(let ue=0;ue<=me;ue++){const be=P+N*ue/me,Le=D+oe*ue/me,tt=Math.floor(be/g*x),Gs=Math.floor(Le/g*x);for(let kt=-1;kt<=1;kt++)for(let Bs=-1;Bs<=1;Bs++){const Ds=tt+Bs,Es=Gs+kt;if(Ds<0||Ds>=x||Es<0||Es>=x)continue;const As=Es*x+Ds;G[As]===1&&L[As]===0&&(L[As]=1,q++)}}T()},ge=P=>{if(j)return;if(j=!0,H=!1,h.classList.remove("active"),k.checked&&ks(!1),P){W(),e.onComplete({craftBonus:0,remark:""});return}$&&($.fillStyle=Z.base,$.fillRect(0,0,g,g),T());const D=performance.now(),O=ce=>{const ae=(ce-D)/420;ae<=1?(T(ae),requestAnimationFrame(O)):T(-1)};requestAnimationFrame(O);const N=(Q?Date.now()-Q:3e3)<=4200,oe=N?.03:.015,ne=e.fakeLv===3?N?"鎏金刷得一气呵成、名印落定，连行家都得愣三秒！（识破率微降 3%）":"印泥红得正经，看着真像王室铁匠铺流出！（识破率微降 1.5%）":e.fakeLv===2?N?"刷毛匀得不留铁皮缝，灯影里简直金光逼人！（识破率微降 3%）":"远看金光闪闪，只要不拿刀背互砍就行！（识破率微降 1.5%）":N?"炭灰包浆抹得老道，一眼像刚从古墓掘出的传家宝！（识破率微降 3%）":"旧气透出来了，外行多半当它是把历经百战的老货！（识破率微降 1.5%）";r.classList.add("is-complete"),e.fakeLv===3?S.stamp():S.coin(),m.textContent=`✦ ${ne}`,m.classList.add("show"),window.setTimeout(()=>{W(),e.onComplete({craftBonus:oe,remark:ne})},660)},J=()=>{const P=E>0?q/(E*.72):0,D=_/620,O=Math.min(1,Math.min(P*1.15,P*.78+D*.28)),I=Math.round(O*100);c.style.width=`${I}%`,p.textContent=`${I}%`,O>.06&&f.classList.add("fade"),O>=1&&ge(!1)};a.addEventListener("pointerdown",P=>{var O;if(j)return;P.preventDefault(),H=!0,Q||(Q=Date.now());const D=re(P.clientX,P.clientY);B=D.x,F=D.y,(O=a.setPointerCapture)==null||O.call(a,P.pointerId),h.classList.add("active"),te(P.clientX,P.clientY,-8),ie(D.x-1,D.y-1,D.x+1,D.y+1),J()}),a.addEventListener("pointerenter",P=>{j||P.pointerType!=="mouse"||(h.classList.add("active"),te(P.clientX,P.clientY,-6))}),a.addEventListener("pointerleave",()=>{H||h.classList.remove("active")}),a.addEventListener("pointermove",P=>{if(j)return;if(!H){P.pointerType==="mouse"&&(h.classList.add("active"),te(P.clientX,P.clientY,-6));return}P.preventDefault();const D=re(P.clientX,P.clientY),O=D.x-B,I=D.y-F,N=Math.hypot(O,I);if(N<2.2)return;const oe=Math.max(-24,Math.min(24,O*.9));te(P.clientX,P.clientY,oe),ie(B,F,D.x,D.y),B=D.x,F=D.y,D.x>=10&&D.x<=g-10&&D.y>=10&&D.y<=g-10&&(_+=Math.min(N,42),_-A>155&&(A=_,S.page()),Math.random()<.65&&de(P.clientX,P.clientY,O>=0?1:-1),J())});const se=()=>{H=!1,h.classList.remove("active")};a.addEventListener("pointerup",se),a.addEventListener("pointercancel",se),(xe=r.querySelector(".tactile-cancel-btn"))==null||xe.addEventListener("click",()=>{var P;j||(j=!0,S.page(),W(),(P=e.onCancel)==null||P.call(e))}),(_e=r.querySelector(".tactile-instant-btn"))==null||_e.addEventListener("click",()=>{ge(!0)})}function Qr(e){var k,g;if(typeof document>"u"){e.onComplete({perfect:!1,remark:""});return}const t=document.createElement("div");t.className="tactile-backdrop",t.setAttribute("role","dialog"),t.innerHTML=`
    <div class="tactile-card wax-bench">
      <div class="tactile-tag">暗 室 封 缄 · 第 ${e.floor} 层 整 册</div>
      <div class="tactile-title">《${rs(e.monsterName)}攻略》火漆落印</div>
      <div class="tactile-sub">按住封口处滴满滚烫红蜡，涨至<b>金色虚线环</b>时松手重砸黄铜印章${e.cost>0?`（火漆工本 ${e.cost}G）`:"（消息铺免工本）"}</div>
      <div class="wax-stage" style="background-image:url('${ee(K.bgParchment)}')">
        <div class="wax-book-ribbon"></div>
        <div class="wax-book-lines">
          <span></span><span></span><span></span>
        </div>
        <div class="wax-target-ring" aria-hidden="true"></div>
        <div class="wax-puddle"></div>
        <div class="wax-emboss">黑</div>
        <div class="wax-brass-stamp" aria-hidden="true">
          <div class="wax-stamp-handle"></div>
          <div class="wax-stamp-base">黑</div>
        </div>
        <div class="wax-guide">👇 长按此处滴蜡 · 满环松手砸章</div>
      </div>
      <div class="tactile-remark"></div>
      <div class="tactile-foot">
        <label class="tactile-skip-chk">
          <input type="checkbox" class="tactile-skip-input" />
          <span>老手免封直出</span>
        </label>
        <div class="tactile-foot-btns">
          <button type="button" class="btn btn-ink-outline btn-sm tactile-cancel-btn">先不装订</button>
          <button type="button" class="btn btn-wood btn-sm tactile-instant-btn">⚡ 跳过本册</button>
        </div>
      </div>
    </div>
  `,document.body.appendChild(t),requestAnimationFrame(()=>t.classList.add("is-open"));const s=t.querySelector(".wax-stage"),n=t.querySelector(".wax-puddle"),o=t.querySelector(".wax-emboss"),i=t.querySelector(".wax-brass-stamp"),r=t.querySelector(".wax-guide"),a=t.querySelector(".tactile-remark"),u=t.querySelector(".tactile-skip-input");let l=!1,d=0,h=0,f=0,b=!1;const c=()=>{f&&cancelAnimationFrame(f),t.classList.remove("is-open"),window.setTimeout(()=>t.remove(),170)},p=()=>{if(!l||b)return;const v=(performance.now()-d)/1e3;if(h=Math.min(1.42,v*1.05),n.style.transform=`translate(-50%, -50%) scale(${Math.max(.14,h).toFixed(3)})`,n.style.opacity="1",s.classList.toggle("in-sweet-spot",h>=.68&&h<=1.12),h>=1.42){m();return}f=requestAnimationFrame(p)},m=()=>{if(!l||b)return;l=!1,b=!0,f&&cancelAnimationFrame(f),u.checked&&ks(!1);const v=h>=.68&&h<=1.12,$=v?"红蜡圆润发亮，外行看一眼就信了八分！（本册讲价容差 +6）":h<.68?"火漆印得略浅，看着倒更像地下流出的走私孤本！":"滚烫红蜡溢了半张封面，买主只当里头藏着天大机密！";i.classList.add("is-slamming"),s.classList.add("is-slammed"),v&&s.classList.add("is-perfect"),S.stamp(),window.setTimeout(()=>{o.classList.add("show"),a.textContent=`✦ ${$}`,a.classList.add("show")},140),window.setTimeout(()=>{c(),e.onComplete({perfect:v,remark:$})},760)};s.addEventListener("pointerdown",v=>{var $;b||(v.preventDefault(),l=!0,d=performance.now(),h=.14,r.classList.add("fade"),i.classList.add("is-lifted"),($=s.setPointerCapture)==null||$.call(s,v.pointerId),S.page(),f=requestAnimationFrame(p))}),s.addEventListener("pointerup",()=>m()),s.addEventListener("pointercancel",()=>m()),(k=t.querySelector(".tactile-cancel-btn"))==null||k.addEventListener("click",()=>{var v;b||(b=!0,S.page(),c(),(v=e.onCancel)==null||v.call(e))}),(g=t.querySelector(".tactile-instant-btn"))==null||g.addEventListener("click",()=>{b||(b=!0,u.checked&&ks(!1),c(),e.onComplete({perfect:!1,remark:""}))})}function Xr(e,t,s=!1){return e==="live"?s?"“哟？下这么重押他活着出来——掌柜今天良心发现真卖好货了？”":"“押他全身而退？行，咱拭目以待！”":s?`“嚯，推得这么干脆！押死第 ${t??1} 层——这单八成是您亲手配的破烂吧？”`:`“筹码落槽！第 ${t??1} 层开盘锁死，就等楼上抬人下来了。”`}function w(e){return String(e).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;")}const Jr=["①","②","③","④","⑤","⑥","⑦","⑧","⑨","⑩","⑪","⑫"];function el(e){const t=yr(e),s=t.length?`
      ${t.map((n,o)=>`
          <div class="card">
            <b>${Jr[o]??`${o+1}.`} ${n.title}</b><br>
            <span class="dim-note">${n.body}</span>
          </div>`).join("")}
      <div class="rules-foot-note">铺子越做越深，尚未踏足的门道会在日后自然落笔入册。</div>
    `:`
      <div class="rules-empty-sheet">
        <div class="rules-empty-quill">✒</div>
        <div class="rules-empty-head">尚 未 落 笔</div>
        <p class="rules-empty-desc">
          刚盘下这间锁妖塔脚下的旧铺子，店规还是一张空白账页。<br>
          待你推门开张，每踩过一道门槛、摸透一门营生，掌柜自会亲笔添进册中。
        </p>
      </div>
    `;return`
    <div class="modal-card parchment-book">
      <div class="book-ribbon"></div>
      <div class="modal-tag">掌 柜 店 规</div>
      <div class="modal-title">${t.length?`已录下 ${t.length} 条黑店门道`:"一纸空白的掌柜手记"}</div>
      <div class="modal-body">
        ${s}
      </div>
      <div class="btn-row">
        <button class="btn btn-ink-outline btn-sm" style="flex:0.65" data-open-overlay="settings">⚙ 游戏设置</button>
        <button class="btn btn-main btn-sm" style="flex:1.35" data-close-overlay>合上手记</button>
      </div>
    </div>
  `}function tl(e){const t=xs(e.rep),s=ws(e),n=et(e),o=ka(e),i=St.map((r,a)=>`
      <div class="lg-row" style="${a===t?"background:rgba(212,173,54,.16);padding:5px 6px;border-radius:5px":""}">
        <span><b style="color:${r.color}">${r.min}+ ${r.name}</b></span>
        <span class="dim-note">客${r.cust} · 进${r.buy} · 钱袋×${r.pk}</span>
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
        ${i}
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
  `}function sl(e,t){const s=[...e.journal.map(o=>({e:o,s:e.season})),...t.archive.map(o=>({e:o,s:o.s??1}))];let n="";if(!s.length)n='<div class="card" style="text-align:center;color:var(--mut);padding:26px 12px">账本还是空的。<br>开门做两单，这里就会有字。</div>';else{const o=new Map;for(const a of s){const u=`${a.s}:${a.e.d}`;o.has(u)||o.set(u,{s:a.s,d:a.e.d,items:[]}),o.get(u).items.push(a.e)}const i=[...o.values()].sort((a,u)=>u.s-a.s||u.d-a.d),r=i.some(a=>a.s===e.season&&a.d===e.day);n=i.map((a,u)=>{const l=a.s<e.season,d=a.s===e.season&&a.d===e.day,h=d||!r&&u===0;let f=0,b=0;for(const p of a.items)f+=p.v,b+=p.r;const c=a.items.map(p=>{const m=ri[p.k]??"杂项",k=`${p.who?`${p.who} · `:""}${p.t}${p.note?`（${p.note}）`:""}`,g=p.k==="rep"?`<b class="${p.r>=0?"grn":"red"}">${p.r>=0?"+":""}${Math.round(p.r*10)/10}</b>`:p.v===0?'<b class="dim-note">—</b>':`<b class="${p.v>0?"grn":"red"}">${p.v>0?"+":"−"}${Math.abs(Math.round(p.v))}G</b>`;return`<div class="lg-row"><span class="badge q1">${m}</span><span style="flex:1;min-width:0;font-size:12px">${w(k)}</span>${g}</div>`}).join("");return`
          <details class="journal-day ${h?"today":""}" ${h?"open":""}>
            <summary class="journal-day-head">
              <span class="jd-title">
                <span class="jd-chevron">▸</span>
                <b class="gold">${l?`第 ${a.s} 季 · `:""}第 ${a.d} 天</b>
                ${d?'<span class="badge fresh">今日</span>':""}
              </span>
              <span class="jd-sum">
                ${a.items.length}笔 · <b class="${f>=0?"grn":"red"}">${f>=0?"+":"−"}${Math.abs(Math.round(f))}G</b> · 誉${b>=0?"+":""}${Math.round(b*10)/10}
              </span>
            </summary>
            <div class="journal-day-body">${c}</div>
          </details>`}).join("")}return`
    <div class="modal-card parchment-book modal-tabbed">
      <div class="book-ribbon"></div>
      <div class="modal-tag">经 营 账 本</div>
      <div class="modal-title">逐笔买卖与风评流水</div>
      <div class="dim-note" style="font-size:12px;margin:-4px 0 8px">默认仅展开当日流水，点按往日条目可翻开细查</div>
      <div class="modal-body">${n}</div>
      <div class="btn-row"><button class="btn btn-stamp" data-close-overlay>合上账本</button></div>
    </div>
  `}function ol(e,t,s,n=null){var p,m,k,g;const o=!!((p=e.underworld)!=null&&p.unlocked),i=!!((m=e.salon)!=null&&m.unlocked),r=s==="human"&&!o||s==="secret"&&!i?"weapon":s,a=[["weapon","货品"],["monster","怪物"],["people","客谱"],["blood","凶器"],["lore","见闻"]];o&&a.push(["human","死穴"]),i&&a.push(["secret","暗档"]);const u=a.map(([v,$])=>{const y=r===v;let C="";return n==="to_monster"?C=v==="monster"?"tut-spotlight pulse":v==="weapon"?"":"tut-dim":n==="to_people"?C=v==="people"?"tut-spotlight pulse":v==="weapon"||v==="monster"?"":"tut-dim":n==="done_close"&&(C=v==="weapon"||v==="monster"||v==="people"?"":"tut-dim"),`<div class="tab ${y?"on":""} ${v==="human"?"human-codex-tab":""} ${v==="secret"?"secret-codex-tab":""} ${C}" data-codex-tab="${v}" style="padding:6px 0;font-size:12px">${n==="to_monster"&&v==="monster"||n==="to_people"&&v==="people"?"👆":""}${$}</div>`}).join(""),l=n==="to_monster"?`<div class="codex-tut-banner">
           <b>📖 图鉴导览 1/3 · 【货品】页签</b><br>
           这里记录所有武器、护甲与消耗品的<b>攻防数值、属性特技与参考底价</b>，进货选品和定价心里都有底！<br>
           <span class="gold">👉 接下来请点击上方高亮的【怪物】页签</span>
         </div>`:n==="to_people"?`<div class="codex-tut-banner">
             <b>📖 图鉴导览 2/3 · 【怪物】页签</b><br>
             客人阵亡后扒回的<b>楼层怪物弱点、抗性与必杀机制</b>都会汇总于此！第 2 天起还能拿这些情报卖钱、装订成册！<br>
             <span class="gold">👉 接下来请点击上方高亮的【客谱】页签</span>
           </div>`:n==="done_close"?`<div class="codex-tut-banner">
               <b>📖 图鉴导览 3/3 · 【客谱】页签</b><br>
               随时翻查 <b>5 大职业装备槽/绝技</b> 与 <b>4 种性格脾气</b>（谁不验货、谁爱砍价、谁最容易冲深层送死一目了然）！<br>
               <span class="gold">✔ 核心三页已全部认识！点击底部高亮的【合上图鉴】即可打烊结算</span>
             </div>`:"";let d="";if(r==="weapon")d=[["武 器",ds],["护 甲",zo],["消 耗 品",Wo]].map(([$,y])=>{const C=y.map(x=>{if(!e.seenW[x.id])return'<div class="lg-row" style="opacity:.45"><span>？？？</span><span class="dim-note">未见过</span></div>';const G=e.soldW[x.id]??0,L=x.kind==="item"?x.desc:`${x.kind==="weapon"?`攻 ${x.atk}`:`防 ${x.def}`} · ${x.cls.join("/")}${x.el!=="无"?` · ${x.el}`:""} · 进价 ${x.cost}G`;return`
              <div class="item-row" style="cursor:default;margin-bottom:5px;padding:7px 8px">
                <div class="ic-box q${x.q}">${Re(x,0)}</div>
                <div class="item-mid">
                  <div class="item-name">${w(x.name)} ${G?`<span class="badge q5">卖过 ${G} 次</span>`:""}</div>
                  <div class="item-meta">${w(L)}</div>
                </div>
              </div>`}).join("");return`<div class="card"><div class="rb-top" style="margin-bottom:6px"><span class="gold">${$}</span></div>${C}</div>`}).join("");else if(s==="monster"){const v=Te(e.day),$=Qo(e),y=Math.max(0,$-e.brokerUsedToday),C=e.intelScrap??0;d=`<div class="card" style="padding:8px 10px;margin-bottom:8px">
         <div class="rb-top"><span>已收录 <b class="gold">${De(e)} / 30</b> 条 · 开放至 <b>${v}F</b></span><span class="dim-note">${ot(e)?"":`可补 ${y} 条`}</span></div>
         <div class="dim-note" style="margin-top:3px">溢出遗书残页：<b class="gold">${C} / 3</b>（满 3 份自动拼出 1 条已开放高层新情报）${e.hotIntelFloor?` · 今日热销 <b class="red">${e.hotIntelFloor}F ×1.4</b>`:""}</div>
       </div>`+pe.map(x=>{const G=e.codex[x.floor]??[!1,!1,!1],L=G.filter(Boolean).length;if(x.floor>v)return`<div class="card" style="opacity:.5"><div class="rb-top"><span>${x.floor}层 · ${x.name}</span><span class="dim-note">未开放</span></div></div>`;const E=x.intel.map((T,H)=>{if(G[H])return`<div class="lg-row"><span class="badge q3">${T.tag}</span><span style="flex:1;font-size:12px">${w(T.short)} — <span class="dim-note">${w(T.detail)}</span></span></div>`;const B=sn(x.floor),F=!ot(e)&&y>0&&e.cash>=B;return`
              <div class="lg-row">
                <span class="badge q1">${T.tag}</span>
                <span class="dim-note" style="flex:1">？？？</span>
                ${ot(e)?"":`<button class="btn btn-gold-outline btn-sm" style="width:auto;padding:3px 8px;font-size:12px" data-broker="${x.floor}-${H}" ${F?"":"disabled"}>${y<=0?"明日再来":`补 ${B}G`}</button>`}
              </div>`}).join(""),q=L===2?'<span class="badge rec">只差 1 条即可封册！</span>':"",R=X(e,"B3")?0:Ys,Z=ys(e,x.floor)?e.volumes[x.floor]?`<div class="dim-note" style="margin-top:6px;color:var(--gold)">✓ 已装订《${x.name}攻略》整册（单条已封存）</div>`:`<button class="btn btn-gold-outline btn-sm" style="margin-top:6px" data-bind-vol="${x.floor}" ${e.cash<R?"disabled":""}>装订为《${x.name}攻略》整册（${R>0?`火漆费 ${R}G`:"消息铺免工费"}）</button>`:"";return`
          <div class="card" style="${L===2?"border-color:var(--gold)":""}">
            <div style="display:flex;align-items:center;gap:8px;margin-bottom:6px">
              ${Nt(x.floor)}
              <div style="flex:1">
                <div class="rb-top"><span>${x.floor}层 · ${x.name} ${q}</span><span class="gold">${L}/3</span></div>
                <div class="dim-note">威胁 T${x.T} / 杀伤 K${x.K} · 掉落 ${x.drop}G</div>
              </div>
            </div>
            ${E}
            ${Z}
          </div>`}).join("")}else if(s==="people"){const v=e.roster.filter(x=>x.recorded).slice().reverse(),$=v.length?v.map(x=>{const G=Tt(x),L=x.dead?`<span class="red">倒在第 ${x.deadFloor} 层</span>`:x.champ?'<span class="gold">已封存 · 第 28 天决战归来</span>':`出征 ${x.visits} 次 · 连胜 ${x.streak}/5`;return`
              <div class="card" style="${x.dead?"opacity:.65;border-left:3px solid var(--red)":x.champ?"border-color:var(--gold)":""}">
                <div style="display:flex;align-items:center;gap:9px">
                  ${wt(x.cls,x.trait,38)}
                  <div style="flex:1;min-width:0">
                    <div style="font-weight:700;${x.dead?"text-decoration:line-through;text-decoration-color:var(--red);text-decoration-thickness:2px":""}">${w(G)} <span class="dim-note" style="font-weight:400">${x.cls}·${x.trait}</span></div>
                    <div class="dim-note">${L}</div>
                    <div class="dim-note" style="font-style:italic">“${w(x.impression)}”</div>
                  </div>
                </div>
              </div>`}).join(""):'<div class="card" style="text-align:center;color:var(--mut);padding:14px">还没送走过一位客人。送他进塔才会记上常客名录。</div>',y=lt.map(x=>{const G=e.seenT[x.id]??0,L=Un.map(E=>{const q=!!e.unlockedRows[`${x.id}:${E.k}`];return`<div class="lg-row"><span class="badge q1">${E.t}</span><span style="flex:1;font-size:12px;${q?"":"color:var(--dim);font-style:italic"}">${q?w(jn[x.id][E.k]??""):"未　知"}</span></div>`}).join("");return`
        <div class="card">
          <div class="rb-top" style="margin-bottom:5px">
            <span class="trait-pill" style="background:${x.bgHex};border:1px solid ${x.edgeHex}">${x.id}</span>
            <span class="dim-note">${G?`招待 ${G} 次 · 成交 ${e.soldT[x.id]??0} 次`:"尚未登门"}</span>
          </div>
          ${L}
        </div>`}).join(""),C=Ue.map(x=>{const G=!!e.seenC[x.id],L=e.roster.filter(R=>R.cls===x.id&&R.appears>0).length,E=!!e.unlockedRows[`mech:${x.id}`],q=`锐 ×${x.fit.锐} · 钝 ×${x.fit.钝} · 法 ×${x.fit.法} · 甲 ×${x.fit.甲}`;return`
        <div class="card class-codex-card">
          <div class="rb-top" style="margin-bottom:5px">
            <span class="class-emblem-title">${Po(x.id,20)}<b>${x.id}</b></span>
            <span class="dim-note">${G?`见过 ${Math.max(1,L)} 位 · 招牌【${x.mechName}】`:"尚未登门"}</span>
          </div>
          <div class="lg-row">
            <span class="badge q1">身板槽位</span>
            <span style="flex:1;font-size:12px;${G?"":"color:var(--dim);font-style:italic"}">${G?w(x.baseSummary):"未　知"}</span>
          </div>
          <div class="lg-row">
            <span class="badge q1">兵器契合</span>
            <span style="flex:1;font-size:12px;${G?"":"color:var(--dim);font-style:italic"}">${G?w(q):"未　知"}</span>
          </div>
          <div class="lg-row">
            <span class="badge q1">看家本事</span>
            <span style="flex:1;font-size:12px;${E?"":"color:var(--dim);font-style:italic"}">${E?w(x.mechSummary):"未　知"}</span>
          </div>
        </div>`}).join("");d=`<div class="gold" style="font-size:12px;margin:2px 0 6px">常 客 名 录（${v.length}）</div>${$}<div class="gold" style="font-size:12px;margin:10px 0 6px">四 性 格 脾 气</div>${y}<div class="gold" style="font-size:12px;margin:10px 0 6px">五 种 职 业</div>${C}`}else if(s==="blood"){const v=ds.filter(E=>E.q>=3),$=t.bloodCollection??{},y=v.filter(E=>!!$[E.id]).length,C=_s(t),x=fe(e).filter(E=>(E.kills??0)>0),G=x.length?x.map(E=>{const q=U[E.id],R=(E.bloodStage??0)>=2&&e.enshrined.length<C,Z=E.bloodStage===2?"☠ 传世凶器（+45% 售价）":E.bloodStage===1?"🩸 沾血（+20% 售价）":`已克死 ${E.kills} 人`;return`<div class="card" style="border-left:3px solid var(--red)">
              <div class="rb-top"><b>${w(q.name)}</b><span class="red">${Z}</span></div>
              <div class="dim-note">亡魂名册：${(E.victims??[]).map(w).join("、")||"无名氏"}${E.bonusAtk?` · 血铸攻击 +${E.bonusAtk}`:""}</div>
              ${R?`<button class="btn btn-stamp btn-sm" style="margin-top:6px" data-enshrine-uid="${E.uid}">立即挂上柜台凶器墙（${e.enshrined.length}/${C}）</button>`:""}
            </div>`}).join(""):'<div class="card dim-note" style="text-align:center">精良(蓝)及以上武器回收并克死 2/4 任主人后觉醒凶器（建【凶器展壁】仅需 3 杀）！</div>',L=hs.map(E=>{const q=vs(e,E.id);return`<div class="lg-row" style="padding:5px 0">
        <span>${os(E.id)}<b>${E.name}</b> <span class="dim-note">(${E.cost}G)</span></span>
        <span class="dim-note" style="text-align:right;max-width:56%">${q?E.short:`🔒 ${E.reqText}`}</span>
      </div>`}).join("");d=`
      <div class="card" style="border-color:var(--gold)">
        <div class="rb-top">
          <b class="gold">☠ 本季凶器展壁（${e.enshrined.length} / ${C} 格）</b>
          <button class="btn btn-gold-outline btn-sm" style="width:auto;padding:3px 9px;font-size:12px" data-open-archive="relic">跨季凶器藏壁 (${y}/${v.length}) ›</button>
        </div>
        <div class="dim-note" style="margin-top:4px;font-size:12px">精良(蓝)及以上武器累计克死 2/4 任主人觉醒沾血/传世凶器（建【凶器展壁】仅需 3 杀），挂墙永久增幅全街钱袋与盘口赔率！</div>
      </div>
      <div class="gold" style="font-size:12px;margin:8px 0 5px">本 季 架 上 凶 器（${x.length}）</div>
      ${G}
      <div class="card" style="margin-top:6px"><div class="gold" style="font-size:12px;margin-bottom:4px">四 种 黑 心 魔 改 手 艺</div>${L}</div>
    `}else if(r==="lore"){const v=ms(e,t),$=ct.map(G=>{const L=!!(t.secretClues[G.id]||e.cluesThisRun.includes(G.id));return`<div class="lg-row" style="padding:5px 0">
        <span class="${L?"gold":"dim-note"}">${L?"✦":"◇"} <b>${L?G.title:"？？？"}</b></span>
        <span class="dim-note" style="font-size:12px;text-align:right;max-width:54%">${w(L?G.text:G.source)}</span>
      </div>`}).join(""),y=js.map(G=>{const L=e.seenEncounters[G.id]??0,E=G.polarity==="pos"?'<span class="badge q2">正向</span>':'<span class="badge fake">暗黑</span>';return`<div class="lg-row" style="padding:4px 0;${L?"":"opacity:.5"}">
        <span>${E} <b>${L?G.title:"？？？"}</b></span>
        <span class="dim-note">${L?`遇过 ${L} 次`:"未触发"}</span>
      </div>`}).join(""),C=rt(t),x=Ne.filter(G=>!!t.endings[G.id]).length;d=`
      <div class="card archive-bridge-card" data-open-archive="comic" style="cursor:pointer">
        <div class="rb-top">
          <b class="gold">🏛 跨季典藏总馆 · 漫画画册 / 结局 / 成就</b>
          <span class="badge q5">前往翻阅 ›</span>
        </div>
        <div class="dim-note" style="margin-top:4px;font-size:12px">翻页剧情漫画、九大终局画卷与 24 枚成就已统一归档至全周目【典藏总馆】（成就 ${C}/${Ie.length} · 结局 ${x}/${Ne.length}）</div>
      </div>
      <div class="card" style="border-color:var(--gold)">
        <div class="rb-top" style="margin-bottom:4px"><b class="gold">商 会 密 约 拼 图（${v} / 4）</b><span class="dim-note">集齐解锁真结局</span></div>
        ${$}
      </div>
      <div class="card">
        <div class="rb-top" style="margin-bottom:4px"><b class="gold">本 季 塔 下 12 奇 遇 见 闻</b><span class="dim-note">D6 起随风评触发</span></div>
        ${y}
      </div>
    `}else if(r==="human"&&o){const v=((k=e.underworld)==null?void 0:k.humanCodex)??{},$=Yt(e),y=Ue.map(C=>{const x=Xe.filter(L=>L.cls===C.id),G=x.map(L=>!v[L.id]?`<div class="lg-row" style="opacity:.52;padding:5px 0"><span>🔒 未偷学</span><span class="dim-note">坑死【${C.id}】后由鬼舌记录</span></div>`:`
            <div style="padding:6px 0;border-top:1px dashed var(--line2)">
              <div class="rb-top"><b class="red">☠ ${w(L.title)}</b><span class="badge fake">${w(L.short)}</span></div>
              <div class="dim-note" style="margin-top:3px;font-size:12px">${w(L.gossip)}</div>
            </div>`).join("");return`<div class="card" style="border-left:3px solid #59c98f"><div class="rb-top" style="margin-bottom:3px"><span class="class-emblem-title is-uw">${Po(C.id,18)}<b>${C.id} · 猎人死穴</b></span><span class="dim-note">${x.filter(L=>v[L.id]).length}/2</span></div>${G}</div>`}).join("");d=`
      <div class="card" style="background:#172721;border-color:#59c98f;color:#d8f2e4">
        <div class="rb-top"><b style="color:#8effbe">👁 塔底黑档 · 猎人死穴（${$} / ${Xe.length}）</b></div>
        <div style="font-size:12px;margin-top:4px;color:#b8dec9">这是老三「鬼舌」蹲在塔底偷学的人类破绽！在顶栏【鬼】暗市里把这些死穴卖给高塔怪物，既能赚黑钱，又能精准废掉该职业的看家绝技！</div>
      </div>
      ${y}
    `}else if(r==="secret"&&i){const v=((g=e.salon)==null?void 0:g.secretCodex)??{},$=Ss(e),y=Ct.map(x=>!v[x.id]?`<div class="card" style="opacity:.62;border-left:3px solid #9e4350"><div class="rb-top"><b>🔒 ${w(x.target)} · 未揭秘</b><span class="dim-note">${w(x.short)}</span></div><div class="dim-note" style="font-size:12px;margin-top:3px">通过凶器观瞻/鬼舌奇珍/反制强权收集该权贵黑料</div></div>`:`
        <div class="card" style="border-left:3px solid #d95b6a">
          <div class="rb-top"><b style="color:#b82334">🏮 ${w(x.title)}</b><span class="badge fake">${w(x.target)}</span></div>
          <div class="dim-note" style="margin-top:4px;font-size:12px">${w(x.gossip)}</div>
        </div>`).join(""),C=t.trueVeraInviteUnlocked?`<div class="card true-invite-shelf-card" data-open-overlay="trueVeraInvite" style="cursor:pointer">
           <div class="rb-top"><b style="color:#ffd89c">💌 跨季孤品收藏 · 《真 · 绯红邀请函》</b><span class="badge vera">点此拆阅 ›</span></div>
           <div style="font-size:12px;color:#f0cbd3;margin-top:4px">“这张邀请函，不再是塞给那些傻乎乎送命的可怜人儿的——而是专门留给你的……”</div>
         </div>`:"";d=`
      <div class="card" style="background:#261016;border-color:#d95b6a;color:#f5d5da">
        <div class="rb-top"><b style="color:#ffd29d">🏮 绯红暗档 · 权贵黑历史（${$} / ${Ct.length}）</b></div>
        <div style="font-size:12px;margin-top:4px;color:#e5bcc4">这是头牌「绯红·薇拉」在酒桌上攒下的大人物把柄！每反杀一位强权或拿捏收租官霍克，即可永久点亮对应红灯丑闻！</div>
      </div>
      ${C}
      ${y}
    `}const h=n==="to_monster"||n==="to_people",f=n==="done_close"?"btn btn-stamp tut-spotlight pulse":h?"btn btn-stamp tut-dim":"btn btn-stamp",b=n==="done_close"?"👆 看明白了，合上图鉴":h?"请先依次点看上方高亮页签":"合上图鉴",c=rt(t);return`
    <div class="modal-card parchment-book modal-tabbed">
      <div class="book-ribbon"></div>
      <div class="modal-tag">本 季 密 册 · 战 术 速 查</div>
      <div class="tabs" style="margin-bottom:8px">${u}</div>
      ${l}
      <div class="modal-body">${d}</div>
      <div class="btn-row">
        ${n?"":`<button class="btn btn-gold-outline btn-sm" style="flex:0.95" data-open-archive="ach">🏆 典藏总馆 (${c}/${Ie.length})</button>`}
        <button class="${f}" style="flex:1.15" data-close-overlay ${h?"disabled":""}>${b}</button>
      </div>
    </div>
  `}function nl(e,t,s="ach"){var f,b;const n=rt(e),o=Ne.filter(c=>!!e.endings[c.id]).length,i=!!(e.thirdGollumUnlocked||(f=t==null?void 0:t.underworld)!=null&&f.unlocked),r=!!(e.veraUnlocked||(b=t==null?void 0:t.salon)!=null&&b.unlocked),a=!!(e.trueVeraInviteUnlocked||e.endings.crimson_sovereign),u=3+(i?1:0)+(r?1:0)+(a?1:0),d=[["ach",`成就 ${n}/${Ie.length}`],["ending",`结局 ${o}/${Ne.length}`],["comic",`画卷 ${u}/6`],["relic","藏壁"]].map(([c,p])=>`<div class="tab ${s===c?"on":""}" data-archive-tab="${c}" style="padding:6px 0;font-size:12px">${p}</div>`).join("");let h="";if(s==="ach"){const c=e.achievements??{},p=e.bestGrade?`${e.bestGrade}（${e.bestScore??0} 分）`:"尚未结业",m=`
      <div class="card" style="border-color:#c98a3a">
        <div class="rb-top">
          <b class="gold">🏆 掌 柜 勋 章 总 览（${n} / ${Ie.length}）</b>
          <span class="badge q5">已领 +${n} 传承点</span>
        </div>
        <div class="dim-note" style="margin-top:4px;font-size:12px">每解锁 1 枚成就永久赠 <b>+1 跨季传承点</b>（历季最高评级：<b>${p}</b> · 累计通关 ${e.totalSeasons} 季）</div>
      </div>`,k=gr.map(g=>{const v=Ie.filter(C=>C.cat===g.id),$=v.filter(C=>!!c[C.id]).length,y=v.map(C=>{const x=c[C.id],G=!!(C.secret&&!x);return`
            <div class="ach-row ${x?"lit":"locked"}">
              <div class="ach-ico">${G?"❓":C.icon}</div>
              <div class="ach-mid">
                <div class="ach-top">
                  <b>${G?"隐藏整活成就":w(C.name)}</b>
                  ${x?`<span class="badge q5">第${x.season}季·D${x.day}</span>`:`<span class="dim-note">+${C.rewardLegacy} 传承点</span>`}
                </div>
                <div class="ach-desc">${w(G?C.secretHint??"达成某项离谱黑心壮举解锁":C.desc)}</div>
              </div>
            </div>`}).join("");return`
        <div class="ach-cat-head">
          <b class="gold">${g.name}（${$}/${v.length}）</b>
          <span class="dim-note">${g.desc}</span>
        </div>
        <div class="ach-list">${y}</div>`}).join("");h=m+k}else if(s==="ending"){const c=e.trueVeraInviteUnlocked?`<div class="card true-invite-shelf-card" data-open-overlay="trueVeraInvite" style="cursor:pointer">
           <div class="rb-top"><b style="color:#ffd89c">💌 终局收藏品 · 《真 · 绯红邀请函》已入手</b><span class="badge vera">拆阅信笺 ›</span></div>
           <div style="font-size:12px;color:#f0cbd3;margin-top:4px">三周目【绯红之夜 · 无冕之王】专属永久孤品，跨季永存！</div>
         </div>`:"",p=`
      <div class="card" style="border-color:#c98a3a;margin-bottom:8px">
        <div class="rb-top">
          <b class="gold">🏛 终 局 画 卷 · 九 大 结 局 典 藏（${o} / ${Ne.length}）</b>
          <span class="dim-note">点已解锁画卷全屏赏鉴</span>
        </div>
      </div>`,m=Ne.map(k=>{const g=!!e.endings[k.id],v=fo[k.id],$=mo(k.id);if(!g){const y=k.id==="crimson_sovereign"&&!e.veraUnlocked&&e.totalSeasons<2?"三周目开启后，方能推开深巷红灯背后的终极暗门……":k.tip;return`
          <div class="ending-cg-card locked">
            <div class="ending-cg-thumb locked-box">
              <span class="ending-lock-seal">🔒</span>
              <em>${w(v.badge)}</em>
            </div>
            <div class="ending-cg-body">
              <div class="rb-top">
                <span>？ ？ ？</span>
                <span class="dim-note">+${k.legacyReward} 传承点</span>
              </div>
              <div class="dim-note" style="margin-top:4px">${w(y)}</div>
            </div>
          </div>`}return`
        <div class="ending-cg-card lit" style="border-color:${v.accent}">
          <div class="ending-cg-thumb zoomable-art" data-zoom-img="${$}" data-zoom-title="${w(v.badge+" · "+k.name)}" data-zoom-cap="${w(k.hint)}">
            <img src="${$}" alt="${w(k.name)}" draggable="false" />
          </div>
          <div class="ending-cg-body">
            <div class="rb-top">
              <b style="color:${v.accent}">${k.name}</b>
              <span class="badge q5">已典藏</span>
            </div>
            <div class="dim-note" style="margin-top:4px">${w(k.hint)}</div>
          </div>
        </div>`}).join("");h=`${c}${p}<div class="ending-cg-list">${m}</div>`}else if(s==="comic"){const c=[{id:"gal_p1",title:"锁妖塔现世",tag:"序幕 · 一",src:ee(K.prologueTower),cap:"荒原尽头矗起锁妖高塔，满城赏金猎人扛着生锈铁片蜂拥而至。",unlocked:!0,lockHint:"",pageCount:1},{id:"gal_p2",title:"两只家养小咕噜",tag:"序幕 · 二",src:ee(K.prologueGollums),cap:"淘金热里最稳的是卖铲子——还有灰爪与金牙天黑钻塔扒破烂的怪癖。",unlocked:!0,lockHint:"",pageCount:1},{id:"gal_p3",title:"开门大吉 · 橡木黑店",tag:"序幕 · 三",src:ee(K.shopStage),cap:"「欢迎各位大侠！货真价实、童叟无欺——顺带一提，出门概不退换。」",unlocked:!0,lockHint:"",pageCount:1},{id:"gal_uw",title:"塔底喂养老三",tag:"二周目画册",src:ee(K.comicUw1),cap:"",unlocked:i,lockHint:"二周目深入塔底解锁",albumId:"gal_uw",pageCount:4,thumbPanels:[ee(K.comicUw1),ee(K.comicUw2),ee(K.comicUw3)]},{id:"gal_vera",title:"香帕敲后门",tag:"三周目画册",src:ee(K.comicVera1),cap:"",unlocked:r,lockHint:"三周目暗巷夜访解锁",albumId:"gal_vera",pageCount:4,thumbPanels:[ee(K.comicVera1),ee(K.comicVera2),ee(K.comicVera3)]},{id:"gal_crimson",title:"绯红之夜 · 致老板",tag:"三周目终局",src:ee(K.endingCrimsonSovereign),cap:"",unlocked:a,lockHint:"达成三周目隐藏终局解锁",albumId:"gal_crimson",pageCount:2}],p=`
      <div class="comic-gallery-grid">
        ${c.map(m=>{if(!m.unlocked)return`
                <div class="cg-card locked">
                  <div class="cg-thumb locked-box">🔒</div>
                  <div class="cg-meta">
                    <div class="cg-meta-top"><b>？？？</b><em>${w(m.tag)}</em></div>
                    <span class="cg-tap-tip">${w(m.lockHint)}</span>
                  </div>
                </div>`;const k=m.albumId?`data-zoom-album="${m.albumId}"`:`data-zoom-img="${m.src}" data-zoom-title="${w(m.tag+" · "+m.title)}" data-zoom-cap="${w(m.cap)}"`,g=m.thumbPanels?`<div class="cg-thumb cg-thumb-triptych">
                  ${m.thumbPanels.map((v,$)=>`
                    <div class="cg-tri-cell">
                      <img src="${v}" alt="${w(m.title)} 第${$+1}格" draggable="false" />
                    </div>`).join("")}
                </div>`:`<div class="cg-thumb">
                  <img src="${m.src}" alt="${w(m.title)}" draggable="false" />
                </div>`;return`
              <div class="cg-card lit zoomable-art" ${k}>
                ${g}
                <div class="cg-meta">
                  <div class="cg-meta-top"><b>${w(m.title)}</b><em>${w(m.tag)}</em></div>
                  <span class="cg-tap-tip">${m.pageCount>1?`共 ${m.pageCount} 页画册 · 轻点翻阅`:"单幅画卷 · 轻点赏鉴"}</span>
                </div>
              </div>`}).join("")}
      </div>`;h=`
      <div class="card" style="border-color:#c98a3a">
        <div class="rb-top" style="margin-bottom:6px"><b class="gold">🎞 暗 黑 画 卷 · 漫 画 藏 馆（${u} / ${c.length}）</b><span class="dim-note">点画册左右翻页</span></div>
        ${p}
      </div>`}else{const c=ds.filter(y=>y.q>=3),p=e.bloodCollection??{},m=c.filter(y=>!!p[y.id]).length,k=ct.filter(y=>!!(e.secretClues[y.id]||t!=null&&t.cluesThisRun.includes(y.id))).length,g=`
      <div class="card" style="border-color:var(--gold)">
        <div class="rb-top" style="margin-bottom:4px">
          <b class="gold">跨 季 凶 器 收 集 里 程 碑</b>
          <span class="badge q5">${m} / ${c.length} 件</span>
        </div>
        <div class="lg-row" style="padding:3px 0"><span class="${m>=1?"grn":"dim-note"}">${m>=1?"✓":"○"} 收集 1 件</span><span class="dim-note">解锁【养蛊铸剑师】流派</span></div>
        <div class="lg-row" style="padding:3px 0"><span class="${m>=3?"grn":"dim-note"}">${m>=3?"✓":"○"} 收集 3 件</span><span class="dim-note">每季开局免费送 1 次【涂油防损蜡】</span></div>
        <div class="lg-row" style="padding:3px 0"><span class="${m>=6?"grn":"dim-note"}">${m>=6?"✓":"○"} 收集 6 件</span><span class="dim-note">墙面凶器展架扩容 3 → 4 格 + 隐藏称号</span></div>
      </div>`,v=`
      <div class="blood-gallery-grid">
        ${c.map(y=>{const C=p[y.id];return C?`
              <div class="bg-card lit">
                <div class="bg-ico">${Re(y,0)}</div>
                <div class="bg-info">
                  <b>《嗜血·${w(y.name)}》</b>
                  <span class="red">最高 ${C.bestKills} 杀 · S${C.firstSeason} 首醒</span>
                  <em>${w(C.victims.slice(0,3).join("、")||"无名氏")}</em>
                </div>
              </div>`:`
                <div class="bg-card locked">
                  <div class="bg-ico silhouette">${Re(y,0)}</div>
                  <div class="bg-info">
                    <b>？？？</b>
                    <span>尚未觉醒传世凶器</span>
                  </div>
                </div>`}).join("")}
      </div>`,$=ct.map(y=>{const C=!!(e.secretClues[y.id]||t!=null&&t.cluesThisRun.includes(y.id));return`<div class="lg-row" style="padding:4px 0">
        <span class="${C?"gold":"dim-note"}">${C?"✦":"◇"} <b>${C?y.title:"？？？"}</b></span>
        <span class="dim-note" style="font-size:12px;text-align:right;max-width:54%">${w(C?y.text:y.source)}</span>
      </div>`}).join("");h=`
      ${g}
      <div class="gold" style="font-size:12px;margin:8px 0 5px">暗 巷 凶 器 陈 列 室（永久收集 ${m}/${c.length}）</div>
      ${v}
      <div class="card" style="border-color:var(--gold);margin-top:8px">
        <div class="rb-top" style="margin-bottom:4px"><b class="gold">跨 季 商 会 密 约 碑（${k} / 4）</b><span class="dim-note">历季累计拖尸 ${e.totalDragsAllTime??0} 趟</span></div>
        ${$}
      </div>`}return`
    <div class="modal-card parchment-book modal-tabbed">
      <div class="book-ribbon"></div>
      <div class="modal-tag">黑 店 典 藏 总 馆 · 跨 季 永 存</div>
      <div class="tabs" style="margin-bottom:8px">${d}</div>
      <div class="modal-body">${h}</div>
      <div class="btn-row"><button class="btn btn-stamp" data-close-overlay>合上总馆</button></div>
    </div>
  `}function il(e){var f,b,c,p;const t=e.gollum,s=ra.map(m=>`
      <div class="gollum-task-chip ${t.pawTask===m.id?"on":""}" data-gollum-paw="${m.id}">
        <b>${m.name}</b>
        <div class="dim-note">${m.desc}</div>
      </div>`).join(""),n=la.map(m=>`
      <div class="gollum-task-chip ${t.toothTask===m.id?"on":""}" data-gollum-tooth="${m.id}">
        <b>${m.name}</b>
        <div class="dim-note">${m.desc}</div>
      </div>`).join(""),o=fn.map(m=>{const k=!!t.gear[m.id],g=!k&&e.cash>=m.cost;return`
      <div class="lg-row" style="align-items:center;padding:6px 0;gap:8px">
        <div class="ic-box q${k?5:2}" style="width:36px;height:36px">${ji(m.id)}</div>
        <div style="flex:1;min-width:0">
          <div style="font-weight:700;font-size:12.5px">${m.name} <span class="badge q1">${m.ownerName}</span></div>
          <div class="dim-note" style="font-size:12px">${m.desc}</div>
        </div>
        ${k?'<span class="badge q5">已装备</span>':`<button class="btn btn-gold-outline btn-sm ${g?"":"btn-short-cash"}" style="width:auto;padding:4px 9px;font-size:12px" data-buy-ggear="${m.id}">${g?`${m.cost}G`:`<span class="price-short">${m.cost}G</span>`}</button>`}
      </div>`}).join(""),i=!!((f=e.underworld)!=null&&f.unlocked),r=xn(e),a=Math.max(0,(e.rumorCooldownUntil??0)-e.day),u=!!((b=e.pendingCrisis)!=null&&b.isManMade),l=u?"今晚双崽已出发，明早坐等抢购！":a>0?`怪物刚受惊，冷却余 ${a} 天`:r.count<=0?"货架目前无囤货":"",d=!l&&e.cash<it,h=i?`
        <div class="card" style="border-left:3px solid #c9483e">
          <div class="lg-row" style="align-items:flex-start;padding:2px 0;border-bottom:none">
            <div style="flex:1;min-width:0;padding-right:8px">
              <div style="font-weight:800;font-size:13px">🥁 双崽联手 · 暗巷搅局（造国难财）</div>
              <div class="dim-note" style="margin-top:2px">
                借老三鬼舌暗道，灰爪敲盆惊怪 + 金牙煽风点火${r.count>0?` → 明早全城疯抢你架上囤得最多的 <b>【${r.label}】×1.40</b>！（不占当晚派工 · 2 天后风评 −2）`:" → 自动炒作架上囤得最多的品类 ×1.40！（不占当晚派工）"}
              </div>
              ${l?`<div class="red" style="font-size:12px;margin-top:2px">${l}</div>`:""}
            </div>
            <div style="flex:0 0 auto">
              ${u?'<button class="btn btn-locked btn-sm" style="padding:5px 10px;font-size:12px" data-action="gollumRumor">明早生效</button>':l?`<button class="btn btn-locked btn-sm" style="padding:5px 10px;font-size:12px" data-action="gollumRumor" title="${w(l)}">🔒 ${it}G</button>`:d?`<button class="btn btn-stamp btn-sm btn-short-cash" style="padding:5px 10px;font-size:12px" data-action="gollumRumor"><span class="price-short">${it}G</span></button>`:`<button class="btn btn-stamp btn-sm" style="padding:5px 10px;font-size:12px" data-action="gollumRumor">${it}G</button>`}
            </div>
          </div>
        </div>`:"";return`
    <div class="modal-card parchment-book">
      <div class="book-ribbon"></div>
      <div class="modal-tag">后 院 · 咕 噜 窝</div>
      <div class="modal-title">灰爪与金牙 · 累计拖尸 ${t.totalDrags} 趟</div>
      <div class="modal-body">
        <div class="card">
          <div style="display:flex;align-items:center;gap:10px;margin-bottom:6px">
            ${Us("paw",44)}
            <div><b>大咕噜 · 灰爪${(c=e.vanity)!=null&&c.gollumBows?" 💎":""}</b><div class="dim-note">${i?"力大耐操，负责后门拖尸与夜班跑腿（灾情日捡破烂多摸 1 件）":"力大耐操，负责后门拖尸与夜班跑腿"}</div></div>
          </div>
          <div class="gollum-task-grid">${s}</div>
        </div>

        <div class="card">
          <div style="display:flex;align-items:center;gap:10px;margin-bottom:6px">
            ${Us("tooth",44)}
            <div><b>二咕噜 · 金牙${(p=e.vanity)!=null&&p.gollumBows?" 💎":""}</b><div class="dim-note">${i?"鬼精话多，负责门廊放风（预告灾情）与打听情报":"鬼精话多，负责门廊放风与打听情报"}</div></div>
          </div>
          <div class="gollum-task-grid">${n}</div>
        </div>

        ${h}

        <div class="card">
          <div class="rb-top" style="margin-bottom:4px"><b class="gold">咕 噜 装 备 铺</b><span class="dim-note">手头 ${Math.round(e.cash)}G</span></div>
          ${o}
        </div>
      </div>
      <div class="btn-row"><button class="btn btn-stamp" data-close-overlay>拍拍它们回前厅</button></div>
    </div>
  `}function al(e,t,s,n,o){const i=e.day<=e.betPausedUntil,r=Hs(e,t,s),a=is(e),u=Math.min(n,Math.max(0,r.length-1)),l=r[u],d=e.activeBet&&e.activeBet.customerOid===t.oid?e.activeBet:null,h=r.map((k,g)=>({o:k,i:g})).filter(({o:k})=>k.kind==="die_floor"),f=r.map((k,g)=>({o:k,i:g})).find(({o:k})=>k.kind==="live"),b=`
    <div class="dim-note" style="margin:6px 0 4px">自选阵亡楼层（当前已开放 1~${h.length} 层，算准哪层直接押）：</div>
    <div class="bet-floor-grid">
      ${h.map(({o:k,i:g})=>`
            <button class="bet-floor-chip ${u===g?"on":""}" data-bet-opt="${g}">
              <b>死 ${k.floor}F</b>
              <span>${k.odds}×</span>
            </button>`).join("")}
    </div>
    ${l&&l.kind==="die_floor"?`<div class="bet-sel-desc">🎯 已选 <b>${w(l.label)}</b>（${l.odds}×）— ${w(l.desc)}</div>`:""}`,c=f?`<div class="bet-opt-row ${u===f.i?"on":""}" data-bet-opt="${f.i}" style="margin-top:7px">
         <div>
           <b>${w(f.o.label)}</b>
           <div class="dim-note" style="font-size:12px">${w(f.o.desc)}</div>
         </div>
         <span class="bet-odds-tag">${f.o.odds}×</span>
       </div>`:"",p=b+c,m=a.map(k=>{const g=e.cash<k;return`
        <button class="btn ${o===k?"btn-stamp":"btn-ink-outline"} btn-sm ${g?"btn-short-cash":""}" data-bet-stake="${k}">
          ${g?`<span class="price-short">${k}G</span>`:`${k}G`}
        </button>`}).join("");return`
    <div class="modal-card parchment-book bet-modal">
      <div class="modal-tag">${ns(16)} 后 门 暗 窗 · 生 死 盘 口</div>
      <div class="modal-title" style="font-size:16px">顺手押一注，送进塔立刻派彩</div>
      <div class="modal-body">
        <div class="lg-row" style="padding:3px 0">
          <span class="dim-note">庄家怀疑度（满100查账）</span>
          <b class="${e.betSuspect>=75?"red":"gold"}">${e.betSuspect} / 100</b>
        </div>
        ${i?`<div class="card red" style="text-align:center">地下盘口避风头停盘中，第 ${e.betPausedUntil+1} 天重开。</div>`:d?`<div class="card" style="border-color:var(--gold);text-align:center">
                   <b>本单已下注：「${w(d.label)}」</b><br>
                   <span class="dim-note">押金 ${d.stake}G · 赔率 ${d.odds}× · 命中派彩 <b class="gold">${Math.round(d.stake*d.odds)}G</b></span>
                 </div>`:`${p}
                 <div class="dim-note" style="margin:8px 0 4px">选择赌注筹码（手头 ${Math.round(e.cash)}G）：</div>
                 <div class="btn-row" style="margin-top:0">${m}</div>
                 ${l?`<div class="dim-note" style="text-align:center;margin-top:6px">若命中将派彩 <b class="gold">+${Math.round(o*l.odds)}G</b></div>`:""}`}
      </div>
      ${!i&&!d&&l?(()=>{const k=e.cash<o,g=l.kind==="die_floor"?`死 ${l.floor}F · ${l.odds}×`:`生还 · ${l.odds}×`;return`
                <div class="bet-push-wrap">
                  <div class="bet-push-track ${k?"is-short":""}" data-bet-push="1" data-bet-short="${k?"1":"0"}" title="${k?"手头现金不足":"按住筹码向右推入红漆格下注"}">
                    <div class="bet-push-fill"></div>
                    <div class="bet-push-rail-txt">${k?`<span class="price-short">现银不足（差 ${Math.ceil(o-e.cash)}G）</span>`:"推筹码入暗窗 ▸▸▸"}</div>
                    <div class="bet-push-slot">${w(g)}</div>
                    <div class="bet-push-puck">
                      <b>${k?`<span class="price-short">${o}G</span>`:`${o}G`}</b>
                    </div>
                  </div>
                </div>`})():""}
      <div class="btn-row" style="margin-top:8px">
        <button class="btn btn-ink-ghost btn-sm" data-close-overlay>收起暗窗</button>
      </div>
    </div>
  `}function rl(e,t,s,n="all"){var R,Z;const o=cs(e),i=e.cash<o.due?`<div class="event-banner" style="border-color:var(--red);margin-bottom:8px">手头金币还差 <b class="red">${o.due-Math.round(e.cash)}G</b> 才够第 ${o.day} 天交租。此时动工是在赌店门。</div>`:"",r=s?"all":n,a=s?"":`<div class="tabs" style="margin-bottom:8px">
        ${[["all","全部"],["A","白道"],["B","暗室"],["C","黑道"],["D","铺面"]].map(([T,H])=>`<div class="tab ${r===T?"on":""}" data-up-tab="${T}" style="padding:5px 0;font-size:12px">${H}</div>`).join("")}
      </div>`,u=r==="all"?[...To]:To.filter(T=>T.id===r),d=(s?u.sort((T,H)=>{const B=Ze.some(_=>_.line===T.id&&_.id===s)?0:1,F=Ze.some(_=>_.line===H.id&&_.id===s)?0:1;return B-F}):u).map(T=>{const H=Ze.filter(A=>A.line===T.id),B=s?[...H].sort((A,j)=>A.id===s?-1:j.id===s?1:0):H,F=B.map(A=>{const j=X(e,A.id),Q=eo(A.cost,t),W=j?"":Ln(e,A.id),re=Math.round(Q*en(e)),te=s===A.id&&!j;return`
          <div class="lg-row ${te?"tut-spotlight":s?"tut-dim":""}" style="align-items:flex-start;padding:7px 6px;border-radius:4px">
            <div style="flex:1;min-width:0;padding-right:8px">
              <div style="font-weight:700;font-size:13px">${A.name}${te?' <span class="badge rec">👈 教学必建</span>':""}</div>
              <div class="dim-note" style="margin-top:2px">${A.desc}</div>
              ${W?`<div class="red" style="font-size:12px;margin-top:2px">${W}</div>`:""}
            </div>
            <div style="flex:0 0 auto">
              ${j?`<div class="gold" style="font-size:12px;text-align:center;margin-bottom:4px">已建成</div>
                     <button class="btn btn-danger btn-sm" style="padding:4px 8px;font-size:12px" data-sell-up="${A.id}">拆 +${re}G</button>`:W?`<button class="btn btn-locked btn-sm" style="padding:5px 10px;font-size:12px" data-buy-up="${A.id}" title="${w(W)}">🔒 ${Q}G</button>`:e.cash<Q?`<button class="btn ${te?"btn-stamp pulse":"btn-gold-outline"} btn-sm btn-short-cash" style="padding:5px 10px;font-size:12px" data-buy-up="${A.id}"><span class="price-short">${Q}G</span></button>`:`<button class="btn ${te?"btn-stamp pulse":"btn-gold-outline"} btn-sm" style="padding:5px 10px;font-size:12px" data-buy-up="${A.id}">${Q}G</button>`}
            </div>
          </div>`}).join(""),_=s?B.some(A=>A.id===s):!1;return`
      <div class="card" style="${s&&!_?"opacity:0.45":""}">
        <div class="rb-top" style="margin-bottom:4px">
          <span class="gold">${T.name}</span>
          <span class="dim-note">${$s(e,T.id)} / ${B.length}</span>
        </div>
        <div class="dim-note" style="margin-bottom:4px">${T.desc}</div>
        ${F}
      </div>`}).join(""),h=fe(e).length,f=Vt(e),b=e.day<10?"第 10 天起开放":e.bribeUsedDay===e.day?"今日已打点，明日重开":"",c=!b&&e.cash<240,p=e.commissionLastDay?Math.max(0,e.commissionLastDay+3-e.day):0,m=e.day<12?"第 12 天起开放":p>0?`炉火冷却中（剩 ${p} 天）`:"",k=!m&&e.cash<650,g=!!(e.champ&&e.roster.some(T=>T.rid===e.champ.rid&&!T.dead)||e.roster.some(T=>!T.dead&&T.streak>=2)),v=e.champTrainCount??0,$=v>=2?"本季特训名额已用满（2/2）":g?"":"需先养出连胜 ≥ 2 常客或封存冠军",y=!$&&e.cash<460,C=s||r!=="all"&&r!=="D"?"":`
    <div class="card" style="border-left:3px solid var(--gold)">
      <div class="rb-top" style="margin-bottom:4px">
        <span class="gold">💰 掌柜资本运作（中后期投资）</span>
        <span class="dim-note">货架 ${h}/${f} 格</span>
      </div>
      <div class="lg-row" style="align-items:flex-start;padding:7px 6px">
        <div style="flex:1;min-width:0;padding-right:8px">
          <div style="font-weight:700;font-size:13px">打点酒馆风声</div>
          <div class="dim-note" style="margin-top:2px">将热点楼层切为你最熟的层，今日未接待客钱袋 +15%（每日限 1 次）</div>
          ${b?`<div class="red" style="font-size:12px;margin-top:2px">${b}</div>`:""}
        </div>
        <div style="flex:0 0 auto">
          ${e.bribeUsedDay===e.day?'<button class="btn btn-locked btn-sm" style="padding:5px 10px;font-size:12px" data-capital-act="bribe">今日已用</button>':b?`<button class="btn btn-locked btn-sm" style="padding:5px 10px;font-size:12px" data-capital-act="bribe" title="${w(b)}">🔒 240G</button>`:c?'<button class="btn btn-gold-outline btn-sm btn-short-cash" style="padding:5px 10px;font-size:12px" data-capital-act="bribe"><span class="price-short">240G</span></button>':'<button class="btn btn-gold-outline btn-sm" style="padding:5px 10px;font-size:12px" data-capital-act="bribe">240G</button>'}
        </div>
      </div>
      <div class="lg-row" style="align-items:flex-start;padding:7px 6px">
        <div style="flex:1;min-width:0;padding-right:8px">
          <div style="font-weight:700;font-size:13px">暗巷私炉秘铸</div>
          <div class="dim-note" style="margin-top:2px">向铁匠大师私订 1 件顺手(+1耐)史诗/传说尖货（每 3 天 1 次）</div>
          ${m?`<div class="red" style="font-size:12px;margin-top:2px">${m}</div>`:""}
        </div>
        <div style="flex:0 0 auto">
          ${p>0?`<button class="btn btn-locked btn-sm" style="padding:5px 10px;font-size:12px" data-capital-act="commission">冷却${p}天</button>`:m?`<button class="btn btn-locked btn-sm" style="padding:5px 10px;font-size:12px" data-capital-act="commission" title="${w(m)}">🔒 650G</button>`:k?'<button class="btn btn-gold-outline btn-sm btn-short-cash" style="padding:5px 10px;font-size:12px" data-capital-act="commission"><span class="price-short">650G</span></button>':'<button class="btn btn-gold-outline btn-sm" style="padding:5px 10px;font-size:12px" data-capital-act="commission">650G</button>'}
        </div>
      </div>
      <div class="lg-row" style="align-items:flex-start;padding:7px 6px">
        <div style="flex:1;min-width:0;padding-right:8px">
          <div style="font-weight:700;font-size:13px">重金特训常客冲塔（${v}/2）</div>
          <div class="dim-note" style="margin-top:2px">给连胜 ≥ 2 常客或封存冠军永久攻防 +14%，助力击穿第 10 层！</div>
          ${$?`<div class="red" style="font-size:12px;margin-top:2px">${$}</div>`:""}
        </div>
        <div style="flex:0 0 auto">
          ${v>=2?'<button class="btn btn-locked btn-sm" style="padding:5px 10px;font-size:12px" data-capital-act="train">已满2次</button>':$?`<button class="btn btn-locked btn-sm" style="padding:5px 10px;font-size:12px" data-capital-act="train" title="${w($)}">🔒 460G</button>`:y?'<button class="btn btn-gold-outline btn-sm btn-short-cash" style="padding:5px 10px;font-size:12px" data-capital-act="train"><span class="price-short">460G</span></button>':'<button class="btn btn-gold-outline btn-sm" style="padding:5px 10px;font-size:12px" data-capital-act="train">460G</button>'}
        </div>
      </div>
    </div>`,x=!!((R=e.vanity)!=null&&R.monumentBuilt),G=!!((Z=e.vanity)!=null&&Z.gollumBows),L=!x&&e.cash<ft,E=!G&&e.cash<mt,q=s||e.day<16||r!=="all"&&r!=="D"?"":`
    <div class="card" style="border-left:3px solid #9c241b">
      <div class="rb-top" style="margin-bottom:4px">
        <span class="red">🏛 大掌柜排面消费</span>
        <span class="dim-note">千金难买掌柜痛快</span>
      </div>
      <div class="lg-row" style="align-items:flex-start;padding:7px 6px">
        <div style="flex:1;min-width:0;padding-right:8px">
          <div style="font-weight:700;font-size:13px">🏛 匿名捐建《锁妖塔烈士遗孤碑》</div>
          <div class="dim-note" style="margin-top:2px">把自己的大名刻在碑顶当「塔下大善人」——风评 +8，留名黑巷青史。</div>
        </div>
        <div style="flex:0 0 auto">
          ${x?'<span class="badge q5">已立碑</span>':L?`<button class="btn btn-gold-outline btn-sm btn-short-cash" style="padding:5px 10px;font-size:12px" data-vanity-act="monument"><span class="price-short">${ft}G</span></button>`:`<button class="btn btn-gold-outline btn-sm" style="padding:5px 10px;font-size:12px" data-vanity-act="monument">${ft}G</button>`}
        </div>
      </div>
      <div class="lg-row" style="align-items:flex-start;padding:7px 6px;border-bottom:none">
        <div style="flex:1;min-width:0;padding-right:8px">
          <div style="font-weight:700;font-size:13px">💎 咕噜真金镶钻小领结</div>
          <div class="dim-note" style="margin-top:2px"><b>零数值加成！</b>纯粹给灰爪和金牙系上亮瞎眼的纯金领结，去街对面显摆排场。</div>
        </div>
        <div style="flex:0 0 auto">
          ${G?'<span class="badge q5">已佩戴</span>':E?`<button class="btn btn-gold-outline btn-sm btn-short-cash" style="padding:5px 10px;font-size:12px" data-vanity-act="bows"><span class="price-short">${mt}G</span></button>`:`<button class="btn btn-gold-outline btn-sm" style="padding:5px 10px;font-size:12px" data-vanity-act="bows">${mt}G</button>`}
        </div>
      </div>
    </div>`;return`
    <div class="modal-card parchment-book modal-tabbed">
      <div class="book-ribbon"></div>
      <div class="modal-tag">后 屋 设 施（${at(e)} / ${Ze.length}）· 货架 ${h}/${f}</div>
      <div class="modal-title">现金 ${Math.round(e.cash)}G · 下次交租第 ${o.day} 天（${o.due}G）</div>
      ${a}
      <div class="modal-body">${i}${d}${C}${q}</div>
      <div class="btn-row"><button class="btn btn-main" data-close-overlay>回前厅</button></div>
    </div>
  `}function ll(e){const t=e.dailyEncounter;if(!t)return"";const s=Da(e,t),n=t.polarity==="pos",i=t.id==="veteran_pawn"||t.id==="black_robe"||t.speaker.includes("老兵")||t.speaker.includes("黑袍")?Vi(62):wt(t.cls,t.trait,62);return`
    <div class="modal-card parchment-book enc-theater-modal ${t.polarity}">
      <div class="book-ribbon"></div>
      <div class="enc-theater-banner ${t.polarity}">
        <span>${n?"✦ 开 门 插 曲 · 塔 下 奇 闻":"☠ 开 门 风 波 · 暗 巷 访 客"}</span>
        <span class="enc-theater-day">第 ${e.day} 天</span>
      </div>
      <div class="enc-theater-hero">
        <div class="enc-theater-portrait">${i}</div>
        <div style="flex:1;min-width:0">
          <div class="enc-theater-title">${w(t.title)}</div>
          <div class="enc-theater-speaker">${w(t.speaker)} · <b>${t.cls}</b></div>
          <div class="dim-note" style="font-size:12px;margin-top:2px">刚卸下门板，此人便抢在客流前闪身挤进了铺子——</div>
        </div>
      </div>
      <div class="modal-body">
        <div class="enc-theater-quote">${w(t.quote)}</div>
        <div class="enc-choices">
          ${s.map(r=>`
                <button class="enc-btn ${r.tone}" data-enc-choice="${r.key}" ${r.disabled?"disabled":""}>
                  <b>${w(r.label)}</b>
                  <span>${w(r.sub)}</span>
                </button>`).join("")}
        </div>
      </div>
      <div class="btn-row" style="margin-top:8px">
        <button class="btn btn-ghost btn-sm" data-close-overlay>先看一眼货架，稍后再拍板</button>
      </div>
    </div>
  `}function dl(e,t){const s=_s(t),n=e.enshrined.length,o=Math.round(($a(e)-1)*100),i=Math.round((go(e)-1)*100),r=X(e,"D3"),a=fe(e).filter(h=>(h.bloodStage??0)>=2),u=Math.round(e.trophyBonusGold??0),l=n?e.enshrined.map(h=>{const f=U[h.id];return`
            <div class="card" style="border-left:3px solid var(--red);background:#f3e5c7">
              <div style="display:flex;align-items:center;gap:10px">
                <div class="ic-box q${(f==null?void 0:f.q)??3}" style="box-shadow:0 0 10px rgba(168,32,24,.55)">${f?Re(f,0):""}</div>
                <div style="flex:1;min-width:0">
                  <div class="rb-top">
                    <b class="red" style="font-size:14px">${w(h.name)}</b>
                    <span class="badge blood2">☠ ${h.kills} 杀</span>
                  </div>
                  <div class="dim-note" style="font-size:12px;margin-top:2px">亡魂名录：${h.victims.map(w).join("、")||"无名氏"}</div>
                </div>
              </div>
            </div>`}).join(""):`<div class="card dim-note" style="text-align:center;padding:14px 10px">墙上天鹅绒挂架还空着。<br>把精良(蓝)以上武器养到 <b>${r?3:4} 杀传世凶器</b>，即可直接挂在柜台正后方震慑全街！</div>`,d=a.length&&n<s?`<div class="card" style="border-color:var(--red)">
           <div class="red" style="font-weight:800;font-size:12px;margin-bottom:5px">🩸 货架上有传世凶器可立即挂墙！</div>
           ${a.map(h=>{const f=U[h.id];return`<button class="btn btn-stamp btn-sm" style="margin-top:4px" data-enshrine-uid="${h.uid}">挂上《嗜血·${w(f.name)}》（☠ ${h.kills} 杀 · 永久生效）</button>`}).join("")}
         </div>`:"";return`
    <div class="modal-card parchment-book" style="max-width:360px">
      <div class="book-ribbon"></div>
      <div class="modal-tag">镇 店 凶 器 展 壁（${n} / ${s} 格）</div>
      <div class="modal-title">墙上凶兵 · 实时光环收益</div>
      <div class="modal-body">
        <div class="card" style="border-color:var(--gold)">
          <div class="lg-row"><span>全街上门客人钱袋加成</span><b class="gold">+${o}%</b></div>
          <div class="lg-row"><span>地下生死盘口赔率加成</span><b class="gold">+${i}%</b></div>
          <div class="lg-row"><span>每日清晨慕名瞻仰赏钱</span><b class="${r?"grn":"dim-note"}">${r?`+${n*35}G/天`:"建【凶器展壁】解锁"}</b></div>
          <div class="lg-row total"><span>本季凶器墙已为你多吸金</span><b class="red">约 +${u}G</b></div>
        </div>
        ${d}
        ${l}
      </div>
      <div class="btn-row">
        <button class="btn btn-gold-outline btn-sm" data-open-blood-codex>去凶器陈列室 ›</button>
        <button class="btn btn-main btn-sm" data-close-overlay>合上</button>
      </div>
    </div>
  `}function cl(e){const t=e.dailyFlavor;if(!t)return"";const s=t.fx==="cat_coin"&&!t.claimed;return`
    <div class="modal-card parchment-book" style="max-width:348px">
      <div class="book-ribbon"></div>
      <div class="modal-tag">塔 下 市 井 闲 闻 · 第 ${e.day} 天</div>
      <div class="modal-title" style="display:flex;align-items:center;gap:8px">
        <span style="font-size:24px">${t.icon}</span>
        <span>${w(t.title)}</span>
      </div>
      <div class="modal-body">
        <div class="imp-quote" style="margin:6px 0 10px;font-style:normal;line-height:1.65">${w(t.desc)}</div>
        ${t.fxHint?`<div class="card" style="padding:7px 10px;border-left:3px solid var(--gold)"><b>今日影响：</b>${w(t.fxHint)}</div>`:'<div class="dim-note" style="font-size:12px">（纯市井生活见闻，博掌柜一乐）</div>'}
      </div>
      <div class="btn-row">
        ${s?'<button class="btn btn-stamp btn-sm" data-action="claimFlavor">伸手撸猫 · 顺走 +8G</button>':""}
        <button class="btn btn-main btn-sm" data-close-overlay>知道了</button>
      </div>
    </div>
  `}function ul(e){const t=Yo.map(n=>{const o=!!e.perks[n.id];return`
      <div class="card" style="${o?"border-color:var(--gold)":""}">
        <div class="rb-top">
          <b>${n.name}</b>
          ${o?'<span class="badge q5">已永久解锁</span>':e.legacyPoints<n.cost?`<button class="btn btn-gold-outline btn-sm btn-short-cash" style="width:auto;padding:4px 10px;font-size:12px" data-buy-perk="${n.id}"><span class="price-short">${n.cost} 传承点</span></button>`:`<button class="btn btn-gold-outline btn-sm" style="width:auto;padding:4px 10px;font-size:12px" data-buy-perk="${n.id}">${n.cost} 传承点</button>`}
        </div>
        <div class="dim-note" style="margin-top:4px">${n.desc}</div>
      </div>`}).join(""),s=`
    <div class="card" style="border-left:3px solid var(--gold);margin-top:8px">
      <div class="rb-top">
        <b>🎲 暗巷吉凶签（无限次消耗口）</b>
        ${e.pendingFortune?'<span class="badge q5">下局生效</span>':e.legacyPoints<2?'<button class="btn btn-gold-outline btn-sm btn-short-cash" style="width:auto;padding:4px 10px;font-size:12px" data-action="drawFortune"><span class="price-short">2 传承点</span></button>':'<button class="btn btn-stamp btn-sm" style="width:auto;padding:4px 10px;font-size:12px" data-action="drawFortune">抽一签 · 2 点</button>'}
      </div>
      <div class="dim-note" style="margin-top:4px">
        ${e.pendingFortune?`已抽中 <b>【${w(e.pendingFortune.title)}】</b>：${w(e.pendingFortune.desc)}`:"多余的传承点绝不浪费！花 2 点摸一支暗巷吉凶签，下季开局自动附赠现银 / 情报 / 顺手精良货 / 风评彩蛋！"}
      </div>
    </div>`;return`
    <div class="modal-card parchment-book">
      <div class="book-ribbon"></div>
      <div class="modal-tag">祖 传 账 房 · 跨 季 传 承</div>
      <div class="modal-title">可用传承点：<span class="gold">${e.legacyPoints}</span> 点</div>
      <div class="modal-body">
        <p class="dim-note" style="margin-top:0">每打完一季（无论结局）与解锁成就皆可获得传承点，永久强化你的店铺。绝无微交易，全凭手艺解锁。</p>
        ${t}
        ${s}
      </div>
      <div class="btn-row"><button class="btn btn-main" data-close-overlay>关闭</button></div>
    </div>
  `}function hl(e){const t=e.activeStoryBeat;if(!t)return"";const s=bn[t.npcId],n=Ja(e,t),o=[1,2,3,4].map(i=>`<span class="story-act-dot ${i<t.act?"done":i===t.act?"cur":""}"></span>`).join("");return`
    <div class="modal-card story-theater-modal">
      <div class="story-theater-banner">
        <span>✦ 塔 下 人 物 志 · 第 ${t.act} / 4 幕</span>
        <div class="story-act-dots">${o}</div>
      </div>
      <div class="story-theater-hero">
        <div class="story-theater-portrait">${uo(t.npcId,66)}</div>
        <div style="flex:1;min-width:0">
          <div class="story-npc-badge" style="border-color:${s.accent};color:${s.accent}">${w(s.badge)}</div>
          <div class="story-npc-name">${w(t.npcName)} <span class="story-npc-sub">${w(t.npcTitle)}</span></div>
          <div class="story-chapter-title">${w(t.chapterTitle)}</div>
        </div>
      </div>
      <div class="modal-body">
        <div class="story-quote-box">${w(t.quote)}</div>
        <div class="enc-choices">
          ${n.map(i=>`
                <button class="enc-btn story-btn ${i.tone}" data-story-choice="${i.key}" ${i.disabled?"disabled":""}>
                  <b>${w(i.label)}</b>
                  <span>${w(i.sub)}</span>
                </button>`).join("")}
        </div>
      </div>
      <div class="btn-row" style="margin-top:8px">
        <button class="btn btn-ghost btn-sm" data-close-overlay>先收起，稍后在柜台顶部继续</button>
      </div>
    </div>
  `}function pl(e){var h,f;const t=fe(e),s=Vt(e),n=Zt(e),o=t.length?t.map(b=>{var k,g;const c=U[b.id];if(!c)return"";const p=Math.max(1,Math.round(c.cost*n)),m=[];return b.origin==="recovered"&&m.push("沾灰回收"),b.fake>0&&m.push(((k=ut[b.fake])==null?void 0:k.name)??"赝品"),b.mod&&m.push(((g=Gt[b.mod])==null?void 0:g.name)??"魔改"),(b.bloodStage??0)>=2?m.push("☠传世凶器"):(b.bloodStage??0)===1&&m.push("🩸沾血"),`
            <div class="shelf-mgr-row">
              <div class="ic-box q${c.q}" style="width:36px;height:36px">${Re(c,b.fake)}</div>
              <div style="flex:1;min-width:0">
                <div style="font-weight:700;font-size:12.5px">
                  <span class="badge q${c.q}">${ls[c.q]}</span> ${w(c.name)}
                </div>
                <div class="dim-note" style="font-size:12px">
                  耐久 ${b.dur}${m.length?` · ${m.join(" / ")}`:""}
                </div>
              </div>
              <button class="btn btn-gold-outline btn-sm" style="width:auto;padding:4px 9px;font-size:12px;flex:0 0 auto" data-pawn-single="${b.uid}">典当 +${p}G</button>
            </div>`}).join(""):'<div class="dim-note" style="text-align:center;padding:18px 0">货架目前空空如也。</div>',i=vo(e),r=or(e),u=e.day<6&&!X(e,"C1")?"第 6 天起（或先建地窖【做旧炉台】）开放":i.length<2?`架上需 ≥ 2 件粗劣/普通武器或护甲（现 ${i.length} 件）`:"",d=`
    <div class="card" style="border-left:3px solid #c9483e;margin-bottom:8px">
      <div class="lg-row" style="align-items:flex-start;padding:2px 0;border-bottom:none">
        <div style="flex:1;min-width:0;padding-right:8px">
          <div style="font-weight:800;font-size:13px">🔥 地窖炭炉 · 土法回炉（2 废换 1 精良）</div>
          <div class="dim-note" style="margin-top:2px">${i.length>=2?`自动吞掉【${(h=U[i[0].id])==null?void 0:h.name}】+【${(f=U[i[1].id])==null?void 0:f.name}】`:"将 2 件滞销破铜烂铁塞进地窖炭炉免费重熔"} → 免费锻 1 件随机精良武器（15% 顺手+1耐 / 15% 带1杀血气）！</div>
          ${u?`<div class="red" style="font-size:12px;margin-top:2px">${u}</div>`:""}
        </div>
        <div style="flex:0 0 auto">
          ${r?'<button class="btn btn-stamp btn-sm" style="padding:5px 10px;font-size:12px" data-action="scrapReforge">一键回炉</button>':`<button class="btn btn-locked btn-sm" style="padding:5px 10px;font-size:12px" data-action="scrapReforge" title="${w(u)}">🔒 回炉</button>`}
        </div>
      </div>
    </div>`;return`
    <div class="modal-card parchment-book">
      <div class="book-ribbon"></div>
      <div class="modal-tag">货 架 管 理 · 清 仓 与 回 炉</div>
      <div class="modal-title">当前在架 ${t.length} / ${s} 格（${Math.round(n*100)/10} 折典当 · 不扣风评）</div>
      <div class="modal-body">${d}${o}</div>
      <div class="btn-row"><button class="btn btn-main" data-close-overlay>完成并返回</button></div>
    </div>
  `}const fl=!0;function Oe(e){return String(e).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;")}function ml(){return`
    <div class="modal-card uw-theater-modal">
      <div class="uw-theater-banner">
        <span>👁 塔 底 秘 密 揭 晓 · 第 三 只 小 咕 噜</span>
        <span class="uw-badge">二周目暗线</span>
      </div>
      <div style="margin-bottom:10px">${Zi()}</div>
      <div class="uw-hero">
        ${ho(54)}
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
          ✦ <b>顶栏已点亮【鬼】暗市徽章</b>：每日可经鬼舌接洽 1–2 张高塔怪物密单！<br>
          ✦ <b>同步解锁【发国难财】灾情行情</b>：塔底异动紧缺品类溢价抢购，且咕噜窝开启「双崽联手搅局」！
        </div>
      </div>
      <div class="btn-row" style="margin-top:8px">
        <button class="btn btn-uw-main" data-action="finishThirdGollumComic">推开暗洞门 · 看看今晚怪物密单 ›</button>
      </div>
    </div>
  `}function bl(e){var r;const t=Dt(e),s=Yt(e),n=dt(e.season),o=[];for(const[a,u]of Object.entries(t.floorWeakSold))u.length&&o.push(`📜 ${a}F 怪物已背熟【${u.join("/")}】死穴`);for(const[a,u]of Object.entries(t.floorRigged))u&&o.push(`🎭 ${a}F【${((r=pe[Number(a)-1])==null?void 0:r.name)??"怪物"}】已收烤肉配合打假赛（T/K −35%）`);for(const[a,u]of Object.entries(t.floorBoosted))u&&o.push(`🔥 ${a}F 克星兵器已砸烂，士气暴涨（T/K +15%）`);if(t.sacrificeQuest){const a=t.sacrificeQuest;o.push(a.done?`✓ ${a.floor}F 换宝黑单已兑现【${a.rewardLabel}】`:`☠ 换宝进行中：今日送 1 位${a.needFake?"带假货的":""}倒霉蛋死在 ${a.floor}F → 领【${a.rewardLabel}】`)}const i=t.orders.length?t.orders.map(a=>{const u=a.kind==="buy_counter"?"🔨 买断克星兵器":a.kind==="buy_weakness"?"📜 兜售猎人死穴":a.kind==="throw_match"?a.title.includes("假赛")?"🎭 贿赂打假赛":"🎭 买通手下留情":a.kind==="rumor_launder"?"📣 雇怪演戏洗白":a.kind==="monster_gossip"?"👂 怪物打小报告":a.kind==="monster_barter"?"🎒 窝藏以物易物":"☠ 以宝换命黑单",l=a.kind==="monster_barter"?`拿【${a.targetGoodsName}】换 +${a.goldDelta}G & 2件耗材`:a.kind==="rumor_launder"?`掏烤蜥蜴钱 −${Math.abs(a.goldDelta)}G（风评 +${a.repDelta??4}）`:a.kind==="monster_gossip"?`掏宵夜钱 −${Math.abs(a.goldDelta)}G（买新情报）`:a.goldDelta>0?`成交 · 净赚 +${a.goldDelta}G`:a.goldDelta<0?`塞烤肉钱 · −${Math.abs(a.goldDelta)}G`:"接下换宝黑单（0 成本）",d=a.goldDelta<0&&e.cash<Math.abs(a.goldDelta);return`
            <div class="uw-order-card ${a.resolved?"done":""}">
              <div class="uw-order-top">
                <span class="uw-kind-pill">${u}</span>
                <b style="color:${a.goldDelta>0?"#7dffb8":a.goldDelta<0?"#f0c85d":"#f4a296"}">
                  ${a.goldDelta>0?`+${a.goldDelta}G`:a.goldDelta<0?`−${Math.abs(a.goldDelta)}G`:"以命换宝"}
                </b>
              </div>
              <div class="uw-order-title">${Oe(a.title)}</div>
              <div class="uw-order-quote">${Oe(a.quote)}</div>
              ${a.resolved?`<div class="uw-order-done">✓ ${Oe(a.resultText??"已办妥")}</div>`:`<div class="uw-order-sub">${Oe(a.sub)}</div>
                     <button class="btn ${a.goldDelta<0?"btn-gold-outline":"btn-uw-main"} btn-sm" style="margin-top:6px" data-uw-order="${a.id}" ${d?"disabled":""}>
                       ${d?`金币不足 ${Math.abs(a.goldDelta)}G`:l}
                     </button>`}
            </div>`}).join(""):'<div class="uw-quote" style="text-align:center">鬼舌蹲在暗洞里打了个哈欠：“今儿塔里怪物都在补觉，明早再给你递新单子！”</div>';return`
    <div class="modal-card uw-theater-modal">
      <div class="uw-theater-banner">
        <span>👁 鬼 舌 · 塔 底 怪 物 暗 市</span>
        <span class="uw-badge">第 ${e.season} 周目 · 房租 ×${n}</span>
      </div>
      <div class="uw-hero">
        ${ho(48)}
        <div style="flex:1;min-width:0">
          <div class="uw-name">老三 · 鬼舌 <span class="uw-sub">已撮合 ${t.totalDeals} 笔人鬼黑单</span></div>
          <div class="uw-tag-line">已偷学猎人死穴 <b>${s} / ${Xe.length}</b> 条 · 现金 <b class="gold">${Math.round(e.cash)}G</b></div>
        </div>
      </div>
      <div class="modal-body">
        ${o.length?`<div class="uw-fx-bar">${o.map(a=>`<div>${Oe(a)}</div>`).join("")}</div>`:""}
        ${i}
      </div>
      <div class="btn-row" style="margin-top:6px">
        <button class="btn btn-ghost btn-sm" data-open-human-codex>📖 猎人死穴 (${s}/10)</button>
        <button class="btn btn-ghost btn-sm" data-open-overlay="thirdGollumComic">重温揭秘漫画</button>
        <button class="btn btn-uw-main btn-sm" data-close-overlay>合上暗洞门</button>
      </div>
    </div>
  `}function gl(e){const t=e.pressureEvent;if(!t)return"";const s=ur(e,t),n=t.kind==="royal_levy"?"👑":t.kind==="tax_audit"?"⚖":"🐍";return`
    <div class="modal-card pressure-theater-modal">
      <div class="pressure-banner">
        <span>${n} 强 权 压 境 · 财 税 敲 门</span>
        <span class="pressure-day">第 ${e.day} 天</span>
      </div>
      <div class="pressure-head">
        <div class="pressure-ic">${n}</div>
        <div style="flex:1;min-width:0">
          <div class="pressure-title">${Oe(t.title)}</div>
          <div class="pressure-speaker">${Oe(t.speaker)} · 盯上了你 <b>${Math.round(e.cash)}G</b> 的肥钱箱</div>
        </div>
      </div>
      <div class="modal-body">
        <div class="pressure-quote">${Oe(t.quote)}</div>
        <div class="enc-choices">
          ${s.map(o=>`
                <button class="enc-btn pressure-btn ${o.tone}" data-pressure-choice="${o.key}" ${o.disabled?"disabled":""}>
                  <b>${Oe(o.label)}</b>
                  <span>${Oe(o.sub)}</span>
                </button>`).join("")}
        </div>
      </div>
      <div class="btn-row" style="margin-top:8px">
        <button class="btn btn-ghost btn-sm" data-close-overlay>先收起，稍后在柜台顶部处理</button>
      </div>
    </div>
  `}const vl=[{title:"【一 · 全局 / 跨周目存档指令】（主菜单 / 局内随时生效）",hint:"作用于跨季永久档案（流派、传承点、直跳周目节点）",buttons:[{cmd:"season2Ghost",label:"👁️ 二周目直跳D6看老三漫画",tone:"uw"},{cmd:"season3Vera",label:"💋 三周目直跳D3看薇拉漫画",tone:"danger"},{cmd:"unlockStyles",label:"🔓 永久解锁全部 4 大流派",tone:"ghost"},{cmd:"addLegacy10",label:"🏅 跨季传承点 +10",tone:"warm"},{cmd:"unlockAllEndings",label:"🏆 永久解锁全部 9 大结局（含终局画卷）",tone:"warm",full:!0}]},{title:"【二 · 当前单局 · 节奏与新功能秒测】（仅局内可用）",hint:"一键塞废铁测回炉、触发灾情测发国难财、送钱测销金窟与喝陈酿",buttons:[{cmd:"giveScrap2",label:"🔥 塞 2 件废铁（秒测地窖回炉）",tone:"warm",needRun:!0},{cmd:"triggerCrisis",label:"🌪 触发今日灾情（秒测发国难财）",tone:"danger",needRun:!0},{cmd:"cash2000",label:"💰 现金 +2,000G（秒测销金/陈酿）",tone:"ghost",needRun:!0},{cmd:"nextDay",label:"⏩ 立即推进 +1 天",tone:"ghost",needRun:!0},{cmd:"jump10",label:"📅 跳至第 10 天",tone:"ghost",needRun:!0},{cmd:"jump22",label:"📅 跳至第 22 天（大后期）",tone:"ghost",needRun:!0}]},{title:"【二 · 当前单局 · 凶器 / 后屋 / 暗线调试】（仅局内可用）",buttons:[{cmd:"spawnBlood",label:"🩸 刷 4 杀传世嗜血凶器",tone:"danger",needRun:!0},{cmd:"enshrineBloodNow",label:"🏆 嗜血凶器直接挂墙",tone:"warm",needRun:!0},{cmd:"grantGearPack",label:"⚔️ 高阶装备包 ×5",tone:"ghost",needRun:!0},{cmd:"giveCustomOrder",label:"🎁 首客挂奇葩定制",tone:"ghost",needRun:!0},{cmd:"rep85",label:"😇 风评设 85",tone:"ghost",needRun:!0},{cmd:"rep15",label:"😈 风评设 15",tone:"ghost",needRun:!0},{cmd:"grantVeraKit",label:"💋 赐邀函+黑料各1",tone:"danger",needRun:!0},{cmd:"allKnowledge",label:"📖 全图鉴与死穴",tone:"ghost",needRun:!0},{cmd:"rerollUwOrders",label:"📜 刷鬼舌怪物密单",tone:"uw",needRun:!0},{cmd:"triggerPressure",label:"👑 触发强权压榨",tone:"ghost",needRun:!0},{cmd:"buildAllUpgrades",label:"🏚️ 一键建满全部后屋",tone:"warm",needRun:!0,full:!0}]}];function kl(e,t,s=!1){var h,f,b;const n=Math.round(S.bgmVol*100),o=Math.round(S.sfxVol*100),i=e.phase!=="boot"&&e.phase!=="prologue",r=!!((h=e.underworld)!=null&&h.unlocked),a=!!((f=e.salon)!=null&&f.unlocked),u=((b=e.enshrined)==null?void 0:b.length)??0,l=vl.map(c=>{const p=c.buttons.map(m=>{const k=!!(m.needRun&&!i),g=m.tone==="uw"?"btn btn-uw-main btn-sm":m.tone==="warm"?"btn btn-stamp btn-sm":m.tone==="danger"?"btn btn-danger btn-sm":"btn btn-ghost btn-sm",v=m.full?'style="grid-column:1 / -1"':"";return`<button class="${g}" ${v} data-gm="${m.cmd}" ${k?'disabled title="请先点击「推门营业」进入对局后使用"':""}>${m.label}</button>`}).join("");return`
      <div class="gm-group">
        <div class="gm-group-head">${c.title}</div>
        ${c.hint?`<div class="gm-group-hint">${c.hint}</div>`:""}
        <div class="gm-grid">${p}</div>
      </div>`}).join(""),d=`
      <details class="set-gm-fold" ${s?"open":""}>
        <summary>⚙ 开发者测试工具（GM · 正式上线版将一键移除）</summary>
        <div class="set-gm-inner">
          <div class="gm-status-bar">
            第 <b>${e.season}</b> 周目 · 第 <b>${e.day}</b> 天 · 现金 <b class="gold">${Math.round(e.cash)}G</b> · 凶器墙 <b>${u}</b> · 鬼舌 <b>${r?"开":"未"}</b> · 薇拉 <b>${a?"开":"未"}</b>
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
          ${i?"":'<div class="gm-group-hint" style="margin-bottom:6px">提示：带灰显的局内指令需先点「推门营业」进入对局后生效；周目切换类按钮随时可用。</div>'}
          ${l}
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
            <button class="set-pill-btn ${S.muted?"off":"on"}" data-set-toggle="mute">
              ${S.muted?"已全部静音":"声音开启中"}
            </button>
          </div>

          <div class="set-slider-row">
            <div class="set-slider-top">
              <span>🎵 背景音乐（暗黑酒馆 BGM）</span>
              <span style="display:flex;align-items:center;gap:6px">
                <b id="setBgmPct">${n}%</b>
                <button class="set-mini-sw ${S.bgmOn&&!S.muted?"on":""}" data-set-toggle="bgm">${S.bgmOn?"开":"关"}</button>
              </span>
            </div>
            <input class="set-range" id="setBgmRange" type="range" min="0" max="100" value="${n}" ${S.muted?"disabled":""} />
          </div>

          <div class="set-slider-row" style="margin-bottom:0">
            <div class="set-slider-top">
              <span>🪙 拟声音效（金币 / 盖章 / 拨珠）</span>
              <span style="display:flex;align-items:center;gap:6px">
                <b id="setSfxPct">${o}%</b>
                <button class="set-mini-sw ${S.sfxOn&&!S.muted?"on":""}" data-set-toggle="sfx">${S.sfxOn?"开":"关"}</button>
              </span>
            </div>
            <input class="set-range" id="setSfxRange" type="range" min="0" max="100" value="${o}" ${S.muted?"disabled":""} />
          </div>
        </div>

        <div class="set-card">
          <div class="set-head" style="margin-bottom:6px"><b>⚡ 出征战报默认播速</b></div>
          <div class="set-speed-row">
            ${[1,2,3].map(c=>`<button class="set-speed-btn ${S.defaultExpedSpeed===c?"on":""}" data-set-speed="${c}">${c}× ${c===1?"细看":c===2?"畅快":"极速"}</button>`).join("")}
          </div>
          <div class="set-head" style="margin-top:10px;margin-bottom:0;padding-top:8px;border-top:1px dashed var(--p-line)">
            <span>✋ 手作微交互（擦炭做旧 / 火漆砸章）</span>
            <button class="set-mini-sw ${Ht()?"on":""}" data-set-toggle="tactile">${Ht()?"开启":"略过"}</button>
          </div>
          ${i?e.season<=1?`<div class="set-head" style="margin-top:10px;margin-bottom:0;padding-top:8px;border-top:1px dashed var(--p-line)">
                     <span>一周目跳过新手强制引导</span>
                     <button class="set-mini-sw ${e.skipTutor?"on":""}" data-set-toggle="skipTutor">${e.skipTutor?"已跳过":"开启中"}</button>
                   </div>`:`<div class="dim-note" style="margin-top:9px;padding-top:7px;border-top:1px dashed var(--p-line);font-size:12px">
                     ✦ 当前为第 ${e.season} 周目，已自动关闭全部新手教学引导
                   </div>`:""}
        </div>

        ${i?`<div class="set-card">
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
  `}function yl(){return`
    <div class="modal-card vera-modal">
      <div class="vera-banner">
        <span>🏮 三 周 目 暗 线 · 红 灯 沙 龙 头 牌</span>
        <span class="vera-badge">香 帕 敲 后 门</span>
      </div>
      ${Ki()}
      <div class="vera-head" style="margin-top:10px">
        ${po(54)}
        <div style="flex:1;min-width:0">
          <div style="font-weight:900;color:#ffd29d;font-size:14.5px">头牌 · 绯红·薇拉 <span style="font-size:12px;color:#f2a6b2;font-weight:400">街尾绯红沙龙当红歌姬</span></div>
          <div style="font-size:12px;color:#dfb8c0;margin-top:2px">“一鬼掌塔底，一花掌人心——三周目的锁妖塔，该换您坐庄了。”</div>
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
  `}function $l(e){var k;const t=Ge(e),s=dt(e.season),n=ro(e),o=Math.max(0,n-(e.day-t.lastInviteDay)),i=Ss(e),r=Math.max(0,t.auditExemptUntil-e.day),a=lt.map(g=>{const v=g.id,$=io[v];return`
        <div class="vera-trait-row">
          <div class="vera-trait-top"><b>递给【${v}】</b><span>${w($.effectTitle)}</span></div>
          <div class="vera-trait-desc">${w($.effectDesc)}</div>
        </div>`}).join(""),u=(k=e.underworld)!=null&&k.unlocked?'<div class="vera-jealous">👁 <b>老三·鬼舌在暗洞里嘀咕：</b>“老板，那个喷玫瑰露的红衣娘们昨晚又来后门瞧您啦！怪物们托我问您，咱塔底的生意您可不能忘啊！”</div>':"",l=t.wineCount??0,d=t.wineLastDay===e.day,h=!d&&e.cash<ht,f=t.privateNightCount??0,b=t.privateNightLastDay??0,c=b>0?Math.max(0,4-(e.day-b)):0,p=f>=2?"本季包场红灯已满（2/2）":c>0?`雅座整修中（余 ${c} 天）`:"",m=!p&&e.cash<pt;return`
    <div class="modal-card vera-modal">
      <div class="vera-banner">
        <span>🏮 绯 红 沙 龙 · 薇 拉 暗 阁</span>
        <span class="vera-badge">第 ${e.season} 周目 · 房租 ×${s}</span>
      </div>
      <div class="vera-head">
        ${po(52)}
        <div style="flex:1;min-width:0">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:6px">
            <b style="color:#ffd29d;font-size:14px">头牌 · 绯红·薇拉</b>
            <span style="font-size:12px;color:#f2a6b2">已递邀函 ${t.invitationsUsed} 次 · 反杀 ${t.blackmailsUsed} 次</span>
          </div>
          <div style="font-size:12px;color:#e8c5cc;margin-top:3px">
            权贵暗档 <b>${i} / ${Ct.length}</b> · 榜一大哥分成累计 <b class="gold">+${Math.round(t.vipRebateTotal)}G</b>
          </div>
        </div>
      </div>

      <div class="modal-body">
        <div class="vera-stock-grid">
          <div class="vera-stock-box">
            <div class="vsb-tag">💋 绯红邀请函</div>
            <div class="vsb-num">${t.invites} <span>/ ${Ae} 封</span></div>
            <div class="vsb-sub">${t.invites>=Ae?"已囤满！去招待页递给难缠客人":`每 ${n} 天刷新（距下封约 ${o} 天）`}</div>
          </div>
          <div class="vera-stock-box">
            <div class="vsb-tag">📜 权贵枕边黑料</div>
            <div class="vsb-num">${t.blackmail} <span>/ ${Ke} 份</span></div>
            <div class="vsb-sub">霍克 75 折已用 ${t.rentDiscountsUsed}/${no} 次${r>0?` · 免检余${r}天`:""}</div>
          </div>
        </div>

        ${t.nightNote?`<div class="vera-note-box">🌹 ${w(t.nightNote)}</div>`:""}
        ${u}

        <div class="vera-card">
          <div class="vera-sec-title">零金币获取【权贵枕边黑料】三轨途径（100% 反杀强权 / 霍克房租 75 折）</div>
          <div class="vera-track"><span>🩸 <b>主轴 · 凶器夜访观瞻</b></span><em>每诞生 1 件 2 杀沾血 / 3–4 杀传世凶器即赠 1 份！</em></div>
          <div class="vera-track"><span>👁 <b>三线联动 · 鬼舌奇珍</b></span><em>鬼舌密单进度 <b>${t.uwOrdersProgress} / 3</b>（满 3 单送 1 份）</em></div>
          <div class="vera-track"><span>📖 <b>白道保底 · 名流引荐</b></span><em>养出 3 连胜活客、卖整册攻略 <b>${t.volSoldProgress} / 3</b>，或连保 3 天清白高誉 <b>${t.whiteStreakDays??0} / 3</b></em></div>
        </div>

        <div class="vera-card">
          <div class="vera-sec-title">🍷 绯红夜宴 · 醉金消遣</div>
          <div class="lg-row" style="align-items:flex-start;padding:7px 2px">
            <div style="flex:1;min-width:0;padding-right:8px">
              <div style="font-weight:800;color:#ffe4b8;font-size:13px">🍷 点一壶猩红陈酿${l>0?`（已共饮 ${l} 壶）`:""}</div>
              <div style="font-size:12px;color:#e6c2ca;margin-top:2px">与薇拉隔帘对酌陈年玫瑰酿，满街传遍大掌柜风流阔绰（${e.rep<=25?"黑名如铁 · 不洗白":"风评 +2"}）。酒酣耳热之际，或许能换来几分真心。</div>
              ${d?'<div class="red" style="font-size:12px;margin-top:2px">今晚已共饮，明日再赴佳约</div>':""}
            </div>
            <div style="flex:0 0 auto">
              ${d?'<button class="btn btn-locked btn-sm" style="padding:5px 10px;font-size:12px" data-vera-act="wine">今日已饮</button>':h?`<button class="btn btn-vera-main btn-sm btn-short-cash" style="padding:5px 10px;font-size:12px" data-vera-act="wine"><span class="price-short">${ht}G</span></button>`:`<button class="btn btn-vera-main btn-sm" style="padding:5px 10px;font-size:12px" data-vera-act="wine">${ht}G</button>`}
            </div>
          </div>
          <div class="lg-row" style="align-items:flex-start;padding:7px 2px;border-bottom:none">
            <div style="flex:1;min-width:0;padding-right:8px">
              <div style="font-weight:800;color:#ffe4b8;font-size:13px">🏮 今夜包场挂红灯（${f}/2）</div>
              <div style="font-size:12px;color:#e6c2ca;margin-top:2px">今夜阁楼只候大掌柜一人！明早货郎闻风必挑 ≥2 件高阶「顺手(+1耐)」尖货孝敬，${e.rep<=25?"黑道排面稳守不洗白":"风评 +3"}。</div>
              ${p?`<div class="red" style="font-size:12px;margin-top:2px">${p}</div>`:""}
            </div>
            <div style="flex:0 0 auto">
              ${p?`<button class="btn btn-locked btn-sm" style="padding:5px 10px;font-size:12px" data-vera-act="privateNight" title="${w(p)}">${f>=2?"已满2次":`冷却${c}天`}</button>`:m?`<button class="btn btn-vera-main btn-sm btn-short-cash" style="padding:5px 10px;font-size:12px" data-vera-act="privateNight"><span class="price-short">${pt}G</span></button>`:`<button class="btn btn-vera-main btn-sm" style="padding:5px 10px;font-size:12px" data-vera-act="privateNight">${pt}G</button>`}
            </div>
          </div>
        </div>

        <div class="vera-card">
          <div class="vera-sec-title">招待页递出【绯红邀请函】四大性格痛点爆破表</div>
          ${a}
        </div>
      </div>

      <div class="btn-row" style="margin-top:8px">
        <button class="btn btn-ghost btn-sm" data-open-secret-codex>📖 权贵暗档 (${i}/${Ct.length})</button>
        <button class="btn btn-ghost btn-sm" data-rewatch-vera-comic>重温揭秘漫画</button>
        <button class="btn btn-vera-main btn-sm" data-close-overlay>合上绯红帷幕</button>
      </div>
    </div>
  `}function xl(e){return`
    <div class="modal-card vera-modal true-invite-modal">
      <div class="vera-banner">
        <span>💌 珍 藏 孤 品 · 真 · 绯 红 邀 请 函</span>
        <span class="vera-badge">第 ${e.trueVeraInviteSeason??3} 季 亲 启</span>
      </div>
      ${pn()}
      <div class="modal-body" style="max-height:44vh">
        <div class="true-invite-paper">
          <div class="tip-wax-seal">真</div>
          <div class="tip-to">${w(nt.seal)}</div>
          <div class="tip-scent">${w(nt.scentNote)}</div>
          <div class="tip-body">
            ${nt.lines.map(s=>`<p>${w(s)}</p>`).join("")}
          </div>
          <div class="tip-sign">${w(nt.signature)}</div>
        </div>
      </div>
      <div class="btn-row" style="margin-top:8px">
        <button class="btn btn-vera-main" data-close-overlay>收进贴身暗袋 · 今夜赴约 ›</button>
      </div>
    </div>
  `}function wl(e,t){var b,c,p;const s=e.phase==="boot"||e.phase==="prologue",n=We.find(m=>m.id===e.originStyle)??We[0],o=cs(e),i=to(e),r=Math.max(0,o.due-Math.round(e.cash)),a=!!((b=e.underworld)!=null&&b.unlocked),u=(((c=e.underworld)==null?void 0:c.orders)??[]).filter(m=>!m.resolved).length,l=!!((p=e.salon)!=null&&p.unlocked),d=e.salon,h=e.ledger.slice(-10).reverse().map(m=>`
        <div class="dp-lg-row">
          <span class="dp-lg-t">${w(m.t)}</span>
          <b class="${m.v>=0?"grn":"red"}">${m.v>=0?"+":"−"}${Math.abs(Math.round(m.v))}G</b>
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
        <div class="dp-box">
        <div class="dp-title">🏆 跨季典藏与成就</div>
        <button class="dp-shortcut" data-open-archive="ach">
          <span>🏆 黑店典藏总馆</span>
          <b>成就 ${rt(t)}/${Ie.length} · 结局 ${Object.keys(t.endings).length}/9</b>
        </button>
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
        <div class="dp-kv"><span>门道流派</span><b>${w(n.name)}</b></div>
        <div class="dp-kv"><span>当前招牌</span><b style="color:${i.color}">${i.name} (${Math.round(e.rep)})</b></div>
        <div class="dp-kv"><span>下期交租 (D${o.day})</span><b class="${r>0?"red":"grn"}">${o.due}G${dt(e.season)>1?` (×${dt(e.season)})`:""}</b></div>
        ${r>0?`<div class="dp-warn">距离交租还差 <b>${r}G</b>（余 ${Math.max(0,o.day-e.day)} 天）</div>`:'<div class="dp-ok">✓ 本期房租现金已稳够</div>'}
        <div class="dp-kv"><span>后屋 / 图鉴 / 凶器墙</span><b>${at(e)}项 · ${De(e)}条 · ${e.enshrined.length}件</b></div>
      </div>

      ${l||a||je(e)?`<div class="dp-box">
               <div class="dp-title">🗝 暗线与帮手捷径</div>
               ${l&&d?`<button class="dp-shortcut vera" data-open-overlay="salon">
                        <span>🏮 绯红沙龙</span>
                        <b>邀函 ${d.invites}/${Ae} · 黑料 ${d.blackmail}/${Ke}</b>
                      </button>`:""}
               ${a?`<button class="dp-shortcut uw" data-open-overlay="underworld">
                        <span>👁 鬼舌怪物暗市</span>
                        <b>${u>0?`待看 ${u} 单`:"今日已清"}</b>
                      </button>`:""}
               ${je(e)?`<button class="dp-shortcut" data-open-overlay="gollum">
                        <span>🐾 咕噜窝派工</span>
                        <b>灰爪 / 金牙</b>
                      </button>`:""}
             </div>`:""}

      <div class="dp-box">
        <div class="dp-title">🏆 跨季典藏与成就</div>
        <button class="dp-shortcut" data-open-archive="ach">
          <span>🏆 黑店典藏总馆</span>
          <b>成就 ${rt(t)}/${Ie.length} · 结局 ${Object.keys(t.endings).length}/9</b>
        </button>
      </div>

      ${f}

      <div class="dp-box dp-ledger-box">
        <div class="dp-title" style="display:flex;justify-content:space-between;align-items:center">
          <span>💰 今日实时流水</span>
          <button class="dp-mini-link" data-open-overlay="journal">全账 ›</button>
        </div>
        <div class="dp-ledger-list">
          ${h||'<div class="dp-empty">今日尚未开张记账</div>'}
        </div>
      </div>
    </aside>
  `}function Sl(e,t){var r,a;const s=Te(e.day),n=fe(e),o=Vt(e);let i="";if(t==="monster"){const u=[];for(let l=1;l<=s;l++){const d=pe[l-1],h=e.codex[l]??[!1,!1,!1],f=h.filter(Boolean).length,b=[0,1,2].map(c=>h[c]?`<div class="dp-intel-ln"><b>${d.intel[c].tag}：</b>${w(d.intel[c].short)}</div>`:`<div class="dp-intel-ln lock">${d.intel[c].tag}：未探明</div>`).join("");u.push(`
        <div class="dp-mon-card">
          <div class="dp-mon-hd">
            <div class="dp-mon-ic">${Nt(l)}</div>
            <div style="flex:1;min-width:0">
              <b>${l}F · ${w(d.name)}</b>
              <div class="dp-mon-sub">情报 ${f}/3 · 掉落 ${d.drop}G</div>
            </div>
            ${e.volumes[l]?'<span class="badge q5">整册</span>':""}
          </div>
          ${b}
        </div>`)}i=u.join("")}else if(t==="people")i=lt.map(u=>`
        <div class="dp-trait-card" style="border-left:3px solid ${u.edgeHex}">
          <div class="dp-trait-hd">
            <span class="trait-pill" style="background:${u.bgHex};border:1px solid ${u.edgeHex}">${u.id}</span>
            <b>${w(u.temperLine)}</b>
          </div>
          <div class="dp-trait-meta">
            ${u.noInspect?"• 绝不验货（贴假标最佳肥羊）":u.sharp?"• 极擅验假货（需邀函破防）":"• 验货警惕适中"}<br>
            ${u.noArmor?"• 默认拒穿护甲 / 拒买情报":u.id==="谨慎"?"• 偏爱防具 · 武器抠门 · 死假情报 −8 誉":u.blab?"• 买真情报后易大嘴巴传开贬值":"• 活着回来给 40% 按图分红"}
          </div>
        </div>`).join("");else{const u=n.length?n.map(h=>{const f=U[h.id];return`
              <div class="dp-inv-row">
                <div class="dp-inv-ic q${f.q}">${Re(f,h.fake)}</div>
                <div style="flex:1;min-width:0">
                  <div class="dp-inv-nm"><span class="badge q${f.q}">${ls[f.q]}</span> ${w(f.name)}</div>
                  <div class="dp-inv-sub">耐久 ${h.dur}${h.bloodStage===2?" · ☠凶器":h.bloodStage===1?" · 🩸沾血":""}${h.origin==="recovered"?" · 回收":""}</div>
                </div>
              </div>`}).join(""):'<div class="dp-empty">货架目前空空如也</div>',l=(r=e.underworld)!=null&&r.unlocked?`<div class="dp-kv" style="margin-top:6px"><span>👁 猎人死穴</span><b style="color:#8effbe">${Yt(e)} / ${Xe.length}</b></div>`:"",d=(a=e.salon)!=null&&a.unlocked?`<div class="dp-kv"><span>🏮 权贵暗档</span><b style="color:#ffd29d">${Ss(e)} / ${Ct.length}</b></div>`:"";i=`
      <div class="dp-box" style="margin-bottom:8px">
        <div class="dp-title">📦 货架库存（${n.length} / ${o} 格）</div>
        ${l}${d}
      </div>
      ${u}
    `}return`
    <aside class="desktop-pane dp-right" aria-label="常驻黑店密册速查">
      <div class="dp-tabs">
        <button class="dp-tab ${t==="monster"?"on":""}" data-dp-tab="monster">怪物 (${s}F)</button>
        <button class="dp-tab ${t==="people"?"on":""}" data-dp-tab="people">四性格</button>
        <button class="dp-tab ${t==="shelf"?"on":""}" data-dp-tab="shelf">货架 (${n.length}/${o})</button>
      </div>
      <div class="dp-scroll">${i}</div>
    </aside>
  `}function Ml(e,t,s){const n=[];let o="";for(const i of t){const r=o+i;e.measureText(r).width>s&&o.length>0?(n.push(o),o=i):o=r}return o&&n.push(o),n}function _l(e){const n=document.createElement("canvas");n.width=720,n.height=1120;const o=n.getContext("2d");if(!o)return"";const i=o.createLinearGradient(0,0,0,1120);i.addColorStop(0,"#1e150d"),i.addColorStop(1,"#120c07"),o.fillStyle=i,o.fillRect(0,0,720,1120);const r=28,a=r,u=r,l=720-r*2,d=1120-r*2,h=o.createLinearGradient(a,u,a,u+d);h.addColorStop(0,"#f2e5c6"),h.addColorStop(.5,"#e8d7b0"),h.addColorStop(1,"#dac395"),o.fillStyle=h,o.fillRect(a,u,l,d),o.strokeStyle="#3d2815",o.lineWidth=4,o.strokeRect(a+12,u+12,l-24,d-24),o.strokeStyle="#8f6927",o.lineWidth=1.5,o.strokeRect(a+20,u+20,l-40,d-40),o.fillStyle="#1b120b",o.fillRect(a+28,u+32,l-56,118),o.strokeStyle="#d4ad36",o.lineWidth=2,o.strokeRect(a+33,u+37,l-66,108),o.fillStyle="#e7c152",o.font='bold 46px "Songti SC", "STSong", Georgia, serif',o.textAlign="center",o.fillText("黑   店",720/2,u+94),o.fillStyle="#d5c19a",o.font='600 18px "PingFang SC", "Microsoft YaHei", sans-serif',o.fillText(`THE BLACK SHOP · 第 ${e.season} 季结业密账成绩单`,720/2,u+128),o.save(),o.translate(602,u+218),o.rotate(-.18),o.beginPath(),o.arc(0,0,52,0,Math.PI*2),o.fillStyle="rgba(156, 36, 27, 0.14)",o.fill(),o.strokeStyle="#9c241b",o.lineWidth=4,o.stroke(),o.beginPath(),o.arc(0,0,44,0,Math.PI*2),o.lineWidth=1.5,o.stroke(),o.fillStyle="#9c241b",o.font='900 44px "Songti SC", Georgia, serif',o.textAlign="center",o.textBaseline="middle",o.fillText(e.card.grade,0,2),o.restore(),o.textBaseline="alphabetic",o.textAlign="left",o.fillStyle="#7d5312",o.font='700 18px "PingFang SC", "Microsoft YaHei", sans-serif',o.fillText(`结局达成：${e.endingName}（${e.styleName}）`,a+44,u+194),o.fillStyle="#24160b",o.font='900 34px "Songti SC", "STSong", serif',o.fillText(`「${e.card.proprietorTitle}」`,a+36,u+244);const f=u+272;o.fillStyle="rgba(92, 62, 28, 0.11)",o.fillRect(a+42,f,l-84,86),o.fillStyle="#9c241b",o.fillRect(a+42,f,6,86),o.fillStyle="#332011",o.font='italic 600 20px "PingFang SC", "Microsoft YaHei", sans-serif',Ml(o,`“${e.card.roastLine}”`,l-116).slice(0,2).forEach(($,y)=>{o.fillText($,a+62,f+35+y*30)});const c=f+112,p=(l-104)/2,m=98;[{label:"送客进塔 / 坑死人数",val:`${e.card.sent} 送 / ${e.card.killed} 死`,sub:`阵亡回收率 ${e.card.killRatePct}%`,accent:"#9c241b"},{label:"终局手头金币",val:`${Math.round(e.cash)} G`,sub:`最终风评 ${Math.round(e.rep)} · 卖假 ${e.card.fakesSold} 次`,accent:"#8c5c0c"},{label:"单笔最高宰客",val:`${e.card.maxSingleDeal} G`,sub:"黄铜天平巅峰一刀",accent:"#24160b"},{label:"地下盘口战绩",val:`+${Math.round(e.betProfitTotal)} G`,sub:`单注最高派彩 ${e.card.maxSingleBetWin}G`,accent:"#8c5c0c"},{label:"怪物图鉴收录",val:`${e.codexTotal} / 30 条`,sub:`后屋设施 ${e.upTotal} 项`,accent:"#285d35"},{label:"商会密约线索",val:`${e.cluesCount} / 4 块`,sub:`逃跑 ${e.card.fled} 人 · 生还 ${e.card.survived} 人`,accent:"#45305c"}].forEach(($,y)=>{const C=y%2,x=Math.floor(y/2),G=a+42+C*(p+20),L=c+x*(m+16);o.fillStyle="rgba(255, 250, 236, 0.65)",o.fillRect(G,L,p,m),o.strokeStyle="rgba(94, 65, 32, 0.38)",o.lineWidth=1.5,o.strokeRect(G,L,p,m),o.fillStyle="#6b4f31",o.font='600 16px "PingFang SC", "Microsoft YaHei", sans-serif',o.fillText($.label,G+16,L+28),o.fillStyle=$.accent,o.font='900 28px "Songti SC", Georgia, serif',o.fillText($.val,G+16,L+63),o.fillStyle="#745b3e",o.font='500 14px "PingFang SC", "Microsoft YaHei", sans-serif',o.fillText($.sub,G+16,L+86)});const g=c+3*(m+16)+10;if(o.fillStyle="#26180f",o.fillRect(a+42,g,l-84,118),o.strokeStyle="#b58d33",o.lineWidth=2,o.strokeRect(a+46,g+4,l-92,110),o.fillStyle="#e7c152",o.font='700 18px "Songti SC", serif',o.fillText("☠ 本季头号索命凶器",a+64,g+36),e.card.mostLethalWeapon){const $=e.card.mostLethalWeapon;o.fillStyle="#fff1d4",o.font='900 26px "Songti SC", serif',o.fillText(`【${$.name}】 · 共克死 ${$.kills} 任主人`,a+64,g+72),o.fillStyle="#cbb792",o.font='500 16px "PingFang SC", "Microsoft YaHei", sans-serif',o.fillText(`亡魂名录：${$.victims.join("、")||"无名氏"}`,a+64,g+100)}else o.fillStyle="#d4c3a4",o.font='600 20px "PingFang SC", "Microsoft YaHei", sans-serif',o.fillText("本季尚未养出沾血精良凶器 —— 掌柜手下留情了！",a+64,g+76);const v=u+d-52;return o.strokeStyle="rgba(74, 48, 22, 0.35)",o.lineWidth=1.5,o.beginPath(),o.moveTo(a+42,v-30),o.lineTo(a+l-42,v-30),o.stroke(),o.fillStyle="#5c4124",o.font='600 17px "PingFang SC", "Microsoft YaHei", sans-serif',o.textAlign="left",o.fillText("「一间开在锁妖塔脚下的正经装备铺 · 概不退换」",a+44,v),o.fillStyle="#9c241b",o.fillRect(578,v-22,92,30),o.fillStyle="#fff3dd",o.font='800 16px "Songti SC", serif',o.textAlign="center",o.fillText("童叟无欺",624,v-1),n.toDataURL("image/png")}class Tl{constructor(t){V(this,"root");V(this,"meta");V(this,"state");V(this,"savedRunExists",!1);V(this,"morningStock",[]);V(this,"morningSelected",new Set);V(this,"servingIdx",null);V(this,"serveTab","goods");V(this,"pickedUid",null);V(this,"previewFakeLv",null);V(this,"pickedIntel",null);V(this,"fakeIntelToggle",!1);V(this,"sliderPrice",0);V(this,"intelTierIdx",1);V(this,"lastTickPrice",-1);V(this,"d1DraggedSlider",!1);V(this,"gmTapCount",0);V(this,"gmTapTimer",0);V(this,"stageSpecialBubble",null);V(this,"lastShownRep",50);V(this,"expedOut",null);V(this,"shareCardDataUrl",null);V(this,"expedCust",null);V(this,"expedStepShown",0);V(this,"expedTimer",null);V(this,"expedSpeed",S.defaultExpedSpeed);V(this,"settingsExpandGm",!1);V(this,"rentChoice","pay");V(this,"overlay",null);V(this,"lastRenderedOverlay",null);V(this,"overlayOrigin",{x:70,y:4});V(this,"overlayClosing",!1);V(this,"dayBookAnimPending",!1);V(this,"codexTab","weapon");V(this,"archiveTab","ach");V(this,"upgradeTab","all");V(this,"desktopRightTab","monster");V(this,"lightboxEl",null);V(this,"lightboxKeyHandler",null);V(this,"lightboxResizeHandler",null);V(this,"guestCardTargetIdx",null);V(this,"salvageCtx",null);V(this,"caughtInfo",null);V(this,"pendingBuyback",null);V(this,"epiphanyContent",null);V(this,"toastMsg","");V(this,"toastTimer",null);V(this,"skipTutorDraft",!1);V(this,"selectedStyle","classic");V(this,"selectedContracts",new Set);V(this,"betOptIdx",0);V(this,"betStake",30);V(this,"gollumDayLogs",[]);V(this,"prologueStep",0);V(this,"nudgeBook",!1);V(this,"nudgeLog",!1);V(this,"unreadRulesCount",0);this.root=t,this.meta=Nr();const s=jo();this.savedRunExists=!!(s&&s.phase!=="boot"&&s.phase!=="end"),this.state=Pe(this.meta,!1),this.render()}withPreviewFake(t,s){if(t===null||this.previewFakeLv===null)return s();const n=this.state.inv[t];if(!n||n.fake===this.previewFakeLv)return s();const o=n.fake;n.fake=this.previewFakeLv;try{return s()}finally{n.fake=o}}flashRepDelta(t){const s=this.root.querySelector(".phone"),n=this.root.querySelector(".tb-rep");if(!s||!n)return;n.classList.remove("rep-pop-up","rep-pop-down"),n.offsetWidth,n.classList.add(t>0?"rep-pop-up":"rep-pop-down");const o=s.getBoundingClientRect(),i=n.getBoundingClientRect(),r=document.createElement("div");r.className=`rep-float ${t>0?"up":"down"}`,r.textContent=`风评 ${t>0?"+":"−"}${Math.abs(t)}`,r.style.left=`${Math.round(i.left-o.left+i.width/2)}px`,r.style.top=`${Math.round(i.bottom-o.top+4)}px`,s.appendChild(r),window.setTimeout(()=>r.remove(),1450)}showStampFlash(t="概不退换"){const s=this.root.querySelector(".phone");if(!s)return;const n=s.querySelector(".stamp-flash");n&&n.remove();const o=document.createElement("div");o.className="stamp-flash",o.innerHTML=`<div class="stamp-seal-inner">${w(t)}</div>`,s.appendChild(o),window.setTimeout(()=>o.remove(),760)}captureOrigin(t){const s=this.root.querySelector(".phone");if(!s||!t){this.overlayOrigin={x:72,y:5};return}const n=s.getBoundingClientRect(),o=t.getBoundingClientRect(),i=he(Math.round((o.left+o.width/2-n.left)/Math.max(1,n.width)*100),8,92),r=he(Math.round((o.top+o.height/2-n.top)/Math.max(1,n.height)*100),3,92);this.overlayOrigin={x:i,y:r}}closeOverlayAnimated(t){if(!this.overlay||this.overlayClosing){t==null||t();return}const s=this.root.querySelector(".overlay");if(!s){this.overlay=null,this.render(),t==null||t();return}this.overlayClosing=!0,S.page(),s.classList.add("closing"),window.setTimeout(()=>{this.overlayClosing=!1,this.overlay=null,this.render(),t==null||t()},230)}showToast(t){var i;this.toastMsg=t;const s=this.root.querySelector(".phone");if(!s)return;let n=s.querySelector(".toast-stack");for(n||(n=document.createElement("div"),n.className="toast-stack",s.appendChild(n));n.children.length>=4;)(i=n.firstElementChild)==null||i.remove();const o=document.createElement("div");o.className="toast-item",o.textContent=t,n.appendChild(o),requestAnimationFrame(()=>o.classList.add("show")),window.setTimeout(()=>{o.classList.add("out"),window.setTimeout(()=>{o.remove(),n&&n.children.length===0&&(this.toastMsg="")},220)},2200)}shakeEl(t){t&&(t.classList.remove("ui-shake"),t.offsetWidth,t.classList.add("ui-shake"))}triggerClimaxFX(t,s,n){const o=this.root.querySelector(".phone");if(!o)return;o.querySelectorAll(".climax-fx-layer").forEach(u=>u.remove()),t==="jackpot"?S.jackpot():t==="blood"?S.bloodAwaken():t==="busted"?S.busted():S.champFanfare(),o.classList.remove("shake-hit","shake-heavy"),o.offsetWidth,o.classList.add(t==="busted"||t==="blood"?"shake-heavy":"shake-hit"),window.setTimeout(()=>o.classList.remove("shake-hit","shake-heavy"),520);const i=t==="jackpot"?["🪙","✦","🪙","★","🪙"]:t==="blood"?["🩸","☠","✦","🩸","⚔"]:t==="busted"?["⚠","⚖","✕","⚠","⚖"]:["👑","✦","🏆","★","👑"],r=Array.from({length:14},(u,l)=>{const d=l/14*Math.PI*2+l%3*.14,h=70+l%4*32,f=Math.round(Math.cos(d)*h),b=Math.round(Math.sin(d)*h),c=(l%2===0?1:-1)*(40+l*18);return`<span class="climax-part" style="--dx:${f}px;--dy:${b}px;--rot:${c}deg">${i[l%i.length]}</span>`}).join(""),a=document.createElement("div");a.className=`climax-fx-layer ${t}`,a.innerHTML=`
      <div class="climax-burst">${r}</div>
      <div class="climax-stamp">
        <div class="climax-stamp-title">${w(s)}</div>
        <div class="climax-stamp-sub">${w(n)}</div>
      </div>
    `,o.appendChild(a),window.setTimeout(()=>a.remove(),1850)}fireExpedFinaleClimax(t){var s;t.champWin?this.triggerClimaxFX("champ","冠军斩穿十层！","深渊已破 · 掌柜名震全城"):t.weaponAwakened?this.triggerClimaxFX("blood",t.weaponAwakened.stage===2?"传世凶器觉醒！":"兵刃饮血觉醒！",`【${t.weaponAwakened.name}】已克死 ${t.weaponAwakened.kills} 任主人`):(s=t.betResult)!=null&&s.won&&t.betResult.payout>=150?this.triggerClimaxFX("jackpot",`盘口大胜 +${t.betResult.payout}G！`,"暗窗筹码哗啦啦倒进腰包"):t.alive?S.page():S.coin()}persist(){this.state.phase!=="boot"&&this.state.phase!=="end"&&(Ur(this.state),this.checkAndAnnounceAchievements(),this.syncRulesProgress())}syncRulesProgress(){const t=kr(this.state,this.meta);t.length&&(Me(this.meta),this.unreadRulesCount+=t.length,t.length===1?this.showToast(`✍ 店规新添一条：「${t[0].title}」`):this.showToast(`✍ 掌柜店规新添 ${t.length} 条门道，随时可点顶栏翻看`))}checkAndAnnounceAchievements(t){const s=Zs(this.state,this.meta,{endingId:(t==null?void 0:t.endingId)??void 0,isEnding:t==null?void 0:t.isEnding,champUnknownName:t==null?void 0:t.champUnknownName});s.length&&(Me(this.meta),S.fanfare(),s.forEach((n,o)=>{window.setTimeout(()=>this.showAchievementBanner(n.icon,n.name,n.rewardLegacy),o*950)}))}showAchievementBanner(t,s,n){if(typeof document>"u")return;let o=document.getElementById("ach-banner-stack");o||(o=document.createElement("div"),o.id="ach-banner-stack",o.className="ach-banner-stack",document.body.appendChild(o));const i=document.createElement("div");i.className="ach-toast",i.innerHTML=`
      <span class="ach-toast-ic">${t}</span>
      <div class="ach-toast-txt">
        <div class="ach-toast-k">🏆 成就解锁 · 传承点 +${n}</div>
        <div class="ach-toast-v">${w(s)}</div>
      </div>`,o.appendChild(i),requestAnimationFrame(()=>i.classList.add("in")),window.setTimeout(()=>{i.classList.remove("in"),i.classList.add("out"),window.setTimeout(()=>i.remove(),300)},3400)}currentCustomer(){return this.servingIdx!==null?this.state.customers[this.servingIdx]??null:null}getTutStep(){var s,n,o,i,r,a,u;const t=this.state;if(t.skipTutor||t.phase==="boot"||t.phase==="prologue"||t.phase==="end")return null;if(t.day===1){if(t.phase==="morning")return this.morningSelected.has("w3")?"d1_open_shop":"d1_pick_sword";if(t.phase==="counter"&&this.servingIdx===null&&!((s=t.customers[0])!=null&&s.done))return"d1_pick_cust";if(t.phase==="counter"&&this.servingIdx===0&&!((n=t.customers[0])!=null&&n.done))return t.customers[0].bought.length?"d1_send":this.pickedUid===null?"d1_pick_item":this.d1DraggedSlider?"d1_deal":"d1_slide";if(t.phase==="counter"&&this.servingIdx===null&&t.customers.length>0&&t.customers.every(l=>l.done)&&!t.tutDone.d1CodexGuided)return this.overlay!=="codex"?"d1_open_codex":t.tutDone.d1CodexMonster?t.tutDone.d1CodexPeople?"d1_codex_close":"d1_codex_people":"d1_codex_monster"}if(t.day===2){if(t.phase==="morning"&&this.morningStock.some(l=>l.id==="w6"))return this.morningSelected.has("w6")?"d2_open_shop":"d2_pick_hammer";if(t.phase==="counter"&&this.servingIdx===null&&!((o=t.customers[0])!=null&&o.done))return"d2_pick_cust";if(t.phase==="counter"&&this.servingIdx===0&&this.serveTab==="goods"&&!((i=t.customers[0])!=null&&i.intel)&&!((r=t.customers[0])!=null&&r.done))return"d2_tab_intel"}if(t.day===3){if(t.phase==="counter"&&this.servingIdx===null&&!((a=t.customers[0])!=null&&a.done))return"d3_pick_cust";if(t.phase==="counter"&&this.servingIdx===0&&this.pickedUid!==null&&(this.previewFakeLv??0)===0&&!((u=t.customers[0])!=null&&u.bought.length))return"d3_pick_fake"}if(t.day===4){if(!X(t,"B0")&&t.cash>=160&&(t.phase==="morning"||t.phase==="counter"))return this.overlay==="upgrade"?"d4_buy_b0":"d4_open_up";if(X(t,"B0")&&t.phase==="counter"&&this.servingIdx!==null){const l=this.currentCustomer();if(l&&$t(l)&&!t.activeBet&&!t.tutDone.d4BetGuided)return"d4_pick_bet"}}return null}getGuideHint(){var n;const t=this.state;if(t.phase==="boot"||t.phase==="prologue"||t.phase==="end")return null;const s=this.getTutStep();return s==="d1_pick_sword"?"教学 1/6：先点高亮的【铁剑】加入必进清单。":s==="d1_open_shop"?"教学 2/6：【铁剑】已锁定！可自由再多挑 1 件进货，或直接点底部【买下并开门迎客】！":s==="d1_pick_cust"?"教学 3/6：点击高亮的第一位【贪婪剑士】招待他。":s==="d1_pick_item"?"教学 4/6：点击货架高亮的【铁剑】，展开黄铜天平议价台。":s==="d1_slide"?"教学 5/6：左右拖动高亮的【黄铜天平滑块】，盯着上方客人表情试探他能接受的最高价！":s==="d1_deal"?"教学 5/6：看到客人脸色随报价变化了吧？选好价格点高亮的【盖章成交】！":s==="d1_send"?"教学 6/6：点底部高亮的【送客进塔 ›】，看他进塔后会发生什么！":s==="d1_open_codex"?"打烊前最后一课：点顶栏高亮的【册】翻开图鉴！货品底价、怪物弱点与客人脾气全在里面！":s==="d1_codex_monster"?"图鉴导览 1/3：【货品】记着所有装备攻防与底价；现在点高亮的【怪物】页签看看！":s==="d1_codex_people"?"图鉴导览 2/3：【怪物】记着弱点抗性与必杀机制；现在点高亮的【客谱】页签！":s==="d1_codex_close"?"图鉴导览 3/3：【客谱】记着各职业与性格脾气！看明白就点【合上图鉴】去打烊吧！":s==="d2_pick_hammer"?"第 2 天教学：先点高亮的【战锤】（钝器克石像鬼）加入进货单。":s==="d2_open_shop"?"【战锤】已锁定！可自由再选其他货品，或点底部【买下并开门迎客】体验卖情报！":s==="d2_pick_cust"?"点击第一位【谨慎游侠】，体验卖怪物情报。":s==="d2_tab_intel"?"点击高亮的【卖情报】页签 —— 消息零成本，真假由你定！":s==="d3_pick_cust"?"第 3 天教学：点击第一位【贪婪法师】（不验货），体验贴假标暴利！":s==="d3_pick_fake"?"点击高亮的【做旧】贴假标 —— 看账面飙升后直接盖章成交！":s==="d4_open_up"?"第 4 天赌坊教学：先点顶栏高亮的【屋】进后屋建赌坊，今天每位客都能押注！":s==="d4_buy_b0"?"点击高亮的【后门暗窗 160G】动工，立刻开启地下生死盘口！":s==="d4_pick_bet"?"暗窗已开！点底部高亮的【押一注】，顺手赌他死在哪层再送进塔！":!t.skipTutor&&t.day===1&&t.phase==="counter"&&this.servingIdx===null&&((n=t.customers[0])!=null&&n.done)?t.customers.every(i=>i.done)&&t.tutDone.d1CodexGuided?"三大核心图鉴都摸熟啦！现在点底部【打烊结算】进入第 2 天！":fe(t).some(i=>i.origin==="recovered")&&t.customers.some(i=>!i.done)?"看见那把【沾灰回收】的铁剑了吗？再卖给下一位客人，一把剑赚两份钱！":"头一单开张漂亮！可继续接待剩余客人，送走后一起看看图鉴再打烊。":!t.skipTutor&&t.day===5&&!t.tutDone.gollumOpened&&t.phase==="counter"&&this.servingIdx===null?"第 5 天解锁【咕噜窝】！点下方去给灰爪与金牙派工、买件顺手装备吧。":!t.skipTutor&&t.day===6&&t.dailyEncounter&&!t.dailyEncounter.resolved&&t.phase==="counter"&&this.servingIdx===null?"第 6 天起：塔下奇遇微剧场开张！精良(蓝)以上武器克死主人还会觉醒【凶器】！":null}render(){var y,C,x,G,L;const t=this.state,s=t.phase==="boot"||t.phase==="prologue",n=this.getGuideHint(),o=this.getTutStep(),i=t.day>=2||t.skipTutor,r=!!((y=t.underworld)!=null&&y.unlocked),a=(((C=t.underworld)==null?void 0:C.orders)??[]).filter(E=>!E.resolved).length,u=!!((x=t.salon)!=null&&x.unlocked),l=(((G=t.salon)==null?void 0:G.invites)??0)+(((L=t.salon)==null?void 0:L.blackmail)??0),d=o==="d1_open_codex",h=o==="d4_open_up",f=d||h,b=s?"":`
        <header class="topbar">
          <div class="tb-l ${f?"tut-dim":""}">
            <span class="tb-day" id="tbDayBtn" title="连续点击 5 次快捷展开开发者工具">第<b>${t.day}</b>天</span>
            <div class="tb-stats">
              <span class="tb-gold">${Math.round(t.cash)}G</span>
              <span class="tb-rep" data-open-overlay="rep" style="color:${t.rep<20?"var(--red)":t.rep<30?"var(--gold)":"var(--ink)"}">誉<b>${Math.round(t.rep)}</b></span>
            </div>
          </div>
          <div class="tb-actions">
            ${u?`<button class="tb-btn tb-charm-vera ${!f&&l>0?"pulse":""} ${f?"tut-dim":""}" data-open-overlay="salon" title="绯红沙龙 · 头牌薇拉暗阁">
                     <span style="font-size:12px;line-height:1">🏮</span><span>阁</span>${l>0?`<em class="tb-cnt vera-cnt">${l}</em>`:""}
                   </button>`:""}
            ${r?`<button class="tb-btn tb-charm-uw ${!f&&a>0?"pulse":""} ${f?"tut-dim":""}" data-open-overlay="underworld" title="鬼舌 · 塔底怪物暗市">
                     <span style="font-size:13px;line-height:1">👁</span><span>鬼</span>${a>0?`<em class="tb-cnt uw-cnt">${a}</em>`:""}
                   </button>`:""}
            ${i?`<button class="tb-btn tb-charm-up ${h?"tut-spotlight pulse":d?"tut-dim":""}" data-open-overlay="upgrade" title="后屋动工（随时可建）">
                     ${Et("upgrade")}<span>屋</span>
                   </button>`:""}
            <button class="tb-btn tb-charm-ledger ${!f&&this.nudgeLog?"nudge-glow":""} ${f?"tut-dim":""}" data-open-overlay="journal" title="经营账本">
              ${Et("ledger")}<span>账</span><em class="tb-cnt">${t.journal.filter(E=>E.d===t.day).length}</em>
            </button>
            <button class="tb-btn tb-charm-codex ${d?"tut-spotlight pulse":h?"tut-dim":this.nudgeBook?"nudge-glow":""}" data-open-overlay="codex" title="黑店图鉴">
              ${Et("codex")}<span>册</span><em class="tb-cnt">${De(t)}</em>
            </button>
            <button class="tb-btn tb-charm-rules ${f?"tut-dim":""}" data-open-overlay="rules" title="掌柜店规">${Et("rules")}${this.unreadRulesCount>0?'<span class="tb-rule-dot" aria-hidden="true"></span>':""}</button>
            <button class="tb-btn tb-charm-sound ${S.muted?"muted":""} ${f?"tut-dim":""}" data-open-overlay="settings" title="游戏设置与音量调节">${Et(S.muted?"muted":"sound")}</button>
          </div>
        </header>
        <div class="season-bar ${f?"tut-dim":""}">
          <span>赛季</span>
          <div class="sb-cells">
            ${Mo.map((E,q)=>{const R=t.day>E,Z=!R&&(q===0||t.day>Mo[q-1]);return`<div class="sb-cell ${R?"done":""} ${Z?"cur":""} ${q===5?"final":""}"></div>`}).join("")}
          </div>
          <span>${t.day} / 30</span>
          ${(()=>{const E=Bt(t.day);return E==="gold_rush"?'<span class="badge q5" style="margin-left:3px">🔥淘金景气</span>':E==="crackdown"?'<span class="badge fake" style="margin-left:3px">⚖严打紧缩</span>':E==="reckoning"?'<span class="badge blood1" style="margin-left:3px">🩸清算狂热</span>':""})()}
        </div>
        ${n?`<div class="guide-strip">
                 <span class="guide-tag">${o?"步骤指引":"掌柜便签"}</span>
                 <span id="guideHintText" style="flex:1;min-width:0">${n}</span>
                 ${t.skipTutor?"":'<button class="guide-skip" data-action="skipAllTutor">跳过</button>'}
               </div>`:""}
      `,c=t.phase==="counter"||t.phase==="morning"||t.phase==="exped";let p="";t.phase==="boot"?p=this.renderBoot():t.phase==="prologue"?p=this.renderPrologue():t.phase==="morning"?p=this.renderMorning():t.phase==="counter"&&this.servingIdx!==null?p=this.renderServe():t.phase==="counter"?p=this.renderCounter():t.phase==="exped"?p=this.renderExped():t.phase==="dayEnd"?p=this.renderDayEnd():t.phase==="rent"?p=this.renderRent():t.phase==="end"&&(p=this.renderEnding());const m=this.renderOverlay(),k=!!m&&this.overlay!==this.lastRenderedOverlay;this.lastRenderedOverlay=m?this.overlay:null;const g=wl(t,this.meta),v=Sl(t,this.desktopRightTab);this.root.innerHTML=`
      <div class="stage ${s?"is-boot":""}">
        ${g}
        <div class="phone" style="--bg-wood-url:url('${K.bgWoodDesk}');--bg-parchment-url:url('${K.bgParchment}')">
          ${b}
          ${c?`<div class="pov-layout" id="mainScreen">${p}</div>`:`<main class="screen ${t.phase==="boot"?"boot-screen":""}" id="mainScreen">${p}</main>`}
          ${m?`<div class="overlay ${k?"is-entering":""}" style="--origin-x:${this.overlayOrigin.x}%;--origin-y:${this.overlayOrigin.y}%">${m}</div>`:""}
        </div>
        ${v}
      </div>
    `,this.dayBookAnimPending=!1,this.overlay==="salon"||this.overlay==="veraComic"||this.overlay==="trueVeraInvite"?S.setMood("salon"):this.overlay==="underworld"||this.overlay==="thirdGollumComic"?S.setMood("underworld"):t.phase==="end"?S.setMood(t.ending==="crimson_sovereign"?"salon":"ending"):t.phase==="rent"||t.phase==="exped"||this.overlay==="pressure"?S.setMood("tense"):S.setMood("shop"),this.bindEvents();const $=Math.round(t.rep);if(!s&&$!==this.lastShownRep){const E=$-this.lastShownRep;this.lastShownRep=$,Math.abs(E)>0&&Math.abs(E)<=30&&this.flashRepDelta(E)}else s&&(this.lastShownRep=$)}renderPrologue(){const t=[{tag:"序 幕 · 一",img:K.prologueTower,title:"锁妖塔现世，满城尽是发财梦",body:"荒原尽头一夜之间矗起一座直插云霄的锁妖高塔。商会把怪物悬赏令贴满了十字路口的公告牌——斩一层妖物赏金管饱半年，杀穿顶层更是封爵发财。<br><br>消息一出，四面八方的赏金猎人、落魄剑士、游侠与学徒扛着生锈铁片蜂拥而至，人人都觉着自己就是下一个屠龙大侠。",btn:"继续 ›"},{tag:"序 幕 · 二",img:K.prologueGollums,title:"淘金热里，最稳的生意是卖铲子",body:"你没那进塔送命的莽劲，倒是在塔门正对面盘下了这间歪脖子装备铺——趁着这波赏金大潮，高低得先发一笔横财。<br><br>铺子里还养着两只你从后巷捡回来的<b>小咕噜</b>。平时它们乖乖帮你擦头盔、扫灰尘、咬金币验成色——就是有个怪癖：<b>天一擦黑就爱钻进塔底乱翻，别人落下的破烂总被它们悄悄拖回后门。</b>",btn:"继续 ›"},{tag:"序 幕 · 三",img:K.shopStage,title:"离收租还有五天，开门大吉！",body:'窗外已排起长队，每个人的钱袋都叮当作响。商会收租官五天后就会敲门，能不能在这黄金时代赚个盆满钵满，全看今天头一单。<br><br>你点亮柜台油灯，擦净黄铜天平，挂起木招牌清了清嗓子：<br><b class="gold">「欢迎各位大侠！货真价实、童叟无欺——顺带一提，出门概不退换。」</b>',btn:"点灯 · 开张大吉"}],s=t[this.prologueStep]??t[0];return`
      <div class="prologue-wrap">
        <div class="parchment-panel">
          <div class="rb-top" style="margin-bottom:8px">
            <span class="wax-badge">${s.tag}</span>
            <button class="btn btn-ink-ghost btn-sm" style="width:auto;padding:4px 10px;font-size:12px" data-action="skipPrologue">跳过序幕</button>
          </div>
          <div class="woodcut-frame zoomable-art" data-zoom-img="${s.img}" data-zoom-title="${w(s.tag+" · "+s.title)}" data-zoom-cap="${w(s.title)}">
            <img class="prologue-art" src="${s.img}" alt="${s.title}" />
          </div>
          <div class="pg-title ink-title" style="text-align:left;letter-spacing:1.5px;font-size:18px;margin:10px 0 8px">${s.title}</div>
          <div class="prologue-copy">${s.body}</div>
        </div>
        <button class="btn btn-stamp" data-action="nextPrologue">${s.btn}</button>
      </div>
    `}renderBoot(){const t=We.find(o=>o.id===this.selectedStyle)??We[0],s=We.map((o,i)=>{var u;const r=!!((u=this.meta.unlockedStyles)!=null&&u[o.id]),a=this.selectedStyle===o.id;return`
        <div class="style-card ${a?"on":""} ${r?"":"locked"} tilt-${i%4}" data-pick-style="${o.id}">
          <span class="style-pin"></span>
          ${Hi(o.id)}
          <div class="style-card-body">
            <div class="style-card-name">${o.name}${r?"":' <span class="style-lock-ic">🔒</span>'}</div>
            <div class="style-card-sub">${r?o.tag:o.unlockHint}</div>
          </div>
          ${a?'<span class="style-stamp">定</span>':""}
        </div>`}).join(""),n=mn.map((o,i)=>{const r=this.selectedContracts.has(o.id);return`
        <div class="contract-slip ${r?"on":""} ct-${i}" data-toggle-contract="${o.id}">
          <div class="ct-head"><b>${o.name}</b><span class="ct-pct">+${o.bonusPct}%</span></div>
          <div class="ct-desc">${o.desc}</div>
          ${r?'<span class="ct-seal">契</span>':""}
        </div>`}).join("");return`
      <div class="boot-wrap">
        <div class="boot-backdrop" style="background-image:url('${K.prologueTower}')"></div>
        <div class="boot-inner">
          <div class="game-logo-hang">
            ${zi()}
          </div>
          <p class="boot-quote">「货真价实，童叟无欺 —— 出门概不退换。」</p>
          ${this.savedRunExists?`<button class="btn btn-stamp" style="margin-bottom:8px" data-action="continueRun">继续上次营业</button>
                 <button class="btn btn-gold-outline" data-action="startNew">重新开一季</button>`:'<button class="btn btn-stamp" data-action="startNew">推 门 营 业</button>'}
          <div class="btn-row" style="width:100%">
            <button class="btn btn-gold-outline btn-sm" style="flex:1.2" data-open-archive="ach">🏆 典藏总馆（成就 ${rt(this.meta)}/${Ie.length}）</button>
            <button class="btn btn-wood btn-sm" style="flex:0.85" data-open-overlay="legacy">祖传账房（${this.meta.legacyPoints} 点）</button>
          </div>
          <div class="btn-row" style="width:100%;margin-top:6px">
            <button class="btn btn-wood btn-sm" data-open-overlay="rules">掌柜店规</button>
            <button class="btn btn-wood btn-sm" data-open-overlay="settings" title="音量调节与游戏设置">⚙ 游戏设置</button>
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
                   <div class="contract-deck">${n}</div>`:""}
          </div>
          ${this.meta.seasonNum>=2||this.meta.totalSeasons>=1?`<div class="boot-opts" style="opacity:0.9;cursor:default">
                   ✦ 第 ${this.meta.seasonNum} 周目 · 已自动去除全部新手引导，开局即完整黑店进程
                 </div>`:`<label class="boot-opts">
                   <input type="checkbox" id="chkSkipTutor" ${this.skipTutorDraft?"checked":""} />
                   跳过新手教学（老掌柜模式：跳过开场与前 4 日引导，直接开放血契）
                 </label>`}
          <div class="boot-foot">第 ${this.meta.seasonNum} 季 · 成就 ${rt(this.meta)}/${Ie.length} · 结局 ${Object.keys(this.meta.endings).length}/9${this.meta.totalSeasons>=1||Object.keys(this.meta.secretClues??{}).length>0?` · 密约 ${Object.keys(this.meta.secretClues??{}).length}/4`:""}</div>
        </div>
      </div>
    `}renderMorning(){var q;const t=this.state,s=so(t);let n=0;for(const R of this.morningSelected){const Z=U[R];Z&&(n+=Ks(t,Z))}const o=Wn(t.day),i=o?`<div class="event-banner act-banner">
           <div class="event-title">🗼 锁妖塔第 ${o.floor} 层封印松动 · 【${o.name}】现身！</div>
           <div>${o.floor===10?"深渊潮涌！塔顶 10 层【深渊之心】全面开启，全城最强冒险者与终局冠军将在此决战！":`高塔雾气又散开一层，第 ${o.floor} 层已可深入探索；清晨货郎已同步运来一批更高阶的新货！`}</div>
         </div>`:"",r=t.actBanner?`<div class="event-banner act-banner">
           <div class="event-title">🔥 ${w(t.actBanner.title)}</div>
           <div>${w(t.actBanner.desc)}</div>
         </div>`:"",a=t.betAuditPending?`<div class="event-banner" style="border-color:var(--red)">
           <div class="event-title">⚠ 地下庄家登门查假赛！</div>
           <div>盘口怀疑度已爆表！庄家带人敲开后门暗窗，不平息风波无法继续押注。</div>
           <div class="btn-row">
             <button class="btn btn-stamp btn-sm" data-bet-audit="bribe">塞 ${t.gollum.gear.g_smoke?90:180}G 封口继续开盘</button>
             <button class="btn btn-ghost btn-sm" data-bet-audit="pause">关暗窗避风头 2 天</button>
           </div>
         </div>`:"",u=t.gollum.scoutNote?`<div class="scout-strip">🐾 ${w(t.gollum.scoutNote)}</div>`:"",l=t.morningEvent,d=l?`<div class="event-banner ${l.kind==="stomachache"?"warn-banner":""}">
           <div class="event-title">货郎今日异动 · ${w(l.title)}</div>
           <div>${w(l.desc)}</div>
           ${l.kind==="mystery_sack"&&!l.sackBought?`<div class="btn-row"><button class="btn btn-stamp btn-sm" data-action="buyMysterySack" ${t.cash<55?"disabled":""}>掏 55G 摸盲盒麻袋！</button></div>`:""}
           ${l.kind==="price_hike"&&!l.haggleDone?'<div class="btn-row"><button class="btn btn-gold-outline btn-sm" data-action="haggleMerchant">跟货郎砍一刀（60% 打 8 折 / 40% 收走 1 件）</button></div>':""}
         </div>`:"",h=t.dayEvent,f=h?`
        <div class="event-banner">
          <div class="event-title">塔下风声 · ${w(h.title)}</div>
          <div>${h.desc}</div>
          ${h.resolved?"":`<div class="btn-row">
                   <button class="btn btn-main btn-sm" data-event-act="accept">${h.kind==="guild_inspect"?"塞 120G 封口":h.kind==="mystery_box"?"花 85G 买下铁箱":"花 70G 请诗人"}</button>
                   <button class="btn btn-ghost btn-sm" data-event-act="decline">${h.kind==="guild_inspect"?"硬扛（−6 风评）":"算了"}</button>
                 </div>`}
        </div>`:"",b=fe(t).length,c=Vt(t),p=Math.max(0,c-b),m=Math.min(s.buy,p),k=this.getTutStep(),g=k==="d1_pick_sword"?"w3":k==="d2_pick_hammer"?"w6":null,v=k==="d1_open_shop"||k==="d2_open_shop",$=k==="d4_open_up",y=this.morningStock.length===0?'<div class="card" style="text-align:center;padding:22px 12px;color:var(--mut)">货郎今天拉肚子歇业，后门空空如也。<br><span class="dim-note">盘活手头存货、贴假标或卖情报撑过今天吧！</span></div>':this.morningStock.map(R=>{var ie;const Z=Ks(t,R),T=this.morningSelected.has(R.id),H=!T&&this.morningSelected.size>=m,B=!T&&n+Z>t.cash,F=!t.skipTutor&&(t.day===1&&R.id==="w3"&&T||t.day===2&&R.id==="w6"&&T),_=$||g!==null&&R.id!==g,A=g===R.id&&!T,j=H||B||_,Q=(ie=t.stockConds)==null?void 0:ie[R.id],W=gs(t).includes(R.id),re=R.kind==="item"?R.dur:Q==="flawed"?Math.max(1,R.dur-1):Q==="fine"?R.dur+1:R.dur,te=!t.skipTutor&&(t.day===1&&R.id==="w3"||t.day===2&&R.id==="w6"||t.day===3&&R.id==="w1"),de=R.kind==="weapon"?`攻 ${R.atk} · ${R.cls.join("/")}${R.el!=="无"?` · ${R.el}`:""} · 耐久 ${re}`:R.kind==="armor"?`防 ${R.def} · 耐久 ${re}`:R.desc;return`
                <div class="item-row ${T?"on":""} ${j?"dis":""} ${A?"tut-spotlight pulse":_?"tut-dim":""}" data-pick-stock="${R.id}">
                  <div class="ic-box q${R.q}">${Re(R,0)}</div>
                  <div class="item-mid">
                    <div class="item-name">
                      <span class="badge q${R.q}">${ls[R.q]}</span>
                      ${w(R.name)}
                      ${A?'<span class="badge rec">👆 点此选中</span>':F?'<span class="badge q5">🔒 教学必带</span>':te?`<span class="badge rec">${t.day===3?"造假用":"推荐先买"}</span>`:""}
                      ${R.blackMarket?'<span class="badge fake">黑市</span>':""}
                      ${Q==="flawed"?'<span class="badge q1">微瑕7折</span>':""}
                      ${Q==="fine"?'<span class="badge q5">顺手+1耐</span>':""}
                      ${W?'<span class="badge q3">明日留货</span>':""}
                    </div>
                    <div class="item-meta">${w(de)}</div>
                  </div>
                  <div class="item-price" style="display:flex;flex-direction:column;align-items:flex-end;gap:3px">
                    <div>${Z}G${Z!==R.cost?`<span class="dim-note" style="text-decoration:line-through;margin-left:3px;font-size:12px">${R.cost}G</span>`:""}</div>
                    ${t.day>=4&&!T&&!_?`<button class="reserve-mini ${W?"on":""}" data-reserve-stock="${R.id}" title="付10G留到明天货架">${W?"已留":"留10G"}</button>`:""}
                  </div>
                </div>`}).join(""),C=this.morningSelected.size===0?b>0?"不进货，直接开门":"空架开门迎客":`买下 ${this.morningSelected.size} 件（−${n}G），开门迎客`,x=b>=c?`<div class="event-banner warn-banner">
             <div class="event-title">📦 货架已摆满（${b} / ${c} 格）</div>
             <div>建【雇个伙计】或【后门当铺】可扩货架，或先挑不需要的滞销货腾格（无风评惩罚）：</div>
             <div class="btn-row">
               <button class="btn btn-stamp btn-sm" data-open-overlay="shelfManager">📦 自选单件清仓</button>
               <button class="btn btn-gold-outline btn-sm" data-action="pawnCheapest">一键清最便宜 1 件</button>
             </div>
           </div>`:"",G=g!==null||$,L=t.crisis?`<div class="event-banner" style="border-color:#c9483e;background:rgba(122,26,20,0.22)">
           <div class="event-title">🌪 ${t.crisis.isManMade?"暗巷人造恐慌":"塔下灾情风口"} · ${w(t.crisis.title)}</div>
           <div>${w(t.crisis.desc)}</div>
         </div>`:"",E=((q=t.salon)==null?void 0:q.vipStockBoostDay)===t.day?`<div class="event-banner" style="border-color:#d8788a;background:rgba(92,22,41,0.28)">
             <div class="event-title">🏮 绯红阁包场排面 · 货郎连夜孝敬尖货！</div>
             <div>听说掌柜昨晚在绯红阁一掷千金挂红灯，货郎今早优先挑出了 ≥2 件高阶「顺手(+1耐)」尖货摆在最前！</div>
           </div>`:"";return`
      <div class="dock-scroll">
        <div class="pg-title">清 晨 · 进 货</div>
        <div class="pg-sub" style="display:flex;align-items:center;justify-content:center;gap:8px;flex-wrap:wrap">
          <span>货架 <b>${b}/${c}</b> 格 · 本日最多再进 ${m} 件（档位上限 ${s.buy}）</span>
          ${b>0&&!$&&g===null?'<button class="shelf-mgr-mini" data-open-overlay="shelfManager">📦 管货/回炉清仓</button>':""}
        </div>
        ${r}
        ${L}
        ${E}
        ${i}
        ${a}
        ${u}
        ${x}
        ${d}
        ${f}
        ${y}
      </div>
      <div class="sticky-foot dock-foot">
        <div class="dim-note" style="text-align:center;margin-bottom:6px">
          已选 <b>${this.morningSelected.size} / ${m}</b> · 合计 <b class="gold">${n}G</b> · 购后余 <b>${Math.round(t.cash-n)}G</b>
        </div>
        <button class="btn btn-main ${v?"tut-spotlight pulse":G?"tut-dim":""}" data-action="finishMorning" ${G?"disabled":""}>${C}</button>
      </div>
    `}renderCounter(){var q,R,Z;const t=this.state,s=to(t),n=xs(t.rep),o=St[n+1],i=ws(t),r=t.customers.filter(T=>!T.done).length,a=!t.skipTutor&&t.day<=3&&t.customers[0]&&!t.customers[0].done,u=t.rep<30,l=et(t),d=cs(t);let h="";if(t.activeStoryBeat){const T=t.activeStoryBeat;T.resolved?T.resultText&&(h=`<div class="story-done-strip">✦ <b>${w(T.npcName)} · 第 ${T.act} 幕</b>：${w(T.resultText)}</div>`):h=`
          <div class="story-pending-bar" data-open-overlay="storyBeat">
            ${uo(T.npcId,34)}
            <div style="flex:1;min-width:0">
              <div class="story-pending-title">✦ 塔下人物志 · ${w(T.npcName)}（第 ${T.act}/4 幕）</div>
              <div class="story-pending-sub">${w(T.chapterTitle)}</div>
            </div>
            <span class="story-pending-cta">开演 ›</span>
          </div>`}let f="";if(t.pressureEvent){const T=t.pressureEvent;T.resolved?T.resultText&&(f=`<div class="story-done-strip" style="border-left-color:var(--red)">⚖ <b>${w(T.title)}</b>：${w(T.resultText)}</div>`):f=`
          <div class="pressure-pending-bar" data-open-overlay="pressure">
            <span style="font-size:22px">${T.kind==="royal_levy"?"👑":T.kind==="tax_audit"?"⚖":"🐍"}</span>
            <div style="flex:1;min-width:0">
              <div class="pressure-pending-title">${w(T.title)}</div>
              <div class="pressure-pending-sub">${w(T.speaker)} 拍着天平催缴 ${T.cashAsk}G</div>
            </div>
            <span class="pressure-pending-cta">应对 ›</span>
          </div>`}const b=[];if((q=t.underworld)!=null&&q.unlocked){const T=t.underworld.orders.filter(H=>!H.resolved).length;b.push(`
        <button class="dl-pill uw ${T>0?"lit":""}" data-open-overlay="underworld">
          ${ho(22)}
          <span><b>鬼舌暗市</b><em>${T>0?`${T} 密单待看`:"今日已清"}</em></span>
        </button>`)}if((R=t.salon)!=null&&R.unlocked){const T=t.salon;b.push(`
        <button class="dl-pill vera ${T.invites>0||T.blackmail>0?"lit":""}" data-open-overlay="salon">
          ${po(22)}
          <span><b>绯红沙龙</b><em>函${T.invites}/${Ae} · 料${T.blackmail}/${Ke}</em></span>
        </button>`)}const c=b.length?`<div class="darkline-dock">${b.join("")}</div>`:"";let p="";if(t.dailyEncounter){const T=t.dailyEncounter;T.resolved?T.resultText&&(p=`<div class="enc-done-strip">${T.polarity==="pos"?"✦":"☠"} <b>${w(T.title)}</b>：${w(T.resultText)}</div>`):p=`
          <div class="enc-pending-bar ${T.polarity}" data-open-overlay="encounter">
            ${wt(T.cls,T.trait,30)}
            <div style="flex:1;min-width:0">
              <div class="enc-pending-title">${T.polarity==="pos"?"✦ 门前奇闻":"☠ 暗巷风波"} · ${w(T.title)}</div>
              <div class="dim-note" style="font-size:12px">${w(T.speaker)} 正在柜台边等你拍板</div>
            </div>
            <span class="enc-pending-cta">处理 ›</span>
          </div>`}let m="";if(t.dailyFlavor){const T=t.dailyFlavor,H=T.fx==="cat_coin"&&!T.claimed;m=`
        <div class="street-flavor-strip ${H?"clickable":""}" data-open-overlay="flavorDetail" title="点击查看完整市井闲闻">
          <span class="sf-ic">${T.icon}</span>
          <div class="sf-body">
            <b>${w(T.title)}</b>
            <span>${w(T.fxHint&&!H?T.fxHint:T.desc)}</span>
          </div>
          ${H?'<button class="sf-cta" data-action="claimFlavor">撸猫 +8G</button>':'<span class="sf-more">全文 ›</span>'}
        </div>`}const k=t.gollumAntic&&!t.gollumAntic.claimed?`<button class="gollum-antic-pill" data-action="claimAntic" title="点一下看看小咕噜在搞什么鬼">
             ${Us(t.gollumAntic.who,22)}
             <span>${w(t.gollumAntic.badge)}</span>
           </button>`:"",g=this.getTutStep(),v=g==="d4_open_up",$=g==="d1_open_codex",y=g==="d1_pick_cust"||g==="d2_pick_cust"||g==="d3_pick_cust",C=t.customers.map((T,H)=>{const B=Be(t,T),F=ve[T.trait],_=At(t,T),A=v||(a||y)&&H>0,j=!v&&(a||y)&&H===0;let Q=j?'<span class="gold">👆 先招待 ›</span>':'<span class="gold">款待 ›</span>';return T.done&&(T.result==="dead"?Q=`<span class="red">死 ${T.deadFloor} 层</span>`:T.result==="refused"?Q='<span class="dim-note">已婉拒</span>':T.result==="fled"?Q='<span class="gold">逃回</span>':Q='<span class="grn">活着回来</span>'),`
          <div class="cust-row ${T.done?"done":""} ${A?"dim tut-dim":""} ${j?"highlight tut-spotlight pulse":""}" data-open-cust="${H}">
            ${wt(T.cls,T.trait,40)}
            <div class="cust-mid">
              <div class="cust-name">
                <span>${w(_)}</span>
                <span class="dim-note" style="font-weight:400">${T.cls}</span>
                <span class="trait-pill" style="background:${F.bgHex};border:1px solid ${F.edgeHex}">${T.trait}</span>
                ${T.returning?'<span class="badge q5">穿着旧货</span>':""}
                ${T.champ?'<span class="badge fake">封存冠军</span>':""}
                ${T.vip?'<span class="badge q3">老主顾</span>':""}
                ${T.darkBuyer?'<span class="badge dark-pill">黑道金主</span>':""}
                ${T.auditorFlagged?'<span class="badge fake">⚠ 暗访便衣</span>':""}
                ${T.avengingFor?'<span class="badge fake">来报仇</span>':""}
                ${T.loanDeal?'<span class="badge q5">赊账进塔</span>':""}
                ${T.waryLead?'<span class="badge fake">带戒心</span>':""}
                ${T.veraInvited?'<span class="badge vera">💋 持绯红邀函</span>':""}
                ${T.customOrder&&!T.customOrder.fulfilled?`<span class="badge custom-order-pill">${Xt(13)} 定制 ${T.customOrder.priceMul}×</span>`:""}
              </div>
              <div class="cust-meta">钱袋 <b class="gold">${T.purse-T.spent}G</b>${B&&B.streak>0?` · 连胜 ${B.streak}/5`:""}${T.customOrder&&!T.customOrder.fulfilled?` · <span class="custom-order-teaser">📜 ${w(T.customOrder.tag)} (+${T.customOrder.bonusGold}G赏)</span>`:B?` · <span class="cust-imp-inline">“${w(B.impression)}”</span>`:""}</div>
            </div>
            <div style="font-size:12px;flex:0 0 auto">${Q}</div>
          </div>`}).join(""),x=fe(t),G=x.length?x.map(T=>{var B;const H=T.bloodStage===2?"(凶器)":T.bloodStage===1?"(沾血)":T.origin==="recovered"?"(回收)":"";return`${((B=U[T.id])==null?void 0:B.name)??"?"}${H}×${T.dur}`}).join("　"):'<span class="red">货架已空</span>';!t.skipTutor&&t.day===4&&X(t,"B0");const L=!t.skipTutor&&t.day===5&&!t.tutDone.gollumOpened,E=this.renderShopTrophyRack(!1);return`
      <div class="pov-stage stage-counter ${$?"tut-dim":""}" style="background-image:url('${K.shopStage}')">
        <div class="wall-plaque ${u?"rotten":""}" data-open-overlay="rep">
          <div class="wall-plaque-tag">${l?"☠ 黑道招牌 · 恶名特权":u?"🍅 泼了烂菜 · 风评":"柜台招牌 · 风评"}</div>
          <div class="wall-plaque-val" style="color:${s.color}">${s.name} · ${Math.round(t.rep)}${i<100?`/${i}`:""}</div>
          <div class="dim-note" style="font-size:12px">${l?"黑道买手+恐吓已开启":o?`再掉 ${Math.max(1,Math.ceil(t.rep-o.min))} 点降档`:"已跌到底"}</div>
        </div>
        ${E}
        <div class="stage-rent-pill">
          <div>第 ${d.day} 天收租</div>
          <b class="gold">${d.due}G</b>
        </div>
        ${k}
        <div class="stage-nameplate stage-wait-pill">
          ${r>0?`门外候着 <b class="gold">${r}</b> 位待宰客人`:"今日客人都已打发完毕"}
        </div>
      </div>

      <div class="pov-desk ${$?"tut-dim":""}">
        ${t.crisis?`<div class="event-banner" style="border-color:#c9483e;margin-bottom:7px">
                 <div class="event-title">🌪 ${w(t.crisis.title)}</div>
                 <div>紧缺 <b>【${w(t.crisis.categoryLabel)}】</b> 建议价 <b>×${t.crisis.priceMul}</b> · 假货识破减半（平价真货 +3 风评 / 高价发国难财 −1 / 卖假 −2）</div>
               </div>`:""}
        ${m}
        ${h}
        ${f}
        ${c}
        ${p}
        ${(Z=t.darkBounty)!=null&&Z.active&&!t.darkBounty.done?'<div class="scout-strip">☠ 暗花生效中：今日只要有客人死在第 2 层及以上，立刻结算 +220G！</div>':""}
        ${C}
        <div class="dim-note" style="text-align:center;margin:8px 0">架上货品：${G}</div>
        <div class="btn-row">
          <button class="btn btn-gold-outline btn-sm ${this.nudgeBook&&!$?"pulse":""} ${v||y||$?"tut-dim":""}" data-open-overlay="codex">图鉴 (${De(t)})</button>
          <button class="btn ${v?"btn-stamp tut-spotlight pulse":"btn-gold-outline"} btn-sm ${y||$?"tut-dim":""}" data-open-overlay="upgrade">${v?"👆 先建后门暗窗":`后屋 (${at(t)}/${Ze.length})`}</button>
          ${je(t)?`<button class="btn btn-gold-outline btn-sm ${L?"pulse":""} ${v||y||$?"tut-dim":""}" data-open-overlay="gollum">咕噜窝</button>`:""}
        </div>
        <button class="btn ${r===0?"btn-main":"btn-ghost"} ${v||y||$?"tut-dim":""}" style="margin-top:8px" data-action="askCloseDay" ${$?"disabled":""}>
          ${r>0?`打烊结算（尚余 ${r} 位）`:"打 烊 结 算"}
        </button>
      </div>
    `}renderShopTrophyRack(t){const s=this.state,n=_s(this.meta),o=fe(s).some(a=>(a.bloodStage??0)>=2);if(s.enshrined.length===0&&!o&&!X(s,"D3"))return"";const i=s.enshrined.slice(0,n).map(a=>{const u=U[a.id];return`<div class="tw-slot lit" title="${w(a.name)}（克死 ${a.kills} 人）">
          ${u?Re(u,0):""}
          <em>☠${a.kills}</em>
        </div>`}).join(""),r=o&&s.enshrined.length<n?'<div class="tw-slot ready pulse" title="点击把架上4杀传世凶器挂上墙！"><b>+挂墙</b></div>':s.enshrined.length===0?'<div class="tw-slot empty"><span>展壁</span></div>':"";return`
      <div class="trophy-wall-rack ${t?"on-serve":"on-counter"}" data-open-overlay="trophyWall" title="镇店凶器展壁：点击查看实时光环与亡魂履历">
        ${i}${r}
      </div>`}renderServe(){const t=this.state,s=this.currentCustomer();if(!s)return"";const n=Be(t,s),o=ve[s.trait],i=s.purse-s.spent,r=[...s.bought];this.serveTab==="goods"&&this.pickedUid!==null&&(s.bought=[...r,this.pickedUid]);const{A:a,D:u,BA:l,BD:d}=this.withPreviewFake(this.pickedUid,()=>({A:Vs(t,s),D:$o(t,s),BA:as(t,s),BD:Ut(t,s)}));s.bought=r;const h=Pt(t.day,a,u),f=Pt(t.day,l,d),b=this.pickedUid!==null?this.previewFakeLv??$e(t,this.pickedUid):0,c=r.some(A=>$e(t,A)>0)||b>0,p=ua[s.trait]??[],m=ha[s.trait]??[];let k=p.length>0&&(t.day+s.oid)%2===0?p[(t.day+s.oid)%p.length]:`「${n?n.impression:o.temperLine}」`;if(t.enshrined.length>0&&m.length>0&&(t.day+s.oid)%2===1){const A=t.enshrined[(t.day+s.oid)%t.enshrined.length];k=m[(t.day+s.oid)%m.length].replace(/\{weapon\}/g,A.name)}s.customOrder&&!s.customOrder.fulfilled&&(k=s.customOrder.quote);let g="nod",v=this.stageSpecialBubble??k;if(this.serveTab==="goods"&&this.pickedUid!==null){const A=this.withPreviewFake(this.pickedUid,()=>Ee(t,s,this.pickedUid));if(A){const j=he(this.sliderPrice||A.basePrice,A.minPrice,A.maxPrice),Q=es(A,j);g=Q.mood,v=Q.line}}else!this.stageSpecialBubble&&s.bought.length>0&&(g="happy",v="「家伙挑得不错！还卖不卖别的，还是送我进塔？」");const $=nn(t,s,this.serveTab==="goods"?this.pickedUid:null),y={weapon:"兵",armor:"甲",item:"符",any:"随"},C=$.map(A=>{const j=A.uid!==null?Se(t,A.uid):void 0,Q=this.pickedUid!==null&&A.uid===this.pickedUid,W=A.uid!==null?t.inv[A.uid]:void 0,re=Q?this.previewFakeLv??(W==null?void 0:W.fake)??0:(W==null?void 0:W.fake)??0,te=j?`q${j.q}`:"",de=((W==null?void 0:W.bloodStage)??0)>=1?"blood-glow":"",ie=A.dead?"dead":Q?"prev":j?"on":"empty",ge=W!=null&&W.mod?`<span class="slot-mod-dot">${os(W.mod)}</span>`:"";return`
          <div class="slot-unit ${ie}" title="${j?w(j.name):A.dead?"不穿护甲":`${y[A.kind]}槽（空）`}">
            <div class="slot-box ${ie} ${te} ${de}">
              <span class="slot-corner">${y[A.kind]}</span>
              ${j?`<div class="slot-item-embed">${Re(j,re)}</div>${ge}`:Wi(A.kind,A.dead)}
            </div>
            <div class="slot-cap">${A.dead?"作废":j?w(j.name):"空"}</div>
          </div>`}).join("");let x="";this.serveTab==="goods"&&this.pickedUid!==null?x=this.renderInlineGoodsDrawer(s,this.pickedUid):this.serveTab==="intel"&&this.pickedIntel!==null&&(x=this.renderInlineIntelDrawer(s,this.pickedIntel));const G=this.serveTab==="goods"?this.renderGoodsShelf(s):this.renderIntelShelf(s),L=$t(s),q=!L&&Tn(t,s)===0?"请改天来（免费）":t.refuseFree>0?"婉拒（免费1次）":"婉拒（风评 −1）",R=this.getTutStep(),Z=R==="d2_tab_intel",T=R==="d1_send",H=R==="d4_pick_bet",B=this.renderShopTrophyRack(!0),F=X(t,"A4")&&!s.teaServed&&(t.teaUsedToday??0)<2,_=Math.max(0,2-(t.teaUsedToday??0));return`
      <div class="pov-stage stage-serve" style="background-image:url('${K.shopStage}')">
        <div class="stage-bubble" id="stageBubble">${w(v)}</div>
        ${B}
        <div id="stageCharWrap">${Do(s.cls,s.trait,g)}</div>
        <div class="stage-nameplate">
          <b>${w(At(t,s))}</b> · ${s.cls}
          <span class="trait-pill" style="background:${o.bgHex};border:1px solid ${o.edgeHex};margin-left:3px">${s.trait}</span>
        </div>
        <div class="stage-pouch">钱袋 ${i}G</div>
      </div>

      <div class="pov-desk">
        <div class="power-strip">
          <div class="ps-num">实际 攻 <b>${Math.round(a)}</b> · 防 <b>${Math.round(u)}</b></div>
          <div style="text-align:right">
            <div>约打到 <b class="${h.min===0?"red":"gold"}">${h.min===0?"1层难过":`第 ${h.min} 层`}</b></div>
            ${c?`<div class="red" style="font-size:12px">他以为：攻${Math.round(l)} 防${Math.round(d)}（${f.min}层）</div>`:'<div class="dim-note" style="font-size:12px">不含怪物克制/机制</div>'}
          </div>
        </div>
        ${s.customOrder?s.customOrder.fulfilled?`<div class="custom-order-slip done">
                   ${Xt(16)}
                   <span><b>定制已达成 · ${w(s.customOrder.title)}</b>（已享 ${s.customOrder.priceMul}× 溢价 + ${s.customOrder.bonusGold}G 赏金！）</span>
                 </div>`:`<div class="custom-order-slip">
                   <div class="cos-head">
                     <span>${Xt(16)} <b>奇葩定制密单 · ${w(s.customOrder.title)}</b></span>
                     <span class="cos-reward">${s.customOrder.priceMul}× 价 + ${s.customOrder.bonusGold}G 赏</span>
                   </div>
                   <div class="cos-want">${w(s.customOrder.wantDesc)}</div>
                 </div>`:""}
        ${F?`<div class="tea-action-bar" data-action="serveTea">
                 <span>🍵 <b>赏金茶座 · 奉茶拉家常</b>（当场套出真名 + 容差+25% + 生还赏25G）</span>
                 <span class="tea-cta">奉茶 (剩${_})</span>
               </div>`:s.teaServed?'<div class="tea-action-bar done">🍵 已奉红茶拉近交情：本单讲价容差 +25%，活着出塔再赏 +25G & +1风评</div>':""}
        ${(()=>{var W;if(!((W=t.salon)!=null&&W.unlocked)||s.done)return"";const A=io[s.trait];if(s.veraInvited)return`<div class="vera-invited-strip">💋 <b>已递绯红邀请函 · ${w(A.effectTitle)}</b><br><span>${w(A.effectDesc)}</span></div>`;if(t.salon.invites>0)return`<div class="vera-invite-bar" data-action="giveVeraInvite">
              <div style="flex:1;min-width:0">
                <b>💋 递出【绯红邀请函】→ ${w(A.effectTitle)}</b>
                <div class="vera-invite-sub">${w(A.effectDesc)}</div>
              </div>
              <span class="vera-invite-cta">递函 (${t.salon.invites}/${Ae})</span>
            </div>`;const j=ro(t);return`<div class="vera-invite-bar empty" data-open-overlay="salon">
            <span>💋 绯红邀请函已用完（约 ${Math.max(1,j-(t.day-t.salon.lastInviteDay))} 天后薇拉小厮再送来）</span>
            <span class="vera-invite-sub">查暗阁 ›</span>
          </div>`})()}
        ${(()=>{const A=za(t,s,this.serveTab==="goods"?this.pickedUid:null);return A.length?`<div class="known-matchup-bar">📖 已探情报：${A.map(j=>`<span class="badge ${j.tone==="dead"?"fake":j.tone==="live"?"q2":"q5"}">${w(j.text)}</span>`).join(" ")}</div>`:""})()}

        <div class="slots-row">${C}</div>

        <div class="tabs">
          <div class="tab ${this.serveTab==="goods"?"on":""} ${Z?"tut-dim":""}" data-serve-tab="goods">卖 货</div>
          <div class="tab ${this.serveTab==="intel"?"on":""} ${ot(t)?"locked":""} ${Z?"tut-spotlight pulse":""}" data-serve-tab="intel">
            ${Z?"👆 卖情报":`卖情报${ot(t)?"（第2天）":""}`}
          </div>
        </div>

        ${x}
        ${G}
      </div>

      <div class="sticky-foot dock-foot">
        ${bs(t)&&L&&t.day>t.betPausedUntil&&!t.betAuditPending?t.activeBet&&t.activeBet.customerOid===s.oid?`<div class="bet-remind-bar staked" data-open-overlay="bet">
                   <span>${ns(16)} 已下注「<b>${w(t.activeBet.label)}</b>」· ${t.activeBet.stake}G × ${t.activeBet.odds}</span>
                   <b class="gold">中奖 +${Math.round(t.activeBet.stake*t.activeBet.odds)}G</b>
                 </div>`:(()=>{const A=Hs(t,s,f.min).sort((j,Q)=>Q.odds-j.odds)[0];return`<div class="bet-remind-bar prompt ${H?"tut-spotlight":""}" data-open-overlay="bet">
                    <span>${ns(16)} <b>别忘押注！</b>暗窗开盘中${A?`（${w(A.label)} 最高 <b>${A.odds}×</b>）`:""}</span>
                    <span class="bet-remind-cta">${H?"👆 押一注":"押一注 ›"}</span>
                  </div>`})():""}
        <div class="btn-row" style="margin-top:0">
          <button class="btn btn-ghost btn-sm ${T||H||Z?"tut-dim":""}" style="flex:0.65" data-action="serveBack">回柜台</button>
          <button class="btn btn-ghost btn-sm ${T||H||Z?"tut-dim":""}" style="flex:0.85" data-action="refuseCust" ${L?"disabled":""}>${L?"已成交":q}</button>
          ${bs(t)?`<button class="btn ${t.activeBet&&t.activeBet.customerOid===s.oid?"btn-stamp":H?"btn-stamp tut-spotlight pulse":"btn-gold-outline"} btn-sm" style="flex:0.82" data-open-overlay="bet">
                   ${ns(15)} ${t.activeBet&&t.activeBet.customerOid===s.oid?`已押 ${t.activeBet.odds}×`:"押一注"}
                 </button>`:""}
          <button class="btn btn-main btn-sm ${T?"tut-spotlight pulse":H?"tut-dim":""}" style="flex:1.25" data-action="sendExped" ${L&&!H?"":"disabled"}>
            ${s.bought.length?T?"👆 送客进塔 ›":"送客进塔 ›":s.intel?"空手进塔 ›":"请先成交"}
          </button>
        </div>
      </div>
    `}renderGoodsShelf(t){var m,k;const s=this.state,n=fe(s);if(!n.length)return`<div class="card" style="text-align:center;color:var(--mut);padding:18px 10px">货架空了 —— ${ot(s)?"今天只能请他改天再来了。":"可以切去「卖情报」做无本买卖。"}</div>`;const o=He[t.cls],i=Be(s,t),r=X(s,"A2")||!!this.meta.perks.memoryPrice||!!s.gollum.gear.g_pencil,a=Math.max(0,t.purse-t.spent),u=this.getTutStep(),l=u==="d1_pick_item"?((m=n.find(g=>g.id==="w3"))==null?void 0:m.uid)??((k=n[0])==null?void 0:k.uid)??null:null,d=u==="d2_tab_intel"||u==="d1_send"||u==="d4_pick_bet",h=(g,v=0)=>{if(g.kind==="weapon"){const $=Math.max(...g.cls.map(y=>o.fit[y]??1));return{label:"实攻",val:Math.round((g.atk+v)*$)}}if(g.kind==="armor"){const $=g.perk==="mage_robe"&&t.cls==="法师"?1.4:o.fit.甲??1;return{label:"实防",val:Math.round(g.def*$)}}return{label:"效用",val:0}},f=n.map(g=>{var q;const v=U[g.id],$=zt(s,t,v),y=!$&&bo(s,t,v),C=!!(t.customOrder&&!t.customOrder.fulfilled&&Kt(g,v,t.customOrder));let x=0;if(y){const R=fs(s,t,v),Z=R!==null?Se(s,R):void 0;if(Z){const T=h(Z,R!==null?((q=s.inv[R])==null?void 0:q.bonusAtk)??0:0);x=h(v,g.bonusAtk??0).val-T.val}}const G=h(v,g.bonusAtk??0).val,L=l===g.uid?-1:C&&($||y)?0:$||y&&x>0?1:y?2:3,E=(v.kind==="item"?t.bought.length>0?120:15:G*10)+v.q*12+(g.bloodStage??0)*18;return{it:g,g:v,ok:$,sw:y,orderHit:C,swapDiff:x,tier:L,score:E}});f.sort((g,v)=>g.tier-v.tier||v.score-g.score);let b=!1;const c=t.bought.length>0&&n.some(g=>{var v;return((v=U[g.id])==null?void 0:v.kind)==="item"&&zt(s,t,U[g.id])})?`<div class="upsell-strip">😏 <b>趁热打铁 · 顺手搭售：</b>${w(Jt.item[(s.day+t.oid)%Jt.item.length])} <span class="gold">（消耗品容差 +18%）</span></div>`:"",p=f.map(({it:g,g:v,ok:$,sw:y,orderHit:C,tier:x})=>{var ge,J;let G="";x===3&&!b&&f.some(se=>se.tier<3)&&(b=!0,G='<div class="shelf-dim-divider"><span>以下暂不适配或装备槽已满</span></div>');const L=Math.max(8,Math.round(an(s,v,t.cls,g.uid)*yn(s,v,g.uid,t))),E=this.pickedUid===g.uid,q=$e(s,g.uid),R=_a(s,v),Z=!!s.gollum.gear.g_horn&&!s.gollum.loudUsedToday&&s.gollum.freeBoostUid!==g.uid,T=X(s,"C4")&&(s.reforgeUsedToday??0)<1&&v.kind!=="item"&&g.dur===1,H=s.gollum.freeBoostUid===g.uid,B=l===g.uid,F=d||l!==null&&l!==g.uid,_=g.bloodStage===2?`<span class="badge blood2">☠ 传世凶器×${g.kills}</span>`:g.bloodStage===1?`<span class="badge blood1">🩸 沾血×${g.kills}</span>`:"",A=g.mod?`<span class="badge mod-pill">${os(g.mod)}${Gt[g.mod].name}</span>`:"",j=R?`<span class="badge ${R.tone==="dead"?"fake":"q2"}">${R.text}</span>`:"",Q=g.origin==="recovered"?`<span class="badge recycled">沾灰回收${(g.recycledCount??1)>1?` ×${g.recycledCount}`:""}</span>`:g.boughtDay===s.day?'<span class="badge fresh">刚进新货</span>':"",W=C&&($||y)?`<span class="badge custom-hit-pill">★ 定制命中 ${t.customOrder.priceMul}×</span>`:"",re=v.kind==="weapon"?`攻 ${v.atk}${g.bonusAtk?`+${g.bonusAtk}`:""}${v.el!=="无"?`·${v.el}`:""} · ${v.cls.map(se=>`${se}×${(o.fit[se]??1).toFixed(1)}`).join("/")}`:v.kind==="armor"?`防 ${v.def} · 护甲×${(v.perk==="mage_robe"&&t.cls==="法师"?1.4:o.fit.甲).toFixed(1)}${v.perk==="mage_robe"?"·免沉默":""}`:v.desc;let te="";if(y){const se=fs(s,t,v),xe=se!==null?Se(s,se):void 0;if(xe){const _e=h(xe,se!==null?((ge=s.inv[se])==null?void 0:ge.bonusAtk)??0:0),P=h(v,g.bonusAtk??0),D=P.val-_e.val,O=D>0?"grn":D<0?"red":"dim-note",I=D>0?`+${D}`:`${D}`;te=`<div class="swap-diff-line">换下【${w(xe.name)}】：${P.label} ${_e.val} → <b>${P.val}</b> <b class="${O}">(${I})</b></div>`}}const de=r&&i?i.lastPaidByGoods[v.id]:void 0,ie=!!(de&&de>0&&de<=a)&&($||y)&&!F&&l===null;return`${G}
          <div class="item-row ${E?"on":""} ${C&&($||y)?"order-hit-row":""} ${$||y?"":"dis"} ${B?"tut-spotlight pulse":F?"tut-dim dis":""}" data-pick-uid="${g.uid}">
            <div class="ic-box q${v.q}">${Re(v,q)}</div>
            <div class="item-mid">
              <div class="item-name">
                <span class="badge q${v.q}">${ls[v.q]}</span>
                ${w(v.name)}
                ${W}
                ${B?'<span class="badge rec">👆 点此议价</span>':""}
                ${_}
                ${A}
                ${j}
                ${Q}
                ${q?`<span class="badge fake">${ut[q].name}</span>`:""}
                ${((J=s.salon)==null?void 0:J.perfumeGoodsId)===g.id?'<span class="badge vera">💋 沾脂粉+12%</span>':""}
                ${s.crisis&&Ts(v,s.crisis.category)?`<span class="badge fake">🔥国难×${s.crisis.priceMul}</span>`:""}
                ${H?'<span class="badge q5">喇叭+25%</span>':""}
                <span class="dim-note" style="font-size:12px">耐久 ${g.dur}</span>
              </div>
              <div class="item-meta">${w(re)}</div>
              ${te}
            </div>
            <div class="item-price" style="display:flex;flex-direction:column;align-items:flex-end;gap:3px">
              <div>${$?`约 ${L}G`:y?`<span class="swap-tag">以旧换新<br>${L}G</span>`:`<span class="red" style="font-size:12px">${vi(t,v)}</span>`}</div>
              ${ie?`<button class="reserve-mini quick-mem" data-quick-mem="${g.uid}:${de}" title="按该老客上次掏过的记忆价一键成交">⚡记忆 ${de}G</button>`:""}
              ${Z&&($||y)?`<button class="reserve-mini" data-use-horn="${g.uid}">📣喊+25%</button>`:""}
              ${T?`<button class="reserve-mini" data-reforge-uid="${g.uid}" title="地下验尸房免费敲直续命 +1 耐久">🔧续命+1耐</button>`:""}
            </div>
          </div>`}).join("");return c+p}renderInlineGoodsDrawer(t,s){const n=this.state,o=Se(n,s);if(!o)return"";const i=$e(n,s),r=this.previewFakeLv??i,a=this.withPreviewFake(s,()=>Ee(n,t,s));if(!a)return"";this.sliderPrice=he(this.sliderPrice||a.basePrice,a.minPrice,a.maxPrice);const u=es(a,this.sliderPrice),l=r>0&&r!==i,d=l?Rt(n,r):{total:0},h=l&&n.cash<d.total,f=this.getTutStep();let b="";if(!Js(n)&&o.kind!=="item"){const L=Jo(n),E=Math.abs(le.fakeCaught);b=`
        <div class="dim-note" style="margin-bottom:3px">暗格造假试贴（<b>切换预览不扣费</b>）· <span class="gold">${t.trait==="贪婪"?"此客眼力：见钱眼开（绝不验货 · 零穿帮）":t.trait==="自负"?"此客眼力：光顾吹牛（做旧/镀金极难识破）":t.trait==="谨慎"?"此客眼力：稳健细心（做旧极稳 · 高档略险）":"此客眼力：火眼金睛（老辣行家 · 假货高危）"}</span></div>
        <div class="craft-row">
          ${ut.map(R=>{const Z=Rt(n,R.lv),T=i===R.lv&&R.lv>0,H=R.lv?T?" (已贴)":` (${Z.total}G)`:"",B=f==="d3_pick_fake"&&R.lv===1;return`<span class="craft-chip ${r===R.lv?"on":""} ${B?"tut-spotlight pulse":""}" data-craft="${s}:${R.lv}">
              ${B?"👆 ":""}${R.name}${R.lv?` ×${R.bookMul}`:""}${H}
            </span>`}).join("")}
        </div>
        ${r>0?`<div class="risk-strip">⚠ 赝品代价：成交 <b>风评 −${L}</b>（当场识破 <b>风评 −${E}</b>）且留永久污点${l?` · 成交时扣除工艺费 <b>${d.total}G</b>${h?"（金币不足）":""}`:""}</div>`:""}`}const c=Be(n,t),m=(X(n,"A2")||!!this.meta.perks.memoryPrice)&&c?c.lastPaidByGoods[o.id]:void 0,k=a.basePrice>0?this.sliderPrice/a.basePrice:1,g=he(Math.round((k-1)*26),-16,18),v=u.zone==="angry"||u.zone==="insulted"||u.zone==="walkout"||u.zone==="skint",$=a.skint||h,y=n.inv[s],C=hs.some(L=>vs(n,L.id)),x=o.kind!=="item"&&C?`<div class="dim-note" style="margin:5px 0 3px">后屋黑心魔改（立即施工，附带阴损特效）：</div>
           <div class="craft-row">
             ${hs.map(L=>{const E=vs(n,L.id),q=(y==null?void 0:y.mod)===L.id;return`<span class="craft-chip ${q?"on":""} ${E?"":"locked"}" data-apply-mod="${s}:${L.id}" title="${w(E?L.desc:L.reqText)}">
                 ${os(L.id)}${L.name}${q?" ✓":E?` (${L.cost}G)`:" 🔒"}
               </span>`}).join("")}
           </div>`:"",G=Ms(n,"loan_street")&&a.skint&&o.kind==="weapon"&&!t.loanDeal;return`
      <div class="price-drawer">
        ${b}
        ${x}
        <div class="pd-top">
          <div style="display:flex;align-items:center;gap:10px">
            ${r>=2?Ni(o,r):`<div id="brassScaleWrap">${Ao(g,v)}</div>`}
            <div>
              <span class="dim-note">黄铜天平 · ${w(o.name)}</span>
              <div class="pd-price" id="pdPriceNum">${this.sliderPrice}G</div>
            </div>
          </div>
          <span class="pd-band ${u.zone}" id="pdBand">${u.bandLabel}</span>
        </div>
        <div class="pd-slider-wrap ${f==="d1_slide"?"tut-spotlight pulse":""}" id="pdSliderBox">
          ${f==="d1_slide"?'<div class="pd-slide-hint" id="pdSlideHint">👆 左右拖动滑块，看上方客人表情与报价反应！</div>':""}
          <input class="pd-range" id="pdSlider" type="range" min="${a.minPrice}" max="${a.maxPrice}" value="${this.sliderPrice}" ${a.skint?"disabled":""} />
        </div>
        <div class="pd-scale">
          <span>底 ${a.minPrice}G</span>
          <span>建议 ${a.basePrice}G</span>
          <span>钱袋余 ${a.purseLeft}G</span>
        </div>
        <div class="btn-row" style="margin-top:0;margin-bottom:8px">
          <button class="btn btn-ghost btn-sm" data-quick-k="0.8">友情</button>
          <button class="btn btn-ghost btn-sm" data-quick-k="1.0">建议</button>
          <button class="btn btn-ghost btn-sm" data-quick-k="1.35">高价</button>
          ${m?`<button class="btn btn-gold-outline btn-sm" data-quick-abs="${m}">记忆 ${m}G</button>`:""}
        </div>
        <div class="btn-row" style="margin-top:0">
          <button class="btn btn-ghost btn-sm ${f==="d1_deal"||f==="d1_slide"?"tut-dim":""}" style="flex:0.55" data-action="unpick">收起</button>
          ${G?'<button class="btn btn-stamp btn-sm" style="flex:1.45" data-action="offerLoan">签高利贷欠条赊给他进塔！</button>':`<button class="btn btn-stamp btn-sm ${f==="d1_deal"?"tut-spotlight pulse":f==="d1_slide"?"tut-dim":""}" style="flex:1.45" data-action="dealGoods" ${$||f==="d1_slide"?"disabled":""}>
                  ${a.skint?"他钱袋不够":h?`缺工艺费 ${d.total}G`:f==="d1_slide"?"请先拖动上方滑块试探报价":`${f==="d1_deal"?"👆 ":""}盖章成交 · ${this.sliderPrice}G${l?`（含工费−${d.total}G）`:"（概不退换）"}`}
                </button>`}
        </div>
      </div>
    `}renderIntelShelf(t){var r;const s=this.state;if(ve[t.trait].noIntel&&!t.veraInvited)return Ye(s,`${t.trait}:buy`),Ye(s,`${t.trait}:iprice`),'<div class="card" style="text-align:center;color:var(--mut);padding:20px">「老子不需要别人教怎么打怪。」<br><span class="dim-note">他连纸条都没瞄一眼。</span></div>';if(t.intel)return'<div class="card" style="text-align:center;color:var(--mut);padding:18px">他已经买走了一条消息 —— 一个人只信一条。<br><span class="dim-note">现在可以直接点底部「送客出征」。</span></div>';const o=[];for(let a=1;a<=10;a++){const u=pe[a-1];if(s.volumes[a]){if(s.volFake[a])continue;const d=ln(s,a),h=((r=this.pickedIntel)==null?void 0:r.isVol)&&this.pickedIntel.floor===a,f=s.hotIntelFloor===a?'<span class="badge fake">今日热销×1.4</span>':"";o.push(`
          <div class="item-row ${h?"on":""}" data-pick-intel="v:${a}:-1">
            <div class="ic-box q5">${Nt(a)}</div>
            <div class="item-mid">
              <div class="item-name"><span class="badge q5">整册</span>《${u.name}攻略》${f}</div>
              <div class="item-meta">三条合一 · ${s.volBlab[a]?"已被贪婪传开（六折）":"一次讲透弱点/抗性/机制"}</div>
            </div>
            <div class="item-price">${d}G</div>
          </div>`);continue}const l=s.codex[a];if(l)for(let d=0;d<3;d++){if(!l[d])continue;const h=`${a}-${d}`;if(!!s.intelFake[h])continue;const b=s.intelSold[h]??0,c=rn(s,a,d,t.trait),p=!!(this.pickedIntel&&!this.pickedIntel.isVol&&this.pickedIntel.floor===a&&this.pickedIntel.idx===d),m=s.hotIntelFloor===a?'<span class="badge fake">热销×1.4</span>':"";o.push(`
          <div class="item-row ${p?"on":""}" data-pick-intel="s:${a}:${d}">
            <div class="ic-box q3">${Nt(a)}</div>
            <div class="item-mid">
              <div class="item-name">${u.name} · ${u.intel[d].tag} ${m}</div>
              <div class="item-meta">${w(u.intel[d].short)}${b?` · 已卖 ${b} 次`:""}${s.intelBlab[h]?" · 六折外传":""}</div>
            </div>
            <div class="item-price">${c}G</div>
          </div>`)}}return o.length?(t.trait==="自负"&&t.veraInvited?'<div class="vera-invited-strip" style="margin-bottom:6px">💋 <b>面子护身：</b>为了活着回来赴薇拉的歌姬雅座，这位自负大侠破天荒肯低头买你一条塔谱！</div>':t.bought.length>0?`<div class="upsell-strip">😏 <b>趁热打铁 · 顺手搭售：</b>${w(Jt.intel[(s.day+t.oid)%Jt.intel.length])} <span class="gold">（情报容差 +18%）</span></div>`:"")+o.join(""):'<div class="card" style="text-align:center;color:var(--mut);padding:20px">手里还没有能卖的干净情报。<br><span class="dim-note">让客人死在塔里，尸体自然会带回消息。</span></div>'}renderInlineIntelDrawer(t,s){const n=this.state,o=ve[t.trait],i=pe[s.floor-1],r=xo(n,t,s.floor,s.idx,s.isVol,this.fakeIntelToggle);o.noRip&&this.intelTierIdx===2&&(this.intelTierIdx=1);const a=s.isVol?"「把三样全说成反话 —— 骗他往最致命的坑里跳。」":i.intel[s.idx].fakeText,u=Os.map((d,h)=>{const f=r.skint||!!o.noRip&&h===2,b=he(Math.round(r.basePrice*d.k),r.minPrice,r.maxPrice),c=es(r,b);return`
        <div class="tier-card ${this.intelTierIdx===h?"on":""} ${f?"off":""}" data-intel-tier="${h}">
          <div style="font-weight:700">${d.name}</div>
          <div class="gold" style="font-size:15px;font-weight:800;margin:2px 0">${b}G</div>
          <div class="dim-note">${f?o.noRip&&h===2?"他拒接":"钱不够":c.bandLabel}</div>
        </div>`}).join(""),l=he(Math.round(r.basePrice*Os[this.intelTierIdx].k),r.minPrice,r.maxPrice);return`
      <div class="price-drawer">
        <div class="rb-top" style="margin-bottom:6px">
          <b>${s.isVol?`《${i.name}攻略》整册`:`${i.name} · ${i.intel[s.idx].tag}`}</b>
          <label style="font-size:12px;color:${this.fakeIntelToggle?"var(--red)":"var(--mut)"};cursor:pointer">
            <input type="checkbox" id="chkFakeIntel" ${this.fakeIntelToggle?"checked":""} /> 改成反话（假情报）
          </label>
        </div>
        ${this.fakeIntelToggle?`<div class="pd-react" style="border-left-color:var(--red)">${w(a)}</div>
               <div class="dim-note" style="color:var(--red);margin-bottom:4px">☠ 后果预判：他会高估自己硬冲深层，<b>极易阵亡送回装备与掉落！</b></div>
               <div class="risk-strip">⚠ 假情报代价：成交 <b>风评 −${s.isVol?Vo:Math.abs(le.intelFake)}</b>（精明识破 <b>−${Math.abs(Fs)}</b> / 谨慎尸身翻出 <b>−${Math.abs(Ko)}</b>）且该条作废留污点</div>`:`<div class="dim-note" style="margin-bottom:4px;color:#9cd4a6">✦ 后果预判：他会见好就收<b>易生还带走装备</b>（风评 +${s.isVol?le.volTrue:le.intelTrue}，适合养常客/赚稳妥情报费）</div>`}
        <div class="tier-grid">${u}</div>
        <div class="btn-row" style="margin-top:4px">
          <button class="btn btn-ghost btn-sm" style="flex:0.6" data-action="unpick">收起</button>
          <button class="btn btn-main btn-sm" style="flex:1.4" data-action="dealIntel" ${r.skint?"disabled":""}>
            ${r.skint?"他钱袋不够":`卖出消息（${l}G）`}
          </button>
        </div>
      </div>
    `}renderExped(){const t=this.expedOut,s=this.expedCust;if(!t||!s)return"";const n=Be(this.state,s),o=ve[s.trait],i=At(this.state,s),r=this.expedStepShown>=t.steps.length,a={kill:"瞬 杀",pass:"通 过",win:"险 胜",grit:"苦 战",sneak:"潜 行",die:"阵 亡",flee:"逃 跑",escape:"卷轴逃生"},u=()=>t.repChanges.length?`<div class="rep-pill-list">${t.repChanges.map(f=>`<div class="rep-pill ${f.v>=0?"up":"down"}"><b>风评 ${f.v>=0?"+":"−"}${Math.abs(f.v)}</b> · ${w(f.reason)}</div>`).join("")}</div>`:"",d=t.steps.slice(0,this.expedStepShown).map(f=>`
          <div class="trail-node ${f.res}">
            <div class="trail-axis">
              <div class="trail-floor">${f.floor}F</div>
              <div class="trail-line"></div>
            </div>
            <div class="trail-entry">
              <div class="trail-head">
                <div class="trail-mon-ico">${Nt(f.floor)}</div>
                <div style="flex:1;min-width:0">
                  <div class="trail-mon-name">${f.monsterName}</div>
                  <div class="trail-stats">攻 ${f.A} / 敌威 ${f.T} · 防 ${f.D} / 敌伤 ${f.K}</div>
                </div>
                <span class="trail-stamp ${f.res}">${a[f.res]}</span>
              </div>
              ${f.notes.length?`<div class="trail-notes">${f.notes.map(w).join("<br>")}</div>`:""}
              ${f.res==="die"&&t.lastWords?`<div class="death-last-words">💬 <span>${w(t.lastWords)}</span></div>`:""}
            </div>
          </div>`).join("");let h="";if(r){if(!t.alive)h=`
          <div class="exped-receipt dead">
            <div class="receipt-seal">后门回执 · 阵亡第 ${t.deadFloor} 层</div>
            <div class="woodcut-frame zoomable-art" style="margin:8px 0" data-zoom-img="${K.gollumDrag}" data-zoom-title="后门回收 · 灰爪与金牙夜拖战利品" data-zoom-cap="${w(t.gollumReport)}">
              <img class="gollum-art-img" style="margin:0;border:none" src="${K.gollumDrag}" alt="小咕噜后门拖尸回收" />
            </div>
            <div class="receipt-headline dead">黑店血赚！掉落 +${t.dropGold}G · 回收 ${t.recoveredUids.length} 件${t.destroyedUids.length?`（碎 ${t.destroyedUids.length} 件）`:""}</div>
            <div class="receipt-report">${w(t.gollumReport)}</div>
            <div class="receipt-flavor">${w(t.flavorLine)}</div>
            ${t.sharpRevealedName?`<div class="receipt-dogtag">
                     ${Qt.精明.line.replace(/\{name\}/g,w(t.sharpRevealedName))}
                   </div>`:""}
            ${t.gainedIntelFloor?`<div class="receipt-intel">
                     <div>✦ 从兜里摸出残页：第 ${t.gainedIntelFloor} 层【${pe[t.gainedIntelFloor-1].name}】情报！</div>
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
            ${u()}
          </div>`;else{const f=t.champWin?"深渊之心已破 —— 真结局达成！":t.escaped?"撕开传送卷轴脱身":t.fled?"他脚底抹油逃回来了":"糟了 —— 他居然活着走出了高塔！";h=`
          <div class="exped-receipt ${t.champWin?"champ":"alive-sting"}">
            <div class="receipt-seal">${t.champWin?"深渊捷报":"后门回执 · 空手而归"}</div>
            ${t.champWin?"":`<div class="woodcut-frame zoomable-art" style="margin:8px 0" data-zoom-img="${K.gollumEmpty}" data-zoom-title="后门回执 · 小咕噜空手而归" data-zoom-cap="${w(t.gollumReport)}">
                     <img class="gollum-art-img" style="margin:0;border:none" src="${K.gollumEmpty}" alt="小咕噜空手而归" />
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
            ${u()}
          </div>`}t.consumedItemNames.length&&(h+=`<div class="ink-sub" style="text-align:center;margin-top:6px">一次性耗材已用尽：${t.consumedItemNames.join("、")}</div>`)}return`
      <div class="dock-scroll">
        <div class="exped-scroll">
          <div class="book-ribbon"></div>
          <div class="exped-header">
            ${wt(s.cls,s.trait,50)}
            <div style="flex:1;min-width:0">
              <div class="wax-badge">${t.champFinal?"深渊决战手记":"锁妖塔战地手记"}</div>
              <div class="exped-guest-name">
                ${w(i)} <span class="ink-sub">${s.cls}</span>
                <span class="trait-pill" style="background:${o.bgHex};border:1px solid ${o.edgeHex}">${s.trait}</span>
              </div>
              <div class="ink-sub">目标 <b>第 ${t.target} 层</b> / 开放 ${t.openFloors} 层</div>
            </div>
          </div>
          ${n?`<div class="exped-quote">“${w(n.impression)}”</div>`:""}

          <div class="tower-trail">
            ${d||'<div class="ink-sub" style="text-align:center;padding:18px 0">正推开塔门踏入第一层……</div>'}
          </div>

          ${h}
        </div>
      </div>

      <div class="sticky-foot dock-foot">
        ${r?'<button class="btn btn-stamp" data-action="expedDone">合上战报 · 收拾柜台</button>':`<div class="btn-row" style="margin-top:0">
                 <button class="btn btn-ghost btn-sm" data-action="expedSpeed">加速 ${this.expedSpeed}×</button>
                 <button class="btn btn-gold-outline btn-sm" data-action="expedSkip">跳过动画 ›</button>
               </div>`}
      </div>
    `}startExpedAnimation(){this.expedTimer&&window.clearTimeout(this.expedTimer);const t=this.expedOut;if(!t)return;if(this.expedStepShown>=t.steps.length){this.fireExpedFinaleClimax(t);return}const s=Math.round(520/this.expedSpeed);this.expedTimer=window.setTimeout(()=>{this.expedStepShown++;const n=t.steps[this.expedStepShown-1];(n==null?void 0:n.res)==="die"||(n==null?void 0:n.res)==="flee"?S.fail():S.clash(),this.render(),this.startExpedAnimation()},s)}renderDayEnd(){const t=this.state;let s=0;const n=t.ledger.map(l=>(s+=l.v,`<div class="lg-row"><span>${w(l.t)}${l.note?` <span class="dim-note">(${w(l.note)})</span>`:""}</span><b class="${l.v>=0?"grn":"red"}">${l.v>=0?"+":"−"}${Math.abs(Math.round(l.v))}G</b></div>`)).join(""),o=t.repLog.map(l=>`<div class="lg-row"><span>${w(l.t)}</span><b class="${l.v>=0?"grn":"red"}">${l.v>=0?"+":""}${l.v}</b></div>`).join(""),i=fe(t),r=Ar(t),a=cs(t),u=i.filter(l=>(l.bloodStage??0)>=2);return`
      <div class="daybook-sheet ${this.dayBookAnimPending?"unfolding":""}" id="dayBookSheet">
        <div class="book-ribbon"></div>
        <div class="wax-badge" style="margin-bottom:6px">日 终 账 簿 · 第 ${t.day} 天</div>
        <div class="pg-title ink-title" style="text-align:left;font-size:18px;letter-spacing:2px;margin:2px 0">吹灯算账</div>
        <div class="ink-sub" style="margin-bottom:10px">下次收租：第 ${a.day} 天 · 应交 <b>${a.due}G</b></div>
        <div class="parchment-box">
          ${n||'<div class="dim-note" style="text-align:center;padding:8px">今天一笔生意没开张。</div>'}
          <div class="lg-row total"><span>当日净收支</span><b class="${s>=0?"grn":"red"}">${s>=0?"+":"−"}${Math.abs(Math.round(s))}G</b></div>
          <div class="lg-row"><span>手头现金</span><b class="gold">${Math.round(t.cash)}G</b></div>
          <div class="lg-row"><span>图鉴 / 后屋 / 库存</span><b>${De(t)}条 · ${at(t)}项 · ${i.length}件</b></div>
          ${t.betProfitTotal>0?`<div class="lg-row"><span>本季盘口净赚</span><b class="gold">+${Math.round(t.betProfitTotal)}G</b></div>`:""}
          ${t.debt>0?`<div class="lg-row"><span class="red">滚利欠租</span><b class="red">${t.debt}G</b></div>`:""}
        </div>
        ${this.gollumDayLogs.length?`<div class="parchment-box"><div class="rb-top" style="margin-bottom:4px"><span class="gold">🐾 灰爪与金牙晚间汇报</span></div>${this.gollumDayLogs.map(l=>`<div class="dim-note" style="padding:2px 0">• ${w(l)}</div>`).join("")}</div>`:""}
        ${u.length?`<div class="parchment-box" style="border-color:var(--red)">
                 <div class="rb-top" style="margin-bottom:5px"><b class="red">☠ 传世凶器可上墙供奉！</b><span class="dim-note">全客钱袋+8% · 赔率+15%</span></div>
                 ${u.map(l=>{const d=U[l.id];return`<button class="btn btn-stamp btn-sm" style="margin-top:4px" data-enshrine-uid="${l.uid}">供奉《嗜血·${w(d.name)}》（克死 ${l.kills} 人）入镇店博物馆</button>`}).join("")}
               </div>`:""}
        ${o?`<div class="parchment-box"><div class="rb-top" style="margin-bottom:4px"><span class="gold">今日风评流水</span><span>当前 ${Math.round(t.rep)}</span></div>${o}</div>`:""}
        <div class="btn-row">
          <button class="btn btn-ink-outline btn-sm" data-open-overlay="upgrade">后屋 (${at(t)}/${Ze.length})</button>
          ${je(t)?'<button class="btn btn-ink-outline btn-sm" data-open-overlay="gollum">咕噜窝</button>':""}
          <button class="btn btn-ink-ghost btn-sm" data-action="pawnStock" ${i.length?"":"disabled"}>
            ${i.length?`${Math.round(Zt(t)*100)/10}折出货 (+${r}G)`:"无货可当"}
          </button>
        </div>
        <button class="btn btn-stamp" style="margin-top:10px" data-action="nextDay">
          ${t.day===30?"合上账本 · 结算终期房租":"合上账本 · 吹灯歇息"}
        </button>
      </div>
    `}renderRent(){var h,f;const t=this.state,s=Bn(t),n=t.day===30&&!!((h=t.storyState)!=null&&h.finalRentDiscount),o=s+t.debt,i=Math.ceil(t.day/5),r=t.cash>=o,a=t.debtTimes<Ot(t),u=us(t),l=Math.round(o*.75),d=u&&t.cash>=l;return this.rentChoice==="vera_blackmail"&&!d&&(this.rentChoice=r?"pay":a?"owe":"seize"),this.rentChoice==="pay"&&!r&&(this.rentChoice=d?"vera_blackmail":a?"owe":"seize"),this.rentChoice==="owe"&&!a&&(this.rentChoice=d?"vera_blackmail":"seize"),`
      <div class="woodcut-frame zoomable-art" style="margin-bottom:10px" data-zoom-img="${K.rentHand}" data-zoom-title="收租官上门 · 铁戒拍桌催租" data-zoom-cap="第 ${i} / 6 期 · 应付 ${o}G">
        <img class="rent-art-img" src="${K.rentHand}" alt="收租官拍桌催租" />
      </div>
      <div class="pg-title">收 租 官 上 门</div>
      <div class="pg-sub">第 ${i} / 6 期 · 赛季第 ${t.day} / 30 天</div>
      <div class="card parchment-inline">
        <p style="margin-top:0">「这五天的铺租，<b class="gold">${s}G</b>${dt(t.season)>1?`（第 ${t.season} 周目地价 ×${dt(t.season)}）`:""}${n?"（霍克暗线密印 · 已享 8 折！）":""}。」铁戒重重砸在柜台上，油灯一晃。</p>
        ${t.debt>0?`<p class="red">连同前期滚利欠租 ${t.debt}G，合计应交 <b>${o}G</b>。</p>`:""}
        <div class="lg-row"><span>本期应交</span><b class="red">${o}G</b></div>
        <div class="lg-row"><span>手头金币</span><b class="gold">${Math.round(t.cash)}G</b></div>
        <div class="lg-row"><span>全季宽限已用</span><b>${t.debtTimes} / ${Ot(t)} 次</b></div>
      </div>

      ${u?`<div class="card vera-rent-card ${this.rentChoice==="vera_blackmail"?"highlight":""}" style="${d?"cursor:pointer":"opacity:.4"}" data-rent-pick="vera_blackmail">
               <b style="color:#ffd29d">🏮 亮出霍克绯红赊账条 · 75 折体面交租（−${l}G，立省 ${o-l}G！）</b>
               <div class="dim-note" style="color:#e8c5cc">${d?`消耗 1 份权贵黑料（本季已用 ${((f=t.salon)==null?void 0:f.rentDiscountsUsed)??0}/${no} 次），霍克脸色一僵当场打 75 折、不扣风评！`:`75 折后仍需 ${l}G（还差 ${l-Math.round(t.cash)}G）。`}</div>
             </div>`:""}

      <div class="card ${this.rentChoice==="pay"?"highlight":""}" style="${r?"cursor:pointer":"opacity:.4"}" data-rent-pick="pay">
        <b>交清（余 ${Math.round(t.cash-o)}G）</b>
        <div class="dim-note">${r?"银货两讫，他收了钱便走。":`还差 ${o-Math.round(t.cash)}G。`}</div>
      </div>

      <div class="card ${this.rentChoice==="owe"?"highlight":""}" style="${a?"cursor:pointer":"opacity:.4"}" data-rent-pick="owe">
        <b>求他宽限（滚利两成 → ${Math.round(o*1.2)}G，风评 −3）</b>
        <div class="dim-note">${a?`全季累计限 ${Ot(t)} 次，永不重置。`:"宽限次数已用尽，他不再听你求情。"}</div>
      </div>

      <div class="card ${this.rentChoice==="seize"?"highlight":""}" style="cursor:pointer" data-rent-pick="seize">
        <b class="red">交不出来，任由查封</b>
        <div class="dim-note">铁锁挂上门环，本季就此结束。</div>
      </div>

      <button class="btn btn-stamp" data-action="confirmRent">盖 印 落 实</button>
    `}renderEnding(){var f,b;const t=this.state,s=jt(t,t.ending==="bust",this.meta),n=t.champ?_t(t,t.champ.rid):void 0,o=n?Tt(n):"",i=((f=We.find(c=>c.id===t.originStyle))==null?void 0:f.name)??"经典黑店",r=ms(t,this.meta),a=zs(t,s.id,s.codexTotal),u=!!(n&&o==="陌生的");this.meta.endings[s.id]=!0,this.checkAndAnnounceAchievements({endingId:s.id,isEnding:!0,champUnknownName:u});const l=a.breakdown.map(c=>{const p=Math.min(100,Math.round(c.score/Math.max(1,c.max)*100));return`
          <div class="rc-score-row">
            <div class="rc-score-top">
              <b>${c.label}</b>
              <span class="dim-note">${w(c.detail)}</span>
              <em class="gold">${c.score}/${c.max}</em>
            </div>
            <div class="rc-score-bar"><i style="width:${p}%"></i></div>
          </div>`}).join(""),d=s.id==="bust"?"is-bust":a.grade==="S+"||a.grade==="S"?"is-triumph":"",h=mo(s.id);return`
      <div class="pg-title">终 局 · 第 ${t.season} 季</div>
      <div class="report-card-sheet ${d} has-ending-ambient">
        <div class="rc-ending-ambient" style="background-image:url('${h}')"></div>
        <div class="rc-grade-seal">${a.grade}</div>
        <div class="rc-tag">黑 店 结 业 密 账 成 绩 单 · 总 分 ${a.score} 分</div>
        <div class="rc-ending">${s.def.name}</div>
        <div class="rc-title">掌柜称号：<b>「${w(a.proprietorTitle)}」</b></div>
        <div class="rc-roast">“${w(a.roastLine)}”</div>
        ${Yi(s.id,s.def.name,s.def.hint)}
        ${s.id==="crimson_sovereign"?dn(t)?'<button class="btn btn-vera-main btn-sm pulse" style="width:100%;margin-bottom:8px" data-open-overlay="trueVeraInvite">💌 拆阅永久收藏品：《真 · 绯红邀请函》</button>':`<div class="card" style="border-color:#b85a6a;margin-bottom:8px;text-align:left">
                   <div style="color:#7d1f30;font-weight:800;font-size:12.5px">🌹 绯红·薇拉临别低语</div>
                   <div style="margin-top:4px;font-style:italic;color:#3b1e23;line-height:1.55">${w(wi)}</div>
                 </div>`:s.id==="champion"?`<div class="dim-note" style="margin-bottom:8px;color:#5c3d1e">踏穿深渊之人：<b>${w(o)}</b>${o==="陌生的"?" —— 你到最后也不知道他叫什么。":""}</div>`:""}
        ${(b=t.vanity)!=null&&b.monumentBuilt?'<div class="dim-note" style="margin-bottom:8px;color:#6e3228;font-style:italic">🏛 街口《锁妖塔烈士遗孤碑》批注：“碑上刻着的倒霉蛋，有一半都是您亲手卖的假货。”</div>':""}
        <div class="rc-score-box">
          <div class="rc-score-head">
            <b>📊 掌柜五维评级明细（${a.score} 分 → ${a.grade} 级）</b>
          </div>
          ${l}
          <div class="rc-score-next">${w(a.nextGradeHint)}</div>
        </div>
        <div class="rc-grid">
          <div class="rc-cell"><span>送客 / 坑死</span><b class="red">${a.sent} 送 / ${a.killed} 死</b><em>回收率 ${a.killRatePct}%</em></div>
          <div class="rc-cell"><span>终局现金</span><b class="gold">${Math.round(t.cash)}G</b><em>风评 ${Math.round(t.rep)} · 卖假 ${a.fakesSold} 次</em></div>
          <div class="rc-cell"><span>单笔最高宰客</span><b>${a.maxSingleDeal}G</b><em>黄铜天平巅峰价</em></div>
          <div class="rc-cell"><span>地下盘口净利</span><b class="gold">+${Math.round(t.betProfitTotal)}G</b><em>单注最高 ${a.maxSingleBetWin}G</em></div>
        </div>
        ${a.mostLethalWeapon?`<div class="rc-weapon">☠ 头号索命凶器：<b>【${w(a.mostLethalWeapon.name)}】</b>（克死 ${a.mostLethalWeapon.kills} 任主人：${w(a.mostLethalWeapon.victims.join("、")||"无名氏")}）</div>`:""}
        <div class="rc-foot-rows">
          <div class="lg-row"><span>流派 / 图鉴 / 后屋</span><b>${w(i)} · ${s.codexTotal}/30 · ${s.upTotal}项</b></div>
          <div class="lg-row"><span>商会密约 / 跨季传承</span><b class="gold">${r}/4 块 · +${s.legacyEarned} 传承点</b></div>
        </div>
      </div>
      <div class="btn-row" style="margin-top:8px">
        <button class="btn btn-gold-outline btn-sm" data-open-archive="ach">🏆 典藏总馆 (${rt(this.meta)}/${Ie.length})</button>
        <button class="btn btn-gold-outline btn-sm" data-action="openShareCard">📜 成绩单长图</button>
      </div>
      <button class="btn btn-main" style="margin-top:8px" data-action="restartSeason">归档本季 · 开启下一季</button>
    `}renderOverlay(){const t=this.state;if(!this.overlay)return"";if(this.overlay==="rules")return el(this.meta);if(this.overlay==="rep")return tl(t);if(this.overlay==="journal")return sl(t,this.meta);if(this.overlay==="codex"){const s=this.getTutStep(),n=s==="d1_codex_monster"?"to_monster":s==="d1_codex_people"?"to_people":s==="d1_codex_close"?"done_close":null;return ol(t,this.meta,this.codexTab,n)}if(this.overlay==="archive")return nl(this.meta,t.phase==="boot"?null:t,this.archiveTab);if(this.overlay==="upgrade"){const s=!t.skipTutor&&t.day===4&&!X(t,"B0")?"B0":void 0;return rl(t,this.meta,s,this.upgradeTab)}if(this.overlay==="gollum")return il(t);if(this.overlay==="bet"){const s=this.currentCustomer();if(!s)return"";const n=Pt(t.day,as(t,s),Ut(t,s)),o=is(t);return o.includes(this.betStake)||(this.betStake=o[0]),al(t,s,n.min,this.betOptIdx,this.betStake)}if(this.overlay==="encounter")return ll(t);if(this.overlay==="storyBeat")return hl(t);if(this.overlay==="shelfManager")return pl(t);if(this.overlay==="thirdGollumComic")return ml();if(this.overlay==="underworld")return bl(t);if(this.overlay==="veraComic")return yl();if(this.overlay==="salon")return $l(t);if(this.overlay==="trueVeraInvite")return xl(this.meta);if(this.overlay==="pressure")return gl(t);if(this.overlay==="settings")return kl(t,this.meta,this.settingsExpandGm);if(this.overlay==="flavorDetail")return cl(t);if(this.overlay==="trophyWall")return dl(t,this.meta);if(this.overlay==="shareCard"&&this.shareCardDataUrl)return`
        <div class="modal-card parchment-book" style="max-width:356px">
          <div class="book-ribbon"></div>
          <div class="modal-tag">黑 心 成 绩 单 长 图</div>
          <div class="dim-note" style="font-size:12px;margin-bottom:8px">手机端可直接<b>长按下方图片</b>保存到相册，发给朋友晒一晒你的黑店战绩！</div>
          <div class="modal-body" style="text-align:center">
            <img src="${this.shareCardDataUrl}" alt="黑店结业成绩单" style="width:100%;border:2px solid #593e20;box-shadow:0 4px 14px rgba(0,0,0,.35);display:block" />
          </div>
          <div class="btn-row">
            <a class="btn btn-gold-outline btn-sm" href="${this.shareCardDataUrl}" download="黑店_第${t.season}季成绩单.png" style="text-decoration:none;text-align:center">保存 PNG</a>
            <button class="btn btn-main btn-sm" data-close-overlay>关闭</button>
          </div>
        </div>`;if(this.overlay==="legacy")return ul(this.meta);if(this.overlay==="guestCard"&&this.guestCardTargetIdx!==null){const s=t.customers[this.guestCardTargetIdx];if(!s)return"";const n=Be(t,s),o=ve[s.trait],i=At(t,s),r=s.trait==="自负"&&(n!=null&&n.known)?Qt.自负.line.replace(/\{name\}/g,w(n.name)):"";return`
        <div class="modal-card parchment-book">
          <div class="book-ribbon"></div>
          <div class="modal-tag">推 门 进 来 的 人</div>
          <div style="display:flex;align-items:center;gap:12px;margin-bottom:10px">
            ${wt(s.cls,s.trait,58)}
            <div>
              <div style="font-size:20px;font-weight:700;color:var(--gold)">${w(i)}</div>
              <div class="dim-note">${s.cls} · <span class="trait-pill" style="background:${o.bgHex};border:1px solid ${o.edgeHex}">${s.trait}</span> · 钱袋 ${s.purse}G</div>
            </div>
          </div>
          <div class="modal-body">
            ${n!=null&&n.known?"":'<p class="dim-note" style="margin-top:0">他还没报上名。名录先记作「陌生的」—— 但他一样是个活生生的人。</p>'}
            <div class="imp-quote">“${w((n==null?void 0:n.impression)??"")}”</div>
            ${r?`<div class="pd-react" style="border-left-color:var(--red)">${r}</div>`:""}
            ${s.returning?'<div class="gold" style="font-size:12px">他身上还穿着上回从你这儿买走的旧货 —— 这条漏网之鱼还能再榨一次。</div>':""}
            ${s.champ?'<div class="gold" style="font-size:12px;margin-top:4px">册子上封存的五连胜常客归来 —— 开门做生意，照样再卖他一笔！</div>':""}
            ${s.customOrder&&!s.customOrder.fulfilled?`<div class="custom-order-slip" style="margin-top:8px"><div class="cos-head"><span>${Xt(15)} <b>带着奇葩定制密单上门！</b></span><span class="cos-reward">${s.customOrder.priceMul}× + ${s.customOrder.bonusGold}G</span></div><div class="cos-want">${w(s.customOrder.wantDesc)}</div></div>`:""}
          </div>
          <div class="btn-row"><button class="btn btn-main" data-action="enterServe">请 他 进 来 ›</button></div>
        </div>`}if(this.overlay==="salvage"&&this.salvageCtx){const s=this.currentCustomer();if(!s)return"";const n={贪婪:"「再便宜点？我真心想要这玩意儿。」",自负:"「……你是不是看不起老子？」",精明:"「这价不对劲，我得凑近验验货。」",谨慎:"「算了，我再去别处转转。」他已经走到门边。"},o=s.salvageLeft>0,i=!this.salvageCtx.isIntel&&vn(t);return`
        <div class="modal-card parchment-book">
          <div class="modal-tag">谈 崩 了</div>
          <div class="modal-title">他 要 走 了</div>
          <div class="modal-body">
            <div class="imp-quote">${n[s.trait]}</div>
            <div class="btn-row" style="flex-direction:column">
              ${i?`<button class="btn btn-stamp" data-salvage="intimidate">☠【黑道拍桌恐吓】按 ${this.salvageCtx.price}G 强卖（今日免费 1 次）</button>`:""}
              ${o?`<button class="btn btn-gold-outline" data-salvage="yield">让步降回公道价（剩余 ${s.salvageLeft} 次）</button>`:""}
              ${this.salvageCtx.isIntel?"":`<button class="btn btn-main" data-salvage="retry">端茶留客（花 ${It}G 维持 ${this.salvageCtx.price}G 再谈）</button>`}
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
        </div>`:""}bindEvents(){var b;const t=this.root,s=t.querySelector("#chkSkipTutor");s&&(s.onchange=()=>{this.skipTutorDraft=s.checked,this.render()}),t.querySelectorAll("[data-pick-style]").forEach(c=>{c.onclick=()=>{var m;const p=c.dataset.pickStyle;if(!((m=this.meta.unlockedStyles)!=null&&m[p])){const k=We.find(g=>g.id===p);this.showToast(`尚未解锁：${(k==null?void 0:k.unlockHint)??""}`);return}this.selectedStyle=p,S.tick(),this.render()}}),t.querySelectorAll("[data-toggle-contract]").forEach(c=>{c.onclick=()=>{const p=c.dataset.toggleContract;this.selectedContracts.has(p)?this.selectedContracts.delete(p):this.selectedContracts.add(p),S.tick(),this.render()}}),(b=t.querySelector("[data-toggle-mute]"))==null||b.addEventListener("click",()=>{S.setMuted(!S.muted),this.render()}),t.querySelectorAll("[data-open-overlay]").forEach(c=>{c.onclick=()=>{const p=c.dataset.openOverlay;p==="salon"||p==="trueVeraInvite"?S.veraKiss():p==="underworld"?S.ghostChuckle():S.page(),this.captureOrigin(c),p==="codex"&&(this.nudgeBook=!1,this.getTutStep()==="d1_open_codex"&&(this.codexTab="weapon",this.state.tutDone.d1CodexWeapon=!0,this.state.tutDone.d1CodexMonster=!1,this.state.tutDone.d1CodexPeople=!1)),p==="journal"&&(this.nudgeLog=!1),p==="rules"&&(this.unreadRulesCount=0),p==="gollum"&&(this.state.tutDone.gollumOpened=!0),p==="bet"&&(this.betOptIdx=0,this.betStake=is(this.state)[0]??30),p==="settings"&&(this.settingsExpandGm=!1),this.overlay=p,this.render()}}),t.querySelectorAll("[data-open-monster-codex]").forEach(c=>{c.onclick=()=>{S.page();const p=t.querySelector('[data-open-overlay="codex"]');this.captureOrigin(p??c),this.nudgeBook=!1,this.codexTab="monster",this.overlay="codex",this.render()}}),t.querySelectorAll("[data-close-overlay]").forEach(c=>{c.onclick=()=>{const p=this.getTutStep();this.overlay==="codex"&&(p==="d1_codex_monster"||p==="d1_codex_people")||(this.overlay==="codex"&&p==="d1_codex_close"&&(this.state.tutDone.d1CodexGuided=!0,this.persist(),this.showToast("图鉴导览完成！以后随时点顶栏【册】都能速查货品、怪物与客谱！")),this.closeOverlayAnimated())}});const n=t.querySelector(".overlay"),o=this.overlay==="codex"&&(this.getTutStep()==="d1_codex_monster"||this.getTutStep()==="d1_codex_people");n&&!o&&(this.overlay==="journal"||this.overlay==="codex"||this.overlay==="archive"||this.overlay==="rules"||this.overlay==="rep"||this.overlay==="upgrade"||this.overlay==="gollum"||this.overlay==="bet"||this.overlay==="flavorDetail"||this.overlay==="trophyWall"||this.overlay==="shareCard"||this.overlay==="legacy"||this.overlay==="shelfManager"||this.overlay==="underworld"||this.overlay==="salon"||this.overlay==="trueVeraInvite"||this.overlay==="settings"||this.overlay==="guestCard"||this.overlay==="caught"||this.overlay==="epiphany")&&n.addEventListener("click",c=>{c.target===n&&(this.overlay==="codex"&&this.getTutStep()==="d1_codex_close"&&(this.state.tutDone.d1CodexGuided=!0,this.persist()),this.closeOverlayAnimated())}),t.querySelectorAll("[data-open-archive]").forEach(c=>{c.onclick=p=>{p.stopPropagation(),S.page(),this.captureOrigin(c),this.archiveTab=c.dataset.openArchive||"ach",this.overlay="archive",this.render()}}),t.querySelectorAll("[data-archive-tab]").forEach(c=>{c.onclick=()=>{this.archiveTab=c.dataset.archiveTab,S.page(),this.render()}}),t.querySelectorAll("[data-codex-tab]").forEach(c=>{c.onclick=()=>{const p=c.dataset.codexTab,m=this.getTutStep();m==="d1_codex_monster"&&p!=="monster"&&p!=="weapon"||m==="d1_codex_people"&&p!=="people"&&p!=="monster"&&p!=="weapon"||(S.page(),this.codexTab=p,m==="d1_codex_monster"&&p==="monster"?(this.state.tutDone.d1CodexMonster=!0,this.persist()):m==="d1_codex_people"&&p==="people"&&(this.state.tutDone.d1CodexPeople=!0,this.persist()),this.render())}}),t.querySelectorAll("[data-up-tab]").forEach(c=>{c.onclick=()=>{S.page(),this.upgradeTab=c.dataset.upTab,this.render()}}),t.querySelectorAll("[data-open-blood-codex]").forEach(c=>{c.onclick=()=>{S.page(),this.codexTab="blood",this.overlay="codex",this.render()}}),t.querySelectorAll("[data-open-human-codex]").forEach(c=>{c.onclick=()=>{S.page(),this.codexTab="human",this.overlay="codex",this.render()}}),t.querySelectorAll("[data-open-secret-codex]").forEach(c=>{c.onclick=()=>{S.page(),this.codexTab="secret",this.overlay="codex",this.render()}}),t.querySelectorAll("[data-rewatch-vera-comic]").forEach(c=>{c.onclick=()=>{S.page(),this.overlay="veraComic",this.render()}});const i=t.querySelector("#tbDayBtn");i&&fl&&(i.onclick=()=>{this.gmTapCount++,window.clearTimeout(this.gmTapTimer),this.gmTapCount>=5?(this.gmTapCount=0,S.page(),this.settingsExpandGm=!0,this.overlay="settings",this.render()):this.gmTapTimer=window.setTimeout(()=>{this.gmTapCount=0},1200)});const r=t.querySelector("#setBgmRange");r&&(r.oninput=()=>{const c=Number(r.value);S.setBgmVol(c/100);const p=t.querySelector("#setBgmPct");p&&(p.textContent=`${c}%`)});const a=t.querySelector("#setSfxRange");a&&(a.oninput=()=>{const c=Number(a.value);S.setSfxVol(c/100);const p=t.querySelector("#setSfxPct");p&&(p.textContent=`${c}%`)},a.onchange=()=>{S.coin()}),t.querySelectorAll("[data-set-toggle]").forEach(c=>{c.onclick=()=>{const p=c.dataset.setToggle;if(p==="mute")S.setMuted(!S.muted);else if(p==="bgm")S.setBgmOn(!S.bgmOn);else if(p==="sfx")S.setSfxOn(!S.sfxOn),S.sfxOn&&S.coin();else if(p==="skipTutor")this.state.skipTutor=!this.state.skipTutor,this.persist();else if(p==="tactile"){const m=!Ht();ks(m),S.page(),this.showToast(m?"已开启手作微交互（擦炭做旧 / 火漆砸章）":"已切换为老手略过模式（直出免操作）")}this.render()}}),t.querySelectorAll("[data-set-speed]").forEach(c=>{c.onclick=()=>{const p=Number(c.dataset.setSpeed);S.setDefaultExpedSpeed(p),this.expedSpeed=p,S.tick(),this.render()}}),t.querySelectorAll("[data-set-act]").forEach(c=>{c.onclick=()=>{const p=c.dataset.setAct;if(p==="backToBoot")this.persist(),this.savedRunExists=!0,this.servingIdx=null,this.overlay=null,this.state=Pe(this.meta,this.skipTutorDraft,this.selectedStyle,[...this.selectedContracts]),this.state.phase="boot",S.page(),this.render();else if(p==="resetRun"){if(typeof window<"u"&&!window.confirm("确认放弃当前这一季进度并回到标题页？（跨季传承与图鉴记录保留）"))return;xt(),this.savedRunExists=!1,this.servingIdx=null,this.overlay=null,this.state=Pe(this.meta,this.skipTutorDraft,this.selectedStyle,[...this.selectedContracts]),this.state.phase="boot",S.page(),this.showToast("已重置本局，可重新开张！"),this.render()}}}),t.querySelectorAll("[data-reforge-uid]").forEach(c=>{c.onclick=p=>{p.stopPropagation();const m=Number(c.dataset.reforgeUid),k=Ia(this.state,m);k.ok?(S.stamp(),this.showToast(k.msg),this.persist(),this.render()):(this.shakeEl(c),this.showToast(k.msg))}}),t.querySelectorAll("[data-broker]").forEach(c=>{c.onclick=()=>{const[p,m]=c.dataset.broker.split("-").map(Number),k=Gr(this.state,p,m);k.ok?(S.coin(),this.showToast(`买下第 ${p} 层一条情报！`),this.persist(),this.render()):this.showToast(k.err??"无法补缺")}}),t.querySelectorAll("[data-bind-vol]").forEach(c=>{c.onclick=()=>{const p=Number(c.dataset.bindVol),m=(g=!1,v="")=>{const $=Br(this.state,p,g);if(!$.ok)this.showToast($.err??"装订失败");else{v||S.stamp();const y=$.cost?`火漆封册成功（−${$.cost}G）！可在卖情报栏整册高价出售`:"火漆封册成功（消息铺免工费）！";this.showToast(v||y),this.persist(),this.render()}};if(!ys(this.state,p)){this.showToast("该层三条情报尚未集齐");return}if(this.state.volumes[p]){this.showToast("已装订成册");return}const k=X(this.state,"B3")?0:Ys;if(this.state.cash<k){this.shakeEl(c),this.showToast(`装订需 ${k}G 火漆纸墨费`);return}if(Ht()){const g=pe[p-1];Qr({floor:p,monsterName:(g==null?void 0:g.name)??`第${p}层怪物`,cost:k,onComplete:({perfect:v,remark:$})=>m(v,$)})}else m(!1,"")}}),t.querySelectorAll("[data-capital-act]").forEach(c=>{c.onclick=()=>{const p=c.dataset.capitalAct,m=p==="bribe"?Ua(this.state):p==="commission"?ja(this.state):Ha(this.state);m.ok?(S.fanfare(),this.showToast(m.msg),this.persist(),this.render()):(this.shakeEl(c),this.showToast(m.msg))}}),t.querySelectorAll("[data-buy-up]").forEach(c=>{c.onclick=()=>{const p=c.dataset.buyUp,m=Dr(this.state,p,this.meta);m.ok?(S.stamp(),!this.state.skipTutor&&this.state.day===4&&p==="B0"?(this.overlay=null,this.showToast("后门暗窗落成！现在每位客人送塔前都能顺手「押一注」！")):this.showToast("后屋设施落成！"),this.persist(),this.render()):(this.shakeEl(c),this.showToast(m.err??"无法动工"))}}),t.querySelectorAll("[data-sell-up]").forEach(c=>{c.onclick=()=>{const p=Er(this.state,c.dataset.sellUp,this.meta);p.ok&&(S.coin(),this.showToast(`拆卖设施，收回 +${p.back}G`),this.persist(),this.render())}}),t.querySelectorAll("[data-buy-perk]").forEach(c=>{c.onclick=()=>{const p=jr(this.meta,c.dataset.buyPerk);p.ok?(S.fanfare(),this.showToast("永久传承已激活！"),this.render()):(this.shakeEl(c),this.showToast(p.err??"无法兑换"))}}),t.querySelectorAll("[data-event-act]").forEach(c=>{c.onclick=()=>{const p=Ir(this.state,c.dataset.eventAct);p.ok?(S.stamp(),this.showToast(p.msg),this.persist(),this.render()):(this.shakeEl(c),this.showToast(p.msg))}}),t.querySelectorAll("[data-bet-audit]").forEach(c=>{c.onclick=()=>{const p=c.dataset.betAudit,m=Sa(this.state,p);this.showToast(m.msg),m.ok&&(S.stamp(),this.persist(),this.render())}}),t.querySelectorAll("[data-vera-act]").forEach(c=>{c.onclick=()=>{const m=c.dataset.veraAct==="wine"?Mi(this.state):_i(this.state);m.ok?(S.veraKiss(),this.showToast(m.msg),this.persist(),this.render()):(this.shakeEl(c),this.showToast(m.msg))}}),t.querySelectorAll("[data-vanity-act]").forEach(c=>{c.onclick=()=>{const m=c.dataset.vanityAct==="monument"?tr(this.state):sr(this.state);m.ok?(S.fanfare(),this.showToast(m.msg),this.persist(),this.render()):(this.shakeEl(c),this.showToast(m.msg))}}),t.querySelectorAll("[data-reserve-stock]").forEach(c=>{c.onclick=p=>{p.stopPropagation();const m=c.dataset.reserveStock,k=La(this.state,m,this.meta);if(!k.ok)this.shakeEl(c),this.showToast(k.err??"留货失败");else{S.coin();const g=gs(this.state).includes(m);this.showToast(g?"已付 10G 留货至明日货架！":"已取消明日留货"),this.persist(),this.render()}}}),t.querySelectorAll("[data-enc-choice]").forEach(c=>{c.onclick=()=>{const p=Ea(this.state,c.dataset.encChoice,this.meta);p.ok?(S.stamp(),this.overlay==="encounter"&&(this.overlay=null),this.showToast(p.msg),this.persist(),this.render()):(this.shakeEl(c),this.showToast(p.msg))}}),t.querySelectorAll("[data-story-choice]").forEach(c=>{c.onclick=()=>{const p=er(this.state,c.dataset.storyChoice,this.meta);p.ok?(S.stamp(),this.overlay==="storyBeat"&&(this.overlay=null),this.showToast(p.msg),this.persist(),this.render()):(this.shakeEl(c),this.showToast(p.msg))}}),t.querySelectorAll("[data-pawn-single]").forEach(c=>{c.onclick=()=>{const p=Number(c.dataset.pawnSingle),m=Gn(this.state,p);m.ok&&(S.coin(),this.showToast(`单件清仓【${m.name}】腾出 1 格货架（+${m.goldEarned}G）`),this.persist(),this.render())}}),t.querySelectorAll("[data-uw-order]").forEach(c=>{c.onclick=()=>{const p=dr(this.state,c.dataset.uwOrder);p.ok?(S.stamp(),this.showToast(p.msg),this.persist(),this.render()):(this.shakeEl(c),this.showToast(p.msg))}}),t.querySelectorAll("[data-pressure-choice]").forEach(c=>{c.onclick=()=>{const p=hr(this.state,c.dataset.pressureChoice);p.ok?(S.stamp(),this.overlay==="pressure"&&(this.overlay=null),this.showToast(p.msg),this.persist(),this.render()):(this.shakeEl(c),this.showToast(p.msg))}}),t.querySelectorAll("[data-gm]").forEach(c=>{c.onclick=()=>this.handleGmCommand(c.dataset.gm)});const u=t.querySelectorAll("[data-gollum-paw]");u.forEach(c=>{c.onclick=()=>{const p=c.dataset.gollumPaw;this.state.gollum.pawTask!==p&&(this.state.gollum.pawTask=p,u.forEach(m=>m.classList.toggle("on",m===c)),S.tick(),this.persist())}});const l=t.querySelectorAll("[data-gollum-tooth]");l.forEach(c=>{c.onclick=()=>{const p=c.dataset.gollumTooth;this.state.gollum.toothTask!==p&&(this.state.gollum.toothTask=p,l.forEach(m=>m.classList.toggle("on",m===c)),S.tick(),this.persist())}}),t.querySelectorAll("[data-buy-ggear]").forEach(c=>{c.onclick=()=>{const p=qa(this.state,c.dataset.buyGgear);p.ok?(S.coin(),this.showToast(`已给小咕噜装备【${p.name}】！`),this.persist(),this.render()):(this.shakeEl(c),this.showToast(p.err??"购买失败"))}}),t.querySelectorAll("[data-bet-opt]").forEach(c=>{c.onclick=()=>{this.betOptIdx=Number(c.dataset.betOpt),S.tick(),this.render()}}),t.querySelectorAll("[data-bet-stake]").forEach(c=>{c.onclick=()=>{const p=Number(c.dataset.betStake);if(this.state.cash<p){this.shakeEl(c),this.showToast(`手头还差 ${Math.ceil(p-this.state.cash)}G 才够下 ${p}G 筹码！`);return}this.betStake=p,S.tick(),this.render()}});const d=t.querySelector("[data-bet-push]");if(d){const c=d.querySelector(".bet-push-puck"),p=d.querySelector(".bet-push-fill"),m=d.dataset.betShort==="1";let k=!1,g=0,v=0,$=0,y=!1,C=!1;const x=(E,q)=>{if(!c||!p)return;c.style.transition=q?"transform 0.2s cubic-bezier(0.22, 1, 0.36, 1)":"none",p.style.transition=q?"width 0.2s cubic-bezier(0.22, 1, 0.36, 1)":"none",c.style.transform=`translate3d(${E.toFixed(1)}px, 0, 0)`;const R=v>0?Math.min(100,E/v*100):0;p.style.width=`${R.toFixed(1)}%`},G=()=>{C||(C=!0,v=Math.max(20,d.clientWidth-((c==null?void 0:c.offsetWidth)??68)-8),x(v,!0),d.classList.add("is-locked"),S.coin(),window.setTimeout(()=>this.handleAction("confirmBet"),180))};d.addEventListener("pointerdown",E=>{var q;if(!C){if(m){this.shakeEl(d),this.showToast(`手头现银不足 ${this.betStake}G，换小一档筹码再押吧`);return}E.preventDefault(),k=!0,y=!1,g=E.clientX,v=Math.max(20,d.clientWidth-((c==null?void 0:c.offsetWidth)??68)-8),$=0,(q=d.setPointerCapture)==null||q.call(d,E.pointerId)}}),d.addEventListener("pointermove",E=>{if(!k||C)return;E.preventDefault();const q=E.clientX-g;Math.abs(q)>6&&(y=!0),$=he(q,0,v),x($,!1),$>=v*.78&&(k=!1,G())});const L=E=>{if(!k||C)return;k=!1;const q=d.getBoundingClientRect(),R=(E.clientX-q.left)/Math.max(1,q.width);!y&&R>=.45||$>=v*.65?G():x(0,!0)};d.addEventListener("pointerup",L),d.addEventListener("pointercancel",()=>{!k||C||(k=!1,x(0,!0))})}t.querySelectorAll("[data-zoom-img]").forEach(c=>{c.onclick=p=>{p.stopPropagation();const m=c.dataset.zoomImg;if(!m)return;S.page();const k=c.dataset.zoomTitle||"暗黑木刻画卷";let g=c.dataset.zoomBadge||"",v=k;if(!g&&k.includes(" · ")){const C=k.indexOf(" · ");g=k.slice(0,C).trim(),v=k.slice(C+3).trim()||k}const $=c.dataset.zoomRatio,y=$==="comic"?"comic":$==="square"?"square":"wide";this.openArtLightbox([{kind:"image",src:m,badge:g||void 0,title:v,cap:c.dataset.zoomCap||"",ratio:y}],0,c)}}),this.bindPortraitZoomTriggers(t),t.querySelectorAll("[data-dp-tab]").forEach(c=>{c.onclick=()=>{S.page(),this.desktopRightTab=c.dataset.dpTab,this.render()}}),t.querySelectorAll("[data-quick-mem]").forEach(c=>{c.onclick=p=>{p.stopPropagation();const m=this.currentCustomer();if(!m)return;const[k,g]=c.dataset.quickMem.split(":"),v=Number(k),$=Number(g),y=No(this.state,m,v,$,Math.random,this.meta);y.status==="sold"?(S.quickDeal(),this.pickedUid=null,this.previewFakeLv=null,this.stageSpecialBubble="「老价钱最痛快！包好我这就提走！」",this.showToast(`⚡ 老客记忆价速成交：${y.message}`),y.swapResult&&(y.swapResult.pendingBuyback?(this.pendingBuyback=y.swapResult.pendingBuyback,this.overlay="buyback"):this.showToast(y.swapResult.line)),this.persist(),this.render(),this.showStampFlash("老客熟价")):y.status==="caught"&&y.caughtDetail?(this.caughtInfo=y.caughtDetail,this.overlay="caught",this.persist(),this.render(),this.triggerClimaxFX("busted",y.caughtDetail.title,`风评 −${y.caughtDetail.repLoss} · 封杀 ${y.caughtDetail.banDays} 天`)):y.status==="failed"?(S.fail(),this.salvageCtx={isIntel:!1,uid:v,price:$},this.overlay="salvage",this.persist(),this.render()):this.showToast(y.message)}}),t.querySelectorAll("[data-use-horn]").forEach(c=>{c.onclick=p=>{p.stopPropagation();const m=Number(c.dataset.useHorn),k=Fa(this.state,m);k.ok?(S.fanfare(),this.showToast("金牙举起红漆大喇叭沿街叫卖——该货今日身价 +25%！"),this.persist(),this.render()):this.showToast(k.err??"无法使用")}}),t.querySelectorAll("[data-apply-mod]").forEach(c=>{c.onclick=()=>{const[p,m]=c.dataset.applyMod.split(":"),k=Number(p),g=this.state.inv[k],v=(g==null?void 0:g.mod)===m?null:m,$=Aa(this.state,k,v);$.ok?(S.stamp(),this.showToast(v?`魔改【${Gt[v].name}】施工完毕！`:"已卸下魔改"),this.persist(),this.render()):this.showToast($.err??"魔改失败")}}),t.querySelectorAll("[data-enshrine-uid]").forEach(c=>{c.onclick=()=>{const p=Number(c.dataset.enshrineUid),m=Fo(this.state,p,this.meta);m.ok?(S.fanfare(),Me(this.meta),this.showToast(`已将 ${m.title} 供奉上墙！全客钱袋+8% · 赔率+15%`),this.persist(),this.render()):this.showToast(m.err??"供奉失败")}}),t.querySelectorAll("[data-pick-stock]").forEach(c=>{c.onclick=()=>{var k;if(c.classList.contains("dis"))return;const p=c.dataset.pickStock,m=!this.state.skipTutor&&(this.state.day===1&&p==="w3"||this.state.day===2&&p==="w6");if(this.morningSelected.has(p)){if(m){this.showToast(`教学首单必带【${((k=U[p])==null?void 0:k.name)??"此装备"}】，不可取消！可再自由挑 1 件或直接开门`);return}this.morningSelected.delete(p)}else this.morningSelected.add(p);S.tick(),this.render()}}),t.querySelectorAll("[data-open-cust]").forEach(c=>{c.onclick=()=>{const p=Number(c.dataset.openCust),m=this.state.customers[p];if(!m||m.done)return;if(c.classList.contains("dim")){this.showToast("先招待排在最前面的那一位客人");return}S.door(),m.trait==="自负"&&Wt(this.state,m);const k=Be(this.state,m);k&&k.appears<=1||m.returning||m.champ?(this.guestCardTargetIdx=p,this.overlay="guestCard",this.render()):this.openServeScreen(p)}}),t.querySelectorAll("[data-serve-tab]").forEach(c=>{c.onclick=()=>{const p=c.dataset.serveTab;if(p==="intel"&&ot(this.state)){this.showToast("第 1 天先把货卖明白 —— 明天解锁卖情报");return}S.page(),this.serveTab=p,this.pickedUid=null,this.previewFakeLv=null,this.pickedIntel=null,this.fakeIntelToggle=!1,this.stageSpecialBubble=null,this.render()}}),t.querySelectorAll("[data-pick-uid]").forEach(c=>{c.onclick=()=>{if(c.classList.contains("dis"))return;const p=Number(c.dataset.pickUid),m=this.currentCustomer();if(m){if(this.stageSpecialBubble=null,this.pickedUid===p)this.pickedUid=null,this.previewFakeLv=null;else{this.pickedUid=p,this.previewFakeLv=$e(this.state,p);const k=this.withPreviewFake(p,()=>Ee(this.state,m,p));this.sliderPrice=k?he(k.basePrice,k.minPrice,k.maxPrice):10}S.tick(),this.render()}}}),t.querySelectorAll("[data-craft]").forEach(c=>{c.onclick=()=>{const[p,m]=c.dataset.craft.split(":"),k=Number(p),g=Number(m);this.previewFakeLv=g,S.tick();const v=this.currentCustomer();if(v){const $=this.withPreviewFake(k,()=>Ee(this.state,v,k));$&&(this.sliderPrice=he($.basePrice,$.minPrice,$.maxPrice))}this.render()}});const h=t.querySelector("#pdSlider");h&&(h.oninput=()=>{var m;const c=Number(h.value);this.sliderPrice=c,Math.abs(c-this.lastTickPrice)>=4&&(S.tick(),this.lastTickPrice=c);const p=this.currentCustomer();if(p&&this.pickedUid!==null){const k=this.withPreviewFake(this.pickedUid,()=>Ee(this.state,p,this.pickedUid));if(k){const g=es(k,c),v=t.querySelector("#pdPriceNum"),$=t.querySelector("#pdBand"),y=t.querySelector("#stageBubble"),C=t.querySelector("#stageCharWrap"),x=t.querySelector("#brassScaleWrap"),G=t.querySelector('[data-action="dealGoods"]');if(!this.d1DraggedSlider&&!this.state.skipTutor&&this.state.day===1){this.d1DraggedSlider=!0;const L=t.querySelector("#pdSliderBox");L==null||L.classList.remove("tut-spotlight","pulse"),(m=t.querySelector("#pdSlideHint"))==null||m.remove();const E=t.querySelector("#guideHintText");E&&(E.textContent="教学 5/6：看到客人脸色随报价变化了吧？选好价格点高亮的【盖章成交】！"),G&&!k.skint&&(G.disabled=!1,G.classList.remove("tut-dim"),G.classList.add("tut-spotlight","pulse"))}if(v&&(v.textContent=`${c}G`),$&&($.textContent=g.bandLabel,$.className=`pd-band ${g.zone}`),y&&(y.textContent=g.line),C&&(C.innerHTML=Do(p.cls,p.trait,g.mood)),x){const L=k.basePrice>0?c/k.basePrice:1,E=he(Math.round((L-1)*26),-16,18),q=g.zone==="angry"||g.zone==="insulted"||g.zone==="walkout"||g.zone==="skint";x.innerHTML=Ao(E,q)}if(G&&!k.skint&&!G.disabled){const L=$e(this.state,this.pickedUid),E=this.previewFakeLv??L,q=E>0&&E!==L?Rt(this.state,E).total:0;G.textContent=`盖章成交 · ${c}G${q>0?`（含工费−${q}G）`:"（概不退换）"}`}}}}),t.querySelectorAll("[data-quick-k]").forEach(c=>{c.onclick=()=>{const p=this.currentCustomer();if(!p||this.pickedUid===null)return;const m=this.withPreviewFake(this.pickedUid,()=>Ee(this.state,p,this.pickedUid));m&&(this.d1DraggedSlider=!0,this.sliderPrice=he(Math.round(m.basePrice*Number(c.dataset.quickK)),m.minPrice,m.maxPrice),S.tick(),this.render())}}),t.querySelectorAll("[data-quick-abs]").forEach(c=>{c.onclick=()=>{const p=this.currentCustomer();if(!p||this.pickedUid===null)return;const m=this.withPreviewFake(this.pickedUid,()=>Ee(this.state,p,this.pickedUid));m&&(this.sliderPrice=he(Number(c.dataset.quickAbs),m.minPrice,m.maxPrice),S.tick(),this.render())}}),t.querySelectorAll("[data-pick-intel]").forEach(c=>{c.onclick=()=>{const[p,m,k]=c.dataset.pickIntel.split(":"),g=Number(m),v=Number(k),$=p==="v";this.pickedIntel&&this.pickedIntel.floor===g&&this.pickedIntel.idx===v&&this.pickedIntel.isVol===$?this.pickedIntel=null:(this.pickedIntel={floor:g,idx:v,isVol:$},this.fakeIntelToggle=!1,this.intelTierIdx=1),S.tick(),this.render()}});const f=t.querySelector("#chkFakeIntel");f&&(f.onchange=()=>{this.fakeIntelToggle=f.checked,S.tick(),this.render()}),t.querySelectorAll("[data-intel-tier]").forEach(c=>{c.onclick=()=>{c.classList.contains("off")||(this.intelTierIdx=Number(c.dataset.intelTier),S.tick(),this.render())}}),t.querySelectorAll("[data-salvage]").forEach(c=>{c.onclick=()=>this.handleSalvage(c.dataset.salvage)}),t.querySelectorAll("[data-buyback]").forEach(c=>{c.onclick=()=>{if(this.pendingBuyback){const p=c.dataset.buyback==="yes";va(this.state,this.pendingBuyback,p),this.showToast(p?"已半价回购旧货":"旧货已放弃"),this.pendingBuyback=null}this.overlay=null,this.persist(),this.render()}}),t.querySelectorAll("[data-rent-pick]").forEach(c=>{c.onclick=()=>{c.style.opacity!=="0.4"&&(this.rentChoice=c.dataset.rentPick,S.tick(),this.render())}}),t.querySelectorAll("[data-action]").forEach(c=>{c.onclick=p=>{p.stopPropagation(),this.handleAction(c.dataset.action)}})}openServeScreen(t){const s=this.state.customers[t];if(s){if(this.servingIdx=t,this.serveTab="goods",this.pickedUid=null,this.previewFakeLv=null,this.pickedIntel=null,this.fakeIntelToggle=!1,this.stageSpecialBubble=null,this.overlay=null,this.state.nextPurseBonus>0&&s.spent===0&&(s.purse=Math.round(s.purse*(1+this.state.nextPurseBonus)),this.state.nextPurseBonus=0,this.showToast("老主顾口碑生效，这位客人多带了一成金币！")),this.state.seenT[s.trait]=(this.state.seenT[s.trait]??0)+1,this.state.seenC[s.cls]=(this.state.seenC[s.cls]??0)+1,Ye(this.state,`${s.trait}:carry`),!this.state.skipTutor&&this.state.day===3&&t===0){const n=fe(this.state).find(o=>o.id==="w1");if(n){this.pickedUid=n.uid,this.previewFakeLv=$e(this.state,n.uid);const o=Ee(this.state,s,n.uid);o&&(this.sliderPrice=o.basePrice)}}this.render()}}handleSalvage(t){var i;const s=this.currentCustomer(),n=this.salvageCtx;if(!s||!n)return;if(t==="letgo"){this.overlay=null,this.salvageCtx=null,$t(s)||(Is(this.state,s),this.servingIdx=null,this.showToast("他空手推门走了")),this.persist(),this.render();return}const o=n.isIntel?Cr(this.state,s,n.floor,n.idx,!!n.isVol):t==="intimidate"?wr(this.state,s,n.uid,n.price,Math.random,this.meta):t==="yield"?_r(this.state,s,n.uid,Math.random,this.meta):Tr(this.state,s,n.uid,n.price,Math.random,this.meta);if(this.salvageCtx=null,o.status==="sold"){if(S.coin(),this.pickedUid=null,this.previewFakeLv=null,this.pickedIntel=null,this.overlay=null,o.revealedName){const r=Be(this.state,s);r&&(this.stageSpecialBubble=Qt.谨慎.line.replace(/\{name\}/g,r.name),this.showToast(`他买完消息一紧张说漏了嘴 —— 原来叫【${r.name}】！`))}else this.showToast(o.message);(i=o.swapResult)!=null&&i.pendingBuyback&&(this.pendingBuyback=o.swapResult.pendingBuyback,this.overlay="buyback")}else o.status==="caught"&&o.caughtDetail?(S.fail(),this.pickedUid=null,this.previewFakeLv=null,this.pickedIntel=null,this.caughtInfo=o.caughtDetail,this.overlay="caught"):(S.fail(),this.overlay=null,this.showToast(o.message),$t(s)||(Is(this.state,s),this.servingIdx=null));this.persist(),this.render()}handleAction(t){var n,o,i,r,a,u;const s=this.state;if(t==="continueRun"){const l=jo();l&&(this.state=l,this.state.phase==="morning"&&(this.state.morningStockIds?this.morningStock=this.state.morningStockIds.map(d=>U[d]).filter(d=>!!d):(this.morningStock=_n(this.state,this.meta),this.state.morningStockIds=this.morningStock.map(d=>d.id)),this.morningSelected.clear()),S.door(),this.render());return}if(t==="startNew"){xt();const l=[...this.selectedContracts];if(this.state=Pe(this.meta,this.skipTutorDraft,this.selectedStyle,l),this.gollumDayLogs=[],this.d1DraggedSlider=!1,this.nudgeBook=!1,this.nudgeLog=!1,!this.state.skipTutor){this.prologueStep=0,this.state.phase="prologue",S.page(),this.render();return}const d=ze(this.state,this.meta);this.morningStock=d.stock,this.morningSelected.clear(),S.door(),this.persist(),this.render();return}if(t==="pawnCheapest"){const l=Rr(s);l.ok&&(S.coin(),this.showToast(`清理【${l.name}】腾出 1 格货架（+${l.goldEarned}G）`),this.persist(),this.render());return}if(t==="buyMysterySack"){const l=Ga(s);l.ok?(S.fanfare(),this.showToast(l.msg),this.persist(),this.render()):this.showToast(l.msg);return}if(t==="haggleMerchant"){const l=Ba(s,this.morningStock);if(this.showToast(l.msg),l.ok){l.success?S.coin():S.fail();for(const d of[...this.morningSelected])this.morningStock.some(h=>h.id===d)||this.morningSelected.delete(d);this.persist(),this.render()}return}if(t==="scrapReforge"){const l=nr(s);l.ok?(S.stamp(),this.showToast(l.msg),this.persist(),this.render()):this.showToast(l.msg);return}if(t==="gollumRumor"){const l=ar(s);l.ok?(S.ghostChuckle(),this.showToast(l.msg),this.persist(),this.render()):this.showToast(l.msg);return}if(t==="drawFortune"){const l=zr(this.meta);l.ok?(S.fanfare(),this.showToast(`抽中【${l.stick.title}】：${l.stick.desc}`),this.render()):this.showToast(l.err??"无法抽签");return}if(t==="confirmBet"){const l=this.currentCustomer();if(!l)return;const d=Pt(s.day,as(s,l),Ut(s,l)),h=Hs(s,l,d.min),f=h[Math.min(this.betOptIdx,h.length-1)];if(!f)return;const b=xa(s,l,f,this.betStake);if(!b.ok)this.showToast(b.err??"下注失败");else{S.coin(),this.overlay=null,s.day===4&&(s.tutDone.d4BetGuided=!0);const c=is(s),p=this.betStake>=(c[c.length-1]??100),m=Xr(f.kind,f.floor,p);this.showToast(`暗窗落锁：「${f.label}」${this.betStake}G × ${f.odds} · ${m}`),this.persist(),this.render()}return}if(t==="offerLoan"){const l=this.currentCustomer();if(!l||this.pickedUid===null)return;const d=Sr(s,l,this.pickedUid);d.status==="sold"?(S.stamp(),this.pickedUid=null,this.previewFakeLv=null,this.showToast(d.message),this.persist(),this.render()):this.showToast(d.message);return}if(t==="nextPrologue"){if(this.prologueStep<2){this.prologueStep++,S.page(),this.render();return}const l=ze(this.state,this.meta);this.morningStock=l.stock,this.morningSelected.clear(),S.stamp(),this.persist(),this.render();return}if(t==="skipPrologue"){const l=ze(this.state,this.meta);this.morningStock=l.stock,this.morningSelected.clear(),S.door(),this.persist(),this.render();return}if(t==="finishMorning"){const l=$r(s,[...this.morningSelected]);if(!l.ok){this.showToast(l.err??"进货失败");return}this.morningSelected.clear(),S.coin(),l.bonusItemName&&this.showToast(`买满 2 件！货郎免费送了 1 件【${l.bonusItemName}】`),(n=s.salon)!=null&&n.unlocked&&!s.salon.comicShown?(this.overlayOrigin={x:50,y:38},this.overlay="veraComic",S.door()):(o=s.underworld)!=null&&o.comicPending?(this.overlayOrigin={x:50,y:38},this.overlay="thirdGollumComic",S.door()):s.activeStoryBeat&&!s.activeStoryBeat.resolved?(this.overlayOrigin={x:50,y:40},this.overlay="storyBeat",S.door()):s.pressureEvent&&!s.pressureEvent.resolved?(this.overlayOrigin={x:50,y:40},this.overlay="pressure",S.fail()):s.dailyEncounter&&!s.dailyEncounter.resolved&&(this.overlayOrigin={x:50,y:42},this.overlay="encounter",S.door()),this.persist(),this.render();return}if(t==="finishVeraComic"){s.salon&&(s.salon.comicShown=!0),this.overlay="salon",S.page(),this.persist(),this.render();return}if(t==="giveVeraInvite"){const l=this.currentCustomer();if(!l)return;const d=Gi(s,l,this.meta);if(!d.ok){this.showToast(d.err??"无法递出邀请函");return}S.veraKiss(),this.stageSpecialBubble=d.quote??"「这、这是绯红阁的亲笔邀函？！掌柜，快挑家伙！」",this.showToast(`💋 ${d.effectTitle}：${d.effectDesc}`),this.persist(),this.render();return}if(t==="finishThirdGollumComic"){s.underworld&&(s.underworld.comicPending=!1,s.underworld.comicSeen=!0),this.overlay="underworld",S.page(),this.persist(),this.render();return}if(t==="serveTea"){const l=this.currentCustomer();if(!l)return;const d=Ra(s,l);d.ok?(S.door(),this.stageSpecialBubble=d.revealedName?`「哈哈，好茶！行不更名坐不改姓，在下【${d.revealedName}】，掌柜今天给个痛快价！」`:"「这壶红茶真顺口！掌柜实在，买卖好商量！」",this.showToast(d.msg),this.persist(),this.render()):this.showToast(d.msg);return}if(t==="claimFlavor"){const l=Va(s);l.ok&&(S.coin(),this.overlay==="flavorDetail"&&(this.overlay=null),this.showToast(l.msg),this.persist(),this.render());return}if(t==="skipAllTutor"){s.skipTutor=!0,S.page(),this.showToast("已关闭强制步骤指引，现在可以自由经营！"),this.persist(),this.render();return}if(t==="claimAntic"){const l=Ka(s);l.ok&&(((i=s.gollumAntic)==null?void 0:i.rewardKind)==="gold"?S.coin():((r=s.gollumAntic)==null?void 0:r.rewardKind)==="scrap"||((a=s.gollumAntic)==null?void 0:a.rewardKind)==="rep"?S.stamp():S.tick(),this.showToast(l.msg),this.persist(),this.render());return}if(t==="enterServe"&&this.guestCardTargetIdx!==null){const l=this.guestCardTargetIdx;this.guestCardTargetIdx=null,this.openServeScreen(l);return}if(t==="serveBack"){this.servingIdx=null,this.pickedUid=null,this.previewFakeLv=null,this.pickedIntel=null,this.stageSpecialBubble=null,S.page(),this.render();return}if(t==="unpick"){this.pickedUid=null,this.previewFakeLv=null,this.pickedIntel=null,this.render();return}if(t==="refuseCust"){const l=this.currentCustomer();if(!l)return;const d=Is(s,l);if(d.blocked){this.showToast("他已经成交了，请直接点「送客进塔」！");return}this.servingIdx=null,this.pickedUid=null,this.previewFakeLv=null,this.pickedIntel=null,this.stageSpecialBubble=null,S.page(),this.showToast(d.empty?"货架空空，他自行离去":d.free?"客气地请走了这位客人":"撵走客人 · 风评 −1"),this.persist(),this.render();return}if(t==="dealGoods"){const l=this.currentCustomer();if(!l||this.pickedUid===null)return;const d=this.pickedUid,h=$e(s,d),f=this.previewFakeLv??h,b=(c=0,p="")=>{if(f!==h){const k=xr(s,d,f,c);if(!k.ok){this.showToast(k.err??"工艺费不足");return}}const m=No(s,l,d,this.sliderPrice,Math.random,this.meta);if(m.status==="sold"){S.stamp(),window.setTimeout(()=>S.coin(),90),this.pickedUid=null,this.previewFakeLv=null,this.stageSpecialBubble=null,this.showToast(p?`${m.message} · ${p}`:m.message),m.swapResult&&(m.swapResult.pendingBuyback?(this.pendingBuyback=m.swapResult.pendingBuyback,this.overlay="buyback"):this.showToast(m.swapResult.line)),this.persist(),this.render(),this.showStampFlash("概不退换");return}else if(m.status==="caught"&&m.caughtDetail){this.pickedUid=null,this.previewFakeLv=null,this.caughtInfo=m.caughtDetail,this.overlay="caught",this.persist(),this.render(),this.triggerClimaxFX("busted",m.caughtDetail.title,`风评 −${m.caughtDetail.repLoss} · 封杀 ${m.caughtDetail.banDays} 天`);return}else m.status==="failed"?(S.fail(),this.salvageCtx={isIntel:!1,uid:d,price:this.sliderPrice},this.overlay="salvage"):this.showToast(m.message);this.persist(),this.render()};if(f>h&&f>0&&Ht()){const c=Se(s,d),p=Rt(s,f);if(s.cash<p.total){this.showToast(`金币不足（需 ${p.total}G 工艺费）`);return}if(c){Yr({goods:c,fakeLv:f,cost:p.total,onComplete:({craftBonus:m,remark:k})=>b(m,k)});return}}b(0,"");return}if(t==="dealIntel"){const l=this.currentCustomer();if(!l||!this.pickedIntel)return;const{floor:d,idx:h,isVol:f}=this.pickedIntel,b=Mr(s,l,d,h,f,this.fakeIntelToggle,this.intelTierIdx,Math.random,this.meta);if(b.status==="sold")if(S.coin(),this.pickedIntel=null,this.fakeIntelToggle=!1,b.revealedName){const c=Be(s,l);c&&(this.stageSpecialBubble=Qt.谨慎.line.replace(/\{name\}/g,c.name),this.showToast(`他买完消息一紧张说漏了嘴 —— 原来叫【${c.name}】！`))}else this.showToast(b.message);else b.status==="caught"&&b.caughtDetail?(S.fail(),this.pickedIntel=null,this.fakeIntelToggle=!1,this.caughtInfo=b.caughtDetail,this.overlay="caught"):b.status==="failed"?(S.fail(),this.salvageCtx={isIntel:!0,floor:d,idx:h,isVol:f,price:b.price},this.overlay="salvage"):this.showToast(b.message);this.persist(),this.render();return}if(t==="sendExped"){const l=this.currentCustomer();if(!l||!$t(l))return;const d=Lr(s,l,Math.random,this.meta);d.gainedIntelFloor&&!s.nudgedCodex&&(this.nudgeBook=!0,s.nudgedCodex=!0),this.expedOut=d,this.expedCust=l,this.expedStepShown=0,this.expedSpeed=S.defaultExpedSpeed,this.servingIdx=null,this.pickedUid=null,this.pickedIntel=null,s.phase="exped",this.persist(),this.render(),this.startExpedAnimation();return}if(t==="expedSpeed"){this.expedSpeed=this.expedSpeed===1?2:this.expedSpeed===2?3:1,this.render();return}if(t==="expedSkip"){this.expedTimer&&window.clearTimeout(this.expedTimer),this.expedOut&&(this.expedStepShown=this.expedOut.steps.length,this.render(),this.fireExpedFinaleClimax(this.expedOut));return}if(t==="expedDone"){const l=this.expedOut;if(this.expedOut=null,this.expedCust=null,s.phase="counter",l&&!l.alive&&l.recoveredUids.length>0&&!s.tutDone.firstRecover&&!s.skipTutor)s.tutDone.firstRecover=!0,this.nudgeLog=!0,this.epiphanyContent={tag:"开 窍 了",title:"他死了。你的剑回来了！",body:`卖货钱进了腰包、小咕噜又把【沾灰回收】的铁剑扒了回来，还白捡 <b>+${l.dropGold}G</b> 掉落和一条怪物情报！<br><br>现在这把沾着灰的剑正躺回你货架上 —— <b>再卖给下一位倒霉蛋，一把剑赚两份钱！</b><br><br><span class="dim-note">提示：顶栏闪光的「账」可以数钱，「册」能查看他到底是怎么死的。</span>`},this.overlay="epiphany";else if(l&&l.alive&&!l.fled&&!l.escaped&&!l.champWin&&!s.tutDone.firstAliveSting&&!s.skipTutor)s.tutDone.firstAliveSting=!0,this.epiphanyContent={tag:"亏 大 发 了",title:"活着走出来 ≠ 你赢了！",body:"小咕噜在后门搜了一圈，一根毛也没找着 —— <b>他活着带走了你的装备，你再也收不回来卖第二遍了。</b><br><br>想在这条街活下去，前期别太实诚。顺便去顶栏「册」里看看他的脾气，摸清为什么他没死在里面。"},this.overlay="epiphany";else if(l!=null&&l.champHint3)this.epiphanyContent={tag:"账 本 边 上",title:"他已经连着活了三回……",body:"一直把客人送去死，真的是这家黑店的终点吗？<br><br>「连着五次携装活着回来的人，能踏进第 10 层深渊。」<br>你已经放他活着走出去了三趟 —— 下一趟，你打算继续保他，还是宰他？"},this.overlay="epiphany";else if(l!=null&&l.champSealed){const d=s.champ?_t(s,s.champ.rid):void 0;this.epiphanyContent={tag:"五 连 胜 · 封 存",title:"候补冠军已登记",body:`你在账本边角冷冷记了一笔：<b>${w(Tt(d))}</b> 连胜五回。<br><br><span class="gold">他将闭门修整，直到第 ${Qs} 天深渊裂开时归店购买决战装备。</span>`},this.overlay="epiphany"}this.persist(),this.render();return}if(t==="askCloseDay"){s.customers.filter(d=>!d.done).length>0?(this.overlayOrigin={x:50,y:82},this.overlay="confirmClose",this.render()):(this.gollumDayLogs=Uo(s),this.dayBookAnimPending=!0,S.page(),this.persist(),this.render());return}if(t==="confirmCloseDay"){this.overlay=null,this.gollumDayLogs=Uo(s),this.dayBookAnimPending=!0,S.page(),this.persist(),this.render();return}if(t==="pawnStock"){const l=Pr(s);l.count>0&&(S.coin(),this.showToast(`行商收走 ${l.count} 件存货 · +${l.goldEarned}G · 风评 −1`),this.persist(),this.render());return}if(t==="nextDay"){const l=this.root.querySelector("#dayBookSheet"),d=()=>{const h=Vr(s,this.meta);h.nextPhase==="morning"&&h.stock?(this.morningStock=h.stock,this.morningSelected.clear(),h.giftIntel&&this.showToast("昨夜抬尸人在后门丢下一条石像鬼情报！"),s.day===27&&(this.epiphanyContent={tag:"塔 在 震 动",title:"明天，第 10 层开启",body:"昨夜高塔深处轰鸣了一整夜。明天第 28 天，深渊之门即将洞开。"},this.overlay="epiphany")):h.nextPhase==="rent"&&(this.rentChoice=us(s)?"vera_blackmail":"pay"),S.door(),this.persist(),this.render()};l&&!l.classList.contains("folding")?(S.page(),l.classList.remove("unfolding"),l.classList.add("folding"),window.setTimeout(d,240)):d();return}if(t==="confirmRent"){const l=this.rentChoice==="vera_blackmail",d=qr(s,this.rentChoice);if(d.status==="bust"){S.fail(),this.render();return}if(S.coin(),this.showToast(d.status==="paid"?l?`🏮 亮出霍克绯红赊账条！6 折交清房租 −${d.due}G`:`交清房租 −${d.due}G`:`宽限欠租，滚利至 ${d.debtAfter}G`),s.day>=30){jt(s,!1,this.meta),S.fanfare(),this.render();return}const h=ze(s,this.meta);this.morningStock=h.stock,this.morningSelected.clear(),this.persist(),this.render();return}if(t==="openShareCard"){const l=jt(s,s.ending==="bust",this.meta),d=((u=We.find(b=>b.id===s.originStyle))==null?void 0:u.name)??"经典黑店",h=ms(s,this.meta),f=zs(s,l.id,l.codexTotal);this.shareCardDataUrl=_l({season:s.season,endingName:l.def.name,endingHint:l.def.hint,styleName:d,cash:s.cash,rep:s.rep,codexTotal:l.codexTotal,upTotal:l.upTotal,betProfitTotal:s.betProfitTotal,cluesCount:h,card:f}),this.overlayOrigin={x:50,y:50},this.overlay="shareCard",S.stamp(),this.render();return}t==="restartSeason"&&(Zr(s,this.meta),this.savedRunExists=!1,this.state=Pe(this.meta,this.skipTutorDraft,this.selectedStyle,[...this.selectedContracts]),this.gollumDayLogs=[],S.page(),this.render())}handleGmCommand(t){var o,i,r;if(t==="resetSeason1"){xt(),this.savedRunExists=!1,this.meta=gt(),Me(this.meta),this.skipTutorDraft=!1,this.unreadRulesCount=0,this.selectedStyle="classic",this.selectedContracts.clear(),this.servingIdx=null,this.pickedUid=null,this.previewFakeLv=null,this.pickedIntel=null,this.overlay=null,this.state=Pe(this.meta,!1,"classic",[]),this.state.phase="boot",S.page(),this.showToast("已返回第 1 周目全新开局！点「推门营业」可完整体验开场与全部新手教学。"),this.render();return}if(t==="cleanSeason2"){xt(),this.savedRunExists=!1,this.meta.totalSeasons=Math.max(1,this.meta.totalSeasons),this.meta.seasonNum=2,this.meta.legacyPoints=Math.max(4,this.meta.legacyPoints),this.meta.unlockedStyles={...this.meta.unlockedStyles,classic:!0,fake_lord:!0},this.meta.thirdGollumUnlocked=!1,this.meta.totalDragsAllTime=0,Me(this.meta),this.skipTutorDraft=!0,this.servingIdx=null,this.pickedUid=null,this.previewFakeLv=null,this.pickedIntel=null,this.overlay=null,this.state=Pe(this.meta,!0,this.selectedStyle,[...this.selectedContracts]),this.state.phase="boot",S.fanfare(),this.showToast("已进入第 2 周目（自动关闭新手教学）！点「推门营业」从第 1 天正常开荒，第 6 天自然揭秘老三！"),this.render();return}if(t==="cleanSeason3"){xt(),this.savedRunExists=!1,this.meta.totalSeasons=Math.max(2,this.meta.totalSeasons),this.meta.seasonNum=3,this.meta.legacyPoints=Math.max(8,this.meta.legacyPoints),this.meta.unlockedStyles={...this.meta.unlockedStyles,classic:!0,fake_lord:!0,bookie:!0},this.meta.thirdGollumUnlocked=!1,this.meta.veraUnlocked=!1,this.meta.totalDragsAllTime=0,Me(this.meta),this.skipTutorDraft=!0,this.servingIdx=null,this.pickedUid=null,this.previewFakeLv=null,this.pickedIntel=null,this.overlay=null,this.state=Pe(this.meta,!0,this.selectedStyle,[...this.selectedContracts]),this.state.phase="boot",S.fanfare(),this.showToast("已进入第 3 周目（免教学 · 租×1.45）！点「推门营业」开荒：第 3 天红灯沙龙头牌薇拉上门，第 6 天鬼舌现身！"),this.render();return}if(t==="season3Vera"){if(this.state.phase==="boot"||this.state.phase==="prologue"||this.state.phase==="end"){this.meta.totalSeasons=Math.max(2,this.meta.totalSeasons),this.meta.seasonNum=Math.max(3,this.meta.seasonNum),this.meta.veraUnlocked=!0,this.state=Pe(this.meta,!0,this.selectedStyle,[...this.selectedContracts]),this.state.day=3,this.state.cash=Math.max(this.state.cash,1100),this.state.up.B0=!0;const u=ze(this.state,this.meta);this.morningStock=u.stock,this.morningSelected.clear(),this.state.phase="counter";for(const l of["w3","w6","a2","a3"]){const d=U[l];if(d){const h=++this.state.uidSeq;this.state.inv[h]={uid:h,id:d.id,dur:d.dur,fake:0,out:!1,origin:"bought",boughtDay:this.state.day},this.state.seenW[d.id]=!0}}}const a=Pi(this.state,this.meta);Me(this.meta),this.persist(),S.fanfare(),this.overlay="veraComic",this.showToast(a),this.render();return}if(t==="grantVeraKit"){const a=this.state,u=Ge(a);u.unlocked=!0,u.comicShown=!0,u.invites=Math.min(Ae,u.invites+1),u.blackmail=Math.min(Ke,u.blackmail+1),u.lastInviteDay=a.day,this.meta.veraUnlocked=!0,Me(this.meta),this.persist(),S.fanfare(),this.showToast(`💋 GM 赐予薇拉套装！现存邀请函 ${u.invites}/${Ae} 封 · 黑料 ${u.blackmail}/${Ke} 份！`),this.render();return}if(t==="season2Ghost"){if(this.state.phase==="boot"||this.state.phase==="prologue"||this.state.phase==="end"){this.meta.totalSeasons=Math.max(1,this.meta.totalSeasons),this.meta.seasonNum=Math.max(2,this.meta.seasonNum),this.meta.thirdGollumUnlocked=!0,this.state=Pe(this.meta,!0,this.selectedStyle,[...this.selectedContracts]),this.state.day=6,this.state.cash=Math.max(this.state.cash,1200),this.state.up.B0=!0;const u=ze(this.state,this.meta);this.morningStock=u.stock,this.morningSelected.clear(),this.state.phase="counter";for(const l of["w6","w7","a3","c4"]){const d=U[l];if(d){const h=++this.state.uidSeq;this.state.inv[h]={uid:h,id:d.id,dur:d.dur,fake:0,out:!1,origin:"bought",boughtDay:this.state.day},this.state.seenW[d.id]=!0}}}const a=Oo(this.state,this.meta);Me(this.meta),this.persist(),S.fanfare(),this.overlay="thirdGollumComic",this.showToast(a),this.render();return}const s=this.state,n=s.phase!=="boot"&&s.phase!=="prologue"&&s.phase!=="end";if(t==="nextDay"){if(!n){this.showToast("请先进入营业对局后再推进天数！");return}if(s.day>=qt){this.showToast(`当前已是本季最后一天（第 ${qt} 天）！`);return}s.day+=1;const a=ze(s,this.meta);this.morningStock=a.stock,this.morningSelected.clear(),this.servingIdx=null,this.pickedUid=null,this.overlay=null,S.door(),this.showToast(`GM 已推进至第 ${s.day} 天清晨！`),this.persist(),this.render();return}if(t==="rerollUwOrders"){(o=s.underworld)!=null&&o.unlocked||Oo(s,this.meta),yo(s),Me(this.meta),this.persist(),S.page(),this.overlay="underworld",this.showToast("已重新刷出今日鬼舌怪物密单！"),this.render();return}if(t==="allKnowledge"){const a=pr(s,this.meta);Me(this.meta),this.persist(),S.fanfare(),this.showToast(a),this.render();return}if(t==="triggerPressure"){s.lastPressureDay=-99,s.activeStoryBeat=null;const a=s.day,u=s.cash;s.day<7&&(s.day=10),s.cash<1800&&(s.cash=2200),s.pressureEvent=wn(s,()=>.01),s.day=a,s.cash=Math.max(u,s.cash),s.pressureEvent&&(this.overlay="pressure",S.fail(),this.showToast("外部强权敲门事件已立刻触发！")),this.persist(),this.render();return}if(t==="triggerFlavorEvent"){if(!n){this.showToast("请先进入营业对局后再触发微剧场 / 连载！");return}const a=s.day,u=s.skipTutor;s.skipTutor=!0;let l=null;for(const d of[7,9,10,12,14,15,19,20,22,25,26,27])if(s.day=d,l=$n(s),l)break;if(l)s.day=a,s.skipTutor=u,s.activeStoryBeat=l,this.overlay="storyBeat",S.page(),this.showToast(`已触发连载剧情：【${l.npcName} · ${l.chapterTitle}】`);else{s.day=Math.max(8,a);const d=kn(s,()=>.05);s.day=a,s.skipTutor=u,d?(s.dailyEncounter=d,this.overlay="encounter",S.page(),this.showToast(`已触发柜台微剧场：【${d.title}】`)):this.showToast("当前微剧场与连载均已看遍！")}this.persist(),this.render();return}if(t==="addLegacy10"){this.meta.legacyPoints+=10,Me(this.meta),S.fanfare(),this.showToast(`GM 发放 +10 跨季传承点（当前 ${this.meta.legacyPoints} 点）`),this.render();return}if(t==="cash1000"||t==="cash2000"||t==="cash5000"){const a=t==="cash5000"?5e3:t==="cash2000"?2e3:1e3;s.cash+=a,S.coin(),this.showToast(`GM 发放 +${a}G`),this.persist(),this.render();return}if(t==="giveScrap2"){const a=["w1","a1"];for(const u of a){const l=U[u];if(!l)continue;const d=++s.uidSeq;s.inv[d]={uid:d,id:l.id,dur:1,fake:0,out:!1,origin:"recovered",boughtDay:s.day,recycledCount:1},s.seenW[l.id]=!0}s.day<6&&(s.up.C1=!0),S.coin(),this.overlay="shelfManager",this.showToast("GM 已塞入 2 件废铁（生锈匕首 + 旧皮甲）并打开【货架管理】，立刻可一键测试地窖回炉！"),this.persist(),this.render();return}if(t==="triggerCrisis"){const a=Ws[Math.floor(Math.random()*Ws.length)];s.crisis={...a,previewed:!0},S.stamp(),this.overlay=null,this.showToast(`GM 已立刻触发今日灾情风口：【${a.title}】！快去柜台卖【${a.categoryLabel}】发国难财！`),this.persist(),this.render();return}if(t==="rep85"||t==="rep20"||t==="rep15"){s.rep=t==="rep85"?85:t==="rep15"?15:20,S.tick(),this.showToast(`GM 风评已设为 ${s.rep}${s.rep<=25?"（极恶黑店路线生效）":""}`),this.persist(),this.render();return}if(t==="buildAllUpgrades"){for(const a of Ze)s.up[a.id]=!0;s.fakeUnlocked={1:!0,2:!0,3:!0},s.tutDone.d4BetGuided=!0,S.fanfare(),this.showToast(`GM 已一键建满全部 ${Ze.length} 项后屋建筑（含赌坊、茶座、验尸房与全套手艺）！`),this.persist(),this.render();return}if(t==="grantGearPack"){const a=["w10","w7","a5","c2","c6"];for(const u of a){const l=U[u];if(!l)continue;const d=++s.uidSeq;s.inv[d]={uid:d,id:l.id,dur:l.dur,fake:0,out:!1,origin:"bought",boughtDay:s.day},s.seenW[l.id]=!0}S.coin(),this.showToast("GM 发放高阶装备包（符文长剑 / 冰晶法杖 / 秘银胸甲 / 护盾符 / 传送卷轴）至货架！"),this.persist(),this.render();return}if(t==="spawnBlood"||t==="enshrineBloodNow"){const a=["w6","w3","w7","w9","w14"],u=new Set([...s.enshrined.map(b=>b.id),...Object.values(s.inv).filter(b=>(b.bloodStage??0)>=2).map(b=>b.id)]),l=a.find(b=>!u.has(b))??a[s.uidSeq%a.length],d=U[l]??U.w6,h=++s.uidSeq,f=["铁牙格鲁","独眼罗杰","断剑杰克","酸嘴沃尔"];if(s.inv[h]={uid:h,id:d.id,dur:Math.max(3,d.dur),fake:0,out:!1,origin:"recovered",recycledCount:4,kills:4,bloodStage:2,victims:f},s.seenW[d.id]=!0,this.meta.everAwakenedWeapon=!0,this.meta.unlockedStyles.blade_smith=!0,this.meta.bloodCollection||(this.meta.bloodCollection={}),this.meta.bloodCollection[d.id]={id:d.id,name:d.name,bestKills:Math.max(4,((i=this.meta.bloodCollection[d.id])==null?void 0:i.bestKills)??0),firstSeason:((r=this.meta.bloodCollection[d.id])==null?void 0:r.firstSeason)??s.season,victims:f},t==="enshrineBloodNow"){const b=Fo(s,h,this.meta);Me(this.meta),this.persist(),b.ok?(S.fanfare(),this.overlay=null,this.showToast(`GM 已将 4 杀传世凶器 ${b.title} 直接挂上柜台墙！快看店堂背景展壁！`)):this.showToast(`凶器已放货架（${b.err??"展墙已满"}）`),this.render();return}Me(this.meta),S.fanfare(),this.showToast(`GM 发放 4 杀传世凶器【嗜血·${d.name}】至货架！可卖客看血红特效，或进图鉴→凶器挂墙！`),this.persist(),this.render();return}if(t==="giveCustomOrder"){const a=s.customers.find(l=>!l.done);if(!a){this.showToast("请先进入柜台开张后再给客人挂定制单！");return}const u=ps[Math.floor(Math.random()*ps.length)];a.customOrder={...u,fulfilled:!1},a.purse=Math.round(a.purse*1.35)+80,S.stamp(),this.overlay=null,this.showToast(`已给第一位客人挂上奇葩定制【${u.title}】！`),this.persist(),this.render();return}if(t==="unlockStyles"){this.meta.totalSeasons=Math.max(1,this.meta.totalSeasons),this.meta.unlockedStyles={classic:!0,fake_lord:!0,bookie:!0,blade_smith:!0},Me(this.meta),S.fanfare(),this.showToast("已永久解锁全部 4 大流派！"),this.render();return}if(t==="unlockAllEndings"){this.meta.totalSeasons=Math.max(3,this.meta.totalSeasons),this.meta.seasonNum=Math.max(3,this.meta.seasonNum),this.meta.thirdGollumUnlocked=!0,this.meta.veraUnlocked=!0,this.meta.trueVeraInviteUnlocked=!0;for(const a of Ne)this.meta.endings[a.id]=!0;Zs(this.state,this.meta),Me(this.meta),this.archiveTab="ending",this.overlay="archive",S.fanfare(),this.showToast("已永久解锁全部 9 大结局与《真 · 绯红邀请函》，并直达典藏总馆！"),this.render();return}if(t.startsWith("jump")){const a=Number(t.replace("jump",""));if(a>=1&&a<=30){(s.phase==="boot"||s.phase==="prologue"||s.phase==="end")&&(this.state=Pe(this.meta,!0,this.selectedStyle,[...this.selectedContracts])),this.state.day=a,this.state.skipTutor=!0;const u=ze(this.state,this.meta);this.morningStock=u.stock,this.morningSelected.clear(),this.servingIdx=null,this.overlay=null,S.door(),this.showToast(`GM 已跳转至第 ${a} 天清晨！`),this.persist(),this.render()}}}bindPortraitZoomTriggers(t){t.querySelectorAll("[data-zoom-album]").forEach(s=>{s.onclick=n=>{n.stopPropagation();const o=s.dataset.zoomAlbum;if(!o)return;const i=Ji(o);if(!(i!=null&&i.length))return;S.page();const r=Number(s.dataset.zoomPage??0)||0;this.openArtLightbox(i,r,s)}}),t.querySelectorAll("[data-zoom-portrait]").forEach(s=>{s.onclick=n=>{n.stopPropagation();const o=s.dataset.zoomPortrait;if(!o)return;const i=Qi(o);i&&(S.page(),this.openArtLightbox([i],0,s))}})}openArtLightbox(t,s=0,n){var Z,T,H,B,F;if(!t.length)return;this.lightboxEl&&(this.lightboxEl.remove(),this.lightboxEl=null),this.lightboxKeyHandler&&(window.removeEventListener("keydown",this.lightboxKeyHandler),this.lightboxKeyHandler=null),this.lightboxResizeHandler&&(window.removeEventListener("resize",this.lightboxResizeHandler),window.removeEventListener("orientationchange",this.lightboxResizeHandler),this.lightboxResizeHandler=null);let o=he(s,0,t.length-1);const i=t.length>1;let r=!1,a=1,u=0,l=0,d=null;const h=document.createElement("div");h.className="art-lightbox",h.setAttribute("role","dialog");let f=0,b=0;if(n){const A=(n.querySelector("img")??n).getBoundingClientRect();A.width>0&&A.height>0&&(f=Math.round((A.left+A.width/2-window.innerWidth/2)*.32),b=Math.round((A.top+A.height/2-window.innerHeight/2)*.32))}h.style.setProperty("--lb-dx",`${f}px`),h.style.setProperty("--lb-dy",`${b}px`);const c=()=>{d!==null&&(window.clearTimeout(d),d=null)},p=()=>h.querySelector(".lb-zoom-canvas"),m=()=>h.querySelector(".lb-zoom-viewport"),k=()=>{const _=a>1.05;h.classList.toggle("is-zoomed",_);const A=h.querySelector(".lb-zoom-hint");A&&(A.textContent=_?`${a.toFixed(1)}× · 拖动赏细节 · 双击还原`:"双击 / 双指放大细节");const j=h.querySelector(".lb-close-hint");j&&(j.textContent=_?"点此收起":"轻点收起")},g=()=>{const _=m();if(!_||a<=1.02){u=0,l=0;return}const A=_.offsetWidth||320,j=_.offsetHeight||200,Q=Math.max(0,(a-1)*A/2),W=Math.max(0,(a-1)*j/2);u=he(u,-Q,Q),l=he(l,-W,W)},v=_=>{const A=p();g(),A&&(A.classList.toggle("is-dragging",!_),A.style.transform=`translate3d(${u.toFixed(1)}px, ${l.toFixed(1)}px, 0) scale(${a.toFixed(3)})`),k()},$=(_=!0)=>{a=1,u=0,l=0,v(_)},y=_=>{r=_,h.classList.toggle("is-rotated-90",r),$(!1)},C=(_,A)=>{const j=m();if(!j)return;if(a>1.15){$(!0);return}if(a=2.15,_!==void 0&&A!==void 0){const W=j.getBoundingClientRect(),re=W.left+W.width/2,te=W.top+W.height/2,de=_-re,ie=A-te,ge=r?ie:de,J=r?-de:ie;u=-ge*.72,l=-J*.72}else u=0,l=0;v(!0)},x=()=>{const _=m();if(!_)return;let A=0,j=0,Q=0,W=!1,re=!1,te=0,de=0,ie=0,ge=0,J=!1,se=0,xe=1;const _e=(I,N)=>Math.hypot(N.clientX-I.clientX,N.clientY-I.clientY);_.addEventListener("touchstart",I=>{if(I.touches.length===2){c(),J=!0,W=!1,se=Math.max(10,_e(I.touches[0],I.touches[1])),xe=a,I.stopPropagation();return}I.touches.length===1&&(J=!1,W=!0,re=!1,te=I.touches[0].clientX,de=I.touches[0].clientY,ie=u,ge=l,a>1.05&&I.stopPropagation())},{passive:!0}),_.addEventListener("touchmove",I=>{if(J&&I.touches.length===2){I.preventDefault(),I.stopPropagation();const N=_e(I.touches[0],I.touches[1]);a=he(xe*(N/se),1,3),v(!1),re=!0;return}if(W&&I.touches.length===1&&a>1.05){I.preventDefault(),I.stopPropagation();const N=I.touches[0].clientX-te,oe=I.touches[0].clientY-de;Math.hypot(N,oe)>5&&(re=!0);const ne=r?oe:N,ce=r?-N:oe;u=ie+ne,l=ge+ce,v(!1)}},{passive:!1}),_.addEventListener("touchend",I=>{if(J){I.touches.length<2&&(J=!1,a<1.08&&$(!0)),I.stopPropagation();return}if(!W)return;if(W=!1,re){I.stopPropagation();return}const N=I.changedTouches[0];if(!N)return;const oe=Date.now(),ne=oe-A,ce=Math.hypot(N.clientX-j,N.clientY-Q);ne>0&&ne<290&&ce<24?(c(),A=0,I.preventDefault(),I.stopPropagation(),S.page(),C(N.clientX,N.clientY)):(A=oe,j=N.clientX,Q=N.clientY,a>1.05&&(I.preventDefault(),I.stopPropagation()))},{passive:!1});let P=!1,D=!1;_.addEventListener("mousedown",I=>{I.button!==0||a<=1.05||(I.preventDefault(),I.stopPropagation(),P=!0,D=!1,te=I.clientX,de=I.clientY,ie=u,ge=l)}),_.addEventListener("mousemove",I=>{if(!P)return;const N=I.clientX-te,oe=I.clientY-de;Math.hypot(N,oe)>4&&(D=!0);const ne=r?oe:N,ce=r?-N:oe;u=ie+ne,l=ge+ce,v(!1)});const O=()=>{P=!1};_.addEventListener("mouseup",O),_.addEventListener("mouseleave",O),_.addEventListener("dblclick",I=>{I.preventDefault(),I.stopPropagation(),c(),S.page(),C(I.clientX,I.clientY)}),_.addEventListener("click",I=>{if(I.stopPropagation(),D||re){D=!1,re=!1;return}a>1.05||(c(),d=window.setTimeout(()=>{d=null,this.closeArtLightbox()},230))})},G=(_,A)=>{const j=A==="next"?"flip-next":A==="prev"?"flip-prev":"",Q=h.querySelector(".lb-ambient-bg"),W=h.querySelector(".lb-title"),re=h.querySelector(".lb-page-badge"),te=h.querySelector(".lb-artbook-head"),de=h.querySelector(".lb-artbook-badge"),ie=h.querySelector(".lb-artbook-title"),ge=h.querySelector(".lb-card-slot"),J=h.querySelector(".lb-cap"),se=h.querySelector(".lb-action-row"),xe=h.querySelector(".lb-nav-prev"),_e=h.querySelector(".lb-nav-next"),P=h.querySelector(".lb-dots"),D=_.kind==="image"&&(!_.ratio||_.ratio==="wide");if(h.classList.toggle("is-wide-art",D),!D&&r&&y(!1),$(!1),h.setAttribute("aria-label",_.title),W&&(W.textContent=_.kind==="image"&&_.badge?`${_.badge} · ${_.title}`:_.title),re&&(re.textContent=`${o+1} / ${t.length}`),Q&&(_.kind==="image"?(Q.style.backgroundImage=`url("${_.src}")`,Q.classList.add("has-art")):(Q.style.backgroundImage="",Q.classList.remove("has-art"))),te&&(te.style.display=D?"":"none",D&&_.kind==="image"&&(de&&(de.textContent=_.badge||"黑店典藏原画"),ie&&(ie.textContent=_.title))),ge)if(_.kind==="image"){const O=_.ratio==="comic"?"ratio-comic":_.ratio==="square"?"ratio-square":"ratio-wide";ge.innerHTML=`
            <div class="lb-zoom-viewport ${O} ${j}">
              <div class="lb-zoom-canvas">
                <img class="lb-img ${O}" src="${_.src}" alt="${w(_.title)}" draggable="false" />
              </div>
            </div>`,x()}else if(_.kind==="portrait")ge.innerHTML=`
            <div class="lb-portrait-card ${j}" style="border-color:${_.edgeColor};background:${_.bgStyle}">
              ${_.innerHtml}
            </div>`;else{const O=_.theme??"vera",I=_.ratio==="square"?"ratio-square":"ratio-comic";ge.innerHTML=`
            <div class="lb-parchment-page theme-${O} ${I} ${j}">
              ${Xi(O)}
              <div class="lbp-inner">
                <div class="lbp-seal">${w(_.seal)}</div>
                <div class="lbp-head">${w(_.heading)}</div>
                ${_.subtitle?`<div class="lbp-sub">${w(_.subtitle)}</div>`:""}
                <div class="lbp-rule"></div>
                <div class="lbp-body">
                  ${_.paragraphs.map(N=>`<p>${w(N)}</p>`).join("")}
                </div>
                ${_.signature?`<div class="lbp-sign">${w(_.signature)}</div>`:""}
              </div>
            </div>`}if(J){const O=_.kind==="image"||_.kind==="portrait"?_.cap??"":"";J.textContent=O,J.style.display=O?"":"none"}se&&(se.style.display=_.kind==="image"?"":"none"),xe&&(xe.classList.toggle("is-hidden",!i||o<=0),xe.disabled=!i||o<=0),_e&&(_e.classList.toggle("is-hidden",!i||o>=t.length-1),_e.disabled=!i||o>=t.length-1),P&&(P.innerHTML=i?t.map((O,I)=>`<span class="lb-dot ${I===o?"on":""}"></span>`).join(""):""),k()},L=_=>{const A=o+_;A<0||A>=t.length||(c(),o=A,S.page(),G(t[o],_>0?"next":"prev"))};h.innerHTML=`
      <div class="lb-ambient-bg" aria-hidden="true"></div>
      <div class="lb-ambient-vignette" aria-hidden="true"></div>
      <div class="lb-top-bar">
        <span class="lb-title"></span>
        <div class="lb-top-right">
          ${i?'<span class="lb-page-badge"></span>':""}
          <button type="button" class="lb-close-hint">轻点收起</button>
        </div>
      </div>
      <div class="lb-artbook-head">
        <div class="lb-artbook-badge"></div>
        <div class="lb-artbook-title"></div>
        <div class="lb-artbook-rule"></div>
      </div>
      <div class="lb-stage">
        <div class="lb-book-wrap ${i?"is-multi":""}">
          ${i?`<button type="button" class="lb-nav-btn lb-nav-prev" aria-label="上一页">${Ro("prev")}</button>`:""}
          <div class="lb-card-slot"></div>
          ${i?`<button type="button" class="lb-nav-btn lb-nav-next" aria-label="下一页">${Ro("next")}</button>`:""}
        </div>
      </div>
      <div class="lb-bottom-bar">
        ${i?'<div class="lb-dots"></div>':""}
        <div class="lb-cap"></div>
        <div class="lb-action-row">
          <button type="button" class="lb-rotate-btn">↻ 横向满屏</button>
          <span class="lb-zoom-hint">双击 / 双指放大细节</span>
        </div>
      </div>
      <button type="button" class="lb-rot-exit-btn">↺ 竖屏画册</button>
    `,(Z=h.querySelector(".lb-nav-prev"))==null||Z.addEventListener("click",_=>{_.stopPropagation(),L(-1)}),(T=h.querySelector(".lb-nav-next"))==null||T.addEventListener("click",_=>{_.stopPropagation(),L(1)}),(H=h.querySelector(".lb-close-hint"))==null||H.addEventListener("click",_=>{_.stopPropagation(),c(),this.closeArtLightbox()}),(B=h.querySelector(".lb-rotate-btn"))==null||B.addEventListener("click",_=>{_.stopPropagation(),c(),S.page(),y(!r)}),(F=h.querySelector(".lb-rot-exit-btn"))==null||F.addEventListener("click",_=>{_.stopPropagation(),c(),S.page(),y(!1)}),this.lightboxResizeHandler=()=>{r&&window.innerWidth>window.innerHeight?y(!1):a>1.05&&v(!1)},window.addEventListener("resize",this.lightboxResizeHandler),window.addEventListener("orientationchange",this.lightboxResizeHandler);let E=0,q=0,R=!1;h.addEventListener("touchstart",_=>{!i||_.touches.length!==1||a>1.05||(E=_.touches[0].clientX,q=_.touches[0].clientY,R=!1)},{passive:!0}),h.addEventListener("touchend",_=>{if(!i||_.changedTouches.length!==1||a>1.05)return;const A=_.changedTouches[0].clientX-E,j=_.changedTouches[0].clientY-q;Math.abs(A)>42&&Math.abs(A)>Math.abs(j)*1.3&&(R=!0,L(A<0?1:-1))},{passive:!0}),h.addEventListener("click",()=>{if(R){R=!1;return}c(),this.closeArtLightbox()}),G(t[o],"none"),document.body.appendChild(h),this.lightboxEl=h,this.lightboxKeyHandler=_=>{_.key==="Escape"?(c(),this.closeArtLightbox()):i&&_.key==="ArrowRight"?L(1):i&&_.key==="ArrowLeft"&&L(-1)},window.addEventListener("keydown",this.lightboxKeyHandler),requestAnimationFrame(()=>{this.lightboxEl===h&&h.classList.add("is-open")})}closeArtLightbox(){const t=this.lightboxEl;!t||t.dataset.closing==="1"||(t.dataset.closing="1",S.page(),t.querySelectorAll(".flip-next, .flip-prev").forEach(s=>s.classList.remove("flip-next","flip-prev")),t.classList.remove("is-open"),t.classList.add("is-closing"),this.lightboxKeyHandler&&(window.removeEventListener("keydown",this.lightboxKeyHandler),this.lightboxKeyHandler=null),this.lightboxResizeHandler&&(window.removeEventListener("resize",this.lightboxResizeHandler),window.removeEventListener("orientationchange",this.lightboxResizeHandler),this.lightboxResizeHandler=null),window.setTimeout(()=>{t.remove(),this.lightboxEl===t&&(this.lightboxEl=null)},170))}}function Ho(){Ri();const e=document.getElementById("app");e&&(new Tl(e),globalThis.__HD_BOOTED__=!0)}typeof document<"u"&&document.readyState==="loading"?document.addEventListener("DOMContentLoaded",Ho,{once:!0}):Ho();
