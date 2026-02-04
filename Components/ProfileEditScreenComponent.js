import { useState } from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  TextInput,
  StyleSheet,
  StatusBar,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LABELS } from '../config/Setting';

function ProfileEditScreen({ route, navigation }) {
  const { userProfile, setUserProfile } = route.params;

  const [language, setLanguage] = useState(userProfile.language);
  const [fullName, setFullName] = useState(userProfile.fullName);

  const T = LABELS[language] || LABELS.en;

  /* ---------- LOGOUT ---------- */
  const onLogout = () => {
    Alert.alert(
      T.logout || 'Logout',
      T.logoutConfirm || 'Are you sure you want to logout?',
      [
        { text: T.cancel || 'Cancel', style: 'cancel' },
        {
          text: T.logout || 'Logout',
          style: 'destructive',
          onPress: () => {
            // TODO: clear auth token / AsyncStorage if needed
            navigation.reset({
              index: 0,
              routes: [{ name: 'Login' }],
            });
          },
        },
      ]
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

        <Text style={styles.headerTitle}>{T.editProfile}</Text>
        <View style={{ width: 26 }} />
      </View>

      {/* ---------- CARD ---------- */}
      <View style={styles.card}>
        {/* Avatar */}
        <View style={styles.avatarWrapper}>
          <Image
            source={{ uri: userProfile.profilePhoto }}
            style={styles.avatar}
          />
          <View style={styles.editIcon}>
            <Ionicons name="camera" size={16} color="#FFF" />
          </View>
        </View>

        {/* Full Name */}
        <Text style={styles.label}>{T.fullName}</Text>
        <TextInput
          value={fullName}
          onChangeText={setFullName}
          style={styles.input}
          placeholder={T.fullName}
        />

        {/* Language */}
        <Text style={styles.label}>{T.language}</Text>

        <View style={styles.languageSwitch}>
          <TouchableOpacity
            style={[styles.langBtn, language === 'en' && styles.langActive]}
            onPress={() => setLanguage('en')}
          >
            <Text
              style={[
                styles.langText,
                language === 'en' && styles.langTextActive,
              ]}
            >
              English
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.langBtn, language === 'ta' && styles.langActive]}
            onPress={() => setLanguage('ta')}
          >
            <Text
              style={[
                styles.langText,
                language === 'ta' && styles.langTextActive,
              ]}
            >
              தமிழ்
            </Text>
          </TouchableOpacity>
        </View>

        {/* Save */}
        <TouchableOpacity
          style={styles.saveBtn}
          onPress={() => {
            setUserProfile({ ...userProfile, language, fullName });
            navigation.goBack();
          }}
        >
          <Ionicons name="save-outline" size={18} color="#FFF" />
          <Text style={styles.saveText}>{T.save}</Text>
        </TouchableOpacity>

        {/* ---------- LOGOUT (LOW PRIORITY) ---------- */}
        <TouchableOpacity onPress={onLogout} style={styles.logoutBtn}>
          <Text style={styles.logoutText}>
            {T.logout || 'Logout'}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

export default ProfileEditScreen;

/* ===================== STYLES ===================== */

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#2C2F7B',
    padding: 16,
  },

  /* Header */
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: 40,
    paddingBottom: 20,
  },
  headerTitle: {
    color: '#FFF',
    fontSize: 20,
    fontWeight: '700',
  },

  /* Card */
  card: {
    backgroundColor: '#FFF',
    borderRadius: 24,
    padding: 22,
    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowRadius: 10,
    elevation: 8,
  },

  /* Avatar */
  avatarWrapper: {
    alignSelf: 'center',
    marginBottom: 20,
  },
  avatar: {
    width: 120,
    height: 120,
    borderRadius: 60,
  },
  editIcon: {
    position: 'absolute',
    bottom: 4,
    right: 4,
    backgroundColor: '#2C2F7B',
    padding: 8,
    borderRadius: 20,
  },

  /* Inputs */
  label: {
    marginTop: 14,
    fontSize: 14,
    fontWeight: '600',
    color: '#2C2F7B',
  },
  input: {
    borderWidth: 1,
    borderColor: '#E0E0E0',
    borderRadius: 12,
    padding: 12,
    marginTop: 6,
    fontSize: 16,
  },

  /* Language switch */
  languageSwitch: {
    flexDirection: 'row',
    backgroundColor: '#F2F2F2',
    borderRadius: 14,
    padding: 4,
    marginTop: 10,
  },
  langBtn: {
    flex: 1,
    paddingVertical: 12,
    alignItems: 'center',
    borderRadius: 12,
  },
  langActive: {
    backgroundColor: '#2C2F7B',
  },
  langText: {
    fontWeight: '600',
    color: '#555',
  },
  langTextActive: {
    color: '#FFF',
  },

  /* Save */
  saveBtn: {
    marginTop: 28,
    backgroundColor: '#2C2F7B',
    padding: 16,
    borderRadius: 14,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  saveText: {
    color: '#FFF',
    fontWeight: '700',
    marginLeft: 8,
    fontSize: 16,
  },

  /* Logout (Low Priority) */
  logoutBtn: {
    marginTop: 16,
    alignItems: 'center',
  },
  logoutText: {
    fontSize: 13,
    color: '#9E9E9E',
    textDecorationLine: 'underline',
  },
});
