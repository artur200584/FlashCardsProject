import Inputs from "../InputField";
import Button from "../Button";
import clsx from "clsx";
import { useCardList } from "../store/CardStore";
import { useOpenStudyDesk } from "../store/StudyStore";
import { useFormcCard } from "../store/FormCardStore";
import { useFormStore } from "../store/FormStore";
import { useOpenForm } from "../store/FormCardStore";

const FormCards = ({ labelInputs, palsholderInputs, formLabel }) => {
  const setError = useFormStore((state) => state.setError);
  const error = useFormStore((state) => state.error);

  const inputQuestion = useFormcCard((state) => state.inputQuestion);
  const setInputQuestion = useFormcCard((state) => state.setInputQuestion);

  const inputAnswer = useFormcCard((state) => state.inputAnswer);
  const setInputAnswer = useFormcCard((state) => state.setInputAnswer);
  const addCards = useCardList((state) => state.addCard);

  const activeDeskId = useOpenStudyDesk((state) => state.activeDeskId);
  const editingCardId = useFormcCard((state) => state.editingCardId);

  const editCard = useCardList((s) => s.editCard);
  const reset = useFormcCard((state) => state.resetForm);

  const clouse = useOpenForm((state) => state.setIsClouse);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (inputQuestion.trim() === "" || inputAnswer.trim() === "") {
      setError("Введіть назву картки");
      return;
    } else {
      setError("");
    }

    if (editingCardId) {
      editCard(activeDeskId, editingCardId, inputQuestion, inputAnswer);
    } else {
      addCards(activeDeskId, inputQuestion, inputAnswer);
    }

    setInputQuestion("");
    setInputAnswer("");
    reset();
    clouse();
  };

  return (
    <Inputs
      label={labelInputs}
      palsholder={palsholderInputs}
      value={inputQuestion}
      error={error}
      onChange={(e) => setInputQuestion(e.target.value)}
    >
      <form
        className="flex flex-col items-center gap-[10px]"
        onSubmit={handleSubmit}
      >
        <div className="flex flex-col">
          <label className=" mr-2.5 text-[20px] font-bold" htmlFor="answer">
            {formLabel}
          </label>
          <input
            className={clsx(
              "border border-gray-300 px-3",
              error && "border-red-500"
            )}
            type="text"
            placeholder="ведіть відповідь"
            id="answer"
            value={inputAnswer}
            onChange={(e) => setInputAnswer(e.target.value)}
          />
        </div>
        <Button type="submit" variant="button">
          Save
        </Button>
      </form>
    </Inputs>
  );
};

export default FormCards;
