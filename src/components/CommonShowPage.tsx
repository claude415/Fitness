import { Grid } from "@mui/material"
import { Show, SimpleShowLayout, TextField, useRecordContext } from "react-admin"

export const CommonShowPage = () => {
  return (
    <Show>
      <ShowContent/>
    </Show>
  )
}

const ShowContent = () => {
  const record = useRecordContext() || {}
  return (
    <SimpleShowLayout>
      <Grid container spacing={2}>
        {
          Object.entries(record).map(([key, value]) => {
            if (typeof value !== 'object') {
              return (
                <Grid item xs={12} md={6} key={key}>
                   <b>{ key }</b>: {value}
                </Grid>
              )
            }
          })
        }
      </Grid>
    </SimpleShowLayout>
  )
}