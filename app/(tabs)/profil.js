import { View, Text, StyleSheet, Alert } from 'react-native';
import colors from '../../constants/colors';
import Card from '../../components/Card';
import Button from '../../components/Button';

export default function Profil() {
  const handleLogout = () => {
    Alert.alert(
      'Déconnexion',
      'Voulez-vous vraiment vous déconnecter ?',
      [
        { text: 'Annuler', style: 'cancel' },
        { text: 'Déconnecter', style: 'destructive' },
      ]
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>👤 Profil Administrateur</Text>
      </View>
      
      <Card style={styles.profilCard}>
        <Text style={styles.avatar}>👨‍💼</Text>
        <Text style={styles.name}>Admin Agence</Text>
        <Text style={styles.email}>admin@agencevoyages.com</Text>
        <Text style={styles.role}>Rôle: Super Administrateur</Text>
      </Card>

      <Card>
        <Text style={styles.sectionTitle}>Informations</Text>
        <Text style={styles.infoText}>📅 Membre depuis: Janvier 2025</Text>
        <Text style={styles.infoText}>🏢 Agence: Voyages Express</Text>
        <Text style={styles.infoText}>📊 Total voyages gérés: 45</Text>
      </Card>

      <Button title="Se déconnecter" type="danger" onPress={handleLogout} />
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
  profilCard: {
    alignItems: 'center',
    marginBottom: 20,
  },
  avatar: {
    fontSize: 60,
    marginBottom: 10,
  },
  name: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.primary,
  },
  email: {
    fontSize: 16,
    color: colors.gray,
    marginTop: 5,
  },
  role: {
    fontSize: 14,
    color: colors.success,
    marginTop: 5,
    fontWeight: 'bold',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.primary,
    marginBottom: 10,
  },
  infoText: {
    fontSize: 14,
    color: colors.gray,
    marginBottom: 5,
  },
});