import { Db } from 'mongodb'

export type TransportStrategy = 'polling' | 'sse' | 'websocket'

export interface GameProvider {
  getPuzzles(context: string, count: number): Promise<Puzzle[]>
  submitAnswer(puzzleId: string, answer: string, userId: string): Promise<AnswerResult>
}

export interface MPlayerConfig {
  gameProvider: GameProvider
  db: Db
  transport?: TransportStrategy  // defaults to 'polling'
}
