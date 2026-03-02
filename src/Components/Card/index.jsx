import { useDeckCards } from "../store/CardStore";
import { useOpenForm } from "../store/FormCardStore";
import Button from "../Button";
import CardsList from "../CardsList";
import AngleLeft from "../../assets/angle-left.png";
import AngleRigth from "../../assets/angle-right.png";
import FormCards from "../FormCards";
import { useState } from "react";

const Card = () => {
  const [current, setCurrent] = useState(0);
  const safeCards = useDeckCards();
  const isOpen = useOpenForm((state) => state.isOpen);
  const setOpenForm = useOpenForm((state) => state.setIsOpen);

  const nextCard = () => {
    setCurrent((prev) => (prev === safeCards.length - 1 ? 0 : prev + 1));
  };

  const prevCard = () => {
    setCurrent((prev) => (prev === 0 ? safeCards.length - 1 : prev - 1));
  };

  return (
    <>
      {isOpen ? (
        <section className="flex w-auto h-auto p-[10px] rounded-sm bg-again">
          <FormCards
            labelInputs="Card Qweihen"
            palsholderInputs="ведіть питання"
            formLabel="answer"
          />
        </section>
      ) : (
        <>
          <CardsList current={current} nextCard={nextCard} />
          <Button variant="button" onClick={setOpenForm}>
            Add Card
          </Button>
          <Button
            className="items-center justify-between"
            variant="primaryWhite"
          >
            <img src={AngleLeft} alt="image" onClick={prevCard} />
            Button
            <img src={AngleRigth} alt="image" onClick={nextCard} />
          </Button>
        </>
      )}
    </>
  );
};

export default Card;
