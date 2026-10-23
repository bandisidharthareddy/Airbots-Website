const http = require('http');

http.get('http://localhost:3000/', (res) => {
  let body = '';
  res.on('data', c => body += c);
  res.on('end', () => {
    const cssMatches = body.match(/<link[^>]+rel=["']stylesheet["'][^>]*>/gi);
    console.log('CSS Link Tags found:', cssMatches);
  });
});
