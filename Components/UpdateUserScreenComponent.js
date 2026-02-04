import { useState, useEffect } from 'react';
import {
    View,
    Text,
    StyleSheet,
    TextInput,
    TouchableOpacity,
    Image,
    ScrollView,
    StatusBar,
    Platform,
    Alert,
} from 'react-native';
import { Ionicons, MaterialIcons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';
import DateTimePicker from '@react-native-community/datetimepicker';

function UpdateUserScreen({ navigation, route }) {
    const { user } = route.params || {};

    const [fullName, setFullName] = useState('');
    const [nativeName, setNativeName] = useState('');
    const [mobile, setMobile] = useState('');
    const [password, setPassword] = useState('');
    const [dob, setDob] = useState(null);
    const [showDobPicker, setShowDobPicker] = useState(false);
    const [profileImage, setProfileImage] = useState(null);

    /* ---------- PREFILL DATA ---------- */
    useEffect(() => {
        if (user) {
            setFullName(user.fullName || '');
            setNativeName(user.nativeName || '');
            setMobile(user.mobile || '');
            setDob(user.dob ? new Date(user.dob) : null);
            setProfileImage(user.profileImage || null);
        }
    }, [user]);

    /* ---------- IMAGE PICKER ---------- */
    const pickFromGallery = async () => {
        const result = await ImagePicker.launchImageLibraryAsync({
            mediaTypes: ImagePicker.MediaTypeOptions.Images,
            quality: 0.6,
        });

        if (!result.canceled) {
            setProfileImage(result.assets[0].uri);
        }
    };

    const pickFromCamera = async () => {
        const permission = await ImagePicker.requestCameraPermissionsAsync();
        if (!permission.granted) return;

        const result = await ImagePicker.launchCameraAsync({
            quality: 0.6,
        });

        if (!result.canceled) {
            setProfileImage(result.assets[0].uri);
        }
    };

    /* ---------- UPDATE ---------- */
    const onUpdate = () => {
        if (!fullName || !mobile) {
            Alert.alert('Validation', 'Full name and mobile number are required');
            return;
        }

        const payload = {
            userId: user?.id,
            fullName,
            nativeName,
            mobile,
            password: password || undefined, // update only if entered
            dob,
            profileImage,
        };

        console.log('Updating user:', payload);

        // 👉 API CALL HERE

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
                <Text style={styles.headerTitle}>Update User</Text>
                <View style={{ width: 26 }} />
            </View>

            <ScrollView
                contentContainerStyle={styles.content}
                showsVerticalScrollIndicator={false}
            >
                {/* ---------- PROFILE IMAGE ---------- */}
                <View style={styles.imageContainer}>
                    <Image
                        source={
                            profileImage
                                ? { uri: profileImage }
                                : require('../assets/user-placeholder.png')
                        }
                        style={styles.avatar}
                    />

                    <View style={styles.imageActions}>
                        <TouchableOpacity onPress={pickFromCamera}>
                            <Ionicons name="camera" size={22} color="#2C2F7B" />
                        </TouchableOpacity>
                        <TouchableOpacity onPress={pickFromGallery}>
                            <Ionicons name="image" size={22} color="#2C2F7B" />
                        </TouchableOpacity>
                    </View>
                </View>

                {/* ---------- INPUTS ---------- */}
                <Text style={styles.label}>Full Name</Text>
                <TextInput
                    style={styles.input}
                    value={fullName}
                    onChangeText={setFullName}
                />

                <Text style={styles.label}>Full Name (Native Language)</Text>
                <TextInput
                    style={styles.input}
                    value={nativeName}
                    onChangeText={setNativeName}
                />

                <Text style={styles.label}>Mobile Number</Text>
                <TextInput
                    style={styles.input}
                    keyboardType="number-pad"
                    maxLength={10}
                    value={mobile}
                    onChangeText={setMobile}
                />

                <Text style={styles.label}>Date of Birth</Text>
                <TouchableOpacity
                    style={styles.input}
                    onPress={() => setShowDobPicker(true)}
                >
                    <Text style={{ color: dob ? '#000' : '#999' }}>
                        {dob ? dob.toDateString() : 'Select date of birth'}
                    </Text>
                </TouchableOpacity>

                {showDobPicker && (
                    <DateTimePicker
                        value={dob || new Date(1990, 0, 1)}
                        mode="date"
                        display="spinner"
                        maximumDate={new Date()}
                        onChange={(event, selectedDate) => {
                            setShowDobPicker(false);
                            if (selectedDate) setDob(selectedDate);
                        }}
                    />
                )}

                <Text style={styles.label}>New Password (Optional)</Text>
                <TextInput
                    style={styles.input}
                    placeholder="Leave blank to keep existing password"
                    secureTextEntry
                    value={password}
                    onChangeText={setPassword}
                />

                {/* ---------- ACTION BUTTONS ---------- */}
                <View style={styles.actions}>
                    <TouchableOpacity
                        style={styles.cancelBtn}
                        onPress={() => navigation.goBack()}
                    >
                        <Text style={styles.cancelText}>Cancel</Text>
                    </TouchableOpacity>

                    <TouchableOpacity style={styles.saveBtn} onPress={onUpdate}>
                        <MaterialIcons name="save" size={20} color="#FFF" />
                        <Text style={styles.saveText}>Update</Text>
                    </TouchableOpacity>
                </View>
            </ScrollView>
        </View>
    );
}

export default UpdateUserScreen;

/* ---------- STYLES ---------- */
const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#2C2F7B',
    },
    header: {
        paddingTop: 50,
        paddingBottom: 16,
        paddingHorizontal: 16,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    headerTitle: {
        color: '#FFF',
        fontSize: 20,
        fontWeight: '700',
    },
    content: {
        backgroundColor: '#F4F6FA',
        padding: 16,
        paddingBottom: 40,
        borderTopLeftRadius: 26,
        borderTopRightRadius: 26,
    },
    imageContainer: {
        alignItems: 'center',
        marginBottom: 20,
    },
    avatar: {
        width: 110,
        height: 110,
        borderRadius: 55,
        backgroundColor: '#DDD',
    },
    imageActions: {
        flexDirection: 'row',
        marginTop: 10,
        gap: 20,
    },
    label: {
        fontSize: 14,
        fontWeight: '600',
        color: '#444',
        marginBottom: 6,
        marginTop: 12,
    },
    input: {
        backgroundColor: '#FFF',
        borderRadius: 14,
        paddingHorizontal: 14,
        paddingVertical: 14,
        fontSize: 16,
        elevation: 2,
    },
    actions: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginTop: 30,
    },
    cancelBtn: {
        flex: 1,
        marginRight: 10,
        borderRadius: 14,
        paddingVertical: 14,
        alignItems: 'center',
        borderWidth: 1,
        borderColor: '#AAA',
    },
    cancelText: {
        fontWeight: '700',
        color: '#555',
    },
    saveBtn: {
        flex: 1,
        marginLeft: 10,
        borderRadius: 14,
        paddingVertical: 14,
        backgroundColor: '#2C2F7B',
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
    },
    saveText: {
        color: '#FFF',
        fontWeight: '700',
        marginLeft: 6,
    },
});
