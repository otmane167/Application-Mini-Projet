// Petites fonctions utilitaires partagées par l'application.

const AVATAR_PALETTE = [
  "#2f6f4f",
  "#b4801e",
  "#3f5d8a",
  "#8a4f6b",
  "#4a7a7a",
  "#a15c3e",
  "#5a6b8a",
  "#6b7f3f",
];

/** Retourne une couleur stable dérivée du nom (même nom -> même couleur). */
export function colorFromName(name = "") {
  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash);
  }
  return AVATAR_PALETTE[Math.abs(hash) % AVATAR_PALETTE.length];
}

/** Retourne les initiales (1 ou 2 lettres) à partir d'un nom complet. */
export function initials(name = "") {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "?";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

/** Formate un id numérique en référence de registre, ex: 0007 -> "#0007". */
export function formatEntryId(index) {
  return `#${String(index + 1).padStart(4, "0")}`;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function isValidEmail(email = "") {
  return EMAIL_RE.test(email.trim());
}

export function isValidName(name = "") {
  return name.trim().length >= 2;
}
