# Automated Staging Release

## Tujuan

Setelah sebuah perubahan P.T.R.S masuk ke `main`, GitHub Actions memvalidasi
aplikasi, membangun image Docker, dan mempublikasikannya ke GHCR melalui digest
immutable. Workflow kemudian hanya memperbarui
`apps/portfolio/staging/image.yaml` pada `SERVER-CONFIGURE`. Flux yang
menerapkan perubahan itu ke K3s; CI tidak memiliki kubeconfig maupun akses SSH
ke VPS.

Setelah reconcile, workflow meminta endpoint non-rahasia `/api/release` pada
staging. Endpoint tersebut hanya melaporkan revision source yang dibundel ke
dalam image. Cloudflare Access memakai aplikasi terpisah dengan aksi
**Bypass** yang ruang lingkupnya persis `staging.ptrsdev.com/api/release`;
seluruh halaman staging lainnya tetap memerlukan autentikasi Access. Dengan
demikian smoke test membuktikan bahwa request mencapai image yang baru, bukan
hanya mendapat HTTP 200 dari deployment lama.

Production tidak disentuh oleh workflow ini.

## Prasyarat sekali saja

### 1. Token GitHub untuk manifest GitOps

Buat atau gunakan fine-grained PAT khusus otomasi yang:

- berlaku kira-kira 90 hari;
- hanya dapat mengakses `petrusthelastking/SERVER-CONFIGURE`;
- memiliki **Contents: Read and write**;
- disimpan sebagai Actions secret P.T.R.S bernama
  `SERVER_CONFIGURE_PUSH_TOKEN`.

Token itu tidak memiliki akses ke cluster, Cloudflare, atau repository lain.

### 2. Bypass metadata release yang sangat sempit

Di Cloudflare Zero Trust, buat aplikasi Access terpisah untuk
`staging.ptrsdev.com/api/release` dengan policy **Bypass → Everyone**. Path
ini sengaja hanya mengembalikan hash revision yang tidak rahasia dan tidak
mengizinkan operasi perubahan apa pun. Jangan memperluas bypass ke `/`,
`/api/*`, atau hostname staging tanpa path.

Policy email OTP pemilik pada aplikasi **PTRS Portfolio Staging** tetap
melindungi akses browser untuk seluruh halaman lain.

## Alur dan rollback

```text
P.T.R.S main
  → lint + build + Docker validation
  → image GHCR@sha256
  → commit digest staging ke SERVER-CONFIGURE/main
  → Flux deploy staging
  → smoke test metadata publik terbatas /api/release
  → sukses: staging tetap memakai digest baru
  → gagal: workflow meng-commit kembali digest staging sebelumnya
```

Jika smoke test gagal setelah waktu tunggu, workflow gagal secara jelas dan
mengembalikan staging ke digest sebelumnya. Periksa log workflow serta status
Flux sebelum membuat perubahan baru. Jangan pernah memakai `kubectl edit` atau
menyalin token ke terminal/log untuk memperbaiki release.

Log smoke test hanya menampilkan HTTP status, klasifikasi aman dari respons
(`json`, `html`, atau `cloudflare-access-html`), dan revision aplikasi yang
tidak rahasia. Ia tidak mencetak isi respons.

## Rotasi

Sebelum fine-grained PAT GitHub berakhir, buat pengganti dengan cakupan yang
sama, ubah `SERVER_CONFIGURE_PUSH_TOKEN`, uji satu release, lalu revoke token
lama. Bila credential terduga bocor, revoke segera di GitHub dan lakukan
rotasi yang sama.
