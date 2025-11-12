import { Box, IconButton } from "@mui/material";
import CustomIcon from "./CustomIcon";
import { useRef, useState } from "react";

// const StyledVideoButton = styled()
const CustomVideo = (props: any) => {
  const { src, ...rest } = props
  const [ showControls, setShowControls ] = useState(false)
  const ref = useRef<HTMLVideoElement>()

  const handleVideoClick = () => {
    if (ref.current) {
      if (ref.current.paused) {
        ref.current.play()
        setShowControls(true)
      } else {
        ref.current.pause()
        setShowControls(false)
      }
    }

  }
  if (!src) return null
  return (
    <Box sx={{ maxWidth: '100%', overflow: 'hidden', borderRadius: '8px', display: 'inline-block', position: 'relative' }}>
      <video 
        src={props.src} 
        controls={showControls}
        style={{ maxWidth: '100%', maxHeight: '214px', display: 'block', margin: 'auto' }} 
        {...rest}
        ref={ref}
      />
      {
        !showControls && (
          <IconButton 
             sx={{ 
              position: 'absolute', 
              top: '50%', 
              left: '50%', 
              transform: 'translate(-50%, -50%)', 
              backgroundColor: '#fff', 
              padding: '5px' 
            }}
            onClick={handleVideoClick}
            >
            <CustomIcon filename="Vector.svg" width="30px" height="30px" />
          </IconButton>
        )
      }
      
    </Box>
  )
};

export default CustomVideo