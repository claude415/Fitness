# CLAUDE.md - Codebase Documentation for AI Assistants

## Project Overview
This is a React Admin template application for managing fitness and nutrition programs. It uses React Admin framework with TypeScript and includes features for creating workout programs, exercises, and managing recurring events.

## Tech Stack
- **Frontend**: React 18, TypeScript, React Admin
- **Build Tool**: Vite
- **Styling**: Material-UI (MUI)
- **Recurring Events**: RRule library
- **API**: RESTful API with proxy configuration

## Important Naming Conventions ⚠️

### Field Naming: CamelCase vs Snake_case
**CRITICAL**: This codebase has mixed naming conventions between frontend and backend:

- **Frontend (JavaScript/TypeScript)**: Uses **camelCase** for most properties
  - Example: `recurringRule`, `plannerType`, `startPosition`
  
- **Backend API**: always uses **snake_case**
  - Example: `recurring_rule`, `planner_type`, `start_position`

- **Special Case - Recurring Rules**: 
  - The API may return either `recurringRule` (camelCase) OR `recurring_rule` (snake_case)
  - Always check BOTH when accessing this field:
    ```typescript
    const rule = event.recurringRule || event.recurring_rule;
    ```

### Common Naming Pattern Issues to Watch For:
1. **PlannerEvent fields**: Check both camelCase and snake_case variants
2. **API responses**: use snake_case
3. **Frontend state**: Typically uses camelCase
4. **Database fields**: Often snake_case
5. **Transform functions**: May need to convert between formats

## Project Structure

```
/src
  /components
    /RecurrenceInput     - Component for configuring recurring events
  /modules
    /content
      /planners         - Program planner views and components
        show.tsx        - Main planner display component
        plannerEventsUpdate.tsx - Event update dialog
  /utils
    recurringEvents.ts  - Core recurring events expansion logic
  /authProvider.ts      - Authentication logic
```

## Key Features

### 1. Recurring Events System
- **Location**: `/src/utils/recurringEvents.ts`
- **Purpose**: Expands single events with recurring rules into multiple occurrences
- **Key Functions**:
  - `calculateRecurringEvents()` - Generates occurrences for a single event
  - `expandAllRecurringEvents()` - Processes arrays of events
- **Performance Optimization**: Only generates events for visible date range

### 2. Program Planner
- **Location**: `/src/modules/content/planners/`
- **Types**: 
  - `week_day` - 7-day weekly view
  - `daily` - Day-by-day view
  - `weekly` - Week-based view
  - `monthly` - Month-based view
- **Position System**: 
  - For `week_day`: Position 1 = Monday, 2 = Tuesday, etc.
  - Weeks calculated as: `week = Math.floor((position - 1) / 7)`

### 3. RRule Integration
- **Library**: Uses `rrule` npm package
- **Format**: `FREQ=WEEKLY;INTERVAL=1;BYDAY=MO,WE`
- **Common Patterns**:
  - Daily: `FREQ=DAILY;INTERVAL=1`
  - Weekly on specific days: `FREQ=WEEKLY;BYDAY=MO,WE,FR`
  - Monthly: `FREQ=MONTHLY;INTERVAL=1`

## API Endpoints

- Programs: `/admin/api/programs/:id`
- Planner Events: `/admin/api/planner_events/:id`
- Planners: `/admin/api/planners/:id/planner_events`
- Workouts: `/admin/api/workouts/:id`

## Development Commands

```bash
# Start development server
npm run dev

# Run tests (if configured)
npm test

# Build for production
npm run build

# Lint code
npm run lint

# Type check
npm run typecheck
```

## Common Issues & Solutions

### 1. Recurring Rule Not Displaying
- **Issue**: Recurring rule saved but events not expanding
- **Check**: 
  1. Verify API returns the field (check both `recurringRule` and `recurring_rule`)
  2. Ensure `expandAllRecurringEvents` is called in the view component
  3. Check browser console for expansion logs

### 2. Performance with Infinite Recurring Events
- **Issue**: Events with no end date cause performance problems
- **Solution**: Implemented visible range limiting - only generates events for current view

### 3. Week Day Position Calculations
- **Formula**: 
  - Day of week: `((position - 1) % 7) + 1`
  - Week number: `Math.floor((position - 1) / 7) + 1`

## Testing Recurring Events

To test recurring events:
1. Navigate to a program (e.g., `/programs/29`)
2. Edit a workout event
3. Select recurrence pattern (Daily/Weekly/Monthly)
4. For weekly, select specific days
5. Save and verify events appear on correct days
6. Check for "R" badge on recurring occurrences

## Environment Variables

The application uses Vite proxy configuration for API calls:
- Development API: Proxied through Vite dev server
- Check `vite.config.ts` for proxy settings

## Browser Compatibility

- Modern browsers (Chrome, Firefox, Safari, Edge)
- ES6+ JavaScript features required
- Local storage used for authentication tokens

## Debugging Tips

1. **Enable Console Logs**: Look for `[DEBUG]` prefixed messages
2. **Check Network Tab**: Verify API responses include expected fields
3. **React DevTools**: Inspect component props and state
4. **Check Both Field Formats**: Always check camelCase AND snake_case

## Performance Considerations

1. **Event Expansion**: Limited to visible range (e.g., 7 days for week view)
2. **Default Limits**: Maximum 20 occurrences for date-based calculations
3. **Lazy Loading**: Events recalculated when navigating between weeks

## Authentication

- Token stored in localStorage as `auth`
- Token format: Bearer token
- Expiry checked on each auth check
- Redirect to login on expiry

## Known Limitations

1. **Mixed Naming Conventions**: Frontend/backend field name mismatches
2. **Browser-only RRule**: RRule calculations happen client-side
3. **Position-based System**: Limited to predefined planner types

## Contributing Guidelines

When modifying this codebase:
1. **Always check both naming conventions** (camelCase and snake_case)
2. **Test recurring events** with various patterns
3. **Consider performance** for events with no end date
4. **Maintain backward compatibility** with existing data
5. **Add console logs** with `[DEBUG]` prefix for troubleshooting

## Contact & Support

For issues or questions about this codebase:
- Check browser console for debug messages
- Review API responses in Network tab
- Verify field naming conventions
- Test with simple recurrence rules first

---

*Last Updated: September 2025*
*Generated for AI Assistant Context*