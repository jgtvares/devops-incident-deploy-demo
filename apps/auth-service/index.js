const express = require("express");

const app = express();
const port = process.env.PORT || 3002;

app.use(express.json());

app.get("/health", (req, res) => {
  res.json({ status: "ok", service: "auth-service" });
});

// Mock login — accepts any username/password and returns a fake token.
// Demo only, never use this in production.
app.post("/login", (req, res) => {
  const username = req.body && req.body.username ? req.body.username : "demo-user";
  res.json({ status: "ok", token: "demo-token-not-a-real-token", user: username });
});

app.listen(port, () => {
  console.log(`auth-service listening on port ${port}`);
});
