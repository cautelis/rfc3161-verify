# rfc3161-verify

Zero-dependency open-source guide and local utility for banking SOC, Fraud, Legal, and Audit teams to independently verify file integrity (**SHA-256**) and **IETF RFC 3161** cryptographic timestamps without uploading sensitive PDF dossiers to any external server.

Published by **CAUTELIS** (operated by **Grupo Sí Global S.A.S.**) — [https://cautelis.co](https://cautelis.co)

---

## 1. Compute a Local SHA-256 Digest (100% Offline)

No third-party tool is required. Run any native OS command or the included `verify-sha256.mjs` script:

```bash
# Linux / macOS
sha256sum dossier.pdf
# or: shasum -a 256 dossier.pdf

# Windows PowerShell
Get-FileHash dossier.pdf -Algorithm SHA256

# Zero-dependency Node.js (v18+)
node verify-sha256.mjs dossier.pdf
```

You can cross-check the resulting 64-character hexadecimal SHA-256 digest 1-to-1 (without uploading the PDF) at [https://cautelis.co/verify/](https://cautelis.co/verify/).

## 2. Verify an IETF RFC 3161 Timestamp Token Offline (`.tsr`)

If you hold a raw `.tsr` timestamp response alongside the original file and the issuing Time Stamping Authority (TSA) certificate chain (`tsa.crt` + `ca-bundle.crt`), verify it completely offline using standard OpenSSL:

```bash
openssl ts -verify \
  -data dossier.pdf \
  -in dossier.pdf.tsr \
  -CAfile ca-bundle.crt \
  -untrusted tsa.crt
```

A valid independent cryptographic timestamp returns:

```text
Verification: OK
```

Inspect the exact UTC timestamp embedded in the `.tsr` token:

```bash
openssl ts -reply -in dossier.pdf.tsr -text
```

## License

MIT License — Copyright (c) 2026 Grupo Sí Global S.A.S. (CAUTELIS).
