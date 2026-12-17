import { GameMode } from '../types/GameMode';

// Pool commun, partagé par tous les modes : 100 % références françaises,
// des plus récentes (TikTok, Twitch, rap) aux plus vieilles (télé, BD, cinéma).
// Règles d'écriture : minuscules, sans accents, sans tirets, sans chiffres
// (lettres + espaces + quelques apostrophes) pour une frappe fluide.
const COMMON_WORDS = [
  // TikTok / argot d'aujourd'hui
  "quoicoubeh", "apagnan", "feur", "crampte", "t'as les cramptes", "masterclass", "dinguerie",
  "quelle dinguerie", "banger", "pepite", "aura", "plus mille aura", "moins mille aura", "le goat",
  "pookie", "le sang", "sang de la veine", "la mif", "frerot", "poto", "wesh", "wesh alors",
  "wesh la zone", "ca dit quoi", "bien ou bien", "trkl", "tkt frerot", "jpp", "askip", "oklm",
  "tmtc", "osef", "balek", "mdr", "ptdr", "xptdr", "en vrai", "du coup", "genre", "en mode",
  "de ouf", "truc de ouf", "grave", "archi", "c'est carre", "le seum", "j'ai le seum", "cheh",
  "miskine", "la hess", "belek", "chelou", "relou", "en scred", "a donf", "au taquet", "du lourd",
  "trop frais", "la classe", "la genance", "malaisant", "en pls", "au bout de ma vie", "choque decu",
  "le crush", "ghoste", "la trend", "pour toi", "lien en bio", "pouce bleu", "lache un like",
  "abonne toi", "active la cloche", "code promo", "le drama", "clash",
  "ratio", "flop", "gros flop", "sah quel plaisir", "claquettes chaussettes", "enjaillement",
  "en goumin", "dans la sauce", "du sale", "la moulaga", "izi", "tarpin", "degun", "fada",
  "peuchere", "minot", "boloss", "kikoolol", "la daronne", "le daron", "j'ai glisse chef", "oui chef",
  // Expressions de daron
  "ca passe creme", "nickel chrome", "tranquille emile", "cool raoul", "relax max",
  "ca roule ma poule", "en voiture simone", "c'est parti mon kiki", "saperlipopette", "sapristi",
  "poudre de perlimpinpin", "abracadabra", "tagada tsoin tsoin",
  "et patati et patata", "oh la la", "bah alors", "voila voila",
  // Gaming : jargon + jeux français
  "gg", "gg wp", "bien joue", "ez", "noob", "kikoo", "pgm", "tryhard", "rage quit", "noraj",
  "rekt", "afk", "go next", "nerf", "full stuff", "farmer", "trop fume", "trop cheate",
  "sale campeur", "ca lag", "deco reco", "la manette bug", "carte memoire",
  "souffler dans la cartouche", "lan party", "cyber cafe", "meuporg",
  "dofus", "wakfu", "bouftou", "tofu", "iop", "sacrieur", "eniripsa", "kamas", "astrub", "bonta",
  "brakmar", "rayman", "lapins cretins", "bwaaah", "adibou", "trackmania", "just dance",
  "dead cells", "clair obscur", "expedition", "ceux qui viendront apres", "esquie",
  "gommage", "ubisoft", "ankama",
  // Pokémon en VF
  "pikachu", "salameche", "carapuce", "bulbizarre", "dracaufeu", "rondoudou", "ronflex",
  "magicarpe", "leviator", "evoli", "psykokwak", "tortank", "miaouss", "ectoplasma",
  "attrapez les tous", "team rocket", "bourg palette", "professeur chen",
  // Twitch / YouTube / esport
  "zevent", "karmine corp", "kcorp", "blue wall", "kameto", "zerator", "gotaga", "squeezie",
  "inoxtag", "kaizen", "michou", "domingo", "popcorn", "ponce", "antoine daniel", "what the cut",
  "mister mv", "etoiles", "joueur du grenier", "bob lennon", "pyro barbare", "trackmania cup",
  "gp explorer", "eleven all stars", "le tchat", "les viewers", "sub goal", "le modo", "ban def",
  "vitality", "zywoo", "solary", "gentle mates", "la lfl", "jvc", "issou", "risitas", "khey",
  "pave cesar", "cyprien", "natoo", "mcfly et carlito", "amixem", "lena situations",
  "hugo decrypte", "palmashow", "golden moustache", "studio bagel", "salut les geeks",
  "point culture", "wankil studio", "aypierre", "frigiel", "siphano", "furious jumper", "konbini",
  // Musique : du rap d'aujourd'hui aux tubes de mariage
  "jul", "le j c'est le s", "bande organisee", "tchikita", "aya nakamura", "djadja", "stromae",
  "alors on danse", "papaoutai", "formidable", "orelsan", "basique", "bigflo et oli", "nekfeu",
  "pnl", "qlf", "au dd", "booba", "kaaris", "niska", "pouloulou", "sch", "mathafack", "ninho",
  "gazo", "tiakola", "theodora", "gims", "sapes comme jamais", "bella", "wati by night",
  "magic system", "magic in the air", "ramenez la coupe", "la kiffance", "wejdene", "anissa",
  "angele", "daft punk", "david guetta", "indochine", "johnny", "allumer le feu", "celine dion",
  "claude francois", "alexandrie alexandra", "les lacs du connemara", "les sardines",
  "la danse des canards", "les demons de minuit", "nuit de folie",
  "voyage voyage", "joe dassin", "edith piaf", "mc solaar", "iam",
  "diams", "la boulette", "lorie", "la positive attitude", "alizee", "moi lolita", "k maro",
  "femme like u", "tragedie", "manau", "la tribu de dana", "jordy", "pigloo", "un monde parfait",
  "rene la taupe", "mignon mignon", "tecktonik", "pierre garnier", "santa", "zaho de sagazan",
  "louane", "vianney", "kendji",
  // Télé
  "koh lanta", "denis brogniart", "irrevocable", "les poteaux", "le totem",
  "fort boyard", "pere fouras", "passe partout", "felindra tete de tigre", "top chef",
  "star academy", "loft story", "secret story", "les marseillais", "allo quoi", "non mais allo",
  "questions pour un champion", "julien lepers", "je suis je suis", "motus", "boule noire",
  "le juste prix", "c'est mon dernier mot", "le maillon faible", "burger quiz", "kamoulox",
  "intervilles", "la vachette", "le compte est bon", "c'est pas sorcier", "fred et jamy",
  "la petite voix", "club dorothee", "minikeums", "les guignols", "les inconnus", "les nuls",
  "kaamelott", "c'est pas faux", "on en a gros", "perceval", "karadoc", "sloubi",
  "le gras c'est la vie", "bref", "un gars une fille", "camera cafe", "scenes de menages",
  "plus belle la vie", "magnifaik", "telefoot",
  // BD / dessins animés
  "asterix", "obelix", "idefix", "panoramix", "potion magique", "ils sont fous ces romains",
  "par toutatis", "sanglier", "menhir", "tintin", "milou", "capitaine haddock", "mille sabords",
  "tonnerre de brest", "bachi bouzouk", "gaston lagaffe", "m'enfin", "lucky luke", "les dalton",
  "rantanplan", "marsupilami", "houba houba", "titeuf", "tcho", "c'est po juste", "kid paddle",
  "boule et bill", "les schtroumpfs", "gargamel", "le petit nicolas", "le petit prince",
  "kirikou", "code lyoko", "xana", "retour vers le passe", "totally spies", "miraculous",
  "ladybug", "chat noir", "oggy et les cafards", "foot deux rue", "galactik football",
  "les shadoks", "casimir", "gloubi boulga", "inspecteur gadget",
  "go go gadget", "esteban zia tao", "goldorak", "fulguro poing", "albator", "capitaine flam",
  "olive et tom", "nicky larson", "ken le survivant", "hokuto de cuisine", "sangoku",
  "tortue geniale", "c'est l'heure du duel",
  // Cinéma / humour
  "la cite de la peur", "chewing gum emile", "youpi dansons la carioca",
  "serge karamazov", "aucun lien", "mission cleopatre", "numerobis", "amonbofis", "otis",
  "itineris", "imhotep", "oss cent dix sept", "habile", "les visiteurs", "okay", "jacquouille",
  "jour nuit", "messire", "le diner de cons", "francois pignon", "juste leblanc", "les bronzes",
  "jean claude dusse", "sur un malentendu", "c'est cela oui", "doubitchou", "brice de nice",
  "casse", "ca farte", "les tuche", "des frites", "intouchables", 
  "biloute", "la haine", "jusqu'ici tout va bien",
  "le cinquieme element", "multipass", "amelie poulain", "les trois freres", "cent patates",
  "rabbi jacob", "la grande vadrouille", "la soupe aux choux", "ma biche", "louis de funes",
  "camping", "on attend pas patrick", "la classe americaine", "dikkenek", "lupin", "omar sy",
  "jean dujardin", "alain chabat", "eric et ramzy", "kad et olivier", "gad elmaleh",
  "florence foresti", "jamel",
  // Sport
  "zidane", "zizou", "coup de boule", "mbappe", "griezmann", "giroud", "kante",
  "second poteau pavard", "allez les bleus", "et un et deux et trois zero",
  "champions du monde", "thierry henry", "platini", "la routourne", "benzema", "ballon d'or",
  "wembanyama", "wemby", "tony parker", "teddy riner", "leon marchand", "antoine dupont",
  "tour de france", "roland garros", "droit au but", "ici c'est paris", "le classico", "panenka",
  // Bouffe / quotidien
  "baguette", "croissant", "chocolatine", "pain au chocolat", "raclette", "tartiflette", "kebab",
  "tacos trois viandes", "sauce algerienne", "sauce samourai", "salade tomate oignon",
  "oasis tropical", "capri sun", "carambar", "blague carambar", "malabar", "dragibus",
  "fraise tagada", "champomy", "orangina", "pom potes", "babybel", "apero", "saucisson",
  "merguez", "barbecue", "la chenille",
  // Rétro / cour de récré
  "skyblog", "lache tes coms", "msn", "wizz", "minitel", "caramail", "tatoo", "bi bop", "pogs",
  "un deux trois soleil", "chat perche", "pierre feuille ciseaux", "plouf plouf",
  "am stram gram", "cour de recre", "heure de colle", "parcoursup",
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
    "pirate informatique", "mot de passe", "pare feu", "cheval de troie", "ecran bleu",
    "clavier azerty", "ctrl alt suppr", "code source", "ligne de commande", "octet",
    "logiciel", "courriel", "pourriel", "arobase", "freebox", "disquette",
  ],
  inversé: [
    "cocorico", "gaulois", "moustache", "beret", "mariniere", "petanque", "cochonnet", "belote",
    "bistrot", "terrasse", "camembert", "cassoulet", "ratatouille", "choucroute", "galette",
    "bescherelle",
  ],
  memoire: [
    "coq", "brie", "comte", "cidre", "crepe", "paname", "metro", "velib", "navigo", "tgv",
    "sncf", "greve", "manif", "sieste", "bisou", "doudou",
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
    "chef", "sauce", "dofus", "wakfu", "zizou", "bref", "banger", "pepite", "kebab", "tacos",
    "pookie", "apagnan", "crampte", "boloss", "motus", "issou",
  ],
  chiffres: [], // généré à la volée (nombres de 3 à 8 chiffres)
  // Mode Miroir : mots simples d'un seul tenant (le joueur doit les taper à l'envers).
  miroir: [
    "cocorico", "gaulois", "beret", "bistrot", "petanque", "belote", "galette", "crepe", "cidre",
    "comte", "brie", "paname", "metro", "sieste", "bisou", "coq", "menhir", "potion",
    "sanglier", "baguette", "fromage", "raclette", "kebab", "dofus",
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
  'noob', 'nerf', 'buff', 'lag', 'bg', 'mdr', 'ptdr', 'jpp', 'tkt', 'oklm',
  'izi', 'ouf', 'grave', 'archi', 'carre', 'poto', 'gros', 'chef', 'sauce', 'dofus',
  'wakfu', 'iop', 'tofu', 'kamas', 'jul', 'zizou', 'bref', 'pgm', 'afk', 'rekt',
  'kikoo', 'issou', 'khey', 'motus', 'okay', 'casse', 'tcho', 'milou', 'otis', 'brie',
  'coq', 'tgv', 'metro', 'kebab', 'tacos', 'pepite', 'banger', 'pookie', 'boloss',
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
