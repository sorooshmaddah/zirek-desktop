(() => {
  const root = document.documentElement;
  const themeBtn = document.getElementById('theme-toggle');
  const popupPreview = document.getElementById('popup-preview');
  const styleButtons = document.querySelectorAll('[data-preview-style]');
  const modeButtons = document.querySelectorAll('[data-preview-mode]');
  const textCorrected = document.getElementById('preview-text-corrected');
  const textRaw = document.getElementById('preview-text-raw');
  const diffCount = document.getElementById('preview-diff-count');
  const rulesLine = document.getElementById('preview-rules');
  const platformNote = document.getElementById('platform-note');
  const copyHashBtn = document.getElementById('copy-hash-cmd');
  const hashCmd = document.getElementById('hash-cmd');

  const setTheme = (next) => {
    root.setAttribute('data-theme', next);
    if (themeBtn) {
      themeBtn.textContent = next === 'dark' ? 'ڕوون' : 'تاریک';
      themeBtn.setAttribute(
        'aria-label',
        next === 'dark' ? 'گۆڕین بۆ ڕووکاری ڕوون' : 'گۆڕین بۆ ڕووکاری تاریک',
      );
    }
  };

  if (window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches) {
    setTheme('light');
  } else {
    setTheme('dark');
  }

  themeBtn?.addEventListener('click', () => {
    const cur = root.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
    setTheme(cur === 'dark' ? 'light' : 'dark');
  });

  styleButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const style = btn.getAttribute('data-preview-style') === 'paper' ? 'paper' : 'slate';
      popupPreview?.setAttribute('data-popup-style', style);
      styleButtons.forEach((b) => {
        b.setAttribute('aria-checked', String(b === btn));
      });
    });
  });

  modeButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const isRaw = btn.getAttribute('data-preview-mode') === 'raw';
      modeButtons.forEach((b) => {
        b.setAttribute('aria-selected', String(b === btn));
      });
      if (textCorrected) textCorrected.hidden = isRaw;
      if (textRaw) textRaw.hidden = !isRaw;
      if (diffCount) diffCount.hidden = isRaw;
      if (rulesLine) rulesLine.hidden = isRaw;
    });
  });

  const ua = navigator.userAgent || '';
  if (platformNote && /Mac/i.test(ua) && !/iPhone|iPad/i.test(ua)) {
    platformNote.textContent =
      'وەشانی تاقیکاریی macOS (Universal بۆ Apple Silicon و Intel · 13.44 MB) ئامادەیە؛ دوای دانان لە Applications لە Terminal فەرمانی xattr -cr /Applications/Zirek.app جێبەجێ بکە.';
  } else if (platformNote && !/Windows/i.test(ua)) {
    platformNote.textContent =
      'بۆ Windows 10 / 11 (64-bit) و macOS 12+ (تاقیکاریی Apple Silicon و Intel) بەردەستە.';
  }

  copyHashBtn?.addEventListener('click', async () => {
    const text = hashCmd?.textContent?.trim();
    if (!text || !navigator.clipboard?.writeText) return;
    try {
      await navigator.clipboard.writeText(text);
      const prev = copyHashBtn.textContent;
      copyHashBtn.textContent = 'کۆپی کرا';
      window.setTimeout(() => {
        copyHashBtn.textContent = prev || 'کۆپیکردنی فەرمان';
      }, 1800);
    } catch {
      // Clipboard unavailable in restricted contexts
    }
  });
})();
