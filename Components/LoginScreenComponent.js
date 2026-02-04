import { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

function LoginScreen({ navigation }) {
  const [mobile, setMobile] = useState('');
  const [password, setPassword] = useState('');
  const [secure, setSecure] = useState(true);

  const isValid = mobile.length === 10 && password.length >= 6;

  const onLogin = () => {
    if (!isValid) return;

    // TODO: API call
    navigation.reset({
      index: 0,
      routes: [{ name: 'Home' }],
    });
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <StatusBar barStyle="light-content" />

      {/* ---------- BRAND ---------- */}
      <View style={styles.brand}>
        <Text style={styles.brandSmall}>WELCOME TO</Text>
        <Text style={styles.brandTitle}>AR  CHIT</Text>
        <View style={styles.brandLine} />
        <Text style={styles.brandSub}>Member Access Portal</Text>
      </View>

      {/* ---------- LOGIN CARD ---------- */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Sign In</Text>

        {/* Mobile */}
        <View style={styles.inputWrapper}>
          <Ionicons name="call-outline" size={20} color="#8B6F2F" />
          <TextInput
            style={styles.input}
            placeholder="Mobile Number"
            keyboardType="number-pad"
            maxLength={10}
            value={mobile}
            onChangeText={setMobile}
            placeholderTextColor="#999"
          />
        </View>

        {/* Password */}
        <View style={styles.inputWrapper}>
          <Ionicons name="lock-closed-outline" size={20} color="#8B6F2F" />
          <TextInput
            style={styles.input}
            placeholder="Password"
            secureTextEntry={secure}
            value={password}
            onChangeText={setPassword}
            placeholderTextColor="#999"
          />
          <TouchableOpacity onPress={() => setSecure(!secure)}>
            <Ionicons
              name={secure ? 'eye-off-outline' : 'eye-outline'}
              size={20}
              color="#8B6F2F"
            />
          </TouchableOpacity>
        </View>

        {/* Login Button */}
        <TouchableOpacity
          style={[styles.loginBtn, !isValid && styles.loginDisabled]}
          onPress={onLogin}
          disabled={!isValid}
        >
          <Text style={styles.loginText}>ENTER</Text>
        </TouchableOpacity>
      </View>

      {/* ---------- FOOTER ---------- */}
      <Text style={styles.footerText}>
        Authorized members only
      </Text>
    </KeyboardAvoidingView>
  );
}

export default LoginScreen;

/* ===================== STYLES ===================== */

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1C1F4A', // Royal Indigo
    padding: 24,
    justifyContent: 'center',
  },

  /* ---------- BRAND ---------- */
  brand: {
    marginBottom: 40,
  },
  brandSmall: {
    color: '#CBB56E',
    fontSize: 11,
    letterSpacing: 3,
    fontWeight: '700',
  },
  brandTitle: {
    fontSize: 38,
    fontWeight: '900',
    color: '#E6C77D', // Gold
    letterSpacing: 4,
    marginTop: 6,
  },
  brandLine: {
    width: 60,
    height: 3,
    backgroundColor: '#E6C77D',
    borderRadius: 2,
    marginTop: 10,
    marginBottom: 8,
  },
  brandSub: {
    fontSize: 13,
    color: '#D8D8FF',
    letterSpacing: 1,
  },

  /* ---------- CARD ---------- */
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 28,
    padding: 26,
    shadowColor: '#000',
    shadowOpacity: 0.25,
    shadowRadius: 18,
    shadowOffset: { width: 0, height: 10 },
    elevation: 12,
  },

  cardTitle: {
    fontSize: 22,
    fontWeight: '800',
    color: '#1C1F4A',
    marginBottom: 22,
  },

  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E6E1D3',
    borderRadius: 18,
    paddingHorizontal: 16,
    paddingVertical: 14,
    marginBottom: 16,
    backgroundColor: '#FBFAF7',
  },

  input: {
    flex: 1,
    marginLeft: 10,
    fontSize: 16,
    color: '#333',
  },

  loginBtn: {
    marginTop: 10,
    backgroundColor: '#1C1F4A',
    paddingVertical: 18,
    borderRadius: 18,
    alignItems: 'center',
  },

  loginDisabled: {
    backgroundColor: '#9C9EC7',
  },

  loginText: {
    color: '#E6C77D',
    fontSize: 16,
    fontWeight: '800',
    letterSpacing: 1,
  },

  footerText: {
    marginTop: 26,
    textAlign: 'center',
    color: '#CFCFFF',
    fontSize: 12,
    letterSpacing: 0.5,
  },
});
