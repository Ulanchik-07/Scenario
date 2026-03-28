const https = require('https');
const options = {
  hostname: 'llm.alem.ai',
  path: '/v1/models',
  method: 'GET',
  headers: {
    'Authorization': 'Bearer sk-NsKH2tM6p0PzrTxdnpDsTQ'
  }
};
const req = https.request(options, (res) => {
  let body = '';
  console.log('status', res.statusCode);
  res.on('data', (chunk) => body += chunk);
  res.on('end', () => console.log('body', body));
});
req.on('error', (e) => console.error('error', e));
req.end();
