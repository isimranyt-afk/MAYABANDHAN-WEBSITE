# MAYABANDHAN Website

Premium, responsive website for MAYABANDHAN, maintained in a repository separate from the production app.

## Website content
- Real-member profiles, friend requests and connections.
- Live Chat, direct messages, delivery/read indicators and stories/status.
- Voice/video calling entry points.
- Ten character conversation styles.
- MAYA ELITE: Ludo, Solguti, Chess, Snakes & Ladders and Carrom.
- Quiz categories, daily free-answer allowance and Top 200 leaderboard.
- REFER+ referral link, progress and leaderboard.
- Current subscription durations/prices, plus in-app UPI screenshot verification guidance.
- Android PWA installation guide and live app link.
- Built-in Help & Support information in Bengali, Hindi and English.

## Live app and Android availability
- Live MAYABANDHAN app: https://mayabandhan.onrender.com/
- The web app can be installed on Android as a PWA through Chrome.
- The Android wrapper source currently declares minSdk 23 (Android 6.0+) and versionName 1.0.3 (versionCode 4). Its automated build currently produces a verified debug APK, not a signed public release. The Android workflow is ready to build a signed release once the four private signing secrets are configured in GitHub Actions. The website therefore does not expose that debug artifact as an official APK download.
- The Android wrapper loads the hosted app and requires an internet connection.

## Current subscription configuration
| Duration | Price |
| --- | ---: |
| 1 month (30 days) | ₹99 |
| 2 months (60 days) | ₹179 |
| 3 months (90 days) | ₹249 |
| 6 months (180 days) | ₹399 |
| 1 year (365 days) | ₹499 |

The in-app subscription screen is authoritative if plan configuration changes.

## Hosting
Expected project URL:
https://isimranyt-afk.github.io/MAYABANDHAN-WEBSITE/

Deployment uses GitHub Pages. The repository's Pages source should be set to **GitHub Actions**.

## Remaining public-launch requirements
- Produce and verify a signed, release-ready Android APK before enabling direct APK download.
- Correct the Android launcher display label/branding before publishing a native APK (the current wrapper manifest still uses an old display label).
- Confirm official support contact details and any public Telegram support link.
- Publish complete, reviewed Privacy Policy and Terms & Conditions based on actual data handling, retention, payments, eligibility and applicable law.
- Capture approved screenshots from the real app for the website.
- Complete final mobile and desktop review on the deployed public site.

The website repository is separate; this website work does not modify the MAYABANDHAN application repository.
