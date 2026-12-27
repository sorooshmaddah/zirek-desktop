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
  const primaryBtn = document.getElementById('primary-download');
  const macBtn = document.getElementById('mac-download');
  const linuxBtn = document.getElementById('linux-download');
  const linuxTabs = document.querySelectorAll('[data-linux-tab]');
  const linuxPanels = document.querySelectorAll('[data-linux-panel]');
  const copyButtons = document.querySelectorAll('[data-copy-target]');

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

  linuxTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const target = tab.getAttribute('data-linux-tab');
      linuxTabs.forEach((t) => t.setAttribute('aria-selected', String(t === tab)));
      linuxPanels.forEach((panel) => {
        panel.hidden = panel.getAttribute('data-linux-panel') !== target;
      });
    });
  });

  const ua = navigator.userAgent || '';
  const isAndroid = /Android/i.test(ua);
  const isMac = /Mac/i.test(ua) && !/iPhone|iPad/i.test(ua);
  const isLinux = /Linux/i.test(ua) && !isAndroid;

  if (isLinux) {
    primaryBtn?.classList.replace('btn-primary', 'btn-secondary');
    linuxBtn?.classList.replace('btn-secondary', 'btn-primary');
    if (platformNote) {
      platformNote.textContent =
        'وەشانی تاقیکاریی لینۆکس (v0.4.0-linux-beta · x86_64) بە .deb، .rpm و AppImage ئامادەیە. لە خوارەوە فەرمانی دامەزراندنی دیسترۆکەت ببینە.';
    }
  } else if (isMac) {
    primaryBtn?.classList.replace('btn-primary', 'btn-secondary');
    macBtn?.classList.replace('btn-secondary', 'btn-primary');
    if (platformNote) {
      platformNote.textContent =
        'وەشانی تاقیکاریی macOS (Universal بۆ Apple Silicon و Intel · 13.46 MB) ئامادەیە؛ دوای دانان لە Applications لە Terminal فەرمانی xattr -cr /Applications/Zirek.app جێبەجێ بکە.';
    }
  } else if (platformNote && !/Windows/i.test(ua)) {
    platformNote.textContent =
      'بۆ Windows 10 / 11 (64-bit)، macOS 12+ (Apple Silicon و Intel) و Linux (x86_64 · .deb / .rpm / AppImage) بەردەستە.';
  }

  copyButtons.forEach((btn) => {
    btn.addEventListener('click', async () => {
      const targetId = btn.getAttribute('data-copy-target');
      const el = targetId ? document.getElementById(targetId) : null;
      const text = el?.textContent?.trim();
      if (!text || !navigator.clipboard?.writeText) return;
      try {
        await navigator.clipboard.writeText(text);
        const prev = btn.textContent;
        btn.textContent = 'کۆپی کرا';
        window.setTimeout(() => {
          btn.textContent = prev || 'کۆپی';
        }, 1800);
      } catch {
        // Clipboard unavailable in restricted contexts
      }
    });
  });
})();
