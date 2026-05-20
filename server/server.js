const express = require("express");

const mongoose = require("mongoose");

const cors = require("cors");

require("dotenv").config();

const app = express();

app.use(cors());

app.use(express.json({
  limit: "100mb"
}));

/* ROUTES */

app.use(
  "/posts",
  require("./routes/posts")
);

/* MONGODB */

mongoose.connect(
  process.env.MONGO_URI
)

.then(() => {

  console.log("Mongo conectado");

})

.catch((err) => {

  console.log(err);

});

/* SERVER */

app.listen(5000, () => {

  console.log(
    "Servidor andando en puerto 5000"
  );

});