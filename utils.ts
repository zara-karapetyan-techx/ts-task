export function capitalize(word: string): string {
  return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase();
}

export function logMessage(message: string): void {
  console.log(`[LOG]: ${message}`);
}
