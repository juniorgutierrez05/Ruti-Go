# Ruta Atlántico — Design Reference

This file contains the complete HTML source code for every screen of the app, exported from Google Stitch.

**HOW TO USE THIS FILE:**
- Before implementing any screen, find its section below and read the HTML carefully
- Translate TailwindCSS web classes to NativeWind/React Native equivalents
- Replicate layouts, colors, spacing, and interactions as faithfully as possible
- All images use remote URLs from `lh3.googleusercontent.com` — use them directly in Image components

---

## DESIGN SYSTEM SUMMARY

### Colors
- `primary`: #359EFF (Blue — main brand)
- `accent-red`: #FF3B30 (Red — FAB, favorites, alerts)
- `accent-yellow`: #FAC638 / #FFCC00 (Yellow — ratings, badges)
- `atlantico-blue`: #003893 (Institutional blue)
- `background-light`: #F5F7F8
- `background-dark`: #0F1923
- Admin primary: #3D9CF5
- Admin dark bg: #101922
- Natural category primary: #2D6A4F
- Gastronomy primary: #FFB800

### Typography
- Font: Space Grotesk (300, 400, 500, 600, 700)
- Subtag: "Smart Tourism" — uppercase, tracking-[0.2em]

### Border Radius
- Default: 16px | lg: 32px | xl: 48px | full: 9999px

### Bottom Tab Bar Pattern (ALL main screens)
- 5 tabs: Home, Explore, [FAB Center], Favorites, Settings
- Center FAB: w-14 h-14, bg-accent-red, rounded-full, map icon (white), elevated -mt-10, border-4 border-white, shadow-lg shadow-accent-red/40

---

## SCREEN INDEX

1. Splash / Loading
2. Google OAuth Sheet
3. Register Form
4. Login
5. Apple OAuth Sheet
6. Home
7. Drawer Menu (open state)
8. Category — Natural Tourism
9. Category — Gastronomy
10. Settings
11. Favorites
12. Explore by Municipality
13. Login Screen (full)
14. Near Me (Map + List)
15. Popular Routes
16. Interactive Map / GeoGuide
17. Attraction Detail
18. Admin — Dashboard (Content Management)
19. Admin — Municipalities
20. Admin — Routes
21. Admin — Attractions
22. Admin — Gallery
23. Admin — Integral Management
24. Admin — Add Attraction
25. Admin — Add Event
26. Admin — Add Restaurant
27. Admin — User Management
28. Admin — User Support
29. Admin — Business Validation
30. Admin — System Settings

---

## SCREEN 1 — Splash / Loading

**Title:** Cargando Tu Ruta...
**Notes:** Full screen background image (Muelle Puerto Colombia), dark overlay, centered logo (white rounded-3xl box with route icon), app name with accent-yellow highlight, animated spinner (spin-slow), progress bar at bottom (1/3 filled yellow), pulse-glow animation on logo.

```html
<!DOCTYPE html>
<html class="" lang="es"><head>
<meta charset="utf-8"/>
<meta content="width=device-width, initial-scale=1.0" name="viewport"/>
<title>Cargando Tu Ruta...</title>
<script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
<link href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500;600;700&display=swap" rel="stylesheet"/>
<script id="tailwind-config">
tailwind.config = {darkMode:"class",theme:{extend:{colors:{primary:"#359EFF","accent-red":"#ff3b30","accent-yellow":"#ffcc00","background-light":"#f5f7f8","background-dark":"#0f1923"},fontFamily:{display:"Space Grotesk"},borderRadius:{DEFAULT:"1rem",lg:"2rem",xl:"3rem",full:"9999px"}}}};
</script>
<style type="text/tailwindcss">
@keyframes pulse-glow {0%,100%{filter:drop-shadow(0 0 15px rgba(53,158,255,0.4));}50%{filter:drop-shadow(0 0 30px rgba(53,158,255,0.8));}}
.pulse-glow{animation:pulse-glow 3s ease-in-out infinite;}
@keyframes spin-slow{from{transform:rotate(0deg);}to{transform:rotate(360deg);}}
.spin-slow{animation:spin-slow 1.5s linear infinite;}
</style>
</head>
<body class="font-display overflow-hidden">
<div class="relative h-screen w-full flex flex-col items-center justify-center bg-slate-900">
<div class="absolute inset-0 z-0">
<img alt="Muelle de Puerto Colombia al atardecer" class="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDFhGFdp60W0x3qOQrxzOg93HKbvKuLXl6VETFi83dVdZvnvnF5KKBP4QN0eavqI0icq4eaX_GyEzjXMSjg4PQpL4XHpQlr-2sl2dreWaI8FvNr_g14GGbF-Nabr835cZSSqLLzPF6cuFNEzDa3hhzsoYUiTuxS4RCgbyMrDzvIP2mPsrpG7eof_G7ShpEzF9zyheffW3E6EtQZORQMZ5QDV8TINGO9PigyKlX_JOq5ataLBUXGOtHtLBMhIDN7bzrBENbM0scKwg"/>
<div class="absolute inset-0 bg-black/40 bg-gradient-to-b from-black/20 via-transparent to-black/60"></div>
</div>
<div class="relative z-10 flex flex-col items-center justify-center w-full px-8 text-center">
<div class="mb-12 pulse-glow">
<div class="flex flex-col items-center">
<div class="w-24 h-24 bg-white rounded-3xl flex items-center justify-center mb-4 shadow-2xl">
<span class="material-symbols-outlined text-6xl text-primary font-bold">route</span>
</div>
<h1 class="text-white text-3xl font-extrabold tracking-tighter uppercase">Ruta <span class="text-accent-yellow">Atlántico</span></h1>
</div>
</div>
<div class="flex flex-col items-center gap-6 mt-20">
<div class="relative w-14 h-14 flex items-center justify-center">
<div class="absolute inset-0 rounded-full border-4 border-white/20"></div>
<div class="absolute inset-0 rounded-full border-4 border-t-accent-yellow border-r-transparent border-b-transparent border-l-transparent spin-slow"></div>
</div>
<p class="text-white text-lg font-bold tracking-wide">Preparando tu ruta...</p>
</div>
</div>
<div class="absolute bottom-10 left-0 right-0 flex justify-center px-10">
<div class="w-full max-w-xs flex items-center gap-2">
<div class="h-1 bg-white/30 flex-1 rounded-full overflow-hidden">
<div class="h-full bg-accent-yellow w-1/3 rounded-full"></div>
</div>
</div>
</div>
<div class="absolute bottom-2 w-32 h-1.5 bg-white/20 rounded-full left-1/2 -translate-x-1/2"></div>
</div>
</body></html>
```

---

## SCREEN 2 — Google OAuth Sheet

**Title:** Registro con Google - Ruta Atlántico
**Notes:** Bottom sheet modal on blurred background. Shows Google logo, app access request text, user profile card (avatar + name + email), "Continúa como Juan" primary button, "Cancelar" text button in accent-red. Privacy policy links at bottom.

```html
<!DOCTYPE html>
<html lang="es"><head>
<meta charset="utf-8"/>
<meta content="width=device-width, initial-scale=1.0" name="viewport"/>
<title>Registro con Google - Ruta Atlántico</title>
<script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
<link href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500;600;700&display=swap" rel="stylesheet"/>
<script id="tailwind-config">
tailwind.config={darkMode:"class",theme:{extend:{colors:{primary:"#359EFF","accent-red":"#ff3b30","accent-yellow":"#ffcc00","background-light":"#f5f7f8","background-dark":"#0f1923"},fontFamily:{display:"Space Grotesk"},borderRadius:{DEFAULT:"1rem",lg:"2rem",xl:"3rem",full:"9999px"}}}};
</script>
</head>
<body class="bg-slate-200 dark:bg-black font-display flex items-end justify-center">
<div class="fixed inset-0 bg-background-light dark:bg-background-dark px-6 pb-12 pt-16 blur-sm opacity-50">
<div class="mt-8 mb-10 text-center">
<div class="inline-flex items-center justify-center p-4 bg-accent-red/10 rounded-3xl mb-4 text-accent-red">
<span class="material-symbols-outlined text-4xl fill-1">map</span>
</div>
<h1 class="text-3xl font-bold tracking-tight dark:text-white">Crear Cuenta</h1>
</div>
</div>
<div class="fixed inset-0 bg-black/40 z-10"></div>
<div class="relative z-20 w-full max-w-md bg-white dark:bg-slate-900 rounded-t-[2.5rem] shadow-2xl px-8 pb-12 pt-4 flex flex-col items-center">
<div class="w-10 h-1.5 bg-slate-300 dark:bg-slate-700 rounded-full mb-8"></div>
<div class="mb-8">
<svg class="w-10 h-10" viewBox="0 0 24 24">
<path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"></path>
<path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"></path>
<path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05"></path>
<path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"></path>
</svg>
</div>
<h2 class="text-xl font-bold text-slate-900 dark:text-white mb-2 text-center leading-tight">Acceder a "Ruta Atlántico"</h2>
<p class="text-slate-500 dark:text-slate-400 text-sm text-center mb-8 px-4">Para continuar, Google compartirá tu nombre, dirección de correo electrónico y foto de perfil con Ruta Atlántico.</p>
<div class="w-full bg-slate-50 dark:bg-slate-800/50 rounded-2xl p-4 flex items-center gap-4 border border-slate-100 dark:border-slate-800 mb-10">
<div class="relative">
<img alt="Profile" class="w-14 h-14 rounded-full object-cover border-2 border-white dark:border-slate-700 shadow-sm" src="https://lh3.googleusercontent.com/aida-public/AB6AXuChJdubtoMYSkgnFatX38hJUIp01dci4Tn1ApV0qkjqanmBp_xhvQqXvYdA568DOFOwRAguYhTwkTDjp9SrL23FPCLl-0JnzedShiBRa7YpOCM_NbLFEp4xkdlB3JHPHzbdDnE15uQdP-WozeOPJRw9bQ55DEN8t71a33T-zSzS2CfaZgnkmliUvFU_zNsQ8POLT9qRNpDNZqM9DplbMqRapMJKWWLz0GncQvkEU6ujngMSHMuHx1i9coFZjKPtEb9lzw5t4QjceQ"/>
</div>
<div class="flex flex-col overflow-hidden">
<span class="font-bold text-slate-900 dark:text-white truncate">Juan Pérez</span>
<span class="text-sm text-slate-500 dark:text-slate-400 truncate">juan.perez@gmail.com</span>
</div>
<span class="material-symbols-outlined ml-auto text-slate-400">expand_more</span>
</div>
<div class="w-full flex flex-col gap-3">
<button class="w-full h-14 bg-primary text-white font-bold rounded-2xl shadow-lg shadow-primary/20">Continúa como Juan</button>
<button class="w-full h-14 bg-transparent text-accent-red font-semibold rounded-2xl flex items-center justify-center">Cancelar</button>
</div>
<p class="mt-8 text-[11px] text-center text-slate-400 dark:text-slate-500 px-6 uppercase tracking-wider font-bold">Antes de usar esta app, puedes revisar la <span class="underline">política de privacidad</span> y los <span class="underline">términos de servicio</span> de Ruta Atlántico.</p>
</div>
</body></html>
```

---

## SCREEN 3 — Register Form

**Title:** Registro - Ruta Atlántico
**Notes:** Full scroll form. Back button top-left. Center: map icon (accent-red bg/10), "Crear Cuenta" title, subtitle. Form fields: Nombre Completo (person icon), Correo (mail icon), Contraseña (lock + visibility toggle), Confirmar Contraseña. Checkbox T&C. Large accent-red CTA button. Divider "O regístrate con". Google + Apple icon buttons. Link to login at bottom.

```html
<!DOCTYPE html>
<html lang="es"><head>
<meta charset="utf-8"/>
<meta content="width=device-width, initial-scale=1.0" name="viewport"/>
<title>Registro - Ruta Atlántico</title>
<script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
<link href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500;600;700&display=swap" rel="stylesheet"/>
<script id="tailwind-config">
tailwind.config={darkMode:"class",theme:{extend:{colors:{primary:"#359EFF","accent-red":"#ff3b30","accent-yellow":"#ffcc00","background-light":"#f5f7f8","background-dark":"#0f1923"},fontFamily:{display:"Space Grotesk"},borderRadius:{DEFAULT:"1rem",lg:"2rem",xl:"3rem",full:"9999px"}}}};
</script>
</head>
<body class="bg-background-light dark:bg-background-dark font-display text-slate-900 dark:text-white">
<div class="relative flex min-h-screen w-full flex-col px-6 pb-12 pt-16">
<div class="absolute top-8 left-4">
<button class="flex items-center justify-center h-10 w-10 rounded-full bg-white dark:bg-slate-800 shadow-sm">
<span class="material-symbols-outlined text-slate-900 dark:text-white">chevron_left</span>
</button>
</div>
<div class="mt-8 mb-10 text-center">
<div class="inline-flex items-center justify-center p-4 bg-accent-red/10 rounded-3xl mb-4">
<span class="material-symbols-outlined text-accent-red text-4xl fill-1">map</span>
</div>
<h1 class="text-3xl font-bold tracking-tight">Crear Cuenta</h1>
<p class="text-slate-500 dark:text-slate-400 mt-2">Únete a la aventura por el Atlántico</p>
</div>
<form class="flex flex-col gap-5">
<div class="flex flex-col gap-1.5">
<label class="text-xs font-bold uppercase tracking-wider text-slate-400 ml-1">Nombre Completo</label>
<div class="relative flex items-center">
<span class="material-symbols-outlined absolute left-4 text-slate-400 text-xl">person</span>
<input class="w-full h-14 pl-12 pr-4 bg-white dark:bg-slate-800 border-none rounded-2xl shadow-sm focus:ring-2 focus:ring-accent-red" placeholder="Ej. Juan Pérez" type="text"/>
</div>
</div>
<div class="flex flex-col gap-1.5">
<label class="text-xs font-bold uppercase tracking-wider text-slate-400 ml-1">Correo Electrónico</label>
<div class="relative flex items-center">
<span class="material-symbols-outlined absolute left-4 text-slate-400 text-xl">mail</span>
<input class="w-full h-14 pl-12 pr-4 bg-white dark:bg-slate-800 border-none rounded-2xl shadow-sm focus:ring-2 focus:ring-accent-red" placeholder="tu@correo.com" type="email"/>
</div>
</div>
<div class="flex flex-col gap-1.5">
<label class="text-xs font-bold uppercase tracking-wider text-slate-400 ml-1">Contraseña</label>
<div class="relative flex items-center">
<span class="material-symbols-outlined absolute left-4 text-slate-400 text-xl">lock</span>
<input class="w-full h-14 pl-12 pr-12 bg-white dark:bg-slate-800 border-none rounded-2xl shadow-sm focus:ring-2 focus:ring-accent-red" placeholder="••••••••" type="password"/>
<span class="material-symbols-outlined absolute right-4 text-slate-400 text-xl">visibility</span>
</div>
</div>
<div class="flex flex-col gap-1.5">
<label class="text-xs font-bold uppercase tracking-wider text-slate-400 ml-1">Confirmar Contraseña</label>
<div class="relative flex items-center">
<span class="material-symbols-outlined absolute left-4 text-slate-400 text-xl">verified_user</span>
<input class="w-full h-14 pl-12 pr-12 bg-white dark:bg-slate-800 border-none rounded-2xl shadow-sm focus:ring-2 focus:ring-accent-red" placeholder="••••••••" type="password"/>
</div>
</div>
<div class="flex items-start gap-3 mt-2 px-1">
<input class="h-5 w-5 rounded border-slate-300 text-accent-red focus:ring-accent-red mt-0.5" type="checkbox"/>
<label class="text-sm text-slate-500 dark:text-slate-400 leading-tight">Acepto los <span class="text-accent-red font-semibold">Términos y condiciones</span> y la Política de Privacidad.</label>
</div>
<button class="mt-4 w-full h-16 bg-accent-red text-white font-bold text-lg rounded-2xl shadow-xl shadow-accent-red/25">Crear Cuenta</button>
</form>
<div class="mt-8 flex flex-col items-center">
<div class="flex items-center gap-4 w-full mb-6">
<div class="h-px bg-slate-200 dark:bg-slate-800 flex-1"></div>
<span class="text-xs font-bold text-slate-400 uppercase tracking-widest">O regístrate con</span>
<div class="h-px bg-slate-200 dark:bg-slate-800 flex-1"></div>
</div>
<div class="flex gap-4">
<button class="w-16 h-14 bg-white dark:bg-slate-800 rounded-2xl shadow-sm flex items-center justify-center border border-slate-100">
<svg class="w-6 h-6" viewBox="0 0 24 24"><path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"></path><path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"></path><path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05"></path><path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"></path></svg>
</button>
<button class="w-16 h-14 bg-white dark:bg-slate-800 rounded-2xl shadow-sm flex items-center justify-center border border-slate-100">
<svg class="w-6 h-6 fill-slate-900 dark:fill-white" viewBox="0 0 24 24"><path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.08-.46-2.07-.48-3.2 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.1.77 1.22-.09 2.31-.8 3.89-.73 2.15.11 3.73 1.22 4.6 2.65-4.48 2.37-3.77 8.36 1.04 10.28H17.05zM12.03 7.25c-.14-2.8 2.22-5.12 4.79-5.25.32 2.94-2.73 5.34-4.79 5.25z"></path></svg>
</button>
</div>
</div>
<div class="mt-auto pt-10 text-center">
<p class="text-slate-500 dark:text-slate-400">¿Ya tienes cuenta? <a class="text-accent-red font-bold ml-1" href="#">Inicia sesión</a></p>
</div>
</div>
</body></html>
```

---

## SCREEN 4 — Login

**Title:** Iniciar Sesión - Ruta Atlántico
**Notes:** Back button (chevron_left + "primary" color). Logo area: layered rounded squares (primary/10 rotate-12, accent-red/10 -rotate-6), white box with route icon filled. "RUTA ATLÁNTICO" title + "Smart Tourism" subtitle. Email input (mail icon, border-2 border-slate-100, focus:border-primary). Password input (lock icon + visibility toggle, "¿Olvidaste tu contraseña?" link). Large primary CTA. Divider "O continúa con". 2-column Google + Apple buttons. Register link at bottom.

```html
<!DOCTYPE html>
<html lang="es"><head>
<meta charset="utf-8"/>
<meta content="width=device-width, initial-scale=1.0" name="viewport"/>
<title>Iniciar Sesión - Ruta Atlántico</title>
<script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
<link href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500;600;700&display=swap" rel="stylesheet"/>
<script id="tailwind-config">
tailwind.config={darkMode:"class",theme:{extend:{colors:{primary:"#359EFF","accent-red":"#ff3b30","accent-yellow":"#ffcc00","background-light":"#f5f7f8","background-dark":"#0f1923"},fontFamily:{display:"Space Grotesk"},borderRadius:{DEFAULT:"1rem",lg:"2rem",xl:"3rem",full:"9999px"}}}};
</script>
</head>
<body class="bg-background-light dark:bg-background-dark font-display text-slate-900 dark:text-white min-h-screen">
<div class="fixed inset-0 pointer-events-none" style="background-image:url('https://www.atlantico.gov.co/images/escudo_atlantico.png');background-repeat:no-repeat;background-position:center;background-size:80%;opacity:0.03;"></div>
<div class="relative flex flex-col min-h-screen px-6 pt-12 pb-8 max-w-md mx-auto">
<div class="absolute top-6 left-4">
<button class="flex items-center text-primary font-medium">
<span class="material-symbols-outlined text-3xl">chevron_left</span>
</button>
</div>
<div class="flex flex-col items-center justify-center mt-8 mb-12">
<div class="relative flex items-center justify-center w-24 h-24 mb-4">
<div class="absolute inset-0 bg-primary/10 rounded-3xl rotate-12"></div>
<div class="absolute inset-0 bg-accent-red/10 rounded-3xl -rotate-6"></div>
<div class="relative bg-white dark:bg-slate-800 p-4 rounded-3xl shadow-xl flex items-center justify-center">
<span class="material-symbols-outlined text-5xl text-primary" style="font-variation-settings:'FILL' 1">route</span>
</div>
</div>
<h1 class="text-2xl font-bold tracking-tight text-center">RUTA <span class="text-primary">ATLÁNTICO</span></h1>
<p class="text-xs text-slate-500 font-medium tracking-[0.2em] mt-1 uppercase">Smart Tourism</p>
</div>
<div class="flex-1 w-full space-y-6">
<div class="space-y-4">
<div class="space-y-1.5">
<label class="text-sm font-semibold ml-1 text-slate-700 dark:text-slate-300">Correo electrónico</label>
<div class="relative">
<span class="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">mail</span>
<input class="w-full h-14 pl-12 pr-4 bg-white dark:bg-slate-800 border-2 border-slate-100 dark:border-slate-700 rounded-2xl focus:border-primary placeholder:text-slate-400 text-base" placeholder="ejemplo@correo.com" type="email"/>
</div>
</div>
<div class="space-y-1.5">
<div class="flex justify-between items-center px-1">
<label class="text-sm font-semibold text-slate-700 dark:text-slate-300">Contraseña</label>
<button class="text-primary text-xs font-bold">¿Olvidaste tu contraseña?</button>
</div>
<div class="relative">
<span class="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">lock</span>
<input class="w-full h-14 pl-12 pr-12 bg-white dark:bg-slate-800 border-2 border-slate-100 dark:border-slate-700 rounded-2xl focus:border-primary placeholder:text-slate-400 text-base" placeholder="••••••••" type="password"/>
<button class="material-symbols-outlined absolute right-4 top-1/2 -translate-y-1/2 text-slate-400">visibility</button>
</div>
</div>
</div>
<button class="w-full h-14 bg-primary text-white font-bold rounded-2xl shadow-lg shadow-primary/30 text-lg mt-4">Iniciar Sesión</button>
<div class="relative py-4">
<div class="absolute inset-0 flex items-center"><div class="w-full border-t border-slate-200 dark:border-slate-700"></div></div>
<div class="relative flex justify-center text-xs uppercase">
<span class="bg-background-light dark:bg-background-dark px-4 text-slate-500 font-bold">O continúa con</span>
</div>
</div>
<div class="grid grid-cols-2 gap-4">
<button class="flex items-center justify-center h-14 bg-white dark:bg-slate-800 border-2 border-slate-100 dark:border-slate-700 rounded-2xl gap-2">
<svg class="w-5 h-5" viewBox="0 0 24 24"><path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"></path><path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"></path><path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05"></path><path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"></path></svg>
<span class="text-sm font-bold">Google</span>
</button>
<button class="flex items-center justify-center h-14 bg-white dark:bg-slate-800 border-2 border-slate-100 dark:border-slate-700 rounded-2xl gap-2">
<svg class="w-5 h-5 fill-current" viewBox="0 0 24 24"><path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.08-.46-2.07-.48-3.2 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.1.77 1.22-.09 2.31-.8 3.89-.73 2.15.11 3.73 1.22 4.6 2.65-4.48 2.37-3.77 8.36 1.04 10.28H17.05zM12.03 7.25c-.14-2.8 2.22-5.12 4.79-5.25.32 2.94-2.73 5.34-4.79 5.25z"></path></svg>
<span class="text-sm font-bold">Apple</span>
</button>
</div>
</div>
<div class="mt-auto pt-10 text-center">
<p class="text-slate-500 dark:text-slate-400">¿No tienes una cuenta?</p>
<button class="text-primary font-bold text-lg mt-1">Registrarse</button>
</div>
<div class="mx-auto w-32 h-1.5 bg-slate-200 dark:bg-slate-700 rounded-full mt-8"></div>
</div>
</body></html>
```

---

## SCREEN 5 — Apple OAuth Sheet

**Title:** Registro con Apple ID - Ruta Atlántico
**Notes:** Bottom sheet over blurred/dimmed register screen. Apple logo, "Crea una cuenta para Ruta Atlántico con tu ID de Apple", email shown. Two options list: "Compartir mi correo" (checkmark) / "Ocultar mi correo". Face ID icon + "Doble clic para continuar". Black "Continuar" button + blue "Cancelar" text. iOS home indicator at bottom.

```html
<!DOCTYPE html>
<html lang="es"><head>
<meta charset="utf-8"/>
<meta content="width=device-width, initial-scale=1.0" name="viewport"/>
<title>Registro con Apple ID - Ruta Atlántico</title>
<script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
<link href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500;600;700&display=swap" rel="stylesheet"/>
<script id="tailwind-config">
tailwind.config={darkMode:"class",theme:{extend:{colors:{primary:"#359EFF","accent-red":"#ff3b30","background-light":"#f5f7f8","background-dark":"#000000"},fontFamily:{display:"Space Grotesk"},borderRadius:{DEFAULT:"1rem",lg:"2rem",xl:"3rem",full:"9999px"}}}};
</script>
<style>.apple-sheet{border-top-left-radius:20px;border-top-right-radius:20px;box-shadow:0 -10px 40px rgba(0,0,0,0.1);}</style>
</head>
<body class="bg-slate-100 dark:bg-black font-display text-slate-900 dark:text-white overflow-hidden">
<div class="relative flex min-h-screen w-full flex-col px-6 pb-12 pt-16 opacity-50 pointer-events-none">
<div class="mt-8 mb-10 text-center">
<div class="inline-flex items-center justify-center p-4 bg-accent-red/10 rounded-3xl mb-4">
<span class="material-symbols-outlined text-accent-red text-4xl fill-1">map</span>
</div>
<h1 class="text-3xl font-bold tracking-tight">Crear Cuenta</h1>
</div>
<div class="flex flex-col gap-5">
<div class="h-14 w-full bg-white dark:bg-slate-800 rounded-2xl shadow-sm"></div>
<div class="h-14 w-full bg-white dark:bg-slate-800 rounded-2xl shadow-sm"></div>
<div class="h-14 w-full bg-white dark:bg-slate-800 rounded-2xl shadow-sm"></div>
<div class="h-16 w-full bg-accent-red/50 rounded-2xl"></div>
</div>
</div>
<div class="fixed inset-0 bg-black/40 z-40"></div>
<div class="fixed bottom-0 left-0 right-0 z-50 bg-white dark:bg-[#1c1c1e] apple-sheet pb-10">
<div class="w-12 h-1.5 bg-slate-300 dark:bg-slate-600 rounded-full mx-auto mt-3 mb-6"></div>
<div class="px-8 flex flex-col items-center">
<div class="mb-6">
<svg class="w-10 h-10 fill-black dark:fill-white" viewBox="0 0 24 24"><path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.08-.46-2.07-.48-3.2 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.1.77 1.22-.09 2.31-.8 3.89-.73 2.15.11 3.73 1.22 4.6 2.65-4.48 2.37-3.77 8.36 1.04 10.28H17.05zM12.03 7.25c-.14-2.8 2.22-5.12 4.79-5.25.32 2.94-2.73 5.34-4.79 5.25z"></path></svg>
</div>
<h2 class="text-xl font-semibold text-center leading-tight dark:text-white">Crea una cuenta para Ruta Atlántico con tu ID de Apple</h2>
<p class="text-sm text-slate-500 dark:text-slate-400 mt-1 mb-8">juan.perez@icloud.com</p>
<div class="w-full space-y-0.5 bg-slate-100 dark:bg-[#2c2c2e] rounded-xl overflow-hidden mb-8">
<button class="w-full flex items-center justify-between px-4 py-4 bg-white dark:bg-[#2c2c2e]">
<div class="flex flex-col items-start">
<span class="text-[17px] dark:text-white">Compartir mi correo</span>
<span class="text-xs text-slate-500">juan.perez@icloud.com</span>
</div>
<span class="material-symbols-outlined text-blue-500">check</span>
</button>
<div class="h-[0.5px] bg-slate-200 dark:bg-slate-700 mx-4"></div>
<button class="w-full flex items-center justify-between px-4 py-4 bg-white dark:bg-[#2c2c2e]">
<div class="flex flex-col items-start">
<span class="text-[17px] dark:text-white">Ocultar mi correo</span>
<span class="text-xs text-slate-500">Reenvía a tu bandeja de entrada</span>
</div>
</button>
</div>
<div class="flex flex-col items-center gap-4 w-full">
<div class="flex flex-col items-center gap-2">
<div class="w-14 h-14 rounded-full border-2 border-slate-200 dark:border-slate-700 flex items-center justify-center mb-2">
<span class="material-symbols-outlined text-4xl text-slate-400">face</span>
</div>
<span class="text-sm font-medium dark:text-slate-300">Doble clic para continuar</span>
</div>
<div class="w-full flex flex-col gap-3 mt-4">
<button class="w-full py-4 bg-black dark:bg-white dark:text-black text-white font-semibold rounded-xl">Continuar</button>
<button class="w-full py-2 text-blue-500 font-medium">Cancelar</button>
</div>
</div>
</div>
</div>
<div class="fixed bottom-1 left-1/2 -translate-x-1/2 w-32 h-1 bg-black dark:bg-white rounded-full z-[60]"></div>
</body></html>
```

---

## SCREEN 6 — Home

**Title:** Inicio - Ruta Atlántico
**Notes:** TopAppBar: menu icon left, "Ruta Atlántico" centered, avatar circle right (primary/20 bg, person icon, border-2 border-primary). Hero banner: full width, gradient overlay, "Destino Tropical" red badge, "Explora la magia del Atlántico" title (primary colored span), subtitle. Search bar: white card with search + tune icons. Categories horizontal scroll: "Cultural" (active=primary bg), Natural (forest), Gastronómico (restaurant/accent-red), Recreativo (beach_access/accent-yellow). "Rutas Recomendadas" section. Two route cards with image, rating badge, title, metadata (schedule/distance/location_on), stop indicators. Standard bottom tab bar.

```html
<!-- [FULL HOME HTML - see original document above - Screen titled "Inicio - Ruta Atlántico" with <title>Inicio - Ruta Atlántico</title>] -->
```

**KEY COMPONENTS TO REPLICATE:**
- TopAppBar with menu + title + avatar
- Hero: min-h-80, gradient overlay `rgba(0,0,0,0) 40% to rgba(16,34,23,0.9) 100%`
- "Destino Tropical" badge: bg-accent-red, text-white, text-[10px], uppercase, tracking-widest, rounded-full
- Search: h-14, rounded-xl, search icon left + tune icon right, shadow-xl
- Category chip active: bg-primary, text-background-dark; inactive: bg-white/dark bg-[#1a3324], border
- Route card: bg-white/dark bg-[#1a3324], rounded-xl, h-44 image, rating badge (bg-white/90, star icon accent-yellow), metadata row, stop circles (-space-x-2)
- Bottom tab: Home=primary, others=slate-400. FAB center: bg-accent-red, map icon

---

## SCREEN 7 — Drawer Menu (Open State)

**Title:** Menú Desplegado - Ruta Atlántico
**Notes:** Main content dimmed (brightness-[0.4]). Drawer: fixed left, w-[280px], bg-white/dark:bg-background-dark, shadow-2xl. Header: accent-red rounded-lg icon + "RUTA" (atlantico-blue) / "ATLÁNTICO" (accent-red). User card: avatar with accent-yellow border + green online dot, name + "Viajero Senior" label. Nav items with colored icons: Perfil (primary), Notificaciones (accent-yellow + badge "3" accent-red), Mis Rutas (bookmark/atlantico-blue), Pasaporte (military_tech/accent-red), Cerca de mí (near_me/primary), Eventos (event/accent-yellow). Divider. Soporte. Logout button: accent-red.

```html
<!-- [FULL DRAWER HTML - see original document above - Screen titled "Menú Desplegado - Ruta Atlántico"] -->
```

**KEY DRAWER STYLES:**
- Width: 280px, fixed left, translate-x-0 (open)
- Logo: size-10 bg-accent-red rounded-lg, route icon white
- User card: bg-slate-50/dark:bg-slate-800/50, rounded-2xl, avatar size-12 border-2 border-accent-yellow
- Online dot: size-3, bg-green-500, border-2 border-white
- Nav items: rounded-xl, hover:bg-slate-100
- Logout: w-full, bg-slate-100/dark:bg-white/5, text-accent-red

---

## SCREEN 8 — Category: Natural Tourism

**Title:** Turismo Natural - Ruta Atlántico
**Notes:** Custom primary: #2D6A4F (deep forest green), secondary: #359EFF. TopAppBar with back + share buttons. Hero: 320px height, Santuario de Luriza image, gradient from bottom, "Reserva Natural" + "Biodiverso" badges, large title + subtitle. Filter chips: Todo (active/primary), Senderismo (hiking), Cuerpos de Agua (water_drop/secondary), Miradores (visibility/orange). Section "Eco-Rutas Sugeridas" with potted_plant icon. Three eco-route cards (rounded-3xl): "Espejo de Luruaco" (eco badge, flight+psychology icons, Eco-Top label), "Volcán del Totumo" (volcano/orange, Wellness), "Reserva Los Límites" (difficulty: Media red badge). "Turista Responsable" banner: primary/10 bg, hand_gesture icon. Standard tab bar.

```html
<!-- [FULL NATURAL TOURISM HTML - see original document above - Screen titled "Turismo Natural - Ruta Atlántico"] -->
```

---

## SCREEN 9 — Category: Gastronomy

**Title:** Gastronomía - Ruta Atlántico
**Notes:** Custom primary: #FFB800, accent-red: #E63946, background-light: #FFFDF5. TopAppBar with back + favorite (accent-red heart). Hero: rounded-[2rem], "La Auténtica Arepa de Huevo" with "Plato Insignia" badge (accent-yellow). "Mapa de Sabores" section with "Ruta de la Butifarra" card (accent-yellow icon + location). "Festivales Próximos" horizontal scroll: Festival del Pastel (bg-accent-red card) + Festival de la Arepa (bg-accent-yellow card) with dates and "Ver detalles" buttons. "Imperdibles Locales" list: horizontal thumbnail cards with name, location, price range, star rating, category badge (Must Try=green, Popular=yellow, Fresco=blue). Custom tab bar (Comer active with restaurant icon).

```html
<!-- [FULL GASTRONOMY HTML - see original document above - Screen titled "Gastronomía - Ruta Atlántico"] -->
```

---

## SCREEN 10 — Settings

**Title:** Ajustes - Ruta Atlántico
**Notes:** Back button "← Inicio" in primary. "Ajustes" title centered (absolute). User profile card: avatar with edit button (primary circle), name + email + chevron. Three sections with iOS-style grouped lists (bg-white/dark bg-[#1a3324], rounded-2xl, dividers): "Cuenta y Preferencias" (Editar Perfil/person/primary, Notificaciones/bell/accent-red + "Activadas", Idioma/language/primary + "Español" bold). "Contenido y Mapas" (Mapas Offline/download/accent-red + subtitle, Reportar Ubicación/flag/primary + subtitle). "Información" (Privacidad/verified_user/slate, Sobre v2.4.0/info/slate). Red "Cerrar Sesión" button. Standard tab bar (settings=primary).

```html
<!-- [FULL SETTINGS HTML - see original document above - Screen titled "Ajustes - Ruta Atlántico"] -->
```

---

## SCREEN 11 — Favorites

**Title:** Mis Favoritos - Ruta Atlántico
**Notes:** Back arrow + "Mis Favoritos" + more_horiz. Segmented control: Rutas (active, bg-white/dark:bg-primary) / Lugares. Two route cards: "Ruta del Muelle Histórico" (heart icon top-right in white circle, "Histórico" badge primary, Empezar button primary) + "Usiacurí: El Pesebre" (same pattern, "Naturaleza" badge). Swipe hint text at bottom. Standard tab bar (favorites=primary).

```html
<!-- [FULL FAVORITES HTML - see original document above - Screen titled "Mis Favoritos - Ruta Atlántico"] -->
```

---

## SCREEN 12 — Explore by Municipality

**Title:** Explorar Rutas por Municipio
**Notes:** Custom primary: #FAC638 (yellow), dark bg: #231e0f. Filter chips: Todos (active/primary), Cerca de mí, Populares, Nuevas. "Municipios del Atlántico" heading + subtitle. 2-column grid: Barranquilla (12 Rutas), Puerto Colombia (8 Rutas), Usiacurí (5 Rutas, SELECTED = ring-2 ring-primary + "Seleccionado" badge), Tubará (6 Rutas). Each: aspect-[4/5], gradient overlay dark-to-transparent, name + routes count in primary. Selected municipality routes section: "Rutas en Usiacurí" + "Ver mapa". Route cards: Family Friendly (primary badge), Adventure (blue badge), Low Cost (orange badge), each with rating, title, description, time, "Explorar" button. Fixed bottom FAB: "Explorar en Mapa" (primary bg, map icon, rounded-full, shadow-primary/40).

```html
<!-- [FULL EXPLORE HTML - see original document above - Screen titled "Explorar Rutas por Municipio"] -->
```

---

## SCREEN 13 — Near Me (Map + List)

**Title:** Rutas Cerca de Mí - Ruta Atlántico
**Notes:** Custom: brandRed #E31B23, brandYellow #FAC638, brandBlue #004A99. Header: chevron_left + title + tune filter. Map area: 420px height, grid pattern bg, simulated street lines + park areas, animated blue dot (brandBlue, animate-ping), POI markers (red/explore, yellow/restaurant, blue/museum), location card overlay top (white/90, "Tu ubicación" + neighborhood name + "5km radio" pill). Rounded-t-[2.5rem] bottom sheet pulls over map (-mt-10). "Atracciones Cercanas" + GPS icon. Three attraction cards: image 96x96, open/closed badge (green/slate), distance in brandBlue, name, category, "CÓMO LLEGAR" button (brandBlue). Two FABs right: my_location + refresh (white circles). Bottom nav: near_me active (brandBlue), FAB center red with add icon.

```html
<!-- [FULL NEAR ME HTML - see original document above - Screen titled "Rutas Cerca de Mí - Ruta Atlántico"] -->
```

---

## SCREEN 14 — Popular Routes

**Title:** Rutas Populares en Atlántico
**Notes:** Custom: primary #FAC638, secondary #102217 (dark green). Header: back button (slate bg) + "Rutas Populares" + fire icon (primary/10 bg). Hero: 16/10 aspect ratio card, "Trending this week" badge (primary, bolt icon), 5 stars (primary), title + location. "Top Rated 2024" list: two ranked items (numbered circles, score /10, tags #Sostenible #PuebloLindo). "Most Photographed Spots" horizontal scroll: 3 square photo cards with name + camera count. "Gourmet Selection" dark card (secondary bg): two gastro route items with circular images + restaurant icon. Bottom nav: Populares active (primary stars icon), FAB center primary/black.

```html
<!-- [FULL POPULAR ROUTES HTML - see original document above - Screen titled "Rutas Populares en Atlántico"] -->
```

---

## SCREEN 15 — Interactive Map / GeoGuide

**Title:** Atlántico Geoguía
**Notes:** Custom primary: #EA2831 (red), dark bg: #211111. Full-screen map layout. TopAppBar: menu + "Atlántico Geoguía" + account_circle. Category chips: Todos (active/primary), Gastronomía, Naturaleza, Cultura. Map fills flex-1: satellite image, animated user location (pulsing primary circle), 3 POI markers (restaurant=primary border, theater_comedy=orange border, park=green border, each with icon in white circle + colored stem). Floating search bar: glass bg-white/90, rounded-xl. Zoom controls: + / - stacked circle buttons. My location button. "Iniciar Ruta" FAB bottom-right: px-6 h-14, primary bg, near_me icon. Bottom sheet: handle bar, nearest POI info (badge "Más cercano" + rating, title "Muelle de Puerto Colombia", distance/time, 80x80 image), "Ir ahora" (primary) + "Ver más" (slate) buttons. Simple 4-tab bottom nav: Explorar (active/primary), Rutas, Favoritos, Ajustes.

```html
<!-- [FULL MAP HTML - see original document above - Screen titled "Atlántico Geoguía"] -->
```

---

## SCREEN 16 — Attraction Detail

**Title:** Detalle del Atractivo Turístico
**Notes:** Custom primary: #39E079 (green), dark bg: #122017. TopNavBar: arrow_back + "Detalle del Atractivo" + share. Hero gallery: min-h-[40vh], "Castillo de Salgar" image, photo counter "1/12" badge, pagination dots (primary + white/30). Title: "Castillo de Salgar", location in primary (location_on icon), favorite button (primary/20 bg). Info chips: schedule (opening hours) + payments (free entry), both bg-white/5 border-white/10 rounded-full. Rating block: "4.8" large number, 4.5 stars (primary), bar chart distribution. Description + History text sections. Action buttons: "A mi Ruta" (primary, add_circle icon) + "Cómo llegar" (white/10 bg, directions icon). "¿Qué comer cerca?" horizontal cards: Restaurante El Faro + Arepas de la Abuela with image/name/rating/distance. Location map section with overlay "Toque para ver mapa dinámico". 4-tab bottom nav: Explorar (active/primary), Mi Ruta, Tickets, Perfil.

```html
<!-- [FULL ATTRACTION DETAIL HTML - see original document above - Screen titled "Detalle del Atractivo Turístico"] -->
```

---

## ADMIN SCREENS

**ADMIN DESIGN SYSTEM:**
- primary: #3D9CF5 (blue)
- background-dark: #101922
- atlantico-red: #ef4444
- atlantico-yellow: #fbbf24
- atlantico-blue: #3d9cf5
- atlantico-green: #10b981
- All admin screens use dark mode by default
- Border radius is smaller: DEFAULT 4px, lg 8px, xl 12px (more "web" feel)
- Admin tab bar: Inicio, Gestión (active), [FAB Add center], Usuarios, Ajustes

---

## SCREEN 17 — Admin: Dashboard

**Title:** Gestión de Contenido - Panel de Control
**Notes:** Header: admin avatar + "Gestión de Contenido" label + "Panel de Control" title (atlantico-blue) + add_circle button. "Categorías" grid 2x2: Municipios (22, location_city/atlantico-blue), Rutas (48, map/atlantico-yellow), Atractivos (156, photo_camera/atlantico-red), Galería (1.2k, collections/atlantico-blue). "Adiciones Recientes" list: 3 items with thumbnail + status badge (Publicado=green, Borrador=yellow, Pendiente=red) + time + edit button. Info banner: primary/10 bg, "3 revisiones pendientes". Admin tab bar.

```html
<!-- [FULL ADMIN DASHBOARD HTML - see document 2 above - Screen titled "Gestión de Contenido - Ruta Atlántico"] -->
```

---

## SCREEN 18 — Admin: Municipalities

**Title:** Gestión de Municipios (22)
**Notes:** Header: back + "Municipios (22)" (atlantico-blue) + "Nuevo" button (primary, rounded-full). Search input (slate-100 bg). List of municipalities: each row has 64x64 rounded-xl image, name bold, "X Rutas" (map/yellow) + "X Sitios" (camera/red), chevron_right. Puerto Colombia, Usiacurí, Galapa, Baranoa, Luruaco (opacity-70, no image). "Mostrando 5 de 22" text. Admin tab bar.

```html
<!-- [FULL ADMIN MUNICIPALITIES HTML - see document 2 above - Screen titled "Gestión de Municipios - Ruta Atlántico"] -->
```

---

## SCREEN 19 — Admin: Routes

**Title:** Gestión de Rutas — Todos los Items (48)
**Notes:** Filter chips: Todas (active/atlantico-blue), Cultural, Natural, Gastronómica. Each route card: 128px header image, status badge top-left (Borrador=yellow, Publicado=green), more_vert menu. Card body: name + municipality, category icon (palette/waves/restaurant atlantico-blue). Footer: schedule + difficulty (Baja=green, Media=yellow) + Edit/Delete buttons. "Mostrando 3 de 48". Admin tab bar with "Nueva" FAB.

```html
<!-- [FULL ADMIN ROUTES HTML - see document 2 above - Screen titled "Gestión de Rutas - Ruta Atlántico"] -->
```

---

## SCREEN 20 — Admin: Attractions

**Title:** Gestión de Atractivos (156)
**Notes:** Search + filter buttons. List rows: 56x56 image, name, municipality, star rating + views count (atlantico-yellow star). Edit (atlantico-blue) + Delete (atlantico-red) buttons. Items: Castillo de Salgar, Muelle Puerto Colombia, Museo del Caribe, Zoológico (no image), Volcán del Totumo. "Cargar más" link. Admin tab bar.

```html
<!-- [FULL ADMIN ATTRACTIONS HTML - see document 2 above - Screen titled "Gestión de Atractivos - Ruta Atlántico"] -->
```

---

## SCREEN 21 — Admin: Gallery

**Title:** Galería — 1,248 imágenes
**Notes:** Filter chips: Todas (active/primary), Pendientes (red badge "12"), by location. Grid 3x3 per section. Sections: "Muelle de Puerto Colombia" (one selected item with primary border + check), "Pendientes de Usuarios" (dark overlay + "@username" label), "Museo del Caribe". Selection action bar: fixed above nav, dark bg, "1 Seleccionada", Aprobar (green)/Etiquetar (yellow)/Borrar (red). FAB: add_photo_alternate. Admin tab bar.

```html
<!-- [FULL ADMIN GALLERY HTML - see document 2 above - Screen titled "Gestión de Galería - Ruta Atlántico"] -->
```

---

## SCREEN 22 — Admin: Integral Management

**Title:** Gestión Integral
**Notes:** Tabs: Atractivos (active/atlantico-blue), Rutas, Restaurantes, Eventos. Search + filter (tune). List items: 56x56 image, status badge (Activo=green, Pendiente=yellow), name, location. Three action buttons per item: edit (atlantico-blue) + visibility toggle + delete (atlantico-red). Summary banner: "124 publicados / 8 pendientes". Admin tab bar.

```html
<!-- [FULL INTEGRAL MANAGEMENT HTML - see document 2 above - Screen titled "Panel de Gestión Integral - Ruta Atlántico"] -->
```

---

## SCREEN 23 — Admin: Add Attraction

**Title:** Añadir Atractivo
**Notes:** All dark (#101922). "Vista Previa" button top-right (primary/10). Form sections: Nombre (text input), Municipio + Categoría (2-col selects). Description (textarea). Map section: grayscale opacity-50 image, animated bouncing location_on (atlantico-red), coordinates card + "Cambiar" button. Gallery: 3-col grid, dashed "Añadir" button + 3 photo previews with X remove buttons. Fixed bottom: "Guardar Borrador" (slate-800) + "Guardar Atractivo" (atlantico-blue, flex-[1.5]).

```html
<!-- [FULL ADD ATTRACTION HTML - see document 2 above - Screen titled "Añadir Nuevo Atractivo - Ruta Atlántico"] -->
```

---

## SCREEN 24 — Admin: Add Event

**Title:** Programar Nuevo Evento
**Notes:** Sections with colored icon headers (info/atlantico-blue, calendar/atlantico-yellow, route/atlantico-red, add_a_photo/atlantico-green). Fields: event name, municipality select, description textarea. Date grid: Fecha Inicio + Fecha Fin (date inputs, dark bg). "Programar Visibilidad" toggle (primary when active). "¿Cómo llegar?" textarea. Upload area: dashed border, cloud_upload icon. "Publicar Evento Municipal" CTA (primary, event_available icon). Fine print note. Admin tab bar.

```html
<!-- [FULL ADD EVENT HTML - see document 2 above - Screen titled "Programar Nuevo Evento - Ruta Atlántico"] -->
```

---

## SCREEN 25 — Admin: Add Restaurant

**Title:** Añadir Restaurante
**Notes:** Sections: "Información General" (Nombre, Especialidad select, Rango de Precios select, Vincular a Ruta select), "Horarios de Atención" (L-V time inputs + Sab-Dom time inputs), "Ubicación Geográfica" (map with animated ping atlantico-red marker, address text, my_location button), "Galería de Fotos" (3-col grid with add button). "Crear Restaurante" CTA (primary). Admin tab bar with restaurant FAB.

```html
<!-- [FULL ADD RESTAURANT HTML - see document 2 above - Screen titled "Añadir Nuevo Restaurante - Ruta Atlántico"] -->
```

---

## SCREEN 26 — Admin: User Management

**Title:** Gestión de Usuarios
**Notes:** Stats: 2-col grid "Total Usuarios 2,458 (+12%)" + "Activos Hoy 412 Live". "Invitar Nuevo Admin" button (dark bg). Users list: avatar/icon, name, email, role badge (Admin=red, Turista=primary, Partner=yellow). Toggle switch per user (active=emerald, inactive=slate). Status label below toggle. Admin tab bar with group FAB center.

```html
<!-- [FULL USER MANAGEMENT HTML - see document 2 above - Screen titled "Ruta Atlántico - Gestión de Usuarios"] -->
```

---

## SCREEN 27 — Admin: User Support

**Title:** Soporte de Usuario
**Notes:** User profile centered: large avatar (border-4 atlantico-blue/20) + online dot (emerald-500), name, email, "Turista" role badge. "Acciones de Soporte" list: Reiniciar Contraseña (primary/lock_reset), Anular Cuenta (atlantico-yellow/block, yellow border), Eliminar Datos (atlantico-red/delete_forever, red border). "Actividad Reciente" timeline: 3 events with colored dots (green=login, blue=booking, red=error), timestamp. "Ver historial completo" link. Admin tab bar.

```html
<!-- [FULL USER SUPPORT HTML - see document 2 above - Screen titled "Ruta Atlántico - Soporte de Usuario"] -->
```

---

## SCREEN 28 — Admin: Business Validation

**Title:** Validación de Comercios
**Notes:** Dark bg (#101922). Validation queue: "12 pendientes", progress bar 60% atlantico-blue with glow shadow. "Solicitudes Recientes" list of 3 articles: Sabor del Puerto (restaurant/blue), Artesanías Marinas (brush/yellow), Eco Lodge Brisa (hotel/blue, opacity-80). Each: icon + name + type + location + "Pendiente" badge. "Ver Documentos Legales" / "Ver Certificado RNT" button (slate-800). Action row: "Rechazar" (atlantico-red/10) + "Aprobar" (atlantico-blue) buttons. Admin tab bar with "Validación" active (atlantico-blue) and analytics FAB center.

```html
<!-- [FULL BUSINESS VALIDATION HTML - see document 2 above - Screen titled "Validación de Comercios - Ruta Atlántico"] -->
```

---

## SCREEN 29 — Admin: System Settings

**Title:** Ajustes del Sistema
**Notes:** Dark bg (#101922). Save button (atlantico-blue). "Perfil de Administrador" card: avatar + name + email + "Editar Perfil" link. "Configuración General" grouped list: settings_suggest (Configuración Sistema), key/yellow (Llaves API: Google Maps/Stripe/WhatsApp), settings_backup_restore/emerald (Respaldo y Restauración). "Seguridad" group: security/red (Logs), notifications_active/purple (Notificaciones + toggle ON). "Cerrar Sesión Administrador" button (atlantico-red/10 bg, red border). Version text "V 2.4.0". Admin tab bar (settings=atlantico-blue active), analytics FAB center.

```html
<!-- [FULL SYSTEM SETTINGS HTML - see document 2 above - Screen titled "Ajustes del Sistema Admin - Ruta Atlántico"] -->
```

---

## IMPLEMENTATION NOTES FOR REACT NATIVE

1. **Images**: Use `<Image source={{uri: 'https://lh3.googleusercontent.com/...'}}` for all remote images
2. **Icons**: Use `@expo/vector-icons` MaterialIcons or install `react-native-vector-icons` for Material Symbols equivalents
3. **Gradients**: Use `expo-linear-gradient` for all gradient overlays
4. **ScrollView**: Replace `overflow-x-auto` with `<ScrollView horizontal showsHorizontalScrollIndicator={false}>`
5. **Animations**: Use React Native `Animated` API or `react-native-reanimated` for pulse-glow and spin-slow
6. **Blur**: Use `expo-blur` for `backdrop-filter: blur()` effects on modals and sheets
7. **Bottom Sheet**: Use `@gorhom/bottom-sheet` library
8. **Maps**: Use `react-native-maps` with Google Maps provider
9. **Safe Areas**: Wrap screens with `SafeAreaView` from `react-native-safe-area-context`
10. **NativeWind classes**: Most TailwindCSS classes translate directly; test on device for any differences

