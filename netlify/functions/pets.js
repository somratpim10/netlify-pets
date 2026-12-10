const handler = async () => {
  return {
    statusCode: 200,
    hesders: { "Coontent-Type": "text/plain" },
    body: 2 + 2
  }
}

module.exports = { handler }