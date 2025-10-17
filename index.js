const http = require('http');
const port = 8080;
const server = http.createServer((req, res) => {
  console.log(req.url); // Log the request path
  res.statusCode = 200;
  res.setHeader('Content-Type', 'text/plain');
  res.end('Hello World');
})
server.listen(port, () => {
    console.log(`Server is running and listening on port ${port}`)});