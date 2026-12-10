const handler = async () => {
  return {
    statusCode: 200,
    hesders: { "Coontent-Type": "text/plain" },
    body: "isnoffy".toUpperCase()
  }
}

module.exports = { handler }