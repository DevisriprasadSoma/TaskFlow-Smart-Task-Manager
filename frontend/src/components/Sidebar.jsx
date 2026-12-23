import {
    LayoutDashboard,
    ListTodo,
    Clock,
    CheckCircle2,
    ClipboardList
} from "lucide-react";
function Sidebar({ activeFilter, onFilterChange, counts }) {
    const menuItems = [
        {
            label: "All Tasks",
            value: "all",
            icon: ListTodo,
            count: counts.total
        },
        {
            label: "Pending",
            value: "pending",
            icon: Clock,
            count: counts.pending
        },
        {
            label: "Completed",
            value: "completed",
            icon: CheckCircle2,
            count: counts.completed
        }
    ];
    return (
        <aside className="sidebar">
            <div className="sidebar-logo">
                <div className="logo-icon">
                    <ClipboardList size={25} />
                </div>
                <div>
                    <h2>TaskFlow</h2>
                    <span>Stay organized</span>
                </div>
            </div>
            <div className="sidebar-section">
                <p className="sidebar-heading">MENU</p>
                <button className="sidebar-link active">
                    <LayoutDashboard size={19} />
                    <span>Dashboard</span>
                </button>
            </div>
            <div className="sidebar-section">
                <p className="sidebar-heading">TASKS</p>
                {menuItems.map((item) => {
                    const Icon = item.icon;
                    return (
                        <button
                            key={item.value}
                            className={`sidebar-link ${
                                activeFilter === item.value ? "active" : ""
                            }`}
                            onClick={() => onFilterChange(item.value)}
                        >
                            <Icon size={19} />
                            <span>{item.label}</span>
                            <span className="sidebar-count">
                                {item.count}
                            </span>
                        </button>
                    );
                })}
            </div>
            <div className="sidebar-footer">
                <p>Organize your work.</p>
                <span>One task at a time.</span>
            </div>
        </aside>
    );
}
export default Sidebar;
