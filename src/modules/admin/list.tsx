import {
  useGetIdentity,
  useRedirect,
} from 'react-admin';

import { useEffect } from 'react';


export const AdminList = () => {
  const { data } = useGetIdentity();
  const redirect = useRedirect();
  const currentUserId = data?.id;
  useEffect(() => {
    redirect('/admin_users/' + currentUserId);
  }, [currentUserId, redirect])

  return null
}