import { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "TrendingBlog - Modern Blog Platform",
    short_name: "TrendingBlog",
    description:
      "The most advanced and professional blogging platform with cutting-edge features",
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#778873",
    icons: [
      {
        src: "/favicon.ico",
        sizes: "any",
        type: "image/x-icon",
      },
      {
        src: "/icon-192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/icon-512.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
    categories: ["productivity", "social", "news"],
  };
}
