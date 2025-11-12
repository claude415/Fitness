import { Chip } from "@mui/material";

type ChipType = 'success' | 'error' | 'warning' | 'info' | 'default'; 

const colorMap = {
  success: { back: '#F5FAEB', text: '#4B6922' },
  error: { back: '#FEF3F2', text: '#B62B1F' },
  warning: { back: '', text: '' },
  info: { back: '', text: '' },
  default: { back: '', text: '' },
}

const CustomChip = (props: {  label: string, type?: ChipType }) => {
  const mappedColor = colorMap[props.type || 'default'] || colorMap.default;
  return (
    <Chip
      label={props.label}
      variant="outlined"
      color={props.type}
      sx={
        { 
          backgroundColor: mappedColor.back, 
          borderRadius: '22px',
          border: '1px solid transparent',
          '& .MuiChip-label': {
              padding: '0px',
              color: mappedColor.text,
          },
        }
      }
    />
  );
};

export default CustomChip;