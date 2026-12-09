
const h = React.createElement;

const STORAGE_KEY = "study-planner-tasks";

function loadTasks() {
    try {
        return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
    } catch {
        return [];
    }
}

function App() {

    const [tasks, setTasks] = React.useState(loadTasks);
    const [title, setTitle] = React.useState("");
    const [description, setDescription] = React.useState("");

    React.useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    }, [tasks]);

    // Add a new task
    function addTask(event) {
        event.preventDefault();

        if (title.trim() === "") {
            alert("Please enter a task title.");
            return;
        }

        const newTask = {
            id: Date.now(),
            title: title,
            description: description,
            status: "todo"
        };

        setTasks(items => [...items, newTask]);

        setTitle("");
        setDescription("");
    }

    // Edit a task title
    function editTask(id, newTitle) {
        setTasks(items =>
            items.map(task => {
                if (task.id === id) {
                    return { ...task, title: newTitle };
                }
                return task;
            })
        );
    }

    // Move a task to another column
    function moveTask(id, newStatus) {
        setTasks(items =>
            items.map(task => {
                if (task.id === id) {
                    return { ...task, status: newStatus };
                }
                return task;
            })
        );
    }

    // Delete a task
    function deleteTask(id) {
        setTasks(items =>
            items.filter(task => task.id !== id)
        );
    }

    return h(
        "div",
        { className: "app" },

        // Main heading
        h(
            "h1",
            { className: "main-title" },
            "Study Planner"
        ),

        // Main layout
        h(
            "div",
            { className: "sidebar" },

            h(
                "h2",
                {},
                "Welcome to My Planner"
            ),

            // Add Task form
            h(
                "form",
                {
                    className: "task-form",
                    onSubmit: addTask
                },

                h("h3", {}, "Add Task"),

                h("input", {
                    type: "text",
                    placeholder: "Enter task title",
                    value: title,
                    onChange: event => setTitle(event.target.value)
                }),

                h("textarea", {
                    placeholder: "Enter task description (optional)",
                    value: description,
                    onChange: event => setDescription(event.target.value)
                }),

                h(
                    "button",
                    { type: "submit" },
                    "Add Task"
                )
            ),

            // Total Tasks
            h(
                "div",
                { className: "total-tasks" },

                h("h3", {}, "Total Tasks"),

                h("span", {}, tasks.length)
            )
        ),

        // Task columns
        h(
            "div",
            { className: "task-board" },

            h(TaskColumn, {
                title: "To Do",
                status: "todo",
                tasks: tasks,
                editTask: editTask,
                moveTask: moveTask,
                deleteTask: deleteTask
            }),

            h(TaskColumn, {
                title: "In Progress",
                status: "in-progress",
                tasks: tasks,
                editTask: editTask,
                moveTask: moveTask,
                deleteTask: deleteTask
            }),

            h(TaskColumn, {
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

// Connect React to the HTML page
const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(h(App));
