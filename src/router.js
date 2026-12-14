import { createRouter, createWebHistory } from 'vue-router'
import HomeView from './views/HomeView.vue'
import GalleryView from './views/GalleryView.vue'
import EventsView from './views/EventsView.vue'
import ContactView from './views/ContactView.vue'
import AdminView from './views/AdminView.vue'
import AboutView from './views/AboutView.vue'
const router = createRouter({
  history: createWebHistory(),
  scrollBehavior: (to) => (to.hash ? { el: to.hash, top: 90, behavior: 'smooth' } : { top: 0 }),
  routes: [
    { path: '/', component: HomeView, meta: { title: 'Gottesdienste in Stuttgart, Ulm & Tuttlingen', description: 'Koptisch-Orthodoxe Kirche in Baden-Württemberg: Göttliche Liturgie in Stuttgart-Degerloch (St. Georg), Ulm und Tuttlingen. Gottesdienstzeiten, Adressen, Termine und Kontakt – jeder ist herzlich willkommen.' } },
    { path: '/ueber-uns', component: AboutView, meta: { title: 'Über uns – Wer sind die Kopten?', description: 'Wer sind die Kopten? Ursprung, heiliger Markus, Mönchtum, Märtyrer und zwei Jahrtausende Geschichte der Koptisch-Orthodoxen Kirche – und ihre Gemeinden in Baden-Württemberg.' } },
    { path: '/galerie', component: GalleryView, meta: { title: 'Galerie', description: 'Bilder aus unserer Kirche St. Georg in Stuttgart-Degerloch und Eindrücke aus der Koptisch-Orthodoxen Tradition.' } },
    { path: '/veranstaltungen', component: EventsView, meta: { title: 'Gottesdienste & Termine', description: 'Gottesdienstzeiten und Termine der Koptisch-Orthodoxen Gemeinden in Stuttgart, Ulm und Tuttlingen sowie die wichtigsten Feste des koptischen Kirchenjahres.' } },
    { path: '/kontakt', component: ContactView, meta: { title: 'Kontakt & Anfahrt', description: 'Kontakt zur Koptisch-Orthodoxen Kirche St. Georg, Wurmlinger Str. 49, 70597 Stuttgart-Degerloch. Ansprechpartner Pater Johannes Ghali, E-Mail info@kopten-bw.de.' } },
    { path: '/admin', component: AdminView, meta: { title: 'Administration', noindex: true } },
    { path: '/:pathMatch(.*)*', redirect: '/' },
  ],
})
const SITE = 'https://kopten-bw.de'
const DEFAULT_DESCRIPTION = document.querySelector('meta[name="description"]')?.getAttribute('content') || ''
function setMeta(selector, attr, value) {
  let el = document.head.querySelector(selector)
  if (!el) {
    el = document.createElement(selector.startsWith('link') ? 'link' : 'meta')
    const m = selector.match(/\[(\w+)="([^"]+)"\]/)
    if (m) el.setAttribute(m[1], m[2])
    document.head.appendChild(el)
  }
  el.setAttribute(attr, value)
}
router.afterEach((to) => {
  const title = `${to.meta.title || 'Kirche'} · Koptisch-Orthodoxe Kirche Baden-Württemberg`
  const description = to.meta.description || DEFAULT_DESCRIPTION
  const url = SITE + (to.path === '/' ? '/' : to.path)
  document.title = title
  setMeta('meta[name="description"]', 'content', description)
  setMeta('meta[property="og:title"]', 'content', title)
  setMeta('meta[property="og:description"]', 'content', description)
  setMeta('meta[property="og:url"]', 'content', url)
  setMeta('link[rel="canonical"]', 'href', url)
  setMeta('meta[name="robots"]', 'content', to.meta.noindex ? 'noindex, nofollow' : 'index, follow')
})
export default router
