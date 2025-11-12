// import * as React from 'react';
import { styled } from '@mui/material/styles';
import Checkbox, { CheckboxProps } from '@mui/material/Checkbox';

const getCheckIconSvgStr = (color: string) => {
  // return `<svg xmlns="http://www.w3.org/2000/svg" width="11" height="8" viewBox="0 0 11 8" fill="none">\n<path d="M1.79658 4.44498C1.56785 4.20521 1.18805 4.19627 0.948291 4.42501C0.708526 4.65374 0.699586 5.03354 0.928321 5.2733L3.31004 7.76986C3.55528 8.02692 3.96895 8.01577 4.19998 7.74586L9.9274 1.05479C10.1429 0.803045 10.1135 0.424285 9.86175 0.2088C9.61001 -0.00668366 9.23125 0.0227078 9.01576 0.274448L4.00785 6.12497C3.85383 6.30491 3.57805 6.31234 3.41455 6.14096L1.79658 4.44498Z" fill="${color}"/>\n</svg>`
  return encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="11" height="8" viewBox="0 0 11 8" fill="none">\n<path d="M1.79658 4.44498C1.56785 4.20521 1.18805 4.19627 0.948291 4.42501C0.708526 4.65374 0.699586 5.03354 0.928321 5.2733L3.31004 7.76986C3.55528 8.02692 3.96895 8.01577 4.19998 7.74586L9.9274 1.05479C10.1429 0.803045 10.1135 0.424285 9.86175 0.2088C9.61001 -0.00668366 9.23125 0.0227078 9.01576 0.274448L4.00785 6.12497C3.85383 6.30491 3.57805 6.31234 3.41455 6.14096L1.79658 4.44498Z" fill="${color}"/>\n</svg>`)
}
const BpIcon = styled('span')(({ theme }) => ({
  borderRadius: 6,
  width: 20,
  height: 20,
  boxShadow: '0 0 0 1px #262626',
  backgroundColor: '#fff',
  backgroundImage:
    theme.palette.mode === 'dark'
      ? 'linear-gradient(180deg,hsla(0,0%,100%,.05),hsla(0,0%,100%,0))'
      : 'linear-gradient(180deg,hsla(0,0%,100%,.8),hsla(0,0%,100%,0))',
  '.Mui-focusVisible &': {
    outline: '2px auto rgba(19,124,189,.6)',
    outlineOffset: 2,
  },
  'input:hover ~ &': {
    backgroundColor: theme.palette.mode === 'dark' ? '#30404d' : '#ebf1f5',
  },
  'input:disabled ~ &': {
    boxShadow: '0 0 0 1px #B0B0B0, 0 0 5px rgba(0,0,0,.2)',
  },
}));

const BpCheckedIcon = styled(BpIcon)({
  backgroundColor: '#137cbd',
  backgroundImage: 'linear-gradient(180deg,hsla(0,0%,100%,.1),hsla(0,0%,100%,0))',
  '&::before': {
    display: 'block',
    width: 20,
    height: 20,
    backgroundImage:
      "url(\"data:image/svg+xml;charset=utf-8," + getCheckIconSvgStr('#FFFFFF') + "\")",
    backgroundPosition: '50% 50%',
    backgroundRepeat: 'no-repeat',
    content: '""',
  },
  'input:hover ~ &': {
    backgroundColor: '#106ba3',
  },
  'input:disabled ~ &': {
    backgroundColor: '#fff',
  },
  'input:disabled ~ &::before': {
    content: '""',
    backgroundImage:
      "url(\"data:image/svg+xml;charset=utf-8," + getCheckIconSvgStr('#B0B0B0') + "\")",
  }
});

function BpCheckbox(props: CheckboxProps) {
  return (
    <Checkbox
      sx={{
        '&:hover': { bgcolor: 'transparent' },
      }}
      disableRipple
      color="default"
      checkedIcon={<BpCheckedIcon />}
      icon={<BpIcon />}
      inputProps={{ 'aria-label': 'Checkbox demo' }}
      {...props}
    />
  );
}

export default BpCheckbox
