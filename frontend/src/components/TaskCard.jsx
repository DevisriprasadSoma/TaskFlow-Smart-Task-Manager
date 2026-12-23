import {
    Check,
    Circle,
    Pencil,
    Trash2,
    CalendarDays
} from "lucide-react";
function TaskCard({ task, onToggle, onEdit, onDelete }) {
    return (
        <article className={`task-card ${task.completed ? "completed" : ""}`}>
            <button
                className="task-check"
                onClick={() => onToggle(task.id)}
                aria-label={task.completed ? "Mark pending" : "Mark completed"}
            >
                {task.completed
                    ? <Check size={17} />
                    : <Circle size={19} />
                }
            </button>
            <div className="task-content">
                <h3>{task.title}</h3>
                {task.description && (
                    <p>{task.description}</p>
                )}
                <div className="task-meta">
                    <span className={`priority ${task.priority.toLowerCase()}`}>
                        {task.priority}
                    </span>
                    {task.due_date && (
                        <span className="task-date">
                            <CalendarDays size={14} />
                            {task.due_date}
                        </span>
                    )}
                </div>
            </div>
            <div className="task-actions">
                <button
                    onClick={() => onEdit(task)}
                    aria-label="Edit task"
                    title="Edit task"
                >
                    <Pencil size={17} />
                </button>
                <button
                    onClick={() => onDelete(task.id)}
                    aria-label="Delete task"
                    title="Delete task"
                >
                    <Trash2 size={17} />
                </button>
            </div>
        </article>
    );
}
export default TaskCard;
