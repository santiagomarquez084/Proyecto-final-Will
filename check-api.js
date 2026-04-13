const http = require('http');
const options = {
  hostname: '127.0.0.1',
  port: 3000,
  path: '/api/productos',
  method: 'GET'
};
const req = http.request(options, res => {
  console.log('statusCode:', res.statusCode);
  let data = '';
  res.on('data', chunk => { data += chunk; });
  res.on('end', () => { console.log('body:', data); });
});
req.on('error', err => { console.error('request error:', err.message); });
req.end();
