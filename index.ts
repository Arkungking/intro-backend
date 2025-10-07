import express from "express";

const PORT = 8000;

const app = express();

app.get("/api", (req, res) => {
  res.status(200).send("Welcome to My API");
});

app.get("/users", (req, res) => {
  const users = [
    { id: 1, name: "budi" },
    { id: 2, name: "siti" },
    { id: 3, name: "joko" },
  ];

  res.status(200).send(users);
});

app.listen(PORT, () => {
  console.log(`Server running on port: ${PORT}`);
});
