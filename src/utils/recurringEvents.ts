import { RRule } from 'rrule';

export interface PlannerEvent {
  id: number;
  name: string;
  startPosition: number;
  endPosition?: number;
  recurring_rule?: string | null;
  recurringRule?: string | null;
  targetType?: string;
  plannerId?: number;
}

export interface ExpandedPlannerEvent extends PlannerEvent {
  isRecurring?: boolean;
  parentEventId?: number;
  occurrenceDate?: Date;
}

/**
 * Calculate recurring event occurrences based on the program duration and planner type
 * @param event - The base event with recurring rule
 * @param programDuration - Duration of the program
 * @param plannerType - Type of planner (week_day, daily, weekly, monthly, static, custom_offset)
 * @returns Array of expanded events including recurring occurrences
 */
export const calculateRecurringEvents = (
  event: PlannerEvent,
  programDuration: number = 12,
  plannerType: string = 'week_day',
  visibleStartPosition?: number,
  visibleEndPosition?: number
): ExpandedPlannerEvent[] => {
  // Check for recurring rule in both camelCase and snake_case
  const recurringRule = event.recurringRule || event.recurring_rule;
  
  // If no recurring rule, return the original event
  if (!recurringRule) {
    return [event];
  }

  try {
    // Add "RRULE:" prefix if it's missing for parsing
    const fullRruleString = recurringRule.startsWith('RRULE:') 
      ? recurringRule 
      : `RRULE:${recurringRule}`;
    
    // Reduced debug logging for performance
    console.log(`[DEBUG] Processing recurring event "${event.name}" at position ${event.startPosition}`);
    
    const rule = RRule.fromString(fullRruleString);
    
    // Calculate maximum positions based on program duration and planner type
    let maxPosition: number;
    switch (plannerType) {
      case 'daily':
        maxPosition = programDuration;
        break;
      case 'weekly':
        maxPosition = programDuration;
        break;
      case 'week_day':
        maxPosition = programDuration * 7; // 7 days per week
        break;
      case 'monthly':
        maxPosition = programDuration;
        break;
      default:
        maxPosition = programDuration * 7;
    }

    // Generate recurring events using RRule's date generation
    const expandedEvents: ExpandedPlannerEvent[] = [];
    
    // Determine the actual range to generate events for
    const effectiveStartPosition = visibleStartPosition || 1;
    const effectiveEndPosition = visibleEndPosition || (programDuration * 7); // Default to full program
    
    // Always include the original event first, then filter visibility later
    expandedEvents.push({...event});
    
    // For week_day planners, we need to handle positions differently
    // Position 1 = Monday, Position 2 = Tuesday, etc.
    if (plannerType === 'week_day') {
      // Get the rule options to understand the pattern
      const ruleOptions = rule.options;
      
      // For BYDAY rules like MO,WE - generate occurrences for multiple weeks
      if (ruleOptions.byweekday && ruleOptions.byweekday.length > 0) {
        const weekDays = ruleOptions.byweekday;
        
        // Calculate which weeks to generate events for based on visible range
        let startWeek = 0;
        let endWeek = Math.ceil(maxPosition / 7) - 1; // Fix: subtract 1 for 0-indexed weeks
        
        if (visibleStartPosition && visibleEndPosition) {
          startWeek = Math.floor((visibleStartPosition - 1) / 7);
          endWeek = Math.floor((visibleEndPosition - 1) / 7);
        }
        
        // Generate events for weeks in the visible range
        
        // Generate events for each week in range
        for (let week = startWeek; week <= endWeek; week++) {
          weekDays.forEach((weekDay: any) => {
            // Convert RRule weekday to position (Monday = 0 in RRule, but position 1 in our system)
            const dayOfWeek = typeof weekDay === 'number' ? weekDay : weekDay.weekday;
            // Fix position calculation: RRule: Monday=0, Tuesday=1, ..., Sunday=6
            // Our system: Monday=1, Tuesday=2, ..., Sunday=7
            const positionInWeek = dayOfWeek === 6 ? 7 : dayOfWeek + 1; // Sunday=6->7, Monday=0->1, etc.
            const calculatedPosition = week * 7 + positionInWeek;
            
            // Skip if this is the original event position
            if (calculatedPosition === event.startPosition) {
              return;
            }
            
            // Skip if position exceeds program duration or is outside visible range
            if (calculatedPosition > maxPosition) {
              return;
            }
            
            // Skip if outside visible range (for performance)
            if (visibleStartPosition && visibleEndPosition) {
              if (calculatedPosition < visibleStartPosition || calculatedPosition > visibleEndPosition) {
                return;
              }
            }
            
            const expandedEvent: ExpandedPlannerEvent = {
              ...event,
              id: event.id + (calculatedPosition * 0.001),
              isRecurring: true,
              parentEventId: event.id,
              startPosition: calculatedPosition,
              endPosition: event.endPosition ? calculatedPosition + (event.endPosition - event.startPosition) : undefined,
            };
            
            // Add the expanded recurring event
            
            expandedEvents.push(expandedEvent);
          });
        }
      } else {
        // Fallback to original date-based calculation
        
        // Calculate base date from the original event position
        let baseDate = new Date();
        baseDate.setDate(baseDate.getDate() + (event.startPosition - 1));
        
        // Generate recurring dates using RRule with proper start date
        // Limit occurrences based on visible range for performance
        let maxOccurrences = ruleOptions.count || 20; // Reduced default
        if (visibleStartPosition && visibleEndPosition && plannerType === 'week_day') {
          // For week_day, calculate max occurrences based on visible range
          const visibleDays = visibleEndPosition - visibleStartPosition + 1;
          maxOccurrences = Math.min(maxOccurrences, visibleDays * 2); // Allow some buffer
        }
        
        // Create a new rule with proper DTSTART
        const ruleWithStart = new RRule({
          ...ruleOptions,
          dtstart: baseDate
        });
        
        // Use RRule to generate actual dates
        const occurrenceDates = ruleWithStart.all().slice(0, maxOccurrences);
        
        let occurrenceIndex = 0;
        for (const occurrenceDate of occurrenceDates) {
          // Skip the first occurrence since it's the original event
          if (occurrenceIndex === 0) {
            occurrenceIndex++;
            continue;
          }
          
          // Calculate position based on occurrence date and planner type
          const calculatedPosition = calculatePositionFromOccurrence(
            occurrenceDate,
            baseDate,
            event.startPosition,
            plannerType
          );
          
          // Stop if we exceed the program duration
          if (calculatedPosition > maxPosition) {
            break;
          }
          
          // Skip if outside visible range (for performance)
          if (visibleStartPosition && visibleEndPosition) {
            if (calculatedPosition < visibleStartPosition) {
              occurrenceIndex++;
              continue; // Skip but keep looking for events in range
            }
            if (calculatedPosition > visibleEndPosition) {
              break; // Stop looking, we're past the visible range
            }
          }
          
          const expandedEvent: ExpandedPlannerEvent = {
            ...event,
            id: event.id + (occurrenceIndex * 0.001),
            isRecurring: true,
            parentEventId: event.id,
            startPosition: calculatedPosition,
            endPosition: event.endPosition ? calculatedPosition + (event.endPosition - event.startPosition) : undefined,
            occurrenceDate: occurrenceDate,
          };
          
          expandedEvents.push(expandedEvent);
          occurrenceIndex++;
        }
      }
    }
    
    console.log(`[DEBUG] Expanded "${event.name}": ${expandedEvents.length} events (positions: ${expandedEvents.map(e => e.startPosition).join(',')})`);
    
    return expandedEvents;
  } catch (error) {
    console.error('Error calculating recurring events:', error, {
      eventId: event.id,
      eventName: event.name,
      rule: event.recurring_rule
    });
    // Return original event if there's an error
    return [event];
  }
};

/**
 * Calculate position based on occurrence date for recurring events
 */
const calculatePositionFromOccurrence = (
  occurrenceDate: Date,
  baseDate: Date,
  originalPosition: number,
  plannerType: string
): number => {
  const diffTime = occurrenceDate.getTime() - baseDate.getTime();
  const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
  
  switch (plannerType) {
    case 'week_day': {
      // For week_day type, position is based on days from start
      return Math.max(1, originalPosition + diffDays);
    }
    case 'daily':
      return Math.max(1, originalPosition + diffDays);
    case 'weekly':
      return Math.max(1, originalPosition + Math.floor(diffDays / 7));
    case 'monthly': {
      const monthDiff = (occurrenceDate.getFullYear() - baseDate.getFullYear()) * 12 + 
                       (occurrenceDate.getMonth() - baseDate.getMonth());
      return Math.max(1, originalPosition + monthDiff);
    }
    default:
      return originalPosition + diffDays;
  }
};

/**
 * Calculate position based on occurrence date and planner type (legacy)
 */
const calculatePositionFromDate = (
  occurrenceDate: Date,
  originalPosition: number,
  plannerType: string,
  baseDate: Date
): number => {
  // For the first occurrence, keep the original position
  const diffTime = occurrenceDate.getTime() - baseDate.getTime();
  
  // If this is very close to the base date, use the original position
  if (Math.abs(diffTime) < (24 * 60 * 60 * 1000)) {
    return originalPosition;
  }
  
  switch (plannerType) {
    case 'daily':
      return Math.max(1, originalPosition + Math.floor(diffTime / (1000 * 60 * 60 * 24)));
    case 'weekly':
      return Math.max(1, originalPosition + Math.floor(diffTime / (1000 * 60 * 60 * 24 * 7)));
    case 'week_day': {
      const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
      return Math.max(1, originalPosition + diffDays);
    }
    case 'monthly': {
      const monthDiff = (occurrenceDate.getFullYear() - baseDate.getFullYear()) * 12 + 
                       (occurrenceDate.getMonth() - baseDate.getMonth());
      return Math.max(1, originalPosition + monthDiff);
    }
    default:
      return originalPosition;
  }
};

/**
 * Expand all events in a list, calculating recurring occurrences
 */
export const expandAllRecurringEvents = (
  events: PlannerEvent[],
  programDuration: number = 12,
  plannerType: string = 'week_day',
  visibleStartPosition?: number,
  visibleEndPosition?: number
): ExpandedPlannerEvent[] => {
  console.log(`expandAllRecurringEvents: ${events?.length || 0} events, range ${visibleStartPosition || 'all'}-${visibleEndPosition || 'all'}`);

  const expandedEvents: ExpandedPlannerEvent[] = [];
  
  events.forEach(event => {
    const eventOccurrences = calculateRecurringEvents(
      event, 
      programDuration, 
      plannerType,
      visibleStartPosition,
      visibleEndPosition
    );
    expandedEvents.push(...eventOccurrences);
  });
  
  console.log(`expandAllRecurringEvents result: ${events.length} → ${expandedEvents.length} events`);
  
  // Sort by position
  return expandedEvents.sort((a, b) => a.startPosition - b.startPosition);
};

/**
 * Group expanded events for calendar display (similar to the original groupDataByPlannerType)
 */
export const groupExpandedDataByPlannerType = (
  plannerType: string,
  expandedEvents: ExpandedPlannerEvent[]
): any[][][] => {
  let result: any[][][] = [];

  if (!expandedEvents || !expandedEvents.length || !plannerType) return result;
  
  if (plannerType === 'custom_offset') {
    result = [[[]]];
  } else if (plannerType === 'static') {
    result = [[expandedEvents.map(event => [event.name])]]
  } else if (plannerType === 'week_day') {
    const map: Record<number, Record<number, string[]>> = {};

    for (const event of expandedEvents) {
      const start = event.startPosition;
      if (typeof start !== 'number') continue;

      const week = Math.floor((start - 1) / 7);
      const day = (start - 1) % 7;

      if (!map[week]) map[week] = {};
      if (!map[week][day]) map[week][day] = [];

      // Add visual indicator for recurring events
      const eventName = event.isRecurring ? `${event.name} 🔄` : event.name;
      map[week][day].push(eventName);
    }

    const maxWeek = Math.max(...Object.keys(map).map(Number));

    for (let w = 0; w <= maxWeek; w++) {
      const week: string[][] = [];

      for (let d = 0; d < 7; d++) {
        week.push(map[w]?.[d] || []);
      }

      result.push(week);
    }
  } else if (plannerType === 'daily' || plannerType === 'weekly' || plannerType === 'monthly') {
    const map: Record<number, Array<Array<string>>> = {};
    let lastPosition = 1;
    
    for (const event of expandedEvents) {
      const { startPosition, name, isRecurring } = event;
      const eventName = isRecurring ? `${name} 🔄` : name;
      
      if (map[startPosition]) {
        map[startPosition][0].push(eventName);
      } else {
        map[startPosition] = [[eventName]];
      }

      if (startPosition - lastPosition > 1) {
        for (let i = lastPosition + 1; i < startPosition; i++) {
          map[i] = [[]];
        }
      }

      lastPosition = startPosition;
    }

    result = Object.values(map);
  }

  return result;
};