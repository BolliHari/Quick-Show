import mongoose from "mongoose";


const connectdb = async () => {
    try {
        mongoose.connection.on('connected', () => console.log("database connected"))
        await mongoose.connect(`${process.env.MONGODB_URL}/movie_tickets`)
    } catch (error) {
        console.error(error.message)
    }
}


export default connectdb