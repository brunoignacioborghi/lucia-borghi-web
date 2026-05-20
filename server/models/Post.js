const mongoose = require("mongoose");

const PostSchema = new mongoose.Schema({

  title: String,

  text: String,

  fullText: String,

  media: String,

  mediaType: String,

  date: String

});

module.exports =
  mongoose.model("Post", PostSchema);