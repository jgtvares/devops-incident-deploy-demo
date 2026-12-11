const express = require("express");

const app = express();
const port = process.env.PORT || 3001;

// Simulated connection-pool state. In the real world this would query
// the Postgres pool; here it is a mock so the demo runs anywhere.
let poolInUse = 2;
const poolSize = 10;

app.get("/health", (req, res) => {
  res.json({ status: "ok", service: "checkout-api", pool: { inUse: poolInUse, size: poolSize } });
});

app.get("/checkout", (req, res) => {
  if (poolInUse >= poolSize) {
    return res.status(503).json({ error: "database connection pool exhausted" });
  }
  poolInUse += 1;
  const orderId = `demo-order-${Date.now()}`;
  poolInUse -= 1;
  res.json({ status: "ok", orderId, message: "Mock checkout — demo only, no payment taken." });
});

app.listen(port, () => {
  console.log(`checkout-api listening on port ${port}`);
});
