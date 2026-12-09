import { getDog, type BreedSlug } from './dogs';

export type PuppyStatus = 'dostepny' | 'zarezerwowany';
export type LitterStatus = 'urodzony' | 'planowany';

export type Puppy = {
  id: string;
  label: string;
  sex: 'pies' | 'suka';
  status: PuppyStatus;
};

export type Litter = {
  slug: string;
  breed: BreedSlug;
  breedLabel: string;
  letter?: string;
  born?: string;
  expected?: string | null;
  motherSlug: string;
  father: string;
  price?: number;
  deposit?: number;
  pickupFrom?: string;
  status: LitterStatus;
  puppies?: Puppy[];
  note?: string;
};

const buildPuppies = (males: number, females: number): Puppy[] => [
  ...Array.from({ length: males }, (_, index): Puppy => ({
    id: `pies-${index + 1}`,
    label: `Piesek ${index + 1}`,
    sex: 'pies',
    status: 'dostepny',
  })),
  ...Array.from({ length: females }, (_, index): Puppy => ({
    id: `suczka-${index + 1}`,
    label: `Suczka ${index + 1}`,
    sex: 'suka',
    status: 'dostepny',
  })),
];

export const litters: Litter[] = [
  {
    slug: '2026-golden-n',
    breed: 'golden-retriever',
    breedLabel: 'Golden retriever',
    letter: 'N',
    born: '2026-11-20',
    motherSlug: 'candy-szy-cha',
    father: 'TRAMIN Coeur De Lion (FCI)',
    price: 7000,
    deposit: 500,
    pickupFrom: '2027-01-15',
    status: 'urodzony',
    puppies: buildPuppies(3, 8),
    note:
      'Miot N urodził się 20 listopada 2026 roku. Szczenięta pozostaną z matką do ukończenia 8. tygodnia życia — odbiór możliwy od 15 stycznia 2027 roku.',
  },
  {
    slug: '2027-golden-cassi',
    breed: 'golden-retriever',
    breedLabel: 'Golden retriever',
    motherSlug: 'cassi-szy-cha',
    father: 'TRAMIN Coeur De Lion (FCI)',
    status: 'planowany',
    expected: null,
    note:
      'CASSI jest w ciąży. Termin porodu, liczba szczeniąt i warunki rezerwacji są potwierdzane telefonicznie. Zapisy na listę oczekujących prowadzimy indywidualnie.',
  },
];

export const getLitter = (slug: string) =>
  litters.find((litter) => litter.slug === slug);

export const currentLitter = litters.find((litter) => litter.status === 'urodzony');
export const plannedLitters = litters.filter((litter) => litter.status === 'planowany');

export const motherOf = (litter: Litter) => getDog(litter.motherSlug);

export const puppyCount = (litter: Litter) => ({
  males: litter.puppies?.filter((puppy) => puppy.sex === 'pies').length ?? 0,
  females: litter.puppies?.filter((puppy) => puppy.sex === 'suka').length ?? 0,
  total: litter.puppies?.length ?? 0,
});

export const availableCount = (litter: Litter) =>
  litter.puppies?.filter((puppy) => puppy.status === 'dostepny').length ?? 0;

export const statusLabel: Record<PuppyStatus, string> = {
  dostepny: 'Dostępny',
  zarezerwowany: 'Zarezerwowany',
};
