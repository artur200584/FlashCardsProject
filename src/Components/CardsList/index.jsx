import { motion } from "motion/react";
import { useState } from "react";
import { useFormcCard } from "../store/FormCardStore";
import Button from "../Button";
import FormCards from "../FormCards";
import { useCardList } from "../store/CardStore";
import { useDeckCards } from "../store/CardStore";
import { useOpenStudyDesk } from "../store/StudyStore";
import { useButton } from "../store/CardStore";

const CardsList = () => {
  const [flipped, setFlipped] = useState(false);
  const rateCards = useCardList((state) => state.rateCards);
  const safeCards = useDeckCards();
  const current = useCardList((state) => state.current);

  const isOpen = useFormcCard((state) => state.isOpen);
  const toggleForm = useFormcCard((state) => state.setIsOpen);

  const setEditingCardId = useFormcCard((state) => state.setEditingCardId);
  const setInputQuestion = useFormcCard((state) => state.setInputQuestion);
  const setInputAnswer = useFormcCard((state) => state.setInputAnswer);

  const deleteCard = useCardList((state) => state.deleteCard);
  const activeDeskId = useOpenStudyDesk((state) => state.activeDeskId);
  const { nextCard } = useButton();
  const inCorrect = useCardList((state) => state.inCorrect);

  if (isOpen) {
    return <FormCards />;
  }

  return (
    <section className="flex items-center justify-center">
      {safeCards.map((item, index) => {
        return (
          <motion.div
            className={`${index === current ? "flex" : "hidden"} flex-col w-[300px] h-[300px] items-center justify-center bg-amber-500 [transform-style:preserve-3d] mt-[10px] rounded-2xl m-auto`}
            onClick={() => setFlipped((p) => !p)}
            animate={{ rotateY: flipped ? 180 : 0 }}
            ransition={{ duration: 1 }}
          >
            <div className="flex w-full items-center justify-center [backface-visibility:hidden] font-bold">
              <p>{item.question}</p>
            </div>

            <div className="flex w-full items-center justify-center [backface-visibility:hidden] [transform:rotateY(180deg)] font-bold">
              <p>{item.answer}</p>
            </div>

            <div className="flex gap-[10px] mb-[30px]">
              <Button
                onClick={(e) => {
                  e.stopPropagation();
                  (setEditingCardId(item.id),
                    setInputQuestion(item.question),
                    setInputAnswer(item.answer));
                  toggleForm();
                }}
                variant="button"
              >
                Edit
              </Button>

              <Button
                variant="button"
                onClick={(e) => {
                  (e.stopPropagation(), deleteCard(activeDeskId, item.id));
                }}
              >
                Delete
              </Button>
            </div>

            <div className="flex w-full justify-between p-[10px]">
              <Button
                variant="again"
                onClick={(e) => {
                  e.stopPropagation();
                  rateCards(activeDeskId, item.id, 0);
                  nextCard();
                }}
              >
                Again
              </Button>
              <Button
                variant="good"
                onClick={(e) => {
                  e.stopPropagation();
                  rateCards(activeDeskId, item.id, 4);
                  inCorrect(activeDeskId);
                  nextCard();
                }}
              >
                Good
              </Button>
            </div>
          </motion.div>
        );
      })}
    </section>
  );
};

export default CardsList;
