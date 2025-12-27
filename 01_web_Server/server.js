const http = require("http")
const hostName = '127.0.0.1'
const port = 3000;

const server = http.createServer((req, res) => {
  if (req.url == "/") {
    res.statusCode = 200,
      res.setHeader('Content-Type', 'text/plain');
    res.end("Hello It Is 1st routes ")
  }
  else if (req.url == "/login") {
    res.statusCode = 200,
      res.setHeader('Content-Type', 'text/plain');
    res.end("Hello It Is login routes ")
  }
  else if (req.url == "/home") {
    res.statusCode = 200,
      res.setHeader('Content-Type', 'text/plain');
    res.end("Hello It Is home routes ")
  }
  else {
    res.statusCode = 404,
      res.setHeader('Content-Type', 'text/plain');
    res.end("the route not found ")
  }
})
server.listen(port, hostName, () => {
  console.log("server is listning")
})