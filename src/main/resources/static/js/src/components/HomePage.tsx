// import { logout } from '../api';
import { User } from '../hooks/useUser';
import RootLayout from '../layouts/RootLayout';
import BikeContent from './contents/BikeContent';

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
      <BikeContent />
    </RootLayout>
  );
}
