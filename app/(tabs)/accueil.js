import { View, Text, StyleSheet, ScrollView } from 'react-native';
import colors from '../../constants/colors';
import Card from '../../components/Card';
import Button from '../../components/Button';
import { router } from 'expo-router';

export default function Accueil() {
  const stats = [
    { label: 'Voyages actifs', value: '12', icon: '✈️', color: colors.info },
    { label: 'Réservations', value: '48', icon: '📅', color: colors.success },
    { label: 'Clients', value: '156', icon: '👥', color: colors.primary },
    { label: 'Chiffre d\'affaires', value: '45 200€', icon: '💰', color: colors.warning },
  ];

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>🏢 Agence Voyages</Text>
        <Text style={styles.subtitle}>Interface Administrateur</Text>
      </View>

      <View style={styles.statsContainer}>
        {stats.map((stat, index) => (
          <Card key={index} style={styles.statCard}>
            <Text style={styles.statIcon}>{stat.icon}</Text>
            <Text style={[styles.statValue, { color: stat.color }]}>{stat.value}</Text>
            <Text style={styles.statLabel}>{stat.label}</Text>
          </Card>
        ))}
      </View>

      <View style={styles.quickActions}>
        <Text style={styles.sectionTitle}>Actions rapides</Text>
        <Button 
          title="✈️ Gérer les voyages" 
          onPress={() => router.push('/(tabs)/voyages')}
        />
        <Button 
          title="📅 Gérer les réservations" 
          onPress={() => router.push('/(tabs)/reservations')}
          type="success"
        />
        <Button 
          title="👥 Gérer les clients" 
          onPress={() => router.push('/(tabs)/clients')}
          type="primary"
        />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.lightGray,
  },
  header: {
    backgroundColor: colors.primary,
    padding: 30,
    paddingTop: 20,
    paddingBottom: 20,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: colors.white,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    color: colors.light,
    textAlign: 'center',
    marginTop: 5,
  },
  statsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    padding: 15,
  },
  statCard: {
    width: '48%',
    alignItems: 'center',
    marginBottom: 10,
  },
  statIcon: {
    fontSize: 30,
    marginBottom: 5,
  },
  statValue: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  statLabel: {
    fontSize: 12,
    color: colors.gray,
    marginTop: 5,
  },
  quickActions: {
    padding: 15,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.primary,
    marginBottom: 15,
  },
});