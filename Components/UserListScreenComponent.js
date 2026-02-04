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

function UserListScreen({ navigation }) {
  const [search, setSearch] = useState('');
  const [selectedIds, setSelectedIds] = useState([]);

  const usersData = [
    { id: 101, name: 'Arun Kumar' },
    { id: 102, name: 'Gopal Krishnan' },
    { id: 103, name: 'Ravi Shankar' },
    { id: 104, name: 'Sita Devi' },
  ];

  /* ---------- SEARCH (NAME + ID) ---------- */
  const filteredUsers = usersData.filter(user =>
    user.name.toLowerCase().includes(search.toLowerCase()) ||
    user.id.toString().includes(search)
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

  const onUserPress = (user) => {
    if (selectedIds.length > 0) {
      toggleSelect(user.id);
    } else {
      navigation.navigate('UpdateUser', { user });
    }
  };

  const deleteSelected = () => {
    console.log('Deleting users:', selectedIds);
    setSelectedIds([]);
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />

      {/* ---------- HEADER ---------- */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={26} color="#FFF" />
        </TouchableOpacity>

        <Text style={styles.headerTitle}>Users</Text>

        <TouchableOpacity onPress={() => navigation.navigate('AddUser')}>
          <MaterialIcons name="person-add" size={26} color="#FFF" />
        </TouchableOpacity>
      </View>

      {/* ---------- SEARCH ---------- */}
      <View style={styles.searchBox}>
        <Ionicons name="search" size={20} color="#777" />
        <TextInput
          placeholder="Search by name or ID"
          value={search}
          onChangeText={setSearch}
          style={styles.searchInput}
          placeholderTextColor="#999"
        />
      </View>

      {/* ---------- USER LIST ---------- */}
      <FlatList
        data={filteredUsers}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={{ paddingBottom: 140 }}
        renderItem={({ item }) => {
          const selected = isSelected(item.id);

          return (
            <TouchableOpacity
              style={[
                styles.userCard,
                selected && styles.selectedCard,
              ]}
              onPress={() => onUserPress(item)}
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

              <View>
                <Text style={styles.userName}>{item.name}</Text>
                <Text style={styles.userId}>User ID: {item.id}</Text>
              </View>

              {!selected && (
                <Ionicons
                  name="chevron-forward"
                  size={20}
                  color="#999"
                />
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

export default UserListScreen;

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

  /* User Card */
  userCard: {
    backgroundColor: '#FFF',
    marginHorizontal: 16,
    marginVertical: 8,
    borderRadius: 18,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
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

  userName: {
    fontSize: 17,
    fontWeight: '700',
    color: '#2C2F7B',
  },
  userId: {
    marginTop: 4,
    fontSize: 14,
    color: '#555',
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
