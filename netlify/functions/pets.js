const { MongoClient } = require("mongodb")

const handler = async () => {
  const client = new MongoClient(process.env.CONNECTIONSTRING)

  try {
    await client.connect()
    const pets = await client.db().collection("pets").find().toArray()

    return {
      statusCode: 200,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(pets)
    }
  } catch (err) {
    return {
      statusCode: 500,
      headers: { "Content-Type": "application/json", "Accaess-Control-Allow-Origin": "*" },
      body: JSON.stringify({ error: err.message })
    }
  } finally {
    await client.close()
  }
}

module.exports = { handler }