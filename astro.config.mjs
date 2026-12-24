// @ts-check
import { defineConfig } from 'astro/config';

// En local, le serveur de développement ne sert pas /demos/xxx/ tout seul
// (un hébergeur le fait). Cette petite règle corrige ça pour pouvoir tester.
const demosEnLocal = {
  name: 'demos-en-local',
  configureServer(server) {
    server.middlewares.use((req, _res, next) => {
      if (req.url && /^\/demos\/[a-z0-9-]+\/(\?.*)?$/.test(req.url)) req.url = req.url.replace(/\/(\?.*)?$/, '/index.html$1');
      next();
    });
  },
};

export default defineConfig({
  site: 'https://nouvelleardoise.ch',
  trailingSlash: 'always',
  // Anciennes pages du site « restaurants », retirées le 24.12.2026 (choix de Malik) : chaque adresse renvoie
  // vers la page du nouveau site qui la remplace, pour ne laisser aucun lien mort ni sur Google ni dans d'anciens mails.
  redirects: {
    '/restauration/': '/services/', '/restaurants/': '/services/', '/restaurant-tech/': '/services/',
    '/artisans/': '/services/', '/entreprises-ia/': '/services/', '/offres/': '/services/', '/questions/': '/services/',
    '/realisations/': '/#projets', '/animations/sushi/': '/#projets', '/animations/chocolat/': '/#projets',
    '/agence-marketing/lausanne/': '/', '/agence-marketing/sion/': '/', '/agence-marketing/fribourg/': '/',
    '/agence-marketing/neuchatel/': '/', '/agence-marketing/delemont/': '/',
    '/test/': '/contact/',
  },
  vite: { plugins: [demosEnLocal] },
});
