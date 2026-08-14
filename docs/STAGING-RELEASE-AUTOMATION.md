# Automated Staging Release

## Tujuan

Setelah sebuah perubahan P.T.R.S masuk ke `main`, GitHub Actions memvalidasi
aplikasi, membangun image Docker, dan mempublikasikannya ke GHCR melalui digest
immutable. Workflow kemudian hanya memperbarui
`apps/portfolio/staging/image.yaml` pada `SERVER-CONFIGURE`. Flux yang
menerapkan perubahan itu ke K3s; CI tidak memiliki kubeconfig maupun akses SSH
ke VPS.

Setelah reconcile, workflow meminta endpoint non-rahasia `/api/release` pada
staging dengan Cloudflare Access service token. Endpoint tersebut hanya
melaporkan revision source yang dibundel ke dalam image. Dengan demikian smoke
test membuktikan bahwa request mencapai image yang baru, bukan hanya mendapat
HTTP 200 dari deployment lama.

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

### 2. Cloudflare Access service token untuk smoke test

Di Cloudflare Zero Trust:

1. Buka **Access controls → Service credentials → Service Tokens**.
2. Buat token bernama `ptrs-portfolio-staging-ci` dengan masa berlaku 90 hari.
3. Simpan Client ID dan Client Secret sekali saja sebagai Actions secrets pada
   repository P.T.R.S:
   - `CLOUDFLARE_ACCESS_CLIENT_ID`
   - `CLOUDFLARE_ACCESS_CLIENT_SECRET`
4. Pada aplikasi Access **PTRS Portfolio Staging**, tambahkan policy:
   - Name: `Allow staging CI service token`
   - Action: **Service Auth**
   - Include → **Service Token** → pilih `ptrs-portfolio-staging-ci`

Policy email OTP pemilik tetap ada untuk akses browser. Jangan memilih **Any
Access Service Token**, karena itu dapat menerima token lain dari akun yang
sama.

## Alur dan rollback

```text
P.T.R.S main
  → lint + build + Docker validation
  → image GHCR@sha256
  → commit digest staging ke SERVER-CONFIGURE/main
  → Flux deploy staging
  → Cloudflare Access service-token smoke test /api/release
  → sukses: staging tetap memakai digest baru
  → gagal: workflow meng-commit kembali digest staging sebelumnya
```

Jika smoke test gagal setelah waktu tunggu, workflow gagal secara jelas dan
mengembalikan staging ke digest sebelumnya. Periksa log workflow serta status
Flux sebelum membuat perubahan baru. Jangan pernah memakai `kubectl edit` atau
menyalin token ke terminal/log untuk memperbaiki release.

Log smoke test hanya menampilkan HTTP status, klasifikasi aman dari respons
(`json`, `html`, atau `cloudflare-access-html`), dan revision aplikasi yang
tidak rahasia. Ia tidak pernah menampilkan isi respons maupun Cloudflare Access
Client Secret.

## Rotasi

Sebelum salah satu token berakhir, buat token pengganti, ubah Actions secret,
uji satu release, lalu revoke token lama. Bila credential terduga bocor,
revoke segera di GitHub atau Cloudflare dan lakukan rotasi yang sama.
