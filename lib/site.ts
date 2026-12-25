/** Everything that changes from season to season lives here. */
export const site = {
  name: "majlisGo",
  org: "Muslim Majlis, University of Jaffna",
  url: "https://app.mmuoj.org",
  season: {
    year: 2027,
    // Expected date; the real start depends on the moon sighting.
    startsOn: "2027-02-08T00:00:00+05:30",
    startsLabel: "8 February",
  },
  apk: {
    // Set NEXT_PUBLIC_APK_URL (for example a GitHub Releases link) to host the APK elsewhere.
    url: process.env.NEXT_PUBLIC_APK_URL || "/assets/majlisGo.apk",
    version: "1.0.0",
    size: "84.1 MB",
    android: "Android 8 or newer",
  },
  email: "uoj.muslimmajlis@gmail.com",
  facebook: "https://www.facebook.com/OfficialMMUOJ",
  instagram: "https://www.instagram.com/muslim_majlis_uoj",
  address: ["University of Jaffna", "Sir Ponnampalam Ramanathan Rd", "Jaffna, Sri Lanka"],
} as const;

export const nav = [
  { label: "How to order", id: "order" },
  { label: "Features", id: "features" },
  { label: "Deliver", id: "deliver" },
  { label: "Download", id: "download" },
] as const;
