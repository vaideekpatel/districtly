# Districtly 🎟️

A sleek, modern, fully functional **movie ticket booking** application built with **React Native (Expo)** and **Supabase**. Districtly showcases a complete end-to-end mobile experience—from browsing movies to selecting seats and booking tickets—with a robust architecture and a seamless, dark-mode-first UI.

<p align="center">
  <em>Proof-of-concept for full-stack mobile development with production-quality patterns.</em>
</p>

---

## ✨ App Demo

> _(Optional)_ Add a GIF showcasing the main user flow: browsing, logging in, selecting a showtime, picking seats, booking, and viewing the ticket.

- `docs/demo/main-flow.gif` ← place your GIF here and embed:
  ```md
  ![Districtly demo](docs/demo/main-flow.gif)
  ```

---

## ✨ Core Features

- **Dynamic Movie Listings**  
  Home screen fetches **Now Showing** and **Coming Soon** from a live database.

- **Live Search (Debounced)**  
  Fast, efficient search for movies as you type.

- **Full User Authentication**  
  Users can **sign up** and **log in** via **Supabase Auth**.

- **Persistent Sessions**  
  Sessions stored securely via **Expo SecureStore**.

- **Protected Routes**  
  Routes like **My Tickets** and **Profile** guard unauthenticated access.

- **Interactive Seat Selection**  
  Intuitive seat map with screen, aisles, and live availability.

- **Real-time Seat Availability**  
  Already-booked seats are fetched and disabled per showtime.

- **Booking Confirmation**  
  A clear success modal with guidance to view tickets.

- **Personalized “My Tickets”**  
  Logged-in users can view all their bookings with movie and showtime details.

---

## 🛠️ Tech Stack

**Frontend**

- Framework: **React Native** with **Expo**
- Language: **TypeScript**
- Navigation: **Expo Router** (file-based)
- State: **React Context API**
- UI: **Dark Mode First** with custom styles

**Backend (BaaS)**

- Provider: **Supabase**
- Database: **PostgreSQL**
- Auth: **Supabase Auth**
- APIs: **Auto-generated** via Supabase

---

## 📁 Project Structure

```bash
DISTRICTLY/
├─ .expo/
├─ .vscode/
├─ app/
│  ├─ (tabs)/
│  │  ├─ _layout.tsx
│  │  ├─ explore.tsx
│  │  ├─ index.tsx
│  │  ├─ profile.tsx
│  │  └─ tickets.tsx
│  ├─ details/
│  │  └─ [id].tsx
│  ├─ select-seats/
│  │  └─ [id].tsx
│  ├─ _layout.tsx
│  ├─ login.tsx
│  ├─ modal.tsx
│  └─ signup.tsx
├─ assets/
│  └─ images/
│     ├─ android-icon-background.png
│     ├─ android-icon-foreground.png
│     ├─ android-icon-monochrome.png
│     ├─ favicon.png
│     ├─ icon.png
│     ├─ partial-react-logo.png
│     ├─ react-logo.png
│     ├─ react-logo@2x.png
│     ├─ react-logo@3x.png
│     └─ splash-icon.png
├─ components/
│  └─ ui/
│     ├─ BookingCard.tsx
│     ├─ external-link.tsx
│     ├─ haptic-tab.tsx
│     ├─ hello-wave.tsx
│     ├─ MovieCard.tsx
│     ├─ MovieList.tsx
│     ├─ parallax-scroll-view.tsx
│     ├─ showtimeList.tsx
│     ├─ themed-text.tsx
│     └─ themed-view.tsx
├─ constants/
│  ├─ MockData.ts
│  ├─ theme.ts
│  └─ Types.ts
├─ hooks/
│  ├─ use-color-scheme.ts
│  ├─ use-color-scheme.web.ts
│  └─ use-theme-color.ts
├─ lib/
│  ├─ AuthContext.tsx
│  └─ supabase.ts
├─ navigation/               # (reserved for navigation helpers)
├─ node_modules/
├─ screens/                  # (reserved for legacy/single-screen comps)
├─ scripts/
├─ .gitignore
├─ app.json
├─ eslint.config.js
├─ expo-env.d.ts
├─ package.json
├─ package-lock.json
├─ README.md
└─ tsconfig.json
```

> _Note:_ Paths are suggestions; align them with your actual repo as needed.

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** (LTS recommended)
- **Expo Go** on iOS/Android
- A **Supabase** project

### 1) Clone & Install

```bash
git clone https://github.com/your-username/districtly.git
cd districtly
npm install
```

### 2) Supabase Setup

1. Create a **new Supabase project**.
2. Open **SQL Editor** and run the contents of:  
   `scripts/database_setup.sql`
3. In Supabase **Settings → API**, copy:
   - **Project URL**
   - **anon key**
4. Update credentials in `lib/supabase.ts`:

   ```ts
   // lib/supabase.ts
   import { createClient } from "@supabase/supabase-js";

   const SUPABASE_URL = "https://YOUR-PROJECT-URL.supabase.co";
   const SUPABASE_ANON_KEY = "YOUR-ANON-KEY";

   export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
   ```

### 3) Run the App

```bash
npx expo start --clear
```

Scan the QR with **Expo Go** on your device.

---

## 🗃️ Database Overview

> See `scripts/database_setup.sql` for exact DDL and RLS. A typical structure:

- **movies**  
  `id, title, description, poster_url, release_date, rating, genres[]`
- **showtimes**  
  `id, movie_id, starts_at, auditorium`
- **seats**  
  `id, auditorium, row, number`
- **bookings**  
  `id, user_id, showtime_id, created_at`
- **booked_seats**  
  `id, booking_id, seat_id`

**Policies (RLS)**

- Users can select/read available seats.
- Users can only read **their own** bookings and tickets.
- Inserts to `bookings` validate seat availability with database constraints/transactions.

---

## 🔐 Auth & Session

- **Supabase Auth** handles sign up / sign in.
- Sessions are **persisted securely** via **Expo SecureStore**.
- **Protected routes** redirect unauthenticated users to login.

---

## 🧠 Key UX Flows

**Seat Selection**

- Seat grid renders from `seats` by auditorium.
- For a given `showtimeId`:
  - Fetch `booked_seats` → disable those seats.
  - Locally track selected seats → allow toggling.
  - Confirm → transaction creates booking + seat locks.
- Success modal → deep-link to **My Tickets**.

**Search**

- Debounced input (e.g., `300–400ms`).
- Server-side filtering on movie `title`/`genres`.

---

## ⚙️ Scripts

Common NPM scripts (add or adjust in `package.json`):

```json
{
  "scripts": {
    "start": "expo start",
    "android": "expo run:android",
    "ios": "expo run:ios",
    "lint": "eslint .",
    "typecheck": "tsc --noEmit",
    "format": "prettier --write ."
  }
}
```

---

## 🧭 Roadmap

### Tier 1: High-Impact User Features

- **Payment Gateway Integration** (Stripe/Razorpay)
- **Real Image Assets** via **Supabase Storage**
- **Push Notifications** (Expo Notifications) for confirmations/reminders

### Tier 2: UX Enhancements

- **Advanced User Profiles** (history, preferences, profile management)
- **Animations & Transitions** with `react-native-reanimated`
- **Filtering & Sorting** by genre, rating, release date

### Tier 3: Technical & Architecture

- **Offline Support** (e.g., WatermelonDB)
- **CI/CD** with GitHub Actions + EAS
- **Comprehensive Testing**
  - Unit/UI: React Native Testing Library
  - E2E: Detox / Maestro

---

## 🧪 Testing (Suggested)

- **Unit & Integration:** React Native Testing Library
- **E2E:** Detox or Maestro
- **Mocking:** MSW (for REST) or Supabase local test instance

---

## 🩺 Troubleshooting

- **Stuck on splash / blank screen:**  
  Clear cache: `npx expo start --clear`
- **Auth not persisting:**  
  Verify SecureStore permissions & Supabase session config.
- **Seat availability not updating:**  
  Ensure transaction and constraints in `scripts/database_setup.sql` are applied.
- **Network issues on device:**  
  Use the **same Wi-Fi** as your dev machine or try **Tunnel** mode in Expo.

---

## 🤝 Contributing

1. Fork the repo
2. Create a feature branch: `git checkout -b feat/amazing-thing`
3. Commit changes: `git commit -m "feat: add amazing thing"`
4. Push branch: `git push origin feat/amazing-thing`
5. Open a Pull Request

---

## 📄 License

Add your preferred license (e.g., MIT) in `LICENSE`.

---

## 🙏 Acknowledgments

- **Expo**, **React Native**, **Supabase** communities
- Everyone building delightful mobile experiences

---

## 📬 Contact

- Project Maintainer: Vaideek Patel
- Email: vaideekpatel09@gmail.com
