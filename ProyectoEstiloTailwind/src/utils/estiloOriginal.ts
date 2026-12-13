export function estilo(tailwind: boolean, clasesTailwind: string) {
  return tailwind ? { className: clasesTailwind } : {};
}