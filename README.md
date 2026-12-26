<div align="center">
  <img src="./docs/icon.png" alt="Zirek" width="84" height="84" />
  <h1>زیرەک · Zirek Desktop</h1>
  <p><strong>نووسینی کوردیی سۆرانی بە دەنگ و چاککردنی ڕێنووس لە هەموو بەرنامەکانی ویندۆزدا</strong></p>
  <p>Kurdish Sorani Voice-to-Text, Orthography &amp; AI Text Assistant for Windows</p>

  <p>
    <a href="https://github.com/sorooshmaddah/zirek-desktop/releases/latest/download/Zirek_0.2.0_x64-setup.exe">
      <strong>⬇️ داگرتن بۆ ویندۆز · Windows (x64 · 5.17 MB)</strong>
    </a>
    &nbsp;·&nbsp;
    <a href="https://github.com/sorooshmaddah/zirek-desktop/releases/download/v0.2.0-mac-beta/Zirek_0.2.0_universal.dmg">
      <strong>🍎 داگرتن بۆ ماک · macOS Beta (Universal · 13.44 MB)</strong>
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
- **ئەندازیاری پرۆمپت بۆ ١٥ مۆدێلی فەرمی (`کوردی ← ئینگلیزی`):** وێنە (`GPT Image`، `Nano Banana`، `FLUX 2`، `Midjourney v7`، `Seedream / Grok`)، ڤیدیۆ (`Seedance 2.5`، `Kling 3.0`، `Muse Video 2`، `Veo 3.1`، `Sora 2 / Hailuo`)، کۆد (`Claude Code XML`، `GPT-5 / Cursor`)، مۆسیقا (`Suno / ElevenLabs`) و گشتی/توێژینەوە — سەرەتا بە کوردی دەیخوێنیتەوە و بە یەک کرتە دەگۆڕیت بۆ ئینگلیزی.
- **هەڵبژاردنی مایکرۆفۆن و هێدفۆن:** ناسینەوە و هەڵبژاردنی مایکرۆفۆنی جیا و هێدفۆنی بلوتووس لەناو ڕێکخستنەکاندا.
- **دەستپێکردنی خۆکار لەگەڵ کۆمپیوتەر:** بە پێشوەخت چالاکە تا لەگەڵ هەڵکردنی ویندۆز یان macOS ڕاستەوخۆ بێتە سەر، و لە ڕێکخستنەکاندا دەتوانیت بیکوژێنیتەوە.
- **تایبەتمەندی و ئاسایشی ناوخۆیی:**
  - کلیلی خۆڕایی `Google AI Studio` ڕاستەوخۆ لە **Windows Credential Manager** دەپارێزرێت.
  - مێژووی نووسینەکان بە **SQLCipher** لەسەر کۆمپیوتەرەکەت کۆد دەکرێن.
  - هیچ سێرڤەرێکی ناوەندیی زیرەک دەنگ یان دەقەکانت کۆ ناکاتەوە.

### ڕێنمایی دامەزراندن (Windows 10 / 11 · 64-bit)
1. فایلی [`Zirek_0.2.0_x64-setup.exe`](https://github.com/sorooshmaddah/zirek-desktop/releases/latest/download/Zirek_0.2.0_x64-setup.exe) دابگرە و بیکەرەوە (پێویستی بە مۆڵەتی Admin نییە).
2. ئەگەر ویندۆز پەیامی **SmartScreen** (*Windows protected your PC*) پیشان بدات، کرتە لە **More info** و پاشان **Run anyway** بکە.
3. لە پەنجەرەی دەستپێکدا کلیلی خۆڕایی `Google AI Studio` دابنێ و دەست بکە بە نووسین.

### ڕێنمایی دامەزراندن بۆ macOS (وەشانی تاقیکاری · Apple Silicon + Intel)
1. فایلی [`Zirek_0.2.0_universal.dmg`](https://github.com/sorooshmaddah/zirek-desktop/releases/download/v0.2.0-mac-beta/Zirek_0.2.0_universal.dmg) دابگرە و **Zirek** ڕابکێشە ناو فۆڵدەری **Applications**.
2. پێش یەکەم کردنەوە ئەم دێڕە لە **Terminal** جێبەجێ بکە (تەنیا یەک جار بۆ وەشانی بێتا):
   ```bash
   xattr -cr /Applications/Zirek.app
   ```
3. لە **System Settings ← Privacy & Security** مۆڵەتی **Microphone** و **Accessibility** بۆ زیرەک چالاک بکە. کورتبڕی بنەڕەتی لەسەر ماک: `Ctrl + Option + Z` و `Ctrl + Option + K`.

### پشکنینی دروستیی فایل (`SHA-256`)
پێش کردنەوەی فایلەکە دەتوانیت هاشەکەی بپشکنیت:

```powershell
# Windows (PowerShell)
Get-FileHash .\Zirek_0.2.0_x64-setup.exe -Algorithm SHA256
```

```bash
# macOS (Terminal)
shasum -a 256 Zirek_0.2.0_universal.dmg
```

```text
D40239586BA1FA4BD57110E3405C762C2D62BF85AD93D6DEEE979077626F86C7  Zirek_0.2.0_x64-setup.exe
60808c5b37526745764f46b6de58f41a2eb1cfa8f6c1b58fa1919ab38a1a0e66  Zirek_0.2.0_universal.dmg
```

---

## English Overview

**Zirek** is a lightweight, privacy-first Windows desktop application for Kurdish Sorani voice dictation, orthography correction, and AI text transformation across any desktop app.

- **System Requirements:** Windows 10 (1809+) or Windows 11 (64-bit), microphone or Bluetooth headset, and a personal Google AI Studio API key (18+).
- **Zero External Dependencies:** Ships as a self-contained `5.17 MB` user-level installer (`WebView2` bootstraps automatically if missing).
- **Local Security:** API keys are stored in Windows Credential Manager; history is encrypted locally with SQLCipher; password fields and terminal newlines are protected automatically.
- **macOS Support (Beta):** Universal `.dmg` (`Apple Silicon M1–M4 + Intel`, macOS 12.0+) available on the [macOS Beta Release](https://github.com/sorooshmaddah/zirek-desktop/releases/tag/v0.2.0-mac-beta).
- **Feedback & Bug Reports:** Please open an issue in the [Issues](https://github.com/sorooshmaddah/zirek-desktop/issues) tab.

---

<div align="center">
  <sub>© 2026 Soroosh Maddah · Zirek (<a href="https://zirek.live">zirek.live</a>) · All Rights Reserved. Source code is proprietary; compiled releases are free to download and use.</sub>
</div>
