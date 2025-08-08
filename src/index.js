import app from "./app.js";
import connectDB from "./database/db.js";

connectDB()
  .then(() => {
    app.listen(3000, () => {
      console.log("server is running port no 3000!");
    });
  })
  .catch((err) => {
    console.log(err);
  });
