<script setup lang="ts">
defineProps<{ art: string }>()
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
  </svg>
</template>
