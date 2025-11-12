import { AutocompleteInput, AutocompleteInputProps } from 'react-admin';
import { useFormContext, useWatch } from 'react-hook-form';
import React from 'react';

// Add a placeholder prop to the type
export type AutocompleteInputWithDynamicPlaceholderProps = AutocompleteInputProps & {
  placeholder?: string;
};

export const AutocompleteInputWithDynamicPlaceholder = React.forwardRef<HTMLInputElement, AutocompleteInputWithDynamicPlaceholderProps>(
  (props, ref) => {
    const { control } = useFormContext();
    const { source, placeholder, TextFieldProps, ...rest } = props;
    if (!source) return null;
    const value = useWatch({ control, name: source });

    // For single value, empty means value is null, undefined, or empty string
    const isEmpty = value === undefined || value === null || value === '';
    const dynamicPlaceholder = isEmpty ? placeholder : '';

    return (
      <AutocompleteInput
        source={source}
        {...rest}
        forcePopupIcon={true}
        TextFieldProps={{
          ...TextFieldProps,
          placeholder: dynamicPlaceholder,
          inputRef: ref,
        }}
      />
    );
  }
); 