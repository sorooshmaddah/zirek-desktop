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
        'وەشانی تاقیکاریی macOS (Universal بۆ Apple Silicon و Intel · 13.46 MB) ئامادەیە؛ ڕێنمایی وێنەیی هەنگاو بە هەنگاوی دامەزراندن لە خوارەوە ببینە.';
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

  const lightbox = document.getElementById('guide-lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxCaption = document.getElementById('lightbox-caption');
  const lightboxCounter = document.getElementById('lightbox-counter');
  const lightboxGroupTitle = document.getElementById('lightbox-group-title');
  const lightboxClose = document.getElementById('lightbox-close');
  const lightboxPrev = document.getElementById('lightbox-prev');
  const lightboxNext = document.getElementById('lightbox-next');
  const lightboxTriggers = document.querySelectorAll('[data-lightbox-group]');

  const guideGroups = {
    aistudio: {
      title: 'وەرگرتنی کلیلی Google AI Studio API',
      slides: [
        {
          src: './images/aistudio-step-1.gif',
          alt: 'کردنەوەی Google AI Studio و کلیککردن لە ئایکۆنی Get API key لە گۆشەی چەپی خوارەوە',
          caption:
            'هەنگاوی ١: بڕۆ ناو ماڵپەڕی aistudio.google.com و بە هەژماری گووگڵەکەت بچۆ ژوورەوە. لە گۆشەی چەپی خوارەوە کلیک لە ئایکۆنی کلیلەکە (Get API key) بکە تا پەڕەی API Keys بکرێتەوە.',
        },
        {
          src: './images/aistudio-step-2.gif',
          alt: 'کلیککردن لە Create API key و هەڵبژاردنی Create project بۆ دروستکردنی پرۆژەی نوێ',
          caption:
            'هەنگاوی ٢: لە سەرەوەی لای ڕاست کلیک لە Create API key بکە و لە لیستی پرۆژەکاندا + Create project هەڵبژێرە. ناوێک بۆ پرۆژەکە بنووسە و کلیک لە Create project بکە.',
        },
        {
          src: './images/aistudio-step-3.gif',
          alt: 'دروستکردنی کلیلی API و کلیککردن لە دوگمەی Copy key لە پەنجەرەی API key details',
          caption:
            'هەنگاوی ٣: دوای دروستبوونی پرۆژەکە، ناوێک بۆ کلیلەکە بنووسە و کلیک لە Create key بکە. پاشان لە پەنجەرەی زانیاریی کلیلەکەدا کلیک لە Copy key بکە و ڕاستەوخۆ لەناو زیرەکدا دایبنێ.',
        },
      ],
    },
    macos: {
      title: 'دامەزراندنی زیرەک لەسەر macOS',
      slides: [
        {
          src: './images/macos-step-1.gif',
          alt: 'جووڵەی گواستنەوەی ئایکۆنی Zirek بۆ ناو فۆڵدەری Applications لە macOS',
          caption:
            'هەنگاوی ١: فایلی .dmg بکەرەوە و ئایکۆنی Zirek ڕاکێشە ناو فۆڵدەری Applications. دڵنیابە کۆپی دەبێتە ناو فۆڵدەرەکە پێش ئەوەی ئەپەکە بکەیتەوە.',
        },
        {
          src: './images/macos-step-2.gif',
          alt: 'کردنەوەی Zirek و دەرکەوتنی پەیامی Zirek Not Opened لە macOS و کلیککردن لە Done',
          caption:
            'هەنگاوی ٢: لەناو فۆڵدەری Applications ئەپی Zirek بکەرەوە؛ کاتێک پەیامی "Zirek" Not Opened دەرکەوت، تەنها کلیک لە دوگمەی Done بکە تا پەیامەکە دابخرێت.',
        },
        {
          src: './images/macos-step-3.gif',
          alt: 'چوونە ناو Privacy & Security لە System Settingsـی macOS و کلیککردن لە Open Anyway لە تەنیشت Zirek',
          caption:
            'هەنگاوی ٣: بڕۆ System Settings → Privacy & Security و بڕۆ خوارەوە بۆ بەشی Security. لە تەنیشت ناوی Zirek کلیک لە Open Anyway بکە و پاسۆردی ماکەکەت بنووسە (تەنها بۆ یەکەم جارە).',
        },
      ],
    },
  };

  let activeGroup = 'aistudio';
  let activeSlide = 0;

  const renderSlide = (groupKey, idx) => {
    const group = guideGroups[groupKey] || guideGroups.aistudio;
    activeGroup = groupKey in guideGroups ? groupKey : 'aistudio';
    activeSlide = (idx + group.slides.length) % group.slides.length;
    const slide = group.slides[activeSlide];
    if (lightboxImg) {
      lightboxImg.src = slide.src;
      lightboxImg.alt = slide.alt;
    }
    if (lightboxCaption) lightboxCaption.textContent = slide.caption;
    if (lightboxGroupTitle) lightboxGroupTitle.textContent = group.title;
    if (lightboxCounter) {
      lightboxCounter.textContent = `0${activeSlide + 1} / 0${group.slides.length}`;
    }
  };

  lightboxTriggers.forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const groupKey = trigger.getAttribute('data-lightbox-group') || 'aistudio';
      const idx = Number(trigger.getAttribute('data-lightbox-index')) || 0;
      renderSlide(groupKey, idx);
      if (lightbox && typeof lightbox.showModal === 'function') {
        lightbox.showModal();
      }
    });
  });

  lightboxClose?.addEventListener('click', () => lightbox?.close());
  lightboxPrev?.addEventListener('click', () => renderSlide(activeGroup, activeSlide - 1));
  lightboxNext?.addEventListener('click', () => renderSlide(activeGroup, activeSlide + 1));

  lightbox?.addEventListener('click', (e) => {
    if (e.target === lightbox) lightbox.close();
  });

  lightbox?.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') {
      renderSlide(activeGroup, activeSlide - 1);
    } else if (e.key === 'ArrowLeft') {
      renderSlide(activeGroup, activeSlide + 1);
    }
  });
})();
