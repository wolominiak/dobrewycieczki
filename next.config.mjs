/** @type {import('next').NextConfig} */
const nextConfig = {
  trailingSlash: true,
  poweredByHeader: false,
  // Linki /go/... czytają dane atrakcji z dysku w funkcji serwerowej
  outputFileTracingIncludes: { '/go/**': ['./content/**/*', './data/**/*'] },
};
export default nextConfig;
