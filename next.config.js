/** @type {import('next').NextConfig} */

// Supabase storage host for class images, taken from NEXT_PUBLIC_SUPABASE_URL.
// The hardcoded host is only a fallback when the variable is missing at build time.
const FALLBACK_SUPABASE_HOST = "pgigcabyhsmqlklyzxyv.supabase.co";

function getSupabaseHost() {
  try {
    return new URL(process.env.NEXT_PUBLIC_SUPABASE_URL).hostname;
  } catch {
    return FALLBACK_SUPABASE_HOST;
  }
}

const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: getSupabaseHost(),
        port: "",
        pathname: "/storage/v1/object/public/**",
      },
    ],
  },
  // Reviews and Services dashboard pages only had placeholder data; they are
  // hidden for launch (files kept) and redirect to the overview.
  async redirects() {
    return [
      { source: "/dashboard/reviews", destination: "/dashboard", permanent: false },
      { source: "/dashboard/services", destination: "/dashboard", permanent: false },
    ];
  },
};

module.exports = nextConfig;
