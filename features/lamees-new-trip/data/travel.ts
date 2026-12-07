export type Destination = {
  id: string;
  city: string;
  country: string;
  flag: string;
  image: string;
  latitude: number;
  longitude: number;
};

export const DESTINATIONS: Destination[] = [
  {
    id: 'new-york',
    latitude: 40.7128,
    longitude: -74.006,
    city: 'New York City',
    country: 'United States',
    flag: '🇺🇸',
    image: 'https://images.unsplash.com/photo-1516382310788-74f29196f98a?auto=format&fit=crop&w=900&q=85',
  },
  {
    id: 'cairo',
    latitude: 30.0444,
    longitude: 31.2357,
    city: 'Cairo',
    country: 'Egypt',
    flag: '🇪🇬',
    image: 'https://images.unsplash.com/photo-1594808846629-d8db69293d63?auto=format&fit=crop&w=900&q=85',
  },
  {
    id: 'kyoto',
    latitude: 35.0116,
    longitude: 135.7681,
    city: 'Kyoto',
    country: 'Japan',
    flag: '🇯🇵',
    image: 'https://images.unsplash.com/photo-1595894427194-998804656179?auto=format&fit=crop&w=900&q=85',
  },
  {
    id: 'lisbon',
    latitude: 38.7223,
    longitude: -9.1393,
    city: 'Lisbon',
    country: 'Portugal',
    flag: '🇵🇹',
    image: 'https://images.unsplash.com/photo-1693944844815-1a70c5e778a6?auto=format&fit=crop&w=900&q=85',
  },
  {
    id: 'marrakech',
    latitude: 31.6295,
    longitude: -7.9811,
    city: 'Marrakech',
    country: 'Morocco',
    flag: '🇲🇦',
    image: 'https://images.unsplash.com/photo-1628790892460-2beb0e371226?auto=format&fit=crop&w=900&q=85',
  },
  {
    id: 'rome',
    latitude: 41.9028,
    longitude: 12.4964,
    city: 'Rome',
    country: 'Italy',
    flag: '🇮🇹',
    image: 'https://images.unsplash.com/photo-1525874684015-58379d421a52?auto=format&fit=crop&w=900&q=85',
  },
  {
    id: 'bali',
    latitude: -8.3405,
    longitude: 115.092,
    city: 'Bali',
    country: 'Indonesia',
    flag: '🇮🇩',
    image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=900&q=85',
  },
  {
    id: 'cape-town',
    latitude: -33.9249,
    longitude: 18.4241,
    city: 'Cape Town',
    country: 'South Africa',
    flag: '🇿🇦',
    image: 'https://images.unsplash.com/photo-1580060839134-75a5edca2e99?auto=format&fit=crop&w=900&q=85',
  },
  {
    id: 'istanbul',
    latitude: 41.0082,
    longitude: 28.9784,
    city: 'Istanbul',
    country: 'Türkiye',
    flag: '🇹🇷',
    image: 'https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?auto=format&fit=crop&w=900&q=85',
  },
  {
    id: 'cusco',
    latitude: -13.5319,
    longitude: -71.9675,
    city: 'Cusco',
    country: 'Peru',
    flag: '🇵🇪',
    image: 'https://images.unsplash.com/photo-1526392060635-9d6019884377?auto=format&fit=crop&w=900&q=85',
  },
  {
    id: 'petra',
    latitude: 30.3285,
    longitude: 35.4444,
    city: 'Petra',
    country: 'Jordan',
    flag: '🇯🇴',
    image: 'https://images.unsplash.com/photo-1579606032821-4e6161c81bd3?auto=format&fit=crop&w=900&q=85',
  },
];
