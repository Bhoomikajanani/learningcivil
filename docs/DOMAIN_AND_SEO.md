# Custom Domain, DNS, and Google Indexing

## 1. Connect Custom Domain to Vercel (Frontend)

1. In Vercel project -> `Settings` -> `Domains`.
2. Add domain, for example `learn.yourdomain.com`.
3. Configure DNS with your registrar:
   - For subdomain: create `CNAME` to `cname.vercel-dns.com`
   - For apex/root domain: use Vercel-recommended `A` records
4. Wait for DNS propagation (usually minutes, sometimes 24h).
5. Set `NEXT_PUBLIC_SITE_URL` to your custom domain URL.

## 2. Connect Backend Domain (Render/Railway)

1. In Render or Railway service settings, add custom backend domain:
   - `api.yourdomain.com`
2. Add DNS record as instructed by platform (typically `CNAME`).
3. Update frontend env var:
   - `NEXT_PUBLIC_API_URL=https://api.yourdomain.com/api`
4. Update backend env var:
   - `FRONTEND_URL=https://learn.yourdomain.com`

## 3. DNS Best Practices

- Use HTTPS only.
- Keep TTL moderate (300-3600) while migrating.
- Avoid mixed domains during auth testing.
- Add redirects:
  - `http -> https`
  - non-www <-> www (choose one canonical)

## 4. Make Site Discoverable on Google

1. In Google Search Console, add property for your domain.
2. Verify ownership using DNS TXT record.
3. Submit sitemap URL:
   - `https://learn.yourdomain.com/sitemap.xml`
4. Request indexing for key pages:
   - `/`
   - `/courses`
   - `/blog`
   - important course/blog detail pages

## 5. On-Page SEO Checklist (Already Implemented)

- Unique page metadata and descriptions
- Open Graph tags
- Canonical URLs
- Dynamic sitemap
- Robots file
- Structured data (Organization/Course/BlogPosting)
- Clean slug URLs for course/blog detail pages

## 6. Ongoing SEO Optimization

1. Publish high-quality blog content consistently.
2. Add internal links between courses and blog posts.
3. Optimize image alt text and compress media.
4. Monitor Core Web Vitals in Search Console.
5. Add backlinks from trusted partner domains.
