import { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  StatusBar,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

function NotificationListScreen({ navigation }) {
  const [notifications, setNotifications] = useState([]);

  /* ---------- MOCK API CALL ---------- */
  useEffect(() => {
    // Replace this with real API call
    const apiResponse = [
      {
        id: 1,
        title: 'New Bid Available',
        message: 'Auction is live. Place your bid now!',
        status: 'LIVE', // LIVE | CLOSED
      },
      {
        id: 2,
        title: 'Bid Closed',
        message: 'This auction has been closed.',
        status: 'CLOSED',
      },
      {
        id: 3,
        title: 'Auction Live',
        message: 'Hurry! Auction is now live.',
        status: 'LIVE',
      },
    ];

    setNotifications(apiResponse);
  }, []);

  /* ---------- HANDLE CLICK ---------- */
  const onNotificationPress = (item) => {
    if (item.status === 'LIVE') {
      navigation.navigate('PlaceBid', {
        notificationId: item.id,
      });
    }
  };

  /* ---------- RENDER ITEM ---------- */
  const renderItem = ({ item }) => {
    const isLive = item.status === 'LIVE';

    return (
      <TouchableOpacity
        style={[
          styles.notificationCard,
          isLive ? styles.liveCard : styles.closedCard,
        ]}
        activeOpacity={isLive ? 0.7 : 1}
        onPress={() => onNotificationPress(item)}
        disabled={!isLive}
      >
        <View style={styles.row}>
          <View style={styles.textBox}>
            <Text style={styles.title}>{item.title}</Text>
            <Text style={styles.message}>{item.message}</Text>
          </View>

          {isLive ? (
            <Ionicons name="chevron-forward" size={22} color="#2C2F7B" />
          ) : (
            <Text style={styles.closedText}>Closed</Text>
          )}
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />

      {/* ---------- HEADER ---------- */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={26} color="#FFF" />
        </TouchableOpacity>

        <Text style={styles.headerTitle}>Notifications</Text>

        <View style={{ width: 26 }} />
      </View>

      {/* ---------- LIST ---------- */}
      <FlatList
        data={notifications}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderItem}
        contentContainerStyle={{ paddingBottom: 30 }}
      />
    </View>
  );
}

export default NotificationListScreen;

/* ===================== STYLES ===================== */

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

  /* Card */
  notificationCard: {
    backgroundColor: '#FFF',
    marginHorizontal: 16,
    marginVertical: 8,
    borderRadius: 18,
    padding: 16,
    elevation: 3,
  },

  liveCard: {
    borderLeftWidth: 5,
    borderLeftColor: '#1E9E5A',
  },

  closedCard: {
    opacity: 0.6,
  },

  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  textBox: {
    flex: 1,
    paddingRight: 10,
  },

  title: {
    fontSize: 16,
    fontWeight: '700',
    color: '#2C2F7B',
  },

  message: {
    marginTop: 4,
    fontSize: 14,
    color: '#555',
  },

  closedText: {
    fontSize: 12,
    color: '#E53935',
    fontWeight: '700',
  },
});
