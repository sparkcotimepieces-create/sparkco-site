# Spark & Co. Timepieces — Search Console and Google Analytics

Website: https://sparkcotimepieces.com
Sitemap: https://sparkcotimepieces.com/sitemap.xml

## Search Console (owner action required)
1. Visit https://search.google.com/search-console and add sparkcotimepieces.com as a **Domain** property.
2. Google will provide a unique verification DNS TXT record. Add that exact record to your domain provider's DNS. Do not invent or reuse another site's token.
3. Verify ownership in Search Console, then submit the sitemap URL above.
4. Use URL Inspection to request indexing for each of the four individual product URLs. Requests are not guaranteed indexing.

If Google provides the alternative URL-prefix HTML verification tag, it can be inserted inside `<head>` in `index.html` instead. You must use the token generated for your own account.

## Google Analytics 4 (owner action required)
1. Create a GA4 property and a Web data stream for https://sparkcotimepieces.com at https://analytics.google.com/.
2. Copy its actual Measurement ID (starts `G-`).
3. Edit `site-analytics.js` in this GitHub repository and set `var measurementId = 'G-...';`.
4. The website pages already load the local script, which will load GA4 only if the ID is set.
5. Test in GA4 Realtime and review privacy disclosures and consent requirements before enabling.

## Metrics available after setup
- Page views and product-page traffic via GA4 enhanced measurement
- `watch_inquiry_open` for watch-specific inquiry link clicks
- `contact_click` for click-to-call or click-to-text links
- `form_submit_attempt` when a form submission is attempted (not a confirmed successful inquiry)

Important: This site does NOT yet have a working Google Analytics connection or Search Console ownership verification until these owner-specific setup steps are completed. A blank measurement ID sends no analytics data.
