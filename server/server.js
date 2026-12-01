const { PeerServer } = require("peer");

const _server = PeerServer({ port: 9000, path: "/myapp" });

_server.on("connection", (client) => {
  console.log("Client connected:", client.getId());
});

_server.on("disconnect", (client) => {
  console.log("Client disconnected:", client.getId());
});