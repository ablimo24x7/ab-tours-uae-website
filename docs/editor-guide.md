# AB Tours UAE — CMS Editor Guide

Welcome to the AB Tours UAE website CMS. This guide explains how to update text, photos, videos, pages, and enquiries without needing a developer.

---

## 1. Logging in

1. Open your browser and go to **`/admin`** on the website (for example, `https://your-domain.ae/admin`).
2. Enter your **Email** and **Password** and click **Login**.
3. If your account is locked after 5 wrong password attempts, wait 15 minutes or ask an Admin to reset your access.

![CMS Login Screen](./editor-guide-images/01-login.png)

---

## 2. Roles: Admin vs Editor

| What you can do | Editor | Admin |
|---|---|---|
| Edit pages, homepage sections, emirates, activities, day trips, packages, tickets, destinations, B2B services, guides, blog posts, FAQs, partners, testimonials | Yes | Yes |
| Upload photos, videos, and PDFs to the Media library | Yes | Yes |
| Edit Header, Footer, Contact Details, Branding, and Site Settings | Yes | Yes |
| View & update Enquiries and Clients (status, owner, notes) | Yes | Yes |
| Export Enquiries to CSV | No | Yes |
| Change Enquiry recipient emails & reply-time promise (`Form Settings`) | No | Yes |
| Create, edit, deactivate, or delete Users | No | Yes |
| Manage Redirects | No | Yes |

---

## 3. Admin Dashboard

After logging in, you see **Collections** (content types, enquiries, clients, media) and **Globals** (site-wide settings like Header, Footer, Contact Details, and Branding).

![CMS Dashboard](./editor-guide-images/02-dashboard.png)

---

## 4. Editing the Homepage Sections

1. Go to **Collections → Pages** and open **Homepage**.
2. Scroll to **Layout**. Each section on the homepage is a block (for example: *Hero Slider*, *Plan Bar*, *Things To Do*, *UAE Packages Stack*, *Bucket-List Adventures*, *Holiday Styles*, *Film Chapters*, *Statement*, *Emirates Rail*, *Spin Compass*, *Season Campaign*, *B2B Accordion*, *Partners Strip*, *Moments Wall*, *Guides Grid*, *Contact Rows*).
3. To **edit** a section: expand the block and update its text or items.
4. To **reorder** sections: drag a block by its handle (`⋮⋮`) up or down.
5. To **hide** a section without deleting it: open the block's **Settings** and tick **Hidden**.
6. To **add** a section: click **Add Block** at the bottom of the list and choose a block type.
7. Click **Save Draft** to preview, or **Publish changes** to make it live.

![Homepage Editor](./editor-guide-images/03-homepage.png)

---

## 5. Creating a New Page Under a Section

1. Go to **Collections → Pages** and click **Create New**.
2. Enter **Title** (for example, *Group Transfers*). The **Slug** fills in automatically (`group-transfers`).
3. To place the page under a section (such as `/b2b-corporate` or `/about`), choose that section in **Parent** in the right-hand sidebar. The system builds the full URL automatically.
4. Add blocks to **Layout** (*Page Hero* or *Plain Hero*, *Editorial Text & Image*, *Card Grid*, *Key Facts*, *Enquiry Band*, *FAQs*, etc.).
5. Click **Save Draft** to preview, or **Publish changes** when ready.

---

## 6. Editing Collections

All main content types live under **Collections → Content**:
- **Emirates:** Cover photo/video, homepage card photo, story, 4 short *Good to know* tiles (up to 40 characters) + optional *Details* paragraphs (`More about visiting {emirate}`), FAQs, and *Section Controls* (hide or rename any section).
- **Activities & Day Trips:** Title (up to 50 chars), Emirate, one-line description (up to 90 chars), card photo, duration (up to 40 chars), pickup, highlights & included lists (up to 80 chars per bullet), price, gallery, and FAQs.
- **UAE Packages:** Title, days, style, route (select one or more emirates in order), intro, day-by-day itinerary, included & shaped-around-you lists, price, and optional itinerary PDF.
- **Attraction Tickets:** Name, Emirate, photo, *What's included*, *Ticket types* (name + description), price, and FAQs.
- **Holiday Styles & Destinations:** Edit each **Holiday Style** to choose its ordered list of **Destinations** and optional filter bar toggle. Edit each **Destination** for its photo, short description, longer description, region, best season, visa note, inclusions, price, and gallery.
- **B2B Services, Guides, Blog Posts, FAQs, Partners, Testimonials:** Open any record, edit fields, and save/publish.
  - *Tip for Partners:* Replace `"Partner logo 1"`–`"Partner logo 6"` with real partner names, SVG/PNG logos, website URLs, and tick **Permission confirmed**.

---

## 7. Media Library & Image Sizes

Go to **Collections → Media** to upload photos, videos, and PDFs. Always fill in **Alt text** (a short description of the image for screen readers and search engines).

![Media Library](./editor-guide-images/04-media.png)

Recommended sizes (matching the content request forms):
- **Hero / Cover photos (16:9):** Landscape, at least **2400 × 1350 px**
- **Portrait cards (3:4) — Emirates & Adventures:** Portrait, at least **1200 × 1600 px**
- **Landscape cards & galleries (4:3) — Day trips, Activities, Tickets, Destinations, Guides, Blog:** Landscape, at least **1600 × 1200 px**
- **Partner logos:** SVG or transparent PNG, at least **600 px wide**
- **Videos:** MP4, **10–20 seconds**, **1920 × 1080**, under **15 MB** (uploads over 4.5 MB go directly to cloud storage)

---

## 8. Prices

Every priced item uses the same **Price** group:
- **From AED:** Enter the starting amount (e.g. `1450`) and a note (e.g. `per person` or `per vehicle (up to 3 guests)`). Displays as `From AED 1,450 per person`.
- **Price on request:** Displays as `Price on request`.

---

## 9. Drafts, Preview & Scheduled Publishing

- **Save Draft:** Saves your edits without changing the live website.
- **Preview:** Click **Preview** in the top bar of any page or item to open the live website in preview mode and check your draft before publishing.
- **Schedule Publish:** In the publish menu (`⋯` next to Publish), choose **Schedule** and pick a date and time. Scheduled items publish automatically within 5 minutes of the chosen time.

---

## 10. Header, Footer, Contact Details & Branding

Under **Globals → Settings**:
- **Header:** Edit top-bar tagline, top links, the 3 main dropdown menus (UAE Experiences, International Holidays, B2B & Corporate), and the CTA button.
- **Footer:** Edit footer description, 4 link columns, legal links (shown automatically only when the target legal page is published), and bottom copyright text.
- **Contact Details:** Update office address, phone, WhatsApp number, email, office hours (shown on Contact page), map link (*View on map* on Contact page), social media links (icons in footer), and licence numbers.
- **Branding:** Upload full-colour logo, white logo (used over dark hero banners), browser favicon, default social share image, and optional palette overrides.

---

## 11. Working with Enquiries & Clients

Under **Collections → Enquiries** and **Collections → Clients**:
- Every website enquiry creates or matches a **Client** by email and logs an **Enquiry** linked to that client.
- Open an enquiry to update its **Status** (*New*, *In progress*, *Quoted*, *Won*, *Lost*), assign an **Owner**, and add internal **Notes**.
- **Admins only:** Export enquiries to CSV from `/api/enquiries/export` (or the export link in Admin).

![Enquiries List](./editor-guide-images/05-enquiries.png)

---

## 12. Managing Users (Admins Only)

1. Go to **Collections → Users** (visible to Admins only).
2. Click **Create New** to add an Editor or Admin.
3. Passwords must be **at least 10 characters** and include **uppercase, lowercase, and a number or symbol**.
4. To revoke access without deleting history, untick **Active** and save. *(The last active Admin cannot be deactivated or deleted.)*
