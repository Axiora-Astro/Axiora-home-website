// Vercel function: the visitor's country, from the header Vercel adds to each request.
export function GET(request: Request) {
  return Response.json(
    { country: request.headers.get('x-vercel-ip-country') },
    { headers: { 'Cache-Control': 'private, no-store' } },
  );
}
