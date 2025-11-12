import { SelectInput, SelectInputProps } from 'react-admin';
import { useFormContext, useWatch } from 'react-hook-form';
import React from 'react';
import { styled } from '@mui/material/styles';

// Add a placeholder prop to the type
export type SelectInputWithDynamicPlaceholderProps = SelectInputProps & {
  placeholder?: string;
};

const StyledSelectInput = styled(SelectInput)(({ placeholder }) => ({
  '& .MuiSelect-outlined': {
    position: 'relative',
    '&::before': {
      // content: '"Choose from a list of options"',
      content: '"' + (placeholder || '"Choose from a list of options"') + '"',
      position: 'absolute',
      left: '0px',
      top: '50%',
      transform: 'translateY(-50%)',
      color: '#26262633',
      fontSize: '13px',
      fontWeight: '400',
      lineHeight: '22px',
      opacity: '100% !important',
      pointerEvents: 'none',
      zIndex: 1,
    },
    '&.Mui-focused::before': {
      display: 'none',
    },
    '&.Mui-disabled::before': {
      display: 'none',
    },
    '&[aria-expanded="true"]::before': {
      display: 'none',
    },
  },
}));

export const SelectInputWithDynamicPlaceholder = React.forwardRef<HTMLInputElement, SelectInputWithDynamicPlaceholderProps>(
  (props, ref) => {
    const { control } = useFormContext();
    const { source, placeholder, ...rest } = props;
    if (!source) return null;
    const value = useWatch({ control, name: source });

    // For single value, empty means value is null, undefined, or empty string
    const isEmpty = value === undefined || value === null || value === '';

    return (
      <StyledSelectInput
        placeholder={placeholder}
        source={source}
        {...rest}
        sx={{
          marginTop: 0,
          '& .MuiSelect-outlined::before': {
            display: isEmpty ? 'block' : 'none',
          }
        }}
      />
    );
  }
); 