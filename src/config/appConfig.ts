/**
 * KONFIGURASI TERPUSAT MEDIA PEMBELAJARAN
 * Guru dapat mengubah identitas sekolah, teks misi, parameter simulasi,
 * soal kuis, dan anggaran tantangan desain di satu file ini.
 */

export const APP_CONFIG = {
  appTitle: 'Misi Budidaya Ikan Lahan Sempit',
  subject: 'Prakarya (Budi Daya)',
  gradeLevel: 'SMP / Kelas VII / Fase D',
  duration: '2 JP (± 80 menit)',
  defaultSchoolName: 'SMPN 1 Jelbuk',
  mascotName: 'Kapten Bio',
  developer: {
    name: 'Heru Dwi Setiawan, S.AB., M.M., Gr',
    school: 'SMPN 1 Jelbuk',
    district: 'Jelbuk',
    regency: 'Jember',
  },

  learningObjectives: [
    'Mengidentifikasi jenis ikan konsumsi air tawar, jenis wadah budi daya, serta faktor kualitas air yang memengaruhi kesehatan ikan.',
    'Menganalisis pengaruh volume air, padat tebar benih, dan kualitas air terhadap kesehatan ikan melalui eksperimen di lab maya.',
    'Merancang sistem budi daya ikan konsumsi lahan sempit yang sehat, efisien, dan hemat biaya beserta perhitungan kebutuhan benih dan pakan.',
  ],

  missions: [
    { id: 0, shortLabel: 'Mulai', title: 'Pembuka & Identitas', badge: 'Sahabat Kapten Bio', points: 20 },
    { id: 1, shortLabel: 'Misi 1', title: 'Temukan Masalah', badge: 'Detektif Kolam', points: 40 },
    { id: 2, shortLabel: 'Misi 2', title: 'Pelajari Konsep', badge: 'Penjelajah Air Tawar', points: 60 },
    { id: 3, shortLabel: 'Misi 3', title: 'Lab Maya', badge: 'Ilmuwan Kolam', points: 100 },
    { id: 4, shortLabel: 'Misi 4', title: 'Olah Data', badge: 'Analis Padat Tebar', points: 70 },
    { id: 5, shortLabel: 'Misi 5', title: 'Rancang Solusi', badge: 'Arsitek Lahan Sempit', points: 80 },
    { id: 6, shortLabel: 'Misi 6', title: 'Simpulkan', badge: 'Pemikir Reflektif', points: 50 },
    { id: 7, shortLabel: 'Misi 7', title: 'Evaluasi', badge: 'Juragan Ikan Muda', points: 100 },
    { id: 8, shortLabel: 'Rekap', title: 'Rekap & Unduh PDF', badge: 'Lulusan Misi Budidaya', points: 0 },
  ],

  simulationParams: {
    volumeMin: 40,
    volumeMax: 300,
    volumeStep: 10,
    volumeDefault: 80,
    fishMin: 10,
    fishMax: 250,
    fishStep: 5,
    fishDefault: 40,
    feedMin: 1,
    feedMax: 7,
    feedStep: 0.5,
    feedDefault: 3,
    minRecordsRequired: 3,
    assumptions: [
      'Suhu air dianggap konstan 27 °C dan derajat keasaman (pH) stabil di 7,2 sebagai variabel kontrol.',
      'Benih ikan yang ditebar berukuran seragam (± 7–9 cm, bobot awal ± 5 gram/ekor).',
      'Pergantian air sebagian (20–30%) diasumsikan dilakukan rutin setiap 5–7 hari.',
      'Angka DO, amonia, dan skor kesehatan merupakan model simulasi edukatif untuk mengamati arah hubungan antarvariabel.',
    ],
  },

  fishCards: [
    {
      id: 'lele',
      name: 'Ikan Lele (Clarias sp.)',
      imageSrc: '/src/assets/images/fish_ikan_lele_1795920687368.jpg',
      tagline: 'Tangguh di Lahan Sempit & Ember/Galon Bekas',
      oxygenNeed: 'Toleran oksigen rendah (≥ 3,0 mg/L)',
      idealDensity: '≤ 0,8 ekor/liter (misal ± 48–60 ekor untuk 60–80 L)',
      harvestTime: '± 2,5 – 3 bulan',
      feedType: 'Omnivora / karnivora (pelet protein tinggi)',
      facts: [
        'Memiliki organ pernapasan tambahan (arborescent) sehingga mampu mengambil oksigen langsung dari udara.',
        'Sangat populer untuk budi daya di ember atau galon bekas karena tahan terhadap keterbatasan ruang dan fluktuasi air.',
        'Tetap bisa stres dan terkena penyakit jika air penuh amonia dari sisa pakan yang membusuk.',
      ],
    },
    {
      id: 'nila',
      name: 'Ikan Nila (Oreochromis niloticus)',
      imageSrc: '/src/assets/images/fish_ikan_nila_1795920688379.jpg',
      tagline: 'Daging Tebal & Pertumbuhan Cepat',
      oxygenNeed: 'Butuh oksigen baik (≥ 4,5 mg/L)',
      idealDensity: '≤ 0,4 ekor/liter (misal 40 ekor per 100 L beraerator)',
      harvestTime: '± 4 – 5 bulan',
      feedType: 'Omnivora cenderung herbivora (pelet & tumbuhan air)',
      facts: [
        'Membutuhkan kadar oksigen terlarut lebih tinggi dibanding lele sehingga aerator sangat membantu di wadah kecil.',
        'Padat tebar harus lebih longgar daripada lele agar ikan tidak berebut oksigen dan pertumbuhannya merata.',
        'Cocok dipelihara di kolam terpal mini sekolah dengan sirkulasi atau aerasi yang terjaga.',
      ],
    },
    {
      id: 'gurame',
      name: 'Ikan Gurame (Osphronemus goramy)',
      imageSrc: '/src/assets/images/fish_ikan_gurame_1795920688520.jpg',
      tagline: 'Bernilai Ekonomi Tinggi, Butuh Ruang Luas',
      oxygenNeed: 'Butuh air tenang & jernih (≥ 4,5 mg/L)',
      idealDensity: '≤ 0,25 ekor/liter (butuh ruang gerak lebih luas)',
      harvestTime: '± 6 – 8 bulan',
      feedType: 'Herbivora / omnivora (daun talas, kangkung, pelet)',
      facts: [
        'Memiliki alat bantu napas labirin, tetapi sangat sensitif terhadap perubahan suhu mendadak dan air kotor.',
        'Masa panen relatif lama sehingga kurang efisien jika targetnya panen cepat di wadah ember kecil.',
        'Lebih cocok untuk kolam permanen atau kolam terpal berukuran sedang hingga besar.',
      ],
    },
  ],

  containerCards: [
    {
      id: 'budikdamber',
      name: 'Ember atau Galon Bekas (20–80 L)',
      imageSrc: '/src/assets/images/wadah_ember_galon_1795921048402.jpg',
      capacity: '20 – 80 liter air (Kapasitas Kecil)',
      costTier: 'Sangat Hemat (Rp65.000 – Rp95.000)',
      bestFor: 'Ikan Lele (bisa dipadu tanaman kangkung di atasnya)',
      pros: 'Ringkas, mudah dipindah, hemat air, bisa panen sayur sekaligus.',
      cons: 'Volume paling kecil sehingga air cepat keruh bila pakan berlebih.',
    },
    {
      id: 'akuarium',
      name: 'Akuarium Kaca / Bak Plastik (80–150 L)',
      imageSrc: '/src/assets/images/wadah_akuarium_bak_besar_1795929212824.jpg',
      capacity: '80 – 150 liter air (Kapasitas Sedang)',
      costTier: 'Menengah (Rp150.000 – Rp320.000)',
      bestFor: 'Ikan Lele atau Nila skala uji coba & pengamatan pertumbuhan',
      pros: 'Lebih lega dari ember/galon dan mudah diamati, cocok untuk sudut selasar sekolah.',
      cons: 'Akuarium kaca rawan pecah di luar ruangan dan butuh dudukan yang rata serta kuat.',
    },
    {
      id: 'kolam_terpal',
      name: 'Kolam Terpal Mini (1 × 1 × 0,5 m)',
      imageSrc: '/src/assets/images/wadah_kolam_terpal_1795921049128.jpg',
      capacity: '200 – 450 liter air (Kapasitas Paling Besar)',
      costTier: 'Terjangkau (Rp140.000 – Rp210.000)',
      bestFor: 'Ikan Lele atau Ikan Nila (dengan aerator) untuk panen bersama',
      pros: 'Kapasitas air paling luas di lahan sempit dan jauh lebih murah daripada kolam semen.',
      cons: 'Memerlukan rangka bambu/pipa/kayu yang kokoh untuk menahan tekanan air.',
    },
  ],

  waterFactors: [
    {
      title: 'Padat Tebar (ekor/liter)',
      formula: 'Rumus: Jumlah Benih ÷ Volume Air | Ideal: Lele ≤ 0,8 · Nila ≤ 0,4 ek/L',
      summary:
        'Menunjukkan kepadatan ikan tiap liter air. Untuk pemula di lahan sempit, padat tebar ideal Lele maksimal 0,8 ekor/liter (± 48–60 ekor di wadah 60–80 L), sedangkan Nila maksimal 0,4 ekor/liter (40 ekor per 100 L) agar ikan tidak stres berebut oksigen.',
    },
    {
      title: 'Oksigen Terlarut / DO (mg/L)',
      formula: 'Ideal: ≥ 5 mg/L (Lele toleran ≥ 3 mg/L, Nila ≥ 4,5 mg/L)',
      summary:
        'Gas oksigen yang larut di air untuk pernapasan insang ikan dan bakteri pengurai baik. Aerator meningkatkan pasokan oksigen secara signifikan.',
    },
    {
      title: 'Amonia / NH₃ (mg/L)',
      formula: 'Aman: < 0,10 mg/L | Bahaya: > 0,25 mg/L',
      summary:
        'Zat beracun hasil pembusukan sisa pakan dan kotoran ikan. Memberi pakan berlebihan membuat amonia melonjak cepat dan merusak insang.',
    },
    {
      title: 'Suhu & Derajat Keasaman (pH)',
      formula: 'Suhu ideal: 25–30 °C | pH netral: 6,5–8,0',
      summary:
        'Suhu dan pH yang stabil menjaga nafsu makan dan daya tahan tubuh ikan. Tempatkan wadah di area yang tidak terkena panas terik sepanjang hari.',
    },
  ],

  matchingActivity: {
    instruction:
      'Pasangkan setiap pernyataan kasus di kolam dengan konsep ilmiah yang paling tepat:',
    items: [
      {
        id: 'm1',
        prompt: 'Sisa pelet menumpuk di dasar ember lalu membusuk dan berbau menyengat.',
        correctKey: 'amonia',
      },
      {
        id: 'm2',
        prompt: 'Ikan nila sering berenang ke permukaan air sambil membuka-tutup mulutnya.',
        correctKey: 'oksigen',
      },
      {
        id: 'm3',
        prompt: 'Memasukkan 120 ekor benih ke dalam ember 60 liter membuat ikan saling berdesakan.',
        correctKey: 'padat_tebar',
      },
      {
        id: 'm4',
        prompt: 'Ikan lele mampu bertahan lebih lama di air minim oksigen dibanding ikan nila.',
        correctKey: 'arborescent',
      },
    ],
    options: [
      { key: 'amonia', label: 'Kenaikan kadar Amonia (NH₃) beracun' },
      { key: 'oksigen', label: 'Kekurangan Oksigen Terlarut (DO)' },
      { key: 'padat_tebar', label: 'Padat tebar berlebih (2,0 ekor/liter)' },
      { key: 'arborescent', label: 'Memiliki organ pernapasan tambahan arborescent' },
    ],
  },

  designChallenge: {
    budgetMax: 350000,
    areaLimit: '1,5 m × 1,5 m di belakang kelas',
    containers: [
      {
        id: 'budikdamber_2',
        name: '2 Unit Ember atau Galon Bekas (2 × 80 L = 120 L air efektif)',
        volumeLiter: 120,
        price: 150000,
        note: 'Hemat biaya, mudah dikelola berkelompok, bisa ditambah kangkung di tutup ember.',
      },
      {
        id: 'terpal_mini',
        name: '1 Kolam Terpal Mini Rangka Bambu/Pipa (250 L air efektif)',
        volumeLiter: 250,
        price: 185000,
        note: 'Kapasitas air lebih lega untuk panen bersama kelas, stabil menjaga suhu.',
      },
      {
        id: 'akuarium_kaca',
        name: '1 Akuarium Kaca 100 L (80 L air efektif)',
        volumeLiter: 80,
        price: 260000,
        note: 'Harga mahal untuk volume kecil dan berisiko pecah di area luar kelas.',
      },
    ],
    speciesOptions: [
      {
        id: 'lele',
        name: 'Benih Lele (7–9 cm)',
        pricePerFish: 600,
        recommendedDensityMax: 0.8,
        minOxygen: 3.0,
      },
      {
        id: 'nila',
        name: 'Benih Nila (7–9 cm)',
        pricePerFish: 900,
        recommendedDensityMax: 0.4,
        minOxygen: 4.5,
      },
    ],
    feedPackages: [
      {
        id: 'pelet_2kg',
        name: 'Pelet Apung Starter + Grower (2 kg — cukup ± 1 bulan awal)',
        price: 36000,
        sufficientForFish: 80,
      },
      {
        id: 'pelet_4kg',
        name: 'Pelet Apung Lengkap (4 kg — cukup hingga panen skala kecil)',
        price: 68000,
        sufficientForFish: 160,
      },
    ],
    addons: [
      {
        id: 'aerator',
        name: 'Pompa Aerator Mini + Selang & Batu Aerasi',
        price: 55000,
        effect: 'Menambah oksigen terlarut (+2,2 mg/L), wajib jika memilih ikan nila.',
      },
      {
        id: 'kangkung',
        name: 'Paket Gelas Plastik + Bibit Kangkung (Akuaponik)',
        price: 18000,
        effect: 'Akar kangkung menyerap sisa zat hara/amonia air dan menghasilkan sayur segar.',
      },
      {
        id: 'probiotik',
        name: 'Probiotik Perikanan (EM4) + Serokan Halus',
        price: 25000,
        effect: 'Membantu menguraikan sisa kotoran organik dan menjaga kualitas air.',
      },
    ],
  },

  quizQuestions: [
    {
      id: 1,
      question:
        'Sekolah memiliki sudut lahan 1,2 m × 1,2 m yang tidak terkena atap penuh dan anggaran terbatas. Ikan konsumsi apa yang paling tahan terhadap keterbatasan ruang serta oksigen rendah untuk pemula?',
      options: [
        'Ikan Gurame karena pertumbuhannya paling cepat',
        'Ikan Lele karena memiliki organ arborescent untuk mengambil oksigen udara',
        'Ikan Nila karena tidak memerlukan oksigen terlarut sama sekali',
        'Ikan Patin ukuran induk agar langsung dipanen besok',
      ],
      correctIndex: 1,
      explanation:
        'Ikan Lele memiliki organ pernapasan tambahan bernama arborescent sehingga lebih toleran terhadap kadar oksigen terlarut yang lebih rendah dan cocok untuk wadah ember/galon bekas atau kolam mini lahan sempit.',
    },
    {
      id: 2,
      question:
        'Seorang siswa mengisi ember berkapasitas air efektif 60 liter dengan 45 ekor benih lele. Berapakah padat tebar benih dalam wadah tersebut?',
      options: [
        '0,50 ekor/liter',
        '0,75 ekor/liter',
        '1,33 ekor/liter',
        '15,0 ekor/liter',
      ],
      correctIndex: 1,
      explanation:
        'Padat tebar dihitung dengan rumus Jumlah Benih ÷ Volume Air = 45 ekor ÷ 60 liter = 0,75 ekor/liter. Angka ini masih berada dalam batas wajar untuk pemeliharaan lele di wadah ember atau galon bekas.',
    },
    {
      id: 3,
      question:
        'Di kolam uji coba, siswa memberi pakan pelet sangat banyak (6–7% bobot tubuh/hari) agar ikan cepat gemuk. Dampak paling tepat yang terjadi di air kolam adalah...',
      options: [
        'Oksigen terlarut meningkat tajam karena pelet menghasilkan oksigen',
        'Sisa pakan membusuk menjadi amonia (NH₃) beracun dan menguras oksigen terlarut',
        'Padat tebar ikan otomatis menurun sehingga air semakin jernih',
        'Ikan berhenti membutuhkan air bersih',
      ],
      correctIndex: 1,
      explanation:
        'Pakan berlebih tidak habis dimakan ikan, mengendap di dasar wadah, dan diuraikan bakteri menjadi amonia (NH₃) yang beracun sekaligus mengonsumsi oksigen terlarut.',
    },
    {
      id: 4,
      question:
        'Berdasarkan eksperimen di Lab Maya, jika jumlah benih dinaikkan dua kali lipat sementara volume air dan aerasi tetap sama, maka perubahan yang benar adalah...',
      options: [
        'Padat tebar naik, oksigen terlarut turun, dan amonia naik',
        'Padat tebar turun, oksigen terlarut naik, dan amonia turun',
        'Padat tebar tetap, namun ikan menjadi lebih sehat',
        'Oksigen terlarut dan amonia sama-sama meningkat dua kali lipat',
      ],
      correctIndex: 0,
      explanation:
        'Volume air tetap dengan jumlah benih dua kali lipat menggandakan padat tebar (ekor/L). Konsumsi oksigen dan buangan metabolisme meningkat sehingga DO menurun dan kadar amonia naik.',
    },
    {
      id: 5,
      question:
        'Kelompok Budi Daya Kelas VII ingin memelihara 60 ekor benih Ikan Nila di kolam terpal bervolume 200 liter air. Langkah paling bijak agar ikan nila tetap sehat hingga panen adalah...',
      options: [
        'Mematikan aerator agar air tenang dan memberi pakan 7% tiap hari',
        'Menambahkan 100 ekor lele ke kolam yang sama',
        'Memasang aerator untuk menjaga DO ≥ 4,5 mg/L, memberi pakan terukur ± 3%, dan mengganti sebagian air berkala',
        'Mengurangi volume air menjadi 50 liter agar ikan mudah ditangkap',
      ],
      correctIndex: 2,
      explanation:
        'Padat tebar 60 ÷ 200 = 0,30 ekor/L tergolong ideal untuk nila. Dengan aerator untuk menjaga DO, pakan terukur (± 3%), serta penggantian sebagian air berkala, kadar amonia tetap aman dan ikan tumbuh optimal.',
    },
  ],

  levels: [
    { minPoints: 0, title: 'Pemula Kolam', desc: 'Baru memulai petualangan budi daya perairan.' },
    { minPoints: 180, title: 'Pengamat Kualitas Air', desc: 'Memahami dasar oksigen, amonia, dan padat tebar.' },
    { minPoints: 320, title: 'Peneliti Lab Maya', desc: 'Terampil menganalisis data percobaan kolam virtual.' },
    { minPoints: 440, title: 'Juragan Ikan Lahan Sempit', desc: 'Menguasai konsep, analisis data, dan rekayasa sistem hemat biaya!' },
  ],

  scienceReferences: [
    'Kemendikbudristek — Buku Panduan Guru & Siswa Prakarya: Budi Daya untuk SMP/MTs Kelas VII (Kurikulum Merdeka).',
    'Kementerian Kelautan dan Perikanan (KKP) RI — Pedoman Teknis Budi Daya Ikan dalam Wadah Sederhana (Ember/Galon Bekas) dan Kolam Terpal Skala Rumah Tangga.',
    'Standar Umum Kualitas Air Budi Daya Air Tawar (SNI / Pedoman Teknis Perikanan): DO ideal ≥ 4–5 mg/L (Lele toleran ≥ 3 mg/L), Amonia toksik diupayakan < 0,1 mg/L, pH 6,5–8,0.',
  ],

  glossaryTerms: [
    {
      term: 'DO',
      fullName: 'Dissolved Oxygen (Oksigen Terlarut)',
      category: 'Kualitas Air',
      meaning:
        'Gas oksigen yang terlarut di dalam air dan dihirup ikan melalui insang. Jika DO terlalu rendah, ikan akan naik ke permukaan dan megap-megap.',
      idealRange: 'Ideal ≥ 5,0 mg/L (Nila min. 4,5 mg/L · Lele toleran ≥ 3,0 mg/L)',
    },
    {
      term: 'NH₃ (Amonia)',
      fullName: 'Senyawa Amonia (Nitrogen-Amonia)',
      category: 'Kualitas Air',
      meaning:
        'Zat sisa metabolisme ikan dan hasil pembusukan pelet pakan yang tidak habis termakan. Dalam kadar tinggi bersifat racun yang merusak insang ikan.',
      idealRange: 'Aman < 0,10 mg/L · Waspada 0,10–0,25 mg/L · Berbahaya > 0,25 mg/L',
    },
    {
      term: 'pH',
      fullName: 'Potential of Hydrogen (Derajat Keasaman)',
      category: 'Kualitas Air',
      meaning:
        'Ukuran tingkat keasaman atau kebasaan air (skala 0–14). Penulisan bakunya huruf "p" kecil dan "H" besar. Air terlalu asam atau terlalu basa membuat ikan stres.',
      idealRange: 'Netral ideal: pH 6,5 – 8,0 (di Lab Maya dijaga tetap 7,2)',
    },
    {
      term: 'mg/L',
      fullName: 'Miligram per Liter',
      category: 'Kualitas Air',
      meaning:
        'Satuan konsentrasi zat terlarut (misalnya oksigen DO atau amonia) di dalam setiap 1 liter air kolam. Sering disebut juga ppm (bagian per sejuta).',
      idealRange: '1 mg/L setara dengan 1 bagian zat dalam 1.000.000 bagian air',
    },
    {
      term: 'Padat Tebar',
      fullName: 'Kepadatan Benih per Volume Air',
      category: 'Kualitas Air',
      meaning:
        'Perbandingan antara jumlah benih ikan (ekor) dengan volume air wadah (liter). Dihitung dengan rumus: Jumlah Benih ÷ Volume Air.',
      idealRange: 'Lele pemula ≤ 0,8 ekor/L · Nila pemula ≤ 0,4 ekor/L',
    },
    {
      term: 'Aerator',
      fullName: 'Pompa Gelembung Udara / Aerasi',
      category: 'Alat & Sistem',
      meaning:
        'Alat listrik kecil yang meniupkan udara melalui selang dan batu aerasi ke dasar wadah untuk menambah oksigen terlarut (DO) serta menjaga sirkulasi air.',
      idealRange: 'Sangat dianjurkan untuk Ikan Nila dan wadah padat tebar sedang',
    },
    {
      term: 'Akuaponik',
      fullName: 'Akuakultur + Hidroponik',
      category: 'Alat & Sistem',
      meaning:
        'Sistem memelihara ikan sekaligus menanam sayuran (seperti kangkung) di atas wadah. Akar tanaman menyerap zat hara kotoran ikan agar air lebih bersih.',
      idealRange: 'Hemat lahan & menghasilkan panen ganda (ikan + sayur)',
    },
    {
      term: 'EM4 / Probiotik',
      fullName: 'Effective Microorganisms 4 (Bakteri Baik)',
      category: 'Alat & Sistem',
      meaning:
        'Cairan berisi bakteri pengurai menguntungkan yang membantu mengurai sisa pakan dan kotoran ikan di dasar air agar kadar amonia tidak cepat melonjak.',
      idealRange: 'Diberikan terukur sesuai aturan kemasan saat persiapan air',
    },
    {
      term: 'Pelet (Pakan Ikan)',
      fullName: 'Pakan Buatan Berbentuk Butiran Kering',
      category: 'Alat & Sistem',
      meaning:
        'Pakan ikan buatan pabrik berbentuk butiran padat yang mengandung protein, karbohidrat, lemak, vitamin, dan mineral. Tersedia jenis pelet apung agar mudah dipantau; jika berlebihan, sisa pelet membusuk menjadi amonia.',
      idealRange: 'Diberikan terukur sekitar 2–4% bobot tubuh ikan per hari',
    },
    {
      term: 'Arborescent',
      fullName: 'Organ Pernapasan Tambahan Ikan Lele',
      category: 'Biologi & Lab',
      meaning:
        'Alat bantu napas di dekat insang ikan lele berbentuk mirip tajuk pohon yang membuatnya mampu menghirup oksigen langsung dari udara permukaan.',
      idealRange: 'Membuat lele lebih tahan di wadah sempit dibanding nila',
    },
    {
      term: 'Labirin',
      fullName: 'Organ Pernapasan Tambahan Ikan Gurame',
      category: 'Biologi & Lab',
      meaning:
        'Lipatan selaput khusus di rongga insang ikan gurame yang berfungsi membantu mengambil oksigen dari udara saat kadar oksigen air menurun.',
      idealRange: 'Dimiliki oleh gurame, betok, dan cupang',
    },
    {
      term: 'Variabel Bebas, Terikat & Kontrol',
      fullName: 'Istilah Rancangan Percobaan Ilmiah',
      category: 'Biologi & Lab',
      meaning:
        'Variabel Bebas: faktor yang sengaja diubah-ubah (volume, benih, pakan, aerator). Variabel Terikat: hasil yang diamati (DO, amonia, kesehatan). Variabel Kontrol: faktor yang dibuat tetap (suhu 27 °C, pH 7,2).',
      idealRange: 'Digunakan pada Misi 3 & Misi 4 saat eksperimen Lab Maya',
    },
  ],
};
