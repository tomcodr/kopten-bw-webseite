<template>
  <div class="home-page">
    <!-- HERO -->
    <section class="hero">
      <div class="hero-bg" aria-hidden="true">
        <!-- Symbolbild: Ikonostase einer koptischen Kirche in Ägypten, nicht unsere Gemeinde -->
        <img src="/images/hero/hero-gemeinde.jpg" alt="" />
      </div>
      <div class="hero-shade" aria-hidden="true"></div>
      <span class="hero-credit">Symbolbild: koptische Kirche in Ägypten</span>

      <div class="wrap hero-grid">
        <div class="hero-text">
          <a v-if="eventVisible" class="event-pill" href="#einladung"><b>{{ currentEvent.weekday.slice(0, 2) }}, {{ currentEvent.day }}. {{ currentEvent.month }}</b> {{ currentEvent.short }} →</a>
          <span class="eyebrow light">Herzlich willkommen</span>
          <h1>Koptisch-Orthodoxe Kirche in <em>Baden-Württemberg</em></h1>
          <p class="hero-lead">
            Unsere Gemeinden in Stuttgart, Ulm und Tuttlingen feiern die Göttliche Liturgie –
            jeder ist herzlich eingeladen.
          </p>
          <div class="hero-actions">
            <a class="btn btn-gold" href="#gemeinden">Unsere Gemeinden <span>↓</span></a>
            <a class="text-link light-link" href="https://kopten.de/kalender.html" target="_blank" rel="noopener noreferrer">Koptischer Kalender ↗</a>
          </div>
        </div>

        <aside class="hero-card" aria-label="Nächste Gottesdienste">
          <h2>Nächste Gottesdienste</h2>
          <div v-for="n in nextServices" :key="n.city" class="next-row">
            <div class="next-date"><b>{{ n.day }}</b><span>{{ n.month }}</span></div>
            <div class="next-info"><b>{{ n.city }}</b><span>{{ n.weekday }} · 09:30 Uhr</span></div>
          </div>
          <RouterLink class="text-link light-link" to="/veranstaltungen">Alle Termine →</RouterLink>
        </aside>
      </div>
    </section>

    <!-- AKTUELLE EINLADUNG (blendet sich nach dem Termin aus) -->
    <EventAnnouncement />

    <!-- GEMEINDEN mit Gottesdienstzeiten und Adresse -->
    <section id="gemeinden" class="churches-section">
      <div class="wrap section">
        <div class="section-heading reveal">
          <div>
            <span class="eyebrow">Unsere Gemeinden</span>
            <h2>Drei Orte, <em>ein Glaube</em></h2>
          </div>
          <p class="muted">Die Göttliche Liturgie beginnt jeweils um 09:30 Uhr.</p>
        </div>
        <div class="church-grid">
          <article v-for="(c, i) in churches" :key="c.city" class="church-card reveal">
            <div class="church-visual">
              <span class="church-num">{{ i + 1 }}</span>
              <IconImage :src="c.icon" :title="`Ikone · ${c.saint}`" ratio="3 / 5" />
            </div>
            <div class="church-body">
              <h3>{{ c.city }}</h3>
              <p class="church-saint">{{ c.saint }}</p>
              <div class="church-meta"><b>{{ c.when }} · 09:30 Uhr</b>{{ c.address }}</div>
              <a class="text-link church-route" target="_blank" rel="noopener noreferrer" :href="c.route">Route planen ↗</a>
            </div>
          </article>
        </div>
        <p class="churches-note reveal">An Feiertagen kann sich die Zeit ändern – aktuelle Termine unter <RouterLink to="/veranstaltungen">Gottesdienste</RouterLink>.</p>
      </div>
    </section>

    <!-- BIBELVERS -->
    <section class="verse-band">
      <div class="wrap reveal">
        <div class="ornament" aria-hidden="true">✠</div>
        <blockquote>„Ich freute mich, als man mir sagte: Lasst uns zum Haus des Herrn gehen.“</blockquote>
        <small>Psalm 122,1</small>
      </div>
    </section>

    <!-- EINDRÜCKE: eigene Fotos von St. Georg + gekennzeichnetes Symbolbild aus Ägypten -->
    <section class="gallery-preview">
      <div class="wrap section">
        <div class="section-heading reveal">
          <div>
            <span class="eyebrow">Einblicke</span>
            <h2>Unsere Kirche <em>St. Georg</em></h2>
            <p class="muted">Fotos aus Stuttgart-Degerloch – ergänzt durch Symbolbilder aus Ägypten.</p>
          </div>
          <RouterLink class="text-link" to="/galerie">Zur Galerie →</RouterLink>
        </div>
        <div class="preview-grid reveal">
          <RouterLink class="preview-photo photo-one" to="/galerie">
            <IconImage src="/images/st-georg/aussen.jpg" title="St. Georg in Stuttgart-Degerloch von außen" ratio="4 / 3" />
            <span>St. Georg · Außen</span>
          </RouterLink>
          <RouterLink class="preview-photo photo-two" to="/galerie">
            <IconImage src="/images/st-georg/kirchenschiff.jpg" title="Kirchenschiff von St. Georg in Stuttgart-Degerloch" ratio="4 / 3" />
            <span>St. Georg · Kirchenschiff</span>
          </RouterLink>
          <RouterLink class="preview-photo photo-three" to="/galerie">
            <IconImage src="/images/churches/st-georg-interior.jpg" title="Kuppel mit Christus-Darstellung, koptische Kirche in Ägypten (Symbolbild)" ratio="4 / 3" />
            <span>Kuppel · Symbolbild Ägypten</span>
          </RouterLink>
        </div>
      </div>
    </section>

    <!-- CTA -->
    <section class="cta-band">
      <div class="wrap cta-inner">
        <div>
          <h2>Besuchen Sie uns – <em>Sie sind willkommen.</em></h2>
          <p>Fragen zu den Gottesdiensten oder zur Gemeinde? Wir helfen Ihnen gerne weiter.</p>
        </div>
        <RouterLink class="btn btn-dark" to="/kontakt">Kontakt aufnehmen →</RouterLink>
      </div>
    </section>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import IconImage from '../components/IconImage.vue'
import EventAnnouncement from '../components/EventAnnouncement.vue'
import { currentEvent, eventVisible } from '../currentEvent'
import { useScrollReveal } from '../composables/useScrollReveal'
useScrollReveal()

const churches = [
  {
    city: 'Stuttgart', saint: 'St. Georg', when: 'Jeden Sonntag',
    address: 'Wurmlinger Str. 49, 70597 Stuttgart',
    icon: '/images/icons/st-georg.jpg',
    route: 'https://maps.google.com/?q=Wurmlinger+Strasse+49+70597+Stuttgart',
    matches: (d) => d.getDay() === 0,
  },
  {
    city: 'Ulm', saint: 'St. Michael · Kreuzkirche', when: 'Jeden 4. Samstag im Monat',
    address: 'Abt-Ulrich-Str. 2, 89079 Ulm',
    icon: '/images/icons/st-michael-ulm.jpg',
    route: 'https://maps.google.com/?q=Abt-Ulrich-Str+2+Ulm',
    matches: (d) => d.getDay() === 6 && Math.ceil(d.getDate() / 7) === 4,
  },
  {
    city: 'Tuttlingen', saint: 'St. Mina und Abraam', when: 'Jeden 2. Samstag im Monat',
    address: 'Kolonie Str. 21, 78532 Tuttlingen',
    icon: '/images/icons/st-mina-abraam-tuttlingen.jpg',
    route: 'https://maps.google.com/?q=Kolonie+Strasse+21+Tuttlingen',
    matches: (d) => d.getDay() === 6 && Math.ceil(d.getDate() / 7) === 2,
  },
]

// Nächster Termin je Gemeinde (Gottesdienst 09:30 Uhr – ab 12 Uhr zählt der heutige Tag nicht mehr)
function nextDate(rule) {
  const now = new Date()
  for (let i = 0; i < 70; i++) {
    if (i === 0 && now.getHours() >= 12) continue
    const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() + i)
    if (rule(d)) return d
  }
  return null
}

const nextServices = computed(() =>
  churches
    .map((c) => ({ city: c.city, date: nextDate(c.matches) }))
    .filter((n) => n.date)
    .sort((a, b) => a.date - b.date)
    .map((n) => ({
      city: n.city,
      day: n.date.getDate(),
      month: n.date.toLocaleDateString('de-DE', { month: 'short' }).replace('.', ''),
      weekday: n.date.toLocaleDateString('de-DE', { weekday: 'long' }),
    }))
)
</script>
