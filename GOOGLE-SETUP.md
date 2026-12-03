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


## Verified lead tracking (December 2026)
The website now dispatches a `spark:lead-success` browser event only after a successful HTTP response from Formspree for:
- watch-specific product inquiries
- Sell Your Watch requests
- Find a Watch requests

The Google Analytics loader translates this into the GA4 recommended `generate_lead` event. It includes only the form category and page path, not submitted names, emails, prices, messages, or watch details. The older `form_submit_attempt` event remains available separately, but should not be considered an actual lead.

**To report leads as a GA4 key event:**
1. Open Google Analytics → Admin → Data display → Events.
2. When `generate_lead` appears (after a real successful submission), enable **Mark as key event**. Alternatively use the property’s New key event control to add the event name in advance.
3. Check Reports → Realtime during a normal test inquiry. Realtime may take a little while to display the event.
4. Check your Formspree dashboard and notification inbox to confirm the actual message was received. Google Analytics showing a lead does not replace confirming delivery.

Formspree notifications, domain restrictions and file uploads are controlled through the account's own settings and plan. These cannot be independently activated through this GitHub website repository.
