import Header from "./components/Header";
import Img from "./assets/react.svg";
import CourseGoals from "./components/CourseGoals";
import { useState } from "react";
import NewGoal from "./components/NewGoal";

function App() {
  const [goals, setGoals] = useState([
    {
      id: 1,
      title: "Learn React",
      description:
        "Understand the basics of React including components, state, and props.",
    },
    {
      id: 2,
      title: "Learn TyepScript",
      description:
        "Understand the basics of TypeScript including types, interfaces, and type inference.",
    },
  ]);

  const deleteGoalHandler = (id: number) => {
    // Filter out the goal with the given id
    setGoals((prevGoals) => prevGoals.filter((goal) => goal.id !== id));
  };

  const addGoalHandler = (text: string, summary: string) => {
    // Add a new goal to the list
    setGoals((prevGoals) =>
      prevGoals.concat({
        id: Math.random(),
        title: text,
        description: summary,
      })
    );
  };

  return (
    <main>
      <div className="blue-bg">
        <Header image={{ src: Img, alt: "Logo Image" }}>
          <h1>Welcome to the App</h1>
        </Header>
      </div>
      <div className="course-goals">
        <NewGoal onAddGoal={addGoalHandler} />
      </div>
      <div className="course-goals">
        <CourseGoals goals={goals} onDelete={deleteGoalHandler} />
      </div>
    </main>
  );
}

export default App;
