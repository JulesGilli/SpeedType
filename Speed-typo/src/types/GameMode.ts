// src/types/GameMode.ts
export type GameMode =
  | 'classique'
  | 'inversé'
  | 'leet'
  | 'memoire'
  | 'blind'
  | 'endless'
  | 'fixe'      // liste fixe et courte à mémoriser (scores très élevés à force)
  | 'chiffres'  // uniquement des nombres de 3 à 8 chiffres
  | 'miroir';   // mot affiché normalement, à taper à l'envers

// Modes Hardcore (débloqués au rang Master+).
export type HardcoreMode = 'chaos' | 'sudden' | 'blitz' | 'boss';

// Mode réellement joué par GameScreen (base ou hardcore).
export type PlayMode = GameMode | HardcoreMode;
