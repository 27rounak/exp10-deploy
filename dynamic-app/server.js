const express = require("express");

const app = express();
// Heroku and AWS give the port in the PORT environment variable
const PORT = process.env.PORT || 3000;

let visits = 0;

// Dynamic page: the content changes on every request
app.get("/", (req, res) => {
  visits++;
  const now = new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" });
  res.send(`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Dynamic App</title>
  <style>
    body { font-family: Arial, sans-serif; background: #f3f4f6; text-align: center; padding: 50px 16px; }
    .card { max-width: 420px; margin: auto; background: #fff; padding: 24px;
            border-radius: 10px; box-shadow: 0 2px 8px rgba(0,0,0,.1); }
    h1 { color: #7c3aed; }
  </style>
</head>
<body>
  <div class="card">
    <h1>Dynamic Node.js App</h1>
    <p>Server time (IST): <strong>${now}</strong></p>
    <p>Visits since the server started: <strong>${visits}</strong></p>
    <p>Try the API: <a href="/api/hello?name=Rounak">/api/hello?name=Rounak</a></p>
  </div>
</body>
</html>`);
});

// Dynamic API: reads the name from the query string
app.get("/api/hello", (req, res) => {
  const name = req.query.name || "World";
  res.json({ message: `Hello, ${name}!`, time: new Date().toISOString() });
});

app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});
