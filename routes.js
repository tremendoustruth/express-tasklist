const express = require("express");
const taskRouter = express.Router();
const taskModel = require("./model.js");



taskRouter.use((req, res, next) => {
    console.log(`In the task router matching ${req.path}`);
    next();
})


// Create: 

taskRouter.post("/", (req, res) => {
    const newTask = taskModel.createTask(req.body)
    res.status(201).json(newTask);
})

// Read/Retrieve: 

taskRouter.get("/", (req, res) => {
    const tasks = taskModel.readAllTasks();
    res.json(tasks)
})

taskRouter.get("/:id", (req, res) => {
    const task = taskModel.readTask(req.params.id);
    if (!task) {
        return res.sendStatus(404);
    }
    res.json(task)
})

// Update (assignment wording is ambiguous):

taskRouter.patch("/:id", (req, res) => {
    if (!req.body || !req.body.title || !Object.keys(req.body).includes("completed")) {
        return res.sendStatus(400)
    }
    const updatedTask = taskModel.updateTask(req.params.id, req.body)
    if (!updatedTask) {
        return res.sendStatus(404);
    }
    res.json(updatedTask)

})

// Replace (extra: not technically in assigment):

taskRouter.put("/:id", (req, res) => {
    if (!req.body || !req.body.title || !Object.keys(req.body).includes("completed")) {
        return res.sendStatus(400)
    }
    const newTask = taskModel.replaceTask(req.params.id, req.body)
    if (!newTask) {
        return res.sendStatus(404)
    }
    res.json(newTask)
})

// Delete: 

taskRouter.delete("/:id", (req, res) => {
    try {
        taskModel.deleteTask(req.params.id)
        res.sendStatus(204)
    }
    catch (error) {
        console.error(error)
        res.sendStatus(404) // if attaching .json({ERROR: error.message}) use res.status, not res.sendStatus 
    }
})



module.exports = taskRouter