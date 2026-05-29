import { View, Text, StyleSheet, Linking, TouchableOpacity } from 'react-native';
import colors from '../../constants/colors';
import Card from '../../components/Card';

export default function APropos() {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>📱 À propos</Text>
      </View>

      <Card style={styles.logoCard}>
        <Text style={styles.logo}>🏢</Text>
        <Text style={styles.appName}>Agence Voyages Admin</Text>
        <Text style={styles.version}>Version 1.0.0</Text>
      </Card>

      <Card>
        <Text style={styles.sectionTitle}>Description</Text>
        <Text style={styles.description}>
          Cette application permet aux agences de voyages de gérer efficacement leurs voyages, 
          réservations et clients depuis une interface mobile intuitive et professionnelle.
        </Text>
      </Card>

      <Card>
        <Text style={styles.sectionTitle}>Fonctionnalités</Text>
        <Text style={styles.feature}>✓ Gestion complète des voyages</Text>
        <Text style={styles.feature}>✓ Suivi des réservations</Text>
        <Text style={styles.feature}>✓ Base de données clients</Text>
        <Text style={styles.feature}>✓ Statistiques en temps réel</Text>
        <Text style={styles.feature}>✓ Interface administrateur</Text>
      </Card>

      <Card>
        <Text style={styles.sectionTitle}>Contact</Text>
        <TouchableOpacity onPress={() => Linking.openURL('mailto:support@agencevoyages.com')}>
          <Text style={styles.contact}>📧 support@agencevoyages.com</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => Linking.openURL('tel:+33123456789')}>
          <Text style={styles.contact}>📞 +33 1 23 45 67 89</Text>
        </TouchableOpacity>
      </Card>

      <Text style={styles.copyright}>© 2026 Agence Voyages. Tous droits réservés.</Text>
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
  logoCard: {
    alignItems: 'center',
    marginBottom: 20,
  },
  logo: {
    fontSize: 60,
    marginBottom: 10,
  },
  appName: {
    fontSize: 22,
    fontWeight: 'bold',
    color: colors.primary,
  },
  version: {
    fontSize: 14,
    color: colors.gray,
    marginTop: 5,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.primary,
    marginBottom: 10,
  },
  description: {
    fontSize: 14,
    color: colors.gray,
    lineHeight: 20,
  },
  feature: {
    fontSize: 14,
    color: colors.dark,
    marginBottom: 5,
  },
  contact: {
    fontSize: 14,
    color: colors.info,
    marginBottom: 5,
    textDecorationLine: 'underline',
  },
  copyright: {
    fontSize: 12,
    color: colors.gray,
    textAlign: 'center',
    marginTop: 20,
  },
});