const express = require("express");
const morgan = require('morgan');
const taskRouter = require("./routes");
const app = express()
const PORT = 3000

app.use(morgan("dev"));
app.use(express.json());

app.use((req, res, next) => {
    res.status(404).send("Sorry can't find that!")
})

app.get(
    "/",
    (req, res, next) => {
        next();
    },
    (req, res) => {
        res.send("Hello World!");
    }
);

app.use("/api/tasks", taskRouter)

app.get("/*default", (req, res) => {
    res.send(`${req.url} was unexpected but the star matched it`)
});


app.listen(PORT, () => {
    console.log(`the app is listening on http:localhost:${PORT}`)
});
