import portrait from "@/assets/john-akech-portrait.jpg.asset.json";

// Independent development/build scripts enable local assets after downloading once.
const local = import.meta.env["VITE_LOCAL_ASSETS"] === "true";
export const portfolioAssets = {
  portrait: local
    ? "/images/profile/john-akech-portrait.jpg"
    : new URL(portrait.url, "https://id-preview--49620758-216c-4cdb-91bf-455d986840cd.lovable.app")
        .href,
  logo: "/favicon.svg",
};
