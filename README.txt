VELORA CREATIVE STUDIO — WEBSITE V8
====================================

V8 is based on the recovered V6 website package, with the requested pricing
structure and GitHub Pages deployment guidance.

PAGES
- index.html       Homepage
- ads.html         Promotional videos and UGC-style ads
- edit.html        Video editing and templates
- production.html  Videography and photography
- admin.html       Supabase-backed admin dashboard (requires setup)

V8 PRICING (INR)
- Promotional video: 1 for ₹500; 5 for ₹1,999; 10 for ₹3,499.
- UGC-style ad: 1 for ₹250; 5 for ₹1,000; 10 for ₹1,800.
- Short-form editing: from ₹499.
- Single editable template: from ₹299.
- Videography: from ₹449.
- Photography: from ₹300.

UGC bundle rates are ₹200/ad for 5 and ₹180/ad for 10. Confirm scope,
deliverables, revisions and availability before accepting an order.

GITHUB PAGES
1. Create a public repository named velora-creative-studio.
2. Upload the CONTENTS of this folder to the repository root. Do not upload
   only the ZIP or an enclosing folder.
3. Confirm index.html is visible at the repository root.
4. Open Settings > Pages.
5. Under Build and deployment, choose Deploy from a branch.
6. Select branch main and folder /(root), then Save.
7. Wait for the Pages deployment and open the URL shown in Settings > Pages.

The expected URL format is:
https://YOUR-GITHUB-USERNAME.github.io/velora-creative-studio/

BACKEND NOTES
The public pages can be hosted on GitHub Pages. Supabase-powered portfolio
uploads and the admin dashboard require a configured Supabase project.
Set the Supabase URL and publishable/anon key in assets/config.js and apply
supabase-setup.sql. Never put a service_role or secret key in public files.

WhatsApp is currently configured in assets/config.js. Verify that this is
the correct business contact before publishing the site publicly.

LIMITATIONS
- GitHub Pages hosts static files; it does not run server-side code.
- Orders are sent to WhatsApp; the website does not process card payments.
- Portfolio galleries remain empty until Supabase is configured and approved
  work is published.
- Do not publish private client work or content without permission.
