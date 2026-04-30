const jsonServer = require('json-server');
const server = jsonServer.create();
const router = jsonServer.router('data/db.json');
const middlewares = jsonServer.defaults({
  cors: true,
  corsOrigin: '*',
  bodyParser: true,
  logging: true
});

server.use(middlewares);
server.use(router);
server.listen(5000, () => {
  console.log('JSON Server is running on http://localhost:5000');
  console.log('CORS enabled for all origins');
});
