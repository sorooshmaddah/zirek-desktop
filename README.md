<div align="center">
  <img src="./docs/icon.png" alt="Zirek" width="84" height="84" />
  <h1>زیرەک · Zirek Desktop</h1>
  <p><strong>نووسینی کوردیی سۆرانی بە دەنگ، چاککردنی ڕێنووس و ستۆدیۆی ئەندازیاری پرۆمپت بۆ ویندۆز، مەک و لینۆکس</strong></p>
  <p>Kurdish Sorani Voice-to-Text, Orthography &amp; AI Prompt Engineer Studio for Windows, macOS &amp; Linux</p>

  <p>
    <a href="https://github.com/sorooshmaddah/zirek-desktop/releases/latest/download/Zirek_0.3.0_x64-setup.exe">
      <strong>⬇️ ویندۆز · Windows (x64 · 5.18 MB)</strong>
    </a>
    &nbsp;·&nbsp;
    <a href="https://github.com/sorooshmaddah/zirek-desktop/releases/download/v0.3.0-mac-beta/Zirek_0.3.0_universal.dmg">
      <strong>🍎 مەک · macOS Beta (Universal · 13.46 MB)</strong>
    </a>
    &nbsp;·&nbsp;
    <a href="https://github.com/sorooshmaddah/zirek-desktop/releases/tag/v0.4.0-linux-beta">
      <strong>🐧 لینۆکس · Linux Beta (DEB / RPM / AppImage)</strong>
    </a>
    &nbsp;·&nbsp;
    <a href="https://sorooshmaddah.github.io/zirek-desktop/">
      🌐 پەڕەی داگرتن · Download Page
    </a>
  </p>
</div>

---

## کوردیی سۆرانی

**زیرەک (Zirek)** بەرنامەیەکی سووک و پارێزراوە بۆ **Windows، macOS و Linux** کە ڕێگەت پێ دەدات لە هەر بەرنامەیەکدا (Word، وێبگەڕ، Telegram، LibreOffice، VS Code و هتد) بە داگرتنی یەک کورتبڕ قسە بکەیت و دەقی کوردی بە ڕێنووسی دروست دابنێیت، یان بیرۆکەی سادە بگۆڕیت بۆ پرۆمپتی پیشەیی.

### تایبەتمەندییە سەرەکییەکان
- **نووسین بە دەنگ (`Ctrl + Shift + ;`):** گۆڕینی دەنگ بۆ دەقی کوردیی سۆرانی بە شێوەی زیندوو، لەگەڵ چاککردنی ڕێنووس و گەڕاندنەوەی دەقی خاو بە یەک کرتە.
- **چاککردنی ڕێنووسی دەقی دیاریکراو (`Ctrl + Shift + '`):** دەستنیشانکردنی هەر دەقێک و چاککردنی پیتە کوردییەکان (`ه / ە`، `ک / ك`، `ڕ / ر`، `ڵ / ل`، `ی / ي`).
- **ستۆدیۆی «ئەندازیاری پرۆمپت» بۆ ١٥ مۆدێلی نوێی کۆتایی ٢٠٢٦ (`کوردی ← ئینگلیزی`):** وێنە، ڤیدیۆ، کۆد، مۆسیقا و توێژینەوەی قووڵ، لەگەڵ دوگمەی تایبەتمەندیی خێرا و نوێکردنەوەی ئینگلیزی لە دەقە کوردییە دەستکاریکراوەکەوە.
- **هەڵبژاردنی مایکرۆفۆن و هێدفۆن** + **دەستپێکردنی خۆکار لەگەڵ کۆمپیوتەر**.
- **تایبەتمەندی و ئاسایشی ناوخۆیی:** کلیلی `Google AI Studio` لە خەزێنەی سیستەم (`Credential Manager` / `macOS Keychain` / `Secret Service`) و مێژوو بە `SQLCipher` دەپارێزرێت.

### دامەزراندن بۆ Linux (`v0.4.0-linux-beta` · `x86_64`)
لەسەر **X11** و **Wayland** کار دەکات، بە تاقیکردنەوەی `Docker` لەسەر **Ubuntu 24.04**، **Debian 12** و **Fedora 41** سەلمێنراوە:

```bash
# Ubuntu / Linux Mint / Debian (.deb · 9.43 MB)
sudo apt install ./Zirek_0.4.0_amd64.deb

# Fedora / RHEL (.rpm · 9.43 MB)
sudo dnf install ./Zirek-0.4.0-1.x86_64.rpm

# هەموو دیسترۆیەک (AppImage · 83.69 MB)
chmod +x Zirek_0.4.0_amd64.AppImage && ./Zirek_0.4.0_amd64.AppImage
```

> **تێبینیی Wayland (GNOME / KDE):** ئەگەر کورتبڕی گشتی خۆکارانە کاری نەکرد، لە ڕێکخستنی کیبۆردی سیستەم فەرمانی `zirak-desktop --toggle-dictation` یان `zirak-desktop --fix-selection` وەک کورتبڕی تایبەت زیاد بکە. بۆ پاشەکەوتکردنی کلیل پێویستە `gnome-keyring` یان `KWallet` چالاک بێت.

### دامەزراندن بۆ Windows (`v0.3.0`) و macOS (`v0.3.0-mac-beta`)
- **Windows 10 / 11 (64-bit):** [`Zirek_0.3.0_x64-setup.exe`](https://github.com/sorooshmaddah/zirek-desktop/releases/latest/download/Zirek_0.3.0_x64-setup.exe) (`5.18 MB`). لە کاتی دەرکەوتنی `SmartScreen`: **More info → Run anyway**.
- **macOS 12+ (Apple Silicon & Intel):** [`Zirek_0.3.0_universal.dmg`](https://github.com/sorooshmaddah/zirek-desktop/releases/download/v0.3.0-mac-beta/Zirek_0.3.0_universal.dmg) (`13.46 MB`). پێش یەکەم کردنەوە: `xattr -cr /Applications/Zirek.app`.

### پشکنینی دروستیی فایل (`SHA-256`)

```text
447A203C6F6DCDF505FC74C80BE99F20283CBE356F8858D60E624D0FE926AD56  Zirek_0.3.0_x64-setup.exe
49C5C754026ECDFECE0DF216729CE568D7FE2DEFB5E5164B36BE476D08851FA4  Zirek_0.3.0_universal.dmg
50A3ED0C02061CD0AB74875DE6687BF778A8EC9AEA8381305F589E60BD19CA36  Zirek_0.4.0_amd64.deb
0ED93AC218A99E073E5D3AB611406FBA4B6B93FAEDC2E6B243C1C40142F2EC5C  Zirek-0.4.0-1.x86_64.rpm
3CC05A6A85BB0FD08053268C116C46A99754CDF3441124628A59E7EAF349E30C  Zirek_0.4.0_amd64.AppImage
```

---

## English Overview

**Zirek** is a lightweight, privacy-first desktop application for Kurdish Sorani voice dictation, orthography correction, and model-specific AI Prompt Engineering across **Windows, macOS, and Linux**.

- **Windows (`v0.3.0`):** `5.18 MB` x64 installer (zero external dependencies).
- **macOS Beta (`v0.3.0-mac-beta`):** `13.46 MB` Universal `.dmg` (Apple Silicon + Intel, macOS 12.0+).
- **Linux Beta (`v0.4.0-linux-beta`):** `x86_64` `.deb` (`9.43 MB`), `.rpm` (`9.43 MB`), and `.AppImage` (`83.69 MB`) supporting X11 (`XTest` + `EWMH` + `AT-SPI2`) and Wayland (`RemoteDesktop Portal` + `AT-SPI2` + clipboard fallback + CLI toggle flags), Secret Service keyring, XDG autostart, and PipeWire/PulseAudio/ALSA capture filtering.
- **Feedback & Bug Reports:** Please open an issue in the [Issues](https://github.com/sorooshmaddah/zirek-desktop/issues) tab.

---

<div align="center">
  <sub>© 2026 Soroosh Maddah · Zirek (<a href="https://zirek.live">zirek.live</a>) · All Rights Reserved. Source code is proprietary; compiled releases are free to download and use.</sub>
</div>
