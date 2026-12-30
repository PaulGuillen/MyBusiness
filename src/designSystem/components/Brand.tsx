import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { SvgXml } from 'react-native-svg';
import * as logo from '../illustrations/logo';
import { useTheme } from '../theme/useTheme';
import { typography } from '../typography/typography';

export function Brand({ large = false }: { large?: boolean }) {
  const theme = useTheme();
  const size = large ? 88 : 28;
  return (
    <View
      accessible
      accessibilityLabel="MiLocal"
      style={large ? styles.stack : styles.row}
    >
      <SvgXml xml={logo[theme.mode]} width={size} height={size} />
      <Text
        style={[
          large ? typography.display : typography.button,
          { color: theme.primary },
        ]}
      >
        MiLocal
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  stack: { alignItems: 'center', gap: 16 },
});
