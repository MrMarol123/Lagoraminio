import type { ImageMetadata } from 'astro';
import inesPhoto from '../assets/img/ines.jpg';
import colaPhoto from '../assets/img/cola.jpg';

export type BreedSlug = 'lagotto-romagnolo' | 'golden-retriever';

export type HealthTest = {
  /** np. "JE" albo "HD" */
  code: string;
  /** wynik, np. "N/N" */
  result: string;
  /** pełna nazwa do tabeli/glosariusza */
  label: string;
};

export type Dog = {
  slug: string;
  callName: string;
  pedigreeName: string;
  breed: BreedSlug;
  sex: 'suka';
  photo?: ImageMetadata;
  photoAlt?: string;
  hd?: string;
  ed?: string;
  tests: HealthTest[];
  summary: string;
};

export const dogs: Dog[] = [
  {
    slug: 'immacolata-unidorsen',
    callName: 'Cola',
    pedigreeName: 'IMMACOLATA Unidorsen (FCI)',
    breed: 'lagotto-romagnolo',
    sex: 'suka',
    photo: colaPhoto,
    photoAlt: 'Zbliżenie na kręconą sierść lagotto romagnolo',
    tests: [
      { code: 'JE', result: 'N/N', label: 'Padaczka młodzieńcza (LGI2)' },
      { code: 'LSD', result: 'N/N', label: 'Lagotto storage disease' },
      { code: 'NAD', result: 'N/N', label: 'Deficyt dehydrogenazy' },
      { code: 'prcd-PRA', result: 'N/N', label: 'Postępujący zanik siatkówki' },
      { code: 'Furnishing', result: 'F/F', label: 'Gen szaty (RSPO2)' },
    ],
    summary:
      'Suka hodowlana z linii Unidorsen. Pełny profil badań genetycznych znajduje się w tabeli poniżej.',
  },
  {
    slug: 'ines-italiono-iris-unidorsen',
    callName: 'Ines',
    pedigreeName: 'INES ITALIONO IRIS Unidorsen (FCI)',
    breed: 'lagotto-romagnolo',
    sex: 'suka',
    photo: inesPhoto,
    photoAlt: 'Lagotto romagnolo o kremowej szacie',
    tests: [
      { code: 'JE', result: 'N/N', label: 'Padaczka młodzieńcza (LGI2)' },
      { code: 'LSD', result: 'N/N', label: 'Lagotto storage disease' },
      { code: 'NAD', result: 'N/N', label: 'Deficyt dehydrogenazy' },
      { code: 'prcd-PRA', result: 'N/N', label: 'Postępujący zanik siatkówki' },
      { code: 'Furnishing', result: 'F/F', label: 'Gen szaty (RSPO2)' },
    ],
    summary:
      'Suka hodowlana z linii Unidorsen. Pełny profil badań genetycznych znajduje się w tabeli poniżej.',
  },
  {
    slug: 'candy-szy-cha',
    callName: 'Candy',
    pedigreeName: 'CANDY Szy Cha (FCI)',
    breed: 'golden-retriever',
    sex: 'suka',
    hd: 'A',
    ed: '0/0',
    tests: [
      { code: 'NCL', result: 'N/N', label: 'Ceroidolipofuscynoza neuronalna' },
      { code: 'GR-PRA1', result: 'N/N', label: 'Postępujący zanik siatkówki typu 1' },
      { code: 'GR-PRA2', result: 'N/N', label: 'Postępujący zanik siatkówki typu 2' },
      { code: 'prcd-PRA', result: 'N/N', label: 'Postępujący zanik siatkówki' },
    ],
    summary:
      'Matka miotu N, urodzonego 20 listopada 2026 roku. Badania: HD-A, ED 0/0, pełny panel genetyczny.',
  },
  {
    slug: 'cassi-szy-cha',
    callName: 'Cassi',
    pedigreeName: 'CASSI Szy Cha (FCI)',
    breed: 'golden-retriever',
    sex: 'suka',
    hd: 'A',
    ed: '0/0',
    tests: [
      { code: 'NCL', result: 'N/N', label: 'Ceroidolipofuscynoza neuronalna' },
      { code: 'GR-PRA1', result: 'N/N', label: 'Postępujący zanik siatkówki typu 1' },
      { code: 'GR-PRA2', result: 'N/N', label: 'Postępujący zanik siatkówki typu 2' },
      { code: 'prcd-PRA', result: 'N/N', label: 'Postępujący zanik siatkówki' },
    ],
    summary:
      'Obecnie w ciąży — planowany miot golden retrieverów. Badania: HD-A, ED 0/0, pełny panel genetyczny.',
  },
];

export const dogsByBreed = (breed: BreedSlug) =>
  dogs.filter((dog) => dog.breed === breed);

export const getDog = (slug: string) => dogs.find((dog) => dog.slug === slug);
