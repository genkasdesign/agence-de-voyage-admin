import { View, Text, StyleSheet, Switch } from 'react-native';
import { useState } from 'react';
import colors from '../../constants/colors';
import Card from '../../components/Card';

export default function Parametres() {
  const [notifications, setNotifications] = useState(true);
  const [darkMode, setDarkMode] = useState(false);
  const [autoRefresh, setAutoRefresh] = useState(false);

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>⚙️ Paramètres</Text>
      </View>

      <Card>
        <Text style={styles.sectionTitle}>Notifications</Text>
        <View style={styles.settingItem}>
          <Text style={styles.settingLabel}>Activer les notifications</Text>
          <Switch
            value={notifications}
            onValueChange={setNotifications}
            trackColor={{ false: colors.gray, true: colors.success }}
          />
        </View>
      </Card>

      <Card>
        <Text style={styles.sectionTitle}>Affichage</Text>
        <View style={styles.settingItem}>
          <Text style={styles.settingLabel}>Mode sombre</Text>
          <Switch
            value={darkMode}
            onValueChange={setDarkMode}
            trackColor={{ false: colors.gray, true: colors.success }}
          />
        </View>
        <View style={styles.settingItem}>
          <Text style={styles.settingLabel}>Actualisation automatique</Text>
          <Switch
            value={autoRefresh}
            onValueChange={setAutoRefresh}
            trackColor={{ false: colors.gray, true: colors.success }}
          />
        </View>
      </Card>

      <Card>
        <Text style={styles.sectionTitle}>À propos</Text>
        <Text style={styles.infoText}>Version: 1.0.0</Text>
        <Text style={styles.infoText}>Build: 2026.05.29</Text>
      </Card>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.lightGray,
    padding: 15,
  },
  header: {
    backgroundColor: colors.primary,
    padding: 20,
    borderRadius: 10,
    marginBottom: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.white,
    textAlign: 'center',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.primary,
    marginBottom: 15,
  },
  settingItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  settingLabel: {
    fontSize: 16,
    color: colors.dark,
  },
  infoText: {
    fontSize: 14,
    color: colors.gray,
    marginBottom: 5,
  },
});