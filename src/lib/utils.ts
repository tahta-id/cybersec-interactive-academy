export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(" ");
}

export function formatMinutes(minutes: number): string {
  const hours = Math.floor(minutes / 60);
  const remaining = minutes % 60;
  if (hours === 0) return `${remaining} menit`;
  if (remaining === 0) return `${hours} jam`;
  return `${hours} jam ${remaining} menit`;
}

export function padNumber(value: number): string {
  return String(value).padStart(2, "0");
}
