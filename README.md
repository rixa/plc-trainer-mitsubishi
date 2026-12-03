# PLC Trainer — Mitsubishi Style

Aplikasi web untuk belajar **ladder logic PLC gaya Mitsubishi** (GX Developer / GX Works): device X · Y · M · T · C, lengkap dengan tutorial simbol, contoh rangkaian pabrik dengan simulasi mesin bergerak, editor ladder bebas, dan latihan praktik dengan pemeriksa jawaban otomatis.

**Live demo:** https://rixa.github.io/plc-trainer-mitsubishi/

## Fitur

- **Belajar** — apa itu PLC & scan cycle, GX Developer vs GX Works, tabel device Mitsubishi (X/Y/M/T/C/D + penomoran oktal), kartu simbol ladder (kontak NO/NC, coil OUT, SET, RST, timer, counter, PLS, cabang OR, END) dengan penjelasan bahasa sederhana, dan cara membaca ladder.
- **Contoh & Simulasi** — 4 rangkaian pabrik siap jalan, ladder digambar gaya GX Developer (putih, angka step, kontak biru saat ON), mesinnya bergerak mengikuti output:
  1. **Konveyor + Counter** — seal-in motor, sensor X2 menghitung kotak (C0 K5), berhenti otomatis + lampu selesai, tombol reset.
  2. **Motor Start–Stop** — seal-in klasik, kipas motor berputar.
  3. **Lampu Lalu Lintas** — tiga timer berantai (T0 K50, T1 K20, T2 K50), siklus hijau–kuning–merah.
  4. **Tangki Air Otomatis** — pompa mengisi sampai sensor level atas X1, katup buang Y1, lampu penuh Y2.
- **Mode Bebas** — editor ladder: tambah rung, kontak seri (AND), cabang OR, output OUT/SET/RST/PLS/Timer/Counter, RUN dengan scan 100 ms, monitor device M/T/C.
- **Latihan** — 5 soal praktik dengan auto-check: seal-in, interlock dua motor, timer delay-ON K30, counter K5 + RST, dua lampu bergantian (timer berantai).

## Model Simulasi

- Scan cycle disederhanakan: baca input → evaluasi semua rung dari snapshot awal scan → terapkan output. 1 scan = 100 ms (diperlambat supaya prosesnya terlihat; PLC asli 1–10 ms).
- Timer: basis 100 ms seperti T0–T199 Mitsubishi (`K30` = 3 detik), tipe delay-ON, reset saat rung putus.
- Counter: menghitung rising edge, kontak ON saat hitungan mencapai preset, reset via `RST C`.
- Mesin simulasi: output Y menggerakkan mesin (konveyor/motor/pompa), sensor mesin memberi input X (sensor kotak, level atas/bawah).

## Menjalankan Lokal

Cukup buka `index.html` di browser — tidak perlu server, tidak ada dependensi.

## Catatan

Project belajar pribadi. Bukan software resmi Mitsubishi Electric dan tidak berafiliasi dengannya. Penamaan device mengikuti konvensi umum GX Developer/GX Works untuk keperluan edukasi.
