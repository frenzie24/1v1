// Connection.jsx
import Peer from "peerjs";

const userName = prompt("Please enter your name:", "Guest")?.trim() || "Guest";
const dest = prompt("Peer to connect to (leave blank to wait):", "")?.trim() || "";

const peer = new Peer(userName, {
  host: "localhost",
  port: 9000,
  path: "/myapp",
});

let conn = null;
const dataListeners = new Set();
peer.on("open", (id) => console.log("[peer] open, my id:", id, "dest:", JSON.stringify(dest)));
peer.on("disconnected", () => console.warn("[peer] disconnected from server"));
peer.on("error", (err) => console.error("[peer] error:", err.type, err.message));

function setupConn(c) {
  console.log("[conn] created with", c.peer, "open?", c.open);
  conn = c;
  c.on("open", () => { console.log("[conn] OPEN with", c.peer); c.send({ type: "hello", from: userName }); });
  c.on("data", (d) => { console.log("[conn] data", d); dataListeners.forEach((cb) => cb(d)); });
  c.on("close", () => { console.warn("[conn] closed"); if (conn === c) conn = null; });
  c.on("error", (err) => console.error("[conn] error:", err));
}
// incoming (the tab being dialed)
peer.on("connection", setupConn);

// outgoing (the tab dialing), only if a destination was given
peer.on("open", (id) => {
  console.log("My peer ID is:", id);
  if (dest) setupConn(peer.connect(dest));
});

const Connection = {
  peer,
  // forward peer events like "error" so App.jsx keeps working
  on: (event, cb) => peer.on(event, cb),
  off: (event, cb) => peer.off(event, cb),

  send(data) {
    if (conn?.open) conn.send(data);
    else console.warn("No open data connection yet");
  },
  onData(cb) {
    dataListeners.add(cb);
    return () => dataListeners.delete(cb); // call to unsubscribe
  },
};

export default Connection;