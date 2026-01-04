import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { shallow } from 'zustand/shallow'
import type { Tile } from "../types/gameTypes.ts" 

interface BoardState {
  // Estado
  board: (Tile | null)[][]

  // Acciones
  placeTile: (row: number, col: number, tile: Tile) => void
  removeTile: (row: number, col: number) => void
  clearTemporaryTiles: () => void  // útil para cancelar jugada en curso
  resetBoard: () => void
  getPlacedTiles: () => Array<{ tile: Tile; row: number; col: number }>
}

export const useBoardStore = create<BoardState>()(
  persist(
    (set, get) => ({
      // Estado inicial: tablero 15x15 vacío
      board: Array.from({ length: 15 }, () => Array(15).fill(null)),

      placeTile: (row, col, tile) =>
        set((state) => {
          // Copia profunda ligera del tablero
          const newBoard = state.board.map((rowArray) => [...rowArray])
          newBoard[row][col] = tile
          return { board: newBoard }
        }),

      removeTile: (row, col) =>
        set((state) => {
          const newBoard = state.board.map((rowArray) => [...rowArray])
          newBoard[row][col] = null
          return { board: newBoard }
        }),

      clearTemporaryTiles: () =>
        set((state) => {
          // Aquí más adelante marcaremos fichas como "temporales"
          // Por ahora, simplemente reseteamos todo (útil en MVP)
          return {
            board: Array.from({ length: 15 }, () => Array(15).fill(null)),
          }
        }),

      resetBoard: () =>
        set({
          board: Array.from({ length: 15 }, () => Array(15).fill(null)),
        }),
        getPlacedTiles: () => {
          const state = get()
          const placedTiles: Array<{ tile: Tile; row: number; col: number }> = []

          state.board.forEach((rowArray, row) => {
            rowArray.forEach((tile, col) => {
              if (tile !== null) {
                placedTiles.push({ tile, row, col })
              }
            })
          })

          return placedTiles
        },
    }),
    {
      name: 'scrabble-board-storage', // clave en localStorage
      // Opcional: si quieres persistir solo el tablero de partidas guardadas
      // partialize: (state) => ({ board: state.board }),
    }
  )
)

// ========================
// Selectores optimizados (muy importante para rendimiento)
// ========================

export const useBoard = () =>
  useBoardStore((state) => state.board, shallow)

export const useBoardActions = () =>
  useBoardStore((state) => ({
    placeTile: state.placeTile,
    removeTile: state.removeTile,
    clearTemporaryTiles: state.clearTemporaryTiles,
    resetBoard: state.resetBoard,
  }))

// Selector para una celda específica (útil para componentes Cell)
export const useCell = (row: number, col: number) =>
  useBoardStore((state) => state.board[row][col])