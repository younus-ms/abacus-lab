// ==========================================================================
// المحطات 60–64: الجذور — الجذر التربيعي بأزواج الخانات، والتكعيبي بالفرق
// (3a²d + 3ad² + d³). المعداد بيوصل صفر، والجذر بيتجمّع في السجل.
// ==========================================================================
(function () {
  var LAB = window.LAB, F = LAB.f, S = LAB.SRC;

  LAB.define(F.root({
    num: 60, cat: 'root', kind: 'soroban', rods: 5, n: 169, order: 2,
    title: { ar: 'الجذر التربيعي: √169', en: 'Square root: √169' },
    sub: { ar: 'نقسّم العدد لأزواج من اليمين: 1 | 69. أول خانة جذر = 1، وبنطرح مربّعها من المئات (100).',
           en: 'Split the number into pairs from the right: 1 | 69. The first root digit is 1, and its square is subtracted from the hundreds (100).' },
    brief: { ar: 'المعداد على 169. اطرح 100 (مربّع الخانة الأولى)، وبعدها اطرح 69 = (20 + 3) × 3. المعداد يوصل صفر، والجذر 13.',
             en: 'The abacus shows 169. Subtract 100 (the first digit squared), then subtract 69 = (20 + 3) × 3. The abacus reaches zero and the root is 13.' },
    fact: { ar: 'كل خانة في الجذر بتيجي من زوج خانات في العدد، والقاعدة (20 × الجذر + d) × d هي اللي بتحدد الخانة.',
            en: 'Each root digit comes from one pair of digits, and (20 × root + d) × d fixes which digit it is.' },
    src: S.sqrt,
    taskNote: { ar: 'الطرح الأول من خانة المئات، والتاني من الآحاد والعشرات.', en: 'The first subtraction is on the hundreds, the second on units and tens.' }
  }));

  LAB.define(F.root({
    num: 61, cat: 'root', kind: 'soroban', rods: 6, n: 2304, order: 2,
    title: { ar: '√2304', en: '√2304' },
    sub: { ar: 'أزواج: 23 | 04. أكبر مربّع في 23 هو 16 (4²)، فبنطرح 1600. الباقي 704 = (80 + 8) × 8.',
           en: 'Pairs: 23 | 04. The largest square inside 23 is 16 (4²), so we subtract 1600. What remains is 704 = (80 + 8) × 8.' },
    brief: { ar: 'من 2304: اطرح 1600، وبعدها 704. الجذر 48.',
             en: 'From 2304: subtract 1600, then 704. The root is 48.' },
    fact: { ar: 'الجذر التربيعي على المعداد بيستخدم نفس قواعد الطرح، فمفيش قاعدة جديدة — بس ترتيب مختلف.',
            en: 'Square roots on an abacus use the same subtraction rules: no new rule, just a different order.' },
    src: S.sqrt,
    taskNote: { ar: 'الخانة الأولى 4 (16 من 23)، والتانية 8 (88 × 8 = 704).', en: 'First digit 4 (16 out of 23), second 8 (88 × 8 = 704).' }
  }));

  LAB.define(F.root({
    num: 62, cat: 'root', kind: 'soroban', rods: 6, n: 5625, order: 2,
    title: { ar: '√5625', en: '√5625' },
    sub: { ar: 'أزواج: 56 | 25. أكبر مربّع في 56 هو 49 (7²)، فبنطرح 4900. الباقي 725 = (140 + 5) × 5.',
           en: 'Pairs: 56 | 25. The largest square inside 56 is 49 (7²), so we subtract 4900. What remains is 725 = (140 + 5) × 5.' },
    brief: { ar: 'من 5625: اطرح 4900، وبعدها 725. الجذر 75 — وده مربّع كامل ينتهي بـ 25.',
             en: 'From 5625: subtract 4900, then 725. The root is 75 — a perfect square ending in 25.' },
    fact: { ar: 'أي عدد بينتهي بـ 25 وبيبقى مربّع كامل، جذره بينتهي بـ 5. المعداد بيكشف ده من غير تخمين.',
            en: 'Any perfect square ending in 25 has a root ending in 5, and the abacus finds it without guessing.' },
    src: S.sqrt,
    taskNote: { ar: 'خانتين جذر: 7 و5.', en: 'Two root digits: 7 and 5.' }
  }));

  LAB.define(F.root({
    num: 63, cat: 'root', kind: 'soroban', rods: 5, n: 3375, order: 3,
    title: { ar: 'الجذر التكعيبي: ∛3375', en: 'Cube root: ∛3375' },
    sub: { ar: 'مجموعات تلاتية: 3 | 375. أول خانة 1 (1³ = 1)، فبنطرح 1000. الباقي 2375 = 3a²d + 3ad² + d³ عند a=10 وd=5.',
           en: 'Groups of three: 3 | 375. The first digit is 1 (1³ = 1), so we subtract 1000. What remains is 2375 = 3a²d + 3ad² + d³ with a=10, d=5.' },
    brief: { ar: 'من 3375: اطرح 1000، وبعدها 2375. الجذر 15.',
             en: 'From 3375: subtract 1000, then 2375. The root is 15.' },
    fact: { ar: 'الفرق بين مكعّبين متتاليين هو 3a²d + 3ad² + d³، وده اللي بيخلي الجذر التكعيبي ممكن بالطرح بس.',
            en: 'The gap between consecutive cubes is 3a²d + 3ad² + d³, which is what makes a cube root reachable by subtraction alone.' },
    src: S.cbrt,
    taskNote: { ar: 'المجموعة الأولى من خانة الآلاف، والتانية من المئات.', en: 'The first group starts at the thousands, the second at the hundreds.' }
  }));

  LAB.define(F.root({
    num: 64, cat: 'root', kind: 'soroban', rods: 6, n: 9261, order: 3,
    title: { ar: '∛9261', en: '∛9261' },
    sub: { ar: 'مجموعات: 9 | 261. أول خانة 2 (8)، فبنطرح 8000. الباقي 1261 = 3 × 400 + 3 × 20 + 1.',
           en: 'Groups: 9 | 261. The first digit is 2 (8), so we subtract 8000. What remains is 1261 = 3 × 400 + 3 × 20 + 1.' },
    brief: { ar: 'من 9261: اطرح 8000، وبعدها 1261. الجذر 21.',
             en: 'From 9261: subtract 8000, then 1261. The root is 21.' },
    fact: { ar: 'زي الجذر التربيعي، الجذر التكعيبي بيخلص لما المعداد يوصل صفر بالظبط. لو مفيش صفر، العدد مش مكعّب كامل.',
            en: 'Like the square root, a cube root ends when the abacus hits zero exactly. If it does not, the number is not a perfect cube.' },
    src: S.cbrt,
    taskNote: { ar: 'خانتين جذر: 2 و1.', en: 'Two root digits: 2 and 1.' }
  }));
})();
