export const contact = {
  phone: "+91 94006 54112",
  phoneHref: "tel:+919400654112",
  email: "info@wecansocialinnovators.in",
};

export const navItems = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/our-work", label: "Our Work" },
  { href: "/internship", label: "Internship" },
  { href: "/media-pr", label: "Media & PR" },
];

export const socials = [
  { href: "https://www.facebook.com/profile.php?id=61560078761148", label: "Facebook" },
  { href: "https://www.instagram.com/wecansocialinnovators/", label: "Instagram" },
  { href: "https://www.linkedin.com/company/we-can-social-innovators/", label: "LinkedIn" },
  { href: "https://www.youtube.com/@WeCanSocialInnovators", label: "YouTube" },
];

export function initials(name: string) {
  return name
    .replace(/[^A-Za-z ]/g, " ")
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();
}
