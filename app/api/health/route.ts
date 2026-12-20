export async function GET() { return Response.json({ status: "ok", service: "fullstack-starter", time: new Date().toISOString() }); }
