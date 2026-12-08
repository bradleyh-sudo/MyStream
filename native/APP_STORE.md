# MyStream on the App Store

The iPhone app is the same web app (`../index.html`) inside a native shell built with
[Capacitor](https://capacitorjs.com). This folder holds that shell.

## What's done (free)

- [x] Capacitor iOS project (`ios/`), app name **MyStream**, bundle ID `io.github.bradleyhsudo.mystream`
      (change it in `capacitor.config.json` and Xcode before the first upload if you'd like your own domain, e.g. `com.yourcompany.mystream`)
- [x] App icon (1024×1024, no transparency) and dark launch screen
- [x] Export-compliance answer in `Info.plist` (no custom encryption), so App Store Connect won't ask on every build
- [x] **Delete account** inside the app (Settings → Delete account), required by Apple
- [x] Privacy policy (`../privacy.html`) and support page (`../support.html`), live on the website
- [x] Native share sheet for invites and recommendations (uses the system share sheet when available)
- [x] Inside the app, the Google button is hidden (Google's web popup doesn't work there); email sign-in works
- [x] GitHub Actions build check (`.github/workflows/ios-build.yml`): builds the app for the iPhone simulator on GitHub's free Mac machines

## What's left (needs the $99/year Apple Developer account)

1. **Enroll** at developer.apple.com/programs (as your company once it exists).
2. **Register the bundle ID** and create the app in App Store Connect.
3. **Sign in with Apple** (required by Apple once Google sign-in is offered in the app) plus native Google sign-in:
   add `@capacitor-firebase/authentication`, download `GoogleService-Info.plist` from the Firebase console
   (Project settings → iOS app), and switch on Apple as a sign-in provider in Firebase.
4. **Push notifications** ("new episode tonight"): needs an APNs key from the developer account.
5. **Subscriptions (MyStream Plus)**: create the monthly and annual products in App Store Connect, connect RevenueCat.
6. **Signing + TestFlight**: add the signing certificate and an App Store Connect API key as GitHub secrets,
   then extend the workflow to archive and upload, or build once from a Mac with Xcode.
7. **Submit for review.**

## Build it yourself on a Mac

```sh
cd native
npm ci
npm run ios        # copies the web app in and opens Xcode; press Run
```

After changing `../index.html`, run `npm run sync` to copy the new version into the app.

## App Store listing (draft)

**Name:** MyStream
**Subtitle (30 max):** Track shows & movies anywhere
**Category:** Entertainment (secondary: Lifestyle)
**Price:** Free (MyStream Plus subscription later)

**Promotional text (170 max):**
Everything you're watching, on every service, in one list. Check off episodes, see what's new, and find out what your friends are watching.

**Description:**
MyStream keeps every show and movie you're watching in one simple list, whatever service it's on.

- Never lose your place: check off episodes as you go and see what's next and when new episodes air.
- Know where it streams: every show knows its service, with a button that takes you straight there.
- Find something new: Explore what's popular on the services you pay for, plus free ones.
- Watch with friends: invite friends, see what they're watching, and send them shows you love.
- Favorites for rewatching: sort comfort shows into categories and rank your top movies.
- On all your devices: a free account keeps your phone and computer in sync.

Show information from TVMaze and TMDB. This product uses the TMDB API but is not endorsed or certified by TMDB.

**Keywords (100 max):**
tv tracker,show tracker,episode,watchlist,movies,streaming,tv time,trakt,series,binge,netflix,friends

**Support URL:** https://bradleyh-sudo.github.io/MyStream/support.html
**Privacy Policy URL:** https://bradleyh-sudo.github.io/MyStream/privacy.html

**App Privacy answers (data linked to the user):** Email address (app functionality, account),
User content: lists and favorites (app functionality), Name: optional display name for friends (app functionality),
User ID (app functionality). No tracking. If ads are added later, these answers change.

**Age rating:** answer "None" to every content question; expected rating 4+.
Friend names are chosen by users, so Apple may ask how people can block others: "Remove friend" on a friend's profile removes them.

**Review notes (fill in a test account before submitting):**
Sign in with: (test email) / (test password). The test account should already have a few shows and one friend,
so the reviewer can see the Friends tab. Account deletion is in Settings → Delete account.

**Screenshots needed:** 6.9" iPhone (1320×2868 or 1290×2796): Watching list, a show page, Explore, Friends tab, Favorites ranking.
