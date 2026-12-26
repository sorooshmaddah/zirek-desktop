<div align="center">
  <img src="./docs/icon.png" alt="Zirek" width="84" height="84" />
  <h1>زیرەک · Zirek Desktop</h1>
  <p><strong>نووسینی کوردیی سۆرانی بە دەنگ و چاککردنی ڕێنووس لە هەموو بەرنامەکانی ویندۆزدا</strong></p>
  <p>Kurdish Sorani Voice-to-Text, Orthography &amp; AI Text Assistant for Windows</p>

  <p>
    <a href="https://github.com/sorooshmaddah/zirek-desktop/releases/latest/download/Zirek_0.1.1_x64-setup.exe">
      <strong>⬇️ داگرتن بۆ ویندۆز · Windows (x64 · 5.16 MB)</strong>
    </a>
    &nbsp;·&nbsp;
    <a href="https://github.com/sorooshmaddah/zirek-desktop/releases/download/v0.1.1-mac-beta/Zirek_0.1.1_universal.dmg">
      <strong>🍎 داگرتن بۆ ماک · macOS Beta (Universal · 13.43 MB)</strong>
    </a>
    &nbsp;·&nbsp;
    <a href="https://sorooshmaddah.github.io/zirek-desktop/">
      🌐 پەڕەی داگرتن · Download Page
    </a>
  </p>
</div>

---

## کوردیی سۆرانی

**زیرەک (Zirek)** بەرنامەیەکی سووک و پارێزراوە بۆ ویندۆز کە ڕێگەت پێ دەدات لە هەر بەرنامەیەکدا (Word، وێبگەڕ، Telegram، Notion و هتد) بە داگرتنی یەک کورتبڕ قسە بکەیت و دەقی کوردی بە ڕێنووسی دروست دابنێیت.

### تایبەتمەندییە سەرەکییەکان
- **نووسین بە دەنگ (`Ctrl + Shift + ;`):** گۆڕینی دەنگ بۆ دەقی کوردیی سۆرانی بە شێوەی زیندوو، لەگەڵ چاککردنی ڕێنووس و گەڕاندنەوەی دەقی خاو بە یەک کرتە.
- **چاککردنی ڕێنووسی دەقی دیاریکراو (`Ctrl + Shift + '`):** دەستنیشانکردنی هەر دەقێک و چاککردنی پیتە کوردییەکان (`ه / ە`، `ک / ك`، `ڕ / ر`، `ڵ / ل`، `ی / ي`).
- **٦ ئامرازی گۆڕینی دەق:** هەڵەچنی، کوردیی پەتی، گۆڕینی شێواز (فەرمی، پیشەیی، دۆستانە، کورت)، وەرگێڕان، ڕێکخستنی داواکاری (Prompt)، و فەرمانی تایبەت.
- **هەڵبژاردنی مایکرۆفۆن و هێدفۆن:** ناسینەوە و هەڵبژاردنی مایکرۆفۆنی جیا و هێدفۆنی بلوتووس لەناو ڕێکخستنەکاندا.
- **دەستپێکردنی خۆکار لەگەڵ کۆمپیوتەر:** بە پێشوەخت چالاکە تا لەگەڵ هەڵکردنی ویندۆز یان macOS ڕاستەوخۆ بێتە سەر، و لە ڕێکخستنەکاندا دەتوانیت بیکوژێنیتەوە.
- **تایبەتمەندی و ئاسایشی ناوخۆیی:**
  - کلیلی خۆڕایی `Google AI Studio` ڕاستەوخۆ لە **Windows Credential Manager** دەپارێزرێت.
  - مێژووی نووسینەکان بە **SQLCipher** لەسەر کۆمپیوتەرەکەت کۆد دەکرێن.
  - هیچ سێرڤەرێکی ناوەندیی زیرەک دەنگ یان دەقەکانت کۆ ناکاتەوە.

### ڕێنمایی دامەزراندن (Windows 10 / 11 · 64-bit)
1. فایلی [`Zirek_0.1.1_x64-setup.exe`](https://github.com/sorooshmaddah/zirek-desktop/releases/latest/download/Zirek_0.1.1_x64-setup.exe) دابگرە و بیکەرەوە (پێویستی بە مۆڵەتی Admin نییە).
2. ئەگەر ویندۆز پەیامی **SmartScreen** (*Windows protected your PC*) پیشان بدات، کرتە لە **More info** و پاشان **Run anyway** بکە.
3. لە پەنجەرەی دەستپێکدا کلیلی خۆڕایی `Google AI Studio` دابنێ و دەست بکە بە نووسین.

### ڕێنمایی دامەزراندن بۆ macOS (وەشانی تاقیکاری · Apple Silicon + Intel)
1. فایلی [`Zirek_0.1.1_universal.dmg`](https://github.com/sorooshmaddah/zirek-desktop/releases/download/v0.1.1-mac-beta/Zirek_0.1.1_universal.dmg) دابگرە و **Zirek** ڕابکێشە ناو فۆڵدەری **Applications**.
2. پێش یەکەم کردنەوە ئەم دێڕە لە **Terminal** جێبەجێ بکە (تەنیا یەک جار بۆ وەشانی بێتا):
   ```bash
   xattr -cr /Applications/Zirek.app
   ```
3. لە **System Settings ← Privacy & Security** مۆڵەتی **Microphone** و **Accessibility** بۆ زیرەک چالاک بکە. کورتبڕی بنەڕەتی لەسەر ماک: `Ctrl + Option + Z` و `Ctrl + Option + K`.

### پشکنینی دروستیی فایل (`SHA-256`)
پێش کردنەوەی فایلەکە دەتوانیت هاشەکەی بپشکنیت:

```powershell
# Windows (PowerShell)
Get-FileHash .\Zirek_0.1.1_x64-setup.exe -Algorithm SHA256
```

```bash
# macOS (Terminal)
shasum -a 256 Zirek_0.1.1_universal.dmg
```

```text
10807C28B3666EE017E89B2F307566640D4C41B771EF934E96C11EFA3F50E11D  Zirek_0.1.1_x64-setup.exe
5cc2207c9013262dd2ebec241d0c7dc3db362075788baeac345ca8f8859f246c  Zirek_0.1.1_universal.dmg
```

---

## English Overview

**Zirek** is a lightweight, privacy-first Windows desktop application for Kurdish Sorani voice dictation, orthography correction, and AI text transformation across any desktop app.

- **System Requirements:** Windows 10 (1809+) or Windows 11 (64-bit), microphone or Bluetooth headset, and a personal Google AI Studio API key (18+).
- **Zero External Dependencies:** Ships as a self-contained `5.16 MB` user-level installer (`WebView2` bootstraps automatically if missing).
- **Local Security:** API keys are stored in Windows Credential Manager; history is encrypted locally with SQLCipher; password fields and terminal newlines are protected automatically.
- **macOS Support (Beta):** Universal `.dmg` (`Apple Silicon M1–M4 + Intel`, macOS 12.0+) available on the [macOS Beta Release](https://github.com/sorooshmaddah/zirek-desktop/releases/tag/v0.1.1-mac-beta).
- **Feedback & Bug Reports:** Please open an issue in the [Issues](https://github.com/sorooshmaddah/zirek-desktop/issues) tab.

---

<div align="center">
  <sub>© 2026 Soroosh Maddah · Zirek (<a href="https://zirek.live">zirek.live</a>) · All Rights Reserved. Source code is proprietary; compiled releases are free to download and use.</sub>
</div>
