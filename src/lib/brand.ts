// Everything here comes from the client's own signboard and Instagram.
export const brand = {
  name: "The Thread's Theory",
  tagline: "Tailored to perfection. Designed for distinction.",
  address: ["A-36, 2nd Floor, Sector 10", "Noida 201301"],
  phones: ["98112 37860", "99993 27675"],
  whatsapp: "919811237860",
  email: "thethreadstheory@gmail.com",
  instagram: "the_threadstheory",
  maps: "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent("A-36, Sector 10, Noida 201301"),
};
export const wa = (text: string) => `https://wa.me/${brand.whatsapp}?text=${encodeURIComponent(text)}`;
export const inr = (n: number) => "₹" + n.toLocaleString("en-IN");
/** For images used in CSS, which Next.js does not prefix by itself. */
export const asset = (path: string) => (process.env.NEXT_PUBLIC_BASE_PATH ?? "") + path;
