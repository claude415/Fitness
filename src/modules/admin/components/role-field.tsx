import { Chip } from "@mui/material"
import { FieldProps, useRecordContext } from "react-admin";

import { AdminRole } from '@/types/admins';

export const roleTextMap = {
  [AdminRole.SUPER_ADMIN]: 'Super Admin',
  [AdminRole.ADMIN]: 'Admin',
  [AdminRole.READ_ONLY]: 'Read only',
  [AdminRole.NO_ACCESS]: 'No access'
}

// const statusColorMap = {
//   [AdminRole.SUPER_ADMIN]: '#E2E8F0',
//   [AdminRole.ADMIN]: '#E2E8F0',
//   [AdminRole.READ_ONLY]: '#E2E8F0',
//   [AdminRole.NO_ACCESS]: 'No access'
// }

// eslint-disable-next-line no-unused-vars
const RoleField = (_: Omit<FieldProps, 'source'> & { source?: string }) => {
  const record = useRecordContext<{ role: AdminRole }>();
    if (!record || !record.role) {
        return null;
    }
  return (
    <Chip 
      label={roleTextMap[record.role]} 
      size="small"
      sx={
        { borderRadius: '8px' }
      }
    />
  )
}

export default RoleField;
