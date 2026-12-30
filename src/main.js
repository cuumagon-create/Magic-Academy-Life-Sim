import './style.css';

const app = document.querySelector('#app');
window.addEventListener('error',event=>{const target=document.querySelector('#app');if(target){target.innerHTML='<main style="padding:24px;background:#17242d;color:#fff;min-height:100vh"><h2>Kesalahan saat memuat akademi</h2><pre id="early-error" style="white-space:pre-wrap;overflow-wrap:anywhere"></pre></main>';target.querySelector('#early-error').textContent=['Nama: '+(event.error?.name||'Error'),'Pesan: '+(event.error?.message||event.message||'Tidak tersedia'),'File: '+(event.filename||''),'Baris/Kolom: '+(event.lineno||'?')+'/'+(event.colno||'?'),'Stack: '+(event.error?.stack||'Tidak tersedia')].join('\\n\\n');}});
window.addEventListener('unhandledrejection',event=>{const target=document.querySelector('#app');if(target){target.innerHTML='<main style="padding:24px;background:#17242d;color:#fff;min-height:100vh"><h2>Kesalahan saat memuat akademi</h2><pre id="early-error" style="white-space:pre-wrap;overflow-wrap:anywhere"></pre></main>';target.querySelector('#early-error').textContent=String(event.reason?.stack||event.reason||'Unknown rejection');}});
const state = {
  day:1,hour:8,minute:0,coins:120,gems:3,energy:86,mana:42,hunger:78,mood:82,
  selected:'campus',facility:null,subroom:null,player:{x:50,y:72},paused:false,weather:'Cerah',notices:['Selamat datang di Akademi Arcanum!'],inventory:[],
  student:{name:'Astra',element:'Api',grade:1,power:18,knowledge:12,level:1,control:10,accuracy:9,defense:8},
  appearance:{gender:'Perempuan',uniform:'Jubah klasik',skin:'#d9a47e',hair:'Rambut panjang',hairColor:'#49332e',face:'Oval'},
  npcs:[
    {name:'Leon',personality:'Kompetitif',socialNote:'Mencari teman latihan',x:.22,y:0,roomX:24,roomY:68,roomGoalX:70,roomGoalY:62,color:'#e58c54',goal:.78,mood:'Berlatih',element:'Api',friend:24},
    {name:'Elena',personality:'Kutu Buku',socialNote:'Membahas buku mantra',x:.58,y:1,roomX:43,roomY:65,roomGoalX:28,roomGoalY:74,color:'#78b8d9',goal:.18,mood:'Belajar',element:'Air',friend:42},
    {name:'Darius',personality:'Pendiam',socialNote:'Mengamati sekitar',x:.36,y:2,roomX:62,roomY:70,roomGoalX:78,roomGoalY:58,color:'#a58acb',goal:.82,mood:'Bersantai',element:'Bayangan',friend:12},
    {name:'Mira',personality:'Ramah',socialNote:'Senang bertemu teman',x:.76,y:3,roomX:78,roomY:64,roomGoalX:45,roomGoalY:58,color:'#8fc5a1',goal:.24,mood:'Mengobrol',element:'Angin',friend:31},
    {name:'Kael',personality:'Ambisius',socialNote:'Ingin menjadi penyihir hebat',x:.18,y:1,roomX:34,roomY:56,roomGoalX:60,roomGoalY:76,color:'#d7b66c',goal:.7,mood:'Membaca',element:'Cahaya',friend:18}
  ],
  quest:{title:'Kenali kehidupan akademi',done:0,total:3,reward:35},socialTick:0,bonds:{},romances:{},giftHistory:{},talkHistory:{},playerPartner:null,jealousy:{},eventHistory:{},socialEvents:[],socialEventTick:0
};
try{const saved=JSON.parse(localStorage.getItem('arcanum-save-v1')||'null');if(saved){Object.assign(state,saved);state.student={...state.student,...saved.student};state.appearance={...state.appearance,...saved.appearance};state.npcs=saved.npcs||state.npcs;state.romances=saved.romances||state.romances||{};state.bonds=saved.bonds||state.bonds||{}}}catch(e){}
state.championship=state.championship||{points:{Api:0,Air:0,Angin:0,Tanah:0,Cahaya:0,Bayangan:0},wins:{},history:[]};
state.academyOps={lastReviewDay:0,weeklyReports:[],meetings:[],...((state.academyOps)||{})};
state.dungeonProgress=state.dungeonProgress||{floor:1,cleared:0,loot:[]};
state.dungeonOutbreak={season:Math.floor((state.day-1)/28),count:0,active:null,history:[],...(state.dungeonOutbreak||{})};
state.academyDefense={tower:1,barrier:1,cannon:0,barracks:0,contribution:0,...(state.academyDefense||{})};
state.academyExpansion={built:[],workers:[],project:null,lastBenefitDay:0,...(state.academyExpansion||{})};
state.academyFinance={treasury:180,tuition:8,lastDay:0,lastLedger:null,totalIncome:0,totalExpense:0,arrears:0,history:[],... (state.academyFinance||{})};
state.academyAdmissions={open:true,capacity:12,applicants:[],nextId:1,enrolledTotal:state.npcs.filter(n=>!n.graduated&&!n.constructionWorker).length,lastIntakeDay:0,scholarships:0,history:[],... (state.academyAdmissions||{})};
state.academyLife={lastWeeklyDay:0,clubs:[{id:'duel',name:'Klub Duel & Taktik',icon:'⚔',desc:'Strategi duel, refleks, dan latihan elemen.'},{id:'alchemy',name:'Klub Alkimia',icon:'⚗',desc:'Ramuan, eksperimen, dan penelitian bahan.'},{id:'explore',name:'Klub Penjelajah',icon:'🧭',desc:'Ekspedisi, peta dungeon, dan kerja tim.'},{id:'arts',name:'Klub Seni Sihir',icon:'✧',desc:'Kreativitas, pertunjukan, dan ilusi.'}],conflict:null,events:[],lastInviteDay:0,pendingInvite:null,... (state.academyLife||{})};state.academyLife.lastInviteDay=state.academyLife.lastInviteDay||0;
state.academyLife.clubCompetition={lastWeek:0,scores:{},history:[],participatedWeek:0,...(state.academyLife.clubCompetition||{})};
state.academyLife.clubFestival={season:-1,active:false,joinedSeason:-1,results:[],history:[],trophies:{},...(state.academyLife.clubFestival||{})};
state.academyLife.clubRivalry={lastWeek:0,season:Math.floor((state.day-1)/28),incident:null,points:{duel:0,alchemy:0,explore:0,arts:0},seasonHistory:[],resolved:0,...(state.academyLife.clubRivalry||{})};
state.coupleLife={lastDateDay:0,relationshipSince:state.playerPartner?state.day:0,lastMilestone:0,history:[],...(state.coupleLife||{})};
state.npcCouples=Array.isArray(state.npcCouples)?state.npcCouples:[];
state.academyFamily={lastFamilyDay:0,lastVisitDay:0,mailbox:[],visits:[],... (state.academyFamily||{})};
state.academyCalendar={lastNpcDay:0,joined:[],history:[],... (state.academyCalendar||{})};
state.townLife={lastDay:0,visited:{},history:[],reputation:0,upgrades:{cafe:0,market:0,library:0,park:0},... (state.townLife||{})};state.townLife.visited=state.townLife.visited||{};state.townLife.upgrades={cafe:0,market:0,library:0,park:0,...(state.townLife.upgrades||{})};
state.dungeonJournal=state.dungeonJournal||{monsters:[],artifacts:[],floors:[]};
state.forgeGuild={name:'Serikat Palu Arkanum',founded:false,level:1,reputation:0,treasury:0,members:[],contracts:[],history:[],rivals:[{name:'Ordo Tempa Bara',score:0},{name:'Koven Kristal',score:0},{name:'Serikat Rune Senja',score:0}],...(state.forgeGuild||{})};
state.smithing={level:1,xp:0,workDays:0,crafted:[],mastery:0,masterpieces:0,failedAttempts:0,...((state.smithing)||{})};state.playerShop={name:'Toko Arcanum',opened:false,reputation:0,level:1,floors:1,decor:'Kayu Klasik',staff:[],sales:[],orders:[],...((state.playerShop)||{})};state.npcMarket={listings:[],history:[],nextId:1,...(state.npcMarket||{})};state.gearBag=state.gearBag||[];state.equipment={weapon:null,armor:null,robe:null,accessory:null,...(state.equipment||{})};
state.materials={runeDust:0,monsterCore:0,crystalShard:0,ancientEssence:0,stoneHeart:0,shadowFang:0,boneFragment:0,crystalWeb:0,mistCore:0,...(state.materials||{})};
state.potions={health:0,mana:0,power:0,focus:0,ward:0,resonance:0,phoenix:0,...(state.potions||{})};
state.alchemyFx=state.alchemyFx||null;
state.potionQuality=state.potionQuality||{};
const potionTiers=[{name:'Common',chance:50,mult:1},{name:'Uncommon',chance:25,mult:1.1},{name:'Rare',chance:14,mult:1.25},{name:'Epic',chance:7,mult:1.5},{name:'Legendary',chance:3,mult:1.8},{name:'Mythical',chance:1,mult:2.2}];
function rollPotionTier(){let n=Math.random()*100;for(const t of potionTiers){n-=t.chance;if(n<0)return t.name;}return 'Common';}
function potionTierMult(tier){return (potionTiers.find(t=>t.name===tier)||potionTiers[0]).mult;}
function addPotion(id,tier='Common'){state.potionQuality[id]=state.potionQuality[id]||{};state.potionQuality[id][tier]=(state.potionQuality[id][tier]||0)+1;state.potions[id]=(state.potions[id]||0)+1;}
function takePotion(id){const stock=state.potionQuality[id]||{};for(let i=potionTiers.length-1;i>=0;i--){const tier=potionTiers[i].name;if(stock[tier]>0){stock[tier]--;state.potions[id]=Math.max(0,(state.potions[id]||0)-1);return tier;}}if((state.potions[id]||0)>0){state.potions[id]--;return 'Common';}return null;}
function potionTierLabel(id){const stock=state.potionQuality[id]||{};return potionTiers.filter(t=>(stock[t.name]||0)>0).map(t=>t.name+' ×'+stock[t.name]).join(' · ')||'Common';}
state.alchemyBuffs={power:0,accuracy:0,defense:0,duels:0,dungeonTurns:0,phoenix:0,...(state.alchemyBuffs||{})};
const materialNames={runeDust:'Debu Rune',monsterCore:'Inti Monster',crystalShard:'Pecahan Kristal',ancientEssence:'Esensi Purba',stoneHeart:'Jantung Batu',shadowFang:'Taring Bayangan',boneFragment:'Fragmen Tulang',crystalWeb:'Jaring Kristal',mistCore:'Inti Kabut'};
function alchemyStatusMarkup(){const b=state.alchemyBuffs||{},items=[];if(b.power)items.push('<span>⚔ Daya +'+b.power+'</span>');if(b.accuracy)items.push('<span>◎ Fokus +'+b.accuracy+'</span>');if(b.defense)items.push('<span>⬡ Pelindung +'+b.defense+'</span>');if(b.phoenix)items.push('<span>♨ Phoenix: perlindungan tumbang siap</span>');if(!items.length)return '<div class="active-alchemy is-empty">Belum ada aura ramuan aktif. Racik atau gunakan eliksir untuk memperoleh efek.</div>';return '<div class="active-alchemy aura-charged"><b>✧ AURA ALKIMIA AKTIF</b><div class="alchemy-effect-list">'+items.join('')+'</div><small>'+Math.max(0,b.dungeonTurns||0)+' giliran dungeon tersisa · '+(b.duels?'tersedia untuk duel berikutnya':'jatah efek duel telah digunakan')+'</small></div>'; }
const craftRecipes=[
 {id:'craft_wand',name:'Tongkat Rune',slot:'weapon',icon:'⚚',desc:'Tongkat berukir rune untuk memperkuat serangan.',bonus:{power:6,control:2},cost:{runeDust:4,monsterCore:1}},
 {id:'craft_armor',name:'Zirah Rune',slot:'armor',icon:'⬡',desc:'Armor ringan yang menahan serangan monster dungeon.',bonus:{defense:8,health:14},cost:{stoneHeart:2,runeDust:3}},
 {id:'craft_robe',name:'Jubah Kristal',slot:'robe',icon:'♜',desc:'Jubah dengan lapisan kristal pelindung.',bonus:{defense:7,health:12},cost:{runeDust:3,crystalShard:3}},
 {id:'craft_ring',name:'Cincin Arkanum',slot:'accessory',icon:'◇',desc:'Cincin yang meningkatkan fokus sihir.',bonus:{accuracy:5,knowledge:3},cost:{monsterCore:2,crystalShard:2}},
 {id:'craft_relic',name:'Relik Esensi',slot:'accessory',icon:'✥',desc:'Relik langka yang menyimpan energi dungeon.',bonus:{power:4,defense:4,mana:18},cost:{monsterCore:2,crystalShard:3,ancientEssence:1}},
 {id:'craft_stoneguard',name:'Perisai Jantung Batu',slot:'accessory',icon:'⬡',desc:'Aksesori kokoh yang ditempa dari inti Golem Rune.',bonus:{defense:8,health:16},cost:{stoneHeart:3,runeDust:2}},
 {id:'craft_shadowstep',name:'Jubah Langkah Bayangan',slot:'robe',icon:'♟',desc:'Jubah ringan yang menyerap sisa energi Serigala Bayangan.',bonus:{control:6,accuracy:5},cost:{shadowFang:3,monsterCore:2}},
 {id:'craft_boneblade',name:'Pedang Tulang Raja',slot:'weapon',icon:'⚔',desc:'Pedang tajam dari fragmen Ksatria Tulang.',bonus:{power:9,defense:2},cost:{boneFragment:3,crystalShard:2}},
 {id:'craft_crystalweave',name:'Jubah Anyaman Kristal',slot:'robe',icon:'✥',desc:'Jubah dengan lapisan jaring kristal yang memperkuat pertahanan sihir.',bonus:{defense:6,mana:20,knowledge:3},cost:{crystalWeb:3,crystalShard:2}},
 {id:'craft_mistfocus',name:'Cincin Inti Kabut',slot:'accessory',icon:'◉',desc:'Cincin yang menstabilkan mana dari Wraith Kabut.',bonus:{mana:24,accuracy:4,knowledge:4},cost:{mistCore:3,ancientEssence:1}}]
function grantMaterial(key,amount){state.materials[key]=(state.materials[key]||0)+amount;}
function hasMaterials(cost){return Object.entries(cost).every(([k,v])=>(state.materials[k]||0)>=v);}
function spendMaterials(cost){Object.entries(cost).forEach(([k,v])=>state.materials[k]-=v);}

const secretAlchemyRecipes=[
 {id:'secret_solar',name:'Resonansi Surya',potion:'resonance',tier:'Epic',icon:'☼',desc:'Kombinasi debu rune dan kristal membangkitkan resonansi yang lebih murni.',cost:{runeDust:2,crystalShard:2,ancientEssence:1}},
 {id:'secret_phoenix',name:'Api Kelahiran Kembali',potion:'phoenix',tier:'Legendary',icon:'♨',desc:'Inti monster dan esensi purba membentuk katalis Phoenix.',cost:{monsterCore:3,crystalShard:2,ancientEssence:2}},
 {id:'secret_mind',name:'Kejernihan Arkanum',potion:'focus',tier:'Rare',icon:'✧',desc:'Debu rune yang diseimbangkan dengan inti monster mempertajam fokus.',cost:{runeDust:3,monsterCore:1,crystalShard:1}}
];
state.discoveredAlchemy=state.discoveredAlchemy||{};
function experimentAlchemy(id){const r=secretAlchemyRecipes.find(x=>x.id===id);if(!r)return;if(!hasMaterials(r.cost))return addNotice('Material belum cukup untuk eksperimen '+r.name+'.');spendMaterials(r.cost);const first=!state.discoveredAlchemy[id];state.discoveredAlchemy[id]=true;addPotion(r.potion,r.tier);addNotice(first?'RESEP RAHASIA DITEMUKAN: '+r.name+'! Kamu memperoleh '+r.tier+' '+(potionRecipes.find(p=>p.id===r.potion)?.name||'ramuan')+'.':r.name+' berhasil diracik kembali.');saveGame();render();}
function secretAlchemyMarkup(){return '<div class="secret-lab"><div class="craft-subtitle">Eksperimen kombinasi rahasia</div><p class="alchemy-note">Campurkan material langka untuk menemukan formula tersembunyi. Resep yang ditemukan dapat diracik kembali.</p>'+secretAlchemyRecipes.map(r=>{const found=!!state.discoveredAlchemy[r.id],ready=hasMaterials(r.cost);return '<div class="craft-recipe secret-recipe"><div class="craft-icon">'+(found?r.icon:'?')+'</div><div class="craft-copy"><b>'+(found?r.name:'Formula misterius')+'</b><small>'+(found?r.desc:'Komposisi belum diketahui. Uji kombinasi material untuk mengungkap rahasianya.')+'</small><small class="recipe-cost">'+Object.entries(r.cost).map(([k,v])=>materialNames[k]+' ×'+v).join(' · ')+'</small><small class="recipe-cost">'+(found?'Ditemukan · Hasil '+r.tier:'Belum ditemukan')+'</small></div><button data-alchemy-experiment="'+r.id+'" '+(!ready?'disabled':'')+'>'+(found?'Racik':'Eksperimen')+'</button></div>';}).join('')+'</div>';}
const potionRecipes=[
 {id:'health',name:'Ramuan Vitalitas',icon:'♥',desc:'Memulihkan hingga 40 HP saat eksplorasi dungeon.',cost:{runeDust:1,monsterCore:1}},
 {id:'mana',name:'Eliksir Mana',icon:'✧',desc:'Memulihkan 35 mana untuk mantra.',cost:{runeDust:1,crystalShard:1}},
 {id:'power',name:'Ramuan Daya',icon:'⚔',desc:'Kekuatan serangan +8 selama 3 giliran dungeon atau duel berikutnya.',cost:{monsterCore:1,crystalShard:1}},
 {id:'focus',name:'Eliksir Fokus',icon:'◎',desc:'Akurasi sihir +8 selama 3 giliran dungeon atau duel berikutnya.',cost:{runeDust:2,crystalShard:1}},
 {id:'ward',name:'Tonik Pelindung',icon:'⬡',desc:'Pertahanan +10 selama 3 giliran dungeon atau duel berikutnya.',cost:{monsterCore:1,ancientEssence:1}},
 {id:'resonance',name:'Ramuan Resonansi',icon:'✺',desc:'Kekuatan +5 dan akurasi +5 selama 3 giliran dungeon atau duel berikutnya.',cost:{monsterCore:2,crystalShard:2,ancientEssence:1}},
 {id:'phoenix',name:'Eliksir Phoenix',icon:'♨',desc:'Mencegah satu kali tumbang di dungeon dan memulihkan 35 HP secara otomatis.',cost:{monsterCore:2,crystalShard:3,ancientEssence:2}}
];
const gearCatalog=[
 {id:'wand_ember',name:'Tongkat Bara',slot:'weapon',icon:'⚚',cost:90,bonus:{power:4,accuracy:2},desc:'Tongkat kayu bara yang memperkuat mantra.'},
 {id:'wand_tide',name:'Tongkat Arus',slot:'weapon',icon:'♆',cost:105,bonus:{control:4,mana:8},desc:'Tongkat yang menstabilkan aliran mana.'},
 {id:'robe_guard',name:'Jubah Penjaga',slot:'robe',icon:'♜',cost:100,bonus:{defense:5,health:8},desc:'Jubah tebal dengan rune pelindung.'},
 {id:'robe_scholar',name:'Jubah Cendekia',slot:'robe',icon:'✧',cost:95,bonus:{knowledge:4,mana:5},desc:'Jubah ringan untuk pembelajar sihir.'},
 {id:'ring_focus',name:'Cincin Fokus',slot:'accessory',icon:'◇',cost:75,bonus:{accuracy:3,control:2},desc:'Cincin kristal untuk fokus dan ketepatan.'},
 {id:'amulet_vital',name:'Jimat Vitalitas',slot:'accessory',icon:'♡',cost:85,bonus:{health:15,defense:2},desc:'Jimat yang memperkuat daya tahan.'}
];
const dungeonArtifacts=[
 {id:'artifact_phoenix_heart',name:'Jantung Phoenix',slot:'accessory',icon:'♨',rarity:'Legendary',bonus:{health:22,defense:4},special:'lifesteal',specialLabel:'Menyerap 8% kerusakan sebagai HP',desc:'Relik hangat yang memulihkan pemiliknya saat menyerang.'},
 {id:'artifact_moonfall',name:'Tongkat Rembulan Jatuh',slot:'weapon',icon:'☾',rarity:'Legendary',bonus:{power:8,control:4},special:'manaReturn',specialLabel:'Peluang 25% mengembalikan 5 mana saat merapal',desc:'Tongkat yang menyimpan gema mantra kuno.'},
 {id:'artifact_aegis',name:'Aegis Arkanum',slot:'robe',icon:'⬡',rarity:'Mythical',bonus:{defense:9,health:18},special:'ward',specialLabel:'Mengurangi 12% kerusakan serangan dungeon',desc:'Jubah pelindung dari inti sihir akademi.'},
 {id:'artifact_compass',name:'Kompas Takdir',slot:'accessory',icon:'✧',rarity:'Mythical',bonus:{accuracy:6,knowledge:6},special:'treasure',specialLabel:'Peluang 20% mendapat 1 kristal bonus dari monster',desc:'Kompas yang menunjuk ke harta tersembunyi.'}
];
const dungeonMonsterCatalog=[
{id:'golem',name:'Golem Rune',element:'Tanah',habitat:'Lorong batu',lore:'Penjaga rune yang menyerap energi dari dinding dungeon.'},
{id:'wolf',name:'Serigala Bayangan',element:'Bayangan',habitat:'Koridor gelap',lore:'Pemburu senyap yang meninggalkan luka bayangan.'},
{id:'knight',name:'Ksatria Tulang',element:'Tanah',habitat:'Makam kuno',lore:'Ksatria tanpa jiwa yang menjaga peninggalan lama.'},
{id:'spider',name:'Laba-laba Kristal',element:'Cahaya',habitat:'Ruang kristal',lore:'Pemintal jaring kristal yang menguras tenaga.'},
{id:'wraith',name:'Wraith Kabut',element:'Bayangan',habitat:'Lorong berkabut',lore:'Roh kabut yang mengacaukan aliran mana.'}
];

const masterySkills={Api:[['passive','Jantung Bara','Pasif','Mantra Api lebih kuat',1],['active','Tombak Bara','Aktif','Tombak api membakar lawan',2],['ultimate','Phoenix Nova','Pamungkas','Ledakan Phoenix memulihkan diri',4]],Air:[['passive','Aliran Tenang','Pasif','Menghemat biaya mana',1],['active','Arus Pemulih','Aktif','Membentuk perisai air',2],['ultimate','Tsunami Arkanum','Pamungkas','Gelombang besar menyapu musuh',4]],Angin:[['passive','Langkah Ringan','Pasif','Meningkatkan akurasi sihir',1],['active','Tebasan Badai','Aktif','Serangan angin melemahkan lawan',2],['ultimate','Mata Topan','Pamungkas','Pusaran topan sangat kuat',4]],Tanah:[['passive','Kulit Granit','Pasif','Memperkuat pertahanan',1],['active','Benteng Batu','Aktif','Membangun perisai batu',2],['ultimate','Gempa Purba','Pamungkas','Gempa meretakkan pertahanan',4]],Cahaya:[['passive','Cahaya Penuntun','Pasif','Memperkuat pemulihan HP',1],['active','Sinar Restorasi','Aktif','Menyerang dan memulihkan diri',2],['ultimate','Vonis Surya','Pamungkas','Pilar surya menghukum musuh',4]],Bayangan:[['passive','Selubung Senyap','Pasif','Mengurangi kerusakan masuk',1],['active','Belenggu Void','Aktif','Rantai gelap mengikat lawan',2],['ultimate','Gerhana Abadi','Pamungkas','Gerhana menyerap energi musuh',4]]};
state.student.mastery={Api:0,Air:0,Angin:0,Tanah:0,Cahaya:0,Bayangan:0,...(state.student.mastery||{})};state.student.skills=state.student.skills||{};state.student.skillPoints=state.student.skillPoints||0;state.masteryFocus=state.masteryFocus||state.student.element||'Api';
function masteryLevel(e){return Math.min(5,Math.floor(Math.sqrt((state.student.mastery[e]||0)/30))+1);}
function gainMastery(e,n){const before=masteryLevel(e);state.student.mastery[e]=(state.student.mastery[e]||0)+n;const after=masteryLevel(e);if(after>before){state.student.skillPoints+=after-before;addNotice('Penguasaan '+e+' naik ke level '+after+'! Poin skill +'+(after-before)+'.');}}
function skillRank(e,id){return state.student.skills[e+'_'+id]||0;}
function unlockMasterySkill(e,id){const skill=masterySkills[e].find(x=>x[0]===id),rank=skillRank(e,id),cost=rank+1;if(masteryLevel(e)<skill[4]+rank-1)return addNotice('Level penguasaan belum cukup.');if(rank>=3)return addNotice('Skill sudah maksimum.');if(state.student.skillPoints<cost)return addNotice('Poin skill tidak cukup.');state.student.skillPoints-=cost;state.student.skills[e+'_'+id]=rank+1;addNotice(skill[1]+' ditingkatkan ke tingkat '+(rank+1)+'.');saveGame();render();}
function masteryTreeMarkup(){const e=state.masteryFocus,xp=state.student.mastery[e]||0,lvl=masteryLevel(e),next=lvl>=5?null:30*lvl*lvl;let h='<section class="mastery-panel"><h3>Pohon Penguasaan Elemen</h3><p>Poin skill: '+state.student.skillPoints+'</p><div class="mastery-elements">';h+=elementOrder.map(x=>'<button data-mastery-focus="'+x+'" class="'+(x===e?'active':'')+'">'+x+'</button>').join('');h+='<p>'+e+' · Level '+lvl+' · '+xp+' XP'+(next?' / '+next+' XP':' · Maksimum')+'</p><div class="skill-tree">';h+=masterySkills[e].map(x=>{const r=skillRank(e,x[0]),ok=lvl>=x[4]+r-1&&r<3&&state.student.skillPoints>=r+1;return '<article class="skill-node"><b>'+x[1]+'</b><small>'+x[2]+' · '+x[3]+' · '+(r?'Tingkat '+r+'/3':'Terkunci')+'</small><button data-skill-unlock="'+x[0]+'" data-skill-element="'+e+'" '+(ok?'':'disabled')+'>'+(r?'Tingkatkan':'Buka')+' ('+(r+1)+' poin)</button></article>';}).join('');return h+'</div><small>Latihan memberi 12 XP. Setiap level baru memberi 1 poin skill.</small></section>';}

const elementOrder=['Api','Air','Angin','Tanah','Cahaya','Bayangan'];
const elementVisual={Api:'fire',Air:'water',Angin:'wind',Tanah:'earth',Cahaya:'light',Bayangan:'dark'};
const comboCatalog={'Api|Air':{id:'steam',name:'Ledakan Uap',icon:'♨'},'Api|Angin':{id:'emberstorm',name:'Badai Bara',icon:'🔥'},'Api|Tanah':{id:'magma',name:'Magma',icon:'🌋'},'Api|Cahaya':{id:'solar',name:'Semburat Surya',icon:'☼'},'Api|Bayangan':{id:'blackflame',name:'Api Hitam',icon:'♟'},'Air|Angin':{id:'icecyclone',name:'Siklon Es',icon:'❄'},'Air|Tanah':{id:'mudcrystal',name:'Kristal Lumpur',icon:'◆'},'Air|Cahaya':{id:'prismdew',name:'Embun Prisma',icon:'✧'},'Air|Bayangan':{id:'darkmist',name:'Kabut Senyap',icon:'☾'},'Angin|Tanah':{id:'sandstorm',name:'Badai Pasir',icon:'〰'},'Angin|Cahaya':{id:'aurora',name:'Aurora',icon:'🌈'},'Angin|Bayangan':{id:'voidvortex',name:'Pusaran Void',icon:'◉'},'Tanah|Cahaya':{id:'sunstone',name:'Prisma Bumi',icon:'💠'},'Tanah|Bayangan':{id:'voidrift',name:'Retakan Void',icon:'◈'},'Cahaya|Bayangan':{id:'eclipse',name:'Gerhana',icon:'☯'}};
function getElementCombo(primary,secondary){const pair=[primary,secondary].sort((a,b)=>elementOrder.indexOf(a)-elementOrder.indexOf(b));return comboCatalog[pair.join('|')];}

const monsterAffinityTable={
 stone:{weak:['Air','Angin'],resist:['Tanah'],weakNote:'Air & Angin',resistNote:'Tanah'},
 shadow:{weak:['Cahaya','Api'],resist:['Bayangan'],weakNote:'Cahaya & Api',resistNote:'Bayangan'},
 bone:{weak:['Api','Air'],resist:['Tanah','Bayangan'],weakNote:'Api & Air',resistNote:'Tanah & Bayangan'},
 crystal:{weak:['Tanah','Angin'],resist:['Air','Cahaya'],weakNote:'Tanah & Angin',resistNote:'Air & Cahaya'},
 mist:{weak:['Api','Angin'],resist:['Air','Bayangan'],weakNote:'Api & Angin',resistNote:'Air & Bayangan'}
};
function getMonsterAffinity(pattern){return monsterAffinityTable[pattern]||{weak:[],resist:[],weakNote:'—',resistNote:'—'};}
function getElementDamageMatch(pattern,elements){const affinity=getMonsterAffinity(pattern);const results=elements.map(element=>({element,state:affinity.weak.includes(element)?'weak':affinity.resist.includes(element)?'resist':'normal',multiplier:affinity.weak.includes(element)?1.35:affinity.resist.includes(element)?.72:1}));return {factor:results.reduce((sum,item)=>sum+item.multiplier,0)/Math.max(1,results.length),results};}

function journalDiscoverMonster(name,variant='normal',floor=state.dungeonProgress.floor){const j=state.dungeonJournal;j.monsters=j.monsters||[];const id=name+'|'+variant;if(!j.monsters.some(x=>x.id===id))j.monsters.push({id,name,variant,floor,day:state.day});j.floors=j.floors||[];if(!j.floors.includes(floor))j.floors.push(floor);}
function journalDiscoverArtifact(item,floor=state.dungeonProgress.floor){const j=state.dungeonJournal;j.artifacts=j.artifacts||[];if(!j.artifacts.some(x=>x.name===item.name))j.artifacts.push({name:item.name,rarity:item.rarity||'Rare',floor,day:state.day,desc:item.desc||'Artefak dungeon yang berhasil ditemukan.'});}

function rollDungeonTreasure(secret=false){
 const roll=Math.random()*100,weights=secret?[15,25,25,20,12,3]:[52,27,14,5,1.5,.5],tiers=['Common','Uncommon','Rare','Epic','Legendary','Mythical'];let tier='Common',sum=0;
 for(let i=0;i<weights.length;i++){sum+=weights[i];if(roll<sum){tier=tiers[i];break;}}
 let reward='';
 if(tier==='Common'){const coins=secret?65:35+Math.floor(Math.random()*21);state.coins+=coins;reward=coins+' koin kuno';}
 if(tier==='Uncommon'){const key=['runeDust','monsterCore','crystalShard'][Math.floor(Math.random()*3)];state.materials[key]=(state.materials[key]||0)+2;state.coins+=25;reward='2 '+materialNames[key]+' + 25 koin';}
 if(tier==='Rare'){const gems=secret?3:2;state.gems+=gems;state.materials.crystalShard=(state.materials.crystalShard||0)+2;reward=gems+' kristal sihir + 2 Pecahan Kristal';}
 if(tier==='Epic'){addPotion(Math.random()<.5?'resonance':'phoenix','Epic');state.gems+=2;state.materials.ancientEssence=(state.materials.ancientEssence||0)+1;reward='Ramuan Epic + 2 kristal + Esensi Purba';}
 if(tier==='Legendary'||tier==='Mythical'){const pool=dungeonArtifacts.filter(a=>tier==='Mythical'?a.rarity==='Mythical':a.rarity==='Legendary');const item=pool[Math.floor(Math.random()*pool.length)]||dungeonArtifacts[0];const found={...item,id:item.id+'_chest_'+Date.now()};addGear(found);journalDiscoverArtifact(found,state.dungeonProgress.floor);reward=item.name+' · '+item.rarity;}
 return {tier,reward};
}
function claimDungeonChest(secret=false){
 const d=state.dungeonProgress,m=d.map||(d.map={});
 if(secret){if(!m.secretFound||m.secretClaimed)return addNotice('Ruang rahasia belum terbuka atau petinya sudah diklaim.');m.secretClaimed=true;}
 else{if(m.chest)return addNotice('Peti lantai ini sudah dibuka.');m.chest=true;}
 const drop=rollDungeonTreasure(secret);
 if(secret){state.dungeonJournal.secrets=state.dungeonJournal.secrets||[];if(!state.dungeonJournal.secrets.includes(d.floor))state.dungeonJournal.secrets.push(d.floor);}
 m[secret?'secretReward':'chestReward']={tier:drop.tier,reward:drop.reward};
 d.loot=d.loot||[];d.loot.push((secret?'Ruang rahasia · ':'Peti · ')+drop.tier+': '+drop.reward);
 d.log=(secret?'Peti rahasia terbuka! ':'Peti harta terbuka! ')+'Kelangkaan '+drop.tier+'. Kamu memperoleh '+drop.reward+'.';
 saveGame();return addNotice(d.log);
}

function codexView(){
const j=state.dungeonJournal,monsters=j.monsters||[],artifacts=j.artifacts||[],catalogArtifacts=artifacts.filter(x=>dungeonArtifacts.some(a=>a.name===x.name)),foundGear=state.gearBag||[],secrets=j.secrets||[];
const monsterCards=dungeonMonsterCatalog.map(m=>{const records=monsters.filter(x=>x.name===m.name);return '<article class="codex-card '+(records.length?'discovered':'undiscovered')+'"><div class="codex-symbol">'+(records.length?'✦':'?')+'</div><div class="codex-copy"><b>'+(records.length?m.name:'Monster belum dikenal')+'</b><small>'+(records.length?m.element+' · '+m.habitat:'Temukan monster ini di dungeon untuk membuka catatannya.')+'</small><p>'+(records.length?m.lore:'Catatan masih disegel.')+'</p><small class="codex-record">'+(records.length?'Ditemukan '+records.length+' varian · pertama lantai '+Math.min(...records.map(x=>x.floor)):'Belum ditemukan')+'</small></div></article>';}).join('');
const artifactCards=dungeonArtifacts.map(a=>{const owned=foundGear.filter(x=>x.name===a.name||x.id===a.id||x.id.startsWith(a.id+'_'));const recorded=artifacts.find(x=>x.name===a.name);return '<article class="codex-card artifact-card '+(owned.length||recorded?'discovered':'undiscovered')+'"><div class="codex-symbol">'+(owned.length||recorded?a.icon:'?')+'</div><div class="codex-copy"><b>'+(owned.length||recorded?a.name:'Artefak tersegel')+'</b><small>'+(owned.length||recorded?a.rarity+' · '+a.slot:'Belum tercatat')+'</small><p>'+(owned.length||recorded?a.desc:'Kalahkan musuh kuat untuk menemukan artefak ini.')+'</p><small class="codex-record">'+(owned.length?'Dimiliki '+owned.length+' · '+(a.specialLabel||'Bonus atribut'):recorded?'Pernah ditemukan · lantai '+recorded.floor:'Belum ditemukan')+'</small></div></article>';}).join('');
const bossRelics=['Mahkota Rune Purba','Jubah Raja Bayangan','Pedang Kaisar Tulang','Prisma Kristal Abadi'];
const bossCards=bossRelics.map(name=>{const owned=foundGear.some(x=>x.name===name);return '<div class="codex-mini '+(owned?'found':'')+'"><b>'+(owned?name:'Relik Boss Tersegel')+'</b><small>'+(owned?'Berhasil dikoleksi':'Kalahkan boss lantai 5, 10, 15, atau 20')+'</small></div>';}).join('');
return '<section class="codex-page"><div class="codex-hero"><small>ARSIP PENJELAJAH AKADEMI</small><h2>Ensiklopedia Dungeon</h2><p>Catatan monster, artefak, dan perjalanan yang berhasil kamu temukan.</p><div class="codex-stats"><div><b>'+monsters.length+'</b><small>Varian monster</small></div><div><b>'+catalogArtifacts.length+'</b><small>Artefak tercatat</small></div><div><b>'+((j.floors||[]).length)+'</b><small>Lantai dijelajahi</small></div></div></div><div class="codex-section"><div class="panel-title"><small>BESTIARIUM</small><b>Monster dungeon · '+monsters.length+'/5 spesies dasar</b></div><div class="codex-grid">'+monsterCards+'</div></div><div class="codex-section"><div class="panel-title"><small>KOLEKSI RELIK</small><b>Artefak Legendary & Mythical · '+catalogArtifacts.length+'/'+dungeonArtifacts.length+'</b></div><div class="codex-grid">'+artifactCards+'</div></div><div class="codex-section"><div class="panel-title"><small>RELIK PENJAGA</small><b>Koleksi boss dungeon</b></div><div class="codex-mini-grid">'+bossCards+'</div></div><div class="codex-section"><div class="panel-title"><small>RUANG TERSEMBUNYI</small><b>Relung Arkanum ditemukan · '+secrets.length+'</b></div><p class="codex-floor-list">'+(secrets.length?secrets.slice().sort((a,b)=>a-b).map(f=>'<span>Lantai '+f+'</span>').join(''):'Belum menemukan ruang rahasia.')+'</p></div><div class="codex-section"><div class="panel-title"><small>RIWAYAT EKSPEDISI</small><b>Lantai yang pernah dijelajahi</b></div><p class="codex-floor-list">'+((j.floors||[]).length?(j.floors||[]).slice().sort((a,b)=>a-b).map(f=>'<span>Lantai '+f+'</span>').join(''):'Belum ada catatan ekspedisi.')+'</p></div></section>';
}
function relicPassives(){const equipped=Object.values(state.equipment).map(id=>state.gearBag.find(x=>x.id===id)||gearCatalog.find(x=>x.id===id)).filter(Boolean);return {lifesteal:equipped.some(x=>x.special==='lifesteal'),manaReturn:equipped.some(x=>x.special==='manaReturn'),ward:equipped.some(x=>x.special==='ward'),treasure:equipped.some(x=>x.special==='treasure')};}
function avatarBodyMarkup(){const colors={Api:'#b65a3f',Air:'#4d91a5',Angin:'#8da77a',Tanah:'#96764f',Cahaya:'#c4a65e',Bayangan:'#75628e'};const uniforms={'Jubah klasik':'classic','Seragam akademi':'academy','Jubah bangsawan':'noble','Seragam olahraga':'sport'};const u=uniforms[state.appearance.uniform]||'classic';return '<span class="avatar-body uniform-'+u+(state.equipment.armor?' has-armor':'')+(state.equipment.robe?' has-robe':'')+'" style="--element-color:'+(colors[state.student.element]||'#8b765b')+'"><i class="avatar-cape"></i><i class="avatar-torso"></i><i class="avatar-legs"></i></span>';}
function equippedVisualMarkup(){return Object.entries(state.equipment).map(([slot,id])=>{if(!id)return '';const item=state.gearBag.find(x=>x.id===id)||gearCatalog.find(x=>x.id===id);return item?'<span class="avatar-gear gear-'+slot+'" title="'+item.name+'">'+item.icon+'</span>':'';}).join('');}
function equippedVisualLabel(){return Object.entries(state.equipment).map(([slot,id])=>{const item=state.gearBag.find(x=>x.id===id)||gearCatalog.find(x=>x.id===id);return item?item.name:null;}).filter(Boolean).join(' · ')||'Belum memakai perlengkapan';}
function gearStats(){const total={power:0,knowledge:0,control:0,accuracy:0,defense:0,mana:0,health:0};Object.values(state.equipment).forEach(id=>{const item=gearCatalog.find(x=>x.id===id)||state.gearBag.find(x=>x.id===id);if(item)Object.entries(item.bonus||{}).forEach(([k,v])=>total[k]=(total[k]||0)+v)});return total;}
function addGear(item){if(!state.gearBag.some(x=>x.id===item.id)&&!Object.values(state.equipment).includes(item.id))state.gearBag.push({...item});}
const gearRarities=[{name:'Common',chance:48,mult:1},{name:'Uncommon',chance:26,mult:1.18},{name:'Rare',chance:15,mult:1.42},{name:'Epic',chance:7,mult:1.8},{name:'Legendary',chance:3,mult:2.35},{name:'Mythical',chance:1,mult:3.1}];
function rollGearRarity(minIndex=0){let roll=Math.random()*100;for(let i=0;i<gearRarities.length;i++){roll-=gearRarities[i].chance;if(roll<0)return gearRarities[Math.max(i,minIndex)];}return gearRarities[Math.max(0,minIndex)];}
const smithRecipes=[
 {id:'rune_staff',name:'Tongkat Rune Perintis',slot:'weapon',icon:'⚚',cost:{runeDust:3,crystalShard:1},base:{power:5,accuracy:2},baseValue:65,desc:'Tongkat dasar untuk perapal mantra.'},
 {id:'warden_armor',name:'Zirah Penjaga Bengkel',slot:'armor',icon:'⬡',cost:{runeDust:4,monsterCore:1,stoneHeart:1},base:{defense:7,health:8},baseValue:90,desc:'Zirah sederhana dengan inti monster.'},
 {id:'scholar_robe',name:'Jubah Penempa Cendekia',slot:'robe',icon:'♜',cost:{runeDust:3,crystalShard:2},base:{knowledge:4,defense:3,mana:6},baseValue:85,desc:'Jubah yang menjaga aliran mana.'},
 {id:'focus_ring',name:'Cincin Fokus Kristal',slot:'accessory',icon:'◇',cost:{crystalShard:3,mistCore:1},base:{accuracy:4,control:3},baseValue:80,desc:'Cincin kristal untuk ketepatan sihir.'},
 {id:'shadow_blade',name:'Belati Taring Bayangan',slot:'weapon',icon:'†',cost:{shadowFang:2,monsterCore:2,runeDust:4},base:{power:8,control:4},baseValue:145,desc:'Senjata hasil olahan material dungeon.'},
 {id:'crystal_aegis',name:'Aegis Kristal',slot:'armor',icon:'◈',cost:{crystalShard:4,ancientEssence:1,monsterCore:2},base:{defense:10,health:15},baseValue:190,desc:'Pelindung yang diperkuat esensi kuno.'},
 {id:'masterwork_scepter',name:'Tongkat Agung Arcanum',slot:'weapon',icon:'✧',cost:{runeDust:8,crystalShard:5,ancientEssence:2},base:{power:13,accuracy:7,control:5},baseValue:420,desc:'Resep rahasia Master Blacksmith. Membutuhkan reputasi penempa 35.' ,masteryRequired:35},
 {id:'starforged_aegis',name:'Aegis Tempa Bintang',slot:'armor',icon:'✥',cost:{monsterCore:5,crystalShard:7,ancientEssence:3},base:{defense:17,health:24,mana:8},baseValue:560,desc:'Karya agung yang hanya dapat dibuat penempa termasyhur.',masteryRequired:70}
];
function smithingRank(mastery=state.smithing.mastery||0){
 if(mastery>=100)return 'Grandmaster';
 if(mastery>=70)return 'Master Blacksmith';
 if(mastery>=35)return 'Ahli Penempa';
 if(mastery>=12)return 'Penempa Terampil';
 return 'Pemula';
}
function smithingGainMastery(item){
 const sm=state.smithing;const idx=Math.max(0,gearRarities.findIndex(x=>x.name===item.rarity));
 const gain=2+idx*2+(item.craftQuality>=105?2:0);
 sm.mastery=(sm.mastery||0)+gain;
 if(idx>=3){sm.masterpieces=(sm.masterpieces||0)+1;}
 const rank=smithingRank(sm.mastery);
 if(sm.lastRank!==rank){sm.lastRank=rank;state.notices.unshift('Gelar penempa meningkat: '+rank+'!');}
 return gain;
}
function npcSmithRank(n){
 const mastery=n.marketMastery||0;
 return mastery>=90?'Grandmaster':mastery>=60?'Master Blacksmith':mastery>=30?'Ahli Penempa':mastery>=10?'Penempa Terampil':'Pemula';
}
function smithingQuality(targetIndex=null){
 const lv=state.smithing.level||1;
 if(targetIndex!==null){
  const gap=Math.max(0,targetIndex-Math.floor((lv-1)/2));
  const successChance=Math.max(.28,Math.min(.96,.94-gap*.13+(lv-1)*.012));
  if(Math.random()>successChance)return {failed:true,successChance};
  return {...rollGearRarity(targetIndex),successChance};
 }
 return {...rollGearRarity(0),successChance:1};
}
function smithingStatVariation(base,mult,skill=1){
 const spread=Math.max(.035,.16-Math.min(.105,(skill-1)*.015)),out={};
 Object.entries(base).forEach(([k,v])=>{const factor=1+(Math.random()*2-1)*spread;out[k]=Math.max(1,Math.round(v*mult*factor));});
 return out;
}
function smithingPartialRefund(cost,ratio=.35){
 Object.entries(cost).forEach(([k,v])=>{const refund=Math.floor(v*ratio);state.materials[k]=(state.materials[k]||0)+refund;});
}
const forgeMaterialCatalog=[
 {id:'runeDust',name:'Debu Rune',base:22,stock:12,icon:'✧'},
 {id:'monsterCore',name:'Inti Monster',base:78,stock:7,icon:'◆'},
 {id:'crystalShard',name:'Pecahan Kristal',base:54,stock:9,icon:'◇'},
 {id:'ancientEssence',name:'Esensi Purba',base:185,stock:3,icon:'☼'},
 {id:'stoneHeart',name:'Jantung Batu',base:68,stock:6,icon:'◈'},
 {id:'shadowFang',name:'Taring Bayangan',base:64,stock:6,icon:'†'},
 {id:'boneFragment',name:'Fragmen Tulang',base:31,stock:10,icon:'♜'},
 {id:'crystalWeb',name:'Jaring Kristal',base:46,stock:8,icon:'✥'},
 {id:'mistCore',name:'Inti Kabut',base:61,stock:6,icon:'♧'}
];
function ensureMaterialMarket(){
 state.materialMarket=state.materialMarket||{lastRestockDay:0,npcStock:{},transactions:[]};
 const market=state.materialMarket;market.npcStock=market.npcStock||{};market.transactions=market.transactions||[];
 forgeMaterialCatalog.forEach(m=>{if(market.npcStock[m.id]===undefined)market.npcStock[m.id]=Math.max(1,Math.floor(m.stock*.65));});
 return market;
}
function materialMarketRestock(){
 const market=ensureMaterialMarket();if(market.lastRestockDay===state.day)return;
 forgeMaterialCatalog.forEach(m=>{market.npcStock[m.id]=Math.min(m.stock,Math.max(0,(market.npcStock[m.id]||0)+1+Math.floor(Math.random()*3)));});
 market.lastRestockDay=state.day;
}
function materialShopPrice(material,source){
 const base=material.base;
 return Math.max(1,Math.round(base*(source==='academy'?1.35:.82)));
}
function buyForgeMaterial(id,source,quantity=1){
 const m=forgeMaterialCatalog.find(x=>x.id===id);if(!m)return;
 const qty=Math.max(1,Math.min(20,Math.floor(Number(quantity)||1))),price=materialShopPrice(m,source)*qty;
 if(source==='market'){
  const market=ensureMaterialMarket();if((market.npcStock[id]||0)<qty)return addNotice('Stok '+m.name+' di pasar NPC tidak mencukupi.');
 }
 if(state.coins<price)return addNotice('Koin tidak cukup. Dibutuhkan '+price+' koin.');
 state.coins-=price;state.materials[id]=(state.materials[id]||0)+qty;
 if(source==='market'){
  const market=ensureMaterialMarket();market.npcStock[id]-=qty;
  const seller=['Pedagang Bahan Bram','Lapak Material Mira','Kios Kristal Tua'][Math.floor(Math.random()*3)];
  market.transactions.unshift({day:state.day,item:m.name,quantity:qty,seller,price});market.transactions=market.transactions.slice(0,12);
 }else{
  const market=ensureMaterialMarket();market.transactions.unshift({day:state.day,item:m.name,quantity:qty,seller:'Toko Akademi',price});market.transactions=market.transactions.slice(0,12);
 }
 saveGame();addNotice('Membeli '+qty+' '+m.name+' seharga '+price+' koin.');render();
}
function forgeMaterialMarketPanel(){
 materialMarketRestock();const market=ensureMaterialMarket();
 const academy=forgeMaterialCatalog.map(m=>'<article class="smith-recipe material-market-row"><div><b>'+m.icon+' '+m.name+'</b><small>Harga akademi: '+materialShopPrice(m,'academy')+' koin / unit</small><small>Stok: tidak terbatas</small></div><button data-material-buy="academy:'+m.id+':1">Beli 1</button><button data-material-buy="academy:'+m.id+':5">Beli 5</button></article>').join('');
 const npc=forgeMaterialCatalog.map(m=>'<article class="smith-recipe material-market-row"><div><b>'+m.icon+' '+m.name+'</b><small>Harga pasar NPC: '+materialShopPrice(m,'market')+' koin / unit</small><small>Stok tersedia: '+(market.npcStock[m.id]||0)+'</small></div><button data-material-buy="market:'+m.id+':1" '+((market.npcStock[m.id]||0)<1?'disabled':'')+'>Beli 1</button><button data-material-buy="market:'+m.id+':5" '+((market.npcStock[m.id]||0)<5?'disabled':'')+'>Beli 5</button></article>').join('');
 return '<section class="smith-panel material-market-panel"><div class="smith-head"><div><small>PASOKAN PROFESI PENEMPA</small><h3>Pasar Bahan Tempa</h3></div><b>Belanja material</b></div><p>Kamu tidak harus menjadi petualang dungeon untuk menekuni profesi penempa. Beli bahan di toko akademi yang lebih mahal tetapi stoknya tidak terbatas, atau cari pedagang NPC di pasar dengan harga lebih murah dan stok terbatas.</p><div class="material-market-columns"><div class="material-market-shop"><h4>🏛 Toko Bahan Akademi</h4><small>Harga sekitar 35% lebih mahal · stok tidak terbatas</small>'+academy+'</div><div class="material-market-shop"><h4>🧺 Pasar NPC</h4><small>Harga sekitar 18% lebih murah · stok diperbarui setiap hari</small>'+npc+'</div></div></section>';
}
function smithingCanPay(cost){return Object.entries(cost).every(([k,v])=>(state.materials[k]||0)>=v);}
function smithingPay(cost){Object.entries(cost).forEach(([k,v])=>state.materials[k]=(state.materials[k]||0)-v);}
function smithingAddXp(xp){const sm=state.smithing;sm.xp=(sm.xp||0)+xp;while(sm.xp>=sm.level*100){sm.xp-=sm.level*100;sm.level++;state.notices.unshift('Keahlian menempa naik ke level '+sm.level+'!');}}
function smithingSellValue(item){const rarity=(gearRarities.findIndex(x=>x.name===item.rarity));const mult=[1,1.45,2.1,3.2,5.2,8.5][Math.max(0,rarity)];return Math.max(15,Math.round((item.baseValue||60)*mult*(1+(item.upgradeLevel||0)*.38)*(1+(state.smithing.level||1)*.035)));}
function smithingWork(){
 if(state.energy<10)return addNotice('Energi terlalu rendah untuk bekerja di bengkel.');
 const pay=18+Math.floor(Math.random()*11)+Math.min(20,state.smithing.level*2);
 state.energy-=10;state.coins+=pay;state.smithing.workDays=(state.smithing.workDays||0)+1;smithingAddXp(22);advanceTime(120);saveGame();return addNotice('Shift bengkel selesai. Kamu menerima '+pay+' koin dan pengalaman menempa.');
}
function smithingCraft(id,targetName='Otomatis'){
 const recipe=smithRecipes.find(x=>x.id===id);if(!recipe)return;
 if((recipe.masteryRequired||0)>(state.smithing.mastery||0))return addNotice('Resep rahasia terkunci. Dibutuhkan reputasi penempa '+recipe.masteryRequired+'.');
 if(!smithingCanPay(recipe.cost))return addNotice('Bahan belum mencukupi untuk membuat '+recipe.name+'.');
 const targetIndex=targetName==='Otomatis'?null:Math.max(0,gearRarities.findIndex(x=>x.name===targetName));
 smithingPay(recipe.cost);
 const tier=smithingQuality(targetIndex);
 if(tier.failed){
  smithingPartialRefund(recipe.cost,.35);smithingAddXp(7);state.smithing.failedAttempts=(state.smithing.failedAttempts||0)+1;
  saveGame();return addNotice('Penempaan '+recipe.name+' gagal mencapai kualitas '+targetName+'. Sebagian bahan berhasil diselamatkan, tetapi hasilnya tidak dapat digunakan.');
 }
 const lv=state.smithing.level||1,mult=tier.mult*(1+Math.min(.35,lv*.015)),bonus=smithingStatVariation(recipe.base,mult,lv);
 const item={id:'smith_'+id+'_'+Date.now()+'_'+Math.floor(Math.random()*9999),name:tier.name+' '+recipe.name,slot:recipe.slot,icon:recipe.icon,rarity:tier.name,bonus,baseValue:recipe.baseValue,upgradeLevel:0,craftedByPlayer:true,craftQuality:Math.round((Object.values(bonus).reduce((a,b)=>a+b,0)/Math.max(1,Object.values(recipe.base).reduce((a,b)=>a+b,0)*mult))*100),craftTarget:targetName,desc:recipe.desc+' Dibuat oleh '+state.student.name+'. Setiap hasil tempa memiliki karakteristik atribut unik.',element:state.student.element};
 addGear(item);state.smithing.crafted=state.smithing.crafted||[];state.smithing.crafted.unshift(item.id);state.smithing.crafted=state.smithing.crafted.slice(0,50);const fame=smithingGainMastery(item);smithingAddXp(35);saveGame();return addNotice('Penempaan berhasil! '+item.name+' · '+tier.name+'. Reputasi penempa +'+fame+'.');
}
function smithingUpgrade(id){
 const item=state.gearBag.find(x=>x.id===id&&x.craftedByPlayer);if(!item)return addNotice('Perlengkapan hasil tempa tidak ditemukan di tas.');
 const lv=item.upgradeLevel||0;if(lv>=5)return addNotice('Perlengkapan sudah mencapai batas upgrade +5.');
 const cost={runeDust:2+lv,monsterCore:1+Math.floor(lv/2)};if(!smithingCanPay(cost))return addNotice('Bahan upgrade belum mencukupi.');
 smithingPay(cost);item.upgradeLevel=lv+1;Object.keys(item.bonus||{}).forEach(k=>item.bonus[k]=Math.max(1,Math.round(item.bonus[k]*1.16)));
 if(item.upgradeLevel===2||item.upgradeLevel===4){const idx=gearRarities.findIndex(x=>x.name===item.rarity);if(idx<gearRarities.length-1)item.rarity=gearRarities[idx+1].name;}
 smithingAddXp(20+lv*8);saveGame();return addNotice(item.name+' berhasil di-upgrade ke +'+item.upgradeLevel+'.');
}
function smithingSell(id){
 const index=state.gearBag.findIndex(x=>x.id===id&&x.craftedByPlayer);if(index<0)return addNotice('Barang hasil tempa tidak ditemukan di tas.');
 const item=state.gearBag[index];if(Object.values(state.equipment).includes(item.id))return addNotice('Lepas perlengkapan dari slot sebelum menjualnya.');
 const price=smithingSellValue(item);state.gearBag.splice(index,1);state.coins+=price;state.smithing.crafted=(state.smithing.crafted||[]).filter(x=>x!==id);saveGame();return addNotice(item.name+' terjual seharga '+price+' koin!');
}

function shopOpen(){const shop=state.playerShop;if(shop.opened)return addNotice('Toko sudah dibuka.');if(state.coins<120)return addNotice('Membuka toko membutuhkan 120 koin.');state.coins-=120;shop.opened=true;shop.openedDay=state.day;saveGame();addNotice(shop.name+' resmi dibuka!');render();}
function shopListItem(id){const item=state.gearBag.find(x=>x.id===id&&x.craftedByPlayer);if(!item)return;if(!item.marketListed){const cap=state.playerShop.floors>=2?10:4;if(state.gearBag.filter(x=>x.craftedByPlayer&&x.marketListed).length>=cap)return addNotice('Etalase penuh. Perluas toko untuk menambah kapasitas.');}item.marketListed=!item.marketListed;item.marketPrice=item.marketPrice||smithingSellValue(item);saveGame();addNotice(item.marketListed?item.name+' dipajang di toko.':'Barang ditarik dari etalase.');render();}
function shopSetPrice(id,value){const item=state.gearBag.find(x=>x.id===id&&x.craftedByPlayer);if(!item)return;item.marketPrice=Math.max(1,Math.min(99999,Math.floor(Number(value)||1)));saveGame();}
function shopDecorate(){const opts=[{name:'Lampu Kristal',cost:90},{name:'Etalase Rune',cost:150},{name:'Patung Familiar',cost:220}],shop=state.playerShop,next=opts.find(x=>x.name!==shop.decor);if(!next)return addNotice('Dekorasi toko sudah lengkap.');if(state.coins<next.cost)return addNotice('Koin belum mencukupi.');state.coins-=next.cost;shop.decor=next.name;shop.reputation+=3;saveGame();addNotice('Toko dihias dengan '+next.name+'.');render();}
function shopHireStaff(name){const shop=state.playerShop,n=state.npcs.find(x=>x.name===name);if(!shop.opened)return addNotice('Buka toko terlebih dahulu.');if(!n||n.graduated||n.isTeacher||n.shopEmployee||shop.staff.length>=2)return addNotice('Kandidat pegawai tidak tersedia.');if(state.coins<100)return addNotice('Merekrut pegawai membutuhkan 100 koin.');state.coins-=100;shop.staff.push(name);n.shopEmployee=true;n.shopMorale=70;recordNpcLifeEvent(n,'Mulai bekerja di toko pemain','Direkrut sebagai pegawai '+shop.name+'.');saveGame();addNotice(name+' bergabung sebagai pegawai toko.');render();}
function npcMarketSeed(){
 const market=state.npcMarket;if(market.seeded)return;
 const sellers=state.npcs.filter(n=>!n.graduated&&!n.isTeacher).slice(0,4);
 sellers.forEach((n,i)=>{n.marketSeller=true;n.marketWallet=n.marketWallet||120+i*35;n.marketReputation=Number(n.marketReputation||0);n.marketCraftLevel=Number(n.marketCraftLevel||1);n.marketLastCraftDay=Number(n.marketLastCraftDay||0);n.marketStore=n.marketStore||{name:['Rune & Relic','Bengkel Kristal','Arkanum Gear','Kedai Enchanted'][i]||('Lapak '+n.name),level:1,expansions:0,staff:[],open:true};});
 market.seeded=true;
 npcMarketProduce(true);
}
function npcMarketProduce(initial=false){
 const market=state.npcMarket;
 const templates=[
  ['Tongkat Pelajar Rune','weapon','⚚',{power:3,accuracy:2},'Uncommon',58],
  ['Jubah Tenun Elemen','robe','♜',{defense:3,mana:8},'Rare',86],
  ['Cincin Fokus Kecil','accessory','◇',{accuracy:3,control:2},'Uncommon',64],
  ['Zirah Latihan','armor','⬡',{defense:5,health:7},'Rare',92],
  ['Pedang Kristal Retak','weapon','⚔',{power:6,control:2},'Epic',138],
  ['Jimat Persahabatan','accessory','♡',{health:12,defense:2},'Rare',105]
 ];
 const sellers=state.npcs.filter(n=>n.marketSeller&&!n.isTeacher);
 sellers.forEach((n,i)=>{
  const own=market.listings.filter(x=>x.seller===n.name).length;
  const cap=2+Math.min(3,Math.floor((n.marketReputation||0)/8));
  if(own>=cap||(!initial&&state.day-(n.marketLastCraftDay||0)<2))return;
  if(!initial&&Math.random()>(.42+Math.min(.25,(n.marketCraftLevel||1)*.035)))return;
  const base=templates[(i+(n.marketCraftLevel||1)-1+Math.floor(Math.random()*templates.length))%templates.length];
  const skill=Number(n.marketCraftLevel||1),failureChance=Math.max(.08,.27-skill*.022);
  if(Math.random()<failureChance){
   n.marketLastCraftDay=state.day;n.marketFailedCrafts=(n.marketFailedCrafts||0)+1;
   market.history.unshift({day:state.day,item:'Penempaan gagal: '+base[0],seller:n.name,buyer:'Bahan sebagian terbuang',price:0});
   n.marketCraftLevel=Math.min(8,skill+(Math.random()<.12?1:0));
   return;
  }
  const qualityRoll=Math.random()*100,skillBonus=Math.min(12,skill*1.5);
  const tier=qualityRoll<2+skillBonus?'Legendary':qualityRoll<9+skillBonus?'Epic':qualityRoll<28+skillBonus?'Rare':'Uncommon';
  const tierMult={Uncommon:1,Rare:1.35,Epic:1.9,Legendary:2.8}[tier],spread=Math.max(.04,.2-skill*.018),bonus={};
  Object.entries(base[3]).forEach(([k,v])=>bonus[k]=Math.max(1,Math.round(v*tierMult*(1+(Math.random()*2-1)*spread)*(1+(skill-1)*.045))));
  const id='npcgear_'+market.nextId++;
  const item={id,seller:n.name,name:(tier==='Legendary'?'Agung ':tier==='Epic'?'Unggul ':'')+base[0],slot:base[1],icon:base[2],bonus,rarity:tier,element:n.element,price:Math.round(base[5]*tierMult*(1+(skill-1)*.1)),day:state.day,craftLevel:skill,craftQuality:Math.round(100-spread*100+Math.random()*spread*100),craftedVariation:true};
  market.listings.push(item);n.marketLastCraftDay=state.day;
  n.marketCraftLevel=Math.min(8,skill+(Math.random()<.22?1:0));
  const fame=tier==='Legendary'?8:tier==='Epic'?5:tier==='Rare'?3:1;n.marketMastery=(n.marketMastery||0)+fame;
  n.marketSignature=npcSmithRank(n)==='Pemula'?'':(n.marketSignature||(['Api','Kristal','Bayangan','Rune','Astral'][i%5]+' '+n.name));
  n.marketReputation=(n.marketReputation||0)+(tier==='Legendary'?3:tier==='Epic'?2:1);
 });
}
function npcMarketBusinessDaily(){
 const market=state.npcMarket;
 const sellers=state.npcs.filter(n=>n.marketSeller&&!n.isTeacher&&n.marketStore);
 const available=state.npcs.filter(n=>!n.marketSeller&&!n.isTeacher&&!n.graduated);
 sellers.forEach(n=>{
  const store=n.marketStore,level=store.level||1;
  const baseIncome=5+level*3+(n.marketReputation||0)*.35;
  n.marketWallet=(n.marketWallet||0)+Math.round(baseIncome);
  if(!Array.isArray(store.staff))store.staff=[];
  store.staff=store.staff.filter(name=>state.npcs.some(x=>x.name===name&&!x.graduated));
  store.staff.forEach(()=>{n.marketWallet=Math.max(0,n.marketWallet-4);});
  const rep=n.marketReputation||0;
  if(level<5&&rep>=level*12&&n.marketWallet>=level*180){
   const cost=level*180;n.marketWallet-=cost;store.level=level+1;store.expansions=(store.expansions||0)+1;
   market.history.unshift({day:state.day,item:'Ekspansi '+store.name,seller:n.name,buyer:'Investasi toko',price:cost});
  }
  const maxStaff=Math.min(3,Math.max(0,Math.floor((store.level||1)/2)));
  if(store.staff.length<maxStaff&&n.marketWallet>=90&&available.length){
   const worker=available.find(x=>!sellers.some(s=>s.marketStore?.staff?.includes(x.name)));
   if(worker){store.staff.push(worker.name);worker.marketShopJob=n.name;n.marketWallet-=90;}
  }
  store.open=(n.marketWallet>0);
 });
 market.history=market.history.slice(0,16);
}
function npcMarketDaily(){
 const market=state.npcMarket;npcMarketSeed();
 const sellers=state.npcs.filter(n=>n.marketSeller&&!n.isTeacher),buyers=state.npcs.filter(n=>!n.marketSeller&&!n.isTeacher);
 if(!sellers.length||!buyers.length)return;
 sellers.forEach(n=>{n.marketWallet=Math.min(900,(n.marketWallet||100)+12+(n.marketReputation||0));});
 npcMarketProduce(false);
 npcMarketBusinessDaily();
 market.listings.forEach(item=>{
  const age=state.day-(item.day||state.day),demand=Number(item.demand||0);
  if(demand>=2&&age>0)item.price=Math.max(20,Math.round(item.price*.94));
  else if(age>=3&&demand===0)item.price=Math.max(20,Math.round(item.price*.97));
 });
 const candidates=market.listings.slice();if(!candidates.length)return;
 const buyer=buyers[Math.floor(Math.random()*buyers.length)];
 const wallet=buyer.shopWallet==null?shopCustomerWallet(buyer):buyer.shopWallet;
 const affordable=candidates.filter(x=>x.seller!==buyer.name&&x.price<=wallet);
 if(!affordable.length)return;
 const item=affordable[Math.floor(Math.random()*affordable.length)],seller=state.npcs.find(n=>n.name===item.seller);if(!seller)return;
 const academyPrice=55+(buyer.grade||1)*28,fit=item.slot===(buyer.shopNeed||'weapon')&&item.element===buyer.element;
 const buyChance=(item.price>academyPrice*1.6?.08:item.price>academyPrice*1.25?.2:.38)+(fit?.25:0)+Math.min(.12,(seller.marketReputation||0)*.01);
 if(Math.random()>Math.min(.78,buyChance))return;
 buyer.shopWallet=Math.max(0,wallet-item.price);seller.marketWallet=(seller.marketWallet||0)+item.price;
 item.demand=(item.demand||0)+1;seller.marketReputation=(seller.marketReputation||0)+2;
 seller.marketCraftLevel=Math.min(8,(seller.marketCraftLevel||1)+(item.rarity==='Legendary'?1:0));
 market.listings=market.listings.filter(x=>x.id!==item.id);
 market.history.unshift({day:state.day,item:item.name,seller:seller.name,buyer:buyer.name,price:item.price});
 market.history=market.history.slice(0,16);
}
function npcMarketBuy(id){
 npcMarketSeed();
 const market=state.npcMarket,item=market.listings.find(x=>x.id===id);if(!item)return;
 if(state.coins<item.price)return addNotice('Koinmu belum cukup untuk membeli '+item.name+'.');
 state.coins-=item.price;
 addGear({id:'market_'+item.id,name:item.name,slot:item.slot,icon:item.icon,cost:item.price,bonus:{...item.bonus},desc:'Perlengkapan yang diperdagangkan oleh '+item.seller+'.',level:1,rarity:item.rarity,element:item.element,marketBought:true});
 market.listings=market.listings.filter(x=>x.id!==id);
 const seller=state.npcs.find(n=>n.name===item.seller);if(seller)seller.marketWallet=(seller.marketWallet||0)+item.price;
 market.history.unshift({day:state.day,item:item.name,seller:item.seller,buyer:state.student.name,price:item.price});market.history=market.history.slice(0,12);
 saveGame();addNotice('Kamu membeli '+item.name+' dari '+item.seller+'.');render();
}
function npcMarketMarkup(){
 npcMarketSeed();const market=state.npcMarket;
 const rows=market.listings.map(x=>'<article class="smith-recipe npc-market-item"><div><b>'+x.icon+' '+x.name+'</b><small>'+x.rarity+' · '+x.slot+' · Elemen '+x.element+'</small><small>Atribut: '+Object.entries(x.bonus||{}).map(([k,v])=>k+' +'+v).join(' · ')+'</small><small>Penjual: '+x.seller+' · Lv. '+(x.craftLevel||1)+' · '+x.price+' koin</small></div><button data-market-buy="'+x.id+'">Beli</button></article>').join('');
 const sellers=state.npcs.filter(n=>n.marketSeller).map(n=>'<div class="smith-item npc-store-card"><span><b>'+((n.marketStore&&n.marketStore.name)||('Lapak '+n.name))+'</b><small>'+n.name+' · '+n.element+' · Reputasi '+(n.marketReputation||0)+'</small><small>Penempa: '+npcSmithRank(n)+' · Keahlian Lv. '+(n.marketCraftLevel||1)+(n.marketSignature?' · Teknik '+n.marketSignature:'')+'</small><small>Toko Lv. '+((n.marketStore&&n.marketStore.level)||1)+' · Pegawai '+((n.marketStore&&n.marketStore.staff&&n.marketStore.staff.length)||0)+'</small></span><b>'+Math.floor(n.marketWallet||0)+' ◈</b></div>').join('');
 const history=market.history.slice(0,5).map(x=>'<div class="smith-item"><span>'+x.item+' · '+x.seller+' → '+x.buyer+'</span><b>'+x.price+'</b></div>').join('');
 return '<div class="smith-upgrades npc-market"><b>Pasar perlengkapan antar-siswa</b><p>Pedagang NPC memproduksi stok baru, mengembangkan keahlian tempa, membangun reputasi, dan menyesuaikan harga mengikuti permintaan. NPC lain dapat membeli dari lapak mereka.</p><b class="market-history-title">Pedagang akademi</b>'+(sellers||'<small>Belum ada pedagang aktif.</small>')+'<b class="market-history-title">Barang yang tersedia</b>'+(rows||'<small>Lapak sedang kosong. Stok baru akan diproduksi dalam beberapa hari.</small>')+'<b class="market-history-title">Transaksi pasar terbaru</b>'+(history||'<small>Belum ada transaksi antar-siswa.</small>')+'</div>';
}
function shopCustomerWallet(n){if(n.shopWallet==null)n.shopWallet=35+(n.grade||1)*45+(n.power||10)*3;return n.shopWallet;}
function shopItemFit(n,item){const slotNeed=n.shopNeed||(n.shopNeed=['weapon','armor','robe','accessory'][Math.floor(Math.random()*4)]);const elementFit=!item.element||item.element===n.element;return item.slot===slotNeed&&elementFit;}
function shopGenerateOrder(){
 const shop=state.playerShop;if(!shop.opened||shop.orders.some(o=>o.status==='open')||state.day%3!==0)return;
 const n=state.npcs.filter(x=>!x.graduated&&!x.isTeacher)[Math.floor(Math.random()*state.npcs.filter(x=>!x.graduated&&!x.isTeacher).length)];if(!n)return;
 const rarities=['Rare','Epic','Legendary','Mythical'],min=rarities[Math.min(3,Math.floor((shop.level-1)/3))],slot=['weapon','armor','robe','accessory'][Math.floor(Math.random()*4)];
 const budget=shopCustomerWallet(n)+100+(shop.reputation||0)*4;
 shop.orders.unshift({id:'order_'+state.day+'_'+n.name,customer:n.name,element:n.element,slot,minRarity:min,budget,bonus:Math.round(budget*.45),status:'open',day:state.day});
 shop.orders=shop.orders.slice(0,8);
}
function shopDailySimulation(){
 const shop=state.playerShop;if(!shop||!shop.opened)return;
 shopGenerateOrder();
 const stock=state.gearBag.filter(x=>x.craftedByPlayer&&x.marketListed);
 if(!stock.length)return;
 const activeNpcs=state.npcs.filter(n=>!n.graduated&&!n.isTeacher&&!n.shopEmployee);
 if(!activeNpcs.length)return;
 activeNpcs.forEach(n=>{const cap=35+(n.grade||1)*45+(n.power||10)*3;n.shopWallet=Math.min(cap,shopCustomerWallet(n)+5+(n.grade||1)*2);});const customer=activeNpcs[Math.floor(Math.random()*activeNpcs.length)],wallet=shopCustomerWallet(customer);
 const affordable=stock.filter(item=>item.marketPrice<=wallet);
 if(!affordable.length)return;
 const preferred=affordable.filter(item=>shopItemFit(customer,item));
 const choices=preferred.length?preferred:affordable;
 const item=choices[Math.floor(Math.random()*choices.length)];
 const academyPrice=55+(customer.grade||1)*28,pricePosition=item.marketPrice<=academyPrice*.9?.12:item.marketPrice>academyPrice*1.35?-.2:0;
 const rivalStores=state.npcs.filter(n=>n.marketSeller&&n.marketStore?.open).length;const rivalPressure=Math.min(.28,rivalStores*.035);const competition=Math.min(.78,.18+(shop.level>1?0.04:0)+rivalPressure);
 const shopShare=Math.min(.92,Math.max(.08,.35+(shop.reputation||0)*.006+(shop.staff||[]).length*.12+(shop.floors>1?.1:0)-competition+pricePosition));
 if(Math.random()>shopShare)return;
 const price=Math.max(1,Math.floor(item.marketPrice));customer.shopWallet=Math.max(0,wallet-price);
 const idx=state.gearBag.findIndex(x=>x.id===item.id);if(idx<0)return;
 state.gearBag.splice(idx,1);shop.reputation=(shop.reputation||0)+Math.max(1,Math.ceil(price/100));shop.level=Math.max(1,Math.floor(shop.reputation/10)+1);
 shop.sales=shop.sales||[];shop.sales.unshift({day:state.day,item:item.name,price,buyer:customer.name,element:customer.element});shop.sales=shop.sales.slice(0,20);shop.totalSales=(shop.totalSales||0)+1;
 state.coins+=price;smithingAddXp(8);state.notices.unshift(customer.name+' membeli '+item.name+' seharga '+price+' koin.');
}
function shopFulfilOrder(id){
 const shop=state.playerShop,order=shop.orders.find(x=>x.id===id&&x.status==='open');if(!order)return;
 const rarity=['Common','Uncommon','Rare','Epic','Legendary','Mythical'];
 const item=state.gearBag.find(x=>x.craftedByPlayer&&x.slot===order.slot&&rarity.indexOf(x.rarity)>=rarity.indexOf(order.minRarity)&&(!x.element||x.element===order.element));
 if(!item)return addNotice('Belum ada barang yang cocok. Perlu '+order.minRarity+' '+order.slot+' untuk elemen '+order.element+'.');
 const price=Math.min(order.budget+order.bonus,Math.max(smithingSellValue(item),Math.floor((item.marketPrice||smithingSellValue(item))*1.35)));
 const idx=state.gearBag.findIndex(x=>x.id===item.id);state.gearBag.splice(idx,1);order.status='fulfilled';order.item=item.name;order.price=price;order.fulfilledDay=state.day;
 state.coins+=price;shop.reputation+=Math.max(2,Math.ceil(price/80));shop.level=Math.max(1,Math.floor(shop.reputation/10)+1);shop.totalSales=(shop.totalSales||0)+1;smithingAddXp(25);
 shop.sales.unshift({day:state.day,item:item.name,price,buyer:order.customer+' · Pesanan khusus'});shop.sales=shop.sales.slice(0,20);
 saveGame();addNotice('Pesanan khusus selesai! '+item.name+' terjual seharga '+price+' koin.');render();
}
function shopExpand(){
 const shop=state.playerShop;if(shop.floors>=2)return addNotice('Toko sudah memiliki dua lantai.');
 const cost=600;if(state.coins<cost)return addNotice('Ekspansi lantai dua membutuhkan 600 koin.');
 state.coins-=cost;shop.floors=2;shop.reputation+=8;shop.level=Math.max(shop.level,Math.floor(shop.reputation/10)+1);
 saveGame();addNotice('Selamat! Toko kini memiliki lantai dua dan kapasitas etalase lebih besar.');render();
}
function shopPanel(){
 const shop=state.playerShop,items=state.gearBag.filter(x=>x.craftedByPlayer),candidates=state.npcs.filter(n=>!n.graduated&&!n.isTeacher&&!n.shopEmployee),listed=items.filter(x=>x.marketListed);
 const capacity=shop.floors>=2?10:4;
 const itemRows=items.map(x=>'<article class="smith-recipe"><div><b>'+x.icon+' '+x.name+'</b><small>'+x.rarity+' · '+(x.element||'Netral')+' · '+(x.marketListed?'Sedang dijual':'Belum dipajang')+'</small><label>Harga koin <input type="number" min="1" max="99999" data-shop-price="'+x.id+'" value="'+(x.marketPrice||smithingSellValue(x))+'"></label></div><button data-shop-list="'+x.id+'">'+(x.marketListed?'Tarik':'Pajang')+'</button></article>').join('');
 const staffRows=shop.staff.map(name=>'<div class="smith-item"><span>'+name+' · Gaji 8 koin/hari</span><b>Aktif</b></div>').join('');
 const hireRows=candidates.slice(0,4).map(n=>'<div class="smith-item"><span>'+n.name+' · '+n.element+'</span><button data-shop-hire="'+n.name+'">Rekrut · 100</button></div>').join('');
 const sales=(shop.sales||[]).slice(0,5).map(x=>'<div class="smith-item"><span>'+x.item+' · '+x.buyer+'</span><b>+'+x.price+'</b></div>').join('');
 const orders=(shop.orders||[]).filter(x=>x.status==='open').map(o=>'<article class="smith-recipe"><div><b>Pesanan '+o.customer+'</b><small>'+o.minRarity+' · '+o.slot+' · Elemen '+o.element+'</small><small>Anggaran + bonus: '+(o.budget+o.bonus)+' koin</small></div><button data-shop-order="'+o.id+'">Penuhi pesanan</button></article>').join('');
 let html='<section class="smith-panel player-shop-panel"><div class="smith-head"><div><small>USAHA MILIK PEMAIN</small><h3>'+shop.name+'</h3></div><b>Reputasi '+(shop.reputation||0)+'</b></div>';
 if(!shop.opened)return html+'<p>Buka usaha sendiri dan jual perlengkapan hasil tempa kepada warga akademi.</p><button data-shop-open>Buka toko · 120 koin</button></section>';
 html+='<p>Toko aktif · Level '+shop.level+' · '+shop.floors+' lantai · Dekorasi: '+shop.decor+'</p><label class="shop-field">Nama toko<input data-shop-name maxlength="28" value="'+shop.name+'"></label><div class="shop-summary"><span>Barang dipajang: '+listed.length+'/'+capacity+'</span><span>Total penjualan: '+(shop.totalSales||0)+'</span></div>';
 html+='<div class="shop-decor"><b>Dekorasi: '+shop.decor+'</b><button data-shop-decor>Perbarui dekorasi</button>'+(shop.floors<2?'<button data-shop-expand>Bangun lantai 2 · 600</button>':'<b>✦ Lantai dua terbuka</b>')+'</div>';
 html+='<div class="smith-upgrades"><b>Pesanan khusus NPC</b>'+(orders||'<small>Belum ada pesanan. Pesanan baru dapat muncul setiap beberapa hari.</small>')+'</div>';
 html+='<div class="smith-upgrades"><b>Etalase barang</b>'+(itemRows||'<small>Tempa perlengkapan dahulu untuk mengisi etalase.</small>')+'</div>';
 html+='<div class="smith-upgrades"><b>Pegawai toko · '+shop.staff.length+'/2</b>'+(staffRows||'<small>Belum ada pegawai.</small>')+(shop.staff.length<2?hireRows:'')+'</div>';
 html+='<div class="smith-upgrades"><b>Penjualan terakhir</b>'+(sales||'<small>Belum ada transaksi.</small>')+'</div>'+npcMarketMarkup()+'</section>';
 return html;
}
const enchantmentRunes=[
 {id:'rune_flame',name:'Rune Bara',icon:'🔥',element:'Api',effect:'lifesteal',bonus:{power:5},cost:{runeDust:3,shadowFang:1,crystalShard:1},desc:'Memperkuat serangan dan menyerap 8% kerusakan sebagai HP.'},
 {id:'rune_tide',name:'Rune Pasang',icon:'🌊',element:'Air',effect:'manaReturn',bonus:{mana:12,defense:2},cost:{runeDust:2,mistCore:1,crystalShard:2},desc:'Memperbesar mana dan mengembalikan 2 mana saat merapal.'},
 {id:'rune_gale',name:'Rune Badai',icon:'🌪️',element:'Angin',effect:'critical',bonus:{accuracy:4,control:3},cost:{runeDust:3,crystalWeb:1},desc:'Meningkatkan akurasi, kendali, dan peluang kritis.'},
 {id:'rune_earth',name:'Rune Gunung',icon:'🪨',element:'Tanah',effect:'ward',bonus:{defense:6,health:10},cost:{runeDust:2,stoneHeart:2},desc:'Memperkuat pertahanan dan membentuk perisai saat menyerang.'},
 {id:'rune_sun',name:'Rune Surya',icon:'☀️',element:'Cahaya',effect:'radiance',bonus:{knowledge:4,health:8},cost:{ancientEssence:1,crystalShard:2},desc:'Meningkatkan pengetahuan dan menambah daya mantra.'},
 {id:'rune_void',name:'Rune Void',icon:'🌑',element:'Bayangan',effect:'manaReturn',bonus:{power:3,control:4,mana:6},cost:{shadowFang:2,ancientEssence:1},desc:'Menyeimbangkan kekuatan dan mengembalikan mana.'}
];
function enchantSlots(item){return item.rarity==='Mythical'?3:item.rarity==='Legendary'?2:(item.upgradeLevel||0)>=3?2:1;}
function enchantmentCost(item,rune){const idx=Math.max(0,gearRarities.findIndex(x=>x.name===item.rarity));return {...rune.cost,runeDust:(rune.cost.runeDust||0)+Math.floor(idx/2)+(item.enchantments?.length||0)};}
function smithingEnchant(itemId,runeId){
 const item=state.gearBag.find(x=>x.id===itemId);if(!item)return addNotice('Perlengkapan tidak ditemukan.');
 const rune=enchantmentRunes.find(x=>x.id===runeId);if(!rune)return addNotice('Rune tidak ditemukan.');
 item.enchantments=item.enchantments||[];
 if(item.enchantments.length>=enchantSlots(item))return addNotice('Semua slot rune perlengkapan ini sudah terisi.');
 if(item.enchantments.some(x=>x.id===rune.id))return addNotice('Rune yang sama tidak dapat dipasang dua kali.');
 const cost=enchantmentCost(item,rune);if(!smithingCanPay(cost))return addNotice('Bahan untuk memasang rune belum mencukupi.');
 smithingPay(cost);
 const chance=Math.min(.96,.82+(state.smithing.level||1)*.012+(state.smithing.mastery||0)*.001-Math.max(0,gearRarities.findIndex(x=>x.name===item.rarity)-2)*.06-item.enchantments.length*.08);
 if(Math.random()>chance){smithingPartialRefund(cost,.25);state.smithing.failedEnchantments=(state.smithing.failedEnchantments||0)+1;saveGame();return addNotice('Rune '+rune.name+' retak saat dipasang. Sebagian bahan berhasil diselamatkan.');}
 item.enchantments.push({id:rune.id,name:rune.name,element:rune.element,icon:rune.icon,bonus:{...rune.bonus}});
 Object.entries(rune.bonus).forEach(([k,v])=>item.bonus[k]=(item.bonus[k]||0)+v);
 item.element=rune.element;item.specialLabel='Rune '+rune.element+' · '+item.enchantments.map(x=>x.name).join(' + ');
 item.enchantHistory=item.enchantHistory||[];item.enchantHistory.push({day:state.day,rune:rune.name});
 if(item.rarity==='Legendary'||item.rarity==='Mythical'){
  const prefix={Api:'Surya Bara',Air:'Arus Abadi',Angin:'Badai Langit',Tanah:'Benteng Purba',Cahaya:'Fajar Suci',Bayangan:'Gerhana'}[rune.element]||'Arkanum';
  item.name=prefix+' '+item.name.replace(/^(Surya Bara|Arus Abadi|Badai Langit|Benteng Purba|Fajar Suci|Gerhana) /,'');
  item.legendaryForged=true;item.desc=(item.desc||'')+' Diperkuat melalui Enchantment '+rune.name+'.';
 }
 smithingAddXp(18);state.smithing.mastery=(state.smithing.mastery||0)+3;saveGame();return addNotice(rune.name+' berhasil dipasang pada '+item.name+'!');
}
function smithingEnchantPanel(){
 const items=state.gearBag,eligible=items.filter(x=>(x.enchantments||[]).length<enchantSlots(x));
 return '<section class="smith-panel enchant-panel"><div class="smith-head"><div><small>RUNESMITHING · ENCHANTMENT</small><h3>✧ Enchantment & Rune</h3></div><b>'+items.reduce((a,x)=>a+(x.enchantments||[]).length,0)+' rune terpasang</b></div><p>Pasang rune elemen pada perlengkapan. Jumlah slot mengikuti kelangkaan dan tingkat upgrade. Penempaan rune memiliki peluang berhasil maupun gagal.</p>'+(eligible.length?'<label class="smith-target-label">Pilih perlengkapan <select data-enchant-item>'+eligible.map(x=>'<option value="'+x.id+'">'+x.name+' · '+x.rarity+' · '+(x.enchantments||[]).length+'/'+enchantSlots(x)+' slot</option>').join('')+'</select></label><div class="enchant-rune-grid">'+enchantmentRunes.map(r=>'<article class="smith-recipe"><div><b>'+r.icon+' '+r.name+'</b><small>'+r.element+' · '+r.desc+'</small><small>Atribut: '+Object.entries(r.bonus).map(([k,v])=>k+' +'+v).join(' · ')+'</small><small>Bahan: '+Object.entries(r.cost).map(([k,v])=>k+' '+v).join(' · ')+'</small></div><button data-enchant-rune="'+r.id+'">Pasang</button></article>').join('')+'</div>':'<p class="academy-empty">Semua perlengkapan sudah penuh slot rune, atau tasmu belum memiliki perlengkapan.</p>')+'<div class="smith-upgrades"><b>Rune yang telah terpasang</b>'+(items.filter(x=>(x.enchantments||[]).length).map(x=>'<div class="smith-item"><span>'+x.name+'<small>'+x.enchantments.map(r=>r.icon+' '+r.name+' · '+r.element).join(' / ')+'</small></span></div>').join('')||'<small>Belum ada rune terpasang.</small>')+'</div></section>';
}
function smithingTournamentScore(item,skill=1){
 const rarity=Math.max(0,gearRarities.findIndex(x=>x.name===item.rarity));
 const stats=Object.values(item.bonus||{}).reduce((a,v)=>a+Number(v||0),0);
 return Math.round(rarity*24+stats*2.2+(item.craftQuality||90)*.32+(item.upgradeLevel||0)*5+skill*1.4);
}
function smithingTournamentSubmit(id){
 const sm=state.smithing,item=state.gearBag.find(x=>x.id===id&&x.craftedByPlayer);
 if(!item)return addNotice('Pilih perlengkapan hasil tempa milikmu.');
 if(sm.tournamentEntry&&sm.tournamentEntry.day===state.day)return addNotice('Kamu sudah mengirim karya untuk turnamen berikutnya.');
 if(state.coins<30)return addNotice('Biaya pendaftaran turnamen adalah 30 koin.');
 state.coins-=30;sm.tournamentEntry={day:state.day,itemId:item.id,itemName:item.name,rarity:item.rarity,bonus:{...item.bonus},craftQuality:item.craftQuality||90,upgradeLevel:item.upgradeLevel||0,score:smithingTournamentScore(item,sm.level),owner:state.student.name};
 saveGame();return addNotice(item.name+' berhasil didaftarkan ke Turnamen Penempaan Akademi. Barang tetap berada di tasmu.');
}
function smithingTournamentRun(){
 const sm=state.smithing;sm.tournament=sm.tournament||{lastRunDay:0,wins:0,history:[],nextDay:7};
 if(state.day<(sm.tournament.nextDay||7))return;
 const player=sm.tournamentEntry&&sm.tournamentEntry.day<state.day?sm.tournamentEntry:null;
 const rivals=state.npcs.filter(n=>n.marketSeller&&!n.isTeacher).map(n=>{
  const item=state.npcMarket.listings.filter(x=>x.seller===n.name).sort((a,b)=>smithingTournamentScore(b,n.marketCraftLevel)-smithingTournamentScore(a,n.marketCraftLevel))[0];
  const synthetic=item||{rarity:['Uncommon','Rare','Epic','Legendary'][Math.min(3,Math.floor((n.marketMastery||0)/25))],bonus:{power:4+(n.marketCraftLevel||1),defense:3+(n.marketCraftLevel||1)},craftQuality:90+Math.floor(Math.random()*18)};
  return {name:n.name,score:smithingTournamentScore(synthetic,n.marketCraftLevel||1),npc:n};
 });
 const entrants=[...(player?[{name:player.owner,score:player.score,player:true,itemName:player.itemName}]:[]),...rivals].sort((a,b)=>b.score-a.score);
 const winner=entrants[0]||null,won=!!(winner&&winner.player);
 if(won){
  sm.tournament.wins=(sm.tournament.wins||0)+1;state.coins+=180;state.materials.ancientEssence=(state.materials.ancientEssence||0)+1;state.materials.crystalShard=(state.materials.crystalShard||0)+3;sm.mastery=(sm.mastery||0)+12;sm.tournament.blueprints=sm.tournament.blueprints||[];if(!sm.tournament.blueprints.includes('sigil_hammer'))sm.tournament.blueprints.push('sigil_hammer');
  state.notices.unshift('Juara Turnamen Penempaan! Hadiah 180 koin, material langka, 12 reputasi, dan Cetak Biru Palu Sigil.');
 }else if(winner){
  state.coins+=Math.max(0,entrants.findIndex(x=>x.player)>=0?45:0);
  if(player)state.notices.unshift('Turnamen Penempaan dimenangkan '+winner.name+'. Karyamu tetap mendapat pengalaman kompetisi.');
  if(winner.npc){winner.npc.marketMastery=(winner.npc.marketMastery||0)+10;winner.npc.marketReputation=(winner.npc.marketReputation||0)+4;}
 }else state.notices.unshift('Turnamen Penempaan Akademi selesai tanpa peserta pemain.');
 sm.tournament.history.unshift({day:state.day,winner:winner?.name||'Tidak ada',score:winner?.score||0,playerWon:won,playerEntry:player?.itemName||''});
 sm.tournament.history=sm.tournament.history.slice(0,8);sm.tournament.lastRunDay=state.day;sm.tournament.nextDay=state.day+7;sm.tournamentEntry=null;saveGame();
}
function ensureForgeGuild(){
 state.forgeGuild={name:'Serikat Palu Arkanum',founded:false,level:1,reputation:0,treasury:0,members:[],contracts:[],history:[],rivals:[{name:'Ordo Tempa Bara',score:0},{name:'Koven Kristal',score:0},{name:'Serikat Rune Senja',score:0}],...(state.forgeGuild||{})};
 const g=state.forgeGuild;g.contracts=g.contracts||[];g.members=g.members||[];g.history=g.history||[];g.rivals=g.rivals||[];
 return g;
}
function forgeGuildCreate(){
 const g=ensureForgeGuild();if(g.founded)return addNotice('Kamu sudah mendirikan guild penempa.');
 if(state.coins<250)return addNotice('Mendirikan guild membutuhkan 250 koin.');
 const field=app.querySelector('[data-forge-guild-name]'),name=(field?.value||'Serikat Palu Arkanum').trim().slice(0,28);
 if(!name)return addNotice('Masukkan nama guild terlebih dahulu.');
 state.coins-=250;g.name=name;g.founded=true;g.treasury=0;g.reputation=5;g.history.unshift({day:state.day,event:'Guild didirikan'});saveGame();render();addNotice('Guild '+name+' resmi didirikan!');
}
function forgeGuildRecruit(){
 const g=ensureForgeGuild();if(!g.founded)return addNotice('Dirikan guild terlebih dahulu.');
 if(g.members.length>=3)return addNotice('Guild sudah mencapai batas 3 anggota NPC.');
 if(state.coins<80)return addNotice('Merekrut anggota membutuhkan 80 koin.');
 const candidate=state.npcs.find(n=>!n.isTeacher&&!n.graduated&&!g.members.includes(n.name)&&!n.forgeGuild);
 if(!candidate)return addNotice('Belum ada NPC yang tersedia untuk direkrut.');
 state.coins-=80;g.members.push(candidate.name);candidate.forgeGuild=g.name;g.reputation+=2;g.history.unshift({day:state.day,event:candidate.name+' bergabung'});saveGame();render();addNotice(candidate.name+' bergabung sebagai penempa guild!');
}
function forgeGuildGenerateContract(){
 const g=ensureForgeGuild();if(!g.founded||g.contracts.some(x=>x.status==='open')||state.day%3!==0)return;
 const customers=['Penjelajah Dungeon','Kapten Duel Akademi','Penjaga Perpustakaan','Kolektor Kristal','Siswa Tahun Ketiga'];
 const slots=['weapon','armor','robe','accessory'],tiers=['Uncommon','Rare','Epic','Legendary'];
 const tier=tiers[Math.min(3,Math.floor((g.level-1)/2))],slot=slots[Math.floor(Math.random()*slots.length)];
 const reward=100+g.level*35+Math.floor(Math.random()*70);
 g.contracts.unshift({id:'guild_contract_'+state.day,customer:customers[Math.floor(Math.random()*customers.length)],slot,minRarity:tier,reward,bonus:Math.round(reward*.3),status:'open',day:state.day});
 g.contracts=g.contracts.slice(0,8);
}
function forgeGuildDaily(){
 const g=ensureForgeGuild();
 if(!g.founded)return;
 forgeGuildGenerateContract();
 g.rivals.forEach(r=>{r.score+=(4+Math.floor(Math.random()*8));if(Math.random()<.18)r.score+=8;});
 if(g.members.length){g.reputation+=Math.min(2,g.members.length);g.treasury+=g.members.length*3;}
 g.level=Math.min(10,1+Math.floor(g.reputation/25));
}
function forgeGuildFulfil(){
 const g=ensureForgeGuild(),contract=g.contracts.find(x=>x.id===app.querySelector('[data-guild-contract]')?.value&&x.status==='open');
 const item=state.gearBag.find(x=>x.id===app.querySelector('[data-guild-item]')?.value&&x.craftedByPlayer);
 if(!contract)return addNotice('Pilih kontrak guild yang masih aktif.');
 if(!item)return addNotice('Pilih perlengkapan hasil tempa milikmu.');
 const rank=gearRarities.findIndex(x=>x.name===item.rarity),required=gearRarities.findIndex(x=>x.name===contract.minRarity);
 if(item.slot!==contract.slot||rank<required)return addNotice('Perlengkapan belum memenuhi jenis slot atau kualitas kontrak.');
 state.gearBag=state.gearBag.filter(x=>x.id!==item.id);state.coins+=contract.reward+contract.bonus;g.treasury+=Math.round(contract.reward*.15);g.reputation+=8;g.level=Math.min(10,1+Math.floor(g.reputation/25));
 contract.status='fulfilled';contract.item=item.name;contract.fulfilledDay=state.day;g.history.unshift({day:state.day,event:'Kontrak '+contract.customer+' diselesaikan: '+item.name});g.history=g.history.slice(0,10);smithingAddXp(28);saveGame();render();addNotice('Kontrak guild selesai! Kamu menerima '+(contract.reward+contract.bonus)+' koin.');
}
function forgeGuildPanel(){
 const g=ensureForgeGuild(),items=state.gearBag.filter(x=>x.craftedByPlayer),open=g.contracts.filter(x=>x.status==='open');
 if(!g.founded)return '<section class="smith-panel forge-guild"><div class="smith-head"><div><small>USAHA & ORGANISASI PENEMPA</small><h3>Guild Penempa</h3></div><b>250 koin</b></div><p>Dirikan serikat sendiri, rekrut hingga tiga penempa NPC, dan ambil kontrak perlengkapan dari berbagai tokoh akademi.</p><input data-forge-guild-name maxlength="28" placeholder="Nama guild penempamu"><button class="smith-work" data-forge-guild-create>Dirikan Guild · 250 koin</button></section>';
 return '<section class="smith-panel forge-guild"><div class="smith-head"><div><small>GUILD PENEMPA · LEVEL '+g.level+'</small><h3>⚒ '+g.name+'</h3><small>Reputasi '+g.reputation+' · Kas guild '+g.treasury+' koin</small></div><b>'+g.members.length+'/3 anggota</b></div><p>Anggota: '+(g.members.join(' · ')||'Belum ada anggota')+'</p><button class="smith-work" data-forge-guild-recruit '+(g.members.length>=3?'disabled':'')+'>Rekrut penempa NPC · 80 koin</button><div class="smith-upgrades"><b>Papan kontrak</b>'+(open.length?open.map(x=>'<article class="smith-recipe"><div><b>'+x.customer+'</b><small>'+x.slot+' · Minimal '+x.minRarity+'</small><small>Upah '+x.reward+' + bonus '+x.bonus+' koin</small></div></article>').join(''):'<small>Belum ada kontrak aktif. Kontrak baru muncul setiap tiga hari.</small>')+(open.length?'<label class="smith-target-label">Pilih kontrak <select data-guild-contract>'+open.map(x=>'<option value="'+x.id+'">'+x.customer+' · '+x.minRarity+'</option>').join('')+'</select></label><label class="smith-target-label">Pilih perlengkapan <select data-guild-item><option value="">Pilih karya tempa</option>'+items.map(x=>'<option value="'+x.id+'">'+x.name+' · '+x.rarity+' · '+x.slot+'</option>').join('')+'</select></label><button class="smith-work" data-forge-guild-fulfil>Selesaikan kontrak</button>':'')+'</div><div class="smith-upgrades"><b>Persaingan guild</b>'+g.rivals.map(r=>'<div class="smith-item"><span>'+r.name+'<small>Pengaruh '+r.score+'</small></span></div>').join('')+'</div><div class="smith-upgrades"><b>Aktivitas guild</b>'+(g.history.slice(0,5).map(x=>'<div class="smith-item"><span>Hari '+x.day+' · '+x.event+'</span></div>').join('')||'<small>Belum ada aktivitas.</small>')+'</div></section>';
}
function smithingTournamentPanel(){
 const sm=state.smithing,t=sm.tournament||{nextDay:7,history:[],wins:0},items=state.gearBag.filter(x=>x.craftedByPlayer),entry=sm.tournamentEntry;
 return '<section class="smith-panel smith-tournament"><div class="smith-head"><div><small>KOMPETISI PEKANAN</small><h3>Turnamen Penempaan Akademi</h3></div><b>🏆 '+(t.wins||0)+' kemenangan</b></div><p>Daftarkan satu karya tempa. Juri menilai kelangkaan, atribut, kualitas hasil, upgrade, dan kemampuan penempa. Pendaftaran gratis? Tidak — biaya masuk 30 koin. Karya tidak dikonsumsi.</p><div class="smith-materials"><b>Turnamen berikutnya: Hari '+(t.nextDay||7)+'</b><span>Hadiah juara: 180 koin · Esensi Kuno · 3 Pecahan Kristal · 12 reputasi</span><span>Bonus cetak biru eksklusif Palu Sigil untuk juara.</span></div>'+(entry?'<p class="tournament-entry">Karya terdaftar: <b>'+entry.itemName+'</b> · '+entry.rarity+' · Skor '+entry.score+'</p>':'<label class="smith-target-label">Pilih karya untuk dilombakan <select data-tournament-item><option value="">Pilih perlengkapan</option>'+items.map(x=>'<option value="'+x.id+'">'+x.name+' · '+x.rarity+'</option>').join('')+'</select></label><button class="smith-work" data-tournament-submit>Daftarkan karya · 30 koin</button>')+'<div class="smith-upgrades"><b>Riwayat turnamen</b>'+(t.history||[]).map(x=>'<div class="smith-item"><span>Hari '+x.day+' · '+x.winner+'<small>Skor '+x.score+(x.playerWon?' · JUARA':'')+'</small></span></div>').join('')||'<small>Belum ada turnamen yang selesai.</small>'+'</div></section>';
}
function smithingPanel(mode){
 const sm=state.smithing,materials=Object.entries(state.materials).filter(([,v])=>v>0).map(([k,v])=>'<span>'+k.replace(/[A-Z]/g,' function dropDungeonGear(monster,floor,elite=false,boss=false){')+': '+v+'</span>').join('');
 const items=state.gearBag.filter(x=>x.craftedByPlayer);
 if(mode==='forge')return '<section class="smith-panel"><div class="smith-head"><div><small>PROFESI SAMPINGAN</small><h3>Penempa Akademi · Level '+sm.level+'</h3><small>Gelar: '+smithingRank(sm.mastery)+' · Reputasi '+(sm.mastery||0)+' · Karya agung '+(sm.masterpieces||0)+'</small></div><b>'+sm.xp+'/'+(sm.level*100)+' XP</b></div><p>Murid maupun alumni dapat bekerja, menempa, dan mengembangkan perlengkapan sendiri. Hasil tiap penempaan memiliki atribut unik; target kualitas tidak selalu tercapai.</p><div class="smith-materials"><b>Bahan tersedia</b>'+(materials||'<span>Belum ada bahan. Kumpulkan dari dungeon.</span>')+'</div><button class="smith-work" data-smith-action="work">⚒ Ambil shift kerja · 2 jam</button><div class="smith-recipes">'+smithRecipes.filter(r=>(r.masteryRequired||0)<=(sm.mastery||0)).map(r=>'<article class="smith-recipe"><div><b>'+r.icon+' '+r.name+'</b><small>'+r.desc+'</small><small>Bahan: '+Object.entries(r.cost).map(([k,v])=>k+' '+v).join(' · ')+'</small><label class="smith-target-label">Target kualitas <select data-smith-target="'+r.id+'"><option>Otomatis</option><option>Common</option><option>Uncommon</option><option>Rare</option><option>Epic</option><option>Legendary</option><option>Mythical</option></select></label></div><button data-smith-craft="'+r.id+'">Tempa</button></article>').join('')+'</div><div class="smith-upgrades"><b>Upgrade perlengkapan buatanmu</b>'+(items.map(x=>'<div class="smith-item"><span>'+x.name+' · +'+(x.upgradeLevel||0)+' · '+x.rarity+'<small>Atribut: '+Object.entries(x.bonus||{}).map(([k,v])=>k+' +'+v).join(' · ')+'</small></span><button data-smith-upgrade="'+x.id+'">Upgrade</button></div>').join('')||'<small>Belum ada perlengkapan buatan sendiri di tas.</small>')+'</div>'+smithingTournamentPanel()+forgeGuildPanel()+smithingEnchantPanel()+forgeMaterialMarketPanel()+'</section>';
 return '<section class="smith-panel"><div class="smith-head"><div><small>ETALASE PERLENGKAPAN</small><h3>Toko Perlengkapan</h3></div><b>'+items.length+' barang</b></div><p>Jual perlengkapan hasil karyamu. Harga meningkat sesuai kualitas, level upgrade, dan keahlian menempa.</p>'+(items.map(x=>'<article class="smith-recipe"><div><b>'+x.icon+' '+x.name+'</b><small>'+x.rarity+' · '+x.slot+' · Upgrade +'+(x.upgradeLevel||0)+'</small><small>Harga jual: '+smithingSellValue(x)+' koin</small></div><button data-smith-sell="'+x.id+'">Jual</button></article>').join('')||'<p class="academy-empty">Belum ada perlengkapan buatan sendiri untuk dijual.</p>')+'</section>';
}
function dropDungeonGear(monster,floor,elite=false,boss=false){const tier=rollGearRarity(boss?4:elite?2:0);const slots=['weapon','armor','robe','accessory'],slot=slots[Math.floor(Math.random()*slots.length)];const templates={weapon:[['Pedang Rune','⚔',{power:5,accuracy:2}],['Tongkat Astral','⚚',{power:3,control:4,mana:5}],['Belati Pemburu','†',{power:4,control:3,accuracy:3}]],armor:[['Zirah Penjaga','⬡',{defense:6,health:10}],['Pelindung Rune','◈',{defense:4,mana:8,accuracy:2}]],robe:[['Jubah Arkanum','♜',{defense:3,knowledge:3,mana:8}],['Mantel Penjelajah','♟',{defense:4,control:3,health:5}]],accessory:[['Cincin Resonansi','◇',{accuracy:3,knowledge:2}],['Jimat Vital','♡',{health:10,defense:2}],['Liontin Fokus','✧',{control:3,mana:6}]]};const base=templates[slot][Math.floor(Math.random()*templates[slot].length)],mult=tier.mult,bonus={};Object.entries(base[2]).forEach(([k,v])=>bonus[k]=Math.max(1,Math.round(v*mult)));const specialPool=[{id:'lifesteal',label:'Menyerap 4% kerusakan sebagai HP'},{id:'manaReturn',label:'Peluang 12% mengembalikan 3 mana'},{id:'ward',label:'Mengurangi 6% kerusakan dungeon'},{id:'treasure',label:'Peluang 10% mendapat kristal bonus'}];const special=tier.name==='Legendary'||tier.name==='Mythical'?specialPool[Math.floor(Math.random()*specialPool.length)]:null;const item={id:'drop_'+floor+'_'+Date.now()+'_'+Math.floor(Math.random()*9999),name:tier.name+' '+base[0],slot,icon:base[1],rarity:tier.name,bonus,desc:'Perlengkapan hasil jatuhan '+monster+' dari dungeon lantai '+floor+'.',...(special?{special:special.id,specialLabel:special.label}:{})};addGear(item);return item;}
state.dungeonParty={members:[],runs:0,assists:0,...(state.dungeonParty||{})};
state.dungeonGuild={founded:false,name:'',level:1,reputation:0,members:[],points:0,week:Math.floor((state.day-1)/7),mission:null,history:[],rivals:[{name:'Penjaga Fajar',points:18},{name:'Serikat Taring Kelam',points:14},{name:'Ordo Kristal',points:11}],...(state.dungeonGuild||{})};state.dungeonGuild.members=state.dungeonGuild.members||[];state.dungeonGuild.history=state.dungeonGuild.history||[];state.dungeonGuild.rivals=state.dungeonGuild.rivals||[];
state.dungeonProgress.hp=Number(state.dungeonProgress.hp||100);state.dungeonProgress.battle=state.dungeonProgress.battle||null;state.dungeonProgress.log=state.dungeonProgress.log||'Jelajahi lorong untuk menemukan peti dan monster.';state.dungeonProgress.map=state.dungeonProgress.map||{x:1,y:3,chest:false};state.student.duelWins=Number(state.student.duelWins||0);state.npcs.forEach(n=>{n.duelWins=Number(n.duelWins||0);});
const npcProfiles={Leon:['Kompetitif','Mencari teman latihan','Laki-laki'],Elena:['Kutu Buku','Membahas buku mantra','Perempuan'],Darius:['Pendiam','Mengamati sekitar','Laki-laki'],Mira:['Ramah','Senang bertemu teman','Perempuan'],Kael:['Ambisius','Ingin menjadi penyihir hebat','Laki-laki']};
const npcAmbitionDefaults={Leon:'duel_champion',Elena:'magic_researcher',Darius:'dungeon_explorer',Mira:'potion_expert',Kael:'elemental_master'};
const npcAmbitions={elemental_master:{label:'Menjadi penyihir elemen terkuat',focus:'training'},duel_champion:{label:'Menjadi juara duel akademi',focus:'duel'},magic_researcher:{label:'Menjadi peneliti sihir',focus:'study'},potion_expert:{label:'Menjadi ahli ramuan',focus:'alchemy'},dungeon_explorer:{label:'Menjadi penjelajah dungeon',focus:'dungeon'},future_teacher:{label:'Menjadi pengajar akademi',focus:'mentor'}};
function npcAmbitionLabel(n){return npcAmbitions[n.ambition]?.label||'Menemukan cita-cita';}
function npcAmbitionStage(n){const p=Number(n.ambitionProgress||0);return p>=20?'Calon profesional':p>=10?'Berkembang':p>=4?'Mulai menekuni':'Baru memulai';}
function recordNpcAmbition(n,place){
 const a=n.ambition;if(!a)return;
 const relevant={elemental_master:['training'],duel_champion:['training','duel'],magic_researcher:['library','class'],potion_expert:['library','canteen'],dungeon_explorer:['training','duel'],future_teacher:['library','class']}[a]||[];
 if(!relevant.includes(place))return;
 n.ambitionProgress=(Number(n.ambitionProgress)||0)+1;
 n.ambitionHistory=n.ambitionHistory||[];
 const stage=npcAmbitionStage(n);
 if(stage!==n.ambitionStage){n.ambitionStage=stage;n.ambitionHistory.unshift({day:state.day,stage});n.ambitionHistory=n.ambitionHistory.slice(0,6);}
}
state.npcs.forEach(n=>{const profile=npcProfiles[n.name];if(profile){n.personality=n.personality||profile[0];n.socialNote=n.socialNote||profile[1];n.gender=n.gender||profile[2];}n.ambition=n.ambition||npcAmbitionDefaults[n.name]||(n.personality==='Kutu Buku'?'magic_researcher':n.personality==='Kompetitif'?'duel_champion':n.personality==='Ambisius'?'elemental_master':'future_teacher');n.ambitionProgress=Number(n.ambitionProgress||0);n.ambitionStage=n.ambitionStage||npcAmbitionStage(n);n.grade=Math.max(1,Math.min(3,Number(n.grade||1)));n.power=Number(n.power||18);n.knowledge=Number(n.knowledge||12);n.control=Number(n.control||10);n.accuracy=Number(n.accuracy||9);n.defense=Number(n.defense||8);n.level=Number(n.level||1);n.academic=n.academic||{lastStudySlot:'',lastTrainingSlot:'',gradeSince:state.day,studyHours:0,trainingHours:0};n.academic.gradeSince=Number(n.academic.gradeSince||state.day);n.graduated=!!n.graduated;n.career=n.career||'';n.needs={hunger:72,energy:78,fun:65,stress:18,health:100,...(n.needs||{})};});
function academyClassId(element,grade){return (element||'Api')+'-'+(Number(grade)||1);}
function academyCurriculum(element,grade){
 const core=[element+' · Teori Dasar',element+' · Kendali Mana','Pertahanan Sihir','Sejarah & Etika Sihir'];
 return Number(grade)>=3?core.concat(['Strategi Duel','Riset Mantra Lanjutan']):Number(grade)===2?core.concat(['Kombinasi Mantra']):core;
}
function ensureAcademicRecord(person){
 person.schoolRecord=person.schoolRecord||{attendance:0,lessons:0,marks:{},history:[]};
 person.schoolRecord.marks=person.schoolRecord.marks||{};
 person.schoolRecord.history=person.schoolRecord.history||[];
 return person.schoolRecord;
}
function recordAcademicAttendance(person,subject,slot,score){
 const record=ensureAcademicRecord(person);
 record.attendance=(record.attendance||0)+1;record.lessons=(record.lessons||0)+1;
 record.marks[subject]=Math.min(100,Math.round(((Number(record.marks[subject])||60)+score)/2));
 record.history.unshift({day:state.day,subject,score:Math.round(score)});record.history=record.history.slice(0,12);
 record.lastSlot=slot;
}
function npcAcademicRecord(n,place){
 if(n.graduated||!['class','library','training'].includes(place))return;
 const slot=state.day+'-'+state.hour,key=place==='training'?'lastTrainingSlot':'lastStudySlot';
 if(n.academic[key]===slot)return;n.academic[key]=slot;
 if(place==='class'){
  const subject=academyCurriculum(n.element,n.grade)[0];
  recordAcademicAttendance(n,subject,slot,Math.min(100,40+(n.knowledge||0)*.45+(n.accuracy||0)*.2));
 }else if(place==='training'){
  n.academic.trainingHours=(n.academic.trainingHours||0)+1;n.power+=1;n.control+=1;n.accuracy+=0.5;n.defense+=0.25;
 }else{n.academic.studyHours=(n.academic.studyHours||0)+1;n.knowledge+=1;}
 n.level=Math.min(99,n.level+0.15);
}
function npcAcademicRequirements(grade){return grade===1?{power:25,knowledge:20,control:18,accuracy:15,defense:15}:grade===2?{power:40,knowledge:35,control:30,accuracy:28,defense:28}:{power:60,knowledge:55,control:45,accuracy:42,defense:42};}
function npcMeetsAcademicRequirements(n,req){return Object.keys(req).every(k=>Number(n[k]||0)>=req[k]);}
function recordNpcLifeEvent(n,title,detail){
 n.lifeStory=n.lifeStory||[];n.lifeStory.unshift({day:state.day,title,detail});n.lifeStory=n.lifeStory.slice(0,12);
 n.academicHistory=n.academicHistory||[];n.academicHistory.unshift({day:state.day,title,detail});n.academicHistory=n.academicHistory.slice(0,10);
}
function evaluateNpcAcademicProgress(){
 state.npcs.forEach(n=>{
  if(n.graduated)return;
  const daysInGrade=state.day-Number(n.academic?.gradeSince||state.day),req=npcAcademicRequirements(n.grade);
  if(npcMeetsAcademicRequirements(n,req)&&daysInGrade>=3&&n.grade<3){
   const previous=n.grade;n.grade++;n.academic.gradeSince=state.day;n.academic.lastPromotionDay=state.day;
   recordNpcLifeEvent(n,'Naik ke kelas '+n.grade,'Lulus ujian akademi dari kelas '+previous+'.');n.ambitionProgress=Math.min(20,(n.ambitionProgress||0)+3);
   if(n.grade===3)n.socialNote='Mempersiapkan ujian kelulusan';
  }else if(n.grade===3&&daysInGrade>=5&&npcMeetsAcademicRequirements(n,npcAcademicRequirements(3))){
   n.graduated=true;n.graduationDay=state.day;recordNpcLifeEvent(n,'Lulus Akademi Arcanum','Berhasil menyelesaikan pendidikan tingkat tiga.');
   n.career=n.ambition==='future_teacher'||(n.growthTraits||[]).includes('scholar')?'Guru Magang':'Alumni Akademi';
   if(n.career==='Guru Magang'){n.ambitionProgress=20;n.ambitionStage='Calon profesional';n.teacherSince=state.day;n.teacherDays=0;n.teacherSubject=npcTeacherSubject(n);n.teacherClasses=0;n.teacherStudents=0;}
   n.socialNote=n.career==='Guru Magang'?'Memulai karier sebagai guru magang':'Telah lulus dan menjadi alumni';
  }
 });
}

function saveGame(){try{localStorage.setItem('arcanum-save-v1',JSON.stringify({day:state.day,hour:state.hour,minute:state.minute,coins:state.coins,gems:state.gems,energy:state.energy,mana:state.mana,hunger:state.hunger,mood:state.mood,student:state.student,appearance:state.appearance,npcs:state.npcs,inventory:state.inventory,gearBag:state.gearBag,equipment:state.equipment,materials:state.materials,potions:state.potions,potionQuality:state.potionQuality,discoveredAlchemy:state.discoveredAlchemy,alchemyBuffs:state.alchemyBuffs,quest:state.quest,weather:state.weather,player:state.player,socialTick:state.socialTick,bonds:state.bonds,romances:state.romances,giftHistory:state.giftHistory,talkHistory:state.talkHistory,playerPartner:state.playerPartner,coupleLife:state.coupleLife,npcCouples:state.npcCouples,jealousy:state.jealousy,eventHistory:state.eventHistory,socialEvents:state.socialEvents,socialEventTick:state.socialEventTick,championship:state.championship,dungeonProgress:state.dungeonProgress,dungeonOutbreak:state.dungeonOutbreak,academyDefense:state.academyDefense,academyExpansion:state.academyExpansion,academyFinance:state.academyFinance,academyAdmissions:state.academyAdmissions,academyLife:state.academyLife,academyFamily:state.academyFamily,academyCalendar:state.academyCalendar,townLife:state.townLife,dungeonParty:state.dungeonParty,dungeonGuild:state.dungeonGuild,territoryWar:state.territoryWar,dungeonJournal:state.dungeonJournal,studentLife:state.studentLife,academyOps:state.academyOps,smithing:state.smithing,forgeGuild:state.forgeGuild,materialMarket:state.materialMarket,playerShop:state.playerShop,npcMarket:state.npcMarket}))}catch(e){}}
const rooms=[
 {title:'Aula Utama',sub:'Resepsionis, ruang guru & kantor kepala sekolah',icon:'✦',color:'#c6a36e',kind:'lobby',desc:'Jantung akademi. Siswa berkumpul, menerima pengumuman, dan menemui staf sekolah.',activities:[['Sapa resepsionis','social'],['Temui kepala sekolah','headmaster']]},
 {title:'Gedung Api',sub:'Kelas, latihan, perpustakaan dan fasilitas elemen Api',icon:'♨',color:'#d97757',kind:'fire',desc:'Gedung Api memiliki ruang kelas hangat, aula latihan, perpustakaan elemen, dan fasilitas siswa.',activities:[['Latihan sihir Api','train'],['Pelajaran elemen Api','lesson'],['Belajar teori Api','study']]},
 {title:'Ruang Guru',sub:'Ruang kerja dan konsultasi para pengajar',icon:'♙',color:'#b9a47b',kind:'staff',desc:'Tempat para pengajar menyiapkan pelajaran dan memberi arahan kepada siswa.',activities:[['Konsultasi dengan guru','headmaster'],['Diskusi pelajaran','lesson']]},
 {title:'Toilet Gedung Utama',sub:'Fasilitas umum akademi',icon:'♧',color:'#8ba9a7',kind:'toilet',desc:'Fasilitas kebersihan di gedung utama.',activities:[['Segarkan diri','relax']]},
 {title:'Kantor Kepala Sekolah',sub:'Administrasi dan pertemuan resmi',icon:'✧',color:'#c6a36e',kind:'office',desc:'Kantor kepala sekolah untuk pengumuman, arahan, dan urusan akademi.',activities:[['Temui kepala sekolah','headmaster']]},
 {title:'Asrama Putra',sub:'Asrama khusus siswa laki-laki',icon:'⌂',color:'#7894ad',kind:'dorm-boys',desc:'Asrama putra dengan kamar tidur, kamar mandi, ruang TV, dan ruang santai.',activities:[['Tidur dan pulihkan diri','rest'],['Bersantai di ruang bersama','relax']]},
 {title:'Asrama Putri',sub:'Asrama khusus siswi perempuan',icon:'⌂',color:'#b78da9',kind:'dorm-girls',desc:'Asrama putri dengan kamar tidur, kamar mandi, ruang TV, dan ruang santai.',activities:[['Tidur dan pulihkan diri','rest'],['Bersantai di ruang bersama','relax']]},
 {title:'Gedung Angin',sub:'Kelas, latihan, perpustakaan dan fasilitas elemen Angin',icon:'〰',color:'#8fc5a1',kind:'wind',desc:'Gedung Angin dipenuhi aliran udara, lorong terbuka, dan ruang latihan kecepatan.',activities:[['Latihan sihir Angin','train'],['Pelajaran elemen Angin','lesson'],['Belajar teori Angin','study']]},
 {title:'Gedung Tanah',sub:'Kelas, latihan, perpustakaan dan fasilitas elemen Tanah',icon:'⬟',color:'#b18c63',kind:'earth',desc:'Gedung Tanah memiliki pilar batu, taman mineral, dan ruang latihan pertahanan.',activities:[['Latihan sihir Tanah','train'],['Pelajaran elemen Tanah','lesson'],['Belajar teori Tanah','study']]},
 {title:'Gedung Cahaya',sub:'Kelas, latihan, perpustakaan dan fasilitas elemen Cahaya',icon:'☼',color:'#d9c47e',kind:'light',desc:'Gedung Cahaya diterangi kristal dan rune untuk latihan sihir pemulihan serta fokus.',activities:[['Latihan sihir Cahaya','train'],['Pelajaran elemen Cahaya','lesson'],['Belajar teori Cahaya','study']]},
 {title:'Gedung Bayangan',sub:'Kelas, latihan, perpustakaan dan fasilitas elemen Bayangan',icon:'☾',color:'#8f83b9',kind:'dark',desc:'Gedung Bayangan menjadi tempat mempelajari ilusi, perlindungan, dan kendali energi gelap.',activities:[['Latihan sihir Bayangan','train'],['Pelajaran elemen Bayangan','lesson'],['Belajar teori Bayangan','study']]},
 {title:'Perpustakaan',sub:'Buku mantra dan pengetahuan kuno',icon:'▤',color:'#7f9bba',kind:'library',desc:'Rak-rak buku menyimpan teori sihir, sejarah elemen, dan mantra yang belum kamu kuasai.',activities:[['Baca buku mantra','study'],['Riset sihir','research']]},
 {title:'Asrama',sub:'Kamar tidur dan ruang santai siswa',icon:'⌂',color:'#9b8bb7',kind:'dorm',desc:'Tempat pulang setelah jadwal padat. Istirahat memulihkan energi dan mana.',activities:[['Tidur dan pulihkan diri','rest'],['Bersantai di ruang bersama','relax']]},
 {title:'Arena Duel',sub:'Latihan tanding dan kejuaraan',icon:'⚔',color:'#bd9661',kind:'arena',desc:'Arena resmi untuk menguji kemampuan. Pertandingan menghasilkan koin dan reputasi.',activities:[['Duel latihan','duel'],['Latihan pertahanan','defend']]},
 {title:'Klinik',sub:'Perawatan dan pemulihan siswa',icon:'✚',color:'#83a995',kind:'clinic',desc:'Tabib akademi merawat luka, kelelahan, dan efek samping sihir.',activities:[['Periksa kondisi','clinic'],['Ramuan pemulihan','potion']]},
 {title:'Gedung Air',sub:'Kelas, latihan, perpustakaan dan fasilitas elemen Air',icon:'❋',color:'#69a9c9',kind:'water',desc:'Gedung Air memiliki kolam rune, ruang kelas berpendingin, dan tempat latihan arus sihir.',activities:[['Latihan sihir Air','train'],['Pelajaran elemen Air','lesson'],['Belajar teori Air','study']]},
 {title:'Kelas Air',sub:'Kelas elemen Air',icon:'❋',color:'#69a9c9',kind:'water',desc:'Ruang latihan elemen Air dengan kolam fokus dan rune pengendali arus.',activities:[['Latihan elemen Air','train'],['Pelajaran elemen','lesson']]},
 {title:'Lapangan Terbang',sub:'Latihan terbang sapu sihir',icon:'✧',color:'#91b99b',kind:'flight',desc:'Lapangan terbuka untuk belajar mengendalikan sapu terbang.',activities:[['Latihan terbang','flight'],['Latihan keseimbangan','control']]},
 {title:'Toko Ramuan',sub:'Ramuan energi dan mana',icon:'⚗',color:'#9f91c6',kind:'shop',desc:'Persediaan ramuan untuk membantu perjalananmu di akademi.',activities:[['Beli ramuan energi · 25 koin','buyEnergy'],['Beli ramuan mana · 25 koin','buyMana']]},
 {title:'Bengkel Sihir',sub:'Peralatan dan peningkatan tas',icon:'⚒',color:'#c39a6a',kind:'forge',desc:'Tempat perajin membuat dan memperkuat perlengkapan sihir.',activities:[['Upgrade tas · 80 koin','bag'],['Asah fokus sihir','focus']]},
 {title:'Toko Perlengkapan',sub:'Jual beli perlengkapan buatan pemain',icon:'⚒',color:'#c6a36e',kind:'gearshop',desc:'Etalase akademi untuk menjual perlengkapan hasil karya para penempa.',activities:[['Lihat perlengkapan buatan','social']]},
 {title:'Toko Milik Pemain',sub:'Kelola usaha dan rekrut pegawai',icon:'♙',color:'#d2ad75',kind:'playershop',desc:'Bangun usaha perlengkapan sendiri dan layani pelanggan akademi.',activities:[['Kelola toko','social']]},
 {title:'Kantin Akademi',sub:'Makanan hangat dan meja makan',icon:'♨',color:'#c9a56f',kind:'canteen',desc:'Kantin ramai saat jam istirahat. Makan teratur memulihkan rasa lapar dan menjaga suasana hati.',activities:[['Makan siang · 15 koin','eat'],['Ngobrol sambil makan','social']]},
 {title:'Dungeon Akademi',sub:'Eksplorasi bawah tanah untuk siswa terpilih',icon:'⚑',color:'#786b91',kind:'dungeon',desc:'Dungeon berbahaya dengan monster, harta, dan artefak kuno. Hanya siswa tingkat tiga dalam lima besar peringkat duel yang boleh masuk.',activities:[['Masuki dungeon','dungeon'],['Kembali ke pintu masuk','dungeonReturn']]}
];
function ambitionRoutine(n,slot){
 const a=n.ambition;
 const plans={
  elemental_master:{place:'training',mood:'Mengasah penguasaan elemen',label:'Latihan khusus elemen'},
  duel_champion:{place:slot==='class'?'class':'training',mood:'Mengejar gelar juara duel',label:slot==='class'?'Mempelajari teori duel':'Latihan teknik duel'},
  magic_researcher:{place:'library',mood:'Meneliti teori sihir',label:'Riset sihir dan mantra'},
  potion_expert:{place:'library',mood:'Mempelajari formula ramuan',label:'Riset formula ramuan'},
  dungeon_explorer:{place:'training',mood:'Mempersiapkan ekspedisi dungeon',label:'Latihan untuk ekspedisi dungeon'},
  future_teacher:{place:slot==='class'?'class':'library',mood:'Mendalami ilmu untuk mengajar',label:slot==='class'?'Mengamati metode kelas':'Mempelajari materi pengajaran'}
 };
 const p=plans[a];if(!p)return null;
 return {...p,y:p.place==='training'?1:p.place==='class'?0:2,goal:p.place==='training'?.72:p.place==='class'?.3:.7};
}
function npcTeacherSubject(n){
 const ambition=n.ambition;
 if(ambition==='potion_expert')return 'Alkimia';
 if(ambition==='duel_champion')return 'Duel & Pertahanan';
 if(ambition==='dungeon_explorer')return 'Dungeon & Monster';
 if(ambition==='magic_researcher')return 'Teori Sihir';
 return n.element||'Api';
}
function teacherElementKey(subject){
 const map={Api:'fire',Air:'water',Angin:'wind',Tanah:'earth',Cahaya:'light',Bayangan:'dark'};
 return map[subject]||null;
}
function teacherSubjectMatchesStudent(teacher,student){
 const subject=teacher.teacherSubject||teacher.element;
 if(['Duel & Pertahanan','Alkimia & Ramuan','Dungeon & Monster','Teori Sihir'].includes(subject))return true;
 return student.element===subject;
}
function teacherScheduleFor(n){
 const subject=n.teacherSubject||n.element||'Teori Sihir',elemental=['Api','Air','Angin','Tanah','Cahaya','Bayangan'].includes(subject);
 const room=elemental?subject:'Aula Utama';
 return [
  {start:6,end:8,place:'library',title:'Persiapan materi',room:'Perpustakaan guru'},
  {start:8,end:10,place:'class',title:'Pelajaran '+subject,room:'Kelas '+room},
  {start:10,end:12,place:'class',title:'Diskusi & penilaian '+subject,room:'Kelas '+room},
  {start:12,end:14,place:'canteen',title:'Istirahat makan siang',room:'Kantin'},
  {start:14,end:16,place:'training',title:'Praktik terbimbing '+subject,room:elemental?'Ruang latihan '+room:'Arena latihan'},
  {start:16,end:17,place:'library',title:'Konsultasi & koreksi tugas',room:'Perpustakaan guru'},
  {start:17,end:19,place:'library',title:'Evaluasi perkembangan siswa',room:'Ruang guru'},
  {start:19,end:22,place:'dorm',title:'Waktu pribadi',room:'Asrama staf'},
  {start:22,end:24,place:'dorm',title:'Istirahat malam',room:'Asrama staf'},
  {start:0,end:6,place:'dorm',title:'Istirahat malam',room:'Asrama staf'}
 ];
}
function npcTeacherRoutine(n){
 const slot=teacherScheduleFor(n).find(x=>state.hour>=x.start&&state.hour<x.end)||teacherScheduleFor(n)[0];
 const poses={class:{y:0,goal:.3},training:{y:1,goal:.72},library:{y:2,goal:.7},canteen:{y:3,goal:.5},dorm:{y:3,goal:.5}};
 return {mood:slot.title,y:poses[slot.place].y,goal:poses[slot.place].goal,place:slot.place,label:slot.title+' · '+slot.room,teacher:true,teacherRoom:slot.room};
}
function recordTeacherBond(student,teacher,amount=1){
 student.teacherBonds=student.teacherBonds||{};student.teacherBonds[teacher.name]=(student.teacherBonds[teacher.name]||0)+amount;
 const best=Object.entries(student.teacherBonds).sort((a,b)=>b[1]-a[1])[0];if(best&&best[1]>=2)student.favoriteTeacher=best[0];
}
function npcSocialGroup(n){
 const p=n.personality||'';
 if(['Kompetitif','Ambisius'].includes(p)||n.ambition==='duel_champion'||n.ambition==='elemental_master')return 'Ordo Kompetitif';
 if(['Kutu Buku'].includes(p)||n.ambition==='magic_researcher'||n.ambition==='future_teacher')return 'Lingkar Cendekia';
 if(['Ramah'].includes(p)||n.ambition==='potion_expert')return 'Klub Sosial';
 if(['Pendiam'].includes(p)||n.ambition==='dungeon_explorer')return 'Penjelajah Senyap';
 return 'Perkumpulan Arcanum';
}
function ensureNpcSocialLife(){
 state.academyOps=state.academyOps||{};const ops=state.academyOps;
 ops.socialGroups=ops.socialGroups||{};ops.classLeadership=ops.classLeadership||{};
 state.npcs.forEach(n=>{if(n.graduated)return;n.socialGroup=n.socialGroup||npcSocialGroup(n);n.groupHistory=n.groupHistory||[];n.peerBonds=n.peerBonds||{};});
}
function updateNpcSocialLife(){
 ensureNpcSocialLife();const ops=state.academyOps;
 if(state.hour===7&&ops.lastClassDutyDay!==state.day){
  ops.lastClassDutyDay=state.day;
  Object.entries(ops.classLeadership).forEach(([grade,roles])=>{
   const leader=state.npcs.find(n=>n.name===roles.leader&&!n.graduated),deputy=state.npcs.find(n=>n.name===roles.deputy&&!n.graduated);
   [leader,deputy].filter(Boolean).forEach((n,index)=>{n.classDuty={day:state.day,role:index?'Wakil ketua kelas':'Ketua kelas',task:'Membantu persiapan kelas'};n.socialNote=n.classDuty.role+' membantu persiapan kelas';
    const classmates=state.npcs.filter(x=>!x.graduated&&(x.grade||1)===Number(grade)&&x!==n);classmates.forEach(x=>{x.needs=x.needs||{};x.needs.stress=Math.max(0,(x.needs.stress||20)-.4);});
    ops.classDuties=ops.classDuties||[];ops.classDuties.unshift({day:state.day,grade:Number(grade),student:n.name,role:n.classDuty.role});ops.classDuties=ops.classDuties.slice(0,20);
   });
  });
 }
 if(state.hour===18&&ops.lastSocialDay!==state.day){
  ops.lastSocialDay=state.day;
  const students=state.npcs.filter(n=>!n.graduated);
  students.forEach(n=>{
   const peers=students.filter(x=>x!==n);
   const candidates=peers.map(x=>({n:x,score:(n.peerBonds[x.name]||0)+(n.element===x.element?2:0)+(n.personality===x.personality?1:0)+(n.friend||0)/30})).sort((a,b)=>b.score-a.score);
   const peer=candidates[0]?.n;
   if(peer){n.peerBonds[peer.name]=(n.peerBonds[peer.name]||0)+1;peer.peerBonds[n.name]=(peer.peerBonds[n.name]||0)+1;
    n.groupAffinity=n.groupAffinity||{};n.groupAffinity[peer.socialGroup]=(n.groupAffinity[peer.socialGroup]||0)+1;
    const current=n.groupAffinity[n.socialGroup]||0,alternatives=Object.entries(n.groupAffinity).sort((a,b)=>b[1]-a[1]),next=alternatives[0];
    if(next&&next[0]!==n.socialGroup&&next[1]>=current+3&&state.day-(n.lastGroupChangeDay||0)>=7){const previous=n.socialGroup;n.socialGroup=next[0];n.lastGroupChangeDay=state.day;n.groupHistory.unshift({day:state.day,from:previous,to:next[0]});n.groupHistory=n.groupHistory.slice(0,6);recordNpcLifeEvent(n,'Bergabung dengan kelompok baru','Meninggalkan '+previous+' dan bergabung dengan '+next[0]+' karena semakin dekat dengan anggotanya.');}
    if(n.peerBonds[peer.name]>=4&&!(n.friends||[]).includes(peer.name)){n.friends=n.friends||[];n.friends.push(peer.name);n.friends=n.friends.slice(-5);recordNpcLifeEvent(n,'Persahabatan semakin dekat','Semakin akrab dengan '+peer.name+'.');}
   }
   const group=n.socialGroup,grp=ops.socialGroups[group]=ops.socialGroups[group]||{points:0,members:[]};grp.members=students.filter(x=>x.socialGroup===group).map(x=>x.name);
   if(['dorm','canteen','library'].includes(n.activityPlace))grp.points+=1;
  });
  const groups=Object.entries(ops.socialGroups).filter(([,g])=>g.members.length).sort((a,b)=>b[1].points-a[1].points);
  if(groups.length>1){const [lead,runner]=groups;ops.groupRivalry={day:state.day,leaders:[lead[0],runner[0]],scoreGap:lead[1].points-runner[1].points};}
 }
 if(state.day%7===0&&state.hour===0&&ops.lastClassElectionDay!==state.day){
  ops.lastClassElectionDay=state.day;
  [1,2,3].forEach(grade=>{
   const eligible=state.npcs.filter(n=>!n.graduated&&(n.grade||1)===grade);
   if(!eligible.length)return;
   const ranked=eligible.map(n=>({n,score:(n.peerBonds?Object.values(n.peerBonds).reduce((a,b)=>a+b,0):0)+(n.memory?.talks||0)*2+(n.knowledge||0)*.25+(n.personality==='Ramah'?5:0)})).sort((a,b)=>b.score-a.score);
   const old=ops.classLeadership[grade],leader=ranked[0]?.n,deputy=ranked[1]?.n;
   ops.classLeadership[grade]={leader:leader?.name||'',deputy:deputy?.name||'',day:state.day};
   if(leader&&leader.name!==old?.leader)recordNpcLifeEvent(leader,'Terpilih menjadi ketua kelas','Dipilih melalui pemilihan kelas pada pekan ini.');
   if(deputy&&deputy.name!==old?.deputy)recordNpcLifeEvent(deputy,'Terpilih menjadi wakil ketua kelas','Dipilih melalui pemilihan kelas pada pekan ini.');
  });
 }
}
function socialAcademyMarkup(){
 ensureNpcSocialLife();const ops=state.academyOps,students=state.npcs.filter(n=>!n.graduated);
 const groups=Object.entries(ops.socialGroups).map(([name,g])=>'<div class="academy-staff-review"><span>'+name+' · '+g.members.length+' anggota</span><b>'+g.points+' aktivitas sosial</b><small>'+g.members.join(', ')+'</small></div>').join('');
 const leaders=[1,2,3].map(grade=>{const x=ops.classLeadership[grade];return '<div class="academy-staff-review"><span>Kelas '+grade+'</span><b>'+(x?'Ketua: '+x.leader+' · Wakil: '+(x.deputy||'Belum ada'):'Pemilihan belum berlangsung')+'</b></div>';}).join('');
 const rivalry=ops.groupRivalry?'<p class="academy-career-note">Persaingan pekan ini: '+ops.groupRivalry.leaders.join(' vs ')+' · selisih '+ops.groupRivalry.scoreGap+' aktivitas.</p>':'<p class="academy-empty">Persaingan kelompok akan terbentuk dari aktivitas siswa.</p>';
 const roster=students.map(n=>'<div class="academy-roster-row"><span>'+n.name+'</span><small>'+n.socialGroup+' · '+(n.friends||[]).length+' teman dekat</small><b>'+(n.socialNote||'Aktif')+'</b></div>').join('');
 return '<div class="academy-admin-section academy-governance"><b>Kehidupan sosial & organisasi kelas</b><p>Kelompok pertemanan berkembang melalui kebiasaan, kepribadian, dan aktivitas harian siswa.</p><div class="academy-governance-subhead">Kelompok siswa</div>'+(groups||'<p class="academy-empty">Kelompok sedang dibentuk.</p>')+'<div class="academy-governance-subhead">Persaingan antarkelompok</div>'+rivalry+'<div class="academy-governance-subhead">Pengurus kelas</div>'+leaders+'<div class="academy-governance-subhead">Relasi siswa</div>'+roster+'</div>';
}
function updateNpcSupportRequests(){
 state.npcs.forEach(student=>{
  if(student.graduated||student.lastSupportCheckDay===state.day)return;student.lastSupportCheckDay=state.day;
  const weak=(Number(student.knowledge||0)<(student.grade===1?12:student.grade===2?25:40))||Number(student.accuracy||0)<12;
  const stressed=(student.needs?.stress||0)>65;
  if(!weak&&!stressed)return;
  const teacher=state.npcs.find(t=>t.isTeacher&&teacherSubjectMatchesStudent(t,student));if(!teacher)return;
  student.supportRequest={day:state.day,teacher:teacher.name,reason:stressed?'Membutuhkan dukungan karena stres':'Memerlukan bimbingan pelajaran',status:'Menunggu'};
  student.socialNote='Meminta bimbingan kepada '+teacher.name;
  teacher.pendingConsultations=(teacher.pendingConsultations||0)+1;
 });
}
function recordNpcTeacherClass(teacher,place){
 if(!teacher.graduated||!['class','training'].includes(place))return;
 const slot=state.day+'-'+state.hour+'-'+place;
 teacher.teacherSlots=teacher.teacherSlots||[];
 if(teacher.teacherSlots.includes(slot))return;
 teacher.teacherSlots.unshift(slot);teacher.teacherSlots=teacher.teacherSlots.slice(0,12);
 if(place==='class'){
  teacher.teacherClasses=(teacher.teacherClasses||0)+1;
  let taught=0;
  state.npcs.forEach(student=>{
   if(student===teacher||student.graduated||!teacherSubjectMatchesStudent(teacher,student))return;
   student.teacherStudySlots=student.teacherStudySlots||[];
   if(student.teacherStudySlots.includes(state.day+'-'+state.hour))return;
   student.teacherStudySlots.unshift(state.day+'-'+state.hour);student.teacherStudySlots=student.teacherStudySlots.slice(0,8);
   student.knowledge=Math.min(100,(student.knowledge||0)+0.35);
   student.accuracy=Math.min(100,(student.accuracy||0)+0.12);recordTeacherBond(student,teacher,1);
   if(student.supportRequest?.status==='Menunggu'&&student.supportRequest.teacher===teacher.name){student.supportRequest.status='Dibimbing';student.supportRequest.lastSessionDay=state.day;teacher.pendingConsultations=Math.max(0,(teacher.pendingConsultations||1)-1);}
   if(student.remedialPlan?.status==='Aktif'){student.remedialPlan.sessions=(student.remedialPlan.sessions||0)+1;if(student.remedialPlan.sessions>=3){student.remedialPlan=null;recordNpcLifeEvent(student,'Remedial selesai','Tiga sesi pembelajaran tambahan berhasil diselesaikan bersama '+teacher.name+'.');}}
   taught++;
  });
  teacher.teacherStudents=(teacher.teacherStudents||0)+taught;
  if(taught)teacher.lastClassSummary='Membimbing '+taught+' siswa '+teacher.element;
 }else{
  state.npcs.forEach(student=>{if(student!==teacher&&!student.graduated&&teacherSubjectMatchesStudent(teacher,student)){student.control=Math.min(100,(student.control||0)+0.12);recordTeacherBond(student,teacher,.7);}});
 }
}
function runAcademyStaffReview(){
 const ops=state.academyOps=state.academyOps||{weeklyReports:[],meetings:[]};
 if(state.day%7!==0||ops.lastStaffReviewDay===state.day)return;
 const staff=state.npcs.filter(n=>n.isTeacher),results=staff.map(n=>{
  const classes=Number(n.teacherClasses||0),students=Number(n.teacherStudents||0),morale=Number(n.teacherMorale??60);
  const score=Math.min(100,Math.round(35+Math.min(25,classes*2)+Math.min(20,students*.7)+morale*.2));
  n.lastStaffScore=score;n.teacherMorale=Math.min(100,morale+(score>=70?5:-3));
  if(score<55)n.socialNote='Mendapat pendampingan evaluasi pengajaran';
  else if(score>=80)n.socialNote='Pengajar berprestasi minggu ini';
  return {name:n.name,subject:n.teacherSubject||n.element,score,classes,students,status:score>=80?'Unggul':score>=60?'Memenuhi standar':'Perlu pendampingan'};
 }).sort((a,b)=>b.score-a.score);
 ops.staffReports=ops.staffReports||[];ops.staffReports.unshift({day:state.day,staff:results});ops.staffReports=ops.staffReports.slice(0,6);ops.lastStaffReviewDay=state.day;
}
function staffGovernanceMarkup(){
 const ops=state.academyOps=state.academyOps||{meetings:[],weeklyReports:[]},staff=state.npcs.filter(n=>n.isTeacher),graduates=state.npcs.filter(n=>n.graduated&&!n.isTeacher&&!['Guru','Guru Magang'].includes(n.career));
 const subjects=['Api','Air','Angin','Tanah','Cahaya','Bayangan','Duel & Pertahanan','Alkimia & Ramuan','Dungeon & Monster','Teori Sihir'];
 const staffRows=staff.map(n=>'<div class="academy-staff-row"><div><b>'+n.name+'</b><small>'+n.career+' · '+(n.teacherSubject||n.element)+'</small><small>Morale '+Math.round(n.teacherMorale??60)+'/100 · '+(n.lastStaffScore===undefined?'Belum dievaluasi':n.lastStaffScore+'/100')+'</small><div class="academy-staff-actions"><button data-teacher-award="'+n.name+'">Beri penghargaan</button><button data-teacher-warning="'+n.name+'">Tegur guru</button></div></div><select data-staff-subject="'+n.name+'">'+subjects.map(x=>'<option value="'+x+'" '+((n.teacherSubject||n.element)===x?'selected':'')+'>'+x+'</option>').join('')+'</select></div>').join('');
 const candidates=graduates.map(n=>'<div class="academy-staff-row"><div><b>'+n.name+'</b><small>Alumni · '+n.element+' · Pengetahuan '+Math.round(n.knowledge||0)+'</small></div><button data-staff-hire="'+n.name+'">Rekrut magang</button></div>').join('');
 const latest=(ops.staffReports||[])[0],favorites=state.npcs.filter(n=>!n.graduated).map(n=>{const t=staff.find(x=>x.name===n.favoriteTeacher)||staff.find(x=>(x.teacherSubject||x.element)===n.element)||staff[0];return t?'<div class="academy-staff-review"><span>'+n.name+' · '+n.element+'</span><b>Guru favorit: '+(n.favoriteTeacher||t.name)+'</b><small>'+(n.supportRequest?.status==='Menunggu'?'Permintaan bimbingan: '+n.supportRequest.reason:n.remedialPlan?'Program remedial aktif':n.academicAwards?.[0]?.title||'Pemantauan akademik')+'</small><button data-student-consult="'+n.name+'">Konsultasi siswa</button></div>':''}).join(''),schedules=staff.map(t=>{const slot=teacherScheduleFor(t).find(x=>state.hour>=x.start&&state.hour<x.end)||teacherScheduleFor(t)[0];return '<div class="academy-staff-review"><span>'+t.name+' · '+(t.teacherSubject||t.element)+'</span><b>'+String(slot.start).padStart(2,'0')+'.00–'+String(slot.end).padStart(2,'0')+'.00 · '+slot.title+'</b><small>'+slot.room+'</small></div>'}).join('');
 return '<div class="academy-admin-section academy-governance"><b>Manajemen tenaga pengajar</b><p>Atur spesialisasi pengajar, rekrut alumni potensial, dan pantau kualitas pengajaran.</p>'+(staffRows||'<p class="academy-empty">Belum ada guru aktif.</p>')+'<div class="academy-governance-subhead">Kandidat pengajar</div>'+(candidates||'<p class="academy-empty">Belum ada alumni yang tersedia untuk direkrut.</p>')+'<div class="academy-governance-subhead">Jadwal mengajar hari ini</div>'+(schedules||'<p class="academy-empty">Belum ada jadwal pengajar.</p>')+'<div class="academy-governance-subhead">Guru favorit & konsultasi siswa</div>'+(favorites||'<p class="academy-empty">Belum ada guru untuk konsultasi.</p>')+'<div class="academy-governance-subhead">Evaluasi kinerja pengajar</div>'+(latest?'<p class="academy-empty">Evaluasi hari '+latest.day+'</p>'+latest.staff.map(x=>'<div class="academy-staff-review"><span>'+x.name+' · '+x.subject+'</span><b>'+x.score+'/100 · '+x.status+'</b></div>').join(''):'<p class="academy-empty">Evaluasi staf otomatis setiap 7 hari.</p>')+'</div><div class="academy-admin-section academy-governance"><b>Rapat staf dan kebijakan akademi</b><p>Pilih agenda rapat harian. Setiap agenda memberi dampak berbeda pada warga akademi.</p><select data-meeting-agenda><option value="curriculum">Penyempurnaan kurikulum</option><option value="welfare">Kesejahteraan siswa</option><option value="discipline">Disiplin dan tata tertib</option></select><button class="academy-career-primary" data-academy-meeting>▤ Adakan rapat staf hari ini</button><small class="academy-footnote">'+(ops.meetings||[]).slice(0,3).map(x=>'Hari '+x.day+' · '+(x.agenda||'Rapat staf')).join(' · ')+'</small></div>';
}
function runAcademyWeeklyReview(){
 const ops=state.academyOps=state.academyOps||{lastReviewDay:0,weeklyReports:[],meetings:[]};
 if(state.day%7!==0||ops.lastReviewDay===state.day)return;
 const students=state.npcs.filter(n=>!n.graduated),results=[];
 students.forEach(n=>{
  const score=Math.round((Number(n.knowledge||0)*.35+Number(n.control||0)*.2+Number(n.accuracy||0)*.2+Number(n.power||0)*.15+Number(n.defense||0)*.1));
  const target=n.grade===1?30:n.grade===2?45:60,passed=score>=target;
  const result={name:n.name,element:n.element,grade:n.grade,score,target,passed};
  results.push(result);
  if(passed){addHousePoints(n.element,2,'Lulus evaluasi akademi mingguan');recordNpcLifeEvent(n,'Lulus evaluasi mingguan','Nilai '+score+' melampaui standar '+target+'.');n.academicAwards=n.academicAwards||[];n.academicAwards.unshift({day:state.day,title:score>=target+20?'Penghargaan Prestasi Gemilang':'Penghargaan Akademik',score});n.academicAwards=n.academicAwards.slice(0,5);n.remedialPlan=null;}
  else{n.remedialPlan={day:state.day,subject:academyCurriculum(n.element,n.grade)[0],sessions:0,target,status:'Aktif'};recordNpcLifeEvent(n,'Program remedial akademi','Nilai '+score+' belum mencapai standar '+target+'. Mengikuti bimbingan tambahan.');}
 });
 const teachers=state.npcs.filter(n=>n.isTeacher);
 results.filter(x=>!x.passed).forEach(r=>{const n=state.npcs.find(x=>x.name===r.name);if(n){const t=teachers.find(x=>x.name===n.favoriteTeacher)||teachers.find(x=>teacherSubjectMatchesStudent(x,n));if(t){t.remedialStudents=(t.remedialStudents||0)+1;n.supportRequest={day:state.day,teacher:t.name,reason:'Program remedial '+academyCurriculum(n.element,n.grade)[0],status:'Terjadwal'};}}});
 const top=results.filter(x=>x.passed).sort((a,b)=>b.score-a.score)[0];if(top){const n=state.npcs.find(x=>x.name===top.name);if(n){n.academicAwards=n.academicAwards||[];n.academicAwards.unshift({day:state.day,title:'Siswa Terbaik Pekan Ini',score:top.score});n.academicAwards=n.academicAwards.slice(0,5);}}
 const playerRecord=ensureAcademicRecord(state.student),playerScore=Math.round((Number(state.student.knowledge||0)*.4+Number(state.student.control||0)*.2+Number(state.student.accuracy||0)*.2+Number(state.student.power||0)*.1+Number(state.student.defense||0)*.1));
 const playerTarget=state.student.grade===1?30:state.student.grade===2?45:60,playerPassed=playerScore>=playerTarget;
 playerRecord.weeklyScore=playerScore;playerRecord.weeklyStatus=playerPassed?'Memenuhi standar':'Perlu peningkatan';
 const passed=results.filter(x=>x.passed).length+(playerPassed?1:0);
 const report={day:state.day,students:results.length+1,passed,teachers:teachers.length,player:{name:state.student.name,grade:state.student.grade,score:playerScore,target:playerTarget,passed:playerPassed,attendance:playerRecord.attendance||0},results:results.sort((a,b)=>b.score-a.score).slice(0,6)};
 ops.weeklyReports.unshift(report);ops.weeklyReports=ops.weeklyReports.slice(0,6);ops.lastReviewDay=state.day;
 state.notices.unshift('Evaluasi akademi pekan ini selesai: '+passed+'/'+results.length+' siswa memenuhi standar.');
}
function academyManagementMarkup(){
 const ops=state.academyOps||{weeklyReports:[],meetings:[]},teachers=state.npcs.filter(n=>n.isTeacher);
 const students=state.npcs.filter(n=>!n.graduated),report=(ops.weeklyReports||[])[0];
 const schedule=[['08.00–12.00','Pelajaran teori elemen','Ruang kelas elemen'],['12.00–14.00','Istirahat & makan siang','Kantin akademi'],['14.00–17.00','Praktik terbimbing','Ruang latihan elemen'],['17.00–20.00','Persiapan materi & evaluasi','Perpustakaan']];
 const roster=students.map(n=>{const rec=ensureAcademicRecord(n),status=n.remedialPlan?'Remedial aktif':n.supportRequest?'Meminta bimbingan':n.academicAwards?.length?'Berprestasi':'Belajar';return '<div class="academy-roster-row"><span>'+n.name+'</span><small>'+n.element+' · Kelas '+(n.grade||1)+' · '+status+(n.favoriteTeacher?' · Favorit: '+n.favoriteTeacher:'')+'</small><b>'+Math.round(rec.attendance||0)+' hadir</b></div>';}).join('');
 const player=ensureAcademicRecord(state.student),curriculum=academyCurriculum(state.student.element,state.student.grade);
 const marks=curriculum.map(subject=>'<div class="academy-mark-row"><span>'+subject+'</span><b>'+(player.marks[subject]||'—')+'</b></div>').join('');
 return playerCareerMarkup()+staffGovernanceMarkup()+socialAcademyMarkup()+'<section class="academy-admin"><div class="academy-admin-head"><div><small>PUSAT ADMINISTRASI</small><h3>Manajemen Akademi</h3><p>Jadwal sekolah, kurikulum, daftar siswa, dan rapor.</p></div><span>✦</span></div><div class="academy-admin-stats"><div><b>'+students.length+'</b><small>Siswa NPC aktif</small></div><div><b>'+teachers.length+'</b><small>Guru aktif</small></div><div><b>'+((ops.meetings||[]).length)+'</b><small>Rapat guru</small></div></div><div class="academy-admin-section"><b>Jadwal akademi</b>'+schedule.map(x=>'<div class="academy-schedule-row"><strong>'+x[0]+'</strong><span>'+x[1]+'</span><small>'+x[2]+'</small></div>').join('')+'</div><div class="academy-admin-section"><b>Kurikulum siswa · '+state.student.element+' · Kelas '+state.student.grade+'</b>'+marks+'</div><div class="academy-admin-section"><b>Rapor pribadi · '+state.student.name+'</b><div class="academy-report-personal"><span>Kehadiran tercatat</span><strong>'+(player.attendance||0)+' pelajaran</strong><span>Nilai evaluasi mingguan</span><strong>'+(player.weeklyScore??'Belum dinilai')+'</strong><small>'+(player.weeklyStatus||'Menunggu evaluasi hari ke-7')+'</small></div></div><div class="academy-admin-section"><b>Daftar siswa & kehadiran</b>'+(roster||'<p class="academy-empty">Belum ada siswa aktif.</p>')+'</div><div class="academy-admin-section"><b>Daftar tenaga pengajar</b>'+(teachers.length?teachers.map(t=>'<div class="academy-teacher-row"><span>♙</span><div><strong>'+t.name+'</strong><small>'+t.career+' · '+(t.teacherSubject||t.element)+'</small></div><em>'+(t.teacherClasses||0)+' kelas</em></div>').join(''):'<p class="academy-empty">Belum ada NPC yang menyelesaikan jalur karier guru.</p>')+'</div><div class="academy-admin-section"><b>Evaluasi akademi mingguan</b>'+(report?'<div class="academy-report"><strong>Hari '+report.day+'</strong><span>'+report.passed+' dari '+report.students+' siswa memenuhi standar</span><small>'+report.teachers+' guru bertugas · termasuk rapor pemain</small>'+(report.player?'<div><span>'+report.player.name+' · Kelas '+report.player.grade+'</span><b>'+report.player.score+'/'+report.player.target+' · '+(report.player.passed?'Lulus':'Perlu bimbingan')+'</b></div>':'')+report.results.map(x=>'<div><span>'+x.name+' · Kelas '+x.grade+'</span><b>'+x.score+'/'+x.target+' · '+(x.passed?'Lulus':'Perlu bimbingan')+'</b></div>').join('')+'</div>':'<p class="academy-empty">Evaluasi pertama berlangsung setiap hari ke-7.</p>')+'</div><button class="academy-meeting-button" data-academy-meeting>▤ Adakan rapat staf hari ini</button><small class="academy-footnote">Kehadiran dicatat saat mengikuti pelajaran. Evaluasi mingguan berjalan otomatis.</small></section>';
}
function isOnlineAcademySession(){return state.mode==='online'||state.online===true||state.multiplayer?.enabled===true;}
function teacherCanBeHeadmaster(){return !isOnlineAcademySession();}
function evaluateNpcTeacherCareer(){
 const player=state.student;
 if(isOnlineAcademySession()&&player.career==='Kepala Sekolah'){player.career='Kepala Departemen';player.headmasterBlockedOnline=true;}
 if(player.graduated&&['Guru Magang','Guru','Kepala Departemen','Kepala Sekolah'].includes(player.career)){
  player.teacherDays=Math.max(0,state.day-Number(player.teacherSince||state.day));
  if(player.career==='Guru Magang'&&player.teacherDays>=5){player.career='Guru';state.studentLife=state.studentLife||[];state.studentLife.unshift({day:state.day,title:'Diangkat menjadi Guru Akademi',detail:'Masa magang selesai. Kamu kini memiliki jadwal mengajar dan menerima gaji guru.'});state.studentLife=state.studentLife.slice(0,20);}
  if(player.career==='Guru'&&player.teacherDays>=15){player.career='Kepala Departemen';state.studentLife=state.studentLife||[];state.studentLife.unshift({day:state.day,title:'Promosi Kepala Departemen',detail:'Dedikasi dan pengalaman mengajarmu membuatmu dipercaya memimpin departemen '+(player.teacherSubject||'akademi')+'.'});state.studentLife=state.studentLife.slice(0,20);}
  if(player.career==='Kepala Departemen'&&player.teacherDays>=30&&teacherCanBeHeadmaster()){player.career='Kepala Sekolah';state.studentLife=state.studentLife||[];state.studentLife.unshift({day:state.day,title:'Diangkat menjadi Kepala Sekolah',detail:'Kamu kini memimpin Akademi Arcanum dan mengawasi seluruh kegiatan akademi.'});state.studentLife=state.studentLife.slice(0,20);}
 }
 state.npcs.forEach(n=>{
  if(!n.graduated||!['Guru Magang','Guru'].includes(n.career))return;
  n.teacherSubject=n.teacherSubject||npcTeacherSubject(n);n.teacherDays=Number(n.teacherDays||0);
  if(n.career==='Guru Magang'&&state.day-Number(n.teacherSince||state.day)>=5){n.career='Guru';recordNpcLifeEvent(n,'Diangkat menjadi Guru','Menyelesaikan masa pengabdian dan dipercaya mengajar '+n.teacherSubject+'.');n.socialNote='Guru tetap bidang '+n.teacherSubject;}
 });
}
function playerCareerMarkup(){
 const s=state.student,subjects=['Api','Air','Angin','Tanah','Cahaya','Bayangan','Duel & Pertahanan','Alkimia & Ramuan','Dungeon & Monster','Teori Sihir'];
 if(!s.graduated)return '<div class="academy-admin-section"><b>Karier setelah kelulusan</b><p class="academy-empty">Selesaikan ujian kelas 3 untuk membuka kesempatan melamar sebagai pengajar Akademi Arcanum.</p></div>';
 if(!s.career||s.career==='Alumni Akademi')return '<div class="academy-career-panel"><small>JALUR KARIER ALUMNI</small><h4>Mulai mengabdi di akademi</h4><p>Alumni dapat melamar sebagai guru magang. Pilih bidang keahlian yang ingin kamu ajarkan.</p><div class="academy-career-options">'+subjects.map(x=>'<button data-career-apply="'+x+'">'+x+'</button>').join('')+'</div></div>';
 const rank=s.career,canTeach=['Guru','Kepala Departemen','Kepala Sekolah'].includes(rank),online=isOnlineAcademySession();
 return '<div class="academy-career-panel"><small>KARIER AKADEMI</small><h4>'+rank+'</h4><p>Spesialisasi: '+(s.teacherSubject||'Belum ditentukan')+' · Masa pengabdian '+(s.teacherDays||0)+' hari.</p><div class="academy-career-stats"><span>Kelas diajar</span><b>'+(s.teacherClasses||0)+'</b><span>Siswa dibimbing</span><b>'+(s.teacherStudents||0)+'</b><span>Gaji per sesi</span><b>15 koin</b></div>'+(canTeach?'<button class="academy-career-primary" data-career-action="teach">▤ Mengajar kelas sekarang</button><button class="academy-career-secondary" data-career-action="mentor">✧ Bimbing siswa</button><button class="academy-career-secondary" data-career-action="salary">◈ Ambil gaji harian</button>':'<p class="academy-empty">Selesaikan masa magang selama 5 hari untuk menjadi guru tetap.</p>')+(rank==='Kepala Departemen'||rank==='Kepala Sekolah'?'<p class="academy-career-note">Kamu dapat mengatur agenda pengajaran dan membimbing tenaga pengajar.</p>':'')+(online?'<p class="academy-career-note">Mode Online: jabatan Kepala Sekolah khusus NPC. Pemain dapat mencapai Kepala Departemen.</p>':'')+'</div>';
}
function routineFor(n){
 const h=state.hour;const needs=n.needs||{hunger:70,energy:70,fun:60,stress:20};
 if(needs.health<=25)return {mood:'Pemulihan di klinik',y:2,goal:.5,place:'clinic',label:'Memulihkan diri'};
 if(needs.hunger<24&&h>=6&&h<22)return {mood:'Mencari makanan',y:3,goal:.5,place:'canteen',label:'Makan di kantin'};
 if(needs.energy<22)return {mood:'Sangat lelah',y:3,goal:.5,place:'dorm',label:'Beristirahat'};
 if(needs.stress>78)return {mood:'Menenangkan diri',y:3,goal:.35,place:'dorm',label:'Menenangkan diri'};
 if(needs.fun<18&&h>=17&&h<22)return {mood:'Mencari hiburan',y:3,goal:.65,place:'dorm',label:'Bersantai bersama teman'};
 if(n.graduated&&['Guru Magang','Guru'].includes(n.career))return npcTeacherRoutine(n);
 if(h<6||h>=22)return {mood:'Tidur',y:3,goal:.5,place:'dorm',label:'Tidur'};
 if(h<8)return {mood:'Sarapan',y:3,goal:.25,place:'canteen',label:'Sarapan'};
 if(h<12){const plan=ambitionRoutine(n,n.ambition==='duel_champion'?'class':'training');return plan|| (n.element==='Api'?{mood:'Latihan sihir',y:1,goal:.72,place:'training',label:'Berlatih'}:{mood:'Mengikuti kelas',y:0,goal:.3,place:'class',label:'Belajar di kelas'});}
 if(h<14)return {mood:'Makan siang',y:3,goal:.5,place:'canteen',label:'Makan siang'};
 if(h<17){const plan=ambitionRoutine(n,'training');return plan||(n.element==='Air'?{mood:'Belajar',y:2,goal:.7,place:'library',label:'Membaca buku'}:{mood:'Kegiatan sore',y:1,goal:.25,place:'training',label:'Latihan sore'});}
 if(h<20){
  const evening={
   'Kutu Buku':{mood:'Membaca santai',y:2,goal:.7,place:'library',label:'Membaca di perpustakaan'},
   'Kompetitif':{mood:'Latihan mandiri',y:1,goal:.72,place:'training',label:'Latihan tambahan'},
   'Ramah':{mood:'Bersosialisasi',y:3,goal:.5,place:'canteen',label:'Mengobrol di kantin'},
   'Pendiam':{mood:'Mencari ketenangan',y:3,goal:.35,place:'dorm',label:'Menenangkan diri di asrama'},
   'Ambisius':state.day%2?{mood:'Riset sihir',y:2,goal:.7,place:'library',label:'Riset mantra'}:{mood:'Latihan fokus',y:1,goal:.72,place:'training',label:'Latihan fokus'}
  };
  const ambitionPlan=ambitionRoutine(n,'evening');return ambitionPlan||evening[n.personality]||{mood:'Bersosialisasi',y:3,goal:.65,place:'dorm',label:'Mengobrol'};
 }
 if(h<22&&n.personality==='Kutu Buku')return {mood:'Membaca sebelum tidur',y:2,goal:.7,place:'library',label:'Membaca sebelum kembali ke asrama'};
 return {mood:'Waktu bebas',y:3,goal:.35,place:'dorm',label:'Waktu santai'};
}
function roomActivityKey(){
 const r=state.facility;
 if(!r)return null;
 if(state.subroom==='bedroom'||state.subroom==='tv')return 'dorm';
 if(state.subroom)return state.subroom;
 if(r.kind==='canteen')return 'canteen';
 if(r.kind==='library')return 'library';
 if(['dorm','dorm-boys','dorm-girls'].includes(r.kind))return 'tv';
 if(['fire','water','wind','earth','light','dark'].includes(r.kind))return 'class';
 return r.kind;
}
function houseOf(element){const map={Api:'Api',Air:'Air',Angin:'Angin',Tanah:'Tanah',Cahaya:'Cahaya',Bayangan:'Bayangan'};return map[element]||'Api';}
function addHousePoints(element,points,reason){const board=state.championship=state.championship||{points:{},wins:{},history:[]};const house=houseOf(element);board.points[house]=(board.points[house]||0)+points;board.history.unshift({day:state.day,house,points,reason});board.history=board.history.slice(0,8);}
function individualRankings(){const entries=[{name:state.student.name,element:state.student.element,wins:Number(state.student.duelWins||0),power:Number(state.student.power||0),player:true},...state.npcs.map(n=>({name:n.name,element:n.element,wins:Number(n.duelWins||0),power:Number(n.power||18),player:false}))];return entries.sort((a,b)=>b.wins-a.wins||b.power-a.power||(a.player?-1:1));}
function playerDungeonEligible(){const rank=individualRankings().findIndex(x=>x.player)+1;return state.student.grade>=3&&rank>0&&rank<=5;}
function gradeExamRequirements(){return state.student.grade===1?{power:25,knowledge:20,control:18,accuracy:15,defense:15}:state.student.grade===2?{power:40,knowledge:35,control:30,accuracy:28,defense:28}:{power:60,knowledge:55,control:45,accuracy:42,defense:42};}
function academyExamScore(student){const theory=Math.min(100,Number(student.knowledge||0)*1.1+Number(student.accuracy||0)*.45),practical=Math.min(100,Number(student.power||0)*.55+Number(student.control||0)*.7+Number(student.defense||0)*.35),balance=Math.min(100,Number(student.control||0)*.5+Number(student.accuracy||0)*.5+Number(student.defense||0)*.35);return Math.round(theory*.35+practical*.45+balance*.2);}
function academyExamName(grade){return grade===3?'Ujian Kelulusan Akademi':grade===2?'Ujian Kenaikan ke Kelas 3':'Ujian Kenaikan ke Kelas 2';}
function championshipRankings(){const board=state.championship||{points:{}};return ['Api','Air','Angin','Tanah','Cahaya','Bayangan'].map(house=>({house,points:Number(board.points?.[house]||0)})).sort((a,b)=>b.points-a.points);}
function bondKey(a,b){return [a,b].sort().join('::')}
function bondValue(a,b){return Number(state.bonds?.[bondKey(a,b)]||0)}
function bondStatus(a,b){
 const value=bondValue(a,b);
 if(value>=35)return 'Sahabat';
 if(value>=12)return 'Berteman';
 if(value<=-30)return 'Rival';
 if(value<=-10)return 'Kurang akur';
 return 'Kenalan';
}
function romanceStage(score){if(score>=95)return 'Pasangan';if(score>=75)return 'Cinta';if(score>=50)return 'Naksir';if(score>=30)return 'Teman dekat';if(score>=15)return 'Berteman';return 'Belum dekat'}
function romanceSummary(n){const matches=state.npcs.filter(other=>other!==n&&other.gender&&n.gender&&other.gender!==n.gender).map(other=>({other,score:Number(state.romances?.[bondKey(n.name,other.name)]||0)})).sort((a,b)=>b.score-a.score);const top=matches[0];return top&&top.score>=15?'♥ '+top.other.name+' · '+romanceStage(top.score):'♡ Belum ada kedekatan romantis'}
function evaluateNpcGrowth(n){const m=n.memory||{},g=n.growth||(n.growth={social:0,study:0,training:0,duels:0,peace:0}),traits=n.growthTraits||(n.growthTraits=[]);
 const unlock=(id,label,condition)=>{if(condition&&!traits.includes(id)){traits.push(id);n.growthMilestones=n.growthMilestones||[];n.growthMilestones.push({day:state.day,label});n.growthMilestones=n.growthMilestones.slice(-6);}};
 unlock('confident','Percaya Diri',n.personality==='Pendiam'&&(g.social>=5||m.talks>=8));unlock('scholar','Cendekia',g.study>=5);unlock('disciplined','Disiplin',g.training>=5);unlock('fighter','Petarung Tangguh',g.duels>=3);unlock('peacemaker','Pendamai',g.peace>=3);unlock('loyal','Setia Kawan',(m.trust||0)>=16);
}
function npcGrowthSummary(n){const labels={confident:'Percaya Diri',scholar:'Cendekia',disciplined:'Disiplin',fighter:'Petarung Tangguh',peacemaker:'Pendamai',loyal:'Setia Kawan'};return (n.growthTraits||[]).map(id=>labels[id]).filter(Boolean).join(' · ')||'Belum ada sifat baru';}
function rememberNpc(n,event,detail=''){
 n.memory=n.memory||{talks:0,gifts:0,study:0,training:0,meals:0,hanging:0,rejections:0,duels:0,lastEvent:'',lastDetail:'',trust:0};
 const m=n.memory;m[event]=(Number(m[event])||0)+1;m.lastEvent=event;m.lastDetail=detail;m.trust=Math.max(-100,Math.min(100,(Number(m.trust)||0)+(event==='rejections'?-2:event==='duels'?1:2)));m.history=m.history||[];m.history.unshift({day:state.day,event,detail});m.history=m.history.slice(0,8);n.lifeStory=n.lifeStory||[];const storyLabels={talks:'Percakapan',gifts:'Menerima hadiah',study:'Belajar bersama',training:'Latihan bersama',meals:'Makan bersama',hanging:'Waktu bersama',rejections:'Menolak ajakan',duels:'Pengalaman duel',peace:'Berdamai'};n.lifeStory.unshift({day:state.day,title:storyLabels[event]||'Pengalaman baru',detail:detail||'Pengalaman bersama teman'});n.lifeStory=n.lifeStory.slice(0,12);
 n.growth=n.growth||{social:0,study:0,training:0,duels:0,peace:0};if(['talks','gifts','meals','hanging'].includes(event))n.growth.social++;if(event==='study')n.growth.study++;if(event==='training')n.growth.training++;if(event==='duels')n.growth.duels++;if(event==='peace')n.growth.peace++;evaluateNpcGrowth(n);
}
function npcMemorySummary(n){
 const m=n.memory||{};const bits=[];
 if(m.training)bits.push('latihan '+m.training+' kali');
 if(m.study)bits.push('belajar '+m.study+' kali');
 if(m.meals)bits.push('makan bersama '+m.meals+' kali');
 if(m.gifts)bits.push('menerima '+m.gifts+' hadiah');
 if(m.rejections)bits.push('pernah menolak '+m.rejections+' ajakan');
 return bits.join(' · ')||'Belum banyak pengalaman bersama';
}
function npcDialogue(n,before){let pool=[];const m=n.memory||{},traits=n.growthTraits||[];
 if(traits.includes('confident'))pool.push('Dulu aku lebih suka menyendiri, tetapi sekarang aku berani menyapa dan mencoba hal baru.');
 if(traits.includes('scholar'))pool.push('Aku semakin menikmati riset dan ingin membagikan pengetahuan yang kupelajari.');
 if(traits.includes('disciplined'))pool.push('Latihan rutin mengubah caraku belajar. Aku ingin terus menjaga disiplin ini.');
 if(traits.includes('fighter'))pool.push('Duel-duel sebelumnya mengajariku untuk tetap tenang dan pantang menyerah.');
 if(traits.includes('peacemaker'))pool.push('Aku belajar bahwa meminta maaf dan berdamai juga membutuhkan keberanian.');
 if(traits.includes('loyal'))pool.push('Aku tidak mudah melupakan teman yang selalu ada saat dibutuhkan.');
 if(m.training>=2)pool.push('Aku ingat latihan sihir kita. Kemampuanku terasa semakin baik sejak itu!');
 if(m.study>=2)pool.push('Catatan yang kita pelajari bersama masih kuingat. Ada teori baru yang ingin kubahas.');
 if(m.meals>=2)pool.push('Kita sering makan bersama, ya. Aku jadi menantikan waktu istirahat.');
 if(m.gifts>=2)pool.push('Kamu selalu ingat hal-hal kecil yang kusukai. Terima kasih sudah perhatian.');
 if(m.rejections>=2)pool.push('Maaf kalau sebelumnya aku sering belum bisa ikut. Semoga kali ini kita punya waktu.');
 if((m.trust||0)>=12)pool.push('Aku merasa bisa mengandalkanmu. Senang rasanya punya teman sepertimu.');
 if((m.trust||0)<=-6)pool.push('Aku masih butuh waktu untuk merasa nyaman. Semoga kita bisa saling memahami.');
 if(pool.length&&Math.random()<.58)return pool[Math.floor(Math.random()*pool.length)];
 switch(n.personality){case 'Kompetitif':pool=before<30?['Ayo latihan bersama! Aku ingin menguji kemampuanku.','Kamu sudah mulai menguasai sihirmu. Jangan cepat puas.']:['Suatu hari aku akan jadi juara akademi. Kamu ikut turnamen?','Lawan yang kuat membuatku semakin bersemangat.'];break;case 'Kutu Buku':pool=before<30?['Aku sedang membaca teori mantra kuno. Mau tahu sesuatu yang menarik?','Perpustakaan punya buku yang belum pernah dibuka siswa lain.']:['Aku menemukan catatan baru tentang elemen. Kita bisa mempelajarinya bersama.','Kalau kamu butuh referensi mantra, aku bisa membantumu.'];break;case 'Pendiam':pool=before<30?['Oh, hai. Aku biasanya menghabiskan waktu di tempat yang tenang.','Suasana hari ini cukup nyaman untuk membaca.']:['Aku senang kamu datang menyapaku. Tidak perlu terburu-buru bicara.','Kadang diam bersama teman juga menyenangkan.'];break;case 'Ramah':pool=before<30?['Hai! Senang sekali ada teman baru. Bagaimana harimu?','Kamu sudah mencoba makanan di kantin? Enak, lho!']:['Aku selalu senang kalau kita bisa mengobrol.','Ayo ajak teman lain juga, semakin ramai semakin seru!'];break;case 'Ambisius':pool=before<30?['Aku sedang menyusun rencana untuk meningkatkan kekuatan sihir.','Kamu punya target besar selama di akademi?']:['Kita harus terus berkembang. Aku yakin kamu bisa mencapai tujuanmu.','Aku ingin mencoba ujian tingkat berikutnya secepat mungkin.'];break;default:pool=['Senang bertemu denganmu.','Bagaimana kegiatanmu hari ini?'];}return pool[Math.floor(Math.random()*pool.length)]}
function playerRomanceLabel(n){if(!n.gender||n.gender===state.appearance.gender)return '♡ Teman';const v=Number(n.friend||0);if(v>=85)return '♥ Perasaan istimewa';if(v>=65)return '♡ Mulai naksir';if(v>=40)return 'Teman dekat';return '♡ Belum dekat'}
function bondSummary(n){
 const links=state.npcs.filter(other=>other!==n).map(other=>({other,value:bondValue(n.name,other.name)})).sort((a,b)=>Math.abs(b.value)-Math.abs(a.value));
 if(!links.length||Math.abs(links[0].value)<8)return 'Belum punya ikatan kuat';
 const top=links[0];
 return (top.value<0?'Rival: ':'Dekat dengan ')+top.other.name+' · '+bondStatus(n.name,top.other.name);
}
function updateNpcSocial(){
 state.socialTick=(state.socialTick||0)+1;
 if(state.socialTick%6!==0)return;
 state.socialEvents=state.socialEvents||[];
 state.socialEventTick=(state.socialEventTick||0)+1;
 const eventPool=[];const names=state.npcs;
 if(names.length>2&&state.socialEventTick%2===0){
  const a=names[Math.floor(Math.random()*names.length)];const rest=names.filter(n=>n!==a);
  const b=rest[Math.floor(Math.random()*rest.length)];const third=rest.filter(n=>n!==b);const d=third[Math.floor(Math.random()*third.length)];
  if(a&&b&&d){state.bonds[bondKey(a.name,b.name)]=Math.min(100,bondValue(a.name,b.name)+2);state.bonds[bondKey(a.name,d.name)]=Math.min(100,bondValue(a.name,d.name)+2);
   [a,b,d].forEach(n=>{n.socialNote='Berkumpul bersama teman';n.activityLabel='Berkumpul bersama teman';});eventPool.push(a.name+', '+b.name+' dan '+d.name+' berkumpul bersama.');}
 }
 if(state.socialEventTick%5===0&&state.hour>=8&&state.hour<20){
  const contenders=names.filter(n=>n.personality==='Kompetitif'||n.personality==='Ambisius');
  if(contenders.length>1){
   const a=contenders[Math.floor(Math.random()*contenders.length)];
   const opponents=contenders.filter(n=>n!==a).sort((x,y)=>bondValue(a.name,x.name)-bondValue(a.name,y.name));
   const b=opponents[0];
   if(b){
    const scoreA=(a.power||18)+(a.control||15)*.6+(a.accuracy||15)*.35+Math.random()*15;
    const scoreB=(b.power||18)+(b.control||15)*.6+(b.accuracy||15)*.35+Math.random()*15;
    const winner=scoreA>=scoreB?a:b,loser=winner===a?b:a,key=bondKey(a.name,b.name);
    state.bonds[key]=Math.max(-100,Math.min(100,bondValue(a.name,b.name)+(bondValue(a.name,b.name)<0?2:-1)));
    winner.duelWins=(winner.duelWins||0)+1;rememberNpc(winner,'duels','Menang duel melawan '+loser.name);rememberNpc(loser,'duels','Kalah duel melawan '+winner.name);addHousePoints(winner.element,3,'Menang duel persahabatan');addHousePoints(loser.element,1,'Partisipasi duel persahabatan');
    winner.socialNote='Menang duel persahabatan melawan '+loser.name;
    loser.socialNote='Kalah duel persahabatan dari '+winner.name;
    winner.lastDuel='Menang';loser.lastDuel='Kalah';
    eventPool.push(winner.name+' memenangkan duel persahabatan melawan '+loser.name+'.');
   }
  }
 }
 if(state.socialEventTick%3===0){const rivals=names.flatMap((a,i)=>names.slice(i+1).map(b=>({a,b,score:bondValue(a.name,b.name)}))).filter(x=>x.score<0);
  if(rivals.length){const pair=rivals[Math.floor(Math.random()*rivals.length)];if(Math.random()<.55){const key=bondKey(pair.a.name,pair.b.name);state.bonds[key]=Math.min(100,pair.score+5);rememberNpc(pair.a,'peace','Berdamai dengan '+pair.b.name);rememberNpc(pair.b,'peace','Berdamai dengan '+pair.a.name);pair.a.socialNote='Berdamai dengan '+pair.b.name;pair.b.socialNote='Berdamai dengan '+pair.a.name;pair.a.activityLabel='Berbaikan';pair.b.activityLabel='Berbaikan';eventPool.push(pair.a.name+' dan '+pair.b.name+' mulai berdamai.');}else{pair.a.socialNote='Berselisih dengan '+pair.b.name;pair.b.socialNote='Berselisih dengan '+pair.a.name;eventPool.push(pair.a.name+' dan '+pair.b.name+' kembali berselisih.');}}
 }
 if(eventPool.length){state.socialEvents.unshift({day:state.day,time:timeLabel(),text:eventPool[0]});state.socialEvents=state.socialEvents.slice(0,6);}
 state.bonds=state.bonds||{};
 if(state.socialEventTick%4===0&&state.hour>=8&&state.hour<21){
  const candidates=names.flatMap((a,i)=>names.slice(i+1).map(b=>({a,b,score:bondValue(a.name,b.name)})))
   .filter(pair=>pair.score>=8&&!pair.a.visitTicks&&!pair.b.visitTicks&&pair.a.needs?.health>25&&pair.b.needs?.health>25&&pair.a.needs?.hunger>24&&pair.b.needs?.hunger>24);
  if(candidates.length){
   const pair=candidates.sort((a,b)=>b.score-a.score)[0];
   const personalities=[pair.a.personality,pair.b.personality];
   const place=personalities.includes('Kutu Buku')?'library':personalities.includes('Kompetitif')?'training':personalities.includes('Ramah')?'canteen':'dorm';
   [pair.a,pair.b].forEach((n,index)=>{
    n.visitTicks=12;n.visitPlace=place;n.visitPartner=index===0?pair.b.name:pair.a.name;
    n.activityPlace=place;n.activityLabel='Mengunjungi '+n.visitPartner;
    n.interactionCue='group';n.interactionPartner=n.visitPartner;n.interactionTicks=12;
    n.socialNote='Berkunjung ke '+(place==='library'?'perpustakaan':place==='training'?'ruang latihan':place==='canteen'?'kantin':'asrama')+' bersama '+n.visitPartner;
   });
   eventPool.push(pair.a.name+' mengunjungi '+pair.b.name+' di '+(place==='library'?'perpustakaan':place==='training'?'ruang latihan':place==='canteen'?'kantin':'asrama')+'.');
  }
 }
 state.friendGroups=state.friendGroups||[];
 const available=new Set(names.map(n=>n.name));
 const nextGroups=[];
 while(available.size){
  const first=[...available].map(name=>names.find(n=>n.name===name)).filter(Boolean)
   .sort((a,b)=>{
    const best=x=>Math.max(-100,...names.filter(n=>n.name!==x.name).map(n=>bondValue(x.name,n.name)));
    return best(b)-best(a);
   })[0];
  if(!first)break;
  const companions=names.filter(n=>n.name!==first.name&&available.has(n.name)&&bondValue(first.name,n.name)>=35)
   .sort((a,b)=>bondValue(first.name,b.name)-bondValue(first.name,a.name)).slice(0,2);
  const members=[first,...companions];
  members.forEach(n=>available.delete(n.name));
  if(members.length>1)nextGroups.push({id:members.map(n=>n.name).sort().join('~'),members:members.map(n=>n.name)});
 }
 state.friendGroups=nextGroups;
 const groups={};
 state.npcs.forEach(n=>{const key=n.activityPlace||'free';(groups[key]||(groups[key]=[])).push(n)});
 Object.entries(groups).filter(([place,g])=>g.length>1&&['dorm','canteen','library','class','training'].includes(place)).forEach(([place,group])=>{
  const participants=group.filter(n=>state.friendGroups.some(circle=>circle.members.includes(n.name)&&circle.members.some(name=>name!==n.name&&group.some(other=>other.name===name)))).slice(0,3);
  if(participants.length<2)return;
  participants.forEach((n,index)=>{
   const partner=participants[(index+1)%participants.length];
   n.interactionCue='group';n.interactionTicks=12;n.interactionPartner=partner.name;
   n.activityLabel=(place==='canteen'?'Makan bersama ':place==='library'?'Belajar bersama ':place==='training'?'Latihan bersama ':place==='class'?'Diskusi kelas bersama ':'Berkumpul bersama ')+partner.name;
   n.socialNote='Bersama kelompok sahabat '+partner.name;
   n.needs.fun=Math.min(100,(n.needs?.fun??60)+2);
   n.needs.stress=Math.max(0,(n.needs?.stress??20)-1);
  });
  for(let i=0;i<participants.length;i++)for(let j=i+1;j<participants.length;j++){
   const a=participants[i],b=participants[j],key=bondKey(a.name,b.name);
   const change=a.personality==='Kompetitif'&&b.personality==='Kompetitif'?-1:1;
   state.bonds[key]=Math.max(-100,Math.min(100,bondValue(a.name,b.name)+change));
  }
  const labels=participants.map(n=>n.name);
  eventPool.push(labels.join(', ')+' berkumpul dengan kelompok sahabat di '+({dorm:'asrama',canteen:'kantin',library:'perpustakaan',class:'kelas',training:'ruang latihan'}[place])+'.');
 });

}
function updateNpcRoutines(){
 updateNpcSupportRequests();updateNpcSocialLife();
 state.npcs.forEach((n,i)=>{
  n.needs=n.needs||{hunger:72,energy:78,fun:65,stress:18,health:100};
  const p=n.personality;const needs=n.needs;
  needs.hunger=Math.max(0,needs.hunger-0.11);
  needs.energy=Math.max(0,Math.min(100,needs.energy+(state.hour>=22||state.hour<6?0.22:-0.035)));
  needs.fun=Math.max(0,Math.min(100,needs.fun-(p==='Pendiam'?0.045:0.075)));
  needs.stress=Math.max(0,Math.min(100,needs.stress+(p==='Ambisius'&&['training','class'].includes(n.activityPlace)?0.16:0.055)));
  if(n.activityPlace==='canteen'){needs.hunger=Math.min(100,needs.hunger+0.85);needs.fun=Math.min(100,needs.fun+0.08);}
  if(n.activityPlace==='dorm'){needs.energy=Math.min(100,needs.energy+0.24);needs.stress=Math.max(0,needs.stress-0.22);if(p==='Ramah')needs.fun=Math.min(100,needs.fun+0.12);}
  if(n.activityPlace==='library'&&p==='Kutu Buku')needs.stress=Math.max(0,needs.stress-0.08);
  if(n.activityPlace==='training'&&p==='Kompetitif')needs.fun=Math.min(100,needs.fun+0.12);
  let routine=routineFor(n);
  if(n.shopEmployee&&state.playerShop?.opened&&state.hour>=10&&state.hour<18)routine={...routine,place:'playershop',mood:'Bekerja di toko',label:'Melayani pelanggan toko'};
  if(n.visitTicks>0){
   if(needs.health>25&&needs.hunger>24&&needs.energy>22&&needs.stress<79){
    routine={...routine,place:n.visitPlace||'dorm',mood:'Mengunjungi teman',label:'Mengunjungi '+(n.visitPartner||'teman')};
    n.visitTicks--;
   }else{n.visitTicks=0;n.visitPlace='';n.visitPartner='';}
   if(n.visitTicks===0){n.visitPlace='';n.visitPartner='';}
  }
  if(n.interactionTicks>0){n.interactionTicks--;if(n.interactionTicks===0){n.interactionCue='';n.interactionPartner='';}}
  if(n.activityPlace!==routine.place){n.activityPlace=routine.place;n.activityLabel=routine.label;recordNpcAmbition(n,routine.place);}
  n.isTeacher=!!(n.graduated&&['Guru Magang','Guru'].includes(n.career));
  if(n.isTeacher){n.teacherSubject=n.teacherSubject||npcTeacherSubject(n);recordNpcTeacherClass(n,routine.place);if(routine.place==='class'&&n.teacherDays!==state.day){n.teacherDays=state.day;n.teacherTeachingDays=(n.teacherTeachingDays||0)+1;}}
  npcAcademicRecord(n,routine.place);
  n.mood=routine.mood;n.y=routine.y;n.goal=routine.goal;
  const poses={dorm:(state.hour>=22||state.hour<6)?'sleep':'relax',canteen:'eat',class:'study',library:'read',training:'practice',clinic:'recover'};
  n.pose=n.isTeacher&&routine.place==='class'?'teach':n.isTeacher&&routine.place==='training'?'teach':poses[routine.place]||'idle';
  // Place each student beside the prop used by the current activity.
  const targets={training:[62,49],class:[27,50],library:[27,50],canteen:[50,51],dorm:n.pose==='sleep'?[52,48]:[48,57],clinic:[50,50]};
  const target=targets[routine.place]||[50,58];
  n.roomGoalX=target[0]+(i%3-1)*5;
  n.roomGoalY=target[1]+(i%2?4:-4);
  n.x+=(n.goal-n.x)*.09;
  if(!Number.isFinite(n.roomX))n.roomX=18+i*15;
  if(!Number.isFinite(n.roomY))n.roomY=58+(i%3)*8;
  if(!Number.isFinite(n.roomGoalX))n.roomGoalX=18+i*13;
  if(!Number.isFinite(n.roomGoalY))n.roomGoalY=60+(i%2)*9;
  n.roomX+=(n.roomGoalX-n.roomX)*.12;
  n.roomY+=(n.roomGoalY-n.roomY)*.12;
 });
 updateNpcSocial();
}
function timeLabel(){return String(state.hour).padStart(2,'0')+':'+String(state.minute).padStart(2,'0')}
function addNotice(msg){state.notices.unshift(msg);state.notices=state.notices.slice(0,3);render()}
function outbreakSeason(){return Math.floor((state.day-1)/28)+1;}
function outbreakStart(){
 const season=outbreakSeason(),event=state.dungeonOutbreak;if(event.season!==season){event.season=season;event.count=0;event.active=null;}if(event.active||event.count>=2)return false;
 const names=['Gelombang Golem Rune','Kawanan Serigala Bayangan','Serbuan Ksatria Tulang','Badai Wraith Kabut'],title=names[Math.floor(Math.random()*names.length)];
 event.count++;event.active={id:'outbreak-'+state.day+'-'+event.count,title,season,day:state.day,threat:760+Math.floor(Math.random()*141),maxThreat:900,daysLeft:5,phase:1,guildCalled:false,boss:'Kolossus Gerbang Void',contribution:{player:0,teachers:0,adventurers:0,smiths:0,headmaster:0,guild:0}};
 event.history=event.history||[];event.history.unshift({day:state.day,season,title,status:'Berlangsung'});event.history=event.history.slice(0,8);state.notices.unshift('DARURAT AKADEMI! '+title+' keluar dari dungeon dan mengancam lingkungan akademi!');return true;
}
const defenseStructures=[{id:'tower',name:'Menara Sihir',icon:'🔮',desc:'Penyihir penjaga menyerang monster dari kejauhan.',base:65,coins:120,materials:{crystalShard:2,runeDust:2}},{id:'barrier',name:'Gerbang & Barikade Rune',icon:'🛡',desc:'Memperlambat laju monster dan memperkuat pertahanan kampus.',base:48,coins:100,materials:{runeDust:3,stoneHeart:1}},{id:'cannon',name:'Meriam Rune',icon:'💥',desc:'Meriam sihir memberi kerusakan besar pada gelombang monster.',base:90,coins:180,materials:{crystalShard:3,monsterCore:2}},{id:'barracks',name:'Barak Penjaga',icon:'⚔',desc:'Melatih penjaga akademi agar membantu pertahanan setiap hari.',base:38,coins:150,materials:{monsterCore:2,boneFragment:2}}];
function academyDefensePower(){const d=state.academyDefense||{};return defenseStructures.reduce((sum,x)=>sum+(d[x.id]||0)*x.base,0);}
function academyDefensePanel(){const d=state.academyDefense||{};return '<section class="academy-defense-panel"><div class="defense-head"><div><small>INFRASTRUKTUR PERTAHANAN</small><b>🏰 Benteng Akademi Arcanum</b><p>Tingkatkan fasilitas pertahanan. Struktur otomatis membantu saat invasi monster terjadi.</p></div><strong>Rating '+academyDefensePower()+'</strong></div><div class="defense-grid">'+defenseStructures.map(x=>{const level=d[x.id]||0,cost=Math.round(x.coins*Math.pow(1.55,level)),mat=Object.entries(x.materials).map(([k,v])=>materialNames[k]+' '+(v*(level+1))).join(' · ');return '<article class="defense-card"><div class="defense-card-title"><span>'+x.icon+'</span><div><b>'+x.name+'</b><small>Level '+level+'/5</small></div></div><p>'+x.desc+'</p><small class="defense-cost">Upgrade: '+cost+' koin · '+mat+'</small><button data-defense-upgrade="'+x.id+'" '+(level>=5?'disabled':'')+'> '+(level>=5?'Level Maksimal':'Tingkatkan Fasilitas')+'</button></article>';}).join('')+'</div><small class="defense-note">Efek aktif: '+academyDefensePower()+' daya pertahanan per hari invasi. Pembangunan permanen dan tersimpan dalam save.</small></section>';}
function academyDefenseUpgrade(id){const x=defenseStructures.find(v=>v.id===id),d=state.academyDefense;if(!x)return;const level=d[id]||0;if(level>=5)return addNotice('Fasilitas sudah mencapai level maksimal.');const cost=Math.round(x.coins*Math.pow(1.55,level)),materials=Object.fromEntries(Object.entries(x.materials).map(([k,v])=>[k,v*(level+1)]));if(state.coins<cost)return addNotice('Koin belum cukup untuk meningkatkan '+x.name+'.');if(!hasMaterials(materials))return addNotice('Material belum cukup. Dibutuhkan '+Object.entries(materials).map(([k,v])=>materialNames[k]+' '+v).join(', ')+'.');state.coins-=cost;spendMaterials(materials);d[id]=level+1;addNotice(x.name+' berhasil ditingkatkan ke level '+d[id]+'!');saveGame();render();}
const expansionPlans=[{id:'greenhouse',name:'Rumah Kaca Alkimia',icon:'🌿',desc:'Menanam bahan ramuan dan tanaman magis.',cost:260,days:7,materials:{crystalShard:2,runeDust:3},benefit:'Setiap 3 hari: 2 Debu Rune dan 1 Pecahan Kristal.'},{id:'libraryWing',name:'Sayap Perpustakaan Agung',icon:'📚',desc:'Ruang studi tambahan untuk seluruh siswa.',cost:320,days:8,materials:{ancientEssence:1,crystalShard:3},benefit:'Setiap hari: pengetahuan siswa +1.'},{id:'observatory',name:'Observatorium Astral',icon:'🔭',desc:'Mengamati konstelasi untuk menemukan kristal.',cost:420,days:10,materials:{crystalShard:4,ancientEssence:1},benefit:'Setiap 7 hari: 2 kristal.'},{id:'portalHall',name:'Aula Portal Ekspedisi',icon:'🌀',desc:'Ruang persiapan ekspedisi dan perjalanan dungeon.',cost:520,days:12,materials:{monsterCore:3,ancientEssence:2},benefit:'Setiap ekspedisi dungeon: energi awal +5 (bonus persiapan).'}];
function academyExpansionPanel(){const e=state.academyExpansion,project=e.project,available=expansionPlans.filter(p=>!e.built.includes(p.id));return '<section class="academy-expansion-panel"><div class="expansion-head"><div><small>PEMBANGUNAN & PENGEMBANGAN KAMPUS</small><b>🏗 Perluasan Akademi</b><p>Bangun fasilitas baru dan pekerjakan NPC sebagai pekerja konstruksi. Pembangunan berjalan setiap pergantian hari.</p></div><strong>'+e.built.length+'/4</strong></div><div class="expansion-built">'+(e.built.length?e.built.map(id=>{const p=expansionPlans.find(x=>x.id===id);return '<span>'+p.icon+' '+p.name+'</span>';}).join(''):'<small>Belum ada gedung tambahan yang selesai dibangun.</small>')+'</div>'+(project?'<div class="construction-active"><b>🚧 Sedang dibangun: '+expansionPlans.find(p=>p.id===project.id).name+'</b><div class="construction-bar"><i style="width:'+Math.min(100,Math.round(project.progress/project.days*100))+'%"></i></div><small>Progres '+project.progress.toFixed(1)+' / '+project.days+' hari · Pekerja: '+e.workers.length+'</small></div>':'<div class="expansion-plans">'+available.map(p=>'<article class="expansion-card"><b>'+p.icon+' '+p.name+'</b><p>'+p.desc+'</p><small>'+p.days+' hari · '+p.cost+' koin · '+Object.entries(p.materials).map(([k,v])=>materialNames[k]+' '+v).join(' · ')+'</small><button data-expansion-start="'+p.id+'">Mulai pembangunan</button></article>').join('')+'</div>')+'<div class="expansion-labor"><div><b>Tim konstruksi</b><small>'+e.workers.length+' pekerja aktif · biaya rekrut 35 koin/orang</small></div><select data-expansion-worker>'+state.npcs.filter(n=>!e.workers.includes(n.name)&&!n.isTeacher).map(n=>'<option value="'+n.name+'">'+n.name+'</option>').join('')+'</select><button data-expansion-hire '+(state.npcs.every(n=>e.workers.includes(n.name)||n.isTeacher)?'disabled':'')+'>＋ Rekrut pekerja</button></div><small class="expansion-note">'+(project?'Setiap pekerja menambah 0,6 hari progres per hari.':'Pekerja dapat direkrut kapan saja dan akan mempercepat proyek berikutnya.')+'</small></section>';}
function academyExpansionStart(id){const e=state.academyExpansion,p=expansionPlans.find(x=>x.id===id);if(!p||e.project||e.built.includes(id))return;if(state.coins<p.cost)return addNotice('Koin belum cukup untuk memulai pembangunan.');if(!hasMaterials(p.materials))return addNotice('Material belum cukup: '+Object.entries(p.materials).map(([k,v])=>materialNames[k]+' '+v).join(', ')+'.');state.coins-=p.cost;spendMaterials(p.materials);e.project={id:p.id,progress:0,days:p.days};addNotice('Pembangunan '+p.name+' dimulai!');saveGame();render();}
function academyExpansionHire(){const e=state.academyExpansion,name=app.querySelector('[data-expansion-worker]')?.value,n=state.npcs.find(x=>x.name===name);if(!n||e.workers.includes(name)||n.isTeacher)return addNotice('NPC tersebut tidak tersedia untuk pekerjaan konstruksi.');if(state.coins<35)return addNotice('Butuh 35 koin untuk merekrut pekerja.');state.coins-=35;e.workers.push(name);n.career='Pekerja Konstruksi';n.constructionWorker=true;addNotice(name+' bergabung sebagai pekerja konstruksi.');saveGame();render();}
function academyExpansionDaily(){const e=state.academyExpansion;if(e.project){e.project.progress+=1+e.workers.length*0.6;if(e.project.progress>=e.project.days){const p=expansionPlans.find(x=>x.id===e.project.id);e.built.push(p.id);e.project=null;state.coins+=40;state.notices.unshift(p.name+' selesai dibangun! Akademi mendapat bonus peresmian 40 koin.');}}if(e.built.includes('greenhouse')&&state.day%3===0){grantMaterial('runeDust',2);grantMaterial('crystalShard',1);}if(e.built.includes('libraryWing'))state.student.knowledge=Math.min(100,(state.student.knowledge||0)+1);if(e.built.includes('observatory')&&state.day%7===0)state.gems+=2;if(e.built.includes('portalHall'))state.dungeonPreparationBonus=5;}
function academyReputation(){const students=state.npcs.filter(n=>!n.graduated&&!n.constructionWorker),teachers=state.npcs.filter(n=>n.isTeacher),facilities=state.academyExpansion.built.length,defense=academyDefensePower(),avg=students.length?students.reduce((a,n)=>a+(Number(n.moodScore)||65),0)/students.length:65,awards=state.academyOps?.weeklyReports?.length||0;return Math.max(0,Math.min(100,Math.round(24+facilities*9+Math.min(20,teachers.length*4)+Math.min(15,defense/30)+avg*.22+Math.min(10,awards*2))));}
function academyAdmissionIntake(){const a=state.academyAdmissions;if(!a.open||a.lastIntakeDay===state.day||state.day%7!==1)return;const enrolled=state.npcs.filter(n=>!n.graduated&&!n.constructionWorker).length+1,slots=Math.max(0,a.capacity-enrolled-a.applicants.length),rep=academyReputation(),count=Math.min(slots,1+Math.floor(rep/35)+(Math.random()<.35?1:0));const first=['Arin','Liora','Soren','Neria','Tarin','Veya','Orin','Selka','Milo','Eira','Riven','Asha','Nolan','Kira','Thalen'],last=['Valewood','Mooncrest','Ashborne','Dawnmere','Starfall','Emberlyn','Frostvale','Ravenhart'];for(let i=0;i<count;i++){let name;do{name=first[Math.floor(Math.random()*first.length)]+' '+last[Math.floor(Math.random()*last.length)];}while(state.npcs.some(n=>n.name===name)||a.applicants.some(n=>n.name===name));a.applicants.push({id:a.nextId++,name,family:['Keluarga pedagang','Keluarga penyihir','Keluarga petani rune','Keluarga penjelajah','Keluarga penjaga kota'][Math.floor(Math.random()*5)],familySupport:20+Math.floor(Math.random()*81),talent:['Pengendali Mana','Ahli Strategi','Bakat Alkimia','Peka Rune','Penyembuh Alami','Penjinak Familiar'][Math.floor(Math.random()*6)],element:['Api','Air','Angin','Tanah','Cahaya','Bayangan'][Math.floor(Math.random()*6)],knowledge:8+Math.floor(Math.random()*22),power:8+Math.floor(Math.random()*20),control:7+Math.floor(Math.random()*20),accuracy:8+Math.floor(Math.random()*20),defense:7+Math.floor(Math.random()*18),potential:45+Math.floor(Math.random()*51),personality:['Ramah','Kompetitif','Kutu Buku','Pendiam','Ambisius'][Math.floor(Math.random()*5)],origin:['Kota Arkanum','Desa Lembah Rune','Pelabuhan Kabut','Pegunungan Bara'][Math.floor(Math.random()*4)]});}a.lastIntakeDay=state.day;if(count)state.notices.unshift(count+' calon siswa baru datang untuk seleksi Akademi Arcanum.');}
function academyAdmissionDecision(id,scholarship=false){const a=state.academyAdmissions,c=a.applicants.find(x=>x.id===Number(id));if(!c)return;const enrolled=state.npcs.filter(n=>!n.graduated&&!n.constructionWorker).length+1;if(enrolled>=a.capacity)return addNotice('Kuota siswa penuh. Tingkatkan kapasitas akademi terlebih dahulu.');if(state.coins<20)return addNotice('Butuh 20 koin pribadi untuk biaya penerimaan siswa.');if(scholarship&&a.scholarships>=2)return addNotice('Kuota beasiswa semester ini sudah digunakan.');state.coins-=20;a.applicants=a.applicants.filter(x=>x.id!==c.id);const n={name:c.name,personality:c.personality,socialNote:'Siswa baru · '+c.origin,x:.15+Math.random()*.7,y:Math.floor(Math.random()*4),roomX:30+Math.random()*40,roomY:60+Math.random()*18,roomGoalX:25+Math.random()*50,roomGoalY:55+Math.random()*22,color:['#e58c54','#78b8d9','#a58acb','#8fc5a1','#d7b66c'][Math.floor(Math.random()*5)],goal:Math.random(),mood:'Antusias',element:c.element,friend:10,grade:1,level:1,knowledge:c.knowledge,power:c.power,control:c.control,accuracy:c.accuracy,defense:c.defense,admissionPotential:c.potential,family:c.family,familySupport:c.familySupport,talent:c.talent,club:null,friends:[],rival:null,adaptation:0,graduated:false,scholarshipDays:scholarship?7:0,teacherStudents:0};state.npcs.push(n);if(scholarship){a.scholarships++;state.academyFinance.treasury=Math.max(0,state.academyFinance.treasury-35);}a.enrolledTotal++;n.club=['duel','alchemy','explore','arts'][Math.floor(Math.random()*4)];n.adaptation=0;a.history.unshift({day:state.day,name:c.name,scholarship});a.history=a.history.slice(0,10);addNotice(c.name+' resmi diterima sebagai siswa'+(scholarship?' melalui beasiswa 7 hari!':'!'));saveGame();render();}
function academyAdmissionToggle(){const a=state.academyAdmissions;a.open=!a.open;addNotice('Pendaftaran siswa '+(a.open?'dibuka.':'ditutup sementara.'));saveGame();render();}
function academyAdmissionsPanel(){const a=state.academyAdmissions,students=state.npcs.filter(n=>!n.graduated&&!n.constructionWorker).length+1,rep=academyReputation(),rank=rep>=85?'Akademi Legendaris':rep>=65?'Akademi Terkenal':rep>=45?'Akademi Berkembang':rep>=25?'Akademi Lokal':'Akademi Baru';return '<section class="academy-admissions-panel"><div class="admissions-head"><div><small>REPUTASI & PENERIMAAN SISWA</small><b>🎓 Pendaftaran Akademi</b><p>Reputasi meningkat melalui fasilitas, kualitas staf, pertahanan, dan prestasi akademi.</p></div><strong>'+rep+'<small>/100 · '+rank+'</small></strong></div><div class="reputation-track"><i style="width:'+rep+'%"></i></div><div class="admission-stats"><span>👥 Siswa aktif <b>'+students+'/'+a.capacity+'</b></span><span>📨 Pelamar <b>'+a.applicants.length+'</b></span><span>🏅 Beasiswa <b>'+a.scholarships+'/2</b></span></div><div class="admission-toggle"><span>Pendaftaran '+(a.open?'dibuka':'ditutup')+' · Seleksi mingguan</span><button data-admission-toggle>'+(a.open?'Tutup pendaftaran':'Buka pendaftaran')+'</button></div>'+(a.applicants.length?'<div class="applicant-list">'+a.applicants.map(c=>'<article class="applicant-card"><div><b>'+c.name+'</b><small>'+c.element+' · '+c.personality+' · Potensi '+c.potential+'</small><small>Pengetahuan '+c.knowledge+' · Kekuatan '+c.power+' · Asal '+c.origin+'</small></div><div class="applicant-actions"><button data-admit="'+c.id+'">Terima · 20 koin</button><button data-scholarship="'+c.id+'" '+(a.scholarships>=2?'disabled':'')+'>Beasiswa</button><button class="admission-reject" data-reject="'+c.id+'">Tolak</button></div></article>').join('')+'</div>':'<div class="no-applicants">'+(a.open?'Belum ada pelamar. Kandidat baru datang setiap pekan.':'Pendaftaran ditutup. Buka kembali untuk menerima calon siswa.')+'</div>')+'<small class="admission-foot">Kuota '+a.capacity+' siswa · Beasiswa membebaskan biaya sekolah selama 7 hari dan menggunakan 35 koin dari kas akademi. Penerimaan siswa memerlukan 20 koin pribadi.</small></section>';}
function academyFamilyWeekly(){const f=state.academyFamily;if(f.lastFamilyDay===state.day||state.day%7!==5)return;f.lastFamilyDay=state.day;const students=state.npcs.filter(n=>!n.graduated&&!n.constructionWorker);students.forEach(n=>{if(!n.family)n.family=['Keluarga pedagang','Keluarga penyihir','Keluarga petani rune','Keluarga penjelajah','Keluarga penjaga kota'][Math.floor(Math.random()*5)];if(!n.talent)n.talent=['Pengendali Mana','Ahli Strategi','Bakat Alkimia','Peka Rune','Penyembuh Alami'][Math.floor(Math.random()*5)];if(Math.random()<.22){const sibling=['kakak','adik','saudara sepupu'][Math.floor(Math.random()*3)];const note=n.name+' menerima surat dari '+n.family+'. Kabar dari rumah menyebut '+sibling+'-nya menanyakan kehidupan akademi.';f.mailbox.unshift({id:state.day+'-'+n.name,type:'letter',day:state.day,name:n.name,title:'Surat dari rumah',detail:note,read:false});n.moodScore=Math.min(100,(n.moodScore||65)+4);n.familyBond=Math.min(100,(n.familyBond||50)+3);recordNpcLifeEvent(n,'Menerima surat keluarga','Kabar dari rumah membuatnya lebih bersemangat.');}});if(state.day-f.lastVisitDay>=28&&students.length&&Math.random()<.8){const n=students[Math.floor(Math.random()*students.length)];f.lastVisitDay=state.day;const detail='Keluarga '+n.name+' datang berkunjung ke akademi. Mereka membawa bekal dan memberi semangat.';f.visits.unshift({day:state.day,name:n.name,detail});f.mailbox.unshift({id:'visit-'+state.day+'-'+n.name,type:'visit',day:state.day,name:n.name,title:'Kunjungan keluarga',detail,read:false});n.moodScore=Math.min(100,(n.moodScore||65)+12);n.familyBond=Math.min(100,(n.familyBond||50)+8);recordNpcLifeEvent(n,'Dikunjungi keluarga',detail);}f.mailbox=f.mailbox.slice(0,15);f.visits=f.visits.slice(0,8);saveGame();}
function academyFamilySendLetter(name){const n=state.npcs.find(x=>x.name===name);if(!n)return;if(state.coins<5)return addNotice('Butuh 5 koin untuk mengirim surat melalui kurir akademi.');state.coins-=5;n.familyBond=Math.min(100,(n.familyBond||50)+6);n.moodScore=Math.min(100,(n.moodScore||65)+3);state.academyFamily.mailbox.unshift({id:'out-'+state.day+'-'+name+'-'+Math.random(),type:'outgoing',day:state.day,name,title:'Surat dikirim',detail:'Kamu membantu '+name+' mengirim surat kepada '+(n.family||'keluarga')+'.',read:true});recordNpcLifeEvent(n,'Mengirim surat ke rumah','Mengirim kabar kepada keluarga melalui kurir akademi.');addNotice('Surat '+name+' dikirim.');saveGame();render();}
function academyFamilyRead(id){const m=state.academyFamily.mailbox.find(x=>String(x.id)===String(id));if(!m)return;m.read=true;addNotice(m.title+' · '+m.detail);saveGame();render();}
function academyFamilyPanel(){const f=state.academyFamily,students=state.npcs.filter(n=>!n.graduated&&!n.constructionWorker),recent=f.mailbox.slice(0,4),featured=students.slice(0,4);return '<section class="academy-family-panel"><div class="family-head"><div><small>SURAT, KELUARGA & KUNJUNGAN</small><b>✉ Kehidupan Keluarga Akademi</b><p>Keluarga tetap menjadi bagian dari perjalanan siswa, meski mereka tinggal jauh dari rumah.</p></div><strong>'+f.mailbox.filter(m=>!m.read).length+'<small>surat baru</small></strong></div><div class="family-roster">'+featured.map(n=>'<article><div><b>'+n.name+'</b><small>'+(n.family||'Keluarga Akademi')+' · Ikatan keluarga '+(n.familyBond||50)+'/100</small><small>'+(n.familySupport?'Dukungan keluarga '+n.familySupport+'/100':'Sedang beradaptasi dengan kehidupan asrama')+'</small></div><button data-family-letter="'+n.name+'">Kirim surat · 5 koin</button></article>').join('')+'</div><div class="family-mailbox"><b>Kotak surat akademi</b>'+(recent.length?recent.map(m=>'<article class="'+(m.read?'read':'unread')+'"><div><b>'+m.title+' · '+m.name+'</b><small>Hari '+m.day+' · '+m.detail+'</small></div>'+(m.read?'':'<button data-family-read="'+String(m.id).replace(/"/g,'')+'">Baca</button>')+'</article>').join(''):'<p>Belum ada surat atau kunjungan. Surat keluarga biasanya tiba setiap pekan.</p>')+'</div><small class="family-foot">Kunjungan keluarga dapat terjadi setiap empat pekan. Surat dan kunjungan meningkatkan semangat serta ikatan keluarga siswa.</small></section>';}

const academyAnnualEvents=[
 {id:'spring',offset:8,name:'Festival Musim Semi',icon:'✿',desc:'Pasar siswa, taman bunga, dan pertunjukan sihir.',activity:'Bantu dekorasi festival',reward:55,energy:8,kind:'social'},
 {id:'elements',offset:22,name:'Turnamen Antarelemen',icon:'⚔',desc:'Kompetisi persahabatan enam elemen.',activity:'Ikuti pertandingan elemen',reward:85,energy:16,kind:'duel'},
 {id:'sports',offset:36,name:'Hari Olahraga Sihir',icon:'🏆',desc:'Balap sapu, estafet rune, dan tantangan tim.',activity:'Ikuti lomba akademi',reward:65,energy:12,kind:'sport'},
 {id:'dance',offset:50,name:'Pesta Dansa Akademi',icon:'♫',desc:'Malam dansa, musik, dan kesempatan mempererat hubungan.',activity:'Hadiri pesta dansa',reward:60,energy:8,kind:'social'},
 {id:'exams',offset:64,name:'Ujian Akhir Semester',icon:'✎',desc:'Ujian teori dan praktik untuk mengukur kemajuan siswa.',activity:'Kerjakan ujian semester',reward:75,energy:14,kind:'study'},
 {id:'graduation',offset:78,name:'Upacara Kelulusan',icon:'🎓',desc:'Rayakan para siswa yang menyelesaikan pendidikan.',activity:'Hadiri upacara kelulusan',reward:70,energy:6,kind:'social'},
 {id:'winter',offset:92,name:'Liburan Akademi',icon:'❄',desc:'Pekan istirahat, kunjungan kota, dan kegiatan santai.',activity:'Ikuti kegiatan liburan',reward:45,energy:4,kind:'rest'},
 {id:'arcane',offset:106,name:'Pekan Pameran Arkanum',icon:'✧',desc:'Pameran karya, ramuan, dan perlengkapan buatan siswa.',activity:'Pamerkan karya akademi',reward:80,energy:10,kind:'craft'}
];
function academyCalendarInfo(){
 const year=Math.floor((state.day-1)/112)+1,dayInYear=(state.day-1)%112+1;
 const active=academyAnnualEvents.find(e=>dayInYear>=e.offset&&dayInYear<e.offset+2);
 const next=academyAnnualEvents.find(e=>e.offset>dayInYear)||academyAnnualEvents[0];
 const nextDay=next.offset>dayInYear?next.offset-dayInYear:112-dayInYear+next.offset;
 return {year,dayInYear,season:Math.floor((dayInYear-1)/28)+1,active,next,nextDay,key:year+'-'+(active?.id||'none')};
}
function academyCalendarNpcScore(n,e){
 const v=e.kind==='duel'?(Number(n.power||0)*2+Number(n.control||0)*2+Number(n.grade||1)*5):e.kind==='sport'?(Number(n.agility||0)*2+Number(n.energy||50)*.3):e.kind==='study'?(Number(n.knowledge||0)*2+Number(n.grade||1)*7):e.kind==='craft'?(Number(n.smithingLevel||n.forgeSkill||0)*3+Number(n.knowledge||0)):e.kind==='social'?(Number(n.friend||45)+Number(n.moodScore||60)+Number(n.adaptation||40)*.3):Number(n.moodScore||60)+Number(n.adaptation||40);
 return Math.round(v+((String(n.name||'').length*7+state.day*3)%11));
}
function academyCalendarDaily(){
 const cal=state.academyCalendar,info=academyCalendarInfo();
 if(cal.lastNpcDay===state.day)return;cal.lastNpcDay=state.day;
 if(info.active){
  const e=info.active,key=info.year+'-'+e.id;
  if(!cal.results[key]){
   const attendees=state.npcs.filter(n=>!n.graduated&&!n.constructionWorker);
   const ranked=attendees.map(n=>({name:n.name,score:academyCalendarNpcScore(n,e),element:n.element||'Arcane'})).sort((x,y)=>y.score-x.score);
   const result={key,day:state.day,title:e.name,winner:ranked[0]?.name||'Belum ada peserta',podium:ranked.slice(0,3),attendees:attendees.length};
   cal.results[key]=result;cal.history.unshift({key,day:state.day,title:e.name,attendees:attendees.length,winner:result.winner});cal.history=cal.history.slice(0,12);
   if(ranked[0]){const winner=attendees.find(n=>n.name===ranked[0].name);if(winner){winner.moodScore=Math.min(100,(winner.moodScore||60)+8);winner.academyAwards=winner.academyAwards||[];winner.academyAwards.unshift({day:state.day,title:e.name});winner.academyAwards=winner.academyAwards.slice(0,8);recordNpcLifeEvent(winner,'Meraih penghargaan: '+e.name,'Menjadi peserta terbaik dalam acara tahunan akademi.');}}
   attendees.forEach(n=>{n.moodScore=Math.min(100,(n.moodScore||60)+2);if(e.kind==='study')n.knowledge=Math.min(100,(n.knowledge||40)+1);if(e.kind==='social')n.friend=Math.min(100,(n.friend||45)+1);});
  }
 }
}
function academyCalendarJoin(){
 const info=academyCalendarInfo(),e=info.active,cal=state.academyCalendar;
 if(!e)return addNotice('Belum ada acara besar hari ini. Lihat jadwal acara berikutnya.');
 const key=info.year+'-'+e.id;if(cal.joined.includes(key))return addNotice('Kamu sudah mengikuti acara '+e.name+' tahun ini.');
 if(state.energy<e.energy)return addNotice('Energi belum cukup untuk mengikuti kegiatan ini.');
 const result=cal.results[key]||null,playerScore=academyCalendarPlayerScore(e),rivals=(result?.podium||[]).map(x=>x.score);
 const placement=Math.max(1,Math.min(4,1+rivals.filter(x=>x>playerScore).length));
 const bonus=placement===1?45:placement===2?25:placement===3?12:0;
 state.energy-=e.energy;state.coins+=e.reward+bonus;state.student.xp=(state.student.xp||0)+18+(placement===1?12:placement===2?6:0);
 if(e.kind==='duel'){state.student.power=(state.student.power||0)+1;state.student.control=(state.student.control||0)+2;state.housePoints=(state.housePoints||0)+(placement===1?15:8);}
 if(e.kind==='study'){state.student.knowledge=(state.student.knowledge||0)+3;state.student.gradeProgress=(state.student.gradeProgress||0)+2;}
 if(e.kind==='social'){state.student.mood=Math.min(100,(state.student.mood||60)+8);if(state.playerPartner)state.relationship=Math.min(100,(state.relationship||50)+3);}
 if(e.kind==='sport')state.student.agility=(state.student.agility||0)+2;
 if(e.kind==='craft')state.smithing.xp=(state.smithing.xp||0)+12;
 if(e.kind==='rest')state.energy=Math.min(100,state.energy+12);
 cal.joined.push(key);cal.joined=cal.joined.slice(-32);
 cal.history.unshift({key,day:state.day,title:e.name+' · Kamu ikut',attendees:1,placement});cal.history=cal.history.slice(0,12);
 const award=placement===1?'Juara 1':placement===2?'Juara 2':placement===3?'Juara 3':'Peserta';
 addNotice('Kegiatan selesai: '+e.name+'. '+award+' — hadiah '+(e.reward+bonus)+' koin dan '+(18+(placement===1?12:placement===2?6:0))+' XP.');saveGame();render();
}
function academyCalendarPlayerScore(e){
 const p=state.student;
 const score=e.kind==='duel'?Number(p.power||0)*2+Number(p.control||0)*2+Number(p.grade||1)*5:e.kind==='sport'?Number(p.agility||0)*2+Number(state.energy||50)*.3:e.kind==='study'?Number(p.knowledge||0)*2+Number(p.grade||1)*7:e.kind==='craft'?Number(state.smithing?.level||1)*3+Number(p.knowledge||0):e.kind==='social'?Number(p.mood||60)+Number(state.relationship||50):Number(p.mood||60)+Number(p.adaptation||50);
 return Math.round(score+((state.day*5+String(p.name||'Siswa').length*3)%11));
}
function academyCalendarPanel(){
 const info=academyCalendarInfo(),e=info.active,next=info.next,cal=state.academyCalendar,key=e?info.year+'-'+e.id:'';
 const joined=!!(e&&cal.joined.includes(key)),recent=cal.history.slice(0,3),result=e?cal.results[key]:null,podium=result?.podium||[];
 return '<section class="academy-calendar-panel"><div class="calendar-head"><div><small>KALENDER AKADEMI · TAHUN '+info.year+'</small><b>▦ Kalender & Event Tahunan</b><p>Musim '+info.season+' · Hari '+info.dayInYear+'/112. NPC mengikuti acara dan bersaing meraih penghargaan.</p></div><strong>'+(e?'SEDANG BERLANGSUNG':'AGENDA BERIKUTNYA')+'</strong></div>'+(e?'<article class="calendar-active"><span>'+e.icon+'</span><div><b>'+e.name+'</b><small>'+e.desc+'</small><small>Hari '+(info.dayInYear-e.offset+1)+' dari 2 · Hadiah dasar '+e.reward+' koin</small></div><button data-calendar-join '+(joined?'disabled':'')+'>'+(joined?'Sudah ikut':e.activity)+'</button></article>'+(result?'<div class="calendar-results"><b>🏅 Papan penghargaan acara</b><div class="calendar-winner">Pemenang NPC: <strong>'+result.winner+'</strong></div>'+(podium.length?podium.map((x,i)=>'<span><b>'+(i+1)+'. '+x.name+'</b><small>'+x.score+' poin</small></span>').join(''):'<small>Belum ada peserta NPC.</small>')+(joined?'<small class="calendar-player-result">Partisipasimu tercatat. Peringkat dan hadiah sudah diberikan.</small>':'')+'</div>':''):'<article class="calendar-next"><span>'+next.icon+'</span><div><b>'+next.name+'</b><small>'+next.desc+'</small><small>Dimulai dalam '+info.nextDay+' hari · Hadiah partisipasi '+next.reward+' koin</small></div></article>')+'<div class="calendar-list">'+academyAnnualEvents.map(x=>'<span class="'+(e&&e.id===x.id?'current':'')+'">'+x.icon+' '+x.name+'</span>').join('')+'</div>'+(state.townLife?.npcHistory?.length?'<div class="town-history npc-town-history"><b>Kabar aktivitas para siswa</b>'+state.townLife.npcHistory.slice(0,3).map(x=>'<small>Hari '+x.day+' · '+x.names.join(' &amp; ')+' — '+x.place+'</small>').join('')+'</div>':'')+(recent.length?'<small class="calendar-history">Riwayat: '+recent.map(x=>'Hari '+x.day+' — '+x.title+(x.winner?' · Pemenang '+x.winner:'')).join(' · ')+'</small>':'<small class="calendar-history">Belum ada catatan event tahun ini.</small>')+'</section>';
}

const townPlaces=[
 {id:'cafe',name:'Kafe Bintang Senja',icon:'☕',desc:'Nikmati minuman hangat dan berbincang dengan pengunjung.',cost:12,energy:3,time:45},
 {id:'park',name:'Taman Kristal',icon:'🌿',desc:'Bersantai di taman kota dan menikmati udara segar.',cost:0,energy:2,time:30},
 {id:'market',name:'Pasar Arkanum',icon:'🛍',desc:'Berburu bahan kerajinan dan melihat kios para pedagang.',cost:0,energy:3,time:45},
 {id:'library',name:'Perpustakaan Kota',icon:'📚',desc:'Membaca arsip kuno dan memperluas wawasan sihir.',cost:5,energy:5,time:60},
 {id:'arcade',name:'Aula Permainan',icon:'🎯',desc:'Ikuti permainan ketangkasan bersama warga kota.',cost:15,energy:8,time:45},
 {id:'plaza',name:'Alun-alun Kota',icon:'✨',desc:'Tempat berkumpul, pertunjukan jalanan, dan bertemu teman.',cost:0,energy:2,time:30}
];
function townNpcOutingsDaily(){
 const t=state.townLife;if(t.lastNpcDay===state.day)return;t.lastNpcDay=state.day;
 const students=state.npcs.filter(n=>!n.graduated&&!n.constructionWorker);if(!students.length)return;
 const count=Math.min(students.length,1+(Math.random()<.48?1:0)+(Math.random()<.14?1:0));
 const chosen=students.slice().sort(()=>Math.random()-.5).slice(0,count);
 const places=['Kafe Bintang Senja','Taman Kristal','Pasar Arkanum','Perpustakaan Kota','Aula Permainan','Alun-alun Kota'];
 const place=places[Math.floor(Math.random()*places.length)];
 chosen.forEach(n=>{n.townVisits=(n.townVisits||0)+1;n.lastTownVisit={day:state.day,place};n.moodScore=Math.min(100,(n.moodScore||60)+4);n.socialNote='Mengunjungi '+place+' di kota';rememberNpc(n,'places',place);recordNpcLifeEvent(n,'Menghabiskan waktu di kota','Mengunjungi '+place+' setelah kegiatan akademi.');});
 let detail=chosen.map(n=>n.name).join(' dan ')+' mengunjungi '+place+'.';
 if(chosen.length>1){const a=chosen[0],b=chosen[1];a.friends=a.friends||[];b.friends=b.friends||[];if(!a.friends.includes(b.name))a.friends.push(b.name);if(!b.friends.includes(a.name))b.friends.push(a.name);a.friend=Math.min(100,(a.friend||0)+4);b.friend=Math.min(100,(b.friend||0)+4);detail+=' Mereka mengobrol dan semakin akrab.';}
 t.npcHistory=t.npcHistory||[];t.npcHistory.unshift({day:state.day,place,names:chosen.map(n=>n.name),detail});t.npcHistory=t.npcHistory.slice(0,10);t.reputation=Math.min(100,(t.reputation||0)+1);
}
const townUpgradeDefs=[
{id:'cafe',name:'Renovasi Kafe',icon:'☕',desc:'Kafe lebih nyaman; kunjungan memberi tambahan mood dan pemulihan energi.',cost:100,mat:'crystalShard'},
{id:'market',name:'Perluasan Pasar',icon:'🛍',desc:'Kios bertambah; kunjungan pasar memberi bahan tambahan.',cost:130,mat:'runeDust'},
{id:'library',name:'Sayap Perpustakaan',icon:'📚',desc:'Koleksi arsip bertambah; belajar di kota memberi pengetahuan ekstra.',cost:150,mat:'ancientEssence'},
{id:'park',name:'Taman Kota',icon:'🌿',desc:'Area hijau diperluas; kegiatan taman memberi mood dan adaptasi ekstra.',cost:110,mat:'stoneHeart'}
];
function townUpgrade(id){
 const d=townUpgradeDefs.find(x=>x.id===id),t=state.townLife;if(!d)return;const level=t.upgrades[id]||0;
 if(level>=3)return addNotice(d.name+' sudah mencapai level maksimum.');
 const coins=Math.round(d.cost*Math.pow(1.7,level)),materials=level+1;
 if((t.reputation||0)<(level+1)*3)return addNotice('Reputasi kota belum cukup. Butuh '+((level+1)*3)+' reputasi.');
 if(state.coins<coins)return addNotice('Koin belum cukup. Butuh '+coins+' koin.');
 if((state.materials[d.mat]||0)<materials)return addNotice('Bahan belum cukup. Butuh '+materials+' '+d.mat+'.');
 state.coins-=coins;state.materials[d.mat]-=materials;t.upgrades[id]=level+1;t.reputation=Math.min(100,t.reputation+2);
 addNotice(d.name+' berhasil ditingkatkan ke level '+(level+1)+'!');saveGame();render();
}
function townActivity(id,invitedName=null){
 const p=townPlaces.find(x=>x.id===id),t=state.townLife;if(!p)return;
 const key=String(state.day),used=t.visited[key]||[];
 if(used.includes(id))return addNotice('Kamu sudah mengunjungi '+p.name+' hari ini. Coba tempat lain besok.');
 if(state.coins<p.cost)return addNotice('Koinmu belum cukup untuk kegiatan di '+p.name+'.');
 if(state.energy<p.energy)return addNotice('Energi belum cukup. Istirahat dahulu.');
 state.coins-=p.cost;state.energy-=p.energy;used.push(id);t.visited[key]=used;
 const eligible=state.npcs.filter(n=>!n.graduated&&!n.constructionWorker),invited=invitedName?eligible.find(n=>n.name===invitedName):null,meet=invited||(eligible.length&&Math.random()<.68?eligible[Math.floor(Math.random()*eligible.length)]:null);
 let detail='';
 if(id==='cafe'){const bonus=state.townLife.upgrades.cafe||0;state.mood=Math.min(100,state.mood+9+bonus*3);state.energy=Math.min(100,state.energy+bonus*2);state.hunger=Math.min(100,state.hunger+14);detail='Mood +'+(9+bonus*3)+', energi +'+(bonus*2)+' dan rasa lapar berkurang.';}
 if(id==='park'){const bonus=state.townLife.upgrades.park||0;state.mood=Math.min(100,state.mood+8+bonus*2);state.student.adaptation=Math.min(100,(state.student.adaptation||0)+2+bonus);detail='Mood +'+(8+bonus*2)+' dan adaptasi +'+(2+bonus)+'.';}
 if(id==='market'){const mats=['runeDust','crystalShard','monsterCore'];const mat=mats[Math.floor(Math.random()*mats.length)],qty=1+(state.townLife.upgrades.market||0);state.materials[mat]=(state.materials[mat]||0)+qty;detail='Menemukan '+qty+' '+({runeDust:'Rune Dust',crystalShard:'Crystal Shard',monsterCore:'Monster Core'}[mat])+' dari pedagang.';}
 if(id==='library'){const bonus=state.townLife.upgrades.library||0;state.student.knowledge=(state.student.knowledge||0)+2+bonus;state.student.xp=(state.student.xp||0)+5+bonus*2;detail='Pengetahuan +'+(2+bonus)+' dan XP +'+(5+bonus*2)+'.';}
 if(id==='arcade'){const win=Math.random()<.58;if(win){state.coins+=28;state.student.agility=(state.student.agility||0)+2;detail='Menang permainan! Hadiah 28 koin dan kelincahan +2.';}else{state.student.agility=(state.student.agility||0)+1;detail='Belum menang, tetapi kelincahan meningkat +1.';}}
 if(id==='plaza'){state.mood=Math.min(100,state.mood+6);detail='Mood +6 setelah menikmati pertunjukan kota.';}
 if(meet){const bondGain=invited?12:5;meet.friend=Math.min(100,(meet.friend||0)+bondGain);meet.moodScore=Math.min(100,(meet.moodScore||60)+(invited?7:2));meet.socialNote=(invited?'Pergi bersama ':'Bertemu ')+state.student.name+' di '+p.name;rememberNpc(meet,'places',p.name);recordNpcLifeEvent(meet,'Bertemu di '+p.name,'Menghabiskan waktu bersama '+state.student.name+' di kota.');detail+=(invited?' Menghabiskan waktu bersama ':' Bertemu ')+meet.name+'; kedekatan +'+bondGain+'.';}
 t.reputation=Math.min(100,(t.reputation||0)+1);t.history.unshift({day:state.day,place:p.name,detail});t.history=t.history.slice(0,12);
 advanceTime(p.time);completeQuest();addNotice('Kunjungan ke '+p.name+' selesai. '+detail);saveGame();render();
}
function townInvite(name){
 const npc=state.npcs.find(n=>n.name===name&&!n.graduated&&!n.constructionWorker);if(!npc)return addNotice('Siswa tersebut tidak bisa diajak saat ini.');
 if((state.townLife.visited[String(state.day)]||[]).includes('cafe'))return addNotice('Kamu sudah memakai jatah kunjungan kafe hari ini.');
 townActivity('cafe',name);
}
function townDistrictPanel(){
 const t=state.townLife,used=t.visited[String(state.day)]||[],recent=t.history.slice(0,3);
 return '<section class="town-district-panel"><div class="town-head"><div><small>KEHIDUPAN DI LUAR KAMPUS</small><b>🏙 Distrik Kota Arcanum</b><p>Keluar dari akademi untuk beristirahat, berbelanja, belajar, dan bertemu teman.</p></div><strong>'+t.reputation+'<small>reputasi kota</small></strong></div><div class="town-upgrades"><b>Pengembangan distrik</b>'+townUpgradeDefs.map(d=>{const lv=t.upgrades[d.id]||0,cost=Math.round(d.cost*Math.pow(1.7,lv));return '<article class="town-upgrade"><span>'+d.icon+'</span><div><b>'+d.name+' · Lv.'+lv+'/3</b><small>'+d.desc+'</small><small>Biaya berikutnya: '+(lv>=3?'Maksimum':cost+' koin · '+(lv+1)+' '+d.mat+' · '+((lv+1)*3)+' reputasi')+'</small></div><button data-town-upgrade="'+d.id+'" '+(lv>=3?'disabled':'')+'>Tingkatkan</button></article>';}).join('')+'</div><div class="town-grid">'+townPlaces.map(p=>'<article class="town-place"><span>'+p.icon+'</span><div><b>'+p.name+'</b><small>'+p.desc+'</small><small>Biaya '+(p.cost?p.cost+' koin':'Gratis')+' · Energi '+p.energy+' · '+p.time+' menit</small></div><button data-town-visit="'+p.id+'" '+(used.includes(p.id)?'disabled':'')+'>'+(used.includes(p.id)?'Dikunjungi':'Kunjungi')+'</button></article>').join('')+'</div><div class="town-invite"><b>☕ Ajak teman menikmati waktu di kota</b><small>Pilih teman sekolah untuk pergi bersamamu ke Kafe Bintang Senja. Kunjungan ini mempererat hubungan kalian.</small><div class="town-invite-list">'+state.npcs.filter(n=>!n.graduated&&!n.constructionWorker).sort((a,b)=>(b.friend||0)-(a.friend||0)).slice(0,4).map(n=>'<article><span>✦</span><div><b>'+n.name+'</b><small>'+((n.friend||0)>=70?'Sahabat dekat':(n.friend||0)>=40?'Teman akrab':'Teman sekolah')+' · Kedekatan '+(n.friend||0)+'</small></div><button data-town-invite="'+n.name+'" '+(used.includes('cafe')?'disabled':'')+'>Ajak</button></article>').join('')+'</div></div>'+(recent.length?'<div class="town-history"><b>Aktivitas kota terakhir</b>'+recent.map(x=>'<small>Hari '+x.day+' · '+x.place+' — '+x.detail+'</small>').join('')+'</div>':'<small class="town-history">Belum ada kunjungan. Setiap tempat dapat dikunjungi sekali per hari.</small>')+'</section>';
}
function academyLifeInviteDaily(){
 const l=state.academyLife;if(l.pendingInvite&&state.day-l.pendingInvite.day>1)l.pendingInvite=null;
 if(l.pendingInvite||state.day-(l.lastInviteDay||0)<2||Math.random()>.22)return;
 const friends=state.npcs.filter(n=>!n.graduated&&!n.constructionWorker&&(n.friend||0)>=20);if(!friends.length)return;
 const clubFriends=state.student.club?friends.filter(n=>n.club===state.student.club):[],pool=clubFriends.length?clubFriends:friends,npc=pool[Math.floor(Math.random()*pool.length)],kind=state.student.club&&npc.club===state.student.club&&Math.random()<.38?'club':['study','duel','walk'][Math.floor(Math.random()*3)];
 l.lastInviteDay=state.day;l.pendingInvite={npc:npc.name,kind,day:state.day};
 const label={study:'Belajar bersama',duel:'Latihan duel persahabatan',walk:'Jalan sore',club:'Kegiatan klub '+(state.academyLife.clubs.find(x=>x.id===state.student.club)?.name||'akademi')}[kind];
 l.events.unshift({day:state.day,title:'Ajakan dari '+npc.name,detail:npc.name+' mengajakmu: '+label+'.'});l.events=l.events.slice(0,8);
 state.notices.unshift(npc.name+' mengirim ajakan: '+label+'.');saveGame();
}
function academyLifeInviteResolve(accept){
 const l=state.academyLife,p=l.pendingInvite;if(!p)return;const npc=state.npcs.find(n=>n.name===p.npc);l.pendingInvite=null;
 if(!accept){l.events.unshift({day:state.day,title:'Ajakan ditolak',detail:'Kamu belum bisa menerima ajakan '+p.npc+'.'});addNotice('Kamu menolak ajakan '+p.npc+'.');}
 else{
  if(state.energy<5){l.pendingInvite=p;return addNotice('Energi belum cukup. Kamu membutuhkan 5 energi untuk kegiatan bersama.');}
  if(p.kind==='study'){state.student.knowledge=(state.student.knowledge||0)+2;state.student.xp=(state.student.xp||0)+8;}
  if(p.kind==='duel'){state.student.power=(state.student.power||0)+1;state.student.accuracy=(state.student.accuracy||0)+1;state.student.xp=(state.student.xp||0)+8;}
  if(p.kind==='walk')state.mood=Math.min(100,(state.mood||0)+8);
  if(p.kind==='club'){state.student.clubPoints=(state.student.clubPoints||0)+12;state.student.knowledge=(state.student.knowledge||0)+1;state.student.xp=(state.student.xp||0)+12;state.mood=Math.min(100,(state.mood||0)+5);}
  state.energy=Math.max(0,state.energy-5);
  if(npc){npc.friend=Math.min(100,(npc.friend||0)+8);npc.moodScore=Math.min(100,(npc.moodScore||60)+5);npc.socialNote='Menghabiskan waktu bersama '+state.student.name;recordNpcLifeEvent(npc,'Kegiatan bersama '+state.student.name,'Menerima ajakan '+({study:'belajar bersama',duel:'latihan duel',walk:'jalan sore',club:'kegiatan klub'}[p.kind])+'.');}
  const label={study:'Belajar bersama',duel:'Latihan duel persahabatan',walk:'Jalan sore',club:'Kegiatan klub'}[p.kind];
  l.events.unshift({day:state.day,title:label,detail:'Kamu menerima ajakan '+p.npc+'. Kedekatan meningkat dan kegiatan berjalan menyenangkan.'});
  addNotice('Waktu bersama '+p.npc+' menyenangkan! Kedekatan +8.');advanceTime(30);
 }
 l.events=l.events.slice(0,8);saveGame();render();
}
function npcRomanceWeekly(){
 const couples=state.npcCouples||(state.npcCouples=[]),active=state.npcs.filter(n=>!n.graduated&&!n.constructionWorker&&!n.isTeacher&&n.gender);
 const paired=new Set(couples.filter(c=>!c.endedDay).flatMap(c=>[c.a,c.b])),candidates=[];
 for(let i=0;i<active.length;i++)for(let j=i+1;j<active.length;j++){const a=active[i],b=active[j];if(a.gender===b.gender||paired.has(a.name)||paired.has(b.name))continue;const peerBond=Math.min(Number(a.peerBonds?.[b.name]||0),Number(b.peerBonds?.[a.name]||0));const mutualFriends=(a.friends||[]).includes(b.name)&&(b.friends||[]).includes(a.name);const friendship=peerBond*15+(mutualFriends?12:0);if(friendship>=25)candidates.push({a,b,friendship,key:bondKey(a.name,b.name)});}
 candidates.sort((x,y)=>y.friendship-x.friendship);
 candidates.slice(0,Math.max(1,Math.ceil(candidates.length*.55))).forEach(p=>{
  const {a,b,key,friendship}=p;if(paired.has(a.name)||paired.has(b.name))return;state.romances=state.romances||{};let score=Number(state.romances[key]||0);
  if(score<75&&Math.random()<(friendship>=65?.48:.22)){score=Math.min(100,score+2+Math.floor(Math.random()*4));state.romances[key]=score;a.socialNote='Semakin dekat dengan '+b.name;b.socialNote='Semakin dekat dengan '+a.name;}
  if(score>=75&&friendship>=55&&Math.random()<.45){couples.unshift({a:a.name,b:b.name,since:state.day,lastMoment:state.day,milestones:0,endedDay:0});paired.add(a.name);paired.add(b.name);recordNpcLifeEvent(a,'Resmi berpacaran dengan '+b.name,'Persahabatan mereka berkembang menjadi hubungan romantis di akademi.');recordNpcLifeEvent(b,'Resmi berpacaran dengan '+a.name,'Keduanya sepakat menjalani hubungan setelah semakin dekat.');a.socialNote='Menjalin hubungan dengan '+b.name;b.socialNote='Menjalin hubungan dengan '+a.name;a.moodScore=Math.min(100,(a.moodScore||60)+10);b.moodScore=Math.min(100,(b.moodScore||60)+10);state.academyLife.events.unshift({day:state.day,title:'Pasangan baru di akademi',detail:a.name+' dan '+b.name+' resmi menjalin hubungan.'});}
 });
 couples.filter(c=>!c.endedDay).forEach(c=>{
  const a=state.npcs.find(n=>n.name===c.a),b=state.npcs.find(n=>n.name===c.b);if(!a||!b)return;
  const venues=['Kafe Bintang Senja','Taman Kristal','Perpustakaan Kota','Alun-alun Kota','Tepi Danau Akademi'];
  if(state.day-(c.lastDateDay||c.since)>=7){
   c.lastDateDay=state.day;const venue=venues[Math.floor(Math.random()*venues.length)],kind=Math.floor(Math.random()*3);
   const moments=['berbagi cerita dan menikmati waktu berdua','belajar bersama dan saling membantu','berjalan santai menikmati suasana'];
   a.friend=Math.min(100,(a.friend||0)+2);b.friend=Math.min(100,(b.friend||0)+2);
   a.moodScore=Math.min(100,(a.moodScore||60)+4);b.moodScore=Math.min(100,(b.moodScore||60)+4);
   c.lastMemory={day:state.day,venue,detail:a.name+' dan '+b.name+' '+moments[kind]+' di '+venue+'.'};
   c.memories=c.memories||[];c.memories.unshift(c.lastMemory);c.memories=c.memories.slice(0,6);
   a.socialNote='Menghabiskan waktu bersama '+b.name+' di '+venue;b.socialNote='Menghabiskan waktu bersama '+a.name+' di '+venue;
   recordNpcLifeEvent(a,'Kencan bersama '+b.name,c.lastMemory.detail);recordNpcLifeEvent(b,'Kencan bersama '+a.name,c.lastMemory.detail);
   state.academyLife.events.unshift({day:state.day,title:'Kencan siswa',detail:c.lastMemory.detail});
  }
  if(state.day-(c.lastMoment||c.since)>=28){
   c.lastMoment=state.day;c.milestones=(c.milestones||0)+1;
   a.friend=Math.min(100,(a.friend||0)+2);b.friend=Math.min(100,(b.friend||0)+2);
   a.moodScore=Math.min(100,(a.moodScore||60)+5);b.moodScore=Math.min(100,(b.moodScore||60)+5);
   recordNpcLifeEvent(a,'Merayakan perjalanan hubungan','Menghabiskan waktu bersama '+b.name+' setelah menjalani hubungan selama '+(state.day-c.since)+' hari.');
   recordNpcLifeEvent(b,'Merayakan perjalanan hubungan','Menghabiskan waktu bersama '+a.name+' setelah menjalani hubungan selama '+(state.day-c.since)+' hari.');
   state.academyLife.events.unshift({day:state.day,title:'Momen pasangan siswa',detail:a.name+' dan '+b.name+' merayakan perjalanan hubungan mereka.'});
  }
 });
 state.npcCouples=couples.slice(0,20);
}
function academyLifeWeekly(){const l=state.academyLife;if(l.lastWeeklyDay===state.day||state.day%7!==3)return;l.lastWeeklyDay=state.day;const s=state.npcs.filter(n=>!n.graduated&&!n.constructionWorker);s.forEach(n=>{n.friends=n.friends||[];n.adaptation=Math.min(100,(n.adaptation||0)+8);if(!n.club)n.club=l.clubs[Math.floor(Math.random()*l.clubs.length)].id;});if(s.length>1){const a=s[Math.floor(Math.random()*s.length)],b=s.filter(n=>n!==a)[Math.floor(Math.random()*(s.length-1))];if(a.friends.includes(b.name)){a.friend=Math.min(100,(a.friend||0)+4);b.friend=Math.min(100,(b.friend||0)+4);l.events.unshift({day:state.day,title:'Persahabatan semakin erat',detail:a.name+' dan '+b.name+' menghabiskan waktu bersama.'});}else if(Math.random()<.62){a.friends.push(b.name);b.friends=b.friends||[];b.friends.push(a.name);a.friend=Math.min(100,(a.friend||0)+5);b.friend=Math.min(100,(b.friend||0)+5);l.events.unshift({day:state.day,title:'Dua siswa menjadi teman',detail:a.name+' dan '+b.name+' mulai akrab di akademi.'});}else if(!l.conflict&&Math.random()<.42){l.conflict={a:a.name,b:b.name,reason:['Perselisihan saat latihan duel','Perbedaan pendapat dalam eksperimen','Persaingan ketua klub'][Math.floor(Math.random()*3)],created:state.day};a.rival=b.name;b.rival=a.name;l.events.unshift({day:state.day,title:'Konflik antar siswa',detail:a.name+' dan '+b.name+' berselisih.'});}}l.events=l.events.slice(0,8);clubCompetitionWeekly();clubRivalryWeekly();npcRomanceWeekly();if(l.events[0])state.notices.unshift(l.events[0].title+': '+l.events[0].detail);saveGame();}
const clubFestivalEvents=[{id:'duel',club:'duel',name:'Turnamen Duel',icon:'⚔',desc:'Uji taktik dan kekuatan sihir di arena.'},{id:'alchemy',club:'alchemy',name:'Lomba Alkimia',icon:'⚗',desc:'Racik ramuan dengan kualitas terbaik.'},{id:'explore',club:'explore',name:'Ekspedisi Mini',icon:'🧭',desc:'Selesaikan tantangan peta dan teka-teki dungeon.'},{id:'arts',club:'arts',name:'Pentas Seni Sihir',icon:'✧',desc:'Tampilkan ilusi dan kreativitas sihir.'}];
function clubFestivalDaily(){
 const f=state.academyLife.clubFestival,season=Math.floor((state.day-1)/28),seasonDay=(state.day-1)%28+1;
 if(seasonDay===14&&f.season!==season){f.season=season;f.active=true;f.joinedSeason=-1;f.results=state.academyLife.clubs.map(c=>{const members=state.npcs.filter(n=>!n.graduated&&!n.constructionWorker&&n.club===c.id);const score=members.reduce((sum,n)=>sum+8+Math.floor((n.knowledge||0)/12)+Math.floor((n.power||0)/15)+Math.floor(Math.random()*9),0);return {club:c.id,score,member:members[0]?.name||'Tim akademi'};});state.academyLife.events.unshift({day:state.day,title:'Festival Antarklub dimulai',detail:'Empat klub membuka festival musiman dengan turnamen, lomba, ekspedisi, dan pentas seni.'});state.notices.unshift('Festival Antarklub musim '+(season+1)+' telah dimulai!');}
 if(seasonDay===16&&f.active){f.active=false;const winner=f.results.slice().sort((a,b)=>b.score-a.score)[0];if(winner){f.trophies[winner.club]=(f.trophies[winner.club]||0)+1;const club=state.academyLife.clubs.find(c=>c.id===winner.club);f.history.unshift({season:f.season,club:club?.name||winner.club,score:winner.score,day:state.day});f.history=f.history.slice(0,8);if(state.student.club===winner.club){state.coins+=90;state.gems+=1;state.student.xp=(state.student.xp||0)+35;state.notices.unshift('Klubmu memenangkan Festival Antarklub! Hadiah 90 koin, 1 kristal, dan 35 XP.');}else state.notices.unshift('Festival Antarklub dimenangkan oleh '+(club?.name||winner.club)+'.');state.academyLife.events.unshift({day:state.day,title:'Festival Antarklub berakhir',detail:(club?.name||winner.club)+' membawa pulang Piala Festival musim '+(f.season+1)+'.'});}}
}
function clubFestivalJoin(id){
 const f=state.academyLife.clubFestival,event=clubFestivalEvents.find(x=>x.id===id),season=Math.floor((state.day-1)/28),seasonDay=(state.day-1)%28+1;
 if(!event||!f.active||seasonDay<14||seasonDay>15)return addNotice('Festival belum dibuka atau sudah berakhir.');
 if(!state.student.club)return addNotice('Kamu harus bergabung dengan klub terlebih dahulu.');
 if(state.student.club!==event.club)return addNotice('Cabang ini khusus anggota '+(state.academyLife.clubs.find(c=>c.id===event.club)?.name||'klub terkait')+'.');
 if(f.joinedSeason===season)return addNotice('Kamu sudah mengikuti satu cabang festival musim ini.');
 if(state.energy<12||state.mana<8)return addNotice('Festival membutuhkan 12 energi dan 8 mana.');
 state.energy-=12;state.mana-=8;f.joinedSeason=season;
 const score=30+Math.floor((state.student.knowledge||0)/5)+Math.floor((state.student.power||0)/6)+Math.floor(Math.random()*16),row=f.results.find(x=>x.club===event.club);
 if(row){row.score+=score;row.member=state.student.name;}
 state.student.clubPoints=(state.student.clubPoints||0)+30;state.student.xp=(state.student.xp||0)+20;state.coins+=25;
 if(id==='duel')state.student.power=(state.student.power||0)+1;
 if(id==='alchemy')state.student.knowledge=(state.student.knowledge||0)+2;
 if(id==='explore')state.student.agility=(state.student.agility||0)+1;
 if(id==='arts')state.mood=Math.min(100,(state.mood||0)+12);
 addNotice('Penampilan festival selesai! Kontribusi '+score+' poin, 25 koin, dan 20 XP.');
 state.academyLife.events.unshift({day:state.day,title:event.name,detail:state.student.name+' mewakili klub dan menyumbang '+score+' poin.'});state.academyLife.events=state.academyLife.events.slice(0,8);saveGame();render();
}
function clubFestivalPanel(){
 const l=state.academyLife,f=l.clubFestival,seasonDay=(state.day-1)%28+1;
 return '<div class="club-festival"><div class="festival-heading"><b>🎪 Festival Antarklub</b><small>Festival musiman berlangsung pada hari ke-14 dan ke-15 setiap 28 hari.</small></div>'+(f.active?'<strong class="festival-live">Festival sedang berlangsung · Musim '+(f.season+1)+'</strong>':'<small>Festival berikutnya dimulai pada hari ke-14 musim.</small>')+'<div class="festival-events">'+clubFestivalEvents.map(e=>'<article><b>'+e.icon+' '+e.name+'</b><small>'+e.desc+'</small><small>Peserta: '+(l.clubs.find(x=>x.id===e.club)?.name||e.club)+'</small><button data-club-festival="'+e.id+'" '+(!f.active||state.student.club!==e.club||f.joinedSeason===Math.floor((state.day-1)/28)?'disabled':'')+'>Ikuti cabang</button></article>').join('')+'</div>'+(f.results.length?'<div class="festival-results"><b>Perolehan poin festival</b>'+f.results.slice().sort((a,b)=>b.score-a.score).map((x,i)=>'<span>'+(i+1)+'. '+(l.clubs.find(c=>c.id===x.club)?.name||x.club)+' — '+x.score+' poin</span>').join('')+'</div>':'')+(f.history[0]?'<small>Pemenang terakhir: '+f.history[0].club+' · Piala klub: '+(f.trophies[l.clubs.find(c=>c.name===f.history[0].club)?.id]||1)+'</small>':'')+'</div>';
}
function clubCompetitionWeekly(){
 const l=state.academyLife,c=l.clubCompetition,week=Math.floor(state.day/7);
 if(c.lastWeek===week)return;c.lastWeek=week;c.scores={};
 const active=state.npcs.filter(n=>!n.graduated&&!n.constructionWorker);
 active.forEach(n=>{if(!n.club)n.club=l.clubs[Math.floor(Math.random()*l.clubs.length)].id;const gain=4+Math.floor((n.knowledge||0)/18)+Math.floor((n.power||0)/20)+Math.floor(Math.random()*7);n.clubWeeklyPoints=(n.clubWeeklyPoints||0)+gain;});
 l.clubs.forEach(club=>{c.scores[club.id]=active.filter(n=>n.club===club.id).reduce((sum,n)=>sum+(n.clubWeeklyPoints||0),0)+(state.student.club===club.id?(state.student.clubWeeklyPoints||0):0);});
 const ranked=l.clubs.slice().sort((a,b)=>(c.scores[b.id]||0)-(c.scores[a.id]||0)),winner=ranked[0];
 const topNpc=winner?active.filter(n=>n.club===winner.id).sort((a,b)=>(b.clubWeeklyPoints||0)-(a.clubWeeklyPoints||0))[0]:null;
 if(winner&&(c.scores[winner.id]||0)>0){c.history.unshift({week,day:state.day,club:winner.name,score:c.scores[winner.id],member:topNpc?.name||'—'});c.history=c.history.slice(0,8);if(state.student.club===winner.id){state.coins+=45;state.student.xp=(state.student.xp||0)+18;addNotice('Klubmu memenangkan kompetisi mingguan! Hadiah 45 koin dan 18 XP.');}else state.notices.unshift('Kompetisi klub: '+winner.name+' menjadi juara pekan ini.');if(topNpc){topNpc.clubAwards=(topNpc.clubAwards||0)+1;topNpc.moodScore=Math.min(100,(topNpc.moodScore||60)+5);}}
 active.forEach(n=>{n.clubWeeklyPoints=0;});state.student.clubWeeklyPoints=0;c.participatedWeek=0;
 l.events.unshift({day:state.day,title:'Hasil kompetisi klub',detail:winner?winner.name+' memenangkan pekan ini. Anggota terbaik: '+(topNpc?.name||'belum ada')+'.':'Belum ada klub yang memperoleh poin.'});l.events=l.events.slice(0,8);
}
function clubCompetitionParticipate(){
 const l=state.academyLife,c=l.clubCompetition;if(!state.student.club)return addNotice('Bergabunglah dengan klub sebelum mengikuti kompetisi.');const week=Math.floor(state.day/7);if(c.participatedWeek===week)return addNotice('Kamu sudah mengikuti kompetisi klub pekan ini.');if(state.energy<8||state.coins<10)return addNotice('Kompetisi membutuhkan 8 energi dan 10 koin.');state.energy-=8;state.coins-=10;state.student.clubWeeklyPoints=(state.student.clubWeeklyPoints||0)+22+(state.student.knowledge||0)/10+(state.student.power||0)/12;state.student.clubPoints=(state.student.clubPoints||0)+22;c.participatedWeek=week;addNotice('Kontribusimu tercatat! Poin klub bertambah.');saveGame();render();
}

function clubRivalryWeekly(){
 const l=state.academyLife,r=l.clubRivalry,week=Math.floor(state.day/7),season=Math.floor((state.day-1)/28);
 if(r.season!==season){const previous=l.clubs.slice().sort((a,b)=>(r.points[b.id]||0)-(r.points[a.id]||0))[0];if(previous){r.seasonHistory.unshift({season:r.season+1,club:previous.name,points:r.points[previous.id]||0});r.seasonHistory=r.seasonHistory.slice(0,8);state.notices.unshift('Juara rivalitas musim '+(r.season+1)+': '+previous.name+'.');}r.points={duel:0,alchemy:0,explore:0,arts:0};r.season=season;}
 if(r.lastWeek===week)return;r.lastWeek=week;
 const active=state.npcs.filter(n=>!n.graduated&&!n.constructionWorker&&n.club);
 l.clubs.forEach(c=>{const weekly=(l.clubCompetition.scores[c.id]||0);r.points[c.id]=(r.points[c.id]||0)+Math.floor(weekly*.35);});
 if(r.incident&&state.day-r.incident.day>=7)r.incident=null;
 if(!r.incident&&active.length>1&&Math.random()<.42){
  const first=active[Math.floor(Math.random()*active.length)],rivals=active.filter(n=>n.club!==first.club);
  if(rivals.length){
   const second=rivals[Math.floor(Math.random()*rivals.length)],kind=Math.random()<.34?'rumor':Math.random()<.5?'provocation':'challenge';
   const details={rumor:'Beredar kabar tentang rencana mengganggu persiapan klub lawan. Belum ada tindakan yang terjadi.',provocation:'Seorang siswa mengejek kemampuan klub lawan menjelang kompetisi.',challenge:'Dua klub saling menantang untuk membuktikan kemampuan mereka.'};
   r.incident={day:state.day,a:first.name,b:second.name,clubA:first.club,clubB:second.club,kind,detail:details[kind]};
   l.events.unshift({day:state.day,title:kind==='rumor'?'Isu sabotase antarklub':kind==='provocation'?'Provokasi antarklub':'Tantangan antarklub',detail:first.name+' ('+first.club+') dan '+second.name+' ('+second.club+'): '+details[kind]});
  }
 }

 l.events=l.events.slice(0,8);
}
function clubRivalryResolve(action){
 const r=state.academyLife.clubRivalry,c=r.incident;if(!c)return;
 const a=state.npcs.find(n=>n.name===c.a),b=state.npcs.find(n=>n.name===c.b);
 if(action==='mediate'){
  if(state.energy<5)return addNotice('Mediasi membutuhkan 5 energi.');
  state.energy-=5;
  if(a)a.moodScore=Math.min(100,(a.moodScore||60)+7);
  if(b)b.moodScore=Math.min(100,(b.moodScore||60)+7);
  if(a&&b){a.friend=Math.min(100,(a.friend||0)+4);b.friend=Math.min(100,(b.friend||0)+4);}
  r.points[c.clubA]=(r.points[c.clubA]||0)+5;r.points[c.clubB]=(r.points[c.clubB]||0)+5;
  addNotice('Kamu berhasil meredakan ketegangan. Kedua klub mendapat 5 poin sportivitas.');
 }else if(action==='support'){
  if(!state.student.club)return addNotice('Bergabunglah dengan klub untuk memberi dukungan.');
  if(state.energy<6||state.coins<5)return addNotice('Dukungan klub membutuhkan 6 energi dan 5 koin.');
  state.energy-=6;state.coins-=5;r.points[state.student.club]=(r.points[state.student.club]||0)+12;
  addNotice('Dukunganmu menambah 12 poin reputasi klub.');
 }
 r.resolved=(r.resolved||0)+1;r.incident=null;
 state.academyLife.events.unshift({day:state.day,title:'Persaingan diselesaikan',detail:action==='mediate'?'Kamu menjadi penengah dan menjaga persaingan tetap sportif.':'Kamu memberi dukungan positif kepada klubmu tanpa mengganggu klub lain.'});
 state.academyLife.events=state.academyLife.events.slice(0,8);saveGame();render();
}
function clubRivalryPanel(){
 const l=state.academyLife,r=l.clubRivalry,c=r.incident,rank=l.clubs.slice().sort((a,b)=>(r.points[b.id]||0)-(r.points[a.id]||0));
 const incident=c?'<div class="rivalry-incident"><b>'+(c.kind==='rumor'?'🕵️ Isu sabotase dicegah':'⚡ Ketegangan antarklub')+'</b><small>'+c.a+' · '+(l.clubs.find(x=>x.id===c.clubA)?.name||c.clubA)+' vs '+c.b+' · '+(l.clubs.find(x=>x.id===c.clubB)?.name||c.clubB)+'</small><p>'+c.detail+'</p><div><button data-rivalry-action="mediate">Mediasi · 5 energi</button><button data-rivalry-action="support" '+(!state.student.club?'disabled':'')+'>Dukung klub · 6 energi + 5 koin</button></div></div>':'<small class="rivalry-calm">Belum ada ketegangan. Para klub sedang mempersiapkan kegiatan berikutnya.</small>';
 return '<div class="club-rivalry"><div><b>⚔️ Rivalitas & Sportivitas Klub</b><small>Klub bersaing mengumpulkan reputasi sepanjang musim. Isu provokasi atau sabotase akan ditangani sebagai konflik sosial—tidak ada fasilitas yang dirusak.</small></div>'+incident+'<div class="club-score-list">'+rank.map((x,i)=>'<div><span>'+(i+1)+'. '+x.icon+' '+x.name+'</span><b>'+(r.points[x.id]||0)+' reputasi</b></div>').join('')+'</div>'+(r.seasonHistory[0]?'<small>Juara musim terakhir: '+r.seasonHistory[0].club+' · '+r.seasonHistory[0].points+' poin</small>':'<small>Juara musim pertama ditentukan pada akhir hari ke-28.</small>')+'<small class="rivalry-foot">Konflik terselesaikan: '+(r.resolved||0)+' · Poin diperoleh dari kompetisi mingguan, mediasi, dan dukungan anggota.</small></div>';
}


function coupleLifeDaily(){
 const c=state.coupleLife;if(!state.playerPartner)return;
 const partner=state.npcs.find(n=>n.name===state.playerPartner);
 if(!partner){state.notices.unshift('Pasanganmu sedang tidak tersedia di akademi.');return;}
 const since=Number(c.relationshipSince||state.day),milestone=Math.floor((state.day-since)/28);
 if(milestone>0&&milestone>(c.lastMilestone||0)){
  c.lastMilestone=milestone;state.mood=Math.min(100,state.mood+8);partner.friend=Math.min(100,(partner.friend||0)+2);
  const key=bondKey(state.student.name,partner.name);state.romances[key]=Math.min(100,Number(state.romances[key]||0)+4);
  c.history.unshift({day:state.day,title:'Hari jadi hubungan ke-'+milestone,detail:'Kamu dan '+partner.name+' telah melewati '+(milestone*28)+' hari bersama.'});c.history=c.history.slice(0,8);
  state.notices.unshift('Hari jadi hubungan! '+milestone+' periode bersama '+partner.name+'. Mood +8.');
  saveGame();
 }
}
function coupleLifeDate(){
 const c=state.coupleLife,partner=state.npcs.find(n=>n.name===state.playerPartner);
 if(!partner)return addNotice('Pasanganmu belum bisa ditemui. Periksa kembali daftar siswa.');
 if(!partner.gender||partner.gender===state.appearance.gender)return addNotice('Hubungan ini tidak memenuhi aturan pasangan akademi yang berlaku.');
 if(c.lastDateDay&&state.day-c.lastDateDay<7)return addNotice('Kencan berikutnya bisa dilakukan setelah jeda satu pekan.');
 if(state.energy<8||state.coins<35)return addNotice('Kencan kota membutuhkan 8 energi dan 35 koin.');
 state.energy-=8;state.coins-=35;state.mood=Math.min(100,state.mood+15);state.hunger=Math.min(100,state.hunger+8);
 partner.friend=Math.min(100,(partner.friend||0)+4);partner.moodScore=Math.min(100,(partner.moodScore||60)+6);
 const key=bondKey(state.student.name,partner.name);state.romances[key]=Math.min(100,Number(state.romances[key]||0)+12);
 state.bonds=state.bonds||{};state.bonds[key]=Math.min(100,bondValue(state.student.name,partner.name)+4);
 rememberNpc(partner,'hanging','Kencan kota bersama '+state.student.name);
 partner.socialNote='Berkencan di Distrik Kota Arcanum';partner.activityLabel='Kencan kota bersama '+state.student.name;
 partner.visitPlace='cafe';partner.visitTicks=18;partner.visitPartner=state.student.name;
 c.lastDateDay=state.day;c.history.unshift({day:state.day,title:'Kencan di Kota Arcanum',detail:'Menghabiskan waktu bersama '+partner.name+' di Kafe Bintang Senja.'});c.history=c.history.slice(0,8);
 advanceTime(90);addNotice('Kencan kota dengan '+partner.name+' berjalan hangat! Perasaan romantis +12, kedekatan +4, mood +15.');saveGame();render();
}
function coupleLifePanel(){
 const c=state.coupleLife,partner=state.npcs.find(n=>n.name===state.playerPartner),days=partner?Math.max(0,state.day-(c.relationshipSince||state.day)):0,ready=!c.lastDateDay||state.day-c.lastDateDay>=7;
 return '<div class="couple-life-panel"><div class="couple-life-heading"><b>♥ Kehidupan Pasangan</b><small>Hubungan berkembang lewat waktu bersama, kencan, dan momen penting.</small></div>'+(partner?'<div class="couple-profile"><span>♥</span><div><b>'+partner.name+'</b><small>Pasanganmu · '+(days+1)+' hari bersama · '+romanceStage(Number(state.romances?.[bondKey(state.student.name,partner.name)]||0))+'</small></div></div><button data-couple-date '+(!ready||state.energy<8||state.coins<35?'disabled':'')+'>☕ Kencan di Kota · 35 koin + 8 energi</button><small>'+(ready?'Kalian bisa pergi berkencan hari ini.':'Kencan berikutnya tersedia setelah jeda satu pekan.')+'</small>'+(c.history[0]?'<div class="couple-history"><b>Momen terakhir</b><span>Hari '+c.history[0].day+' · '+c.history[0].title+'</span><small>'+c.history[0].detail+'</small></div>':'<small>Belum ada kenangan kencan. Ajak pasanganmu ke kota untuk memulai.</small>'):'<div class="couple-empty">Kamu belum memiliki pasangan. Bangun kedekatan dan ungkapkan perasaan kepada siswa yang cocok.</div>')+'</div>';
}

function academyLifeJoinClub(id){const c=state.academyLife.clubs.find(x=>x.id===id);if(!c)return;state.student.club=id;state.student.clubSince=state.day;addNotice('Kamu bergabung dengan '+c.name+'.');saveGame();render();}
function academyLifeResolveConflict(){const l=state.academyLife,c=l.conflict;if(!c)return;const a=state.npcs.find(n=>n.name===c.a),b=state.npcs.find(n=>n.name===c.b);if(a&&b){a.rival=null;b.rival=null;a.friend=Math.min(100,(a.friend||0)+8);b.friend=Math.min(100,(b.friend||0)+8);a.friends=a.friends||[];b.friends=b.friends||[];if(!a.friends.includes(b.name))a.friends.push(b.name);if(!b.friends.includes(a.name))b.friends.push(a.name);recordNpcLifeEvent(a,'Berdamai dengan '+b.name,'Konflik diselesaikan melalui mediasi akademi.');recordNpcLifeEvent(b,'Berdamai dengan '+a.name,'Konflik diselesaikan melalui mediasi akademi.');}l.events.unshift({day:state.day,title:'Konflik berhasil dimediasi',detail:c.a+' dan '+c.b+' berdamai setelah mendapat bimbingan.'});l.events=l.events.slice(0,8);l.conflict=null;addNotice('Konflik siswa berhasil diselesaikan.');saveGame();render();}
function npcCouplesPanel(){const list=(state.npcCouples||[]).filter(c=>!c.endedDay).slice(0,5);return '<div class="npc-couples-panel"><b>♥ Kisah cinta para siswa</b><small>Pasangan siswa punya agenda kencan, kenangan, dan momen hubungan yang berkembang otomatis.</small>'+(list.length?list.map(c=>{const days=Math.max(0,state.day-c.since),memory=c.lastMemory?.detail||'Menanti momen bersama berikutnya.';return '<div class="npc-couple-row"><span>♥</span><div><strong>'+c.a+' & '+c.b+'</strong><small>Pasangan · '+(days+1)+' hari bersama · '+(c.milestones||0)+' momen penting</small><small class="npc-couple-memory">'+memory+'</small></div></div>'}).join(''):'<div class="npc-couples-empty">Belum ada pasangan NPC. Siswa yang semakin dekat berkesempatan menjalin hubungan.</div>')+'</div>';}
function academyLifePanel(){const l=state.academyLife,c=l.clubs.find(x=>x.id===state.student.club),s=state.npcs.filter(n=>!n.graduated&&!n.constructionWorker),recent=l.events.slice(0,3);const invite=l.pendingInvite,inviteInfo=invite?({study:{title:'Belajar bersama',desc:'mengulang pelajaran dan membaca buku mantra',icon:'📚'},duel:{title:'Latihan duel persahabatan',desc:'berlatih duel ringan di arena',icon:'⚔'},walk:{title:'Jalan sore',desc:'berjalan santai di Taman Kristal',icon:'🌿'},club:{title:'Kegiatan klub',desc:'mengikuti latihan dan proyek klub bersama',icon:'🏅'}}[invite.kind]):null;return '<section class="academy-life-panel"><div class="life-head"><div><small>KEHIDUPAN SOSIAL SISWA</small><b>🤝 Klub, Pertemanan & Kehidupan Kampus</b><p>Siswa beradaptasi, membangun pertemanan, dan terkadang mengalami konflik.</p></div><strong>'+s.length+'<small>siswa aktif</small></strong></div><div class="club-grid">'+l.clubs.map(x=>'<article class="club-card"><b>'+x.icon+' '+x.name+'</b><small>'+x.desc+'</small><span>'+s.filter(n=>n.club===x.id).length+' anggota NPC</span><button data-club-join="'+x.id+'" '+(state.student.club===x.id?'disabled':'')+'>'+(state.student.club===x.id?'Klub kamu':'Bergabung')+'</button></article>').join('')+'</div>'+(invite&&inviteInfo?'<div class="friend-invite-card"><div class="friend-invite-icon">'+inviteInfo.icon+'</div><div><b>Ajakan dari '+invite.npc+'</b><strong>'+inviteInfo.title+'</strong><small>'+invite.npc+' ingin mengajakmu '+inviteInfo.desc+'. Biaya kegiatan: 5 energi dan 30 menit.</small></div><div class="friend-invite-actions"><button data-friend-accept>Terima</button><button data-friend-decline>Tolak</button></div></div>':'')+'<div class="club-competition"><div><b>🏆 Kompetisi Antarklub</b><small>Setiap pekan, klub mengumpulkan poin dari latihan, prestasi, dan kontribusi anggota.</small></div><div class="club-score-list">'+l.clubs.slice().sort((a,b)=>(l.clubCompetition.scores[b.id]||0)-(l.clubCompetition.scores[a.id]||0)).map((x,i)=>'<div><span>'+(i+1)+'. '+x.icon+' '+x.name+'</span><b>'+(l.clubCompetition.scores[x.id]||0)+' poin</b></div>').join('')+'</div><button data-club-compete '+(!state.student.club||l.clubCompetition.participatedWeek===Math.floor(state.day/7)?'disabled':'')+'>Ikuti kompetisi · 8 energi + 10 koin</button>'+(l.clubCompetition.history[0]?'<small>Juara terakhir: '+l.clubCompetition.history[0].club+' · Anggota terbaik: '+l.clubCompetition.history[0].member+'</small>':'<small>Kompetisi pertama akan dihitung pada evaluasi pekanan.</small>')+'</div>'+clubFestivalPanel()+clubRivalryPanel()+npcCouplesPanel()+coupleLifePanel()+'<div class="student-life-profile"><b>Profil sosialmu</b><span>Klub: '+(c?c.name:'Belum bergabung')+' · Teman dekat: '+(state.bonds?Object.keys(state.bonds).filter(k=>(state.bonds[k]?.level||0)>=2).length:0)+'</span></div>'+(l.conflict?'<div class="student-conflict"><b>⚠ Konflik siswa</b><span>'+l.conflict.a+' dan '+l.conflict.b+' · '+l.conflict.reason+'</span><button data-life-resolve>Mediasi konflik</button></div>':'')+'<div class="life-event-list"><b>Catatan kehidupan akademi</b>'+(recent.length?recent.map(e=>'<div><small>Hari '+e.day+' · '+e.title+'</small><span>'+e.detail+'</span></div>').join(''):'<p>Belum ada kejadian sosial tercatat.</p>')+'</div><small class="life-foot">Setiap siswa memiliki keluarga, dukungan keluarga, bakat khusus, klub, dan proses adaptasi.</small></section>';}
function academyFinanceProjection(){const f=state.academyFinance,students=state.npcs.filter(n=>!n.graduated&&!n.constructionWorker).length+1,teachers=state.npcs.filter(n=>n.isTeacher).length,workers=state.academyExpansion.workers.length,maintenance=20+state.academyExpansion.built.length*4,income=state.npcs.filter(n=>!n.graduated&&!n.constructionWorker&&!(Number(n.scholarshipDays)>0)).length*f.tuition+f.tuition,teacherPay=teachers*12,workerPay=workers*5,expense=maintenance+teacherPay+workerPay;return {students,teachers,workers,maintenance,income,teacherPay,workerPay,expense,balance:income-expense};}
function academyFinanceDaily(){const f=state.academyFinance;if(f.lastDay===state.day)return;const p=academyFinanceProjection(),paid=Math.min(f.treasury+p.income,p.expense),arrears=Math.max(0,p.expense-paid);f.treasury=Math.max(0,f.treasury+p.income-p.expense);f.arrears=(f.arrears||0)+arrears;f.totalIncome=(f.totalIncome||0)+p.income;f.totalExpense=(f.totalExpense||0)+p.expense;f.lastDay=state.day;f.lastLedger={day:state.day,income:p.income,expense:p.expense,balance:p.balance,treasury:f.treasury,arrears};f.history.unshift(f.lastLedger);f.history=f.history.slice(0,14);if(arrears){state.npcs.filter(n=>n.isTeacher).forEach(n=>{n.teacherMorale=Math.max(0,(n.teacherMorale??60)-3);});state.notices.unshift('Anggaran akademi defisit! Sebagian gaji tertunda ('+arrears+' koin). Moral staf menurun.');}else if(p.balance>0&&f.arrears>0){f.arrears=Math.max(0,f.arrears-p.balance);}if(f.treasury>0&&f.arrears===0&&p.balance>=0&&state.day%7===0)state.notices.unshift('Laporan keuangan: surplus '+p.balance+' koin hari ini.');}
function academyFinancePolicy(delta){const f=state.academyFinance,next=Math.max(4,Math.min(16,f.tuition+delta));if(next===f.tuition)return addNotice('Biaya sekolah sudah mencapai batas kebijakan.');f.tuition=next;addNotice('Biaya sekolah diperbarui menjadi '+next+' koin per siswa per hari.');saveGame();render();}
function academyFinancePanel(){const f=state.academyFinance,p=academyFinanceProjection(),last=f.lastLedger;return '<section class="academy-finance-panel"><div class="finance-head"><div><small>MANAJEMEN ANGGARAN</small><b>💰 Keuangan Akademi</b><p>Kas sekolah terpisah dari dompet pribadi pemain. Pemasukan dan pengeluaran dihitung setiap hari.</p></div><strong>'+Math.floor(f.treasury)+' <small>koin kas</small></strong></div><div class="finance-grid"><div><small>Pemasukan harian</small><b>+'+p.income+'</b><span>'+p.students+' siswa × '+f.tuition+'</span></div><div><small>Pengeluaran harian</small><b>−'+p.expense+'</b><span>Gaji guru '+p.teacherPay+' · pekerja '+p.workerPay+' · perawatan '+p.maintenance+'</span></div><div><small>Proyeksi saldo</small><b class="'+(p.balance>=0?'finance-positive':'finance-negative')+'">'+(p.balance>=0?'+':'')+p.balance+'</b><span>'+(p.balance>=0?'Surplus per hari':'Defisit per hari')+'</span></div><div><small>Tunggakan gaji</small><b class="'+(f.arrears?'finance-negative':'')+'">'+Math.floor(f.arrears||0)+'</b><span>Akumulasi yang belum terbayar</span></div></div><div class="tuition-control"><div><b>Biaya sekolah</b><small>Atur tarif harian per siswa (4–16 koin).</small></div><div><button data-tuition-change="-1">−</button><strong>'+f.tuition+'</strong><button data-tuition-change="1">＋</button></div></div><div class="finance-ledger"><b>Catatan hari terakhir</b><span>'+(last?'Hari '+last.day+' · +'+last.income+' pemasukan · −'+last.expense+' pengeluaran · kas '+Math.floor(last.treasury):'Belum ada transaksi harian. Laporan pertama muncul saat pergantian hari.')+'</span></div><small class="finance-note">Gaji guru: 12 koin/orang/hari · pekerja konstruksi: 5 koin/orang/hari · perawatan kampus: 20 koin + 4 per gedung tambahan. Jika kas tidak cukup, gaji tertunda dan moral guru turun.</small></section>';}
function outbreakTick(){
 const e=state.dungeonOutbreak,a=e?.active;if(!a)return;
 const teachers=state.npcs.filter(n=>n.isTeacher).length,adventurers=state.npcs.filter(n=>n.graduated&&!n.isTeacher).length,smiths=state.npcs.filter(n=>n.career&&/tempa|smith/i.test(n.career)).length;
 const guild=ensureDungeonGuild(),guildReady=guild.founded?(guild.members||[]).length:0;const td=teachers*1.1,ad=adventurers*1.7,sd=smiths*0.9,hd=1.35;
 a.contribution.teachers+=td;a.contribution.adventurers+=ad;a.contribution.smiths+=sd;a.contribution.headmaster+=hd;const fortPower=academyDefensePower()*(0.08+(state.academyDefense.barrier||0)*0.025);a.contribution.fortifications=(a.contribution.fortifications||0)+fortPower;a.threat=Math.max(0,a.threat-fortPower);const guildPulse=guildReady?Math.min(4,guildReady)*0.55:0;a.contribution.guild=(a.contribution.guild||0)+guildPulse;a.threat=Math.max(0,a.threat-td-ad-sd-hd-guildPulse);const progress=1-a.threat/a.maxThreat;a.phase=progress>=0.75?3:progress>=0.4?2:1;
 if(state.day-a.day>=a.daysLeft&&a.threat>0){a.threat=Math.max(0,a.threat-28);a.daysLeft++;}
 if(a.threat<=0){a.threat=0;const row=e.history?.[0];if(row)row.status='Akademi aman';state.coins+=120;state.gems+=3;grantMaterial('monsterCore',5);grantMaterial('ancientEssence',1);grantMaterial('crystalShard',3);const guild=ensureDungeonGuild();if(guild.founded){guild.points+=40;guild.reputation+=10;guild.level=Math.min(10,1+Math.floor(guild.reputation/30));}state.notices.unshift('INVASI BESAR DIKALAHKAN! Akademi selamat. Pertahanan benteng menyumbang '+Math.floor(a.contribution.fortifications||0)+' daya. Hadiah: 120 koin, 3 kristal, 5 Inti Monster, 1 Esensi Purba, dan 3 Pecahan Kristal.');e.active=null;}
}
function outbreakDefend(){
 const a=state.dungeonOutbreak?.active;if(!a)return addNotice('Tidak ada luapan monster saat ini.');if(state.energy<10||state.mana<8)return addNotice('Energi 10 dan mana 8 diperlukan untuk ikut bertahan.');
 const power=Math.max(12,Math.round((state.student.power||10)*0.72+(state.student.control||5)*0.45));state.energy-=10;state.mana-=8;a.contribution.player=(a.contribution.player||0)+power;a.threat=Math.max(0,a.threat-power);outbreakUpdatePhase(a);state.student.power+=0.15;state.student.control+=0.15;addNotice('Kamu menahan monster di garis depan dan memberi '+power+' kontribusi pertahanan!');if(a.threat<=0)outbreakTick();saveGame();render();
}
function outbreakGuildSupport(){const a=state.dungeonOutbreak?.active,g=ensureDungeonGuild();if(!a)return addNotice('Tidak ada invasi yang sedang berlangsung.');if(!g.founded)return addNotice('Kamu harus mendirikan Guild Petualang terlebih dahulu.');if(a.guildCalled)return addNotice('Bala bantuan guild sudah dipanggil untuk invasi ini.');if(g.members.length===0)return addNotice('Rekrut minimal satu anggota guild untuk memanggil bala bantuan.');if(state.energy<6||state.coins<25)return addNotice('Butuh 6 energi dan 25 koin untuk mengirim sinyal bantuan.');state.energy-=6;state.coins-=25;const power=55+g.members.length*24+g.level*5;a.contribution.guild=(a.contribution.guild||0)+power;a.threat=Math.max(0,a.threat-power);a.guildCalled=true;addNotice('Bala bantuan '+g.name+' tiba! '+g.members.join(', ')+' bergabung dalam garis depan dan memberi '+power+' kontribusi.');outbreakUpdatePhase(a);if(a.threat<=0)outbreakTick();saveGame();render();}
function outbreakUpdatePhase(a){const progress=1-Math.max(0,a.threat)/Math.max(1,a.maxThreat);a.phase=progress>=0.75?3:progress>=0.4?2:1;}
function outbreakSmith(){
 const a=state.dungeonOutbreak?.active;if(!a)return addNotice('Tidak ada keadaan darurat.');if(state.energy<8||state.coins<12)return addNotice('Butuh 8 energi dan 12 koin untuk memasang perangkap serta memperkuat barikade.');
 state.energy-=8;state.coins-=12;const power=22+Math.floor((state.smithing?.level||1)*2);a.contribution.smiths=(a.contribution.smiths||0)+power;a.threat=Math.max(0,a.threat-power);outbreakUpdatePhase(a);addNotice('Kamu membantu para penempa membuat perangkap rune dan barikade. Ancaman berkurang '+power+'.');if(a.threat<=0)outbreakTick();saveGame();render();
}
function outbreakMarkup(){
 const e=state.dungeonOutbreak,a=e?.active;if(!a)return '<section class="outbreak-panel safe"><div class="outbreak-heading"><span>🛡</span><div><small>KEAMANAN AKADEMI · MUSIM '+outbreakSeason()+'</small><b>Lingkungan akademi aman</b><p>Luapan monster dapat terjadi maksimal 2 kali setiap musim (28 hari). Waspadai alarm darurat.</p></div></div><div class="outbreak-foot">Musim ini: '+(e?.count||0)+'/2 insiden terjadi.</div></section>';
 const c=a.contribution||{},total=Object.values(c).reduce((x,y)=>x+y,0),pct=Math.max(0,Math.min(100,Math.round((1-a.threat/a.maxThreat)*100))),phase=a.phase||1,phaseName=phase===1?'Gelombang monster':phase===2?'Pengepungan elite':'BOSS: '+(a.boss||'Kolossus Gerbang Void');
 return '<section class="outbreak-panel active"><div class="outbreak-heading"><span>⚠</span><div><small>ALARM DARURAT · HARI '+a.day+'</small><b>'+a.title+' · '+phaseName+'</b><p>Invasi besar berlangsung dalam 3 fase. Siswa, guild petualang, guru, kepala sekolah, dan penempa bersatu mempertahankan akademi.</p></div></div><div class="outbreak-threat"><div><b>Ancaman tersisa</b><strong>'+Math.ceil(a.threat)+' / '+a.maxThreat+'</strong></div><i><em style="width:'+pct+'%"></em></i></div><div class="outbreak-roles"><span>Guru <b>'+Math.floor(c.teachers||0)+'</b></span><span>Petualang <b>'+Math.floor(c.adventurers||0)+'</b></span><span>Penempa <b>'+Math.floor(c.smiths||0)+'</b></span><span>Kepala sekolah <b>'+Math.floor(c.headmaster||0)+'</b></span><span>Guild <b>'+Math.floor(c.guild||0)+'</b></span><span>Kamu <b>'+Math.floor(c.player||0)+'</b></span></div><div class="outbreak-actions"><button data-outbreak-defend>⚔ Ikut bertarung</button><button data-outbreak-smith>⚒ Bantu penempa</button><button data-outbreak-guild '+(!(ensureDungeonGuild().founded&&ensureDungeonGuild().members.length&&!a.guildCalled)?'disabled':'')+'>🛡 Panggil guild</button></div><small class="outbreak-foot">Kontribusi gabungan: '+Math.floor(total)+' · Maksimal 2 kejadian per musim.</small></section>';
}
function advanceTime(min=30){
 state.minute+=min;while(state.minute>=60){state.minute-=60;state.hour++}
 if(state.hour>=24){state.hour=0;state.day++;state.hunger=Math.max(0,state.hunger-10);state.quest.done=Math.min(state.quest.total,state.quest.done+1);if(state.day%3===0)state.weather=['Cerah','Berawan','Kabut magis','Hujan ringan'][Math.floor(Math.random()*4)];evaluateNpcAcademicProgress();evaluateNpcTeacherCareer();runAcademyWeeklyReview();runAcademyStaffReview();npcMarketDaily();materialMarketRestock();smithingTournamentRun();forgeGuildDaily();shopDailySimulation();if(state.day%28===1){state.dungeonOutbreak.season=outbreakSeason();state.dungeonOutbreak.count=0;}dungeonGuildWeekly();territoryWarDaily();academyExpansionDaily();academyFinanceDaily();state.npcs.forEach(n=>{if(Number(n.scholarshipDays)>0)n.scholarshipDays=Math.max(0,n.scholarshipDays-1);});academyAdmissionIntake();academyFamilyWeekly();academyLifeWeekly();clubFestivalDaily();academyLifeInviteDaily();academyCalendarDaily();townNpcOutingsDaily();coupleLifeDaily();if(!state.dungeonOutbreak.active&&state.dungeonOutbreak.count<2&&Math.random()<0.16)outbreakStart();(state.playerShop?.staff||[]).forEach(name=>{if(state.coins>=8)state.coins-=8;else{const n=state.npcs.find(x=>x.name===name);if(n)n.shopMorale=Math.max(0,(n.shopMorale||70)-5);}});}
 if(state.hour>=22||state.hour<6)state.energy=Math.max(0,state.energy-1);
 outbreakTick();
 state.hunger=Math.max(0,state.hunger-Math.floor(min/45));
}
function completeQuest(){if(state.quest.done>=state.quest.total)return;state.quest.done++;if(state.quest.done===state.quest.total){state.coins+=state.quest.reward;state.notices.unshift('Misi selesai! Kamu menerima '+state.quest.reward+' koin.')} }
function action(type,extra){
 const s=state.student;
 switch(type){
 case'train':case'control':
  if(state.energy<12)return addNotice('Energi terlalu rendah. Istirahat dahulu di asrama.');
  s.power+=type==='train'?2:1;s.control+=2;s.level++;gainMastery(state.masteryFocus||s.element,12);state.energy-=12;state.mana=Math.max(0,state.mana-8);advanceTime(60);completeQuest();return addNotice('Latihan berhasil! Kekuatan dan kendali sihirmu meningkat.');
 case'study':case'research':
  s.knowledge+=2;s.accuracy+=1;state.energy=Math.max(0,state.energy-6);advanceTime(45);completeQuest();return addNotice('Kamu menemukan wawasan baru. Pengetahuan +2.');
 case'lesson':{
  if(state.energy<8)return addNotice('Kamu terlalu lelah mengikuti pelajaran.');
  const subject=academyCurriculum(s.element,s.grade)[0],slot=state.day+'-'+state.hour;
  ensureAcademicRecord(s);
  if(s.schoolRecord.lastSlot===slot)return addNotice('Kehadiran pelajaran pada jam ini sudah tercatat.');
  s.knowledge++;s.defense++;state.energy-=8;state.mana=Math.min(100,state.mana+5);
  recordAcademicAttendance(s,subject,slot,Math.min(100,48+(s.knowledge||0)*.55+(s.defense||0)*.25));
  state.studentLife=state.studentLife||[];state.studentLife.unshift({day:state.day,title:'Mengikuti pelajaran '+subject,detail:'Kehadiran dan hasil belajar tercatat dalam rapor.'});state.studentLife=state.studentLife.slice(0,20);
  advanceTime(60);completeQuest();return addNotice('Pelajaran '+subject+' selesai. Kehadiran masuk rapor akademik.');
 }
 case'rest':
  state.energy=Math.min(100,state.energy+38);state.mana=Math.min(100,state.mana+30);advanceTime(90);return addNotice('Kamu beristirahat. Energi dan mana pulih.');
 case'eat':
  if(state.coins<15)return addNotice('Koinmu belum cukup untuk membeli makanan.');
  state.coins-=15;state.hunger=Math.min(100,state.hunger+35);state.mood=Math.min(100,state.mood+4);advanceTime(20);return addNotice('Kamu menikmati makanan kantin. Rasa lapar berkurang.');
 case'relax':
  state.mood=Math.min(100,state.mood+18);state.energy=Math.min(100,state.energy+8);advanceTime(30);return addNotice('Waktu santai membuat suasana hatimu membaik.');
 case'duel':{
  if(s.power<20)return addNotice('Kekuatan sihir minimal 20 untuk mengikuti duel latihan.');
  if(state.energy<15)return addNotice('Energi tidak cukup untuk duel.');
  const rivals=state.npcs.map(n=>({n,score:bondValue(state.student.name,n.name)})).sort((a,b)=>a.score-b.score);
  const opponent=(rivals.find(x=>x.score<=-10)||rivals[0])?.n;
  const buffs=state.alchemyBuffs||{};const playerScore=(s.power+(buffs.power||0))+(s.control||0)*.55+((s.accuracy||0)+(buffs.accuracy||0))*.35+(buffs.defense||0)*.2+Math.random()*18;buffs.power=0;buffs.accuracy=0;buffs.defense=0;buffs.duels=0;buffs.dungeonTurns=0;
  const rivalScore=(opponent?.power||18)+(opponent?.control||15)*.55+(opponent?.accuracy||15)*.35+Math.random()*18;
  state.energy-=15;advanceTime(45);
  if(playerScore>=rivalScore){
   state.coins+=25;state.student.duelWins=(state.student.duelWins||0)+1;addHousePoints(state.student.element,3,'Menang duel pemain');if(opponent){const key=bondKey(state.student.name,opponent.name);state.bonds=state.bonds||{};state.bonds[key]=Math.min(100,bondValue(state.student.name,opponent.name)+(bondValue(state.student.name,opponent.name)<0?4:2));opponent.socialNote='Kalah duel dari '+state.student.name;opponent.lastDuel='Kalah';}
   completeQuest();return addNotice('Kamu memenangkan duel'+(opponent?' melawan '+opponent.name:'')+'! +25 koin. Lawan mengakui kemampuanmu.');
  }
  addHousePoints(state.student.element,1,'Partisipasi duel pemain');if(opponent){const key=bondKey(state.student.name,opponent.name);state.bonds=state.bonds||{};state.bonds[key]=Math.max(-100,bondValue(state.student.name,opponent.name)-5);opponent.socialNote='Menang duel melawan '+state.student.name;opponent.lastDuel='Menang';}
  state.mood=Math.max(0,state.mood-5);return addNotice('Kamu kalah dalam duel'+(opponent?' melawan '+opponent.name:'')+'. Jadikan ini motivasi untuk berlatih lagi.');
 }
 case'gradeTest':{
  if(!state.facility||!['fire','water','wind','earth','light','dark'].includes(state.facility.kind)||state.subroom!=='training')return addNotice('Ujian hanya tersedia di ruang latihan gedung elemenmu.');
  const record=ensureAcademicRecord(s),examGrade=Number(s.grade||1),examName=academyExamName(examGrade);
  if(record.examCooldownDay&&state.day<record.examCooldownDay)return addNotice('Persiapan remedial diperlukan. Ujian ulang tersedia mulai hari ke-'+record.examCooldownDay+'.');
  const req=gradeExamRequirements(),missing=Object.keys(req).filter(k=>Number(s[k]||0)<req[k]);
  if(missing.length)return addNotice('Persyaratan '+examName+' belum terpenuhi: '+missing.map(k=>({power:'Kekuatan',knowledge:'Pengetahuan',control:'Kendali',accuracy:'Akurasi',defense:'Pertahanan'}[k]+' '+req[k])).join(', ')+'.');
  if(state.energy<25||state.mana<20)return addNotice('Ujian membutuhkan minimal 25 energi dan 20 mana.');
  state.energy-=25;state.mana-=20;advanceTime(90);
  const score=academyExamScore(s),pass=score>=65;
  record.examHistory=record.examHistory||[];record.examHistory.unshift({day:state.day,grade:examGrade,name:examName,score,pass,theory:Math.round(Math.min(100,s.knowledge*1.1+s.accuracy*.45)),practical:Math.round(Math.min(100,s.power*.55+s.control*.7+s.defense*.35))});record.examHistory=record.examHistory.slice(0,10);
  record.lastExamScore=score;record.lastExamStatus=pass?'Lulus':'Remedial';
  if(!pass){record.examCooldownDay=state.day+1;state.studentLife=state.studentLife||[];state.studentLife.unshift({day:state.day,title:'Remedial '+examName,detail:'Nilai '+score+'/100. Standar kelulusan 65. Kamu dapat mengulang setelah memperkuat kemampuan.'});state.studentLife=state.studentLife.slice(0,20);return addNotice('Ujian belum berhasil. Nilai '+score+'/100. Kamu dapat mengikuti remedial mulai besok.');}
  record.examCooldownDay=0;record.lastPassedGrade=examGrade;
  if(examGrade<3){s.grade=examGrade+1;s.level+=2;s.power+=3;s.knowledge+=3;state.studentLife=state.studentLife||[];state.studentLife.unshift({day:state.day,title:'Upacara kenaikan kelas '+s.grade,detail:'Lulus '+examName+' dengan nilai '+score+'/100. Upacara kenaikan kelas diselenggarakan di Aula Utama.'});state.studentLife=state.studentLife.slice(0,20);addHousePoints(s.element,5,'Lulus ujian kenaikan kelas');return addNotice('Selamat! Nilai '+score+'/100. Kamu resmi naik ke kelas '+s.grade+'.');}
  s.graduated=true;s.graduationDay=state.day;s.career='Alumni Akademi';s.level+=3;
  state.academyOps=state.academyOps||{weeklyReports:[],meetings:[]};state.academyOps.ceremonies=state.academyOps.ceremonies||[];state.academyOps.ceremonies.unshift({day:state.day,name:s.name,element:s.element,score});state.academyOps.ceremonies=state.academyOps.ceremonies.slice(0,12);
  state.studentLife=state.studentLife||[];state.studentLife.unshift({day:state.day,title:'Wisuda Akademi Arcanum',detail:'Lulus dengan nilai '+score+'/100. Seluruh akademi merayakan pencapaianmu dalam upacara wisuda.'});state.studentLife=state.studentLife.slice(0,20);addHousePoints(s.element,10,'Lulus dan wisuda Akademi Arcanum');return addNotice('🎓 Selamat wisuda! Kamu resmi lulus dari Akademi Arcanum dengan nilai '+score+'/100.');
 }
 case'dungeon':{
 const rank=individualRankings().findIndex(x=>x.player)+1,d=state.dungeonProgress,floor=d.floor||1;
 if(s.grade<3||rank>5)return addNotice('Akses ditolak. Dungeon hanya untuk siswa tingkat tiga yang berada di lima besar peringkat duel. Peringkatmu saat ini: #'+rank+'.');
 if(d.battle)return addNotice('Pertarungan masih berlangsung. Tentukan tindakanmu!');
 if(state.energy<18||state.mana<12)return addNotice('Energi 18 dan mana 12 diperlukan untuk memasuki dungeon.');
 const boss=floor%5===0;
 d.battle=null;d.map=makeDungeonMap(d.floor||1);
 d.hp=Math.max(1,Math.min(100,d.hp||100));state.energy-=18;state.mana-=12;advanceTime(20);
 d.log='Kamu memasuki lorong dungeon lantai '+floor+'. Perhatikan langkahmu; ada harta dan bahaya di dalam.';
 return addNotice(d.log);
}
case'dungeonAttack':case'dungeonSpell':case'dungeonGuard':case'dungeonPotion':case'dungeonFlee':case'dungeonBurst':case'dungeonHeal':case'dungeonBind':case'dungeonCombo':case'dungeonMasterySkill':{
 const d=state.dungeonProgress,b=d.battle;if(!b)return addNotice('Tidak ada pertarungan yang sedang berlangsung.');
 if(type==='dungeonFlee'){d.battle=null;d.floor=Math.max(1,d.floor-1);d.log='Kamu berhasil mundur. Ekspedisi dapat dilanjutkan setelah memulihkan diri.';return addNotice(d.log);}
 let damage=0,guard=false,healing=0,actionName='Serangan dasar',elementNote='';
 const element=state.student.element||'Api';
 const gear=gearStats();
 const alchemy=state.alchemyBuffs||{};
 if(type==='dungeonAttack'){damage=Math.max(5,Math.round((s.power+gear.power+(alchemy.power||0))*.65+(s.accuracy+gear.accuracy+(alchemy.accuracy||0)+(element==='Angin'?skillRank(element,'passive')*2:0))*.25+Math.random()*12));actionName='Serangan senjata';}
 if(type==='dungeonSpell'){const cost=Math.max(1,10-skillRank(element,'passive'));if(state.mana<cost)return addNotice('Mana tidak cukup untuk melancarkan mantra.');state.mana-=cost;damage=Math.max(9,Math.round((s.power+gear.power+(alchemy.power||0))*(.85+(element==='Api'?skillRank(element,'passive')*.08:0))+(s.control+gear.control)*.45+Math.random()*16));actionName='Mantra '+element;}
 if(type==='dungeonBurst'){if(state.mana<18)return addNotice('Mana tidak cukup.');state.mana-=18;damage=Math.max(16,Math.round((s.power+gear.power+(alchemy.power||0))*1.05+(s.control+gear.control)*.65+Math.random()*20));actionName='Ledakan elemen '+element;}
 if(type==='dungeonBind'){if(state.mana<14)return addNotice('Mana tidak cukup.');state.mana-=14;damage=Math.max(7,Math.round((s.control+gear.control)*.75+(s.accuracy+gear.accuracy+(alchemy.accuracy||0))*.35+Math.random()*10));b.weakened=2;actionName='Segel pengikat';}
 if(type==='dungeonMasterySkill'){const skill=(masterySkills[element]||[]).find(x=>x[0]===extra),rank=skillRank(element,extra);if(!skill||!rank)return addNotice('Skill belum dibuka.');const cost=extra==='ultimate'?28:14;if(state.mana<cost)return addNotice('Mana tidak cukup untuk '+skill[1]+'.');state.mana-=cost;damage=Math.max(12,Math.round((s.power+gear.power)*(.82+rank*.2)+(s.control+gear.control)*.35+Math.random()*14));actionName=skill[1]+' · Tingkat '+rank;if(extra==='active'){if(element==='Api')b.burnTurns=2;if(element==='Air')b.playerWard=(b.playerWard||0)+18*rank;if(element==='Angin'||element==='Bayangan')b.weakened=Math.max(b.weakened||0,element==='Bayangan'?3:2);if(element==='Tanah')b.playerWard=(b.playerWard||0)+26*rank;if(element==='Cahaya'){healing=Math.min(18*rank,100-d.hp);d.hp+=healing;}}if(extra==='ultimate'){damage=Math.round(damage*1.8);if(element==='Api'||element==='Cahaya'){healing=Math.min(24*rank,100-d.hp);d.hp+=healing;}if(element==='Air'||element==='Tanah')b.playerWard=(b.playerWard||0)+36*rank;if(element==='Angin'||element==='Bayangan')b.weakened=3;}gainMastery(element,5*rank);}
 if(type==='dungeonCombo'){const combo=getElementCombo(element,extra);if(!combo)return addNotice('Kombinasi elemen tidak valid.');if(state.mana<26)return addNotice('Kombinasi membutuhkan 26 mana.');state.mana-=26;damage=Math.max(22,Math.round((s.power+gear.power+(alchemy.power||0))*1.28+(s.control+gear.control)*.72+(s.knowledge||0)*.18+Math.random()*22));b.weakened=2;b.comboFx=combo.id;b.comboName=combo.name;actionName='Kombinasi '+element+' + '+extra+' · '+combo.name;}
 if(type==='dungeonHeal'){if(state.mana<16)return addNotice('Mana tidak cukup untuk mantra pemulihan.');if(d.hp>=100)return addNotice('HP kamu masih penuh.');state.mana-=16;healing=Math.min(Math.round(32*(1+skillRank('Cahaya','passive')*.1)),100-d.hp);d.hp+=healing;actionName='Mantra pemulihan';}
 if(type==='dungeonGuard'){guard=true;damage=Math.max(2,Math.round(s.defense*.25));actionName='Pertahanan sihir';}
 if(type==='dungeonPotion'){if(d.hp>=100)return addNotice('HP kamu masih penuh. Simpan ramuan untuk nanti.');let tier=takePotion('health');if(!tier){if(state.coins<20)return addNotice('Ramuan Vitalitas habis dan koin tidak cukup untuk membeli pengganti.');state.coins-=20;tier='Common';}healing=Math.min(Math.round(40*potionTierMult(tier)),100-d.hp);d.hp+=healing;actionName='Ramuan Vitalitas · '+tier;state.alchemyFx={kind:'health',label:'+'+healing+' HP'};}
 if(['dungeonSpell','dungeonBurst','dungeonBind','dungeonCombo'].includes(type))gainMastery(element,2);
 if(damage>0&&['dungeonSpell','dungeonBurst','dungeonBind','dungeonCombo','dungeonMasterySkill'].includes(type)){const matched=getElementDamageMatch(b.pattern||'brute',type==='dungeonCombo'?[element,extra]:[element]);damage=Math.max(1,Math.round(damage*matched.factor));const weakHits=matched.results.filter(x=>x.state==='weak').map(x=>x.element),resisted=matched.results.filter(x=>x.state==='resist').map(x=>x.element);if(weakHits.length)elementNote=' Kelemahan musuh terekspos oleh '+weakHits.join(' + ')+'!';if(resisted.length)elementNote+=' '+resisted.join(' + ')+' tertahan oleh resistensi musuh.';if(!weakHits.length&&!resisted.length)elementNote=' Elemen tidak memiliki keunggulan atau kelemahan khusus terhadap musuh ini.';}
 d.playerFx=type==='dungeonMasterySkill'?'burst':type==='dungeonCombo'?'burst':type==='dungeonAttack'?'weapon':type==='dungeonSpell'?'element':type==='dungeonBurst'?'burst':type==='dungeonBind'?'bind':type==='dungeonHeal'?'heal':type==='dungeonGuard'?'shield':'potion';b.skillFx=type==='dungeonMasterySkill'?element.toLowerCase()+'-'+extra:'';b.hitFx=damage>0?d.playerFx:'';b.castElement=['dungeonSpell','dungeonBurst','dungeonBind','dungeonCombo','dungeonMasterySkill'].includes(type)?(elementVisual[element]||'fire'):'';if(type!=='dungeonCombo')b.comboFx='';
 if(damage>0){const critChance=b.boss?.08:.12;const runeEffects=Object.values(state.equipment).map(id=>state.gearBag.find(x=>x.id===id)).filter(Boolean).flatMap(x=>x.enchantments||[]).map(x=>x.effect);const bonusCrit=runeEffects.includes('critical')?.08:0;if(Math.random()<Math.min(.45,critChance+bonusCrit)){damage=Math.round(damage*1.65);b.criticalFx=true;d.log+=' ✦ CRITICAL HIT! Seranganmu menghasilkan kerusakan tambahan!';}else b.criticalFx=false;if(b.pattern==='bone'&&(b.guardTurns||0)>0){damage=Math.max(1,Math.round(damage*.58));b.guardTurns=0;d.log='Ksatria Tulang mengangkat perisai tulangnya dan menahan sebagian serangan. ';}if(b.pattern==='mist'&&Math.random()<.22){damage=0;b.fx='mist';d.log='Wraith Kabut mengurai tubuhnya menjadi kabut dan menghindari seranganmu! ';}b.hp=Math.max(0,b.hp-damage);dungeonRaidContribution(b,'player',damage);d.log=(d.log||'')+actionName+' memberi '+damage+' kerusakan kepada '+b.name+'.'+elementNote;if(runeEffects.includes('lifesteal')){const heal=Math.min(100-d.hp,Math.max(1,Math.floor(damage*.08)));d.hp+=heal;if(heal)d.log+=' Rune Bara menyerap '+heal+' HP.';}if(runeEffects.includes('manaReturn')&&['dungeonSpell','dungeonBurst','dungeonCombo','dungeonMasterySkill'].includes(type)){state.mana=Math.min(100,state.mana+2);d.log+=' Rune memulihkan 2 mana.';}if(runeEffects.includes('ward')){b.playerWard=(b.playerWard||0)+5;d.log+=' Rune Gunung membentuk perisai 5.';}if(runeEffects.includes('radiance')&&['dungeonSpell','dungeonBurst','dungeonCombo','dungeonMasterySkill'].includes(type)){const radiant=Math.max(1,Math.round(damage*.08));b.hp=Math.max(0,b.hp-radiant);d.log+=' Rune Surya memancarkan '+radiant+' kerusakan tambahan.';}const relic=relicPassives();if(relic.lifesteal){const siphon=Math.min(100-d.hp,Math.max(1,Math.floor(damage*.08)));if(siphon>0){d.hp+=siphon;d.log+=' Jantung Phoenix menyerap '+siphon+' HP.';}}}
 else d.log=actionName+(healing?' memulihkan '+healing+' HP.':' tidak menghasilkan serangan.');
 dungeonPartyAssist(b,d);
 if(type==='dungeonGuard')d.log='Kamu memasang perisai sihir dan memberi '+damage+' kerusakan kecil.';
 if(type==='dungeonPotion')d.log='Kamu meminum Ramuan Vitalitas dan memulihkan '+healing+' HP.';
 if(b.burnTurns>0&&b.hp>0){const burn=Math.max(3,Math.round(s.power*.12));b.hp=Math.max(0,b.hp-burn);b.burnTurns--;d.log+=' Efek Tombak Bara membakar musuh sebesar '+burn+'.';}if(b.hp<=0){
  const floor=d.floor,reward=20+floor*9+(b.boss?100:b.miniBoss?65:b.elite?35:0),loot=b.boss?'Artefak Penjaga Lantai '+floor:(floor%2===0?'Kristal sihir lantai '+floor:'Material '+b.name);
  const raidPayout=dungeonRaidPayout(b,reward);if(b.boss)dungeonGuildBossVictory(floor);state.inventory.push(loot);d.loot.push(loot);
  if(b.boss){grantMaterial('ancientEssence',1);grantMaterial('monsterCore',2);grantMaterial('crystalShard',2);loot+=' + Esensi Purba ×1, Inti Monster ×2, Pecahan Kristal ×2';d.loot[d.loot.length-1]=loot;}
  else{const drops=[['runeDust',1,2],['monsterCore',1,1],['crystalShard',1,1]];const drop=drops[Math.floor(Math.random()*drops.length)];grantMaterial(drop[0],drop[1]+(Math.random()<.2?1:0));loot+=' + '+materialNames[drop[0]];d.loot[d.loot.length-1]=loot;}
  const uniqueKey=b.materialKey;if(uniqueKey){const uniqueAmount=b.boss?2:(Math.random()<.3?2:1);grantMaterial(uniqueKey,uniqueAmount);loot+=' + '+materialNames[uniqueKey]+' ×'+uniqueAmount;d.loot[d.loot.length-1]=loot;}

  if(b.boss||b.miniBoss||b.elite||Math.random()<.18){const foundGear=dropDungeonGear(b.creatureName||b.name||'monster',floor,!!(b.elite||b.miniBoss),!!b.boss);loot+=' + '+foundGear.name+' ['+foundGear.rarity+']';d.loot[d.loot.length-1]=loot;}
  if(b.boss||b.miniBoss||b.elite){const artifactChance=b.boss?.18:b.miniBoss?1:.12;if(Math.random()<artifactChance){const artifactPool=b.boss?dungeonArtifacts.filter(x=>x.rarity==='Mythical'):dungeonArtifacts.filter(x=>x.rarity==='Legendary');const artifact=artifactPool[Math.floor(Math.random()*artifactPool.length)];const found={...artifact,id:artifact.id+'_f'+floor+'_'+(d.loot.length+1)};journalDiscoverArtifact(found,floor);addGear(found);loot+=' + '+found.name+' ['+found.rarity+']';d.loot[d.loot.length-1]=loot;}}if(b.boss||b.miniBoss||b.elite){const rareGear=b.boss?null:(b.miniBoss?{id:'captain_relic_'+floor,name:'Lencana Kapten Dungeon',slot:'accessory',icon:'✦',bonus:{power:4,defense:4,health:12},desc:'Lencana langka milik kapten penjaga lorong.'}:{id:'elite_trophy_'+floor,name:'Inti Elite '+b.creatureName,slot:'accessory',icon:'◆',bonus:{power:3,accuracy:3,control:2},desc:'Inti monster elite yang masih berdenyut.'});if(rareGear){journalDiscoverArtifact(rareGear,floor);addGear(rareGear);loot+=' + '+rareGear.name;d.loot[d.loot.length-1]=loot;}}if(b.boss){const bossGear=[{id:'crown_floor5',name:'Mahkota Rune Purba',slot:'accessory',icon:'♛',bonus:{power:3,defense:3,health:10},desc:'Relik penjaga batu purba.'},{id:'cloak_floor10',name:'Jubah Raja Bayangan',slot:'robe',icon:'♜',bonus:{control:4,accuracy:3},desc:'Jubah gelap yang menyamarkan gerakan.'},{id:'blade_floor15',name:'Pedang Kaisar Tulang',slot:'weapon',icon:'⚔',bonus:{power:7,accuracy:2},desc:'Senjata berat dari makam kuno.'},{id:'prism_floor20',name:'Prisma Kristal Abadi',slot:'accessory',icon:'✥',bonus:{knowledge:5,mana:15,defense:3},desc:'Artefak yang menyimpan cahaya dungeon.'}][Math.floor((floor/5-1)%4)];journalDiscoverArtifact(bossGear,floor);addGear(bossGear);loot+=' + '+bossGear.name;d.loot[d.loot.length-1]=loot;const raidGear=dungeonRaidExclusiveDrop(floor,b);loot+=' + '+raidGear.name+' [RAID '+raidGear.rarity+']';d.loot[d.loot.length-1]=loot;grantMaterial('ancientEssence',2);grantMaterial('monsterCore',3);grantMaterial('crystalShard',3);}
  else if(Math.random()<.18){const drop=gearCatalog[Math.floor(Math.random()*gearCatalog.length)];addGear({...drop,id:drop.id+'_d'+floor+'_'+(d.loot.length+1),name:drop.name+' (Temuan Dungeon)'});loot+=' + '+drop.name;d.loot[d.loot.length-1]=loot;}
d.cleared=Math.max(d.cleared||0,floor);d.floor=Math.min(20,floor+1);d.battle=null;d.map=makeDungeonMap(d.floor);d.log='Kemenangan! '+b.name+' dikalahkan. Hadiah raid '+reward+' koin dibagi berdasarkan kontribusi. '+raidPayout.summary+' Jarahan: '+loot+'.';
  if(b.boss)state.gems+=2;if(relicPassives().treasure&&Math.random()<.2){state.gems+=1;d.loot.push('Kristal bonus dari Kompas Takdir');d.log+=' Kompas Takdir menemukan 1 kristal bonus.';}
  return addNotice(d.log+(b.boss?' Bonus 2 kristal akademi!':''));
 }
 if((type==='dungeonSpell'||type==='dungeonBurst'||type==='dungeonBind'||type==='dungeonCombo')&&relicPassives().manaReturn&&Math.random()<.25){state.mana=Math.min(100,state.mana+5);d.log+=' Tongkat Rembulan mengembalikan 5 mana.';}
 b.turn=(b.turn||0)+1;
 if((state.alchemyBuffs.dungeonTurns||0)>0){state.alchemyBuffs.dungeonTurns--;if(state.alchemyBuffs.dungeonTurns===0){state.alchemyBuffs.power=0;state.alchemyBuffs.accuracy=0;state.alchemyBuffs.defense=0;d.log+=' Efek ramuan sementara telah berakhir.';}}
 if(b.boss&&b.hp<=b.maxHp*.5&&!b.phaseTwo){b.phaseTwo=true;b.attack+=Math.ceil(b.attack*.35);d.log+=' Penjaga memasuki FASE KEDUA! Serangannya semakin kuat.';}if(b.boss&&b.hp<=b.maxHp*.25&&!b.phaseThree){b.phaseThree=true;b.attack+=Math.ceil(b.attack*.25);b.playerWard=(b.playerWard||0)+12;d.log+=' FASE KETIGA: Penjaga mengaktifkan inti raid! Pertahanannya menguat dan serangannya semakin brutal.';}
 const pattern=b.pattern||'brute';
 const moveTable={stone:{name:b.turn%3===0?'Gempa Rune':'Hantaman Batu',warn:b.turn%3===2?'Golem Rune mengumpulkan tenaga untuk Gempa Rune berat!':'Golem Rune mengangkat kedua lengannya untuk menghantam.'},shadow:{name:b.turn%2===0?'Terjangan Senyap':'Gigitan Bayangan',warn:b.turn%2===1?'Serigala Bayangan menghilang—serangan cepat berikutnya sulit dihindari!':'Serigala Bayangan merendahkan tubuh, bersiap menerjang.'},bone:{name:b.turn%3===0?'Tebasan Balasan':'Tebasan Tulang',warn:b.turn%3===2?'Ksatria Tulang mengunci posisi dengan perisai; serangan berikutnya akan ditahan.':'Ksatria Tulang mengatur kuda-kuda untuk serangan terukur.'},crystal:{name:b.turn%3===0?'Kubah Jaring Kristal':'Tusukan Kristal',warn:b.turn%3===2?'Laba-laba Kristal merentangkan jaring yang menguras stamina!':'Laba-laba Kristal mengarahkan kaki kristalnya kepadamu.'},mist:{name:b.turn%2===0?'Hisapan Kabut':'Kutukan Kabut',warn:b.turn%2===1?'Wraith Kabut menyebar menjadi kabut pekat dan bersiap menguras mana!':'Wraith Kabut mengumpulkan kabut kutukan.'},brute:{name:b.move,warn:'Musuh bersiap menggunakan '+b.move+'.'}};
 const patternMove=moveTable[pattern]||moveTable.brute;
 const special=b.boss?(b.turn%3===0?'Hantaman Penjaga':null):(b.turn%4===0?'Serangan Brutal':null);
 const weakened=(b.weakened||0)>0;if(weakened)b.weakened--;
 let patternBonus=0;if(pattern==='stone'&&b.turn%3===0)patternBonus=Math.round(b.attack*.55);if(pattern==='shadow'&&b.turn%2===0)patternBonus=Math.round(b.attack*.3);if(pattern==='bone'&&b.turn%3===0)patternBonus=Math.round(b.attack*.22);if(pattern==='crystal'&&b.turn%3===0)patternBonus=Math.round(b.attack*.18);if(pattern==='mist'&&b.turn%2===0)patternBonus=Math.round(b.attack*.12);
 const base=b.attack+Math.round(Math.random()*6)+patternBonus+(special?Math.round(b.attack*.65):0);
 const incomingBase=Math.max(1,Math.round(base-(guard?Math.round((s.defense+gear.defense+(alchemy.defense||0))*.85):Math.round((s.defense+gear.defense+(alchemy.defense||0))*.12)))*(weakened?.65:1));const incoming=Math.max(1,Math.round(incomingBase*(relicPassives().ward?.88:1)*(1-(s.element==='Bayangan'?skillRank('Bayangan','passive')*.05:0)-(s.element==='Tanah'?skillRank('Tanah','passive')*.04:0))));
 const wardAbsorb=Math.min(b.playerWard||0,incoming);b.playerWard=Math.max(0,(b.playerWard||0)-wardAbsorb);const finalIncoming=incoming-wardAbsorb;d.hp=Math.max(0,d.hp-finalIncoming);b.attackFx=pattern==='stone'?'quake':pattern==='shadow'?'pounce':pattern==='bone'?'slash':pattern==='crystal'?'web':'curse';b.fx=guard?'shield':(b.effect==='drain'?'curse':b.effect==='web'?'crystal':b.effect==='bleed'?'shadow':b.effect==='stun'?'rune':'impact');
 d.log+=' '+(special?special+' dari ':patternMove.name+' dari ')+b.name+' membalas dan memberi '+finalIncoming+' kerusakan'+(wardAbsorb?' (perisai skill menyerap '+wardAbsorb+').':guard?' (teredam perisai).':'.');
 if(pattern==='bone'&&b.turn%3===0){b.guardTurns=1;b.fx='shield';d.log+=' Ksatria Tulang memasang pertahanan; seranganmu berikutnya akan berkurang.';}
 if(pattern==='shadow'&&b.turn%2===0&&!guard){const bleed=5+Math.floor((d.floor||1)*.25);d.hp=Math.max(0,d.hp-bleed);d.log+=' Terjangan cepat meninggalkan luka tambahan -'+bleed+' HP.';}
 if(pattern==='stone'&&b.turn%3===0&&!guard){d.hp=Math.max(0,d.hp-6);d.log+=' Gelombang gempa rune menghantam area, -6 HP tambahan.';}
 if(pattern==='crystal'&&b.turn%3===0&&!guard){state.energy=Math.max(0,state.energy-5);d.log+=' Jaring kristal mengikat kaki; energi -5.';}
 if(pattern==='mist'&&b.turn%2===0&&!guard){state.mana=Math.max(0,state.mana-7);d.log+=' Kabut kutukan menguras 7 mana.';}
 const nextTurn=b.turn+1;const nextMove=pattern==='stone'?(nextTurn%3===0?'Gempa Rune':'Hantaman Batu'):pattern==='shadow'?(nextTurn%2===0?'Terjangan Senyap':'Gigitan Bayangan'):pattern==='bone'?'Tebasan Tulang':pattern==='crystal'?(nextTurn%3===0?'Kubah Jaring Kristal':'Tusukan Kristal'):pattern==='mist'?(nextTurn%2===0?'Hisapan Kabut':'Kutukan Kabut'):b.move;const nextWarn=pattern==='stone'?(nextTurn%3===0?'Golem Rune mengumpulkan tenaga untuk Gempa Rune berat!':'Golem Rune mengangkat kedua lengannya untuk menghantam.'):pattern==='shadow'?(nextTurn%2===0?'Serigala Bayangan menghilang—serangan cepat berikutnya sulit dihindari!':'Serigala Bayangan merendahkan tubuh, bersiap menerjang.'):pattern==='bone'?(nextTurn%3===0?'Ksatria Tulang mengunci posisi dengan perisai; serangan berikutnya akan ditahan.':'Ksatria Tulang mengatur kuda-kuda untuk serangan terukur.'):pattern==='crystal'?(nextTurn%3===0?'Laba-laba Kristal merentangkan jaring yang menguras stamina!':'Laba-laba Kristal mengarahkan kaki kristalnya kepadamu.'):pattern==='mist'?(nextTurn%2===0?'Wraith Kabut menyebar menjadi kabut pekat dan bersiap menguras mana!':'Wraith Kabut mengumpulkan kabut kutukan.'):'Musuh bersiap menggunakan '+b.move+'.';b.move=nextMove;b.telegraph=b.boss?'Peringatan: '+b.move+' akan datang. Siapkan pertahanan!':nextWarn;
 if(d.hp<=0){if((state.alchemyBuffs.phoenix||0)>0){state.alchemyBuffs.phoenix=0;d.hp=35;d.log+=' Eliksir Phoenix pecah dan membangkitkanmu dengan 35 HP! Perlindungan Phoenix telah habis.';state.alchemyFx={kind:'phoenix',label:'BANGKIT · 35 HP',token:Date.now()};}else{d.battle=null;d.hp=40;d.floor=Math.max(1,d.floor-1);state.energy=Math.max(0,state.energy-10);state.mana=Math.max(0,state.mana-8);d.log='Kamu tumbang dan dibawa ke klinik akademi. HP dipulihkan sebagian; lantai ekspedisi mundur satu tingkat.';return addNotice(d.log);}}
 return addNotice(d.log);
}
 case'dungeonReturn':state.dungeonProgress.battle=null;state.dungeonProgress.floor=1;state.dungeonProgress.map=makeDungeonMap(1);state.dungeonProgress.hp=100;state.dungeonProgress.log='Kamu kembali ke pintu masuk dungeon.';return addNotice('Kamu kembali ke pintu masuk dungeon. Lantai tertinggi yang pernah ditaklukkan: '+(state.dungeonProgress.cleared||0)+'.');
 case'defend':
  s.defense+=2;state.energy-=7;advanceTime(35);return addNotice('Teknik pertahananmu semakin kuat.');
 case'social':
  state.npcs[0].friend=Math.min(100,state.npcs[0].friend+8);state.mood=Math.min(100,state.mood+5);advanceTime(15);completeQuest();return addNotice('Kamu berbincang dengan siswa lain. Hubungan semakin akrab.');
 case'applyTeacher':{
  if(!s.graduated)return addNotice('Kamu harus lulus dari Akademi Arcanum sebelum melamar menjadi guru.');
  if(!['Alumni Akademi',undefined,null].includes(s.career))return addNotice('Kamu sudah memiliki jalur karier akademi.');
  const subject=String(extra||'').slice(0,48);if(!['Api','Air','Angin','Tanah','Cahaya','Bayangan','Duel & Pertahanan','Alkimia & Ramuan','Dungeon & Monster','Teori Sihir'].includes(subject))return addNotice('Pilih spesialisasi pengajaran yang tersedia.');
  s.career='Guru Magang';s.teacherSubject=subject;s.teacherSince=state.day;s.teacherDays=0;s.teacherClasses=0;s.teacherStudents=0;
  state.studentLife=state.studentLife||[];state.studentLife.unshift({day:state.day,title:'Diterima sebagai Guru Magang',detail:'Kepala sekolah menerima lamaranmu untuk bidang '+subject+'. Masa magang berlangsung lima hari.'});state.studentLife=state.studentLife.slice(0,20);saveGame();return addNotice('Lamaran diterima! Kamu menjadi Guru Magang bidang '+subject+'.');
 }
 case'teachClass':{
  if(!['Guru','Kepala Departemen','Kepala Sekolah'].includes(s.career))return addNotice('Hanya guru tetap yang dapat memimpin kelas.');
  if(state.energy<15)return addNotice('Energi tidak cukup untuk mengajar. Istirahat dahulu.');
  const students=state.npcs.filter(n=>!n.graduated&&(s.teacherSubject==='Duel & Pertahanan'||s.teacherSubject==='Alkimia & Ramuan'||s.teacherSubject==='Dungeon & Monster'||s.teacherSubject==='Teori Sihir'||n.element===s.teacherSubject));
  let taught=0;students.forEach(n=>{n.knowledge=Math.min(100,(n.knowledge||0)+1);n.accuracy=Math.min(100,(n.accuracy||0)+.35);n.teacherStudySlots=n.teacherStudySlots||[];n.teacherStudySlots.unshift('player-'+state.day+'-'+state.hour);n.teacherStudySlots=n.teacherStudySlots.slice(0,8);taught++;});
  s.teacherClasses=(s.teacherClasses||0)+1;s.teacherStudents=(s.teacherStudents||0)+taught;state.energy-=15;advanceTime(60);saveGame();return addNotice('Kelas '+s.teacherSubject+' selesai. '+taught+' siswa mendapat bimbingan.');
 }
 case'teacherConsult':{
  if(!['Guru','Kepala Departemen','Kepala Sekolah'].includes(s.career))return addNotice('Konsultasi siswa hanya tersedia bagi guru tetap.');
  const target=state.npcs.find(n=>n.name===extra&&!n.graduated);if(!target)return addNotice('Siswa tidak tersedia untuk konsultasi.');
  target.knowledge=Math.min(100,(target.knowledge||0)+1.5);target.control=Math.min(100,(target.control||0)+.5);target.needs=target.needs||{stress:20};target.needs.stress=Math.max(0,(target.needs.stress||0)-8);target.teacherBonds=target.teacherBonds||{};target.teacherBonds[state.student.name]=(target.teacherBonds[state.student.name]||0)+3;target.favoriteTeacher=state.student.name;target.supportRequest={day:state.day,teacher:state.student.name,reason:'Konsultasi selesai',status:'Selesai'};if(target.remedialPlan){target.remedialPlan.sessions=(target.remedialPlan.sessions||0)+1;if(target.remedialPlan.sessions>=3){target.remedialPlan.status='Selesai';target.remedialPlan=null;recordNpcLifeEvent(target,'Remedial selesai','Berhasil menyelesaikan tiga sesi bimbingan.');}}s.teacherStudents=(s.teacherStudents||0)+1;advanceTime(25);saveGame();return addNotice('Konsultasi '+target.name+' selesai. Pengetahuan dan kendali meningkat, stres berkurang.');
 }
 case'staffReward':{
  const n=state.npcs.find(x=>x.name===extra&&x.isTeacher);if(!n)return addNotice('Guru tidak ditemukan.');n.teacherMorale=Math.min(100,(n.teacherMorale||60)+12);n.staffRecognition=(n.staffRecognition||0)+1;recordNpcLifeEvent(n,'Menerima penghargaan akademi','Kepala sekolah mengapresiasi dedikasi mengajarnya.');saveGame();return addNotice(n.name+' menerima penghargaan. Moral meningkat.');
 }
 case'staffWarning':{
  const n=state.npcs.find(x=>x.name===extra&&x.isTeacher);if(!n)return addNotice('Guru tidak ditemukan.');n.teacherMorale=Math.max(0,(n.teacherMorale||60)-8);n.staffWarnings=(n.staffWarnings||0)+1;recordNpcLifeEvent(n,'Menerima teguran akademi','Kepala sekolah meminta peningkatan kedisiplinan dan kualitas mengajar.');saveGame();return addNotice(n.name+' menerima teguran resmi.');
 }
 case'mentorStudent':{
  if(!['Guru','Kepala Departemen','Kepala Sekolah'].includes(s.career))return addNotice('Kamu belum menjadi guru tetap.');
  const target=state.npcs.filter(n=>!n.graduated).sort((a,b)=>(a.knowledge||0)-(b.knowledge||0))[0];if(!target)return addNotice('Belum ada siswa yang membutuhkan bimbingan.');
  target.knowledge=Math.min(100,(target.knowledge||0)+2);target.control=Math.min(100,(target.control||0)+1);s.teacherStudents=(s.teacherStudents||0)+1;advanceTime(30);saveGame();return addNotice('Kamu membimbing '+target.name+'. Pengetahuan +2 dan kendali +1.');
 }
 case'collectTeacherSalary':{
  if(!['Guru','Kepala Departemen','Kepala Sekolah'].includes(s.career))return addNotice('Gaji tersedia setelah kamu menjadi guru tetap.');
  if(s.salaryCollectedDay===state.day)return addNotice('Gaji hari ini sudah diambil.');
  state.coins+=35;s.salaryCollectedDay=state.day;saveGame();return addNotice('Gaji harian diterima: 35 koin.');
 }
 case'headmaster':
  advanceTime(20);return addNotice('Kepala sekolah menyambutmu. Beliau berpesan agar rajin berlatih.');
 case'clinic':
  state.energy=Math.min(100,state.energy+15);state.mana=Math.min(100,state.mana+12);advanceTime(25);return addNotice('Tabib memeriksa kondisimu. Kamu merasa lebih baik.');
 case'potion':
  if(state.coins<25)return addNotice('Koinmu belum cukup untuk membeli ramuan.');
  state.coins-=25;state.energy=Math.min(100,state.energy+25);advanceTime(5);return addNotice('Ramuan pemulihan digunakan. Energi +25.');
 case'buyEnergy':case'buyMana':
  if(state.coins<25)return addNotice('Koinmu belum cukup.');
  state.coins-=25;if(type==='buyEnergy')state.inventory.push('Ramuan Energi');else state.inventory.push('Ramuan Mana');return addNotice('Berhasil membeli '+state.inventory[state.inventory.length-1]+'. Disimpan di tas.');
 case'bag':
  if(state.coins<80)return addNotice('Koin belum cukup untuk upgrade tas.');
  state.coins-=80;state.inventory.push('Kapasitas tas +5');return addNotice('Tas sihirmu berhasil ditingkatkan! (fitur kapasitas lanjutan segera hadir).');
 case'focus':
  s.accuracy+=2;s.control++;advanceTime(30);return addNotice('Fokus sihirmu diasah. Akurasi +2.');
 case'flight':
  if(state.energy<10)return addNotice('Energi terlalu rendah untuk latihan terbang.');
  s.control+=2;state.energy-=10;advanceTime(40);return addNotice('Latihan terbang selesai. Kendali meningkat +2.');
 }
}
function drawCampusCharacter(ctx,x,y,opt={}){
 const t=Date.now()/190,walk=opt.walk?Math.sin(t+(opt.phase||0)):Math.sin(t*.35+(opt.phase||0))*.12;
 const scale=opt.scale||1,skin=opt.skin||'#d9a47e',hair=opt.hair||'#49332e',color=opt.color||'#4d7180',robe=opt.robe||false,pose=opt.pose||'idle';
 ctx.save();ctx.translate(x,y);ctx.scale(scale,scale);
 ctx.fillStyle='rgba(5,12,16,.42)';ctx.beginPath();ctx.ellipse(0,3,8,3,0,0,Math.PI*2);ctx.fill();
 // legs and shoes
 ctx.strokeStyle='#30323a';ctx.lineWidth=3.2;ctx.lineCap='round';
 const legSwing=pose==='walk'||opt.walk?walk:0;
 ctx.beginPath();ctx.moveTo(-2, -4);ctx.lineTo(-3+legSwing*4,3);ctx.moveTo(2,-4);ctx.lineTo(3-legSwing*4,3);ctx.stroke();
 // robe / uniform body
 ctx.fillStyle=robe?'#293b4b':color;ctx.beginPath();ctx.moveTo(-4,-15);ctx.lineTo(4,-15);ctx.lineTo(7,-4);ctx.lineTo(-7,-4);ctx.closePath();ctx.fill();
 ctx.fillStyle=opt.trim||'#d5bd8c';ctx.fillRect(-1,-14,2,9);
 if(opt.armor){ctx.fillStyle='#b8c2bd';ctx.strokeStyle='#5b6260';ctx.lineWidth=.8;ctx.beginPath();ctx.moveTo(-4,-15);ctx.lineTo(0,-17);ctx.lineTo(4,-15);ctx.lineTo(5,-7);ctx.lineTo(-5,-7);ctx.closePath();ctx.fill();ctx.stroke();ctx.fillStyle='#e2c77d';ctx.beginPath();ctx.arc(0,-12,1.5,0,Math.PI*2);ctx.fill();}
 // arms: raised for spell practice, lifted for reading, otherwise swing
 ctx.strokeStyle=skin;ctx.lineWidth=2.5;
 const raised=pose==='practice'||pose==='cast',talking=pose==='talk'||pose==='social'||pose==='group';
 ctx.beginPath();ctx.moveTo(-4,-13);ctx.lineTo(raised?-8:talking?-9+Math.sin(t)*2:-6+walk*2,raised?-21:talking?-16:-7);ctx.moveTo(4,-13);ctx.lineTo(raised?8:talking?9-Math.sin(t)*2:6-walk*2,raised?-21:talking?-16:-7);ctx.stroke();
 if(opt.weapon){ctx.strokeStyle='#e6d09b';ctx.lineWidth=1.8;ctx.beginPath();ctx.moveTo(6-walk*2,-8);ctx.lineTo(10-walk*2,-22);ctx.stroke();ctx.strokeStyle='#493b2c';ctx.lineWidth=2.5;ctx.beginPath();ctx.moveTo(5-walk*2,-10);ctx.lineTo(8-walk*2,-9);ctx.stroke();}
 // magical practice spark
 if(raised){ctx.fillStyle=opt.magic||'#8edbff';ctx.shadowColor=ctx.fillStyle;ctx.shadowBlur=9;ctx.beginPath();ctx.arc(9,-23,2.5+Math.sin(t)*.7,0,Math.PI*2);ctx.fill();ctx.shadowBlur=0;}
 // head and hair
 ctx.fillStyle=skin;ctx.beginPath();ctx.arc(0,-19,4.5,0,Math.PI*2);ctx.fill();
 ctx.fillStyle=hair;ctx.beginPath();ctx.arc(0,-21,4.7,Math.PI,Math.PI*2);ctx.lineTo(4.5,-18);ctx.lineTo(2,-20);ctx.lineTo(-4.5,-18);ctx.closePath();ctx.fill();
 if(pose==='study'||pose==='read'){ctx.strokeStyle='#e7d6a8';ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(-6,-9);ctx.lineTo(0,-7);ctx.lineTo(6,-9);ctx.stroke();}
 if(pose==='talk'||pose==='social'||pose==='group'){ctx.fillStyle='#f5e5bd';ctx.beginPath();ctx.arc(0,-8,1.4,0,Math.PI*2);ctx.fill();}
 if(pose==='eat'){ctx.fillStyle='#d6b477';ctx.beginPath();ctx.arc(7,-10,2,0,Math.PI*2);ctx.fill();}
 ctx.restore();
}
function drawAcademy(){
 const canvas=document.querySelector('#academy');if(!canvas)return;
 const rect=canvas.getBoundingClientRect(),dpr=Math.min(devicePixelRatio||1,2),pw=Math.round(rect.width*dpr),ph=Math.round(rect.height*dpr);
 if(canvas.width!==pw)canvas.width=pw;if(canvas.height!==ph)canvas.height=ph;
 const ctx=canvas.getContext('2d');ctx.setTransform(dpr,0,0,dpr,0,0);ctx.imageSmoothingEnabled=false;
 const w=rect.width,h=rect.height,night=state.hour>18||state.hour<6;
 const poly=(pts,fill,stroke='#293a38',lw=1)=>{ctx.beginPath();ctx.moveTo(pts[0][0],pts[0][1]);pts.slice(1).forEach(p=>ctx.lineTo(p[0],p[1]));ctx.closePath();ctx.fillStyle=fill;ctx.fill();if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=lw;ctx.stroke();}};
 const rectFill=(x,y,ww,hh,c)=>{ctx.fillStyle=c;ctx.fillRect(Math.round(x),Math.round(y),Math.round(ww),Math.round(hh));};
 const text=(v,x,y,size=8,color='#f4e5c6',weight='600')=>{ctx.fillStyle=color;ctx.font=weight+' '+size+'px system-ui';ctx.textAlign='center';ctx.fillText(v,x,y);};
 const sky=ctx.createLinearGradient(0,0,0,h);sky.addColorStop(0,night?'#1b2b43':'#8aa7aa');sky.addColorStop(.6,night?'#40505d':'#d2c1a1');sky.addColorStop(1,'#627d68');ctx.fillStyle=sky;ctx.fillRect(0,0,w,h);
 // Distant mountains and rooftops
 poly([[0,h*.45],[w*.18,h*.25],[w*.34,h*.43],[w*.52,h*.2],[w*.73,h*.43],[w,h*.24],[w,h*.68],[0,h*.68]],night?'#334c53':'#718b79',null);
 for(let i=0;i<8;i++){const x=i*w/7;rectFill(x,h*.36+(i%3)*7,14,h*.18,night?'#354752':'#8c9b83');poly([[x-3,h*.36+(i%3)*7],[x+7,h*.30+(i%3)*7],[x+17,h*.36+(i%3)*7]],night?'#293c48':'#6e7568',null);}
 ctx.fillStyle=night?'#f1dfb6':'#ffe6a9';ctx.beginPath();ctx.arc(w*.83,h*.13,11,0,Math.PI*2);ctx.fill();
 if(night)for(let i=0;i<28;i++){rectFill((i*53)%w,(i*31)%(h*.29),1.5,1.5,'#fff0c2');}
 // Isometric campus grounds
 poly([[w*.5,h*.30],[w*.98,h*.55],[w*.5,h*.98],[w*.02,h*.55]],night?'#405c55':'#78936f','#3c5147',2);
 poly([[w*.5,h*.38],[w*.91,h*.57],[w*.5,h*.91],[w*.09,h*.57]],night?'#53675d':'#a0a07d','#68765e',1);
 // Walkways and courtyard plaza
 poly([[w*.47,h*.43],[w*.53,h*.43],[w*.56,h*.84],[w*.44,h*.84]],'#c6b38b','#887b61',1);
 poly([[w*.18,h*.58],[w*.82,h*.58],[w*.74,h*.64],[w*.26,h*.64]],'#c6b38b','#887b61',1);
 // Trees and flower beds
 for(let i=0;i<8;i++){const x=w*(.11+i*.11),y=h*(.58+(i%2)*.15);ctx.fillStyle='#594b39';ctx.fillRect(x-2,y,4,10);ctx.fillStyle=i%2?'#52795d':'#668b62';ctx.beginPath();ctx.arc(x,y-4,7,0,Math.PI*2);ctx.fill();ctx.fillStyle='#9eb77a';ctx.fillRect(x-2,y-7,2,2);}
 // Clickable miniature buildings: hand-drawn isometric blocks, with doors and lit windows.
 const buildings=[
  {kind:'lobby',label:'AULA UTAMA',x:.50,y:.43,c:'#b99a69',roof:'#765746'},
  {kind:'fire',label:'GEDUNG API',x:.22,y:.48,c:'#b87556',roof:'#8b4e43'},
  {kind:'water',label:'GEDUNG AIR',x:.78,y:.48,c:'#6e9eb0',roof:'#476c85'},
  {kind:'wind',label:'GEDUNG ANGIN',x:.16,y:.68,c:'#91ad91',roof:'#547c6b'},
  {kind:'earth',label:'GEDUNG TANAH',x:.38,y:.72,c:'#a88a65',roof:'#735c48'},
  {kind:'light',label:'GEDUNG CAHAYA',x:.62,y:.72,c:'#c8b77b',roof:'#8d8055'},
  {kind:'dark',label:'GEDUNG BAYANGAN',x:.84,y:.68,c:'#8c80a8',roof:'#554c72'},
  {kind:'dorm-boys',label:'ASRAMA PUTRA',x:.31,y:.88,c:'#8099ad',roof:'#526a82'},
  {kind:'dorm-girls',label:'ASRAMA PUTRI',x:.69,y:.88,c:'#b28da7',roof:'#805d79'}
 ];
 const zones=[];
 buildings.forEach((b,i)=>{
  const cx=w*b.x,cy=h*b.y,bw=Math.min(61,w*.145),bh=Math.max(27,h*.095),depth=bw*.35,roofH=bh*.42;
  // shadow
  poly([[cx-bw*.55,cy],[cx,cy-depth*.62],[cx+bw*.58,cy],[cx,cy+depth*.62]],'rgba(16,28,26,.32)',null);
  // left and right walls
  poly([[cx-bw/2,cy-roofH],[cx,cy-roofH-depth*.48],[cx,cy+bh-depth*.48],[cx-bw/2,cy+bh]],b.c);
  poly([[cx,cy-roofH-depth*.48],[cx+bw/2,cy-roofH],[cx+bw/2,cy+bh],[cx,cy+bh-depth*.48]],b.c==='#b87556'?'#925c47':b.c==='#6e9eb0'?'#557f91':b.c==='#91ad91'?'#688b70':b.c==='#a88a65'?'#806749':b.c==='#c8b77b'?'#9d8c5e':b.c==='#8c80a8'?'#655b82':b.c==='#8099ad'?'#5e778d':b.c==='#b28da7'?'#89677f':'#8b704f');
  // roof planes
  poly([[cx-bw*.58,cy-roofH],[cx,cy-roofH-depth*.78],[cx+bw*.58,cy-roofH],[cx,cy-roofH+depth*.15]],b.roof,'#3b3834',1.4);
  poly([[cx-bw*.58,cy-roofH],[cx,cy-roofH-depth*.78],[cx,cy-roofH-depth*.48],[cx-bw*.5,cy-roofH+2]],'#d2b17b',null);
  // windows + door
  const winY=cy+bh*.05;rectFill(cx-bw*.34,winY,5,7,night?'#f4d78b':'#9bc8c5');rectFill(cx+bw*.12,winY,5,7,night?'#f4d78b':'#9bc8c5');
  rectFill(cx-3,cy+bh*.52,7,bh*.48,'#4b4038');rectFill(cx-2,cy+bh*.55,2,bh*.4,'#c8a56d');
  // roof crest
  text('✦',cx,cy-roofH-depth*.43,8,'#f6df9e');
  // label plaque
  ctx.fillStyle='rgba(20,31,34,.86)';ctx.fillRect(cx-bw*.66,cy+bh+2,bw*1.32,11);text(b.label,cx,cy+bh+10,6.2,'#fff0d0','700');
  zones.push({x:cx-bw*.75,y:cy-roofH-depth*.9,w:bw*1.5,h:bh+depth+17,kind:b.kind});
 });
 // Living NPCs stroll around the paths; their routine state remains unchanged.
 state.npcs.forEach((n,i)=>{
  const px=w*(.22+((Number(n.visualX)||Number(n.x)||.5)*.55)),py=h*(.58+(i%3)*.055);
  drawCampusCharacter(ctx,px,py,{color:n.color,phase:i,walk:true,pose:n.pose,magic:({'Api':'#f29a62','Air':'#70c8e8','Angin':'#a7dfbb','Tanah':'#c5a16d','Cahaya':'#f6e6a0','Bayangan':'#b7a1dc'})[n.element]||'#8edbff',trim:'#e0c58d',scale:.68});
  if(i<4)text(n.name,px,py+9,6,'#fff0d4');
 });
 const px=w*(.5+(Math.max(-35,Math.min(35,(Number(state.player.x)||50)-50))/180)),py=h*.79;
 drawCampusCharacter(ctx,px,py,{skin:state.appearance.skin,hair:state.appearance.hairColor,color:'#4d7180',robe:!!state.equipment.robe,armor:!!state.equipment.armor,weapon:!!state.equipment.weapon,trim:'#e1c58a',scale:.95,phase:8});
 text(state.student.name,px,py+12,7,'#fff0d4','700');
 if(state.dungeonOutbreak?.active){for(let k=0;k<3;k++){const mx=w*(.36+k*.13)+Math.sin(state.day*2+k)*5,my=h*.63+Math.cos(state.hour+k)*3;ctx.fillStyle=['#8a9b86','#a58acb','#b08c68'][k];ctx.fillRect(mx-5,my-8,10,13);ctx.fillStyle='#f4d58d';ctx.fillRect(mx-3,my-5,2,2);ctx.fillRect(mx+2,my-5,2,2);}}
 // Persistent hit testing for building entry.
 canvas._academyZones=zones;
 if(!canvas._academyClickBound){canvas._academyClickBound=true;canvas.addEventListener('click',ev=>{const box=canvas.getBoundingClientRect(),x=ev.clientX-box.left,y=ev.clientY-box.top;const hit=(canvas._academyZones||[]).slice().reverse().find(z=>x>=z.x&&x<=z.x+z.w&&y>=z.y&&y<=z.y+z.h);if(!hit)return;const idx=rooms.findIndex(r=>r.kind===hit.kind);if(idx<0)return;state.facility=rooms[idx];state.subroom=null;state.selected='facility';render();});}
 ctx.textAlign='left';ctx.fillStyle='rgba(17,29,32,.82)';ctx.fillRect(8,h-22,w-16,15);text('KETUK GEDUNG UNTUK MASUK  ·  '+state.weather.toUpperCase(),w/2,h-11,7,'#f0d9a8','700');
}
function subroomsFor(r){
 if(['fire','water','wind','earth','light','dark'].includes(r.kind))return [
  {id:'class',name:'Ruang Kelas',icon:'▤',desc:'Kelas teori dan pelajaran elemen.',activities:[['Ikuti pelajaran elemen','lesson'],['Diskusi dengan teman','social']]},
  {id:'training',name:'Ruang Latihan',icon:'✧',desc:'Arena latihan untuk mengasah kendali dan kekuatan sihir. Ujian memadukan teori, kendali mana, dan praktik elemen.',activities:[['Latihan sihir elemen','train'],['Latihan kendali','control'],[state.student.grade>=3?'Ujian kelulusan akademi':'Ujian teori & praktik','gradeTest']]},
  {id:'library',name:'Perpustakaan Elemen',icon:'书',desc:'Rak buku mantra, catatan guru, dan pengetahuan elemen.',activities:[['Baca buku mantra','study'],['Riset sihir','research']]},
  {id:'toilet',name:'Toilet',icon:'♧',desc:'Fasilitas kebersihan di gedung elemen.',activities:[['Segarkan diri','relax']]}
 ];
 if(['dorm-boys','dorm-girls','dorm'].includes(r.kind))return [
  {id:'bedroom',name:'Kamar Tidur',icon:'☾',desc:'Kamar pribadi untuk tidur dan memulihkan tenaga.',activities:[['Tidur dan pulihkan diri','rest']]},
  {id:'bathroom',name:'Kamar Mandi',icon:'♧',desc:'Tempat membersihkan diri setelah kegiatan akademi.',activities:[['Mandi dan segarkan diri','relax']]},
  {id:'tv',name:'Ruang TV',icon:'▣',desc:'Ruang bersama untuk menonton dan mengobrol.',activities:[['Bersantai di ruang TV','relax'],['Mengobrol dengan penghuni','social']]},
  {id:'laundry',name:'Ruang Laundry',icon:'▦',desc:'Tempat mencuci dan merapikan seragam.',activities:[['Rapikan seragam','relax']]}
 ];
 return [];
}
function makeDungeonMap(floor){
 const layouts=[
  ['4,1','4,2','1,4','2,4','5,4','6,4','7,4'],
  ['3,1','5,1','2,2','5,3','6,4','7,4'],
  ['2,1','6,2','3,4','5,4','2,5','7,2']
 ];
 const layoutId=(Math.max(1,floor)-1)%layouts.length;return {x:1,y:3,chest:false,trapTriggered:false,monsterX:7,monsterY:3,layoutId,walls:layouts[layoutId]};
}
function ensureDungeonParty(){
 state.dungeonParty=state.dungeonParty||{members:[],runs:0,assists:0};
 state.dungeonParty.members=(state.dungeonParty.members||[]).filter(name=>state.npcs.some(n=>n.name===name&&!n.isTeacher));
 return state.dungeonParty;
}
function dungeonPartySet(){
 const party=ensureDungeonParty(),a=app.querySelector('[data-dungeon-party-a]')?.value||'',b=app.querySelector('[data-dungeon-party-b]')?.value||'';
 if(a&&b&&a===b)return addNotice('Pilih dua anggota party yang berbeda.');
 party.members=[a,b].filter(Boolean);saveGame();render();addNotice('Party dungeon diperbarui: '+(party.members.join(' dan ')||'solo')+'.');
}
function ensureDungeonGuild(){const g=state.dungeonGuild||(state.dungeonGuild={founded:false,name:'',level:1,reputation:0,members:[],points:0,week:Math.floor((state.day-1)/7),mission:null,history:[],rivals:[]});g.members=g.members||[];g.history=g.history||[];g.rivals=g.rivals||[];return g;}
function dungeonGuildCreate(){const g=ensureDungeonGuild();if(g.founded)return addNotice('Kamu sudah memiliki Guild Petualang.');if(state.coins<250)return addNotice('Mendirikan guild membutuhkan 250 koin.');const name=(app.querySelector('[data-dungeon-guild-name]')?.value||'Ordo Penjelajah Arkanum').trim().slice(0,28);if(!name)return addNotice('Masukkan nama guild.');state.coins-=250;g.founded=true;g.name=name;g.reputation=5;g.points=0;g.history.unshift({day:state.day,text:'Guild didirikan'});saveGame();render();addNotice('Guild Petualang '+name+' resmi berdiri!');}
function dungeonGuildRecruit(){const g=ensureDungeonGuild();if(!g.founded)return addNotice('Dirikan guild terlebih dahulu.');if(g.members.length>=4)return addNotice('Guild sudah memiliki 4 anggota NPC.');if(state.coins<90)return addNotice('Merekrut petualang membutuhkan 90 koin.');const n=state.npcs.filter(x=>!x.isTeacher&&!g.members.includes(x.name)).sort((a,b)=>((b.power||0)+(b.accuracy||0))-((a.power||0)+(a.accuracy||0)))[0];if(!n)return addNotice('Tidak ada anggota yang bisa direkrut.');state.coins-=90;g.members.push(n.name);n.dungeonGuild=g.name;g.reputation+=2;g.history.unshift({day:state.day,text:n.name+' bergabung'});saveGame();render();addNotice(n.name+' bergabung dengan guild petualang!');}
function dungeonGuildAccept(){const g=ensureDungeonGuild();if(!g.founded)return addNotice('Dirikan guild terlebih dahulu.');if(g.mission?.status==='active')return addNotice('Misi mingguan sedang berlangsung.');const floor=Math.max(5,Math.ceil((state.dungeonProgress.floor||1)/5)*5);g.mission={id:'guild-week-'+g.week,targetFloor:Math.min(20,floor),target:1,progress:0,status:'active',reward:180+floor*12,points:35+floor*2};g.history.unshift({day:state.day,text:'Misi mingguan: taklukkan Boss lantai '+g.mission.targetFloor});saveGame();render();addNotice('Misi Guild diterima: kalahkan satu Boss lantai '+g.mission.targetFloor+' atau lebih tinggi.');}
function dungeonGuildBossVictory(floor){const g=ensureDungeonGuild();if(!g.founded)return;g.points+=12+Math.floor(floor*1.5);g.reputation+=3;g.level=Math.min(10,1+Math.floor(g.reputation/30));if(g.mission?.status==='active'&&floor>=g.mission.targetFloor){g.mission.progress=1;g.mission.status='complete';g.points+=g.mission.points;g.history.unshift({day:state.day,text:'Misi Boss lantai '+floor+' selesai'});state.notices.unshift('Misi Guild selesai! Kembali ke panel Guild Petualang untuk mengambil hadiah.');}g.history=g.history.slice(0,12);}
function dungeonGuildClaim(){const g=ensureDungeonGuild(),m=g.mission;if(!m||m.status!=='complete')return addNotice('Misi guild belum selesai.');state.coins+=m.reward;state.gems+=1;grantMaterial('ancientEssence',1);m.status='claimed';g.reputation+=8;g.level=Math.min(10,1+Math.floor(g.reputation/30));g.history.unshift({day:state.day,text:'Hadiah misi diklaim'});saveGame();render();addNotice('Hadiah guild diterima: '+m.reward+' koin, 1 kristal, dan 1 Esensi Purba!');}
function dungeonGuildWeekly(){const g=ensureDungeonGuild(),week=Math.floor((state.day-1)/7);if(g.week===week)return;g.week=week;if(g.mission?.status==='active')g.history.unshift({day:state.day,text:'Misi mingguan berakhir tanpa klaim'});g.mission=null;g.rivals.forEach(r=>r.points+=8+Math.floor(Math.random()*13));g.points=Math.max(0,g.points);g.history=g.history.slice(0,12);}
function ensureTerritoryWar(){const g=ensureDungeonGuild();const w=state.territoryWar||(state.territoryWar={week:Math.floor((state.day-1)/7),zones:[{id:'gerbang',name:'Gerbang Dungeon',owner:'Penjaga Fajar',player:0,rivals:{}},{id:'hutan',name:'Hutan Rune',owner:'Ordo Kristal',player:0,rivals:{}},{id:'reruntuhan',name:'Reruntuhan Kuno',owner:'Serikat Taring Kelam',player:0,rivals:{}}],history:[]});w.zones=w.zones||[];w.history=w.history||[];return w;}
function territoryWarDaily(){const w=ensureTerritoryWar(),g=ensureDungeonGuild(),week=Math.floor((state.day-1)/7);if(w.week!==week){w.week=week;w.zones.forEach(z=>{const scores=[{name:g.name||'Guild Pemain',score:z.player||0},...Object.entries(z.rivals||{}).map(([name,score])=>({name,score}))].sort((a,b)=>b.score-a.score);if(scores[0]?.score>0){z.owner=scores[0].name;if(g.founded&&z.owner===g.name){state.coins+=45;g.reputation+=2;g.level=Math.min(10,1+Math.floor(g.reputation/30));state.notices.unshift('Guild menguasai '+z.name+'! Hadiah wilayah: 45 koin dan 2 reputasi.');}}z.player=0;z.rivals={};});w.history.unshift({day:state.day,text:'Perang wilayah pekan baru dimulai.'});w.history=w.history.slice(0,10);}w.zones.forEach(z=>{z.rivals=z.rivals||{};['Penjaga Fajar','Serikat Taring Kelam','Ordo Kristal'].forEach((name,i)=>{z.rivals[name]=(z.rivals[name]||0)+2+Math.floor(Math.random()*4)+(i===0?1:0);});});}
function territoryWarContribute(kind){const g=ensureDungeonGuild(),w=ensureTerritoryWar(),id=app.querySelector('[data-war-zone]')?.value||'gerbang',z=w.zones.find(x=>x.id===id);if(!g.founded)return addNotice('Dirikan guild terlebih dahulu untuk ikut perang wilayah.');if(!z)return;let power=0;if(kind==='fight'){if(state.energy<12||state.mana<8)return addNotice('Butuh 12 energi dan 8 mana.');state.energy-=12;state.mana-=8;power=24+Math.floor((state.student.power||1)*0.8+(state.student.control||1)*0.4);}else{if(state.energy<8||state.coins<18)return addNotice('Butuh 8 energi dan 18 koin.');state.energy-=8;state.coins-=18;power=20+Math.floor((state.smithing?.level||1)*2);}z.player=(z.player||0)+power;g.points+=Math.floor(power/5);g.reputation+=1;g.level=Math.min(10,1+Math.floor(g.reputation/30));saveGame();render();addNotice('Kontribusi '+power+' kekuatan untuk '+z.name+'!');}
function territoryWarPanel(){const g=ensureDungeonGuild(),w=ensureTerritoryWar(),week=Math.floor((state.day-1)/7),names=['Penjaga Fajar','Serikat Taring Kelam','Ordo Kristal'];let html="<section class='territory-war-panel'><div class='territory-head'><div><small>KONFLIK GUILD · PEKAN "+(week+1)+"</small><b>⚔ Perebutan Wilayah Dungeon</b><p>Guild memperebutkan tiga kawasan strategis. Pemilik wilayah memperoleh pemasukan dan reputasi.</p></div><strong>7 hari</strong></div><div class='territory-zones'>";html+=w.zones.map(z=>{const rivals=names.map(n=>({name:n,score:z.rivals?.[n]||0})),leader=[{name:g.name||'Guild Pemain',score:z.player||0},...rivals].sort((a,b)=>b.score-a.score)[0];return "<div class='territory-zone'><b>✥ "+z.name+"</b><small>Pemilik: "+z.owner+" · Pemimpin: "+leader.name+"</small><strong>"+leader.score+" pt</strong><p>Guild kamu: "+(z.player||0)+" · "+rivals.map(r=>r.name+': '+r.score).join(' · ')+"</p></div>";}).join('');html+="</div><label class='territory-select'>Pilih wilayah untuk diserang<select data-war-zone>";html+=w.zones.map(z=>"<option value='"+z.id+"'>"+z.name+"</option>").join('');html+="</select></label><div class='territory-actions'><button data-war-fight "+(!g.founded?'disabled':'')+">⚔ Serang bersama guild</button><button data-war-forge "+(!g.founded?'disabled':'')+">⚒ Perkuat suplai perang</button></div><small class='territory-note'>"+(g.founded?'Kontribusi kamu dan perkembangan guild NPC dihitung setiap hari. Hasil wilayah diperbarui setiap 7 hari.':'Dirikan guild untuk berpartisipasi dalam perang wilayah.')+"</small></section>";return html;}
function dungeonGuildPanel(){const g=ensureDungeonGuild();if(!g.founded)return '<section class="dungeon-guild-panel"><div class="guild-head"><div><small>ORGANISASI PETUALANG</small><b>Guild Penjelajah Dungeon</b><p>Dirikan guild, rekrut hingga empat anggota NPC, selesaikan misi Boss mingguan, dan bersaing dalam peringkat guild.</p></div><strong>250 koin</strong></div><input data-dungeon-guild-name maxlength="28" placeholder="Nama guild petualang"><button data-dungeon-guild-create>Dirikan Guild · 250 koin</button></section>';const m=g.mission,rank=[{name:g.name,points:g.points},...g.rivals].sort((a,b)=>b.points-a.points),position=rank.findIndex(x=>x.name===g.name)+1;return '<section class="dungeon-guild-panel"><div class="guild-head"><div><small>GUILD PETUALANG · LEVEL '+g.level+'</small><b>⚔ '+g.name+'</b><p>Reputasi '+g.reputation+' · Poin musim '+g.points+' · Peringkat #'+position+'</p></div><strong>'+g.members.length+'/4</strong></div><div class="guild-members">'+(g.members.map(n=>'<span>✦ '+n+'</span>').join('')||'<small>Belum ada anggota NPC.</small>')+'</div><button data-dungeon-guild-recruit '+(g.members.length>=4?'disabled':'')+'>Rekrut petualang NPC · 90 koin</button><div class="guild-mission"><small>OPERASI MINGGUAN</small><b>'+(m?(m.status==='active'?'Taklukkan Boss lantai '+m.targetFloor:m.status==='complete'?'Misi selesai — hadiah menunggu':'Misi telah diklaim'):'Belum ada misi aktif')+'</b><p>'+(m?(m.status==='active'?'Progres '+m.progress+'/'+m.target+' Boss · Hadiah '+m.reward+' koin + kristal + Esensi Purba':m.status==='complete'?'Hadiah: '+m.reward+' koin, 1 kristal, 1 Esensi Purba':'Ambil misi baru minggu depan.'):'Ambil misi Boss untuk mendapatkan hadiah dan poin guild.')+'</p>'+(m?.status==='complete'?'<button data-dungeon-guild-claim>Klaim Hadiah</button>':!m||m.status==='claimed'?'<button data-dungeon-guild-accept>Ambil Misi Mingguan</button>':'')+'</div><div class="guild-rank"><small>PERINGKAT GUILD</small>'+rank.map((x,i)=>'<div><b>#'+(i+1)+'</b><span>'+x.name+'</span><strong>'+x.points+' pt</strong></div>').join('')+'</div></section>';}

function dungeonRaidContribution(battle,source,damage){
 if(!battle)return; battle.contribution=battle.contribution||{player:0,allies:{}};
 if(source==='player')battle.contribution.player=(battle.contribution.player||0)+Math.max(0,damage||0);
 else battle.contribution.allies[source]=(battle.contribution.allies[source]||0)+Math.max(0,damage||0);
}
function dungeonRaidPayout(battle,reward){
 const c=battle.contribution||{player:1,allies:{}},allies=Object.entries(c.allies||{}),total=Math.max(1,(c.player||0)+allies.reduce((sum,x)=>sum+x[1],0));
 const playerShare=Math.max(.5,(c.player||0)/total),playerCoins=Math.round(reward*playerShare);
 const shares=allies.map(([name,damage])=>{const n=state.npcs.find(x=>x.name===name),ratio=damage/total,coins=Math.round(reward*ratio);if(n){n.marketWallet=(n.marketWallet||0)+coins;n.dungeonBond=(n.dungeonBond||0)+Math.max(1,Math.round(ratio*20));n.dungeonRaidWins=(n.dungeonRaidWins||0)+1;}return {name,ratio,coins};});
 state.coins+=playerCoins;
 const summary='Bagianmu '+playerCoins+' koin ('+Math.round(playerShare*100)+'%). '+shares.map(x=>x.name+' '+x.coins+' koin ('+Math.round(x.ratio*100)+'%)').join(' · ');
 return {playerCoins,summary,total};
}
function dungeonRaidExclusiveDrop(floor,boss){
 const pool=[
  {id:'raid_sigil_ember',name:'Segel Raid Bara Abadi',slot:'accessory',icon:'✹',rarity:'Legendary',bonus:{power:7,control:4,health:16},desc:'Segel eksklusif raid yang menyimpan bara penjaga.'},
  {id:'raid_aegis_tide',name:'Aegis Pasang Purba',slot:'armor',icon:'◈',rarity:'Legendary',bonus:{defense:9,mana:16,health:18},desc:'Perisai raid yang ditempa dari inti pasang purba.'},
  {id:'raid_crown_gale',name:'Mahkota Badai Langit',slot:'accessory',icon:'✧',rarity:'Legendary',bonus:{accuracy:7,control:6,mana:12},desc:'Mahkota eksklusif penakluk raid.'},
  {id:'raid_blade_void',name:'Pedang Void Penakluk',slot:'weapon',icon:'⚔',rarity:'Mythical',bonus:{power:12,accuracy:5,control:5},desc:'Senjata Mythical eksklusif dari raid penjaga lantai terdalam.'}
 ];
 const template=pool[(Math.floor(floor/5)-1)%pool.length];
 const found={...template,id:template.id+'_raid_'+floor+'_'+(state.dungeonProgress.loot.length+1),bonus:{...template.bonus},raidExclusive:true,raidFloor:floor};
 addGear(found);journalDiscoverArtifact(found,floor);return found;
}
function dungeonPartyAssist(battle,dungeon){
 const party=ensureDungeonParty();if(!battle||battle.hp<=0||!party.members.length)return;
 const allies=party.members.map(name=>state.npcs.find(n=>n.name===name)).filter(Boolean);let notes=[];
 allies.forEach(n=>{
  const damage=Math.max(2,Math.round((n.power||12)*.22+(n.accuracy||10)*.12+Math.random()*4));
  battle.hp=Math.max(0,battle.hp-damage);dungeonRaidContribution(battle,n.name,damage);notes.push(n.name+' menyerang '+battle.name+' ('+damage+').');
  if(n.element==='Cahaya'&&dungeon.hp<100){dungeon.hp=Math.min(100,dungeon.hp+3);notes.push(n.name+' memulihkan 3 HP.');}
  if(n.element==='Air')state.mana=Math.min(100,state.mana+1);
  if(n.element==='Tanah')battle.playerWard=(battle.playerWard||0)+2;
  if(n.element==='Angin'&&Math.random()<.25){battle.hp=Math.max(0,battle.hp-2);notes.push('Serangan angin susulan (2).');}
  n.dungeonBond=(n.dungeonBond||0)+1;
 });
 if(allies.length===2&&allies[0].element!==allies[1].element&&(battle.turn||0)%3===0&&battle.hp>0){const combo=Math.max(5,Math.round(((allies[0].power||10)+(allies[1].power||10))*.18));battle.hp=Math.max(0,battle.hp-combo);dungeonRaidContribution(battle,allies[0].name,Math.ceil(combo/2));dungeonRaidContribution(battle,allies[1].name,Math.floor(combo/2));notes.push('KOMBO PARTY '+allies[0].element+' + '+allies[1].element+' menghasilkan '+combo+' kerusakan!');}
 party.assists=(party.assists||0)+allies.length;
 dungeon.log=(dungeon.log||'')+' '+notes.join(' ');
}
function dungeonPartyPanel(){
 const party=ensureDungeonParty(),options=state.npcs.filter(n=>!n.isTeacher).map(n=>'<option value="'+n.name+'">'+n.name+' · '+n.element+' · Lv '+(n.level||1)+'</option>').join('');
 const chosen=(slot)=>'<select data-dungeon-party-'+slot+'><option value="">Kosong</option>'+options+'</select>';
 return '<section class="dungeon-party-panel"><div><small>EKSPEDISI BERSAMA</small><b>Party Dungeon · '+party.members.length+'/2 anggota</b><p>Rekrut dua siswa atau alumni NPC sebagai pendamping. Mereka menyerang otomatis dan beberapa elemen memberi dukungan tambahan.</p></div><div class="dungeon-party-selects">'+chosen('a')+chosen('b')+'<button data-dungeon-party-set>Atur Party</button></div><div class="dungeon-party-roster">'+(party.members.map(name=>{const n=state.npcs.find(x=>x.name===name);return n?'<span>✦ '+n.name+' · '+n.element+'</span>':'';}).join('')||'<small>Kamu sedang menjelajah sendirian.</small>')+'</div></section>';
}
function dungeonContributionMarkup(b){
 if(!b)return '';
 const c=b.contribution||{player:0,allies:{}},rows=[{name:'Kamu',damage:c.player||0},...Object.entries(c.allies||{}).map(([name,damage])=>({name,damage}))],total=Math.max(1,rows.reduce((sum,x)=>sum+x.damage,0));
 return '<div class="dungeon-raid-contribution"><b>⚔ Kontribusi Raid</b>'+rows.map(x=>'<div class="raid-share-row"><span>'+x.name+'</span><i><em style="width:'+Math.round(x.damage/total*100)+'%"></em></i><small>'+x.damage+' · '+Math.round(x.damage/total*100)+'%</small></div>').join('')+'</div>';
}
function dungeonView(){
 const d=state.dungeonProgress,b=d.battle,floor=d.floor||1;
 const names=['Golem Rune','Serigala Bayangan','Ksatria Tulang','Laba-laba Kristal','Wraith Kabut'];
 const name=b?b.name:(floor%5===0?'Penjaga Lantai '+floor:names[(floor-1)%names.length]);
 const boss=floor%5===0, map=d.map||(d.map=makeDungeonMap(floor)), zone=floor<=5?'novice':floor<=10?'intermediate':floor<=15?'elite':'boss-zone';
 if(!Array.isArray(map.walls))map.walls=makeDungeonMap(floor).walls;
  if(map.layoutId===undefined)map.layoutId=(floor-1)%3;
  const room=floor%5===0?{id:'boss',name:'Arena Penjaga',desc:'Ruang luas tempat penjaga lantai mempertahankan relik.'}:floor%5===3?{id:'elite',name:'Sarang Kapten',desc:'Monster kapten menjaga jalur dan membawa jarahan langka.'}:floor%5===2?{id:'trap',name:'Lorong Rune',desc:'Jalur sempit dipenuhi mekanisme dan perangkap kuno.'}:floor%5===4?{id:'treasure',name:'Gudang Harta',desc:'Peti kuno tersembunyi di antara dinding batu.'}:{id:'corridor',name:'Koridor Terlarang',desc:'Lorong eksplorasi dengan monster yang terus memburumu.'};
  const walls=new Set(map.walls);
 const cells=[];
 for(let y=0;y<7;y++){for(let x=0;x<9;x++){const key=x+','+y,wall=y===0||y===6||x===0||x===8||walls.has(key);let content='';let cls=wall?'wall':'floor';
 if(!wall&&x===1&&y===5){content='⇧';cls+=' exit exit-gate';}
 if(!wall&&x===3&&y===5&&!map.trapTriggered){content='⌁';cls+=' trap trap-chamber';}
 if(!wall&&x===6&&y===1){content=map.chest?'◇':'▣';cls+=' chest treasure-vault '+(map.chest?'opened':'');}
 if(!wall&&x===4&&y===3&&map.secretFound){content=map.secretClaimed?'✧':'◈';cls+=' secret-gate '+(map.secretClaimed?'opened':'');}
 if(!wall&&x===(map.monsterX??7)&&y===(map.monsterY??3)&&!b){content=boss?'♛':'☠';cls+=' monster monster-den '+(boss?'boss boss-room':floor%5===3?'elite-room':'');}
 if(!wall&&x===map.x&&y===map.y){content='♟';cls+=' hero '+(map.runMode?'run-mode':'walk-mode');}
 cells.push('<div class="dungeon-tile '+cls+'">'+content+'</div>');
 }}
 const loot=(d.loot||[]).slice(-4);
 return '<div class="dungeon-screen dungeon-zone-'+zone+'"><div class="dungeon-banner"><small>EKSPEDISI BAWAH TANAH</small><h2>Dungeon Akademi</h2><p>Lantai '+floor+' · '+(boss?'Ruang Boss':'Zona eksplorasi')+'</p><div class="dungeon-depth"><span>Lantai tertinggi ditaklukkan</span><b>'+(d.cleared||0)+' / 20</b></div><div class="dungeon-track"><i style="width:'+Math.min(100,(d.cleared||0)/20*100)+'%"></i></div></div>'+dungeonPartyPanel()+
 '<section class="dungeon-map-panel room-theme-'+room.id+'"><div class="dungeon-map-heading"><b>'+room.name.toUpperCase()+' · POLA '+(['A','B','C'][map.layoutId%3])+'</b><small>'+room.desc+' Monster berkeliaran dan akan mengejarmu.</small></div><div class="dungeon-map">'+cells.join('')+'</div><div class="dungeon-map-legend"><span>♟ Kamu</span><span>☠ Monster</span><span>▣ Peti harta</span><span>⇧ Pintu keluar</span><span>◈ Ruang rahasia</span></div></section>'+
 (map.secretFound?'<div class="secret-room-panel"><div><small>RUANG TERSEMBUNYI TERBUKA</small><b>Relung Arkanum</b><p>Di balik dinding rune terdapat peti kuno dengan peluang hadiah lebih tinggi.</p></div>'+(map.secretClaimed?'<span class="secret-claimed">Peti rahasia telah diklaim</span>':'<button data-secret-claim>✧ Buka peti rahasia</button>')+'</div>':'')+(b?'<div class="dungeon-monster pattern-'+(b.pattern||'brute')+' '+(b.comboFx?'combo-'+b.comboFx+' ':'')+(boss?'boss':b.miniBoss?'mini-boss':b.elite?'elite':'')+' '+(b.phaseTwo?'phase-two':'')+' '+(b.criticalFx?'critical-hit ':'')+' attack-'+(b.attackFx||'none')+' skill-'+(b.skillFx||'none')+' cast-'+(b.castElement||'none')+' cast-type-'+(b.hitFx||'none')+' fx-'+(b.fx||'idle')+' hit-'+(b.hitFx||'none')+'"><div class="monster-art monster-'+(b.style||'unknown')+'">'+(b.icon|| (boss?'♛':'☠'))+'</div><div class="element-spell-effect"><span>'+(b.castElement==='fire'?'🔥':b.castElement==='water'?'❄':b.castElement==='wind'?'🌀':b.castElement==='earth'?'◆':b.castElement==='light'?'☼':b.castElement==='dark'?'☾':'')+'</span></div><div class="dungeon-skill-burst"><span>'+(b.skillFx&&b.skillFx!=='none'?(b.skillFx.endsWith('ultimate')?'✹':'✧'):'')+'</span></div><div class="dungeon-spell-effect spell-'+(b.hitFx||'none')+'"><span>'+(b.hitFx==='weapon'?'⚔':b.hitFx==='element'?'✧':b.hitFx==='burst'?'✹':b.hitFx==='bind'?'⛓':b.hitFx==='heal'?'♡':b.hitFx==='shield'?'⬡':'✦')+'</span></div><div class="dungeon-enemy-effect enemy-'+(b.fx||'idle')+'"><span>'+(b.fx==='shadow'?'〰':b.fx==='crystal'?'❖':b.fx==='curse'?'☠':b.fx==='rune'?'⌁':b.fx==='shield'?'⬡':'✹')+'</span></div><div class="monster-info"><small>MUSUH '+(boss?'BOSS':b.miniBoss?'MINI-BOSS':b.elite?'ELITE':'LIAR')+'</small><h3>'+b.name+'</h3><p>'+(b.boss?(b.phaseThree?'FASE KETIGA · inti raid aktif':b.phaseTwo?'FASE KEDUA · kekuatan meningkat':'Boss · pola serangan khusus'):b.miniBoss?'Kapten lorong · hadiah langka terjamin':b.elite?'Monster elite · hadiah khusus terjamin':'Musuh · giliran '+(b.turn||0))+' · '+(b.move||'serangan')+'</p><div class="monster-telegraph">'+(b.telegraph||'Pilih taktikmu.')+'</div>'+dungeonContributionMarkup(b)+'<div class="monster-affinity"><span class="affinity-weak">◎ Lemah: '+getMonsterAffinity(b.pattern).weakNote+'</span><span class="affinity-resist">⬡ Tahan: '+getMonsterAffinity(b.pattern).resistNote+'</span></div><div class="dungeon-bar-label"><span>HP Monster</span><b>'+Math.max(0,b.hp)+' / '+b.maxHp+'</b></div><div class="dungeon-hp"><i style="width:'+Math.max(0,b.hp)/b.maxHp*100+'%"></i></div></div></div>':'<div class="dungeon-ready">'+(map.chest?'Peti lantai ini sudah dibuka · '+(map.chestReward?.tier||''):'Ada peti harta di sisi utara lorong.')+(map.trapTriggered?' Perangkap lantai ini sudah terpicu.':' Waspadai rune jebakan di lorong selatan.')+'</div>')+
 '<div class="dungeon-player '+(state.alchemyFx?'potion-flash potion-'+state.alchemyFx.kind:'')+(b?' enemy-hit-'+(b.fx||'idle')+(b.boss?' boss-target':''):'')+'">'+(b?'<div class="player-impact-effect impact-'+(b.fx||'idle')+'"><span>'+(b.fx==='shadow'?'〰':b.fx==='crystal'?'❖':b.fx==='curse'?'☠':b.fx==='rune'?'⌁':b.fx==='shield'?'⬡':'✹')+'</span></div>':'')+(state.alchemyFx?'<div class="potion-burst"><span>✧</span><b>'+state.alchemyFx.label+'</b></div>':'')+alchemyStatusMarkup()+'<div class="dungeon-hero-stage"><div class="dungeon-hero hero-action-'+(d.playerFx||"idle")+'"><div class="avatar avatar-player equipped-avatar dungeon-hero-avatar" style="--skin:'+state.appearance.skin+';--hair:'+state.appearance.hairColor+'">'+avatarBodyMarkup()+'<i></i><b>'+(state.appearance.gender==="Perempuan"?"♀":"♂")+'</b>'+equippedVisualMarkup()+'<span class="hero-held-weapon">⚔</span><span class="hero-spell-aura">✧</span></div></div></div><div class="dungeon-bar-label"><span>HP Pemain</span><b>'+d.hp+' / 100</b></div><div class="dungeon-hp player-hp"><i style="width:'+d.hp+'%"></i></div><div class="dungeon-vitals"><span>✦ Energi '+state.energy+'</span><span>◇ Mana '+state.mana+'</span></div></div>'+
 '<div class="dungeon-log"><small>CATATAN EKSPEDISI</small><p>'+d.log+'</p></div>'+
 (b?'<div class="dungeon-actions"><button data-dungeon-action="attack">⚔ Serang</button><button data-dungeon-action="spell">✧ Mantra elemen · 10 mana</button>'+(skillRank(state.student.element,'active')?'<button data-dungeon-skill="active">✧ '+masterySkills[state.student.element][1][1]+'</button>':'')+(skillRank(state.student.element,'ultimate')?'<button data-dungeon-skill="ultimate">✹ '+masterySkills[state.student.element][2][1]+'</button>':'')+'<button data-dungeon-action="burst">✦ Ledakan elemen · 18 mana</button><button data-dungeon-action="bind">⛓ Segel pengikat · 14 mana</button><div class="element-combo-panel"><b>✦ Kombinasi dua elemen</b><small>Elemen utama: '+(state.student.element||'Api')+' · Pilih elemen pendamping</small><div class="element-combo-buttons">'+elementOrder.filter(e=>e!==state.student.element).map(e=>'<button data-dungeon-combo="'+e+'">'+e+'</button>').join('')+'</div><small>Serangan gabungan · 26 mana</small></div><button data-dungeon-action="heal">♡ Pulihkan HP · 16 mana</button><button data-dungeon-action="guard">⬡ Bertahan</button><button data-dungeon-action="potion">⚗ Ramuan Vitalitas ×'+(state.potions.health||0)+(state.potions.health>0?'':' · 20 koin')+'</button><button class="dungeon-retreat" data-dungeon-action="flee">Mundur dari pertarungan</button></div>':'<div class="dungeon-explore-controls"><small>GERAKKAN PENJELAJAH</small><div class="move-pad"><span></span><button data-dungeon-move="up">↑</button><span></span><button data-dungeon-move="left">←</button><button data-dungeon-move="down">↓</button><button data-dungeon-move="right">→</button></div><button class="dungeon-speed" data-dungeon-speed> ${map.runMode?"🏃 Lari cepat · AKTIF":"🚶 Jalan · AKTIF"}</button><button class="dungeon-retreat" data-activity="dungeonReturn">Kembali ke pintu masuk</button></div>')+
 '<div class="dungeon-loot"><small>HASIL EKSPEDISI TERAKHIR</small><div>'+(loot.length?loot.map(x=>'<span>◇ '+x+'</span>').join(''):'<span>Belum ada barang ditemukan.</span>')+'</div></div></div><button class="back-button" data-back>← Kembali ke kampus</button>';
}function interiorBuildingMarkup(r,options,visitors,active){
 if(!options.length)return '';
 const decor={class:['▤','BOARD','desk'],training:['✧','CRYSTAL','practice-crystal'],library:['书','BOOKS','shelf'],toilet:['♧','WASH','washbasin'],bedroom:['☾','BED','bed'],bathroom:['♧','BATH','washbasin'],tv:['▣','LOUNGE','sofa'],laundry:['▦','LAUNDRY','desk']};
 return '<div class="cutaway-wrap"><div class="cutaway-heading"><small>POTONGAN INTERIOR GEDUNG</small><b>'+r.title+'</b><span>Pilih ruangan langsung pada bangunan</span></div><div class="cutaway-roof"><span>✦ AKADEMI ✦</span></div><div class="cutaway-building">'+options.map(function(x){const d=decor[x.id]||['✦','ROOM','desk'];const people=visitors.filter(function(n){return x.id==='bedroom'?n.pose==='sleep':x.id==='tv'?n.pose==='relax':x.id==='library'?['read','study'].includes(n.pose):x.id==='training'?['practice','cast'].includes(n.pose):true}).slice(0,2);return '<button class="cutaway-room '+(x.id===state.subroom?'active':'')+'" data-subroom="'+x.id+'"><span class="cutaway-room-label">'+x.name+'</span><span class="cutaway-room-window"></span><span class="cutaway-prop prop-'+d[2]+'">'+d[0]+'</span><span class="cutaway-room-floor"></span><span class="cutaway-room-people">'+(people.length?people.map(function(n){return '<i style="--person:'+n.color+'" title="'+n.name+'"></i>'}).join(''):'<i class="empty-person"></i>')+'</span><small>'+d[1]+'</small></button>'}).join('')+'</div><div class="cutaway-foundation">◈ LORONG UTAMA ◈</div></div>';
}
function facilityView(){
 if((state.facility||{}).kind==='dungeon')return dungeonView();
 const r=state.facility||rooms[0];
 const roomKey=roomActivityKey();
 const options=subroomsFor(r);
 if(!options.some(x=>x.id===state.subroom))state.subroom=options.length?options[0].id:null;
 const active=options.find(x=>x.id===state.subroom);
 const visitors=state.npcs.filter(n=>n.activityPlace===roomKey&&(!n.isTeacher||!['fire','water','wind','earth','light','dark'].includes(state.facility?.kind)||(teacherElementKey(n.teacherSubject)||teacherElementKey(n.element))===state.facility.kind)&&(state.subroom==='bedroom'?n.pose==='sleep':state.subroom==='tv'?n.pose==='relax':true));
 const activities=active?active.activities:r.activities;
 const roomName=active?active.name:r.title;
 const roomDesc=active?active.desc:r.desc;
 const kind=active?(active.id==='training'?'training':active.id==='class'?'classroom':active.id==='library'?'library':active.id==='bedroom'?'bedroom':active.id==='bathroom'?'bathroom':active.id==='tv'?'tv-room':'toilet'):r.kind;
 return `<div class="facility-hero" style="--accent:${r.color}"><div class="facility-symbol">${active?active.icon:r.icon}</div><div><small>${active?'AREA DALAM GEDUNG':'FASILITAS AKADEMI'}</small><h2>${roomName}</h2><p>${roomDesc}</p></div></div>
 ${r.kind==='lobby'?academyManagementMarkup():''}
 ${r.kind==='forge'?smithingPanel('forge'):''}
 ${r.kind==='gearshop'?smithingPanel('shop'):''}
 ${r.kind==='playershop'?shopPanel():''}
 ${interiorBuildingMarkup(r,options,visitors,active)}<div class="room-scene room-${r.kind} subroom-${kind}" style="--room-accent:${r.color}"><div class="scene-ceiling">✦ ${roomName.toUpperCase()} ✦</div><div class="scene-window"><span></span><span></span></div><div class="scene-furniture furniture-${kind}">${kind==='bedroom'?'<div class="furniture bed"><span></span></div><div class="furniture nightstand"></div>':kind==='tv-room'?'<div class="furniture sofa"></div><div class="furniture tv-console"><span>▣</span></div>':kind==='canteen'?'<div class="furniture dining-table"><span></span><i></i></div><div class="furniture serving-counter"></div>':kind==='training'?'<div class="furniture practice-crystal"><span>✧</span></div><div class="furniture training-mark"></div>':kind==='classroom'?'<div class="furniture lesson-desk"></div><div class="furniture board"><span>✦ ᚨ ᛟ</span></div>':kind==='library'?'<div class="furniture reading-desk"></div><div class="furniture shelf"></div><div class="furniture reading-chair"></div>':kind==='bathroom'||kind==='toilet'?'<div class="furniture washbasin"></div><div class="furniture mirror"></div>':kind==='clinic'?'<div class="furniture clinic-bed"></div><div class="furniture medicine-shelf"></div>':'<div class="furniture desk"></div><div class="furniture shelf"></div><div class="furniture rug"></div>'}</div><div class="scene-floor"></div><div class="scene-visitors">${visitors.map(n=>`<button class="scene-person pose-${n.pose||"idle"}" data-talk="${n.name}" data-room-npc="${n.name}" data-activity="${n.activityPlace||"free"}" data-pose="${n.pose||"idle"}" data-using="${n.pose==='sleep'?'bed':n.pose==='relax'?'sofa':n.pose==='eat'?'dining-table':n.pose==='study'?'desk':n.pose==='read'?'reading-desk':n.pose==='practice'?'crystal':n.pose==='recover'?'clinic-bed':'none'}" style="--person:${n.color};left:${n.roomX||24}%;top:${n.roomY||66}%"><i></i><b>${n.name}</b><small>${n.interactionCue==='chat'?'Berbincang denganmu':n.interactionCue==='group'?'Mengobrol dengan '+(n.interactionPartner||'teman'):n.activityLabel||n.mood}</small></button>`).join('')||'<span class="empty-room">Ruangan sedang lengang</span>'}</div><div class="player-walker" style="left:${state.player.x}%;top:${state.player.y}%"><i></i><b>${state.student.name}</b></div><button class="room-object object-desk" data-object="meja" aria-label="Periksa meja"></button><button class="room-object object-shelf" data-object="rak buku" aria-label="Periksa rak buku"></button></div><div class="movement-panel"><small>GERAKKAN KARAKTER</small><div class="move-pad"><span></span><button data-move="up">↑</button><span></span><button data-move="left">←</button><button data-move="down">↓</button><button data-move="right">→</button></div><button class="interact-button" data-interact>✧ Interaksi dengan benda terdekat</button></div><div class="activity-panel"><div class="panel-title"><small>AKTIVITAS TERSEDIA</small><b>${active?'Kegiatan di '+active.name:'Pilih kegiatan'}</b></div>${activities.map(a=>`<button class="activity" data-activity="${a[1]}"><span>✧</span><b>${a[0]}</b><i>›</i></button>`).join('')}</div>${r.kind==='shop'?'<div class="potion-shop-panel"><div class="panel-title"><small>ETALASE APOTEK</small><b>Ramuan siap pakai</b></div><p>Ramuan racikan akademi untuk persiapan kelas, duel, dan ekspedisi dungeon.</p>'+potionRecipes.map(p=>'<div class="shop-potion"><span>'+p.icon+'</span><div><b>'+p.name+'</b><small>'+p.desc+'</small><small class="recipe-cost">Harga '+({health:32,mana:30,power:55,focus:55,ward:75,resonance:95,phoenix:220}[p.id])+' koin · Stok tas '+(state.potions[p.id]||0)+'</small></div><button data-buy-potion="'+p.id+'">Beli</button></div>').join('')+'</div>':''}
 <button class="back-button" data-back>← Kembali ke kampus</button>`;
}
function render(){
 app.innerHTML=`
 <div class="game-shell">
  <header class="topbar"><div class="brand"><div class="crest">✧</div><div><strong>ARCANUM</strong><small>MAGIC ACADEMY LIFE</small></div></div><div class="daybox"><b>Hari ${state.day}</b><span>◷ ${timeLabel()}</span></div></header>
  <section class="status-row"><div class="stat"><span>✦ Koin</span><b>${state.coins}</b></div><div class="stat"><span>◇ Kristal</span><b>${state.gems}</b></div><div class="meter"><div class="meter-label"><span>Energi</span><b>${state.energy}/100</b></div><i><em style="width:${state.energy}%"></em></i></div><div class="meter mana"><div class="meter-label"><span>Mana</span><b>${state.mana}/100</b></div><i><em style="width:${state.mana}%"></em></i></div></section>
  <main>
   <div class="section-head"><div><small>KEHIDUPAN SEKOLAH</small><h1>${state.selected==='campus'?'Kampus Akademi':state.selected==='student'?'Profil Siswa':state.selected==='codex'?codexView():state.selected==='facilities'?'Fasilitas Akademi':state.facility?.title||'Akademi'}</h1></div><span class="weather">☀ ${state.weather}</span></div>
   ${state.selected==='campus'?`
    <div class="campus-frame"><canvas id="academy" aria-label="Ilustrasi kampus akademi sihir"></canvas><div class="canvas-tag"><span class="live-dot"></span> SIMULASI BERJALAN</div></div>
    ${outbreakMarkup()}
    <details class="campus-management">
     <summary><span class="management-mark">✧</span><span><b>Manajemen Akademi</b><small>Guild · Pertahanan · Keuangan · Kalender · Kota</small></span><strong>＋</strong></summary>
     <div class="management-content">
      ${academyDefensePanel()}
      ${dungeonGuildPanel()}
      ${territoryWarPanel()}
      ${academyExpansionPanel()}
      ${academyFinancePanel()}
      ${academyAdmissionsPanel()}
      ${academyLifePanel()}
      ${academyFamilyPanel()}
      ${academyCalendarPanel()}
      ${townDistrictPanel()}
     </div>
    </details>
    <details class="campus-management secondary-management">
     <summary><span class="management-mark">▤</span><span><b>Agenda & Peringkat</b><small>Rutinitas · Festival · Kejuaraan</small></span><strong>＋</strong></summary>
     <div class="management-content">
    <div class="schedule-card"><div class="schedule-heading"><small>JADWAL HARI INI</small><b>Rutinitas akademi</b></div><div class="schedule-line"><span>06.00</span><i></i><b>Bangun & sarapan</b></div><div class="schedule-line"><span>08.00</span><i></i><b>Pelajaran elemen</b></div><div class="schedule-line"><span>12.00</span><i></i><b>Makan siang</b></div><div class="schedule-line"><span>14.00</span><i></i><b>Latihan & perpustakaan</b></div><div class="schedule-line"><span>18.00</span><i></i><b>Waktu sosial di asrama</b></div><div class="schedule-line"><span>22.00</span><i></i><b>Istirahat malam</b></div></div>\n    <div class="academy-events"><div class="event-heading"><small>AGENDA KHUSUS</small><b>Acara kehidupan akademi</b><span>Ikuti kegiatan bersama siswa lain</span></div><div class="event-buttons"><button data-event="festival"><i>✿</i><b>Festival Musim</b><small>Persahabatan & suasana meriah</small></button><button data-event="dance"><i>♫</i><b>Pesta Dansa</b><small>Habiskan waktu dengan teman atau pasangan</small></button><button data-event="tournament"><i>⚔</i><b>Turnamen Sihir</b><small>Uji kekuatan dan raih hadiah</small></button></div><small class="event-foot">${state.eventHistory?.[state.day]?'Kamu sudah mengikuti satu acara hari ini.':'Acara dapat diikuti sekali setiap hari.'}</small></div>
    <section class="championship-card"><div class="event-heading"><small>PERINGKAT INDIVIDU</small><b>Jalur menuju dungeon</b><span>Jumlah kemenangan duel menentukan posisi siswa.</span></div><div class="house-rankings">${individualRankings().map((r,i)=>'<div class="house-rank"><b>#'+(i+1)+'</b><span>'+r.name+' · '+r.element+'</span><strong>'+r.wins+' menang</strong></div>').join('')}</div><small class="event-foot">Peringkatmu: #${individualRankings().findIndex(x=>x.player)+1} · Tingkat ${state.student.grade} · ${playerDungeonEligible()?'Memenuhi syarat dungeon':'Belum memenuhi syarat dungeon'}</small></section>
    <section class="championship-card"><div class="event-heading"><small>KEJUARAAN ANTAR ELEMEN</small><b>Papan peringkat akademi</b><span>Poin diperoleh dari duel dan pertandingan resmi.</span></div><div class="house-rankings">${championshipRankings().map((r,i)=>`<div class="house-rank"><b>#${i+1}</b><span>${r.house}</span><strong>${r.points} poin</strong></div>`).join('')}</div><div class="championship-history">${(state.championship.history||[]).slice(0,3).map(e=>`<small>Hari ${e.day} · ${e.house} +${e.points} · ${e.reason}</small>`).join('')||'<small>Belum ada pertandingan tercatat.</small>'}</div></section>
    <div class="quick-actions"><button data-action="train"><span>✧</span><b>Latihan</b><small>+ Kekuatan</small></button><button data-action="study"><span>▤</span><b>Belajar</b><small>+ Pengetahuan</small></button><button data-action="rest"><span>☾</span><b>Istirahat</b><small>+ Energi</small></button><button data-action="duel"><span>⚔</span><b>Duel</b><small>+ Koin</small></button></div>
    <div class="quest-card"><div><small>MISI HARIAN</small><b>${state.quest.title}</b><span>${state.quest.done}/${state.quest.total} aktivitas · Hadiah ${state.quest.reward} koin</span></div><div class="quest-progress"><i style="width:${state.quest.done/state.quest.total*100}%"></i></div></div>
     </div>
    </details>
    <div class="section-head compact"><div><small>AREA AKADEMI</small><h2>Jelajahi Kampus</h2></div><span class="muted">${rooms.length} lokasi</span></div>
    <div class="room-list">${rooms.map((r,i)=>`<button class="room" data-room="${i}"><span class="room-icon" style="--room:${r.color}">${r.icon}</span><span class="room-copy"><b>${r.title}</b><small>${r.sub}</small></span><span class="chevron">›</span></button>`).join('')}</div>
    <div class="section-head compact npc-head"><div><small>KEHIDUPAN SOSIAL</small><h2>Siswa di kampus</h2></div><span class="muted">NPC aktif</span></div>
    <div class="social-feed">${(state.socialEvents||[]).slice(0,3).map(e=>'<div class="social-feed-item"><small>HARI '+e.day+' · '+e.time+'</small><span>'+e.text+'</span></div>').join('')||'<small class="event-foot">Belum ada kabar sosial. Siswa mulai membangun hubungan seiring waktu.</small>'}</div><div class="npc-strip">${state.npcs.map(n=>`<div class="npc-card"><i style="--npc:${n.color}"></i><b>${n.name}</b><small>${n.gender||'Siswa'} · ${n.element} · ${n.personality||'Siswa'}</small><small class="npc-academic">${n.graduated?'🎓 Alumni':'Kelas '+n.grade} · Lv ${Math.floor(n.level||1)} · Kekuatan ${Math.floor(n.power||0)} · Pengetahuan ${Math.floor(n.knowledge||0)}</small>${n.graduated?'<small class="npc-career">✦ '+(n.career||'Alumni Akademi')+(n.isTeacher?' · Bidang '+(n.teacherSubject||n.element)+' · '+(n.teacherClasses||0)+' kelas':'')+'</small>':''}${n.isTeacher?'<small class="npc-teacher">▣ Mengajar · '+(n.teacherStudents||0)+' bimbingan siswa</small>':''}<small>${n.socialNote||n.mood}</small><small class="npc-growth">✦ Berkembang: ${npcGrowthSummary(n)}</small><small class="npc-ambition">✦ Cita-cita: ${npcAmbitionLabel(n)} · ${npcAmbitionStage(n)} (${n.ambitionProgress||0}/20)</small><small class="npc-life-story">▤ Kisah: ${(n.lifeStory||[])[0]?.title||'Menunggu pengalaman pertama'}${(n.lifeStory||[])[0]?.detail?' — '+(n.lifeStory||[])[0].detail:''}</small><small>${bondSummary(n)}</small><small class="npc-memory">✧ ${npcMemorySummary(n)}</small><small class="romance-link">${romanceSummary(n)}</small><small class="friendship">Kedekatan ${n.friend}/100</small><div class="npc-needs"><span>Lapar <i><em style="width:${Math.round(n.needs?.hunger??70)}%"></em></i></span><span>Energi <i><em style="width:${Math.round(n.needs?.energy??70)}%"></em></i></span><span>Senang <i><em style="width:${Math.round(n.needs?.fun??60)}%"></em></i></span></div><small class="romance-link">${playerRomanceLabel(n)}</small>${n.gender&&n.gender!==state.appearance.gender?`<button class="talk-button date-button" data-date="${n.name}" ${Number(n.friend||0)<65?'disabled':''}>♡ Ajak kencan · 25 koin</button><button class="talk-button confess-button" data-confess="${n.name}" ${Number(n.friend||0)<85||state.playerPartner?'disabled':''}>♥ Ungkapkan perasaan</button>`:''}<button class="talk-button" data-talk="${n.name}">☏ Ajak bicara</button><div class="npc-gifts"><button data-gift="${n.name}" data-gift-kind="flower">Bunga · 20</button><button data-gift="${n.name}" data-gift-kind="book">Buku · 35</button><button data-gift="${n.name}" data-gift-kind="crystal">Kristal · 60</button></div><div class="npc-invites"><button data-invite="${n.name}" data-invite-kind="study">Belajar</button><button data-invite="${n.name}" data-invite-kind="train">Latihan</button><button data-invite="${n.name}" data-invite-kind="meal">Makan</button><button data-invite="${n.name}" data-invite-kind="hangout">Santai</button></div></div>`).join('')}</div>
   `:state.selected==='student'?`
    <div class="profile-card"><div class="avatar avatar-player equipped-avatar" style="--skin:${state.appearance.skin};--hair:${state.appearance.hairColor}">${avatarBodyMarkup()}<i></i><b>${state.appearance.gender==='Perempuan'?'♀':'♂'}</b>${equippedVisualMarkup()}</div><div><small>SISWA TAHUN PERTAMA</small><h2>${state.student.name}</h2><p>Elemen ${state.student.element} · Kelas ${state.student.grade}</p><small class="equipped-caption">✦ ${equippedVisualLabel()}</small></div></div>
    <div class="customize-card"><div class="customize-head"><div><small>IDENTITAS SISWA</small><h3>Penampilan karakter</h3></div><div class="avatar-preview equipped-avatar" id="avatar-preview" style="--skin:${state.appearance.skin};--hair:${state.appearance.hairColor}">${avatarBodyMarkup()}<i></i><b>${state.appearance.gender==='Perempuan'?'♀':'♂'}</b>${equippedVisualMarkup()}</div></div><label>Nama karakter<input data-appearance="name" maxlength="18" value="${state.student.name}"></label><div class="customize-grid"><label>Gender<select data-appearance="gender"><option>Perempuan</option><option>Laki-laki</option></select></label><label>Elemen awal<select data-appearance="element"><option>Api</option><option>Air</option><option>Angin</option><option>Tanah</option><option>Cahaya</option><option>Bayangan</option></select></label><label>Seragam<select data-appearance="uniform"><option>Jubah klasik</option><option>Seragam akademi</option><option>Jubah bangsawan</option><option>Seragam olahraga</option></select></label><label>Bentuk wajah<select data-appearance="face"><option>Oval</option><option>Bulat</option><option>Tegas</option></select></label><label>Gaya rambut<select data-appearance="hair"><option>Rambut pendek</option><option>Rambut panjang</option><option>Bergelombang</option><option>Keriting</option></select></label><label>Warna rambut<select data-appearance="hairColor"><option value="#49332e">Cokelat</option><option value="#17191e">Hitam</option><option value="#d8b76d">Pirang</option><option value="#b8c2c8">Perak</option><option value="#6489bb">Biru</option><option value="#a94e4e">Merah</option><option value="#9274b9">Ungu</option></select></label><label>Warna kulit<select data-appearance="skin"><option value="#f0c9a5">Terang</option><option value="#d9a47e">Sawo matang</option><option value="#a96f50">Cokelat</option><option value="#704832">Gelap</option></select></label></div><p class="customize-note">Penampilan hanya kosmetik dan tidak mengubah statistik atau kekuatan sihir.</p></div>
    ${masteryTreeMarkup()}
    <div class="craft-panel"><div class="panel-title"><small>BENGKEL PANDai BESI</small><b>Material & crafting</b></div><div class="material-grid">${Object.entries(materialNames).map(([key,label])=>'<div class="material-chip"><span>'+(key==='runeDust'?'✧':key==='monsterCore'?'◈':key==='crystalShard'?'❖':'✥')+'</span><small>'+label+'</small><b>'+(state.materials[key]||0)+'</b></div>').join('')}</div><div class="craft-subtitle">Resep pembuatan</div>${craftRecipes.map(recipe=>'<div class="craft-recipe"><div class="craft-icon">'+recipe.icon+'</div><div class="craft-copy"><b>'+recipe.name+'</b><small>'+recipe.desc+'</small><small class="recipe-cost">'+Object.entries(recipe.cost).map(([k,v])=>materialNames[k]+' ×'+v).join(' · ')+'</small><small class="recipe-bonus">'+Object.entries(recipe.bonus).map(([k,v])=>k+' +'+v).join(' · ')+'</small></div><button data-craft="'+recipe.id+'">Buat</button></div>').join('')}<div class="craft-subtitle">Tempa & tingkatkan perlengkapan</div>${state.gearBag.filter(item=>Object.values(state.equipment).includes(item.id)).map(item=>'<div class="craft-recipe"><div class="craft-icon">⬆</div><div class="craft-copy"><b>'+item.name+' · Lv.'+(item.level||1)+'</b><small>Bonus dapat diperkuat melalui penempaan.</small><small class="recipe-cost">Debu Rune ×'+(2+(item.level||1))+' · Inti Monster ×1</small></div><button data-upgrade="'+item.id+'">Upgrade</button></div>').join('')||'<p class="muted">Pasang perlengkapan dari tas untuk membuka opsi upgrade.</p>'}</div>
    <div class="alchemy-panel"><div class="panel-title"><small>LABORATORIUM ALKIMIA</small><b>Ramuan & eliksir</b></div>${state.alchemyFx?'<div class="alchemy-consume potion-'+state.alchemyFx.kind+'"><span>✧</span><b>'+state.alchemyFx.label+'</b></div>':''}${alchemyStatusMarkup()}<div class="potion-stock">${potionRecipes.map(p=>'<div class="potion-stock-item"><span>'+p.icon+'</span><b>'+(state.potions[p.id]||0)+'</b><small>'+p.name+'</small></div>').join('')}</div><div class="craft-subtitle">Racik ramuan</div>${potionRecipes.map(p=>'<div class="craft-recipe"><div class="craft-icon">'+p.icon+'</div><div class="craft-copy"><b>'+p.name+'</b><small>'+p.desc+'</small><small class="recipe-cost">'+Object.entries(p.cost).map(([k,v])=>materialNames[k]+' ×'+v).join(' · ')+'</small></div><button data-potion-craft="'+p.id+'">Racik</button></div>').join('')}${secretAlchemyMarkup()}<div class="craft-subtitle">Gunakan ramuan</div><div class="potion-use-grid">${potionRecipes.map(p=>'<button data-potion-use="'+p.id+'" '+(!(state.potions[p.id]>0)?'disabled':'')+'>'+p.icon+' '+p.name+' ×'+(state.potions[p.id]||0)+'<small>'+potionTierLabel(p.id)+'</small></button>').join('')}</div><small class="alchemy-note">Ramuan pemulihan HP digunakan di dungeon. Eliksir mana dapat digunakan kapan saja. Ramuan atribut aktif untuk 3 giliran dungeon atau duel berikutnya.</small></div>
    <div class="gear-panel"><div class="panel-title"><small>PERLENGKAPAN AKTIF</small><b>Loadout penyihir</b></div><div class="gear-slots">${[['weapon','Senjata'],['armor','Armor'],['robe','Jubah'],['accessory','Aksesori']].map(([slot,label])=>{const id=state.equipment[slot],item=gearCatalog.find(x=>x.id===id)||state.gearBag.find(x=>x.id===id);return '<div class="gear-slot"><small>'+label+'</small><b>'+(item?item.icon+' '+item.name:'Kosong')+'</b></div>'}).join('')}</div><div class="gear-bag-title"><b>Tas perlengkapan</b><small>${state.gearBag.length} item</small></div>${state.gearBag.length?state.gearBag.map(item=>'<div class="gear-item rarity-'+(item.rarity||'standard').toLowerCase()+'"><span class="gear-icon">'+item.icon+'</span><div><b>'+item.name+'</b><small>'+item.slot+' · '+(item.rarity||'Standard')+' · '+item.desc+'</small><small>'+Object.entries(item.bonus||{}).map(([k,v])=>k+' +'+v).join(' · ')+(item.specialLabel?' · '+item.specialLabel:'')+'</small></div><button data-equip="'+item.id+'">'+(state.equipment[item.slot]===item.id?'Dipakai':'Pakai')+'</button></div>').join(''):'<p class="muted">Belum ada perlengkapan. Kalahkan boss dungeon untuk memperoleh artefak unik.</p>'}</div><div class="gear-shop"><div class="panel-title"><small>BENGKEL & TOKO PERLENGKAPAN</small><b>Peralatan akademi</b></div>${gearCatalog.map(item=>'<div class="gear-item"><span class="gear-icon">'+item.icon+'</span><div><b>'+item.name+'</b><small>'+item.desc+'</small><small>'+Object.entries(item.bonus).map(([k,v])=>k+' +'+v).join(' · ')+'</small></div><button data-gear-buy="'+item.id+'">'+item.cost+' koin</button></div>').join('')}</div>
    <div class="profile-grid"><div><small>Kekuatan sihir</small><b>${state.student.power+gearStats().power}</b></div><div><small>Pengetahuan</small><b>${state.student.knowledge}</b></div><div><small>Kendali sihir</small><b>${state.student.control}</b></div><div><small>Akurasi sihir</small><b>${state.student.accuracy}</b></div><div><small>Pertahanan sihir</small><b>${state.student.defense}</b></div><div><small>Level</small><b>${state.student.level}</b></div></div>
    <div class="needs-panel"><h3>Kondisi siswa</h3>${[['Lapar',state.hunger],['Suasana hati',state.mood],['Energi',state.energy],['Mana',state.mana]].map(x=>`<div class="need"><span>${x[0]}</span><i><em style="width:${x[1]}%"></em></i><b>${x[1]}</b></div>`).join('')}</div>
    <div class="panel"><h3>Tas sihir</h3><p>${state.inventory.length?state.inventory.map(x=>'✧ '+x).join('<br>'):'Tasmu masih kosong. Kunjungi toko ramuan untuk membeli perlengkapan.'}</p><small>Kapasitas awal: 10 slot</small></div>
   `:state.selected==='facilities'?`<div class="room-list">${rooms.map((r,i)=>`<button class="room" data-room="${i}"><span class="room-icon" style="--room:${r.color}">${r.icon}</span><span class="room-copy"><b>${r.title}</b><small>${r.sub}</small></span><span class="chevron">›</span></button>`).join('')}</div>`
   :facilityView()}
   <div class="notice"><small>CATATAN AKADEMI</small>${state.notices.slice(0,3).map(n=>`<p>✧ ${n}</p>`).join('')}</div>
  </main>
  <nav class="bottom-nav"><button class="${state.selected==='campus'?'active':''}" data-tab="campus"><span>⌂</span><small>Kampus</small></button><button class="${state.selected==='student'?'active':''}" data-tab="student"><span>♙</span><small>Siswa</small></button><button class="${state.selected==='facilities'?'active':''}" data-tab="facilities"><span>▦</span><small>Menu</small></button><button class="${state.selected==='codex'?'active':''}" data-tab='codex'><span>✧</span><small>Codex</small></button></nav>
 </div>`;
 if(state.selected==='campus')drawAcademy();
 app.querySelectorAll('[data-appearance]').forEach(el=>{const key=el.dataset.appearance;if(key!=='name'&&key!=='element')el.value=state.appearance[key]||el.value;if(key==='element')el.value=state.student.element});
 app.querySelectorAll('[data-appearance]').forEach(el=>el.addEventListener('input',()=>{const key=el.dataset.appearance;if(key==='name')state.student.name=el.value.trim()||'Siswa Baru';else if(key==='element')state.student.element=el.value;else state.appearance[key]=el.value;const preview=app.querySelector('#avatar-preview');if(preview){preview.style.setProperty('--skin',state.appearance.skin);preview.style.setProperty('--hair',state.appearance.hairColor);preview.querySelector('b').textContent=state.appearance.gender==='Perempuan'?'♀':'♂'}const playerAvatar=app.querySelector('.avatar-player');if(playerAvatar){playerAvatar.style.setProperty('--skin',state.appearance.skin);playerAvatar.style.setProperty('--hair',state.appearance.hairColor);playerAvatar.querySelector('b').textContent=state.appearance.gender==='Perempuan'?'♀':'♂'}const name=app.querySelector('.profile-card h2');if(name)name.textContent=state.student.name;const detail=app.querySelector('.profile-card p');if(detail)detail.textContent='Elemen '+state.student.element+' · Kelas '+state.student.grade;saveGame()}));
 app.querySelectorAll('[data-craft]').forEach(b=>b.addEventListener('click',()=>{const recipe=craftRecipes.find(x=>x.id===b.dataset.craft);if(!recipe)return;if(state.gearBag.some(x=>x.id===recipe.id)||Object.values(state.equipment).includes(recipe.id))return addNotice('Kamu sudah memiliki '+recipe.name+'.');if(!hasMaterials(recipe.cost))return addNotice('Material belum mencukupi untuk membuat '+recipe.name+'.');spendMaterials(recipe.cost);addGear({id:recipe.id,name:recipe.name,slot:recipe.slot,icon:recipe.icon,cost:0,bonus:{...recipe.bonus},desc:recipe.desc,level:1,rarity:recipe.id==='craft_relic'?'Epic':'Rare'});addNotice(recipe.name+' berhasil ditempa! Perlengkapan masuk ke tas.');saveGame();render();}));
 app.querySelectorAll('[data-upgrade]').forEach(b=>b.addEventListener('click',()=>{const item=state.gearBag.find(x=>x.id===b.dataset.upgrade);if(!item)return;const level=Number(item.level||1),cost={runeDust:level+2,monsterCore:1};if(!hasMaterials(cost))return addNotice('Material upgrade belum mencukupi.');spendMaterials(cost);Object.keys(item.bonus||{}).forEach(k=>item.bonus[k]+=k==='health'||k==='mana'?5:2);item.level=level+1;item.rarity=item.level>=5?'Legendary':item.level>=3?'Epic':item.rarity||'Rare';addNotice(item.name+' berhasil ditingkatkan ke Lv.'+item.level+'!');saveGame();render();}));
 app.querySelectorAll('[data-buy-potion]').forEach(b=>b.addEventListener('click',()=>{const p=potionRecipes.find(x=>x.id===b.dataset.buyPotion);if(!p)return;const cost={health:32,mana:30,power:55,focus:55,ward:75,resonance:95,phoenix:220}[p.id];if(state.coins<cost)return addNotice('Koin tidak cukup untuk membeli '+p.name+'.');state.coins-=cost;addPotion(p.id,'Common');addNotice(p.name+' dibeli dari toko ramuan dengan kualitas Common.');saveGame();render();}));
 app.querySelectorAll('[data-potion-craft]').forEach(b=>b.addEventListener('click',()=>{const p=potionRecipes.find(x=>x.id===b.dataset.potionCraft);if(!p)return;if(!hasMaterials(p.cost))return addNotice('Material belum cukup untuk meracik '+p.name+'.');spendMaterials(p.cost);const tier=rollPotionTier();addPotion(p.id,tier);addNotice(p.name+' berhasil diracik dengan kualitas '+tier+'!');saveGame();render();}));
 app.querySelectorAll('[data-alchemy-experiment]').forEach(b=>b.addEventListener('click',()=>experimentAlchemy(b.dataset.alchemyExperiment)));
 app.querySelectorAll('[data-potion-use]').forEach(b=>b.addEventListener('click',()=>{const id=b.dataset.potionUse;if(!(state.potions[id]>0))return addNotice('Ramuan tersebut tidak tersedia.');if(id==='health')return addNotice('Ramuan Vitalitas digunakan melalui tombol ramuan saat berada di dungeon.');let fxLabel='';const tier=takePotion(id);if(!tier)return addNotice('Ramuan tersebut tidak tersedia.');const quality=potionTierMult(tier);if(id==='mana'){if(state.mana>=100){addPotion(id,tier);return addNotice('Mana kamu masih penuh.');}const restored=Math.min(Math.round(35*quality),100-state.mana);state.mana+=restored;fxLabel='+'+restored+' MANA';addNotice('Eliksir Mana kualitas '+tier+' memulihkan '+restored+' mana.');}else{const buff=state.alchemyBuffs;buff.duels=1;buff.dungeonTurns=3;if(id==='power')buff.power+=Math.round(8*quality);if(id==='focus')buff.accuracy+=Math.round(8*quality);if(id==='ward')buff.defense+=Math.round(10*quality);if(id==='resonance'){buff.power+=Math.round(5*quality);buff.accuracy+=Math.round(5*quality);}if(id==='phoenix')buff.phoenix=1;fxLabel=potionRecipes.find(x=>x.id===id).name+' · '+tier;addNotice(potionRecipes.find(x=>x.id===id).name+' kualitas '+tier+' aktif.');}state.alchemyFx={kind:id,label:fxLabel,token:Date.now()};const fxToken=state.alchemyFx.token;saveGame();render();setTimeout(()=>{if(state.alchemyFx&&state.alchemyFx.token===fxToken){state.alchemyFx=null;if(state.selected==='student'||state.facility?.kind==='dungeon')render();}},1650);}));
 app.querySelectorAll('[data-equip]').forEach(b=>b.addEventListener('click',()=>{const item=state.gearBag.find(x=>x.id===b.dataset.equip);if(!item)return;state.equipment[item.slot]=item.id;addNotice(item.name+' kini dipakai. Bonus perlengkapan aktif!');saveGame();render();}));
 app.querySelectorAll('[data-gear-buy]').forEach(b=>b.addEventListener('click',()=>{const item=gearCatalog.find(x=>x.id===b.dataset.gearBuy);if(!item)return;if(state.coins<item.cost)return addNotice('Koin belum cukup untuk membeli '+item.name+'.');if(state.gearBag.some(x=>x.id===item.id)||Object.values(state.equipment).includes(item.id))return addNotice('Kamu sudah memiliki '+item.name+'.');state.coins-=item.cost;addGear(item);addNotice(item.name+' dibeli dan disimpan di tas perlengkapan.');saveGame();render();}));
 app.querySelectorAll('[data-gift]').forEach(b=>b.addEventListener('click',()=>{const n=state.npcs.find(x=>x.name===b.dataset.gift);if(!n)return;const kind=b.dataset.giftKind;const gifts={flower:{name:'Bunga',cost:20,base:7,likes:['Ramah','Pendiam']},book:{name:'Buku mantra',cost:35,base:9,likes:['Kutu Buku','Ambisius']},crystal:{name:'Kristal elemen',cost:60,base:11,likes:['Kompetitif','Ambisius']}};const gift=gifts[kind];if(!gift)return;if(state.coins<gift.cost)return addNotice('Koinmu belum cukup untuk membeli '+gift.name+'.');state.coins-=gift.cost;const partnerJealous=state.playerPartner&&state.playerPartner!==n.name?state.playerPartner:null;if(partnerJealous){const partner=state.npcs.find(x=>x.name===partnerJealous);if(partner){partner.friend=Math.max(0,(partner.friend||0)-3);state.jealousy=state.jealousy||{};state.jealousy[partnerJealous]=(state.jealousy[partnerJealous]||0)+1;}}const bonus=gift.likes.includes(n.personality)?6:0;const before=n.friend||0;n.friend=Math.min(100,before+gift.base+bonus);state.giftHistory=state.giftHistory||{};state.giftHistory[n.name]=(state.giftHistory[n.name]||0)+1;rememberNpc(n,'gifts',gift.name);advanceTime(10);const reaction=bonus?'Hadiah ini sangat disukai!':'Ia berterima kasih atas perhatianmu.';addNotice('Kamu memberikan '+gift.name+' kepada '+n.name+'. '+reaction+' Kedekatan +'+(gift.base+bonus)+'.'+(partnerJealous?' '+partnerJealous+' merasa cemburu karena melihatmu memberi hadiah kepada orang lain.':' '))}));
 app.querySelectorAll('[data-event]').forEach(b=>b.addEventListener('click',()=>{const kind=b.dataset.event;state.eventHistory=state.eventHistory||{};if(state.eventHistory[state.day])return addNotice('Kamu sudah mengikuti acara akademi hari ini. Kembali besok untuk acara berikutnya.');if(kind==='tournament'&&state.energy<20)return addNotice('Energi minimal 20 diperlukan untuk mengikuti turnamen.');state.eventHistory[state.day]=kind;let message='';if(kind==='festival'){state.mood=Math.min(100,state.mood+22);state.coins+=15;state.npcs.forEach(n=>{n.friend=Math.min(100,(n.friend||0)+4);n.socialNote='Mengikuti festival akademi'});message='Festival berlangsung meriah! Semua hubungan pertemanan meningkat 4, mood +22, dan kamu mendapat 15 koin.';advanceTime(120);}else if(kind==='dance'){if(state.playerPartner){const partner=state.npcs.find(n=>n.name===state.playerPartner);if(partner){partner.friend=Math.min(100,(partner.friend||0)+8);const key=bondKey(state.student.name,partner.name);state.romances[key]=Math.min(100,Number(state.romances[key]||0)+15);partner.socialNote='Berdansa bersama '+state.student.name;message='Kamu berdansa bersama '+partner.name+'. Hubungan romantis meningkat 15.';}}else{const candidate=state.npcs.filter(n=>n.gender&&n.gender!==state.appearance.gender).sort((a,b)=>(b.friend||0)-(a.friend||0))[0];if(candidate&&(candidate.friend||0)>=35){candidate.friend=Math.min(100,candidate.friend+7);candidate.socialNote='Berdansa di pesta akademi';message=candidate.name+' menerima ajakan berdansamu. Kedekatan meningkat 7.';}else{state.mood=Math.min(100,state.mood+12);message='Kamu menikmati musik dan suasana pesta dansa bersama siswa lain.';}}advanceTime(90);}else if(kind==='tournament'){const score=Number(state.student.power||0)+Number(state.student.control||0)+Number(state.student.accuracy||0)+Number(state.student.defense||0)+Math.floor(Math.random()*12);if(score>=75){state.coins+=80;state.gems+=2;state.student.power+=2;message='Kemenangan! Kamu menjadi juara turnamen hari ini. Hadiah 80 koin, 2 kristal, dan kekuatan sihir +2.'; }else{state.coins+=20;state.student.defense+=1;message='Kamu belum menjadi juara, tetapi mendapat pengalaman. Hadiah partisipasi 20 koin dan pertahanan +1.';}state.energy=Math.max(0,state.energy-20);advanceTime(120);}addNotice(message);render();}));
 app.querySelectorAll('[data-date]').forEach(b=>b.addEventListener('click',()=>{const n=state.npcs.find(x=>x.name===b.dataset.date);if(!n||!n.gender||n.gender===state.appearance.gender)return;if((n.friend||0)<65)return addNotice('Kalian perlu lebih akrab sebelum berkencan.');if(state.coins<25)return addNotice('Koinmu belum cukup untuk mengajak kencan.');if(state.playerPartner&&state.playerPartner!==n.name)return addNotice('Kamu sedang menjalin hubungan dengan '+state.playerPartner+'. Selesaikan hubungan itu terlebih dahulu.');state.coins-=25;n.friend=Math.min(100,(n.friend||0)+5);state.romances=state.romances||{};const key=bondKey(state.student.name,n.name);state.romances[key]=Math.min(100,Number(state.romances[key]||0)+12);state.mood=Math.min(100,state.mood+12);advanceTime(60);addNotice('Kencan dengan '+n.name+' berjalan menyenangkan! Kedekatan +5 dan perasaan romantis +12.');}));
 app.querySelectorAll('[data-confess]').forEach(b=>b.addEventListener('click',()=>{const n=state.npcs.find(x=>x.name===b.dataset.confess);if(!n||!n.gender||n.gender===state.appearance.gender)return;if(state.playerPartner)return addNotice('Kamu sudah memiliki pasangan: '+state.playerPartner+'.');if((n.friend||0)<85)return addNotice('Bangun kedekatan lebih dulu sebelum mengungkapkan perasaan.');const key=bondKey(state.student.name,n.name);const score=Number(state.romances?.[key]||0);if(score<75)return addNotice(n.name+' belum menunjukkan perasaan romantis yang cukup kuat. Ajak kencan beberapa kali.');state.playerPartner=n.name;state.coupleLife=state.coupleLife||{lastDateDay:0,history:[],lastMilestone:0};state.coupleLife.relationshipSince=state.day;state.romances[key]=Math.min(100,score+10);advanceTime(30);addNotice(n.name+' menerima perasaanmu! Kalian resmi menjadi pasangan. ♥');}));
 app.querySelectorAll('[data-invite]').forEach(b=>b.addEventListener('click',()=>{
  const n=state.npcs.find(x=>x.name===b.dataset.invite),kind=b.dataset.inviteKind;
  if(!n)return;
  if(n.needs?.health<=20)return addNotice(n.name+' sedang kurang sehat dan perlu beristirahat.');
  if(state.energy<6)return addNotice('Energi terlalu rendah untuk mengajak teman berkegiatan.');
  const plans={study:{place:'library',label:'Belajar bersama',cost:6,benefit:()=>{state.student.knowledge+=1;state.student.accuracy+=1;}},train:{place:'training',label:'Latihan sihir bersama',cost:12,benefit:()=>{state.student.control+=1;state.student.power+=1;gainMastery(state.student.element,5);}},meal:{place:'canteen',label:'Makan bersama',cost:0,benefit:()=>{state.hunger=Math.min(100,state.hunger+18);state.mood=Math.min(100,state.mood+4);}},hangout:{place:'dorm',label:'Bersantai bersama',cost:3,benefit:()=>{state.mood=Math.min(100,state.mood+10);}}};
  const plan=plans[kind];if(!plan)return;
  const bond=bondValue(state.student.name,n.name),chance=Math.max(18,Math.min(96,58+bond*.42+(n.personality==='Ramah'?18:0)+(n.personality==='Pendiam'?-12:0)));
  if(Math.random()*100>chance){rememberNpc(n,'rejections',plan.label);state.energy=Math.max(0,state.energy-2);advanceTime(5);n.socialNote='Belum bisa ikut kegiatan bersama';n.lastDialogue='Maaf, mungkin lain kali kita lakukan bersama.';n.interactionCue='chat';n.interactionTicks=5;return addNotice(n.name+' menolak dengan halus: “'+n.lastDialogue+'”');}
  if(state.energy<plan.cost)return addNotice('Energi tidak cukup untuk kegiatan ini.');
  state.energy-=plan.cost;plan.benefit();rememberNpc(n,kind==='study'?'study':kind==='train'?'training':kind==='meal'?'meals':'hanging',plan.label);n.friend=Math.min(100,(n.friend||0)+3);
  state.bonds=state.bonds||{};const key=bondKey(state.student.name,n.name);state.bonds[key]=Math.min(100,bondValue(state.student.name,n.name)+5);
  n.visitTicks=18;n.visitPlace=plan.place;n.visitPartner=state.student.name;n.activityPlace=plan.place;n.activityLabel=plan.label+' dengan '+state.student.name;
  n.interactionCue='group';n.interactionPartner=state.student.name;n.interactionTicks=18;n.socialNote=plan.label+' dengan '+state.student.name;
  n.lastDialogue=({study:'Ayo, kita pelajari sesuatu yang baru!',train:'Tunjukkan kemampuan sihirmu! Kita latihan bersama!',meal:'Asyik, makan bersama lebih menyenangkan.',hangout:'Tentu! Aku ingin menghabiskan waktu bersama.'})[kind];
  state.player.x=Math.max(12,Math.min(88,n.x*100));state.player.y=Math.max(30,Math.min(76,(n.y||2)*15+35));
  advanceTime(kind==='study'?35:kind==='train'?45:kind==='meal'?20:25);
  if(state.selected==='facility')render();
  addNotice(n.name+' menerima ajakanmu! '+plan.label+'. Kedekatan +5.');
 }));
 app.querySelectorAll('[data-talk]').forEach(b=>b.addEventListener('click',()=>{const n=state.npcs.find(x=>x.name===b.dataset.talk);if(n){const before=n.friend||0;rememberNpc(n,'talks','Percakapan dengan '+state.student.name);const gain=before<25?6:before<65?5:3;n.friend=Math.min(100,before+gain);state.mood=Math.min(100,state.mood+3);state.talkHistory=state.talkHistory||{};state.talkHistory[n.name]=(state.talkHistory[n.name]||0)+1;advanceTime(10);const dialogue=npcDialogue(n,before);n.socialNote='Berbincang dengan '+state.student.name;n.lastDialogue=dialogue;n.interactionCue='chat';n.interactionTicks=6;state.player.x=Math.max(12,Math.min(88,n.roomX||50));state.player.y=Math.max(30,Math.min(76,(n.roomY||60)+12));if(state.selected==='facility')render();addNotice(n.name+': “'+dialogue+'” Kedekatan +'+gain+' · Total '+n.friend+'/100.')}}));
 app.querySelectorAll('[data-mastery-focus]').forEach(b=>b.addEventListener('click',()=>{state.masteryFocus=b.dataset.masteryFocus;render();}));
 app.querySelectorAll('[data-skill-unlock]').forEach(b=>b.addEventListener('click',()=>unlockMasterySkill(b.dataset.skillElement,b.dataset.skillUnlock)));
 app.querySelectorAll('[data-action]').forEach(b=>b.addEventListener('click',()=>action(b.dataset.action)));
 app.querySelector('[data-smith-action="work"]')?.addEventListener('click',smithingWork);
 app.querySelector('[data-tournament-submit]')?.addEventListener('click',()=>{const id=app.querySelector('[data-tournament-item]')?.value;if(id){smithingTournamentSubmit(id);render();}else addNotice('Pilih karya yang ingin didaftarkan.');});
 app.querySelector('[data-forge-guild-create]')?.addEventListener('click',forgeGuildCreate);
 app.querySelector('[data-forge-guild-recruit]')?.addEventListener('click',forgeGuildRecruit);
 app.querySelector('[data-forge-guild-fulfil]')?.addEventListener('click',forgeGuildFulfil);
 app.querySelectorAll('[data-enchant-rune]').forEach(b=>b.addEventListener('click',()=>{const id=app.querySelector('[data-enchant-item]')?.value;if(id){smithingEnchant(id,b.dataset.enchantRune);render();}else addNotice('Pilih perlengkapan terlebih dahulu.');}));
 app.querySelectorAll('[data-smith-craft]').forEach(b=>b.addEventListener('click',()=>{const target=app.querySelector('[data-smith-target="'+b.dataset.smithCraft+'"]')?.value||'Otomatis';smithingCraft(b.dataset.smithCraft,target);render();}));
 app.querySelectorAll('[data-smith-upgrade]').forEach(b=>b.addEventListener('click',()=>smithingUpgrade(b.dataset.smithUpgrade)));
 app.querySelectorAll('[data-smith-sell]').forEach(b=>b.addEventListener('click',()=>smithingSell(b.dataset.smithSell)));
 app.querySelector('[data-shop-open]')?.addEventListener('click',shopOpen);
 app.querySelector('[data-shop-decor]')?.addEventListener('click',shopDecorate);
 app.querySelector('[data-shop-name]')?.addEventListener('change',e=>{const v=e.target.value.trim();if(v){state.playerShop.name=v;saveGame();render();}});
 app.querySelectorAll('[data-shop-price]').forEach(e=>e.addEventListener('change',()=>shopSetPrice(e.dataset.shopPrice,e.value)));
 app.querySelectorAll('[data-shop-list]').forEach(b=>b.addEventListener('click',()=>shopListItem(b.dataset.shopList)));
 app.querySelectorAll('[data-shop-hire]').forEach(b=>b.addEventListener('click',()=>shopHireStaff(b.dataset.shopHire)));
 app.querySelectorAll('[data-shop-order]').forEach(b=>b.addEventListener('click',()=>shopFulfilOrder(b.dataset.shopOrder)));
 app.querySelector('[data-shop-expand]')?.addEventListener('click',shopExpand);
 app.querySelectorAll('[data-market-buy]').forEach(b=>b.addEventListener('click',()=>npcMarketBuy(b.dataset.marketBuy)));
 app.querySelectorAll('[data-material-buy]').forEach(b=>b.addEventListener('click',()=>{const [source,id,qty]=b.dataset.materialBuy.split(':');buyForgeMaterial(id,source,Number(qty));}));
 app.querySelectorAll('[data-activity]').forEach(b=>b.addEventListener('click',()=>action(b.dataset.activity)));
 app.querySelector('[data-secret-claim]')?.addEventListener('click',()=>claimDungeonChest(true));
 app.querySelector('[data-dungeon-party-set]')?.addEventListener('click',dungeonPartySet);
 app.querySelectorAll('[data-dungeon-action]').forEach(b=>b.addEventListener('click',()=>action(({attack:'dungeonAttack',spell:'dungeonSpell',burst:'dungeonBurst',heal:'dungeonHeal',bind:'dungeonBind',guard:'dungeonGuard',potion:'dungeonPotion',flee:'dungeonFlee'})[b.dataset.dungeonAction])));
 app.querySelectorAll('[data-dungeon-skill]').forEach(b=>b.addEventListener('click',()=>action('dungeonMasterySkill',b.dataset.dungeonSkill)));
 app.querySelectorAll('[data-dungeon-combo]').forEach(b=>b.addEventListener('click',()=>action('dungeonCombo',b.dataset.dungeonCombo)));
 app.querySelector('[data-dungeon-speed]')?.addEventListener('click',()=>{const m=state.dungeonProgress.map||(state.dungeonProgress.map=makeDungeonMap(state.dungeonProgress.floor||1));m.runMode=!m.runMode;saveGame();render();});
 app.querySelectorAll('[data-dungeon-move]').forEach(b=>b.addEventListener('click',()=>{
  const d=state.dungeonProgress,m=d.map||(d.map=makeDungeonMap(d.floor||1)),delta={up:[0,-1],down:[0,1],left:[-1,0],right:[1,0]}[b.dataset.dungeonMove];
  if(!delta||d.battle)return;const nx=m.x+delta[0],ny=m.y+delta[1],walls=new Set(m.walls||makeDungeonMap(d.floor||1).walls);
  if(nx<=0||nx>=8||ny<=0||ny>=6||walls.has(nx+','+ny))return;
  if(m.runMode){if(state.energy<1){m.runMode=false;return addNotice('Energi habis. Mode lari cepat dinonaktifkan.');}state.energy-=1;}m.x=nx;m.y=ny;
  if(m.monsterX===undefined)m.monsterX=7;if(m.monsterY===undefined)m.monsterY=3;
  if(nx===3&&ny===5&&!m.trapTriggered){m.trapTriggered=true;const damage= Math.min(100,12+Math.floor((d.floor||1)*1.4));d.hp=Math.max(1,d.hp-damage);d.log='Rune jebakan menyala! Semburan energi mengenai tubuhmu dan mengurangi '+damage+' HP.';return addNotice(d.log);}
  if(nx===6&&ny===1&&!m.chest)return claimDungeonChest(false);
  const chaseWalls=new Set(m.walls||[]);const dx=nx-m.monsterX,dy=ny-m.monsterY;if(Math.abs(dx)+Math.abs(dy)>1){const step=Math.abs(dx)>=Math.abs(dy)?[Math.sign(dx),0]:[0,Math.sign(dy)];const tx=m.monsterX+step[0],ty=m.monsterY+step[1];if(tx>0&&tx<8&&ty>0&&ty<6&&!chaseWalls.has(tx+','+ty)){m.monsterX=tx;m.monsterY=ty;}}
  const monsterNear=Math.abs(m.monsterX-nx)+Math.abs(m.monsterY-ny)<=1;
  if(monsterNear){const floor=d.floor||1,boss=floor%5===0,miniBoss=!boss&&floor%5===3,creatures=[{name:'Golem Rune',icon:'▰',style:'stone',move:'Hantaman batu',effect:'stun',materialKey:'stoneHeart'},{name:'Serigala Bayangan',icon:'♞',style:'shadow',move:'Gigitan bayangan',effect:'bleed',materialKey:'shadowFang'},{name:'Ksatria Tulang',icon:'♜',style:'bone',move:'Tebasan tulang',effect:'heavy',materialKey:'boneFragment'},{name:'Laba-laba Kristal',icon:'✥',style:'crystal',move:'Jaring kristal',effect:'web',materialKey:'crystalWeb'},{name:'Wraith Kabut',icon:'♆',style:'mist',move:'Kutukan kabut',effect:'drain',materialKey:'mistCore'}],mob=creatures[(floor-1)%creatures.length],elite=!boss&&!miniBoss&&floor>=6&&Math.random()<.38,ranked=boss||miniBoss||elite,rankName=boss?'Penjaga '+['Batu Purba','Rimba Kelam','Makam Raja','Kristal Abadi'][Math.floor((floor/5-1)%4)]:miniBoss?'Kapten '+mob.name:elite?'Elite '+mob.name:mob.name,monsterName=ranked?rankName+' · Lantai '+floor:mob.name,maxHp=Math.round((42+floor*9)*(boss?2.05:miniBoss?1.65:elite?1.42:1)+(boss?85:0));journalDiscoverMonster(mob.name,boss?'boss':miniBoss?'mini-boss':elite?'elite':'normal',floor);d.battle={name:monsterName,icon:boss?['♛','♜','♟','✥'][Math.floor((floor/5-1)%4)]:miniBoss?'✦':elite?'◆':mob.icon,style:boss?'boss-'+mob.style:mob.style,move:ranked?(boss?'Gelombang kehancuran':miniBoss?'Komando '+mob.move:'Serangan elite · '+mob.move):mob.move,effect:boss?'boss':mob.effect,hp:maxHp,maxHp,attack:Math.round((7+floor*1.7+(boss?8:0))*(boss?1.45:miniBoss?1.28:elite?1.18:1)),boss,elite,miniBoss,turn:0,phaseTwo:false,telegraph:ranked?'Musuh kuat sedang membaca gerakanmu.':mob.move+' siap dilepaskan.',materialKey:mob.materialKey,creatureName:mob.name,pattern:mob.style};d.log=monsterName+' memburumu dan memotong jalan! '+(boss?'Aura boss menekan seluruh ruangan.':miniBoss?'Kapten monster menjaga lorong dan membawa hadiah langka.':elite?'Monster elite memiliki kekuatan dan jarahan lebih tinggi.':'Kamu berhadapan dengan '+mob.name+'.')+' Pertempuran dimulai.';return addNotice(d.log);}
  if(nx===4&&ny===3&&!m.secretFound){m.secretFound=true;d.log='Dinding rune bergetar dan bergeser. Sebuah ruang rahasia bernama Relung Arkanum terbuka!';saveGame();return addNotice(d.log);}
  if(nx===1&&ny===5){d.log='Kamu menemukan pintu keluar. Kembali ke pintu masuk atau lanjut menjelajah.';return addNotice(d.log);}
  d.log='Kamu melangkah menyusuri lorong batu. Suara tetesan air menggema dari kejauhan.';saveGame();render();
 }));
 app.querySelector('[data-war-fight]')?.addEventListener('click',()=>territoryWarContribute('fight'));
 app.querySelector('[data-war-forge]')?.addEventListener('click',()=>territoryWarContribute('forge'));
 app.querySelector('[data-dungeon-guild-create]')?.addEventListener('click',dungeonGuildCreate);
 app.querySelector('[data-dungeon-guild-recruit]')?.addEventListener('click',dungeonGuildRecruit);
 app.querySelector('[data-dungeon-guild-accept]')?.addEventListener('click',dungeonGuildAccept);
 app.querySelector('[data-dungeon-guild-claim]')?.addEventListener('click',dungeonGuildClaim);
 app.querySelector('[data-outbreak-defend]')?.addEventListener('click',outbreakDefend);
 app.querySelector('[data-outbreak-smith]')?.addEventListener('click',outbreakSmith);
 app.querySelector('[data-outbreak-guild]')?.addEventListener('click',outbreakGuildSupport);
 app.querySelectorAll('[data-defense-upgrade]').forEach(b=>b.addEventListener('click',()=>academyDefenseUpgrade(b.dataset.defenseUpgrade)));
 app.querySelectorAll('[data-expansion-start]').forEach(b=>b.addEventListener('click',()=>academyExpansionStart(b.dataset.expansionStart)));
 app.querySelector('[data-expansion-hire]')?.addEventListener('click',academyExpansionHire);
 app.querySelectorAll('[data-tuition-change]').forEach(b=>b.addEventListener('click',()=>academyFinancePolicy(Number(b.dataset.tuitionChange))));
 app.querySelector('[data-admission-toggle]')?.addEventListener('click',academyAdmissionToggle);
 app.querySelectorAll('[data-admit]').forEach(b=>b.addEventListener('click',()=>academyAdmissionDecision(b.dataset.admit,false)));
 app.querySelectorAll('[data-scholarship]').forEach(b=>b.addEventListener('click',()=>academyAdmissionDecision(b.dataset.scholarship,true)));
 app.querySelectorAll('[data-reject]').forEach(b=>b.addEventListener('click',()=>{const a=state.academyAdmissions;a.applicants=a.applicants.filter(x=>x.id!==Number(b.dataset.reject));saveGame();render();}));
 app.querySelectorAll('[data-club-join]').forEach(b=>b.addEventListener('click',()=>academyLifeJoinClub(b.dataset.clubJoin)));
 app.querySelector('[data-club-compete]')?.addEventListener('click',clubCompetitionParticipate);
 app.querySelector('[data-couple-date]')?.addEventListener('click',coupleLifeDate);
 app.querySelector('[data-rivalry-action]')?.addEventListener('click',()=>clubRivalryResolve(app.querySelector('[data-rivalry-action]').dataset.rivalryAction));
 app.querySelectorAll('[data-club-festival]').forEach(b=>b.addEventListener('click',()=>clubFestivalJoin(b.dataset.clubFestival)));
 app.querySelector('[data-life-resolve]')?.addEventListener('click',academyLifeResolveConflict);
 app.querySelector('[data-friend-accept]')?.addEventListener('click',()=>academyLifeInviteResolve(true));
 app.querySelector('[data-friend-decline]')?.addEventListener('click',()=>academyLifeInviteResolve(false));
 app.querySelectorAll('[data-family-letter]').forEach(b=>b.addEventListener('click',()=>academyFamilySendLetter(b.dataset.familyLetter)));
 app.querySelectorAll('[data-family-read]').forEach(b=>b.addEventListener('click',()=>academyFamilyRead(b.dataset.familyRead)));
 app.querySelector('[data-calendar-join]')?.addEventListener('click',academyCalendarJoin);
 app.querySelectorAll('[data-town-visit]').forEach(b=>b.addEventListener('click',()=>townActivity(b.dataset.townVisit)));
 app.querySelectorAll('[data-town-invite]').forEach(b=>b.addEventListener('click',()=>townInvite(b.dataset.townInvite)));
 app.querySelectorAll('[data-town-upgrade]').forEach(b=>b.addEventListener('click',()=>townUpgrade(b.dataset.townUpgrade)));
 app.querySelectorAll('[data-tab]').forEach(b=>b.addEventListener('click',()=>{state.selected=b.dataset.tab;state.facility=null;state.subroom=null;render()}));
 app.querySelectorAll('[data-room]').forEach(b=>b.addEventListener('click',()=>{state.facility=rooms[Number(b.dataset.room)];state.subroom=null;state.selected='facility';render()}));
 app.querySelectorAll('[data-subroom]').forEach(b=>b.addEventListener('click',()=>{state.subroom=b.dataset.subroom;state.player={x:50,y:72};render()}));
 app.querySelectorAll('[data-move]').forEach(b=>b.addEventListener('click',()=>{const step=8;const dir=b.dataset.move;if(dir==='left')state.player.x=Math.max(8,state.player.x-step);if(dir==='right')state.player.x=Math.min(92,state.player.x+step);if(dir==='up')state.player.y=Math.max(25,state.player.y-step);if(dir==='down')state.player.y=Math.min(78,state.player.y+step);render()}));
 app.querySelectorAll('[data-object]').forEach(b=>b.addEventListener('click',()=>addNotice('Kamu memeriksa '+b.dataset.object+'. Ada detail menarik yang bisa ditemukan di ruangan ini.')));
 app.querySelector('[data-interact]')?.addEventListener('click',()=>{const r=state.facility;const s=state.subroom;if(s==='library'||r?.kind==='library')action('study');else if(s==='training')action('train');else if(s==='bedroom')action('rest');else if(s==='class')action('lesson');else if(s==='tv')action('relax');else addNotice('Kamu melihat sekeliling ruangan. Belum ada benda khusus untuk digunakan di sini.')});
 app.querySelectorAll('[data-career-apply]').forEach(b=>b.addEventListener('click',()=>{action('applyTeacher',b.dataset.careerApply);saveGame();render();}));
 app.querySelectorAll('[data-career-action]').forEach(b=>b.addEventListener('click',()=>{const a=b.dataset.careerAction;action(a==='teach'?'teachClass':a==='mentor'?'mentorStudent':'collectTeacherSalary');render();}));
 app.querySelectorAll('[data-staff-hire]').forEach(b=>b.addEventListener('click',()=>{const n=state.npcs.find(x=>x.name===b.dataset.staffHire);if(!n||!n.graduated||n.isTeacher)return addNotice('Kandidat tidak tersedia.');if(state.coins<50)return addNotice('Rekrutmen guru magang membutuhkan 50 koin.');state.coins-=50;n.career='Guru Magang';n.teacherSubject=n.element;n.teacherSince=state.day;n.teacherDays=0;n.teacherClasses=0;n.teacherStudents=0;n.teacherMorale=65;n.isTeacher=true;recordNpcLifeEvent(n,'Direkrut sebagai Guru Magang','Akademi merekrutnya untuk mengajar bidang '+n.teacherSubject+'.');addNotice(n.name+' resmi direkrut sebagai Guru Magang.');saveGame();render();}));
 app.querySelectorAll('[data-teacher-award]').forEach(b=>b.addEventListener('click',()=>{action('staffReward',b.dataset.teacherAward);render()}));
 app.querySelectorAll('[data-teacher-warning]').forEach(b=>b.addEventListener('click',()=>{action('staffWarning',b.dataset.teacherWarning);render()}));
 app.querySelectorAll('[data-student-consult]').forEach(b=>b.addEventListener('click',()=>{action('teacherConsult',b.dataset.studentConsult);render()}));
 app.querySelectorAll('[data-staff-subject]').forEach(el=>el.addEventListener('change',()=>{const n=state.npcs.find(x=>x.name===el.dataset.staffSubject);if(!n||!n.isTeacher)return;n.teacherSubject=el.value;n.staffAssignmentDay=state.day;recordNpcLifeEvent(n,'Spesialisasi pengajar diperbarui','Kini bertugas pada bidang '+el.value+'.');saveGame();addNotice('Spesialisasi '+n.name+' diperbarui menjadi '+el.value+'.');render();}));
 app.querySelector('[data-academy-meeting]')?.addEventListener('click',()=>{const ops=state.academyOps=state.academyOps||{meetings:[]};ops.meetings=ops.meetings||[];if(ops.meetings.some(x=>x.day===state.day))return addNotice('Rapat staf hari ini sudah dilaksanakan.');const teachers=state.npcs.filter(n=>n.isTeacher),agenda=app.querySelector('[data-meeting-agenda]')?.value||'curriculum';const labels={curriculum:'Penyempurnaan kurikulum',welfare:'Kesejahteraan siswa',discipline:'Disiplin dan tata tertib'};teachers.forEach(t=>{t.teacherMorale=Math.min(100,(t.teacherMorale??60)+(agenda==='welfare'?7:agenda==='curriculum'?5:3));t.teacherMeetingDay=state.day;});if(agenda==='welfare')state.npcs.filter(n=>!n.graduated).forEach(n=>{n.needs=n.needs||{};n.needs.stress=Math.max(0,(n.needs.stress??20)-5);});if(agenda==='curriculum')state.npcs.filter(n=>!n.graduated).forEach(n=>n.knowledge=Math.min(100,(n.knowledge||0)+.2));if(agenda==='discipline')state.npcs.filter(n=>!n.graduated).forEach(n=>{n.needs=n.needs||{};n.needs.stress=Math.max(0,(n.needs.stress??20)-2);});ops.meetings.unshift({day:state.day,attendees:teachers.map(t=>t.name),agenda:labels[agenda]});ops.meetings=ops.meetings.slice(0,12);addNotice('Rapat '+labels[agenda]+' selesai. '+teachers.length+' guru mengikuti rapat.');saveGame();render()});
 app.querySelector('[data-back]')?.addEventListener('click',()=>{state.selected='campus';state.facility=null;state.subroom=null;render()});
}

function showBootError(error){
 if(!app)return;
 app.innerHTML='<main style="max-width:480px;margin:0 auto;padding:28px 18px;color:#f3ead9;background:#17242d;min-height:100vh;font:14px system-ui"><h2 style="color:#f0c987">Akademi belum berhasil dimuat</h2><p>Terjadi kesalahan saat menjalankan game. Kirimkan teks error di bawah ini kepada pengembang.</p><pre id="boot-error" style="white-space:pre-wrap;overflow-wrap:anywhere;background:#0b141b;padding:12px;border-radius:8px;color:#ffd6a5;font-size:11px"></pre><button onclick="location.reload()" style="padding:10px 14px;border:0;border-radius:8px;background:#c4a36a;color:#17202a;font-weight:700">Coba muat ulang</button></main>';
 const detail=app.querySelector('#boot-error');
 if(detail){const parts=['Nama error: '+(error?.name||'Error tidak diketahui'),'Pesan error: '+(error?.message||String(error||'Pesan tidak tersedia')),'Lokasi: '+(error?.fileName||error?.sourceURL||'Tidak tersedia')+(error?.lineNumber?':'+error.lineNumber:''),'Stack trace: '+(error?.stack||'Tidak tersedia')];detail.textContent=parts.join('\\n\\n');}
}
try{render();}catch(error){showBootError(error);}
setInterval(()=>{
 if(state.paused)return;
 advanceTime(5);
 updateNpcRoutines();
 saveGame();
 const clock=document.querySelector('.daybox span');if(clock)clock.textContent='◷ '+timeLabel();
 const canvas=document.querySelector('#academy');if(canvas)drawAcademy();
 document.querySelectorAll('[data-room-npc]').forEach(el=>{const n=state.npcs.find(x=>x.name===el.dataset.roomNpc);if(n){el.style.left=(n.roomX||24)+'%';el.style.top=(n.roomY||66)+'%';el.querySelector('small').textContent=n.interactionCue==='group'?'Mengobrol dengan '+(n.interactionPartner||'teman'):n.interactionCue==='chat'?'Berbincang denganmu':n.activityLabel||n.mood;el.dataset.pose=n.pose||'idle';el.dataset.using=n.pose==='sleep'?'bed':n.pose==='relax'?'sofa':n.pose==='eat'?'dining-table':n.pose==='study'?'desk':n.pose==='read'?'reading-desk':n.pose==='practice'?'crystal':n.pose==='recover'?'clinic-bed':'none';el.dataset.interaction=n.interactionCue||'';el.className='scene-person pose-'+(n.pose||'idle')+(n.interactionCue==='chat'?' interaction-chat':n.interactionCue==='group'?' interaction-group':'');}});
},5000);
setInterval(()=>{if(state.selected==='campus'&&!state.paused)drawAcademy()},220);
window.addEventListener('resize',()=>{if(state.selected==='campus')drawAcademy()});
