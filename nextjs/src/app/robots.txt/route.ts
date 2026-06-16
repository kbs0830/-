export function GET() {
  return new Response(
    `User-agent: *\nAllow: /\nDisallow: /admin/\n\nSitemap: ${process.env.SITE_URL ?? ""}/sitemap.xml\n`,
    { headers: { "Content-Type": "text/plain" } }
  );
}
