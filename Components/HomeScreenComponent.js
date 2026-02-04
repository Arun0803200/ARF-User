import { useState } from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  StatusBar,
  FlatList,
  TouchableOpacity,
  useWindowDimensions,
} from 'react-native';
import { Ionicons, MaterialIcons, FontAwesome5 } from '@expo/vector-icons';
import { LABELS, getProfile } from '../config/Setting';

function HomeScreen({ navigation }) {
  const { width } = useWindowDimensions();

  const [userProfile, setUserProfile] = useState(getProfile);
  const T = LABELS[userProfile.language];

  const seatsData = [
    {
      id: 1,
      vendorName: 'Sri Vinayaga Chits',
      currentSeats: 3,
      totalSeats: 10,
      status: 'live',
      startDate: 'Jan 2026',
      endDate: 'Dec 2026',
      latestBid: { user: 'கோபால கிருஷ்ணன் ஏழுமலை', amount: 1200 },
      bidHistory: [
        { id: 1, user: 'Ravi', amount: 1000 },
        { id: 2, user: 'Gopal', amount: 1100 },
      ],
    },
    {
      id: 2,
      vendorName: 'Narayani',
      currentSeats: 4,
      totalSeats: 10,
      status: 'settlement',
      startDate: 'Jan 2025',
      endDate: 'Dec 2025',
      winner: { user: 'Arun', amount: 1300 },
      perPersonAmount: 325,
      lastPayDate: '31 Jan 2026',
    },
    {
      id: 3,
      vendorName: 'Krishna Chits',
      currentSeats: 2,
      totalSeats: 10,
      status: 'scheduled',
      startDate: 'Feb 2026',
      endDate: 'Jan 2027',
      latestBid: { user: 'Ravi', amount: 1100 },
      bidHistory: [
        { id: 1, user: 'Ravi', amount: 1050 },
        { id: 2, user: 'Sita', amount: 1075 },
      ],
    },
  ];

  const getStatusStyle = (status) => {
    switch (status) {
      case 'live':
        return { bg: '#1E9E5A', text: T.goingLive, opacity: 1 };
      case 'expired':
        return { bg: '#777', text: T.expired, opacity: 0.6 };
      case 'scheduled':
        return { bg: '#FF9F1C', text: T.scheduled, opacity: 0.8 };
      case 'settlement':
        return { bg: '#4B0082', text: 'Settlement', opacity: 0.9 };
      default:
        return { bg: '#555', text: '', opacity: 1 };
    }
  };

  return (
    <View style={styles.homeContainer}>
      <StatusBar barStyle="light-content" />

      {/* Profile Section */}
      <View style={styles.profileContainer}>
        <Image
          source={{ uri: userProfile.profilePhoto }}
          style={{
            width: width * 0.18,
            height: width * 0.18,
            borderRadius: width * 0.09,
          }}
        />
        <View style={{ flex: 1, marginLeft: 16 }}>
          <Text style={styles.greetingText}>
            {T.hi},{' '}
            {userProfile.language === 'ta'
              ? userProfile.fullNameTamil
              : userProfile.fullName}
          </Text>
        </View>
        <TouchableOpacity
          onPress={() =>
            navigation.navigate('EditProfile', {
              userProfile,
              setUserProfile,
            })
          }
        >
          <Ionicons name="chevron-forward" size={28} color="#FFF" />
        </TouchableOpacity>
      </View>

      {/* Seats Section */}
      <FlatList
        data={seatsData}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={{ paddingBottom: 100 }}
        renderItem={({ item }) => {
          const statusStyle = getStatusStyle(item.status);

          return (
            <View
              style={[
                styles.seatCard,
                { opacity: statusStyle.opacity },
                item.status !== 'live' && styles.inactiveCard,
              ]}
            >
              {/* Status Pill */}
              <View
                style={[
                  styles.statusPill,
                  { backgroundColor: statusStyle.bg },
                ]}
              >
                <Text style={styles.statusText}>{statusStyle.text}</Text>
              </View>

              {/* Seat Info */}
              <Text
                style={[
                  styles.seatName,
                  item.status !== 'live' && styles.inactiveText,
                ]}
              >
                {item.vendorName}
              </Text>
              <Text
                style={[
                  styles.seatCount,
                  item.status !== 'live' && styles.inactiveText,
                ]}
              >
                {item.currentSeats}/{item.totalSeats} {T.seatsFilled}
              </Text>
              <Text
                style={[
                  styles.seatDate,
                  item.status !== 'live' && styles.inactiveText,
                ]}
              >
                {item.startDate} - {item.endDate}
              </Text>

              {/* Bid / Settlement Section */}
              <View style={styles.liveBox}>
                {item.status === 'live' ? (
                  <>
                    <Text style={styles.latestBid}>
                      {T.latestBidder}:{' '}
                      <Text style={styles.bidUser}>{item.latestBid.user}</Text>
                    </Text>
                    <Text style={styles.latestBid}>
                      {T.amount}:{' '}
                      <Text style={styles.bidAmount}>₹ {item.latestBid.amount}</Text>
                    </Text>
                    <TouchableOpacity
                      style={styles.bidButton}
                      onPress={() =>
                        navigation.navigate('PlaceBid', {
                          language: userProfile.language,
                        })
                      }
                    >
                      <Ionicons name="hammer-outline" size={20} color="#FFF" />
                      <Text style={styles.bidText}>{T.placeBid}</Text>
                    </TouchableOpacity>
                  </>
                ) : item.status === 'settlement' ? (
                  <View style={styles.settlementBox}>
                    <Text style={styles.settleText}>
                      Winner: <Text style={styles.bidUser}>{item.winner.user}</Text>
                    </Text>
                    <Text style={styles.settleText}>
                      Won Amount: <Text style={styles.bidAmount}>₹ {item.winner.amount}</Text>
                    </Text>
                    <Text style={styles.settleText}>
                      Per Person: <Text style={styles.bidAmount}>₹ {item.perPersonAmount}</Text>
                    </Text>
                    <Text style={styles.settleText}>
                      Last Pay Date: <Text style={styles.bidAmount}>{item.lastPayDate}</Text>
                    </Text>
                  </View>
                ) : (
                  <View style={styles.bidHistoryContainer}>
                    <Text style={styles.historyTitle}>Bid History</Text>
                    {item.bidHistory.map((b) => (
                      <View key={b.id} style={styles.historyRow}>
                        <Text style={styles.historyUser}>{b.user}</Text>
                        <Text style={styles.historyAmount}>₹ {b.amount}</Text>
                      </View>
                    ))}
                  </View>
                )}
              </View>
            </View>
          );
        }}
      />

      {/* Footer Bar */}
      <View style={styles.footerBar}>
        <TouchableOpacity style={styles.footerButton} onPress={() => navigation.navigate("Notifications")}>
          <Ionicons name="notifications" size={26} color="#2C2F7B" />
          <Text style={styles.footerText}>Notify</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.footerButton} onPress={() => navigation.navigate("FAQ")}>
          <FontAwesome5 name="question-circle" size={26} color="#2C2F7B" />
          <Text style={styles.footerText}>FAQ</Text>
        </TouchableOpacity>
        {userProfile?.role === "vendor" && (
          <TouchableOpacity style={styles.footerButton} onPress={() => navigation.navigate("UserList")}>
            <MaterialIcons
              name={"person"}
              size={26}
              color="#2C2F7B"
            />
            <Text style={styles.footerText}>
              {"User List"}
            </Text>
          </TouchableOpacity>
        )}

        {userProfile?.role === "vendor" && (
          <TouchableOpacity style={styles.footerButton} onPress={() => navigation.navigate("ChitList")}>
            <MaterialIcons
              name={"format-list-bulleted"}
              size={26}
              color="#2C2F7B"
            />
            <Text style={styles.footerText}>
              {"Chit List"}
            </Text>
          </TouchableOpacity>
        )}

      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  homeContainer: {
    flex: 1,
    backgroundColor: '#2C2F7B',
    paddingTop: 40,
    paddingHorizontal: 20,
  },

  // Profile
  profileContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  greetingText: {
    color: '#FFF',
    fontWeight: '700',
    fontSize: 22,
  },

  // Seat Card
  seatCard: {
    backgroundColor: '#FFF',
    borderRadius: 24,
    padding: 22,
    marginVertical: 12,
    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 8,
    elevation: 6,
    position: 'relative',
  },
  inactiveCard: { backgroundColor: '#F0F0F0' },

  // Status Pill
  statusPill: {
    position: 'absolute',
    top: 16,
    right: 16,
    paddingVertical: 6,
    paddingHorizontal: 14,
    borderRadius: 16,
  },
  statusText: { color: '#FFF', fontWeight: '700', fontSize: 13 },

  // Seat Info
  seatName: { fontWeight: '700', fontSize: 20, color: '#2C2F7B', marginBottom: 6 },
  seatCount: { fontSize: 15, color: '#555', marginBottom: 4 },
  seatDate: { fontSize: 14, color: '#777' },
  inactiveText: { color: '#555' },

  // Bid / Live Box
  liveBox: { marginTop: 14, paddingTop: 10, borderTopWidth: 1, borderTopColor: '#EEE' },
  latestBid: { fontSize: 15, color: '#333', marginBottom: 4 },
  bidUser: { fontWeight: '700', color: '#2C2F7B' },
  bidAmount: { fontWeight: '700', color: '#1E9E5A' },
  bidButton: {
    marginTop: 12,
    backgroundColor: '#1E9E5A',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    borderRadius: 18,
  },
  bidText: { color: '#FFF', fontWeight: '700', fontSize: 16, marginLeft: 8 },

  // Bid History Professional
  bidHistoryContainer: {
    marginTop: 10,
    borderRadius: 14,
    backgroundColor: '#ECECEC',
    paddingVertical: 10,
    paddingHorizontal: 14,
  },
  historyTitle: { fontWeight: '700', color: '#333', fontSize: 15, marginBottom: 6 },
  historyRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 6,
    borderBottomWidth: 0.5,
    borderBottomColor: '#DDD',
  },
  historyUser: { fontWeight: '600', color: '#2C2F7B' },
  historyAmount: { fontWeight: '600', color: '#1E9E5A' },

  // Settlement Box
  settlementBox: {
    marginTop: 10,
    padding: 14,
    borderRadius: 14,
    backgroundColor: '#EFE0FF',
  },
  settleText: {
    fontSize: 15,
    color: '#2C2F7B',
    marginBottom: 6,
    fontWeight: '600',
  },

  // Footer Bar
  footerBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 70,
    backgroundColor: '#FFF',
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: -2 },
    shadowRadius: 6,
    elevation: 10,
  },
  footerButton: { alignItems: 'center' },
  footerText: { fontSize: 12, color: '#2C2F7B', fontWeight: '700', marginTop: 2 },
});

export default HomeScreen;
