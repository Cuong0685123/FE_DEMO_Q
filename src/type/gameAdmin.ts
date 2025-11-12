export type GameType = 
  | "PICTURE_WORD_MATCHING"
  | "SOUND_WORD_MATCHING"
  | "PICTURE_SENTENCE_MATCHING"
  | "PICTURE_WORD_WRITING"
  | "PICTURE4_WORD4_MATCHING"
  | "SENTENCE_HIDDEN_WORD"
  | "WORD_TO_SENTENCE";

export type PromptType = "VOCAB" | "SENTENCE" | "IMAGE" | "AUDIO";

export type ContentType = "VOCAB" | "SENTENCE" | "IMAGE" | "AUDIO";

export type Side = "LEFT" | "RIGHT";

export interface MediaAsset {
  id: number;
  url: string;
  mediaType: string;
  altText?: string;
  durationSec?: number;
  storageProvider?: string;
  publicId?: string;
  tag?: string;
}

export interface GameOption {
  id: number;
  side?: Side;
  contentType: ContentType;
  contentRefId?: number;
  answerText?: string;
  isCorrect: boolean;
}

export interface GameQuestion {
  id: number;
  position: number;
  promptType?: PromptType;
  promptRefId?: number;
  hiddenWord?: string;
  questionText?: string;
  rewardCore: number;
  options: GameOption[];
  createdAt: string;
  updatedAt: string;
  deletedAt?: string;
}

export interface Game {
  id: number;
  title: string;
  type: GameType;
  difficulty?: number;
  correctAudio?: MediaAsset;
  wrongAudio?: MediaAsset;
  questions: GameQuestion[];
  createdAt: string;
  updatedAt: string;
  deletedAt?: string;
}
export interface GameInfoDTO {
  id: number;
  gameType: string;
}

export interface LessonWithGamesDTO {
  lessonId: number;
  unitName: string;
  lessonName: string;
  games: GameInfoDTO[];
}

export interface GameDetailRes {
  id: number;
  gameType: string;
  title: string;
  totalQuestion: number;
  updatedDate: string;
}

export interface GamesOfLessonRes {
  lessonId: number;
  unitName: string;
  lessonName: string;
  games: GameDetailRes[];
}