import { Grid } from "@mui/material"
import { required, TextInput, ReferenceInput, NumberInput, SelectInput, useRecordContext, ReferenceArrayInput } from "react-admin"
import { InfoBox } from "@/components/InfoBox";
import { AutocompleteInputWithDynamicPlaceholder } from "@/components/AutocompleteWithPlaceholder";
import { useEffect, useState } from "react";
import { CommonFormBase } from "@/components/CommonFormBase";
import { AutocompleteArrayInputWithDynamicPlaceholder } from "@/components/AutocompleteArrayWithPlaceholder";

export const CommonForm = (props: { type: 'edit' | 'create', handleClose?: () => void }) => {
  const categoryChoices = [
    { id: 'set', name: 'Set' },
    { id: 'general', name: 'General' },
    { id: 'rest', name: 'Rest' }
  ]

  const record = useRecordContext();
  const [currentCategory, setCurrentCategory] = useState<string>(record?.category);

  // Handle category change
  const handleCategoryChange = (value: string) => {
    setCurrentCategory(value);
  };

  const filterToQuery = (searchText: string) => ({ keyword: searchText });

  return (
    <CommonFormBase
      type={props.type}
      handleClose={props.handleClose}
      resource="workout_sections"
      description="Think of a section as your warm up exercises, a circuit, or your first block of video content. "
    >
      {
        props.type === 'create' && (
          <Grid item xs={12} md={12}>
            <InfoBox>
              You can add only one section at a time.
            </InfoBox>
          </Grid>
        )
      }
      
      <Grid item xs={12} md={12}>
        <TextInput source="name" label="Section Name" validate={required()} fullWidth placeholder="Please enter a section name"/>
      </Grid>
      <Grid item xs={12} md={12}>
        <SelectInput 
          source="category" 
          label="Category" 
          fullWidth 
          choices={categoryChoices} 
          placeholder="Please choose a workout..."
          onChange={(e) => handleCategoryChange(e.target.value)}
          validate={required()}
        />
      </Grid>
      {currentCategory === 'set' && (
        <>
          <Grid item xs={12} md={12}>
            <ReferenceArrayInput filter={{status: 'published'}} source="exerciseIds" reference="exercises" label="Exercise Name" fullWidth emptyText="Please choose a workout...">
              <AutocompleteArrayInputWithDynamicPlaceholder source="id" optionText="name" placeholder="Please select an exercise ..." filterToQuery={filterToQuery} />
            </ReferenceArrayInput>
          </Grid>
          <Grid item xs={6} md={6}>
            <NumberInput source="sets" label="Number of Sets" fullWidth placeholder="Please enter the number of sets ..."/>
          </Grid>
          <Grid item xs={6} md={6} className="not-first-field">
            <NumberInput source="rest" label="Rest" validate={required()} fullWidth placeholder="Please add rest time ..."/>
          </Grid>
          <Grid item xs={6} md={6}>
            <NumberInput source="time" label="Time"  fullWidth placeholder="Please add time ..."/>
          </Grid>
          {/* <Grid item xs={6} md={6} className="not-first-field">
            <NumberInput source="reps" label="Reps" fullWidth placeholder="Please add reps ..."/>
          </Grid> */}
        </>
      )}

      {currentCategory === 'rest' && (
        <Grid item xs={6} md={6} className="not-first-field">
          <NumberInput source="rest" label="Rest" validate={required()} fullWidth placeholder="Please add rest time ..."/>
        </Grid>
      )}
    </CommonFormBase>
  )
}