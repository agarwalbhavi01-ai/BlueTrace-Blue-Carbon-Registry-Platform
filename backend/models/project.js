const mongoose = require("mongoose");

const projectSchema = new mongoose.Schema({
    projectName: String,
    location: String,
    ecosystemType: String,
    areaRestored: Number,
    carbonEstimate: Number,
    description: String
});

module.exports = mongoose.model("Project", projectSchema);