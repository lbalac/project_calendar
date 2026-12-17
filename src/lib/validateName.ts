const MAX_NAME_LENGTH = 100;

/** Returns an error message, or null if the (already trimmed) name is valid. */
export function validateName(name: string): string | null {
  if (!name) return "Name is required.";
  if (name.length > MAX_NAME_LENGTH) {
    return `Name can have at most ${MAX_NAME_LENGTH} characters.`;
  }
  return null;
}
