import express from "express";

const app = express();

// hey, server now you can accept data which will be sent via URL.
app.use(express.urlencoded());
// now my server can accept json data.
app.use(express.json());

// now astatic files eccept.
app.use(express.static("public/"));

app.get("/", (req, res) => {
  res.send("welcome to the home page!");
});

app.get("/login", (req, res) => {
  res.send("To do login here!");
});

app.get("/purchase", (req, res) => {
  res.send("to purchase somthing Here");
});

export default app;
