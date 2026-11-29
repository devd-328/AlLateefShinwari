import type { NextConfig } from "next";

// Menu photos come from the Supabase "images" bucket (brain/05). Only that path is allowed.
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;

const nextConfig: NextConfig = {
  images: {
    remotePatterns: supabaseUrl
      ? [new URL(`${supabaseUrl}/storage/v1/object/public/images/**`)]
      : [],
    // Next refuses to optimize images from private IPs; allow it only when Supabase itself runs locally (npx supabase start).
    dangerouslyAllowLocalIP:
      !!supabaseUrl && /^https?:\/\/(127\.0\.0\.1|localhost)[:/]/.test(supabaseUrl),
  },
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
