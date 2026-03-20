# UDP Server

A simple UDP server that receives and logs messages. Includes a test client for sending test messages.

## Files

- **app.js** - UDP server that receives messages
- **test.js** - UDP test client that sends messages every second

## Usage

### Start the Server

```bash
node app.js <port>
```

**Example:**
```bash
node app.js 3000
```

The server will print:
```
UDP server listening on port 3000
```

### Send Test Messages

In another terminal:

```bash
node test.js <port> [host]
```

**Example:**
```bash
node test.js 3000 localhost
```

The test client will:
- Send messages every second with a timestamp
- Send 10 messages total (11 seconds duration)
- Log each message sent to the console
- Automatically exit after 10 messages

**Default values:**
- Port: 3000
- Host: localhost

## Example Output

**Server (Terminal 1):**
```
UDP server listening on port 3000
Received message from 127.0.0.1:12345
Message: Test message #1 - 2026-03-20T10:30:45.123Z
Received message from 127.0.0.1:12345
Message: Test message #2 - 2026-03-20T10:30:46.124Z
```

**Client (Terminal 2):**
```
Sent: Test message #1 - 2026-03-20T10:30:45.123Z
Sent: Test message #2 - 2026-03-20T10:30:46.124Z
Test client stopped.
```
