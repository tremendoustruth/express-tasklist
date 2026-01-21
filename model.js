const tasks = [
    {
        title: "Clean bathroom",
        id: 1,
        completed: false,
    },
    {
        title: "Walk dog",
        id: 2,
        completed: false,
    },
    {
        title: "Pay rent",
        id: 3,
        completed: true,
    }
]

// Create task: 

const createTask = (task) => {
    tasks.push(task);
    return task;
};

// Read all tasks: 

const readAllTasks = () => {
    return tasks;
};

//Read one task by id: 

const readTask = (id) => {
    return tasks.find((task) => task.id == id)
};

// Update task (title and completed status): 

const updateTask = (id, patchedTask) => {
    if (!patchedTask.title) { throw new Error("you need a title!") }
    if (!Object.keys(patchedTask).includes("completed")) { throw new Error("you need a completed status!") }
    const task = tasks.find((task) => task.id == id)
    task.completed = patchedTask.completed
    task.title = patchedTask.title
    return task;
}

// Replace task: 

const replaceTask = (id, newTask) => {
    if (!newTask.title) { throw new Error("you need a title!") }
    if (!Object.keys(newTask).includes("completed")) { throw new Error("you need a completed status!") }
    const targetIndex = tasks.findIndex((task) => task.id == id)
    if (targetIndex == -1) { throw new Error("Task does not exist") }
    tasks.splice(targetIndex, 1, { ...newTask, id })
    return tasks[targetIndex]
}

// Delete task:

const deleteTask = (id) => {
    const targetIndex = tasks.findIndex((task) => task.id == id)
    if (targetIndex == -1) {
        throw new Error("Task does not exist ")
    }
    tasks.splice(targetIndex, 1)
}

module.exports = {
    createTask,
    readAllTasks,
    readTask,
    updateTask,
    replaceTask,
    deleteTask,
};
