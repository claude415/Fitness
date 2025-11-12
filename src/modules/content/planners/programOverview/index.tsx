import CustomDialog from "@/components/Dialog"
import BaseTable from "./overviewBaseTable";
import { useGetList } from "react-admin";
import { useEffect, useState } from "react";
import Loading from '@/components/CommonLoading'
import Empty from '@/components/Empty';
import { Button } from "@mui/material";
import { expandAllRecurringEvents, groupExpandedDataByPlannerType, PlannerEvent } from "@/utils/recurringEvents";


type PositionType = 'week_day' | 'daily' | 'weekly' | 'monthly' | 'static' | 'custom_offset';
// function toPositionOffset(plannerType: string): string {
//   switch (plannerType) {
//     case 'week_day':
//       return 'WeekDay'
//     case 'daily':
//       return 'Daily';
//     case 'weekly':
//       return 'Weekly';
//     case 'monthly':
//       return 'Monthly';
//     case 'static':
//       return 'Year';
//     default:
//       return 'custom_offset';
//   }
// }

const groupDataByPlannerType = (plannerType: PositionType, data?: any[], ): any[][][] => {
  let result: any[][][] = [];

  if (!data || !data.length || !plannerType) return result;
  if (plannerType === 'custom_offset') {
    result = [[[]]];
  } else if (plannerType === 'static') {
    result = [[data.map(it => {
      return [it.name]
    })]]
  } else if (plannerType === 'week_day') {
    const map: Record<number, Record<number, string[]>> = {};

    for (const item of data) {
      const start = item.startPosition;
      if (typeof start !== 'number') continue;

      const week = Math.floor((start - 1) / 7);
      const day = (start - 1) % 7;

      if (!map[week]) map[week] = {};
      if (!map[week][day]) map[week][day] = [];

      map[week][day].push(item.name);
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
    const map:Record<number, Array<Array<string>>> = {};
    let lastPosition = 1;
    for (const item of data) {
      const { startPosition, name } = item;
      if (map[startPosition]) {
        map[startPosition][0].push(name)
      } else {
        map[startPosition] = [[name]];
      }

      if (startPosition - lastPosition > 1) {
        for (let i = lastPosition + 1; i < startPosition; i++) {
          map[i] = [[]];
        }
      }

      lastPosition = startPosition;
    }

    result = Object.values(map)
  }

  return result;
};

const getTableTitle = (plannerType: PositionType): {colName: string, rowName: string} => { 
  if (plannerType === 'custom_offset') {
    return { colName: '', rowName: '' }
  } else if (plannerType === 'week_day') {
    return { colName: 'Day', rowName: 'Week' };
  } else if (plannerType === 'daily') {
    return {colName: '', rowName: 'Day'};
  } else if (plannerType === 'weekly') {
    return {colName: '', rowName: 'Week'};
  } else if (plannerType === 'monthly') {
    return {colName: '', rowName: 'Month'};
  } else if (plannerType === 'static') {
    return {colName: '', rowName: ''};
  }
  return {colName: '', rowName: ''};
};

const ProgramOverview = ({handleClose, program}: {
  handleClose: () => void;
  program: any,
}) => {
  const [tableData, setTableData] = useState<any[][][]>([[[]]]);
  const [tableTitle, setTableTitle] = useState<{colName: string, rowName: string}>({colName: '', rowName: ''});
  const { data: plannerEvents, isLoading } = useGetList(
    `planners/${program.plannerId}/planner_events`,
    { 
        pagination: { page: 1, perPage: 999999 }, // 全部获取
        sort: { field: 'id', order: 'ASC' },
    }
  );

  useEffect(() => { 
    if (plannerEvents) {
      // Cast plannerEvents to PlannerEvent[] and expand recurring events
      const typedEvents = plannerEvents as PlannerEvent[];
      
      // Expand recurring events to get all occurrences
      const expandedEvents = expandAllRecurringEvents(
        typedEvents, 
        program.duration || 12, 
        program.plannerType
      );
      
      // Group the expanded events for calendar display
      const groupedData = groupExpandedDataByPlannerType(program.plannerType, expandedEvents);
      
      // Always use the expanded/grouped data to show all recurring occurrences
      setTableData(groupedData);
    }
    setTableTitle(getTableTitle(program.plannerType))
  }, [plannerEvents, program.plannerType, program.duration]);

  const dialogTitle = `${program.name} Overview (${program.plannerType})`

  const handleToEdit = () => {
    handleClose();
    location.hash = `#/programs/${program.id}`;
  };
  return (
    <CustomDialog
      handleClose={handleClose}
      title={dialogTitle}
      actions={[
        <Button 
          key={'edit'}
          variant="outlined" 
          onClick={handleToEdit}
          className="secondary"
          size="small"
        >
          Edit Program
        </Button>,
        <Button 
        key={'close'}
        variant="contained" 
        onClick={handleClose}
        size="small"
        className="primary"
        >
          Close
        </Button>
      ]}
    >
      {
        isLoading ? (
          <Loading sx={{ padding: '60px 20px' }}/>
        ) : plannerEvents?.length ? (
          <BaseTable colName={tableTitle.colName} rowName={tableTitle.rowName} data={tableData}/>
        ) : (
          <Empty description="no workouts"/>
        )
      }
    </CustomDialog>
  )
}

export default ProgramOverview;