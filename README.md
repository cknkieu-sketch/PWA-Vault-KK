# Simple Vault (PWA)

A minimal, installable mobile-first password notebook with local AES‑GCM encryption, optional biometric unlock via passkeys (WebAuthn), and encrypted import/export.

## Features
- ✅ Mobile-first UI; installable PWA (Add to Home Screen)
- ✅ AES‑GCM local encryption using a random master key
- ✅ Recovery password (portable across devices)
- ✅ Optional biometric unlock (Face/Touch ID / device PIN) with passkeys
- ✅ Password generator with length & charset toggles
- ✅ Encrypted backup/restore (JSON)
- ✅ Offline support via Service Worker

## How biometric unlock works (simplified)
- On first unlock with your **recovery password**, the app creates a **passkey** (platform WebAuthn credential). On supported devices/browsers, this uses biometrics or device PIN.
- On subsequent unlocks, use **Unlock with Face/Touch ID**. This authenticates you and then uses a device-local wrapped key to open the vault.
- **Portability note:** for moving to a new device, use **Export** and **Import** and your **recovery password**. Passkeys don't transfer automatically between browsers/devices unless you sync them yourself at the OS level.

> Web apps can’t directly read raw biometric secrets. This design uses WebAuthn for strong user verification and gates access to a device-local wrapping key; the actual vault encryption key is backed up via your recovery password.

## Quick start
1. Host these files (or open `index.html` directly).
2. Open in Chrome (Android) or Safari (iOS).
3. Tap **Install** to add to home screen.
4. Set a **recovery password** and tap **Setup / Unlock**.
5. (Optional) Tap **Unlock with Face/Touch ID** next time.

## Files
- `index.html` — App UI & logic.
- `sw.js` — Service Worker cache for offline.
- `manifest.webmanifest` — PWA metadata.
- `icon-192.png`, `icon-512.png` — App icons.

## Security model (summary)
- Vault contents are encrypted with a random 256‑bit key (AES‑GCM).
- The master key is **wrapped** two ways:
  - With your **recovery password** (PBKDF2‑SHA256, 250k iterations).
  - With a **device‑local** wrapping key (AES‑GCM) stored in IndexedDB. Access to this path is **gated by passkey/WebAuthn** for UX parity with biometrics.
- Export/Import carries only the encrypted vault and wraps — your recovery password is required to decrypt after import.

For higher assurance, consider native password managers or audited open-source projects. This sample aims for practical, cross‑platform reliability as a PWA.
