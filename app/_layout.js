import { Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { TouchableOpacity, Text, View, Modal, StyleSheet } from 'react-native';
import { useState } from 'react';
import { router } from 'expo-router';

const colors = {
  primary: '#2c3e50',
  white: '#ffffff',
  gray: '#7f8c8d',
  border: '#e0e0e0',
  lightGray: '#f5f5f5',
};

function HeaderMenu() {
  const [menuVisible, setMenuVisible] = useState(false);

  const menuItems = [
    { name: 'Voyages', route: '/(tabs)/voyages', icon: 'airplane' },
    { name: 'Réservations', route: '/(tabs)/reservations', icon: 'calendar' },
    { name: 'Clients', route: '/(tabs)/clients', icon: 'people' },
    { name: 'Chauffeurs', route: '/(tabs)/chauffeurs', icon: 'car' },
    { name: 'Trafiques', route: '/(tabs)/trafiques', icon: 'map' },
  ];

  const navigateTo = (route) => {
    setMenuVisible(false);
    router.push(route);
  };

  return (
    <View>
      <TouchableOpacity 
        style={{ marginRight: 15, padding: 5 }}
        onPress={() => setMenuVisible(true)}
      >
        <Ionicons name="menu-outline" size={28} color={colors.white} />
      </TouchableOpacity>

      <Modal
        transparent={true}
        visible={menuVisible}
        animationType="fade"
        onRequestClose={() => setMenuVisible(false)}
      >
        <TouchableOpacity 
          style={styles.modalOverlay} 
          activeOpacity={1} 
          onPress={() => setMenuVisible(false)}
        >
          <View style={styles.menuContainer}>
            <View style={styles.menuHeader}>
              <Text style={styles.menuTitle}>📋 Menu de gestion</Text>
              <TouchableOpacity onPress={() => setMenuVisible(false)}>
                <Ionicons name="close" size={24} color={colors.gray} />
              </TouchableOpacity>
            </View>
            {menuItems.map((item, index) => (
              <TouchableOpacity
                key={index}
                style={styles.menuItem}
                onPress={() => navigateTo(item.route)}
              >
                <View style={styles.menuItemIcon}>
                  <Ionicons name={item.icon} size={24} color={colors.primary} />
                </View>
                <View style={styles.menuItemContent}>
                  <Text style={styles.menuItemName}>{item.name}</Text>
                </View>
                <Ionicons name="chevron-forward" size={20} color={colors.gray} />
              </TouchableOpacity>
            ))}
          </View>
        </TouchableOpacity>
      </Modal>
    </View>
  );
}

export default function RootLayout() {
  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.gray,
        tabBarStyle: {
          backgroundColor: colors.white,
          borderTopWidth: 1,
          borderTopColor: colors.border,
          height: 60,
          paddingBottom: 8,
          paddingTop: 8,
        },
        headerStyle: {
          backgroundColor: colors.primary,
        },
        headerTintColor: colors.white,
        headerTitleStyle: {
          fontWeight: 'bold',
        },
        headerRight: () => <HeaderMenu />,
      }}
    >
      <Tabs.Screen 
        name="(tabs)/accueil" 
        options={{ 
          title: 'Accueil',
          tabBarLabel: 'Accueil',
          tabBarIcon: ({ color, size }) => <Ionicons name="home" size={size} color={color} />
        }} 
      />
      
      <Tabs.Screen 
        name="(tabs)/profil" 
        options={{ 
          title: 'Profil',
          tabBarLabel: 'Profil',
          tabBarIcon: ({ color, size }) => <Ionicons name="person" size={size} color={color} />
        }} 
      />
      
      <Tabs.Screen 
        name="(tabs)/parametres" 
        options={{ 
          title: 'Paramètres',
          tabBarLabel: 'Paramètres',
          tabBarIcon: ({ color, size }) => <Ionicons name="settings" size={size} color={color} />
        }} 
      />
      
      <Tabs.Screen 
        name="(tabs)/apropos" 
        options={{ 
          title: 'À propos',
          tabBarLabel: 'À propos',
          tabBarIcon: ({ color, size }) => <Ionicons name="information-circle" size={size} color={color} />
        }} 
      />
      
      <Tabs.Screen 
        name="(tabs)/voyages" 
        options={{ 
          href: null,
          title: 'Voyages'
        }} 
      />
      
      <Tabs.Screen 
        name="(tabs)/reservations" 
        options={{ 
          href: null,
          title: 'Réservations'
        }} 
      />
      
      <Tabs.Screen 
        name="(tabs)/clients" 
        options={{ 
          href: null,
          title: 'Clients'
        }} 
      />
      
      <Tabs.Screen 
        name="(tabs)/chauffeurs" 
        options={{ 
          href: null,
          title: 'Chauffeurs'
        }} 
      />

      <Tabs.Screen 
        name="(tabs)/trafiques" 
        options={{ 
          href: null,
          title: 'Trafiques'
        }} 
      />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-start',
    alignItems: 'flex-end',
  },
  menuContainer: {
    backgroundColor: colors.white,
    width: 280,
    marginTop: 60,
    marginRight: 10,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 5,
    overflow: 'hidden',
  },
  menuHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    backgroundColor: colors.lightGray,
  },
  menuTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.primary,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  menuItemIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.lightGray,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  menuItemContent: {
    flex: 1,
  },
  menuItemName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.primary,
  },
})