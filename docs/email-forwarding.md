# Email forwarding for craftbyzen.com

`jeremy@craftbyzen.com` is a forward that currently runs through **Hover's** email service. This is an open item from the [Cloudflare migration](cloudflare-migration.md): the site moved to Cloudflare, but email was left on Hover on purpose.

## Current state (2026-12-13)

- DNS for the domain is on Cloudflare (nameservers `morgan` and `ophelia`). The registration stays at Hover.
- The only MX record is `10 mx.hover.com.cust.hostedemail.com`, kept from Hover. Cloudflare's nameservers and public resolvers (`1.1.1.1`, `8.8.8.8`) all return it, and the host resolves (`216.40.42.4`).
- There are no SPF, DKIM or DMARC records. Cloudflare Email Routing is **not** enabled on this zone, so there are no Cloudflare MX records.

## Known issue

A test email sent to `jeremy@craftbyzen.com` shortly after the migration did not arrive at the destination inbox. DNS looked correct, so the cause is not confirmed. It is not known whether the forward worked reliably before the migration.

## Things to check

1. Hover → `craftbyzen.com` → EMAIL and FORWARDS tabs: is `jeremy@` still listed with the right destination, and is there any warning about the domain not using Hover's nameservers?
2. Whether the sender got a bounce message, and its exact text.
3. Spam or quarantine folders at the destination. Forwarded mail often fails sender checks (SPF) and is silently junked.
4. Send a test from a different account, since some mail systems cache old DNS.

## Plan B: Cloudflare Email Routing

If Hover's forward is broken, or to stop depending on Hover:

1. In the Cloudflare dashboard for the zone, open Email → Email Routing and get started.
2. Create the address `jeremy@craftbyzen.com` and set the destination to the real inbox. Verify the destination from the email Cloudflare sends.
3. Accept Cloudflare's MX and SPF records. Delete Hover's MX record (`mx.hover.com.cust.hostedemail.com`) when prompted, since two mail providers' MX records should not coexist.
4. Send a test from a different account and confirm it arrives.

Rolling back is the same in reverse: re-add Hover's MX record and remove Cloudflare's.
