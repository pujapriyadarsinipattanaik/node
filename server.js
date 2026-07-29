import express from "express";
import dotenv from "dotenv";
import dbConnect from "./config/dbConfig.js";
import usersRoute from "./routes/users.routes.js";
import tasksRoute from "./routes/tasks.routes.js";

dotenv.config();

dbConnect();

const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static("public"));


app.use("/users", usersRoute);
app.use("/tasks", tasksRoute);

app.listen(port, () => {
  console.log(`🚀 Server listening on port ${port}`);
});