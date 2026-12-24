export function padLength(n: number): string {
  return `entry length: ${n}`;
}

export function label(name: string, value: string | number): string {
  return `${name}=${value}`;
}

export function bar(width: number = 24): string {
  return "-".repeat(width);
}
