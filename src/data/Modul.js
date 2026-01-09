export const modulesData = [
  {
    id: 1,
    title: "Kompyuter Asoslari",
    gradient: "from-blue-500 to-cyan-500",
    icon: `<svg class="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path>
    </svg>`,
    lessons: [
      { 
        id: 1, 
        title: "Kompyuter qismlari va ularning vazifasi", 
        duration: "15 daqiqa",
        description: "Kompyuterning asosiy qismlari: protsessor, operativ xotira, qattiq disk, monitor va boshqalar. Har bir qismning vazifasi va ishlash prinsipi.",
        content: `
          <h3 class="text-xl font-bold mb-3">🖥️ Kompyuter Qismlari</h3>
          <div class="space-y-4">
            <div class="bg-white p-4 rounded-lg border-l-4 border-blue-500">
              <h4 class="font-bold text-lg mb-2">1. Protsessor (CPU)</h4>
              <p>Kompyuterning "miyasi" - barcha hisob-kitoblarni bajaradi. Intel Core i5, i7 yoki AMD Ryzen kabi protsessorlar mavjud.</p>
            </div>
            <div class="bg-white p-4 rounded-lg border-l-4 border-green-500">
              <h4 class="font-bold text-lg mb-2">2. Operativ Xotira (RAM)</h4>
              <p>Vaqtinchalik xotira. Ko'proq RAM bo'lsa, kompyuter tezroq ishlaydi. Odatda 8GB yoki 16GB bo'ladi.</p>
            </div>
            <div class="bg-white p-4 rounded-lg border-l-4 border-purple-500">
              <h4 class="font-bold text-lg mb-2">3. Qattiq Disk (HDD/SSD)</h4>
              <p>Barcha ma'lumotlaringiz saqlanadigan joy. SSD tezroq, HDD arzonroq.</p>
            </div>
            <div class="bg-white p-4 rounded-lg border-l-4 border-pink-500">
              <h4 class="font-bold text-lg mb-2">4. Monitor</h4>
              <p>Ekran - siz ko'radigan joy. Full HD (1920x1080) yoki 4K bo'lishi mumkin.</p>
            </div>
          </div>
        `,
        quiz: [
          {
            question: "Kompyuterning 'miyasi' deb nimaga aytiladi?",
            options: ["Monitor", "Protsessor (CPU)", "Klaviatura", "Sichqoncha"],
            correct: 1
          },
          {
            question: "Vaqtinchalik xotira qanday nomlanadi?",
            options: ["HDD", "SSD", "RAM", "CPU"],
            correct: 2
          },
          {
            question: "Qaysi xotira tezroq ishlaydi?",
            options: ["HDD", "SSD", "Floppy Disk", "CD-ROM"],
            correct: 1
          }
        ]
      },
      { 
        id: 2, 
        title: "Sichqoncha bilan ishlash", 
        duration: "10 daqiqa",
        description: "Sichqonchani to'g'ri ushlab ishlash, chap va o'ng tugmalarning vazifasi, drag and drop, double click texnikalari.",
        content: `
          <h3 class="text-xl font-bold mb-3">🖱️ Sichqoncha bilan Ishlash</h3>
          <div class="space-y-4">
            <div class="bg-white p-4 rounded-lg">
              <h4 class="font-bold text-lg mb-2">1. Click (Bosish)</h4>
              <p>Chap tugmani bir marta bosish - elementni tanlash uchun.</p>
            </div>
            <div class="bg-white p-4 rounded-lg">
              <h4 class="font-bold text-lg mb-2">2. Double Click (Ikki marta bosish)</h4>
              <p>Chap tugmani tez-tez ikki marta bosish - fayl yoki dasturni ochish uchun.</p>
            </div>
            <div class="bg-white p-4 rounded-lg">
              <h4 class="font-bold text-lg mb-2">3. Right Click (O'ng tugma)</h4>
              <p>Kontekst menyusini ochish uchun. Ko'p imkoniyatlar beradi.</p>
            </div>
            <div class="bg-white p-4 rounded-lg">
              <h4 class="font-bold text-lg mb-2">4. Drag and Drop</h4>
              <p>Chap tugmani bosib, sudrab, kerakli joyga qo'yish. Fayllarni ko'chirish uchun.</p>
            </div>
          </div>
        `,
        quiz: [
          {
            question: "Fayl yoki dasturni ochish uchun qanday harakat qilish kerak?",
            options: ["Click", "Double Click", "Right Click", "Drag"],
            correct: 1
          },
          {
            question: "Kontekst menyusini ochish uchun qaysi tugmani bosish kerak?",
            options: ["Chap tugma", "O'rta tugma", "O'ng tugma", "Scroll"],
            correct: 2
          }
        ]
      },
      { 
        id: 3, 
        title: "Klaviatura va tezkor yozish", 
        duration: "20 daqiqa",
        description: "10 barmoq usulida yozishni o'rganish, maxsus tugmalar (Ctrl, Alt, Shift), klaviatura yorliqlar.",
        content: `
          <h3 class="text-xl font-bold mb-3">⌨️ Klaviatura va Tezkor Yozish</h3>
          <div class="space-y-4">
            <div class="bg-gradient-to-r from-blue-50 to-purple-50 p-6 rounded-lg">
              <h4 class="font-bold text-xl mb-4">Asosiy Klaviatura Shortcutlari</h4>
                        <div class="grid grid-cols-2 gap-3">
            <div class="flex items-center gap-2 bg-white p-3 rounded-lg">
              <kbd class="px-2 py-1 bg-gray-200 rounded font-mono text-sm">Ctrl+C</kbd>
              <span>Nusxa olish</span>
            </div>
            <div class="flex items-center gap-2 bg-white p-3 rounded-lg">
              <kbd class="px-2 py-1 bg-gray-200 rounded font-mono text-sm">Ctrl+V</kbd>
              <span>Qo'yish</span>
            </div>
            <div class="flex items-center gap-2 bg-white p-3 rounded-lg">
              <kbd class="px-2 py-1 bg-gray-200 rounded font-mono text-sm">Ctrl+X</kbd>
              <span>Kesish</span>
            </div>
            <div class="flex items-center gap-2 bg-white p-3 rounded-lg">
              <kbd class="px-2 py-1 bg-gray-200 rounded font-mono text-sm">Ctrl+Z</kbd>
              <span>Bekor qilish</span>
            </div>
            <div class="flex items-center gap-2 bg-white p-3 rounded-lg">
              <kbd class="px-2 py-1 bg-gray-200 rounded font-mono text-sm">Ctrl+S</kbd>
              <span>Saqlash</span>
            </div>
            <div class="flex items-center gap-2 bg-white p-3 rounded-lg">
              <kbd class="px-2 py-1 bg-gray-200 rounded font-mono text-sm">Alt+Tab</kbd>
              <span>Dasturlar o'rtasida</span>
            </div>
          </div>
        </div>
      </div>
    `,
    quiz: [
      {
        question: "Nusxa olish uchun qaysi tugmalar kombinatsiyasi ishlatiladi?",
        options: ["Ctrl+V", "Ctrl+C", "Ctrl+X", "Ctrl+Z"],
        correct: 1
      },
      {
        question: "Dasturlar o'rtasida o'tish uchun qaysi tugmalar ishlatiladi?",
        options: ["Ctrl+Tab", "Alt+Tab", "Shift+Tab", "Windows+Tab"],
        correct: 1
      }
    ]
  },
  { 
    id: 4, 
    title: "Operatsion tizim (Windows/MacOS)", 
    duration: "25 daqiqa",
    description: "Windows yoki MacOS interfeysini o'rganish, Start menu, dasturlarni ochish va yopish, sozlamalar.",
    content: `
      <h3 class="text-xl font-bold mb-3">💻 Operatsion Tizim</h3>
      <div class="space-y-4">
        <h4 class="font-bold text-lg">Windows 10/11</h4>
        <div class="bg-white p-4 rounded-lg">
          <p class="font-semibold mb-2">Start Menu</p>
          <p>Chap pastki burchakdagi Windows logotipini bosing. Barcha dasturlar shu yerda.</p>
        </div>
        <div class="bg-white p-4 rounded-lg">
          <p class="font-semibold mb-2">File Explorer (Windows + E)</p>
          <p>Fayllarni ko'rish va boshqarish uchun asosiy dastur.</p>
        </div>
        <div class="bg-white p-4 rounded-lg">
          <p class="font-semibold mb-2">Settings (Windows + I)</p>
          <p>Kompyuter sozlamalarini o'zgartirish markazi.</p>
        </div>
      </div>
    `,
    quiz: [
      {
        question: "Windows da fayllarni ko'rish uchun qaysi dastur ishlatiladi?",
        options: ["File Explorer", "Task Manager", "Control Panel", "Registry Editor"],
        correct: 0
      },
      {
        question: "Windows + I tugmalari nimani ochadi?",
        options: ["Internet Explorer", "Settings", "File Explorer", "Task Manager"],
        correct: 1
      }
    ]
  },
  { 
    id: 5, 
    title: "Fayllar va papkalar bilan ishlash", 
    duration: "15 daqiqa",
    description: "Fayl va papka yaratish, o'chirish, nusxa olish, ko'chirish. Fayl turlari va kengaytmalar.",
    content: `
      <h3 class="text-xl font-bold mb-3">📁 Fayllar va Papkalar</h3>
      <div class="space-y-4">
        <div class="bg-gradient-to-r from-green-50 to-blue-50 p-6 rounded-lg">
          <h4 class="font-bold text-lg mb-4">Fayl Turlari</h4>
          <div class="grid grid-cols-2 gap-3">
            <div class="bg-white p-3 rounded">
              <span class="font-mono font-bold text-blue-600">.txt</span> - Matn fayllar
            </div>
            <div class="bg-white p-3 rounded">
              <span class="font-mono font-bold text-blue-600">.docx</span> - Word hujjatlari
            </div>
            <div class="bg-white p-3 rounded">
              <span class="font-mono font-bold text-green-600">.xlsx</span> - Excel jadvallari
            </div>
            <div class="bg-white p-3 rounded">
              <span class="font-mono font-bold text-purple-600">.jpg/.png</span> - Rasmlar
            </div>
            <div class="bg-white p-3 rounded">
              <span class="font-mono font-bold text-red-600">.mp4</span> - Videolar
            </div>
            <div class="bg-white p-3 rounded">
              <span class="font-mono font-bold text-orange-600">.mp3</span> - Musiqa
            </div>
          </div>
        </div>
      </div>
    `,
    quiz: [
      {
        question: "Word hujjatlari qanday kengaytmaga ega?",
        options: [".txt", ".docx", ".pdf", ".xlsx"],
        correct: 1
      },
      {
        question: "O'chirilgan fayllar qayerga ketadi?",
        options: ["Desktop", "Downloads", "Recycle Bin", "Documents"],
        correct: 2
      }
    ]
  }
]
},
{
id: 2,
title: "Microsoft Office",
gradient: "from-green-500 to-emerald-600",
icon: <svg class="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">       <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path>     </svg>,
lessons: [
{
id: 6,
title: "Microsoft Word - Matn muharrirlash",
duration: "30 daqiqa",
description: "Word dasturini o'rganish, matn yozish, tahrirlash, saqlash va chop etish asoslari.",
content: `<h3 class="text-xl font-bold mb-3">📝 Microsoft Word Asoslari</h3>           <div class="space-y-4">             <div class="bg-white p-4 rounded-lg">               <h4 class="font-bold mb-2">Yangi Hujjat Yaratish</h4>               <p>File > New > Blank Document</p>             </div>             <div class="bg-gradient-to-r from-blue-50 to-purple-50 p-6 rounded-lg">               <h4 class="font-bold text-lg mb-4">Asosiy Formatlar</h4>               <div class="space-y-2">                 <div class="flex items-center gap-3">                   <kbd class="px-2 py-1 bg-white rounded font-mono">Ctrl+B</kbd>                   <span><strong>Bold</strong> - Qalin</span>                 </div>                 <div class="flex items-center gap-3">                   <kbd class="px-2 py-1 bg-white rounded font-mono">Ctrl+I</kbd>                   <span><em>Italic</em> - Qiya</span>                 </div>                 <div class="flex items-center gap-3">                   <kbd class="px-2 py-1 bg-white rounded font-mono">Ctrl+U</kbd>                   <span><u>Underline</u> - Tagiga chiziq</span>                 </div>               </div>             </div>           </div>`        ,
quiz: [
{
question: "Matnni qalin qilish uchun qaysi tugmalar kombinatsiyasi ishlatiladi?",
options: ["Ctrl+I", "Ctrl+B", "Ctrl+U", "Ctrl+S"],
correct: 1
},
{
question: "Hujjatni saqlash uchun qaysi tugmalar ishlatiladi?",
options: ["Ctrl+P", "Ctrl+S", "Ctrl+O", "Ctrl+N"],
correct: 1
}
]
},
{
id: 7,
title: "Word - Formatlar va dizayn",
duration: "25 daqiqa",
description: "Matn shriftlari, ranglar, paragraf sozlamalari, ro'yxatlar, jadvallar va rasmlar qo'shish.",
content: `<h3 class="text-xl font-bold mb-3">🎨 Word Formatlar va Dizayn</h3>           <div class="space-y-4">             <div class="bg-white p-4 rounded-lg">               <h4 class="font-bold mb-2">Shrift Tanlash</h4>               <p>Home > Font - Arial, Times New Roman, Calibri</p>               <p class="mt-2">O'lcham: 11-12 oddiy matn uchun</p>             </div>             <div class="bg-white p-4 rounded-lg">               <h4 class="font-bold mb-2">Jadval Qo'shish</h4>               <p>Insert > Table - ustun va qatorlar sonini tanlang</p>             </div>           </div>`        ,
quiz: [
{
question: "Oddiy matn uchun qaysi shrift o'lchami tavsiya etiladi?",
options: ["8-10", "11-12", "14-16", "18-20"],
correct: 1
},
{
question: "Jadval qo'shish uchun qaysi menyu ishlatiladi?",
options: ["Home", "Insert", "Design", "Layout"],
correct: 1
}
]
},
{
id: 8,
title: "Excel - Jadvallar bilan ishlash",
duration: "30 daqiqa",
description: "Excel asoslari, kataklar, qatorlar va ustunlar bilan ishlash, ma'lumotlarni kiritish.",
content: `<h3 class="text-xl font-bold mb-3">📊 Microsoft Excel Asoslari</h3>           <div class="space-y-4">             <div class="bg-gradient-to-r from-green-50 to-blue-50 p-6 rounded-lg">               <h4 class="font-bold text-lg mb-3">Asosiy Tushunchalar</h4>               <div class="space-y-2">                 <p><strong>Katak (Cell):</strong> A1, B2, C5 kabi</p>                 <p><strong>Qator (Row):</strong> Gorizontal - 1, 2, 3...</p>                 <p><strong>Ustun (Column):</strong> Vertikal - A, B, C...</p>               </div>             </div>           </div>`        ,
quiz: [
{
question: "Excel da katak qanday belgilanadi?",
options: ["Faqat raqam", "Faqat harf", "Harf va raqam", "Faqat nom"],
correct: 2
},
{
question: "AutoFill qanday ishlatiladi?",
options: ["Katakni ikki marta bosish", "Katak burchagini sudrab olish", "Ctrl+A", "Delete"],
correct: 1
}
]
},
{
id: 9,
title: "Excel - Formulalar va hisob-kitoblar",
duration: "35 daqiqa",
description: "Excel formulalari: SUM, AVERAGE, MAX, MIN, COUNT va boshqa funksiyalar.",
content: `<h3 class="text-xl font-bold mb-3">🧮 Excel Formulalar</h3>           <div class="space-y-4">             <div class="bg-white p-4 rounded-lg border-l-4 border-green-500">               <h4 class="font-bold mb-2">SUM - Yig'indi</h4>               <code class="bg-gray-100 px-3 py-1 rounded">=SUM(A1:A10)</code>               <p class="mt-2">Barcha raqamlarni qo'shadi</p>             </div>             <div class="bg-white p-4 rounded-lg border-l-4 border-blue-500">               <h4 class="font-bold mb-2">AVERAGE - O'rtacha</h4>               <code class="bg-gray-100 px-3 py-1 rounded">=AVERAGE(B1:B5)</code>               <p class="mt-2">O'rtacha qiymatni hisoblab beradi</p>             </div>           </div>`        ,
quiz: [
{
question: "Excel da formula qanday belgi bilan boshlanadi?",
options: ["+", "-", "=", "*"],
correct: 2
},
{
question: "O'rtacha qiymatni hisoblash uchun qaysi formula ishlatiladi?",
options: ["SUM", "AVERAGE", "COUNT", "MAX"],
correct: 1
}
]
},
{
id: 10,
title: "PowerPoint - Taqdimot yaratish",
duration: "30 daqiqa",
description: "PowerPoint asoslari, slaydlar yaratish, dizayn tanlash, animatsiya.",
content: `<h3 class="text-xl font-bold mb-3">🎬 Microsoft PowerPoint</h3>           <div class="space-y-4">             <div class="bg-gradient-to-r from-purple-50 to-pink-50 p-6 rounded-lg">               <h4 class="font-bold text-lg mb-4">Slaydlar Bilan Ishlash</h4>               <div class="space-y-3">                 <div class="bg-white p-3 rounded">                   <strong>Yangi Slayd:</strong> Ctrl+M                 </div>                 <div class="bg-white p-3 rounded">                   <strong>Prezentatsiya:</strong> F5                 </div>                 <div class="bg-white p-3 rounded">                   <strong>To'xtatish:</strong> Esc                 </div>               </div>             </div>           </div>`        ,
quiz: [
{
question: "Yangi slayd qo'shish uchun qaysi tugmalar ishlatiladi?",
options: ["Ctrl+N", "Ctrl+M", "Ctrl+S", "Ctrl+P"],
correct: 1
},
{
question: "Prezentatsiyani boshidan boshlash uchun qaysi tugma bosiladi?",
options: ["F1", "F5", "F12", "Esc"],
correct: 1
}
]
}
]
},
{
id: 3,
title: "Internet va Email",
gradient: "from-purple-500 to-pink-600",
icon: <svg class="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">       <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path>     </svg>,
lessons: [
{
id: 11,
title: "Internet asoslari va brauzerlar",
duration: "20 daqiqa",
description: "Internet nima, qanday ishlaydi, brauzerlar (Chrome, Firefox, Edge), URL va qidiruv.",
content: `<h3 class="text-xl font-bold mb-3">🌐 Internet Asoslari</h3>           <div class="space-y-4">             <div class="bg-gradient-to-r from-blue-50 to-purple-50 p-6 rounded-lg">               <h4 class="font-bold text-lg mb-4">Mashhur Brauzerlar</h4>               <div class="grid grid-cols-2 gap-3">                 <div class="bg-white p-3 rounded">🌐 Google Chrome</div>                 <div class="bg-white p-3 rounded">🦊 Mozilla Firefox</div>                 <div class="bg-white p-3 rounded">🔷 Microsoft Edge</div>                 <div class="bg-white p-3 rounded">🧭 Safari</div>               </div>             </div>             <div class="bg-white p-4 rounded-lg">               <h4 class="font-bold mb-3">Klaviatura Shortcutlari</h4>               <div class="space-y-2">                 <div class="flex gap-2"><kbd class="px-2 py-1 bg-gray-200 rounded">Ctrl+T</kbd> Yangi tab</div>                 <div class="flex gap-2"><kbd class="px-2 py-1 bg-gray-200 rounded">Ctrl+W</kbd> Tabni yopish</div>                 <div class="flex gap-2"><kbd class="px-2 py-1 bg-gray-200 rounded">Ctrl+L</kbd> Address bar</div>               </div>             </div>           </div>`        ,
quiz: [
{
question: "Eng mashhur brauzer qaysi?",
options: ["Internet Explorer", "Google Chrome", "Opera", "Netscape"],
correct: 1
},
{
question: "Yangi tab ochish uchun qaysi tugmalar ishlatiladi?",
options: ["Ctrl+N", "Ctrl+T", "Ctrl+W", "Ctrl+R"],
correct: 1
}
]
},
{
id: 12,
title: "Xavfsiz qidiruv va ma'lumot topish",
duration: "25 daqiqa",
description: "Internetda xavfsiz qidiruv, ishonchli manba topish, fake news dan qochish.",
content: `<h3 class="text-xl font-bold mb-3">🔒 Xavfsiz Internet</h3>           <div class="space-y-4">             <div class="bg-green-50 p-6 rounded-lg border-2 border-green-200">               <h4 class="font-bold text-lg mb-3 text-green-800">✅ Xavfsiz Saytlar</h4>               <ul class="space-y-2">                 <li>✓ HTTPS protokoli</li>                 <li>✓ Qulf belgisi 🔒</li>                 <li>✓ Rasmiy saytlar (.gov, .edu)</li>               </ul>             </div>             <div class="bg-red-50 p-6 rounded-lg border-2 border-red-200">               <h4 class="font-bold text-lg mb-3 text-red-800">❌ Xavfli Belgilar</h4>               <ul class="space-y-2">                 <li>✗ HTTP (xavfsiz emas)</li>                 <li>✗ Pop-up reklamalar</li>                 <li>✗ Noma'lum manzillar</li>               </ul>             </div>           </div>`        ,
quiz: [
{
question: "Xavfsiz saytni qanday tanish mumkin?",
options: ["http://", "https://", "ftp://", "www"],
correct: 1
},
{
question: "Qaysi ma'lumotni hech qachon bermaslik kerak?",
options: ["Email", "Ism", "Parol", "Telefon"],
correct: 2
}
]
},
{
id: 13,
title: "Email yaratish va boshqarish",
duration: "20 daqiqa",
description: "Email akkaunti yaratish (Gmail), xat yozish, javob berish, qo'shimcha fayllar.",
content: `<h3 class="text-xl font-bold mb-3">📧 Email (Elektron Pochta)</h3>           <div class="space-y-4">             <div class="bg-gradient-to-r from-blue-50 to-indigo-50 p-6 rounded-lg">               <h4 class="font-bold text-lg mb-3">Gmail Yaratish</h4>               <ol class="space-y-2 list-decimal list-inside">                 <li>gmail.com ga kiring</li>                 <li>Create account bosing</li>                 <li>Ma'lumotlaringizni kiriting</li>                 <li>Tasdiqlang</li>               </ol>             </div>             <div class="bg-white p-4 rounded-lg">               <h4 class="font-bold mb-2">Kuchli Parol</h4>               <ul class="space-y-1">                 <li>✓ Kamida 12 belgi</li>                 <li>✓ Katta va kichik harflar</li>                 <li>✓ Raqamlar va belgilar</li>               </ul>             </div>           </div>`        ,
quiz: [
{
question: "Kuchli parolda kamida necha belgi bo'lishi kerak?",
options: ["6", "8", "10", "12"],
correct: 3
},
{
question: "Email xat yozish uchun qaysi tugma bosiladi?",
options: ["Reply", "Forward", "Compose", "Delete"],
correct: 2
}
]
},
{
id: 14,
title: "Internet xavfsizligi",
duration: "30 daqiqa",
description: "Viruslar, malware, phishing dan himoyalanish. Antivirus dasturlar.",
content: `<h3 class="text-xl font-bold mb-3">🛡️ Internet Xavfsizligi</h3>           <div class="space-y-4">             <div class="bg-red-50 border-2 border-red-200 p-6 rounded-lg">               <h4 class="font-bold text-lg mb-3 text-red-800">⚠️ Xavflar</h4>               <ul class="space-y-2">                 <li>🦠 Viruslar</li>                 <li>🎣 Phishing</li>                 <li>💾 Malware</li>                 <li>🔐 Parol o'g'irlash</li>               </ul>             </div>             <div class="bg-green-50 border-2 border-green-200 p-6 rounded-lg">               <h4 class="font-bold text-lg mb-3 text-green-800">✅ Himoya</h4>               <ul class="space-y-2">                 <li>🛡️ Antivirus o'rnating</li>                 <li>🔄 Update qiling</li>                 <li>🔒 Kuchli parol</li>                 <li>📧 Shubhali email ochmaslik</li>               </ul>             </div>           </div>`        ,
quiz: [
{
question: "Kompyuterni viruslardan himoyalash uchun nima kerak?",
options: ["Browser", "Antivirus", "Email", "Social media"],
correct: 1
},
{
question: "Phishing nima?",
options: ["Baliq ovlash", "Parol o'g'irlash urinishi", "Virus turi", "Dastur"],
correct: 1
}
]
},
{
id: 15,
title: "Bulutli xizmatlar (Cloud Storage)",
duration: "25 daqiqa",
description: "Google Drive, Dropbox, OneDrive - fayllarni bulutda saqlash va ulashish.",
content: `<h3 class="text-xl font-bold mb-3">☁️ Bulutli Xizmatlar</h3>           <div class="space-y-4">             <div class="grid md:grid-cols-3 gap-4">               <div class="bg-blue-50 p-4 rounded-lg text-center">                 <div class="text-3xl mb-2">☁️</div>                 <h4 class="font-bold">Google Drive</h4>                 <p class="text-sm">15 GB bepul</p>               </div>               <div class="bg-purple-50 p-4 rounded-lg text-center">                 <div class="text-3xl mb-2">📦</div>                 <h4 class="font-bold">Dropbox</h4>                 <p class="text-sm">2 GB bepul</p>               </div>               <div class="bg-blue-50 p-4 rounded-lg text-center">                 <div class="text-3xl mb-2">☁️</div>                 <h4 class="font-bold">OneDrive</h4>                 <p class="text-sm">5 GB bepul</p>               </div>             </div>             <div class="bg-white p-6 rounded-lg">               <h4 class="font-bold mb-3">Afzalliklari</h4>               <ul class="space-y-2">                 <li>✓ Har qanday joydan kirish</li>                 <li>✓ Boshqalar bilan ulashish</li>                 <li>✓ Avtomatik backup</li>                 <li>✓ Xavfsizlik</li>               </ul>             </div>           </div>`        ,
quiz: [
{
question: "Google Drive da necha GB bepul joy beriladi?",
options: ["5 GB", "10 GB", "15 GB", "20 GB"],
correct: 2
},
{
question: "Cloud Storage ning asosiy afzalligi nima?",
options: ["Tezlik", "Har qanday joydan kirish", "Arzonlik", "Rang"],
correct: 1
}
]
}
]
},
{
id: 4,
title: "Dasturlash Asoslari",
gradient: "from-orange-500 to-red-600",
icon: <svg class="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">       <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"></path>     </svg>,
lessons: [
{
id: 16,
title: "Dasturlash nima? Algoritmlar",
duration: "30 daqiqa",
description: "Dasturlash asoslari, algoritmlar, flowchart, pseudocode.",
content: `
<h3 class="text-xl font-bold mb-3">💡 Dasturlash va Algoritmlar</h3>
<div class="space-y-4">
<div class="bg-gradient-to-r from-purple-50 to-pink-50 p-6 rounded-lg">
<h4 class="font-bold text-lg mb-3">Dasturlash Nima?</h4>
<p class="text-gray-700 leading-relaxed">
Dasturlash - bu kompyuterga nimani qanday qilish kerakligini aytish sanati.
Siz o'z tillaringizda o'ylaganingizni kompyuter tushuna oladigan tilga o'girasiz.
</p>
</div>
<div class="bg-gradient-to-r from-blue-50 to-purple-50 p-6 rounded-lg">
<h4 class="font-bold text-lg mb-3">Algoritmlar</h4>
<p class="text-gray-700 leading-relaxed">
Algoritm - bu muammoni hal qilish uchun qadamlar ketma-ketligi.
Masalan, nonushta tayyorlash algoritmi: 1) Tuxumni qovur, 2) Nonni tosterga sol, 3) Choy damla.
</p>
</div>
</div>
`,
quiz: [
{
question: "Dasturlash nima?",
options: ["Kompyuter o'yinlari", "Kompyuterga ko'rsatmalar berish", "Internetda sayr qilish", "Fayllarni saqlash"],
correct: 1
},
{
question: "Algoritm nima?",
options: ["Dastur tili", "Muammoni hal qilish qadamlar ketma-ketligi", "Kompyuter turi", "Internet protokoli"],
correct: 1
}
]
},
{
id: 17,
title: "Python dasturlash tili asoslari",
duration: "40 daqiqa",
description: "Python o'rnatish, sintaksis, o'zgaruvchilar, ma'lumot turlari, oddiy dasturlar yozish.",
content: `
<h3 class="text-xl font-bold mb-3">🐍 Python Dasturlash Asoslari</h3>
<div class="space-y-4">
<div class="bg-gradient-to-r from-green-50 to-blue-50 p-6 rounded-lg">
<h4 class="font-bold text-lg mb-3">Python O'rnatish</h4>
<p class="text-gray-700 leading-relaxed">
Python rasmiy saytiga (python.org) kirib, o'z operatsion tizimingiz uchun versiyasini yuklab oling va o'rnating.
</p>
</div>
<div class="bg-gradient-to-r from-yellow-50 to-orange-50 p-6 rounded-lg">
<h4 class="font-bold text-lg mb-3">Asosiy Sintaksis</h4>
<p class="text-gray-700 leading-relaxed">
Python da kod yozish juda oson. Misol uchun, "Hello, World!" dasturi quyidagicha ko'rinadi:
<pre class="bg-gray-100 p-4 rounded"><code>print("Hello, World!")</code></pre>
</p>
</div>
<div class="bg-gradient-to-r from-purple-50 to-pink-50 p-6 rounded-lg">
<h4 class="font-bold text-lg mb-3">O'zgaruvchilar va Ma'lumot Turlari</h4>
<p class="text-gray-700 leading-relaxed">
O'zgaruvchilar ma'lumotlarni saqlash uchun ishlatiladi. Misol uchun:
<pre class="bg-gray-100 p-4 rounded"><code>x = 5
y = "Salom"</code></pre>
</p>
</div>
</div>
`,
quiz: [
{
question: "Python dasturida matnni chiqarish uchun qaysi buyruq ishlatiladi?",
options: ["echo()", "print()", "console.log()", "write()"],
correct: 1
},
{
question: "O'zgaruvchi nima?",
options: ["Fayl turi", "Ma'lumot saqlash joyi", "Dastur tili", "Internet protokoli"],
correct: 1  
}
]
}
]
}
,];
export const courses = [
{
id: 1,
title: "Kompyuter Asoslari",
gradient: "from-blue-500 to-indigo-600",
icon: <svg class="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">       <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path>     </svg>,
lessons: [
{
id: 1,
title: "Kompyuterning asosiy qismlari",
duration: "15 daqiqa",
description: "Kompyuterning apparat qismlari: monitor, klaviatura, sichqoncha, protsessor, xotira va boshqalar.",
content: `
            <h3 class="text-xl font-bold mb-3">🖥️ Kompyuterning Asosiy Qismlari</h3>
            <div class="space-y-4">
                <div class="bg-gradient-to-r from-blue-50 to-purple-50 p-6 rounded-lg">
                    <h4 class="font-bold text-lg mb-4">Asosiy Qismlar</h4>
                    <ul class="list-disc list-inside space-y-2">
                        <li><strong>Monitor:</strong> Ekran, kompyuterning vizual chiqishi.</li>
                        <li><strong>Klaviatura:</strong> Matn kiritish uchun qurilma.</li>
                        <li><strong>Sichqoncha:</strong> Kursorni boshqarish uchun qurilma.</li>
                        <li><strong>Protsessor (CPU):</strong> Kompyuterning miyasi, barcha hisob-kitoblarni bajaradi.</li>
                        <li><strong>Xotira (RAM):</strong> Vaqtinchalik ma'lumotlarni saqlash uchun ishlatiladi.</li>
                        <li><strong>Qattiq disk (HDD/SSD):</strong> Doimiy ma'lumotlarni saqlash uchun ishlatiladi.</li>
                    </ul>
                </div>
            </div>
        `,
quiz: [
        {
            question: "Kompyuterning miyasi deb ataladigan qism qaysi?",
            options: ["Monitor", "Protsessor (CPU)", "Klaviatura", "Sichqoncha"],
            correct: 1
        },
        {
            question: "Vaqtinchalik ma'lumotlarni saqlash uchun qaysi qurilma ishlatiladi?",
            options: ["HDD", "SSD", "RAM", "GPU"],
            correct: 2
        }
    ]
},
{
    id: 2,
    title: "Klaviatura va sichqonchadan foydalanish",
    duration: "20 daqiqa",
    description: "Klaviatura va sichqoncha asoslari, asosiy tugmalar, sichqoncha harakatlari.",
    content: `
        <h3 class="text-xl font-bold mb-3">⌨️ Klaviatura va Sichqoncha</h3>
        <div class="space-y-4">
            <div class="bg-gradient-to-r from-green-50 to-blue-50 p-6 rounded-lg">
                <h4 class="font-bold text-lg mb-4">Asosiy Tugmalar</h4>
                <div class="grid grid-cols-2 gap-4">
                    <div class="flex items-center
    gap-2 bg-white p-3 rounded-lg">
                        <kbd class="px-2 py-1 bg-gray-200 rounded font-mono text-sm">Ctrl+C</kbd>
                        <span>Nusxa olish</span>
                    </div>
                    <div class="flex items-center gap-2 bg-white p-3 rounded-lg">
                        <kbd class="px-2 py-1 bg-gray-200 rounded font-mono text-sm">Ctrl+V</kbd>
                        <span>Joylashtirish</span>
                    </div>
                    <div class="flex items-center gap-2 bg-white p-3 rounded-lg">
                        <kbd class="px-2 py-1 bg-gray-200 rounded font-mono text-sm">Ctrl+X</kbd>
                        <span>Kesish</span>
                    </div>
                    <div class="flex items-center gap-2 bg-white p-3 rounded-lg">
                        <kbd class="px-2 py-1 bg-gray-200 rounded font-mono text-sm">Alt+Tab</kbd>
                        <span>Dasturlar o'rtasida o'tish</span>
                    </div>
                </div>
            </div>
        </div>
    `,
    quiz: [
      {
        question: "Matnni nusxa olish uchun qaysi tugmalar kombinatsiyasi ishlatiladi?",
        options: ["Ctrl+V", "Ctrl+C", "Ctrl+X", "Ctrl+Z"],
        correct: 1
        },
        {
        question: "Dasturlar o'rtasida o'tish uchun qaysi tugmalar ishlatiladi?",
        options: ["Alt+F4", "Ctrl+Tab", "Alt+Tab", "Ctrl+W"],
        correct: 2
        }
    ]
  },
    {
    id: 3,
    title: "Kompyuterni yoqish va o'chirish",
    duration: "10 daqiqa",
    description: "Kompyuterni to'g'ri yoqish va o'chirish usullari, energiya tejash rejimi.",
    content: `

        <h3 class="text-xl font-bold mb-3">🔌 Kompyuterni Yoqish va O'chirish</h3>
        <div class="space-y-4">
            <div class="bg-gradient-to-r from-yellow-50 to-orange-50 p-6 rounded-lg">
                <h4 class="font-bold text-lg mb-4">Yoqish</h4>
                <p class="text-gray-700 leading-relaxed">
                    Kompyuterni yoqish uchun quvvat tugmasini bosing. Operatsion tizim yuklanishini kuting.
                </p>
            </div>
            <div class="bg-gradient-to-r from-red-50 to-pink-50 p-6 rounded-lg">
                <h4 class="font-bold text-lg mb-4">O'chirish</h4>
                <p class="text-gray-700 leading-relaxed">
                    Kompyuterni o'chirish uchun Start menyusidan "Shut Down" yoki "Power Off" ni tanlang.
                    Hech qachon quvvat tugmasini uzoq bosib o'chirmang, bu ma'lumot yo'qolishiga olib kelishi mumkin.
                </p>
            </div>
        </div>
    `,
    quiz: [
        {
        question: "Kompyuterni to'g'ri o'chirish uchun nima qilish kerak?",
        options: ["Quvvat tugmasini uzoq bosish", "Start menyusidan Shut Down ni tanlash", "Sichqonchani o'chirish", "Klaviaturani o'chirish"],
        correct: 1
        },

        {
        question: "Kompyuterni yoqish uchun nima qilish kerak?",
        options: ["Quvvat tugmasini bosish", "Klaviaturani yoqish", "Sichqonchani yoqish", "Monitorni yoqish"],
        correct: 0
        }
    ]
  },
    {
    id: 4,
    title: "Fayllar va papkalar bilan ishlash",
    duration: "25 daqiqa",
    description: "Fayl va papkalarni yaratish, nomlash, ko'chirish, o'chirish va qidirish.",
    content: `
        <h3 class="text-xl font-bold mb-3">📁 Fayllar va Papkalar Bilan Ishlash</h3>
        <div class="space-y-4">
            <div class="bg-gradient-to-r from-blue-50 to-purple-50 p-6 rounded-lg">
                <h4 class="font-bold text-lg mb-4">Fayl va Papka Yaratish</h4>
                <p class="text-gray-700 leading-relaxed">
                    Yangi fayl yoki papka yaratish uchun papkani oching, o'ng tugmani bosing va "New" ni tanlang.
                </p>    
            </div>
            <div class="bg-gradient-to-r from-green-50 to-blue-50 p-6 rounded-lg">
                <h4 class="font-bold text-lg mb-4">Fayl Turlari</h4>
                <div class="grid grid-cols-2 gap-4">
            <div class="bg-white p-3 rounded">
              <span class="font-mono font-bold text-blue-600">.docx</span> - Word hujjati
            </div>
            <div class="bg-white p-3 rounded">
              <span class="font-mono font-bold text-green-600">.xlsx</span> - Excel jadvali
            </div>
            <div class="bg-white p-3 rounded">
              <span class="font-mono font-bold text-red-600">.pptx</span> - PowerPoint taqdimoti
            </div>
            <div class="bg-white p-3 rounded">
              <span class="font-mono font-bold text-gray-600">.pdf</span> - PDF hujjati
            </div>
            </div>
            </div>
        </div>
    `,
    quiz: [
        {
        question: "Yangi papka yaratish uchun nima qilish kerak?",
        options: ["Papkani o'ng tugmasini bosib New ni tanlash", "Klaviaturada Ctrl+N ni bosish", "Sichqonchani ikki marta bosish", "Faylni o'chirish"],
        correct: 0
        },
        {
        question: "Quyidagi fayl turlaridan qaysi biri Word hujjati uchun ishlatiladi?",
        options: [".xlsx", ".pptx", ".docx", ".pdf"],
        correct: 2
        }
    ]
  },
    {
    id: 5,
    title: "Operatsion tizimlar bilan tanishish",
    duration: "30 daqiqa",
    description: "Windows va macOS operatsion tizimlari asoslari, ish stoli, fayl menejeri, sozlamalar.",
    content: `
        <h3 class="text-xl font-bold mb-3">🖥️ Operatsion Tizimlar Asoslari</h3>
        <div class="space-y-4">
            <div class="bg-gradient-to-r from-blue-50 to-purple-50 p-6 rounded-lg">
                <h4 class="font-bold text-lg mb-4">Windows Asoslari</h4>
                <p class="text-gray-700 leading-relaxed">
                    Windows operatsion tizimi asoslarini o'rganing. Ish stoli, fayl menejeri, sozlamalar va boshqa asosiy funksiyalar.
                </p>
            </div>
            <div class="bg-gradient-to-r from-gray-50 to-gray-200 p-6 rounded-lg">
                <h4 class="font-bold text-lg mb-4">macOS Asoslari</h4>
                <p class="text-gray-700 leading-relaxed">
                    macOS operatsion tizimi asoslarini o'rganing. Dock, Finder, System Preferences va boshqa asosiy funksiyalar.
                </p>
            </div>
        </div>
    `,
    quiz: [
        {
        question: "Windows operatsion tizimida fayl menejerining nomi nima?",
        options: ["Finder", "File Explorer", "Documents", "My Computer"],
        correct: 1
        },
        {
        question: "macOS operatsion tizimida fayl menejerining nomi nima?",
        options: ["Finder", "File Explorer", "Documents", "My Computer"],
        correct: 0
        }
    ]
  },
    {
    id: 6,
    title: "Word - Matn bilan ishlash",
    duration: "30 daqiqa",
    description: "Word dasturida matn kiritish, tahrirlash, formatlash va saqlash.",
    content: `<h3 class="text-xl font-bold mb-3">📝 Microsoft Word Asoslari</h3>           <div class="space-y-4">             <div class="bg-gradient-to-r from-yellow-50 to-orange-50 p-6 rounded-lg">               <h4 class="font-bold text-lg mb-4">Matn Kiritish va Tahrirlash</h4>               <p class="text-gray-700 leading-relaxed">Matnni kiritish uchun klaviaturadan foydalaning. Matnni tanlash uchun sichqonchani sudrab o'ting yoki Shift tugmasini bosib harakat qiling.</p>             </div>             <div class="bg-gradient-to-r from-green-50 to-blue-50 p-6 rounded-lg">               <h4 class="font-bold text-lg mb-4">Matn Formatlash</h4>               <p class="text-gray-700 leading-relaxed">Matnni qalin, kursiv yoki ostiga chizish uchun yuqori paneldagi tugmalardan foydalaning. Shrift o'lchamini va rangini ham o'zgartirishingiz mumkin.</p>             </div>           </div>        `,
quiz: [
{
question: "Matnni qalin qilish uchun qaysi tugma ishlatiladi?",
options: ["B", "I", "U", "S"],
correct: 0
},
{
question: "Matnni kursiv qilish uchun qaysi tugma ishlatiladi?",
options: ["B", "I", "U", "S"],
correct: 1
}
]
},
{   
id: 7,
title: "Word - Rasm va jadvallar qo'shish",
duration: "35 daqiqa",
description: "Word hujjatiga rasm va jadvallar qo'shish, ularni formatlash va joylashtirish.",
content: `<h3 class="text-xl font-bold mb-3">🖼️ Rasm va Jadval Qo'shish</h3>           <div class="space-y-4">             <div class="bg-gradient-to-r from-purple-50 to-pink-50 p-6 rounded-lg">               <h4 class="font-bold text-lg mb-4">Rasm Qo'shish</h4>               <p class="text-gray-700 leading-relaxed">Rasm qo'shish uchun "Insert" menyusidan "Picture" ni tanlang va kompyuteringizdan rasmni yuklang.</p>             </div>             <div class="bg-gradient-to-r from-yellow-50 to-orange-50 p-6 rounded-lg">               <h4 class="font-bold text-lg mb-4">Jadval Qo'shish</h4>               <p class="text-gray-700 leading-relaxed">Jadval qo'shish uchun "Insert" menyusidan "Table" ni tanlang va kerakli o'lchamdagi jadvalni yarating.</p>             </div>           </div>        `,
quiz: [
{
question: "Word hujjatiga rasm qo'shish uchun qaysi menyu ishlatiladi?",
options: ["File", "Edit", "Insert", "View"],
correct: 2
},
{
question: "Jadval qo'shish uchun qaysi menyu ishlatiladi?",
options: ["File", "Edit", "Insert", "View"],
correct: 2
}
]
},
{
id: 8,
title: "Excel - Jadval yaratish va formatlash",
duration: "30 daqiqa",
description: "Excel dasturida jadval yaratish, ma'lumot kiritish, formatlash va saqlash.",
content: `
      <div>
        <h3 class="text-xl font-bold mb-3">📊 Microsoft Excel Asoslari</h3>
        <div class="space-y-4">
          <div class="bg-gradient-to-r from-green-50 to-blue-50 p-6 rounded-lg">
            <h4 class="font-bold text-lg mb-4">Jadval Yaratish</h4>
            <p class="text-gray-700 leading-relaxed">Yangi jadval yaratish uchun Excel dasturini oching va yangi ish varag'ini tanlang. Ma'lumotlarni kataklarga kiriting.</p>
          </div>
          <div class="bg-gradient-to-r from-yellow-50 to-orange-50 p-6 rounded-lg">
            <h4 class="font-bold text-lg mb-4">Jadval Formatlash</h4>
            <p class="text-gray-700 leading-relaxed">Jadval formatlash uchun yuqori paneldagi tugmalardan foydalaning. Rang, shrift o'lchami va boshqa formatlash parametrlarini o'zgartirishingiz mumkin.</p>
          </div>
        </div>
      </div>
    `,
quiz: [
{
question: "Excel dasturida yangi jadval yaratish uchun nima qilish kerak?",
options: ["Yangi ish varag'ini tanlash", "Yangi hujjat yaratish", "Yangi jadval yaratish", "Yangi fayl ochish"],
correct: 0
},
{
question: "Excel dasturida jadval formatlash uchun qaysi tugma ishlatiladi?",
options: ["Format", "Style", "Design", "Layout"],
correct: 2
}
]
},
{
id: 9,
title: "Excel - Formulalar va funksiyalar",
duration: "40 daqiqa",
description: "Excel dasturida oddiy formulalar va funksiyalarni ishlatish, hisob-kitoblar qilish.",
content: `
      <div>
        <h3 class="text-xl font-bold mb-3">➗ Formulalar va Funksiyalar</h3>
        <div class="space-y-4">
          <div class="bg-gradient-to-r from-purple-50 to-pink-50 p-6 rounded-lg">
            <h4 class="font-bold text-lg mb-4">Oddiy Formulalar</h4>
            <p class="text-gray-700 leading-relaxed">Formulalar yordamida kataklardagi ma'lumotlar ustida hisob-kitoblar qilishingiz mumkin. Misol uchun, =A1+B1 katakchasida A1 va B1 katakchalaridagi qiymatlarni qo'shadi.</p>
          </div>
          <div class="bg-gradient-to-r from-green-50 to-blue-50 p-6 rounded-lg">
            <h4 class="font-bold text-lg mb-4">Funksiyalar</h4>
            <p class="text-gray-700 leading-relaxed">Excel funksiyalari yordamida murakkab hisob-kitoblar qilishingiz mumkin. Misol uchun, =SUM(A1:A10) formulasi A1 dan A10 gacha bo'lgan katakchalardagi qiymatlarni qo'shadi.</p>
          </div>
        </div>
      </div>
    `,
quiz: [
{
question: "Excel dasturida A1 va B1 katakchalaridagi qiymatlarni qo'shish uchun qaysi formula ishlatiladi?",
options: ["=A1-B1", "=A1*B1", "=A1/B1", "=A1+B1"],
correct: 3
},
{
question: "Excel dasturida A1 dan A10 gacha bo'lgan katakchalardagi qiymatlarni qo'shish uchun qaysi funksiya ishlatiladi?",
options: ["=AVERAGE(A1:A10)", "=SUM(A1:A10)", "=COUNT(A1:A10)", "=MAX(A1:A10)"],
correct: 1
}
]
},
{
id: 10,
title: "Internetga kirish va brauzerlar",
duration: "20 daqiqa",
description: "Internetga ulanish usullari, brauzerlar (Chrome, Firefox), asosiy funksiyalar.",
content: `
<h3 class="text-xl font-bold mb-3">🌐 Internetga Kirish va Brauzerlar</h3>
<div class="space-y-4">
<div class="bg-gradient-to-r from-blue-50 to-purple-50 p-6 rounded-lg">
<h4 class="font-bold text-lg mb-4">Internetga Ulanish Usullari</h4>
<ul class="space-y-2">
<li>✓ Wi-Fi orqali ulanish</li>
<li>✓ Ethernet kabeli orqali ulanish</li>
<li>✓ Mobil ma'lumotlar orqali ulanish</li>
</ul>
</div>
</div>
</div>
`,
quiz: [
{
question: "Internetga ulanishning qaysi usuli mavjud emas?",
options: ["Wi-Fi", "Ethernet kabeli", "Bluetooth", "Mobil ma'lumotlar"],
correct: 2
},
{question: "Eng mashhur brauzer qaysi?",
options: ["Internet Explorer", "Google Chrome", "Opera", "Netscape"],
correct: 1
}
]
},
{
id: 11,
title: "Brauzer asoslari va qidiruv",
duration: "25 daqiqa",
description: "Brauzer oynasi, URL manzillar, qidiruv tizimlari (Google), asosiy qidiruv usullari.",
content:`
<h3 class="text-xl font-bold mb-3">🌐 Brauzer Asoslari va Qidiruv</h3>
<div class="space-y-4">
<div class="bg-gradient-to-r from-blue-50 to-purple-50 p-6 rounded-lg">
<h4 class="font-bold text-lg mb-4">Brauzer Oynasi</h4>
<ul class="space-y-2">
<li>✓ URL manzilini kiriting</li>
<li>✓ Sahifalarni oching va yopishingiz mumkin</li>
<li>✓ Qidiruv tizimlaridan foydalaning</li>
</ul>
</div>
</div>
</div>`,
quiz: [
{
question: "Brauzer oynasida URL manzili qayerda ko'rsatiladi?",
options: ["Status bar", "Address bar", "Menu bar", "Tool bar"],
correct: 1
},
{
question: "Qaysi qidiruv tizimi eng mashhur?",
options: ["Bing", "Yahoo", "Google", "DuckDuckGo"],
correct: 2
}
]
},
{
id: 12,
title: "Internetda xavfsizlik",
duration: "30 daqiqa",
description: "Xavfsiz saytlar, shaxsiy ma'lumotlarni himoya qilish, parollarni boshqarish.",
content: `
<h3 class="text-xl font-bold mb-3">🔒 Internetda Xavfsizlik</h3>
<div class="space-y-4">
<div class="bg-gradient-to-r from-red-50 to-pink-50 p-6 rounded-lg">
<h4 class="font-bold text-lg mb-4">Xavfsiz Saytlar</h4>
<p class="text-gray-700 leading-relaxed">
Xavfsiz saytlar "https://" bilan boshlanadi va qulflangan ikonka bilan belgilanadi. Bu saytlar ma'lumotlaringizni shifrlaydi.
</p>
</div>
<div class="bg-gradient-to-r from-green-50 to-blue-50 p-6 rounded-lg">
<h4 class="font-bold text-lg mb-4">Shaxsiy Ma'lumotlarni Himoya Qilish</h4>
<p class="text-gray-700 leading-relaxed">
Shaxsiy ma'lumotlaringizni hech qachon noma'lum saytlarga bermang. Parollarni kuchli va noyob qiling.
</p>
</div>
</div>
`,
quiz: [ 
{
question: "Xavfsiz saytlar qaysi protokol bilan boshlanadi?",
options: ["http://", "ftp://", "https://", "www."],
correct: 2
},
{
question: "Shaxsiy ma'lumotlarni qanday himoya qilish kerak?",
options: ["Noma'lum saytlarga berish", "Kuchli va noyob parollar ishlatish", "Parollarni oddiy qilish", "Hech qanday himoya qilmaslik"],
correct: 1
}
]
},
{
id: 13,
title: "Email asoslari",
duration: "25 daqiqa",
description: "Email yaratish, yuborish, qabul qilish, ilovalar (Gmail, Outlook) bilan ishlash.",
content: `<h3 class="text-xl font-bold mb-3">📧 Email Asoslari</h3>
<div class="space-y-4">
  <div class="bg-gradient-to-r from-blue-50 to-purple-50 p-6 rounded-lg">
    <h4 class="font-bold text-lg mb-4">Email Yaratish va Yuborish</h4>
    <p class="text-gray-700 leading-relaxed">Yangi email yaratish uchun "Compose" tugmasini bosing, qabul qiluvchining manzilini, mavzuni va xabar matnini kiriting, so'ngra "Send" tugmasini bosing.</p>
  </div>
  <div class="bg-gradient-to-r from-green-50 to-blue-50 p-6 rounded-lg">
    <h4 class="font-bold text-lg mb-4">Email Qabul Qilish va O'qish</h4>
    <p class="text-gray-700 leading-relaxed">Yangi email kelganda bildirishnoma olasiz. Emailni o'qish uchun inboxga o'ting va kerakli xabarni bosing.</p>
  </div>
</div>`,
quiz: [
{
question: "Yangi email yaratish uchun qaysi tugma bosiladi?",
options: ["Inbox", "Compose", "Send", "Reply"],
correct: 1
},
{
question: "Email yuborish uchun qaysi tugma bosiladi?",
options: ["Inbox", "Compose", "Send", "Reply"],
correct: 2
}
]
},
{
id: 14,
title: "Internet xavfsizligi va antiviruslar",
duration: "30 daqiqa",
description: "Viruslar, zararli dasturlar, antivirus dasturlari (Norton, McAfee) va ularning ishlashi.",
content: `
<h3 class="text-xl font-bold mb-3">🛡️ Internet Xavfsizligi va Antiviruslar</h3>
<div class="space-y-4">
<div class="bg-gradient-to-r from-red-50 to-pink-50 p-6 rounded-lg">
<h4 class="font-bold text-lg mb-4">Viruslar va Zararli Dasturlar</h4>
<p class="text-gray-700 leading-relaxed">
Viruslar va zararli dasturlar kompyuteringizga zarar yetkazishi mumkin. Ular ma'lumotlarni o'g'irlashi, tizimni sekinlashtirishi yoki hatto butunlay ishlamay qolishiga olib kelishi mumkin.
</p>
</div>
<div class="bg-gradient-to-r from-green-50 to-blue-50 p-6 rounded-lg">
<h4 class="font-bold text-lg mb-4">Antivirus Dasturlari</h4>
<p class="text-gray-700 leading-relaxed">
Antivirus dasturlari (masalan, Norton, McAfee) kompyuteringizni viruslardan va zararli dasturlardan himoya qiladi. Ularni muntazam yangilab turish muhimdir.
</p>
</div>
</div>
`,
quiz: [
{
question: "Viruslar nima qilishi mumkin?",
options: ["Ma'lumotlarni o'g'irlash", "Tizimni sekinlashtirish", "Butunlay ishlamay qolish", "Yuqoridagi barcha javoblar"],
correct: 3
},
{
question: "Antivirus dasturlari nima uchun kerak?",
options: ["Kompyuterni tezlashtirish", "Viruslardan va zararli dasturlardan himoya qilish", "Yangi dasturlar o'rnatish", "Internetga ulanish"],
correct: 1
}
]
},
{
id: 15,
title: "Cloud Storage asoslari",
duration: "30 daqiqa",
description: "Cloud Storage nima, asosiy xizmatlar (Google Drive, Dropbox), fayllarni saqlash va ulash.",
content: `
<h3 class="text-xl font-bold mb-3">☁️ Cloud Storage Asoslari</h3>
<div class="space-y-4">
<div class="bg-gradient-to-r from-blue-50 to-purple-50 p-6 rounded-lg">
<h4 class="font-bold text-lg mb-4">Cloud Storage Nima?</h4>
<p class="text-gray-700 leading-relaxed">
Cloud Storage - bu fayllaringizni internetda saqlash imkonini beruvchi xizmatdir. Bu sizga har qanday joydan va qurilmadan fayllarga kirish imkonini beradi.
</p>
</div>
<div class="bg-gradient-to-r from-green-50 to-blue-50 p-6 rounded-lg">
<h4 class="font-bold text-lg mb-4">Asosiy Xizmatlar</h4>
<p class="text-gray-700 leading-relaxed">
Google Drive, Dropbox va OneDrive kabi xizmatlar eng mashhur Cloud Storage xizmatlaridir. Ular bepul va pullik rejalarni taklif qiladi.
</p>
</div>
</div>
`,
quiz: [
{
question: "Cloud Storage nima?",
options: ["Fayllarni internetda saqlash imkonini beruvchi xizmat", "Fayllarni qurilmada saqlash", "Fayllarni elektron pochta orqali yuborish", "Fayllarni boshqa foydalanuvchilarga berish"],
correct: 0
},
{
question: "Quyidagi xizmatlardan qaysi biri Cloud Storage xizmati emas?",
options: ["Google Drive", "Dropbox", "OneDrive", "Microsoft Word"],
correct: 3
}
]
}
]
},
{
id: 2,
title: "Dasturlash Asoslari",
gradient: "from-green-500 to-teal-600",
icon: <svg class="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">       <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"></path>     </svg>,
lessons: [
{
id: 16,
title: "Dasturlash va algoritmlar asoslari",
duration: "35 daqiqa",
description: "Dasturlash nima, algoritmlar tushunchasi, oddiy misollar va tushuntirishlar.",
content: `
<h3 class="text-xl font-bold mb-3">💻 Dasturlash va Algoritmlar Asoslari</h3>
<div class="space-y-4">
<div class="bg-gradient-to-r from-yellow-50 to-orange-50 p-6 rounded-lg">
<h4 class="font-bold text-lg mb-3">Dasturlash Nima?</h4>
<p class="text-gray-700 leading-relaxed">
Dasturlash - bu kompyuterga qanday ish qilishni o'rgatish san'atidir.
Dasturchilar dasturlar yozish orqali kompyuterlarni turli vazifalarni bajarishga majbur qiladilar.
Masalan, veb-sayt yaratish, o'yin ishlab chiqish yoki ma'lumotlarni tahlil qilish.
</p>
</div>
<div class="bg-gradient-to-r from-blue-50 to-purple-50 p-6 rounded-lg">
<h4 class="font-bold text-lg mb-3">Algoritmlar Nima?</h4>
<p class="text-gray-700 leading-relaxed">
Algoritmlar - bu muammoni hal qilish uchun bajariladigan qadamlar to'plamidir. Dasturchilar algoritmlarni yozish orqali dasturlarni tuzishga o'rganadi.
</p>
</div>
</div>
`,
quiz: [
{
question: "Dasturlash nima?",
options: ["Kompyuter apparati", "Kompyuterga qanday ish qilishni o'rgatish san'ati", "Internet tarmog'i", "Fayl saqlash usuli"],
correct: 1
},
{
question: "Algoritmlar nima?",
options: ["Dastur tili", "Muammoni hal qilish uchun bajariladigan qadamlar to'plami", "Kompyuter apparati", "Internet protokoli"],
correct: 1
}
]
},
{
id: 17,
title: "Python Dasturlash Asoslari",
duration: "40 daqiqa",
description: "Python dasturlash tilining asosiy tushunchalari, sintaksis, o'zgaruvchilar, ma'lumot turlari.",
content: `
<h3 class="text-xl font-bold mb-3">🐍 Python Dasturlash Asoslari</h3>
<div class="space-y-4">
<div class="bg-gradient-to-r from-blue-50 to-purple-50 p-6 rounded-lg">
<h4 class="font-bold text-lg mb-3">Python Nima?</h4>
<p class="text-gray-700 leading-relaxed">
Python - bu oson o'qiladigan va yoziladigan dasturlash tili. U veb-ishlab chiqish, ma'lumotlar tahlili, sun'iy intellekt va boshqa ko'plab sohalarda qo'llaniladi.
</p>
</div>
<div class="bg-gradient-to-r from-green-50 to-blue-50 p-6 rounded-lg">
<h4 class="font-bold text-lg mb-3">Hello, World! Dasturi</h4>
<p class="text-gray-700 leading-relaxed">
Python dasturida "Hello, World!" matnini chiqarish uchun quyidagi kodni yozing:
<pre class="bg-gray-100 p-4 rounded"><code>print("Hello, World!")</code></pre>
</p>
</div>
<div class="bg-gradient-to-r from-yellow-50 to-orange-50 p-6 rounded-lg">
<h4 class="font-bold text-lg mb-3">O'zgaruvchilar va Ma'lumot Turlari</h4>
<p class="text-gray-700 leading-relaxed">
O'zgaruvchilar - bu ma'lumotlarni saqlash uchun ishlatiladigan nomlangan joylar. Python-da asosiy ma'lumot turlari quyidagilar:
<ul class="list-disc list-inside space-y-2">
<li><strong>int:</strong> Butun sonlar (masalan, 5, -3, 42)</li>
<li><strong>float:</strong> O'nlik sonlar (masalan, 3.14, -0.001, 2.0)</li>
<li><strong>str:</strong> Matn (masalan, "Salom", "Dasturlash")</li>
<li><strong>bool:</strong> Mantiqiy qiymatlar (True yoki False)</li>
</ul>
</p>
</div>
</div>
`,
quiz: [
{
question: "Python dasturlash tilida 'Hello, World!' matnini chiqarish uchun qaysi kod ishlatiladi?",
options: ['echo "Hello, World!"', 'print("Hello, World!")', 'console.log("Hello, World!")', 'System.out.println("Hello, World!")'],
correct: 1
},
{
question: "Python dasturlash tilida qaysi ma'lumot turi butun sonlarni ifodalaydi?",
options: ["float", "str", "int", "bool"],
correct: 2
}
]
}
]
}
,];