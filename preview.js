
// Temporary application for testing
function App() {

    const [tasks, setTasks] = React.useState([
        {
            id: 1,
            title: "Read Chapter 4",
            description: "Props, state and events.",
            status: "todo"
        },
        {
            id: 2,
            title: "Write the README",
            description: "Names and student numbers.",
            status: "todo"
        },
        {
            id: 3,
            title: "Style the cards",
            description: "Add a mobile media query.",
            status: "in-progress"
        },
        {
            id: 4,
            title: "Set up HTML",
            description: "React and ReactDOM via CDN.",
            status: "done"
        }
    ]);

    // Edit a task title
    function editTask(id, newTitle) {
        setTasks(tasks.map(task => {
            if (task.id === id) {
                return { ...task, title: newTitle };
            }
            return task;
        }));
    }

    // Move a task to another column
    function moveTask(id, newStatus) {
        setTasks(tasks.map(task => {
            if (task.id === id) {
                return { ...task, status: newStatus };
            }
            return task;
        }));
    }

    // Delete a task
    function deleteTask(id) {
        setTasks(tasks.filter(task => task.id !== id));
    }

    return React.createElement(
        "div", null,

        React.createElement("h1", null, "Study Planner"),

        React.createElement(
            "div", { className: "task-board" },

            React.createElement(TaskColumn, {
                title: "To Do",
                status: "todo",
                tasks: tasks,
                editTask: editTask,
                moveTask: moveTask,
                deleteTask: deleteTask
            }),

            React.createElement(TaskColumn, {
                title: "In Progress",
                status: "in-progress",
                tasks: tasks,
                editTask: editTask,
                moveTask: moveTask,
                deleteTask: deleteTask
            }),

            React.createElement(TaskColumn, {
                title: "Done",
                status: "done",
                tasks: tasks,
                editTask: editTask,
                moveTask: moveTask,
                deleteTask: deleteTask
            })
        )
    );
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(React.createElement(App));
