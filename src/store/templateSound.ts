/**
 * Global "template sound" preference.
 *
 * Hovering a card can preview its licensed soundtrack, but nobody should be
 * forced into sound. The choice is remembered locally, and toggling it on is
 * also a real user gesture, which lets the browser allow later hover previews.
 */

import { create } from 'zustand'

const STORAGE_KEY = 'pixelcraft:template-sound'

function readPreference(): boolean {
  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    return stored === null ? true : stored === '1'
  } catch {
    return true
  }
}

function writePreference(enabled: boolean) {
  try {
    localStorage.setItem(STORAGE_KEY, enabled ? '1' : '0')
  } catch {
    // Private mode / disabled storage: keep the in-memory choice.
  }
}

interface TemplateSoundState {
  enabled: boolean
  setEnabled: (enabled: boolean) => void
  toggle: () => void
}

export const useTemplateSound = create<TemplateSoundState>()((set, get) => ({
  enabled: readPreference(),
  setEnabled: (enabled) => {
    writePreference(enabled)
    set({ enabled })
  },
  toggle: () => get().setEnabled(!get().enabled),
}))
