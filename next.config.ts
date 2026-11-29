import type { NextConfig } from "next";

const nextConfig: NextConfig = {
    // The bare site address goes to the sign-in page
    async redirects() {
        return [
            { source: "/", destination: "/auth/sign-in", permanent: false },
        ];
    },
};

export default nextConfig;
