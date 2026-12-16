# Kribb

Kribb is an Expo-powered React Native real estate app built with Expo Router, Clerk authentication, Supabase backend, and modern mobile UI tooling.

## Overview

The app provides a native mobile experience for browsing, searching, and saving property listings. Users can sign in or sign up via Clerk, view featured and recommended homes, search with filters, save favorites, and see detailed property pages with image galleries, maps, and contact actions.

## Key Features

- Email/password authentication with Clerk
- User profile screen with profile image updates
- Property browsing with featured and recommended sections
- Search screen with full-text search and filter controls
- Saved properties list for quick access
- Property detail view with image carousel, sold/featured status, and contact action
- Supabase integration for public and authenticated data access
- Offline/network awareness with custom loading and no-internet screens
- Built with Expo Router, React Native, Redux Toolkit, Zustand, and Tailwind-style UI

## Tech Stack

- Expo SDK 57
- React Native 0.86
- Expo Router
- Clerk for auth
- Supabase for backend data and authenticated queries
- Redux Toolkit + Zustand for state management
- React Hook Form + Zod for form validation
- NativeWind / Tailwind CSS styling
- Gluestack UI provider

## Requirements

- Node.js 22.13 or later and npm ([Expo SDK requirements](https://docs.expo.dev/versions/latest/))
- A Clerk application with a publishable key
- A Supabase project with its URL and a publishable key

## Environment Variables

Create a `.env` file at the project root or configure these values in your Expo environment:

```env
EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY=your_clerk_publishable_key
EXPO_PUBLIC_SUPABASE_URL=https://your-supabase-project-url.supabase.co
EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY=your_supabase_publishable_key
```

> `lib/supabase.ts` and `src/app/_layout.tsx` depend on these values. The app will throw an error if they are missing.

## Getting Started

```bash
git clone https://github.com/YoussTech-Gn/Kribb.git
cd Kribb
npm ci
```

After creating `.env`, start the Expo development server:

```bash
npm run start
```

Use a development build for native modules. The scripts below open a target from the development server.

```bash
npm run android
npm run ios
npm run web
```

## Project Structure

- `src/app/` - Expo Router pages and route layout for auth and protected flows
- `src/components/` - Reusable UI components like cards, headers, filters, and inputs
- `src/hooks/` - Custom hooks for network status, saved properties, and user sync
- `src/store/` - Redux Toolkit slices and Zustand filter store
- `src/types/` - Type definitions and form schemas
- `lib/` - Supabase client utilities and authenticated client wrapper

## Notes

- The app supports Clerk authentication flows including sign in, sign up, email verification, and secure session handling.
- Public property data is fetched with Supabase, while user-specific actions like saved properties use an authenticated Supabase client.
- The property detail page includes contact actions, delete/mark-as-sold controls for admin actions, and map embed support via OpenStreetMap.

## Helpful Scripts

- `npm run start` - Start Expo development server
- `npm run android` - Open app on Android emulator/device
- `npm run ios` - Open app on iOS simulator/device
- `npm run web` - Run web version via Expo
- `npm run lint` - Run Expo lint checks

## Contact

For support or questions, open an issue in the repository or contact the app maintainer.

Email: [mouhammed001@proton.me](mailto:mouhammed001@proton.me)
