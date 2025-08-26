export function truncateString(str: string, maxLength: number): string {
  if (str.length <= maxLength) return str;
  return str.slice(0, maxLength) + '...';
}

export function reverseString(str: string): string {
  return str.split('').reverse().join('');
}

export function isPalindrome(str: string): boolean {
  const cleanedString = str.replace(/\W/g, '').toLowerCase();
  return cleanedString === cleanedString.split('').reverse().join('');
}