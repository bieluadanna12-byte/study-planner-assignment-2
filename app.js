
const h = React.createElement;

function App() {

    const [tasks, setTasks] = React.useState([]);
    const [title, setTitle] = React.useState("");
    const [description, setDescription] = React.useState("");

    function addTask(event) {
        event.preventDefault();

        if (title.trim() === "") {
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

    return h(
        "div",
        { className: "app" },

        // Main heading at the top
        h(
            "h1",
            { className: "main-title" },
            "Study Planner"
        ),

        // Main layout
        h(
            "div",
            { className: "planner-layout" },

            // Left side
            h(
                "div",
                { className: "sidebar" },

                h(
                    "h2",
                    {},
                    "Welcome to my planner"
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
                        placeholder: "Enter task description (optional) eg:Finish this by monday",
                        value: description,
                        onChange: event => setDescription(event.target.value)
                    }),

                    h(
                        "button",
                        { type: "submit" },
                        "Add Task"
                    )
                ),

                // Total tasks box
                h(
                    "div",
                    { className: "total-tasks" },

                    h("h3", {}, "Total Tasks"),

                    h(
                        "span",
                        {},
                        tasks.length
                    )
                )
            ),

            // Right side: space for group member's task columns
            h(
                "div",
                { className: "task-board" }
            )
        )
    );
}

// Connect React to the HTML page
const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(h(App));
