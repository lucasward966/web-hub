const stories = [
  [
    "lake",
    "Podróże",
    "Włoskie Alpy",
    "Dwa dni nad jeziorem w Dolomitach. Jak zaplanować weekend, żeby naprawdę odpocząć?",
    "Marta Zaleska",
    "O szóstej rano na pomoście słychać tylko kroki i uderzenia wody o burty łódek. Pierwszą godzinę nad jeziorem warto zostawić pustą w kalendarzu.",
    "Na dwie noce wybierz jedną miejscowość z dojściem do brzegu. Pierwszego dnia obejdź najbliższą zatokę i znajdź miejsce na poranną kawę. Sprawdź na miejscu dostępność szlaków i godziny powrotnego autobusu, zwłaszcza poza sezonem.",
    "Drugiego dnia wybierz jeden punkt widokowy. Jeśli chmury zasłonią szczyty, wróć na pomost z książką. Najbardziej pamiętam właśnie to popołudnie, kiedy przez dwie godziny patrzyłam, jak z odbicia gór zostają na wodzie cienkie kreski."
  ],
  [
    "coffee",
    "Kuchnia",
    "Rytuały",
    "Jak zaparzyć kawę w domu? Trzy drobiazgi, które zmieniają smak poranka",
    "Jan Milewski",
    "Woda, grubość mielenia i czas parzenia. Przy kolejnej filiżance zmień tylko jedną z tych rzeczy.",
    "Zacznij od 15 g świeżo zmielonej kawy na 250 ml wody. Przelej papierowy filtr gorącą wodą i opróżnij dzbanek. Wsyp kawę, zwilż ją 45 ml wody i odczekaj pół minuty.",
    "Resztę wody dolewaj w dwóch porcjach. Spróbuj naparu, gdy trochę ostygnie. Przy cierpkim finiszu spróbuj grubszego mielenia, przy wodnistym smaku drobniejszego. Zapisz proporcje na opakowaniu."
  ],
  [
    "woods",
    "Natura",
    "Blisko domu",
    "Las tuż za miastem. Jak znaleźć własną trasę na niedzielny spacer?",
    "Ewa Lis",
    "Na mapie zacznij od przystanku, do którego łatwo dotrzeć także w niedzielę.",
    "Poszukaj krótkiej pętli po oznakowanych ścieżkach. Dobrze, gdy w połowie trasy można skręcić w stronę przystanku i skrócić spacer. Sprawdź komunikaty nadleśnictwa przed wyjściem.",
    "Przy pierwszym przejściu zanotuj, gdzie po deszczu stoi woda i na której polanie po południu jest jeszcze słońce. Wiosną wróć w to samo miejsce i posłuchaj, jak zmienił się las."
  ],
  [
    "room",
    "Wnętrza",
    "Światło w domu",
    "Gdzie postawić fotel? Jeden dzień obserwacji może zmienić cały salon",
    "Iga Bielska",
    "Przez jeden dzień fotografuj ten sam pokój co trzy godziny. Na zdjęciach zobaczysz, w której części mieszkania naprawdę chcesz spędzać czas.",
    "Zaznacz taśmą na podłodze, dokąd dociera światło rano i po południu. Usiądź tam, gdzie zwykle czytasz. Czy kartkę zasłania cień twojej głowy? Czasem wystarczy obrócić fotel o ćwierć obrotu.",
    "Przez tydzień zostaw nowy układ. Wieczorem postaw obok fotela lampę z ruchomym kloszem. Jeśli nadal odkładasz kubek na podłogę, do kompletu brakuje małego stolika."
  ],
  [
    "bread",
    "Kuchnia",
    "Domowa piekarnia",
    "Co zrobić z wczorajszym chlebem? Pomysł na ciepłą kolację",
    "Jan Milewski",
    "Grube kromki na zakwasie świetnie trzymają sok z pieczonych pomidorów.",
    "Przekrój garść pomidorków, skrop oliwą, dodaj czosnek i piecz w 200°C przez około 20 minut. W tym czasie zrumień kromki na suchej patelni.",
    "Rozgnieć na grzankach miękki czosnek. Dodaj pomidory i łyżkę ricotty, a na koniec polej sokiem z blachy. Podaj od razu, póki brzegi są chrupiące."
  ],
  [
    "book",
    "Kultura",
    "Czytelnia",
    "Znów czytam w tramwaju. Jak wróciłam do książek po latach przerwy",
    "Lena Nowak",
    "Pierwszą powieść nosiłam w torbie przez miesiąc. Otworzyłam ją dopiero w tramwaju, kiedy rozładował mi się telefon.",
    "Potem w bibliotece wybrałam zbiór krótkich opowiadań. Jedna historia mieściła się między pętlą a mostem. Do zakładki dopisywałam ołówkiem nazwę przystanku.",
    "Po kilku tygodniach miałam własną mapę lektur. Na rondzie wciąż przypomina mi się opowiadanie o dziewczynie, która zgubiła klucze w obcym mieście."
  ],
  [
    "plants",
    "Wnętrza",
    "Zielony parapet",
    "Zanim przesadzisz rośliny, zajrzyj pod doniczkę",
    "Iga Bielska",
    "Korzenie wystające przez otwór w dnie to dobry powód, by przyjrzeć się bryle korzeniowej.",
    "Delikatnie wysuń roślinę z pojemnika. Jeśli korzenie ciasno oplatają ziemię, przygotuj doniczkę o kilka centymetrów szerszą, z odpływem na spodzie.",
    "Dobierz podłoże do gatunku. Posadź roślinę na tej samej głębokości i zapisz datę na kawałku taśmy przyklejonej do osłonki."
  ],
  [
    "train",
    "Podróże",
    "Koleją",
    "Krótka podróż bez samochodu. Plan wycieczki układam od powrotu",
    "Marta Zaleska",
    "W sobotnim rozkładzie szukam najpierw przedostatniego pociągu do domu. Ostatni zostawiam w rezerwie.",
    "Na mapie rysuję okrąg wokół dworca. W promieniu półgodzinnego spaceru szukam targu, muzeum albo rzeki. Wybieram jedno miejsce na początek.",
    "Przed wyjazdem zapisuję rozkład w telefonie. W drodze powrotnej siadam po drugiej stronie wagonu, żeby zobaczyć inny kawałek tej samej trasy."
  ],
  [
    "sea",
    "Natura",
    "Nad Bałtykiem",
    "Plaża poza sezonem. Co widać na piasku po odpływie fali?",
    "Ewa Lis",
    "Na granicy mokrego piasku zostają drobne muszle, kawałki drewna i splątane nitki glonów.",
    "Wybierz krótki odcinek brzegu i przyjrzyj się liniom, które rysuje woda. W zagłębieniach po kamykach zbiera się ciemniejszy, cięższy piasek.",
    "Zrób zdjęcie z poziomu ziemi. Kiedy w kadrze zabraknie horyzontu, drobne żłobienia zaczną przypominać koryta rzek oglądane z samolotu."
  ],
  [
    "table",
    "Relacje",
    "Przy stole",
    "Jak zaprosić przyjaciół na obiad i spędzić z nimi całe popołudnie",
    "Lena Nowak",
    "Zaczęło się od prostego pytania przy deserze. Dlaczego gospodyni przez cały obiad stoi w kuchni?",
    "Teraz na środku stołu stawiam duże naczynie z pieczonymi warzywami, miskę kaszy i sos w dzbanku. Każdy nakłada sobie porcję, a ja siadam razem z gośćmi.",
    "Ktoś przynosi ciasto, ktoś inny układa kwiaty w słoikach. Naczynia czekają do wieczora. Najdłuższe rozmowy prowadzi się przy ostatniej szklance herbaty."
  ]
];
const one = selector => document.querySelector(selector);
const menu = one('#menu');
function closeMenu() { menu.setAttribute('aria-expanded', 'false'); }
menu.onclick = () => menu.setAttribute('aria-expanded', menu.getAttribute('aria-expanded') !== 'true');
document.addEventListener('click', event => {
  if (!menu.contains(event.target)) closeMenu();
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape') closeMenu();
});

const pager = one('.pager');
if (pager) {
  let index = 0;
  const lead = one('.lead a');
  pager.querySelectorAll('button').forEach((button, direction) => {
    button.onclick = () => {
      index = (index + (direction ? 1 : 2)) % 3;
      const [id,,label,title,author] = stories[index];
      lead.dataset.story = id;
      lead.href = 'explore.html#' + id;
      lead.querySelector('h3').innerHTML = '<span>' + label + ' |</span> ' + title;
      lead.querySelector('small').textContent = author;
      lead.querySelector('img').src = './_assets/' + id + '.svg';
      pager.querySelector('span').textContent = '0' + (index + 1) + ' / 03';
    };
  });
}

const query = one('#query');
const dialog = one('dialog');
const fragment = () => {
  try { return decodeURIComponent(location.hash.slice(1)); } catch { return ''; }
};
if (query) {
  const tabs = Array.from(document.querySelectorAll('[data-cat]'));
  const items = document.querySelectorAll('.grid article');
  const home = document.body.classList.contains('index');
  const fold = value => value.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replaceAll('ł','l');
  let category = 'Wszystkie';
  function filter() {
    const term = fold(query.value.trim());
    let count = 0;
    tabs.forEach(tab => tab.setAttribute('aria-pressed', tab.dataset.cat === category));
    items.forEach((card,i) => {
      const match = category === 'Wszystkie' || stories[i][1] === category;
      const featured = !home || term || category !== 'Wszystkie' || [7,8,9].includes(i);
      card.hidden = !(featured && match && fold(stories[i].slice(1).join(' ')).includes(term));
      if (!card.hidden) count++;
    });
    one('.catalog [role=status]').textContent = count ? 'Liczba artykułów: ' + count : 'Brak wyników. Zmień dział lub wpisz inne słowo.';
  }
  query.oninput = filter;
  tabs.forEach(tab => tab.onclick = () => {
    category = tab.dataset.cat;
    filter();
    if (!home) history.replaceState(null,'','#' + category);
  });
  const reader = one('dialog div');
  let previous = '';
  function route() {
    const hash = fragment();
    const story = stories.find(row => row[0] === hash);
    if (story) {
      const [id,,label,title,author,...paragraphs] = story;
      reader.innerHTML = '<h3 id="headline"><span>' + label + ' |</span> ' + title + '</h3><small>' + author + '</small><img alt="" src="./_assets/' + id + '.svg">' + paragraphs.map(p => '<p>' + p + '</p>').join('');
      if (!dialog.open) dialog.showModal();
      dialog.scrollTop = 0;
      return;
    }
    if (dialog.open) dialog.close();
    if (tabs.some(tab => tab.dataset.cat === hash)) {
      category = hash;
      query.value = '';
      one('.catalog').scrollIntoView({block:'start'});
    }
    if (hash === 'query') {
      category = 'Wszystkie';
      query.focus();
    }
    filter();
  }
  document.querySelectorAll('[data-story]').forEach(link => link.onclick = event => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    previous = location.hash;
    location.hash = link.dataset.story;
  });
  dialog.querySelector('button').onclick = () => dialog.close();
  dialog.onclick = event => {
    if (event.target === dialog) {
      const box = dialog.getBoundingClientRect();
      if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) dialog.close();
    }
  };
  dialog.onclose = () => {
    if (stories.some(row => row[0] === fragment())) history.replaceState(null,'',location.pathname + location.search + previous);
  };
  window.addEventListener('hashchange', route);
  route();
}
const form = one('.budget form');
if (form) {
  const money = new Intl.NumberFormat('pl-PL',{style:'currency',currency:'PLN'});
  function calculate() {
    const [people,nights,room,travel,food] = Array.from(form.elements,field => field.valueAsNumber);
    const total = nights * room + travel + people * food * (nights + 1);
    one('output').value = form.checkValidity() && Number.isFinite(total)
      ? money.format(total) + ' razem · ' + money.format(total / people) + ' na osobę'
      : 'Sprawdź wartości w formularzu.';
  }
  form.oninput = calculate;
  form.onsubmit = event => event.preventDefault();
  calculate();
}
