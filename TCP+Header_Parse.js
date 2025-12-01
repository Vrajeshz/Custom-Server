// tcp-server.js
const net = require("net");

const server = net.createServer((socket) => {
  let buffer = "";
  socket.on("data", (chunks) => {
    buffer += chunks.toString();

    // 1. Check if we have the end of headers
    const headerEndIndex = buffer.indexOf("\r\n\r\n");

    if (headerEndIndex === -1) return; // not yet received full headers

    // Split header & body
    const rawHeaders = buffer.slice(0, headerEndIndex);
    let body = buffer.slice(headerEndIndex + 4);

    // 2. Parse Request Line + Headers
    const lines = rawHeaders.split("\r\n");
    const requestLine = lines.shift(); // first line
    const [method, path, version] = requestLine.split(" ");

    const headers = {};
    for (const line of lines) {
      const idx = line.indexOf(":");
      const key = line.slice(0, idx).trim().toLowerCase();
      const value = line.slice(idx + 1).trim();
      headers[key] = value;
    }
    // 3. Body handling (for POST, etc.)
    let contentLength = parseInt(headers["content-length"] || "0", 10);

    // If body not fully received yet, wait
    if (body.length < contentLength) {
      return;
    }

    // Trim extra bytes if more data arrived
    if (contentLength > 0) {
      body = body.slice(0, contentLength);
    }

    console.log("========== HTTP REQUEST ==========");
    console.log("Method:", method);
    console.log("Path:", path);
    console.log("Version:", version);
    console.log("Headers:", headers);
    console.log("Body:", body);
    console.log("==================================");

    // ------------ Build HTTP Response manually --------------

    const responseBody = JSON.stringify({
      message: "Hello from custom TCP HTTP server",
      method,
      path,
      body,
    });

    const response =
      "HTTP/1.1 200 OK\r\n" +
      "Content-Type: application/json\r\n" +
      `Content-Length: ${Buffer.byteLength(responseBody)}\r\n` +
      "Connection: close\r\n" +
      "\r\n" +
      responseBody;

    socket.write(response);
    socket.end();
  });
});

server.listen(4000, () => {
  console.log("Custom TCP HTTP server running on port 4000");
});
// This code creates a simple TCP server that manually handles HTTP requests and responses. It listens for incoming connections, parses HTTP requests, and sends back JSON responses.