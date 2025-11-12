import { Card, CardContent } from "@mui/material"
import AutoHeight from '@/components/AutoHeight'

export const Dashboard = () => {
  return (
    <Card sx={{mt: '20px'}}>
      <CardContent className="gray">
        <AutoHeight> 
          {/* the below url is for demo purpose only, please replace it with real url */}
          <iframe src="https://lookerstudio.google.com/overview" width="100%" height="100%" frameBorder="0"></iframe>
        </AutoHeight>
      </CardContent>
    </Card>
  )
}
