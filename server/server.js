import app from "./src/app.js";
import "dotenv/config";
import connectDB from "./src/db/db.js";

const PORT = process.env.PORT || 3001;

connectDB()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`server is running in port ${PORT}`);
    });
  })
  .catch((err) => {
    console.error("Failed to connect to MongoDB. Server not started.", err);
    process.exit(1);
  });
