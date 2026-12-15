export const SIZE_CHART = [
  { age: '2-3Y', minAge: 2, maxAge: 3, minCm: 92, maxCm: 98, chestIn: '21.0', waistIn: '20.0' },
  { age: '3-4Y', minAge: 3, maxAge: 4, minCm: 98, maxCm: 104, chestIn: '22.0', waistIn: '20.5' },
  { age: '5-6Y', minAge: 5, maxAge: 6, minCm: 110, maxCm: 116, chestIn: '23.5', waistIn: '21.5' },
  { age: '7-8Y', minAge: 7, maxAge: 8, minCm: 122, maxCm: 128, chestIn: '25.5', waistIn: '23.0' },
  { age: '9-10Y', minAge: 9, maxAge: 10, minCm: 134, maxCm: 140, chestIn: '27.5', waistIn: '24.5' },
  { age: '11-12Y', minAge: 11, maxAge: 12, minCm: 146, maxCm: 152, chestIn: '29.5', waistIn: '26.0' }
];

/**
 * Recommends the closest TaffyKids age bracket from height (preferred) and age.
 * Sizing up one bracket when "relaxed" is chosen gives kids room to grow across seasons.
 */
export function recommendKidSize({ ageYears, heightCm, fitPreference = 'true' }) {
  const height = Number(heightCm);
  const age = Number(ageYears);

  let matchedIndex = 2; // sensible 5-6Y default if inputs are sparse

  if (!Number.isNaN(height) && height >= 80 && height <= 165) {
    matchedIndex = SIZE_CHART.findIndex((row) => height <= row.maxCm);
    if (matchedIndex === -1) matchedIndex = SIZE_CHART.length - 1;
  } else if (!Number.isNaN(age) && age >= 1 && age <= 13) {
    matchedIndex = SIZE_CHART.findIndex((row) => age <= row.maxAge);
    if (matchedIndex === -1) matchedIndex = SIZE_CHART.length - 1;
  }

  const shiftedIndex =
    fitPreference === 'relaxed'
      ? Math.min(SIZE_CHART.length - 1, matchedIndex + 1)
      : matchedIndex;

  const row = SIZE_CHART[shiftedIndex];
  const sizedUp = shiftedIndex > matchedIndex;

  return {
    size: row.age,
    row,
    note: sizedUp
      ? `Sized up to ${row.age} for relaxed movement and extra growing room.`
      : `True-to-fit match for ${row.minCm}-${row.maxCm} cm height.`
  };
}
