export const buttonVariants = ['primary', 'secondary', 'ghost', 'outline', 'danger', 'success', 'premium'] as const;
export const cardSizes = ['small', 'medium', 'large', 'xl'] as const;

export function cx(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(' ');
}
