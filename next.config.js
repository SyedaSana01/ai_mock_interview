/** @type {import('next').NextConfig} */
const nextConfig = {
  // Other configurations you might have, like 'reactStrictMode', 'images', etc.
  // ...

  // This is the correct way to set the Turbopack root
  // This tells Next.js where to look for the project's root lockfile.
  turbopack: {
    root: 'C:/Users/syeda/OneDrive/Desktop/interview-prep',
  },
};

module.exports = nextConfig;
