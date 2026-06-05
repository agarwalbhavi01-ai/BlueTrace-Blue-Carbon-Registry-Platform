const Project = require("./models/Project");
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGO_URI)
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

app.get("/", (req, res) => {
    res.send("Blue Carbon Backend Running");
});


// GET ALL PROJECTS
app.get("/projects", async (req, res) => {

    try {

        const projects = await Project.find();

        res.json(projects);

    } catch (error) {

        res.status(500).json({
            error: error.message
        });

    }

});


// ADD PROJECT
app.post("/add-project", async (req, res) => {

    try {

        const newProject = new Project(req.body);

        await newProject.save();

        res.status(201).json({
            message: "Project Added Successfully"
        });

    } catch (error) {

        res.status(500).json({
            error: error.message
        });

    }

});


// DELETE PROJECT
app.delete("/projects/:id", async (req, res) => {

    try {

        await Project.findByIdAndDelete(
            req.params.id
        );

        res.json({
            message: "Project Deleted"
        });

    } catch (error) {

        res.status(500).json({
            error: error.message
        });

    }

});


// UPDATE PROJECT
app.put("/projects/:id", async (req, res) => {

    try {

        const updatedProject =
            await Project.findByIdAndUpdate(
                req.params.id,
                req.body,
                { new: true }
            );

        res.json(updatedProject);

    } catch (error) {

        res.status(500).json({
            error: error.message
        });

    }

});

app.listen(process.env.PORT, () => {
    console.log(
        `Server running on port ${process.env.PORT}`
    );
});