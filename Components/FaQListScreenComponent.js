import { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  StatusBar,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

function FaqListScreen({ navigation }) {
  const [openId, setOpenId] = useState(null);

  const faqData = [
    {
      id: 1,
      question: 'How do I create an account?',
      answer:
        'You can create an account by clicking the Sign Up button and filling in your personal details.',
    },
    {
      id: 2,
      question: 'How do I reset my password?',
      answer:
        'Go to the login screen, tap on "Forgot Password", and follow the instructions sent to your email.',
    },
    {
      id: 3,
      question: 'How do I update my profile?',
      answer:
        'Open the Profile section from the menu and tap Edit to update your information.',
    },
    {
      id: 4,
      question: 'How do I contact customer support?',
      answer:
        'You can contact our support team through the Help section or email support@example.com.',
    },
  ];

  const toggleFaq = (id) => {
    setOpenId(prev => (prev === id ? null : id));
  };

  const renderItem = ({ item }) => {
    const isOpen = openId === item.id;

    return (
      <TouchableOpacity
        style={styles.faqCard}
        onPress={() => toggleFaq(item.id)}
        activeOpacity={0.85}
      >
        {/* Question */}
        <View style={styles.questionRow}>
          <Text style={styles.questionText}>
            {item.question}
          </Text>

          <Ionicons
            name={isOpen ? 'chevron-up' : 'chevron-down'}
            size={22}
            color="#2C2F7B"
          />
        </View>

        {/* Answer */}
        {isOpen && (
          <Text style={styles.answerText}>
            {item.answer}
          </Text>
        )}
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

        <Text style={styles.headerTitle}>FAQs</Text>

        {/* Empty view for center alignment */}
        <View style={{ width: 26 }} />
      </View>

      {/* ---------- FAQ LIST ---------- */}
      <FlatList
        data={faqData}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderItem}
        contentContainerStyle={{ paddingBottom: 30 }}
      />
    </View>
  );
}

export default FaqListScreen;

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

  /* FAQ Card */
  faqCard: {
    backgroundColor: '#FFF',
    marginHorizontal: 16,
    marginVertical: 8,
    borderRadius: 18,
    padding: 16,
    elevation: 3,
  },

  questionRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  questionText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#2C2F7B',
    flex: 1,
    paddingRight: 10,
  },

  answerText: {
    marginTop: 10,
    fontSize: 14,
    color: '#555',
    lineHeight: 20,
  },
});
