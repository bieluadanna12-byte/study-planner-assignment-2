
// Displays tasks belonging to a particular column
function TaskColumn(props) {

    const columnTasks = props.tasks.filter(
        task => task.status === props.status
    );

    return React.createElement(
        "div", { className: "task-column " + props.status },

        // Column heading and task count
        // Column heading and task count
    React.createElement(
       "div", { className: "column-header" },

       React.createElement("h2", null, props.title),

       React.createElement(
        "span", { className: "column-count" },
        columnTasks.length
    )
),

        // Display each task in the column
        columnTasks.map(task =>
            React.createElement(TaskCard, {
                key: task.id,
                task: task,
                editTask: props.editTask,
                moveTask: props.moveTask,
                deleteTask: props.deleteTask
            })
        )
    );
}
