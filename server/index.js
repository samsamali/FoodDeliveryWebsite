import express from "express";
import mongoose from "mongoose";
import cors from "cors"
import * as dotenv from "dotenv"
import UserRoutes from "./routes/User.js";
import FoodRoutes from "./routes/Food.js"
dotenv.config();

const app =express();
app.use(cors());
app.use(express.json({limit: "50mb"}));
app.use(express.urlencoded({extended: true}));

app.use("/api/user/", UserRoutes)
app.use("/api/food/", FoodRoutes)
//error handle
app.use((err,req,res,next) => {
    const status = err.status || 500;
    const message = err.message || "something went wrong"
    return res.status(status).json({
        success: false,
        status,
        message,
    });
});
app.get("/", async (req,res) => {
    res.status(200).json({
        message: "hello GFG Developer"
    });
});
const connectDb = () => {
    mongoose.set("strictQuery", true)
    mongoose.connect(process.env.MONGO_URL)
    .then(() => console.log("Connected to MONGO DB"))
    .catch((err) => {
        console.error("filed to connect with mongo")
        console.error(err);
    });
};

const startServer = async () => {
    connectDb();
    try {
        app.listen(8080, () => console.log("server started on port 8080") )
    } catch (error) {
        console.log(error)
    }
}
startServer();