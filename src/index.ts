import express from "express";
import { errorMiddleware } from "./middlewares/errorMiddleware";
import userRouter from "./routes/userRouter";
import authRouter from "./routes/authRouter";

const PORT = 8000;

const app = express();
app.use(express.json());  // supaya bisa menerima req.body

app.get("/api", (req, res) => {
  res.status(200).send("Welcome to My API");
});

app.use("/users", userRouter);
app.use("/blogs", userRouter);
app.use("/auth", authRouter);

app.use(errorMiddleware);

app.listen(PORT, () => {
  console.log(`Server running on port: ${PORT}`);
});
