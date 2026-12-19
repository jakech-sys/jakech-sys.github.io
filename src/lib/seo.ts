import { profile } from "@/config/profile";
export function pageHead(title: string, description: string, path: string, image = profile.photo) {
  const socialImage = image?.startsWith("https://")
    ? image
    : image?.startsWith("/")
      ? new URL(image, profile.siteUrl).href
      : undefined;
  const socialImageAlt =
    image === profile.photo ? `Portrait of ${profile.name}` : `Cover image for ${title}`;
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      ...(socialImage
        ? [
            { property: "og:image", content: socialImage },
            { property: "og:image:alt", content: socialImageAlt },
            { name: "twitter:image", content: socialImage },
            { name: "twitter:image:alt", content: socialImageAlt },
          ]
        : []),
    ],
    links: [{ rel: "canonical", href: `${profile.siteUrl}${path}` }],
  };
}
