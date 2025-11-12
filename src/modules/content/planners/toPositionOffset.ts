export function toPositionOffset(plannerType: string): string {
  switch (plannerType) {
    case 'week_day':
    case 'daily':
      return 'day';
    case 'weekly':
      return 'week';
    case 'monthly':
      return 'month';
    case 'static':
      return 'year';
    default:
      return 'custom_offset';
  }
}