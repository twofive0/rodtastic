// Cutbank Summer: all game content. Every make, model, person and place is invented.
const ENGINES={
 h6:{n:'Halcyon 223 Six',mk:'Halcyon',cyl:6,size:1,hp:112,red:4500,kg:210,p:70},
 h292:{n:'Halcyon 292 V8',mk:'Halcyon',cyl:8,size:1,hp:195,red:5200,kg:250,p:240},
 h391:{n:'Halcyon 391 V8',mk:'Halcyon',cyl:8,size:2,hp:300,red:5400,kg:295,p:560},
 h421:{n:'Halcyon 421 Sidewinder',mk:'Halcyon',cyl:8,size:3,hp:385,red:5800,kg:310,p:1050},
 b6:{n:'Brandt 230 Six',mk:'Brandt',cyl:6,size:1,hp:118,red:4500,kg:205,p:75},
 b286:{n:'Brandt 286 V8',mk:'Brandt',cyl:8,size:1,hp:190,red:5600,kg:240,p:250},
 b352:{n:'Brandt 352 Highlander',mk:'Brandt',cyl:8,size:2,hp:295,red:5600,kg:285,p:575},
 b432:{n:'Brandt 432 Commodore',mk:'Brandt',cyl:8,size:3,hp:380,red:5500,kg:315,p:1000},
 w6:{n:'Wexler 218 Six',mk:'Wexler',cyl:6,size:1,hp:125,red:4700,kg:200,p:80},
 w316:{n:'Wexler 316 V8',mk:'Wexler',cyl:8,size:1,hp:210,red:5300,kg:255,p:260},
 w388:{n:'Wexler 388 Rampart',mk:'Wexler',cyl:8,size:2,hp:325,red:5500,kg:295,p:640},
 w444:{n:'Wexler 444 Anvil',mk:'Wexler',cyl:8,size:3,hp:415,red:5700,kg:325,p:1250},
 k6:{n:'Kestrel 200 Six',mk:'Kestrel',cyl:6,size:1,hp:132,red:5600,kg:175,p:110},
 k305:{n:'Kestrel 305 Merlin',mk:'Kestrel',cyl:8,size:2,hp:245,red:6400,kg:230,p:420},
 k364:{n:'Kestrel 364 Shrike',mk:'Kestrel',cyl:8,size:2,hp:340,red:6200,kg:265,p:820},
 k418:{n:'Kestrel 418 Raptor',mk:'Kestrel',cyl:8,size:3,hp:420,red:6200,kg:290,p:1400}
};
const SLOTS={intake:'Manifold',carb:'Carburetor',cam:'Camshaft',heads:'Heads',exhaust:'Exhaust',ign:'Ignition',trans:'Transmission',rear:'Rear gears',tires:'Tires',shocks:'Suspension',brakes:'Brakes'};
const ENGINE_SLOTS=['intake','carb','cam','heads'];
const T={'2':'one 2-barrel','4':'one 4-barrel','3x2':'three 2-barrels','2x4':'two 4-barrels'};
const PARTS={
 in6:{s:'intake',n:'Stock six manifold',cyl:6,t:'2',hp:0,p:12},
 in6x:{s:'intake',n:'Barkley long-ram, six',cyl:6,t:'4',hp:.09,p:65},
 in2:{s:'intake',n:'Stock V8 manifold',cyl:8,t:'2',hp:0,p:18},
 in4:{s:'intake',n:'Barkley Hi-Rise 4',cyl:8,t:'4',hp:.05,p:78},
 in32:{s:'intake',n:'Barkley Tri-Plane 3x2',cyl:8,t:'3x2',hp:.07,p:125},
 in24:{s:'intake',n:'Barkley Cross-Ram 2x4',cyl:8,t:'2x4',hp:.09,p:190},
 c2:{s:'carb',n:'Penn 2-barrel',t:'2',hp:0,jet:0,p:15},
 c2x:{s:'carb',n:'Moxley 350 2-barrel',t:'2',hp:.035,jet:2,p:38},
 c4:{s:'carb',n:'Penn 4-barrel',t:'4',hp:.06,jet:3,p:55},
 c4x:{s:'carb',n:'Moxley 750 Double Pumper',t:'4',hp:.11,jet:6,p:105},
 c32:{s:'carb',n:'Moxley Six-Shooter set',t:'3x2',hp:.13,jet:5,p:155},
 c24:{s:'carb',n:'Moxley Twin 600 set',t:'2x4',hp:.17,jet:8,p:235},
 cam0:{s:'cam',n:'Stock cam',hp:0,pk:0,tm:0,p:10},
 cam1:{s:'cam',n:'Ruckert RV grind',hp:.05,pk:-.03,tm:1,p:48},
 cam2:{s:'cam',n:'Ruckert Three-Quarter',hp:.1,pk:.03,tm:3,p:85},
 cam3:{s:'cam',n:'Ruckert Full Race',hp:.16,pk:.08,tm:5,p:140},
 hd0:{s:'heads',n:'Stock heads',hp:0,p:25},
 hd1:{s:'heads',n:'Milled heads',hp:.06,tm:-1,p:95},
 hd2:{s:'heads',n:'Ported big-valve heads',hp:.12,tm:-2,p:230},
 ex0:{s:'exhaust',n:'Single exhaust',hp:0,jet:0,snd:0,p:12},
 ex1:{s:'exhaust',n:'Dual exhaust, glasspacks',hp:.05,jet:1,snd:.5,p:45},
 ex2:{s:'exhaust',n:'Tubular headers',hp:.1,jet:3,snd:.8,p:98},
 ex3:{s:'exhaust',n:'Headers with cutouts',hp:.13,jet:4,snd:1,p:145},
 ig0:{s:'ign',n:'Stock points',hp:0,tm:0,red:0,p:8},
 ig1:{s:'ign',n:'Dual-point distributor',hp:.02,tm:1,red:200,p:42},
 ig2:{s:'ign',n:'Volta magneto',hp:.04,tm:2,red:450,p:118},
 tr3:{s:'trans',n:'3-speed column shift',g:[2.8,1.68,1],sh:.55,p:45},
 ta2:{s:'trans',n:'2-speed automatic',g:[1.95,1],sh:.25,auto:1,loss:.88,p:70},
 tr4:{s:'trans',n:'4-speed floor shift',g:[2.62,1.9,1.4,1],sh:.38,p:165},
 ta3:{s:'trans',n:'3-speed automatic, shift kit',g:[2.45,1.46,1],sh:.18,auto:1,loss:.93,p:240},
 tr4c:{s:'trans',n:'Close-ratio 4-speed',g:[2.36,1.78,1.32,1],sh:.24,p:310},
 r27:{s:'rear',n:'2.75 highway gears',r:2.75,p:25},
 r31:{s:'rear',n:'3.10 street gears',r:3.1,p:28},
 r35:{s:'rear',n:'3.55 performance gears',r:3.55,p:45},
 r39:{s:'rear',n:'3.90 limited-slip',r:3.9,mu:.04,p:95},
 r43:{s:'rear',n:'4.30 limited-slip',r:4.3,mu:.04,p:98},
 r48:{s:'rear',n:'4.88 strip gears',r:4.88,mu:.04,p:105},
 t0:{s:'tires',n:'Bias-ply whitewalls',mu:.8,lat:.78,w:0,p:32},
 t1:{s:'tires',n:'Tigerline wide ovals',mu:.93,lat:.9,w:1,p:88},
 t2:{s:'tires',n:'Tigerline redline radials',mu:.98,lat:1.02,w:1,p:150},
 t3:{s:'tires',n:'Cheater slicks',mu:1.24,lat:.86,w:2,p:135},
 s0:{s:'shocks',n:'Tired factory springs',lat:0,ln:0,p:15},
 s1:{s:'shocks',n:'Heavy-duty shocks',lat:.05,ln:.01,p:46},
 s2:{s:'shocks',n:'Traction bars',lat:.02,ln:.07,p:68},
 s3:{s:'shocks',n:'Sway bars and stiff springs',lat:.13,ln:.02,p:120},
 bk0:{s:'brakes',n:'Factory drums',b:6.2,p:15},
 bk1:{s:'brakes',n:'Metallic-lined drums',b:7.6,p:55},
 bk2:{s:'brakes',n:'Front discs',b:9,p:140}
};
for(const k in PARTS)PARTS[k].id=k; for(const k in ENGINES)ENGINES[k].id=k;
const MODELS={
 fivewin:{y:1934,mk:'Halcyon',n:'Five-Window',b:'rod',kg:1080,cd:.95,bay:2,p:260,e:'h6'},
 deluxe:{y:1940,mk:'Brandt',n:'Deluxe',b:'fat',kg:1360,cd:.95,bay:2,p:190,e:'b6'},
 tudor:{y:1951,mk:'Halcyon',n:'Tudor',b:'shoe',kg:1420,cd:.92,bay:2,p:170,e:'h6'},
 drover:{y:1956,mk:'Halcyon',n:'Drover pickup',b:'pickup',kg:1460,cd:1.1,bay:2,p:210,e:'h6'},
 tribune:{y:1955,mk:'Wexler',n:'Tribune',b:'fifties',kg:1450,cd:.9,bay:2,p:290,e:'w6'},
 seraph:{y:1957,mk:'Brandt',n:'Seraph',b:'fin',kg:1520,cd:.88,bay:3,p:430,e:'b286'},
 caravan:{y:1959,mk:'Brandt',n:'Prairie wagon',b:'wagon',kg:1640,cd:.95,bay:3,p:220,e:'b286'},
 swift:{y:1961,mk:'Kestrel',n:'Swift',b:'sport',kg:1120,cd:.68,bay:2,p:620,e:'k6'},
 vagabond:{y:1963,mk:'Halcyon',n:'Vagabond',b:'sixties',kg:1500,cd:.8,bay:3,p:520,e:'h292'},
 buckeye:{y:1964,mk:'Wexler',n:'Buckeye',b:'sixties',kg:1440,cd:.8,bay:3,p:640,e:'w316'},
 whistler:{y:1966,mk:'Halcyon',n:'Whistler',b:'pony',kg:1330,cd:.76,bay:3,p:920,e:'h292'},
 sparrow:{y:1967,mk:'Kestrel',n:'Sparrowhawk',b:'pony',kg:1290,cd:.74,bay:3,p:1080,e:'k305'},
 cavalcade:{y:1967,mk:'Brandt',n:'Cavalcade',b:'sixties',kg:1580,cd:.82,bay:3,p:1100,e:'b352'},
 thunder:{y:1968,mk:'Wexler',n:'Thunderhead',b:'sixties',kg:1530,cd:.78,bay:3,p:1550,e:'w388'},
 nightjar:{y:1968,mk:'Kestrel',n:'Nightjar',b:'sport',kg:1230,cd:.64,bay:3,p:2600,e:'k364',rare:1}
};
const PAINTS=[['Primer grey','#85898a'],['Cherry pie','#c3202c'],['Lake turquoise','#1ba3a0'],['Buttermilk','#f3e6bd'],['Midnight coal','#23252b'],['Squash yellow','#eeb01e'],['Pond green','#2f6f45'],['County blue','#2c5aa0'],['Tangerine','#e5641f'],['Plum jelly','#6a2a62'],['Chalk white','#eef0ec'],['Rosy copper','#b8674e']];
const TRIMS=['None','Racing stripes','Flames','Pinstripes'];
const WHEELS=[['Steel wheels and hubcaps',0],['Chrome reverse',58],['Five-spoke mags',125]];
// look: [skin, hair colour, hair style, top colour, extra]
const RIVALS=[
 {id:'skeeter',n:'Skeeter Bohannon',look:['#efc09a','#b5652b','crew','#4b8f5c','freckle'],m:'tudor',c:6,e:'h6',up:[],sk:.5,cash:60,rep:0,q:['My uncle says this thing used to be fast. Used to be.','Loser buys the onion rings?'],w:'Aw, nuts. Good run.',l:'I won? I WON! Somebody call my mom!'},
 {id:'marge',n:'Marge Pulaski',look:['#f3cfb0','#e0b04a','bee','#d8485a','glasses'],m:'caravan',c:2,e:'b286',up:['ex1'],sk:.62,cash:90,rep:0,q:['It hauls groceries and it hauls everything else too.','I have twenty minutes before the casserole burns.'],w:'Well! Tell nobody at church about this.',l:'Three kids and a wagon, hon. Three kids and a wagon.'},
 {id:'dewey',n:'Dewey Lund',look:['#e8b48c','#3b2a20','cap','#8a6a3c',''],m:'drover',c:5,e:'h292',up:['ex1','r35'],sk:.6,cash:110,rep:5,q:['Hay is delivered. Truck is empty. I have an hour.','She is quicker without the hay in back.'],w:'Yep. You got me.',l:'Farm truck. Heh.'},
 {id:'otis',n:'Otis Freeman',look:['#8a5a3a','#1c1613','flat','#2c5aa0',''],m:'tribune',c:1,e:'w316',up:['ex1','c2x','tr4'],sk:.74,cash:160,rep:12,q:['I rebuilt this one from a flood car. You?','Listen to that idle. That is patience, right there.'],w:'Fair and square. Come by the shop sometime.',l:'You are leaving time in second gear, friend.'},
 {id:'lorna',n:'Lorna Quist',look:['#f2c8a4','#6b2e1a','flip','#eeb01e',''],m:'swift',c:3,e:'k6',up:['ex2','c2x','t2','s3'],sk:.82,road:1,cash:200,rep:18,q:['Straight lines are for people who cannot steer.','Cutbank Road. Unless you are nervous.'],w:'You found a line I did not know about.',l:'See you at the bottom. I will save you a seat.'},
 {id:'buzz',n:'Buzz Delacroix',look:['#eebc95','#2a1d18','pomp','#23252b',''],m:'fivewin',c:8,e:'h391',up:['ex2','in4','c4','r39','t1'],sk:.72,cash:260,rep:25,q:['Thirty-four years old and it will still embarrass you.','Older than my kid brother. Meaner, too.'],w:'Must have been the wind.',l:'They do not build them like this now. Lucky for you.'},
 {id:'ray',n:'Ray Santos',look:['#c98f63','#1b1412','pomp','#c3202c','shades'],m:'seraph',c:1,e:'b352',up:['ex2','in32','c32','r39','t1','tr4'],sk:.8,cash:340,rep:35,q:['Look all you want. Looking is free.','That paint cost more than your whole car.'],w:'You scratched my pride, not my paint.',l:'Smile, amigo. You were in the picture, way in back.'},
 {id:'gail',n:'Gail Whitcomb',look:['#eec3a0','#f0d890','pony','#1ba3a0',''],m:'buckeye',c:7,e:'w388',up:['ex2','in4','c4x','cam1','r39','t1','tr4'],sk:.84,cash:400,rep:48,q:['Dad owns the dealership. I own the time slips.','You look like fourteen-nine. Am I close?'],w:'Write that one down. I will be.',l:'Consistency. That is the whole trick.'},
 {id:'cleve',n:'Cleveland Marsh',look:['#6e4429','#15100e','flat','#e5641f','shades'],m:'whistler',c:11,e:'h391',up:['ex2','in4','c4x','cam2','ig1','r39','t2','s3','tr4','bk2'],sk:.88,road:1,cash:480,rep:62,q:['Back from two years overseas. Been thinking about this road.','I like the turn by the water tower. You will not.'],w:'All right, all right. You can drive.',l:'Breathe out in the corners. It helps.'},
 {id:'hank',n:'Hank Tolliver',look:['#e3a67c','#8d8d8d','cap','#2f6f45','beard'],m:'cavalcade',c:4,e:'b432',up:['ex3','in24','c24','cam2','ig1','r43','t3','s2','ta3'],sk:.86,cash:620,rep:78,q:['I have been doing this since before you could reach the pedals.','Cutouts are open. Cover your ears.'],w:'Hm. Kid can wrench.',l:'Old age and treachery, son.'},
 {id:'vivian',n:'Vivian Cho',look:['#efc6a0','#17120f','flip','#6a2a62','shades'],m:'sparrow',c:9,e:'k364',up:['ex2','in4','c4x','cam2','hd1','ig2','r39','t2','s3','tr4c','bk2'],sk:.93,road:1,cash:750,rep:95,q:['I did the maths on your car. It was a short sum.','State college, engineering. This is my lab.'],w:'I will need to revise my model.',l:'As calculated.'},
 {id:'brock',n:'Brock Halloran',look:['#f0c19c','#d6a13d','crew','#eef0ec','shades'],m:'thunder',c:5,e:'w444',up:['ex3','in24','c24','cam3','hd1','ig2','r43','t3','s2','tr4c'],sk:.91,cash:1000,rep:115,q:['Brand new, paid for, and pointed at you.','I run second in this town. I do not plan to run third.'],w:'You better beat her, then. Somebody should.',l:'Back of the line, sport.'},
 {id:'duchess',n:'Dolores "Duchess" Vance',look:['#e9bb96','#e8e6e2','bee','#23252b','scarf'],m:'nightjar',c:4,e:'k418',up:['ex3','in24','c24','cam2','hd1','ig2','r39','t2','s3','tr4c','bk2'],sk:.94,cash:2000,rep:140,q:['Every summer somebody asks. Every fall I drive them home.','The strip first, sweetheart. Then the road. Then the pink slip.'],w:'Take care of her. She pulls left when she is sad.',l:'Next summer, sweetheart.'}
];
const RANKS=[[0,'New in town'],[12,'Familiar face'],[30,'Street regular'],[55,'Hot shoe'],[90,'Local legend'],[140,'Contender'],[999,'Queen-beater']];
const JOBS={engine:3,intake:1,carb:1,cam:2.5,heads:2.5,exhaust:1.5,ign:.5,trans:2.5,rear:2,tires:.5,shocks:1.5,brakes:1};
