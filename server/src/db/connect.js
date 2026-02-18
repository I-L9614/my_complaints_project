import mongoos from "mongoose"

export async function connectDb() {
    const uri = process.env.MONGODB_URI
    if (!uri) throw new Error("Missing MONGODB_URI in .env")

    await mongoos.connect(uri)
    console.log("MongoDb connected")
}