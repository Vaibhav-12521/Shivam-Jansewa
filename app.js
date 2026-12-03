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
          return `<li><a href="${waLink(label)}" target="_blank" rel="noopener"><span>${text}</span><span class="go">पूछें →</span></a></li>`;
        })
        .join('');
      const open = !phone.matches || Boolean(q) || activeCat !== 'all' || ++openedOnPhone === 1;
      return `<details class="book"${open ? ' open' : ''}>
        <summary class="book__head">
          <span class="book__no">${pad(i + 1)}</span>
          <h3>${escapeHtml(cat.title)}</h3>
          <span class="book__n">${String(items.length)} सेवाएँ</span>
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
  let deferredPrompt = null;
  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredPrompt = e;
    installBtns.forEach((b) => (b.hidden = false));
  });
  installBtns.forEach((b) =>
    b.addEventListener('click', async () => {
      if (!deferredPrompt) return;
      deferredPrompt.prompt();
      await deferredPrompt.userChoice;
      deferredPrompt = null;
      installBtns.forEach((x) => (x.hidden = true));
    })
  );
  window.addEventListener('appinstalled', () => installBtns.forEach((b) => (b.hidden = true)));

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
