import { useEffect, useState } from "react";
import { X } from "lucide-react";
function TaskForm({ isOpen, onClose, onSubmit, editingTask }) {
    const [formData, setFormData] = useState({
        title: "",
        description: "",
        priority: "Medium",
        due_date: ""
    });
    const [error, setError] = useState("");
    useEffect(() => {
        if (editingTask) {
            setFormData({
                title: editingTask.title,
                description: editingTask.description || "",
                priority: editingTask.priority,
                due_date: editingTask.due_date || ""
            });
        } else {
            setFormData({
                title: "",
                description: "",
                priority: "Medium",
                due_date: ""
            });
        }
        setError("");
    }, [editingTask, isOpen]);
    if (!isOpen) return null;
    function handleChange(e) {
        const { name, value } = e.target;
        setFormData((previous) => ({
            ...previous,
            [name]: value
        }));
    }
    async function handleSubmit(e) {
        e.preventDefault();
        if (!formData.title.trim()) {
            setError("Task title is required.");
            return;
        }
        try {
            await onSubmit({
                ...formData,
                title: formData.title.trim(),
                description: formData.description.trim() || null,
                due_date: formData.due_date || null
            });
        } catch (err) {
            setError(err.message || "Unable to save task.");
        }
    }
    return (
        <div className="modal-overlay" onMouseDown={onClose}>
            <div
                className="task-modal"
                onMouseDown={(e) => e.stopPropagation()}
            >
                <div className="modal-header">
                    <div>
                        <h2>
                            {editingTask ? "Edit Task" : "Create New Task"}
                        </h2>
                        <p>
                            {editingTask
                                ? "Update your task details."
                                : "Add a new task to your workspace."}
                        </p>
                    </div>
                    <button
                        type="button"
                        className="modal-close"
                        onClick={onClose}
                        aria-label="Close form"
                    >
                        <X size={20} />
                    </button>
                </div>
                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label>Task Title *</label>
                        <input
                            type="text"
                            name="title"
                            placeholder="What needs to be done?"
                            value={formData.title}
                            onChange={handleChange}
                            maxLength={150}
                            autoFocus
                        />
                    </div>
                    <div className="form-group">
                        <label>Description</label>
                        <textarea
                            name="description"
                            placeholder="Add some details about your task..."
                            value={formData.description}
                            onChange={handleChange}
                            rows="4"
                            maxLength={500}
                        />
                    </div>
                    <div className="form-row">
                        <div className="form-group">
                            <label>Priority</label>
                            <select
                                name="priority"
                                value={formData.priority}
                                onChange={handleChange}
                            >
                                <option value="Low">Low</option>
                                <option value="Medium">Medium</option>
                                <option value="High">High</option>
                            </select>
                        </div>
                        <div className="form-group">
                            <label>Due Date</label>
                            <input
                                type="date"
                                name="due_date"
                                value={formData.due_date}
                                onChange={handleChange}
                            />
                        </div>
                    </div>
                    {error && (
                        <p className="form-error">{error}</p>
                    )}
                    <div className="modal-actions">
                        <button
                            type="button"
                            className="cancel-button"
                            onClick={onClose}
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            className="save-button"
                        >
                            {editingTask ? "Save Changes" : "Create Task"}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
export default TaskForm;
