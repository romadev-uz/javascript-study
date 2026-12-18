/* ================================================================
   JS Start — initialLessons.js
   2 ta to'liq dars + 4 ta "coming soon" (locked) darslar.
   Admin panel orqali yangi darslar qo'shilishi mumkin.
   
   Lesson data modeli keyinchalik backend jadvaliga to'liq mos keladi:
   users, lessons, quizzes, practice_tasks
   ================================================================ */

export const initialLessons = [
  /* ----------------------------------------------------------------
     DARS 1: JavaScript nima va console.log()
     Status: published (to'liq)
     ---------------------------------------------------------------- */
  {
    id:               'js-intro',
    title:            'JavaScript nima?',
    slug:             'javascript-nima',
    category:         'JavaScript Basics',
    difficulty:       'Beginner',
    duration:         10,
    shortDescription: 'JavaScript — brauzer tilini o\'rganing va birinchi console.log() yozing.',
    status:           'published',
    order:            1,
    quizId:           'quiz-js-intro',
    taskIds:          ['task-hello-function'],
    videoUrl:         '',
    videoThumbnail:   '',
    createdAt:        '2026-01-01T00:00:00.000Z',
    updatedAt:        '2026-01-01T00:00:00.000Z',

    /* Dars kontenti — bloklar ketma-ketligi */
    content: [
      {
        type: 'heading',
        text: 'JavaScript nima?',
      },
      {
        type: 'paragraph',
        text: 'JavaScript — bu brauzerda ishlaydigan dasturlash tili. HTML sahifaning tuzilishini, CSS esa uning ko\'rinishini belgilaydi. JavaScript esa sahifaga harakat va interaktivlik beradi.',
      },
      {
        type: 'highlight',
        variant: 'info',
        title: '💡 Qiziqarli fakt',
        text: 'JavaScript 1995-yilda Brendan Eich tomonidan atigi 10 kunda yaratilgan. Bugun u dunyoning eng mashhur dasturlash tillaridan biri hisoblanadi.',
      },
      {
        type: 'paragraph',
        text: 'Web dasturlashda 3 asosiy texnologiya mavjud:',
      },
      {
        type: 'list',
        items: [
          '🏗️ HTML — sahifaning skeleti (tuzilishi)',
          '🎨 CSS — sahifaning ko\'rinishi va uslubi',
          '⚡ JavaScript — sahifaning "miyasi", mantiq va interaktivlik',
        ],
      },
      {
        type: 'heading',
        text: 'console.log() nima?',
      },
      {
        type: 'paragraph',
        text: 'console.log() — bu JavaScript\'da eng ko\'p ishlatiladigan funksiya. U brauzerning konsoliga (DevTools > Console) xabar chiqaradi. Dasturchilar uni kod tekshirish (debugging) uchun keng qo\'llaydi.',
      },
      {
        type: 'code',
        label: 'Birinchi JavaScript kodi',
        language: 'javascript',
        code: `// Bu sizning birinchi JavaScript kodingiz!
console.log("Salom, dunyo!");
// Natija: Salom, dunyo!

console.log(42);
// Natija: 42

console.log(true);
// Natija: true`,
      },
      {
        type: 'highlight',
        variant: 'remember',
        title: '🧠 Eslab qoling',
        text: 'console.log() ichiga istalgan narsa yoza olasiz: matn (qo\'shtirnoq ichida), son, hisob natijalari. Bu funksiya faqat konsolda ko\'rsatadi — sahifada hech narsa o\'zgarmaydi.',
      },
      {
        type: 'heading',
        text: 'JavaScript\'ni qayerda yozamiz?',
      },
      {
        type: 'paragraph',
        text: 'Hozircha brauzer konsolidan foydalanamiz. F12 tugmasini bosib "Console" bo\'limini oching va JavaScript yozing. Keyinchalik .js fayllar yaratib, HTML ichiga ulaymiz.',
      },
      {
        type: 'code',
        label: 'Bir nechta chiqish',
        language: 'javascript',
        code: `console.log("JavaScript — kuchli til!");
console.log("Bugun birinchi qadam boshdim.");
console.log("Mening yashim:", 20);
console.log("Dasturchi bo'laman:", true);`,
      },
      {
        type: 'highlight',
        variant: 'practice',
        title: '🏋️ Amalda sinab ko\'ring',
        text: 'Quyidagi code editor\'da console.log() yordamida o\'z ismingizni chiqaring. Keyin "Ishga tushirish" tugmasini bosing!',
      },
    ],

    /* Kod editor uchun boshlang'ich kod */
    starterCode: `// Ismingizni console.log() bilan chiqaring
console.log("Sizning ismingiz nima?");

// Misol:
console.log("Salom! Men JavaScript o'rganmoqdaman.");`,
  },

  /* ----------------------------------------------------------------
     DARS 2: let, const va Data Types
     Status: published (to'liq)
     ---------------------------------------------------------------- */
  {
    id:               'variables',
    title:            'let, const va Ma\'lumot Turlari',
    slug:             'let-const-va-malumot-turlari',
    category:         'JavaScript Basics',
    difficulty:       'Beginner',
    duration:         15,
    shortDescription: 'O\'zgaruvchilar (let, const) va JavaScript\'dagi asosiy ma\'lumot turlarini o\'rganing.',
    status:           'published',
    order:            2,
    quizId:           'quiz-variables',
    taskIds:          ['task-even-odd'],
    videoUrl:         '',
    videoThumbnail:   '',
    createdAt:        '2026-01-01T00:00:00.000Z',
    updatedAt:        '2026-01-01T00:00:00.000Z',

    content: [
      {
        type: 'heading',
        text: 'O\'zgaruvchi nima?',
      },
      {
        type: 'paragraph',
        text: 'O\'zgaruvchi — bu ma\'lumotni saqlaydigan "quti". Xuddi hayotda nomli qutiga biror narsa solib qo\'yganingiz kabi, dasturlashda ham o\'zgaruvchiga qiymat berib, keyinchalik foydalanasiz.',
      },
      {
        type: 'code',
        label: 'O\'zgaruvchi e\'lon qilish',
        language: 'javascript',
        code: `let ism = "Ali";
const yil = 2026;

console.log(ism);  // Ali
console.log(yil);  // 2026`,
      },
      {
        type: 'heading',
        text: 'let vs const',
      },
      {
        type: 'paragraph',
        text: 'JavaScript\'da o\'zgaruvchi yaratishning asosiy ikki usuli bor:',
      },
      {
        type: 'code',
        label: 'let — o\'zgartirilishi mumkin',
        language: 'javascript',
        code: `let ichimlik = "choy";
console.log(ichimlik); // choy

ichimlik = "qahva";
console.log(ichimlik); // qahva — o'zgartirildi!`,
      },
      {
        type: 'code',
        label: 'const — o\'zgartirib bo\'lmaydi',
        language: 'javascript',
        code: `const tugilganYil = 2005;
console.log(tugilganYil); // 2005

// tugilganYil = 2006; // ❌ Xato! const o'zgartirilmaydi`,
      },
      {
        type: 'highlight',
        variant: 'info',
        title: '💡 Qachon nimani ishlating?',
        text: 'Agar qiymat keyinchalik o\'zgarishi mumkin bo\'lsa — let. Agar qiymat o\'zgarmaydigan bo\'lsa (matematik sabitlar, konfiguratsiya) — const. Amalda ko\'pincha const afzal.',
      },
      {
        type: 'heading',
        text: 'Ma\'lumot turlari (Data Types)',
      },
      {
        type: 'paragraph',
        text: 'JavaScript\'da 7 ta asosiy ma\'lumot turi mavjud:',
      },
      {
        type: 'code',
        label: 'Barcha asosiy turlar',
        language: 'javascript',
        code: `// 1. String — matn
let ism = "Sardor";
let xabar = 'Salom!';
let ibora = \`Assalomu alaykum, \${ism}!\`;

// 2. Number — son
let yosh = 20;
let narx = 9.99;

// 3. Boolean — ha/yo'q
let loginQilgan = true;
let adminMi = false;

// 4. null — qasddan bo'sh
let foydalanuvchi = null;

// 5. undefined — hali berilmagan
let natija;
console.log(natija); // undefined

// 6. Array — ro'yxat
let texnologiyalar = ["HTML", "CSS", "JavaScript"];

// 7. Object — obyekt
let dasturchi = {
  ism: "Kamol",
  yosh: 25,
  biladi: ["HTML", "CSS", "JS"]
};`,
      },
      {
        type: 'highlight',
        variant: 'remember',
        title: '🧠 Eslab qoling',
        text: 'typeof operatori yordamida o\'zgaruvchi turini tekshirish mumkin: typeof "salom" → "string", typeof 42 → "number", typeof true → "boolean".',
      },
      {
        type: 'code',
        label: 'typeof operatori',
        language: 'javascript',
        code: `console.log(typeof "Salom");     // string
console.log(typeof 42);          // number
console.log(typeof true);        // boolean
console.log(typeof undefined);   // undefined
console.log(typeof null);        // object (JS'dagi tarixiy xato)
console.log(typeof []);          // object
console.log(typeof {});          // object`,
      },
      {
        type: 'highlight',
        variant: 'practice',
        title: '🏋️ Amalda sinab ko\'ring',
        text: 'O\'zingiz haqingizda: ism, yosh, o\'rganayotgan mavzu va ishlayaptimi (boolean) — bularni o\'zgaruvchilarga yozib, console.log() bilan chiqaring!',
      },
    ],

    starterCode: `// O'z ma'lumotlaringizni to'ldiring
let ism = ""; // Ismingiz
let yosh = 0; // Yoshingiz
const mavzu = "JavaScript"; // O'rganayotgan mavzu
let asidaEdim = true; // Siz haqingizda biror boolean

console.log("Ism:", ism);
console.log("Yosh:", yosh);
console.log("Mavzu:", mavzu);
console.log("Asida edim:", asidaEdim);`,
  },

  /* ----------------------------------------------------------------
     COMING SOON DARSLAR (Locked — admin panel orqali to'ldiriladi)
     ---------------------------------------------------------------- */
  {
    id:               'conditions',
    title:            'Shart operatorlari (if/else)',
    slug:             'shart-operatorlari',
    category:         'JavaScript Basics',
    difficulty:       'Beginner',
    duration:         12,
    shortDescription: 'if, else if, else — dasturga qaror qilishni o\'rgating.',
    status:           'draft',   // ← locked
    order:            3,
    quizId:           null,
    taskIds:          [],
    videoUrl:         '',
    videoThumbnail:   '',
    content:          [],
    starterCode:      '',
    createdAt:        '2026-01-01T00:00:00.000Z',
    updatedAt:        '2026-01-01T00:00:00.000Z',
  },
  {
    id:               'functions',
    title:            'Funksiyalar',
    slug:             'funksiyalar',
    category:         'JavaScript Basics',
    difficulty:       'Beginner',
    duration:         18,
    shortDescription: 'Qayta ishlatiladigan kod bloklarini — funksiyalarni yozishni o\'rganing.',
    status:           'draft',
    order:            4,
    quizId:           null,
    taskIds:          [],
    videoUrl:         '',
    videoThumbnail:   '',
    content:          [],
    starterCode:      '',
    createdAt:        '2026-01-01T00:00:00.000Z',
    updatedAt:        '2026-01-01T00:00:00.000Z',
  },
  {
    id:               'arrays',
    title:            'Massivlar (Arrays)',
    slug:             'massivlar',
    category:         'Arrays & Objects',
    difficulty:       'Beginner',
    duration:         20,
    shortDescription: 'Ma\'lumotlar to\'plamini massivlarda saqlash va boshqarishni o\'rganing.',
    status:           'draft',
    order:            5,
    quizId:           null,
    taskIds:          [],
    videoUrl:         '',
    videoThumbnail:   '',
    content:          [],
    starterCode:      '',
    createdAt:        '2026-01-01T00:00:00.000Z',
    updatedAt:        '2026-01-01T00:00:00.000Z',
  },
  {
    id:               'dom',
    title:            'DOM bilan ishlash',
    slug:             'dom-bilan-ishlash',
    category:         'DOM',
    difficulty:       'Intermediate',
    duration:         25,
    shortDescription: 'JavaScript yordamida HTML elementlarni topish va o\'zgartirish.',
    status:           'draft',
    order:            6,
    quizId:           null,
    taskIds:          [],
    videoUrl:         '',
    videoThumbnail:   '',
    content:          [],
    starterCode:      '',
    createdAt:        '2026-01-01T00:00:00.000Z',
    updatedAt:        '2026-01-01T00:00:00.000Z',
  },
];
