import { useRecordContext, DateFieldProps } from 'react-admin';
import { Typography } from '@mui/material';
import pluralize from 'pluralize';

const DEFAULT_LOCALE = 'en-US';
const locale = import.meta.env.VITE_DATE_LOCALE || DEFAULT_LOCALE;

// Function to get ordinal suffix (st, nd, rd, th)
const getOrdinalSuffix = (day: number): string => {
  if (day >= 11 && day <= 13) return 'th';
  const lastDigit = day % 10;
  switch (lastDigit) {
    case 1: return 'st';
    case 2: return 'nd';
    case 3: return 'rd';
    default: return 'th';
  }
};

// Function to format date/time with ordinal day
export const formatCustomDate = (date: Date, locales: string, showDate: boolean, showTime: boolean): JSX.Element => {
  const day = date.getDate();
  const month = date.toLocaleString(locales, { month: 'short' });
  const year = date.getFullYear();
  const time = date.toLocaleTimeString(locales, { hour: '2-digit', minute: '2-digit' });

  return (
    <>
      {showDate && (
        <>
          {day}
          <sup style={{ fontSize: '0.6em' }}>{getOrdinalSuffix(day)}</sup> {month} {year}
        </>
      )}
      {showDate && showTime && ', '}
      {showTime && time}
    </>
  );
};

export const getTimeAgo = (date: Date, locales = locale): string => {
  const now = new Date();
  const diffInSeconds = Math.floor((now.getTime() - date.getTime()) / 1000);
  
  // Less than a minute
  if (diffInSeconds < 60) {
    return 'just now';
  }
  
  // Minutes
  const diffInMinutes = Math.floor(diffInSeconds / 60);
  if (diffInMinutes < 60) {
    return `${pluralize('minute', diffInMinutes, true)} ago`;
  }
  
  // Hours
  const diffInHours = Math.floor(diffInMinutes / 60);
  if (diffInHours < 24) {
    return `${pluralize('hour', diffInHours, true)} ago`;
  }
  
  // Days
  const diffInDays = Math.floor(diffInHours / 24);
  if (diffInDays < 7) {
    return `${pluralize('day', diffInDays, true)} ago`;
  }
  
  // Weeks
  const diffInWeeks = Math.floor(diffInDays / 7);
  if (diffInWeeks < 4) {
    return `${pluralize('week', diffInWeeks, true)} ago`;
  }
  
  // Months
  const diffInMonths = Math.floor(diffInDays / 30);
  if (diffInMonths < 12) {
    return `${pluralize('month', diffInMonths, true)} ago`;
  }
  
  // Years
  const diffInYears = Math.floor(diffInDays / 365);
  return `${pluralize('year', diffInYears, true)} ago`;
};

// Extend DateFieldProps to include new props
interface CustomDateFieldProps extends DateFieldProps {
  showTimeAgo?: boolean;
}

export const CustomDateField = (props: CustomDateFieldProps) => {
  const { source, showDate = true, showTime = false, showTimeAgo = false, locales = locale, ...rest } = props;
  const record = useRecordContext(props);

  if (!record || !source || !record[source]) {
    return null;
  }

  const date = new Date(record[source]);

  // If showTimeAgo is true, display relative time
  if (showTimeAgo) {
    return (
      <Typography component="span" variant="body2" title={date.toLocaleString(locales)} {...rest}>
        {getTimeAgo(date, locales)}
      </Typography>
    );
  }

  return (
    <Typography component="span" variant="body2" {...rest}>
      {formatCustomDate(date, locales, showDate, showTime)}
    </Typography>
  );
};
