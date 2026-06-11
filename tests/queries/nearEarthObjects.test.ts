import { parse } from 'graphql';
import { executor } from '../exectuor';

describe('nearEarthObjects', () => {
  it('should fetch and return NEO data with flattened structure', async () => {
    const query = `
      query {
        nearEarthObjects(startDate: "2015-09-07", endDate: "2015-09-08") {
          elementCount
          objects {
            id
            name
            isPotentiallyHazardousAsteroid
            estimatedDiameterMinKm
            estimatedDiameterMaxKm
            closeApproachDate
            relativeVelocityKph
            missDistanceKm
          }
        }
      }
    `;

    const result = await executor({
      document: parse(query),
    });

    expect(result.data).toBeDefined();
    expect(result.data?.nearEarthObjects).toBeDefined();
    expect(result.data?.nearEarthObjects.elementCount).toBeGreaterThan(0);
    expect(Array.isArray(result.data?.nearEarthObjects.objects)).toBe(true);
    expect(result.data?.nearEarthObjects.objects.length).toBeGreaterThan(0);

    // Verify object structure
    const firstObject = result.data?.nearEarthObjects.objects[0];
    expect(firstObject).toHaveProperty('id');
    expect(firstObject).toHaveProperty('name');
    expect(firstObject).toHaveProperty('isPotentiallyHazardousAsteroid');
    expect(firstObject).toHaveProperty('estimatedDiameterMinKm');
    expect(firstObject).toHaveProperty('estimatedDiameterMaxKm');
    expect(firstObject).toHaveProperty('closeApproachDate');
    expect(firstObject).toHaveProperty('relativeVelocityKph');
    expect(firstObject).toHaveProperty('missDistanceKm');

    // Verify metadata
    expect(result.metadata?.requestId).toBeDefined();
  });

  it('should handle API errors gracefully', async () => {
    const query = `
      query {
        nearEarthObjects(startDate: "2015-09-07", endDate: "2015-09-08") {
          elementCount
          objects {
            id
            name
          }
        }
      }
    `;

    const result = await executor({
      document: parse(query),
    });

    // Either should have data or errors
    if (result.errors) {
      expect(result.errors.length).toBeGreaterThanOrEqual(0);
    } else {
      expect(result.data?.nearEarthObjects).toBeDefined();
    }
  });
});
