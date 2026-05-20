const express = require("express");

const router = express.Router();

const Post = require("../models/Post");

/* GET POSTS */

router.get("/", async (req, res) => {

  const posts =
    await Post.find().sort({ _id: -1 });

  res.json(posts);

});

/* CREATE POST */

router.post("/", async (req, res) => {

  const post =
    new Post(req.body);

  await post.save();

  res.json(post);

});

/* DELETE */

router.delete("/:id", async (req, res) => {

  await Post.findByIdAndDelete(
    req.params.id
  );

  res.json({
    message: "Post eliminado"
  });

});

/* UPDATE */

router.put("/:id", async (req, res) => {

  const updatedPost =
    await Post.findByIdAndUpdate(

      req.params.id,

      req.body,

      { new: true }

    );

  res.json(updatedPost);

});

module.exports = router;