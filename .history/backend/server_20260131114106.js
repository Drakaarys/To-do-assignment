require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
// const jwt = require("jsonwebtoken");

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.error(err));

const User = mongoose.model("User", new mongoose.Schema({
  email: String,
  password: String
}));

const Task = mongoose.model("Task", new mongoose.Schema({
  title: String,
  description: String,
  status: String,
  userId: String
}));

// const auth = (req, res, next) => {
//   const token = req.headers.authorization;
//   if (!token) return res.sendStatus(401);
//   req.user = jwt.verify(token, process.env.JWT_SECRET);
//   next();
// };

// app.post("/api/register", async (req, res) => {
//   const user = await User.create(req.body);
//   res.json(user);
// });

// app.post("/api/login", async (req, res) => {
//   const user = await User.findOne(req.body);
//   if (!user) return res.sendStatus(401);
//   const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET);
//   res.json({ token });
// });

app.post("/api/tasks", auth, async (req, res) => {
  const task = await Task.create({ ...req.body, userId: req.user.id });
  res.json(task);
});

app.get("/api/tasks", auth, async (req, res) => {
  const tasks = await Task.find({ userId: req.user.id });
  res.json(tasks);
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});
