<script setup lang="ts">
import {
  Armchair, Backpack, Bird, BookOpen, BriefcaseBusiness, BusFront, CarFront, Cat, ClipboardCheck,
  CloudRain, CreditCard, Dog, DoorOpen, Dumbbell, Footprints, Glasses, GraduationCap, Hotel, KeyRound,
  Lamp, Landmark, LibraryBig, Mail, MailOpen, Milk, Monitor, PenLine, Plane, Presentation,
  Shirt, ShoppingBasket, Smartphone, Store, TrainFront, TreeDeciduous, Trees, Umbrella,
  Utensils, CalendarClock,
} from '@lucide/vue'
import type { Component } from 'vue'

defineProps<{ art: string }>()
const drawings: Record<string, Component> = {
  chair: Armchair, bag: Backpack, bird: Bird, book: BookOpen, interview: BriefcaseBusiness,
  bus: BusFront, car: CarFront, cat: Cat, exam: ClipboardCheck, rain: CloudRain, card: CreditCard,
  dog: Dog, door: DoorOpen, sport: Dumbbell, shoes: Footprints, glasses: Glasses, course: GraduationCap,
  hotel: Hotel, key: KeyRound, lamp: Lamp, museum: Landmark, library: LibraryBig, letter: Mail,
  email: MailOpen, milk: Milk, computer: Monitor, pen: PenLine, future: Plane, team: Presentation,
  coat: Shirt, market: ShoppingBasket, phone: Smartphone, store: Store, station: TrainFront,
  tree: TreeDeciduous, park: Trees, umbrella: Umbrella, restaurant: Utensils, shift: CalendarClock,
}
</script>

<template>
  <svg viewBox="0 0 100 100" fill="none" aria-hidden="true" stroke-linecap="round" stroke-linejoin="round">
    <g v-if="art === 'wave'" stroke="#eba027" stroke-width="2.5">
      <path fill="#ffca46" d="M26 67 10 39Q7 31 15 31L34 51 13 22Q10 14 19 15L42 40 27 13Q26 5 34 7L55 36 47 14Q47 7 55 11L73 43Q72 23 84 23Q91 24 86 33L84 59Q82 79 64 87Q43 96 26 67Z"/>
      <path fill="#ffda63" d="M73 43Q51 51 59 69"/>
      <path stroke="#27578a" stroke-width="4" d="M73 6q12 1 18 9M67 15q6 0 10 4M8 64q3 15 16 22m-4-18q3 7 8 9"/>
    </g>
    <g v-else-if="art === 'hello'">
      <path fill="#ff7758" d="M58 40h10a24 24 0 0 1 16 42l3 11-17-6H58a24 24 0 0 1 0-47"/>
      <path stroke="white" stroke-width="5" d="M54 60h24M54 70h13"/>
      <path fill="#2862d3" d="M39 15h6a30 30 0 0 1 0 60H31l-19 7 4-17A30 30 0 0 1 39 15"/>
      <path fill="#488cff" d="M38 10h7a30 30 0 0 1 0 60H31l-19 8 4-18A30 30 0 0 1 38 10"/>
      <path stroke="white" stroke-width="8" stroke-dasharray=".1 13" d="M27 41h30"/>
    </g>
    <g v-else-if="art === 'name'">
      <path stroke="#8b66cc" stroke-width="9" d="M28 6l22 31L72 6"/>
      <rect x="9" y="26" width="82" height="62" rx="10" fill="#aa84ee"/>
      <path fill="white" d="M15 40h70v35H15z"/>
      <circle cx="34" cy="52" r="8" fill="#ffad78"/>
      <path fill="#333a73" d="M25 53q-2-14 12-10 9 1 6 12l-7-7z"/>
      <path fill="#5589ef" d="M20 75q0-15 14-15t14 15z"/>
      <path stroke="#9985cb" stroke-width="5" d="M56 52h20M56 62h13"/>
      <path stroke="#503c93" stroke-width="5" d="M44 33h12"/>
    </g>
    <g v-else-if="art === 'coffee'">
      <ellipse cx="50" cy="79" rx="44" ry="9" fill="#db8653"/>
      <ellipse cx="50" cy="75" rx="44" ry="9" fill="#ffbd73"/>
      <path stroke="#dc6336" stroke-width="9" d="M72 43Q94 37 88 54Q84 63 68 62"/>
      <path fill="#f47e43" d="M13 37h63q-1 42-31 42T13 37"/>
      <ellipse cx="44.5" cy="37" rx="31.5" ry="10" fill="#fff6d9"/>
      <ellipse cx="44.5" cy="39" rx="26" ry="6" fill="#7a4029"/>
      <path stroke="#ac704f" stroke-width="4" d="M36 22c-8-8 5-9 0-15m17 15c-6-6 5-8 1-13"/>
      <path stroke="#ffbd71" stroke-width="5" d="M23 51q2 9 7 12"/>
    </g>
    <g v-else-if="art === 'basket'">
      <rect x="12" y="15" width="22" height="55" rx="11" transform="rotate(-22 23 42)" fill="#f8b74b"/>
      <path stroke="#fff2b8" stroke-width="5" d="m13 29 12-8m-7 19 11-8"/>
      <path fill="#55ac72" d="M56 47Q49 4 67 17Q74-2 81 20Q103 16 79 51Z"/>
      <circle cx="49" cy="38" r="15" fill="#fa6951"/>
      <path fill="#279884" d="M10 47h80L80 86H20Z"/>
      <path stroke="#62c8a4" stroke-width="11" d="M9 46H91"/>
      <path stroke="#145f61" stroke-width="6" d="M33 61v12m17-12v12m17-12v12M33 46l15-21M67 46 52 25"/>
    </g>
    <g v-else-if="art === 'clock'">
      <circle cx="50" cy="50" r="38" fill="white" stroke="#528df1" stroke-width="10"/>
      <path stroke="#283b65" stroke-width="6" d="M50 24v26l16 10"/>
      <circle cx="50" cy="50" r="6" fill="#ff6954"/>
    </g>
    <g v-else-if="art === 'map'">
      <path fill="#8ad6ad" d="m6 36 29-10 30 10 29-10v51L65 87 35 77 6 87Z"/>
      <path fill="#50b4ab" d="m35 26 30 10v51L35 77Z"/>
      <path stroke="white" stroke-width="6" d="M6 72 35 57l30 9 29-18"/>
      <path fill="#ff6150" d="M50 65Q6 9 50 9T50 65"/>
      <circle cx="50" cy="29" r="9" fill="white"/>
    </g>
    <g v-else-if="art === 'train'">
      <path stroke="#2f4969" stroke-width="7" d="M34 73 22 91m44-18 12 18M32 85h36"/>
      <rect x="17" y="9" width="66" height="68" rx="16" fill="#ffb636"/>
      <rect x="24" y="23" width="52" height="29" rx="7" fill="#2d568b"/>
      <path stroke="#fff" stroke-width="9" d="M32 64h2m32 0h2"/>
      <path stroke="#ffb636" stroke-width="4" d="M50 23v29"/>
    </g>
    <g v-else-if="art === 'home'">
      <path fill="#ffb663" d="M16 43 50 12l34 31v45H16Z"/>
      <path stroke="#da5442" stroke-width="10" d="M8 48 50 10l42 38"/>
      <path fill="#30537a" d="M29 56h19v32H29zm28 0h16v16H57z"/>
      <circle cx="50" cy="37" r="7" fill="#fff9df"/>
    </g>
    <g v-else-if="art === 'family'">
      <circle cx="29" cy="31" r="18" fill="#f5a16a"/><circle cx="71" cy="31" r="18" fill="#e4905b"/>
      <path fill="#435787" d="M10 34Q6-4 43 15l-4 8ZM52 35Q60-11 93 27L79 34 66 23Z"/>
      <path fill="#548af4" d="M4 80Q4 49 29 49T54 80Z"/>
      <path fill="#ef7962" d="M46 80Q46 49 71 49T96 80Z"/>
      <circle cx="50" cy="60" r="13" fill="#ffbc83"/>
      <path fill="#ffc436" d="M31 91Q32 71 50 71T69 91Z"/>
    </g>
    <g v-else-if="art === 'sun'">
      <path stroke="#f6a222" stroke-width="7" d="M50 7v8m0 70v8M7 50h8m70 0h8M19 19l6 6m50 50 6 6m-62 0 6-6m50-50 6-6"/>
      <circle cx="50" cy="50" r="27" fill="#ffc13e"/>
      <path stroke="#945422" stroke-width="4" d="M40 44v3m20-3v3M42 56q8 9 16 0"/>
    </g>
    <g v-else-if="art === 'health'">
      <rect x="34" y="13" width="32" height="29" rx="8" stroke="#435879" stroke-width="8"/>
      <rect x="7" y="27" width="86" height="59" rx="12" fill="#f56358"/>
      <path stroke="white" stroke-width="10" stroke-linecap="square" d="M50 45v24M38 57h24"/>
    </g>
    <g v-else-if="art === 'calendar'">
      <rect x="12" y="18" width="76" height="70" rx="8" fill="#fff" stroke="#f67958" stroke-width="5"/>
      <path fill="#f67958" d="M12 20h76v18H12z"/>
      <path stroke="#425283" stroke-width="8" d="M32 11v15M68 11v15"/>
      <path stroke="#21937b" stroke-width="8" d="m33 60 12 12 22-23"/>
    </g>
    <g v-else-if="art === 'bike'">
      <ellipse cx="50" cy="76" rx="49" ry="3" fill="#edb753" opacity=".38"/>
      <g stroke="#263d54" stroke-width="2.9" fill="#fffdf1">
        <circle cx="21" cy="58" r="18"/><circle cx="79" cy="58" r="18"/>
      </g>
      <path stroke="#d5dfd9" d="M5 58h32M21 42v32M10 47l22 22M10 69l22-22M63 58h32M79 42v32M68 47l22 22M68 69l22-22"/>
      <path stroke="#22717a" stroke-width="2.3" d="M4 48q17-23 35-1M62 48q10-16 28-7M6 36h23"/>
      <path stroke="#e74f39" stroke-width="3.6" d="M21 58 33 32l10 26H21m22 0q18 0 28-23M40 50q18 0 29-22m10 30L68 24"/>
      <path stroke="#293f56" stroke-width="2.3" d="M66 32q-11 3-1 13M33 32l-2-5m38-1-2-6h-8m-16 38 4 8h5"/>
      <path stroke="#985026" stroke-width="5" d="M26 27h11m20-7h4"/>
      <circle cx="43" cy="58" r="4" stroke="#28495e" stroke-width="2" fill="#fbc04c"/>
      <path stroke="#39855d" stroke-width="1.8" d="m81 32-5-13m6 14 3-19m-4 19 10-14"/>
      <path fill="#f05039" d="M73 14q4 5 6-1 4 8-2 9-6 1-4-8M88 14q3 4 7 0 1 8-5 8-4-1-2-8"/>
      <path fill="#ff9c20" d="M81 9q3 4 7-1 1 8-5 9-4-1-2-8"/>
      <path fill="#4a9e68" d="M82 29q-14 0-12-8 8 1 12 8 6-8 14-6-3 6-14 6"/>
      <path fill="#e39a47" stroke="#aa612c" d="M72 26h21l-3 10H75Z"/>
      <path stroke="#ffda84" stroke-width="1.4" d="M77 28l1 6m4-6v6m6-6-1 6"/>
    </g>
    <g v-else-if="art === 'moon'">
      <circle cx="50" cy="51" r="38" fill="#ffcf65"/>
      <circle cx="32" cy="42" r="9" fill="#efac40"/><circle cx="59" cy="69" r="11" fill="#efac40"/>
      <circle cx="63" cy="35" r="5" fill="#efac40"/>
      <path fill="#7986ec" d="M15 4l3 9 9 3-9 3-3 9-3-9-9-3 9-3ZM84 60l4 11 11 4-11 4-4 11-4-11-11-4 11-4Z"/>
    </g>
    <g v-else-if="art === 'flower'">
      <path stroke="#198364" stroke-width="7" d="M50 90V50"/>
      <path fill="#56b575" d="M50 90Q16 91 12 60Q45 61 50 90M50 90Q84 91 88 60Q55 61 50 90"/>
      <path fill="#ff5447" d="M19 11 39 24 50 5 61 24 81 11V32a31 31 0 1 1-62 0Z"/>
      <path fill="#dd383b" d="M24 49Q70 50 81 11V32Q76 81 24 49"/>
    </g>
    <g v-else-if="art === 'bed'">
      <path fill="#ffad79" d="M8 23h84v60H8z"/>
      <rect x="15" y="30" width="70" height="45" rx="8" fill="white"/>
      <path fill="#6689ec" d="M6 43h88v26H6z"/><path fill="#3567cd" d="M6 56h88v13H6z"/>
      <path stroke="#85422b" stroke-width="7" d="M10 66v20m80-20v20M10 70h80"/>
    </g>
    <g v-else-if="art === 'window'">
      <path fill="#a7e5ff" stroke="#976742" stroke-width="7" d="M15 10h70v75H15z"/>
      <circle cx="67" cy="28" r="10" fill="#ffbd34"/>
      <path fill="#6bb569" d="M19 76Q28 32 81 75v6H19"/>
      <path stroke="#976742" stroke-width="6" d="M50 10v72M16 45h65M8 87h84"/>
    </g>
    <g v-else-if="art === 'table'">
      <path stroke="#a45735" stroke-width="8" d="M15 43v40m16-47v33m38-33v33m16-26v40"/>
      <path fill="#ed9c50" d="M23 18h54L96 40H4Z"/><path fill="#c77540" d="M4 40h92v10H4z"/>
    </g>
    <g v-else-if="art === 'bridge'">
      <path fill="#ed7048" d="M3 72V39Q50 14 97 39V72H78C78 37 22 37 22 72Z"/>
      <path stroke="#674532" stroke-width="4" d="M3 35Q50 10 97 35M3 24Q50-1 97 24M12 21v9m20-15v9m36-9v9m20-3v9"/>
      <path stroke="#459bd6" stroke-width="7" d="M5 82q10-9 22 0t23 0 23 0 22 0"/>
    </g>
    <g v-else-if="art === 'water' || art === 'tea'">
      <path v-if="art === 'tea'" stroke="#af7d42" stroke-width="4" d="M37 23q-6-6 0-15M55 23q-6-6 0-15"/>
      <path fill="#dbf6ff" stroke="#6295b5" stroke-width="5" d="M17 29H83L75 89H25Z"/>
      <path :fill="art === 'tea' ? '#c77527' : '#31aeeb'" d="M23 45Q37 39 50 45T77 45L71 84H29Z"/>
      <path stroke="#fff" stroke-width="4" d="M35 52l3 21"/>
      <path v-if="art === 'tea'" stroke="#688b95" stroke-width="3" d="M59 60V25h21v20"/>
      <path v-if="art === 'tea'" fill="#62b547" d="M71 43h19v18H71Z"/>
    </g>
    <g v-else-if="art === 'bread'">
      <path fill="#e79839" d="M13 75Q-8 51 34 23T89 27Q110 51 68 76T13 75"/>
      <path stroke="#ffe19a" stroke-width="9" d="M18 42q10-2 18 14M35 26q10 0 18 14M55 16q10 0 18 13"/>
    </g>
    <g v-else-if="art === 'apple'">
      <path stroke="#864529" stroke-width="6" d="M50 31 45 9"/>
      <path fill="#4bb36f" d="M50 24Q58 3 81 11Q74 27 50 24"/>
      <path fill="#ed5148" d="M50 29C-2 0 3 103 50 88 97 103 102 0 50 29"/>
      <path stroke="#ffad8b" stroke-width="6" d="M26 49q0-10 10-11"/>
    </g>
    <g v-else-if="art === 'cheese'">
      <path fill="#ffdc65" d="M7 48 63 14Q88 18 93 48V79H7Z"/><path fill="#f9b63d" d="M7 48H93V79H7Z"/>
      <path stroke="#d88a23" stroke-width="12" stroke-dasharray=".1 28" d="M22 66H84M55 33h10"/>
    </g>
    <g v-else-if="art === 'egg'">
      <path fill="#fffcf4" stroke="#dfa463" stroke-width="5" d="M50 9C80 9 105 91 50 91S20 9 50 9"/>
      <circle cx="50" cy="58" r="20" fill="#ffbf2e"/>
    </g>
    <g v-else-if="art === 'gift'">
      <path stroke="#f59823" stroke-width="7" d="M50 34C0 33 35-10 50 34 65-10 100 33 50 34"/>
      <path fill="#ef5e51" d="M15 42h70v46H15z"/><path fill="#fc7960" d="M9 32h82v16H9z"/>
      <path fill="#ffce4d" d="M43 32h14v56H43z"/>
    </g>
    <g v-else-if="art === 'cake'">
      <path stroke="#466fc5" stroke-width="6" d="M31 39V25m19 14V25m19 14V25"/>
      <path stroke="#ffac2f" stroke-width="10" stroke-dasharray=".1 19" d="M31 15h40"/>
      <rect x="11" y="36" width="78" height="51" rx="10" fill="#f49372"/>
      <path stroke="#fff0c1" stroke-width="9" d="M15 66h70M16 47q7 7 14 0t14 0 14 0 14 0 12 0"/>
    </g>
    <g v-else-if="drawings[art]">
      <circle cx="50" cy="50" r="47" fill="var(--drawing, #567ff0)" opacity=".14"/>
      <component :is="drawings[art]" x="15" y="15" :size="70" color="var(--drawing, #567ff0)" :stroke-width="2" />
    </g>
  </svg>
</template>
