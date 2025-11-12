import { Box, CircularProgress, Typography } from "@mui/material"
import type {SxProps, Theme} from '@mui/material'

const Loading = ({ sx, loadingText = 'Loading...' }: { sx?: SxProps<Theme>, loadingText?: string }) => {
  return (
    <Box sx={{ textAlign: 'center', ...sx }}>
      <CircularProgress />
      <Typography sx={{mt: '10px'}}>{loadingText}</Typography>
    </Box>
  )
}

export default Loading;