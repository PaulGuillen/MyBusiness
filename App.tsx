import React from 'react';
import { StatusBar, StyleSheet, Text, View } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

export default function App() {
  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.screen}>
        <StatusBar barStyle="light-content" />
        <View style={styles.logo} accessible={false}>
          <Text style={styles.initials}>MB</Text>
        </View>
        <Text style={styles.title} accessibilityRole="header">
          MyBusiness
        </Text>
        <Text style={styles.subtitle}>Bienvenido a tu negocio</Text>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#102238',
    padding: 24,
  },
  logo: {
    backgroundColor: '#64E4C1',
    borderRadius: 22,
    padding: 18,
    marginBottom: 20,
  },
  initials: {
    color: '#102238',
    fontSize: 30,
    fontWeight: '900',
    letterSpacing: -1,
  },
  title: {
    color: '#FFFFFF',
    fontSize: 34,
    fontWeight: '700',
  },
  subtitle: {
    color: '#BCCDE0',
    marginTop: 8,
    fontSize: 16,
  },
});
