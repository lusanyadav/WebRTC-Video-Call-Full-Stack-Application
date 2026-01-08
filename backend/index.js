import express from 'express'
import cors from "cors";
import dotenv from 'dotenv'
import http from "http";
import { Server } from 'socket.io';
import { connectDB } from './src/config/db.js';
import { connectToSocket } from './src/controllers/socketManager.js';
import { userRouter } from './src/routes/user.routes.js';
dotenv.config();
const app = express();
const server = http.createServer(app);
const io = connectToSocket(server);

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/api/v1/user", userRouter)
app.get("/", (req, res) => {

    res.send("App  is working");
})
server.listen(process.env.PORT, () => {
    connectDB();
    console.log("Server is running");
})

