require("dotenv").config();
const { MongoClient } = require("mongodb");

const client = new MongoClient(process.env.MONGO_URI);

async function connectDB() {
  try {
    await client.connect();

    console.log("✅ MongoDB Connected");

    const db = client.db("schoolApp");
    const collection = db.collection("students");

    const data = await collection.find().toArray();

    console.log(data);
  } catch (err) {
    console.error(err);
  } finally {
    await client.close();
  }
}

connectDB();