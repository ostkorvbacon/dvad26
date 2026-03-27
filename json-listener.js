// npm init --yes
// npm install express ip

const express = require('express')
const ip = require('ip')

const app = express()
const ipAddress = ip.address()
const ipPort = 4000

// JSON middleware
app.use(express.json({ limit: '100kb' }))

// POST route
app.post('/json', (req, res) => {
  console.log(req.body)
  res.json({ Message: 'JSON Listener => OK!' })
})

// Start server
app.listen(ipPort, () => {
  console.log(`Listening on ${ipAddress}:${ipPort} !!!`)
})