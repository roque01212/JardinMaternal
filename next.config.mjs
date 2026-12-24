/** @type {import('next').NextConfig} */
const nextConfig = {
  // Conservar las instrucciones propias de AGENTS.md al iniciar el servidor.
  agentRules: false,
  experimental: { agentUpgrade: false },
};

export default nextConfig;
