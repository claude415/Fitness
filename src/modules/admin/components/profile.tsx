import { Avatar, Box, Card, CardContent, Grid, styled, Typography } from "@mui/material";
import { useState } from "react";
import { AdminEditDialog } from "./admin-edit-dialog";
import { Edit, useRecordContext } from "react-admin";
import { CustomDateField } from "@/components/CustomDateField";
import FieldCard, { FieldItem } from "@/components/FieldCard";
import GrayCard from "@/components/GrayCard";


const StyledCard = styled(Card)(() => ({
  flex: 1,
  position: 'relative',
  border: '1px solid #0000001a',
  height: '100%',

  '& .data-name': {
    fontSize: '16px',
    lineHeight: '24px',
    display: 'flex',

    '& > span': {
      flex: 1,
    },

    '& > a > svg': {
      display: 'inline-block',
      verticalAlign: 'middle',
    }
  },

  '& .data-value': {
    fontSize: '23px',
    fontWeight: 700,
    lineHeight: '30px',
    marginTop: '33px',
  },

  '& .additional-text': {
    lineHeight: '22px',
    marginTop: '4px',
  }
}));

const DataCard = (props: { dataName: string, dataValue: string | number }) => {
  return (
    <StyledCard>
      <CardContent sx={{ padding: '16px 16px !important' }}>
        <Typography gutterBottom className="data-name">
          <span>{ props.dataName }</span>
        </Typography>
        <Typography variant="h5" className="data-value">
          { props.dataValue }
        </Typography>
      </CardContent>
    </StyledCard>
  )
}

const StyledUserAccount = styled(CardContent)(() => ({
  display: 'flex',
  padding: '30px',

  '> .avatar-wrap': {
    width: '88px',
    height: '88px',
  },
  '> .infos': {
    flex: 1,
    paddingLeft: '24px',
    marginTop: '20px',
    '> .user-name': {
      height: '25px',
      lineHeight: '25px',
      fontSize: '18px',
      fontWeight: 700,
    },
    '> .user-status': {
      lineHeight: '22px',
    },
  },

}))
const Profile = () => {
  const record = useRecordContext();
  const [showEditDialog, setShowEditDialog] = useState(false);

  const handleOpenEdit = () => {
    setShowEditDialog(true);
  };
  
  const handleCloseEdit = () => {
    setShowEditDialog(false);
  };


  const memberSince = new Date(record.createdAt).getFullYear()

  return (
    <Edit 
      mutationMode="pessimistic" 
    >
      <Box>
        <Grid container spacing={2} 
          justifyContent="space-between"
          alignItems="stretch"
          sx={{ paddingTop: '10px' }}
          className="pure-grid"
        >
          <Grid item xs={12} md={12} className="pure-grid">
            <DataCard dataName="Member Since" dataValue={memberSince}></DataCard>
          </Grid>
          {/* <Grid item xs={12} md={6} className="pure-grid">
            <DataCard dataName="Access Level" dataValue={'$'}></DataCard>
          </Grid> */}
        </Grid>
        <Grid container spacing={1} alignItems="stretch" sx={{ mt: '18px' }} className="pure-grid"> 
          <Grid item xs={12} md={5} className="pure-grid">
            <Grid container spacing={1}>
              <Grid item xs={12} className="pure-grid">
                <Card>
                  <StyledUserAccount className="gray">
                    <div className="avatar-wrap">
                      <Avatar src={record?.avatarUrls?.original} sx={{ width: '100%', height: '100%' }}/>
                    </div>
                    <div className="infos">
                      <div className="user-name">
                        { record.firstName } { record.lastName  }
                      </div>
                      <div className="user-status">
                        Last active <b ><CustomDateField style={{ fontWeight: 700 }} showTimeAgo source="updatedAt" label="Last Active"/></b>
                      </div>
                    </div>
                  </StyledUserAccount>
                </Card>
              </Grid>
            </Grid>
          </Grid>
          <Grid item xs={12} md={7} className="pure-grid">
            <GrayCard title="Personal Information" onClick={handleOpenEdit}>
              <FieldCard>
                <FieldItem label="User ID" value={record.id} half/>
                <FieldItem label="Time Zone" value={record.timezone} half/>
                <FieldItem label="Email Address" value={record.email} />
                <FieldItem label="Password" value={'**********'} />
              </FieldCard>
            </GrayCard>
            { showEditDialog && <AdminEditDialog record={record} onClose={handleCloseEdit} /> }
          </Grid>
        </Grid>
      </Box>
    </Edit>
  )
};

export default Profile;
