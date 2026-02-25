import { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView, Image } from 'react-native';
import { useTheme } from '../Components/ThemeContext';
import FontAwesome5 from '@expo/vector-icons/FontAwesome5';


export default function Profile({ navigation }) {
    const { theme } = useTheme();
    const [profile, setProfile] = useState({
        id: 'HE176579',
        name: 'Pham Quang Duy',
        bio: "I am DuyDybala",
        age: '22',
        gender: 'Male',
        joinedDate: 'March 04, 2025',
        location: 'Hoa Lac - Thach That',
        rating: 4,
    });

    return (

        <ScrollView contentContainerStyle={styles.container}>
            <View style={styles.header}>
                <Text style={styles.headerTitle}>User Profile</Text>
            </View>
            <View style={styles.profileContainer}>
                <Image
                    source={require("../assets/Profile/avatar.jpg")}
                    style={styles.profileImage}
                />
                <Text style={styles.profileName}>{profile.name}</Text>
                <Text style={styles.profileID}>{profile.id}</Text>
                <TouchableOpacity style={styles.friendButton}>
                    <Text style={styles.friendButtonText}>Intern</Text>
                </TouchableOpacity>

            </View>
            <View style={styles.infoContainer}>
                <View style={styles.infoHeader}>
                    <Text style={styles.infoTitle}>Your info</Text>
                    <TouchableOpacity onPress={() => navigation.navigate('EditProfile', { profile, setProfile })}>
                        <FontAwesome5 name="pen" size={15} color="black" />
                    </TouchableOpacity>
                </View>

                <View style={styles.infoRow}>
                    <Text style={styles.infoLabel}>Bio</Text>
                    <Text style={styles.infoValue}>{profile.bio}</Text>
                </View>
                <View style={styles.infoRow}>
                    <Text style={styles.infoLabel}>Age</Text>
                    <Text style={styles.infoValue}>{profile.age} Years Old</Text>
                </View>
                <View style={styles.infoRow}>
                    <Text style={styles.infoLabel}>Gender</Text>
                    <Text style={styles.infoValue}>{profile.gender}</Text>
                </View>
                <View style={styles.infoRow}>
                    <Text style={styles.infoLabel}>Joined</Text>
                    <Text style={styles.infoValue}>{profile.joinedDate}</Text>
                </View>
                <View style={styles.infoRow}>
                    <Text style={styles.infoLabel}>Location</Text>
                    <Text style={styles.infoValue}>{profile.location}</Text>
                </View>
                <View style={styles.infoRow}>
                    <Text style={styles.infoLabel}>Reviews</Text>
                    <View style={styles.ratingContainer}>
                        {Array.from({ length: 5 }).map((_, index) => (
                            <Text key={index} style={styles.star}>
                                {index < profile.rating ? '★' : '☆'}
                            </Text>
                        ))}
                    </View>
                </View>
            </View>
        </ScrollView>

    );
};

const styles = StyleSheet.create({
    infoHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 10,
    },

    container: {
        flexGrow: 1,
        backgroundColor: '#fff',
        paddingTop: 40,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        padding: 20,
    },
    headerButton: {
        fontSize: 24,
    },
    headerTitle: {
        fontSize: 18,
        fontWeight: 'bold',
    },
    profileContainer: {
        alignItems: 'center',
        padding: 20,
    },
    profileImage: {
        width: 100,
        height: 100,
        borderRadius: 50,
        marginBottom: 10,
    },
    profileName: {
        fontSize: 24,
        fontWeight: 'bold',
    },
    profileID: {
        fontSize: 16,
        color: '#888',
        marginBottom: 20,
    },
    friendButton: {
        backgroundColor: '#E5FFE5',
        paddingVertical: 10,
        paddingHorizontal: 30,
        borderRadius: 5,
        marginBottom: 10,
    },
    friendButtonText: {
        color: '#2ECC71',
        fontSize: 16,
    },
    matchButton: {
        backgroundColor: '#2ECC71',
        paddingVertical: 10,
        paddingHorizontal: 30,
        borderRadius: 5,
    },
    matchButtonText: {
        color: '#fff',
        fontSize: 16,
    },
    infoContainer: {
        padding: 20,
        backgroundColor: '#F5F5F5',
        borderRadius: 10,
        margin: 20,
    },
    infoTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        marginBottom: 10,
    },
    infoRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 17,
    },
    infoLabel: {
        fontSize: 16,
        color: '#888',
    },
    infoValue: {
        fontSize: 16,
    },
    ratingContainer: {
        flexDirection: 'row',
    },
    star: {
        fontSize: 16,
        color: '#FFD700',
    },
});