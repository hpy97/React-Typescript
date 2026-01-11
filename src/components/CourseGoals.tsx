type Goal = {
    id: number;
    title: string;
    description: string;
}

type CourseGoalProps = {
    goals: Goal[];
    onDelete: (id: number) => void;
}

export default function CourseGoals({goals, onDelete}: CourseGoalProps) {
    return <ul> 
        {goals.map(goal => (
            <li key={goal.id}>
                <article>
                    <div>
                        <h2>{goal.title}</h2>
                        <p>{goal.description}</p>
                    </div>
                    <button onClick={() =>onDelete(goal.id)}>Delete Goal</button>
                </article>
            </li>
        ))}
    </ul>
}

