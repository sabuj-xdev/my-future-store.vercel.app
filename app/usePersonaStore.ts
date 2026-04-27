import { create } from 'zustand';

interface PersonaState {
  persona: 'Minimalist' | 'Researcher' | 'Impulse Buyer';
  setPersona: (newPersona: 'Minimalist' | 'Researcher' | 'Impulse Buyer') => void;
}

export const usePersonaStore = create<PersonaState>((set) => ({
  persona: 'Minimalist',
  setPersona: (newPersona) => set({ persona: newPersona }),
}));
