import { View, Text, StyleSheet, FlatList, TouchableOpacity, Alert, TextInput, Modal } from 'react-native';
import { useState } from 'react';
import { Ionicons } from '@expo/vector-icons';

const colors = {
  primary: '#2c3e50',
  white: '#ffffff',
  gray: '#7f8c8d',
  border: '#e0e0e0',
  lightGray: '#f5f5f5',
  success: '#27ae60',
  danger: '#e74c3c',
  warning: '#f39c12',
  info: '#3498db',
};

export default function Clients() {
  const [clients, setClients] = useState([
    { id: '1', nom: 'Jean Dupont', telephone: '0612345678', email: 'jean.dupont@email.com', adresse: 'Paris', reservations: 3 },
    { id: '2', nom: 'Marie Martin', telephone: '0623456789', email: 'marie.martin@email.com', adresse: 'Lyon', reservations: 5 },
    { id: '3', nom: 'Pierre Durand', telephone: '0634567890', email: 'pierre.durand@email.com', adresse: 'Marseille', reservations: 2 },
    { id: '4', nom: 'Sophie Bernard', telephone: '0645678901', email: 'sophie.bernard@email.com', adresse: 'Bordeaux', reservations: 4 },
  ]);

  const [modalVisible, setModalVisible] = useState(false);
  const [newClient, setNewClient] = useState({ nom: '', telephone: '', email: '', adresse: '' });

  const ajouterClient = () => {
    if (!newClient.nom || !newClient.telephone) {
      Alert.alert('Erreur', 'Veuillez remplir le nom et le téléphone');
      return;
    }
    const client = { 
      id: Date.now().toString(), 
      ...newClient, 
      reservations: 0 
    };
    setClients([...clients, client]);
    setModalVisible(false);
    setNewClient({ nom: '', telephone: '', email: '', adresse: '' });
    Alert.alert('Succès', 'Client ajouté');
  };

  const supprimerClient = (id, nom) => {
    Alert.alert('Supprimer', `Supprimer ${nom} ?`, [
      { text: 'Annuler', style: 'cancel' },
      { text: 'Supprimer', style: 'destructive', onPress: () => {
        setClients(clients.filter(c => c.id !== id));
        Alert.alert('Succès', 'Client supprimé');
      }}
    ]);
  };

  const renderItem = ({ item }) => (
    <View style={styles.card}>
      <View style={styles.cardHeader}>
        <Text style={styles.nom}>👤 {item.nom}</Text>
        <View style={styles.reservationsBadge}>
          <Text style={styles.reservationsText}>{item.reservations} réservations</Text>
        </View>
      </View>
      <Text style={styles.info}>📞 {item.telephone}</Text>
      <Text style={styles.info}>✉️ {item.email}</Text>
      <Text style={styles.info}>📍 {item.adresse}</Text>
      <TouchableOpacity style={styles.deleteButton} onPress={() => supprimerClient(item.id, item.nom)}>
        <Text style={styles.deleteText}>Supprimer</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <View style={styles.container}>
      <View style={styles.headerTitle}>
        <Text style={styles.headerTitleText}>Liste des clients</Text>
        <Text style={styles.headerSubtitleText}>{clients.length} client(s) au total</Text>
      </View>

      <FlatList
        data={clients}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={styles.list}
      />

      <TouchableOpacity style={styles.fab} onPress={() => setModalVisible(true)}>
        <Ionicons name="add" size={30} color={colors.white} />
      </TouchableOpacity>

      <Modal visible={modalVisible} animationType="slide" transparent={true}>
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Ajouter un client</Text>
            <TextInput 
              style={styles.input} 
              placeholder="Nom complet" 
              value={newClient.nom} 
              onChangeText={(t) => setNewClient({...newClient, nom: t})} 
            />
            <TextInput 
              style={styles.input} 
              placeholder="Téléphone" 
              value={newClient.telephone} 
              onChangeText={(t) => setNewClient({...newClient, telephone: t})} 
              keyboardType="phone-pad" 
            />
            <TextInput 
              style={styles.input} 
              placeholder="Email" 
              value={newClient.email} 
              onChangeText={(t) => setNewClient({...newClient, email: t})} 
              keyboardType="email-address" 
            />
            <TextInput 
              style={styles.input} 
              placeholder="Adresse" 
              value={newClient.adresse} 
              onChangeText={(t) => setNewClient({...newClient, adresse: t})} 
            />
            <View style={styles.modalButtons}>
              <TouchableOpacity style={[styles.button, styles.cancelButton]} onPress={() => setModalVisible(false)}>
                <Text style={styles.buttonText}>Annuler</Text>
              </TouchableOpacity>
              <TouchableOpacity style={[styles.button, styles.confirmButton]} onPress={ajouterClient}>
                <Text style={styles.buttonText}>Ajouter</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: colors.lightGray 
  },
  headerTitle: {
    padding: 15,
    paddingBottom: 5,
    backgroundColor: colors.lightGray,
    alignItems: 'center',
  },
  headerTitleText: {
    fontSize: 26,
    fontWeight: 'bold',
    color: colors.primary,
  },
  headerSubtitleText: {
    fontSize: 16,
    color: colors.gray,
    marginTop: 4,
  },
  list: { 
    padding: 15,
    paddingTop: 5,
  },
  card: { 
    backgroundColor: colors.white, 
    borderRadius: 10, 
    padding: 15, 
    marginBottom: 10, 
    shadowColor: '#000', 
    shadowOffset: { width: 0, height: 2 }, 
    shadowOpacity: 0.1, 
    shadowRadius: 4, 
    elevation: 3 
  },
  cardHeader: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    alignItems: 'center', 
    marginBottom: 10 
  },
  nom: { 
    fontSize: 18, 
    fontWeight: 'bold', 
    color: colors.primary 
  },
  reservationsBadge: {
    backgroundColor: colors.info + '20',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
  },
  reservationsText: {
    fontSize: 12,
    fontWeight: 'bold',
    color: colors.info,
  },
  info: { 
    fontSize: 14, 
    color: colors.gray, 
    marginBottom: 5 
  },
  deleteButton: { 
    marginTop: 10, 
    backgroundColor: colors.danger, 
    padding: 10, 
    borderRadius: 8, 
    alignItems: 'center' 
  },
  deleteText: { 
    color: colors.white, 
    fontWeight: 'bold' 
  },
  fab: {
    position: 'absolute',
    bottom: 20,
    right: 20,
    backgroundColor: colors.success,
    width: 56,
    height: 56,
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 5,
  },
  modalOverlay: { 
    flex: 1, 
    backgroundColor: 'rgba(0,0,0,0.5)', 
    justifyContent: 'center', 
    alignItems: 'center' 
  },
  modalContent: { 
    backgroundColor: colors.white, 
    borderRadius: 20, 
    padding: 20, 
    width: '90%', 
    maxWidth: 400 
  },
  modalTitle: { 
    fontSize: 22, 
    fontWeight: 'bold', 
    color: colors.primary, 
    marginBottom: 20, 
    textAlign: 'center' 
  },
  input: { 
    borderWidth: 1, 
    borderColor: colors.border, 
    borderRadius: 8, 
    padding: 12, 
    marginBottom: 15, 
    fontSize: 16 
  },
  modalButtons: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    marginTop: 10 
  },
  button: { 
    flex: 1, 
    padding: 12, 
    borderRadius: 8, 
    alignItems: 'center', 
    marginHorizontal: 5 
  },
  cancelButton: { 
    backgroundColor: colors.gray 
  },
  confirmButton: { 
    backgroundColor: colors.success 
  },
  buttonText: { 
    color: colors.white, 
    fontWeight: 'bold' 
  },
});