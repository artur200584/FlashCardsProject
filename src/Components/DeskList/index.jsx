import Button from "../Button";
import { useDeskStore } from "../store/DeskStore";
import { useOpenStudyDesk } from "../store/StudyStore";
import { useCardList } from "../store/CardStore";
import book from "../../assets/book.png";

const DeskList = () => {
  const desks = useDeskStore((state) => state.desk);
  const deleteDesk = useDeskStore((state) => state.deleteDesk);
  const isOpenStudyDesk = useOpenStudyDesk((state) => state.openStudyDesk);
  const getCards = useCardList((state) => state.cards);
  const activeDeskId = useOpenStudyDesk((state) => state.activeDeskId);
  const correct = useCardList((s) => s.correctByDeck);

  return (
    <section className="deskList flex w-full gap-[20px] mb-[50px] items-center">
      <div className="flex w-screen flex-wrap gap-[10px] justify-center items-center">
        {desks.map((item) => {
          const correctForThisDesk = correct[item.id] || 0;
          const deskCards = getCards[item.id] || [];
          const countCards = deskCards.length;
          return (
            <div className="flex w-[400px] h-[500px] bg-[var(--color-new)] rounded-md p-[10px]">
              <div className="flex flex-col justify-center  w-full h-full gap-[5px]">
                <div className="flex items-center gap-[5px]">
                  <p>{item.emoji}</p>
                  <h2 className="text-[30px]">{item.name}</h2>
                </div>
                <span>{countCards} Cards</span>
                <div>
                  <p>{correctForThisDesk} / Вивчені карточки</p>
                </div>
                <div className="mt-auto flex justify-between">
                  <Button
                    variant="button"
                    className="w-[48%]"
                    onClick={() => isOpenStudyDesk(item.id)}
                  >
                    <img className="mr-[5px]" src={book} alt="image" />
                    Study Mode
                  </Button>
                  <Button
                    variant="button"
                    className="w-[48%]"
                    onClick={() => deleteDesk(item.id)}
                  >
                    Delete
                  </Button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default DeskList;
