# SeniorSetu

<<<<<<< HEAD
=======
<<<<<<< HEAD
>>>>>>> 11f5c42c1017f935222a1a35277f28287598f1a2
A bridge between senior citizens, their families and trusted local volunteers. One app, three logins.

| Login | What it does |
|---|---|
| **Senior** | Large text, spoken medicine reminders (Kannada, Hindi, English), one-tap Taken / Skip / Need help, **Book a volunteer** (groceries, medicine pickup, bills, doctor visit, tech help), payment choice, booking tracker, Emergency button |
| **Caretaker** | Schedules medicines, sees taken and missed doses, **approves which volunteers** the senior can book, books help for the senior, gets alerts |
| **Volunteer** | Lists services with their own prices, accepts or declines bookings, marks jobs complete, confirms payment, sees earnings |
<<<<<<< HEAD
=======
=======
A bridge between senior citizens and the people who help. One app, two logins:

- **Senior**: large text, spoken medicine reminders (Kannada, Hindi, English), 3-step help requests with voice input, request tracking and an Emergency button.
- **Caretaker**: schedules medicines, sees taken/missed doses, manages help requests, receives alerts.
>>>>>>> 3f7c35ce380d8430865ca5aba983ffdb2070f0d4
>>>>>>> 11f5c42c1017f935222a1a35277f28287598f1a2

Palette: `#4A4A4A` `#CBCBCB` `#FFFFE3` `#6D8196`.

## Run it

No install or build step.

<<<<<<< HEAD
=======
<<<<<<< HEAD
>>>>>>> 11f5c42c1017f935222a1a35277f28287598f1a2
1. Open `index.html` in Chrome or Edge, or serve the folder: `python -m http.server 8000`, then open http://localhost:8000
2. Internet is needed for the React, Tailwind and font CDNs.

## Try the whole flow (about 3 minutes)

1. **Volunteer:** choose "I am a volunteer", create an account (needs a UPI ID like `name@bank`), open **Services** and offer Groceries with a price. Log out.
2. **Caretaker:** create an account, copy the family code from **Account**. Open **Volunteers** and approve the volunteer. Log out.
3. **Senior:** create an account with the family code. Open **Book a volunteer**, pick Groceries, pick the volunteer, pick a time, choose Cash or UPI, confirm.
4. **Volunteer:** log in, **Requests** > Accept > Mark complete, then confirm the payment.
5. To test a missed-dose alert: as caretaker add a medicine one minute ahead, set the alert time to 1 minute in Account, leave it unanswered in the senior view.

Everything lives in one browser, so log out and in between roles, or use separate browser profiles.

## Payments (free, no gateway)

- **Cash:** the senior pays the volunteer after the work. The volunteer taps "Cash received".
- **UPI:** the senior taps "Pay with UPI", which opens GPay, PhonePe or Paytm on a phone with the volunteer's UPI ID and the amount filled in. The senior then taps "I have paid", and the volunteer confirms receipt.
- Money goes straight from family to volunteer. The app never holds or moves money, and cannot verify a UPI payment by itself. The volunteer's confirmation closes the loop.
- Card payments need a payment gateway (Razorpay and similar), which charges fees, so they are left out to keep the project free.

## Safety design

- A volunteer can only be booked by a senior after their **caretaker approves** that volunteer.
- A senior's home address is shown to a volunteer **only after they accept** a booking.
- Volunteers are not identity-verified yet. The caretaker's approval is the safeguard. Real ID verification is future work.
<<<<<<< HEAD
=======
=======
1. Open `index.html` in Chrome or Edge (double-click works), or serve the folder:
   `python -m http.server 8000` then open http://localhost:8000
2. Needs internet for the React, Tailwind and font CDNs.

**Try both logins:** sign up as a caretaker, copy the family code from Account, log out, then sign up as a senior with that code. To test a missed-dose alert, add a medicine one minute ahead, set the alert time to 1 minute, and leave it unanswered.
>>>>>>> 3f7c35ce380d8430865ca5aba983ffdb2070f0d4
>>>>>>> 11f5c42c1017f935222a1a35277f28287598f1a2

## Structure

```
<<<<<<< HEAD
=======
<<<<<<< HEAD
>>>>>>> 11f5c42c1017f935222a1a35277f28287598f1a2
index.html                  page shell, meta tags, loads everything in order
og-image.png  favicon.svg   link preview image and icon
css/styles.css              palette, five font sizes, shared styles
js/lib/core.js              React hooks + htm (JSX-like templates, no build step)
js/data/i18n.js             languages and all senior-facing text
js/data/store.js            saving, dose status, alerts, trusted volunteers  <- swap for Firebase
js/utils/helpers.js         dates, money, UPI link, family codes
js/utils/voice.js           spoken reminders (Web Speech API)
js/components/ui.js         icons, logo, chips, alert list
js/components/Auth.js       role choice, login, sign-up
js/components/Senior.js     senior screens and the booking flow
js/components/Caretaker.js  caretaker dashboard
js/components/Volunteer.js  volunteer dashboard
js/App.js                   session, clock, missed-dose escalation, routing
```

Scripts are plain `<script>` tags, so their order in `index.html` matters.

## Design rules applied

Left-aligned layout with few divider lines; page meta tags and a preview image; opacity-only animation that respects reduced motion; one neutral gray temperature; button labels never wrap; five font sizes (`t-s`, `t-m`, `t-l`, `t-xl`, `t-xxl`); slashed zeros in codes and UPI IDs; selected items highlight past the text edge; quotes hang outside the text; the focus ring is never removed; nothing scrolls sideways; `100svh` for full-height pages; no thin weights; urgency written in words ("Due now", "5 min late", "Payment due"), not colour alone. There are no gradients, shadows or image swaps, so those rules do not come into play.

## Limits of this version

- Data is stored in one browser (`localStorage`), so the logins do not sync across devices.
- PINs and passwords are stored as plain text. Demo only.
- Reminders and missed-dose checks run only while the app is open.
- Volunteers are approved by the caretaker, not ID-verified.
<<<<<<< HEAD
=======
=======
index.html              page shell, loads everything in order
css/styles.css          palette and shared component styles
js/lib/core.js          React hooks + htm (JSX-like templates, no build step)
js/data/i18n.js         languages, all senior-facing text
js/data/store.js        saving/loading, dose status, alerts  <- swap for Firebase
js/utils/helpers.js     date, time and text helpers
js/utils/voice.js       spoken reminders (Web Speech API)
js/components/ui.js     icons, logo
js/components/Auth.js   role choice, login, sign-up
js/components/Senior.js senior screens
js/components/Caretaker.js caretaker dashboard
js/App.js               session, clock, missed-dose escalation, routing
```

Scripts are plain `<script>` tags, so file order in `index.html` matters.

## Limits of this version

- Data is stored in one browser (`localStorage`). The two logins do not sync across devices.
- PINs and passwords are stored as plain text. Demo only.
- Reminders and missed-dose checks run only while the app is open.
>>>>>>> 3f7c35ce380d8430865ca5aba983ffdb2070f0d4
>>>>>>> 11f5c42c1017f935222a1a35277f28287598f1a2

## Going free and online (Firebase Spark plan, no payment method)

1. Create a Firebase project on the **Spark** plan. Enable Email/Password and Anonymous sign-in, and create Firestore.
2. Replace `load`/`save` in `js/data/store.js` and the `set(...)` calls in `js/App.js` with Firestore reads, writes and live listeners.
<<<<<<< HEAD
3. Caretaker and volunteer: email + password with a verification email. Senior: anonymous sign-in linked by the family code. Never store passwords yourself.
4. Security rules: a senior reads and writes only their own documents; a caretaker only those of linked seniors; a volunteer only bookings addressed to them.
=======
<<<<<<< HEAD
3. Caretaker and volunteer: email + password with a verification email. Senior: anonymous sign-in linked by the family code. Never store passwords yourself.
4. Security rules: a senior reads and writes only their own documents; a caretaker only those of linked seniors; a volunteer only bookings addressed to them.
=======
3. Caretaker: email + password with a verification email. Senior: anonymous sign-in, linked by the family code. Never store passwords yourself.
4. Security rules: a senior reads/writes only their own documents; a caretaker only those of linked seniors.
>>>>>>> 3f7c35ce380d8430865ca5aba983ffdb2070f0d4
>>>>>>> 11f5c42c1017f935222a1a35277f28287598f1a2
5. `firebase deploy --only hosting,firestore:rules` for a free `*.web.app` address.

Avoid phone-number (SMS) sign-in, scheduled Cloud Functions and push messages, which need the paid Blaze plan.
