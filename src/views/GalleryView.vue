<template>
  <section class="page-hero"><div class="wrap"><span class="eyebrow light">EINBLICKE & ERINNERUNGEN</span><h1>Unsere <em>Galerie</em></h1><p>Eindrücke aus unserer Kirche St. Georg in Stuttgart-Degerloch und aus der Koptisch-Orthodoxen Tradition.</p></div></section>
  <section class="wrap section">
    <div v-if="loading" class="notice">Galerie wird geladen …</div>
    <div class="gallery-grid">
      <figure v-for="item in images" :key="item.id"><img :src="item.url" :alt="item.title || 'Einblick in das Gemeindeleben'" loading="lazy"><figcaption>{{ item.title || 'Aus unserem Gemeindeleben' }}</figcaption></figure>
      <figure v-for="item in placeholders" :key="item.file" class="gallery-placeholder">
        <IconImage :src="item.src" :title="item.caption" :ratio="item.ratio" />
        <figcaption>{{ item.caption }}</figcaption>
      </figure>
    </div>
  </section>
</template>
<script setup>
import { onMounted, ref } from 'vue'
import IconImage from '../components/IconImage.vue'
import { collection, getDocs, orderBy, query } from 'firebase/firestore'
import { db, firebaseConfigured } from '../firebase'
const images = ref([])
const loading = ref(true)
const placeholders = [
  // Nur Bilder, die wirklich unter public/images liegen. Neue Bilder hier ergänzen.
  // Eigene Fotos: St. Georg, Stuttgart-Degerloch
  { file: 'ikonostase.jpg', src: '/images/st-georg/ikonostase.jpg', ratio: '4 / 3', caption: 'Ikonostase mit der Ikone des heiligen Georg – St. Georg, Stuttgart-Degerloch' },
  { file: 'kirchenschiff.jpg', src: '/images/st-georg/kirchenschiff.jpg', ratio: '4 / 3', caption: 'Kirchenschiff – St. Georg, Stuttgart-Degerloch' },
  { file: 'aussen.jpg', src: '/images/st-georg/aussen.jpg', ratio: '4 / 3', caption: 'Unsere Kirche von außen – St. Georg, Stuttgart-Degerloch' },
  { file: 'aussen-strasse.jpg', src: '/images/st-georg/aussen-strasse.jpg', ratio: '4 / 3', caption: 'Blick von der Wurmlinger Straße – St. Georg, Stuttgart-Degerloch' },
  { file: 'regenbogen.jpg', src: '/images/st-georg/regenbogen.jpg', ratio: '4 / 3', caption: 'Regenbogen über St. Georg, Stuttgart-Degerloch' },
  { file: 'regenbogen-2.jpg', src: '/images/st-georg/regenbogen-2.jpg', ratio: '4 / 3', caption: 'Regenbogen über dem Glockenturm – St. Georg, Stuttgart-Degerloch' },
  // Symbolbilder aus einer koptischen Kirche in Ägypten – NICHT als unsere Kirchen ausgeben.
  { file: 'st-georg-interior.jpg', src: '/images/churches/st-georg-interior.jpg', ratio: '4 / 3', caption: 'Kuppel – koptische Kirche in Ägypten (Symbolbild)' },
  { file: 'hero-gemeinde.jpg', src: '/images/hero/hero-gemeinde.jpg', ratio: '4 / 3', caption: 'Ikonostase – koptische Kirche in Ägypten (Symbolbild)' },
  { file: 'gemeindefest.jpg', src: '/images/gallery/gemeindefest.jpg', ratio: '4 / 3', caption: 'Altarraum – koptische Kirche in Ägypten (Symbolbild)' },
]
onMounted(async () => {
  try {
    if (firebaseConfigured && db) {
      const q = query(collection(db, 'gallery'), orderBy('createdAt', 'desc'))
      images.value = (await getDocs(q)).docs.map(d => ({ id: d.id, ...d.data() }))
    }
  } catch (e) {
    console.warn('Galerie konnte nicht aus Firestore geladen werden:', e)
  } finally {
    loading.value = false
  }
})
</script>
