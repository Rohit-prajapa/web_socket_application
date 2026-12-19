import http from "node:http";
import fs from "node:fs/promises";
import path from "node:path";
import { WebSocketServer } from "ws";

const PORT = process.env.PORT || 3000;

const httpServer = http.createServer(async function (req, res) {
  try {
    const indexFile = await fs.readFile(path.resolve("./index.html"), "utf-8");

    res.writeHead(200, {
      "Content-Type": "text/html",
    });

    res.end(indexFile);
  } catch (error) {
    console.error("Error reading index.html:", error);

    res.writeHead(500, {
      "Content-Type": "text/plain",
    });

    res.end("Internal Server Error");
  }
});

// Create WebSocket server
const wsServer = new WebSocketServer({
  server: httpServer,
});

// Handle WebSocket connection
wsServer.on("connection", function (ws) {
  console.log("New WebSocket connection established");

  ws.on("message", function (message) {
    console.log("Received message:", message.toString());

    // Send message back to client
    ws.send(`Server received: ${message.toString()}`);
  });

  ws.on("close", function () {
    console.log("WebSocket connection closed");
  });

  ws.on("error", function (error) {
    console.error("WebSocket error:", error);
  });
});

// Start HTTP server
httpServer.listen(PORT, function () {
  console.log(`HTTP server is listening on port ${PORT}`);
});
