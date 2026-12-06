import type { Metadata } from "next";

const siteUrl = "https://www.keytogta.ca";
const defaultImage = {
  url: `${siteUrl}/hero-condo.jpg`,
  width: 1200,
  height: 682,
  alt: "Condo buildings in the Greater Toronto Area",
};

const areaImages: Record<string, typeof defaultImage> = {
  vaughan: { url: `${siteUrl}/vaughan.jpg`, width: 1000, height: 669, alt: "Vaughan rental guide" },
  markham: { url: `${siteUrl}/markham.jpg`, width: 1000, height: 556, alt: "Markham rental guide" },
  "richmond-hill": { url: `${siteUrl}/richmond-hill.jpg`, width: 1000, height: 877, alt: "Richmond Hill rental guide" },
  scarborough: { url: `${siteUrl}/scarborough.jpg`, width: 1000, height: 701, alt: "Scarborough rental guide" },
};

export function socialMetadata({ title, description, url, type = "website", area }: {
  title: string;
  description: string;
  url: string;
  type?: "website" | "article" | "profile";
  area?: string;
}): Pick<Metadata, "openGraph" | "twitter"> {
  const image = area && Object.hasOwn(areaImages, area) ? areaImages[area] : defaultImage;
  return {
    openGraph: {
      title, description, url, type,
      siteName: "Key to GTA",
      locale: "en_CA",
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title, description,
      images: [{ url: image.url, alt: image.alt }],
    },
  };
}
