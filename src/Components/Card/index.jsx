import { useDeckCards } from "../store/CardStore";
import { useOpenForm } from "../store/FormCardStore";
import Button from "../Button";
import CardsList from "../CardsList";
import AngleLeft from "../../assets/angle-left.png";
import AngleRigth from "../../assets/angle-right.png";
import FormCards from "../FormCards";
import { useButton } from "../store/CardStore";

const Card = () => {
  const safeCards = useDeckCards();
  const isOpen = useOpenForm((state) => state.isOpen);
  const setOpenForm = useOpenForm((state) => state.setIsOpen);
  const { nextCard, prevCard } = useButton();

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
          <CardsList />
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
