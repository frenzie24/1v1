import Peer from "peerjs";

const userName = prompt("Please enter your name:", "Guest");

if (userName === null) {
  console.log("User canceled the prompt.");
} else if (userName.trim() === "") {
  console.log("User submitted an empty input.");
} else {
  console.log(`welcome, ${userName}!`);
}

const dest = prompt("Please enter your dest:", "Guest");

if (userName === null) {
  console.log("User canceled the prompt.");
} else if (dest.trim() === "") {
  console.log("User submitted an empty input.");
} else {
  console.log(`Connecting to: ${dest}!`);
}

const peer = new Peer(userName, {
  host: "localhost",
  port: 9000,
  path: "/myapp",
});

peer.on("error", (err) => console.error("peer error:", err.type, err));

function setupConn(conn) {
  conn.on("open", () => {
    conn.send("hello there from " + userName);
  });
  conn.on("data", (data) => {
    console.log("Received", data);
  });
  conn.on("error", (err) => console.error("conn error:", err));
}

// Incoming connections (the tab being dialed)
peer.on("connection", (conn) => setupConn(conn));

// Outgoing connection (the tab dialing)
peer.on("open", (id) => {
  console.log("My peer ID is: " + id);
  const conn = peer.connect(dest);
  setupConn(conn);
});

export default peer;