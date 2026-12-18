# LitHub

**Borrow books from people nearby and hand them over in person.**

LitHub is a mobile app for lending and borrowing physical books between readers who live close to each other. You list the books you own, find books other people near you are willing to lend, agree on a return date in the app, and then meet up in person to swap. There is no shipping and no payments. The app only keeps track of who has what and when it is due back.

We built it as a student project with Expo and Firebase.

## Features

- **Accounts:** sign up and log in with email and password, and delete your account from the app.
- **Book listings:** add books by searching Open Library or by typing in the details yourself, then edit or remove them later.
- **Search:** look for books that other users are lending, with a rough distance to each lender. Locations are rounded to about 1 km.
- **Borrow requests:** send a request, propose and counter a due date, and confirm once both people agree.
- **Request states:** every request moves through `Requested → Under Negotiation → Confirmed → Completed / Overdue`. Firestore security rules enforce this order, so a client can't skip steps.
- **In-person meetup:** agree on a time and place and confirm the handover.
- **Chat:** message the other person on a request.
- **Reviews and trust score:** rate each other after an exchange. Cloud Functions recalculate a trust score from completed returns and ratings.
- **Profiles and following:** view other readers' profiles and stats, and follow people.
- **Leaderboard:** top readers and the most requested books of the month.
- **Safety:** block users and report profiles or chats.

## Tech stack

- [Expo](https://expo.dev) (SDK 54) with [Expo Router](https://docs.expo.dev/router/introduction/)
- React Native and TypeScript
- Firebase:
  - Authentication (email and password)
  - Cloud Firestore, with security rules in `firestore.rules`
  - Cloud Functions in `functions/` (Node 20)
- [Open Library API](https://openlibrary.org/developers/api) for book lookup

## Project structure

```
app/          screens (file-based routing)
components/   shared UI components
contexts/     auth context
hooks/        Firestore data hooks
lib/          Firebase setup and helpers
types/        TypeScript types
functions/    Firebase Cloud Functions
firestore.rules, firestore.indexes.json
```

## Setup

### Requirements

- Node.js 20 or newer, and npm
- Firebase CLI: `npm install -g firebase-tools`
- Java 11 or newer, only if you want to run the Firebase emulators
- Expo Go on your phone, or an Android emulator or iOS simulator

### 1. Install dependencies

```bash
npm install
cd functions && npm install && cd ..
```

### 2. Connect a Firebase project

1. Create a project in the [Firebase console](https://console.firebase.google.com).
2. Turn on **Authentication → Email/Password** and create a **Cloud Firestore** database.
3. Add a Web app and copy its config into `lib/firebase.ts`.
4. Point the CLI at your project:

   ```bash
   firebase login
   firebase use --add
   ```

### 3. Deploy the rules, indexes and functions

```bash
firebase deploy --only firestore:rules,firestore:indexes,functions
```

Cloud Functions require the Blaze (pay-as-you-go) plan. The app itself is free to use.

### 4. Run the app

```bash
npx expo start
```

Scan the QR code with Expo Go, or press `a` for Android or `i` for iOS.

### Local testing with the emulators

```bash
cd functions && npm run build && cd ..
firebase emulators:start
```

### Useful commands

| Command | What it does |
| --- | --- |
| `npx expo start` | Start the dev server |
| `npm run lint` | Run ESLint |
| `npx tsc --noEmit` | Type-check the app |
| `cd functions && npm run build` | Compile the Cloud Functions |

## Screenshots

_Coming soon._

| Home | Search | Book details |
| --- | --- | --- |
| ![Home](docs/screenshots/home.png) | ![Search](docs/screenshots/search.png) | ![Book details](docs/screenshots/book.png) |

| Borrow request | Chat | Profile |
| --- | --- | --- |
| ![Borrow request](docs/screenshots/request.png) | ![Chat](docs/screenshots/chat.png) | ![Profile](docs/screenshots/profile.png) |

## Notes

- Exchanges happen in person only. There is no shipping, no pickup lockers and no payments in the app.
- Other users never see your email address. It is stored only in Firebase Authentication.
