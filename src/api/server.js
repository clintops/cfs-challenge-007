const express = require('express');
const cors = require('cors'); // 👈 ADD THIS LINE
const bodyParser = require("body-parser");
const db = require("./db.js");

const app = express();
const port = 8080;

app.use(cors()); // 👈 ADD THIS LINE — allow all origins by default
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: false }));

// Simple route
app.get("/", (req, res) => {
  res.json({ message: "Welcome to a MariaDB application." });
});

// Register routes
require("./routes/task.routes")(app);

// Retry logic for DB connection
const connectWithRetry = async (retries = 10, delay = 5000) => {
  while (retries) {
    try {
      await db.sequelize.authenticate();
      console.log("✅ Database connection established");

      await db.sequelize.sync(); // Optional: use only if you're not using migrations

      app.listen(port, () => {
        console.log(`✅ Listening on port ${port}`);
      });

      return; // Exit loop on success
    } catch (err) {
      console.error(`❌ DB connection failed: ${err.message}`);
      retries--;
      if (retries > 0) {
        console.log(`⏳ Retrying in ${delay / 1000}s... (${retries} attempts left)`);
        await new Promise(res => setTimeout(res, delay));
      } else {
        console.error("❌ Exhausted all retries. Exiting.");
        process.exit(1);
      }
    }
  }
};

connectWithRetry();
