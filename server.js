import { readFile } from 'node:fs/promises';
import { createServer } from 'node:http';

const page = [new URL('./src/index.html', import.meta.url), 'text/html; charset=utf-8'];
const routes = new Map([
  ['/', page],
  ['/index.html', page],
  ['/app.js', [new URL('./src/app.js', import.meta.url), 'text/javascript; charset=utf-8']],
  ['/styles/main.css', [new URL('./src/styles/main.css', import.meta.url), 'text/css; charset=utf-8']],
  ['/vendor/gsap.min.js', [new URL(import.meta.resolve('gsap/dist/gsap.min.js')), 'text/javascript; charset=utf-8']],
]);

const server = createServer(async (request, response) => {
  if (request.method !== 'GET' && request.method !== 'HEAD') {
    response.writeHead(405, { Allow: 'GET, HEAD' }).end();
    return;
  }

  const asset = routes.get(request.url.split('?')[0]);
  if (!asset) {
    response.writeHead(404).end();
    return;
  }

  try {
    const [file, contentType] = asset;
    const content = await readFile(file);
    response.writeHead(200, {
      'Content-Type': contentType,
      'Content-Length': content.length,
      'Cache-Control': 'no-cache',
      'X-Content-Type-Options': 'nosniff',
    });
    response.end(request.method === 'HEAD' ? undefined : content);
  } catch (error) {
    console.error(error.message);
    response.writeHead(500).end();
  }
});

const port = Number(process.env.PORT ?? 3000);
server.listen(port, '127.0.0.1', () => {
  console.log(`BookReel is running at http://127.0.0.1:${server.address().port}`);
});
