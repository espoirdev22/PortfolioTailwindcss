/* ============================================================
   portfolio.js — Gestion des données via JSON Server (API REST)
   Base URL : http://localhost:3000/projects
   ============================================================ */

   const API_URL = 'http://localhost:3000/projects';

   /* ─── Fonctions CRUD (async/await + fetch) ────────────────── */
   
   async function getProjects() {
     const res = await fetch(API_URL);
     if (!res.ok) throw new Error('Impossible de récupérer les projets');
     return res.json();
   }
   
   async function getProjectById(id) {
     const res = await fetch(`${API_URL}/${id}`);
     if (!res.ok) return null;
     return res.json();
   }
   
   async function addProject(project) {
     project.date = new Date().toISOString().split('T')[0];
     const res = await fetch(API_URL, {
       method: 'POST',
       headers: { 'Content-Type': 'application/json' },
       body: JSON.stringify(project)
     });
     if (!res.ok) throw new Error("Erreur lors de l'ajout du projet");
     return res.json();
   }
   
   async function deleteProject(id) {
     const res = await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
     if (!res.ok) throw new Error('Erreur lors de la suppression');
   }
   
   /* ─── Template commun : Header + Nav + Footer ─────────────── */
   
   function getNavLinks(activePage) {
     const pages = [
       { href: 'lister-projets.html', label: 'Projets' },
       { href: 'ajouter-projet.html', label: 'Ajouter' },
     ];
     return pages.map(p =>
       `<li>
         <a href="${p.href}" class="px-4 py-2 rounded-md text-sm font-medium transition-all duration-200 ${
           activePage === p.href
             ? 'bg-amber-500 text-stone-900 font-semibold'
             : 'text-stone-300 hover:text-amber-400 hover:bg-stone-800'
         }">${p.label}</a>
       </li>`
     ).join('');
   }
   
   function renderHeader(activePage) {
     return `
     <header class="sticky top-0 z-50 bg-stone-950/95 backdrop-blur border-b border-stone-800">
       <div class="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
         <a href="lister-projets.html" class="text-2xl font-bold tracking-tight text-white font-serif">
           Port<span class="text-amber-400">folio</span>
         </a>
         <button
           class="md:hidden text-stone-300 hover:text-white p-2"
           aria-label="Menu"
           onclick="document.getElementById('main-nav').classList.toggle('hidden')"
         >☰</button>
         <nav id="main-nav" class="hidden md:block">
           <ul class="flex gap-2">${getNavLinks(activePage)}</ul>
         </nav>
       </div>
       <!-- Mobile nav -->
       <div id="mobile-nav-wrap" class="md:hidden">
         <nav id="main-nav-mobile" class="hidden px-6 pb-4">
           <ul class="flex flex-col gap-1">${getNavLinks(activePage)}</ul>
         </nav>
       </div>
     </header>`;
   }
   
   function renderFooter() {
     return `
     <footer class="mt-20 border-t border-stone-800 bg-stone-950">
       <div class="max-w-6xl mx-auto px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-2 text-sm text-stone-500">
         <span>© ${new Date().getFullYear()} — Portfolio Dev</span>
         <span>Fait avec <span class="text-amber-400">♥</span> &amp; HTML/CSS/JS</span>
       </div>
     </footer>`;
   }
   
   /* ─── Utilitaire : formater date ──────────────────────────── */
   function formatDate(dateStr) {
     if (!dateStr) return '';
     const d = new Date(dateStr);
     return d.toLocaleDateString('fr-FR', { year: 'numeric', month: 'long', day: 'numeric' });
   }
   
   /* ─── Utilitaire : afficher une erreur serveur ────────────── */
   function renderError(container, message) {
     container.innerHTML = `
       <div class="flex flex-col items-center justify-center py-20 text-center">
         <p class="text-red-400 text-lg font-medium">⚠ ${message}</p>
         <p class="text-stone-500 text-sm mt-3">
           Assurez-vous que JSON Server est lancé :<br>
           <code class="bg-stone-800 text-amber-300 px-2 py-1 rounded text-xs mt-2 inline-block">
             npx json-server --watch db.json --port 3000
           </code>
         </p>
       </div>`;
   }