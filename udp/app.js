const dgram = require('dgram');

// Get port from command line arguments
const port = process.argv[2];

if (!port) {
  console.error('Usage: node app.js <port>');
  process.exit(1);
}

// Create a UDP server
const server = dgram.createSocket('udp4');

// Listen for incoming messages
server.on('message', (msg, rinfo) => {
  console.log(`Received message from ${rinfo.address}:${rinfo.port}`);
  console.log(`Message: ${msg}`);
});

// Listen for errors
server.on('error', (err) => {
  console.error(`Server error:\n${err.stack}`);
  server.close();
});

// Start listening
server.bind(port, () => {
  console.log(`UDP server listening on port ${port}`);
});
