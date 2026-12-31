import { Divider, Grid } from '@mui/material';
import { User } from '../hooks/useUser';
import RootLayout from '../layouts/RootLayout';
import BikeContent from './contents/BikeContent';
import PartsStatusContent1 from './contents/PartsStatusContent1';
import PartsStatusContent2 from './contents/PartsStatusContent2';
import { useState } from 'react';
import { Bike } from '../hooks/useBike';

type Props = {
  user: User;
  onLogout: () => void;
};

export default function HomePage({  }: Props) {
  const [selectBike, setSelectBike] = useState<Bike | null>(null);

  return (
    <RootLayout>
      <Grid container spacing={2}>
        <Grid size={{xs: 12, xl: 6}}>
          <PartsStatusContent1 selectBike={selectBike} />
        </Grid>
        <Grid size={{xs: 12, xl: 6}}>
          <PartsStatusContent2 />
        </Grid>
      </Grid>
      <Divider sx={{my: 2}} />
      <BikeContent
        selectBike={selectBike}
        setSelectBike={setSelectBike}
      />
    </RootLayout>
  );
}
