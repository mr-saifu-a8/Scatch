const express = require('express')
const app = express()
const cookie = require('cookie-parser')

app.get('/', function (req, res) {
  res.send('hello')
})

app.listen(3000, () => {
  console.log('server is runnig');
  
})