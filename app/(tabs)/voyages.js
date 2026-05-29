import { View, Text, StyleSheet, FlatList, TouchableOpacity, Alert, TextInput, Modal } from 'react-native';
import { useState, useEffect, useRef } from 'react';
import { Ionicons } from '@expo/vector-icons';
import DateTimePicker from '@react-native-community/datetimepicker';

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

export default function Voyages() {
  const [voyages, setVoyages] = useState([
    { 
      id: '1', 
      destination: 'Paris', 
      trafiqueId: '1',
      chauffeurId: '1',
      prix: '500€', 
      dateDepart: new Date(2026, 5, 20, 10, 0), // 20 juin 2026 à 10h00
      heureDepart: '10:00',
      places: 20, 
      description: 'Découvrez la ville lumière',
      statut: 'planifié',
      tempsTrajet: '2h30',
      heureDepartReelle: null
    },
  ]);

  const [trafiques, setTrafiques] = useState([
    { id: '1', destination: 'Paris', prix: '500€', tempsTrajet: '2h30', distance: '400 km', niveau: 'Facile' },
    { id: '2', destination: 'New York', prix: '1200€', tempsTrajet: '8h00', distance: '5500 km', niveau: 'Difficile' },
    { id: '3', destination: 'Tokyo', prix: '1500€', tempsTrajet: '12h00', distance: '9700 km', niveau: 'Très difficile' },
    { id: '4', destination: 'Rome', prix: '450€', tempsTrajet: '1h45', distance: '350 km', niveau: 'Facile' },
    { id: '5', destination: 'Londres', prix: '380€', tempsTrajet: '1h15', distance: '340 km', niveau: 'Facile' },
  ]);

  const [chauffeurs, setChauffeurs] = useState([
    { id: '1', nom: 'Jean Martin', telephone: '0612345678', disponible: true },
    { id: '2', nom: 'Pierre Dubois', telephone: '0623456789', disponible: true },
    { id: '3', nom: 'Marie Lambert', telephone: '0634567890', disponible: true },
  ]);

  const [modalVisible, setModalVisible] = useState(false);
  const [modalStatutVisible, setModalStatutVisible] = useState(false);
  const [modalTrafiqueVisible, setModalTrafiqueVisible] = useState(false);
  const [modalChauffeurVisible, setModalChauffeurVisible] = useState(false);
  const [selectedVoyage, setSelectedVoyage] = useState(null);
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [showTimePicker, setShowTimePicker] = useState(false);
  const intervalsRef = useRef({});

  const [newVoyage, setNewVoyage] = useState({ 
    destination: '',
    trafiqueId: '',
    chauffeurId: '',
    prix: '',
    dateDepart: new Date(),
    heureDepart: '08:00',
    places: '',
    description: '',
    tempsTrajet: '',
    distance: ''
  });

  const [selectedTrafique, setSelectedTrafique] = useState(null);
  const [selectedChauffeur, setSelectedChauffeur] = useState(null);

  // Formater la date
  const formatDate = (date) => {
    if (!date) return 'Non définie';
    const d = new Date(date);
    return `${d.getDate()}/${d.getMonth() + 1}/${d.getFullYear()}`;
  };

  // Formater l'heure
  const formatTime = (time) => {
    if (!time) return 'Non définie';
    return time;
  };

  // Convertir l'heure en minutes depuis minuit
  const timeToMinutes = (time) => {
    const [hours, minutes] = time.split(':').map(Number);
    return hours * 60 + minutes;
  };

  // Mettre à jour les statuts automatiquement
  const mettreAJourStatuts = () => {
    const maintenant = new Date();
    
    setVoyages(prev => prev.map(voyage => {
      const dateDepart = new Date(voyage.dateDepart);
      const [heures, minutes] = voyage.heureDepart.split(':');
      dateDepart.setHours(parseInt(heures), parseInt(minutes), 0);
      
      const tempsTrajetMinutes = convertirTempsEnMinutes(voyage.tempsTrajet);
      const heureArrivee = new Date(dateDepart.getTime() + tempsTrajetMinutes * 60000);
      
      let nouveauStatut = voyage.statut;
      
      if (maintenant < dateDepart) {
        nouveauStatut = 'planifié';
      } else if (maintenant >= dateDepart && maintenant <= heureArrivee) {
        nouveauStatut = 'en_cours';
      } else if (maintenant > heureArrivee) {
        nouveauStatut = 'terminé';
      }
      
      if (nouveauStatut !== voyage.statut && nouveauStatut === 'en_cours') {
        // Notification quand le voyage commence
        Alert.alert(
          '🚀 Voyage en cours',
          `Le voyage vers ${voyage.destination} a commencé !`,
          [{ text: 'OK' }]
        );
      }
      
      if (nouveauStatut !== voyage.statut && nouveauStatut === 'terminé') {
        // Notification quand le voyage se termine
        Alert.alert(
          '✅ Voyage terminé',
          `Le voyage vers ${voyage.destination} est terminé !`,
          [{ text: 'OK' }]
        );
      }
      
      return { ...voyage, statut: nouveauStatut };
    }));
  };

  // Vérifier les alertes 5 minutes avant
  const verifierAlertes = () => {
    const maintenant = new Date();
    
    voyages.forEach(voyage => {
      if (voyage.statut === 'planifié') {
        const dateDepart = new Date(voyage.dateDepart);
        const [heures, minutes] = voyage.heureDepart.split(':');
        dateDepart.setHours(parseInt(heures), parseInt(minutes), 0);
        
        const diffMinutes = (dateDepart - maintenant) / (1000 * 60);
        
        if (diffMinutes <= 5 && diffMinutes > 4 && !voyage.alerteEnvoyee) {
          Alert.alert(
            '⏰ Alerte départ imminent',
            `Le voyage vers ${voyage.destination} part dans moins de 5 minutes !`,
            [{ text: 'OK' }]
          );
          // Marquer l'alerte comme envoyée pour éviter les doublons
          setVoyages(prev => prev.map(v => 
            v.id === voyage.id ? { ...v, alerteEnvoyee: true } : v
          ));
        }
      }
    });
  };

  // Convertir le temps de trajet en minutes
  const convertirTempsEnMinutes = (tempsTrajet) => {
    if (!tempsTrajet) return 0;
    const match = tempsTrajet.match(/(\d+)h(?:\s*(\d+))?/);
    if (match) {
      const heures = parseInt(match[1]) || 0;
      const minutes = parseInt(match[2]) || 0;
      return heures * 60 + minutes;
    }
    return 0;
  };

  // Mettre à jour statuts toutes les minutes
  useEffect(() => {
    mettreAJourStatuts();
    verifierAlertes();
    
    const interval = setInterval(() => {
      mettreAJourStatuts();
      verifierAlertes();
    }, 60000);
    
    return () => clearInterval(interval);
  }, [voyages]);

  const getStatutInfo = (statut) => {
    switch(statut) {
      case 'planifié': return { text: '📋 Planifié', color: colors.info, bg: colors.info + '20', icon: 'calendar-outline' };
      case 'en_cours': return { text: '🚀 En cours', color: colors.warning, bg: colors.warning + '20', icon: 'hourglass-outline' };
      case 'terminé': return { text: '✅ Terminé', color: colors.success, bg: colors.success + '20', icon: 'checkmark-circle-outline' };
      default: return { text: statut, color: colors.gray, bg: colors.gray + '20', icon: 'help-outline' };
    }
  };

  const getChauffeurNom = (chauffeurId) => {
    const chauffeur = chauffeurs.find(c => c.id === chauffeurId);
    return chauffeur ? chauffeur.nom : 'Non assigné';
  };

  const selectionnerTrafique = (trafique) => {
    setSelectedTrafique(trafique);
    setNewVoyage({
      ...newVoyage,
      destination: trafique.destination,
      trafiqueId: trafique.id,
      prix: trafique.prix,
      tempsTrajet: trafique.tempsTrajet,
      distance: trafique.distance
    });
    setModalTrafiqueVisible(false);
  };

  const selectionnerChauffeur = (chauffeur) => {
    if (!chauffeur.disponible) {
      Alert.alert('Indisponible', 'Ce chauffeur n\'est pas disponible');
      return;
    }
    setSelectedChauffeur(chauffeur);
    setNewVoyage({
      ...newVoyage,
      chauffeurId: chauffeur.id
    });
    setModalChauffeurVisible(false);
  };

  const onDateChange = (event, selectedDate) => {
    setShowDatePicker(false);
    if (selectedDate) {
      setNewVoyage({ ...newVoyage, dateDepart: selectedDate });
    }
  };

  const onTimeChange = (event, selectedTime) => {
    setShowTimePicker(false);
    if (selectedTime) {
      const hours = selectedTime.getHours().toString().padStart(2, '0');
      const minutes = selectedTime.getMinutes().toString().padStart(2, '0');
      setNewVoyage({ ...newVoyage, heureDepart: `${hours}:${minutes}` });
    }
  };

  const ajouterVoyage = () => {
    if (!newVoyage.destination || !newVoyage.prix || !newVoyage.chauffeurId) {
      Alert.alert('Erreur', 'Veuillez sélectionner un trafique et un chauffeur');
      return;
    }
    
    const voyage = { 
      id: Date.now().toString(),
      destination: newVoyage.destination,
      trafiqueId: newVoyage.trafiqueId,
      chauffeurId: newVoyage.chauffeurId,
      prix: newVoyage.prix,
      dateDepart: newVoyage.dateDepart,
      heureDepart: newVoyage.heureDepart,
      places: parseInt(newVoyage.places) || 0,
      description: newVoyage.description || `Voyage vers ${newVoyage.destination}`,
      tempsTrajet: newVoyage.tempsTrajet,
      distance: newVoyage.distance,
      statut: 'planifié',
      heureDepartReelle: null,
      alerteEnvoyee: false
    };
    
    setVoyages([...voyages, voyage]);
    setModalVisible(false);
    setNewVoyage({ 
      destination: '', trafiqueId: '', chauffeurId: '', prix: '', 
      dateDepart: new Date(), heureDepart: '08:00',
      places: '', description: '', tempsTrajet: '', distance: '' 
    });
    setSelectedTrafique(null);
    setSelectedChauffeur(null);
    Alert.alert('Succès', 'Voyage ajouté');
  };

  const supprimerVoyage = (id, destination) => {
    Alert.alert('Supprimer', `Supprimer le voyage à ${destination} ?`, [
      { text: 'Annuler', style: 'cancel' },
      { text: 'Supprimer', style: 'destructive', onPress: () => {
        setVoyages(voyages.filter(v => v.id !== id));
        Alert.alert('Succès', 'Voyage supprimé');
      }}
    ]);
  };

  const renderItem = ({ item }) => {
    const statutInfo = getStatutInfo(item.statut);
    const dateDepart = new Date(item.dateDepart);
    const [heures, minutes] = item.heureDepart.split(':');
    dateDepart.setHours(parseInt(heures), parseInt(minutes), 0);
    
    return (
      <View style={styles.card}>
        <View style={styles.cardHeader}>
          <Text style={styles.destination}>✈️ {item.destination}</Text>
          <View style={[styles.statutBadge, { backgroundColor: statutInfo.bg }]}>
            <Ionicons name={statutInfo.icon} size={14} color={statutInfo.color} />
            <Text style={[styles.statutText, { color: statutInfo.color }]}>{statutInfo.text}</Text>
          </View>
        </View>
        
        <Text style={styles.description}>{item.description}</Text>
        
        {/* Date et heure de départ */}
        <View style={styles.dateTimeContainer}>
          <View style={styles.dateTimeItem}>
            <Ionicons name="calendar-outline" size={18} color={colors.primary} />
            <Text style={styles.dateTimeText}>{formatDate(item.dateDepart)}</Text>
          </View>
          <View style={styles.dateTimeItem}>
            <Ionicons name="time-outline" size={18} color={colors.primary} />
            <Text style={styles.dateTimeText}>{item.heureDepart}</Text>
          </View>
        </View>
        
        <View style={styles.detailsContainer}>
          <View style={styles.detailItem}>
            <Ionicons name="cash-outline" size={16} color={colors.gray} />
            <Text style={styles.detailText}>{item.prix}</Text>
          </View>
          <View style={styles.detailItem}>
            <Ionicons name="people-outline" size={16} color={colors.gray} />
            <Text style={styles.detailText}>{item.places} places</Text>
          </View>
        </View>

        <View style={styles.trajetContainer}>
          <View style={styles.detailItem}>
            <Ionicons name="car-outline" size={16} color={colors.gray} />
            <Text style={styles.detailText}>Trajet: {item.tempsTrajet}</Text>
          </View>
          <View style={styles.detailItem}>
            <Ionicons name="map-outline" size={16} color={colors.gray} />
            <Text style={styles.detailText}>{item.distance || 'N/C'}</Text>
          </View>
        </View>

        <View style={styles.chauffeurInfo}>
          <Ionicons name="person-outline" size={16} color={colors.info} />
          <Text style={styles.chauffeurText}>Chauffeur: {getChauffeurNom(item.chauffeurId)}</Text>
        </View>
        
        <View style={styles.buttonContainer}>
          <TouchableOpacity style={styles.modifierStatutButton} onPress={() => {
            setSelectedVoyage(item);
            setModalStatutVisible(true);
          }}>
            <Text style={styles.modifierStatutText}>📝 Statut</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.deleteButton} onPress={() => supprimerVoyage(item.id, item.destination)}>
            <Text style={styles.deleteText}>🗑️</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  };

  // Ticket pour client (à afficher dans une modale ou à partager)
  const AfficherTicket = ({ voyage, onClose }) => (
    <View style={styles.ticketContainer}>
      <View style={styles.ticketHeader}>
        <Text style={styles.ticketTitle}>🎫 BILLET DE VOYAGE</Text>
        <Text style={styles.ticketSubtitle}>Agence Voyages</Text>
      </View>
      <View style={styles.ticketContent}>
        <View style={styles.ticketRow}>
          <Text style={styles.ticketLabel}>Destination:</Text>
          <Text style={styles.ticketValue}>✈️ {voyage.destination}</Text>
        </View>
        <View style={styles.ticketRow}>
          <Text style={styles.ticketLabel}>Date de départ:</Text>
          <Text style={styles.ticketValue}>{formatDate(voyage.dateDepart)}</Text>
        </View>
        <View style={styles.ticketRow}>
          <Text style={styles.ticketLabel}>Heure de départ:</Text>
          <Text style={styles.ticketValue}>{voyage.heureDepart}</Text>
        </View>
        <View style={styles.ticketRow}>
          <Text style={styles.ticketLabel}>Prix:</Text>
          <Text style={styles.ticketValue}>{voyage.prix}</Text>
        </View>
        <View style={styles.ticketRow}>
          <Text style={styles.ticketLabel}>Chauffeur:</Text>
          <Text style={styles.ticketValue}>{getChauffeurNom(voyage.chauffeurId)}</Text>
        </View>
        <View style={styles.ticketDivider} />
        <View style={styles.ticketRow}>
          <Text style={styles.ticketLabel}>Code de réservation:</Text>
          <Text style={styles.ticketCode}>{voyage.id.toUpperCase().slice(-8)}</Text>
        </View>
      </View>
      <TouchableOpacity style={styles.ticketButton} onPress={onClose}>
        <Text style={styles.ticketButtonText}>Fermer</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <View style={styles.container}>
      <View style={styles.headerTitle}>
        <Text style={styles.headerTitleText}>✈️ Liste des voyages</Text>
        <Text style={styles.headerSubtitleText}>{voyages.length} voyage(s) au total</Text>
      </View>

      <FlatList
        data={voyages}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={styles.list}
      />

      <TouchableOpacity style={styles.fab} onPress={() => setModalVisible(true)}>
        <Ionicons name="add" size={30} color={colors.white} />
      </TouchableOpacity>

      {/* Modal Ajout Voyage */}
      <Modal visible={modalVisible} animationType="slide" transparent={true}>
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Ajouter un voyage</Text>
            
            {/* Sélection Trafique */}
            <Text style={styles.label}>Destination / Trafique *</Text>
            <TouchableOpacity 
              style={styles.selectButton} 
              onPress={() => setModalTrafiqueVisible(true)}
            >
              <Text style={selectedTrafique ? styles.selectText : styles.selectPlaceholder}>
                {selectedTrafique ? `✈️ ${selectedTrafique.destination} - ${selectedTrafique.prix}` : 'Choisir une destination'}
              </Text>
              <Ionicons name="chevron-down" size={20} color={colors.gray} />
            </TouchableOpacity>

            {/* Sélection Chauffeur */}
            <Text style={styles.label}>Chauffeur *</Text>
            <TouchableOpacity 
              style={styles.selectButton} 
              onPress={() => setModalChauffeurVisible(true)}
            >
              <Text style={selectedChauffeur ? styles.selectText : styles.selectPlaceholder}>
                {selectedChauffeur ? `🚗 ${selectedChauffeur.nom} - ${selectedChauffeur.telephone}` : 'Choisir un chauffeur'}
              </Text>
              <Ionicons name="chevron-down" size={20} color={colors.gray} />
            </TouchableOpacity>

            {/* Date et Heure de départ */}
            <Text style={styles.label}>Date de départ *</Text>
            <TouchableOpacity style={styles.selectButton} onPress={() => setShowDatePicker(true)}>
              <Text style={styles.selectText}>{formatDate(newVoyage.dateDepart)}</Text>
              <Ionicons name="calendar" size={20} color={colors.gray} />
            </TouchableOpacity>

            <Text style={styles.label}>Heure de départ *</Text>
            <TouchableOpacity style={styles.selectButton} onPress={() => setShowTimePicker(true)}>
              <Text style={styles.selectText}>{newVoyage.heureDepart}</Text>
              <Ionicons name="time" size={20} color={colors.gray} />
            </TouchableOpacity>

            {showDatePicker && (
              <DateTimePicker
                value={newVoyage.dateDepart}
                mode="date"
                display="default"
                onChange={onDateChange}
                minimumDate={new Date()}
              />
            )}

            {showTimePicker && (
              <DateTimePicker
                value={new Date(`2000-01-01T${newVoyage.heureDepart}:00`)}
                mode="time"
                display="default"
                onChange={onTimeChange}
              />
            )}

            {/* Informations auto-remplies */}
            <View style={styles.infoAuto}>
              <Text style={styles.infoAutoTitle}>📋 Informations automatiques</Text>
              <View style={styles.infoAutoRow}>
                <Text style={styles.infoAutoLabel}>💰 Prix:</Text>
                <Text style={styles.infoAutoValue}>{newVoyage.prix || 'Non défini'}</Text>
              </View>
              <View style={styles.infoAutoRow}>
                <Text style={styles.infoAutoLabel}>⏱️ Temps de trajet:</Text>
                <Text style={styles.infoAutoValue}>{newVoyage.tempsTrajet || 'Non défini'}</Text>
              </View>
              <View style={styles.infoAutoRow}>
                <Text style={styles.infoAutoLabel}>📍 Distance:</Text>
                <Text style={styles.infoAutoValue}>{newVoyage.distance || 'Non défini'}</Text>
              </View>
            </View>
            
            <TextInput 
              style={styles.input} 
              placeholder="Nombre de places" 
              value={newVoyage.places} 
              onChangeText={(t) => setNewVoyage({...newVoyage, places: t})} 
              keyboardType="numeric" 
            />
            
            <TextInput 
              style={[styles.input, styles.textArea]} 
              placeholder="Description" 
              value={newVoyage.description} 
              onChangeText={(t) => setNewVoyage({...newVoyage, description: t})} 
              multiline numberOfLines={3} 
            />
            
            <View style={styles.modalButtons}>
              <TouchableOpacity style={[styles.button, styles.cancelButton]} onPress={() => setModalVisible(false)}>
                <Text style={styles.buttonText}>Annuler</Text>
              </TouchableOpacity>
              <TouchableOpacity style={[styles.button, styles.confirmButton]} onPress={ajouterVoyage}>
                <Text style={styles.buttonText}>Ajouter</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

      {/* Modal Sélection Trafique */}
      <Modal visible={modalTrafiqueVisible} animationType="slide" transparent={true}>
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Sélectionner une destination</Text>
            {trafiques.map((trafique) => (
              <TouchableOpacity
                key={trafique.id}
                style={styles.selectionItem}
                onPress={() => selectionnerTrafique(trafique)}
              >
                <View>
                  <Text style={styles.selectionTitle}>✈️ {trafique.destination}</Text>
                  <Text style={styles.selectionSubtitle}>💰 {trafique.prix} | ⏱️ {trafique.tempsTrajet} | 📍 {trafique.distance}</Text>
                </View>
                <Ionicons name="checkmark-circle-outline" size={24} color={colors.success} />
              </TouchableOpacity>
            ))}
            <TouchableOpacity style={[styles.button, styles.cancelButton, { marginTop: 15 }]} onPress={() => setModalTrafiqueVisible(false)}>
              <Text style={styles.buttonText}>Fermer</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      {/* Modal Sélection Chauffeur */}
      <Modal visible={modalChauffeurVisible} animationType="slide" transparent={true}>
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Sélectionner un chauffeur</Text>
            {chauffeurs.map((chauffeur) => (
              <TouchableOpacity
                key={chauffeur.id}
                style={[styles.selectionItem, !chauffeur.disponible && styles.selectionItemDisabled]}
                onPress={() => selectionnerChauffeur(chauffeur)}
                disabled={!chauffeur.disponible}
              >
                <View>
                  <Text style={styles.selectionTitle}>🚗 {chauffeur.nom}</Text>
                  <Text style={styles.selectionSubtitle}>📞 {chauffeur.telephone} | {chauffeur.disponible ? '✅ Disponible' : '❌ Indisponible'}</Text>
                </View>
                {chauffeur.disponible && <Ionicons name="checkmark-circle-outline" size={24} color={colors.success} />}
              </TouchableOpacity>
            ))}
            <TouchableOpacity style={[styles.button, styles.cancelButton, { marginTop: 15 }]} onPress={() => setModalChauffeurVisible(false)}>
              <Text style={styles.buttonText}>Fermer</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      {/* Modal Changement Statut */}
      <Modal visible={modalStatutVisible} animationType="slide" transparent={true}>
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Changer le statut</Text>
            <Text style={styles.modalSubtitle}>Voyage vers {selectedVoyage?.destination}</Text>
            
            <TouchableOpacity style={[styles.statutOption, { backgroundColor: colors.info + '20' }]} onPress={() => {
              setModalStatutVisible(false);
            }}>
              <Text style={[styles.statutOptionText, { color: colors.info }]}>📋 Le statut est automatique</Text>
            </TouchableOpacity>
            
            <TouchableOpacity style={[styles.button, styles.cancelButton, { marginTop: 15 }]} onPress={() => setModalStatutVisible(false)}>
              <Text style={styles.buttonText}>Fermer</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.lightGray },
  headerTitle: { padding: 20, paddingBottom: 10, backgroundColor: colors.lightGray, alignItems: 'center' },
  headerTitleText: { fontSize: 24, fontWeight: 'bold', color: colors.primary, textAlign: 'center' },
  headerSubtitleText: { fontSize: 16, color: colors.gray, marginTop: 6, textAlign: 'center' },
  list: { padding: 15, paddingTop: 5 },
  card: { backgroundColor: colors.white, borderRadius: 10, padding: 15, marginBottom: 10, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4, elevation: 3 },
  cardHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 },
  destination: { fontSize: 18, fontWeight: 'bold', color: colors.primary },
  statutBadge: { flexDirection: 'row', alignItems: 'center', gap: 5, paddingHorizontal: 10, paddingVertical: 4, borderRadius: 8 },
  statutText: { fontSize: 12, fontWeight: 'bold', marginLeft: 4 },
  description: { fontSize: 14, color: colors.gray, marginBottom: 10, fontStyle: 'italic' },
  dateTimeContainer: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 10, backgroundColor: colors.lightGray, padding: 10, borderRadius: 8 },
  dateTimeItem: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  dateTimeText: { fontSize: 14, fontWeight: 'bold', color: colors.primary },
  detailsContainer: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8, paddingTop: 5, borderTopWidth: 1, borderTopColor: colors.border },
  trajetContainer: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 },
  chauffeurInfo: { flexDirection: 'row', alignItems: 'center', marginBottom: 10, backgroundColor: colors.info + '10', padding: 8, borderRadius: 8 },
  chauffeurText: { fontSize: 13, color: colors.info, marginLeft: 8, fontWeight: 'bold' },
  detailItem: { flexDirection: 'row', alignItems: 'center', gap: 5 },
  detailText: { fontSize: 13, color: colors.gray },
  buttonContainer: { flexDirection: 'row', justifyContent: 'flex-end', gap: 8, marginTop: 5 },
  modifierStatutButton: { flex: 1, backgroundColor: colors.warning, padding: 10, borderRadius: 8, alignItems: 'center' },
  modifierStatutText: { color: colors.white, fontWeight: 'bold' },
  deleteButton: { backgroundColor: colors.danger, padding: 10, borderRadius: 8, alignItems: 'center', width: 50 },
  deleteText: { color: colors.white, fontWeight: 'bold' },
  fab: { position: 'absolute', bottom: 20, right: 20, backgroundColor: colors.success, width: 56, height: 56, borderRadius: 28, justifyContent: 'center', alignItems: 'center', shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.3, shadowRadius: 4, elevation: 5 },
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'center', alignItems: 'center' },
  modalContent: { backgroundColor: colors.white, borderRadius: 20, padding: 20, width: '90%', maxWidth: 400 },
  modalTitle: { fontSize: 22, fontWeight: 'bold', color: colors.primary, marginBottom: 20, textAlign: 'center' },
  modalSubtitle: { fontSize: 14, color: colors.gray, textAlign: 'center', marginBottom: 20 },
  label: { fontSize: 14, fontWeight: 'bold', color: colors.primary, marginBottom: 5, marginTop: 10 },
  selectButton: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', borderWidth: 1, borderColor: colors.border, borderRadius: 8, padding: 12, marginBottom: 15, backgroundColor: colors.white },
  selectText: { fontSize: 16, color: colors.primary },
  selectPlaceholder: { fontSize: 16, color: colors.gray },
  infoAuto: { backgroundColor: colors.lightGray, borderRadius: 8, padding: 12, marginBottom: 15 },
  infoAutoTitle: { fontSize: 14, fontWeight: 'bold', color: colors.primary, marginBottom: 8 },
  infoAutoRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 4 },
  infoAutoLabel: { fontSize: 13, color: colors.gray },
  infoAutoValue: { fontSize: 13, fontWeight: 'bold', color: colors.primary },
  input: { borderWidth: 1, borderColor: colors.border, borderRadius: 8, padding: 12, marginBottom: 15, fontSize: 16 },
  textArea: { height: 80, textAlignVertical: 'top' },
  modalButtons: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 10 },
  button: { flex: 1, padding: 12, borderRadius: 8, alignItems: 'center', marginHorizontal: 5 },
  cancelButton: { backgroundColor: colors.gray },
  confirmButton: { backgroundColor: colors.success },
  buttonText: { color: colors.white, fontWeight: 'bold' },
  statutOption: { padding: 15, borderRadius: 10, marginBottom: 10, alignItems: 'center' },
  statutOptionText: { fontSize: 16, fontWeight: 'bold' },
  selectionItem: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 12, borderBottomWidth: 1, borderBottomColor: colors.border },
  selectionItemDisabled: { opacity: 0.5 },
  selectionTitle: { fontSize: 16, fontWeight: 'bold', color: colors.primary },
  selectionSubtitle: { fontSize: 12, color: colors.gray, marginTop: 2 },
  // Styles pour le ticket
  ticketContainer: { backgroundColor: colors.white, borderRadius: 15, padding: 20, width: '95%', maxWidth: 380, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.25, shadowRadius: 4, elevation: 5 },
  ticketHeader: { alignItems: 'center', marginBottom: 20, borderBottomWidth: 2, borderBottomColor: colors.primary, paddingBottom: 10 },
  ticketTitle: { fontSize: 20, fontWeight: 'bold', color: colors.primary },
  ticketSubtitle: { fontSize: 14, color: colors.gray, marginTop: 4 },
  ticketContent: { marginBottom: 20 },
  ticketRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 12 },
  ticketLabel: { fontSize: 14, color: colors.gray, fontWeight: 'bold' },
  ticketValue: { fontSize: 14, color: colors.primary },
  ticketDivider: { height: 1, backgroundColor: colors.border, marginVertical: 15 },
  ticketCode: { fontSize: 16, fontWeight: 'bold', color: colors.success, letterSpacing: 2 },
  ticketButton: { backgroundColor: colors.primary, padding: 12, borderRadius: 8, alignItems: 'center' },
  ticketButtonText: { color: colors.white, fontWeight: 'bold', fontSize: 16 },
})