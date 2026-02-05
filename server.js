import http from 'http';

let totalRequests = 0;
let lastRequestTime = null;

let students = [
  { name: 'Asad', age: 15 },
  { name: 'Komol', age: 16 }
];


const server = http.createServer((req, res) => {
    totalRequests++;
    lastRequestTime = new Date().toISOString();
  
    
  if (req.method === 'GET' && req.url === '/students') {
      console.log('[GET /STUDENTS] HANDLER START');

      setTimeout(() => {
        console.log('[GET /STUDENTS] TIMEOUT CALLBACK');

        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ students }));
      }, 500);

      return;
  }

  if (req.method === 'GET' && req.url === '/stats') {
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({
        totalRequests,
        studentsCount: students.length,
        lastRequestTime
      }));
      return;
  }

  if (req.method === 'POST' && req.url === '/students') {
    let body = '';

    req.on('data', chunk => {
      body += chunk;
    });


    req.on('end', () => {
      try {
        const parsed = JSON.parse(body);
        students.push(parsed);

        setImmediate(() => {
          console.log('[POST /STUDENTS] AFTER PARSING BODY (SETIMMEDIATE)');
        });

        res.writeHead(201, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify(students));
      } catch (err) {
        res.statusCode = 400;
        res.setHeader('Content-Type', 'application/json');
        res.end(JSON.stringify({ error: 'INVALID JSON' }));
      }
    });

    return;
  }



  if (req.method === 'POST') {
      res.statusCode = 405;
      res.setHeader('Content-Type', 'application/json');
      res.end(JSON.stringify({ error: 'METHOD NOT ALLOWED' }));
      return;
    }

    res.statusCode = 404;
    res.setHeader('Content-Type', 'application/json');
    res.end(JSON.stringify({ error: 'NOT FOUND' }));
});


server.listen(3000, () => {
    console.log('Server running on http://localhost:3000');
});
