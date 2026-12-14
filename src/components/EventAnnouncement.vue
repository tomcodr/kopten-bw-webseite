<script setup>
import { currentEvent as event, eventVisible as visible } from '../currentEvent'

const ics = [
  'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Kopten BW//DE', 'BEGIN:VEVENT',
  `UID:weihnachtsmarkt-2026@kopten-bw`, `DTSTART;TZID=Europe/Berlin:${event.start}`, `DTEND;TZID=Europe/Berlin:${event.end}`,
  `SUMMARY:${event.title}`, `LOCATION:${event.place}\\, ${event.address.replace(',', '\\,')}`,
  'END:VEVENT', 'END:VCALENDAR',
].join('\r\n')
const icsHref = `data:text/calendar;charset=utf-8,${encodeURIComponent(ics)}`
</script>

<template>
  <section v-if="visible" id="einladung" class="event-highlight">
    <div class="wrap">
      <article class="event-card">
        <a class="event-flyer" :href="event.flyer" target="_blank" rel="noopener" aria-label="Flyer in voller Größe öffnen">
          <img :src="event.flyer" :alt="`Flyer: ${event.title}, ${event.dateText}`" />
          <span>Flyer ansehen ↗</span>
        </a>
        <div class="event-content">
          <span class="eyebrow">{{ event.label }}</span>
          <h2>{{ event.title }}</h2>
          <div class="event-when">
            <div class="next-date"><b>{{ event.day }}</b><span>{{ event.month }}</span></div>
            <div>
              <b>{{ event.weekday }}, {{ event.dateText }} · {{ event.time }}</b>
              <span>{{ event.place }}<br />{{ event.address }}</span>
            </div>
          </div>
          <ul class="event-items">
            <li v-for="item in event.items" :key="item">{{ item }}</li>
          </ul>
          <p class="event-welcome">Wir freuen uns auf Sie!</p>
          <div class="event-actions">
            <a class="btn btn-dark" :href="event.route" target="_blank" rel="noopener noreferrer">Route planen ↗</a>
            <a class="text-link" :href="icsHref" download="weihnachtsmarkt-st-georg.ics">In den Kalender eintragen</a>
          </div>
        </div>
      </article>
    </div>
  </section>
</template>
