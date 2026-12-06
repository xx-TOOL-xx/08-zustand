/**
 * Formats an ISO date the same way on the server and in the browser (always
 * UTC), so the server-rendered HTML hydrates without a mismatch.
 */
export function formatDate(isoDate: string): string {
  const date = new Date(isoDate);
  return `${date.toISOString().slice(0, 10)} ${date.toISOString().slice(11, 16)} UTC`;
}
