/* ================================================================
   JS Start — initialQuizzes.js
   2 ta dars uchun mini-testlar
   ================================================================ */

export const initialQuizzes = [
  /* ----------------------------------------------------------------
     DARS 1 QUIZI: JavaScript nima va console.log()
     ---------------------------------------------------------------- */
  {
    id:           'quiz-js-intro',
    lessonId:     'js-intro',
    title:        'JavaScript asoslarini tekshiring',
    passingScore: 60,  // 60% dan o'tsa completed
    questions: [
      {
        id:       'q1-intro',
        question: 'JavaScript asosan nima uchun ishlatiladi?',
        options: [
          'Sahifaga interaktivlik va mantiq qo\'shish uchun',
          'Sahifa tuzilishini yaratish uchun',
          'Sahifani chiroyli ko\'rinishga keltirish uchun',
          'Server bilan aloqa o\'rnatish uchun',
        ],
        correctIndex: 0,
        explanation: 'JavaScript web sahifaga interaktivlik beradi. HTML — tuzilish, CSS — ko\'rinish, JavaScript — mantiq va harakat.',
      },
      {
        id:       'q2-intro',
        question: 'console.log() funksiyasi nima qiladi?',
        options: [
          'Brauzer konsoliga ma\'lumot chiqaradi',
          'Sahifaga matn yozadi',
          'Pop-up oyna ochadi',
          'Kodning tezligini o\'lchaydi',
        ],
        correctIndex: 0,
        explanation: 'console.log() brauzerning Developer Tools > Console bo\'limiga ma\'lumot chiqaradi. Sahifada hech narsa ko\'rinmaydi.',
      },
      {
        id:       'q3-intro',
        question: 'Brauzer konsolini qaysi tugma orqali ochasiz?',
        options: [
          'F12',
          'Ctrl + P',
          'F5',
          'Alt + Tab',
        ],
        correctIndex: 0,
        explanation: 'F12 brauzerning Developer Tools\'ini ochadi. Undan console bo\'limini tanlang.',
      },
      {
        id:       'q4-intro',
        question: 'Quyidagi kod qanday natija beradi?\nconsole.log(5 + 3);',
        options: [
          '8',
          '"5 + 3"',
          'undefined',
          'Error',
        ],
        correctIndex: 0,
        explanation: 'console.log() ichidagi matematik amallar hisob-kitob qilinadi. 5 + 3 = 8.',
      },
    ],
  },

  /* ----------------------------------------------------------------
     DARS 2 QUIZI: let, const va Data Types
     ---------------------------------------------------------------- */
  {
    id:           'quiz-variables',
    lessonId:     'variables',
    title:        'O\'zgaruvchilar va ma\'lumot turlarini tekshiring',
    passingScore: 60,
    questions: [
      {
        id:       'q1-vars',
        question: 'let va const o\'rtasidagi asosiy farq nima?',
        options: [
          'let o\'zgartirish mumkin, const esa o\'zgartirish mumkin emas',
          'const faqat sonlar uchun, let matnlar uchun',
          'let eskicha, const yangi usul',
          'Hech qanday farq yo\'q',
        ],
        correctIndex: 0,
        explanation: 'let bilan e\'lon qilingan o\'zgaruvchini keyinchalik o\'zgartirish mumkin. const esa bir marta qiymat berilgach o\'zgarmaydi.',
      },
      {
        id:       'q2-vars',
        question: '"Salom" qanday data type?',
        options: [
          'string',
          'number',
          'boolean',
          'undefined',
        ],
        correctIndex: 0,
        explanation: 'Qo\'shtirnoq ichidagi ma\'lumotlar string (matn) hisoblanadi. Bir yoki ikki qo\'shtirnoq ham ishlatilishi mumkin.',
      },
      {
        id:       'q3-vars',
        question: 'typeof "JavaScript" nima qaytaradi?',
        options: [
          '"string"',
          '"text"',
          '"word"',
          '"undefined"',
        ],
        correctIndex: 0,
        explanation: 'typeof operatori o\'zgaruvchi yoki qiymatning turini string ko\'rinishida qaytaradi. Matnlar "string" turida.',
      },
      {
        id:       'q4-vars',
        question: 'Quyidagi kodda xato bormi?\nconst yil = 2026;\nyil = 2027;',
        options: [
          'Ha, const o\'zgartirish mumkin emas',
          'Yo\'q, to\'g\'ri kod',
          'Ha, lekin faqat runtime\'da',
          'Yo\'q, const faqat object\'lar uchun',
        ],
        correctIndex: 0,
        explanation: 'const bilan e\'lon qilingan o\'zgaruvchiga qayta qiymat berish mumkin emas — JavaScript xato chiqaradi (TypeError).',
      },
      {
        id:       'q5-vars',
        question: 'Quyidagilardan qaysi biri boolean emas?',
        options: [
          '"true"',
          'true',
          'false',
          '!false',
        ],
        correctIndex: 0,
        explanation: '"true" — bu qo\'shtirnoq ichida bo\'lgani uchun string (matn). true va false esa boolean qiymatlar.',
      },
    ],
  },
];
