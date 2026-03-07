import { create } from "zustand";
import { persist } from "zustand/middleware";

export const useDeskStore = create(
  persist((set) => ({
    isOpen: false,
    desk: [],

    openModal: () => set({ isOpen: true }),
    closeModal: () => set({ isOpen: false }),

    addDesk: (name, emoji) => {
      const newDesk = { id: crypto.randomUUID(), name, emoji };

      set((state) => ({
        desk: [...state.desk, newDesk],
        isOpen: false,
      }));
    },

    deleteDesk: (id) =>
      set((state) => ({
        desk: state.desk.filter((desk) => desk.id !== id),
      })),
  })),
  { name: "desk" }
);
