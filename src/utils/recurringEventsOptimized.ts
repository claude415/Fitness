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

// Cache for memoization
const expansionCache = new Map<string, ExpandedPlannerEvent[]>();
const MAX_CACHE_SIZE = 100; // Limit cache size to prevent memory issues

// Create a cache key for memoization
const createCacheKey = (
  events: PlannerEvent[],
  programDuration: number,
  plannerType: string,
  visibleStartPosition?: number,
  visibleEndPosition?: number
): string => {
  const eventIds = events.map(e => e.id).sort().join(',');
  const eventRules = events
    .map(e => `${e.id}:${e.recurring_rule || e.recurringRule || 'none'}:${e.name || ''}`)
    .sort()
    .join('|');
  return `${eventIds}_${eventRules}_${programDuration}_${plannerType}_${visibleStartPosition || 0}_${visibleEndPosition || 0}`;
};

// Clear old cache entries if cache gets too large
const pruneCache = () => {
  if (expansionCache.size > MAX_CACHE_SIZE) {
    const entriesToDelete = expansionCache.size - MAX_CACHE_SIZE + 10; // Clear 10 extra to avoid frequent pruning
    const keys = Array.from(expansionCache.keys());
    for (let i = 0; i < entriesToDelete; i++) {
      expansionCache.delete(keys[i]);
    }
  }
};

/**
 * Calculate recurring event occurrences with caching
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

  // Create a cache key for this specific event
  const eventCacheKey = `single_${event.id}_${recurringRule}_${programDuration}_${plannerType}_${visibleStartPosition || 0}_${visibleEndPosition || 0}`;
  
  // Check cache first
  const cached = expansionCache.get(eventCacheKey);
  if (cached) {
    return cached;
  }

  try {
    // Add "RRULE:" prefix if it's missing for parsing
    const fullRruleString = recurringRule.startsWith('RRULE:') 
      ? recurringRule 
      : `RRULE:${recurringRule}`;
    
    console.log(`[DEBUG] Processing recurring event "${event.name}" at position ${event.startPosition} with rule: ${recurringRule}`);
    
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
    const effectiveEndPosition = visibleEndPosition || (programDuration * 7);
    
    // Always include the original event first, then filter visibility later
    expandedEvents.push({...event});
    
    // For week_day planners, we need to handle positions differently
    if (plannerType === 'week_day') {
      const ruleOptions = rule.options;
      
      // For BYDAY rules like MO,WE - generate occurrences for multiple weeks
      if (ruleOptions.byweekday && ruleOptions.byweekday.length > 0) {
        const weekDays = ruleOptions.byweekday;
        
        // Calculate which weeks to generate events for based on visible range
        let startWeek = 0;
        let endWeek = Math.ceil(maxPosition / 7) - 1;
        
        if (visibleStartPosition && visibleEndPosition) {
          startWeek = Math.floor((visibleStartPosition - 1) / 7);
          endWeek = Math.floor((visibleEndPosition - 1) / 7);
        }
        
        // Generate events for each week in range
        for (let week = startWeek; week <= endWeek; week++) {
          weekDays.forEach((weekDay: any) => {
            const dayOfWeek = typeof weekDay === 'number' ? weekDay : weekDay.weekday;
            const positionInWeek = dayOfWeek === 6 ? 7 : dayOfWeek + 1;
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
    
    // Cache the result
    expansionCache.set(eventCacheKey, expandedEvents);
    pruneCache();
    
    return expandedEvents;
  } catch (error) {
    console.error('Error calculating recurring events:', error);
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
 * Expand all events in a list with memoization
 */
export const expandAllRecurringEvents = (
  events: PlannerEvent[],
  programDuration: number = 12,
  plannerType: string = 'week_day',
  visibleStartPosition?: number,
  visibleEndPosition?: number
): ExpandedPlannerEvent[] => {
  if (!events || events.length === 0) return [];
  
  // Create cache key
  const cacheKey = createCacheKey(events, programDuration, plannerType, visibleStartPosition, visibleEndPosition);
  
  // Check cache
  const cached = expansionCache.get(cacheKey);
  if (cached) {
    console.log(`[CACHE HIT] expandAllRecurringEvents: returning cached result (${cached.length} events)`);
    return cached;
  }
  
  console.log(`[CACHE MISS] expandAllRecurringEvents: ${events.length} events, range ${visibleStartPosition || 'all'}-${visibleEndPosition || 'all'}`);
  console.log(`[CACHE] Creating new cache entry with key: ${cacheKey}`);
  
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
  
  // Sort by position
  const sorted = expandedEvents.sort((a, b) => a.startPosition - b.startPosition);
  
  // Cache the result
  expansionCache.set(cacheKey, sorted);
  pruneCache();
  
  console.log(`expandAllRecurringEvents result: ${events.length} → ${sorted.length} events (cached)`);
  
  return sorted;
};

/**
 * Clear the expansion cache (useful for testing or when data changes)
 */
export const clearExpansionCache = () => {
  const oldSize = expansionCache.size;
  expansionCache.clear();
  console.log(`[CACHE] Expansion cache cleared (removed ${oldSize} entries)`);
};

/**
 * Get cache statistics for debugging
 */
export const getCacheStats = () => {
  return {
    size: expansionCache.size,
    maxSize: MAX_CACHE_SIZE,
    keys: Array.from(expansionCache.keys())
  };
};