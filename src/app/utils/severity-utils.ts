export function getSeverityClass(severity: number): string {
  if (severity <= 2) return 'low-severity';
  if (severity <= 4) return 'medium-severity';
  return 'high-severity';
}
