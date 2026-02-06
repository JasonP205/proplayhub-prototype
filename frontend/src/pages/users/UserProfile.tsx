import { Button } from '@/components/ui/button'
import {useAuthStore} from '@/store/useAuthStore';
import {useState} from 'react';

const UserProfile = () => {
  const {logout} = useAuthStore();
  const [agree, _setAgree] = useState(false);
  const handleLogout = () => {
    if (!agree) return;
    logout();
  }
  return (
    <div>
      <Button onClick={handleLogout}>Log Out</Button>
    </div>
  )
}

export default UserProfile