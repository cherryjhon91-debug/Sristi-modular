# Srishti Modular Systems website

Next.js, TypeScript, Tailwind CSS, GSAP.

## Run it

    npm install
    npm run dev      # development, http://localhost:3000
    npm run build    # production build
    npm start

## Before going live

1. Copy `.env.example` to `.env.local` and fill in the SMTP details so enquiries arrive by email.
   Without SMTP, enquiries are saved only to `data/enquiries.jsonl` on the server.
   On Vercel and similar hosts there is no lasting disk, so SMTP is required there. Without it the form shows an error rather than losing the enquiry.
2. Confirm the WhatsApp number in `lib/site.ts`.
3. Replace the reference photographs with real installations where you have them (below).

The enquiry rate limit is held in memory, per server process.

## Where things are

| To change | Edit |
| --- | --- |
| Phone, email, address, WhatsApp | `lib/site.ts` |
| Product text, ranges, specifications, photos | `lib/products.ts` |
| Project gallery | `lib/projects.ts` |
| Colours and type | `app/globals.css` |
| Redirects from the old .php pages | `next.config.ts` |

To replace a photo, save the new one in `public/images` under the same name (JPEG, about 2400 px wide), update its description in `lib/products.ts`, then run `npm run build`. The build creates every web size in `public/img`. Do not edit that folder by hand.

## Photographs

Reference interiors from Unsplash, used under the Unsplash License (free for commercial use). They do not show Srishti installations.

| File | Source |
| --- | --- |
| hero.jpg | https://images.unsplash.com/photo-1758448500688-3ababa93fd67 |
| workstations-1.jpg | https://images.unsplash.com/photo-1706074793638-da28b90ea8ae |
| workstations-2.jpg | https://images.unsplash.com/photo-1631193816258-28b44b21e78b |
| workstations-3.jpg | https://images.unsplash.com/photo-1765366417030-16d9765d920a |
| workstations-4.jpg | https://images.unsplash.com/photo-1531973576160-7125cd663d86 |
| executive-1.jpg | https://images.unsplash.com/photo-1705909770198-7e83c24e1616 |
| executive-2.jpg | https://images.unsplash.com/photo-1767786330387-5cef0327b6c1 |
| executive-3.jpg | https://images.unsplash.com/photo-1715593949273-09009558300a |
| executive-4.jpg | https://images.unsplash.com/photo-1656646424842-3a002778be0c |
| partitions-1.jpg | https://images.unsplash.com/photo-1631249008619-8be5db7b4995 |
| partitions-2.jpg | https://images.unsplash.com/photo-1497366754035-f200968a6e72 |
| partitions-3.jpg | https://images.unsplash.com/photo-1770048532712-4fde5ef7eb90 |
| partitions-4.jpg | https://images.unsplash.com/photo-1637665637343-d497d345ed2f |
| conference-1.jpg | https://images.unsplash.com/photo-1571624436279-b272aff752b5 |
| conference-2.jpg | https://images.unsplash.com/photo-1764810815228-b7f9432eec5c |
| conference-3.jpg | https://images.unsplash.com/photo-1777264935754-aa53096c2d68 |
| conference-4.jpg | https://images.unsplash.com/photo-1431540015161-0bf868a2d407 |
| reception-1.jpg | https://images.unsplash.com/photo-1784012980517-005c26585344 |
| reception-2.jpg | https://images.unsplash.com/photo-1758448721205-8465cebc26af |
| reception-3.jpg | https://images.unsplash.com/photo-1758448093806-88b2089068ab |
| reception-4.jpg | https://images.unsplash.com/photo-1758448511255-ac2a24a135d7 |
| storage-1.jpg | https://images.unsplash.com/photo-1594580701468-e5678582b8ce |
| storage-2.jpg | https://images.unsplash.com/photo-1538431347070-1068ff5e62e6 |
| storage-3.jpg | https://images.unsplash.com/photo-1765502318157-61d9bb6579e0 |
| storage-4.jpg | https://images.unsplash.com/photo-1553990184-f6a086bb44c6 |
| interiors-1.jpg | https://images.unsplash.com/photo-1774953037913-af0cf688491a |
| interiors-2.jpg | https://images.unsplash.com/photo-1706074797611-a02f9ed06439 |
| interiors-3.jpg | https://images.unsplash.com/photo-1772567733000-5d5acb9ef4f9 |
| interiors-4.jpg | https://images.unsplash.com/photo-1524758631624-e2822e304c36 |
| custom-1.jpg | https://images.unsplash.com/photo-1781032384670-d0eb7a79f1af |
| custom-2.jpg | https://images.unsplash.com/photo-1700809888987-cf2b29ecbd2c |
| custom-3.jpg | https://images.unsplash.com/photo-1770625467936-37cb2d4156bf |
| custom-4.jpg | https://images.unsplash.com/photo-1784651859318-d9300849bf34 |
| plan.jpg | https://images.unsplash.com/photo-1770200574989-a4cca2c70c00 |
