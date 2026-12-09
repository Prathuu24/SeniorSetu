# SeniorSetu

A bridge between senior citizens and the people who help. One app, two logins:

- **Senior**: large text, spoken medicine reminders (Kannada, Hindi, English), 3-step help requests with voice input, request tracking and an Emergency button.
- **Caretaker**: schedules medicines, sees taken/missed doses, manages help requests, receives alerts.

Palette: `#4A4A4A` `#CBCBCB` `#FFFFE3` `#6D8196`.

## Run it

No install or build step.

1. Open `index.html` in Chrome or Edge (double-click works), or serve the folder:
   `python -m http.server 8000` then open http://localhost:8000
2. Needs internet for the React, Tailwind and font CDNs.

**Try both logins:** sign up as a caretaker, copy the family code from Account, log out, then sign up as a senior with that code. To test a missed-dose alert, add a medicine one minute ahead, set the alert time to 1 minute, and leave it unanswered.

## Structure

```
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

## Going free and online (Firebase Spark plan, no payment method)

1. Create a Firebase project on the **Spark** plan. Enable Email/Password and Anonymous sign-in, and create Firestore.
2. Replace `load`/`save` in `js/data/store.js` and the `set(...)` calls in `js/App.js` with Firestore reads, writes and live listeners.
3. Caretaker: email + password with a verification email. Senior: anonymous sign-in, linked by the family code. Never store passwords yourself.
4. Security rules: a senior reads/writes only their own documents; a caretaker only those of linked seniors.
5. `firebase deploy --only hosting,firestore:rules` for a free `*.web.app` address.

Avoid phone-number (SMS) sign-in, scheduled Cloud Functions and push messages, which need the paid Blaze plan.
