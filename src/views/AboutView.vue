<template>
  <section class="page-hero">
    <div class="wrap">
      <span class="eyebrow light">Über uns</span>
      <h1>Wer sind die <em>Kopten?</em></h1>
      <p>Ein Volk und eine Kirche mit Wurzeln, die bis ins alte Ägypten und in die Zeit der Apostel zurückreichen.</p>
    </div>
  </section>

  <section class="wrap section about">
    <nav class="about-toc reveal" aria-label="Inhalt">
      <a v-for="t in topics" :key="t.id" :href="`#${t.id}`">{{ t.short }}</a>
      <a href="#geschichte">Geschichte</a>
    </nav>

    <article v-for="(t, i) in topics" :id="t.id" :key="t.id" class="about-topic reveal" :class="{ 'has-image': t.image }">
      <span class="about-num" aria-hidden="true">{{ i + 1 }}</span>
      <div class="about-text">
        <span class="eyebrow">{{ t.short }}</span>
        <h2>{{ t.title }}</h2>
        <p v-for="(p, j) in t.text" :key="j">{{ p }}</p>
        <blockquote v-if="t.quote">{{ t.quote }}<small>{{ t.quoteSource }}</small></blockquote>
      </div>
      <figure v-if="t.image && !missing[t.image]" class="about-figure">
        <img :src="t.image" :alt="t.imageCaption" loading="lazy" @error="missing[t.image] = true" />
        <figcaption>{{ t.imageCaption }}</figcaption>
      </figure>
    </article>

    <p class="about-source reveal">
      Quelle: <a href="https://kopten.de/en/about.html" target="_blank" rel="noopener noreferrer">kopten.de – Die Kopten und die Koptische Kirche</a>
      (Koptisch-Orthodoxe Kirche in Deutschland), eigene Zusammenfassung.
    </p>

    <!-- KOPTISCHE GESCHICHTE -->
    <div id="geschichte" class="history reveal">
      <div class="section-heading">
        <div>
          <span class="eyebrow">Koptische Geschichte</span>
          <h2>Zwei Jahrtausende <em>Glaube</em></h2>
        </div>
        <figure v-if="!missing[historyImage]" class="about-figure history-figure">
          <img :src="historyImage" alt="Markuskathedrale in Kairo" loading="lazy" @error="missing[historyImage] = true" />
        </figure>
      </div>
      <ol class="timeline">
        <li v-for="h in history" :key="h.when">
          <span class="timeline-when">{{ h.when }}</span>
          <div><h3>{{ h.title }}</h3><p>{{ h.text }}</p></div>
        </li>
      </ol>
      <p class="about-source">
        Quelle: <a href="https://copticorthodox.church/en/coptic-church/coptic-history/" target="_blank" rel="noopener noreferrer">copticorthodox.church – Coptic History</a>
        (Koptisch-Orthodoxe Kirche), eigene Zusammenfassung.
      </p>
    </div>

    <div class="info-panel about-end reveal">
      <span class="eyebrow">Hier bei uns</span>
      <h3>Koptisch-Orthodox in Baden-Württemberg</h3>
      <p>
        Auch in Deutschland leben heute viele Koptisch-Orthodoxe Christen. Unsere Gemeinden in Stuttgart,
        Ulm und Tuttlingen gehören zur Koptisch-Orthodoxen Kirche in Deutschland und feiern die
        Göttliche Liturgie in der Tradition des heiligen Markus. Sie sind herzlich eingeladen.
      </p>
      <div class="about-actions">
        <RouterLink class="btn btn-dark" to="/veranstaltungen">Gottesdienste &amp; Termine</RouterLink>
        <a class="text-link light-link" href="https://kopten.de/kopten-und-kirche.html" target="_blank" rel="noopener noreferrer">Mehr auf kopten.de ↗</a>
      </div>
    </div>
  </section>
</template>

<script setup>
import { reactive } from 'vue'
import { useScrollReveal } from '../composables/useScrollReveal'
useScrollReveal()

// Bilder liegen unter public/images/about/. Fehlt eine Datei, wird das Bild einfach ausgeblendet.
const missing = reactive({})
const historyImage = '/images/about/markuskathedrale.jpg'

// Eigene Texte. Inhaltliche Grundlage: https://kopten.de/en/about.html
const topics = [
  {
    id: 'aegypter', short: 'Ursprung',
    title: 'Die Nachfahren der alten Ägypter',
    text: [
      'Die Kopten sind die ursprünglichen Bewohner Ägyptens und führen ihre Herkunft auf die Menschen der Pharaonenzeit zurück.',
      'Schon der Name erzählt davon: „Kopte“ und „Ägypten“ gehen beide auf den altägyptischen Namen eines Ptah-Tempels zurück, das „Haus der Seele des Ptah“. Über das Griechische wurde daraus der Name des Landes und seiner Menschen.',
    ],
  },
  {
    id: 'markus', short: 'Heiliger Markus',
    image: '/images/about/heiliger-markus.jpg', imageCaption: 'Ikone des heiligen Markus',
    title: 'Gegründet vom heiligen Markus',
    text: [
      'Der Apostel und Evangelist Markus brachte das Evangelium nach Alexandria und gründete dort um das Jahr 42 die Kirche. Er gilt als ihr erster Patriarch.',
      'Damit gehört die Koptisch-Orthodoxe Kirche zu den ältesten Kirchen der Christenheit. Gemeinsam mit der Armenischen, Syrischen, Äthiopischen, Eritreischen und Indischen (Malankara-)Kirche bildet sie die Familie der Orientalisch-Orthodoxen Kirchen.',
    ],
  },
  {
    id: 'heilige-familie', short: 'Heilige Familie',
    image: '/images/about/heilige-familie.jpg', imageCaption: 'Die Heilige Familie in Ägypten',
    title: 'Zuflucht der Heiligen Familie',
    text: [
      'Auf der Flucht vor Herodes fand die Heilige Familie in Ägypten Zuflucht (Matthäus 2,13–15). Der Überlieferung nach blieb sie etwa dreieinhalb Jahre im Land.',
      'Viele Orte ihres Weges werden bis heute verehrt, etwa die Krypta der Kirche Abu Serga in Alt-Kairo oder das Kloster Al-Muharraq in Oberägypten.',
    ],
    quote: '„Gesegnet ist Ägypten, mein Volk.“',
    quoteSource: 'Jesaja 19,25',
  },
  {
    id: 'moenchtum', short: 'Mönchtum',
    image: '/images/about/antonius.jpg', imageCaption: 'Der heilige Antonius der Große',
    title: 'Die Wiege des christlichen Mönchtums',
    text: [
      'Das christliche Mönchtum hat seinen Ursprung in der ägyptischen Wüste. Der heilige Antonius der Große (251–356) gilt als Vater aller Mönche. Der heilige Pachomius (292–348) gründete um 320 in Oberägypten die erste Klostergemeinschaft.',
      'Bis heute leben Mönche in den alten Klöstern, etwa im Antonius- und im Paulus-Kloster oder im Makarius- und im Syrerkloster im Wadi Natrun.',
    ],
  },
  {
    id: 'maertyrer', short: 'Märtyrer',
    title: 'Die Kirche der Märtyrer',
    text: [
      'Die Kopten haben ihren Glauben oft unter Verfolgung bewahrt. Der koptische Kalender beginnt deshalb mit dem Jahr 284, als Diokletian Kaiser wurde und eine der schwersten Christenverfolgungen begann – die „Ära der Märtyrer“. Das koptische Neujahrsfest Neyrouz erinnert jedes Jahr daran.',
      'Auch in unserer Zeit gibt es koptische Märtyrer: Die 21 Christen, die 2015 in Libyen ermordet wurden, hat Papst Tawadros II. heiliggesprochen.',
    ],
    image: '/images/icons/neyrouz.jpg',
    imageCaption: 'Ikone zum Neyrouz-Fest',
  },
  {
    id: 'sprache-kunst', short: 'Sprache & Kunst',
    title: 'Koptische Sprache und Kunst',
    text: [
      'Das Koptische ist die letzte Entwicklungsstufe der altägyptischen Sprache und wird bis heute in der Liturgie gesungen und gebetet. Geschrieben wird es mit dem griechischen Alphabet und sieben zusätzlichen Zeichen aus dem Demotischen.',
      'Koptische Ikonen sind schlicht und voller Symbolik. Typisch sind die großen, offenen Augen der Heiligen – ein Zeichen geistlicher Wachheit.',
    ],
    image: '/images/icons/st-georg.jpg',
    imageCaption: 'Koptische Ikone des heiligen Georg',
  },
  {
    id: 'papst', short: 'Unser Papst',
    image: '/images/about/papst-tawadros.jpg', imageCaption: 'Papst Tawadros II.',
    title: 'Papst Tawadros II.',
    text: [
      'Seit November 2012 leitet Papst Tawadros II. als 118. Nachfolger des heiligen Markus die Koptisch-Orthodoxe Kirche. Er ist Papst von Alexandria und Patriarch des Stuhls des heiligen Markus.',
      'Weltweit gehören nach Angaben der Kirche rund 15 Millionen Gläubige zu ihr – in Ägypten und in vielen Ländern der Welt, auch in Deutschland. Papst Tawadros II. setzt sich besonders für den Dialog mit anderen Kirchen ein.',
    ],
  },
]

// Eigene Texte. Inhaltliche Grundlage: https://copticorthodox.church/en/coptic-church/coptic-history/
const history = [
  { when: 'um 43–68', title: 'Der heilige Markus in Alexandria',
    text: 'Markus verkündet in Alexandria das Evangelium, weiht Anianus zum Bischof und stirbt 68 als Märtyrer. Seine Nachfolger bilden bis heute eine ununterbrochene Reihe von Patriarchen.' },
  { when: '2.–3. Jh.', title: 'Die Theologenschule von Alexandria',
    text: 'Lehrer wie Pantaenus, Klemens von Alexandria und Origenes machen die Schule zu einem geistigen Zentrum der frühen Kirche. Mit Heraklas trägt erstmals ein Patriarch von Alexandria den Titel „Papst“.' },
  { when: '284–313', title: 'Die Zeit der Märtyrer',
    text: 'Unter Kaiser Diokletian leiden die Christen Ägyptens schwere Verfolgung. Mit seinem Regierungsantritt 284 beginnt der koptische Kalender. Erst das Mailänder Edikt von 313 bringt Religionsfreiheit.' },
  { when: '4. Jh.', title: 'Mönchtum in der Wüste',
    text: 'Antonius, Pachomius und Makarius prägen das Leben in der Wüste. Von Ägypten aus verbreitet sich das christliche Mönchtum in die ganze Welt.' },
  { when: '325–431', title: 'Verteidiger des Glaubens',
    text: 'Auf dem Konzil von Nicäa (325) tritt der junge Diakon Athanasius für das Bekenntnis zur Gottheit Christi ein; später ist er Papst von Alexandria. Papst Kyrill I. prägt das Konzil von Ephesus (431).' },
  { when: '451', title: 'Das Konzil von Chalcedon',
    text: 'Die Koptische Kirche erkennt die Beschlüsse von Chalcedon nicht an; Papst Dioskur wird abgesetzt und verbannt. Seitdem geht sie gemeinsam mit den Orientalisch-Orthodoxen Kirchen einen eigenen Weg.' },
  { when: 'ab 641', title: 'Unter arabischer Herrschaft',
    text: 'Mit der arabischen Eroberung Ägyptens beginnt eine lange Zeit wechselnder Herrscher. Die Kopten bewahren über viele Jahrhunderte ihren Glauben, ihre Sprache und ihre Liturgie.' },
  { when: '1854–1861', title: 'Aufbruch und Bildung',
    text: 'Papst Kyrill IV., der „Vater der Reform“, gründet Schulen – auch für Mädchen – und holt eine der ersten Druckerpressen nach Ägypten.' },
  { when: '1959–2012', title: 'Erneuerung und Weltkirche',
    text: 'Unter Papst Kyrill VI. kehren 1968 Reliquien des heiligen Markus nach Kairo zurück, die neue Markuskathedrale entsteht. Unter ihm und Papst Shenouda III. wachsen Gemeinden in Europa, Amerika und Australien.' },
  { when: 'seit 2012', title: 'Papst Tawadros II.',
    text: 'Als 118. Nachfolger des heiligen Markus begleitet Papst Tawadros II. die Kirche in Ägypten und in der weltweiten Diaspora – auch in Deutschland.' },
]
</script>
