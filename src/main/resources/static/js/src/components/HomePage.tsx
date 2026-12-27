import { logout } from '../api';
import { User } from '../hooks/useUser';
import RootLayout from '../layouts/RootLayout';
import { Box, Button, Typography } from '@mui/material';
import { Logout } from '@mui/icons-material';
import BikeContent from './contents/BikeContent';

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

  return (
    <RootLayout>
      <Box>
        <Box sx={{display: "flex", justifyContent: "flex-end", alignItems: "center", gap: 2, mb: 2}}>
          <Typography component="span" sx={{color: "#555", minWidth: 0, overflowWrap: "anywhere"}}>
            {user.userName}
          </Typography>
          <Button
            startIcon={<Logout />}
            onClick={handleLogout}
            sx={{color: "#555", flexShrink: 0}}
          >
            ログアウト
          </Button>
        </Box>
        <BikeContent />
      </Box>
    </RootLayout>
  );
}
