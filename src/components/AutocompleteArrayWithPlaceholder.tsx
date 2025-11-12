import { AutocompleteArrayInput, AutocompleteArrayInputProps } from 'react-admin';
import { useFormContext, useWatch } from 'react-hook-form';

type Props = AutocompleteArrayInputProps & {
  placeholder?: string;
};

export function AutocompleteArrayInputWithDynamicPlaceholder(props: Props) {
  const { control } = useFormContext();
  const { source, placeholder, TextFieldProps, ...rest } = props;
  if (!source) return null;
  const value = useWatch({ control, name: source });

  // Use the passed placeholder, or fallback to a default
  const isEmpty = Array.isArray(value) ? value.length === 0 : !value;
  const dynamicPlaceholder = isEmpty ? placeholder : '';

  return (
    <AutocompleteArrayInput
      source={source}
      {...rest}
      forcePopupIcon={true}
      TextFieldProps={{
        ...TextFieldProps,
        placeholder: dynamicPlaceholder,
      }}
    />
  );
}