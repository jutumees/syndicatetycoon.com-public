(() => {
  const et = {
    skip: 'Liigu sisu juurde', navigation: 'Peamenüü', legal: 'Projekt ja juriidiline teave',
    intro: 'Tutvustus', screens: 'Ekraanipildid', donors: 'Toetajad', faq: 'KKK', language: 'Keel', play: 'Mängi kohe',
    status: 'Nüüd varajases ligipääsus', headline: 'Alusta nullist.', headline2: 'Saa ropult rikkaks.',
    lead: 'Logu arvuti. Suur idee. Kahtlane moraal. Ehita oma firma, palka meeskond ja keera konkurentide päev korralikult tuksi.',
    discover: 'Millesse ma end mässin?', browser: 'Brauserimäng · Allalaadimist pole vaja · 18+', scroll: 'Äri jätkub allpool ↓',
    introKicker: '01 / Tutvustus', introTitle: 'Keldrist juhatusse.',
    introCopy: 'Tee klienditöid, too tooted turule ja kasvata oma pisikesest firmast impeerium. Siis otsusta, kui räpaselt mängida tahad.',
    buildTitle: 'Ehita see kuradi asi valmis.', buildCopy: 'Too tooted turule, võida kliente ja hoia serverid elus. Käive teeb tuju heaks. Palgapäeval on teised plaanid.',
    crewTitle: 'Oled boss. Saa hakkama.', crewCopy: 'Palka talente, uuri uuendusi ja koli suuremasse kontorisse. Su tiim vajab enamat kui motiveerivat plakatit.',
    dirtyTitle: 'Mängi veidi räpaselt.', dirtyCopy: 'Loo sündikaat, korralda salaoperatsioone ja keera rivaalidele käru. Turuosa on ilmselt isiklik asi.',
    screensKicker: '02 / Mängus', screensTitle: 'Vähem müügijuttu. Rohkem mängu.', screensCopy: 'Päris mängupildid arendusversioonidest. Täisvaate avamiseks vali ekraanipilt.',
    productsCaption: 'Too tooted turule. Kasseeri raha.', researchCaption: 'Täiusta oma ebaausat eelist.', syndicateCaption: 'Vii oma halvad ideed üle maailma.',
    productsAlt: 'Tootearendus ja päevane tulu mängus Syndicate Tycoon', researchAlt: 'Uurimisuuendused ja ettevõtte boonused', syndicateAlt: 'Sündikaadi luurevõrgustik ja maailmakaart',
    openProducts: 'Ava toodete ekraanipilt uuel vahelehel', openResearch: 'Ava uurimistöö ekraanipilt uuel vahelehel', openSyndicate: 'Ava sündikaadi ekraanipilt uuel vahelehel',
    donorsKicker: '03 / Toetajad', donorsTitle: 'Toida mängu. Ja arendajat.', donorsCopy: 'Naudid kaost? Annetused aitavad arendust ja servereid käigus hoida. Iga panus loeb. Kohta juhatuses kaasa ei saa.',
    donorsNote: 'Annetamine on vabatahtlik. See on toetus projektile, mitte mängusiseste hüvede ost.', donate: 'Toeta PayPalis', thanks: 'Kõigile toetajatele: te olete kuradi legendid.',
    faqKicker: '04 / Kasulik kraam', faqTitle: 'Enne kui sinust saab ärimagnaat.',
    q1: 'Mida tähendab varajane ligipääs?', a1: 'Saad juba mängida, samal ajal kui mäng edasi kasvab. Oodata on uusi võimalusi, tasakaalumuudatusi ja täiesti valel hetkel välja ilmuvaid vigu.',
    q2: 'Kus ma mängida saan?', a2: 'Otse brauseris, arvutis või telefonis. Ava mäng ja hakka pihta.',
    q3: 'Kas see on täiskasvanutele?', a3: 'Jah, 18+. Mängus on väljamõeldud kuritegevus, täiskasvanute huumor ja alastus. Ka ärinõuanded on üsna kahtlased.',
    q4: 'Tagasisidet või leidsid vea?', a4: 'Kasuta mängus olevaid tagasiside- ja tugivõimalusi. Kirjelda, mis juhtus ja mida parajasti tegid.',
    finalTitle: 'Su impeerium ei ehita end ise.', about: 'Projektist', privacy: 'Privaatsus', terms: 'Tingimused', top: 'Tagasi üles ↑'
  };
  const nodes = [...document.querySelectorAll('[data-i18n], [data-alt], [data-label]')];
  const originals = new Map(nodes.map(node => [node, { text: node.textContent, alt: node.getAttribute('alt'), label: node.getAttribute('aria-label') }]));
  const selector = document.getElementById('language');
  const englishTitle = document.title;
  const description = document.querySelector('meta[name="description"]');
  const englishDescription = description.content;
  const key = 'syndicate-website-lang';
  function apply(language) {
    const lang = language === 'et' ? 'et' : 'en';
    document.documentElement.lang = lang;
    selector.value = lang;
    for (const node of nodes) {
      const original = originals.get(node);
      if (node.dataset.i18n) node.textContent = lang === 'et' ? et[node.dataset.i18n] ?? original.text : original.text;
      if (node.dataset.alt) node.setAttribute('alt', lang === 'et' ? et[node.dataset.alt] : original.alt);
      if (node.dataset.label) node.setAttribute('aria-label', lang === 'et' ? et[node.dataset.label] : original.label ?? ({openProducts: 'Open products screenshot in a new tab', openResearch: 'Open research screenshot in a new tab', openSyndicate: 'Open syndicate screenshot in a new tab'})[node.dataset.label]);
    }
    document.title = lang === 'et' ? 'Syndicate Tycoon — Nüüd varajases ligipääsus' : englishTitle;
    description.content = lang === 'et' ? 'Alusta nullist. Saa ropult rikkaks. Ehita oma firma ja juhi sündikaati. Syndicate Tycoon on nüüd varajases ligipääsus. Mängi brauseris.' : englishDescription;
    document.querySelector('meta[property="og:title"]').content = document.title;
    document.querySelector('meta[property="og:description"]').content = description.content;
    try { localStorage.setItem(key, lang); } catch {}
  }
  let language = navigator.language.toLowerCase().startsWith('et') ? 'et' : 'en';
  try { language = localStorage.getItem(key) || language; } catch {}
  selector.addEventListener('change', () => apply(selector.value));
  document.getElementById('year').textContent = new Date().getFullYear();
  apply(language);
})();
