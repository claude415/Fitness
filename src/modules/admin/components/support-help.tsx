import AutoHeight from "@/components/AutoHeight";
import GrayCard from "@/components/GrayCard"
import styled from "@emotion/styled";
import OpenInNewIcon from '@mui/icons-material/OpenInNew';
import { Box, Button, Card, Grid } from "@mui/material";

const StyledCard = styled(Card)({
  border: '1px solid #BDDCFF',
  backgroundColor: '#EEF6FF',
  textAlign: 'center',
  padding: '32px',
  height: '100%',

  '& > .title': {
    color: '#174DDE',
    fontWeight: 700,
    fontSize: '18px',
    lineHeight: '25px',
  },
  '& > .description': {
    fontSize: '14px',
    lineHeight: '22px',
    marginTop: '29px'
  },
  '& > .btn-area': {
    marginTop: '29px'
  }
});

const StyledVersionInfo = styled('div')({
  textAlign: 'center',

  '> p': {
    margin: 0,
    lineHeight: '22px',
    '&:first-of-type': {
      color: '#000'
    },
    color: '#999999'
  }
})

const StyleButton = styled(Button)({
  backgroundColor: '#174DDE',
  color: '#fff',
  textTransform: 'none',
  fontSize: '16px',
  padding: '0 14px',

  '&:hover': {
    backgroundColor: '#4570E4',
  }

});
export const SupportHelp = () => {
  return (
    <Box sx={{ pt: '21px', display: 'flex', flexDirection: 'column' }}>
      <AutoHeight safeOffsetBottom={110}>
        <GrayCard title="Lodge a ticket for support">
          <Grid container spacing={2} alignItems={'stretch'} direction="row">
            <Grid item xs={12} md={6}>
              <StyledCard>
                <div className="title">Report A Bug</div>
                <div className="description">
                  A bug is defined as a flaw, defect, or error that resulting in problems such as crashes, incorrect results, or unintended outcomes.
                </div>
                <div className="btn-area">
                <StyleButton variant="contained" endIcon={<OpenInNewIcon />} href="/">Report A Bug Here</StyleButton>
                </div>
              </StyledCard>
            </Grid>
            <Grid item xs={12} md={6}>
            <StyledCard>
              <div className="title">Lodge A Support Ticket</div>
                <div className="description">
                A support ticket is a formal request for assistance that are outside of defects such as usage questions, additional functionality, or general support needs.
                </div>
                <div className="btn-area">
                <StyleButton variant="contained" endIcon={<OpenInNewIcon />} href="/">Lodge A Support Ticket Here</StyleButton>
                </div>
              </StyledCard>
            </Grid>
          </Grid>
        </GrayCard>
      </AutoHeight>
      <StyledVersionInfo>
        <p><b>Your CMS Version is V 1.0.0</b></p>
        <p>[Insert any licensing information here]</p>
        <p>[Insert any legal information or copywriting statements here]</p>
      </StyledVersionInfo>
      
    </Box>
    
  )
}

export default SupportHelp;