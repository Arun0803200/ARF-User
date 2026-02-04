import { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StatusBar,
  FlatList,
} from 'react-native';
import { Ionicons, MaterialIcons } from '@expo/vector-icons';
import DateTimePicker from '@react-native-community/datetimepicker';

/* ----- MOCK USERS (same as Add) ----- */
const USERS = [
  { id: '1', name: 'Arun Kumar' },
  { id: '2', name: 'Suresh' },
  { id: '3', name: 'Ramesh' },
  { id: '4', name: 'Mahesh' },
  { id: '5', name: 'Vignesh' },
];

function UpdateChitScreen({ route, navigation }) {
  const { chit } = route.params; // 🔥 Existing chit data

  /* ---------- FORM STATE (PRE-FILLED) ---------- */
  const [chitName, setChitName] = useState(chit.chitName);
  const [totalChits, setTotalChits] = useState(chit.totalChits);
  const [auctionStartAmount, setAuctionStartAmount] = useState(chit.auctionStartAmount);
  const [monthlyAmount, setMonthlyAmount] = useState(chit.monthlyAmount);
  const [bidPercent, setBidPercent] = useState(chit.bidPercent);

  const [startMonth, setStartMonth] = useState(new Date(chit.startMonth));
  const [endMonth, setEndMonth] = useState(new Date(chit.endMonth));

  const [auctionStartDay, setAuctionStartDay] = useState(chit.auctionStartDay);
  const [auctionEndDay, setAuctionEndDay] = useState(chit.auctionEndDay);
  const [settlementStartDay, setSettlementStartDay] = useState(chit.settlementStartDay);
  const [settlementEndDay, setSettlementEndDay] = useState(chit.settlementEndDay);

  const [selectedUsers, setSelectedUsers] = useState(chit.users || []);

  const [showPicker, setShowPicker] = useState(false);
  const [pickerType, setPickerType] = useState(null);

  /* ---------- MONTH PICKER ---------- */
  const openMonthPicker = (type) => {
    setPickerType(type);
    setShowPicker(true);
  };

  const onMonthPicked = (event, date) => {
    setShowPicker(false);
    if (!date) return;
    pickerType === 'start' ? setStartMonth(date) : setEndMonth(date);
  };

  /* ---------- USER TOGGLE ---------- */
  const toggleUser = (user) => {
    setSelectedUsers((prev) =>
      prev.find((u) => u.id === user.id)
        ? prev.filter((u) => u.id !== user.id)
        : [...prev, user]
    );
  };

  /* ---------- UPDATE ---------- */
  const onUpdate = () => {
    const payload = {
      chitId: chit.id,
      chitName,
      startMonth,
      endMonth,
      totalChits,
      auctionStartAmount,
      monthlyAmount,
      auctionStartDay,
      auctionEndDay,
      settlementStartDay,
      settlementEndDay,
      bidPercent,
      users: selectedUsers.map((u) => u.id),
    };

    console.log('Updating Chit:', payload);
    navigation.goBack();
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />

      {/* ---------- HEADER ---------- */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={26} color="#FFF" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Update Chit</Text>
        <View style={{ width: 26 }} />
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        {/* ---------- BASIC INFO ---------- */}
        <Text style={styles.sectionTitle}>Basic Information</Text>

        <TextInput style={styles.input} value={chitName} onChangeText={setChitName} />

        <TouchableOpacity style={styles.input} onPress={() => openMonthPicker('start')}>
          <Text>{startMonth.toLocaleDateString('en-IN', { month: 'long', year: 'numeric' })}</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.input} onPress={() => openMonthPicker('end')}>
          <Text>{endMonth.toLocaleDateString('en-IN', { month: 'long', year: 'numeric' })}</Text>
        </TouchableOpacity>

        <TextInput style={styles.input} keyboardType="numeric" value={totalChits} onChangeText={setTotalChits} />

        {/* ---------- USERS ---------- */}
        <Text style={styles.sectionTitle}>Chit Users</Text>

        <View style={styles.selectedUsers}>
          {selectedUsers.map((user) => (
            <View key={user.id} style={styles.userChip}>
              <Text style={styles.userChipText}>{user.name}</Text>
              <TouchableOpacity onPress={() => toggleUser(user)}>
                <Ionicons name="close-circle" size={18} color="#FFF" />
              </TouchableOpacity>
            </View>
          ))}
        </View>

        <FlatList
          data={USERS}
          keyExtractor={(item) => item.id}
          scrollEnabled={false}
          renderItem={({ item }) => {
            const selected = selectedUsers.find((u) => u.id === item.id);
            return (
              <TouchableOpacity
                style={[styles.userRow, selected && styles.userRowSelected]}
                onPress={() => toggleUser(item)}
              >
                <Text>{item.name}</Text>
                {selected && <Ionicons name="checkmark-circle" size={22} color="#1E9E5A" />}
              </TouchableOpacity>
            );
          }}
        />

        {/* ---------- AUCTION ---------- */}
        <Text style={styles.sectionTitle}>Auction Details</Text>

        <TextInput style={styles.input} keyboardType="numeric" value={auctionStartAmount} onChangeText={setAuctionStartAmount} />
        <TextInput style={styles.input} keyboardType="numeric" value={monthlyAmount} onChangeText={setMonthlyAmount} />
        <TextInput style={styles.input} keyboardType="numeric" value={auctionStartDay} onChangeText={setAuctionStartDay} />
        <TextInput style={styles.input} keyboardType="numeric" value={auctionEndDay} onChangeText={setAuctionEndDay} />

        {/* ---------- SETTLEMENT ---------- */}
        <Text style={styles.sectionTitle}>Settlement</Text>

        <TextInput style={styles.input} keyboardType="numeric" value={settlementStartDay} onChangeText={setSettlementStartDay} />
        <TextInput style={styles.input} keyboardType="numeric" value={settlementEndDay} onChangeText={setSettlementEndDay} />
        <TextInput style={styles.input} keyboardType="numeric" value={bidPercent} onChangeText={setBidPercent} />

        {/* ---------- ACTIONS ---------- */}
        <View style={styles.actionRow}>
          <TouchableOpacity style={[styles.actionBtn, styles.cancelBtn]} onPress={() => navigation.goBack()}>
            <Text style={styles.cancelText}>Cancel</Text>
          </TouchableOpacity>

          <TouchableOpacity style={[styles.actionBtn, styles.updateBtn]} onPress={onUpdate}>
            <MaterialIcons name="update" size={22} color="#FFF" />
            <Text style={styles.updateText}>Update</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

      {showPicker && (
        <DateTimePicker value={new Date()} mode="date" display="spinner" onChange={onMonthPicked} />
      )}
    </View>
  );
}

export default UpdateChitScreen;

/* ---------- STYLES ---------- */
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#2C2F7B' },
  header: { paddingTop: 50, paddingBottom: 16, paddingHorizontal: 16, flexDirection: 'row', justifyContent: 'space-between' },
  headerTitle: { color: '#FFF', fontSize: 20, fontWeight: '700' },

  content: {
    backgroundColor: '#F4F6FA',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 16,
    paddingBottom: 40,
  },

  sectionTitle: { fontSize: 16, fontWeight: '700', color: '#2C2F7B', marginVertical: 12 },

  input: {
    backgroundColor: '#FFF',
    borderRadius: 14,
    padding: 14,
    fontSize: 16,
    elevation: 2,
    marginBottom: 10,
  },

  selectedUsers: { flexDirection: 'row', flexWrap: 'wrap', marginBottom: 10 },
  userChip: {
    backgroundColor: '#2C2F7B',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 20,
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 6,
    marginBottom: 6,
  },
  userChipText: { color: '#FFF', marginRight: 6 },

  userRow: {
    backgroundColor: '#FFF',
    padding: 14,
    borderRadius: 14,
    marginBottom: 8,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  userRowSelected: { borderWidth: 1.5, borderColor: '#1E9E5A' },

  actionRow: { flexDirection: 'row', marginTop: 30 },
  actionBtn: { flex: 1, padding: 14, borderRadius: 14, alignItems: 'center', flexDirection: 'row', justifyContent: 'center' },
  cancelBtn: { backgroundColor: '#DDD', marginRight: 10 },
  updateBtn: { backgroundColor: '#F59E0B', marginLeft: 10 },
  cancelText: { fontWeight: '700' },
  updateText: { color: '#FFF', fontWeight: '700', marginLeft: 6 },
});
