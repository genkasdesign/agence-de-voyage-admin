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

export default function Reservations() {
  const [reservations, setReservations] = useState([
    { id: '1', client: 'Jean Dupont', destination: 'Paris', date: '15/06/2026', personnes: 2, montant: '1000€', statut: 'confirmée' },
    { id: '2', client: 'Marie Martin', destination: 'New York', date: '20/06/2026', personnes: 4, montant: '4800€', statut: 'en_attente' },
    { id: '3', client: 'Pierre Durand', destination: 'Tokyo', date: '25/06/2026', personnes: 2, montant: '3000€', statut: 'confirmée' },
    { id: '4', client: 'Sophie Bernard', destination: 'Rome', date: '30/06/2026', personnes: 3, montant: '1350€', statut: 'annulée' },
    { id: '5', client: 'Lucas Petit', destination: 'Londres', date: '05/07/2026', personnes: 2, montant: '760€', statut: 'en_attente' },
  ]);

  const [modalVisible, setModalVisible] = useState(false);
  const [modalModifierVisible, setModalModifierVisible] = useState(false);
  const [selectedReservation, setSelectedReservation] = useState(null);
  const [newReservation, setNewReservation] = useState({ client: '', destination: '', date: '', personnes: '', montant: '', statut: 'en_attente' });

  const getStatutInfo = (statut) => {
    switch(statut) {
      case 'confirmée':
        return { text: '✅ Confirmée', color: colors.success, bg: colors.success + '20' };
      case 'en_attente':
        return { text: '⏳ En attente', color: colors.warning, bg: colors.warning + '20' };
      case 'annulée':
        return { text: '❌ Annulée', color: colors.danger, bg: colors.danger + '20' };
      default:
        return { text: statut, color: colors.gray, bg: colors.gray + '20' };
    }
  };

  const ajouterReservation = () => {
    if (!newReservation.client || !newReservation.destination) {
      Alert.alert('Erreur', 'Veuillez remplir le client et la destination');
      return;
    }
    const reservation = { 
      id: Date.now().toString(), 
      ...newReservation,
      personnes: parseInt(newReservation.personnes) || 1,
      statut: 'en_attente'
    };
    setReservations([...reservations, reservation]);
    setModalVisible(false);
    setNewReservation({ client: '', destination: '', date: '', personnes: '', montant: '', statut: 'en_attente' });
    Alert.alert('Succès', 'Réservation ajoutée');
  };

  const modifierStatut = (id, nouveauStatut) => {
    setReservations(reservations.map(r => 
      r.id === id ? { ...r, statut: nouveauStatut } : r
    ));
    Alert.alert('Succès', `Statut modifié en ${nouveauStatut}`);
  };

  const supprimerReservation = (id, client) => {
    Alert.alert('Supprimer', `Supprimer la réservation de ${client} ?`, [
      { text: 'Annuler', style: 'cancel' },
      { text: 'Supprimer', style: 'destructive', onPress: () => {
        setReservations(reservations.filter(r => r.id !== id));
        Alert.alert('Succès', 'Réservation supprimée');
      }}
    ]);
  };

  const ouvrirModifier = (reservation) => {
    setSelectedReservation(reservation);
    setModalModifierVisible(true);
  };

  const renderItem = ({ item }) => {
    const statutInfo = getStatutInfo(item.statut);
    
    return (
      <View style={styles.card}>
        <View style={styles.cardHeader}>
          <Text style={styles.clientName}>👤 {item.client}</Text>
          <View style={[styles.statutBadge, { backgroundColor: statutInfo.bg }]}>
            <Text style={[styles.statutText, { color: statutInfo.color }]}>{statutInfo.text}</Text>
          </View>
        </View>
        
        <Text style={styles.destination}>✈️ {item.destination}</Text>
        
        <View style={styles.detailsContainer}>
          <View style={styles.detailItem}>
            <Ionicons name="calendar-outline" size={16} color={colors.gray} />
            <Text style={styles.detailText}>{item.date}</Text>
          </View>
          <View style={styles.detailItem}>
            <Ionicons name="people-outline" size={16} color={colors.gray} />
            <Text style={styles.detailText}>{item.personnes} personne(s)</Text>
          </View>
          <View style={styles.detailItem}>
            <Ionicons name="cash-outline" size={16} color={colors.gray} />
            <Text style={styles.detailText}>{item.montant}</Text>
          </View>
        </View>
        
        <View style={styles.buttonContainer}>
          <TouchableOpacity style={styles.modifierButton} onPress={() => ouvrirModifier(item)}>
            <Text style={styles.modifierText}>Modifier statut</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.deleteButton} onPress={() => supprimerReservation(item.id, item.client)}>
            <Text style={styles.deleteText}>Supprimer</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.headerTitle}>
        <Text style={styles.headerTitleText}>Liste des réservations</Text>
        <Text style={styles.headerSubtitleText}>{reservations.length} réservation(s) au total</Text>
      </View>

      <FlatList
        data={reservations}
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
            <Text style={styles.modalTitle}>Ajouter une réservation</Text>
            
            <TextInput 
              style={styles.input} 
              placeholder="Nom du client" 
              value={newReservation.client} 
              onChangeText={(t) => setNewReservation({...newReservation, client: t})} 
            />
            
            <TextInput 
              style={styles.input} 
              placeholder="Destination" 
              value={newReservation.destination} 
              onChangeText={(t) => setNewReservation({...newReservation, destination: t})} 
            />
            
            <TextInput 
              style={styles.input} 
              placeholder="Date (ex: 15/06/2026)" 
              value={newReservation.date} 
              onChangeText={(t) => setNewReservation({...newReservation, date: t})} 
            />
            
            <TextInput 
              style={styles.input} 
              placeholder="Nombre de personnes" 
              value={newReservation.personnes} 
              onChangeText={(t) => setNewReservation({...newReservation, personnes: t})} 
              keyboardType="numeric" 
            />
            
            <TextInput 
              style={styles.input} 
              placeholder="Montant total" 
              value={newReservation.montant} 
              onChangeText={(t) => setNewReservation({...newReservation, montant: t})} 
            />
            
            <View style={styles.modalButtons}>
              <TouchableOpacity style={[styles.button, styles.cancelButton]} onPress={() => setModalVisible(false)}>
                <Text style={styles.buttonText}>Annuler</Text>
              </TouchableOpacity>
              <TouchableOpacity style={[styles.button, styles.confirmButton]} onPress={ajouterReservation}>
                <Text style={styles.buttonText}>Ajouter</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

      <Modal visible={modalModifierVisible} animationType="slide" transparent={true}>
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Modifier le statut</Text>
            <Text style={styles.modalSubtitle}>Réservation de {selectedReservation?.client}</Text>
            
            <TouchableOpacity 
              style={[styles.statutOption, { backgroundColor: colors.success + '20' }]}
              onPress={() => {
                modifierStatut(selectedReservation?.id, 'confirmée');
                setModalModifierVisible(false);
              }}
            >
              <Text style={[styles.statutOptionText, { color: colors.success }]}>✅ Confirmée</Text>
            </TouchableOpacity>
            
            <TouchableOpacity 
              style={[styles.statutOption, { backgroundColor: colors.warning + '20' }]}
              onPress={() => {
                modifierStatut(selectedReservation?.id, 'en_attente');
                setModalModifierVisible(false);
              }}
            >
              <Text style={[styles.statutOptionText, { color: colors.warning }]}>⏳ En attente</Text>
            </TouchableOpacity>
            
            <TouchableOpacity 
              style={[styles.statutOption, { backgroundColor: colors.danger + '20' }]}
              onPress={() => {
                modifierStatut(selectedReservation?.id, 'annulée');
                setModalModifierVisible(false);
              }}
            >
              <Text style={[styles.statutOptionText, { color: colors.danger }]}>❌ Annulée</Text>
            </TouchableOpacity>
            
            <TouchableOpacity style={[styles.button, styles.cancelButton, { marginTop: 15 }]} onPress={() => setModalModifierVisible(false)}>
              <Text style={styles.buttonText}>Fermer</Text>
            </TouchableOpacity>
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
    marginBottom: 8 
  },
  clientName: { 
    fontSize: 18, 
    fontWeight: 'bold', 
    color: colors.primary 
  },
  statutBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
  },
  statutText: {
    fontSize: 12,
    fontWeight: 'bold',
  },
  destination: {
    fontSize: 16,
    color: colors.gray,
    marginBottom: 10,
  },
  detailsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
    paddingTop: 5,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  detailItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  detailText: {
    fontSize: 13,
    color: colors.gray,
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 10,
  },
  modifierButton: {
    flex: 1,
    backgroundColor: colors.info,
    padding: 10,
    borderRadius: 8,
    alignItems: 'center',
  },
  modifierText: {
    color: colors.white,
    fontWeight: 'bold',
  },
  deleteButton: {
    flex: 1,
    backgroundColor: colors.danger,
    padding: 10,
    borderRadius: 8,
    alignItems: 'center',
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
    marginBottom: 10, 
    textAlign: 'center' 
  },
  modalSubtitle: {
    fontSize: 14,
    color: colors.gray,
    textAlign: 'center',
    marginBottom: 20,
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
  statutOption: {
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
    alignItems: 'center',
  },
  statutOptionText: {
    fontSize: 16,
    fontWeight: 'bold',
  },
});