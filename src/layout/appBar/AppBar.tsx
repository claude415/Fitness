import styled from "@emotion/styled"
import { Breadcrumb } from "./Breadcrumb"
import { ToolBar } from "./Toolbar"
import { HeaderLinks } from "./Headerlinks"
// import { EditToolbar } from "./EditToolbar"
// import { useEditPage } from "@/contexts/EditPageContext"

const StyledCustomAppBar = styled('div')({
  display: 'flex',
  alignItems: 'center',
  gap: '16px',
  width: '100%',
  paddingBottom: '20px',
  borderBottom: '1px solid rgba(0, 0, 0, 0.4)'
})

const CustomAppBar = () => {
  // const { isEditPage } = useEditPage();

  return (
    <div>
      <StyledCustomAppBar>
        <Breadcrumb />
        {/* {isEditPage ? <EditToolbar /> : <ToolBar />} */}
        <ToolBar />
      </StyledCustomAppBar>
      <HeaderLinks />
    </div>
  )
}

export default CustomAppBar
