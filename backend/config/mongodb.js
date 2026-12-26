import dns from "node:dns";
import mongoose from "mongoose";

const connectDB = async () => {
    if (process.env.MONGODB_URI?.startsWith("mongodb+srv://")) {
        dns.setServers(["8.8.8.8", "1.1.1.1"]);
    }

    mongoose.connection.on('connected', () => console.log("Database Connected"))

    await mongoose.connect(`${process.env.MONGODB_URI}`)
}

export default connectDB