# Materi PLC Mitsubishi — Catatan Belajar

Sumber: PLC Trainer Mitsubishi (https://rixa.github.io/plc-trainer-mitsubishi/) — repo rixa/plc-trainer-mitsubishi.
File ini ringkasan materi trainer untuk belajar & tanya-jawab. Bahasa: Indonesia awam.

## 1. Apa itu PLC & Scan Cycle

PLC = komputer industri yang membaca input (tombol/sensor), menjalankan program ladder, lalu menyalakan/mematikan output (motor/lampu). Berputar terus dalam **scan cycle**:

1. Baca semua input X
2. Jalankan program dari rung paling atas sampai bawah
3. Tulis output (nyalakan/matikan Y)
4. Ulangi dari langkah 1

Di trainer 1 scan = 100 ms (supaya prosesnya kelihatan). PLC asli 1–10 ms per scan.

## 2. Device Mitsubishi

| Device | Arti | Contoh | Keterangan |
|---|---|---|---|
| X | Input | X0, X1, X2… | Tombol, sensor, limit switch. Penomoran **oktal**: setelah X7 lanjut X10 (tidak ada X8/X9). |
| Y | Output | Y0, Y1, Y2… | Motor (via kontaktor), lampu, solenoid. Oktal juga. |
| M | Relay internal | M0, M1, M2… | "Memori" di dalam PLC, tidak terhubung ke kabel. Buat logika bantu. |
| M8000 | Relay spesial | M8000 | **Selalu ON** selama PLC RUN. |
| M8013 | Relay spesial | M8013 | **Kedip 1 detik** (0,5 ON / 0,5 OFF) otomatis. Buat lampu kedip tanpa timer. |
| T | Timer | T0, T1… | Penunda waktu. Basis 100 ms → K30 = 3 detik. Timer Mitsubishi = on-delay (TON). |
| C | Counter | C0, C1… | Penghitung kejadian (naik tiap pulsa naik). Di-reset pakai RST. |
| D | Data register | D0, D1… | Menyimpan angka (analog/setpoint). Belum dipakai di trainer. |
| K | Konstanta desimal | K30 | Angka tetap, mis. preset timer/counter. |

Software: **GX Developer** (lama, seri FX) / **GX Works2/3** (baru, FX/Q/iQ-F/iQ-R). Tampilan beda, bahasa ladder & device sama persis. Ladder di trainer digambar gaya GX Developer: putih, angka step di kiri, kontak biru saat ON.

## 3. Simbol Ladder

Ladder dibaca seperti rangkaian listrik: arus mengalir dari **rel kiri** ke **rel kanan** melewati kontak, lalu menghidupkan coil di ujung kanan. Satu baris horizontal = **rung**.

- **Kontak NO** (Normally Open) `┤ ├` — nyambung saat device ON.
- **Kontak NC** (Normally Closed) `┤/├` — nyambung saat device OFF, putus saat ON. Dipakai buat STOP/interlock.
- **Coil OUT** `( )` — output biasa, mengikuti kondisi rung.
- **SET** `(S)` — menyalakan dan mengunci ON sampai di-RST.
- **RST** `(R)` — mematikan bit / me-reset timer/counter ke 0.
- **PLS** `(↑)` — pulsa 1 scan saat kondisi naik (rising edge).
- **Timer** `[T K..]` — output-nya (kontak T) ON setelah waktu preset tercapai; reset otomatis saat rung mati.
- **Counter** `[C K..]` — kontak C ON setelah hitungan mencapai preset.

Seri = AND (semua harus nyambung). Paralel/cabang = OR (salah satu nyambung cukup).

## 4. Pola Dasar yang Wajib Hafal

- **Seal-in (start-stop)**: kontak output sendiri diparalel dengan tombol START → motor tetap jalan walau START dilepas. Kontak NC STOP memutus kuncinya. Ini rangkaian paling dasar di semua panel.
- **Interlock**: kontak NC lawan dipasang di rung masing-masing → dua output tidak bisa ON bersamaan (mis. forward/reverse, star/delta).
- **Timer berantai**: timer berikutnya mulai saat timer sebelumnya selesai; timer terakhir me-reset yang pertama → siklus berputar (lampu lalu lintas, flasher).
- **Counter + sensor**: tiap pulsa sensor menaikkan hitungan; kontak NC counter memutus seal-in saat target tercapai → berhenti otomatis (konveyor penghitung).

## 5. Delapan Rangkaian Contoh (di trainer)

1. **Konveyor + Counter** — X0 START seal-in Y0; sensor X2 menghitung kotak (C0 K5); setelah 5, NC C0 memutus Y0, Y1 nyala; X3 reset. Pola mesin packing/filling.
2. **Motor Start-Stop** — seal-in klasik X0/X1 → Y0.
3. **Lampu Lalu Lintas** — M0 sistem jalan; T0 K50 (hijau 5 dtk) → T1 K20 (kuning 2 dtk) → T2 K50 (merah 5 dtk) → T2 reset T0, berputar.
4. **Tangki Otomatis** — M0 seal-in sampai sensor level atas X1 (NC) memutus; Y0 pompa, Y2 lampu penuh, X3 katup buang Y1.
5. **Star-Delta Starter** — M0 seal-in; Y0 KM utama; Y1 KM star selama T0 K50 (5 dtk) belum selesai; Y2 KM delta setelah T0 selesai. Start motor besar pelan lalu full speed. Klasik tes.
6. **Forward-Reverse** — Y0 maju / Y1 mundur, masing-masing seal-in + interlock NC lawan; X1 STOP bersama. Klasik tes.
7. **Dua Motor Berurutan** — Y0 langsung, Y1 setelah T0 K30 (3 dtk). Urutan start mesin produksi.
8. **Lampu Kedip (Flasher)** — T0 K10 + T1 K10 berantai → Y0 kedip 1 dtk ON / 1 dtk OFF. Cara lapangan: kontak M8013 langsung ke Y0 tanpa timer.

## 6. Padanan Omron ↔ Mitsubishi

| Fungsi | Omron | Mitsubishi |
|---|---|---|
| Input pertama | 0.00 | X0 |
| Input kedua | 0.01 | X1 |
| Output pertama | 100.00 | Y0 |
| Relay internal | 200.00 | M0 |

Konsep ladder sama di semua merk — bedanya cuma "bahasa alamat". Mitsubishi lebih gampang dibaca pemula karena hurufnya menunjukkan fungsi (X=input, Y=output).

## 7. Yang Sering Ditanya di Tes (jawaban singkat)

- **Bedanya NO dan NC?** NO nyambung saat ON; NC nyambung saat OFF (putus saat ON). STOP & interlock pakai NC.
- **Apa itu seal-in?** Kontak output diparalel tombol START supaya output mengunci dirinya sendiri.
- **Timer K50 artinya?** 50 × 100 ms = 5 detik.
- **Kenapa habis X7 langsung X10?** Penomoran Mitsubishi oktal (basis 8), tidak ada digit 8/9.
- **Fungsi M8000 / M8013?** M8000 selalu ON saat RUN; M8013 clock kedip 1 detik.
- **Kenapa star-delta?** Mengurangi arus start motor besar: start hubungan star (tegangan per fasa turun), setelah beberapa detik pindah delta (full).
- **Interlock buat apa?** Mencegah dua kontaktor ON bersamaan (mis. forward & reverse = korsleting fasa).
- **Counter di-reset pakai apa?** Instruksi RST ke device C-nya.

## 8. Catatan Trainer (yang disederhanakan)

- Nomor step di kiri ladder = perkiraan (GX asli menghitung per instruksi).
- Belum ada: instruksi MOV/CMP/aritmetika, analog, data register D yang bisa diisi, fungsi blok.
- Yang ada sudah mencakup dasar yang paling sering ditanya di tes masuk kerja & dipakai di panel sederhana.

---
Terakhir diperbarui: 4 Des 2026 (trainer v3.1).
