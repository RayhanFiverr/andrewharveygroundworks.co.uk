export function cn(...inputs: (string | undefined | null | false)[]) {
  return inputs.filter(Boolean).join(' ');
}

export function formatPhone(phone: string): string {
  return phone.replace(/\s/g, '');
}

export function telLink(phone: string): string {
  return `tel:${formatPhone(phone)}`;
}

export function mailLink(email: string): string {
  return `mailto:${email}`;
}
