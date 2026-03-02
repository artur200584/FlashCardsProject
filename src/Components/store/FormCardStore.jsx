import { create } from "zustand";

export const useFormcCard = create((set) => ({
  isOpen: false,
  inputQuestion: "",
  inputAnswer: "",
  editingCardId: null,

  setIsOpen: () =>
    set((state) => ({
      isOpen: !state.isOpen,
    })),

  setInputQuestion: (val) => set({ inputQuestion: val }),
  setInputAnswer: (val) => set({ inputAnswer: val }),

  setEditingCardId: (id) => set({ editingCardId: id }),

  resetForm: () =>
    set({
      isOpen: false,
      inputQuestion: "",
      inputAnswer: "",
      editingCardId: null,
    }),
}));

export const useOpenForm = create((set) => ({
  isOpen: false,

  setIsOpen: () => set({ isOpen: true }),
  setIsClouse: () => set({ isOpen: false }),
}));
