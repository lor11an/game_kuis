# 🎮 KUIS TEKNOLOGI RPG (QRPG v1.0.1)

Sebuah game edukasi interaktif berbasis web yang menggabungkan elemen **Quiz (Kuis)** dengan mekanik **RPG (Role Playing Game)**. Pemain akan menjawab pertanyaan teknologi sambil melawan berbagai boss untuk memperoleh poin dan buff power-up.

---

## 📋 Daftar Isi
- [Deskripsi Project](#deskripsi-project)
- [Fitur Utama](#fitur-utama)
- [Teknologi yang Digunakan](#teknologi-yang-digunakan)
- [Struktur Folder](#struktur-folder)
- [Cara Memainkan](#cara-memainkan)
- [Sistem Game](#sistem-game)
- [Instalasi & Setup](#instalasi--setup)
- [Kontribusi](#kontribusi)

---

## 📖 Deskripsi Project

**KUIS TEKNOLOGI RPG** adalah aplikasi game edukasi yang dirancang untuk membuat proses belajar menjadi lebih menyenangkan dan interaktif. Dengan konsep RPG (Role Playing Game), pemain akan:

- ✨ Menjawab pertanyaan quiz tentang teknologi
- ⚔️ Menghadapi tantangan boss pada setiap akhir level
- 🏆 Mengumpulkan poin dan mencapai high score
- 🎁 Mendapatkan buff power-up melalui system gacha
- 📊 Melacak progress di berbagai level

Aplikasi ini dibuat dengan teknologi web modern menggunakan **HTML5, CSS3, dan JavaScript vanilla** untuk performa optimal dan kompatibilitas lintas browser.

---

## ✨ Fitur Utama

### 1. **Sistem Level & Peta**
- Peta petualangan dengan berbagai level yang dapat dibuka secara progresif
- Setiap level memiliki difficulty yang berbeda
- Sistem progress yang tersimpan secara otomatis

### 2. **Mekanik Game**
- **Pertanyaan Standard**: Menjawab 10 pertanyaan dengan timer 20 detik per pertanyaan
- **Pertarungan Boss**: Setiap akhir level ada boss fight dengan 3 pertanyaan intens (timer 25 detik)
- **Sistem Nyawa**: Pemain memiliki 3 nyawa, kehilangan nyawa saat menjawab salah
- **Game Over**: Permainan berakhir saat nyawa mencapai 0

### 3. **Sistem Skor & Buff**
- Skor dihitung berdasarkan akurasi dan kecepatan menjawab
- Setelah menyelesaikan level, pemain bisa membuka loot chest
- Mendapatkan **buff power-up** random dari gacha chest
- Buff meningkatkan kemampuan di level berikutnya (e.g., tambah nyawa, perpanjang timer)

### 4. **UI/UX Modern**
- **Neon Glow Effect**: Desain futuristik dengan efek neon cyberpunk
- **Responsive Design**: Optimal untuk desktop, tablet, dan mobile
- **Progress Bar**: Visual feedback untuk progress pertanyaan
- **Timer Ring**: Animasi timer countdown yang interaktif
- **Sound & Audio**: Background music dan sound effects (implementasi AudioManager)
- **Particle Effects**: Efek visual saat menang/kalah

### 5. **Penyimpanan Data**
- Local Storage untuk menyimpan progress pemain
- Sistem reset progress
- Tracking total score dari semua level

---

## 🛠️ Teknologi yang Digunakan

| Teknologi | Deskripsi | Persentase |
|-----------|-----------|-----------|
| **JavaScript** | Logic game, event handling, state management | 42.4% |
| **CSS** | Styling, animations, responsive layout | 33.2% |
| **HTML5** | Struktur markup semantik | 24.4% |

### Library & Resource Eksternal
- **Fonts**: Poppins (UI), Press Start 2P (Retro style)
- **CDN**: jsDelivr untuk font loading
- **CSS**: Tailwind-like utility classes + custom animations

---

## 📁 Struktur Folder

```
QRPG-V.1.0.1/
├── index.html              # File utama aplikasi
├── README.md              # Dokumentasi project
├── css/
│   ├── style.css          # Stylesheet utama
│   ├── animations.css     # Animasi dan effects
│   └── responsive.css     # Media queries untuk mobile
├── js/
│   ├── main.js            # Entry point aplikasi
│   ├── game.js            # Logic game utama
│   ├── ui.js              # UI controller & rendering
│   ├── levels.js          # Data level & pertanyaan
│   ├── boss.js            # Logic pertarungan boss
│   ├── storage.js         # Local storage management
│   ├── audio.js           # Audio & background music
│   ├── effects.js         # Visual effects
│   ├── particles.js       # Particle effects
│   └── helpers.js         # Helper functions
└── assets/
    └── images/
        ├── icons/         # Icon UI elements
        ├── boss/          # Boss avatars
        └── chest/         # Chest animations
```

---

## 🎮 Cara Memainkan

### Menu Utama
1. **Mulai Permainan** → Menuju halaman peta level
2. **Bagaimana Cara Bermain** → Menampilkan tutorial
3. **Hapus Progress** → Reset semua progress (⚠️ Irreversible)

### Gameplay - Level Standar
```
1. Pilih level dari peta
2. Jawab 10 pertanyaan dengan benar
3. Setiap pertanyaan memiliki timer 20 detik
4. Jawaban salah = kehilangan 1 nyawa
5. Nyawa 0 = GAME OVER
6. Selesaikan = Boss Fight
```

### Boss Fight
```
1. Pertarungan dengan boss menggunakan 3 pertanyaan intens
2. Timer lebih lama: 25 detik per pertanyaan
3. Pertanyaan lebih sulit dari level standar
4. Kalahkan boss = Level Sukses
5. Buka loot chest untuk dapat buff
```

### Sistem Nyawa ❤️
- Mulai dengan **3 nyawa**
- Setiap jawaban salah: -1 nyawa
- Nyawa 0: Game Over

### Sistem Timer ⏱️
- **Level Standar**: 20 detik/pertanyaan
- **Boss Fight**: 25 detik/pertanyaan
- Timer dapat diperpanjang dengan buff

---

## 🎲 Sistem Game

### Komponen Utama

#### 1. **State Management**
- Menyimpan data level, score, nyawa, buff
- Local Storage untuk persistensi data

#### 2. **Game Flow**
```
Menu → Map Selection → Questions (10x) → Boss Fight (3x) → 
Victory (Gacha Chest) → Next Level atau Back to Map
```

#### 3. **Scoring System**
```
Base Score = 100
+ Bonus Speed = (remaining time / max time) × 50
+ Level Multiplier = current level × 10
Total = Base + Speed + Multiplier
```

#### 4. **Buff System**
Contoh buff yang bisa didapat:
- **Extra Life**: +1 nyawa
- **Time Boost**: +10 detik timer
- **Score Multiplier**: ×1.5 poin
- **Shield**: Abaikan 1 jawaban salah

#### 5. **Audio Manager**
- Background Music (BGM) untuk setiap screen
- Sound effects untuk:
  - Jawaban benar (success sound)
  - Jawaban salah (fail sound)
  - Victory (celebration)
  - Game Over

---

## 🚀 Instalasi & Setup

### Metode 1: Membuka Langsung di Browser
```bash
1. Clone repository atau download ZIP
2. Ekstrak file
3. Buka file 'index.html' dengan browser favorit
4. Game siap dimainkan!
```

### Metode 2: Menggunakan GitHub Pages
```bash
1. Repository sudah di-enable untuk GitHub Pages
2. Akses melalui: https://lor11an.github.io/QRPG-V.1.0.1
```

### Metode 3: Local Server (Rekomendasi)
```bash
# Menggunakan Python
python -m http.server 8000

# Menggunakan Node.js (http-server)
npx http-server

# Menggunakan Live Server di VS Code
Tekan Alt + L + O
```

Kemudian akses `http://localhost:8000` (atau port sesuai server)

### Requirements
- Browser modern yang mendukung:
  - ES6+ JavaScript
  - CSS Grid & Flexbox
  - Local Storage API
- No dependencies atau build tools diperlukan

---

## 🎨 Desain & UI/UX

### Visual Design
- **Color Scheme**: Cyberpunk neon (Cyan, Pink, Purple)
- **Font**: Poppins untuk UI, Press Start 2P untuk retro effect
- **Theme**: Dark mode dengan neon glows
- **Responsiveness**: Mobile-first design

### Animasi
- Neon glow effects pada button dan title
- Fade in/out transitions
- Progress bar animation
- Boss HP bar segments
- Chest opening animation
- Particle burst effects

---

## 📊 Informasi Repository

| Info | Detail |
|------|--------|
| **Owner** | lor11an |
| **Repository** | QRPG-V.1.0.1 |
| **Visibility** | Public |
| **Language** | JavaScript |
| **Stars** | 1 ⭐ |
| **Created** | 49 hari lalu |
| **Last Update** | 43 hari lalu |
| **Repo Size** | 8.1 KB |
| **GitHub Pages** | ✅ Enabled |

---

## 🤝 Kontribusi

Kami terbuka untuk kontribusi! Jika Anda ingin membantu meningkatkan project ini:

1. **Fork** repository ini
2. **Buat branch** baru untuk fitur Anda (`git checkout -b feature/AmazingFeature`)
3. **Commit** perubahan Anda (`git commit -m 'Add some AmazingFeature'`)
4. **Push** ke branch (`git push origin feature/AmazingFeature`)
5. **Buka Pull Request**

### Area yang Bisa Dikembangkan
- [ ] Tambah lebih banyak level dan pertanyaan
- [ ] Implementasi multiplayer/leaderboard
- [ ] Buat lebih banyak variasi buff
- [ ] Tambah difficulty settings
- [ ] Implementasi account system
- [ ] Mobile app version (React Native/Flutter)
- [ ] Sound & music improvements
- [ ] Tema dan skin tambahan

---

## 📝 Lisensi

Project ini dibuat untuk keperluan pendidikan dan dapat digunakan secara bebas.

---

## 👨‍💻 Credits

Project ini dikembangkan sebagai aplikasi game edukasi.

**Main Developer**: Lor11an

---

## 📞 Kontak & Support

Jika Anda memiliki pertanyaan atau menemukan bug:
- Buka [Issues](https://github.com/lor11an/QRPG-V.1.0.1/issues) di repository ini
- Hubungi melalui GitHub profile [@lor11an](https://github.com/lor11an)

---

## 🎯 Roadmap

- ✅ v1.0.0 - Core game mechanics
- ✅ v1.0.1 - Bug fixes & optimization
- 🔄 v1.1.0 - More levels & questions
- 🔄 v1.2.0 - Leaderboard system
- 🔄 v2.0.0 - Multiplayer mode

---

**Terima kasih telah memainkan KUIS TEKNOLOGI RPG! 🎮✨**

Selamat belajar sambil bermain dan nikmati pengalaman gaming yang edukatif! 🚀
