import express from "express";
import { errorMiddleware } from "./middlewares/errorMiddleware";
import userRouter from "./routes/userRouter";

const PORT = 8000;

const app = express();
app.use(express.json());  // supaya bisa menerima req.body

export const users = [
  { id: 1, name: "budi" },
  { id: 2, name: "siti" },
  { id: 3, name: "joko" },
];

app.get("/api", (req, res) => {
  res.status(200).send("Welcome to My API");
});

app.use("/users", userRouter);

app.use(errorMiddleware);

app.listen(PORT, () => {
  console.log(`Server running on port: ${PORT}`);
});
