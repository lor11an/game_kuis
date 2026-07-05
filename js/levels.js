const LEVELS = [
  {
    id: 1,
    name: "Binary Basics",
    topic: "Fundamental Programming",
    icon: "assets/images/icons/level1.png",
    color: "cyan",
    bossName: "SYNTAX.EXE",
    bossIcon: "assets/images/boss/boss1.png",
    questions: [
      { q: "Apa kepanjangan dari 'OOP' dalam pengembangan perangkat lunak?", options: ["Object-Oriented Programming", "Online Output Protocol", "Object Output Processing", "Optimized Operation Program"], answer: 0 },
      { q: "Struktur data mana yang beroperasi dengan prinsip LIFO (Last In, First Out)?", options: ["Queue (Antrean)", "Stack (Tumpukan)", "Linked List", "Tree (Pohon)"], answer: 1 },
      { q: "Apa kompleksitas waktu (time complexity) dari algoritma binary search?", options: ["O(n)", "O(n²)", "O(log n)", "O(1)"], answer: 2 },
      { q: "Dalam Python, kata kunci mana yang digunakan untuk mendefinisikan sebuah fungsi?", options: ["function", "func", "def", "define"], answer: 2 },
      { q: "Apa kepanjangan dari 'API'?", options: ["Application Programming Interface", "Automated Process Integration", "Applied Protocol Index", "Async Process Instruction"], answer: 0 },
      { q: "Simbol mana yang digunakan untuk komentar satu baris (single-line) di JavaScript?", options: ["#", "//", "/* */", "--"], answer: 1 },
      { q: "Apa yang dimaksud dengan 'variabel' dalam pemrograman?", options: ["Sebuah nilai konstanta yang tetap", "Sebuah lokasi penyimpanan di memori yang memiliki nama", "Sebuah tipe struktur perulangan (loop)", "Sebuah operator matematika"], answer: 1 },
      { q: "Paradigma pemrograman mana yang memperlakukan fungsi sebagai 'first-class citizens'?", options: ["Prosedural", "Berorientasi Objek (OOP)", "Fungsional", "Deklaratif"], answer: 2 },
      { q: "Apa yang dimaksud dengan 'rekursi' dalam pemrograman?", options: ["Perulangan yang berjalan selamanya", "Sebuah fungsi yang memanggil dirinya sendiri", "Sebuah kelas yang mewarisi sifat dari kelas lain", "Membalikkan urutan sebuah array"], answer: 1 }
    ],
    boss: [
      { q: "Apa hasil dari perkalian eksponen `2 ** 10` di Python? (** adalah operator pangkat)", options: ["20", "1024", "512", "2048"], answer: 1 },
      { q: "Dalam konsep OOP, apa istilah untuk kemampuan sebuah kelas untuk mewarisi properti dan metode dari kelas lain?", options: ["Encapsulation", "Inheritance", "Polymorphism", "Abstraction"], answer: 1 },
      { q: "Apa perbedaan utama antara deklarasi variabel menggunakan `let` dan `const` dalam JavaScript modern (ES6+)?", options: ["`let` bisa di-assign ulang nilainya, sedangkan `const` tidak bisa", "`const` bisa di-assign ulang nilainya, sedangkan `let` tidak bisa", "`let` memiliki scope global, `const` memiliki scope lokal", "Tidak ada perbedaan, keduanya berfungsi sama persis"], answer: 0 }
    ]
  },
  {
    id: 2,
    name: "Silicon Valley",
    topic: "Hardware & Architecture",
    icon: "assets/images/icons/level2.png",
    color: "orange",
    bossName: "BIOS.ROM",
    bossIcon: "assets/images/boss/boss2.png",
    questions: [
      { q: "Apa kepanjangan dari 'CPU'?", options: ["Central Processing Unit", "Core Power Unit", "Computed Protocol Utility", "Central Power Upload"], answer: 0 },
      { q: "Jenis memori mana yang bersifat volatile (sementara) dan datanya hilang saat aliran listrik terputus?", options: ["SSD", "HDD", "ROM", "RAM"], answer: 3 },
      { q: "Apa fungsi utama dari GPU?", options: ["Menyimpan file dalam jangka panjang", "Menangani paket jaringan", "Memproses data grafis dan komputasi paralel", "Mengatur pasokan daya listrik"], answer: 2 },
      { q: "Apa kepanjangan dari 'BIOS'?", options: ["Binary Input/Output System", "Basic Input/Output System", "Base Integrated Operating Software", "Built-In Operating Sequence"], answer: 1 },
      { q: "Teknologi penyimpanan mana yang menawarkan kecepatan baca/tulis lebih cepat: HDD atau SSD?", options: ["HDD", "SSD", "Keduanya sama saja", "Tergantung pada sistem operasi"], answer: 1 },
      { q: "Apa tujuan utama dari adanya cache CPU?", options: ["Penyimpanan cadangan untuk file", "Mempercepat akses ke data yang sering digunakan", "Menghubungkan komputer ke internet", "Mendinginkan prosesor"], answer: 1 },
      { q: "Apa kepanjangan dari 'USB'?", options: ["Unified Serial Bus", "Universal System Bridge", "Universal Serial Bus", "Unified System Byte"], answer: 2 },
      { q: "Di dalam sebuah komputer, apa peran utama dari motherboard?", options: ["Menghasilkan aliran listrik untuk semua komponen", "Menyimpan sistem operasi", "Menghubungkan semua komponen perangkat keras menjadi satu", "Memproses semua grafis"], answer: 2 },
      { q: "Ada berapa bit dalam 1 byte?", options: ["4", "16", "8", "32"], answer: 2 }
    ],
    boss: [
      { q: "Sebuah CPU spesifikasinya tertulis '4 cores, 8 threads.' Teknologi apa yang memungkinkan satu core fisik menangani 2 thread secara bersamaan?", options: ["Overclocking", "Hyper-Threading (SMT)", "Turbo Boost", "Cache Prefetching"], answer: 1 },
      { q: "Komponen perangkat keras apa yang bertanggung jawab untuk menerjemahkan kode mesin menjadi sinyal visual yang ditampilkan ke monitor?", options: ["CPU", "RAM", "GPU (Graphics Processing Unit)", "PSU (Power Supply Unit)"], answer: 2 },
      { q: "Apa fungsi utama dari heatsink dan fan (kipas) yang terpasang di atas sebuah prosesor (CPU)?", options: ["Menyimpan data sementara agar CPU lebih cepat", "Meningkatkan kecepatan clock CPU secara paksa", "Menyerap dan membuang panas yang dihasilkan oleh CPU agar tidak overheat", "Menghubungkan CPU ke jalur data di motherboard"], answer: 2 }
    ]
  },
  {
    id: 3,
    name: "Packet Storm",
    topic: "Networking & Protocols",
    icon: "assets/images/icons/level3.png",
    color: "green",
    bossName: "PACKET.DAT",
    bossIcon: "assets/images/boss/boss3.png",
    questions: [
      { q: "Apa kepanjangan dari 'IP' pada istilah alamat IP (IP address)?", options: ["Internal Protocol", "Internet Protocol", "Interface Point", "Integrated Path"], answer: 1 },
      { q: "Protokol mana yang digunakan untuk mengirim email?", options: ["FTP", "HTTP", "SMTP", "SSH"], answer: 2 },
      { q: "Apa kepanjangan dari 'DNS'?", options: ["Dynamic Network System", "Domain Name System", "Direct Node Server", "Digital Network Service"], answer: 1 },
      { q: "Lapisan (layer) mana pada model OSI yang menangani komunikasi end-to-end (TCP/UDP)?", options: ["Network Layer", "Session Layer", "Transport Layer", "Application Layer"], answer: 2 },
      { q: "Berapa jumlah maksimal alamat IP yang tersedia pada protokol IPv4?", options: ["Sekitar 4,3 miliar", "Sekitar 4,3 juta", "Tidak terbatas", "Sekitar 65.000"], answer: 0 },
      { q: "Apa fungsi utama dari sebuah 'router' dalam jaringan?", options: ["Menyaring email spam", "Menghubungkan perangkat secara lokal menggunakan kabel", "Meneruskan paket data antar jaringan yang berbeda", "Mengenkripsi semua data yang dikirim"], answer: 2 },
      { q: "Port berapa yang digunakan oleh HTTPS secara default?", options: ["80", "21", "25", "443"], answer: 3 },
      { q: "Digunakan untuk apa 'subnet mask' dalam jaringan?", options: ["Mengenkripsi lalu lintas jaringan", "Membagi alamat IP menjadi bagian jaringan (network) dan bagian host", "Mempercepat proses pencarian DNS", "Mengelola aturan firewall"], answer: 1 },
      { q: "Apa kepanjangan dari 'VPN'?", options: ["Virtual Private Network", "Very Protected Node", "Virtual Public Network", "Verified Protocol Network"], answer: 0 }
    ],
    boss: [
      { q: "Dalam TCP/IP, urutan pesan apa yang digunakan pada proses 'three-way handshake' untuk membuat koneksi?", options: ["ACK → SYN → FIN", "SYN → SYN-ACK → ACK", "REQ → RES → CON", "INIT → CONFIRM → DONE"], answer: 1 },
      { q: "Protokol jaringan mana yang digunakan untuk menerjemahkan alamat domain (seperti www.google.com) menjadi alamat IP numerik?", options: ["DHCP", "DNS", "FTP", "SMTP"], answer: 1 },
      { q: "Apa yang dimaksud dengan 'MAC Address' pada sebuah perangkat jaringan?", options: ["Alamat IP publik perangkat saat terhubung ke internet", "Identitas fisik unik yang melekat pada kartu jaringan (NIC) perangkat", "Nama domain dari sebuah server lokal", "Protokol enkripsi khusus untuk jaringan nirkabel (Wi-Fi)"], answer: 1 }
    ]
  },
  {
    id: 4,
    name: "Firewall Breach",
    topic: "Cybersecurity & Cryptography",
    icon: "assets/images/icons/level4.png",
    color: "red",
    bossName: "ZERO_DAY.EXE",
    bossIcon: "assets/images/boss/boss4.png",
    questions: [
      { q: "Jenis malware apa yang mengunci/mengenkripsi file korban lalu meminta tebusan uang untuk membukanya kembali?", options: ["Spyware", "Adware", "Ransomware", "Rootkit"], answer: 2 },
      { q: "Target apa yang diincar dalam serangan 'SQL Injection'?", options: ["Kernel sistem operasi", "Query database melalui input dari pengguna", "Perangkat keras jaringan", "Kunci enkripsi"], answer: 1 },
      { q: "Apa yang dimaksud dengan kejahatan 'phishing'?", options: ["Uji coba kecepatan jaringan", "Mencuri informasi sensitif (seperti password) melalui komunikasi tipuan", "Menebak password secara paksa (brute-forcing)", "Memindai port jaringan yang terbuka"], answer: 1 },
      { q: "Kelebihan apa yang diberikan oleh 'HTTPS' jika dibandingkan dengan HTTP biasa?", options: ["Kecepatan memuat halaman web yang lebih cepat", "Akses situs web secara offline", "Komunikasi data yang mengenkripsi data dan terautentikasi", "Kompresi file otomatis"], answer: 2 },
      { q: "Apa yang dimaksud dengan 'two-factor authentication' (2FA)?", options: ["Menggunakan dua password yang berbeda", "Memverifikasi identitas pengguna dengan dua metode terpisah", "Mengenkripsi data sebanyak dua kali", "Masuk akun menggunakan dua perangkat sekaligus"], answer: 1 },
      { q: "Istilah 'zero-day vulnerability' merujuk pada kondisi:", options: ["Celah keamanan yang berhasil diperbaiki dalam waktu nol hari", "Celah keamanan yang belum diketahui oleh pembuat software dan belum ada perbaikannya", "Server yang memiliki waktu aktif (uptime) nol hari", "Lingkungan pengujian yang tidak berisi data sama sekali"], answer: 1 },
      { q: "Untuk apa 'firewall' digunakan?", options: ["Mendinginkan ruang server", "Memantau dan menyaring lalu lintas jaringan berdasarkan aturan tertentu", "Mengenkripsi hard drive komputer", "Kompresi ukuran file untuk penyimpanan"], answer: 1 },
      { q: "Algoritma hashing mana yang saat ini dianggap RUSAK dan tidak aman lagi untuk menyimpan password?", options: ["bcrypt", "Argon2", "SHA-256", "MD5"], answer: 3 },
      { q: "Apa yang dimaksud dengan serangan 'DDoS'?", options: ["Menghapus file secara paksa dari server", "Membanjiri dan melumpuhkan layanan menggunakan trafik dari banyak sumber sekaligus", "Menyadap pesan pribadi", "Memasang pintu belakang (backdoor) rahasia"], answer: 1 }
    ],
    boss: [
      { q: "Dalam kriptografi, apa yang digunakan oleh sistem enkripsi asimetris (asymmetric encryption) untuk mengunci dan membuka data?", options: ["Satu kunci yang sama untuk kedua proses", "Dua komputer yang terpisah secara fisik", "Kunci publik untuk mengenkripsi dan kunci privat untuk mendekripsi", "Sebuah frasa sandi (password) bersama"], answer: 2 },
      { q: "Serangan siber di mana penyerang diam-diam memposisikan dirinya di antara komunikasi dua pihak yang tidak saling curiga disebut...", options: ["Phishing", "Man-in-the-Middle (MitM)", "SQL Injection", "Cross-Site Scripting (XSS)"], answer: 1 },
      { q: "Apa tujuan utama dari teknik 'Salting' pada proses hashing password di database?", options: ["Memperkecil ukuran file database secara signifikan", "Menambah data acak sebelum di-hash untuk mencegah serangan rainbow table", "Mengenkripsi password agar bisa didekripsi kembali oleh admin", "Mempercepat proses autentikasi pengguna saat login"], answer: 1 }
    ]
  },
  {
    id: 5,
    name: "Neural Nexus",
    topic: "Artificial Intelligence",
    icon: "assets/images/icons/level5.png",
    color: "purple",
    bossName: "NEURAL.CORE",
    bossIcon: "assets/images/boss/boss5.png",
    questions: [
      { q: "Machine learning merupakan bagian (subset) dari ilmu apa?", options: ["Komputasi Kuantum (Quantum Computing)", "Kecerdasan Buatan (Artificial Intelligence)", "Data Engineering", "Blockchain"], answer: 1 },
      { q: "Jenis jaringan saraf (neural network) mana yang paling sering digunakan untuk pengenalan gambar?", options: ["RNN (Recurrent Neural Network)", "CNN (Convolutional Neural Network)", "GAN (Generative Adversarial Network)", "Transformer"], answer: 1 },
      { q: "Dalam supervised learning, apa yang paling Anda butuhkan untuk melatih sebuah model?", options: ["Hanya data uji (test data) tanpa label sama sekali", "Data pelatihan berlabel yang memiliki pasangan input-output", "Kumpulan data acak yang tidak berlabel", "Hanya sebuah model yang sudah terlatih sebelumnya"], answer: 1 },
      { q: "Apa yang dimaksud dengan kondisi 'overfitting' pada model machine learning?", options: ["Model memiliki parameter yang terlalu sedikit", "Model bekerja sangat baik pada data latihan tetapi buruk pada data baru", "Model membutuhkan waktu latih yang terlalu lambat", "Model mengabaikan semua data latihan"], answer: 1 },
      { q: "Apa kepanjangan dari 'NLP' dalam dunia AI?", options: ["Neural Learning Protocol", "Network Layer Processing", "Natural Language Processing", "Non-Linear Programming"], answer: 2 },
      { q: "Apa yang dimaksud dengan 'Large Language Model' (LLM)?", options: ["Sebuah database yang menampung file teks berukuran besar", "Model deep learning yang dilatih dengan data teks masif untuk memahami dan menghasilkan bahasa", "Sebuah compiler untuk bahasa pemrograman baru", "Sebuah router jaringan berkecepatan tinggi"], answer: 1 },
      { q: "Algoritma mana yang digunakan dalam reinforcement learning untuk menentukan aksi yang paling optimal?", options: ["K-Means Clustering", "Linear Regression", "Q-Learning", "Principal Component Analysis"], answer: 2 },
      { q: "Apa kepanjangan dari 'GAN'?", options: ["General Algorithm Node", "Generative Adversarial Network", "Graph Attention Network", "Gradient Accumulation Node"], answer: 1 },
      { q: "Arsitektur dasar yang digunakan di balik model-model besar seperti GPT dan BERT disebut:", options: ["Recurrent Network", "Convolutional Network", "Transformer", "Autoencoder"], answer: 2 }
    ],
    boss: [
      { q: "Di dalam jaringan saraf (neural network), apa peran utama dari 'activation function'?", options: ["Memuat dataset pelatihan ke dalam sistem", "Memasukkan sifat non-linearitas agar jaringan bisa mempelajari pola yang rumit", "Mengacak urutan data pelatihan", "Hanya menghitung hasil prediksi akhir saja"], answer: 1 },
      { q: "Dalam konteks machine learning, apa yang dimaksud dengan 'feature engineering'?", options: ["Proses membangun model AI dari nol tanpa data", "Proses memilih, memodifikasi, dan membuat variabel (fitur) baru dari data mentah agar model bekerja lebih baik", "Proses menguji model dengan data yang belum pernah dilihat sama sekali", "Proses menghapus data outlier secara otomatis"], answer: 1 },
      { q: "Algoritma clustering unsupervised learning yang membagi data ke dalam 'k' jumlah kelompok berdasarkan jarak ke pusat cluster (centroid) adalah...", options: ["K-Means", "Decision Tree", "Random Forest", "Support Vector Machine"], answer: 0 }
    ]
  },
  {
    id: 6,
    name: "Kernel Panic",
    topic: "Operating Systems",
    icon: "assets/images/icons/level6.png",
    color: "yellow",
    bossName: "KERNEL.SYS",
    bossIcon: "assets/images/boss/boss6.png",
    questions: [
      { q: "Apa yang dimaksud dengan 'kernel' pada sistem operasi?", options: ["Antarmuka tampilan pengguna (user interface)", "Bagian inti yang mengelola perangkat keras dan proses sistem", "Aplikasi pengelola file (file manager)", "Driver untuk perangkat jaringan"], answer: 1 },
      { q: "Perintah mana di Linux yang digunakan untuk melihat daftar file di dalam suatu direktori?", options: ["dir", "ls", "list", "show"], answer: 1 },
      { q: "Apa fungsi dari 'process scheduler' pada sistem operasi?", options: ["Melakukan defrag pada penyimpanan disk", "Menentukan proses mana yang mendapatkan jatah waktu CPU dan kapan waktunya", "Mengelola koneksi jaringan", "Memperbarui driver sistem"], answer: 1 },
      { q: "Apa yang dimaksud dengan 'virtual memory'?", options: ["Memori yang hanya ada di dalam mesin virtual (virtual machine)", "Pemanfaatan ruang penyimpanan disk sebagai ekstensi atau tambahan untuk RAM", "Jenis RAM baru tanpa menggunakan chip fisik", "Penyimpanan memori berbasis cloud"], answer: 1 },
      { q: "Pada hak akses file di Linux, izin apa yang diberikan oleh perintah 'chmod 777'?", options: ["Hanya izin baca (read-only) untuk semua orang", "Izin baca, tulis, dan eksekusi (read/write/execute) untuk pemilik, grup, dan pengguna lain", "Akses khusus untuk administrator saja", "Izin eksekusi program hanya untuk root"], answer: 1 },
      { q: "Apa yang dimaksud dengan 'deadlock' dalam sistem operasi?", options: ["Kondisi saat sistem melakukan proses boot terlalu lambat", "Kondisi saat dua proses atau lebih saling menunggu satu sama lain tanpa batas waktu yang jelas", "Sektor boot sistem yang mengalami kerusakan data", "Kondisi saat ruang penyimpanan disk penuh"], answer: 1 },
      { q: "Utilitas bawaan Windows mana yang dapat menampilkan proses yang sedang berjalan serta penggunaan sumber daya sistem?", options: ["File Explorer", "Task Manager", "Registry Editor", "Disk Manager"], answer: 1 },
      { q: "Apa yang didefinisikan oleh standar 'POSIX'?", options: ["Standar untuk rendering grafis", "Standar antarmuka sistem operasi portabel untuk sistem berbasis Unix-like", "Sebuah distribusi Linux yang spesifik", "Sebuah protokol untuk perutean jaringan"], answer: 1 },
      { q: "Apa perbedaan mendasar antara 'process' dan 'thread'?", options: ["Keduanya adalah hal yang sama", "Process adalah program independen yang berjalan; thread adalah unit eksekusi ringan di dalam suatu process", "Thread berjalan pada CPU yang terpisah secara fisik", "Process berjalan jauh lebih cepat daripada thread"], answer: 1 }
    ],
    boss: [
      { q: "Di Linux, perintah apa yang Anda gunakan untuk melihat manual atau dokumentasi dari perintah lainnya?", options: ["help", "info", "man", "doc"], answer: 2 },
      { q: "Apa yang dimaksud dengan 'context switching' dalam sistem operasi?", options: ["Proses mengganti tema antarmuka pengguna (UI)", "Proses menyimpan state dari satu proses dan memuat state proses lain agar bisa dieksekusi oleh CPU", "Proses memindahkan file dari satu direktori ke direktori lain", "Proses mematikan sistem operasi secara paksa (force shutdown)"], answer: 1 },
      { q: "File system bawaan yang secara default digunakan oleh sistem operasi Windows modern (seperti Windows 10/11) untuk partisi sistem adalah...", options: ["ext4", "APFS", "NTFS", "FAT32"], answer: 2 }
    ]
  },
  {
    id: 7,
    name: "Data Vault",
    topic: "Database Management",
    icon: "assets/images/icons/level7.png",
    color: "blue",
    bossName: "QUERY.EXE",
    bossIcon: "assets/images/boss/boss7.png",
    questions: [
      { q: "Apa kepanjangan dari 'SQL'?", options: ["Structured Query Language", "Simple Query Logic", "System Queue Link", "Sequential Query Library"], answer: 0 },
      { q: "Klausa SQL mana yang digunakan untuk menyaring baris data (filter)?", options: ["ORDER BY", "GROUP BY", "WHERE", "HAVING"], answer: 2 },
      { q: "Apa yang dimaksud dengan 'primary key' dalam database relasional?", options: ["Tabel yang dianggap paling penting dalam database", "Pengidentifikasi unik (unik) untuk setiap baris data di dalam tabel", "Kolom urutan pertama yang ada di tabel", "Sebuah kolom data yang dienkripsi rahasia"], answer: 1 },
      { q: "Jenis database apa yang menyimpan data dalam format seperti key-value, dokumen, atau grafik?", options: ["Database Relasional", "Database NoSQL", "Database SQL", "Database Flat-file"], answer: 1 },
      { q: "Apa yang dimaksud dengan 'normalisasi' database?", options: ["Proses mencadangkan (backup) seluruh isi database", "Mengubah seluruh teks data menjadi huruf kecil semua", "Mengorganisasi data untuk mengurangi redundansi (duplikasi) dan meningkatkan integritas data", "Mengenkripsi file-file database agar aman"], answer: 2 },
      { q: "Apa kegunaan utama dari 'INDEX' di dalam database?", options: ["Menghapus baris data yang terduplikasi secara otomatis", "Mempercepat pencarian data dengan membuat struktur pencarian khusus", "Mengenkripsi kolom-kolom yang ada di tabel", "Mengompresi ukuran tabel yang terlalu besar"], answer: 1 },
      { q: "Mana di antara pilihan berikut yang merupakan database NoSQL populer?", options: ["MySQL", "PostgreSQL", "MongoDB", "Oracle DB"], answer: 2 },
      { q: "Apa kepanjangan dari konsep 'ACID' dalam transaksi database?", options: ["Access, Control, Integrity, Durability", "Atomicity, Consistency, Isolation, Durability", "Automated, Cascading, Indexed, Data", "Async, Concurrent, Integrated, Dynamic"], answer: 1 },
      { q: "Apa fungsi utama dari perintah 'JOIN' di SQL?", options: ["Menggabungkan dua file database yang berbeda menjadi satu file", "Menggabungkan baris data dari dua tabel atau lebih berdasarkan kolom yang saling berelasi", "Menambahkan kolom baru ke dalam sebuah tabel", "Menghubungkan aplikasi ke server database jarak jauh"], answer: 1 }
    ],
    boss: [
      { q: "Perintah SQL mana yang digunakan untuk mengambil nilai unik dari suatu kolom dan menghilangkan hasil yang duplikat?", options: ["UNIQUE", "DISTINCT", "FILTER", "GROUP ONLY"], answer: 1 },
      { q: "Apa fungsi utama dari klausa `GROUP BY` dalam query SQL?", options: ["Mengurutkan hasil query berdasarkan kolom tertentu", "Mengelompokkan baris data yang memiliki nilai sama, sering dipasangkan dengan fungsi agregat (SUM, COUNT)", "Menyaring baris data sebelum tabel digabungkan (JOIN)", "Menghapus tabel yang memiliki nama sama di database"], answer: 1 },
      { q: "Dalam konteks database relasional, apa yang dimaksud dengan 'Foreign Key'?", options: ["Kunci enkripsi untuk melindungi data sensitif", "Kolom yang mengidentifikasi baris secara unik dalam tabel yang sama", "Kolom yang merujuk ke Primary Key di tabel lain untuk menciptakan relasi antar tabel", "Kunci akses rahasia untuk masuk ke server database"], answer: 2 }
    ]
  },
  {
    id: 8,
    name: "DOM Invaders",
    topic: "Web Development",
    icon: "assets/images/icons/level8.png",
    color: "pink",
    bossName: "DOM.GHOST",
    bossIcon: "assets/images/boss/boss8.png",
    questions: [
      { q: "Apa kepanjangan dari 'HTML'?", options: ["HyperText Markup Language", "High Text Machine Language", "Hybrid Transfer Markup Logic", "HyperText Management Link"], answer: 0 },
      { q: "Dalam properti CSS, apa yang diatur oleh perintah 'z-index'?", options: ["Ukuran font (font size) dari suatu elemen web", "Urutan tumpukan elemen yang posisinya saling tumpang tindih", "Tingkat perbesaran (zoom level) pada browser", "Posisi elemen berdasarkan sumbu X (horizontal)"], answer: 1 },
      { q: "Apa tujuan utama dari penggunaan API 'fetch()' pada JavaScript?", options: ["Memuat file gaya CSS eksternal ke halaman web", "Membuat permintaan HTTP dan menangani respons secara asinkron (asynchronous)", "Melakukan render template kode HTML", "Mengambil file langsung dari penyimpanan lokal komputer"], answer: 1 },
      { q: "Apa kepanjangan dari 'REST' pada istilah RESTful API?", options: ["Remote Execution State Transfer", "Representational State Transfer", "Reliable Endpoint Service Technology", "Recursive Entity State Transmission"], answer: 1 },
      { q: "Metode HTTP mana yang paling tepat digunakan untuk memperbarui (UPDATE) data yang sudah ada?", options: ["GET", "POST", "DELETE", "PUT"], answer: 3 },
      { q: "Apa yang dimaksud dengan 'Box Model' di CSS?", options: ["Sebuah teknik pembuatan grafis rendering 3D di web", "Model tata letak yang menentukan area konten, padding, border, dan margin suatu elemen", "Struktur manipulasi DOM pada JavaScript", "Sebuah sistem tata letak grid otomatis"], answer: 1 },
      { q: "Apa kepanjangan dari 'SPA' dalam pengembangan web?", options: ["Server-Performed Application", "Single Page Application", "Static Page Architecture", "Scalable Public API"], answer: 1 },
      { q: "Apa yang dimaksud dengan 'CORS' dalam dunia pengembangan web?", options: ["Sebuah pustaka (library) khusus untuk animasi CSS", "Cross-Origin Resource Sharing — mekanisme keamanan untuk mengatur permintaan data antar domain berbeda", "Sebuah algoritma khusus untuk kompresi data web", "Sebuah protokol perutean untuk aplikasi berbasis web"], answer: 1 },
      { q: "Framework atau pustaka (library) JavaScript mana yang dibuat oleh Facebook?", options: ["Vue.js", "Angular", "Svelte", "React"], answer: 3 }
    ],
    boss: [
      { q: "Di JavaScript, apa perbedaan utama antara operator `==` dan `===`?", options: ["Keduanya berfungsi sama persis", "`==` hanya memeriksa kecocokan nilai (dengan konversi tipe data otomatis); `===` memeriksa nilai DAN tipe datanya sekaligus", "`===` memiliki performa eksekusi yang lebih cepat", "`==` hanya bisa digunakan untuk angka; `===` khusus untuk teks/string"], answer: 1 },
      { q: "Apa yang dimaksud dengan 'Responsive Web Design' dalam pengembangan web modern?", options: ["Membuat website yang memuat dengan sangat cepat di semua perangkat", "Pendekatan desain agar tampilan website menyesuaikan diri secara dinamis dengan berbagai ukuran layar", "Membuat website yang memiliki banyak animasi interaktif yang kompleks", "Membuat website yang hanya bisa diakses melalui browser mobile"], answer: 1 },
      { q: "Dalam konteks JavaScript, apa itu 'Event Loop'?", options: ["Sebuah perulangan (loop) tak terbatas yang membuat browser crash", "Mekanisme yang memungkinkan JS melakukan operasi asinkron tanpa memblokir main thread", "Fungsi bawaan browser untuk menangani event klik pada tombol", "Sebuah framework untuk membangun aplikasi web berskala besar"], answer: 1 }
    ]
  },
  {
    id: 9,
    name: "Cloud Strife",
    topic: "Cloud Computing",
    icon: "assets/images/icons/level9.png",
    color: "skyblue",
    bossName: "CLOUD.TITAN",
    bossIcon: "assets/images/boss/boss9.png",
    questions: [
      { q: "Apa kepanjangan dari 'SaaS'?", options: ["Software as a Service", "System as a Server", "Storage and a Service", "Secure Application Suite"], answer: 0 },
      { q: "Mana di antara pilihan berikut yang merupakan penyedia layanan cloud (cloud provider) besar?", options: ["Oracle Linux", "Ubuntu Server", "AWS (Amazon Web Services)", "VMware Fusion"], answer: 2 },
      { q: "Apa yang dimaksud dengan 'containerization' dalam cloud computing?", options: ["Mengirim server fisik menggunakan kontainer pengiriman logam", "Mengemas aplikasi beserta seluruh dependensinya ke dalam unit mandiri yang terisolasi dan portabel", "Mengenkripsi seluruh data cloud yang sedang tidak aktif", "Membagi satu database ke beberapa server fisik yang berbeda"], answer: 1 },
      { q: "Untuk apa teknologi 'Kubernetes' digunakan?", options: ["Menulis kode program untuk backend API", "Mengatur, mengorkestrasi, dan mengelola aplikasi berbasis kontainer dalam skala besar", "Merancang skema visual untuk database", "Membangun tampilan antarmuka (frontend) pengguna"], answer: 1 },
      { q: "Layanan apa yang disediakan oleh model 'IaaS' kepada penggunanya?", options: ["Hanya menyediakan lapisan aplikasi siap pakai saja", "Infrastruktur komputasi virtual yang dapat diakses melalui internet", "Perangkat lunak siap pakai dengan sistem langganan bulanan", "Platform siap pakai yang dikelola penuh untuk deployment aplikasi"], answer: 1 },
      { q: "Apa yang dimaksud dengan konsep 'serverless computing'?", options: ["Menjalankan kode program tanpa membutuhkan koneksi internet sama sekali", "Model di mana penyedia cloud mengelola server penuh; developer hanya perlu mengunggah fungsi kode mereka saja", "Komputer server yang dirancang tanpa menggunakan hard drive fisik", "Sebuah bentuk model komputasi peer-to-peer"], answer: 1 },
      { q: "Apa keuntungan utama dari fitur 'auto-scaling' di cloud?", options: ["Hanya bertujuan untuk memotong biaya tagihan penyedia cloud", "Menyesuaikan kapasitas sumber daya secara otomatis naik atau turun sesuai dengan tingkat permintaan trafik", "Menghilangkan kebutuhan untuk melakukan pembaruan (update) perangkat lunak", "Membuat semua layanan cloud menjadi gratis saat sepi trafik"], answer: 1 },
      { q: "Apa kepanjangan dari 'CDN'?", options: ["Cloud Data Node", "Content Delivery Network", "Central Domain Name", "Compressed Data Network"], answer: 1 },
      { q: "Perusahaan mana yang menciptakan Docker, platform kontainerisasi yang sangat populer?", options: ["Google", "Microsoft", "Docker Inc.", "Amazon"], answer: 2 }
    ],
    boss: [
      { q: "Dalam arsitektur cloud, apa perbedaan mendasar antara 'horizontal scaling' dan 'vertical scaling'?", options: ["Horizontal = meningkatkan kekuatan spesifikasi hardware; Vertical = menambah jumlah unit server", "Horizontal = menambah jumlah instance/unit server baru; Vertical = meningkatkan spesifikasi hardware server yang sudah ada", "Keduanya merupakan istilah untuk konsep yang sama", "Horizontal khusus untuk server database; Vertical khusus untuk web server"], answer: 1 },
      { q: "Apa keuntungan utama menggunakan strategi 'Multi-Region Deployment' di cloud computing?", options: ["Mengurangi biaya penyimpanan data secara signifikan", "Meningkatkan ketersediaan (high availability) dan mengurangi latensi bagi pengguna di berbagai lokasi geografis", "Memudahkan penulisan kode program di sisi backend", "Menghilangkan kebutuhan akan database relasional"], answer: 1 },
      { q: "Layanan cloud yang menyediakan lingkungan siap pakai (runtime, tools) untuk developer agar bisa langsung men-deploy aplikasi tanpa memikirkan infrastruktur server disebut...", options: ["IaaS (Infrastructure as a Service)", "PaaS (Platform as a Service)", "SaaS (Software as a Service)", "DaaS (Desktop as a Service)"], answer: 1 }
    ]
  },
  {
    id: 10,
    name: "System Override",
    topic: "Tech History & Advanced",
    icon: "assets/images/icons/level10.png",
    color: "gold",
    bossName: "SYSTEM.FINAL",
    bossIcon: "assets/images/boss/boss10.png",
    questions: [
      { q: "Siapa yang diakui secara luas sebagai penemu World Wide Web (WWW)?", options: ["Bill Gates", "Linus Torvalds", "Tim Berners-Lee", "Vint Cerf"], answer: 2 },
      { q: "Secara mendasar, apa yang dimaksud dengan teknologi 'blockchain'?", options: ["Database terpusat yang dikelola secara penuh oleh satu perusahaan tunggal", "Buku besar transaksi digital yang terdistribusi, berantai, dan datanya tidak dapat diubah (immutable)", "Sebuah jenis algoritma baru untuk enkripsi file", "Sebuah bahasa pemrograman tingkat tinggi yang baru"], answer: 1 },
      { q: "Browser web komersial pertama yang sukses di pasaran bernama:", options: ["Internet Explorer", "Netscape Navigator", "Opera", "Mosaic"], answer: 1 },
      { q: "Apa keunggulan utama komputasi kuantum (quantum computing) dibandingkan dengan komputer klasik?", options: ["Membutuhkan konsumsi daya listrik yang jauh lebih rendah", "Menggunakan qubit yang dapat berada dalam kondisi superposisi, sehingga mampu memecahkan masalah tertentu jauh lebih cepat", "Sistemnya benar-benar kebal terhadap segala jenis peretasan", "Sistem operasinya tidak memerlukan proses pemrograman lagi"], answer: 1 },
      { q: "Sistem operasi Linux pertama kali diciptakan oleh:", options: ["Richard Stallman", "Dennis Ritchie", "Linus Torvalds", "Ken Thompson"], answer: 2 },
      { q: "Apa yang dimaksud dengan 'Edge Computing'?", options: ["Menulis kode program tepat di bagian akhir dari sebuah file kode", "Memproses data langsung di dekat sumber data tersebut berada, bukan di pusat server cloud", "Hanya memanfaatkan inti CPU bagian luar dalam sebuah sistem cluster", "Sebuah fitur eksklusif yang hanya tersedia di Microsoft Azure"], answer: 1 },
      { q: "Bahasa pemrograman C diciptakan oleh:", options: ["Bjarne Stroustrup", "Dennis Ritchie", "James Gosling", "Guido van Rossum"], answer: 1 },
      { q: "Apa yang dimaksud dengan istilah 'DevOps'?", options: ["Sebuah framework pemrograman backend baru", "Budaya kerja yang menggabungkan tim pengembangan (development) dan operasi (operations) untuk mempercepat pengiriman software", "Sebuah sistem manajemen database jenis baru", "Sebuah platform khusus untuk pengembangan AI"], answer: 1 },
      { q: "Sejarah istilah 'bug' (serangga) pertama pada komputer awalnya terjadi karena:", options: ["Kesalahan logika kode program yang tidak sengaja diketik oleh programmer", "Ditemukannya seekor ngengat asli yang terjebak di dalam komputer Harvard Mark II", "Serangan virus digital pertama yang dibuat oleh peretas", "Kondisi kelebihan muatan memori (memory overflow) pada sistem"], answer: 1 }
    ],
    boss: [
      { q: "Dalam dunia komputasi, apa yang dimaksud dengan 'Hukum Moore' (Moore's Law)?", options: ["Kapasitas bandwidth internet akan berlipat ganda setiap 18 bulan", "Jumlah transistor di dalam sebuah chip akan berlipat ganda kira-kira setiap 2 tahun, memicu peningkatan performa secara eksponensial", "Kompleksitas sebuah perangkat lunak akan berlipat ganda setiap tahun", "Harga kapasitas penyimpanan hard drive akan berkurang setengahnya setiap dekade"], answer: 1 },
      { q: "Apa yang dimaksud dengan 'Turing Test' dalam sejarah dan filosofi kecerdasan buatan?", options: ["Uji kecepatan prosesor dalam melakukan komputasi matematis kompleks", "Uji untuk menentukan apakah mesin mampu menunjukkan perilaku cerdas yang tidak bisa dibedakan dari manusia", "Uji ketahanan hardware server terhadap suhu ekstrem di ruang data", "Uji keamanan jaringan terhadap serangan peretasan siber"], answer: 1 },
      { q: "Istilah 'Open Source' pada sebuah perangkat lunak merujuk pada...", options: ["Perangkat lunak yang bisa digunakan secara gratis untuk selamanya tanpa syarat apapun", "Perangkat lunak yang kode sumbernya dibuka untuk umum, memungkinkan siapa saja melihat, memodifikasi, dan mendistribusikannya", "Perangkat lunak yang tidak memiliki hak cipta sama sekali (abandoned)", "Perangkat lunak yang hanya bisa dijalankan di sistem operasi Linux"], answer: 1 }
    ]
  }
];

const BUFFS = [
  { id: 'shield', icon: 'assets/images/icons/buff_shield.png', name: 'Cyber Shield', desc: 'Kebal terhadap 1 jawaban salah berikutnya.' },
  { id: 'double', icon: 'assets/images/icons/buff_double.png', name: 'Overclock', desc: 'Poin yang diperoleh menjadi DUA KALI LIPAT (+200 poin setiap jawaban benar).' },
  { id: 'life', icon: 'assets/images/icons/buff_life.png', name: 'Elixir', desc: 'Memulai level berikutnya dengan 4 nyawa, bukan 3.' },
  { id: 'fifty', icon: 'assets/images/icons/buff_fifty.png', name: 'Data Hack', desc: 'Menghilangkan 2 pilihan jawaban yang salah pada SATU pertanyaan.' },
]