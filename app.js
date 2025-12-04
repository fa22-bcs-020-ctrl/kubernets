const http = require('http');
const port = process.env.PORT || 8080;

const server = http.createServer((req, res) => {
  res.statusCode = 200;
  res.setHeader('Content-Type', 'text/html');
  res.end(`
    <!DOCTYPE html>
    <html>
    <head>
      <title>Kubernetes Lab App</title>
      <style>
        body {
          font-family: Arial, sans-serif;
          display: flex;
          justify-content: center;
          align-items: center;
          height: 100vh;
          margin: 0;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        }
        .container {
          text-align: center;
          background: white;
          padding: 40px;
          border-radius: 10px;
          box-shadow: 0 10px 25px rgba(0,0,0,0.2);
        }
        h1 {
          color: #333;
          margin: 0;
        }
        .welcome {
          color: #667eea;
          font-size: 24px;
          margin: 20px 0;
        }
        .pod-info {
          background: #f0f0f0;
          padding: 20px;
          border-radius: 5px;
          margin-top: 20px;
          text-align: left;
          font-family: monospace;
        }
        .pod-info p {
          margin: 5px 0;
        }
      </style>
    </head>
    <body>
      <div class="container">
        <h1>🚀 Hello from Kubernetes!</h1>
        <p class="welcome">Your app is running successfully!</p>
        <div class="pod-info">
          <p><strong>Pod Hostname:</strong> ${require('os').hostname()}</p>
          <p><strong>Node Port:</strong> ${port}</p>
          <p><strong>Timestamp:</strong> ${new Date().toISOString()}</p>
        </div>
      </div>
    </body>
    </html>
  `);
});

server.listen(port, '0.0.0.0', () => {
  console.log(`Server running at http://localhost:${port}/`);
});
