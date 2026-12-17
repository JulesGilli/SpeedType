import { GameMode } from '../types/GameMode';

// Pool commun, partagé par tous les modes : des répliques, sons viraux et
// expressions qu'on se balance sur TikTok / Twitter et dans la vraie vie.
// La vibe : des PHRASES qu'on dit, pas des noms propres (pas de liste de
// streamers, de rappeurs ou de jeux — ça fait catalogue de geek).
// Règles d'écriture : minuscules, sans accents, sans tirets, sans chiffres
// (lettres + espaces + apostrophes).
const COMMON_WORDS = [
  // Sons viraux et répliques
  "just vibing", "chill chill", "degat degat", "madame la directrice", "wsh pelo",
  "poudre de perlimpinpin", "des chevals", "c'est les tenebres", "for sure", "six seven",
  "test cedric", "quoicoubeh", "apagnan", "t'as les cramptes", "crampte", "sah quel plaisir",
  "mais c'etait sur en fait", "pas venue ici pour souffrir", "non mais allo quoi",
  "chef un petit verre on a soif", "pognon de dingue", "je traverse la rue",
  "c'est notre projet", "la republique c'est moi", "ca va bien se passer", "bonsoir non",
  "le pire c'est qu'il a raison", "la vie c'est pas un kiwi", "c'est marseille bebe",
  "ici c'est paris", "wesh alors", "le j c'est le s", "ekip", "la mala", "binks",
  "second poteau pavard", "siuuu",
  // Quoi ? Feur.
  "feur", "quoi feur", "pour feur", "oui stiti", "stiti", "hein deux", "non bril",
  "commandant cousteau",
  // Ça dit quoi
  "wesh", "wsh", "wesh la team", "wesh la zone", "wsh bg", "ca dit quoi", "bien ou bien",
  "bien ou quoi", "c'est comment", "on dit quoi", "la forme ou quoi", "trkl", "trkl et toi",
  "au calme", "tranquille au calme", "on chill", "on vibe", "ca vibe", "bonne vibe",
  "tu vois la vibe", "tu vois le genre", "t'as capte", "tu captes", "t'as la vision", "t'as vu",
  "allez ca part", "allez ciao", "c'est ciao", "la bise", "coeur sur toi", "force a toi",
  "que de la force", "que du love", "big up", "on est ensemble", "on est la", "on lache rien",
  "on se capte", "a plus dans le bus",
  // Les potes
  "pelo", "poto", "frerot", "frero", "frate", "oh frate", "le sang", "sang de la veine",
  "la mif", "mon reuf", "mon gars sur", "mon gate", "bestie", "la team", "les reufs", "gros",
  "bg", "trop bg", "un pain", "la boulangerie est ouverte", "le crush", "le boss", "le patron",
  "le goat", "goatesque", "la daronne", "le daron",
  // Réactions
  "masterclass", "dinguerie", "quelle dinguerie", "c'est une dinguerie", "banger", "pepite",
  "c'est pepite", "ca regale", "ca give", "au prime", "c'est carre", "carre", "valide",
  "je valide", "c'est valide", "c'est incr", "c'est le feu", "c'est lourd", "du lourd",
  "c'est propre", "c'est sale", "du sale", "c'est violent", "trop fort", "il est chaud",
  "en legende", "une frappe", "une tuerie", "de ouf", "truc de ouf", "de fou",
  "truc de malade", "grave", "archi", "trop vrai", "tellement vrai", "pas faux",
  "il a pas tort", "j'avoue", "en vrai", "en sah", "du coup", "genre", "en mode", "apres hein",
  "enfin bref", "voila quoi", "bah oui", "bah non", "ah ouais chaud", "ah ouais quand meme",
  "mais nan", "nan mais serieux", "t'es serieux la", "t'as peur", "c'est pour me tuer",
  "en sueur", "y'a pas a", "je crie", "je hurle", "je suis au sol", "j'suis dead", "dead ca",
  "t'as trop dead ca", "jpp", "mdr", "ptdr", "aled", "oskour", "en pls", "au bout de ma vie",
  "j'ai perdu ma dignite", "le respect est mort", "lunaire", "solaire", "c'est lunaire",
  "on n'est pas pret", "attends la fin", "litteralement moi", "c'est tellement toi", "aura",
  "plus mille aura", "moins mille aura", "points d'aura", "aura farming", "battle d'aura",
  "pookie", "delulu", "red flag", "green flag", "hot take", "une take", "pnj",
  "comportement de pnj", "le lore", "plot twist", "starter pack", "t'as pas la ref",
  "pas sur la meme timeline", "tout whippin", "ok boomer",
  // Le seum
  "le seum", "j'ai le seum", "cheh", "bien fait", "miskine", "la hess", "c'est la hess",
  "c'est chaud", "trop chaud", "abuse", "t'abuses", "chelou", "relou", "trop relou",
  "ca me saoule", "tu me saoules", "la flemme", "j'ai la flemme", "flemme de ouf",
  "pas le time", "bof", "pas ouf", "c'est mid", "sans plus", "cringe", "malaisant",
  "la genance", "en goumin", "goumin", "dans la sauce", "c'est gate", "ca part en vrille",
  "ca part loin", "c'est la merde", "c'est quoi ce bordel", "il se passe quoi",
  "j'ai rien compris", "quelqu'un m'explique", "balek", "osef", "askip", "jsp", "belek", "izi",
  "azy", "tkt", "tkt frerot", "c'est gere", "c'est r", "ca va aller",
  // Vannes et clashs
  "ratio", "flop", "gros flop", "floper", "eclate au sol", "claque au sol", "eclatax",
  "t'es guez", "t'es cooked", "cooked", "t'es fini", "c'est termine", "redescends",
  "redescends frerot", "tu forces", "arrete de forcer", "le forceur", "on va se detendre",
  "calme toi", "du calme", "mytho", "gros mytho", "arrete de mytho", "il a du vice", "bouffon",
  "gros bouffon", "quel clown", "guignol", "tocard", "t'es qui toi", "on te connait pas",
  "qui t'a demande", "on t'a pas sonne", "t'as cru quoi", "tu vas faire quoi",
  "viens on s'explique", "touche de l'herbe", "va dormir", "rentre chez toi", "degage",
  "casse toi", "ferme la", "ta gueule", "ferme ta gueule", "nique ta mere", "ntm",
  "bat les couilles", "casse couilles", "putain", "putain mec", "fait chier", "skill issue",
  "rage quit", "gg", "ez", "noob", "go next",
  // Parole
  "source tkt", "trust", "je te jure", "tu jures", "sur ma vie", "crois moi", "cap ou pas cap",
  "pas cap", "tu preferes", "action ou verite", "info ou intox",
  // En cours
  "madame j'ai fini", "c'est pas moi madame", "madame il copie", "c'est note",
  "ca compte dans la moyenne", "prof absent", "viens on seche", "heure de colle",
  "mot dans le carnet", "j'ai oublie mon cahier", "y'a controle", "parcoursup", "pronote",
  "bac blanc", "la cantine", "cour de recre",
  // Les darons
  "c'est pas versailles ici", "range ta chambre", "t'as fait tes devoirs",
  "eteins ton telephone", "a table", "on verra", "parce que c'est comme ca",
  "demande a ton pere", "je compte jusqu'a trois", "quand j'avais ton age",
  "tant que tu vis sous mon toit",
  // Chef, un grec
  "oui chef", "merci chef", "chef un grec", "salade tomate oignon", "sauce algerienne",
  "sauce blanche harissa", "sur place ou a emporter", "tacos trois viandes", "crousty",
  "un grec", "t'as pas un chargeur", "t'as pas un euro", "plus de batterie",
  "un pourcent de batterie", "partage de co", "t'as la co",
  // Réseaux
  "pov", "storytime", "la trend", "pour toi", "lien en bio", "abonne toi", "lache un like",
  "active la cloche", "partie deux", "identifie ton pote", "ignorer le message",
  "laisse en vu", "viens dm", "story privee", "message vocal", "les flammes", "le drama",
  "se faire cancel", "rage bait", "en tt", "mode avion",
  // Ça rime
  "t'inquiete paupiette", "a l'aise blaise", "tranquille emile", "ca roule ma poule",
  "cool raoul", "relax max",
  // Du sud
  "tarpin", "tarpin bien", "degun", "on craint degun", "fada", "t'es fada", "peuchere", "minot",
  "chocolatine", "pain au chocolat",
  // La vie
  "le charbon", "je charbonne", "mindset", "le taff", "la moula", "claquettes chaussettes",
  "les bails", "c'est quoi les bails", "goleri", "c'est goleri", "enorme et sec", "basic fit",
  "aller a la salle", "jour de jambes", "le crous", "repas a un euro", "pates au beurre",
  "les apl", "le permis",
];

// Mots spécifiques à chaque mode, pour varier le ressenti d'un mode à l'autre.
const MODE_WORDS: Record<GameMode, string[]> = {
  classique: [
    "coup critique", "boss final", "partie parfaite", "sans faute", "meilleur score",
    "nouveau record", "premier sang", "tir en pleine tete", "code de triche",
    "point de sauvegarde", "vie bonus", "niveau suivant", "combo parfait", "victoire royale",
    "top un", "dans le mille", "remontada", "fin de partie",
    // Réplique trop longue pour les autres modes : réservée au Classique.
    "des chevals qui appellent des chevals",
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
    "vibe", "mood", "clip", "chill", "vocal", "story", "like", "notif", "pelo", "meme",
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
    "wesh", "seum", "cheh", "feur", "aura", "goat", "ratio", "flop", "pelo", "gang",
    "mdr", "jpp", "ouf", "izi", "tkt", "grave", "archi", "carre", "poto", "frerot",
    "chef", "sauce", "chill", "degat", "binks", "ciao", "banger", "pepite", "kebab", "tacos",
    "pookie", "apagnan", "crampte", "valide", "stiti", "frate",
  ],
  chiffres: [], // généré à la volée (nombres de 3 à 8 chiffres)
  // Mode Miroir : mots simples d'un seul tenant (le joueur doit les taper à l'envers).
  miroir: [
    "tacos", "kebab", "crousty", "tranquille", "insta", "story", "frerot", "chill", "dinguerie",
    "ratio", "flop", "aura", "goat", "wesh", "seum", "cheh", "feur", "poto", "pelo", "degat",
    "tarpin", "bouffon", "flemme", "banger",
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

// Longueur max par mode : une longue réplique est injouable quand le mot disparaît
// (Mémoire / Chaos) ou quand le temps par mot est compté (Blitz).
const MAX_LEN: Record<string, number> = { memoire: 20, chaos: 20, blitz: 24 };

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
    const max = MAX_LEN[mode] ?? Infinity;
    bag = shuffle(
      [...new Set([...base, ...(MODE_WORDS[mode as GameMode] ?? [])])].filter((w) => w.length <= max)
    );
    bags[mode as GameMode] = bag;
  }
  return bag.pop() as string;
};

// Mots courts (≤ 6 lettres) pour les bonus du mode Blitz : doivent rester rapides à taper.
const SHORT_WORDS = [
  'wesh', 'seum', 'cheh', 'feur', 'aura', 'goat', 'ratio', 'flop', 'gg', 'ez',
  'noob', 'pelo', 'gang', 'lag', 'bg', 'mdr', 'ptdr', 'jpp', 'tkt', 'azy',
  'izi', 'ouf', 'grave', 'archi', 'carre', 'poto', 'gros', 'chef', 'sauce', 'chill',
  'degat', 'ekip', 'binks', 'ciao', 'stiti', 'valide', 'frate', 'tarpin', 'degun', 'fada',
  'flemme', 'bof', 'wsh', 'sah', 'trkl', 'pnj', 'lore', 'vibe', 'mood', 'cooked',
  'kebab', 'tacos', 'grec', 'crous', 'pepite', 'banger', 'pookie', 'mytho', 'clown', 'trust',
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
