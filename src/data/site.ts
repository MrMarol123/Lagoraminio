export const site = {
  brand: 'Lagoraminio',
  legalName: 'Hodowla Lagoraminio',
  tagline: 'Hodowla lagotto romagnolo i golden retriever',
  url: 'https://lagoraminio.pl',
  email: 'lagoraminio@gmail.com',
  phone: '+48508214783',
  phoneDisplay: '508 214 783',
  locality: 'Rzgów',
  postalCode: '95-030',
  region: 'łódzkie',
  country: 'PL',
  registry: 'Związek Kynologiczny w Polsce (ZKwP), FCI',
  areaServed: ['Rzgów', 'Łódź', 'województwo łódzkie', 'Polska'],
  priceRange: '7000 PLN',
  sameAs: [] as string[],
} as const;

export const formatPrice = (value: number) =>
  new Intl.NumberFormat('pl-PL', {
    style: 'currency',
    currency: 'PLN',
    maximumFractionDigits: 0,
  }).format(value);

export const formatDate = (value: string | Date) =>
  new Intl.DateTimeFormat('pl-PL', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'Europe/Warsaw',
  }).format(new Date(value));

export const formatDateShort = (value: string | Date) =>
  new Intl.DateTimeFormat('pl-PL', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    timeZone: 'Europe/Warsaw',
  }).format(new Date(value));

export const breedLabels: Record<string, string> = {
  'lagotto-romagnolo': 'Lagotto romagnolo',
  'golden-retriever': 'Golden retriever',
  'labrador-retriever': 'Labrador retriever',
};
