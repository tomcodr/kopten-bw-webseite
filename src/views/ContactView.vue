<template><section class="page-hero"><div class="wrap"><span class="eyebrow light">WIR SIND GERNE FÜR SIE DA</span><h1>Nehmen Sie <em>Kontakt auf</em></h1><p>Sie haben Fragen oder möchten uns besuchen? Schreiben Sie uns.</p></div></section><section class="wrap section contact-layout"><div class="contact-info"><span class="eyebrow">KONTAKT & ANFAHRT</span><h2>Wir freuen uns,<br><em>von Ihnen zu hören.</em></h2><p>Ob Fragen zu Gottesdiensten, unserer Gemeinde oder einfach ein erstes Kennenlernen – wir helfen Ihnen gerne weiter.</p><div class="contact-item"><span>⌖</span><div><b>Adresse</b><p>St. Georg Koptisch-Orthodoxe Kirche<br>Wurmlinger Str. 49<br>70597 Stuttgart</p><a href="https://maps.google.com/?q=Wurmlinger+Strasse+49+70597+Stuttgart" target="_blank" rel="noreferrer">Route planen ↗</a></div></div><div class="contact-item"><span>☎</span><div><b>Ansprechpartner</b><p>Pater Johannes Ghali<br><a href="tel:+4915117374791">+49 1511 7374791</a></p></div></div><div class="contact-item"><span>✉</span><div><b>E-Mail</b><p><a href="mailto:info@kopten-bw.de">info@kopten-bw.de</a></p></div></div><div class="contact-item"><span>◎</span><div><b>Instagram</b><p><a href="https://www.instagram.com/koptischekirche_stuttgart/" target="_blank" rel="noopener noreferrer">@koptischekirche_stuttgart ↗</a></p></div></div></div>
<form class="contact-form" @submit.prevent="submit"><h2>Schreiben Sie uns</h2><p class="muted">Alle mit * markierten Felder sind erforderlich.</p><label>Ihr Name *<input v-model.trim="form.name" required maxlength="100" autocomplete="name" placeholder="Vor- und Nachname"></label><label>E-Mail-Adresse *<input v-model.trim="form.email" required type="email" maxlength="254" autocomplete="email" placeholder="name@beispiel.de"></label><label>Betreff<input v-model.trim="form.subject" maxlength="150" placeholder="Worum geht es?"></label><label>Ihre Nachricht *<textarea v-model.trim="form.message" required maxlength="5000" rows="5" placeholder="Wie können wir Ihnen helfen?"></textarea></label><label class="consent"><input type="checkbox" v-model="form.consent" required> Ich stimme zu, dass meine Angaben zur Bearbeitung meiner Anfrage verarbeitet werden. *</label><div class="hp-field" aria-hidden="true"><label>Webseite<input v-model="form.website" type="text" tabindex="-1" autocomplete="off"></label></div><button class="btn btn-dark" :disabled="sending">{{sending?'Wird gesendet …':'Nachricht sicher senden →'}}</button><p v-if="status" class="form-status" role="status">{{status}}</p><p class="privacy-note">Bitte senden Sie über dieses Formular keine vertraulichen oder besonders sensiblen Informationen.</p></form></section></template>
<script setup>
import { reactive, ref } from 'vue'
// Versand über public/formular-senden.php auf dem IONOS-Webspace → E-Mail an info@kopten-bw.de
const empty = () => ({ name: '', email: '', subject: '', message: '', consent: false, website: '' })
const form = reactive(empty())
const sending = ref(false), status = ref('')
let startedAt = Date.now()
async function submit() {
  status.value = ''
  if (!form.consent) return (status.value = 'Bitte bestätigen Sie die Datenschutzhinweise.')
  sending.value = true
  try {
    const res = await fetch('/formular-senden.php', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ...form, startedAt }) })
    const out = await res.json().catch(() => ({}))
    if (!res.ok || !out.ok) throw new Error(out.message || '')
    status.value = 'Vielen Dank! Ihre Nachricht wurde gesendet. Wir melden uns so bald wie möglich.'
    Object.assign(form, empty())
    startedAt = Date.now()
  } catch (e) {
    status.value = (e.message || 'Die Nachricht konnte gerade nicht gesendet werden.') + ' Sie erreichen uns auch direkt per E-Mail an info@kopten-bw.de.'
  } finally {
    sending.value = false
  }
}
</script>
