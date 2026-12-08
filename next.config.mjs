// Portal do cliente (08/12/2026): tudo o que começa com /sister é repassado
// para o SisTER, outro projeto da Vercel (repositório jbservicosrn/sister, que
// roda com basePath "/sister"). Quem visita continua vendo
// www.jbservicosrn.com.br/sister na barra do navegador.
// Se o endereço do SisTER na Vercel mudar, troque SISTER_URL.
const SISTER_URL = "https://sister-s9nu.vercel.app";

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  async rewrites() {
    return [
      { source: "/sister", destination: `${SISTER_URL}/sister` },
      { source: "/sister/:path+", destination: `${SISTER_URL}/sister/:path+` },
    ];
  },
};

export default nextConfig;
