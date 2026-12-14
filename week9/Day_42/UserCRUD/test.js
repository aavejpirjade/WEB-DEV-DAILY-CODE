require("dotenv").config();
const { MongoClient } = require("mongodb");

async function test() {
  const client = new MongoClient(process.env.MONGO_URI);

  try {
    await client.connect();
    console.log("✅ Native MongoDB Driver Connected");
  } catch (err) {
    console.error(err);
  } finally {
    await client.close();
  }
}

test();