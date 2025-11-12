import { useEffect, useState, useMemo, useCallback, useRef } from "react";
import { Box, Paper, Typography, Button, Stack, Grid, styled, Divider } from "@mui/material";
import { useRecordContext, useDelete, useNotify, useRefresh, useGetList, useGetMany, ChipField, ShowBase, WithRecord, useDataProvider } from "react-admin";
import { CustomCreateButton } from '@/components/CustomCreateButton';
import { PlannerEventCreate } from "./plannerEventsCreate";
import { PlannerEventUpdate } from "./plannerEventsUpdate";
import { ActionMenu } from '@/components/ListActionButton';
import ArrowBackIosIconNew from '@mui/icons-material/ArrowBackIosNew';
import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos';
import { toPositionOffset } from "./toPositionOffset";
import Loading from "@/components/CommonLoading";
import DragSortableContainer from "@/components/DragSortableContainer";
import { SyntheticListenerMap } from "@dnd-kit/core/dist/hooks/utilities";
import { themeArgs } from "@/themes/ThemeArgs";
import CustomIcon from "@/components/CustomIcon";
import { dataProvider } from "@/dataProvider";
import { expandAllRecurringEvents, PlannerEvent, ExpandedPlannerEvent, clearExpansionCache } from "@/utils/recurringEventsOptimized";


export function PlannersLayout() {
  const record = useRecordContext();
  const [showCreateSubWorkoutDialog, setShowCreateSubWorkoutDialog] = useState(false);
  const [showEditWorkoutDialog, setShowEditWorkoutDialog] = useState(false);
  const [selectedPlannerEvent, setSelectedPlannerEvent] = useState<any>(null);
  const [selectedDay, setSelectedDay] = useState<number>(1); // Add selected day for create dialog
  const [ startPosition, setStartPosition ] = useState(1);
  const [ endPosition, setEndPosition ] = useState(record.plannerType === 'static' ? 99999 : 1);
  const [isUpdating, setIsUpdating] = useState(false)
  const [optimisticEvents, setOptimisticEvents] = useState<any[]>([]) // Local state for optimistic updates
  const [allRecurringEvents, setAllRecurringEvents] = useState<PlannerEvent[]>([]) // Store all recurring events globally
  const [isNavigating, setIsNavigating] = useState(false) // Loading state for week navigation
  const [refreshCounter, setRefreshCounter] = useState(0) // Force refresh counter
  
  const notify = useNotify();
  const refresh = useRefresh();
  // const redirect = useRedirect();
  const [deleteOne] = useDelete();

  // Fetch current week's events (including one-off events for this week)
  const { data: plannerEvents, isLoading: plannerLoading, refetch } = useGetList(
    `planners/${record.plannerId}/planner_events`,
    { 
        pagination: { page: 1, perPage: 100 },
        sort: { field: 'id', order: 'ASC' },
        filter: {
          position_offset: toPositionOffset(record.plannerType),
          start_position: startPosition,
          end_position: endPosition,
        }
    }
  );

  // Fetch ALL recurring events once (from the entire program)
  const { data: allProgramEvents, isLoading: allEventsLoading, refetch: refetchAllEvents } = useGetList(
    `planners/${record.plannerId}/planner_events`,
    { 
        pagination: { page: 1, perPage: 1000 },
        sort: { field: 'id', order: 'ASC' },
        filter: {
          position_offset: toPositionOffset(record.plannerType),
          // Get all events from the program to capture all recurring events
          start_position: 1,
          end_position: record.plannerType === 'static' ? 99999 : (record.duration || 12) * 7,
        }
    }
  );

  // Extract only recurring events and store them
  useEffect(() => {
    if (allProgramEvents && allProgramEvents.length > 0) {
      const recurringEvents = allProgramEvents.filter((event: PlannerEvent) => 
        event.recurring_rule || event.recurringRule
      );
      console.log(`Found ${recurringEvents.length} recurring events in total program:`, 
        recurringEvents.map(e => ({ id: e.id, name: e.name, recurring_rule: e.recurring_rule || e.recurringRule }))
      );
      setAllRecurringEvents(recurringEvents);
    }
  }, [allProgramEvents, refreshCounter]); // Include refreshCounter to force re-run

  // Force refetch when positions change (with cleanup)
  useEffect(() => {
    const refetchTimeout = setTimeout(() => {
      if (refetch) {
        console.log(`Position changed, refetching data: ${startPosition}-${endPosition}`);
        refetch();
      }
    }, 50); // Small delay to batch rapid changes
    
    return () => clearTimeout(refetchTimeout);
  }, [startPosition, endPosition, refetch]);

  // Use optimistic events during updates, otherwise use fetched data
  const rawEvents = isUpdating && optimisticEvents.length > 0 ? optimisticEvents : plannerEvents;
  
  // Combine current week's events with all recurring events, then expand for current week
  const currentEvents = useMemo(() => {
    // Get non-recurring events from current week
    const currentWeekOneOffEvents = rawEvents ? rawEvents.filter((event: PlannerEvent) => 
      !(event.recurring_rule || event.recurringRule)
    ) : [];
    
    // Combine current week one-off events with ALL recurring events
    const allEventsForExpansion = [
      ...currentWeekOneOffEvents,
      ...allRecurringEvents
    ];
    
    if (allEventsForExpansion.length === 0) return [];
    
    console.log(`Expanding events for week: current=${currentWeekOneOffEvents.length} one-off + ${allRecurringEvents.length} recurring = ${allEventsForExpansion.length} total`);
    
    // Use optimized expansion with caching
    const expanded = expandAllRecurringEvents(
      allEventsForExpansion as PlannerEvent[],
      record.duration || 12,
      record.plannerType,
      startPosition,
      endPosition
    );
    
    return expanded;
  }, [
    rawEvents?.length, // Use length to avoid deep comparison
    allRecurringEvents.length, // Use length to avoid deep comparison  
    record.duration, 
    record.plannerType, 
    startPosition, 
    endPosition
  ]);
  
  // Clear navigation loading state when events are loaded
  useEffect(() => {
    if (!plannerLoading && !allEventsLoading && currentEvents && isNavigating) {
      // Add a small delay to ensure rendering is complete
      const clearLoadingTimeout = setTimeout(() => {
        setIsNavigating(false);
        console.log('Navigation complete, clearing loading state');
      }, 200);
      
      return () => clearTimeout(clearLoadingTimeout);
    }
  }, [plannerLoading, allEventsLoading, currentEvents, isNavigating]);
  
  // Clear cache on unmount or when record changes significantly
  useEffect(() => {
    // Clear cache when component mounts to ensure fresh calculations
    clearExpansionCache();
    
    return () => {
      // Cleanup timeout refs on unmount
      if (dateChangeTimeoutRef.current) {
        clearTimeout(dateChangeTimeoutRef.current);
      }
    };
  }, []);
  
  // Debug logging (reduced for performance)
  if (rawEvents && rawEvents.length > 0) {
    console.log(`PlannersLayout: ${rawEvents.length} raw events → ${currentEvents?.length || 0} expanded events (range: ${startPosition}-${endPosition})`);
  }



  // Helper function to group events by day for week_day planner type
  const groupEventsByDay = (events: any[], currentWeek: number) => {
    const dayGroups: { [key: number]: any[] } = {
      1: [], 2: [], 3: [], 4: [], 5: [], 6: [], 7: []
    };
    
    if (record.plannerType === 'week_day' && events) {
      events.forEach(event => {
        const day = ((event.startPosition - 1) % 7) + 1;
        const week = Math.floor((event.startPosition - 1) / 7) + 1;
        if (week === currentWeek) {
          dayGroups[day].push(event);
        }
      });
    }
    
    return dayGroups;
  };

  const isWeekDayType = record.plannerType === 'week_day';
  const currentWeek = Math.floor((startPosition - 1) / 7) + 1;
  const dayGroups = isWeekDayType ? groupEventsByDay(currentEvents || [], currentWeek) : {};

  const handleOpenSubWorkoutCreate = (dayNumber?: number) => {
    if (dayNumber) {
      setSelectedDay(dayNumber);
    }
    setShowCreateSubWorkoutDialog(true);
  };
  
  const handleCloseSubWorkoutCreate = () => {
    setShowCreateSubWorkoutDialog(false);
  };

  const handleDeleteSuccess = () => {
    notify('Deleted successfully', { type: 'success' });
    console.log('[DELETE SUCCESS] Comprehensive calendar refresh initiated');
    
    // Step 1: Clear all caches immediately
    clearExpansionCache();
    console.log('[DELETE SUCCESS] Expansion cache cleared');
    
    // Step 2: Clear all local state variables to force fresh data
    setAllRecurringEvents([]); // Clear recurring events state
    setOptimisticEvents([]); // Clear optimistic updates
    setIsUpdating(false); // Reset updating state
    console.log('[DELETE SUCCESS] All local state cleared');
    
    // Step 3: Invalidate React Admin caches by calling refresh
    refresh();
    console.log('[DELETE SUCCESS] React Admin refresh called');
    
    // Step 4: Force useEffect re-runs by incrementing counter
    setRefreshCounter(prev => {
      console.log('[DELETE SUCCESS] Refresh counter incremented:', prev + 1);
      return prev + 1;
    });
    
    // Step 5: Comprehensive refetch with additional delay for drag operations
    setTimeout(() => {
      console.log('[DELETE SUCCESS] Secondary comprehensive refresh and refetch');
      clearExpansionCache();
      setAllRecurringEvents([]);
      setOptimisticEvents([]);
      refresh();
      refetch();
      refetchAllEvents();
      setRefreshCounter(prev => prev + 1);
    }, 500);
    
    console.log('[DELETE SUCCESS] Comprehensive refresh completed');
  };

  const handleEditWorkout = (plannerEvent: any) => {
    // For recurring events, edit the parent event
    let eventToEdit = plannerEvent;
    if (plannerEvent.isRecurring && plannerEvent.parentEventId) {
      // Find the parent event
      const parentEvent = rawEvents?.find((event: any) => event.id === plannerEvent.parentEventId);
      if (parentEvent) {
        eventToEdit = parentEvent;
      }
    }
    
    if (eventToEdit) {
      setSelectedPlannerEvent(eventToEdit);
      setShowEditWorkoutDialog(true);
    }
  };

  const handleCloseEditWorkout = () => {
    setShowEditWorkoutDialog(false);
    setSelectedPlannerEvent(null);
  };

  // Add debouncing for date changes
  const dateChangeTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  
  const handleDateChange = useCallback((startPosition: number, endPosition: number) => {
    console.log(`handleDateChange: ${startPosition}-${endPosition}`);
    
    // Set loading state immediately
    setIsNavigating(true);
    
    // Clear any pending updates
    if (dateChangeTimeoutRef.current) {
      clearTimeout(dateChangeTimeoutRef.current);
    }
    
    // Debounce the state updates to prevent multiple rapid calls
    dateChangeTimeoutRef.current = setTimeout(() => {
      setStartPosition(startPosition);
      setEndPosition(endPosition);
      dateChangeTimeoutRef.current = null;
    }, 100); // 100ms debounce
  }, [])

  const handleDeleteWorkout = (plannerEvent: any) => {
    // For recurring events, delete the parent event (which will delete all occurrences)
    let eventToDelete = plannerEvent;
    if (plannerEvent.isRecurring && plannerEvent.parentEventId) {
      // Find the parent event
      const parentEvent = rawEvents?.find((event: any) => event.id === plannerEvent.parentEventId);
      if (parentEvent) {
        eventToDelete = parentEvent;
      }
    }
    
    if (eventToDelete && Number.isInteger(eventToDelete.id)) {
      deleteOne(
        'planner_events',
        { id: eventToDelete.id, previousData: eventToDelete },
        {
          onSuccess: handleDeleteSuccess,
          onError: (error: any) => notify(`Error: ${error.message}`, { type: 'warning' }),
        }
      );
    }
  };

  const handleResort = (newIdOrder: Array<number>) => {
    // Filter out recurring event IDs (they have decimal parts)
    const baseEventIds = newIdOrder.filter(id => Number.isInteger(id));
    
    // Only send base event IDs to the backend
    if (baseEventIds.length === 0) {
      return Promise.resolve(); // Nothing to sort
    }
    
    // Set optimistic state immediately
    const currentData = currentEvents || [];
    const reorderedData = newIdOrder.map(id => 
      currentData.find((item: any) => Math.abs(item.id - id) < 0.0001) // Use tolerance for floating point comparison
    ).filter(Boolean);
    
    setOptimisticEvents(reorderedData);
    setIsUpdating(true);
    
    return dataProvider.updateForSpecial(
        `planner_events/sort`, 
        {
          data: {
            order: baseEventIds, // Only send base event IDs
          },
        }
      )
      .then((result: any) => {
        // Successfully updated - clear optimistic state and refresh data
        setOptimisticEvents([]);
        refresh();
        return result;
      })
      .catch((error: any) => {
        // Reset optimistic state on error
        setOptimisticEvents([]);
        notify(`Error updating order: ${error.message}`, { type: 'error' });
        throw error;
      })
      .finally(() => {
        setIsUpdating(false);
      });
  };

  return (
    <Paper
      className="box-component"
      elevation={0}
      sx={{
        borderRadius: 2,
        backgroundColor: 'background.default',
        p: 3,
        minHeight: 300,
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      <Box>
        <DateChanger record={record} onChange={handleDateChange} isLoading={isNavigating} />
      </Box>
      {
        (isNavigating || (plannerLoading && !currentEvents) || (allEventsLoading && !allRecurringEvents.length)) ? (
          <Box sx={{ padding: '60px 0', textAlign: 'center' }}>
            <Loading sx={{ padding: '20px 0'}} />
            <Typography sx={{ mt: 1, color: 'text.secondary', fontSize: '14px' }}>Loading events...</Typography>
          </Box>
        ) : (
          <>
            {isWeekDayType ? (
              // Weekly grid layout for week_day planner type
              <WeeklyGridLayout 
                dayGroups={dayGroups}
                onEditWorkout={handleEditWorkout}
                onDeleteWorkout={handleDeleteWorkout}
                onAddWorkout={handleOpenSubWorkoutCreate}
                isUpdating={isUpdating}
                onResort={handleResort}
              />
            ) : (
              // Original single-day layout for other planner types
              <>
                {!currentEvents?.length && (
                  <Box flex={1} display="flex" alignItems="center" justifyContent="center">
                    <Typography fontStyle="italic" color="text.secondary">
                      There are no workouts added at the moment.
                    </Typography>
                  </Box>
                )}
                <DragSortableContainer 
                  updating={isUpdating}
                  data={currentEvents || []}
                  onChange={(data: any[]) => {
                    return handleResort(data.map(it => it.id))
                  }} 
                  renderItem={(item, listener) => {
                    return (
                      <WorkoutItem 
                        workout={item}
                        listener={listener} 
                        onEdit={handleEditWorkout}
                        onDelete={handleDeleteWorkout}
                      />
                    )
                  }} 
                />
              </>
            )}
          </>
        )
      }
      {showCreateSubWorkoutDialog && (
        <PlannerEventCreate 
          handleClose={handleCloseSubWorkoutCreate} 
          redirectResourceId={Number(record.id)}
          resource="workouts"
          plannerId={record.plannerId}
          plannerType={record.plannerType}
          startPosition={isWeekDayType ? (currentWeek - 1) * 7 + selectedDay : startPosition}
          endPosition={isWeekDayType ? (currentWeek - 1) * 7 + selectedDay : endPosition}
          onSuccess={() => {
            console.log('[PARENT onSuccess CREATE] Comprehensive calendar refresh initiated');
            
            // Step 1: Clear all caches immediately
            clearExpansionCache();
            console.log('[PARENT onSuccess CREATE] Expansion cache cleared');
            
            // Step 2: Clear all local state variables to force fresh data
            setAllRecurringEvents([]); // Clear recurring events state
            setOptimisticEvents([]); // Clear optimistic updates
            setIsUpdating(false); // Reset updating state
            console.log('[PARENT onSuccess CREATE] All local state cleared');
            
            // Step 3: Invalidate React Admin caches by calling refresh
            refresh();
            console.log('[PARENT onSuccess CREATE] React Admin refresh called');
            
            // Step 4: Force useEffect re-runs by incrementing counter
            setRefreshCounter(prev => {
              console.log('[PARENT onSuccess CREATE] Refresh counter incremented:', prev + 1);
              return prev + 1;
            });
            
            // Step 5: Additional comprehensive refresh after delay to ensure backend sync
            setTimeout(() => {
              console.log('[PARENT onSuccess CREATE] Secondary comprehensive refresh');
              clearExpansionCache();
              setAllRecurringEvents([]);
              setOptimisticEvents([]);
              refresh();
              setRefreshCounter(prev => prev + 1);
            }, 800);
            
            console.log('[PARENT onSuccess CREATE] Comprehensive refresh completed');
          }}
        />
      )}
      {showEditWorkoutDialog && selectedPlannerEvent && (
        <PlannerEventUpdate 
          handleClose={handleCloseEditWorkout}
          redirectResourceId={Number(record.id)}
          resource="workouts"
          plannerId={record.plannerId}
          plannerType={record.plannerType}
          initialData={selectedPlannerEvent}
          onSuccess={() => {
            console.log('[PARENT onSuccess UPDATE] Comprehensive calendar refresh initiated');
            
            // Step 1: Clear all caches immediately
            clearExpansionCache();
            console.log('[PARENT onSuccess UPDATE] Expansion cache cleared');
            
            // Step 2: Clear all local state variables to force fresh data
            setAllRecurringEvents([]); // Clear recurring events state
            setOptimisticEvents([]); // Clear optimistic updates
            setIsUpdating(false); // Reset updating state
            console.log('[PARENT onSuccess UPDATE] All local state cleared');
            
            // Step 3: Invalidate React Admin caches by calling refresh
            refresh();
            console.log('[PARENT onSuccess UPDATE] React Admin refresh called');
            
            // Step 4: Force useEffect re-runs by incrementing counter
            setRefreshCounter(prev => {
              console.log('[PARENT onSuccess UPDATE] Refresh counter incremented:', prev + 1);
              return prev + 1;
            });
            
            // Step 5: Additional comprehensive refresh after delay to ensure backend sync
            setTimeout(() => {
              console.log('[PARENT onSuccess UPDATE] Secondary comprehensive refresh');
              clearExpansionCache();
              setAllRecurringEvents([]);
              setOptimisticEvents([]);
              refresh();
              setRefreshCounter(prev => prev + 1);
            }, 800);
            
            console.log('[PARENT onSuccess UPDATE] Comprehensive refresh completed');
          }}
        />
      )}
      {!isWeekDayType && (
        <Box sx={{textAlign: 'center', mt: '24px'}}>
          <CustomCreateButton onClick={() => handleOpenSubWorkoutCreate()} label='Add a Workout' />
        </Box>
      )}
    </Paper>
  );
}

const StyledWorkItem = styled('div')(() => ({
  backgroundColor: themeArgs.light.presetColorSeries.white,
  borderRadius: themeArgs.common.shapeBorderRadius,
  marginTop: '16px',
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  padding: '28px 23px',
}));

function WorkoutItem({ 
  workout, 
  onEdit, 
  onDelete,
  listener
}: { 
  workout: any, 
  // eslint-disable-next-line no-unused-vars
  onEdit: (record: any) => void, 
  // eslint-disable-next-line no-unused-vars
  onDelete: (record: any) => void,
  listener?: SyntheticListenerMap,
}) {
  return (
    <StyledWorkItem>
      <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ flex: 1 }}>
        <Grid container gap='8px' display={'flex'} direction={'column'}>
          <Stack direction="row" spacing={1} alignItems="center">
            <Typography fontWeight={700}>{workout?.name || "Workout Name"}</Typography>
            {workout?.isRecurring && (
              <Typography 
                variant="caption" 
                sx={{ 
                  backgroundColor: 'primary.light', 
                  color: 'primary.main',
                  px: 1,
                  py: 0.25,
                  borderRadius: 1,
                  fontWeight: 500
                }}
              >
                Recurring
              </Typography>
            )}
          </Stack>
          <div>
            <ShowBase resource="workouts" id={workout.target.id}>
              <Stack direction="row" spacing={1}>
                <WithRecord render={(record:  any) => (record.tags?.map((tag: any) => (
                    <ChipField key={tag?.id} record={tag} source='name' className="show-options"/>
                  )))
                }/>
              </Stack>
            </ShowBase>
          </div>
            
        </Grid>
      </Stack>
      <Stack 
        direction="row" 
        divider={<Divider orientation="vertical" flexItem />} 
        spacing={1}
        alignItems={'center'}
        sx={{height: '20px'}}
      >
        <ActionMenu
          record={workout}
          ableToDuplicate={false}
          onEdit={onEdit}
          onDelete={onDelete}
          deleteButtonText="Delete"
        />
        <CustomIcon filename="grip-horizontal.svg" {...listener} width={'24px'} height={'24px'} />
      </Stack>
    </StyledWorkItem>
  );
}

// eslint-disable-next-line no-unused-vars
function DateChanger({ record, onChange, isLoading }: {  record: any, onChange?: (startPosition: number, endPosition: number) => void, isLoading?: boolean }) { 
  const { plannerType } = record;
  const [ weekNo, setWeekNo ] = useState(1);
  const [ normalNum, setNormalNum ] = useState(1);

  const arrowButtonSX = {
    borderRadius: '4px',
    minWidth: 'unset',
    width: '24px',
    height: '24px',
    '& svg': {
      width: '16px !important',
    }
  }

  const isWeekDay = plannerType === 'week_day'
  const isStatic = plannerType === 'static'

  useEffect(() => {
    let startPosition = 0
    let endPosition = 0
    if (isWeekDay) {
      // For week_day type, load all 7 days of the current week
      startPosition = (weekNo - 1) * 7 + 1
      endPosition = (weekNo - 1) * 7 + 7
    } else if (isStatic) {
      startPosition = 1
      endPosition = 99999
    } else {
      startPosition = endPosition = normalNum
    }

    onChange?.(startPosition, endPosition)
  }, [weekNo, normalNum])

  

  const handleArrowClick = (direction: 'previous' | 'next', isWeekChange?: boolean) => {
    console.log(`${direction === 'next' ? 'Next' : 'Previous'} arrow clicked`, { isWeekChange, currentWeekNo: weekNo });
    
    if (direction === 'previous') {
      if (isWeekChange) {
        setWeekNo(prev => prev - 1);
      } else {
        setNormalNum(prev => prev - 1);
      }
    } else if (direction === 'next') {
      if (isWeekChange) {
        setWeekNo(prev => prev + 1);
      } else {  
        setNormalNum(prev => prev + 1);
      }
    }
  };

  
  const normalText = {
    daily: 'Day',
    weekly: 'Week',
    monthly: 'Month',
    week_day: 'Day'
  }[plannerType as string]
  

  if (isStatic) return null

  return (
    <Stack direction="column" spacing={3}>
      {isWeekDay ? (
        // For week_day type, only show week navigation
        <Stack direction="row" justifyContent="center">
          <Button
            key="previous"
            startIcon={<ArrowBackIosIconNew />}
            className='arrow-icon'
            sx={arrowButtonSX}
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              handleArrowClick('previous', true);
            }}
            disabled={weekNo === 1 || isLoading}
          />
          <Typography sx={{ 
            fontSize: '16px', 
            fontWeight: 500, 
            m: '0px 16px',
            opacity: isLoading ? 0.5 : 1,
            transition: 'opacity 0.3s ease'
          }}>Week {weekNo}</Typography>
          <Button
            key="next"
            startIcon={<ArrowForwardIosIcon />}
            className='arrow-icon'
            sx={arrowButtonSX}
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              handleArrowClick('next', true);
            }}
            disabled={isLoading}
          />
        </Stack>
      ) : (
        // For other planner types, show day/week/month navigation
        <Stack direction="row" justifyContent="center">
          <Button
            key="previous"
            startIcon={<ArrowBackIosIconNew />}
            className='arrow-icon'
            sx={arrowButtonSX}
            onClick={() => handleArrowClick('previous')}
            disabled={normalNum === 1 || isLoading}
          />
          <Typography sx={{ 
            fontSize: '16px', 
            fontWeight: 500, 
            m: '0px 16px',
            opacity: isLoading ? 0.5 : 1,
            transition: 'opacity 0.3s ease'
          }}>{normalText} {normalNum}</Typography>
          <Button
            key="next"
            startIcon={<ArrowForwardIosIcon />}
            className='arrow-icon'
            sx={arrowButtonSX}
            onClick={() => handleArrowClick('next')}
            disabled={isLoading}
          />
        </Stack>
      )}
    </Stack>
  )
}

// Weekly Grid Layout Component for week_day planner type
interface WeeklyGridLayoutProps {
  dayGroups: { [key: number]: any[] };
  onEditWorkout: (workout: any) => void;
  onDeleteWorkout: (workout: any) => void;
  onAddWorkout: (dayNumber: number) => void;
  isUpdating: boolean;
  onResort: (newIdOrder: number[]) => Promise<any>;
}

function WeeklyGridLayout({ 
  dayGroups, 
  onEditWorkout, 
  onDeleteWorkout, 
  onAddWorkout, 
  isUpdating, 
  onResort 
}: WeeklyGridLayoutProps) {
  const dayNames = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
  
  return (
    <Box sx={{ mt: 2 }}>
      <Grid container spacing={1}>
        {dayNames.map((dayName, index) => {
          const dayNumber = index + 1;
          const dayEvents = dayGroups[dayNumber] || [];
          
          return (
            <Grid item xs={12} sm={6} md={4} lg={1.71} xl={1.71} key={dayNumber}>
              <Paper
                elevation={1}
                sx={{
                  p: 1.5,
                  minHeight: 200,
                  display: 'flex',
                  flexDirection: 'column',
                  backgroundColor: 'background.paper',
                  border: '1px solid',
                  borderColor: 'divider',
                  overflow: 'hidden',
                }}
              >
                <Typography variant="h6" sx={{ mb: 1, fontSize: '14px', fontWeight: 600 }}>
                  {dayName}
                </Typography>
                
                {dayEvents.length > 0 ? (
                  <DragSortableContainer 
                    updating={isUpdating}
                    data={dayEvents}
                    onChange={(data: any[]) => {
                      return onResort(data.map(it => it.id))
                    }} 
                    renderItem={(item, listener) => (
                      <Box sx={{ mb: 1 }}>
                        <CompactWorkoutItem 
                          workout={item}
                          listener={listener} 
                          onEdit={onEditWorkout}
                          onDelete={onDeleteWorkout}
                        />
                      </Box>
                    )} 
                  />
                ) : (
                  <Box 
                    flex={1} 
                    display="flex" 
                    alignItems="center" 
                    justifyContent="center"
                    sx={{ minHeight: 120 }}
                  >
                    <Typography 
                      variant="body2" 
                      color="text.secondary" 
                      fontStyle="italic"
                      textAlign="center"
                    >
                      No workouts
                    </Typography>
                  </Box>
                )}
                
                <Box sx={{ mt: 'auto', pt: 1 }}>
                  <Button
                    variant="outlined"
                    size="small"
                    fullWidth
                    onClick={() => onAddWorkout(dayNumber)}
                    sx={{ 
                      fontSize: '11px',
                      py: 0.5,
                      px: 1,
                      borderColor: 'primary.main',
                      color: 'primary.main',
                      textTransform: 'none',
                      '&:hover': {
                        backgroundColor: 'primary.main',
                        color: 'white',
                      }
                    }}
                  >
                    + Add Workout
                  </Button>
                </Box>
              </Paper>
            </Grid>
          );
        })}
      </Grid>
    </Box>
  );
}

// Compact Workout Item Component for weekly grid layout
const StyledCompactWorkItem = styled('div')(() => ({
  backgroundColor: themeArgs.light.presetColorSeries.white,
  borderRadius: themeArgs.common.shapeBorderRadius,
  display: 'flex',
  flexDirection: 'column',
  padding: '12px 8px',
  border: '1px solid #e0e0e0',
  position: 'relative',
  minHeight: '80px',
  '&:hover': {
    boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
  }
}));

function CompactWorkoutItem({ 
  workout, 
  onEdit, 
  onDelete,
  listener
}: { 
  workout: any, 
  onEdit: (record: any) => void, 
  onDelete: (record: any) => void,
  listener?: SyntheticListenerMap,
}) {
  return (
    <StyledCompactWorkItem>
      {/* Drag Handle */}
      <Box sx={{ position: 'absolute', top: 4, right: 4 }}>
        <CustomIcon filename="grip-horizontal.svg" {...listener} width={'16px'} height={'16px'} />
      </Box>
      
      {/* Workout Content */}
      <Box sx={{ pr: 2, mb: 1 }}>
        <Stack direction="row" spacing={0.5} alignItems="flex-start">
          <Typography 
            variant="body2" 
            fontWeight={600}
            sx={{ 
              fontSize: '12px',
              lineHeight: 1.2,
              wordBreak: 'break-word',
              overflow: 'hidden',
              display: '-webkit-box',
              WebkitLineClamp: 2,
              WebkitBoxOrient: 'vertical',
              mb: 0.5,
              flex: 1
            }}
          >
            {workout?.name || "Workout Name"}
          </Typography>
          {workout?.isRecurring && (
            <Box
              sx={{
                backgroundColor: 'primary.light',
                color: 'primary.main',
                px: 0.5,
                py: 0.1,
                borderRadius: 0.5,
                fontSize: '9px',
                fontWeight: 600,
                whiteSpace: 'nowrap'
              }}
            >
              R
            </Box>
          )}
        </Stack>
        
        {/* Tags */}
        <ShowBase resource="workouts" id={workout.target.id}>
          <WithRecord render={(record: any) => (
            <Stack direction="row" spacing={0.5} sx={{ flexWrap: 'wrap', gap: 0.5 }}>
              {record.tags?.slice(0, 2).map((tag: any) => (
                <Box
                  key={tag?.id}
                  sx={{
                    backgroundColor: '#f5f5f5',
                    borderRadius: '4px',
                    padding: '2px 6px',
                    fontSize: '10px',
                    color: '#666',
                    maxWidth: '60px',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    whiteSpace: 'nowrap',
                  }}
                >
                  {tag?.name}
                </Box>
              ))}
              {(record.tags?.length || 0) > 2 && (
                <Box
                  sx={{
                    backgroundColor: '#f5f5f5',
                    borderRadius: '4px',
                    padding: '2px 6px',
                    fontSize: '10px',
                    color: '#666',
                  }}
                >
                  +{(record.tags?.length || 0) - 2}
                </Box>
              )}
            </Stack>
          )}/>
        </ShowBase>
      </Box>
      
      {/* Action Menu */}
      <Box sx={{ mt: 'auto', display: 'flex', justifyContent: 'flex-end' }}>
        <ActionMenu
          record={workout}
          ableToDuplicate={false}
          onEdit={onEdit}
          onDelete={onDelete}
          deleteButtonText="Delete"
        />
      </Box>
    </StyledCompactWorkItem>
  );
}