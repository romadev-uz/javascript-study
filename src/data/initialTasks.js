/* ================================================================
   JS Start — initialTasks.js
   3 ta amaliy vazifa (practice tasks)
   ================================================================ */

export const initialTasks = [
  /* ----------------------------------------------------------------
     VAZIFA 1: Salomlashadigan funksiya
     ---------------------------------------------------------------- */
  {
    id:          'task-hello-function',
    lessonId:    'js-intro',
    title:       'Salomlashadigan funksiya yozing',
    description: 'Ism qabul qilib, salom beruvchi funksiya yarating. Funksiya "Salom, [ism]! JavaScript bilan tanishuvingiz muborak." formatida matn qaytarishi kerak.',
    difficulty:  'Beginner',
    order:       1,
    status:      'published',
    hint:        'function salom(ism) { return `Salom, ${ism}!`; } — template literal (backtick) ishlatishni unutmang.',
    starterCode: `// salom() funksiyasini yozing
// U ism qabul qilib, salom xabarini qaytarsin

function salom(ism) {
  // Bu yerga kod yozing
  
}

// Test qiling:
console.log(salom("Ali"));
// Kutilgan natija: Salom, Ali! JavaScript bilan tanishuvingiz muborak.`,
    checkType:   'contains',  // output 'Salom,' va 'muborak' so'zlarini o'z ichiga olishi kerak
    checkRules: {
      mustContain: ['Salom,', 'muborak'],
    },
    createdAt:   '2026-01-01T00:00:00.000Z',
    updatedAt:   '2026-01-01T00:00:00.000Z',
  },

  /* ----------------------------------------------------------------
     VAZIFA 2: Juft yoki toq
     ---------------------------------------------------------------- */
  {
    id:          'task-even-odd',
    lessonId:    'variables',
    title:       'Son juft yoki toqligini aniqlang',
    description: 'Berilgan sonni juft yoki toqligini aniqlash uchun funksiya yozing. Funksiya son juft bo\'lsa "juft", toq bo\'lsa "toq" deb qaytarsin.',
    difficulty:  'Beginner',
    order:       2,
    status:      'published',
    hint:        '% (modulus) operatoridan foydalaning: son % 2 === 0 bo\'lsa juft, aks holda toq.',
    starterCode: `// juftToq() funksiyasini yozing
// Son juft bo'lsa "juft", toq bo'lsa "toq" qaytarsin

function juftToq(son) {
  // Bu yerga kod yozing
  
}

// Test qiling:
console.log(juftToq(4));  // juft
console.log(juftToq(7));  // toq
console.log(juftToq(0));  // juft`,
    checkType:   'contains',
    checkRules: {
      mustContain: ['juft', 'toq'],
    },
    createdAt:   '2026-01-01T00:00:00.000Z',
    updatedAt:   '2026-01-01T00:00:00.000Z',
  },

  /* ----------------------------------------------------------------
     VAZIFA 3: Massivdan eng katta son
     ---------------------------------------------------------------- */
  {
    id:          'task-max-number',
    lessonId:    null,  // Standalone task (hali darsga biriktirilmagan)
    title:       'Massivdan eng katta sonni toping',
    description: 'Berilgan sonlar massividan eng katta sonni topib qaytaradigan funksiya yozing.',
    difficulty:  'Beginner',
    order:       3,
    status:      'published',
    hint:        'Math.max(...massiv) yoki for loop ishlatishingiz mumkin. Yoki reduce() metodi bilan ham qilsa bo\'ladi.',
    starterCode: `// engKatta() funksiyasini yozing
// Massivdagi eng katta sonni qaytarsin

function engKatta(sonlar) {
  // Bu yerga kod yozing
  
}

// Test qiling:
console.log(engKatta([3, 7, 2, 9, 1]));  // 9
console.log(engKatta([100, 50, 200]));     // 200
console.log(engKatta([-1, -5, -2]));      // -1`,
    checkType:   'contains',
    checkRules: {
      mustContain: ['9', '200', '-1'],
    },
    createdAt:   '2026-01-01T00:00:00.000Z',
    updatedAt:   '2026-01-01T00:00:00.000Z',
  },
];
