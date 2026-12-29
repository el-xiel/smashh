# Coach SMASH

SMASH (Smart Match Analysis and Scouting Hub) adalah aplikasi web (PWA) untuk membantu menganalisis teknik badminton. Proyek mahasiswa Informatika Universitas Bhayangkara Jakarta Raya.

## Anggota
- Kaka Miftahul Putra (202410715226)
- Rafael Kharistio Sinambela (202410715221)

Dosen pengampu: Ratna Salkiawati, S.T., M.Kom

## Fitur
- Analisis video dari perangkat atau tautan dengan MediaPipe Pose Landmarker
- Estimasi kecepatan smash (perkiraan, bukan alat ukur resmi)
- Level, teknik prioritas, dan program latihan
- Panduan teknik, berita, salin hasil dan kirim ke WhatsApp
- Dapat dipasang di ponsel (PWA)

## Menjalankan
Harus lewat server, bukan klik dua kali:

    python -m http.server 8000

Lalu buka http://localhost:8000. Untuk online, aktifkan GitHub Pages:
Settings > Pages > Deploy from a branch > main / (root).

## Catatan
Gambar berita (`berita1.jpg`, `berita2.jpg`) milik sumber aslinya, hanya untuk keperluan tugas.

## Database (XAMPP)
Skema ada di `database/smash_db.sql`. Jalankan Apache dan MySQL, buka http://localhost/phpmyadmin, lalu Import file tersebut.

Database ini belum tersambung ke aplikasi, sehingga hasil analisis belum tersimpan otomatis.

## Agen SMASH (LLM + RAG)
Jalankan `python server.py` (bukan `http.server`), buka http://localhost:8000, tekan "Tanya SMASH".

LLM lokal (default): pasang Ollama, lalu `ollama pull qwen2.5:7b`.
LLM lain yang kompatibel OpenAI: atur `LLM_BASE_URL`, `LLM_MODEL`, `LLM_API_KEY`. Jangan commit API key.

Tambah pengetahuan: taruh file `.md` di `knowledge/`, lalu jalankan ulang server.
GitHub Pages tidak bisa menjalankan Python, jadi agen hanya aktif lewat `server.py`.
