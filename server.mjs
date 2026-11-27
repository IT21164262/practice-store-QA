import { createServer } from 'node:http';
import { readFileSync } from 'node:fs';

const html = readFileSync(new URL('./shop.html', import.meta.url));
const items = [
  { id: 'notebook', name: 'Notebook', price: 500 },
  { id: 'pen', name: 'Pen', price: 100 }
];

const server = createServer((request, response) => {
  const path = new URL(request.url, 'http://localhost').pathname;
  if (request.method === 'GET' && path === '/') {
    response.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
    response.end(html);
    return;
  }

  response.setHeader('Content-Type', 'application/json; charset=utf-8');
  if (request.method !== 'GET') {
    response.writeHead(405, { Allow: 'GET' });
    response.end(JSON.stringify({ error: 'Method not allowed' }));
  } else if (path === '/api/products') {
    response.end(JSON.stringify(items));
  } else {
    const item = items.find(({ id }) => path === '/api/products/' + id);
    response.writeHead(item ? 200 : 404);
    response.end(JSON.stringify(item ?? { error: 'Product not found' }));
  }
});

server.listen(Number(process.env.PORT ?? 4173), '127.0.0.1', () => {
  console.log('Practice Store is running on http://127.0.0.1:' + server.address().port);
});
