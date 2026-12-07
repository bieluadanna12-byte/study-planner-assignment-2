
// Displays an individual task
function TaskCard(props) {

    // Handle editing the task title
    function handleEdit() {
        const newTitle = prompt(
            "Enter a new task title:",
            props.task.title
        );

        if (newTitle !== null && newTitle.trim() !== "") {
            props.editTask(props.task.id, newTitle);
        }
    }

    // Handle moving the task
    function handleMove(event) {
        props.moveTask(props.task.id, event.target.value);
    }

    // Handle deleting the task
    function handleDelete() {
        props.deleteTask(props.task.id);
    }

    return React.createElement(
        "div", { className: "task-card" },

        // Task title and description
        React.createElement("h3", null, props.task.title),
        React.createElement("p", null, props.task.description),

        // Move task dropdown
        React.createElement("label", null, "Move to"),

        React.createElement(
            "select", {
                value: props.task.status,
                onChange: handleMove,
                "aria-label": "Move task to column"
            },
            React.createElement("option", { value: "todo" }, "To Do"),
            React.createElement("option", { value: "in-progress" }, "In Progress"),
            React.createElement("option", { value: "done" }, "Done")
        ),

        // Edit and delete buttons
        React.createElement(
            "button", { onClick: handleEdit, type: "button" },
            "Edit title"
        ),

        React.createElement(
            "button", { onClick: handleDelete, type: "button", className: "delete-button" },
            "Delete"
        )
    );
}
