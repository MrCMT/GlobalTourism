# Static hosting preparation — Truehost / Apache

**Status:** Prepared only. This does not change DNS, upload files, issue a certificate or deploy the application.

The application is a Vite single-page app. If the approved production target is a Truehost cPanel/Apache account, the build can be hosted as static files.

## Before upload

1. Confirm that the Truehost account includes cPanel file hosting and that the domain's document root is known.
2. Confirm the final hosting target and SSL/AutoSSL availability.
3. Build the application using the current branch and the public build-time values:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_PUBLISHABLE_KEY`
4. Never include the Supabase service-role key or other server secrets in Vite `VITE_*` variables.
5. Keep the attendance submission gate disabled until the revised Edge Function is deployed and tested.

## Upload

1. Run `npm ci` and `npm run build`.
2. Upload the **contents** of `dist/` to the confirmed document root (often `public_html/`), not the `dist` folder itself.
3. Ensure `public/.htaccess` was copied into the root as `.htaccess`.
4. Confirm `index.html`, hashed assets and `.htaccess` are in the same document root.
5. Test direct navigation and refresh on `/countries`, `/editions/kenya-2027`, `/editions/kenya-2027/media`, `/media` and `/contact`.

## DNS and email protection

The current public lookup reports the bare domain on a Truehost/OLITT landing page. Do not change DNS until the production target is confirmed. When changing the website destination:

- Change only the web A/AAAA/CNAME records required by the approved host.
- Preserve the existing MX and SPF records while Truehost email is in use.
- Do not replace nameservers or delete mail-related TXT records without the email provider's exact instructions.
- Enable and verify HTTPS before redirecting HTTP to HTTPS.
- Verify both the apex domain and `www`, then test email receipt and sending separately.

## Release gate

The domain must not be pointed at an unbuilt or untested artifact. Deployment requires a green current-head CI run, visual acceptance, approved content and media rights, tested public forms, and explicit owner approval.
