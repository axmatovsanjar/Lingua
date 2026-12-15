const SITE_NAME = "LinguaUz";
const SAVED_KEY = 'linguauz_saved_words_v1';
const VOICE_KEY = 'linguauz_selected_voice_v1';

// O'zbekcha tarjimalar bazasi
const uzDictionary = {
    accomplish: "erishmoq, bajarmoq, amalga oshirmoq",
    time: "vaqt", person: "shaxs, odam", year: "yil", way: "yo'l, usul", day: "kun",
    thing: "narsa, buyum", man: "erkak, odam", world: "dunyo, jahon", life: "hayot", hand: "qo'l",
    part: "qism", child: "bola", eye: "ko'z", woman: "ayol", place: "joy, o'rin",
    work: "ish, mehnat", week: "hafta", case: "holat, ish", point: "nuqta, fikr", government: "hukumat",
    company: "kompaniya", number: "raqam, son", group: "guruh", problem: "muammo", fact: "fakt, haqiqat",
    be: "bo'lmoq", have: "ega bo'lmoq", do: "qilmoq, bajarmoq", say: "aytmoq, demoq", get: "olmoq, erishmoq",
    make: "yasamoq, yaratmoq", go: "bormoq, ketmoq", know: "bilmoq", take: "olmoq", see: "ko'rmoq",
    come: "kelmoq", think: "o'ylamoq, fikrlamoq", look: "qaramoq, ko'rinmoq", want: "xohlamoq", give: "bermoq",
    use: "foydalanmoq, ishlatmoq", find: "topmoq", tell: "aytib bermoq", ask: "so'ramoq", seem: "ko'rinmoq, tuyulmoq",
    feel: "his qilmoq", try: "harakat qilmoq", leave: "ketmoq, qoldirmoq", call: "chaqirmoq, qo'ng'iroq qilmoq", good: "yaxshi",
    new: "yangi", first: "birinchi", last: "oxirgi", long: "uzun, uzoq", great: "buyuk, ajoyib",
    little: "kichik, oz", own: "shaxsiy, o'z", other: "boshqa", old: "eski, qari", right: "to'g'ri, o'ng",
    big: "katta", high: "baland, yuqori", different: "farqli, boshqacha", small: "kichik", large: "yirik, katta",
    next: "keyingi", early: "erta", young: "yosh", important: "muhim", few: "oz, sanoqli",
    public: "ommaviy, jamoat", bad: "yomon", same: "bir xil, o'sha", able: "qodir, imkoniyati bor", water: "suv",
    money: "pul", story: "hikoya, voqea", study: "o'qimoq, o'rganmoq", book: "kitob", word: "so'z",
    business: "biznes, tijorat", issue: "masala, muammo", side: "tomon, yon", kind: "tur, mehribon", head: "bosh",
    house: "uy", service: "xizmat", friend: "do'st", father: "ota", power: "kuch, quvvat",
    hour: "soat", game: "o'yin", line: "chiziq, qator", end: "oxir, tugash", member: "a'zo",
    law: "qonun", car: "mashina", city: "shahar", community: "jamiyat", name: "ism, nom",
    president: "prezident", team: "jamoa", minute: "daqiqa", idea: "g'oya, fikr", kid: "bola",
    body: "tana, jism", information: "ma'lumot", back: "orqa, qaytmoq", parent: "ota-ona", face: "yuz, duch kelmoq",
    others: "boshqalar", level: "daraja", office: "idora, ofis", door: "eshik", health: "salomatlik",
    art: "san'at", war: "urush", history: "tarix", party: "kecha, partiya", result: "natija",
    change: "o'zgarish, o'zgartirmoq", morning: "ertalab", reason: "sabab", research: "tadqiqot", girl: "qiz",
    guy: "yigit, bola", moment: "lahza, payt", air: "havo", teacher: "o'qituvchi", force: "kuch, majburlamoq",
    education: "ta'lim", foot: "oyoq", boy: "o'g'il bola", age: "yosh, davr", policy: "siyosat",
    process: "jarayon", music: "musiqa", market: "bozor", sense: "ma'no, sezgi", nation: "millat, xalq",
    plan: "reja", college: "kollej, oliygoh", interest: "qiziqish, foiz", death: "o'lim", experience: "tajriba",
    effect: "ta'sir, natija", class: "sinf, dars", control: "boshqaruv, nazorat", care: "g'amxo'rlik, ahamiyat bermoq", field: "soha, maydon",
    development: "rivojlanish", role: "rol", effort: "harakat, sa'y-harakat", rate: "daraja, tezlik", heart: "yurak",
    drug: "dori", show: "ko'rsatmoq, shou", leader: "yetakchi", light: "yorug'lik, yengil", voice: "ovoz",
    wife: "rafiqa, xotin", police: "politsiya", mind: "ong, aql", price: "narx", report: "hisobot",
    decision: "qaror", son: "o'g'il", view: "ko'rinish, qarash", relationship: "munosabat", town: "shahar",
    road: "yo'l", arm: "qo'l", difference: "farq", value: "qiymat, qadriyat", building: "bino",
    action: "harakat", model: "model, namuna", season: "fasl", society: "jamiyat", tax: "soliq",
    director: "direktor", position: "pozitsiya, lavozim", player: "o'yinchi", record: "yozuv, rekord", paper: "qog'oz, maqola",
    space: "joy, kosmos", ground: "yer, zamin", form: "shakl", event: "hodisa, tadbir", official: "rasmiy",
    matter: "mavzu, ahamiyatga ega bo'lmoq", center: "markaz", couple: "juftlik", site: "sayt, joy", project: "loyiha",
    activity: "faoliyat", star: "yulduz", table: "stol, jadval", need: "ehtiyoj, muhtoj bo'lmoq", court: "sud",
    thorough: "sinchkov, puxta, to'liq", entrepreneur: "tadbirkor", schedule: "jadval, reja", hierarchy: "iyerarxiya, pog'ona",
    phenomenon: "hodisa, noyob narsa", queue: "navbat", colonel: "polkovnik", squirrel: "olmaxon",
    anemone: "aktiniya / anemon guli", worcestershire: "Vustershir (sous/shahar)", choir: "xor", chaos: "tartibsizlik, xaos",
    island: "orol", subtle: "nozik, sezilar-sezilmas", receipt: "kvitansiya, chek", salmon: "losos (baliq)",
    debt: "qarz", doubt: "shubha", muscle: "mushak", castle: "qasr", listen: "tinglamoq, eshitmoq",
    often: "tez-tez", foreign: "xorijiy, chet el", genre: "janr", rendezvous: "uchrashuv joyi",
    bourgeoisie: "burjuaziya", conscience: "vijdon", pronunciation: "talaffuz", mischievous: "sho'x, yaramas",
    epitome: "timsol, mujassamlanishi", hyperbole: "mubolag'a", facade: "fasad, tashqi ko'rinish",
    opportunity: "imkoniyat"
};

const wordDatabase = {
    top1: [
        "time", "person", "year", "way", "day", "thing", "man", "world", "life", "hand",
        "part", "child", "eye", "woman", "place", "work", "week", "case", "point", "government",
        "company", "number", "group", "problem", "fact", "be", "have", "do", "say", "get",
        "make", "go", "know", "take", "see", "come", "think", "look", "want", "give",
        "use", "find", "tell", "ask", "seem", "feel", "try", "leave", "call", "good",
        "new", "first", "last", "long", "great", "little", "own", "other", "old", "right",
        "big", "high", "different", "small", "large", "next", "early", "young", "important", "few",
        "public", "bad", "same", "able", "water", "money", "story", "study", "book", "word",
        "business", "issue", "side", "kind", "head", "house", "service", "friend", "father", "power",
        "hour", "game", "line", "end", "member", "law", "car", "city", "community", "name"
    ],
    top2: [
        "president", "team", "minute", "idea", "kid", "body", "information", "back", "parent", "face",
        "others", "level", "office", "door", "health", "art", "war", "history", "party", "result",
        "change", "morning", "reason", "research", "girl", "guy", "moment", "air", "teacher", "force",
        "education", "foot", "boy", "age", "policy", "process", "music", "market", "sense", "nation",
        "plan", "college", "interest", "death", "experience", "effect", "class", "control", "care", "field",
        "development", "role", "effort", "rate", "heart", "drug", "show", "leader", "light", "voice",
        "wife", "police", "mind", "price", "report", "decision", "son", "view", "relationship", "town",
        "road", "arm", "difference", "value", "building", "action", "model", "season", "society", "tax",
        "director", "position", "player", "record", "paper", "space", "ground", "form", "event", "official",
        "matter", "center", "couple", "site", "project", "activity", "star", "table", "need", "court"
    ],
    top3: [
        "produce", "eat", "teach", "oil", "half", "situation", "easy", "cost", "industry", "figure",
        "street", "image", "itself", "phone", "either", "data", "cover", "quite", "picture", "clear",
        "practice", "piece", "land", "recent", "describe", "product", "doctor", "wall", "patient", "worker",
        "news", "test", "movie", "certain", "north", "personal", "open", "support", "simply", "third",
        "technology", "catch", "step", "baby", "computer", "type", "attention", "draw", "film", "republican",
        "tree", "source", "red", "nearly", "organization", "choose", "cause", "hair", "century", "evidence",
        "window", "difficult", "listen", "soon", "culture", "billion", "chance", "brother", "energy", "period",
        "course", "summer", "less", "realize", "hundred", "available", "plant", "likely", "opportunity", "term",
        "short", "letter", "condition", "choice", "single", "rule", "daughter", "administration", "south", "husband",
        "congress", "floor", "campaign", "material", "population", "economy", "medical", "hospital", "church", "close"
    ],
    top4: [
        "thousand", "risk", "current", "fire", "future", "wrong", "involve", "defense", "anyone", "increase",
        "security", "bank", "myself", "certainly", "west", "sport", "board", "seek", "per", "subject",
        "officer", "private", "rest", "behavior", "deal", "performance", "fight", "throw", "top", "quickly",
        "past", "goal", "second", "bed", "order", "author", "fill", "represent", "focus", "foreign",
        "drop", "blood", "agency", "nature", "color", "store", "reduce", "sound", "note", "fine",
        "before", "movement", "page", "enter", "share", "common", "poor", "natural", "race", "concern",
        "series", "significant", "similar", "hot", "language", "each", "usually", "response", "dead", "rise",
        "animal", "factor", "decade", "article", "shoot", "east", "save", "seven", "artist", "away",
        "scene", "stock", "career", "despite", "central", "eight", "thus", "treatment", "beyond", "happy",
        "exactly", "protect", "approach", "lie", "size", "dog", "fund", "serious", "occur", "media"
    ],
    tricky: [
        "thorough", "entrepreneur", "schedule", "hierarchy", "phenomenon", "queue", "colonel", "squirrel",
        "anemone", "worcestershire", "choir", "chaos", "island", "subtle", "receipt", "salmon",
        "debt", "doubt", "muscle", "castle", "listen", "often", "foreign", "genre",
        "rendezvous", "bourgeoisie", "conscience", "pronunciation", "mischievous", "epitome", "hyperbole", "facade"
    ]
};

let savedWords = JSON.parse(localStorage.getItem(SAVED_KEY)) || ["accomplish", "schedule", "opportunity"];
let selectedVoiceURI = localStorage.getItem(VOICE_KEY) || "";
let availableVoices = [];
let currentCategory = 'top1';
let currentAccent = 'en-US';
let currentWordData = {
    word: "accomplish",
    uz: "erishmoq, bajarmoq, amalga oshirmoq",
    ipa: "/əˈkɑːmplɪʃ/",
    pos: "verb",
    def: "To succeed in doing or completing something.",
    ex: "She accomplished her goal ahead of schedule."
};

// Test holatlari
let quizTargetWord = "";
let listenQuizScore = 0;
let listenQuizAnswered = false;

let uzQuizTarget = "";
let uzQuizScore = 0;
let uzQuizAnswered = false;

function loadVoices() {
    if (!('speechSynthesis' in window)) return;
    const voices = window.speechSynthesis.getVoices();
    if (!voices.length) return;

    const scoreVoice = (v) => {
        let s = 0;
        const name = v.name.toLowerCase();
        if (v.lang.toLowerCase().startsWith(currentAccent.toLowerCase())) s += 30;
        else if (v.lang.toLowerCase().startsWith('en')) s += 10;
        if (name.includes('natural') || name.includes('neural') || name.includes('online')) s += 40;
        if (name.includes('google') || name.includes('siri') || name.includes('aria') || name.includes('jenny') || name.includes('guy') || name.includes('sonia') || name.includes('ryan')) s += 25;
        if (v.localService === false) s += 10;
        return s;
    };

    availableVoices = voices
        .filter(v => v.lang.toLowerCase().startsWith('en'))
        .sort((a, b) => scoreVoice(b) - scoreVoice(a));

    const selectEl = document.getElementById('voiceSelect');
    if (!availableVoices.length) {
        selectEl.innerHTML = `<option value="">Standart ovoz</option>`;
        return;
    }

    selectEl.innerHTML = availableVoices.map((v, idx) => {
        const label = `${idx === 0 ? '★ ' : ''}${v.name} (${v.lang})`;
        return `<option value="${encodeURIComponent(v.voiceURI)}">${label}</option>`;
    }).join('');

    const savedExists = availableVoices.some(v => v.voiceURI === selectedVoiceURI);
    if (savedExists) {
        selectEl.value = encodeURIComponent(selectedVoiceURI);
    } else {
        selectedVoiceURI = availableVoices[0].voiceURI;
        selectEl.value = encodeURIComponent(selectedVoiceURI);
    }
}

function onVoiceChange() {
    const val = document.getElementById('voiceSelect').value;
    selectedVoiceURI = decodeURIComponent(val);
    localStorage.setItem(VOICE_KEY, selectedVoiceURI);
}

function testSelectedVoice() {
    speakText(currentWordData.word || "accomplish", 0.95);
}

function init() {
    document.title = `${SITE_NAME} — Inglizcha-O'zbekcha Talaffuz Studiyasi`;
    const brandTitle = document.getElementById('siteBrandTitle');
    if (brandTitle) brandTitle.textContent = SITE_NAME;

    updateSavedBadge();
    renderWordList();
    loadWordDetails("accomplish");
    loadVoices();
    if ('speechSynthesis' in window) {
        window.speechSynthesis.onvoiceschanged = loadVoices;
    }
}

function updateSavedBadge() {
    document.getElementById('savedCount').textContent = savedWords.length;
}

function setAccent(accent) {
    currentAccent = accent;
    document.getElementById('accentUS').classList.toggle('active', accent === 'en-US');
    document.getElementById('accentUK').classList.toggle('active', accent === 'en-GB');
    loadVoices();
}

function selectCategory(cat, btn) {
    currentCategory = cat;
    document.querySelectorAll('.cat-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    document.getElementById('filterInput').value = '';
    renderWordList();
}

function getActiveList() {
    if (currentCategory === 'saved') return savedWords;
    return wordDatabase[currentCategory] || [];
}

function renderWordList() {
    const listEl = document.getElementById('wordList');
    const filter = document.getElementById('filterInput').value.trim().toLowerCase();
    const source = getActiveList();
    const filtered = source.filter(w => {
        const uz = (uzDictionary[w] || "").toLowerCase();
        return w.toLowerCase().includes(filter) || uz.includes(filter);
    });

    document.getElementById('listCountInfo').textContent = `Ko'rsatilmoqda: ${filtered.length} ta so'z`;

    if (filtered.length === 0) {
        listEl.innerHTML = `<li style="color: var(--muted); cursor: default;">So'z topilmadi</li>`;
        return;
    }

    listEl.innerHTML = filtered.map(word => {
        const shortUz = uzDictionary[word] ? uzDictionary[word].split(',')[0] : "";
        return `
            <li class="${word === currentWordData.word ? 'active' : ''}" onclick="loadWordDetails('${word}')">
                <span>${word}</span>
                <span class="list-uz">${shortUz}</span>
            </li>
        `;
    }).join('');
}

function filterWordList() {
    renderWordList();
}

function pickRandomWord() {
    const list = getActiveList();
    if (list.length === 0) return;
    const rand = list[Math.floor(Math.random() * list.length)];
    loadWordDetails(rand);
}

// O'zbekcha so'z kiritilganda inglizchasini topish
async function resolveSearchQueryToEnglish(query) {
    const clean = query.trim().toLowerCase();
    if (!clean) return "";

    // 1. Ichki lug'atda o'zbekcha ma'no bo'yicha qidirish
    for (const [enWord, uzMeaning] of Object.entries(uzDictionary)) {
        const parts = uzMeaning.toLowerCase().split(',').map(s => s.trim());
        if (parts.includes(clean)) {
            return enWord;
        }
    }

    // 2. O'zbekcha harf/qo'shimchalar yoki ichki lug'atda yo'q bo'lsa — MyMemory orqali uz -> en tarjima
    const hasUzbekChars = /[oʻgʻ‘’']/i.test(clean) || /(moq|lar|lik|chi|dan|ga|ning)$/i.test(clean);
    if (hasUzbekChars) {
        try {
            const res = await fetch(`https://api.mymemory.translated.net/get?q=${encodeURIComponent(clean)}&langpair=uz|en`);
            const data = await res.json();
            const enTranslated = data?.responseData?.translatedText?.trim().toLowerCase().replace(/[.,!?]/g, "");
            if (enTranslated && enTranslated !== clean) {
                uzDictionary[enTranslated] = clean;
                return enTranslated;
            }
        } catch (e) {}
    }

    // 3. Inglizcha lug'atda bormi tekshiramiz; agar topilmasa uz -> en tarjima qilib ko'ramiz
    try {
        const checkEn = await fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${encodeURIComponent(clean)}`);
        if (checkEn.ok) return clean;
    } catch (e) {}

    try {
        const res = await fetch(`https://api.mymemory.translated.net/get?q=${encodeURIComponent(clean)}&langpair=uz|en`);
        const data = await res.json();
        const enTranslated = data?.responseData?.translatedText?.trim().toLowerCase().replace(/[.,!?]/g, "");
        if (enTranslated && enTranslated !== clean) {
            uzDictionary[enTranslated] = clean;
            return enTranslated;
        }
    } catch (e) {}

    return clean;
}

async function getUzbekTranslation(word) {
    if (uzDictionary[word]) return uzDictionary[word];
    try {
        const res = await fetch(`https://api.mymemory.translated.net/get?q=${encodeURIComponent(word)}&langpair=en|uz`);
        const data = await res.json();
        const translated = data?.responseData?.translatedText;
        if (translated && translated.toLowerCase() !== word.toLowerCase()) {
            uzDictionary[word] = translated.toLowerCase();
            return uzDictionary[word];
        }
    } catch (e) {}
    return "Tarjima mavjud (talaffuzni mashq qiling)";
}

async function loadWordDetails(word) {
    const cleanWord = word.trim().toLowerCase();
    if (!cleanWord) return;

    document.getElementById('displayWord').textContent = cleanWord;
    document.getElementById('displayUz').textContent = "Tarjima yuklanmoqda...";
    document.getElementById('displayIpa').textContent = "Yuklanmoqda...";
    document.getElementById('displayDef').textContent = "Lug'atdan ma'lumot olinmoqda...";
    document.getElementById('displayEx').textContent = "";
    renderSyllables(cleanWord);

    const [dictRes, uzText] = await Promise.all([
        fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${encodeURIComponent(cleanWord)}`).catch(() => null),
        getUzbekTranslation(cleanWord)
    ]);

    if (dictRes && dictRes.ok) {
        const data = await dictRes.json();
        const entry = data[0];
        const ipa = entry.phonetic || (entry.phonetics.find(p => p.text)?.text) || `/${cleanWord}/`;
        const meaning = entry.meanings[0];
        const defObj = meaning?.definitions[0];

        currentWordData = {
            word: entry.word,
            uz: uzText,
            ipa: ipa,
            pos: meaning?.partOfSpeech || "word",
            def: defObj?.definition || "Definition available via speech practice.",
            ex: defObj?.example ? `"${defObj.example}"` : ""
        };
    } else {
        currentWordData = {
            word: cleanWord,
            uz: uzText,
            ipa: `/${cleanWord}/`,
            pos: "english word",
            def: "Bu so'zni jonli talaffuz va mikrofon orqali mashq qilishingiz mumkin.",
            ex: ""
        };
    }

    updateStudioUI();
    renderWordList();
}

function updateStudioUI() {
    document.getElementById('displayWord').textContent = currentWordData.word;
    document.getElementById('displayUz').textContent = currentWordData.uz;
    document.getElementById('displayIpa').textContent = currentWordData.ipa;
    document.getElementById('wordPos').textContent = currentWordData.pos;
    document.getElementById('displayDef').textContent = currentWordData.def;
    document.getElementById('displayEx').textContent = currentWordData.ex;

    const isSaved = savedWords.includes(currentWordData.word);
    const bmBtn = document.getElementById('bookmarkBtn');
    if (isSaved) {
        bmBtn.classList.add('saved');
        bmBtn.innerHTML = `<i class="fa-solid fa-bookmark"></i> Saqlangan`;
    } else {
        bmBtn.classList.remove('saved');
        bmBtn.innerHTML = `<i class="fa-regular fa-bookmark"></i> Saqlash`;
    }
}

function renderSyllables(word) {
    const box = document.getElementById('syllablesBox');
    const parts = word.match(/[^aeiouy]*[aeiouy]+(?:[^aeiouy](?![aeiouy]))?/gi) || [word];
    box.innerHTML = parts.map(part => `
        <span class="syllable-pill" onclick="speakText('${part}', 0.85)">${part}</span>
    `).join('');
}

function speakText(text, rate = 1.0, pitch = 1.02) {
    if (!('speechSynthesis' in window)) {
        alert("Brauzeringiz ovozli talaffuzni qo'llab-quvvatlamaydi.");
        return;
    }
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    const chosen = availableVoices.find(v => v.voiceURI === selectedVoiceURI);
    if (chosen) {
        utter.voice = chosen;
        utter.lang = chosen.lang;
    } else {
        utter.lang = currentAccent;
    }
    utter.rate = rate;
    utter.pitch = pitch;
    window.speechSynthesis.speak(utter);
}

function speakCurrent(rate, readExample = false) {
    if (readExample && currentWordData.ex) {
        const cleanEx = currentWordData.ex.replace(/^"|"$/g, "");
        speakText(cleanEx, rate);
    } else {
        speakText(currentWordData.word, rate);
    }
}

function toggleSaveWord() {
    const w = currentWordData.word;
    if (savedWords.includes(w)) {
        savedWords = savedWords.filter(item => item !== w);
    } else {
        savedWords.unshift(w);
    }
    localStorage.setItem(SAVED_KEY, JSON.stringify(savedWords));
    updateSavedBadge();
    updateStudioUI();
    if (currentCategory === 'saved') renderWordList();
}

// Global qidiruv (Inglizcha ham, O'zbekcha ham ishlaydi)
document.getElementById('globalSearchForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const val = document.getElementById('globalSearchInput').value.trim();
    if (!val) return;

    document.getElementById('displayWord').textContent = "Qidirilmoqda...";
    document.getElementById('displayUz').textContent = `"${val}" tekshirilmoqda...`;

    const resolvedEnglish = await resolveSearchQueryToEnglish(val);
    if (resolvedEnglish) {
        loadWordDetails(resolvedEnglish);
    }
});

function startSpeechCheck() {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    const resultEl = document.getElementById('micResult');
    const micBtn = document.getElementById('micBtn');

    if (!SpeechRecognition) {
        resultEl.style.color = "#f87171";
        resultEl.textContent = "Brauzeringiz mikrofon orqali nutqni tanishni qo'llab-quvvatlamaydi (Google Chrome tavsiya etiladi).";
        return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = currentAccent;
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    micBtn.classList.add('listening');
    resultEl.style.color = "#60a5fa";
    resultEl.textContent = "Eshitilmoqda... Hozir so'zni talaffuz qiling!";

    recognition.start();

    recognition.onresult = (event) => {
        const spoken = event.results[0][0].transcript.trim().toLowerCase().replace(/[.,!?]/g, "");
        const target = currentWordData.word.toLowerCase();
        const score = calculateSimilarity(spoken, target);

        if (score >= 85) {
            resultEl.style.color = "#34d399";
            resultEl.innerHTML = `Ajoyib! Siz <strong>"${spoken}"</strong> dedingiz. Aniqlik: <strong>${score}%</strong>`;
        } else {
            resultEl.style.color = "#fbbf24";
            resultEl.innerHTML = `Siz <strong>"${spoken}"</strong> dedingiz (Kutilgan: <strong>${target}</strong>). Aniqlik: <strong>${score}%</strong>`;
        }
    };

    recognition.onerror = () => {
        resultEl.style.color = "#f87171";
        resultEl.textContent = "Ovoz eshitilmadi yoki mikrofonga ruxsat berilmagan.";
    };

    recognition.onend = () => {
        micBtn.classList.remove('listening');
    };
}

function calculateSimilarity(a, b) {
    if (a === b) return 100;
    const matrix = Array.from({ length: a.length + 1 }, (_, i) => [i]);
    for (let j = 0; j <= b.length; j++) matrix[0][j] = j;

    for (let i = 1; i <= a.length; i++) {
        for (let j = 1; j <= b.length; j++) {
            const cost = a[i - 1] === b[j - 1] ? 0 : 1;
            matrix[i][j] = Math.min(
                matrix[i - 1][j] + 1,
                matrix[i][j - 1] + 1,
                matrix[i - 1][j - 1] + cost
            );
        }
    }
    const maxLen = Math.max(a.length, b.length);
    return Math.max(0, Math.round(((maxLen - matrix[a.length][b.length]) / maxLen) * 100));
}

function switchMode(mode, btn) {
    document.querySelectorAll('.mode-btn').forEach(b => b.classList.remove('active'));
    document.querySelectorAll('.mode-content').forEach(c => c.classList.remove('active'));
    btn.classList.add('active');

    if (mode === 'practice') {
        document.getElementById('practiceMode').classList.add('active');
    } else if (mode === 'quiz') {
        document.getElementById('quizMode').classList.add('active');
        generateListeningQuiz();
    } else if (mode === 'uz2en') {
        document.getElementById('uz2enMode').classList.add('active');
        generateUz2EnQuiz();
    }
}

// ==========================================
// 1. ESHITIB TOPISH TESTI (+1 / -1 BALL)
// ==========================================
function generateListeningQuiz() {
    const pool = wordDatabase[currentCategory] || wordDatabase.top1;
    const feedback = document.getElementById('quizFeedback');
    const optionsEl = document.getElementById('quizOptions');
    feedback.textContent = "";
    listenQuizAnswered = false;

    quizTargetWord = pool[Math.floor(Math.random() * pool.length)];
    let choices = [quizTargetWord];

    while (choices.length < 4) {
        const rand = pool[Math.floor(Math.random() * pool.length)];
        if (!choices.includes(rand)) choices.push(rand);
    }
    choices.sort(() => Math.random() - 0.5);

    optionsEl.innerHTML = choices.map(word => {
        const uz = uzDictionary[word] ? ` — ${uzDictionary[word].split(',')[0]}` : "";
        return `<button class="quiz-opt-btn" onclick="checkListeningAnswer(this, '${word}')">${word}${uz}</button>`;
    }).join('');

    playQuizAudio(1.0);
}

function playQuizAudio(rate) {
    if (quizTargetWord) speakText(quizTargetWord, rate);
}

function checkListeningAnswer(btn, selected) {
    if (listenQuizAnswered) return;
    listenQuizAnswered = true;

    const feedback = document.getElementById('quizFeedback');
    document.querySelectorAll('#quizOptions .quiz-opt-btn').forEach(b => b.disabled = true);

    if (selected === quizTargetWord) {
        btn.classList.add('correct');
        listenQuizScore++;
        document.getElementById('listenQuizScore').textContent = listenQuizScore;
        feedback.style.color = "#34d399";
        feedback.textContent = "To'g'ri topdingiz! (+1 ball)";
    } else {
        btn.classList.add('wrong');
        listenQuizScore = Math.max(0, listenQuizScore - 1);
        document.getElementById('listenQuizScore').textContent = listenQuizScore;
        feedback.style.color = "#f87171";
        feedback.textContent = `Xato! (-1 ball) Eshittirilgan so'z: "${quizTargetWord}"`;
    }
}

// Javob bermasdan "Keyingi savol" bossa ham ball ayiradi
function handleNextListeningQuiz() {
    if (!listenQuizAnswered && quizTargetWord) {
        listenQuizScore = Math.max(0, listenQuizScore - 1);
        document.getElementById('listenQuizScore').textContent = listenQuizScore;
    }
    generateListeningQuiz();
}

// ==========================================
// 2. O'ZBEKCHA -> INGLIZCHA TESTI (+1 / -1 BALL)
// ==========================================
function generateUz2EnQuiz() {
    const activePool = (getActiveList().length >= 4 ? getActiveList() : wordDatabase.top1)
        .filter(w => uzDictionary[w]);
    const pool = activePool.length >= 4 ? activePool : Object.keys(uzDictionary);

    const feedback = document.getElementById('uzQuizFeedback');
    const optionsEl = document.getElementById('uzQuizOptions');
    const listenBtn = document.getElementById('uzListenCorrectBtn');

    feedback.textContent = "";
    listenBtn.style.display = "none";
    uzQuizAnswered = false;

    uzQuizTarget = pool[Math.floor(Math.random() * pool.length)];
    document.getElementById('uzPromptWord').textContent = uzDictionary[uzQuizTarget];

    let choices = [uzQuizTarget];
    while (choices.length < 4) {
        const rand = pool[Math.floor(Math.random() * pool.length)];
        if (!choices.includes(rand)) choices.push(rand);
    }
    choices.sort(() => Math.random() - 0.5);

    optionsEl.innerHTML = choices.map(word => `
        <button class="quiz-opt-btn" onclick="checkUz2EnAnswer(this, '${word}')">${word}</button>
    `).join('');
}

function checkUz2EnAnswer(btn, selected) {
    if (uzQuizAnswered) return;
    uzQuizAnswered = true;

    const feedback = document.getElementById('uzQuizFeedback');
    const listenBtn = document.getElementById('uzListenCorrectBtn');
    const allBtns = document.querySelectorAll('#uzQuizOptions .quiz-opt-btn');

    allBtns.forEach(b => {
        b.disabled = true;
        if (b.textContent === uzQuizTarget) b.classList.add('correct');
    });

    listenBtn.style.display = "inline-flex";
    speakText(uzQuizTarget, 1.0);

    if (selected === uzQuizTarget) {
        uzQuizScore++;
        document.getElementById('uzQuizScore').textContent = uzQuizScore;
        feedback.style.color = "#34d399";
        feedback.textContent = `Barakalla! "${uzQuizTarget}" — to'g'ri javob! (+1 ball)`;
    } else {
        btn.classList.add('wrong');
        uzQuizScore = Math.max(0, uzQuizScore - 1);
        document.getElementById('uzQuizScore').textContent = uzQuizScore;
        feedback.style.color = "#f87171";
        feedback.textContent = `Xato! (-1 ball) To'g'ri inglizcha so'z: "${uzQuizTarget}"`;
    }
}

// Javob bermasdan "Keyingi so'z" bossa ball ayiradi
function handleNextUz2EnQuiz() {
    if (!uzQuizAnswered && uzQuizTarget) {
        uzQuizScore = Math.max(0, uzQuizScore - 1);
        document.getElementById('uzQuizScore').textContent = uzQuizScore;
    }
    generateUz2EnQuiz();
}

function checkUz2EnSpeech() {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    const feedback = document.getElementById('uzQuizFeedback');
    const micBtn = document.getElementById('uzMicBtn');

    if (!SpeechRecognition) {
        feedback.style.color = "#f87171";
        feedback.textContent = "Brauzeringiz ovozli tanishni qo'llab-quvvatlamaydi (Google Chrome tavsiya etiladi).";
        return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = currentAccent;
    recognition.interimResults = false;

    micBtn.classList.add('listening');
    feedback.style.color = "#60a5fa";
    feedback.textContent = "Eshitilmoqda... Tarjimasini inglizcha ayting!";

    recognition.start();

    recognition.onresult = (event) => {
        const spoken = event.results[0][0].transcript.trim().toLowerCase().replace(/[.,!?]/g, "");
        const score = calculateSimilarity(spoken, uzQuizTarget.toLowerCase());

        if (score >= 85) {
            const matchingBtn = Array.from(document.querySelectorAll('#uzQuizOptions .quiz-opt-btn'))
                .find(b => b.textContent === uzQuizTarget);
            if (matchingBtn && !uzQuizAnswered) {
                checkUz2EnAnswer(matchingBtn, uzQuizTarget);
            }
            feedback.style.color = "#34d399";
            feedback.innerHTML = `Ajoyib talaffuz! Siz <strong>"${spoken}"</strong> dedingiz (${score}%). (+1 ball)`;
        } else {
            feedback.style.color = "#fbbf24";
            feedback.innerHTML = `Siz <strong>"${spoken}"</strong> dedingiz. Kutilgan so'z bilan moslik: ${score}%. Yana urinib ko'ring!`;
        }
    };

    recognition.onerror = () => {
        feedback.style.color = "#f87171";
        feedback.textContent = "Ovoz eshitilmadi yoki mikrofonga ruxsat berilmagan.";
    };

    recognition.onend = () => {
        micBtn.classList.remove('listening');
    };
}

function speakUzTarget() {
    if (uzQuizTarget) speakText(uzQuizTarget, 0.95);
}

init();