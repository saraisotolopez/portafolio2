// Utilidades que solo se usan en el navegador (desde componentes 'use client').

/** Alterna el tema claro / oscuro y lo recuerda en este navegador. */
export function toggleTheme() {
  const root = document.documentElement;
  const dark = !root.classList.contains('dark');
  root.classList.toggle('dark', dark);
  try {
    localStorage.setItem('theme', dark ? 'dark' : 'light');
  } catch {
    /* navegación privada: no se guarda, pero el cambio funciona */
  }
}

/** Abre el menú de comandos desde cualquier botón. */
export function openCommandMenu() {
  window.dispatchEvent(new Event('open-command-menu'));
}

export async function copyText(text: string) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    return false;
  }
}
