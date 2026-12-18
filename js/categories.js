/*
 * Kategorie obrazkowe: słówka z obrazkiem do nauki i treningu.
 *
 * Kategoria: { id, title, icon, color, kind, items }
 *   kind: 'emoji'  – obrazek to emoji
 *         'number' – obrazek to cyfra
 *         'color'  – obrazek to kolorowa plama (pic = kolor CSS)
 * Słowo: [włoski, polski, obrazek]
 *   - warianty poprawnej odpowiedzi oddzielamy ukośnikiem, jak w kursie
 *   - rzeczowniki podajemy z rodzajnikiem; w treningu brak rodzajnika
 *     jest akceptowany z przypomnieniem
 */
const CATEGORIES_RAW = [
  { id: 'liczby', title: 'Liczby', icon: '🔢', color: '#8e5bd0', kind: 'number', items: [
    ['uno', 'jeden', '1'], ['due', 'dwa', '2'], ['tre', 'trzy', '3'], ['quattro', 'cztery', '4'],
    ['cinque', 'pięć', '5'], ['sei', 'sześć', '6'], ['sette', 'siedem', '7'], ['otto', 'osiem', '8'],
    ['nove', 'dziewięć', '9'], ['dieci', 'dziesięć', '10'], ['undici', 'jedenaście', '11'],
    ['dodici', 'dwanaście', '12'], ['tredici', 'trzynaście', '13'], ['quattordici', 'czternaście', '14'],
    ['quindici', 'piętnaście', '15'], ['sedici', 'szesnaście', '16'], ['diciassette', 'siedemnaście', '17'],
    ['diciotto', 'osiemnaście', '18'], ['diciannove', 'dziewiętnaście', '19'], ['venti', 'dwadzieścia', '20'],
    ['trenta', 'trzydzieści', '30'], ['quaranta', 'czterdzieści', '40'], ['cinquanta', 'pięćdziesiąt', '50'],
    ['sessanta', 'sześćdziesiąt', '60'], ['settanta', 'siedemdziesiąt', '70'], ['ottanta', 'osiemdziesiąt', '80'],
    ['novanta', 'dziewięćdziesiąt', '90'], ['cento', 'sto', '100'], ['mille', 'tysiąc', '1000'],
    ['un milione', 'milion', '1000000'],
  ] },
  { id: 'kolory', title: 'Kolory', icon: '🎨', color: '#e0457b', kind: 'color', items: [
    ['rosso', 'czerwony', '#d62828'], ['arancione', 'pomarańczowy', '#f77f00'], ['giallo', 'żółty', '#fcbf49'],
    ['verde', 'zielony', '#2a9d4b'], ['blu', 'niebieski/granatowy', '#1d4ed8'], ['azzurro', 'błękitny/jasnoniebieski', '#5ec8f2'],
    ['viola', 'fioletowy', '#7b2cbf'], ['rosa', 'różowy', '#f4a6c6'], ['marrone', 'brązowy', '#7f4f24'],
    ['nero', 'czarny', '#111111'], ['bianco', 'biały', '#ffffff'], ['grigio', 'szary', '#8d99ae'],
  ] },
  { id: 'owoce', title: 'Owoce', icon: '🍎', color: '#d64045', kind: 'emoji', items: [
    ['la mela', 'jabłko', '🍎'], ['la pera', 'gruszka', '🍐'], ['la banana', 'banan', '🍌'],
    ["l'arancia", 'pomarańcza', '🍊'], ['il limone', 'cytryna', '🍋'], ["l'uva", 'winogrona/winogrono', '🍇'],
    ['la fragola', 'truskawka', '🍓'], ['la ciliegia', 'wiśnia/czereśnia', '🍒'], ['la pesca', 'brzoskwinia', '🍑'],
    ["l'anguria", 'arbuz', '🍉'], ["l'ananas", 'ananas', '🍍'], ['il mango', 'mango', '🥭'],
    ['il kiwi', 'kiwi', '🥝'], ['il melone', 'melon', '🍈'], ['il cocco', 'kokos', '🥥'],
  ] },
  { id: 'warzywa', title: 'Warzywa', icon: '🥕', color: '#e07a1f', kind: 'emoji', items: [
    ['la carota', 'marchewka', '🥕'], ['il pomodoro', 'pomidor', '🍅'], ['la patata', 'ziemniak', '🥔'],
    ['la cipolla', 'cebula', '🧅'], ["l'aglio", 'czosnek', '🧄'], ['il cetriolo', 'ogórek', '🥒'],
    ['la melanzana', 'bakłażan', '🍆'], ['il peperone', 'papryka', '🫑'], ['il broccolo', 'brokuł', '🥦'],
    ['il mais', 'kukurydza', '🌽'], ['la lattuga', 'sałata', '🥬'], ['il fungo', 'grzyb', '🍄'],
    ['il peperoncino', 'papryczka chili/chili', '🌶️'],
  ] },
  { id: 'zwierzeta', title: 'Zwierzęta', icon: '🐶', color: '#3f8f3f', kind: 'emoji', items: [
    ['il cane', 'pies', '🐶'], ['il gatto', 'kot', '🐱'], ['il cavallo', 'koń', '🐴'], ['la mucca', 'krowa', '🐄'],
    ['il maiale', 'świnia', '🐷'], ['la pecora', 'owca', '🐑'], ['il topo', 'mysz', '🐭'], ['il coniglio', 'królik', '🐰'],
    ["l'uccello", 'ptak', '🐦'], ['il pesce', 'ryba', '🐟'], ["l'orso", 'niedźwiedź', '🐻'], ['il leone', 'lew', '🦁'],
    ['la tigre', 'tygrys', '🐯'], ["l'elefante", 'słoń', '🐘'], ['la scimmia', 'małpa', '🐒'], ['la volpe', 'lis', '🦊'],
    ['il lupo', 'wilk', '🐺'], ['la gallina', 'kura', '🐔'], ["l'ape", 'pszczoła', '🐝'], ['la farfalla', 'motyl', '🦋'],
  ] },
  { id: 'rodzina', title: 'Rodzina', icon: '👶', color: '#d6456b', kind: 'emoji', items: [
    ['la famiglia', 'rodzina', '👨👩👧'], ['la mamma', 'mama', '👩'], ['il papà', 'tata', '👨'], ['la nonna', 'babcia', '👵'],
    ['il nonno', 'dziadek', '👴'], ['il neonato', 'niemowlę/noworodek', '👶'], ['il ragazzo', 'chłopiec/chłopak', '👦'], ['la ragazza', 'dziewczynka/dziewczyna', '👧'],
    ['i fratelli', 'rodzeństwo/bracia', '👦👧'], ['la coppia', 'para', '👫'], ['lo sposo', 'pan młody', '🤵'], ['la sposa', 'panna młoda', '👰'],
    ['incinta', 'w ciąży', '🤰'],
  ] },
  { id: 'jedzenie', title: 'Jedzenie i napoje', icon: '🍝', color: '#c2410c', kind: 'emoji', items: [
    ['il pane', 'chleb', '🍞'], ['il formaggio', 'ser', '🧀'], ["l'uovo", 'jajko', '🥚'], ['la pizza', 'pizza', '🍕'],
    ['la pasta', 'makaron', '🍝'], ['il gelato', 'lody', '🍦'], ['la torta', 'tort/ciasto', '🎂'], ['il cornetto', 'rogalik/croissant', '🥐'],
    ['il riso', 'ryż', '🍚'], ['la carne', 'mięso', '🥩'], ['il caffè', 'kawa', '☕'], ['il tè', 'herbata', '🍵'],
    ['il latte', 'mleko', '🥛'], ["l'acqua", 'woda', '💧'], ['il vino', 'wino', '🍷'], ['la birra', 'piwo', '🍺'],
  ] },
  // Kategoria ze zwrotami: w treningu obok obrazka pokazujemy polskie zdanie,
  // a podpowiedź odsłania całe słowa (phrases: true).
  { id: 'restauracja', title: 'W restauracji', icon: '🍽️', color: '#9e2a2b', kind: 'emoji', phrases: true, items: [
    ['Vorrei prenotare un tavolo.', 'Chciałbym zarezerwować stolik./Chciałabym zarezerwować stolik.', '📞'],
    ['Un tavolo per due, per favore.', 'Stolik dla dwóch osób, proszę./Stolik dla dwóch, proszę.', '👫'],
    ['Avete un tavolo libero?', 'Czy macie wolny stolik?/Macie wolny stolik?', '🪑'],
    ['Il menù, per favore.', 'Menu, proszę./Poproszę menu./Karta, proszę.', '📋'],
    ['Che cosa ci consiglia?', 'Co nam Pan poleca?/Co nam Pani poleca?/Co Pan poleca?', '👨‍🍳'],
    ['Vorrei ordinare.', 'Chciałbym zamówić./Chciałabym zamówić.', '📝'],
    ['Per me una pizza margherita.', 'Dla mnie pizza margherita./Dla mnie pizzę margheritę.', '🍕'],
    ["Da bere, un'acqua naturale.", 'Do picia woda niegazowana./Do picia wodę niegazowaną.', '💧'],
    ['Un bicchiere di vino rosso.', 'Kieliszek czerwonego wina.', '🍷'],
    ['Sono vegetariano./Sono vegetariana.', 'Jestem wegetarianinem./Jestem wegetarianką.', '🥗'],
    ['Sono allergico alle noci./Sono allergica alle noci.', 'Mam alergię na orzechy./Jestem uczulony na orzechy.', '🥜'],
    ['È molto buono!', 'To jest bardzo dobre!/Bardzo smaczne!/Bardzo dobre!', '😋'],
    ['Buon appetito!', 'Smacznego!', '🍝'],
    ['Il conto, per favore.', 'Rachunek, proszę./Poproszę rachunek.', '🧾'],
    ['Posso pagare con la carta?', 'Czy mogę zapłacić kartą?/Mogę zapłacić kartą?', '💳'],
    ['Possiamo pagare separatamente?', 'Czy możemy zapłacić osobno?/Możemy zapłacić osobno?', '👥'],
    ['Il resto è per Lei.', 'Reszta dla Pana./Reszta dla Pani./Reszty nie trzeba.', '💶'],
    ["Dov'è il bagno?", 'Gdzie jest toaleta?/Gdzie jest łazienka?', '🚻'],
  ] },
  { id: 'kuchnia', title: 'Kuchnia', icon: '🍳', color: '#a15c07', kind: 'emoji', items: [
    ['la padella', 'patelnia', '🍳'], ['la pentola', 'garnek', '🍲'], ['il coltello', 'nóż', '🔪'], ['la forchetta', 'widelec', '🍴'],
    ['il cucchiaio', 'łyżka', '🥄'], ['il piatto', 'talerz', '🍽️'], ['la ciotola', 'miska', '🥣'], ['il bicchiere', 'szklanka/kieliszek', '🥃'],
    ['la tazza', 'filiżanka/kubek', '☕'], ['la teiera', 'czajniczek/dzbanek do herbaty', '🫖'], ['la bottiglia', 'butelka', '🍾'], ['il sale', 'sól', '🧂'],
    ['la spugna', 'gąbka', '🧽'], ['il cestino', 'koszyk', '🧺'],
  ] },
  { id: 'ubrania', title: 'Ubrania', icon: '👕', color: '#c11574', kind: 'emoji', items: [
    ['la maglietta', 'koszulka/t-shirt', '👕'], ['i pantaloni', 'spodnie', '👖'], ['il vestito', 'sukienka', '👗'],
    ['la camicia', 'koszula', '👔'], ['la giacca', 'kurtka/płaszcz', '🧥'], ['le scarpe', 'buty', '👞'],
    ['gli stivali', 'kozaki/buty z cholewami', '👢'], ['il cappello', 'kapelusz', '🎩'], ['il berretto', 'czapka z daszkiem/czapka', '🧢'],
    ['la sciarpa', 'szalik', '🧣'], ['i guanti', 'rękawiczki', '🧤'], ['le calze', 'skarpetki', '🧦'],
    ['gli occhiali', 'okulary', '👓'], ['la borsa', 'torebka/torba', '👜'], ["l'ombrello", 'parasol', '☂️'],
  ] },
  { id: 'cialo', title: 'Ciało', icon: '👂', color: '#d92d20', kind: 'emoji', items: [
    ["l'occhio", 'oko', '👁️'], ["l'orecchio", 'ucho', '👂'], ['il naso', 'nos', '👃'], ['la bocca', 'usta', '👄'],
    ['il dente', 'ząb', '🦷'], ['la lingua', 'język', '👅'], ['la mano', 'dłoń/ręka', '✋'], ['il piede', 'stopa', '🦶'],
    ['la gamba', 'noga', '🦵'], ['il braccio', 'ręka/ramię', '💪'], ['il cuore', 'serce', '❤️'], ['il cervello', 'mózg', '🧠'],
  ] },
  { id: 'uczucia', title: 'Uczucia', icon: '😊', color: '#ca8504', kind: 'emoji', items: [
    ['felice', 'szczęśliwy/szczęśliwa', '😊'], ['triste', 'smutny/smutna', '😢'], ['arrabbiato/arrabbiata', 'zły/zła/rozzłoszczony/rozzłoszczona', '😠'],
    ['stanco/stanca', 'zmęczony/zmęczona', '😴'], ['sorpreso/sorpresa', 'zaskoczony/zaskoczona', '😮'], ['spaventato/spaventata', 'przestraszony/przestraszona', '😱'],
    ['innamorato/innamorata', 'zakochany/zakochana', '😍'], ['annoiato/annoiata', 'znudzony/znudzona', '🥱'], ['malato/malata', 'chory/chora', '🤒'],
    ['preoccupato/preoccupata', 'zmartwiony/zmartwiona', '😟'], ['calmo/calma', 'spokojny/spokojna', '😌'], ['confuso/confusa', 'zdezorientowany/zdezorientowana/zmieszany', '😕'],
  ] },
  { id: 'dom', title: 'Dom', icon: '🏠', color: '#b54708', kind: 'emoji', items: [
    ['la casa', 'dom', '🏠'], ['la porta', 'drzwi', '🚪'], ['la finestra', 'okno', '🪟'], ['il letto', 'łóżko', '🛏️'],
    ['la sedia', 'krzesło', '🪑'], ['il divano', 'kanapa/sofa', '🛋️'], ['la doccia', 'prysznic', '🚿'], ['la vasca da bagno', 'wanna', '🛁'],
    ['il water', 'toaleta/sedes', '🚽'], ['la chiave', 'klucz', '🔑'], ['la lampadina', 'żarówka', '💡'], ['lo specchio', 'lustro', '🪞'],
    ["l'orologio", 'zegar/zegarek', '⏰'], ['il telefono', 'telefon', '📱'], ['il computer', 'komputer', '💻'], ['la televisione', 'telewizor/telewizja', '📺'],
  ] },
  { id: 'transport', title: 'Transport', icon: '🚗', color: '#1e88b6', kind: 'emoji', items: [
    ['la macchina', 'samochód', '🚗'], ["l'autobus", 'autobus', '🚌'], ['il treno', 'pociąg', '🚆'], ["l'aereo", 'samolot', '✈️'],
    ['la bicicletta', 'rower', '🚲'], ['la moto', 'motocykl/motor', '🏍️'], ['la nave', 'statek', '🚢'], ['la barca', 'łódź/łódka', '⛵'],
    ['il taxi', 'taksówka', '🚕'], ['il camion', 'ciężarówka', '🚚'], ['la metropolitana', 'metro', '🚇'], ["l'elicottero", 'helikopter/śmigłowiec', '🚁'],
    ['il tram', 'tramwaj', '🚋'],
  ] },
  { id: 'miasto', title: 'Miasto', icon: '🏙️', color: '#475467', kind: 'emoji', items: [
    ['la scuola', 'szkoła', '🏫'], ["l'ospedale", 'szpital', '🏥'], ['la banca', 'bank', '🏦'], ["l'albergo", 'hotel', '🏨'],
    ['la chiesa', 'kościół', '⛪'], ['il negozio', 'sklep', '🏪'], ['il supermercato', 'supermarket', '🛒'], ["l'ufficio postale", 'poczta', '🏤'],
    ['il castello', 'zamek', '🏰'], ['lo stadio', 'stadion', '🏟️'], ['la stazione', 'dworzec/stacja', '🚉'], ["l'aeroporto", 'lotnisko', '🛫'],
    ['il museo', 'muzeum', '🏛️'], ['il parco', 'park', '🏞️'], ['la fontana', 'fontanna', '⛲'], ['il ponte', 'most', '🌉'],
    ['la farmacia', 'apteka', '💊'], ['il semaforo', 'światła/sygnalizacja świetlna', '🚦'],
  ] },
  { id: 'dworzec', title: 'Na dworcu', icon: '🚉', color: '#175cd3', kind: 'emoji', phrases: true, items: [
    ["Dov'è la biglietteria?", 'Gdzie jest kasa biletowa?/Gdzie jest kasa?', '🎫'],
    ['Un biglietto per Roma, per favore.', 'Bilet do Rzymu, proszę./Poproszę bilet do Rzymu.', '🎟️'],
    ['Andata e ritorno.', 'W obie strony./Tam i z powrotem.', '🔁'],
    ['Solo andata.', 'W jedną stronę./Tylko w jedną stronę.', '➡️'],
    ['Quanto costa il biglietto?', 'Ile kosztuje bilet?', '💶'],
    ['A che ora parte il treno?', 'O której odjeżdża pociąg?', '🕒'],
    ['A che ora arriva il treno a Milano?', 'O której pociąg przyjeżdża do Mediolanu?', '🏁'],
    ['Da quale binario parte?', 'Z którego peronu odjeżdża?', '🚉'],
    ['Il treno è in ritardo.', 'Pociąg jest opóźniony./Pociąg ma opóźnienie.', '⏳'],
    ['Il treno è cancellato.', 'Pociąg jest odwołany./Pociąg został odwołany.', '❌'],
    ['Devo cambiare treno?', 'Czy muszę się przesiadać?/Czy muszę zmienić pociąg?', '🔄'],
    ['Questo posto è libero?', 'Czy to miejsce jest wolne?', '💺'],
    ['Devo convalidare il biglietto?', 'Czy muszę skasować bilet?', '✅'],
    ["Dov'è il deposito bagagli?", 'Gdzie jest przechowalnia bagażu?', '🧳'],
    ['Quando parte il prossimo treno per Firenze?', 'Kiedy odjeżdża następny pociąg do Florencji?', '🚆'],
    ["Dove posso prendere l'autobus?", 'Gdzie mogę złapać autobus?/Skąd odjeżdża autobus?', '🚌'],
  ] },
  { id: 'hotel', title: 'W hotelu', icon: '🏨', color: '#6941c6', kind: 'emoji', phrases: true, items: [
    ['Ho una prenotazione.', 'Mam rezerwację.', '📋'],
    ['Vorrei una camera singola.', 'Chciałbym pokój jednoosobowy./Chciałabym pokój jednoosobowy.', '🛏️'],
    ['Vorrei una camera doppia.', 'Chciałbym pokój dwuosobowy./Chciałabym pokój dwuosobowy.', '👥'],
    ['Per quante notti?', 'Na ile nocy?', '🌙'],
    ['Per tre notti.', 'Na trzy noce.', '3️⃣'],
    ['La colazione è inclusa?', 'Czy śniadanie jest wliczone w cenę?/Czy śniadanie jest w cenie?', '🥐'],
    ["A che ora è la colazione?", 'O której jest śniadanie?', '⏰'],
    ['Ecco il mio passaporto.', 'Oto mój paszport.', '🛂'],
    ["Qual è la password del Wi-Fi?", 'Jakie jest hasło do Wi-Fi?', '📶'],
    ['Posso avere la chiave?', 'Czy mogę dostać klucz?/Poproszę klucz.', '🔑'],
    ["L'aria condizionata non funziona.", 'Klimatyzacja nie działa.', '❄️'],
    ["Non c'è acqua calda.", 'Nie ma ciepłej wody.', '🚿'],
    ['A che ora devo lasciare la camera?', 'O której muszę zwolnić pokój?', '🚪'],
    ['Posso lasciare qui i bagagli?', 'Czy mogę zostawić tu bagaż?', '🧳'],
    ['Può chiamarmi un taxi?', 'Czy może Pan zamówić mi taksówkę?/Czy może Pani zamówić mi taksówkę?', '🚕'],
    ["C'è un ascensore?", 'Czy jest winda?', '🛗'],
  ] },
  { id: 'pogoda', title: 'Pogoda', icon: '🌦️', color: '#0086c9', kind: 'emoji', items: [
    ['il sole', 'słońce', '☀️'], ['la pioggia', 'deszcz', '🌧️'], ['la neve', 'śnieg', '❄️'], ['la nuvola', 'chmura', '☁️'],
    ['il vento', 'wiatr', '💨'], ["l'arcobaleno", 'tęcza', '🌈'], ['il fulmine', 'piorun/błyskawica', '⚡'], ['il temporale', 'burza', '⛈️'],
    ['la nebbia', 'mgła', '🌫️'], ['il ghiaccio', 'lód', '🧊'], ['il caldo', 'upał/gorąco', '🥵'], ['il freddo', 'zimno/mróz', '🥶'],
    ['il tornado', 'tornado/trąba powietrzna', '🌪️'], ['il termometro', 'termometr', '🌡️'], ['il pupazzo di neve', 'bałwan', '⛄'],
  ] },
  { id: 'natura', title: 'Natura', icon: '🌳', color: '#16a34a', kind: 'emoji', items: [
    ['la luna', 'księżyc', '🌙'], ['la stella', 'gwiazda', '⭐'], ['la terra', 'Ziemia/ziemia', '🌍'], ['il fiore', 'kwiat', '🌸'],
    ["l'albero", 'drzewo', '🌳'], ['la foglia', 'liść', '🍁'], ['il cactus', 'kaktus', '🌵'], ['il mare', 'morze', '🌊'],
    ['la montagna', 'góra', '⛰️'], ['il vulcano', 'wulkan', '🌋'], ["l'isola", 'wyspa', '🏝️'], ['il deserto', 'pustynia', '🏜️'],
    ['la roccia', 'skała/kamień', '🪨'], ['il fuoco', 'ogień', '🔥'],
  ] },
  { id: 'zawody', title: 'Zawody', icon: '👨‍🍳', color: '#344054', kind: 'emoji', items: [
    ['il medico', 'lekarz', '👨‍⚕️'], ['il cuoco', 'kucharz', '👨‍🍳'], ['il poliziotto', 'policjant', '👮'], ['il pompiere', 'strażak', '👨‍🚒'],
    ["l'insegnante", 'nauczyciel/nauczycielka', '👨‍🏫'], ['il contadino', 'rolnik', '👨‍🌾'], ['il pilota', 'pilot', '👨‍✈️'], ["l'astronauta", 'astronauta', '👨‍🚀'],
    ['il meccanico', 'mechanik', '👨‍🔧'], ['il cantante', 'piosenkarz/śpiewak', '👨‍🎤'], ['il pittore', 'malarz', '👨‍🎨'], ['lo scienziato', 'naukowiec', '👨‍🔬'],
  ] },
  { id: 'sport', title: 'Sport', icon: '⚽', color: '#099250', kind: 'emoji', items: [
    ['il calcio', 'piłka nożna', '⚽'], ['il tennis', 'tenis', '🎾'], ['la pallacanestro', 'koszykówka', '🏀'], ['la pallavolo', 'siatkówka', '🏐'],
    ['il nuoto', 'pływanie', '🏊'], ['la corsa', 'bieganie/bieg', '🏃'], ['lo sci', 'narciarstwo/narty', '⛷️'], ['il ciclismo', 'kolarstwo', '🚴'],
    ['il pugilato', 'boks', '🥊'], ['il golf', 'golf', '⛳'], ['lo yoga', 'joga', '🧘'],
  ] },
  { id: 'szkola', title: 'Szkoła i biuro', icon: '✏️', color: '#4e5ba6', kind: 'emoji', items: [
    ['la penna', 'długopis', '🖊️'], ['la matita', 'ołówek', '✏️'], ['il libro', 'książka', '📕'], ['il quaderno', 'zeszyt', '📓'],
    ['le forbici', 'nożyczki', '✂️'], ['lo zaino', 'plecak', '🎒'], ['il righello', 'linijka', '📏'], ['la lettera', 'list', '✉️'],
    ['il calendario', 'kalendarz', '📅'], ['la mappa', 'mapa', '🗺️'], ['la puntina', 'pinezka', '📌'], ['il pennello', 'pędzel', '🖌️'],
  ] },
  { id: 'swieta', title: 'Święta i uroczystości', icon: '🎄', color: '#b42318', kind: 'emoji', items: [
    ['il Natale', 'Boże Narodzenie', '🎄'], ['Babbo Natale', 'Święty Mikołaj/Mikołaj', '🎅'], ['il regalo', 'prezent', '🎁'], ['la candela', 'świeca/świeczka', '🕯️'],
    ["l'angelo", 'anioł', '👼'], ['la campana', 'dzwon/dzwonek', '🔔'], ['la Pasqua', 'Wielkanoc', '🐣'], ['il compleanno', 'urodziny', '🎂'],
    ['il palloncino', 'balon/balonik', '🎈'], ['la festa', 'impreza/przyjęcie', '🎉'], ["i fuochi d'artificio", 'fajerwerki/sztuczne ognie', '🎆'], ['il brindisi', 'toast', '🥂'],
    ['il biglietto di auguri', 'kartka z życzeniami', '💌'], ['la maschera', 'maska', '🎭'], ['la zucca', 'dynia', '🎃'],
  ] },
  { id: 'muzyka', title: 'Muzyka', icon: '🎸', color: '#7a2e98', kind: 'emoji', items: [
    ['la chitarra', 'gitara', '🎸'], ['il pianoforte', 'fortepian/pianino', '🎹'], ['il violino', 'skrzypce', '🎻'], ['la batteria', 'perkusja', '🥁'],
    ['la tromba', 'trąbka', '🎺'], ['il sassofono', 'saksofon', '🎷'], ['la fisarmonica', 'akordeon', '🪗'], ['il microfono', 'mikrofon', '🎤'],
    ['le cuffie', 'słuchawki', '🎧'], ['la radio', 'radio', '📻'], ['la musica', 'muzyka', '🎵'],
  ] },
];

const CATEGORIES = CATEGORIES_RAW.map(c => ({
  ...c,
  items: c.items.map(([it, pl, pic]) => ({ it, pl, pic, key: 'k:' + c.id + ':' + it.toLowerCase() })),
}));
