// import { logout } from '../api';
import { Divider, Grid } from '@mui/material';
import { User } from '../hooks/useUser';
import RootLayout from '../layouts/RootLayout';
import BikeContent from './contents/BikeContent';
import PartsStatusContent1 from './contents/PartsStatusContent1';
import PartsStatusContent2 from './contents/PartsStatusContent2';

type Props = {
  user: User;
  onLogout: () => void;
};

export default function HomePage({ /* onLogout */ }: Props) {

  // const handleLogout = async () => {
  //   try {
  //     await logout();
  //     onLogout();
  //   } catch {
  //     alert("ログアウト失敗");
  //   }
  // };

  return (
    <RootLayout>
      <Grid container spacing={2}>
        <Grid size={{xs: 12, lg: 6}}>
          <PartsStatusContent1 />
        </Grid>
        <Grid size={{xs: 12, lg: 6}}>
          <PartsStatusContent2 />
        </Grid>
      </Grid>
      <Divider sx={{my: 2}} />
      <BikeContent />
    </RootLayout>
  );
}
