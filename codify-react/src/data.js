export const MENTORS=[
  {id:'aziz',name:'Aziz Karimov',role:'Frontend Mentor',exp:'6 yil tajriba',bio:'Ex-Yandex frontend muhandisi. React va performance optimizatsiyasi bo\'yicha mutaxassis.',tags:['React','TypeScript','Next.js']},
  {id:'dilnoza',name:'Dilnoza Yusupova',role:'Python / Backend Mentor',exp:'7 yil tajriba',bio:'Ex-Uzum backend jamoasi rahbari. Django, REST API va mikroservislar bo\'yicha ekspert.',tags:['Python','Django','PostgreSQL']},
  {id:'sardor',name:'Sardor Tursunov',role:'Mobile Development Mentor',exp:'5 yil tajriba',bio:'Flutter va native mobile loyihalarda ishlagan. 30+ ilova Play Store\'da.',tags:['Flutter','Dart','Firebase']},
  {id:'madina',name:'Madina Ergasheva',role:'IT English Mentor',exp:'8 yil tajriba',bio:'CELA sertifikati bilan. IT sohasi uchun texnik ingliz tilini o\'rgatadi.',tags:['Technical English','IELTS','Grammar']},
  {id:'bobur',name:'Bobur Aliyev',role:'Algoritmlar Mentor',exp:'9 yil tajriba',bio:'ACM ICMC world finalist. Google va LeetCode musobaqalarida sovrindor.',tags:['DSA','C++','Python']},
  {id:'nilufar',name:'Nilufar Saidova',role:'UI/UX Design Mentor',exp:'6 yil tajriba',bio:'Ex-Epam product designer. Figma va design system bo\'yicha maslahatchi.',tags:['Figma','UX Research','Prototyping']}
];

export const COURSES=[
  {id:'frontend',title:'Frontend Pro',cat:'Frontend',level:'Boshlang\'ich → Pro',duration:'6 oy',lessons:15,price:1200000,old:1800000,color:'#6366f1',mentor:'aziz',rating:4.9,students:1240,desc:'HTML, CSS va JavaScript asoslaridan boshlab React bilan real loyihalar yasashgacha to\'liq frontend yo\'li.',cover:'</>',
   modules:[
    {title:'HTML & CSS asoslari',lessons:[
      {id:'fe-1',title:'Veb-saytlar qanday ishlaydi',dur:'18 daq',type:'video',yt:'qz0aGYrrlhU'},
      {id:'fe-2',title:'HTML tuzilishi va semantic teglar',dur:'32 daq',type:'video',yt:'a_iQb1lnAEQ'},
      {id:'fe-3',title:'CSS selektorlar va box model',dur:'41 daq',type:'video',yt:'wRNinF7YQqQ'},
      {id:'fe-4',title:'Flexbox va Grid bilan layout',dur:'38 daq',type:'video',yt:'aEj6k-gi9-s'},
      {id:'fe-5',title:'Vazifa: Landing sahifa yasash',dur:'2 soat',type:'task'}
    ]},
    {title:'JavaScript — dinamika',lessons:[
      {id:'fe-6',title:'O\'zgaruvchilar va ma\'lumot turlari',dur:'28 daq',type:'video',yt:'W6NZfCO5SIk'},
      {id:'fe-7',title:'Funksiyalar va scope',dur:'34 daq',type:'video',yt:'PkZNo7MFNFg'},
      {id:'fe-8',title:'DOM bilan ishlash',dur:'45 daq',type:'video',yt:'5fb2aPlgoys'},
      {id:'fe-9',title:'Event\'lar va interaktivlik',dur:'40 daq',type:'video',yt:'XF1_MlZ5l6M'},
      {id:'fe-10',title:'Mini-test: JavaScript asoslari',dur:'15 daq',type:'quiz'}
    ]},
    {title:'React bilan zamonaviy UI',lessons:[
      {id:'fe-11',title:'Reactga kirish va komponentlar',dur:'52 daq',type:'video',yt:'SqcY0GlETPk'},
      {id:'fe-12',title:'Props va state',dur:'46 daq',type:'video',yt:'S4VH8hddg8c'},
      {id:'fe-13',title:'useEffect va lifecycle',dur:'49 daq',type:'video',yt:'HnXPKtro4SM'},
      {id:'fe-14',title:'API\'dan ma\'lumot olish',dur:'55 daq',type:'video',yt:'qdCHEUaFhBk'},
      {id:'fe-15',title:'Yakuniy loyiha: E-commerce UI',dur:'1 hafta',type:'task'}
    ]}
   ]},
  {id:'python',title:'Python & Backend',cat:'Backend',level:'Boshlang\'ich → Pro',duration:'7 oy',lessons:15,price:1400000,old:2000000,color:'#8b5cf6',mentor:'dilnoza',rating:4.8,students:980,desc:'Python sintaksisidan tortib Django REST API, PostgreSQL va serverga deploy qilishgacha to\'liq backend.',cover:'</>',
   modules:[
    {title:'Python asoslari',lessons:[
      {id:'py-1',title:'Python haqida va muhit o\'rnatish',dur:'22 daq',type:'video',yt:'K5KVEU3aaeQ'},
      {id:'py-2',title:'O\'zgaruvchilar va operatorlar',dur:'30 daq',type:'video',yt:'_uQrJ0TkZlc'},
      {id:'py-3',title:'Shartlar va tsikllar',dur:'36 daq',type:'video',yt:'rfscVS0vtbw'},
      {id:'py-4',title:'Funksiyalar va modullar',dur:'42 daq',type:'video',yt:'eWRfhZUzrAc'},
      {id:'py-5',title:'Vazifa: Kalkulyator CLI',dur:'1 soat',type:'task'}
    ]},
    {title:'OOP va ma\'lumotlar',lessons:[
      {id:'py-6',title:'Class va ob\'ekt',dur:'48 daq',type:'video',yt:'f0TrMH9s-VE'},
      {id:'py-7',title:'Meros va polimorfizm',dur:'44 daq',type:'video',yt:'RSl87lqOXDE'},
      {id:'py-8',title:'Fayllar bilan ishlash',dur:'33 daq',type:'video',yt:'Uh2ebFW8OYM'},
      {id:'py-9',title:'Exception handling',dur:'29 daq',type:'video',yt:'NIWwJbo-9_8'},
      {id:'py-10',title:'Test: OOP tushunchalari',dur:'15 daq',type:'quiz'}
    ]},
    {title:'Django va REST API',lessons:[
      {id:'py-11',title:'Django loyihasini boshlash',dur:'58 daq',type:'video',yt:'rHux0gMZ3Eg'},
      {id:'py-12',title:'Model va migratsiyalar',dur:'51 daq',type:'video',yt:'u1GnZfDw5LU'},
      {id:'py-13',title:'Views va template\'lar',dur:'47 daq',type:'video',yt:'nGIg40xs9e4'},
      {id:'py-14',title:'Django REST Framework',dur:'63 daq',type:'video',yt:'cJveiktaOSQ'},
      {id:'py-15',title:'Yakuniy loyiha: Blog API + Deploy',dur:'1 hafta',type:'task'}
    ]}
   ]},
  {id:'mobile',title:'Mobile (Flutter)',cat:'Mobile',level:'O\'rta → Pro',duration:'5 oy',lessons:12,price:1300000,old:1900000,color:'#22d3ee',mentor:'sardor',rating:4.7,students:560,desc:'Flutter va Dart yordamida bir kod bilan Android va iOS\'ga ilova yasashni o\'rganing.',cover:'</>',
   modules:[
    {title:'Dart va Flutter asoslari',lessons:[
      {id:'mo-1',title:'Dart sintaksisi',dur:'26 daq',type:'video',yt:'JZukfxvc7Mc'},
      {id:'mo-2',title:'Widget tizimi',dur:'38 daq',type:'video',yt:'1xipg02Wu8s'},
      {id:'mo-3',title:'Layout va Row/Column',dur:'42 daq',type:'video',yt:'3kaGC_DrUnw'},
      {id:'mo-4',title:'Vazifa: Profile ekrani',dur:'1 soat',type:'task'}
    ]},
    {title:'State va navigatsiya',lessons:[
      {id:'mo-5',title:'Stateless vs Stateful',dur:'34 daq',type:'video',yt:'BlUd-BAu0DM'},
      {id:'mo-6',title:'Provider va state management',dur:'49 daq',type:'video',yt:'uQuxrZE2dqA'},
      {id:'mo-7',title:'Navigatsiya va routing',dur:'37 daq',type:'video',yt:'yuGaEsLRB38'},
      {id:'mo-8',title:'Test: Flutter asoslari',dur:'15 daq',type:'quiz'}
    ]},
    {title:'Real loyiha',lessons:[
      {id:'mo-9',title:'Firebase bilan auth',dur:'52 daq',type:'video',yt:'rWamixHIKmQ'},
      {id:'mo-10',title:'REST API\'dan ma\'lumot',dur:'46 daq',type:'video',yt:'4hq_Kwu7sgU'},
      {id:'mo-11',title:'Local storage',dur:'33 daq',type:'video',yt:'auspHSmtVII'},
      {id:'mo-12',title:'Yakuniy loyiha: Todo ilovasi',dur:'1 hafta',type:'task'}
    ]}
   ]},
  {id:'english',title:'IT English',cat:'Til',level:'Boshlang\'ich → B1',duration:'4 oy',lessons:12,price:900000,old:1300000,color:'#f97316',mentor:'madina',rating:4.9,students:1530,desc:'Dasturchilar uchun texnik ingliz tili: hujjatlar o\'qish, interview va email yozish.',cover:'En',
   modules:[
    {title:'Grammar foundation',lessons:[
      {id:'en-1',title:'Tenses: Present Simple',dur:'24 daq',type:'video',yt:'2BgjygvZ_vE'},
      {id:'en-2',title:'Past & Future tenses',dur:'29 daq',type:'video',yt:'ld7RqdoRAM0'},
      {id:'en-3',title:'Conditionals',dur:'33 daq',type:'video',yt:'Ljjiw9mC_Cg'},
      {id:'en-4',title:'Vazifa: Texnik email yozish',dur:'1 soat',type:'task'}
    ]},
    {title:'Technical vocabulary',lessons:[
      {id:'en-5',title:'Programming terms',dur:'26 daq',type:'video',yt:'fooBj0nkdak'},
      {id:'en-6',title:'Reading documentation',dur:'35 daq',type:'video',yt:'IpwdY54SaZE'},
      {id:'en-7',title:'Code review phrases',dur:'28 daq',type:'video',yt:'adZ-LYWx95Q'},
      {id:'en-8',title:'Test: Vocabulary',dur:'15 daq',type:'quiz'}
    ]},
    {title:'Speaking & Interview',lessons:[
      {id:'en-9',title:'Self-introduction',dur:'22 daq',type:'video',yt:'aJdA4eD7rkA'},
      {id:'en-10',title:'Technical interview Q&A',dur:'44 daq',type:'video',yt:'0k0Uc9uAJwk'},
      {id:'en-11',title:'Standup va presentation',dur:'31 daq',type:'video',yt:'MsxcpZr1LpM'},
      {id:'en-12',title:'Yakuniy: Mock interview',dur:'1 hafta',type:'task'}
    ]}
   ]},
  {id:'algo',title:'Algoritmlar & DSA',cat:'Algoritm',level:'O\'rta → Pro',duration:'5 oy',lessons:14,price:1100000,old:1600000,color:'#10b981',mentor:'bobur',rating:4.8,students:720,desc:'Ma\'lumotlar tuzilmasi va algoritmlar — interview va musobaqalar uchun mustahkam asos.',cover:'Σ',
   modules:[
    {title:'Big O va asoslar',lessons:[
      {id:'al-1',title:'Time & Space complexity',dur:'30 daq',type:'video',yt:'D6xkbGLQesk'},
      {id:'al-2',title:'Array va String',dur:'36 daq',type:'video',yt:'TQMvBTKn2p0'},
      {id:'al-3',title:'Hashing',dur:'28 daq',type:'video',yt:'FsfRsGFHuv4'},
      {id:'al-4',title:'Vazifa: Two Sum',dur:'1 soat',type:'task'}
    ]},
    {title:'Search & Sort',lessons:[
      {id:'al-5',title:'Binary search',dur:'34 daq',type:'video',yt:'xrMppTpoqdw'},
      {id:'al-6',title:'Bubble & Insertion sort',dur:'32 daq',type:'video',yt:'q1QNyD7pq5U'},
      {id:'al-7',title:'Merge & Quick sort',dur:'48 daq',type:'video',yt:'gcRUIO-8r3U'},
      {id:'al-8',title:'Test: Sorting',dur:'15 daq',type:'quiz'}
    ]},
    {title:'Tree & Graph',lessons:[
      {id:'al-9',title:'Linked List & Stack',dur:'40 daq',type:'video',yt:'N6dOwBde7-M'},
      {id:'al-10',title:'Queue & Deque',dur:'26 daq',type:'video',yt:'A3ZUpyrnCbM'},
      {id:'al-11',title:'Trees va traversal',dur:'52 daq',type:'video',yt:'9RHO6jU--GU'},
      {id:'al-12',title:'Graph BFS & DFS',dur:'55 daq',type:'video',yt:'pcKY4hjDrxk'},
      {id:'al-13',title:'Dynamic programming',dur:'60 daq',type:'video',yt:'oBt53YbR9Kk'},
      {id:'al-14',title:'Yakuniy: LeetCode marathon',dur:'1 hafta',type:'task'}
    ]}
   ]},
  {id:'design',title:'UI/UX Design',cat:'Dizayn',level:'Boshlang\'ich → Pro',duration:'4 oy',lessons:12,price:1000000,old:1500000,color:'#ec4899',mentor:'nilufar',rating:4.7,students:640,desc:'Figma\'da real dizayn tizimlarini qurish, prototyping va user research asoslari.',cover:'◇',
   modules:[
    {title:'Dizayn asoslari',lessons:[
      {id:'ds-1',title:'UI va UX farqi',dur:'20 daq',type:'video',yt:'ODpB9-MCa5s'},
      {id:'ds-2',title:'Rang, tipografika, spacing',dur:'38 daq',type:'video',yt:'c9Wg6Cb_YlU'},
      {id:'ds-3',title:'Figma interfeysi',dur:'34 daq',type:'video',yt:'1SNZRCVNizg'},
      {id:'ds-4',title:'Vazifa: Mobile ekran sketch',dur:'1 soat',type:'task'}
    ]},
    {title:'Components & Systems',lessons:[
      {id:'ds-5',title:'Auto layout',dur:'29 daq',type:'video',yt:'guYN5LaAcS8'},
      {id:'ds-6',title:'Variants va components',dur:'41 daq',type:'video',yt:'bnoPAezI6cw'},
      {id:'ds-7',title:'Design tokens',dur:'26 daq',type:'video',yt:'lsgVRCJ4fko'},
      {id:'ds-8',title:'Test: Design system',dur:'15 daq',type:'quiz'}
    ]},
    {title:'Prototype & Handoff',lessons:[
      {id:'ds-9',title:'Prototyping va interaction',dur:'44 daq',type:'video',yt:'1ucLq6JTxac'},
      {id:'ds-10',title:'User testing',dur:'33 daq',type:'video',yt:'3d485x50VHI'},
      {id:'ds-11',title:'Developer handoff',dur:'28 daq',type:'video',yt:'ALkqhXv0GPk'},
      {id:'ds-12',title:'Yakuniy: App UI kit',dur:'1 hafta',type:'task'}
    ]}
   ]}
];

export const TASKS=[
  {id:'t1',course:'frontend',title:'Landing sahifa yasash',deadline:'7 dekabr',status:'pending',points:10},
  {id:'t2',course:'frontend',title:'E-commerce UI yakuniy loyiha',deadline:'28 dekabr',status:'pending',points:30},
  {id:'t3',course:'python',title:'Kalkulyator CLI dasturi',deadline:'10 dekabr',status:'submitted',points:10},
  {id:'t4',course:'python',title:'Blog API + Deploy',deadline:'30 dekabr',status:'pending',points:30},
  {id:'t5',course:'english',title:'Texnik email yozish',deadline:'9 dekabr',status:'graded',points:9},
  {id:'t6',course:'algo',title:'Two Sum masalasi',deadline:'12 dekabr',status:'graded',points:10},
  {id:'t7',course:'design',title:'Mobile ekran sketch',deadline:'11 dekabr',status:'pending',points:10},
  {id:'t8',course:'mobile',title:'Profile ekrani',deadline:'14 dekabr',status:'submitted',points:10}
];

export const TESTIMONIALS=[
  {name:'Jasur Tursunov',role:'Frontend Developer, Uzum',text:'Frontend Pro kursidan keyin birinchi ishimni oldim. Mentor juda mas\'ul edi va har bir vazifani batafsil tahlil qildi.',stars:5},
  {name:'Kamola Rashidova',role:'Junior Backend, Anorbank',text:'Python kursini noldan boshladim. 7 oydan so\'ng backend bo\'yicha Junior lavozimiga ishga joylashdim. Tavsiya qilaman!',stars:5},
  {name:'Aziz Saidov',role:'Flutter Developer, freelance',text:'Mobile kurs loyihaga yo\'naltirilgan. Yakuniy loyihamni Play Store\'ga qo\'ydim va hozir freelance qilayapman.',stars:5}
];

export const FAQS=[
  {q:'Kurslarga kirish uchun boshlang\'ich bilim kerakmi?',a:'Yo\'q. Aksariyat kurslar noldan boshlanadi. Faqat algoritmlar va mobile kurslarida asosiy dasturlash bilimi foydali bo\'ladi.'},
  {q:'Darslar qanday formatda o\'tiladi?',a:'Har bir dars video yozuv, amaliy vazifa va mentor bilan haftalik live session dan iborat. Siz o\'z sur\'atingizda o\'qishingiz mumkin.'},
  {q:'To\'lovni bo\'lib-bo\'lib qilsa bo\'ladimi?',a:'Ha. Click va Payme orqali oylik to\'lov mavjud. Shuningdek bir martalik to\'lashda 20% gacha chegirma beriladi.'},
  {q:'Kursni tugatgandan keyin sertifikat berasizmi?',a:'Ha. Kursning 80% dan ko\'prog\'ini bajargan va yakuniy loyihani himoya qilgan o\'quvchilarga rasmiy sertifikat beriladi.'},
  {q:'Kursdan keyin ish bilan ta\'minlaysizmi?',a:'Eng yaxshi o\'quvchilarni bizning hamkor kompaniyalarimizga (Uzum, Anorbank, Epam) tavsiya qilamiz. To\'liq kafolat bermaymiz, lekin portfolio va interview\'ga tayyorlaymiz.'}
];

export const STATS={courses:6,students:3200,mentors:14,hours:1240};
