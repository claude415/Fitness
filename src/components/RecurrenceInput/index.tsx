import React, { useState, useEffect } from 'react';
import { Grid, FormControlLabel, Radio, RadioGroup, FormControl, Checkbox, FormGroup, FormLabel, Typography, Box, TextField } from '@mui/material';
import { SelectInputWithDynamicPlaceholder } from '@/components/SelectInputWithPlaceholder';
import { useForm, FormProvider } from 'react-hook-form';
import { RRule } from 'rrule';

interface RecurrenceInputProps {
  value?: string;
  onChange: (value: string) => void;
  label?: string;
}

type FrequencyType = 'never' | 'daily' | 'weekly' | 'monthly' | 'yearly';

interface RecurrenceSettings {
  frequency: FrequencyType;
  interval: number;
  weekdays: number[];
  monthlyType: 'day' | 'weekday';
  endType: 'never' | 'count' | 'until';
  count: number;
  until: string;
}

const WEEKDAY_OPTIONS = [
  { value: RRule.SU.weekday, label: 'Sunday' },
  { value: RRule.MO.weekday, label: 'Monday' },
  { value: RRule.TU.weekday, label: 'Tuesday' },
  { value: RRule.WE.weekday, label: 'Wednesday' },
  { value: RRule.TH.weekday, label: 'Thursday' },
  { value: RRule.FR.weekday, label: 'Friday' },
  { value: RRule.SA.weekday, label: 'Saturday' },
];



const parseRRule = (rruleString: string): RecurrenceSettings => {
  if (!rruleString || rruleString === 'never') {
    return {
      frequency: 'never',
      interval: 1,
      weekdays: [],
      monthlyType: 'day',
      endType: 'never',
      count: 10,
      until: '',
    };
  }

  try {
    // Add "RRULE:" prefix if it's missing for parsing
    const fullRruleString = rruleString.startsWith('RRULE:') ? rruleString : `RRULE:${rruleString}`;
    const rule = RRule.fromString(fullRruleString);
    const options = rule.options;
    
    let frequency: FrequencyType = 'daily';
    if (options.freq === RRule.DAILY) frequency = 'daily';
    else if (options.freq === RRule.WEEKLY) frequency = 'weekly';
    else if (options.freq === RRule.MONTHLY) frequency = 'monthly';
    else if (options.freq === RRule.YEARLY) frequency = 'yearly';

    const weekdays = options.byweekday ? options.byweekday.map((wd: any) => {
      return typeof wd === 'number' ? wd : wd.weekday;
    }) : [];

    let endType: 'never' | 'count' | 'until' = 'never';
    if (options.count) endType = 'count';
    else if (options.until) endType = 'until';

    return {
      frequency,
      interval: options.interval || 1,
      weekdays,
      monthlyType: 'day',
      endType,
      count: options.count || 10,
      until: options.until ? options.until.toISOString().split('T')[0] : '',
    };
  } catch (error) {
    console.error('Error parsing RRule:', error);
    return {
      frequency: 'never',
      interval: 1,
      weekdays: [],
      monthlyType: 'day',
      endType: 'never',
      count: 10,
      until: '',
    };
  }
};

const buildRRule = (settings: RecurrenceSettings): string => {
  if (settings.frequency === 'never') {
    return '';
  }

  const options: any = {
    freq: RRule.DAILY,
    interval: settings.interval,
  };

  switch (settings.frequency) {
    case 'daily':
      options.freq = RRule.DAILY;
      break;
    case 'weekly':
      options.freq = RRule.WEEKLY;
      if (settings.weekdays.length > 0) {
        options.byweekday = settings.weekdays;
      }
      break;
    case 'monthly':
      options.freq = RRule.MONTHLY;
      break;
    case 'yearly':
      options.freq = RRule.YEARLY;
      break;
  }

  if (settings.endType === 'count') {
    options.count = settings.count;
  } else if (settings.endType === 'until' && settings.until) {
    options.until = new Date(settings.until);
  }

  try {
    const rule = new RRule(options);
    const rruleString = rule.toString();
    // Remove the "RRULE:" prefix to match API expectations
    return rruleString.replace(/^RRULE:/, '');
  } catch (error) {
    console.error('Error building RRule:', error);
    return '';
  }
};

export const RecurrenceInput: React.FC<RecurrenceInputProps> = ({
  value = '',
  onChange,
  label = 'Repeat',
}) => {
  const [settings, setSettings] = useState<RecurrenceSettings>(() => parseRRule(value));
  
  // Create form context for SelectInputWithDynamicPlaceholder
  const methods = useForm({
    defaultValues: {
      frequency: settings.frequency
    }
  });

  // Update form when settings change
  useEffect(() => {
    methods.setValue('frequency', settings.frequency);
  }, [settings.frequency, methods]);

  // Update settings when value prop changes
  useEffect(() => {
    const newSettings = parseRRule(value);
    setSettings(newSettings);
    methods.setValue('frequency', newSettings.frequency);
  }, [value, methods]);

  useEffect(() => {
    const rruleString = buildRRule(settings);
    onChange(rruleString);
  }, [settings, onChange]);

  const handleSettingsChange = (newSettings: Partial<RecurrenceSettings>) => {
    setSettings((prev) => ({ ...prev, ...newSettings }));
  };

  const handleWeekdayToggle = (weekday: number) => {
    const newWeekdays = settings.weekdays.includes(weekday)
      ? settings.weekdays.filter(w => w !== weekday)
      : [...settings.weekdays, weekday];
    handleSettingsChange({ weekdays: newWeekdays });
  };

  return (
    <FormProvider {...methods}>
      <SelectInputWithDynamicPlaceholder
        source="frequency"
        label={label}
        choices={[
          { id: 'never', name: 'Never' },
          { id: 'daily', name: 'Daily' },
          { id: 'weekly', name: 'Weekly' },
          { id: 'monthly', name: 'Monthly' },
          { id: 'yearly', name: 'Yearly' },
        ]}
        onChange={(e) => handleSettingsChange({ frequency: e.target.value as FrequencyType })}
        fullWidth
        placeholder="Choose from a list of options"
      />

      {settings.frequency !== 'never' && (
        <Box sx={{ mt: 2 }}>
          <Grid container spacing={2} alignItems="center" sx={{ mb: 2 }}>
            <Grid item xs={6}>
              <TextField
                type="number"
                label="Every"
                value={settings.interval}
                onChange={(e) => handleSettingsChange({ interval: parseInt(e.target.value) || 1 })}
                inputProps={{ min: 1 }}
                size="small"
                fullWidth
                variant="outlined"
              />
            </Grid>
            <Grid item xs={6}>
              <Typography 
                variant="body2" 
                sx={{ 
                  fontSize: '0.875rem',
                  color: 'text.secondary',
                  alignSelf: 'center',
                  mt: 2
                }}
              >
                {settings.frequency === 'daily' && (settings.interval === 1 ? 'day' : 'days')}
                {settings.frequency === 'weekly' && (settings.interval === 1 ? 'week' : 'weeks')}
                {settings.frequency === 'monthly' && (settings.interval === 1 ? 'month' : 'months')}
                {settings.frequency === 'yearly' && (settings.interval === 1 ? 'year' : 'years')}
              </Typography>
            </Grid>
          </Grid>

          {settings.frequency === 'weekly' && (
            <Box sx={{ mb: 2 }}>
              <FormLabel 
                component="legend"
                sx={{ 
                  fontSize: '0.875rem',
                  fontWeight: 500,
                  color: 'text.primary',
                  mb: 1,
                  display: 'block'
                }}
              >
                On days:
              </FormLabel>
              <FormGroup row>
                {WEEKDAY_OPTIONS.map((day) => (
                  <FormControlLabel
                    key={day.value}
                    control={
                      <Checkbox
                        size="small"
                        checked={settings.weekdays.includes(day.value)}
                        onChange={() => handleWeekdayToggle(day.value)}
                      />
                    }
                    label={day.label.slice(0, 3)}
                    sx={{ 
                      '& .MuiFormControlLabel-label': { fontSize: '0.75rem' },
                      mr: 1
                    }}
                  />
                ))}
              </FormGroup>
            </Box>
          )}

          <Box sx={{ mt: 2 }}>
            <FormControl component="fieldset" fullWidth>
              <FormLabel>
                End
              </FormLabel>
              <RadioGroup
                value={settings.endType}
                onChange={(e) => handleSettingsChange({ endType: e.target.value as 'never' | 'count' | 'until' })}
              >
                <FormControlLabel 
                  value="never" 
                  control={<Radio size="small" />} 
                  label="Never"
                  sx={{ '& .MuiFormControlLabel-label': { fontSize: '0.875rem' } }}
                />
                <FormControlLabel 
                  value="count" 
                  control={<Radio size="small" />} 
                  label={
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <Typography sx={{ fontSize: '0.875rem' }}>After</Typography>
                      <TextField
                        type="number"
                        value={settings.count}
                        onChange={(e) => handleSettingsChange({ count: parseInt(e.target.value) || 10 })}
                        inputProps={{ min: 1 }}
                        size="small"
                        variant="outlined"
                        sx={{ width: 80 }}
                        disabled={settings.endType !== 'count'}
                      />
                      <Typography sx={{ fontSize: '0.875rem' }}>occurrences</Typography>
                    </Box>
                  }
                  sx={{ 
                    alignItems: 'flex-start',
                    '& .MuiFormControlLabel-label': { fontSize: '0.875rem' }
                  }}
                />
              </RadioGroup>
            </FormControl>
          </Box>
        </Box>
      )}
    </FormProvider>
  );
};

export default RecurrenceInput;