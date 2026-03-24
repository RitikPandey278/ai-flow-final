const mongoose = require("mongoose");

const FlowSchema = new mongoose.Schema({
    prompt: {type:String, require: true},
    response: {type:String, require: true},
    createdAt: {type:Date, default:Date.now}
});

module.exports = mongoose.model('Flow', FlowSchema);