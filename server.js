cat > app/server.js <<'EOF'
const http = require('http');
const port = process.env.PORT || 3000;
const server = http.createServer((req, res) => {
  res.writeHead(200, {'Content-Type':'text/plain'});
  res.end('PBL-III CI/CD demo: version ' + (process.env.APP_VERSION || 'v1') + '\n');
});
server.listen(port, () => console.log(`Listening on ${port}`));
EOF
