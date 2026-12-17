import { createContext, useContext, ReactNode } from 'react';
import { GameMode } from '../types/GameMode';

// Le jeu est 100 % français (interface, mots et références) : un seul
// dictionnaire. On garde le passage par t('clé') pour centraliser les textes.
type Dict = Record<string, string>;

const fr: Dict = {
  howToPlay: 'Comment jouer',
  start: 'Commencer',
  quit: 'Quitter',
  playAgain: 'Rejouer',
  replayHint: 'pour rejouer',
  gameOver: 'Partie terminée !',
  score: 'Score',
  time: 'Temps',
  words: 'Mots',
  wpm: 'MPM',
  accuracy: 'Précision',
  combo: 'Combo',
  distance: 'Distance',
  typeThisWord: 'Tape ce mot :',
  connectGoogle: 'Se connecter avec Google',
  connected: 'Connecté :',
  logout: 'Déconnexion',
  bgAnimated: 'Fond animé',
  leaderboard: 'Classement',
  challengesMonth: 'Défis du mois',
  periodWeek: 'Semaine',
  periodMonth: 'Mois',
  periodAll: 'Tout temps',
  colPlayer: 'Joueur',
  colScore: 'Score',
  colPoints: 'Points',
  you: '(toi)',
  loading: 'Chargement…',
  serverRequired: 'Connexion au serveur requise.',
  noScoresPeriod: 'Aucun score sur cette période. Sois le premier !',
  unranked: 'Non classé',
  viewByMode: 'Par mode',
  viewGlobal: 'Global',
  colTotal: 'Total',
  colRank: 'Rang',
  tier_bronze: 'Bronze',
  tier_silver: 'Argent',
  tier_gold: 'Or',
  tier_platinum: 'Platine',
  tier_diamond: 'Diamant',
  tier_master: 'Maître',
  tier_grandmaster: 'Grand Maître',
  tier_divin: 'Divin',
  tier_cosmique: 'Cosmique',
  tier_omega: 'Oméga',
  globalMonthlyHint: 'Classement du mois — les rangs se réinitialisent chaque mois.',
  tabChallenges: 'Défis du mois',
  tabRanking: 'Classement défis',
  yourChallengePoints: 'Tes points de défis ce mois :',
  basePoints: 'pts de base',
  validated: 'Validé',
  toDo: 'À réaliser',
  noChallengesYet: 'Les défis du mois arrivent bientôt.',
  noOneScored: 'Personne n’a encore marqué de points. À toi de jouer !',
  challengeDoneOne: 'Défi validé !',
  challengeDoneMany: 'défis validés !',
  saveSaving: 'Enregistrement du score…',
  saveSaved: 'Score enregistré dans le classement',
  saveError: 'Échec de l’enregistrement du score',
  saveAnon: 'Connecte-toi pour apparaître au classement',
  endlessHint: 'Tape le texte qui défile. Va le plus loin possible avant la fin du temps.',
  noApostrophe: 'Sans apostrophes',
  rankInfoTitle: 'Les rangs',
  rankInfoHint: 'Ton rang dépend de ton score global du mois (somme de tes meilleurs scores par mode).',
  hardcore: 'Hardcore',
  hardcoreLocked: 'Atteins le rang Master pour débloquer le mode Hardcore',
  hardcoreChoose: 'Choisis ton épreuve',
  back: 'Retour',
  chaosTitle: 'Chaos',
  chaosDesc: 'Tous les modes à la fois : leet, inversé, mémoire et aveugle.',
  suddenTitle: 'Mort subite',
  suddenDesc: 'Comme le mode Classique, mais la moindre faute t’élimine.',
  blitzTitle: 'Blitz',
  blitzDesc: '5 s par mot, −5 % à chaque mot. Tape le mot bonus du dessus avant pour des points en plus.',
  bossTitle: 'Combat de Boss',
  bossDesc: 'Affronte un boss en 10 phases. Tape tes cartes pour attaquer, parer et lancer des sorts. Améliore ton deck entre les combats.',
  bossPhase: 'Phase',
  bossYou: 'Toi',
  bossRage: 'RAGE',
  bossRarity_common: 'Commune',
  bossRarity_rare: 'Rare',
  bossRarity_epic: 'Épique',
  bossRarity_legendary: 'Légendaire',
  bossShieldBlock: 'BLOQUÉ !',
  bossShieldOn: 'BOUCLIER !',
  bossRageOn: 'RAGE !',
  bossIncantWarn: 'COUP FATAL — tape l’incantation !',
  bossIncantCountered: 'CONTRÉ !',
  bossEnrage: 'ENRAGÉ',
  bossBestProgress: 'Meilleure progression',
  bossNewRecord: 'NOUVEAU RECORD',
  bossUpgrades: 'améliorations',
  bossHowTo: 'Comment jouer',
  bossTutAttackT: 'Attaquer',
  bossTutAttackD: 'Tape le mot d’une carte d’attaque (ex. « frappe ») pour envoyer un projectile sur le boss.',
  bossTutDefenseT: 'Parer / esquiver',
  bossTutDefenseD: 'Tape « parade » ou « esquive » : ça brise d’un coup TOUS les projectiles ennemis en vol. Un projectile blindé (🛡🛡) demande 2 parades.',
  bossTutNameT: 'Détruire une attaque',
  bossTutNameD: 'Tape le nom écrit sur un projectile ennemi (ex. « virus ») pour le détruire seul — une seule fois suffit, même blindé.',
  bossTutSpellT: 'Sorts',
  bossTutSpellD: '« soin » rend des PV, « bouclier » absorbe le prochain coup, « rage » double tes dégâts un moment. Chaque carte a un temps de recharge.',
  bossTutIncantT: 'Coup fatal',
  bossTutIncantD: 'Quand le boss charge une incantation, tape vite le mot affiché avant la fin de la barre — sinon c’est la mort instantanée.',
  bossTutGoldT: 'Or & cartes',
  bossTutGoldD: 'Franchir une phase rapporte de l’or, et même en perdant tu en gagnes selon les dégâts. Dépense-le pour améliorer tes cartes ou ouvrir des boosters (cartes rares comme « zizou »).',
  bossTutPhasesT: '10 phases',
  bossTutPhasesD: 'Le boss a 10 phases, chacune un boss plus coriace (salves, régénération, enrage…). Va le plus loin possible !',
  bossTypePlaceholder: 'Tape une carte (attaque, parade, soin…)',
  bossDeck: 'Ton deck',
  bossDeckHint: 'Clique pour retirer',
  bossUnequip: 'Retirer',
  bossEquip: 'Équiper',
  bossCollection: 'Ta collection',
  bossOpenBooster: 'Ouvrir un booster',
  bossFight: 'Combattre',
  bossNotEnoughGold: 'Pas assez d’or.',
  bossNewCard: 'Nouvelle carte !',
  bossDuplicate: 'Doublon (carte déjà possédée)',
  bossClose: 'Fermer',
  bossVictory: 'VICTOIRE !',
  bossDefeat: 'DÉFAITE',
  bossPhasesCleared: 'Phases franchies',
  bossDamageDealt: 'Dégâts infligés',
  bossGoldEarned: 'Or gagné',
  bossBackToLobby: 'Retour au lobby',
  bossValidateScore: 'Valider le score',
  bonus: 'Bonus',
  comboEpic: 'COMBO DE OUF !',
  comboGreat: 'Masterclass !',
  comboGood: 'Propre !',
  loginTitle: 'Connexion',
  loginPrompt: 'Connecte-toi pour enregistrer tes scores et apparaître au classement.',
  email: 'Email',
  password: 'Mot de passe',
  usernameField: 'Pseudo',
  chooseUsernameTitle: 'Choisis ton pseudo',
  chooseUsernamePrompt: 'Ce nom apparaîtra dans les classements.',
  confirmUsername: 'Valider',
  usernameTaken: 'Ce pseudo est déjà pris.',
  usernameTooShort: '3 caractères minimum.',
  signIn: 'Se connecter',
  signUp: 'Créer un compte',
  toSignUp: 'Pas de compte ? Inscris-toi',
  toSignIn: 'Déjà un compte ? Connecte-toi',
  playAsGuest: 'Jouer sans compte',
  orWord: 'ou',
  ranking: 'Rangs',
  championPlaceholder: 'Ton message de champion…',
  publish: 'Publier',
  championPrompt: 'Tu es n°1 — laisse un message à tous !',
  introEnter: 'pour entrer',
  introSkip: 'Entrée pour passer',
  introType: 'Tape',
  diff_facile: 'Facile',
  diff_moyen: 'Moyen',
  diff_difficile: 'Difficile',
  diff_extreme: 'Extrême',
  msg1: 'Masterclass absolue ! +1000 d’aura, t’es le GOAT du clavier !',
  msg2: 'Quelle dinguerie ! Même Perceval dirait que c’est pas faux.',
  msg3: 'Propre, carré dans l’axe. Ça passe crème !',
  msg4: 'Pas mal ! Encore un peu de farm et tu passes PGM.',
  msg5: 'Cheh… mais sur un malentendu, ça peut marcher. Retente !',
};

const MODE_LABELS: Record<GameMode, string> = { classique: 'Classique', inversé: 'Inversé', leet: 'Leet', memoire: 'Mémoire', blind: 'Blind', endless: 'Phrase infinie', fixe: 'Fixe', chiffres: 'Chiffres', miroir: 'Miroir' };

const MODE_DESC: Partial<Record<GameMode, string[]>> = {
  classique: ['Tape les mots qui s’affichent à l’écran.', 'Tape vite pour enchaîner les combos et gagner plus de points !'],
  leet: ['Certains mots auront des chiffres à la place des lettres (E → 3, A → 4, etc).', 'Tape vite pour enchaîner les combos !'],
  inversé: ['Certains mots seront écrits à l’envers (ex : "wesh" → "hsew").', 'Tape vite pour enchaîner les combos !'],
  memoire: ['Les mots s’affichent brièvement puis disparaissent.', 'Mémorise-les et tape-les de tête.'],
  blind: ['Tu ne verras pas ce que tu tapes.', 'Fais confiance à ta mémoire musculaire.'],
  endless: ['Un long texte défile en continu : tape-le sans t’arrêter.', 'Va le plus loin possible avant la fin — distance et MPM en direct !'],
  fixe: ['Une petite liste de mots toujours identique.', 'À force de jouer tu la connaîtras par cœur et exploseras ton score !'],
  chiffres: ['Uniquement des nombres de 3 à 8 chiffres.', 'Tape-les vite et sans faute pour enchaîner les combos !'],
  miroir: ['Le mot est affiché à l’endroit… mais tu dois le taper à l’envers.', 'Ex : "kebab" → tape "babek". Concentration maximale !'],
};

// ---------------------------------------------------------------------------
// Défis : les titres sont stockés (en français) dans la base et affichés tels
// quels. Les descriptions sont générées côté client à partir des champs
// structurés (goal_type / goal_value / mode).
// ---------------------------------------------------------------------------
type DescFn = (v: number, mode: string) => string;
const CHALLENGE_DESC: Record<string, DescFn> = {
  games: (v) => `Termine ${v === 1 ? 'une partie' : `${v} parties`}`,
  wpm: (v) => `Atteins ${v} WPM dans une partie`,
  words: (v) => `Tape ${v} mots dans une partie`,
  score: (v, m) => `Marque ${v} points en ${m}`,
  combo: (v) => `Enchaîne un combo de ${v}`,
  accuracy: (v) => `Termine une partie de ${v >= 100 ? 40 : 30}+ mots à ${v}% de précision`,
  modes: (v) => `Joue à ${v} modes de jeu différents`,
};

export interface ChallengeI18nInput {
  title: string;       // titre stocké en base
  goal_type: string;
  goal_value: number;
  mode: string | null;
}

// Phrases du mode "Phrase infinie" (lettres + espaces + apostrophes, sans
// accents pour une frappe fluide).
export const ENDLESS_PHRASES: string[] = [
  "le goat se leve a l'aube pour aller chercher sa baguette et sa chocolatine",
  'ne fais jamais confiance a un poto qui repond feur a chaque question',
  "perceval repete que c'est pas faux mais il n'a toujours rien compris",
  "ce soir c'est raclette entre potes puis une game de dofus jusqu'au matin",
  'le pere fouras garde la cle pendant que passe partout court dans le fort',
  'asterix boit la potion magique et obelix repart avec trois sangliers',
  'tape vite et laisse les mots tomber comme la pluie un soir de zevent',
  'garde ton calme respire et enchaine les frappes comme un champion du monde',
  "numerobis a fini le palais dans les temps et sans l'aide d'amonbofis",
  'ton aura grimpe de mille points a chaque combo parfait alors continue',
  'quoicoubeh et apagnan ont remplace le wesh alors de la cour de recre',
  "fred et jamy t'expliquent pourquoi tes doigts vont plus vite que le camion",
  'le skyblog est mort mais on lache encore des coms sous les videos',
  'un vrai tryhard ne regarde jamais ses touches il sent le rythme du clavier',
];

interface I18nValue {
  t: (key: string) => string;
  modeLabel: (m: GameMode) => string;
  modeDesc: (m: GameMode) => string[];
  challengeText: (c: ChallengeI18nInput) => { title: string; description: string };
  challengeTitle: (title: string) => string;
}

const t = (key: string) => fr[key] ?? key;
const modeLabel = (m: GameMode) => MODE_LABELS[m] ?? m;
const modeDesc = (m: GameMode) => MODE_DESC[m] ?? [];

const challengeText = (c: ChallengeI18nInput) => {
  const descFn = CHALLENGE_DESC[c.goal_type];
  const description = descFn
    ? descFn(c.goal_value, c.mode ? modeLabel(c.mode as GameMode) : '')
    : '';
  return { title: c.title, description };
};

// Titre d'un défi déjà validé (stocké en français en base).
const challengeTitle = (title: string) => title;

const VALUE: I18nValue = { t, modeLabel, modeDesc, challengeText, challengeTitle };

const I18nContext = createContext<I18nValue | undefined>(undefined);

export function I18nProvider({ children }: { children: ReactNode }) {
  return <I18nContext.Provider value={VALUE}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error('useI18n doit être utilisé dans un <I18nProvider>');
  return ctx;
}
