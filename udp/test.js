const dgram = require('dgram');

// Get port from command line arguments (default to 3000)
const port = process.argv[2] || 3000;
const host = process.argv[3] || 'localhost';

// Create a UDP client
const client = dgram.createSocket('udp4');

let messageCount = 0;

// Send test messages every second
const interval = setInterval(() => {
  messageCount++;
  const message = `Test message #${messageCount} - ${new Date().toISOString()}`;
  
  client.send(message, port, host, (err) => {
    if (err) {
      console.error(`Error sending message: ${err}`);
    } else {
      console.log(`Sent: ${message}`);
    }
  });
}, 1000);

// Stop after 10 messages (optional, can be modified)
setTimeout(() => {
  clearInterval(interval);
  client.close();
  console.log('Test client stopped.');
  process.exit(0);
}, 11000);
