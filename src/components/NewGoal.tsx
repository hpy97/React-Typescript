import { type FormEvent, useRef } from "react";

type NewGoalprops = {
  onAddGoal: (text: string, summary: string) => void;
};

export default function NewGoal({ onAddGoal }: NewGoalprops) {
  //refs to access the input values
  const goalRef = useRef<HTMLInputElement>(null);
  const summaryRef = useRef<HTMLInputElement>(null);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    //why we use ! here because we are sure that at the time of submission the ref will not be null
    const enteredGoal = goalRef.current!.value;
    const enteredSummary = summaryRef.current!.value;

    onAddGoal(enteredGoal, enteredSummary);

    //clear the input fields after submission
    goalRef.current!.value = "";
    summaryRef.current!.value = "";
  };

  return (
    <form onSubmit={handleSubmit}>
      <p>
        <label htmlFor="goal">Your Goal: </label>
        <input type="text" id={"goal"} ref={goalRef} />
      </p>
      <p>
        <label htmlFor="summary">Short Summary: </label>
        <input type="text" id={"summary"} ref={summaryRef} />
      </p>
      <p>
        <button>Add Goal</button>
      </p>
    </form>
  );
}
