import { GameMode } from '../types/GameMode';

// Pool commun, partagé par tous les modes : 100 % références françaises
// version Gen Z (TikTok, Twitch/YouTube, rap actuel, jeux, anime, foot, vie de
// lycéen/étudiant). Pas de refs de darons : ni vieille télé, ni vieux ciné, ni BD.
// Règles d'écriture : minuscules, sans accents, sans tirets, sans chiffres
// (lettres + espaces + quelques apostrophes) pour une frappe fluide.
const COMMON_WORDS = [
  // TikTok / argot
  "quoicoubeh", "apagnan", "feur", "stiti", "hein deux", "crampte", "t'as les cramptes",
  "masterclass", "dinguerie", "quelle dinguerie", "banger", "pepite", "aura", "plus mille aura",
  "moins mille aura", "le goat", "goatesque", "pookie", "le sang", "sang de la veine", "la mif",
  "frerot", "frero", "poto", "mon gate", "wesh", "wesh alors", "wesh la team", "ca dit quoi",
  "bien ou bien", "trkl", "tkt frerot", "c'est gere", "azy", "jpp", "askip", "jsp", "osef",
  "balek", "mdr", "ptdr", "en vrai", "en sah", "du coup", "genre", "en mode", "de ouf",
  "truc de ouf", "de fou", "truc de malade", "grave", "archi", "c'est carre", "valide",
  "je valide", "c'est incr", "le seum", "j'ai le seum", "cheh", "miskine", "la hess", "belek",
  "chelou", "relou", "abuse", "mytho", "gros mytho", "la genance", "malaisant", "cringe",
  "en pls", "au bout de ma vie", "je crie", "je hurle", "aled", "oskour", "dead ca",
  "c'est ciao", "eclate au sol", "eclatax", "lunaire", "le crush", "ghoste", "red flag",
  "green flag", "delulu", "pick me", "bestie", "pnj", "comportement de pnj",
  "personnage principal", "le lore", "plot twist", "starter pack", "ok boomer", "ratio", "flop",
  "gros flop", "sah quel plaisir", "claquettes chaussettes", "en goumin", "dans la sauce",
  "du sale", "la moula", "izi", "bg", "trop bg", "la daronne", "le daron", "oui chef", "goleri",
  "les bails", "le charbon", "je charbonne", "mindset",
  // Réseaux
  "la trend", "pour toi", "fyp", "pov", "storytime", "grwm", "un edit", "live tiktok",
  "lien en bio", "pouce bleu", "lache un like", "abonne toi", "active la cloche",
  "code createur", "code promo", "video sponso", "le drama", "se faire cancel", "clash",
  "thread", "en tt", "bait", "rage bait", "snap", "les flammes", "snap score", "bereal", "insta",
  "story privee", "viens dm", "laisse en vu", "message vocal", "groupe de classe", "vinted",
  "spotify wrapped", "partage de connexion", "batterie faible", "mode avion", "chatgpt",
  "demande a chatgpt",
  // Twitch / YouTube
  "squeezie", "yo tout le monde", "qui est l'imposteur", "gp explorer", "inoxtag", "kaizen",
  "michou", "team crouton", "lebouseuh", "valouzz", "gotaga", "doigby", "kameto",
  "karmine corp", "kcorp", "blue wall", "prime", "zerator", "zevent", "zlan", "trackmania cup",
  "aminematue", "stream for humanity", "eleven all stars", "billy", "flamby", "anyme", "maghla",
  "baghera", "horty", "ponce", "etoiles", "mister mv", "antoine daniel", "domingo", "popcorn",
  "joyca", "mastu", "seb la frite", "mister v", "amixem", "mcfly et carlito", "tibo inshape",
  "enorme et sec", "lena situations", "hugo decrypte", "legend", "vilebrequin", "multipla",
  "cyprien", "natoo", "le rire jaune", "wankil studio", "locklear", "fuze", "furious jumper",
  "frigiel", "siphano", "aypierre", "fanta et bob", "david lafarge", "salut a tous les amis",
  "feldup", "micode", "konbini", "le tchat", "les viewers", "sub goal", "le modo", "ban def",
  "la rediff", "clippe ca", "les drops", "raid",
  // Jargon gaming / esport
  "gg", "gg wp", "bien joue", "ez", "noob", "tryhard", "rage quit", "afk", "go next",
  "ff quinze", "nerf", "buff", "trop fume", "trop cheate", "broken", "smurf", "hard carry",
  "jungle diff", "skill issue", "one shot", "clutch", "ace", "no scope", "spawn kill",
  "sale campeur", "main yasuo", "otp", "la meta", "tier list", "god tier", "speedrun",
  "world record", "glitch", "patch note", "mise a jour", "skin", "pay to win", "free to play",
  "ranked", "elo hell", "top frag", "kda", "report", "mute all", "ca lag", "le ping",
  "deco reco", "setup", "pc gamer", "clavier mecanique", "la manette bug", "game pass",
  "soldes steam", "discord", "viens vocal", "serveur discord", "vitality", "zywoo", "solary",
  "gentle mates", "la lfl", "kings league",
  // Jeux
  "fortnite", "bus de combat", "la tempete", "passe de combat", "v bucks", "tilted",
  "minecraft", "creeper", "enderman", "ender dragon", "netherite", "redstone", "villageois",
  "herobrine", "survie hardcore", "roblox", "robux", "brookhaven", "brawl stars", "corbac",
  "trophees", "clash royale", "la buche", "chevaucheur de cochon", "mega chevalier", "pekka",
  "elixir", "roi qui rit", "clash of clans", "fut champions", "pack opening", "walkout",
  "mode carriere", "rocket league", "quel arret", "league of legends", "pentakill", "valorant",
  "spike posee", "counter strike", "rush b", "gta six", "gta rp", "among us", "imposteur",
  "reunion d'urgence", "mario kart", "carapace bleue", "zelda", "animal crossing",
  "elden ring", "silksong", "clair obscur", "expedition", "esquie", "trackmania",
  "geometry dash", "subway surfers", "warzone", "goulag", "genshin", "gacha", "lethal company",
  "fnaf", "backrooms", "geoguessr", "dofus", "wakfu", "iop", "bouftou", "kamas",
  "lapins cretins", "bwaaah", "just dance", "switch deux", "ps cinq", "paris games week",
  // Pokémon en VF
  "pikachu", "salameche", "carapuce", "bulbizarre", "dracaufeu", "rondoudou", "ronflex",
  "magicarpe", "leviator", "evoli", "psykokwak", "tortank", "miaouss", "ectoplasma",
  "attrapez les tous", "team rocket", "bourg palette", "cartes pokemon", "booster",
  "pokemon go",
  // Anime / manga
  "one piece", "chapeau de paille", "fruit du demon", "roi des pirates", "luffy", "zoro",
  "gear cinq", "haki des rois", "le scan", "pas de spoil", "naruto", "multi clonage",
  "rasengan", "sharingan", "hokage", "dragon ball", "sangoku", "vegeta", "kamehameha",
  "super saiyan", "attaque des titans", "eren", "livai", "demon slayer", "jujutsu kaisen",
  "gojo", "sukuna", "extension du territoire", "hunter x hunter", "solo leveling", "leve toi",
  "shonen", "isekai", "otaku", "cosplay", "japan expo", "crunchyroll", "webtoon", "manga",
  // Rap / musique
  "jul", "le j c'est le s", "bande organisee", "tchikita", "sch", "mathafack", "ninho", "gazo",
  "la drill", "tiakola", "meuda", "theodora", "kongolese sous bbl", "bouyon", "kompa", "niska",
  "pouloulou", "damso", "nekfeu", "orelsan", "basique", "pnl", "qlf", "au dd", "hamza",
  "sauce god", "sdm", "bolide allemand", "werenoi", "plk", "petrouchka", "zola", "laylow",
  "luidji", "josman", "vald", "lorenzo", "la feve", "yame", "becane", "gambi", "la mano", "tif",
  "aya nakamura", "djadja", "copines", "angele", "stromae", "papaoutai", "wejdene", "anissa",
  "eva queen", "ronisia", "gims", "sois pas timide", "dadju", "tayc", "franglish",
  "joe dwet file", "naps", "la kiffance", "soolking", "bigflo et oli", "santa",
  "pierre garnier", "helena", "star academy", "zaho de sagazan", "trei degete", "oxyz",
  "bye bye", "lujipeka",
  // Séries / ciné / humour
  "koh lanta", "denis brogniart", "les poteaux", "lupin", "omar sy", "skam france", "en place",
  "les segpa", "bac nord", "amour ouf", "monte cristo", "pierre niney", "squid game",
  "un deux trois soleil", "casa de papel", "bella ciao", "stranger things", "mercredi",
  "paul mirabel", "panayotis", "redouane bougheraba", "djimo", "roman frayssinet", "ines reg",
  "paillettes kevin", "laura felpin", "fary", "montreux comedy", "c'est pas sorcier",
  "code lyoko", "xana", "totally spies", "miraculous", "ladybug", "chat noir",
  "oggy et les cafards", "titeuf", "foot deux rue", "galactik football", "gulli", "kirikou",
  // Sport
  "mbappe", "kyks", "dembele", "ballon d'or", "champions d'europe", "ici c'est paris",
  "luis enrique", "desire doue", "barcola", "zaire emery", "droit au but", "le classico",
  "griezmann", "grizou", "giroud", "ngolo kante", "second poteau pavard", "champions du monde",
  "deux etoiles", "allez les bleus", "benzema", "zizou", "siuuu", "lamine yamal", "petit pont",
  "pleine lucarne", "un five", "maillot floque", "wembanyama", "wemby", "leon marchand",
  "jo de paris", "phryge", "teddy riner", "antoine dupont", "ciryl gane", "bon gamin",
  "benoit saint denis", "cedric doumbe", "ufc paris", "pierre gasly", "isack hadjar",
  "formule un",
  // Bouffe
  "tacos trois viandes", "sauce algerienne", "sauce fromagere", "crousty", "kebab", "un grec",
  "salade tomate oignon", "cheese naan", "tenders", "bucket kfc", "mcdo", "nuggets",
  "mcflurry", "big mac", "burger king", "smash burger", "bubble tea", "matcha latte",
  "chocolat dubai", "crookie", "buldak", "takis", "monster", "red bull", "oasis tropical",
  "capri sun", "ice tea peche", "pates au beurre", "pates carbo", "le crous",
  "repas a un euro", "kinder bueno", "crepe nutella", "chocapic", "pom potes", "uber eats",
  "chocolatine", "pain au chocolat", "raclette",
  // Vie de lycéen / étudiant
  "parcoursup", "pronote", "bac blanc", "grand oral", "le brevet", "heure de colle",
  "cour de recre", "partiels", "le rattrapage", "alternance", "rapport de stage",
  "job etudiant", "les apl", "pass culture", "le permis", "code de la route", "trottinette",
  "imagine r", "ouigo", "blablacar", "confinement", "cours en distanciel", "attestation",
  "basic fit", "aller a la salle", "prise de masse", "la seche", "whey", "creatine",
  "jour de jambes", "developpe couche", "strava", "nike tn", "air force one",
  "survet lacoste", "sacoche", "doudoune", "jean baggy", "tote bag", "labubu", "airpods",
  "shein", "le taff",
];

// Mots spécifiques à chaque mode, pour varier le ressenti d'un mode à l'autre.
const MODE_WORDS: Record<GameMode, string[]> = {
  classique: [
    "coup critique", "boss final", "partie parfaite", "sans faute", "meilleur score",
    "nouveau record", "premier sang", "tir en pleine tete", "code de triche",
    "point de sauvegarde", "vie bonus", "niveau suivant", "combo parfait", "victoire royale",
    "top un", "dans le mille", "remontada", "fin de partie",
  ],
  leet: [
    "mot de passe", "wifi public", "vpn gratuit", "mode sombre", "ecran bleu", "adresse ip",
    "ban ip", "code source", "double authentification", "serveur prive", "mod menu", "aimbot",
    "wallhack", "anti cheat", "alt f quatre", "ctrl z",
  ],
  inversé: [
    "telephone", "ecouteurs", "chargeur", "notification", "playlist", "algorithme",
    "abonnement", "filtre", "selfie", "emoji", "sticker", "hashtag", "pseudo", "avatar",
    "streamer", "influenceur",
  ],
  memoire: [
    "vibe", "mood", "clip", "sub", "vocal", "story", "like", "notif", "emote", "meme",
    "troll", "hype", "spam", "wifi", "appli", "swipe",
  ],
  blind: [
    "bonjour", "merci", "clavier", "souris", "fenetre", "ananas", "banane", "orange", "cerise",
    "fraise", "carotte", "tomate", "salade", "fromage", "brioche", "lumiere",
  ],
  endless: [], // le mode endless utilise ses propres phrases
  // Mode Fixe : liste courte et STABLE. Volontairement limitée pour que les
  // joueurs finissent par la connaître par cœur et exploser leurs scores.
  // (Longueur moyenne gardée proche de l'ancienne liste pour des scores comparables.)
  fixe: [
    "wesh", "seum", "cheh", "feur", "aura", "goat", "ratio", "flop", "noob", "nerf",
    "mdr", "jpp", "ouf", "izi", "tkt", "grave", "archi", "carre", "poto", "frerot",
    "chef", "sauce", "dofus", "wakfu", "wemby", "ciao", "banger", "pepite", "kebab", "tacos",
    "pookie", "apagnan", "crampte", "valide", "stiti", "issou",
  ],
  chiffres: [], // généré à la volée (nombres de 3 à 8 chiffres)
  // Mode Miroir : mots simples d'un seul tenant (le joueur doit les taper à l'envers).
  miroir: [
    "tacos", "kebab", "crousty", "squeezie", "insta", "story", "fortnite", "emote", "minecraft",
    "ratio", "flop", "aura", "goat", "wesh", "seum", "cheh", "feur", "poto", "manga", "pseudo",
    "avatar", "pikachu", "michou", "inoxtag",
  ],
};

// Modes dont le pool est autonome : on n'y mélange PAS les mots communs
// (mots courts mémorisables pour Fixe ; mots simples sans espace pour Miroir).
const DEDICATED_ONLY: GameMode[] = ['fixe', 'miroir'];

// Nombre aléatoire de 3 à 8 chiffres (1er chiffre non nul pour rester naturel).
const getRandomNumber = () => {
  const len = 3 + Math.floor(Math.random() * 6); // 3..8
  let s = String(1 + Math.floor(Math.random() * 9));
  for (let i = 1; i < len; i++) s += Math.floor(Math.random() * 10);
  return s;
};

const shuffle = <T,>(arr: T[]): T[] => {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};

// Sac mélangé par mode : on épuise tout le pool avant de répéter un mot.
const bags: Partial<Record<GameMode, string[]>> = {};

// Mode Fixe : pas de mélange du tout, on avance dans la liste dans l'ordre,
// toujours le même, pour que la partie soit identique à chaque fois.
let fixeIndex = 0;
export const resetFixeSequence = () => { fixeIndex = 0; };

// Tire un mot pour un mode donné, sans répétition tant que le pool n'est pas épuisé.
// Accepte aussi les modes hardcore (chaos/sudden) -> pool commun.
export const getRandomWord = (mode: string = 'classique') => {
  // Mode Chiffres : rien à mémoriser, on génère un nombre à la volée.
  if (mode === 'chiffres') return getRandomNumber();

  // Mode Fixe : ordre fixe et déterministe, jamais mélangé.
  if (mode === 'fixe') {
    const list = MODE_WORDS.fixe;
    const word = list[fixeIndex % list.length];
    fixeIndex++;
    return word;
  }

  let bag = bags[mode as GameMode];
  if (!bag || bag.length === 0) {
    // Les modes autonomes n'utilisent QUE leur propre liste (pas les mots communs).
    const base = DEDICATED_ONLY.includes(mode as GameMode) ? [] : COMMON_WORDS;
    // Set : un mot présent dans les deux listes ne sort qu'une fois par tour de sac.
    bag = shuffle([...new Set([...base, ...(MODE_WORDS[mode as GameMode] ?? [])])]);
    bags[mode as GameMode] = bag;
  }
  return bag.pop() as string;
};

// Mots courts (≤ 6 lettres) pour les bonus du mode Blitz : doivent rester rapides à taper.
const SHORT_WORDS = [
  'wesh', 'seum', 'cheh', 'feur', 'aura', 'goat', 'ratio', 'flop', 'gg', 'ez',
  'noob', 'nerf', 'buff', 'lag', 'bg', 'mdr', 'ptdr', 'jpp', 'tkt', 'azy',
  'izi', 'ouf', 'grave', 'archi', 'carre', 'poto', 'gros', 'chef', 'sauce', 'dofus',
  'wakfu', 'iop', 'kamas', 'jul', 'wemby', 'ciao', 'stiti', 'valide', 'afk', 'ace',
  'diff', 'carry', 'smurf', 'skin', 'clip', 'sub', 'snap', 'insta', 'pnj', 'lore',
  'vibe', 'mood', 'issou', 'kebab', 'tacos', 'grec', 'crous', 'pepite', 'banger', 'pookie',
];

// Tire un mot court au hasard (bonus Blitz).
export const getShortWord = () => SHORT_WORDS[Math.floor(Math.random() * SHORT_WORDS.length)];

// Replace letters with numbers or reverse the word
export const modifyWord = (
  word: string,
  includeNumbers = true,
  reverseWords = true
): {
  modified: string;
  originalWord: string;
  isLeet: boolean;
  isReversed: boolean;
} => {
  const originalWord = word;

  const types: string[] = [];
  if (includeNumbers) types.push("number");
  if (reverseWords) types.push("reverse");
  types.push("none");

  const randomType = types[Math.floor(Math.random() * types.length)];

  if (randomType === "number") {
    let modified = word;
    let isLeet = false;
    const replacements: Record<string, string> = {
      'a': '4',
      'e': '3',
      'i': '1',
      'o': '0',
      's': '5',
      't': '7'
    };
    for (const [letter, number] of Object.entries(replacements)) {
      if (modified.includes(letter) && Math.random() < 0.7) {
        modified = modified.replace(letter, number);
        isLeet = true;
      }
    }
    return { modified, originalWord, isLeet, isReversed: false };
  }

  if (randomType === "reverse") {
    const modified = word.split('').reverse().join('');
    return { modified, originalWord, isLeet: false, isReversed: true };
  }

  return { modified: word, originalWord, isLeet: false, isReversed: false };
};


// Mots par minute : convention standard = (caractères corrects / 5) / minutes.
export const computeWpm = (correctChars: number, durationSec: number) => {
  const minutes = durationSec / 60;
  if (minutes <= 0) return 0;
  return Math.round((correctChars / 5) / minutes);
};

// Calculate score based on word length, time taken, and combo
export const calculateScore = (
  wordLength: number,
  timeTaken: number,
  comboCount: number,
  isLeet: boolean = false,
  isReversed: boolean = false
) => {
  let baseScore = wordLength * 5;

  // Vitesse
  const speedMultiplier = Math.max(0.5, Math.min(3, 5 / Math.max(1, timeTaken)));

  // Combo
  const comboMultiplier = 1 + comboCount * 0.1;

  // Bonus si le mot est modifié
  const leetBonus = isLeet ? 1.4 : 1;        // +40% si le mot a des chiffres
  const reverseBonus = isReversed ? 1.4 : 1; // +40% si le mot est inversé

  const finalScore = Math.round(
    baseScore * speedMultiplier * comboMultiplier * leetBonus * reverseBonus
  );

  return finalScore;
};
