(() => {
  const GROUPS = [{"id":"praman","title":"प्रमाणपत्र व जन सेवाएँ","items":[{"n":"पंचायती राज विभाग","u":["https://panchayatiraj.up.nic.in/"],"d":"कुटुंब रजिस्टर की नकल"},{"n":"चिकित्सा स्वास्थ्य एवं परिवार कल्याण विभाग","u":["https://up-health.in/"],"d":"दिव्यांग प्रमाणपत्र"},{"n":"गृह विभाग","u":["https://uphome.gov.in/"],"d":"अनुमति एवं लाइसेंस संबंधी सेवाएं"},{"n":"महिला कल्याण विभाग","u":["https://mahilakalyan.up.nic.in/"],"d":"महिला सहायता एवं कल्याण योजनाएं"},{"n":"दिव्यांगजन सशक्तिकरण विभाग","u":["https://divyangjan.upsdc.gov.in/"],"d":"पुनर्वास ऋण/अनुदान एवं कृत्रिम अंग"},{"n":"स्टाम्प एवं रजिस्ट्रेशन","u":["https://igrsup.gov.in/"],"d":"भारमुक्त प्रमाणपत्र एवं विवाह पंजीकरण"},{"n":"खाद्य एवं नागरिक आपूर्ति विभाग","u":["https://fcs.up.gov.in/"],"d":"नया राशन कार्ड"},{"n":"जन्म / मृत्यु प्रमाणपत्र","u":["https://crsorgi.gov.in/"],"d":"जन्म एवं मृत्यु पंजीकरण"}]},{"id":"kendra","title":"केंद्र सरकार की योजनाएँ","items":[{"n":"आधार सेवाएं","u":["https://uidai.gov.in/en/"],"d":"भारतीय विशिष्ट पहचान प्राधिकरण (यूआईडीएआई), भारत सरकार"},{"n":"प्रधानमंत्री कुसुम योजना","u":["https://pmkusum.mnre.gov.in/#/landing"],"d":"नवीन एवं नवीकरणीय ऊर्जा मंत्रालय"},{"n":"प्रधानमंत्री विश्वकर्मा योजना","u":["https://pmvishwakarma.gov.in/"],"d":"सूक्ष्म, लघु एवं मध्यम उद्यम मंत्रालय"},{"n":"प्रधानमंत्री स्वनिधि योजना","u":["https://www.pmsvanidhi.mohua.gov.in/"],"d":"आवासन एवं शहरी कार्य मंत्रालय"},{"n":"प्रधानमंत्री आवास योजना (शहरी)","u":["https://pmaymis.gov.in/"],"d":"आवासन एवं शहरी कार्य मंत्रालय"},{"n":"आयकर पोर्टल","u":["https://www.incometax.gov.in/iec/foportal/"],"d":"वित्त मंत्रालय"},{"n":"कर्मचारी भविष्य निधि संगठन (ईपीएफओ)","u":["https://www.epfindia.gov.in/site_en/index.php"],"d":"श्रम एवं रोजगार मंत्रालय"},{"n":"कर्मचारी राज्य बीमा निगम (ईएसआईसी)","u":["https://www.esic.gov.in/"],"d":"श्रम एवं रोजगार मंत्रालय"},{"n":"आयुष्मान भारत स्वास्थ्य खाता (आभा कार्ड)","u":["https://abha.abdm.gov.in/"],"d":"स्वास्थ्य मंत्रालय"},{"n":"प्रधानमंत्री कौशल विकास योजना","u":["https://www.msde.gov.in/"],"d":"कौशल विकास एवं उद्यमशीलता मंत्रालय"},{"n":"प्रधानमंत्री इंटर्नशिप योजना","u":["https://pminternship.mca.gov.in/"],"d":"कॉरपोरेट कार्य मंत्रालय"},{"n":"प्रधानमंत्री शोध अध्येतावृत्ति","u":["https://www.pmrf.in/"],"d":"शिक्षा मंत्रालय"},{"n":"प्रधानमंत्री फसल बीमा योजना","u":["https://pmfby.gov.in/"],"d":"कृषि एवं किसान कल्याण मंत्रालय"},{"n":"किसान क्रेडिट कार्ड (केसीसी) योजना","u":["https://fasalrin.gov.in/"],"d":"कृषि एवं किसान कल्याण मंत्रालय"},{"n":"पेंशनभोगियों के लिए डिजिटल जीवन प्रमाणपत्र (जीवन प्रमाण)","u":["https://jeevanpramaan.gov.in/"]},{"n":"प्रधानमंत्री मत्स्य संपदा योजना","u":["https://www.pmmsy.dof.gov.in/"],"d":"मत्स्यपालन, पशुपालन एवं डेयरी मंत्रालय"},{"n":"राष्ट्रीय साइबर अपराध रिपोर्टिंग पोर्टल","u":["https://cybercrime.gov.in/"],"d":"गृह मंत्रालय"},{"n":"चक्षु , संदिग्ध धोखाधड़ी एवं अनचाहे व्यावसायिक संदेशों की शिकायत","u":["https://sancharsaathi.gov.in/sfc/"],"d":"संचार मंत्रालय"},{"n":"भारतीय डाक सेवाएं","u":["https://www.indiapost.gov.in/"],"d":"डाक विभाग, संचार मंत्रालय"},{"n":"रेल टिकट बुकिंग","u":["https://www.irctc.co.in/"]},{"n":"कर्मचारी चयन आयोग भर्ती","u":["https://ssc.gov.in/"]},{"n":"संघ लोक सेवा आयोग भर्ती","u":["https://upsc.gov.in/"]}]},{"id":"vibhag","title":"उत्तर प्रदेश के विभाग","items":[{"n":"मुख्यमंत्री कार्यालय लोक शिकायत अनुभाग","u":["https://jansunwai.up.nic.in/"],"d":"जनसुनवाई / IGRS पोर्टल"},{"n":"नगरीय विकास विभाग","u":["https://urbandevelopment.up.nic.in/"],"d":"नगर विकास विभाग"},{"n":"प्रशिक्षण और रोजगार विभाग","u":["https://sewayojan.up.nic.in/"],"d":"सेवायोजन / रोजगार पंजीकरण"},{"n":"श्रम विभाग","u":["https://uplabour.gov.in/"]},{"n":"खाद्य एवं औषधि विभाग","u":["https://fsdaup.gov.in/"],"d":"खाद्य एवं औषधि प्रशासन"},{"n":"खाद्य सुरक्षा एवं औषधि अनुभाग","u":["https://foscos.fssai.gov.in/"],"d":"खाद्य लाइसेंस (FoSCoS)"},{"n":"धर्मार्थ कार्य विभाग","u":["https://updharmarthkarya.in/"]},{"n":"उद्यान विभाग उत्तर प्रदेश","u":["https://uphorticulture.gov.in/"],"d":"उद्यान विभाग"},{"n":"ऊर्जा विभाग (ग्रामीण)","u":["https://uppcl.org/"],"d":"उत्तर प्रदेश पावर कॉरपोरेशन"},{"n":"मनोरंजन कर विभाग","u":["https://etax.up.nic.in/"]},{"n":"पुलिस विभाग","u":["https://uppolice.gov.in/"],"d":"उत्तर प्रदेश पुलिस"},{"n":"प्राविधिक शिक्षा विभाग","u":["https://bteup.ac.in/"],"d":"प्राविधिक शिक्षा / BTEUP"},{"n":"परिवहन विभाग","u":["https://vahan.parivahan.gov.in/"],"d":"वाहन एवं परिवहन सेवाएं"},{"n":"पशुपालन विभाग","u":["https://animalhusb.upsdc.gov.in/"]},{"n":"राज्य व्यावसायिक प्रशिक्षण परिषद","u":["https://scvtup.in/"]},{"n":"डेयरी विकास विभाग","u":["https://updairydevelopment.gov.in/"]},{"n":"उत्तर प्रदेश लोक निर्माण विभाग","u":["https://uppwd.gov.in/"],"d":"लोक निर्माण विभाग"},{"n":"उत्तर प्रदेश खादी तथा ग्रामोद्योग बोर्ड","u":["https://upkvib.gov.in/"],"d":"खादी एवं ग्रामोद्योग बोर्ड"},{"n":"विधिक माप विज्ञान","u":["https://upweightsmeasures.upsdc.gov.in/"]},{"n":"आबकारी विभाग","u":["https://upexciseonline.in/"]},{"n":"माध्यमिक शिक्षा विभाग","u":["https://madhyamikshiksha.upsdc.gov.in/"]},{"n":"आवास और शहरी नियोजन विभाग","u":["https://awas.upsdc.gov.in/"],"d":"आवास एवं शहरी नियोजन"},{"n":"उत्तर प्रदेश अग्निशमन विभाग","u":["https://fireservice.up.gov.in/"],"d":"उत्तर प्रदेश अग्निशमन सेवा"},{"n":"उत्तर प्रदेश मत्स्य विभाग","u":["https://fisheries.upsdc.gov.in/"],"d":"मत्स्य विभाग"},{"n":"भूगर्भ जल विभाग, उत्तर प्रदेश","u":["https://upgwd.gov.in/"],"d":"भूगर्भ जल विभाग"},{"n":"उत्तर प्रदेश राज्य सामाजिक सुरक्षा बोर्ड","u":["https://upssb.in/"],"d":"राज्य सामाजिक सुरक्षा बोर्ड"},{"n":"प्रवासी भारतीय विभाग","u":["https://nri.up.gov.in/"]},{"n":"भूतत्व एवं खनिकर्म विभाग","u":["https://upmines.upsdc.gov.in/"]},{"n":"नियोजन विभाग","u":["https://familyid.up.gov.in/"],"d":"फैमिली आईडी पोर्टल"},{"n":"पर्यावरण वन एवं जलवायु परिवर्तन","u":["https://upforest.gov.in/"],"d":"पर्यावरण, वन एवं जलवायु परिवर्तन"},{"n":"युवा कल्याण एवं प्रान्तीय रक्षक दल विभाग","u":["https://youthwelfare.up.gov.in/"],"d":"युवा कल्याण विभाग"},{"n":"खेल विभाग","u":["https://upsports.gov.in/"]},{"n":"निदेशालय सैनिक कल्याण एवं पुनर्वास","u":["https://upspnlko.up.gov.in/"],"d":"सैनिक कल्याण एवं पुनर्वास"},{"n":"उत्तर प्रदेश कोआपरेटिव फेडरेशन लिमिटेड","u":["https://upcf.org.in/"],"d":"उत्तर प्रदेश कोआपरेटिव फेडरेशन"},{"n":"महिला कल्याण एवं बाल विकास विभाग","u":["https://mksy.up.gov.in/"],"d":"मुख्यमंत्री कन्या सुमंगला योजना"},{"n":"प्रशासनिक सुधार विभाग","u":["https://rtionline.up.gov.in/"],"d":"ऑनलाइन आरटीआई"},{"n":"लघु सिंचाई विभाग","u":["https://minorirrigationup.gov.in/"]},{"n":"रेशम विभाग","u":["https://resham.upsdc.gov.in/"],"d":"रेशम विभाग / रेशम मित्र"},{"n":"पर्यटन विभाग","u":["https://uptourism.gov.in/"]},{"n":"सूक्ष्म लघु और मध्यम उद्यम विभाग","u":["https://msme.up.gov.in/"],"d":"एमएसएमई एवं निर्यात प्रोत्साहन"},{"n":"हथकरघा एवं वस्त्रोद्योग निदेशालय, उत्तर प्रदेश, कानपुर","u":["https://handloom.upsdc.gov.in/"],"d":"हथकरघा एवं वस्त्रोद्योग"},{"n":"उत्तर प्रदेश सड़क परिवहन निगम","u":["https://upsrtc.com/"],"d":"उत्तर प्रदेश राज्य सड़क परिवहन निगम"},{"n":"राजनैतिक पेंशन विभाग","u":["https://politicalpension.up.nic.in/"]},{"n":"कृषि विभाग","u":["https://upagriculture.com/"]}]},{"id":"rajya","title":"अन्य राज्य पोर्टल","items":[{"n":"अतिरिक्त ऊर्जा","u":["https://neda.up.nic.in/"]},{"n":"कृषि","u":["https://agriculture.up.nic.in/"]},{"n":"पशुपालन","u":["https://animalhusb.up.nic.in/"]},{"n":"गन्ना विकास","u":["https://www.upcane.org/sis/en/index.asp"]},{"n":"वाणिज्य कर","u":["https://comtax.up.nic.in/main.htm"]},{"n":"न्यायालयीन मामले","u":["https://courtcases.up.nic.in/"]},{"n":"संस्कृति","u":["https://upculture.up.nic.in/"]},{"n":"डेयरी विकास","u":["https://dairydevelopment.up.nic.in/"]},{"n":"धर्मार्थ कार्य","u":["https://dharmartth.up.nic.in/"]},{"n":"निर्वाचन","u":["https://ceouttarpradesh.nic.in/"]},{"n":"पर्यावरण","u":["https://www.upenvis.nic.in/"]},{"n":"खाद्य एवं औषधि","u":["https://fda.up.nic.in/"]},{"n":"भू-अभिलेख","u":["https://bhulekh.up.nic.in/"]},{"n":"मंडी परिषद","u":["https://mandi.data-center.co.in/"]},{"n":"राष्ट्रीय स्वास्थ्य मिशन","u":["https://upnrhm.gov.in/"]},{"n":"पशुधन समस्या टोल-फ्री सेवा","u":["https://pashudhanjsnk.org/Forms/LoginPage.aspx"]},{"n":"परीक्षा परिणाम","u":["https://upresults.nic.in/"]},{"n":"राजस्व","u":["https://bor.up.nic.in/"]},{"n":"ग्रामीण विकास","u":["https://rd.up.nic.in/"]},{"n":"समग्र ग्राम विकास","u":["https://sgvv.up.nic.in/"]},{"n":"समाज कल्याण","u":["https://swd.up.nic.in/"]},{"n":"चोरी हुए वाहन की जानकारी","u":["https://164.100.44.112/vahansamanvay/Internetquery.aspx"]},{"n":"प्राविधिक शिक्षा","u":["https://upted.up.nic.in/"]},{"n":"लापता बच्चे की जानकारी प्राप्त करें","u":["https://trackthemissingchild.gov.in/trackchild/index.php"]},{"n":"परिवहन","u":["https://www.uptransport.org/"]},{"n":"नगरीय निकाय","u":["https://e-nagarsewaup.gov.in/ulbapps/"]},{"n":"वाद / राजस्व न्यायालय","u":["https://vaad.up.nic.in/"]},{"n":"महिला पावरलाइन","u":["https://1090up.in/"]},{"n":"उत्तर प्रदेश लोक सेवा आयोग भर्ती","u":["https://uppsc.up.nic.in/"]}]}];

  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
  const host = (u) => {
    try {
      return new URL(u).hostname.replace(/^www\./, '');
    } catch {
      return u;
    }
  };
  const ICON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5" /></svg>';

  const list = document.getElementById('plist');
  const input = document.getElementById('pq');
  const count = document.getElementById('pcount');
  const chips = document.getElementById('pchips');
  const empty = document.getElementById('pempty');
  if (!list || !input) return;

  const total = GROUPS.reduce((n, g) => n + g.items.length, 0);
  let active = GROUPS[0].id;

  chips.innerHTML = GROUPS.map(
    (g) => `<button type="button" class="chip press" role="tab" data-g="${g.id}" aria-selected="${g.id === active}">${esc(g.title)} <span class="chip__n">${g.items.length}</span></button>`
  ).join('');

  const hay = (it) => `${it.n} ${it.d || ''} ${it.l || ''} ${it.u.map(host).join(' ')}`.toLowerCase();
  GROUPS.forEach((g) => g.items.forEach((it) => (it.h = hay(it))));

  const row = (it) => {
    const links = it.u
      .map((u, i) => {
        const label = it.u.length > 1 ? `${it.n}: वेबसाइट ${i + 1} खोलें` : `${it.n}: वेबसाइट खोलें`;
        return `<a class="plink" href="${esc(u)}" target="_blank" rel="noopener noreferrer" aria-label="${esc(label)}" title="वेबसाइट खोलें">${ICON}${it.u.length > 1 ? `<span class="plink__n">${i + 1}</span>` : ''}</a>`;
      })
      .join('');
    return `<li class="prow"><div class="prow__text"><p class="prow__t">${esc(it.n)}</p>${it.d ? `<p class="prow__d">${esc(it.d)}</p>` : ''}</div><div class="prow__links">${links}</div></li>`;
  };

  const render = () => {
    const q = input.value.trim().toLowerCase();
    let shown = 0;
    const groups = q ? GROUPS : GROUPS.filter((g) => g.id === active);
    list.innerHTML = groups
      .map((g) => {
        const items = q ? g.items.filter((it) => q.split(/\s+/).every((w) => it.h.includes(w))) : g.items;
        if (!items.length) return '';
        shown += items.length;
        return `<section class="pbook" aria-label="${esc(g.title)}"><header class="pbook__head"><h3>${esc(g.title)}</h3><span>${items.length} वेबसाइटें</span></header><ul>${items.map(row).join('')}</ul></section>`;
      })
      .join('');
    count.textContent = q ? `${shown} / ${total}` : `${shown}`;
    empty.hidden = shown > 0;
    chips.classList.toggle('is-muted', Boolean(q));
  };

  chips.addEventListener('click', (e) => {
    const btn = e.target.closest('.chip');
    if (!btn) return;
    active = btn.dataset.g;
    chips.querySelectorAll('.chip').forEach((c) => c.setAttribute('aria-selected', String(c === btn)));
    if (input.value) input.value = '';
    render();
  });
  input.addEventListener('input', render);
  render();
})();
