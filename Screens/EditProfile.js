import {
    View, Button, TextInput, StyleSheet, Text,
    TouchableOpacity, KeyboardAvoidingView, ScrollView,
    TouchableWithoutFeedback,
    Keyboard, Platform
} from 'react-native';
import { Formik } from 'formik';
import * as Yup from 'yup';
import { useTheme } from '../Components/ThemeContext';
import { FontAwesome5 } from '@expo/vector-icons';


const validationSchema = Yup.object().shape({
    name: Yup.string().required('Name is required'),
    bio: Yup.string().required('Bio is required'),
    age: Yup.number().required('Age is required').min(20, 'Age must be at least 20'),
    gender: Yup.string().required('Gender is required'),
    joinedDate: Yup.string().required('Joined date is required'),
    location: Yup.string().required('Location is required'),
});

export default function EditProfileScreen({ route, navigation }) {
    const { profile, setProfile } = route.params; // lay du lieu tu man hinh truocuoc
    const { theme } = useTheme();

    return (
        <KeyboardAvoidingView style={{ flex: 1 }}
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
            <TouchableWithoutFeedback onPress={() => Keyboard.dismiss()}>
                <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
                    <Formik
                        initialValues={{
                            name: profile.name,
                            bio: profile.bio,
                            age: profile.age,
                            gender: profile.gender,
                            joinedDate: profile.joinedDate,
                            location: profile.location,
                        }}
                        validationSchema={validationSchema}
                        onSubmit={(values) => {
                            setProfile({ ...profile, ...values }); // {giữ lại những field cũ, ghi đè lên các field}
                            navigation.goBack();
                        }}
                    >
                        {({ handleChange, handleBlur, handleSubmit, values, errors, touched }) => (
                            <View style={styles.container}>
                                <View style={styles.inputGroup}>
                                    <Text style={styles.label}>Full Name</Text>
                                    <View style={styles.inputRow}>
                                        <FontAwesome5 name="user" size={18} color="#888" style={styles.icon} />
                                        <TextInput
                                            style={styles.input}
                                            placeholder="Enter your name"
                                            placeholderTextColor="#aaa"
                                            onChangeText={handleChange('name')}
                                            onBlur={handleBlur('name')}// đánh dấu là đã chạm 
                                            value={values.name}
                                        />
                                    </View>
                                    {touched.name && errors.name && <Text style={styles.error}>{errors.name}</Text>}
                                </View>

                                <View style={styles.inputGroup}>
                                    <Text style={styles.label}>Bio</Text>
                                    <View style={styles.inputRow}>
                                        <FontAwesome5 name="info-circle" size={18} color="#888" style={styles.icon} />
                                        <TextInput
                                            style={styles.input}
                                            placeholder="Enter a short bio"
                                            placeholderTextColor="#aaa"
                                            onChangeText={handleChange('bio')}
                                            onBlur={handleBlur('bio')}
                                            value={values.bio}
                                        />
                                    </View>
                                    {touched.bio && errors.bio && <Text style={styles.error}>{errors.bio}</Text>}
                                </View>

                                <View style={styles.inputGroup}>
                                    <Text style={styles.label}>Age</Text>
                                    <View style={styles.inputRow}>
                                        <FontAwesome5 name="birthday-cake" size={18} color="#888" style={styles.icon} />
                                        <TextInput
                                            style={styles.input}
                                            placeholder="Enter your age"
                                            placeholderTextColor="#aaa"
                                            keyboardType="numeric"
                                            onChangeText={handleChange('age')}
                                            onBlur={handleBlur('age')}
                                            value={values.age}
                                        />
                                    </View>
                                    {touched.age && errors.age && <Text style={styles.error}>{errors.age}</Text>}
                                </View>

                                <View style={styles.inputGroup}>
                                    <Text style={styles.label}>Gender</Text>
                                    <View style={styles.inputRow}>
                                        <FontAwesome5 name="venus-mars" size={18} color="#888" style={styles.icon} />
                                        <TextInput
                                            style={styles.input}
                                            placeholder="Enter gender"
                                            placeholderTextColor="#aaa"
                                            onChangeText={handleChange('gender')}
                                            onBlur={handleBlur('gender')}
                                            value={values.gender}
                                        />
                                    </View>
                                    {touched.gender && errors.gender && <Text style={styles.error}>{errors.gender}</Text>}
                                </View>

                                <View style={styles.inputGroup}>
                                    <Text style={styles.label}>Joined Date</Text>
                                    <View style={styles.inputRow}>
                                        <FontAwesome5 name="calendar-alt" size={18} color="#888" style={styles.icon} />
                                        <TextInput
                                            style={styles.input}
                                            placeholder="Enter joined date"
                                            placeholderTextColor="#aaa"
                                            onChangeText={handleChange('joinedDate')}
                                            onBlur={handleBlur('joinedDate')}
                                            value={values.joinedDate}
                                        />
                                    </View>
                                    {touched.joinedDate && errors.joinedDate && <Text style={styles.error}>{errors.joinedDate}</Text>}
                                </View>

                                <View style={styles.inputGroup}>
                                    <Text style={styles.label}>Location</Text>
                                    <View style={styles.inputRow}>
                                        <FontAwesome5 name="map-marker-alt" size={18} color="#888" style={styles.icon} />
                                        <TextInput
                                            style={styles.input}
                                            placeholder="Enter your location"
                                            placeholderTextColor="#aaa"
                                            onChangeText={handleChange('location')}
                                            onBlur={handleBlur('location')}
                                            value={values.location}
                                        />
                                    </View>
                                    {touched.location && errors.location && <Text style={styles.error}>{errors.location}</Text>}
                                </View>

                                <TouchableOpacity style={styles.button} onPress={handleSubmit}>
                                    <Text style={styles.buttonText}>Save</Text>
                                </TouchableOpacity>
                            </View>
                        )}
                    </Formik>
                </ScrollView>


            </TouchableWithoutFeedback>

        </KeyboardAvoidingView>

    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        paddingHorizontal: 24,
        backgroundColor: '#ffffff',
    },
    inputGroup: {
        marginBottom: 20,
    },
    label: {
        fontSize: 14,
        fontWeight: '600',
        marginBottom: 6,
        color: '#333',
    },
    inputRow: {
        flexDirection: 'row',
        alignItems: 'center',
        borderBottomWidth: 1,
        borderBottomColor: '#ccc',
        paddingBottom: 4,
    },
    icon: {
        marginRight: 10,
    },
    input: {
        flex: 1,
        fontSize: 16,
        color: '#333',
        paddingVertical: 6,
    },
    error: {
        color: 'red',
        fontSize: 12,
        marginTop: 4,
    },
    button: {
        backgroundColor: '#349eeb',
        paddingVertical: 14,
        borderRadius: 10,
        alignItems: 'center',

        marginTop: 20,

    },
    buttonText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: 'bold',
    },
});

