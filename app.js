(() => {
  const WA_NUMBER = '919532225646';

  const CATEGORIES = [
    {
      id: 'kary',
      title: 'प्रिंट, फोटो व फॉर्म',
      items: [
        ['सभी प्रकार के प्राइवेट / सरकारी नौकरी के फॉर्म', 'job form naukri sarkari private'],
        ['प्रिंट / स्कैन / फोटोकॉपी', 'print scan photocopy xerox'],
        ['लेमिनेशन', 'lamination'],
        ['पासपोर्ट साइज फोटो', 'passport size photo'],
      ],
    },
    {
      id: 'pan',
      title: 'पैन कार्ड व बैंकिंग',
      items: [
        ['पैन कार्ड आवेदन', 'pan card apply'],
        ['बैंक NPCI', 'bank npci dbt'],
        ['आधार सीडिंग', 'aadhaar aadhar seeding bank'],
        ['आधार से पैन लिंकिंग', 'aadhaar aadhar pan link linking'],
      ],
    },
    {
      id: 'pahchan',
      title: 'पहचान व प्रमाण पत्र',
      items: [
        ['पासपोर्ट / वोटर ID', 'passport voter id card'],
        ['ड्राइविंग लाइसेंस', 'driving licence license dl'],
        ['ई-श्रम कार्ड', 'e shram eshram card labour'],
        ['बायोडाटा (CV) बनवाएँ', 'biodata cv resume'],
        ['खतौनी', 'khatauni khatoni land record bhulekh'],
        ['दिव्यांग (UID) कार्ड', 'divyang udid uid disability card'],
        ['निवास / जाति / आय प्रमाण पत्र आवेदन', 'niwas jati aay income caste domicile certificate praman patra'],
      ],
    },
    {
      id: 'krishi',
      title: 'कृषि एवं किसान सेवाएँ',
      items: [
        ['किसान (खाद) बुकिंग', 'kisan khad fertilizer booking farmer'],
        ['किसान सम्मान निधि स्टेटस', 'pm kisan samman nidhi status farmer'],
        ['किसान पंजीकरण', 'kisan registration farmer panjikaran'],
        ['फार्मर आईडी रजिस्ट्रेशन', 'farmer id registry kisan'],
        ['कृषि संबंधित अन्य ऑनलाइन सेवाएँ', 'krishi agriculture farmer'],
      ],
    },
    {
      id: 'yatra',
      title: 'यात्रा एवं परिवहन',
      items: [
        ['हवाई जहाज टिकट / बस टिकट बुकिंग', 'flight air bus ticket booking'],
        ['होटल बुकिंग / ऑनलाइन यात्रा बुकिंग', 'hotel travel booking'],
        ['RC रिन्यूअल', 'rc renewal vehicle gadi'],
        ['ड्राइविंग लाइसेंस (DL) आवेदन', 'driving licence license dl'],
        ['VIP नंबर बुकिंग', 'vip number vehicle gadi'],
        ['HSRP नंबर प्लेट बुकिंग', 'hsrp number plate'],
      ],
    },
    {
      id: 'bill',
      title: 'बिल एवं भुगतान सेवाएँ',
      items: [
        ['मोबाइल रिचार्ज', 'mobile recharge'],
        ['बिजली बिल', 'bijli electricity bill'],
        ['पानी का बिल / गैस बिल', 'pani water gas bill'],
        ['बिजली कनेक्शन', 'bijli electricity connection'],
        ['बैंकिंग संबंधित सेवाएँ', 'bank banking'],
        ['फूड लाइसेंस (FSSAI)', 'food licence license fssai'],
        ['MSME / UDYAM रजिस्ट्रेशन', 'msme udyam registration business'],
      ],
    },
    {
      id: 'rojgar',
      title: 'रोजगार एवं शिक्षा सेवाएँ',
      items: [
        ['रोजगार मेला पंजीकरण', 'rojgar mela job fair registration'],
        ['पुलिस भर्ती / सेना भर्ती / रेलवे भर्ती आवेदन', 'police army sena railway bharti job form'],
        ['स्कूल एवं कॉलेज के प्रवेश फॉर्म', 'school college admission form'],
        ['सैनिक स्कूल / राष्ट्रीय मिलिट्री / केंद्रीय विद्यालय', 'sainik school military kendriya vidyalaya kv admission'],
        ['नवोदय विद्यालय प्रवेश परीक्षा / फॉर्म आवेदन', 'navodaya vidyalaya admission form'],
        ['प्राइवेट नौकरी / सरकारी नौकरी के आवेदन', 'job naukri sarkari private form'],
        ['RTE के तहत निःशुल्क शिक्षा प्रवेश आवेदन', 'rte free education admission'],
        ['शिक्षा ऋण एवं छात्र सहायता योजनाएँ', 'education loan scholarship chhatravritti student'],
      ],
    },
    {
      id: 'dharmik',
      title: 'धार्मिक एवं विशेष सेवाएँ',
      items: [
        ['मंदिर / धार्मिक स्थल / दर्शन बुकिंग', 'mandir temple darshan booking'],
        ['हेलीकॉप्टर बुकिंग', 'helicopter booking'],
        ['उज्जैन महाकाल आरती बुकिंग', 'ujjain mahakal aarti booking'],
      ],
    },
    {
      id: 'pension',
      title: 'पेंशन एवं सामाजिक सुरक्षा',
      items: [
        ['वृद्धावस्था, विधवा एवं दिव्यांग पेंशन', 'old age widow vidhwa divyang pension'],
        ['मुख्यमंत्री सामूहिक विवाह योजना सहायता', 'samuhik vivah shadi yojana marriage'],
        ['राष्ट्रीय पारिवारिक लाभ योजना', 'parivarik labh yojana family benefit'],
        ['शादी / विवाह सहायता अनुदान योजना', 'shadi vivah anudan marriage grant'],
        ['आयुष्मान कार्ड डाउनलोड', 'ayushman card download health'],
        ['लोहिया / मेडिकल कॉलेज / OPD बुकिंग', 'lohia medical college opd booking hospital pgi'],
      ],
    },
    {
      id: 'shikayat',
      title: 'सरकारी योजनाएँ एवं शिकायतें',
      items: [
        ['किसान योजनाओं से संबंधित शिकायत', 'kisan complaint shikayat'],
        ['निःशुल्क पुस्तक-योजनाओं की जानकारी', 'free book yojana jankari'],
        ['जनसुनवाई - मुख्यमंत्री हेल्पलाइन', 'jansunwai cm helpline 1076 complaint'],
        ['सरकारी योजनाओं से संबंधित शिकायत', 'yojana complaint shikayat sarkari'],
        ['RTI (सूचना का अधिकार) आवेदन', 'rti suchna ka adhikar'],
      ],
    },
    {
      id: 'anya',
      title: 'अन्य महत्वपूर्ण सेवाएँ',
      items: [
        ['पंडित दीन दयाल उपाध्याय (कैशलेस कार्ड)', 'deen dayal cashless card health'],
        ['ECHS कार्ड / UMID कार्ड अप्लाई एवं डाउनलोड', 'echs umid card'],
        ['पुलिस वेरिफिकेशन एवं चरित्र प्रमाण पत्र', 'police verification character certificate charitra'],
        ['AEPS (आधार से पैसे निकालना)', 'aeps aadhaar aadhar paise cash withdrawal'],
        ['लोन एवं छात्र सहायता', 'loan student sahayata'],
      ],
    },
    {
      id: 'vishesh',
      title: 'विशेष सहायता',
      items: [
        ['थाने में रिपोर्ट के लिए एप्लीकेशन', 'thana police report application fir'],
        ['मोबाइल खोने / चोरी की एप्लीकेशन', 'mobile lost chori stolen application'],
      ],
    },
  ];

  const ICONS = {
    kary: 'M6 9V3h12v6M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2M6 14h12v7H6z',
    pan: 'M2 6a1 1 0 0 1 1-1h18a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1zM2 10h20M6 15h4',
    pahchan: 'M4 4h16a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1zM9 11a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM5.5 16.5c.6-1.8 2-2.8 3.5-2.8s2.9 1 3.5 2.8M15 9h3M15 13h3',
    krishi: 'M12 21v-9M12 12C12 7 8.5 4 3 4c0 5 4 8 9 8zM12 14c0-4 3-7 8.5-7 0 4.5-3.5 7-8.5 7z',
    yatra: 'M5 17h14V7a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4zM5 11h14M7.5 20v-3M16.5 20v-3M8 14h.01M16 14h.01',
    bill: 'M13 2 4 14h7l-1 8 9-12h-7z',
    rojgar: 'M22 9 12 4 2 9l10 5 10-5zM6 11v5c3 2.2 9 2.2 12 0v-5M22 9v5',
    dharmik: 'M12 3c3 4 4.5 6 4.5 8a4.5 4.5 0 0 1-9 0c0-2 1.5-4 4.5-8zM3 17h18c-1 2.5-4.5 4-9 4s-8-1.5-9-4z',
    pension: 'M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM2 21c0-4 3-6 7-6s7 2 7 6M16 3.5a4 4 0 0 1 0 7M22 21c0-3-1.5-5-4-5.7',
    shikayat: 'M3 10v4a1 1 0 0 0 1 1h2l6 4V5L6 9H4a1 1 0 0 0-1 1zM16 9a3 3 0 0 1 0 6M19 6a7 7 0 0 1 0 12',
    anya: 'M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z',
    vishesh: 'M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6zM9 12l2 2 4-4',
  };
  const icon = (id) => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${ICONS[id] || ICONS.anya}" /></svg>`;
  const ARROW = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>';

  const pad = (n) => String(n).padStart(2, '0');

  const waLink = (topic) => {
    const text = topic
      ? `नमस्ते, मुझे "${topic}" के बारे में जानकारी चाहिए।`
      : 'नमस्ते, मुझे एक सेवा के बारे में जानकारी चाहिए।';
    return `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`;
  };

  const escapeHtml = (s) => s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
  const escapeRe = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

  document.querySelectorAll('[data-wa]').forEach((a) => {
    a.href = waLink(a.dataset.wa);
  });

  const year = document.getElementById('year');
  if (year) year.textContent = String(new Date().getFullYear());

  const total = CATEGORIES.reduce((n, c) => n + c.items.length, 0);
  const countBadge = document.querySelector('[data-count]');
  if (countBadge) countBadge.textContent = `${String(Math.floor(total / 10) * 10)}+`;

  const ledger = document.getElementById('ledger');
  const chips = document.getElementById('chips');
  const input = document.getElementById('q');
  const count = document.getElementById('count');
  const empty = document.getElementById('empty');
  const emptyWa = document.getElementById('empty-wa');

  const phone = window.matchMedia('(max-width: 719px)');
  let activeCat = 'all';
  let firstRender = true;

  const chipData = [{ id: 'all', title: 'सभी सेवाएँ' }, ...CATEGORIES];
  chips.innerHTML = chipData
    .map(
      (c) =>
        `<button type="button" class="chip press" role="tab" data-cat="${c.id}" aria-selected="${c.id === 'all'}">${escapeHtml(c.title)}</button>`
    )
    .join('');

  const render = () => {
    const q = input.value.trim().toLowerCase();
    const re = q ? new RegExp(escapeRe(q), 'gi') : null;
    let shown = 0;
    let openedOnPhone = 0;

    const html = CATEGORIES.map((cat, i) => {
      if (activeCat !== 'all' && cat.id !== activeCat) return '';
      const items = cat.items.filter(([label, keys]) => {
        if (!q) return true;
        return label.toLowerCase().includes(q) || keys.includes(q) || cat.title.includes(q);
      });
      if (!items.length) return '';
      shown += items.length;
      const rows = items
        .map(([label]) => {
          const safe = escapeHtml(label);
          const text = re ? safe.replace(re, (m) => `<mark>${m}</mark>`) : safe;
          return `<li><a href="${waLink(label)}" target="_blank" rel="noopener"><span>${text}</span><span class="go" aria-hidden="true">${ARROW}</span></a></li>`;
        })
        .join('');
      const open = !phone.matches || Boolean(q) || activeCat !== 'all' || ++openedOnPhone === 1;
      return `<details class="book"${open ? ' open' : ''}>
        <summary class="book__head">
          <span class="book__icon">${icon(cat.id)}</span>
          <span class="book__title">
            <h3>${escapeHtml(cat.title)}</h3>
            <span class="book__n">${String(items.length)} सेवाएँ</span>
          </span>
          <span class="book__no" aria-hidden="true">${pad(i + 1)}</span>
          <svg class="book__chev" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6" /></svg>
        </summary>
        <ul>${rows}</ul>
      </details>`;
    }).join('');

    ledger.innerHTML = html;
    count.textContent = `${String(shown)} सेवाएँ`;
    empty.hidden = shown > 0;
    if (!shown) emptyWa.href = waLink(input.value.trim());

    const books = ledger.querySelectorAll('.book');
    if (firstRender) {
      books.forEach((b, i) => {
        b.style.setProperty('--d', `${Math.min(i, 5) * 60}ms`);
        observer.observe(b);
      });
      firstRender = false;
    } else {
      books.forEach((b) => b.classList.add('is-in'));
    }
  };

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add('is-in');
          observer.unobserve(e.target);
        }
      });
    },
    { rootMargin: '0px 0px -10% 0px', threshold: 0.05 }
  );

  document.querySelectorAll('.reveal, .parichay__photo').forEach((el) => observer.observe(el));

  chips.addEventListener('click', (e) => {
    const btn = e.target.closest('.chip');
    if (!btn) return;
    activeCat = btn.dataset.cat;
    chips.querySelectorAll('.chip').forEach((c) => c.setAttribute('aria-selected', String(c === btn)));
    render();
  });

  let t;
  input.addEventListener('input', () => {
    clearTimeout(t);
    t = setTimeout(() => {
      if (input.value.trim() && activeCat !== 'all') {
        activeCat = 'all';
        chips.querySelectorAll('.chip').forEach((c) => c.setAttribute('aria-selected', String(c.dataset.cat === 'all')));
      }
      render();
    }, 90);
  });

  ledger.addEventListener('click', (e) => {
    const summary = e.target.closest('summary');
    if (summary && !phone.matches) e.preventDefault();
  });

  phone.addEventListener('change', render);

  render();

  const installBtns = document.querySelectorAll('[data-install]');
  const howto = document.getElementById('howto');
  const howtoBody = document.getElementById('howto-body');
  const ua = navigator.userAgent;
  const isStandalone = () => matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
  const isIOS = /iPad|iPhone|iPod/.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  const inAppBrowser = /FBAN|FBAV|Instagram|Line\/|Snapchat|; wv\)/.test(ua);
  let deferredPrompt = null;

  const setInstallVisible = (show) => installBtns.forEach((b) => (b.hidden = !show));
  setInstallVisible(!isStandalone());

  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredPrompt = e;
    setInstallVisible(true);
  });

  const step = (html) => `<li><span>${html}</span></li>`;
  const guide = () => {
    if (!window.isSecureContext) {
      return `<p class="howto__warn">ऐप तभी इंस्टॉल होगा जब वेबसाइट <b>https://</b> वाले लिंक से खुली हो। अभी यह पेज सुरक्षित लिंक से नहीं खुला है।</p>
        <ol>${step('वेबसाइट को उसके <b>https://</b> लिंक से खोलें।')}${step('फिर से <b>ऐप इंस्टॉल करें</b> बटन दबाएँ।')}</ol>`;
    }
    if (inAppBrowser) {
      return `<p>यह पेज किसी ऐप के अंदर वाले ब्राउज़र में खुला है, वहाँ से इंस्टॉल नहीं होता।</p>
        <ol>${step('ऊपर कोने में <b>⋮</b> या <b>…</b> दबाएँ।')}${step('<b>Open in Chrome</b> या <b>ब्राउज़र में खोलें</b> चुनें।')}${step('वहाँ <b>ऐप इंस्टॉल करें</b> बटन दबाएँ।')}</ol>`;
    }
    if (isIOS) {
      return `<ol>${step('नीचे या ऊपर दिए <b>Share</b> बटन <span class="howto__ico">⬆︎</span> को दबाएँ।')}${step('सूची में नीचे जाकर <b>Add to Home Screen</b> (होम स्क्रीन में जोड़ें) चुनें।')}${step('ऊपर दाईं ओर <b>Add</b> दबाएँ।')}</ol>`;
    }
    return `<ol>${step('ब्राउज़र में ऊपर दाईं ओर <b>⋮</b> मेन्यू दबाएँ।')}${step('<b>Install app</b> या <b>Add to Home screen</b> चुनें।')}${step('पूछे जाने पर <b>Install</b> दबाएँ।')}</ol>
      <p class="howto__note">अगर विकल्प न दिखे तो पेज को एक बार रीलोड करके कुछ सेकंड रुकें, फिर कोशिश करें।</p>`;
  };

  const openHowto = () => {
    howtoBody.innerHTML = guide();
    if (typeof howto.showModal === 'function') howto.showModal();
    else howto.setAttribute('open', '');
  };
  const closeHowto = () => {
    howto.classList.add('is-closing');
    setTimeout(() => {
      howto.classList.remove('is-closing');
      if (typeof howto.close === 'function') howto.close();
      else howto.removeAttribute('open');
    }, 180);
  };
  howto.addEventListener('click', (e) => {
    if (e.target === howto || e.target.closest('[data-close]')) closeHowto();
  });
  howto.addEventListener('cancel', (e) => {
    e.preventDefault();
    closeHowto();
  });

  installBtns.forEach((b) =>
    b.addEventListener('click', async () => {
      if (!deferredPrompt) {
        openHowto();
        return;
      }
      deferredPrompt.prompt();
      const { outcome } = await deferredPrompt.userChoice;
      deferredPrompt = null;
      if (outcome === 'accepted') setInstallVisible(false);
    })
  );
  window.addEventListener('appinstalled', () => {
    deferredPrompt = null;
    setInstallVisible(false);
  });

  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('sw.js').catch(() => {});
    });
  }

  const topbar = document.querySelector('.topbar');
  const dock = document.querySelector('.dock');
  const hero = document.querySelector('.hero');
  const onScroll = () => {
    topbar.classList.toggle('is-scrolled', window.scrollY > 8);
    dock.classList.toggle('is-shown', window.scrollY > hero.offsetHeight * 0.6);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
})();
