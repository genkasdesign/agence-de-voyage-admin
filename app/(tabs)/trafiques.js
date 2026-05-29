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

export default function Trafiques() {
  const [trafiques, setTrafiques] = useState([
    { 
      id: '1', 
      destination: 'Paris', 
      prix: '500€', 
      tempsTrajet: '2h30',
      distance: '400 km',
      niveau: 'Facile'
    },
    { 
      id: '2', 
      destination: 'New York', 
      prix: '1200€', 
      tempsTrajet: '8h00',
      distance: '5500 km',
      niveau: 'Difficile'
    },
    { 
      id: '3', 
      destination: 'Tokyo', 
      prix: '1500€', 
      tempsTrajet: '12h00',
      distance: '9700 km',
      niveau: 'Très difficile'
    },
    { 
      id: '4', 
      destination: 'Rome', 
      prix: '450€', 
      tempsTrajet: '1h45',
      distance: '350 km',
      niveau: 'Facile'
    },
  ]);

  const [modalVisible, setModalVisible] = useState(false);
  const [modalModifierVisible, setModalModifierVisible] = useState(false);
  const [selectedTrafique, setSelectedTrafique] = useState(null);
  const [newTrafique, setNewTrafique] = useState({ 
    destination: '', 
    prix: '', 
    tempsTrajet: '', 
    distance: '', 
    niveau: 'Facile' 
  });

  const ajouterTrafique = () => {
    if (!newTrafique.destination || !newTrafique.prix || !newTrafique.tempsTrajet) {
      Alert.alert('Erreur', 'Veuillez remplir la destination, le prix et le temps de trajet');
      return;
    }
    const trafique = { id: Date.now().toString(), ...newTrafique };
    setTrafiques([...trafiques, trafique]);
    setModalVisible(false);
    setNewTrafique({ destination: '', prix: '', tempsTrajet: '', distance: '', niveau: 'Facile' });
    Alert.alert('Succès', 'Trafique ajouté');
  };

  const modifierTrafique = () => {
    if (!selectedTrafique) return;
    setTrafiques(trafiques.map(t => t.id === selectedTrafique.id ? selectedTrafique : t));
    setModalModifierVisible(false);
    Alert.alert('Succès', 'Trafique modifié');
  };

  const supprimerTrafique = (id, destination) => {
    Alert.alert('Supprimer', `Supprimer le trafique vers ${destination} ?`, [
      { text: 'Annuler', style: 'cancel' },
      { text: 'Supprimer', style: 'destructive', onPress: () => {
        setTrafiques(trafiques.filter(t => t.id !== id));
        Alert.alert('Succès', 'Trafique supprimé');
      }}
    ]);
  };

  const getNiveauColor = (niveau) => {
    switch(niveau) {
      case 'Facile': return colors.success;
      case 'Moyen': return colors.warning;
      case 'Difficile': return colors.info;
      case 'Très difficile': return colors.danger;
      default: return colors.gray;
    }
  };

  const renderItem = ({ item }) => (
    <View style={styles.card}>
      <View style={styles.cardHeader}>
        <Text style={styles.destination}>🚗 {item.destination}</Text>
        <View style={[styles.niveauBadge, { backgroundColor: getNiveauColor(item.niveau) + '20' }]}>
          <Text style={[styles.niveauText, { color: getNiveauColor(item.niveau) }]}>{item.niveau}</Text>
        </View>
      </View>
      
      <View style={styles.detailsContainer}>
        <View style={styles.detailItem}>
          <Ionicons name="cash-outline" size={16} color={colors.gray} />
          <Text style={styles.detailText}>{item.prix}</Text>
        </View>
        <View style={styles.detailItem}>
          <Ionicons name="time-outline" size={16} color={colors.gray} />
          <Text style={styles.detailText}>{item.tempsTrajet}</Text>
        </View>
        <View style={styles.detailItem}>
          <Ionicons name="map-outline" size={16} color={colors.gray} />
          <Text style={styles.detailText}>{item.distance}</Text>
        </View>
      </View>
      
      <View style={styles.buttonContainer}>
        <TouchableOpacity style={styles.modifierButton} onPress={() => {
          setSelectedTrafique(item);
          setModalModifierVisible(true);
        }}>
          <Text style={styles.modifierText}>Modifier</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.deleteButton} onPress={() => supprimerTrafique(item.id, item.destination)}>
          <Text style={styles.deleteText}>Supprimer</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <View style={styles.headerTitle}>
        <Text style={styles.headerTitleText}>🚗 Liste des trafiques</Text>
        <Text style={styles.headerSubtitleText}>{trafiques.length} trafique(s) au total</Text>
      </View>

      <FlatList
        data={trafiques}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={styles.list}
      />

      <TouchableOpacity style={styles.fab} onPress={() => setModalVisible(true)}>
        <Ionicons name="add" size={30} color={colors.white} />
      </TouchableOpacity>

      {/* Modal Ajout Trafique */}
      <Modal visible={modalVisible} animationType="slide" transparent={true}>
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Ajouter un trafique</Text>
            
            <TextInput 
              style={styles.input} 
              placeholder="Destination" 
              value={newTrafique.destination} 
              onChangeText={(t) => setNewTrafique({...newTrafique, destination: t})} 
            />
            
            <TextInput 
              style={styles.input} 
              placeholder="Prix (ex: 500€)" 
              value={newTrafique.prix} 
              onChangeText={(t) => setNewTrafique({...newTrafique, prix: t})} 
            />
            
            <TextInput 
              style={styles.input} 
              placeholder="Temps de trajet (ex: 2h30)" 
              value={newTrafique.tempsTrajet} 
              onChangeText={(t) => setNewTrafique({...newTrafique, tempsTrajet: t})} 
            />
            
            <TextInput 
              style={styles.input} 
              placeholder="Distance (ex: 400 km)" 
              value={newTrafique.distance} 
              onChangeText={(t) => setNewTrafique({...newTrafique, distance: t})} 
            />
            
            <View style={styles.niveauContainer}>
              <Text style={styles.niveauLabel}>Niveau de difficulté :</Text>
              <View style={styles.niveauButtons}>
                {['Facile', 'Moyen', 'Difficile', 'Très difficile'].map((niveau) => (
                  <TouchableOpacity
                    key={niveau}
                    style={[
                      styles.niveauButton,
                      newTrafique.niveau === niveau && { backgroundColor: colors.primary }
                    ]}
                    onPress={() => setNewTrafique({...newTrafique, niveau})}
                  >
                    <Text style={[styles.niveauButtonText, newTrafique.niveau === niveau && { color: colors.white }]}>
                      {niveau}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>
            
            <View style={styles.modalButtons}>
              <TouchableOpacity style={[styles.button, styles.cancelButton]} onPress={() => setModalVisible(false)}>
                <Text style={styles.buttonText}>Annuler</Text>
              </TouchableOpacity>
              <TouchableOpacity style={[styles.button, styles.confirmButton]} onPress={ajouterTrafique}>
                <Text style={styles.buttonText}>Ajouter</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

      {/* Modal Modification Trafique */}
      <Modal visible={modalModifierVisible} animationType="slide" transparent={true}>
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Modifier le trafique</Text>
            
            <TextInput 
              style={styles.input} 
              placeholder="Destination" 
              value={selectedTrafique?.destination} 
              onChangeText={(t) => setSelectedTrafique({...selectedTrafique, destination: t})} 
            />
            
            <TextInput 
              style={styles.input} 
              placeholder="Prix" 
              value={selectedTrafique?.prix} 
              onChangeText={(t) => setSelectedTrafique({...selectedTrafique, prix: t})} 
            />
            
            <TextInput 
              style={styles.input} 
              placeholder="Temps de trajet" 
              value={selectedTrafique?.tempsTrajet} 
              onChangeText={(t) => setSelectedTrafique({...selectedTrafique, tempsTrajet: t})} 
            />
            
            <TextInput 
              style={styles.input} 
              placeholder="Distance" 
              value={selectedTrafique?.distance} 
              onChangeText={(t) => setSelectedTrafique({...selectedTrafique, distance: t})} 
            />
            
            <View style={styles.modalButtons}>
              <TouchableOpacity style={[styles.button, styles.cancelButton]} onPress={() => setModalModifierVisible(false)}>
                <Text style={styles.buttonText}>Annuler</Text>
              </TouchableOpacity>
              <TouchableOpacity style={[styles.button, styles.confirmButton]} onPress={modifierTrafique}>
                <Text style={styles.buttonText}>Enregistrer</Text>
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
    padding: 20,
    paddingBottom: 10,
    backgroundColor: colors.lightGray,
    alignItems: 'center',
  },
  headerTitleText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.primary,
    textAlign: 'center',
  },
  headerSubtitleText: {
    fontSize: 16,
    color: colors.gray,
    marginTop: 6,
    textAlign: 'center',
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
  destination: { 
    fontSize: 18, 
    fontWeight: 'bold', 
    color: colors.primary 
  },
  niveauBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
  },
  niveauText: {
    fontSize: 12,
    fontWeight: 'bold',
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
  niveauContainer: {
    marginBottom: 15,
  },
  niveauLabel: {
    fontSize: 14,
    color: colors.gray,
    marginBottom: 8,
  },
  niveauButtons: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  niveauButton: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
    backgroundColor: colors.lightGray,
    borderWidth: 1,
    borderColor: colors.border,
  },
  niveauButtonText: {
    fontSize: 12,
    color: colors.primary,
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