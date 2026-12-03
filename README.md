# PLC Trainer — Mitsubishi Style

Aplikasi web untuk belajar **ladder logic PLC gaya Mitsubishi** (GX Works): device X · Y · M · T · C, lengkap dengan tutorial simbol, simulator scan-cycle, dan latihan praktik dengan pemeriksa jawaban otomatis.

**Live demo:** https://rixa.github.io/plc-trainer-mitsubishi/

## Fitur

- **Tutorial** — apa itu PLC & scan cycle, tabel device Mitsubishi (X/Y/M/T/C/D + penomoran oktal), kartu simbol ladder (kontak NO/NC, coil OUT, SET, RST, timer, counter, PLS, cabang OR, END) dengan penjelasan bahasa sederhana, cara membaca ladder, dan 3 contoh klasik yang bisa langsung dimuat ke simulator.
- **Simulator** — editor ladder visual: tambah rung, kontak seri (AND), cabang OR, output OUT/SET/RST/PLS/Timer/Counter. Jalankan dengan tombol RUN (scan 100 ms), mainkan input X0–X7, lihat jalur berarus menyala hijau, lampu output Y, dan monitor device M/T/C (termasuk nilai berjalan timer & counter).
- **Latihan** — 5 soal praktik industri dasar dengan auto-check:
  1. Start–Stop Motor (Seal-In)
  2. Interlock Dua Motor
  3. Timer Delay-ON 3 Detik (T0 K30)
  4. Counter 5 Kali Tekan (C0 K5 + RST)
  5. Dua Lampu Bergantian (timer berantai T0/T1)

## Model Simulasi

- Scan cycle disederhanakan: baca input → evaluasi semua rung dari snapshot awal scan → terapkan output. 1 scan = 100 ms (diperlambat supaya prosesnya terlihat; PLC asli 1–10 ms).
- Timer: basis 100 ms seperti T0–T199 Mitsubishi (`K30` = 3 detik), tipe delay-ON, reset saat rung putus.
- Counter: menghitung rising edge, kontak ON saat hitungan mencapai preset, reset via `RST C`.
- Kontak membaca device X/Y/M/T/C; NC = negasi.

## Menjalankan Lokal

Cukup buka `index.html` di browser — tidak perlu server, tidak ada dependensi.

## Catatan

Project belajar pribadi. Bukan software resmi Mitsubishi Electric dan tidak berafiliasi dengannya. Penamaan device mengikuti konvensi umum GX Works untuk keperluan edukasi.
