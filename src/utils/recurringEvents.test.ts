import { calculateRecurringEvents, expandAllRecurringEvents, groupExpandedDataByPlannerType } from './recurringEvents';

// Test data
const mockEvent = {
  id: 1,
  name: 'Test Workout',
  startPosition: 1,
  targetType: 'workout',
  plannerId: 1,
  recurring_rule: 'FREQ=WEEKLY;INTERVAL=1;COUNT=4'
};

const mockDailyEvent = {
  id: 2,
  name: 'Daily Workout',
  startPosition: 1,
  targetType: 'workout',
  plannerId: 1,
  recurring_rule: 'FREQ=DAILY;INTERVAL=1;COUNT=7'
};

// Test calculateRecurringEvents for weekly recurrence
console.log('Testing weekly recurrence for week_day planner:');
const weeklyOccurrences = calculateRecurringEvents(mockEvent, 12, 'week_day');
console.log(`Generated ${weeklyOccurrences.length} occurrences:`);
weeklyOccurrences.forEach(event => {
  console.log(`  - ${event.name} at position ${event.startPosition}, isRecurring: ${event.isRecurring}`);
});

console.log('\n---\n');

// Test calculateRecurringEvents for daily recurrence
console.log('Testing daily recurrence for week_day planner:');
const dailyOccurrences = calculateRecurringEvents(mockDailyEvent, 12, 'week_day');
console.log(`Generated ${dailyOccurrences.length} occurrences:`);
dailyOccurrences.forEach(event => {
  console.log(`  - ${event.name} at position ${event.startPosition}, isRecurring: ${event.isRecurring}`);
});

console.log('\n---\n');

// Test expandAllRecurringEvents with multiple events
const multipleEvents = [
  mockEvent,
  {
    id: 3,
    name: 'Non-recurring Workout',
    startPosition: 3,
    targetType: 'workout',
    plannerId: 1
  },
  mockDailyEvent
];

console.log('Testing expandAllRecurringEvents:');
const allExpanded = expandAllRecurringEvents(multipleEvents, 12, 'week_day');
console.log(`Expanded from ${multipleEvents.length} events to ${allExpanded.length} events`);

console.log('\n---\n');

// Test groupExpandedDataByPlannerType
console.log('Testing groupExpandedDataByPlannerType:');
const grouped = groupExpandedDataByPlannerType('week_day', allExpanded);
console.log(`Generated ${grouped.length} weeks of data`);
grouped.forEach((week, weekIndex) => {
  console.log(`Week ${weekIndex + 1}:`);
  week.forEach((day, dayIndex) => {
    if (day.length > 0) {
      console.log(`  Day ${dayIndex + 1}: ${day.join(', ')}`);
    }
  });
});

console.log('\n---\n');

// Test edge cases
console.log('Testing edge cases:');

// Test with no recurring rule
const noRecurringEvent = {
  id: 4,
  name: 'Single Event',
  startPosition: 5,
  targetType: 'workout',
  plannerId: 1
};
const singleResult = calculateRecurringEvents(noRecurringEvent, 12, 'week_day');
console.log(`Event without recurring_rule generates ${singleResult.length} occurrence(s)`);

// Test with invalid recurring rule
const invalidRuleEvent = {
  id: 5,
  name: 'Invalid Rule Event',
  startPosition: 1,
  targetType: 'workout',
  plannerId: 1,
  recurring_rule: 'INVALID_RULE'
};
const invalidResult = calculateRecurringEvents(invalidRuleEvent, 12, 'week_day');
console.log(`Event with invalid recurring_rule generates ${invalidResult.length} occurrence(s)`);

console.log('\nAll tests completed!');