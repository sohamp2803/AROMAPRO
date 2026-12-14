
const images = {
  hero: 'https://aromapro.com.au/cdn/shop/files/large_hotel_lobby_diffuser_1800x.png?v=1774967162',

  miniPro: 'https://aromapro.com.au/cdn/shop/files/Untitled_design_2_1200x.png?v=1769757666',

  sampleKit: 'https://aromapro.com.au/cdn/shop/files/pro-shot-474a5ff1-323b-4f94-8d8c-683ada8ff8d2_900x.jpg?v=1770082581',

  x60: 'https://aromapro.com.au/cdn/shop/files/X60_BLACK_800x.jpg?v=1764409477',

  x100pro: 'https://aromapro.com.au/cdn/shop/files/X100pro_800x.jpg?v=1764409255',

  carPro: 'https://aromapro.com.au/cdn/shop/files/Capro_800x.jpg?v=1770120816',

  a300: 'https://aromapro.com.au/cdn/shop/files/A300-Photoroom_800x.jpg?v=1770727185',

  hc5000: 'https://aromapro.com.au/cdn/shop/files/b38a42ee-555d-49ec-9dc3-cec8472f8571_1_1325bf93-7054-43e7-9c49-9393a79a444c_800x.png?v=1747821775',

  shangri: 'https://aromapro.com.au/cdn/shop/files/IMG-9915.png?v=1769954097',

  regal: 'https://aromapro.com.au/cdn/shop/files/pro-shot-022c8d36-f38f-475a-bc12-b9cd6d29e1e5.jpg?height=900&v=1770023966',

  wEssence: 'https://aromapro.com.au/cdn/shop/files/pro-shot-99494dca-e4b0-4ae5-b515-368c61d8c506.jpg?v=1770035773',

  regency: 'https://aromapro.com.au/cdn/shop/files/pro-shot-9964d2a9-d72c-455d-997a-41f165e0eed9.jpg?v=1770023697',

  prestige: 'https://aromapro.com.au/cdn/shop/files/pro-shot-ddee7f06-88b3-47ac-80f1-f8da0dbd7cc9.jpg?height=900&v=1770004544',

  urban: 'https://aromapro.com.au/cdn/shop/files/pro-shot-b503aad9-9e87-4f02-896e-91fff9cbbbb0.jpg?height=900&v=1770004267',

  hermonade: 'https://aromapro.com.au/cdn/shop/files/HermonadeInspiredByHermes120ml.jpg?v=1770808673',

  amberRoyale: 'https://aromapro.com.au/cdn/shop/files/pro-shot-82f57e2e-0824-4c8f-873d-6f5f9cfe4636.jpg?v=1770024817',
}

// Product list
export const products = [
  {
    id: 'oils-sample-kit',
    slug: 'oils-sample-kit',
    name: 'Oils Sample Kit',
    category: 'Fragrance oils',
    categorySlug: 'fragrance-oils',
    price: 45,
    compareAt: 60,
    image: images.sampleKit,
    description: 'Explore a considered selection of AromaPro fragrance oils.',
    sizes: ['Standard'],
    variants: ['Discovery Set'],
  },

  // Diffusers
  {
    id: 'mini-pro',
    slug: 'mini-pro',
    name: 'Mini-Pro',
    category: 'Diffusers',
    categorySlug: 'diffusers',
    price: 250,
    compareAt: 299,
    image: images.miniPro,
    description: 'Portable, rechargeable scenting with waterless cold-air diffusion.',
    sizes: ['Standard'],
    variants: ['Black', 'Silver'],
  },

  {
    id: 'x60',
    slug: 'x60',
    name: 'X60',
    category: 'Diffusers',
    categorySlug: 'diffusers',
    price: 95,
    compareAt: 110,
    image: images.x60,
    description: 'A refined diffuser for bringing fragrance into your space.',
    sizes: ['Standard'],
    variants: ['Black', 'Silver'],
  },

  {
    id: 'x100pro',
    slug: 'x100pro',
    name: 'X100Pro',
    category: 'Diffusers',
    categorySlug: 'diffusers',
    price: 120,
    compareAt: 140,
    image: images.x100pro,
    description: 'A refined diffuser for bringing fragrance into your space.',
    sizes: ['Standard'],
    variants: ['Black', 'Silver'],
  },

  {
    id: 'car-pro',
    slug: 'car-pro',
    name: 'Car-Pro',
    category: 'Diffusers',
    categorySlug: 'diffusers',
    price: 99,
    compareAt: 125,
    image: images.carPro,
    description: 'Bring AromaPro fragrance along for the journey.',
    sizes: ['Standard'],
    variants: ['Black', 'Silver', 'Gold'],
  },

  // Fragrance Oils
  {
    id: 'shangri-aura',
    slug: 'shangri-aura',
    name: 'Shangri-Aura',
    category: 'Fragrance oils',
    categorySlug: 'fragrance-oils',
    price: 85,
    compareAt: 110,
    image: images.shangri,
    pricePrefix: 'From',
    description: 'A signature AromaPro fragrance oil.',
    sizes: ['Standard'],
    variants: ['120ml', '500ml'],

    variantDetails: {
      '120ml': {
        price: 85,
        compareAt: 110,
        image: images.shangri,
      },
      '500ml': {
        price: 125,
        compareAt: 149,
        image: 'https://aromapro.com.au/cdn/shop/files/pro-shot-03c66515-6480-4504-85cb-7d8cf95e19c2_238a2798-f5d3-414b-b7e8-b575dbd990a7.jpg?v=1770038135',
      },
    },
  },

  {
    id: 'regal-essence',
    slug: 'regal-essence',
    name: 'Regal Essence',
    category: 'Fragrance oils',
    categorySlug: 'fragrance-oils',
    price: 85,
    compareAt: 110,
    image: images.regal,
    pricePrefix: 'From',
    description: 'A signature AromaPro fragrance oil.',
    sizes: ['Standard'],
    variants: ['120ml', '500ml'],

    variantDetails: {
      '120ml': {
        price: 85,
        compareAt: 110,
        image: images.regal,
      },
      '500ml': {
        price: 125,
        compareAt: 149,
        image: 'https://aromapro.com.au/cdn/shop/files/pro-shot-5f5c94df-efa3-4c4d-a70d-bf13e903ce6d_b3e8f585-eb29-4f79-becf-7d1b3f4b862c.jpg?v=1770035065',
      },
    },
  },

  {
    id: 'w-essence-22',
    slug: 'w-essence-22',
    name: 'W Essence 22',
    category: 'Fragrance oils',
    categorySlug: 'fragrance-oils',
    price: 85,
    compareAt: 110,
    image: images.wEssence,
    pricePrefix: 'From',
    description: 'A signature AromaPro fragrance oil.',
    sizes: ['Standard'],
    variants: ['120ml', '500ml'],

    variantDetails: {
      '120ml': {
        price: 85,
        compareAt: 110,
        image: images.wEssence,
      },
      '500ml': {
        price: 125,
        compareAt: 149,
        image: 'https://aromapro.com.au/cdn/shop/files/pro-shot-71a67087-60bd-43ad-8c0a-34d70c8b74fa.jpg?v=1770036193',
      },
    },
  },

  {
    id: 'regency-mist',
    slug: 'regency-mist',
    name: 'Regency Mist',
    category: 'Fragrance oils',
    categorySlug: 'fragrance-oils',
    price: 85,
    compareAt: 110,
    image: images.regency,
    pricePrefix: 'From',
    description: 'A signature AromaPro fragrance oil.',
    sizes: ['Standard'],
    variants: ['120ml', '500ml'],

    variantDetails: {
      '120ml': {
        price: 85,
        compareAt: 110,
        image: images.regency,
      },
      '500ml': {
        price: 125,
        compareAt: 149,
        image: 'https://aromapro.com.au/cdn/shop/files/pro-shot-f751848b-9c65-44df-82ec-5005c3ffa023_2ed09657-6f0e-495b-96a3-e67e2b831ad1.jpg?v=1770034756',
      },
    },
  },

  // Commercial Diffusers
  {
    id: 'a300',
    slug: 'a300',
    name: 'A300',
    category: 'Commercial scenting',
    categorySlug: 'commercial-scenting',
    price: 199,
    compareAt: 249,
    image: images.a300,
    description: 'AromaPro scenting for commercial spaces.',
    sizes: ['Standard'],
    variants: ['Black', 'Silver'],
  },

  {
    id: 'hc5000',
    slug: 'hc5000',
    name: 'HC5000',
    category: 'Commercial scenting',
    categorySlug: 'commercial-scenting',
    price: 575,
    compareAt: 700,
    image: images.hc5000,
    description: 'AromaPro scenting for commercial spaces.',
    sizes: ['Standard'],
    variants: ['Black', 'Silver'],
  },

  // Other Fragrance Oils
  {
    id: 'prestige-aura',
    slug: 'prestige-aura',
    name: 'Prestige Aura',
    category: 'Fragrance oils',
    categorySlug: 'fragrance-oils',
    price: 85,
    compareAt: 110,
    image: images.prestige,
    pricePrefix: 'From',
    description: 'A signature AromaPro fragrance oil.',
    sizes: ['Standard'],
  },

  {
    id: 'hermonade',
    slug: 'hermonade',
    name: 'Hermonade',
    category: 'Fragrance oils',
    categorySlug: 'fragrance-oils',
    price: 85,
    compareAt: 110,
    image: images.hermonade,
    pricePrefix: 'From',
    description: 'A signature AromaPro fragrance oil.',
    sizes: ['Standard'],
  },

  {
    id: 'urban-oasis',
    slug: 'urban-oasis',
    name: 'Urban Oasis',
    category: 'Fragrance oils',
    categorySlug: 'fragrance-oils',
    price: 85,
    compareAt: 110,
    image: images.urban,
    pricePrefix: 'From',
    description: 'A signature AromaPro fragrance oil.',
    sizes: ['Standard'],
  },

  {
    id: 'amber-royale',
    slug: 'amber-royale',
    name: 'Amber Royale',
    category: 'Fragrance oils',
    categorySlug: 'fragrance-oils',
    price: 85,
    compareAt: 110,
    image: images.amberRoyale,
    pricePrefix: 'From',
    description: 'A signature AromaPro fragrance oil.',
    sizes: ['Standard'],
  },
]

export { images }
