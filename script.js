// Předdefinovaná sada kartiček s pojmy z dokumentu "Politologie a mezinárodní vztahy"
let flashcards = [
    { 
        question: "Volební právo (oprávnění volit a být volen):", 
        answer: "-Lze v demokratické společnosti omezit pouze několika málo podmínkami (věk, občanství, příčetnost).<br>-Zahrnuje aktivní volební právo, jakožto právo volit." 
    },
    { 
        question: "Evropská komise:", 
        answer: "-Má (až na drobné výjimky) monopolní pravomoc předkládat návrhy legislativních aktů EU.<br>-Má pravomoc přijímat odvozené akty a jiná rozhodnutí.<br>" 
    },
    { 
        question: "Mezi funkce zájmových skupin patří:", 
        answer: "-Artikulace zájmu<br>-Politická integrace<br>-Legitimizace veřejné moci" 
    },
    { 
        question: "Mezi orgány EU patří:", 
        answer: "-Rada EU<br>-Výbor regionů<br>-Evropská rada<br>-Účetní dvůr" 
    },
    { 
        question: "Nepřímá demokracie znamená, že:", 
        answer: "-Lid volí své zástupce přímo.<br>-Lid vykonává svou moc prostřednictvím moci zákonodárné.<br>-Lid vykonává svou moc prostřednictvím moci soudní.<br>-Lid vykonává svou moc prostřednictvím moci výkonné." 
    },
    { 
        question: "Metody volebního dělitele:", 
        answer: "-Přidělují mandáty přímo.<br>-Mohou zvýhodňovat malé strany na úkor velkých stran." 
    },
    { 
        question: "Rada bezpečnosti OSN:", 
        answer: "-Má pravomoc ukládat závažné sankce, a to i s použitím síly.<br>-Přijímá rozhodnutí, která jsou pro členské státy závazná.<br>-Má 5 stálých a 10 nestálých členů." 
    },
    { 
        question: "V případě totalitních režimů platí, že:", 
        answer: "-Středobodem moci je jediná politická strana v čele s vůdcem.<br>-Společnost je zcela podřízena ideologii vládnoucí strany." 
    },
    { 
        question: "Konzervatismus:", 
        answer: "-Lze charakterizovat důrazem na tradici a ostražitosti vůči změnám.<br>-Je spolu s liberalismem základem moderní politické pravice." 
    },
    { 
        question: "V oblasti typologie státních útvarů:", 
        answer: "-Je pro federaci charakteristické ústavně ukotvené rozdělení kompetencí mezi federaci a její dílčí jednotky (země).<br>-Rozlišujeme federaci jakožto spolkový stát a konfederaci jakožto spolek států.<br>-Je v unitárním státě přípustná i rozsáhlá autonomie některých částí jeho území.<br>-Je nejběžnější podobou státu unitární stát." 
    },
    { 
        question: "Stát:", 
        answer: "-Je politicky institucionalizovaná forma společenského života na určitém území, která prostřednictvím právního řádu působí na společenské vztahy.<br>-Je mj. vymezen státním územím, což je geograficky vymezený prostor, v němž stát vykonává jsou svrchovanou moc." 
    },
    { 
        question: "Základní instituce OSN jsou:", 
        answer: "-Generální tajemník a sekretariát<br>-Valné shromáždění<br>-Rada bezpečnosti" 
    },
    { 
        question: "Demokracie:", 
        answer: "-Se může uskutečňovat přímou nebo nepřímou formou.<br>-Je vláda, na níž se významným způsobem podílí lid." 
    },
    { 
        question: "Rada Evropy:", 
        answer: "-Má stejně jako Evropský soud pro lidská práva sídlo ve Štrasburku.<br>-Její nejvýznamnější činností je přijímání regionálních mezinárodních smluv (například Úmluva o ochraně lidských práv a základních svobod).<br>-Jejími hlavními orgány jsou výbor ministrů a parlamentní shromáždění." 
    },
    { 
        question: "Strana kádrů:", 
        answer: "-Obvykle klade velký důraz na individuální charakteristiky svých členů, které si pečlivě vybírá." 
    },
    { 
        question: "Ústava ČR:", 
        answer: "-Stojí spolu s ostatními součástmi ústavního pořádku na vrcholu hierarchie pramenů práva ČR.<br>-Upravuje pravomoci prezidenta republiky jakožto součástí výkonné moci." 
    },
    { 
        question: "Evropský Parlament:", 
        answer: "-Volí předsedu Evropské komise.<br>-Je tzv. spolu zákonodárcem – legislativní akty schvaluje Parlament i Rada.<br>-Je přímo volený sbor poslanců z jednotlivých členských zemí EU." 
    },
    { 
        question: "Politika:", 
        answer: "-Se pojí s úsilím o získání moci a kontroly nad společnými zdroji.<br>-Je předmětem filozofického myšlení již od starověku.<br>-Je uskutečňováním politiky (policy) prostřednictvím politiky (politics) v rámci politiky (polity)." 
    },
    { 
        question: "Parlament ČR:", 
        answer: "-Je v ČR držitelem zákonodárné moci.<br>-Je volen v pravidelných přímých volbách." 
    },
    { 
        question: "Mezi orgány EU nepatří:", 
        answer: "-Mezinárodní soudní dvůr<br>-Rada bezpečnosti<br>-Evropský soud pro lidská práva" 
    },
    { 
        question: "Demokratický politický systém je založen mimo jiné na:", 
        answer: "-Svobodném vzniku politických stran<br>-Na svobodné soutěži politických stran" 
    },
    { 
        question: "Socialismus:", 
        answer: "-Se v podobě tzv. sociální demokracie usiluje o dosažení spravedlivější společnosti pomocí běžných nástrojů státní moci (zejm. daně a přerozdělování bohatství).<br>-Byl v očích komunistických režimů 20. století vývojovým stádiem na cestě ke komunismu." 
    },
    { 
        question: "Svobodné volby musí být:", 
        answer: "-Tajné<br>-Rovné<br>-Všeobecné" 
    },
    { 
        question: "Českou republiku zastupuje navenek:", 
        answer: "-Prezident republiky" 
    },
    { 
        question: "Které z těchto pojmů se pojí s ideologií socialismu?", 
        answer: "-Sociální stát<br>-Rovnost lidí<br>-Utopie" 
    },
    { 
        question: "Subjektem mezinárodního práva veřejného je:", 
        answer: "-Mezinárodní organizace<br>-Suverénní stát" 
    },
    { 
        question: "Organizace spojených národů (další fakta):", 
        answer: "-Zahrnuje Mezinárodní soudní dvůr, jehož jurisdikci podléhají všechny členské státy OSN.<br>-Má hlavní sídlo v New Yorku.<br>-Je ústřední mezinárodní organizací.<br>-Vznikla v návaznosti na druhou světovou válku." 
    },
    { 
        question: "Politické strany (různé teorie a funkce):", 
        answer: "-Jsou podle některých teorií výrazem konfliktních linií ve společnosti.<br>-Plní v demokratické společnosti mimo jiné také funkci artikulace a integrace zájmů.<br>-Jsou v ČR základem politického systému.<br>-Členíme podle volebního výsledků na malé, středně velké a velké.<br>-Mohou mít jen teritoriální strukturu." 
    },
    { 
        question: "Kvalifikovaná většina v Radě EU představuje:", 
        answer: "-Nejméně 55% členských států (z nichž 15 je minimálně) a 65% obyvatelstva EU." 
    },
    { 
        question: "Pokud jde o volby (definice):", 
        answer: "-Jsou nástrojem nepřímé (reprezentativní) demokracie.<br>-Rozlišujeme aktivní volební právo (právo volit) a pasivní volební právo (právo být volen)." 
    },
    { 
        question: "Pro liberalismus je typický:", 
        answer: "-Důraz na svobodu jedince<br>-Důraz na toleranci" 
    },
    { 
        question: "Evropské radě EU předsedá:", 
        answer: "-Stálý předseda Evropské rady" 
    },
    { 
        question: "Politické ideologie:", 
        answer: "-Jejich funkcí je spoluutváření politických rozhodnutí a získávání politické podpory pro ně.<br>-Zahrnují např. liberalismus, konzervatismus a socialismus.<br>-Označují programové východisko politických aktérů." 
    },
    { 
        question: "Volby do Poslanecké sněmovny Parlamentu ČR:", 
        answer: "-Využívají pro přidělení mandátu jednotlivým krajům metodu volební kvóty (Hareova formule).<br>-Se uskutečňující na půdorysu 14 volebních krajů, v nichž přidělují i jednotlivé mandáty." 
    },
    { 
        question: "Charismatická autorita:", 
        answer: "-Se opírá o jedinečné osobní vlastnosti nositele autority.<br>-Je součástí Weberovy typologie různých forem panství jakožto legitimní podoby moci." 
    },
    { 
        question: "Liberalismus (souhrn):", 
        answer: "-Je v podobě tzv. neoliberalismu spjat s vládou M. Thatcherové a R. Reagana.<br>-Je považován za základní ideologii průmyslově vyspělého světa.<br>-Jeho ústředním tématem je svoboda jednotlivce." 
    },
    { 
        question: "Politologie jako věda:", 
        answer: "-Zahrnuje zkoumání mezinárodních vztahů jakožto politiky v mezinárodním kontextu.<br>-Se od sesterské vědy sociologie liší především okruhem zkoumaných témat." 
    },
    { 
        question: "V prezidentském režimu:", 
        answer: "-Se obvykle dělba moci uplatňuje důsledně (jde-li o režim demokratický).<br>-Parlament nemůže vyslovit vládě nedůvěru.<br>-Funguje systém tzv. brzd a protivah, který nutí jednotlivé větve moci ke vzájemné spolupráci." 
    },
    { 
        question: "Proporční volební systémy:", 
        answer: "-Využívají k omezení počtu stran tzv. uzavírací klauzule.<br>-Využívají k rozdělení mandátů matematické operace známe jako volební kvóty a metody volebního dělitele.<br>-Rozdělují mandáty v poměru k počtu získaných hlasů." 
    },
    { 
        question: "Sociálně demokratické strany:", 
        answer: "-Historicky vznikaly jako strany mas.<br>-Jsou základem moderní levice.<br>-Tvoří jednu z významných programově ideových rodin." 
    },
    { 
        question: "Právní řád ČR:", 
        answer: "-Obsahuje také nezměnitelné jádro, označované jako podstatné náležitosti demokratického právního státu.<br>-Obsahuje činnost politických stran, a to v základních rysech již na ústavně právní úrovni." 
    },
    { 
        question: "Které z těchto pojmů se pojí s ideologií liberalismu (ekonomické):", 
        answer: "-Neviditelná ruka trhu<br>-Individuální práva a svobody<br>-Lessez faire" 
    },
    { 
        question: "Mezinárodní organizace (definice):", 
        answer: "-Je sdružení dvou nebo více států vzniklé na základě mezinárodní smlouvy a vybaveno pravomocemi pro plnění svých úkolů.<br>-Zahrnují zejména tzv. systém OSN." 
    },
    { 
        question: "Pramenem mezinárodního práva je:", 
        answer: "-Mezinárodní obyčej<br>-Mezinárodní smlouva<br>-Učení odborníků za mezinárodní právo" 
    },
    { 
        question: "Stát je vymezen:", 
        answer: "-Suverénní státní moc<br>-Státním územím<br>-Státními občany" 
    },
    { 
        question: "Nepřímá demokracie (princip a rizika):", 
        answer: "-Vychází z principu většinového rozhodování korigovaného principem ochrany menšin a zárukami základních práv.<br>-Je ohrožena zkorumpovatelností úzkého okruhu volených zástupců a odtažitostí rozhodování od občanů.<br>-Je taková forma vlády, v níž lid svou moc uskutečňujeme tím, že volí své zástupce, kteří teprve se přímo podílejí na výkonu moci.<br>-Si vyžaduje všeobecně rovné, tajné a pravidelné volby." 
    },
    { 
        question: "Strana kartelu:", 
        answer: "-Používá ideové spory pouze jako prostředek boje o moc.<br>-Je typ politické strany, jejíž vznik je spojován s prolínáním politických stran a státní správy.<br>-Je extrémním důsledkem tzv. železného zákona oligarchizace politických stran." 
    },
    { 
        question: "Tzv. strana pro všechny (catch-all party):", 
        answer: "-Je strana, jejímž primárním cílem není reprezentace idejí nebo zájmů, ale dosažení největšího možného volebního zisku.<br>-Se na pravo–levém politickém spektru obvykle nachází blíže středu než jeho okrajům." 
    },
    { 
        question: "Strana mas:", 
        answer: "-Má typicky mnoho členů a centralizovanou strukturu.<br>-Je existenčně závislá na členských příspěvcích a tedy rozsáhlé členské základně." 
    },
    { 
        question: "Podle realistické teorie mezinárodních vztahů:", 
        answer: "-Je základním politickým prostředkem státu svépomoc.<br>-Mají v mezinárodní politice ústřední roli státy usilující o moc." 
    },
    { 
        question: "NATO (princip fungování):", 
        answer: "-Funguje na principu kolektivní sebeobrany – vojenská agrese vůči kterémukoliv ze členů aliance se považuje za agresi vůči všem členům.<br>-Jejím hlavním orgánem je Severoatlantická rada, která zasedá alespoň jednou týdně." 
    },
    { 
        question: "Malé politické strany:", 
        answer: "-Mohou mít vliv neúměrný své velikosti.<br>-Se na vládě obvykle nepodílejí, jde-li o tzv. strany stálých menšin." 
    },
    { 
        question: "Které z těchto pojmů se pojí s ideologií konzervatismu:", 
        answer: "-Tradiční hodnoty<br>-Majetek" 
    },
    { 
        question: "Přímá demokracie:", 
        answer: "-Si vyžaduje informovanost a politickou angažovanost občanů.<br>-Téměř vždy doplňuje nepřímou demokracii o některé své prvky.<br>-Zahrnuje právně závažné i právně nezávazná referenda." 
    },
    { 
        question: "Stranický systém:", 
        answer: "-Může mít dlouhodobě podobu bipartismu, tedy dvou (bloků) stran, které se střídají u moci.<br>-Je charakterizován zejména počtem stran, jejich poměrnou velikostí a jejich ideologickou vzdáleností.<br>-Je souhrn stran v daném politickém systému, jejich konfigurace a vzájemné vztahy mezi nimi." 
    },
    { 
        question: "Rada EU (fakta):", 
        answer: "-Je jedním z hlavních orgánů Evropské unie.<br>-Rozhoduje obvykle kvalifikovanou většinou." 
    },
    { 
        question: "Které z těchto pojmů se pojí s ideologií environmentalismu:", 
        answer: "-Ekologie<br>-Trvale udržitelný rozvoj" 
    },
    { 
        question: "Většinové volební systémy:", 
        answer: "-Rozlišujeme jednokolové a dvou či více kolové.<br>-Zahrnují systém tzv. prosté většiny, kdy mandát získá kandidát s nejvyšším počtem hlasů." 
    },
    { 
        question: "V mezinárodním právu (veřejném):", 
        answer: "-Jsou nejvýznamnější subjekty suverénní státy a mezinárodní organizace." 
    },
    { 
        question: "Pro marxismus je typické:", 
        answer: "-Oslabování státu závislosti na rozvoji společnosti<br>-Zdůraznění třídního boje<br>-Materialistické pojetí dějin" 
    },
    { 
        question: "Pro socialismus je typický:", 
        answer: "-Důraz na společné vlastnictví<br>-Důraz na pospolitost" 
    },
    { 
        question: "Mezinárodní smlouvy za Českou republiku sjednává:", 
        answer: "-Prezident republiky" 
    },
    { 
        question: "Legitimní moc je vykonávána:", 
        answer: "-V souladu s vůlí ovládaných" 
    },
    { 
        question: "Aktivní volební právo do parlamentu v České republice:", 
        answer: "-Náleží státnímu občanovi staršímu 18 let" 
    },
    { 
        question: "Volební systémy dělíme:", 
        answer: "-Systém proporcionálního zastoupení<br>-Systém smíšený<br>-Systém absolutní většiny" 
    },
    { 
        question: "Referendum může být:", 
        answer: "-Fakultativní<br>-Doporučující<br>-Obligatorní<br>-Závazné" 
    },
    { 
        question: "Pokleslá forma vlády podle Aristotela je:", 
        answer: "-Demokracie<br>-Oligarchie" 
    },
    { 
        question: "Tzv. ideologický trojúhelník:", 
        answer: "-Schematicky popisuje základní vztahy mezi politickými ideologiemi." 
    },
    { 
        question: "Konzervatismus a liberalismus (vztahy):", 
        answer: "-Se v zásadě shodují v základních ekonomických tématech a rozcházejí se v pohledu na individuální svobody.<br>-Tvoří základ politické pravice." 
    },
    { 
        question: "V případě politických stran platí, že (velikost a vliv):", 
        answer: "-Programy stran s většinovým posláním jsou realističtější než programy jiných velkých stran.<br>-Na malých stranách může záviset to, jaká vláda vznikne." 
    },
    { 
        question: "Totalitní režimy (charakteristika):", 
        answer: "-Vykořeňují jednotlivce z tradičních vazeb." 
    },
    { 
        question: "Pro stranické systémy platí, že:", 
        answer: "-Mají podstatný vliv na podobu a složení vládních koalic v daném politickém systému.<br>-Členíme je podle počtu stran a jejich vzájemných poměrů na bipartismus, systém dvou-a-půl stran, multipartismus atd." 
    },
];

let currentCardIndex = 0;
const flashcardElement = document.getElementById('flashcard');
const questionElement = document.getElementById('question');
const answerElement = document.getElementById('answer');
const flipCardButton = document.getElementById('flip-card');
const nextCardButton = document.getElementById('next-card');
const addCardButton = document.getElementById('add-card-btn');
const newQuestionInput = document.getElementById('new-question');
const newAnswerInput = document.getElementById('new-answer');
const messageBox = document.getElementById('message-box');

// --- Funkce pro zobrazení a správu kartiček ---

/** Zobrazí aktuální kartičku na obrazovce. */
function displayCard() {
    if (flashcards.length === 0) {
        questionElement.textContent = "Žádné kartičky. Přidejte nějaké!";
        answerElement.textContent = "Žádné kartičky.";
        return;
    }

    const card = flashcards[currentCardIndex];
    questionElement.textContent = card.question;
    
    // Používáme innerHTML pro zobrazení zalomení řádků (<br>)
    answerElement.innerHTML = card.answer; 
    flashcardElement.classList.remove('is-flipped'); // Zajistí, že je vidět otázka
}

/** Přetočí kartičku. */
function flipCard() {
    flashcardElement.classList.toggle('is-flipped');
}

/** Zobrazí další kartičku v pořadí. */
function nextCard() {
    // Resetuje třídu, aby se kartička hned nepřetočila, pokud byla předtím otočená
    flashcardElement.classList.remove('is-flipped'); 
    
    // Přejde na další kartičku a pokud je poslední, začne znovu
    currentCardIndex = (currentCardIndex + 1) % flashcards.length; 
    
    // Krátká prodleva pro vizuální efekt
    setTimeout(displayCard, 300); 
}

// --- Funkce pro přidání nové kartičky ---

/** Zobrazí zprávu (úspěch/chyba) pro uživatele. Používá vlastní box místo alert(). */
function showMessage(text, isError = false) {
    messageBox.textContent = text;
    messageBox.style.display = 'block';
    
    // Změna barvy pro chybu
    if (isError) {
        messageBox.style.backgroundColor = '#fce8e8'; // Světle červená
        messageBox.style.color = '#c00'; // Tmavě červená
        messageBox.style.borderColor = '#c00';
    } else {
        messageBox.style.backgroundColor = '#e6ffed'; // Světle zelená
        messageBox.style.color = '#00701a'; // Tmavě zelená
        messageBox.style.borderColor = '#00701a';
    }

    // Skryje zprávu po 3 sekundách
    setTimeout(() => {
        messageBox.style.display = 'none';
    }, 3000);
}

/** Zpracuje přidání nové kartičky ze vstupních polí. */
function addNewCard() {
    const question = newQuestionInput.value.trim();
    
    // Nahradí zalomení řádku z textarea za HTML tagy <br> pro správné zobrazení odstavců/bodů.
    let answer = newAnswerInput.value.trim();
    answer = answer.replace(/\n\s*\n/g, '<br><br>').replace(/\n/g, '<br>');

    // Validace vstupů
    if (question === "" || answer === "") {
        showMessage("Vyplňte prosím obě pole (otázku i odpověď)!", true);
        return;
    }

    // Vytvoří novou kartičku
    const newCard = { question: question, answer: answer };
    flashcards.push(newCard);

    // Zpráva o úspěchu a reset formuláře
    showMessage("Nová kartička byla úspěšně přidána!", false);
    newQuestionInput.value = "";
    newAnswerInput.value = "";
    
    // Pokud je to první kartička, okamžitě ji zobrazí
    if (flashcards.length === 1) {
        currentCardIndex = 0;
        displayCard();
    }
}

// --- Spuštění a naslouchání událostem ---

// Připojení event listenerů
flipCardButton.addEventListener('click', flipCard);
nextCardButton.addEventListener('click', nextCard);
addCardButton.addEventListener('click', addNewCard);

// Inicializace zobrazení první kartičky při načtení
displayCard();