const https = require('https');
const data = JSON.stringify({
  model: 'gpt-oss',
  prompt: 'Қазақ тілінде қысқа сценарий жазыңыз.',
  max_tokens: 100,
  temperature: 0.7
});
const options = {
  hostname: 'llm.alem.ai',
  path: '/chat/completions',
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Authorization': 'Bearer sk-NsKH2tM6p0PzrTxdnpDsTQ',
    'Content-Length': Buffer.byteLength(data)
  }
};
const req = https.request(options, (res) => {
  let body = '';
  console.log('status', res.statusCode);
  res.on('data', (chunk) => body += chunk);
  res.on('end', () => console.log('body', body));
});
req.on('error', (e) => console.error('error', e));
req.write(data);
req.end();
