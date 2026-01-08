import mongoose from "mongoose";

export const connectDB = async() => {
    try {
        const dbConnection = await mongoose.connect(process.env.MONGO_URL);
        // console.log(dbConnection.connection.host)
        console.log(`Connection with mongodb is successfull`)
    } catch (error) {
        throw new Error(error);
    }
}