// ==========================================
// MATHBUDDY - UNIFIED BILINGUAL SYSTEM
// ==========================================

const translations = {
  ms: {
    // Navigasi & Global
    nav_title: "MathBuddy Adventure",
    nav_subtitle: "Dunia Matematik Tahun 4",
    nav_money: "💵 Modul Wang",
    nav_fraction: "🍕 Modul Pecahan",
    nav_kayak: "🛶 Cabaran Kayak",
    nav_notes: "📖 Nota Poket",
    nav_menu: "← Menu Utama",
    btn_start: "Mula Latihan →",
    btn_open_notes: "Buka Nota →",
    footer_text: "MathBuddy: Media Pembelajaran Interaktif STEM (Matematik Tahun 4 KSSR)",
	footer_team: "Pasukan Pembangun",
	footer_back_hub: "Kembali ke Hab Utama",
    brand_name: "MathBuddy Adventure",
    brand_sub: "Pusat Ilmu Matematik",

    // index.html
    hero_eyebrow: "✨ MISI PEMBELAJARAN BERMULA!",
    home_welcome: "Selamat Datang ke MathBuddy!",
    home_desc: "Terokai dunia matematik, selesaikan cabaran dan kumpulkan ganjaran sambil belajar!",
    btn_explore: "🚀 Teroka Misi",
    hero_speech: "Jom belajar!",
    player_title: "Penjelajah Matematik",
    btn_change_avatar: "Tukar Ikon",
    player_desc: "Teruskan latihan untuk mengumpul XP dan membuka tahap baharu.",
    total_xp: "Jumlah XP",
    missions_eyebrow: "PILIH PENGEMBARAAN ANDA",
    missions_title: "🌈 Peta Misi",
    missions_desc: "Pilih aktiviti dan cuba cabaran matematik.",
    card_money_title: "Mata Wang Malaysia",
    card_money_desc: "Kira nilai wang kertas dan duit syiling untuk menyelesaikan cabaran membeli-belah.",
    card_frac_title: "Pecahan Pizza",
    card_frac_desc: "Kenali pengangka dan penyebut dengan menyusun kepingan pizza untuk melengkapkan pesanan.",
    card_kayak_title: "Lumba Kayak Pantas",
    card_kayak_desc: "Kira persamaan tambah, tolak, dan pecahan pada garis nombor untuk melepasi halangan batu!",
    card_notes_title: "Nota Poket & Rumus",
    card_notes_desc: "Baca nota ringkas, fahami rumus dan ulang kaji sebelum mencuba misi.",
    reward_practice: "⭐ Ganjaran latihan",
    reward_game: "🏆 Cabaran pantas",
    reward_learn_first: "📖 Belajar dahulu",
    btn_start_mission: "Mula Misi →",
    daily_missions_title: "📅 Misi Harian",
    daily_missions_desc: "Selesaikan tugasan harian untuk kumpul XP tambahan!",
    trophy_cabinet_title: "🏆 Kabinet Trofi",
    trophy_cabinet_desc: "Koleksi lencana pencapaian anda sepanjang pengembaraan.",
    quote_title: "Setiap soalan ialah satu peluang untuk belajar!",
    quote_desc: "Tidak mengapa jika jawapan salah. Cuba lagi, gunakan petunjuk dan raikan kemajuan anda.",
    avatar_modal_title: "Pilih Ikon Penjelajah",
    avatar_modal_desc: "Pilih avatar kesukaan anda untuk MathBuddy!",
    btn_close: "Tutup",

    // nota.html
    notes_eyebrow: "PUSAT ILMU PENGEMBARA",
    notes_hero_title: "Pilih Nota Pembelajaran",
    notes_hero_desc: "Kuasai konsep asas dahulu. Kemudian, gunakan ilmu anda untuk menyelesaikan misi MathBuddy!",
    note_money_badge: "TOPIK 01 · WANG",
    note_money_title: "Nota: Mata Wang Malaysia",
    note_money_desc: "Ulang kaji nilai ringgit dan sen, penukaran nilai wang, operasi wang dan pengiraan jumlah pembelian.",
    note_money_btn: "Baca Nota Wang",
    note_frac_badge: "TOPIK 02 · PECAHAN",
    note_frac_title: "Nota: Pecahan Wajar",
    note_frac_desc: "Fahami pengangka dan penyebut, pecahan setara, saiz bahagian dan perbandingan pecahan.",
    note_frac_btn: "Baca Nota Pecahan",
    notes_back_map: "🗺️ Kembali ke Peta Pengembaraan",

    // wang.html
    money_page_title: "Modul Mata Wang Malaysia",
    money_desc_sub: "Pilih wang kertas dan syiling untuk dimasukkan ke dalam bekas bayaran.",
    money_target_label: "JUMLAH SASARAN",
    money_bank_title: "Bank Wang (Klik / Drag):",
    money_tray_title: "📥 Bekas Bayaran (Slot Duit):",
    btn_clear: "Padam Semua",
    money_empty_hint: "Klik atau tarik gambar duit ke sini...",
    money_current_sum: "Jumlah Semasa:",
    btn_check_answer: "Semak Jawapan",
    btn_next_level: "Level Seterusnya →",
    tutor_title: "MathBuddy AI Tutor",
    tutor_active: "● Bimbingan Aktif",
    tutor_default_money: "Hai! Klik atau seret gambar wang kertas dan syiling ke dalam bekas untuk mencukupkan nilai sasaran yang diminta.",

    // pecahan.html
    frac_page_title: "Modul Pecahan Pizza",
    frac_desc_sub: "Dapur Pecahan Interaktif · Tahun 4",
    frac_target_label: "SASARAN",
    frac_kitchen_title: "Dapur (Klik / Drag):",
    frac_plate_title: "🍽️ Pinggan Hidangan:",
    plate_empty_hint: "Kosong",
    frac_current_val: "PECAHAN SEMASA",
    tutor_frac_mode: "● Mod Pecahan",
    tutor_default_frac: "Ingat: Nombor atas (pengangka) ialah bilangan kepingan yang perlu diisi ke pinggan!",

    // kayak.html & peta.html
    kayak_page_title: "Lumba Kayak number line",
    kayak_desc_sub: "Latihan Pantas Tambah & Tolak (Math Fluency)",
    map_page_title: "Peta Pengembaraan MathBuddy",
    map_desc_sub: "Pilih stesen pengembaraan untuk memulakan misi matematik anda!"
  },

  en: {
    // Navigasi & Global
    nav_title: "MathBuddy Adventure",
    nav_subtitle: "Year 4 Mathematics World",
    nav_money: "💵 Money Module",
    nav_fraction: "🍕 Fraction Module",
    nav_kayak: "🛶 Kayak Challenge",
    nav_notes: "📖 Quick Notes",
    nav_menu: "← Main Menu",
    btn_start: "Start Practice →",
    btn_open_notes: "Open Notes →",
    footer_text: "MathBuddy: Interactive STEM Learning Media (Year 4 KSSR Mathematics)",
	footer_team: "Development Team",
	footer_back_hub: "Back to Main Hub",
    brand_name: "MathBuddy Adventure",
    brand_sub: "Math Learning Center",

    // index.html
    hero_eyebrow: "✨ LEARNING QUEST BEGINS!",
    home_welcome: "Welcome to MathBuddy!",
    home_desc: "Explore mathematics, conquer challenges, and collect rewards while learning!",
    btn_explore: "🚀 Explore Quests",
    hero_speech: "Let's learn!",
    player_title: "Math Explorer",
    btn_change_avatar: "Change Icon",
    player_desc: "Keep practicing to gain XP and unlock new adventure levels.",
    total_xp: "Total XP",
    missions_eyebrow: "CHOOSE YOUR ADVENTURE",
    missions_title: "🌈 Quest Map",
    missions_desc: "Pick an activity and take on fun math challenges.",
    card_money_title: "Malaysian Currency",
    card_money_desc: "Count banknotes and coins to solve interactive shopping challenges.",
    card_frac_title: "Pizza Fractions",
    card_frac_desc: "Learn numerators and denominators by serving pizza slices to fulfill orders.",
    card_kayak_title: "Speed Kayak Race",
    card_kayak_desc: "Solve addition, subtraction, and fraction equations on a number line to dodge rock obstacles!",
    card_notes_title: "Pocket Notes & Formulas",
    card_notes_desc: "Read summaries, master formulas, and revise before starting your mission.",
    reward_practice: "⭐ Practice reward",
    reward_game: "🏆 Speed challenge",
    reward_learn_first: "📖 Learn first",
    btn_start_mission: "Start Quest →",
    daily_missions_title: "📅 Daily Missions",
    daily_missions_desc: "Complete daily tasks to earn bonus XP!",
    trophy_cabinet_title: "🏆 Trophy Cabinet",
    trophy_cabinet_desc: "Your collection of achievement badges along your adventure.",
    quote_title: "Every mistake is a chance to learn!",
    quote_desc: "It is okay to get an answer wrong. Try again, use hints, and celebrate your progress.",
    avatar_modal_title: "Choose Explorer Icon",
    avatar_modal_desc: "Select your favorite avatar for your MathBuddy profile!",
    btn_close: "Close",

    // nota.html
    notes_eyebrow: "EXPLORER'S KNOWLEDGE CENTER",
    notes_hero_title: "Select Learning Notes",
    notes_hero_desc: "Master the fundamentals first. Then, apply your knowledge to solve MathBuddy quests!",
    note_money_badge: "TOPIC 01 · MONEY",
    note_money_title: "Notes: Malaysian Currency",
    note_money_desc: "Review ringgit and cents, currency conversions, money operations, and calculating total purchase.",
    note_money_btn: "Read Money Notes",
    note_frac_badge: "TOPIC 02 · FRACTIONS",
    note_frac_title: "Notes: Proper Fractions",
    note_frac_desc: "Understand numerator and denominator, equivalent fractions, part sizes, and fraction comparisons.",
    note_frac_btn: "Read Fraction Notes",
    notes_back_map: "🗺️ Return to Adventure Map",

    // wang.html
    money_page_title: "Malaysian Currency Module",
    money_desc_sub: "Select banknotes and coins to place into the payment tray.",
    money_target_label: "TARGET AMOUNT",
    money_bank_title: "Money Vault (Click / Drag):",
    money_tray_title: "📥 Payment Tray (Money Slot):",
    btn_clear: "Clear All",
    money_empty_hint: "Click or drag money images here...",
    money_current_sum: "Current Total:",
    btn_check_answer: "Submit Answer",
    btn_next_level: "Next Level →",
    tutor_title: "MathBuddy AI Tutor",
    tutor_active: "● Active Guidance",
    tutor_default_money: "Hi! Click or drag banknotes and coins into the tray to match the target amount required.",

    // pecahan.html
    frac_page_title: "Pizza Fraction Module",
    frac_desc_sub: "Interactive Fraction Kitchen · Year 4",
    frac_target_label: "TARGET",
    frac_kitchen_title: "Kitchen (Click / Drag):",
    frac_plate_title: "🍽️ Serving Plate:",
    plate_empty_hint: "Empty",
    frac_current_val: "CURRENT FRACTION",
    tutor_frac_mode: "● Fraction Mode",
    tutor_default_frac: "Remember: The top number (numerator) is the number of slices to place on the plate!",

    // kayak.html & peta.html
    kayak_page_title: "Number Line Kayak Race",
    kayak_desc_sub: "Fast Addition & Subtraction Practice (Math Fluency)",
    map_page_title: "MathBuddy Adventure Map",
    map_desc_sub: "Choose an adventure station to start your math quest!"
  }
};

// ==========================================
// PADANAN FRASA DINAMIK LENGKAP SEMUA MODUL
// ==========================================
const DYNAMIC_PHRASES = {
  // 1. PECAHAN.HTML (termasuk header, label & AI Buddy)
  "Modul Pecahan Pizza": "Pizza Fraction Module",
  "Dapur Pecahan Interaktif · Tahun 4": "Interactive Fraction Kitchen · Year 4",
  "Dapur Pecahan Interaktif • Tahun 4": "Interactive Fraction Kitchen • Year 4",
  "Dapur Pecahan Interaktif": "Interactive Fraction Kitchen",
  "← Peta Pecahan": "← Fraction Map",
  "Peta Pecahan": "Fraction Map",
  "Beg Alat": "Tool Bag",
  "SASARAN": "TARGET",
  "Piring Pizza Interaktif": "Interactive Pizza Plate",
  "Kosongkan": "Clear",
  "Kosong": "Empty",
  "Klik pizza slices untuk membentuk pecahan sasaran yang diminta.": "Click pizza slices to form the requested target fraction.",
  "Klik kepingan pizza untuk membentuk pecahan sasaran yang diminta.": "Click pizza slices to form the requested target fraction.",
  "Klik pada mana-mana pizza slices untuk pilih atau batal.": "Click on any pizza slices to select or deselect.",
  "Klik pada mana-mana kepingan pizza untuk pilih atau batal.": "Click on any pizza slices to select or deselect.",
  "NILAI PILIHAN ANDA": "YOUR SELECTED VALUE",
  "PECAHAN SEMASA": "CURRENT FRACTION",
  "Pecahan Semasa": "Current Fraction",
  "pizza slices dipilih": "pizza slices selected",
  "pizza slice dipilih": "pizza slice selected",
  "kepingan pizza dipilih": "pizza slices selected",
  "keping pizza dipilih": "pizza slices selected",
  "✨ Semak Jawapan →": "✨ Check Answer →",
  "Semak Jawapan →": "Check Answer →",
  "Semak Jawapan": "Check Answer",
  "Level Seterusnya →": "Next Level →",
  "· Sedia membimbing anda": "· Ready to guide you",
  "• Sedia membimbing anda": "• Ready to guide you",
  "Sedia membimbing anda": "Ready to guide you",
  "· Penerangan aras": "· Level guide",
  "• Penerangan aras": "• Level guide",
  "Penerangan aras": "Level guide",
  "Misi:": "Mission:",
  "Sasaran ialah": "The target is",
  "Setiap pizza dipotong kepada": "Each pizza is cut into",
  ". Setiap pizza dipotong kepada": ". Each pizza is cut into",
  "Setiap cupcake dipotong kepada": "Each cupcake is cut into",
  ". Setiap cupcake dipotong kepada": ". Each cupcake is cut into",
  "Setiap cendawan dipotong kepada": "Each mushroom is cut into",
  ". Setiap cendawan dipotong kepada": ". Each mushroom is cut into",
  "Klik": "Click",
  ". Klik": ". Click",
  "Tips": "Tips",
  "Fakta": "Facts",
  "Misi Ini": "This Mission",
  "Petunjuk": "Hint",
  "denominator ialah nombor bawah. Penuhkan 1 piring pizza dahulu untuk membentuk 1 nombor bulat!": "The denominator is the bottom number. Fill 1 pizza plate first to form 1 whole number!",
  "Penyebut ialah nombor bawah. Penuhkan 1 piring pizza dahulu untuk membentuk 1 nombor bulat!": "The denominator is the bottom number. Fill 1 pizza plate first to form 1 whole number!",
  "numerator ialah nombor atas yang menunjukkan bilangan bahagian yang dipilih.": "The numerator is the top number showing how many parts are selected.",
  "Pengangka ialah nombor atas yang menunjukkan bilangan bahagian yang dipilih.": "The numerator is the top number showing how many parts are selected.",
  "Sila pilih sekurang-kurangnya satu pizza slice dahulu!": "Please select at least one pizza slice first!",
  "Sila pilih sekurang-kurangnya satu kepingan pizza dahulu!": "Please select at least one pizza slice first!",
  "Tahniah! Jawapan anda tepat sekali!": "Congratulations! Your answer is spot on!",
  "Belum tepat lagi. Cuba kira semula bilangan pizza slices!": "Not quite right yet. Try recounting the pizza slices!",
  "Belum tepat lagi. Cuba kira semula bilangan kepingan pizza!": "Not quite right yet. Try recounting the pizza slices!",
  "Tahniah! Semua tahap pecahan telah selesai!": "Congratulations! All fraction levels are completed!",

  // 2. KAYAK.HTML (termasuk 'number line' dalam teks asal)
  "Lumba Kayak number line": "Number Line Kayak Race",
  "Lumba Kayak Garis Nombor": "Number Line Kayak Race",
  "Lumba Kayak Pantas": "Speed Kayak Race",
  "Latihan Pantas Tambah & Tolak (Math Fluency)": "Fast Addition & Subtraction Practice (Math Fluency)",
  "← Menu Utama": "← Main Menu",
  "HALANGAN": "OBSTACLE",
  "Halangan": "Obstacle",
  "Cari laluan terbuka pada number line & pilih persamaan yang tepat!": "Find the open lane on the number line & choose the matching equation!",
  "Cari laluan terbuka pada garis nombor & pilih persamaan yang tepat!": "Find the open lane on the number line & choose the matching equation!",
  "MOD:": "MODE:",
  "MOD": "MODE",
  "Nombor Bulat (0 – 10)": "Whole Numbers (0 – 10)",
  "Nombor Bulat (0 - 10)": "Whole Numbers (0 – 10)",
  "Nombor Bulat (0 – 20)": "Whole Numbers (0 – 20)",
  "Nombor Bulat (0 - 20)": "Whole Numbers (0 – 20)",
  "Tambah & Tolak (0 – 10)": "Addition & Subtraction (0 – 10)",
  "Tambah & Tolak (0 – 20)": "Addition & Subtraction (0 – 20)",
  "Pecahan (0 – 1)": "Fractions (0 – 1)",
  "Pecahan (0 - 1)": "Fractions (0 – 1)",
  "Pecahan Wajar": "Proper Fractions",
  "Campuran": "Mixed",
  "Sedia untuk Berlumba?": "Ready to Race?",
  "Perhatikan kedudukan ruang kosong (▲) antara batu mengikut nombor di bawah sungai. Pilih persamaan matematik yang menghasilkan nombor tersebut untuk meluncur laju!": "Observe the position of the open gap (▲) between the rocks according to the numbers below the river. Choose the math equation that equals that number to paddle fast!",
  "⚡ Mula Perlumbaan!": "⚡ Start Race!",
  "Mula Perlumbaan!": "Start Race!",
  "Mula Berdayung": "Start Paddling",
  "Pilih persamaan yang sepadan dengan laluan terbuka:": "Choose the equation that matches the open lane:",
  "Tepat! Kayak meluncur laju melepasi batu!": "Spot on! The kayak glides past the rocks!",
  "Alamak! Terlanggar batu! Cuba lagi pada laluan seterusnya.": "Oops! Hit a rock! Try again on the next lane.",
  "Perlumbaan Tamat!": "Race Finished!",
  "Masa Tamat!": "Time's Up!",
  "Permainan Tamat": "Game Over",
  "Tahniah! Anda berjaya melepasi semua halangan!": "Congratulations! You cleared all obstacles!",
  "Main Semula": "Play Again",
  "Cuba Lagi": "Try Again",
  "Skor": "Score",
  "Markah": "Score",
  "Masa": "Time",
  "Baki Masa": "Time Left",
  "Nyawa": "Lives",
  "Jarak": "Distance",
  "Kelajuan": "Speed",

  // 3. PETA.HTML (Peta Pengembaraan, Peta Wang & Peta Pecahan)
  "Peta Pengembaraan": "Adventure Map",
  "Peta Misi": "Quest Map",
  "Peta Misi: Mata Wang Malaysia": "Quest Map: Malaysian Currency",
  "Peta Misi: Pecahan Pizza": "Quest Map: Pizza Fractions",
  "Peta Misi: Pecahan": "Quest Map: Fractions",
  "Matematik Tahun 4 KSSR": "Year 4 KSSR Mathematics",
  "← Hab Utama": "← Main Hub",
  "Hab Utama": "Main Hub",
  "Peta Wang": "Money Map",
  "Level 1: Tambang Bas": "Level 1: Bus Fare",
  "Level 2: Buku Latihan": "Level 2: Exercise Books",
  "Level 3: Pasar Raya": "Level 3: Supermarket",
  "Level 4: Jimat & Derma": "Level 4: Save & Donate",
  "Pulau Pecahan": "Fraction Island",
  "Zon Pecahan": "Fraction Zone",
  "Stesen Pecahan": "Fraction Station",
  "Kerajaan Pecahan": "Fraction Kingdom",
  "Lembah Wang": "Money Valley",
  "Pulau Wang": "Money Island",
  "Zon Wang": "Money Zone",
  "Stesen Wang": "Money Station",
  "Sungai Kayak": "Kayak River",
  "Zon Kayak": "Kayak Zone",
  "Stesen Kayak": "Kayak Station",
  "Perpustakaan Nota": "Notes Library",
  "Menara Ilmu": "Knowledge Tower",
  "Pecahan Asas": "Basic Fractions",
  "Pecahan Setara": "Equivalent Fractions",
  "Pecahan Tak Wajar": "Improper Fractions",
  "Nombor Bercampur": "Mixed Numbers",
  "Banding Pecahan": "Compare Fractions",
  "Pilih stesen di peta untuk melihat butiran misi": "Select a station on the map to view quest details",
  "Pilih tahap untuk mula bermain": "Choose a level to start playing",
  "Kuasai konsep pecahan langkah demi langkah": "Master fraction concepts step by step",
  "Kuasai konsep pengangka, penyebut dan pecahan setara melalui cabaran pizza interaktif.": "Master numerators, denominators, and equivalent fractions through interactive pizza challenges.",
  "Selesaikan cabaran pengiraan mata wang Ringgit Malaysia dan sen.": "Solve Malaysian Ringgit and sen currency calculation challenges.",
  "Uji kepantasan mengira pada garis nombor sambil mendayung kayak.": "Test your calculation speed on a number line while paddling a kayak.",
  "Ulang kaji rumus dan konsep penting sebelum memulakan cabaran.": "Review key formulas and concepts before starting your challenge.",
  "Teroka Zon": "Explore Zone",
  "Masuk Misi": "Enter Quest",
  "Status Misi": "Quest Status",
  "Sedia Dimainkan": "Ready to Play",
  "Mula Tahap": "Start Level",
  "Selesai": "Completed",
  "Terkunci": "Locked",
  "Dibuka": "Unlocked",

  // 4. SETTINGS-MODAL.JS
  "Tetapan": "Settings",
  "Tetapan Aplikasi": "App Settings",
  "Tetapan Permainan": "Game Settings",
  "Sesuaikan pengalaman pembelajaran anda": "Customize your learning experience",
  "Sesuaikan pengalaman pembelajaran MathBuddy anda": "Customize your MathBuddy learning experience",
  "Mod Gelap": "Dark Mode",
  "Tukar paparan tema cerah atau gelap": "Switch between light or dark display theme",
  "Tukar tema paparan cerah atau gelap": "Switch between light or dark display theme",
  "Kesan Bunyi": "Sound Effects",
  "Bunyi interaksi butang dan ganjaran": "Button interaction and reward sound effects",
  "Muzik Latar": "Background Music",
  "Bahasa": "Language",
  "Bahasa Paparan": "Display Language",
  "Pilih bahasa pilihan anda": "Choose your preferred language",
  "Pilih bahasa antara muka aplikasi": "Choose the application interface language",
  "Bahasa Melayu": "Malay",
  "Bahasa Inggeris": "English",
  "Tukar Bahasa": "Switch Language",
  "Profil Penjelajah": "Explorer Profile",
  "Nama Penjelajah": "Explorer Name",
  "Tukar Avatar": "Change Avatar",
  "Kemajuan Pembelajaran": "Learning Progress",
  "Set Semula Kemajuan": "Reset Progress",
  "Padam semua rekod XP dan lencana": "Clear all XP records and badges",
  "Padam semua rekod XP dan trofi": "Clear all XP records and trophies",
  "Simpan Tetapan": "Save Settings",
  "Tutup": "Close",

  // 5. INDEX.HTML (Misi Harian, Kabinet Trofi & Kad Kayak)
  "Misi Harian": "Daily Missions",
  "Selesaikan tugasan harian untuk kumpul XP tambahan!": "Complete daily tasks to earn bonus XP!",
  "Kabinet Trofi": "Trophy Cabinet",
  "Koleksi lencana pencapaian anda": "Your collection of achievement badges",
  "Tuntut": "Claim",
  "Tuntut Ganjaran": "Claim Reward",
  "Sudah Dituntut": "Claimed",
  "Belum Dibuka": "Locked",
  "Selesaikan 1 modul latihan": "Complete 1 practice module",
  "Jawab 3 soalan dengan betul": "Answer 3 questions correctly",
  "Jawab 5 soalan dengan betul": "Answer 5 questions correctly",
  "Cuba Cabaran Kayak": "Try the Kayak Challenge",
  "Baca 1 nota pembelajaran": "Read 1 learning note",
  "Pakar Wang": "Money Master",
  "Pasukan": "Team",
  "Raja Pecahan": "Fraction Master",
  "Juara Kayak": "Kayak Champion",
  "Pelajar Rajin": "Diligent Learner",
  "Bintang Permulaan": "Rising Star",
  "Penjelajah Hebat": "Great Explorer",
  "Selesaikan semua tahap Wang": "Complete all Money levels",
  "Selesaikan semua tahap Pecahan": "Complete all Fraction levels",
  "Menang perlumbaan Kayak": "Win a Kayak race",
  "Kumpul 100 XP pertama anda": "Collect your first 100 XP",
  "Kira persamaan tambah, tolak, dan pecahan pada garis nombor untuk melepasi halangan batu!": "Solve addition, subtraction, and fraction equations on a number line to dodge rock obstacles!",
  "MISI 01": "MISSION 01",
  "MISI 02": "MISSION 02",
  "MISI 03 • BARU": "MISSION 03 • NEW",
  "Pulau Harta Karun": "Treasure Island",
  "Istana Pecahan": "Fraction Castle",
  "Sungai Garis Nombor": "Number Line River",
  "Ketangkasan & +40 XP": "Agility & +40 XP",
  "Mula Lumba →": "Start Race →",
  "PUSAT ILMU": "KNOWLEDGE CENTRE",
  "Perpustakaan Bijak": "Wisdom Library",
  "Buka →": "Open →",
  "Lihat →": "View →",
  "Pilih Topik": "Choose a Topic",
  "Misi Harian": "Daily Quests",
  "Tugasan Harian (Daily Quests)": "Daily Quests",
  "Kabinet Trofi": "Trophy Cabinet",
  "Kabinet Trofi & Pencapaian": "Trophy Cabinet & Achievements",
  "Selesaikan tugasan harian untuk tuntut bonus XP!": "Complete daily quests to claim bonus XP!",
  "Kumpulkan kesemua 5 lencana kecemerlangan STEM!": "Collect all 5 STEM achievement badges!",
  "Ulat Buku": "Bookworm",
  "Juruwang Bijak": "Smart Cashier",
  "Master Pecahan": "Fraction Master",
  "Bintang 3 Penuh": "Three-Star Champion",
  "Legenda STEM": "STEM Legend",
  "Baca nota": "Read notes",
  "Lulus misi wang": "Complete a money mission",
  "Lulus pecahan": "Complete a fraction mission",
  "3 bintang tepat": "Earn 3 stars",
  "Kumpul 300 XP": "Collect 300 XP",
  "Dituntut": "Claimed",
  "Tetapan MathBuddy": "MathBuddy Settings",
  "Kecerahan Skrin": "Screen Brightness",
  "Aktif": "On",
  "Cerah": "Light",
  "Gelap": "Dark",
  "✖ Tutup": "✖ Off",

  // 6. WANG.HTML
  "Klik atau tarik gambar duit ke sini...": "Click or drag money images here...",
  "Padam Semua": "Clear All",
  "Tahniah! Jawapan tepat!": "Congratulations! Exact answer!",
  "Syabas! Jawapan anda betul!": "Well done! Your answer is correct!",
  "Betul! Teruskan usaha!": "Correct! Keep it up!",
  "Kurang tepat. Cuba lagi!": "Not quite right. Try again!",
  "Jumlah melebihi sasaran!": "Total exceeds target amount!",
  "Jumlah belum mencukupi.": "Total is not enough yet.",
  "Sila masukkan duit ke dalam bekas dahulu.": "Please place money into the tray first."
};

Object.assign(DYNAMIC_PHRASES, {

    // WELCOME PAGE
    "MathBuddy · Portal Mula": "MathBuddy · Start Portal",
    "MathBuddy - Portal Mula": "MathBuddy - Start Portal",
    "Mata Wang Malaysia & Pecahan Pizza · Matematik Tahun 4 KSSR":
        "Malaysian Currency & Pizza Fractions · Year 4 KSSR Mathematics",
    "Sedia Bertualang": "Ready for Adventure",
    "Tekan butang atau tekan [Enter] untuk mula":
        "Click the button or press [Enter] to start",

    // MONEY MAP
    "Level 5: Cabaran UASA": "Level 5: UASA Challenge",

    // TROPHY CABINET & DAILY QUESTS
    "Dituntut": "Claimed",
    "Tuntut": "Claim",
    "Dibuka": "Unlocked",

    // MALAYSIAN CURRENCY MODULE
    "Modul Mata Wang Malaysia": "Malaysian Currency Module",
    "Misi Pasar Raya MathBuddy · Tahun 4":
        "MathBuddy Supermarket Mission · Year 4",

    "Pilih wang kertas dan syiling untuk dimasukkan ke dalam bekas bayaran.":
        "Select banknotes and coins to place in the payment tray.",

    "SITUASI SOALAN (KBAT)": "QUESTION SCENARIO (HOTS)",
    "Bank Wang Malaysia": "Malaysian Money Bank",
    "DUIT SYILING:": "COINS:",
    "BEKAS BAYARAN": "PAYMENT TRAY",
    "JUMLAH SEMASA:": "CURRENT TOTAL:",
    "Sahkan Bayaran Wang →": "Confirm Payment →",

    "Klik wang kertas atau syiling di sebelah kiri untuk meletakkannya di sini...":
        "Click the banknotes or coins on the left to place them here...",

    "Gunakan strategi nilai besar dahulu (RM100, RM50) sebelum menambah duit syiling sen.":
        "Start with larger denominations (RM100, RM50) before adding coins.",

    // KAYAK RACE
    "Perhatikan kedudukan":
        "Look at the position of the",

    "ruang kosong (▲) antara batu":
        "open space (▲) between the rocks",

    "mengikut nombor di bawah sungai. Pilih persamaan matematik yang menghasilkan nombor tersebut untuk meluncur laju!":
        "using the numbers below the river. Choose the equation that gives that number to move quickly!",

    "Laju! Laluan Tepat!": "Fast! Correct Route!",
    "Terlanggar batu! Cuba lagi!": "You hit a rock! Try again!",
    "Juara Lumba Kayak!": "Kayak Race Champion!",
    "Bot Lawan Mendahului!": "The Rival Boat Won!",

    // TOOL BAG
    "Beg Alat": "Tool Bag",
    "Beg Alat Booster": "Booster Tool Bag",
    "Mentol Petunjuk": "Hint Bulb",
    "Bimbingan AI serta-merta": "Instant AI Guidance",
    "Magnet Pintar": "Smart Magnet",
    "Tambah 1 kepingan tepat": "Add 1 correct slice",
    "Tongkat Ajaib": "Magic Wand",
    "Lengkapkan pecahan automatik": "Automatically complete the fraction",
    "Semak baki kurang/lebih": "Check the amount missing or overpaid",
    "Tarik 1 kepingan wang tepat": "Add 1 suitable note or coin",
    "Isi baki wang automatik": "Automatically fill the remaining amount",

    // FRACTION MODULE
    "Modul Pecahan Pizza": "Pizza Fractions Module",
    "Dapur Pecahan Interaktif · Tahun 4":
        "Interactive Fraction Kitchen · Year 4",

    "Klik kepingan pizza untuk membentuk pecahan sasaran yang diminta.":
        "Click the pizza slices to make the requested target fraction.",

    "Piring Pizza Interaktif": "Interactive Pizza Plates",
    "NILAI PILIHAN ANDA": "YOUR SELECTED VALUE",
    "Pecahan Semasa": "Current Fraction",
    "kepingan pizza dipilih": "pizza slices selected"

});

Object.assign(DYNAMIC_PHRASES, {

    // LEVEL 1
    "Level 1: Tambang Bas Ekspres":
        "Level 1: Express Bus Fare",

    "Aiman menaiki bas dari Shah Alam ke Klang berharga RM 15.50. Bantu Aiman memilih wang pas yang mencukupi untuk pemandu bas.":
        "Aiman takes a bus from Shah Alam to Klang costing RM 15.50. Help Aiman choose the exact fare for the bus driver.",

    // LEVEL 2
    "Level 2: Membeli Alat Tulis & Buku":
        "Level 2: Buying Stationery & Books",

    "Di kedai buku, Siti membeli sebuah kamus (RM 50) dan set alat tulis (RM 28.40). Sediakan bayaran tunai tepat di kaunter.":
        "At the bookshop, Siti buys a dictionary (RM 50) and a stationery set (RM 28.40). Prepare the exact cash payment at the counter.",

    // LEVEL 3
    "Level 3: Misi Baki Wang Pasar Raya":
        "Level 3: Supermarket Change Mission",

    "Ibu membayar barang dapur bernilai RM 75.20 dengan wang kertas RM 200. Berapakah baki wang yang perlu dipulangkan oleh juruwang?":
        "Mother pays RM 200 for groceries costing RM 75.20. How much change should the cashier return?",

    // LEVEL 4
    "Level 4: Jimat & Derma Komuniti":
        "Level 4: Save & Donate to the Community",

    "Kelab STEM mengumpul sumbangan RM 135.60 pada hari Sabtu dan RM 100.00 pada hari Ahad. Sediakan jumlah kutipan ini ke dalam beg simpanan.":
        "The STEM club collects RM 135.60 on Saturday and RM 100.00 on Sunday. Prepare the total collection in the savings bag.",

    // LEVEL 5
    "Level 5: Cabaran UASA (Yuran & Pendaftaran)":
        "Level 5: UASA Challenge (Fees & Registration)",

    "Farhan mendaftar 3 orang peserta untuk bengkel robotik. Yuran penuh berjumlah RM 552.30. Susun gabungan wang kertas dan syiling terbesar.":
        "Farhan registers three participants for a robotics workshop. The total fee is RM 552.30. Arrange a combination of the largest banknote and coin denominations."

});

const DYNAMIC_PHRASES_LOWER = Object.fromEntries(
  Object.entries(DYNAMIC_PHRASES).map(([k, v]) => [k.toLowerCase(), v])
);

// Corak dinamik (mengandungi nombor / tajuk tahap / ayat AI Buddy)
const DYNAMIC_PATTERNS = [
  [/^Tuntut\s*\+\s*(\d+)\s*XP$/i,
      "Claim +$1 XP"],

  [/^(\d+)\s*\/\s*(\d+)\s+Dibuka$/i,
      "$1 / $2 Unlocked"],

  [/^(\d+)\s*\/\s*(\d+)\s+Selesai$/i,
      "$1 / $2 Completed"],

  [/^(\d+)\s+Bintang(.*)$/i,
      "$1 Stars$2"],
  [
    /^(?:RM\s*|[\d,.=\s×÷+\-]|sen)+$/i,
      (text) => text.replace(/\bsen\b/gi, "cents")
  ],
  // Pecahan: Tajuk level & pembilang
  [/^Level\s+(\d+):\s*Pecahan Wajar(.*)$/i, "Level $1: Proper Fractions$2"],
  [/^Level\s+(\d+):\s*Pecahan Setara(.*)$/i, "Level $1: Equivalent Fractions$2"],
  [/^Level\s+(\d+):\s*Pecahan Tak Wajar(.*)$/i, "Level $1: Improper Fractions$2"],
  [/^Level\s+(\d+):\s*Nombor Bercampur(.*)$/i, "Level $1: Mixed Numbers$2"],
  [/^Level\s+(\d+):\s*Banding Pecahan(.*)$/i, "Level $1: Comparing Fractions$2"],
  [/^(\d+)\s+pizza\s+slices?\s+dipilih$/i, "$1 pizza slices selected"],
  [/^(\d+)\s+keping(?:an)?\s+pizza\s+dipilih$/i, "$1 pizza slices selected"],

  // Pecahan: AI Buddy (ayat penuh & pecahan tag <b>/<strong>)
  [
    /^Misi:\s*Sasaran\s+ialah\s+(\d+\s*\/\s*\d+)\.\s*Setiap\s+(pizza|cupcake|cendawan)\s+dipotong\s+kepada\s+(\d+)\s+keping\.\s*Klik\s+(\d+)\s+keping!?$/i,
    (m, frac, item, cut, click) => {
      const itemEn = item.toLowerCase() === "cendawan" ? "mushroom" : item.toLowerCase();
      return `Mission: The target is ${frac}. Each ${itemEn} is cut into ${cut} ${cut === "1" ? "slice" : "slices"}. Click ${click} ${click === "1" ? "slice" : "slices"}!`;
    }
  ],
  [
    /^(\.\s*)?Setiap\s+(pizza|cupcake|cendawan)\s+dipotong\s+kepada$/i,
    (m, dot = "", item) => {
      const itemEn = item.toLowerCase() === "cendawan" ? "mushroom" : item.toLowerCase();
      return `${dot}Each ${itemEn} is cut into`;
    }
  ],
  [
    /^(\.\s*)?Klik\s+(\d+)\s+keping(!?)$/i,
    (m, dot = "", n, bang) => `${dot}Click ${n} ${n === "1" ? "slice" : "slices"}${bang}`
  ],
  [
    /^(\d+)\s+keping(!?)$/i,
    (m, n, bang) => `${n} ${n === "1" ? "slice" : "slices"}${bang}`
  ],
  [/^Sasaran\s+ialah\s+(\d+\s*\/\s*\d+)\.?$/i, "The target is $1."],

  // Peta: Tajuk halaman & level Peta Wang
  [/^Peta\s+Misi:\s*Mata\s+Wang\s+Malaysia$/i, "Quest Map: Malaysian Currency"],
  [/^Peta\s+Misi:\s*Pecahan\s+Pizza$/i, "Quest Map: Pizza Fractions"],
  [/^Peta\s+Misi:\s*Pecahan$/i, "Quest Map: Fractions"],
  [/^Level\s+(\d+):\s*Tambang\s+Bas(.*)$/i, "Level $1: Bus Fare$2"],
  [/^Level\s+(\d+):\s*Buku\s+Latihan(.*)$/i, "Level $1: Exercise Books$2"],
  [/^Level\s+(\d+):\s*Pasar\s+Raya(.*)$/i, "Level $1: Supermarket$2"],
  [/^Level\s+(\d+):\s*Jimat\s*&\s*Derma(.*)$/i, "Level $1: Save & Donate$2"],

  // Kayak: Pembilang halangan & tahap
  [/^HALANGAN\s+(\d+)\s*\/\s*(\d+)$/i, "OBSTACLE $1 / $2"],
  [/^Halangan\s+(\d+)\s*\/\s*(\d+)$/i, "Obstacle $1 / $2"],
  [/^Tahap\s+(\d+)\s*\/\s*(\d+)$/i, "Level $1 / $2"],
  [/^Tahap\s+(\d+)$/i, "Level $1"],
  [/^Soalan\s+(\d+)\s+daripada\s+(\d+)$/i, "Question $1 of $2"],
  [/^Soalan\s+(\d+)$/i, "Question $1"],

  // Peta, Misi Harian & Trofi: Kemajuan misi
  [/^(\d+)\s*\/\s*(\d+)\s+Selesai$/i, "$1/$2 Completed"],
  [/^Selesaikan\s+(\d+)\s+soalan\s+Wang$/i, "Solve $1 Money questions"],
  [/^Selesaikan\s+(\d+)\s+soalan\s+Pecahan$/i, "Solve $1 Fraction questions"],
  [/^Jawab\s+(\d+)\s+soalan\s+dengan\s+betul$/i, "Answer $1 questions correctly"],
  [/^Kumpul\s+(\d+)\s+XP$/i, "Collect $1 XP"],
  [/^Sediakan\s+jumlah\s+bayaran\s+sebanyak\s+(.+)$/i, "Prepare a total payment of $1"]
];

// 1. Ambil pilihan bahasa semasa & selaraskan kekunci storan
let currentLang = localStorage.getItem('app_lang') || localStorage.getItem('mathbuddy_lang') || 'ms';
localStorage.setItem('app_lang', currentLang);

window.t = function (key, fallback = '') {
  return (translations[currentLang] && translations[currentLang][key]) || fallback || key;
};

function lookupDynamicPhrase(text) {
  if (DYNAMIC_PHRASES[text]) return DYNAMIC_PHRASES[text];
  const lower = text.toLowerCase();
  if (DYNAMIC_PHRASES_LOWER[lower]) return DYNAMIC_PHRASES_LOWER[lower];
  return null;
}

function translateDynamicString(rawText) {
  const leadingSpace = rawText.match(/^\s*/)[0];
  const trailingSpace = rawText.match(/\s*$/)[0];
  const normalized = rawText.replace(/\s+/g, ' ').trim();
  if (!normalized) return rawText;

  // 1. Padanan frasa tepat (termasuk emoji/anak panah penuh)
  const exact = lookupDynamicPhrase(normalized);
  if (exact) {
    return leadingSpace + exact + trailingSpace;
  }

  // 2. Padanan corak regex (nombor / ayat dinamik)
  for (const [regex, replacement] of DYNAMIC_PATTERNS) {
    if (regex.test(normalized)) {
      return leadingSpace + normalized.replace(regex, replacement).trim() + trailingSpace;
    }
  }

  // 3. Buang awalan emoji / peluru / anak panah ("🍕 Fakta", "💰 Peta Wang", "← Hab Utama") dan cuba semula
  const prefixMatch = normalized.match(/^((?:[\p{Extended_Pictographic}\uFE0F\u200D·•\-–—←→↑↓✓✔★⭐⚡]+(?:\s*))+)/u);
  if (prefixMatch) {
    const prefix = prefixMatch[1];
    const core = normalized.slice(prefix.length).trim();

    if (core) {
      const coreExact = lookupDynamicPhrase(core);
      if (coreExact) {
        return leadingSpace + prefix + coreExact + trailingSpace;
      }

      for (const [regex, replacement] of DYNAMIC_PATTERNS) {
        if (regex.test(core)) {
          return leadingSpace + prefix + core.replace(regex, replacement).trim() + trailingSpace;
        }
      }
    }
  }

  return rawText;
}

let isTranslatingNodes = false;

function translateDynamicNodes(root = document.body) {
  if (!root || isTranslatingNodes) return;
  isTranslatingNodes = true;

  try {
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode(node) {
        const parent = node.parentElement;
        if (!parent) return NodeFilter.FILTER_REJECT;
        const tag = parent.tagName;
        if (tag === 'SCRIPT' || tag === 'STYLE' || tag === 'NOSCRIPT') {
          return NodeFilter.FILTER_REJECT;
        }
        const i18nEl = parent.closest('[data-i18n]');
        if (
          i18nEl &&
          translations[currentLang] &&
          translations[currentLang][i18nEl.getAttribute('data-i18n')]
        ) {
          return NodeFilter.FILTER_REJECT;
        }
        if (parent.closest('[data-ms][data-en]')) {
          return NodeFilter.FILTER_REJECT;
        }
        if (!node.nodeValue || !node.nodeValue.trim()) {
          return NodeFilter.FILTER_REJECT;
        }
        return NodeFilter.FILTER_ACCEPT;
      }
    });

    const nodes = [];
    let current;
    while ((current = walker.nextNode())) nodes.push(current);

    for (const node of nodes) {
      const val = node.nodeValue;

      if (node._origMs === undefined || (val !== node._lastEn && val !== node._origMs)) {
        node._origMs = val;
        node._lastEn = null;
      }

      if (currentLang === 'en') {
        const translated = translateDynamicString(node._origMs);
        if (val !== translated) {
          node.nodeValue = translated;
          node._lastEn = translated;
        }
      } else if (val !== node._origMs) {
        node.nodeValue = node._origMs;
        node._lastEn = null;
      }
    }
  } finally {
    isTranslatingNodes = false;
  }
}

function refreshModuleUIs() {
  if (typeof window.fractionLang !== 'undefined') {
    window.fractionLang = currentLang;
  }

  const refreshFns = [
    'updateLevelUI',
    'renderKitchen',
    'renderTray',
    'applyFractionLanguage',
    'updateThemeIcon',
    'renderDailyMissions',
    'renderMissions',
    'renderTrophies',
    'renderBadges',
    'renderMap',
    'renderPeta',
    'renderStations',
    'updateKayakUI',
    'renderKayakQuestion',
    'updateSettingsModalUI',
    'renderNavDropdown',
    'renderTeam'
  ];

  refreshFns.forEach(fnName => {
    if (typeof window[fnName] === 'function') {
      window[fnName]();
    }
  });
}

// 2. Fungsi Utama Pertukaran Bahasa
function setLanguage(lang) {
  if (lang !== 'ms' && lang !== 'en') return;
  currentLang = lang;
  localStorage.setItem('app_lang', currentLang);
  localStorage.setItem('mathbuddy_lang', currentLang);
  applyTranslations();
  updateLangButton();
  refreshModuleUIs();
  translateDynamicNodes(document.body);
}

function toggleLanguage() {
  setLanguage(currentLang === 'ms' ? 'en' : 'ms');
}

// 3. Masukkan teks ke elemen HTML
function applyTranslations(scope = document) {
  document.documentElement.lang = currentLang;

  scope.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (translations[currentLang] && translations[currentLang][key]) {
      el.textContent = translations[currentLang][key];
    }
  });

  scope.querySelectorAll('[data-ms][data-en]').forEach(el => {
    el.textContent = el.getAttribute('data-' + currentLang);
  });

  scope.querySelectorAll('[data-i18n-ph]').forEach(input => {
    const key = input.getAttribute('data-i18n-ph');
    if (translations[currentLang] && translations[currentLang][key]) {
      input.setAttribute('placeholder', translations[currentLang][key]);
    }
  });

  scope.querySelectorAll('[data-ms-placeholder][data-en-placeholder]').forEach(input => {
    input.placeholder = input.getAttribute('data-' + currentLang + '-placeholder');
  });

  const placeholderTranslations = {
      "Contoh: Pengangka = atas, Penyebut = bawah. 1/2 = 2/4 = 4/8":
          "Example: Numerator = top, Denominator = bottom. 1/2 = 2/4 = 4/8",

      "Contoh: RM5.00 + RM2.50 = RM7.50":
          "Example: RM5.00 + RM2.50 = RM7.50",

      "Contoh: 2.50":
          "Example: 2.50",

      "Contoh: 375":
          "Example: 375"
  };

  document.querySelectorAll('[placeholder]').forEach(input => {

      if (!input.dataset.originalPlaceholder) {
          input.dataset.originalPlaceholder =
              input.getAttribute('placeholder');
      }

      const original = input.dataset.originalPlaceholder;

      if (placeholderTranslations[original]) {
          input.placeholder = currentLang === 'en'
              ? placeholderTranslations[original]
              : original;
      }

  });

  if (document.body) {
    translateDynamicNodes(document.body);
  }
}

// 4. Kemas kini rupa butang bahasa
function updateLangButton() {
  const btns = document.querySelectorAll('#lang-toggle-btn, #fraction-language-btn, #settings-lang-btn, [data-lang-toggle]');
  btns.forEach(btn => {
    btn.innerHTML = currentLang === 'ms'
      ? '🌐 <span>BM</span>'
      : '🌐 <span>EN</span>';
  });
}

// Pantau perubahan DOM dinamik secara langsung
const langMutationObserver = new MutationObserver(mutations => {
  if (isTranslatingNodes || currentLang !== 'en') return;

  for (const m of mutations) {
    if (m.type === 'characterData' && m.target.parentElement) {
      translateDynamicNodes(m.target.parentElement);
    } else if (m.type === 'childList') {
      for (const node of m.addedNodes) {
        if (node.nodeType === Node.ELEMENT_NODE) {
          applyTranslations(node);
          translateDynamicNodes(node);
        } else if (node.nodeType === Node.TEXT_NODE && node.parentElement) {
          translateDynamicNodes(node.parentElement);
        }
      }
    }
  }
});

// 5. Jalankan sebaik sahaja dokumen selesai dimuatkan
document.addEventListener('DOMContentLoaded', () => {
  applyTranslations();
  updateLangButton();
  refreshModuleUIs();
  langMutationObserver.observe(document.body, {
    childList: true,
    subtree: true,
    characterData: true
  });
});