import { ReferenceInput } from "react-admin";
import { AutocompleteInputWithDynamicPlaceholder, AutocompleteInputWithDynamicPlaceholderProps } from "@/components/AutocompleteWithPlaceholder";
import { Chip, Stack, Typography } from "@mui/material";
import React, { useState, useRef } from "react";
import { ExerciseCreate } from "../exercises/create";

export type ExerciseSelectorProps = {
  label?: string;
  placeholder?: string;
  resource?: string;            // e.g. "exercises"
  source: string;              // e.g. "exercise.id" or "resourceId"
};

const filterToQuery = (searchText: string) => ({ keyword: searchText });

function toResourceType(resource: string): string {
  return resource
    .split('_')
    .map(word => {
      // Remove trailing 's' if present and word is longer than 1 character
      let singular = word.length > 1 && word.endsWith('s') ? word.slice(0, -1) : word;
      // Capitalize first letter
      return singular.charAt(0).toUpperCase() + singular.slice(1);
    })
    .join(' ');
}

export const ExerciseSelector = ({ label, placeholder, resource = 'exercises', source, ...rest }: ExerciseSelectorProps & AutocompleteInputWithDynamicPlaceholderProps) => {
  const [showDialog, setShowDialog] = useState(false);
  const autocompleteRef = useRef<HTMLInputElement>(null);

  const handleOpenCreateDialog = () => {
    setShowDialog(true);
    if (autocompleteRef.current) {
      autocompleteRef.current.blur();
    }
  };

  const handleCloseCreateDialog = () => {
    setShowDialog(false);
  };

  const resourceType = toResourceType(resource);

  return (
    <>
      <ReferenceInput
        filter={{status: 'published'}}
        source={source}
        reference={resource}
        fullWidth
        emptyText="Please choose..."
      >
        <AutocompleteInputWithDynamicPlaceholder
          {...rest}
          ref={autocompleteRef}
          source="id"
          optionText={(choice) => (
            <Stack
              direction="row"
              spacing={1}
              lineHeight={"24px"}
              gap={"4px"}
              justifyContent={"space-between"}
              sx={{
                borderBottom: "1px solid #e0e0e0",
                width: "100%",
                padding: "8px 0",
              }}
            >
              <Stack direction="row" spacing={1}>
                <Typography variant="body1" fontSize="14px">
                  {choice.name}
                </Typography>
                <Typography variant="body2" fontSize="14px" color={"text.secondary"}>
                  {choice.status}
                </Typography>
              </Stack>
              <Stack direction={"row"} spacing={1}>
                {choice?.tags?.map((tag: any, index: number) => (
                  <Chip key={index} label={tag.name} size="small" />
                ))}
              </Stack>
            </Stack>
          )}
          inputText={(choice) => choice.name}
          label={label}
          placeholder={placeholder}
          onCreate={handleOpenCreateDialog}
          createLabel={`Create ${resourceType}`}
          filterToQuery={filterToQuery}
        />
      </ReferenceInput>

      {showDialog && <ExerciseCreate onClose={handleCloseCreateDialog} />}
    </>
  );
};
