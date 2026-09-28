export const NAV_LINKS = [
  { href: "/our-services", label: "Our Services" },
  { href: "/our-team", label: "Our Team" },
  { href: "/our-panelship", label: "Our Panelship" },
  { href: "/news-events", label: "News & Events" },
] as const;

export const CONTACT = {
  phoneDisplay: "+6 03-9540 3636",
  phoneHref: "tel:+60395403636",
  email: "cctlclaw@gmail.com",
  addressShort:
    "No. 41, Ground Floor & No. 35-1, First Floor, Jalan Manis 4, Taman Segar, 56100 Kuala Lumpur",
  addressFull:
    "No. 41, Ground Floor & No. 35-1, First Floor, Jalan Manis 4, Taman Segar, 56100, Wilayah Persekutuan Kuala Lumpur",
  mapsUrl:
    "https://www.google.com/maps/place/Chris+Choo+%26+Thomas+Law+Chambers+%E6%9C%B1%E4%B8%8E%E6%9E%97%E5%BE%8B%E5%B8%88%E4%BA%8B%E5%8A%A1%E6%89%80/@3.0894905,101.7401915,17z/data=!3m1!4b1!4m6!3m5!1s0x31cc35a59266f119:0x31f6a09b1acad99a!8m2!3d3.0894851!4d101.7427718!16s%2Fg%2F11gm8tc8dv?entry=ttu",
  // Waze deep link (https://developers.google.com/waze/deeplinks): search by firm name near the office pin,
  // so the app shows the firm (not just "Jalan Manis 4") as the destination. Confirmed on a phone 2026-09-29.
  wazeUrl:
    "https://www.waze.com/ul?q=Chris%20Choo%20%26%20Thomas%20Law%20Chambers&ll=3.0893013%2C101.7428693&navigate=yes",
  // From the Google Maps listing: Share → Embed a map → Copy HTML (no API key needed).
  mapEmbedUrl:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3984.0201205470394!2d101.7428693!3d3.0893013!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x31cc35a59266f119%3A0x31f6a09b1acad99a!2zQ2hyaXMgQ2hvbyAmIFRob21hcyBMYXcgQ2hhbWJlcnMg5pyx5LiO5p6X5b6L5biI5LqL5Yqh5omA!5e0!3m2!1sen!2smy!4v1790606031766!5m2!1sen!2smy",
} as const;

/** Office hours as listed on the firm's Google Maps listing. */
export const OFFICE_HOURS = [
  { days: "Monday – Friday", time: "9:00am – 6:00pm" },
  { days: "Saturday & Sunday", time: "Closed" },
] as const;

export type SocialName = "Facebook" | "LinkedIn" | "Instagram";

export const SOCIAL_LINKS: { label: SocialName; href: string }[] = [
  {
    label: "Facebook",
    href: "https://www.facebook.com/people/Chris-Choo-Thomas-Law-Chambers/61557807699134/",
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/chris-choo-and-thomas-law-chambers-2383a4302/?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app",
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/chrischoothomaslawchambers/",
  },
];

export const TRUSTED_MALAYSIA_URL =
  "https://www.trustedmalaysia.com/top-litigation-law-firms-malaysia/#chris-choo-amp-thomas-law-chambers";

/** True when `pathname` is the page for `href`, ignoring any trailing slash. */
export function isActivePath(pathname: string | null, href: string) {
  if (!pathname) return false;
  const clean = pathname.replace(/\/+$/, "") || "/";
  return clean === href;
}
