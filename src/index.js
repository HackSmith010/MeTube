import connectDB from "./db/index.js";
import { app } from "./app.js";

// require("dotenv").config();

import dotenv from "dotenv";
dotenv.config({
    path: "./.env"
});


connectDB()
.then(() => {
    app.listen(process.env.PORT, () => {
        console.log(`Server is running on http://localhost:${process.env.PORT}`);
    })
})
.catch((err) => {
    console.log("MONGO DB connection failed !!!",err);
    
})