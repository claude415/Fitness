import React, { useState } from 'react';
import { TextInput, TextInputProps } from 'react-admin';
import { useWatch, useFormContext } from 'react-hook-form';

interface CharacterCountTextInputProps extends TextInputProps {
  maxLength?: number;
  helperTextPrefix?: string;
}

const CharacterCountTextInput = (props: CharacterCountTextInputProps) => {
  const { 
    source, 
    maxLength = 2000, 
    helperTextPrefix = '',
    helperText,
    ...rest 
  } = props;
  
  const { control } = useFormContext();
  const value = useWatch({ control, name: source }) || '';
  const currentLength = value.length;
  
  // Construct the helper text with character count
  const dynamicHelperText = `${helperTextPrefix}${currentLength}/${maxLength} character limit`;
  
  return (
    <TextInput
      source={source}
      helperText={dynamicHelperText}
      {...rest}
    />
  );
};

export default CharacterCountTextInput;