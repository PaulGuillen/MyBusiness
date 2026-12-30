import React, { useState, useCallback } from 'react';
import { Alert, StatusBar } from 'react-native';
import { SplashScreen } from '@/features/splash';
import { OnboardingScreen } from '@/features/onboarding';
import { useTheme } from '@/designSystem/theme/useTheme';

function showPendingAccess(title: string) {
  Alert.alert(title, 'El acceso a cuentas estará disponible próximamente.', [
    { text: 'Entendido' },
  ]);
}

export function RootNavigator() {
  const [ready, setReady] = useState(false);
  const finish = useCallback(() => setReady(true), []);
  const theme = useTheme();
  return (
    <>
      <StatusBar
        barStyle={theme.mode === 'dark' ? 'light-content' : 'dark-content'}
      />
      {ready ? (
        <OnboardingScreen
          onStart={() => showPendingAccess('Comenzar')}
          onSignIn={() => showPendingAccess('Inicia sesión')}
        />
      ) : (
        <SplashScreen onFinish={finish} />
      )}
    </>
  );
}
