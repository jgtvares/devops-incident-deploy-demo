const express = require("express");

const app = express();
const port = process.env.PORT || 3000;

app.get("/health", (req, res) => {
  res.json({ status: "ok", service: "web-app" });
});

app.get("/", (req, res) => {
  res.send(
    "<h1>Demo web app</h1><p>Example service for the DevOps Incident &amp; Deploy OS Notion template.</p>"
  );
});

app.listen(port, () => {
  console.log(`web-app listening on port ${port}`);
});
