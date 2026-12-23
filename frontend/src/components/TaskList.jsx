import { ListTodo } from "lucide-react";
import TaskCard from "./TaskCard";
function TaskList({
    tasks,
    loading,
    searchQuery,
    onToggle,
    onEdit,
    onDelete
}) {
    if (loading) {
        return (
            <div className="empty-state">
                <p>Loading your tasks...</p>
            </div>
        );
    }
    if (tasks.length === 0) {
        return (
            <div className="empty-state">
                <ListTodo size={42} />
                <h3>
                    {searchQuery
                        ? "No matching tasks"
                        : "No tasks found"}
                </h3>
                <p>
                    {searchQuery
                        ? "Try searching with another keyword."
                        : "Create your first task to get started."}
                </p>
            </div>
        );
    }
    return (
        <div className="task-list">
            {tasks.map((task) => (
                <TaskCard
                    key={task.id}
                    task={task}
                    onToggle={onToggle}
                    onEdit={onEdit}
                    onDelete={onDelete}
                />
            ))}
        </div>
    );
}
export default TaskList;
