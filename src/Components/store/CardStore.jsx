import { create } from "zustand";
import { useOpenStudyDesk } from "./StudyStore";
import { persist } from "zustand/middleware";

export const useCardList = create(
  persist((set) => ({
    cards: {},
    current: 0,
    correctByDeck: {},

    inCorrect: (deskId) => {
      set((state) => ({
        correctByDeck: {
          ...state.correctByDeck,
          [deskId]: (state.correctByDeck[deskId] || 0) + 1,
        },
      }));
    },

    setCurrent: (updater) => {
      set((state) => ({
        current:
          typeof updater === "function" ? updater(state.current) : updater,
      }));
    },

    addCard: (deskId, question, answer) => {
      if (!deskId) return;

      set((state) => {
        const deskCards = state.cards[deskId] || [];

        const newCard = {
          id: crypto.randomUUID(),
          question,
          answer,
          repetitions: 0,
          interval: 0,
          easiness: 2.5,
          dateRepeat: Date.now(),
        };

        const updateCard = {
          ...state.cards,
          [deskId]: [...deskCards, newCard],
        };

        return { cards: updateCard };
      });
    },

    editCard: (deskId, cardId, question, answer) => {
      set((state) => {
        const deckCards = state.cards[deskId] || [];

        const updatedDeckCards = deckCards.map((item) => {
          return item.id === cardId ? { ...item, question, answer } : item;
        });

        return {
          cards: {
            ...state.cards,
            [deskId]: updatedDeckCards,
          },
        };
      });
    },

    deleteCard: (deskId, cardId) => {
      set((state) => {
        const deckCards = state.cards[deskId] || [];
        const updatedDeckCards = deckCards.filter((card) => card.id !== cardId);

        return {
          cards: {
            ...state.cards,
            [deskId]: updatedDeckCards,
          },
        };
      });
    },

    rateCards: (deskId, cardId, quality) => {
      set((state) => {
        const card = state.cards[deskId] || [];

        const update = card.map((item) => {
          if (item.id !== cardId) return item;

          let newRepetitions = item.repetitions || 0;
          let newInterval = item.interval || 0;
          let newEasiness = item.easiness || 2.5;

          if (quality < 3) {
            newRepetitions = 0;
            newInterval = 1;
          } else {
            newRepetitions += 1;
            if (newRepetitions === 1) newInterval = 1;
            else if (newRepetitions === 2) newInterval = 6;
            else newInterval = Math.floor(newInterval * newEasiness);

            const q = quality;
            newEasiness = Math.max(
              1.3,
              newEasiness + (0.1 - (5 - q) * (0.08 + (5 - q) * 0.02))
            );
          }

          const newDate = Date.now() + newInterval * 60 * 1000;

          return {
            ...item,
            repetitions: newRepetitions,
            interval: newInterval,
            easiness: newEasiness,
            dateRepeat: newDate,
          };
        });

        return {
          cards: {
            ...state.cards,
            [deskId]: update,
          },
        };
      });
    },
  })),
  { name: "cards_by_deck" }
);

export const useDeckCards = () => {
  const activeDeskId = useOpenStudyDesk((state) => state.activeDeskId);

  const cards = useCardList((state) =>
    activeDeskId ? state.cards[activeDeskId] : undefined
  );

  const now = Date.now();

  const safeCards = (cards ?? []).filter((card) => {
    if (!card.dateRepeat) return true;
    return card.dateRepeat <= now;
  });

  return safeCards;
};

export const useButton = () => {
  const setCurrent = useCardList((state) => state.setCurrent);
  const safeCards = useDeckCards();

  const nextCard = () => {
    setCurrent((prev) => (prev === safeCards.length - 1 ? 0 : prev + 1));
  };

  const prevCard = () => {
    setCurrent((prev) => (prev === 0 ? safeCards.length - 1 : prev - 1));
  };

  return { nextCard, prevCard };
};
