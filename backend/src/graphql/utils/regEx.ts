
export function escapeRegExp(s: string) {
  // Escapes regex meta characters so user input can be used safely in RegExp constructors
  return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
