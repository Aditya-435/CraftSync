export const generateSku = (name: string, category: string, random: () => number = Math.random) => {
  const prefix = (category || 'GEN').slice(0, 3).toUpperCase();
  const initials =
    name
      .toUpperCase()
      .replace(/[^A-Z0-9\s]/g, '')
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 3)
      .map((word) => word[0])
      .join('') || 'ITM';
  const suffix = Math.floor(1000 + random() * 9000);
  return `${prefix}-${initials}-${suffix}`;
};
