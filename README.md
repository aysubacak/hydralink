<div align="center">

# 💧 HydraLink

**The digital layer that connects users, products, and shared water awareness.**

A mobile app that turns individual water use in student dormitories into shared awareness.
Built as part of a graduation project on *Designing for Behavior Change Towards Sustainable Water Consumption*
(Istanbul Technical University, 2025/26 Spring).

### [▶ Try it in your browser](https://aysubacak.github.io/hydralink/)

[Türkçe açıklama aşağıda ↓](#-türkçe)

![HydraLink screens](docs/showcase.png)

</div>

## About

HydraLink is the companion app of the **HydraHalo** product family: smart attachments for dorm
showers, bathroom sinks and kitchen faucets. Each device shows **light-based feedback** while water
is running, and the app makes that use visible afterwards:

| Light | Color | Meaning |
| --- | --- | --- |
| 🔵 Ice Blue | `#739BD0` | Efficient use |
| 🟡 Amber | `#FFBF00` | Approaching the limit |
| 🔴 Deep Coral | `#D53219` | Overuse & active warning |

Students collect **blue drops** for showers inside their target, earn **badges**, can **borrow
extra time** from a shared pool instead of silently going over, and help their floor climb the
**Floor League**. The top savers of each floor receive a monthly zero-waste reward.

> **Note:** This is a working prototype. There is no backend or real Bluetooth device yet; all
> data comes from [`src/data/mock.ts`](src/data/mock.ts) and device pairing is simulated.

## Screens

| | | | |
| :---: | :---: | :---: | :---: |
| ![](docs/screenshots/welcome.png)<br>**Welcome** | ![](docs/screenshots/setup-profile.png)<br>**Create profile** | ![](docs/screenshots/setup-pair.png)<br>**Pair your shower** | ![](docs/screenshots/setup-assign.png)<br>**Assign shower** |
| ![](docs/screenshots/home.png)<br>**Home** | ![](docs/screenshots/shower-selection.png)<br>**Shower selection** | ![](docs/screenshots/cabin-selection.png)<br>**Cabin selection** | ![](docs/screenshots/borrow-time.png)<br>**Borrow time** |
| ![](docs/screenshots/connected.png)<br>**Connected** | ![](docs/screenshots/borrow-message.png)<br>**Borrowed time** | ![](docs/screenshots/stats.png)<br>**Water statistics** | |
| ![](docs/screenshots/active-shower.png)<br>**Active shower** | ![](docs/screenshots/shower-summary.png)<br>**Shower summary** | ![](docs/screenshots/community.png)<br>**Floor & individual league** | ![](docs/screenshots/notifications.png)<br>**Notifications** |
| ![](docs/screenshots/profile.png)<br>**Profile** | ![](docs/screenshots/badges.png)<br>**Badges** | ![](docs/screenshots/badge-detail.png)<br>**Badge detail** | ![](docs/screenshots/settings.png)<br>**Settings** |
| ![](docs/screenshots/connection-history.png)<br>**Connection history** | | | |

## Features

- **Setup flow** – create a profile, pair your HydraHalo shower attachment over Bluetooth (simulated) and assign it to your private shower or a common cabin. Bathroom sink and kitchen faucets on your floor connect automatically.
- **Home** – weekly status as blue/red drops, next shower target, liters saved and quick actions.
- **Shower activation** – choose a private or common shower area and a free cabin; busy cabins say so.
- **Live shower** – the 8-segment ring from the HydraHalo device with ice blue → amber → coral feedback, a demo speed toggle and a finish button.
- **Borrow Time** – borrow 10 extra minutes once per shower from the community pool or your room pool (pools always show at least 10 min).
- **Water statistics** – tap the target, saved water, average duration or consumption cards for a 7-shower chart.
- **Community** – Floor League and Individual League charts plus the monthly top savers.
- **Profile** – badges, average shower duration, total water consumed and a monthly calendar.
- **Badges** – six badges (The Mindful Starter, Flawless Flow, Brave Request, Time Donor, The 10-Carboy Hero, Zero-Waste Ticket) with progress.
- **Settings** – edit profile info, view connection history and change the connected room.

## Tech stack

- [Expo](https://expo.dev) SDK 58 · React Native · TypeScript
- [Expo Router](https://docs.expo.dev/router/introduction/) for file-based navigation
- Quicksand font (`@expo-google-fonts/quicksand`) and Material Community Icons

## Getting started

Requirements: [Node.js](https://nodejs.org) 22.13 or newer.

```bash
git clone https://github.com/aysubacak/hydralink.git
cd hydralink
npm install
npm start
```

Or just open the **[web version](https://aysubacak.github.io/hydralink/)**, no setup needed.

Then:

- **On your phone:** install **Expo Go** ([iOS](https://apps.apple.com/app/expo-go/id982107779) / [Android](https://play.google.com/store/apps/details?id=host.exp.exponent)) and scan the QR code shown in the terminal.
- **In the browser:** press `w` in the terminal, or run `npm run web`.

Other useful commands:

```bash
npm run typecheck              # TypeScript check
npx expo export -p web         # static web build in dist/
```

## Project structure

```
src/
├── app/                    # Screens (every file is a route)
│   ├── (tabs)/             # Bottom tabs: Community, Home, Profile
│   ├── setup/              # Profile → Bluetooth pairing → Assign device
│   ├── shower/             # Active shower & summary
│   ├── badges/             # Badge list & badge detail
│   ├── settings/           # Settings & connection history
│   ├── notifications.tsx
│   └── welcome.tsx         # Onboarding
├── components/             # Reusable UI (cards, buttons, league chart, ring…)
├── constants/theme.ts      # Colors, fonts, spacing  ← change the look here
├── constants/images.ts     # Images from the Figma design (assets/images/design/)
├── data/mock.ts            # All demo data            ← change the content here
└── state/app-state.tsx     # In-memory app state (drops, badges, borrowed time)
```

## Deployment

Every push to `main` builds the web version and publishes it to GitHub Pages through
[`.github/workflows/deploy-web.yml`](.github/workflows/deploy-web.yml).

## Roadmap

- [ ] Real Bluetooth Low Energy connection to HydraHalo devices
- [ ] Backend for shared floor data and leagues
- [ ] Persist user data on the device
- [ ] Push notifications for targets and monthly rewards
- [ ] Dormitory management dashboard
- [ ] Turkish language support

---

## 🇹🇷 Türkçe

**HydraLink**, yurtlardaki su kullanımını kişisel takipten ortak farkındalığa dönüştüren bir mobil
uygulamadır. İTÜ bitirme projesi kapsamında tasarlanan HydraHalo ürün ailesinin (duş, lavabo ve
mutfak bataryası başlıkları) dijital tarafıdır.

**Web sürümü:** [aysubacak.github.io/hydralink](https://aysubacak.github.io/hydralink/) (kurulum gerekmez, linki jüriyle paylaşabilirsin).

Bu sürüm çalışan bir prototiptir: gerçek bir sunucu veya Bluetooth cihazı yoktur, tüm veriler örnek
veridir.

### Çalıştırma

```bash
npm install
npm start
```

Telefonuna **Expo Go** uygulamasını yükle ve terminalde çıkan QR kodu okut. Tarayıcıda açmak için
terminalde `w` tuşuna bas.

### Nasıl düzenlerim?

| Değiştirmek istediğin | Dosya |
| --- | --- |
| Renkler, yazı tipi, boşluklar | `src/constants/theme.ts` |
| İsim, oda, litreler, rozetler, lig puanları, bildirimler | `src/data/mock.ts` |
| Bir ekranın düzeni | `src/app/` altındaki ilgili dosya (ör. ana sayfa: `src/app/(tabs)/index.tsx`) |
| Damla, rozet, kum saati görselleri | `assets/images/design/` (aynı isimle yeni görsel koy) |
| Ortak parçalar (kart, buton, grafik) | `src/components/` |

`npm start` çalışırken bir dosyayı kaydettiğinde telefondaki uygulama anında güncellenir.

## License

[MIT](LICENSE)
