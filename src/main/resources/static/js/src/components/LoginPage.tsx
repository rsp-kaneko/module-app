import { useState, type SubmitEvent } from 'react';
import { AuthError, login } from '../api';
import RootLayout from '../layouts/RootLayout';
import { Box, Button, CardActions, CardContent, Checkbox, Divider, FormControlLabel, Stack } from '@mui/material';
import FormInput from './forms/FormInput';
import { Email, Key, Login } from '@mui/icons-material';
import CustomCard from './cards/CustomCard';
import { useRootContext } from '../contexts/RootContext';
import { User } from '../hooks/useUser';

type Props = {
  onLogin: (user: User) => void;
};

export default function LoginPage({ onLogin }: Props) {
  const {SET_ALERT} = useRootContext()
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      onLogin(await login(email, password, rememberMe));
    } catch (err) {
      SET_ALERT({
        action: true,
        type: "error",
        message: err instanceof AuthError ? err.message : 'ログイン中にエラーが発生しました'
      })
      setSubmitting(false);
    }
  };

  return (
    <RootLayout>
      <Box sx={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        pt: 16
      }}>
        <CustomCard
          title="ログイン"
          width={500}
        >
          <form onSubmit={handleSubmit}>
            <CardContent sx={{px: {xs: 3, md: 5}}}>
                <Stack spacing={3}>
                  <FormInput
                    type="email"
                    label="Email"
                    icon={<Email />}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                  <FormInput
                    type="password"
                    label="Password"
                    icon={<Key />}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                  <FormControlLabel
                    sx={{color: "#fff"}}
                    label="ログイン状態を保持する"
                    control={
                      <Checkbox
                        checked={rememberMe}
                        onChange={(e) => setRememberMe(e.target.checked)}
                      />
                    }
                  />
                </Stack>
            </CardContent>
            <Divider sx={{borderColor: "#fff"}} />
            <CardActions>
              <Button
                variant="contained"
                color="warning"
                startIcon={<Login />}
                type="submit"
                disabled={submitting}
                loading={submitting}
                sx={{ml: "auto"}}
                >
                ログイン
              </Button>
            </CardActions>
          </form>
        </CustomCard>
      </Box>
    </RootLayout>
  );
}
