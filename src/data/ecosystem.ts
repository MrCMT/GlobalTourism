// Approximate, hand-simplified geography for educational illustration.
// Boundaries are NOT authoritative; authoritative boundaries come from
// official survey data and are not used here. Every layer is labelled
// as approximate or indicative in the UI.

export const PROTECTED_AREAS = {
  type: 'FeatureCollection' as const,
  features: [
    {
      type: 'Feature' as const,
      properties: {
        name: 'Maasai Mara National Reserve',
        country: 'Kenya',
        note: 'Approximate boundary — for orientation only',
      },
      geometry: {
        type: 'Polygon' as const,
        coordinates: [
          [
            [34.0, -1.0],
            [35.2, -1.0],
            [35.2, -1.75],
            [34.0, -1.75],
            [34.0, -1.0],
          ],
        ],
      },
    },
    {
      type: 'Feature' as const,
      properties: {
        name: 'Serengeti National Park',
        country: 'Tanzania',
        note: 'Approximate boundary — for orientation only',
      },
      geometry: {
        type: 'Polygon' as const,
        coordinates: [
          [
            [34.1, -1.75],
            [35.4, -1.75],
            [35.4, -3.5],
            [34.1, -3.5],
            [34.1, -1.75],
          ],
        ],
      },
    },
  ],
};

export interface MigrationPhaseInfo {
  id: string;
  name: string;
  months: string;
  description: string;
}

export const MIGRATION_PHASES: MigrationPhaseInfo[] = [
  {
    id: 'calving',
    name: 'Calving season',
    months: 'January – March',
    description:
      'Herds gather on the short-grass plains of the southern Serengeti and Ndutu region, where hundreds of thousands of calves are born.',
  },
  {
    id: 'westward',
    name: 'Westward movement',
    months: 'April – May',
    description:
      'As the rains end, herds begin moving northwest toward the western corridor, following fresh growth.',
  },
  {
    id: 'grumeti',
    name: 'Grumeti crossings',
    months: 'May – July',
    description:
      'The herds reach the Grumeti River in the western corridor, where river crossings become a defining challenge.',
  },
  {
    id: 'mara-crossings',
    name: 'Mara River crossings',
    months: 'July – October',
    description:
      'The migration reaches the northern Serengeti and Maasai Mara, with dramatic Mara River crossings — the most famous phase, and the reason Kenya sits at the centre of this story.',
  },
  {
    id: 'return-south',
    name: 'Return south',
    months: 'November – December',
    description:
      'With the short rains, the herds move back south toward the plains where the cycle began.',
  },
];

export const PHASE_ZONES = {
  type: 'FeatureCollection' as const,
  features: [
    {
      type: 'Feature' as const,
      properties: {
        id: 'calving',
        name: 'Calving season',
        months: 'January – March',
      },
      geometry: {
        type: 'Polygon' as const,
        coordinates: [
          [
            [34.3, -2.8],
            [35.6, -2.8],
            [35.6, -3.5],
            [34.3, -3.5],
            [34.3, -2.8],
          ],
        ],
      },
    },
    {
      type: 'Feature' as const,
      properties: {
        id: 'westward',
        name: 'Westward movement',
        months: 'April – May',
      },
      geometry: {
        type: 'Polygon' as const,
        coordinates: [
          [
            [34.0, -2.2],
            [35.2, -2.2],
            [35.2, -2.8],
            [34.0, -2.8],
            [34.0, -2.2],
          ],
        ],
      },
    },
    {
      type: 'Feature' as const,
      properties: {
        id: 'grumeti',
        name: 'Grumeti crossings',
        months: 'May – July',
      },
      geometry: {
        type: 'Polygon' as const,
        coordinates: [
          [
            [33.9, -2.0],
            [34.6, -2.0],
            [34.6, -2.6],
            [33.9, -2.6],
            [33.9, -2.0],
          ],
        ],
      },
    },
    {
      type: 'Feature' as const,
      properties: {
        id: 'mara-crossings',
        name: 'Mara River crossings',
        months: 'July – October',
      },
      geometry: {
        type: 'Polygon' as const,
        coordinates: [
          [
            [33.9, -1.0],
            [35.4, -1.0],
            [35.4, -2.0],
            [33.9, -2.0],
            [33.9, -1.0],
          ],
        ],
      },
    },
    {
      type: 'Feature' as const,
      properties: {
        id: 'return-south',
        name: 'Return south',
        months: 'November – December',
      },
      geometry: {
        type: 'Polygon' as const,
        coordinates: [
          [
            [34.2, -2.0],
            [35.6, -2.0],
            [35.6, -3.0],
            [34.2, -3.0],
            [34.2, -2.0],
          ],
        ],
      },
    },
  ],
};

export const RIVERS = {
  type: 'FeatureCollection' as const,
  features: [
    {
      type: 'Feature' as const,
      properties: {
        name: 'Mara River',
        note: 'Simplified course — flows west from the Mau complex through the Mara into Lake Victoria',
      },
      geometry: {
        type: 'LineString' as const,
        coordinates: [
          [35.6, -0.6],
          [35.1, -1.0],
          [34.7, -1.4],
          [34.3, -1.6],
          [33.95, -1.75],
        ],
      },
    },
    {
      type: 'Feature' as const,
      properties: {
        name: 'Grumeti River',
        note: 'Simplified course within the western Serengeti corridor',
      },
      geometry: {
        type: 'LineString' as const,
        coordinates: [
          [35.1, -2.05],
          [34.6, -2.3],
          [34.1, -2.5],
        ],
      },
    },
  ],
};
