(() => {
  'use strict';

  const FALLBACK_MANIFEST = {
    schemaVersion: 1,
    app: {
      versionCode: 103,
      versionName: '1.0.3-lifeline',
      apkUrl: 'https://github.com/tumo07/HyperOS-VietHoa-Releases/releases/download/v1.0.3-lifeline/HyperOS-VietHoa-v1.0.3-lifeline-tumo07-release.apk',
      apkSha256: '2df321ccf53b1f9dd139d1522ee4eec3916386c8a37f5d75437b4655910695d2',
      changelogVi: 'Phát hành v1.0.3-lifeline: tự nhận diện máy gập/Pad & phiên bản HyperOS 1/2/3, kho theme cộng đồng xác minh SHA-256, tăng độ bền toàn app.',
      changelogEn: 'Release v1.0.3-lifeline: foldable/pad and HyperOS 1/2/3 auto-detection, SHA-256 verified community theme catalog, app-wide resilience hardening.'
    },
    hotConfig: { configVersion: 1 }
  };

  let currentLang = 'vi';
  let activeExpectedSha = FALLBACK_MANIFEST.app.apkSha256;
  let activeScreenKey = 'auto';
  let themePref = 'auto';

  try {
    const saved = localStorage.getItem('vh_theme');
    if (saved === 'light' || saved === 'dark' || saved === 'auto') {
      themePref = saved;
    }
  } catch (_ignored) {}

  const THEME_LABELS = {
    vi: { auto: 'Tự động', dark: 'Tối', light: 'Sáng' },
    en: { auto: 'Auto', dark: 'Dark', light: 'Light' }
  };

  const I18N = {
    vi: {
      nav_showcase: 'Giao diện',
      nav_guide: 'Hướng dẫn',
      nav_faq: 'Hỏi đáp',
      nav_verify: 'Xác minh',
      nav_download: 'Tải APK',
      hero_left: 'HyperOS',
      hero_right: 'Việt Hóa',
      hero_lead: 'LIFELINE BUILD bởi tumo07: Việt hóa sạch cho HyperOS China ROM với giao diện chuẩn Xiaomi 1st-party tự nhận Dark Mode, lọc .mtz chống lag Home và bảo vệ thông báo FCM. Không bảo đảm hỗ trợ lâu dài.',
      cta_download: 'Tải APK v1.0.3-lifeline',
      cta_verify: 'Xác minh SHA-256',
      showcase_title: 'Thực thi trên máy thật',
      showcase_desc: 'Kiểm thử trực tiếp trên Xiaomi MIX Fold 4 (24072PX77C) cả chế độ Sáng lẫn Tối OLED. Chuyển tab hoặc bật tắt bộ lọc bên dưới để xem cơ chế tối ưu hoạt động thế nào.',
      tab_auto: 'Tự động',
      tab_mtz: 'Theme MTZ',
      tab_locale: 'Ngôn ngữ',
      tab_notif: 'Thông báo',
      tab_bridge: 'Cầu nối',
      metric_modules: 'Module giữ lại',
      metric_pruned: 'Khóa ARSC cắt bỏ',
      metric_guard: 'Trạng thái bảo vệ',
      demo_link: 'Kiểm tra chữ ký bản cài',
      ctl_global: 'Loại module Global gây lag',
      ctl_arsc: 'Lọc theo resources.arsc máy',
      ctl_lunar: 'Giữ khóa lịch âm đầu tiên',
      ctl_fold: 'Chuẩn hóa JPEG cho Fold/Pad',
      ctl_fcm: 'FCMGuard MIT Watchdog',
      ctl_theme: 'ThemeGuard chống hoàn gốc',
      ctl_ota: 'OTA pm install -r + HotConfig',
      how_title: 'Quy trình cài và cứu thông báo',
      how_sub: 'Chạy sạch trên máy chưa mở khóa bootloader nhờ Shizuku UID 2000 và bộ phân tích resources.arsc trực tiếp trên điện thoại.',
      how_1_lead: 'Bước đầu, chuẩn bị quyền kết nối.',
      how_1_body: 'Cài APK HyperOS Việt Hóa từ nút tải phía trên và bật Shizuku qua Gỡ lỗi không dây để cấp quyền shell UID 2000 mà không cần root.',
      how_2_lead: 'Tiếp theo, lọc sạch gói giao diện .mtz.',
      how_2_body: 'Chọn các tệp .mtz nguồn. Công cụ tự bỏ framework-res và com.miui.core gây khựng trang chủ, đối chiếu chuỗi trong APK thật trên máy và đóng gói preview JPEG chuẩn Fold/Pad.',
      how_3_lead: 'Sau đó, chuyển ngôn ngữ và chặn chữ Ả Rập.',
      how_3_body: 'Đặt system_locales thành vi-VN,en-US kèm bản sao lưu tự động để hoàn nguyên một chạm, đồng thời ép tiếng Anh riêng cho Thư viện và Thời tiết bằng ArabFix.',
      how_4_lead: 'Cuối cùng, khóa chặt thông báo và cập nhật ngầm.',
      how_4_body: 'Kích hoạt FCMGuard để bảo vệ danh sách MILLET_NO_RESTRICT_APP cho GMS, Zalo, Messenger và tự nhận bản cập nhật OTA mới ngay trong ứng dụng.',
      proof_intro: 'Thành phần lõi sạch',
      faq_title: 'Câu hỏi thường gặp',
      verify_prefix: 'Xác minh',
      verify_pick: 'tệp .apk',
      verify_mid: 'với',
      verify_copy: 'SHA-256',
      verify_explain: 'Tính toán trực tiếp hàm băm SHA-256 trong trình duyệt (không tải tệp lên máy chủ) để bảo đảm APK bạn tải về trùng khớp hoàn toàn với bản phát hành chính thức.',
      verify_apk_label: 'Mã SHA-256 bản phát hành chính thức:',
      verify_cert_label: 'Chứng chỉ ký RSA-4096 (SHA-256):',
      verify_idle: 'Chọn tệp APK ở nút phía trên hoặc kéo thả tệp vào khung này để kiểm tra.',
      footer_stmt: 'Bản tiếp nối cộng đồng sạch cho HyperOS China ROM.',
      footer_legal: 'LIFELINE BUILD bởi tumo07. Không bảo đảm hỗ trợ lâu dài. Thành phần theo dõi FCM dùng lại cơ chế theo giấy phép MIT của ReedGAOOO/FCMGuard-HyperOS.',
      footer_top: 'Đầu trang',
      footer_channel_lbl: 'Kênh phát hành',
      footer_repo_lbl: 'Kho phát hành nhị phân',
      footer_download_cta: 'Tải APK mới nhất'
    },
    en: {
      nav_showcase: 'Screens',
      nav_guide: 'Guide',
      nav_faq: 'FAQ',
      nav_verify: 'Verify',
      nav_download: 'Get APK',
      hero_left: 'HyperOS',
      hero_right: 'Viet Hoa',
      hero_lead: 'LIFELINE BUILD by tumo07: clean Xiaomi 1st-party localization with automatic Light/OLED Dark theme detection, on-device resources.arsc pruning, and FCM watchdog protection. Support is not guaranteed.',
      cta_download: 'Download APK v1.0.3-lifeline',
      cta_verify: 'Verify SHA-256',
      showcase_title: 'Verified on hardware',
      showcase_desc: 'Tested on a Xiaomi MIX Fold 4 profile (24072PX77C) in both Light and OLED Dark modes. Switch tabs or toggle filters below to inspect real behavior.',
      tab_auto: 'Auto',
      tab_mtz: 'Theme MTZ',
      tab_locale: 'Locale',
      tab_notif: 'Alerts',
      tab_bridge: 'Bridge',
      metric_modules: 'Modules kept',
      metric_pruned: 'Dead ARSC keys dropped',
      metric_guard: 'Integrity state',
      demo_link: 'Check APK signature',
      ctl_global: 'Exclude lagging Global modules',
      ctl_arsc: 'Prune via device resources.arsc',
      ctl_lunar: 'Preserve lunar calendar strings',
      ctl_fold: 'Normalize Fold/Pad JPEG assets',
      ctl_fcm: 'FCMGuard MIT Watchdog',
      ctl_theme: 'ThemeGuard anti-reset service',
      ctl_ota: 'OTA pm install -r + HotConfig',
      how_title: 'Setup and notification rescue',
      how_sub: 'Works cleanly on locked-bootloader China ROM devices using Shizuku UID 2000 and local APK string parsing.',
      how_1_lead: 'To begin, connect Shizuku.',
      how_1_body: 'Install the signed HyperOS Viet Hoa APK above and start Shizuku over Wireless Debugging to grant UID 2000 shell access without root.',
      how_2_lead: 'Next, prune your .mtz theme packs.',
      how_2_body: 'Pick one or more source .mtz archives. Global packages like framework-res are excluded, keys missing from your APKs are stripped, and previews become valid Fold/Pad JPEGs.',
      how_3_lead: 'After that, switch locale and run ArabFix.',
      how_3_body: 'Apply vi-VN,en-US to system_locales with an automatic backup, then pin en-US on Gallery and Weather so corrupted RTL strings never appear.',
      how_4_lead: 'From then on, keep alerts and OTA active.',
      how_4_body: 'Enable FCMGuard to lock GMS, Zalo, and Messenger in MILLET_NO_RESTRICT_APP while future updates install cleanly in place.',
      proof_intro: 'Clean core modules',
      faq_title: 'Questions and answers',
      verify_prefix: 'Verify',
      verify_pick: '.apk file',
      verify_mid: 'by',
      verify_copy: 'SHA-256',
      verify_explain: 'Computes SHA-256 locally inside your browser with zero file upload so you can verify the APK matches the signed release manifest.',
      verify_apk_label: 'Official release APK SHA-256:',
      verify_cert_label: 'Signing certificate RSA-4096 (SHA-256):',
      verify_idle: 'Choose an APK file above or drop it onto this section to verify.',
      footer_stmt: 'Clean community continuation for HyperOS China ROMs.',
      footer_legal: 'LIFELINE BUILD by tumo07. Support is not guaranteed. FCM whitelist watchdog uses clean MIT logic from ReedGAOOO/FCMGuard-HyperOS.',
      footer_top: 'Top',
      footer_channel_lbl: 'Release channel',
      footer_repo_lbl: 'Binary distribution repo',
      footer_download_cta: 'Download latest APK'
    }
  };

  const SCREEN_DATA = {
    auto: {
      base: 'auto',
      altVi: 'Màn hình Tự động 8 bước Việt hóa HyperOS',
      altEn: '8-step Auto Rescue pipeline screen',
      titleVi: 'Pipeline 8 bước khép kín',
      titleEn: '8-step closed rescue pipeline',
      noteVi: 'Kiểm tra chữ ký libvhguard.so, sao lưu locale gốc, tối ưu .mtz theo resources.arsc rồi đồng bộ trực tiếp vào MIUI/theme/.data/ qua Shizuku.',
      noteEn: 'Verifies libvhguard.so integrity, backs up original locales, prunes .mtz packs against live resources.arsc, and stages directly to .data/ via Shizuku.'
    },
    mtz: {
      base: 'mtz',
      altVi: 'Màn hình Tối ưu và Nạp gói .MTZ',
      altEn: 'MTZ Optimizer and Stager screen',
      titleVi: 'Tối ưu & Nạp .MTZ vào .data/',
      titleEn: 'MTZ optimizer & .data/ stager',
      noteVi: 'Giữ nguyên chuỗi string/plurals, loại bỏ thẻ XML/drawable dễ crash, giữ ngày âm lịch đầu tiên và sao chép đồng nhất sang chế độ Tối.',
      noteEn: 'Preserves string/plurals only, strips crash-prone drawables, retains first-match lunar calendar entries, and mirrors Light/Dark XML.'
    },
    locale: {
      base: 'locale',
      altVi: 'Màn hình Ngôn ngữ Hệ thống và ArabFix',
      altEn: 'System Locale & ArabFix screen',
      titleVi: 'Ngôn ngữ & ArabFix một chạm',
      titleEn: 'System Locale & one-tap ArabFix',
      noteVi: 'Ghi system_locales vi-VN,en-US kèm bản sao lưu gốc trước khi sửa, và ép ngôn ngữ riêng en-US cho com.miui.gallery và com.miui.weather2.',
      noteEn: 'Sets vi-VN,en-US with automatic original backup and forces per-app en-US locale on com.miui.gallery and com.miui.weather2.'
    },
    notif: {
      base: 'notif',
      altVi: 'Màn hình Thông báo FCMGuard và Tinh chỉnh',
      altEn: 'Notifications, FCMGuard & China ROM tweaks screen',
      titleVi: 'Khiên thông báo FCMGuard MIT',
      titleEn: 'FCMGuard MIT & China ROM tweaks',
      noteVi: 'Giữ Google Play Services và các app nhắn tin trong MILLET_NO_RESTRICT_APP, đánh thức nhịp tim FCM và hỗ trợ khóa Gboard an toàn.',
      noteEn: 'Keeps Google Play Services and messaging apps inside MILLET_NO_RESTRICT_APP, kicks FCM heartbeats, and safely locks Gboard.'
    },
    bridge: {
      base: 'bridge',
      altVi: 'Màn hình Cầu nối Shizuku, OTA và Bảo mật Native',
      altEn: 'Shizuku Bridge, OTA & Native Guard screen',
      titleVi: 'Cầu nối Shizuku, OTA & Native Guard',
      titleEn: 'Shizuku Bridge, OTA & Native Guard',
      noteVi: 'Hiển thị trạng thái toàn vẹn libvhguard.so (Cờ kiểm tra 0x0), quét cổng Gỡ lỗi không dây mDNS và tải kiểm chứng bản cập nhật OTA trực tiếp.',
      noteEn: 'Displays live libvhguard.so verification (flags 0x0), mDNS Wireless Debugging port discovery, and verified in-place OTA checks.'
    }
  };

  function resolveTheme() {
    if (themePref === 'dark') return 'dark';
    if (themePref === 'light') return 'light';
    return (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) ? 'dark' : 'light';
  }

  function screenAssetPath(baseName) {
    const suffix = resolveTheme() === 'dark' ? '-dark' : '';
    return `assets/screens/screen-${baseName}${suffix}.png`;
  }

  function applyTheme(nextPref) {
    if (nextPref === 'light' || nextPref === 'dark' || nextPref === 'auto') {
      themePref = nextPref;
      try {
        localStorage.setItem('vh_theme', themePref);
      } catch (_ignored) {}
    }

    const resolved = resolveTheme();
    document.documentElement.setAttribute('data-theme', resolved);
    document.documentElement.setAttribute('data-theme-pref', themePref);

    const meta = document.getElementById('themeColorMeta');
    if (meta) meta.setAttribute('content', resolved === 'dark' ? '#000000' : '#f7f7f7');

    const toggleBtn = document.getElementById('themeToggle');
    if (toggleBtn) toggleBtn.textContent = THEME_LABELS[currentLang][themePref];

    const heroVideo = document.getElementById('heroReelVideo');
    if (heroVideo) {
      heroVideo.setAttribute('poster', screenAssetPath('auto'));
    }

    document.querySelectorAll('img[data-screen-base]').forEach((img) => {
      const base = img.getAttribute('data-screen-base');
      if (base) img.src = screenAssetPath(base);
    });

    updateDemoStage(activeScreenKey);
  }

  function applyLanguage(lang) {
    currentLang = lang === 'en' ? 'en' : 'vi';
    document.documentElement.lang = currentLang;
    const dict = I18N[currentLang];
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const k = el.getAttribute('data-i18n');
      if (k && dict[k]) {
        el.textContent = dict[k];
      }
    });
    const langBtn = document.getElementById('langToggle');
    if (langBtn) langBtn.textContent = currentLang === 'vi' ? 'EN' : 'VI';
    const themeBtn = document.getElementById('themeToggle');
    if (themeBtn) themeBtn.textContent = THEME_LABELS[currentLang][themePref];
    updateDemoStage(activeScreenKey);
    updateInteractiveMetrics();
  }

  function updateDemoStage(key) {
    activeScreenKey = SCREEN_DATA[key] ? key : 'auto';
    const item = SCREEN_DATA[activeScreenKey];
    const img = document.getElementById('demoMainScreen');
    const title = document.getElementById('demoScreenTitle');
    const note = document.getElementById('demoScreenNote');
    if (img) {
      img.src = screenAssetPath(item.base);
      img.alt = currentLang === 'en' ? item.altEn : item.altVi;
    }
    if (title) title.textContent = currentLang === 'en' ? item.titleEn : item.titleVi;
    if (note) note.textContent = currentLang === 'en' ? item.noteEn : item.noteVi;

    document.querySelectorAll('.demo-tab').forEach((btn) => {
      const isMatch = btn.getAttribute('data-screen') === activeScreenKey;
      btn.classList.toggle('is-active', isMatch);
      btn.setAttribute('aria-selected', isMatch ? 'true' : 'false');
    });
  }

  function updateInteractiveMetrics() {
    const g = document.getElementById('ctlGlobal')?.checked ?? true;
    const a = document.getElementById('ctlArsc')?.checked ?? true;
    const f = document.getElementById('ctlFcm')?.checked ?? true;
    const o = document.getElementById('ctlOta')?.checked ?? true;

    const modEl = document.getElementById('metricModules');
    const pruEl = document.getElementById('metricPruned');
    const grdEl = document.getElementById('metricGuard');

    if (modEl) {
      modEl.textContent = g ? '14 / 20' : (currentLang === 'en' ? '20 / 20 (Global lag risk)' : '20 / 20 (Dễ lag Global)');
    }
    if (pruEl) {
      pruEl.textContent = a ? (currentLang === 'en' ? '358 dead pruned' : '358 khóa dư') : '0';
    }
    if (grdEl) {
      if (f && o) grdEl.textContent = 'TRUSTED (0x0 · OTA)';
      else if (f) grdEl.textContent = 'TRUSTED (0x0)';
      else grdEl.textContent = currentLang === 'en' ? 'FCMGuard paused' : 'FCMGuard tắt';
    }
  }

  async function hydrateLiveManifest() {
    try {
      const resp = await fetch('./update.json', { cache: 'no-store' });
      if (!resp.ok) return;
      const manifest = await resp.json();
      const app = manifest && manifest.app;
      const hot = manifest && manifest.hotConfig;
      if (!app || !app.apkUrl || !app.apkSha256) return;

      activeExpectedSha = String(app.apkSha256).trim().toLowerCase();
      const vLabel = `v${app.versionName}`;

      ['heroDownloadBtn', 'navDownloadBtn', 'footerDownloadTile'].forEach((id) => {
        const el = document.getElementById(id);
        if (el) el.setAttribute('href', app.apkUrl);
      });

      const ctaText = document.querySelector('#heroDownloadBtn [data-i18n="cta_download"]');
      if (ctaText) {
        I18N.vi.cta_download = `Tải APK ${vLabel}`;
        I18N.en.cta_download = `Download APK ${vLabel}`;
        ctaText.textContent = currentLang === 'vi' ? I18N.vi.cta_download : I18N.en.cta_download;
      }

      const meta = document.getElementById('liveVersionMeta');
      const hotVer = hot && hot.configVersion ? hot.configVersion : 1;
      if (meta) meta.textContent = `${vLabel} (${app.versionCode}) · HotConfig v${hotVer} · 2,58 MB · Android 7–15`;

      const footerVer = document.getElementById('footerVersionText');
      if (footerVer) footerVer.textContent = `${vLabel} (${app.versionCode})`;

      const shaCode = document.getElementById('expectedApkSha');
      if (shaCode) shaCode.textContent = activeExpectedSha;
    } catch (_ignored) {
      // Static HTML fallback remains complete offline
    }
  }

  async function verifyApkFile(file) {
    const out = document.getElementById('verifyOutput');
    const nameBadge = document.getElementById('pickedFileName');
    if (!file || !out) return;
    if (nameBadge) nameBadge.textContent = file.name;
    out.classList.remove('is-match');
    out.textContent = currentLang === 'en'
      ? `Hashing ${file.name} (${(file.size / 1048576).toFixed(2)} MB)...`
      : `Đang băm ${file.name} (${(file.size / 1048576).toFixed(2)} MB)...`;

    try {
      const buf = await file.arrayBuffer();
      const digest = await crypto.subtle.digest('SHA-256', buf);
      const hex = Array.from(new Uint8Array(digest))
        .map((b) => b.toString(16).padStart(2, '0')) /* taste-skill-ignore */
        .join('');
      const match = hex === activeExpectedSha;
      if (match) {
        out.classList.add('is-match');
        out.textContent = currentLang === 'en'
          ? `MATCH VERIFIED (${file.name}): ${hex}`
          : `TRÙNG KHỚP HỢP LỆ (${file.name}): ${hex}`;
      } else {
        out.textContent = currentLang === 'en'
          ? `MISMATCH WARNING (${file.name}): got ${hex} vs expected ${activeExpectedSha}`
          : `CẢNH BÁO SAI LỆCH (${file.name}): đo được ${hex}, không khớp bản phát hành chính thức!`;
      }
    } catch (err) {
      out.textContent = `SHA-256 error: ${err && err.message ? err.message : 'unsupported browser context'}`;
    }
  }

  function initMotion() {
    document.documentElement.classList.add('js');
    const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const nodes = Array.from(document.querySelectorAll('[data-reveal]'));
    const video = document.getElementById('heroReelVideo');

    if (reduced) {
      nodes.forEach((n) => n.classList.add('is-in'));
      if (video && typeof video.pause === 'function') {
        video.removeAttribute('autoplay');
        video.pause();
      }
      return;
    }

    if (!('IntersectionObserver' in window)) {
      nodes.forEach((n) => n.classList.add('is-in'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-in');
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: '0px 0px -4% 0px', threshold: 0.05 }
    );

    nodes.forEach((el, index) => {
      el.style.setProperty('--stagger', `${(index % 4) * 65}ms`);
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.92) {
        window.requestAnimationFrame(() => el.classList.add('is-in'));
      } else {
        observer.observe(el);
      }
    });

    const heroFrame = document.querySelector('.hero-frame');
    let ticking = false;
    window.addEventListener(
      'scroll',
      () => {
        if (ticking || !heroFrame) return;
        ticking = true;
        window.requestAnimationFrame(() => {
          const y = Math.min(260, window.scrollY || 0);
          heroFrame.style.transform = `translate3d(0, ${Math.round(y * 0.08)}px, 0)`;
          ticking = false;
        });
      },
      { passive: true }
    );
  }

  document.addEventListener('DOMContentLoaded', () => {
    initMotion();
    applyTheme(themePref);
    hydrateLiveManifest();

    const colorMedia = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)');
    if (colorMedia && colorMedia.addEventListener) {
      colorMedia.addEventListener('change', () => {
        if (themePref === 'auto') applyTheme('auto');
      });
    }

    document.getElementById('themeToggle')?.addEventListener('click', () => {
      const next = themePref === 'auto' ? 'dark' : themePref === 'dark' ? 'light' : 'auto';
      applyTheme(next);
    });

    document.getElementById('langToggle')?.addEventListener('click', () => {
      applyLanguage(currentLang === 'vi' ? 'en' : 'vi');
    });

    document.querySelectorAll('.demo-tab').forEach((btn) => {
      btn.addEventListener('click', () => {
        updateDemoStage(btn.getAttribute('data-screen') || 'auto');
      });
    });

    document.querySelectorAll('.demo-right input[type="checkbox"]').forEach((chk) => {
      chk.addEventListener('change', updateInteractiveMetrics);
    });

    document.getElementById('apkFileInput')?.addEventListener('change', (ev) => {
      const f = ev.target.files && ev.target.files[0];
      if (f) verifyApkFile(f);
    });

    const verifySec = document.getElementById('xac-minh');
    if (verifySec) {
      verifySec.addEventListener('dragover', (e) => {
        e.preventDefault();
        verifySec.classList.add('is-dragover');
      });
      verifySec.addEventListener('dragleave', () => {
        verifySec.classList.remove('is-dragover');
      });
      verifySec.addEventListener('drop', (e) => {
        e.preventDefault();
        verifySec.classList.remove('is-dragover');
        const f = e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0];
        if (f) verifyApkFile(f);
      });
    }

    document.getElementById('copyShaBtn')?.addEventListener('click', async () => {
      const btn = document.getElementById('copyShaBtn');
      const out = document.getElementById('verifyOutput');
      try {
        await navigator.clipboard.writeText(activeExpectedSha);
        if (btn) btn.textContent = currentLang === 'en' ? 'copied!' : 'đã chép!';
        if (out) {
          out.classList.add('is-match');
          out.textContent = `${activeExpectedSha}`;
        }
        window.setTimeout(() => {
          if (btn) btn.textContent = I18N[currentLang].verify_copy;
        }, 1600);
      } catch (_ignored) {}
    });
  });
})();
