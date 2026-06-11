import { NearEarthObjectFeed, NearEarthObjectsArgs } from './types';

interface NasaEstimatedDiameter {
  kilometers: {
    estimated_diameter_min: number;
    estimated_diameter_max: number;
  };
}

interface NasaCloseApproach {
  close_approach_date: string;
  relative_velocity: {
    kilometers_per_hour: string;
  };
  miss_distance: {
    kilometers: string;
  };
}

interface NasaNeo {
  id: string;
  name: string;
  is_potentially_hazardous_asteroid: boolean;
  estimated_diameter: NasaEstimatedDiameter;
  close_approach_data: NasaCloseApproach[];
}

interface NasaResponse {
  element_count: number;
  near_earth_objects: {
    [date: string]: NasaNeo[];
  };
}

function flattenNasaResponse(nasaData: NasaResponse): NearEarthObjectFeed {
  const objects = [];

  // Flatten near_earth_objects keyed by date into single array
  for (const date in nasaData.near_earth_objects) {
    const dateObjects = nasaData.near_earth_objects[date];
    for (const neo of dateObjects) {
      const closeApproach = neo.close_approach_data?.[0];
      objects.push({
        id: neo.id,
        name: neo.name,
        isPotentiallyHazardousAsteroid: neo.is_potentially_hazardous_asteroid,
        estimatedDiameterMinKm:
          neo.estimated_diameter?.kilometers?.estimated_diameter_min || 0,
        estimatedDiameterMaxKm:
          neo.estimated_diameter?.kilometers?.estimated_diameter_max || 0,
        closeApproachDate: closeApproach?.close_approach_date || '',
        relativeVelocityKph:
          closeApproach?.relative_velocity?.kilometers_per_hour || '0',
        missDistanceKm: closeApproach?.miss_distance?.kilometers || '0',
      });
    }
  }

  return {
    elementCount: nasaData.element_count,
    objects,
  };
}

export async function nearEarthObjects(
  _: any,
  args: NearEarthObjectsArgs,
  context: any
): Promise<NearEarthObjectFeed> {
  try {
    context.logger.info('Enter resolver', {
      resolver: 'nearEarthObjects',
      startDate: args.startDate,
      endDate: args.endDate,
    });

    // Call NASA API with DEMO_KEY
    const apiKey = 'DEMO_KEY';
    const url = `https://api.nasa.gov/neo/rest/v1/feed?start_date=${args.startDate}&end_date=${args.endDate}&api_key=${apiKey}`;

    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`NASA API error: ${response.status}`);
    }

    const nasaData: NasaResponse = await response.json();
    const result = flattenNasaResponse(nasaData);

    context.logger.info('Returning nearEarthObjects', {
      resolver: 'nearEarthObjects',
      elementCount: result.elementCount,
      objectCount: result.objects.length,
    });

    return result;
  } catch (error) {
    context.logger.error('Error in nearEarthObjects resolver', {
      resolver: 'nearEarthObjects',
      error: error instanceof Error ? error.message : String(error),
    });
    throw error;
  }
}
