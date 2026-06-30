import dotenv from "dotenv/config";
import app from "./app.js";

const port = process.env.PORT;
app.listen(port, () => console.log("app listen to port", port));
