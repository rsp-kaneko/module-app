import { logout } from '../api';
import { User } from '../hooks/useUser';
import RootLayout from '../layouts/RootLayout';
import { Box } from '@mui/material';

type Props = {
  user: User;
  onLogout: () => void;
};

export default function HomePage({ user, onLogout }: Props) {

  const handleLogout = async () => {
    try {
      await logout();
      onLogout();
    } catch {
      alert("ログアウト失敗");
    }
  };
  console.log(user);

  return (
    <RootLayout>
      <Box>
       
      </Box>
    </RootLayout>
  );
}
