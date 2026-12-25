/** First day of work: 23 November 2020. */
const START = { year: 2020, month: 10, day: 23 };

/** Completed calendar years, so the number changes on 23 November itself. */
export function yearsOfExperience(on: Date) {
  const beforeAnniversary = on.getMonth() < START.month || (on.getMonth() === START.month && on.getDate() < START.day);
  return on.getFullYear() - START.year - (beforeAnniversary ? 1 : 0);
}
