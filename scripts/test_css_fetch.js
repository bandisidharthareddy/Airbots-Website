const http = require('http');

http.get('http://localhost:3000/', (res) => {
  let body = '';
  res.on('data', c => body += c);
  res.on('end', () => {
    const m = body.match(/href="(\/_next\/static\/css\/[^"]+)"/);
    if (m) {
      const cssUrl = m[1];
      console.log('Found CSS href:', cssUrl);
      http.get('http://localhost:3000' + cssUrl, (cssRes) => {
        console.log('CSS HTTP Status:', cssRes.statusCode);
        let len = 0;
        cssRes.on('data', c => len += c.length);
        cssRes.on('end', () => console.log('Total CSS bytes downloaded:', len));
      });
    } else {
      console.log('No CSS link found in HTML');
    }
  });
});
