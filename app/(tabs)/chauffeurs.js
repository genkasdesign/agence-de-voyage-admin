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

export default function Chauffeurs() {
  const [chauffeurs, setChauffeurs] = useState([
    { id: '1', nom: 'Jean Martin', telephone: '0612345678', email: 'jean@email.com', vehicule: 'Mercedes Classe V', disponible: true },
    { id: '2', nom: 'Pierre Dubois', telephone: '0623456789', email: 'pierre@email.com', vehicule: 'Renault Trafic', disponible: true },
    { id: '3', nom: 'Marie Lambert', telephone: '0634567890', email: 'marie@email.com', vehicule: 'Volkswagen', disponible: false },
  ]);

  const [modalVisible, setModalVisible] = useState(false);
  const [newChauffeur, setNewChauffeur] = useState({ nom: '', telephone: '', email: '', vehicule: '' });

  const ajouterChauffeur = () => {
    if (!newChauffeur.nom || !newChauffeur.telephone) {
      Alert.alert('Erreur', 'Veuillez remplir le nom et le téléphone');
      return;
    }
    const chauffeur = { id: Date.now().toString(), ...newChauffeur, disponible: true };
    setChauffeurs([...chauffeurs, chauffeur]);
    setModalVisible(false);
    setNewChauffeur({ nom: '', telephone: '', email: '', vehicule: '' });
    Alert.alert('Succès', 'Chauffeur ajouté');
  };

  const supprimerChauffeur = (id, nom) => {
    Alert.alert('Supprimer', `Supprimer ${nom} ?`, [
      { text: 'Annuler', style: 'cancel' },
      { text: 'Supprimer', style: 'destructive', onPress: () => {
        setChauffeurs(chauffeurs.filter(c => c.id !== id));
        Alert.alert('Succès', 'Chauffeur supprimé');
      }}
    ]);
  };

  const toggleDisponible = (id) => {
    setChauffeurs(chauffeurs.map(c => c.id === id ? { ...c, disponible: !c.disponible } : c));
  };

  const renderItem = ({ item }) => (
    <View style={styles.card}>
      <View style={styles.cardHeader}>
        <Text style={styles.nom}>🚗 {item.nom}</Text>
        <TouchableOpacity onPress={() => toggleDisponible(item.id)}>
          <Text style={[styles.badge, item.disponible ? styles.disponible : styles.indisponible]}>
            {item.disponible ? '✅ Disponible' : '❌ Indisponible'}
          </Text>
        </TouchableOpacity>
      </View>
      <Text style={styles.info}>📞 {item.telephone}</Text>
      <Text style={styles.info}>✉️ {item.email}</Text>
      <Text style={styles.info}>🚙 {item.vehicule}</Text>
      <TouchableOpacity style={styles.deleteButton} onPress={() => supprimerChauffeur(item.id, item.nom)}>
        <Text style={styles.deleteText}>Supprimer</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <View style={styles.container}>
      <View style={styles.headerTitle}>
        <Text style={styles.headerTitleText}>Liste des chauffeurs</Text>
        <Text style={styles.headerSubtitleText}>{chauffeurs.length} chauffeur(s) au total</Text>
      </View>

      <FlatList
        data={chauffeurs}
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
            <Text style={styles.modalTitle}>Ajouter un chauffeur</Text>
            <TextInput 
              style={styles.input} 
              placeholder="Nom complet" 
              value={newChauffeur.nom} 
              onChangeText={(t) => setNewChauffeur({...newChauffeur, nom: t})} 
            />
            <TextInput 
              style={styles.input} 
              placeholder="Téléphone" 
              value={newChauffeur.telephone} 
              onChangeText={(t) => setNewChauffeur({...newChauffeur, telephone: t})} 
              keyboardType="phone-pad" 
            />
            <TextInput 
              style={styles.input} 
              placeholder="Email" 
              value={newChauffeur.email} 
              onChangeText={(t) => setNewChauffeur({...newChauffeur, email: t})} 
            />
            <TextInput 
              style={styles.input} 
              placeholder="Véhicule" 
              value={newChauffeur.vehicule} 
              onChangeText={(t) => setNewChauffeur({...newChauffeur, vehicule: t})} 
            />
            <View style={styles.modalButtons}>
              <TouchableOpacity style={[styles.button, styles.cancelButton]} onPress={() => setModalVisible(false)}>
                <Text style={styles.buttonText}>Annuler</Text>
              </TouchableOpacity>
              <TouchableOpacity style={[styles.button, styles.confirmButton]} onPress={ajouterChauffeur}>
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
  badge: { 
    paddingHorizontal: 10, 
    paddingVertical: 4, 
    borderRadius: 8, 
    fontSize: 12, 
    fontWeight: 'bold' 
  },
  disponible: { 
    backgroundColor: colors.success + '20', 
    color: colors.success 
  },
  indisponible: { 
    backgroundColor: colors.danger + '20', 
    color: colors.danger 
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