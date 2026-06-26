import http from 'http';

function checkEndpoint(url: string) {
  return new Promise((resolve) => {
    http.get(url, (res) => {
      let data = '';
      res.on('data', (chunk) => { data += chunk; });
      res.on('end', () => {
        console.log(`\n=== CHECKING ${url} ===`);
        console.log(`Status: ${res.statusCode}`);
        console.log(`Headers:`, JSON.stringify(res.headers, null, 2));
        console.log(`Preview of body (first 250 chars):`, data.slice(0, 250));
        resolve({ status: res.statusCode, body: data });
      });
    }).on('error', (err) => {
      console.error(`\n=== ERROR CHECKING ${url} ===`);
      console.error(err.message);
      resolve({ error: err.message });
    });
  });
}

async function run() {
  await checkEndpoint('http://localhost:3000/api/db');
  await checkEndpoint('http://localhost:3000/');
}

run();
