// tcp-server.js
const net = require('net');

const PORT = 4000; // pick a port (above 1024 if not running as root)

const server = net.createServer((socket) => {
  // This callback runs for every new client connection
  console.log(`Client connected to Server`);

  // Optional: set default encoding (or work with Buffer objects)
  socket.setEncoding('utf8');

  // When data arrives from this socket
  socket.on('data', (data) => {
    // data may arrive in chunks; it's just a string (utf8) or Buffer
    console.log(`Received from :`, data);

    // Echo it back
    socket.write(`You said: ${data}\n`);
  });

  // When the client closes the connection cleanly
  socket.on('end', () => {
    console.log(`Client disconnected: `);
  });

  // Handle socket errors
  socket.on('error', (err) => {
    console.log(`Socket error from :`, err.message);
  });

  // Optionally detect premature close
  socket.on('close', (hadError) => {
    console.log(`Connection closed . Had error: ${hadError}`);
  });
});

// Handle server errors
server.on('error', (err) => {
  console.error('Server error:', err);
});

// Start listening
server.listen(PORT, () => {
  console.log(`TCP server listening on: ${PORT}`);
});