export type Tile = Readonly < {
  id: string          // único (para React key y drag & drop)
  letter: string      // 'A', 'B', ..., '?' para comodín
  value: number       // puntos de la letra (A=1, Z=10, etc.)
  isBlank?: boolean   // true si es comodín (opcional)
}>

export interface Player {
  name: string
  score: number
  rack: Tile[]
}