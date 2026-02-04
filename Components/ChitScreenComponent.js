import { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  TextInput,
  StatusBar,
} from 'react-native';
import { Ionicons, MaterialIcons } from '@expo/vector-icons';

function ChitListScreen({ navigation }) {
  const [search, setSearch] = useState('');
  const [selectedIds, setSelectedIds] = useState([]);

  /* ---------- SAMPLE DATA ---------- */
  const chitData = [
    {
      id: 201,
      name: 'Monthly Gold Chit',
      chitStartDate: '2024-01-15',
      chitEndDate: '2025-01-15',
      totalChits: 50,
      
      slug: 'monthly-gold',
      status: 'Active',
      totalUsers: 10,
      joinedUsers: 2,
    },
    {
      id: 202,
      name: 'Business Savings',
      slug: 'business-save',
      status: 'Active',
      totalUsers: 20,
      joinedUsers: 12,
    },
    {
      id: 203,
      name: 'Festival Special',
      slug: 'festival-chit',
      status: 'Closed',
      totalUsers: 15,
      joinedUsers: 15,
    },
  ];

  /* ---------- SEARCH ---------- */
  const filteredChits = chitData.filter(chit =>
    chit.name.toLowerCase().includes(search.toLowerCase()) ||
    chit.slug.toLowerCase().includes(search.toLowerCase()) ||
    chit.id.toString().includes(search)
  );

  /* ---------- MULTI SELECT ---------- */
  const isSelected = (id) => selectedIds.includes(id);

  const toggleSelect = (id) => {
    setSelectedIds(prev =>
      prev.includes(id)
        ? prev.filter(x => x !== id)
        : [...prev, id]
    );
  };

  const onChitPress = (chit) => {
    if (selectedIds.length > 0) {
      toggleSelect(chit.id);
    } else {
      navigation.navigate('UpdateChit', { chit });
    }
  };

  const deleteSelected = () => {
    console.log('Deleting chits:', selectedIds);
    setSelectedIds([]);
  };

  const renderStatus = (status) => (
    <View
      style={[
        styles.statusBadge,
        status === 'Active' ? styles.active : styles.closed,
      ]}
    >
      <Text style={styles.statusText}>{status}</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />

      {/* ---------- HEADER ---------- */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={26} color="#FFF" />
        </TouchableOpacity>

        <Text style={styles.headerTitle}>Chits</Text>

        <TouchableOpacity onPress={() => navigation.navigate('AddChit')}>
          <MaterialIcons name="add-circle-outline" size={28} color="#FFF" />
        </TouchableOpacity>
      </View>

      {/* ---------- SEARCH ---------- */}
      <View style={styles.searchBox}>
        <Ionicons name="search" size={20} color="#777" />
        <TextInput
          placeholder="Search by chit name, slug or ID"
          value={search}
          onChangeText={setSearch}
          style={styles.searchInput}
          placeholderTextColor="#999"
        />
      </View>

      {/* ---------- CHIT LIST ---------- */}
      <FlatList
        data={filteredChits}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={{ paddingBottom: 140 }}
        renderItem={({ item }) => {
          const selected = isSelected(item.id);

          return (
            <TouchableOpacity
              style={[
                styles.chitCard,
                selected && styles.selectedCard,
              ]}
              onPress={() => onChitPress(item)}
              onLongPress={() => toggleSelect(item.id)}
            >
              {selected && (
                <Ionicons
                  name="checkmark-circle"
                  size={22}
                  color="#1E9E5A"
                  style={styles.checkIcon}
                />
              )}

              <View style={{ flex: 1 }}>
                <View style={styles.titleRow}>
                  <Text style={styles.chitName}>{item.name}</Text>
                  {renderStatus(item.status)}
                </View>

                <Text style={styles.slug}>Slug: {item.slug}</Text>
                <Text style={styles.meta}>
                  Chit ID: {item.id}
                </Text>

                <View style={styles.progressRow}>
                  <Ionicons name="people" size={16} color="#2C2F7B" />
                  <Text style={styles.progressText}>
                    {item.joinedUsers} / {item.totalUsers} Users Joined
                  </Text>
                </View>
              </View>

              {!selected && (
                <Ionicons name="chevron-forward" size={20} color="#999" />
              )}
            </TouchableOpacity>
          );
        }}
      />

      {/* ---------- DELETE BUTTON ---------- */}
      {selectedIds.length > 0 && (
        <TouchableOpacity style={styles.deleteBtn} onPress={deleteSelected}>
          <MaterialIcons name="delete" size={22} color="#FFF" />
          <Text style={styles.deleteText}>
            Delete ({selectedIds.length})
          </Text>
        </TouchableOpacity>
      )}
    </View>
  );
}


/* ---------- STYLES ---------- */
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#2C2F7B',
  },

  /* Header */
  header: {
    paddingTop: 50,
    paddingBottom: 16,
    paddingHorizontal: 16,
    backgroundColor: '#2C2F7B',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  headerTitle: {
    color: '#FFF',
    fontSize: 20,
    fontWeight: '700',
  },

  /* Search */
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF',
    marginHorizontal: 16,
    marginTop: 10,
    marginBottom: 6,
    borderRadius: 14,
    paddingHorizontal: 12,
    paddingVertical: 10,
    elevation: 3,
  },
  searchInput: {
    flex: 1,
    marginLeft: 8,
    fontSize: 16,
    color: '#000',
  },

  /* Chit Card */
  chitCard: {
    backgroundColor: '#FFF',
    marginHorizontal: 16,
    marginVertical: 8,
    borderRadius: 18,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    elevation: 3,
  },
  selectedCard: {
    borderWidth: 2,
    borderColor: '#1E9E5A',
    backgroundColor: '#E9FFF3',
  },
  checkIcon: {
    position: 'absolute',
    top: 10,
    right: 10,
  },

  chitName: {
    fontSize: 17,
    fontWeight: '700',
    color: '#2C2F7B',
  },
  slug: {
    fontSize: 14,
    color: '#666',
    marginTop: 2,
  },
  meta: {
    fontSize: 13,
    color: '#888',
    marginTop: 2,
  },

  titleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  /* Status */
  statusBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  active: {
    backgroundColor: '#E6F7EF',
  },
  closed: {
    backgroundColor: '#FFEAEA',
  },
  statusText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#1E9E5A',
  },

  /* Progress */
  progressRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8,
  },
  progressText: {
    marginLeft: 6,
    fontSize: 14,
    fontWeight: '600',
    color: '#2C2F7B',
  },

  /* Delete Button */
  deleteBtn: {
    position: 'absolute',
    bottom: 30,
    right: 20,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#E53935',
    paddingHorizontal: 18,
    paddingVertical: 12,
    borderRadius: 30,
    elevation: 6,
  },
  deleteText: {
    color: '#FFF',
    fontWeight: '700',
    marginLeft: 6,
  },
});

export default ChitListScreen;
