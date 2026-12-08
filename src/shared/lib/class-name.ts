/** Joins class names, dropping falsy entries so conditions can be written inline. */
export function joinClassNames(...classNames: (string | false | null | undefined)[]): string {
  return classNames.filter(Boolean).join(' ');
}
