# Sweets shop — starter website

## Included
- Responsive single-page website with Home, About, Products, Ordering and Contact sections.
- Product category filters and sample product cards.
- Cart saved in the visitor's browser using localStorage.
- Checkout form that prepares an order message in WhatsApp.
- Local SEO metadata and starter Store structured data.
- Google Maps embed currently centred on Coimbatore.

## Preview locally
1. Extract this ZIP.
2. Open `index.html` in a modern browser. For best results, use VS Code with the Live Server extension.
3. Internet access is required for the remote product photography, Google Fonts and map embed.

## Must replace before publishing
1. `index.html`: replace **Sweet House** and **Coimbatore** branding with your actual shop name.
2. `script.js`: replace the blank `SHOP_WHATSAPP = ""` with your WhatsApp number including India country code, digits only. Example format: `919876543210`.
3. `index.html`: replace the sample address, phone number and opening hours.
4. Replace the Google Maps iframe URL with your exact shop location.
5. Replace sample product names, prices, weights, descriptions and images with your real catalogue.
6. Replace sample testimonials with genuine customer reviews, or remove them.
7. Update the JSON-LD Store details (name, full postal address, phone, opening hours and URL) with accurate business information.

## Important functionality notes
- This is a front-end starter, not a full commerce backend.
- The cart is stored only in the customer's browser. There is no shared inventory or admin dashboard.
- Checkout sends the order details to WhatsApp. The customer must press Send in WhatsApp; the shop must confirm availability and delivery charges.
- No payment gateway is connected and no payment is collected by this site.
- Do not describe online payment, live stock, automated order tracking or server-side order storage as available until those services are implemented.

## Suggested production upgrade
For a multi-user store, use Next.js or a similar framework, a database such as PostgreSQL/Supabase, a secure admin dashboard, server-side order validation, and a reputable Indian payment gateway such as Razorpay after merchant onboarding and testing.
