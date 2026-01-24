import { useState, useRef } from 'react';
import {
    View,
    Text,
    FlatList,
    TouchableOpacity,
    StyleSheet,
    TextInput,
    KeyboardAvoidingView,
    Platform,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LABELS } from '../config/Setting';

function PlaceBidScreen({ route, navigation }) {
    const { language } = route.params;
    const T = LABELS[language] || LABELS.en;

    const [bidAmount, setBidAmount] = useState('');
    const [bids, setBids] = useState([
        { id: '1', user: 'கோபால கிருஷ்ணன் ஏழுமலை', amount: 1200, time: '10:30 AM', isMe: false },
        { id: '2', user: 'You', amount: 1300, time: '10:32 AM', isMe: true },
    ]);

    const flatListRef = useRef();

    const placeBid = () => {
        if (!bidAmount) return;

        const newBid = {
            id: Date.now().toString(),
            user: 'You',
            amount: bidAmount,
            time: new Date().toLocaleTimeString([], {
                hour: '2-digit',
                minute: '2-digit',
            }),
            isMe: true,
        };

        setBids((prev) => [...prev, newBid]);
        setBidAmount('');

        // Scroll to latest bid
        setTimeout(() => {
            flatListRef.current.scrollToEnd({ animated: true });
        }, 100);
    };

    return (
        <KeyboardAvoidingView
            style={{ flex: 1, backgroundColor: '#2C2F7B' }}
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            keyboardVerticalOffset={90}
        >
            {/* Header */}
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()}>
                    <Ionicons name="arrow-back" size={28} color="#FFF" />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>{T.placeBid}</Text>
                <View style={{ width: 28 }} />
            </View>

            {/* Chat */}
            <FlatList
                ref={flatListRef}
                data={bids}
                keyExtractor={(item) => item.id}
                contentContainerStyle={{ padding: 16, paddingBottom: 90 }}
                renderItem={({ item }) => (
                    <View
                        style={[
                            styles.bidCard,
                            item.isMe ? styles.myBid : styles.otherBid,
                        ]}
                    >
                        <Text style={styles.bidder}>{item.user}</Text>
                        <Text style={styles.bidAmount}>₹ {item.amount}</Text>
                        <Text style={styles.time}>{item.time}</Text>
                    </View>
                )}
            />

            {/* Input Bar */}
            <View style={styles.inputBar}>
                <TextInput
                    value={bidAmount}
                    onChangeText={setBidAmount}
                    placeholder={T.amount}
                    keyboardType="numeric"
                    style={styles.chatInput}
                    placeholderTextColor="#888"
                />
                <TouchableOpacity style={styles.sendBtn} onPress={placeBid}>
                    <Ionicons name="send" size={22} color="#FFF" />
                </TouchableOpacity>
            </View>
        </KeyboardAvoidingView>
    );
}

const styles = StyleSheet.create({
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingTop: 45,
        paddingBottom: 20,
        paddingHorizontal: 16,
        backgroundColor: '#2C2F7B',
    },
    headerTitle: {
        color: '#FFF',
        fontSize: 20,
        fontWeight: '700',
    },

    bidCard: {
        maxWidth: '75%',
        borderRadius: 16,
        padding: 14,
        marginBottom: 10,
        shadowColor: '#000',
        shadowOpacity: 0.1,
        shadowOffset: { width: 0, height: 3 },
        shadowRadius: 5,
        elevation: 3,
    },
    myBid: {
        backgroundColor: '#9502fe',       // your chosen purple
        alignSelf: 'flex-end',
        paddingVertical: 14,              // taller height for better readability
        paddingHorizontal: 20,
        borderRadius: 20,                 // smooth rounded corners
        marginBottom: 12,
        shadowColor: '#000',
        shadowOpacity: 0.25,
        shadowOffset: { width: 0, height: 3 },
        shadowRadius: 6,
        elevation: 5,
    },

    otherBid: {
        backgroundColor: '#1E9E5A',       // green
        alignSelf: 'flex-start',
        paddingVertical: 14,
        paddingHorizontal: 20,
        borderRadius: 20,
        marginBottom: 12,
        shadowColor: '#000',
        shadowOpacity: 0.15,
        shadowOffset: { width: 0, height: 2 },
        shadowRadius: 4,
        elevation: 3,
    },


    bidder: {
        fontWeight: '700',
        fontSize: 13,
        color: '#FFF',
        marginBottom: 4,
    },
    bidAmount: {
        fontSize: 16,
        fontWeight: '700',
        color: '#FFF',
    },
    time: {
        fontSize: 10,
        color: '#FFF',
        marginTop: 2,
        alignSelf: 'flex-end',
    },

    inputBar: {
        flexDirection: 'row',
        paddingHorizontal: 14,
        paddingVertical: 10,
        backgroundColor: '#FFF',
        alignItems: 'center',
        borderTopLeftRadius: 20,
        borderTopRightRadius: 20,
        position: 'absolute',
        bottom: 0,
        width: '100%',
    },
    chatInput: {
        flex: 1,
        backgroundColor: '#F2F2F2',
        borderRadius: 25,
        paddingHorizontal: 16,
        paddingVertical: 12,
        fontSize: 16,
        color: '#000',
    },
    sendBtn: {
        backgroundColor: '#2C2F7B',
        padding: 14,
        borderRadius: 30,
        marginLeft: 10,
        justifyContent: 'center',
        alignItems: 'center',
        shadowColor: '#000',
        shadowOpacity: 0.2,
        shadowOffset: { width: 0, height: 3 },
        shadowRadius: 5,
        elevation: 5,
    },
});

export default PlaceBidScreen;
