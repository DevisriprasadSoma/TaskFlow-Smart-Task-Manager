import { Search, Plus, Bell } from "lucide-react";
function Header({ searchQuery, onSearchChange, onAddTask }) {
    return (
        <header className="dashboard-header">
            <div className="header-title">
                <p>WORKSPACE / TASK MANAGER</p>
                <h1>My Tasks</h1>
                <span>Manage your work and stay productive.</span>
            </div>
            <div className="header-actions">
                <div className="search-box">
                    <Search size={18} />
                    <input
                        type="text"
                        placeholder="Search tasks..."
                        value={searchQuery}
                        onChange={(e) => onSearchChange(e.target.value)}
                    />
                </div>
                <button className="notification-button" aria-label="Notifications">
                    <Bell size={20} />
                </button>
                <button
                    className="add-task-button"
                    onClick={onAddTask}
                >
                    <Plus size={19} />
                    Add Task
                </button>
            </div>
        </header>
    );
}
export default Header;
