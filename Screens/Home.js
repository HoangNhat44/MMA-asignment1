import { useTheme } from "../Components/ThemeContext";
import { View, Text, TouchableOpacity, StyleSheet, Button, Image } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import Entypo from '@expo/vector-icons/Entypo';


const Home = ({ navigation }) => {

    const { theme } = useTheme();

    return (
        <View style={[styles.container, { backgroundColor: theme.background }]}>
            <View>
                <Image
                    source={require("../assets/Home/banner_profile_2.jpg")}
                    style={styles.banner}
                    resizeMode="center"
                ></Image>
            </View>
            <View style={styles.header}>
                <View style={styles.avatarContainer}>
                    <View style={styles.avatarCircle}>
                        <Text style={styles.avatarText}>D</Text>
                        <View style={styles.cameraIcon}>
                            <Ionicons name="camera" size={14} color="white" />
                        </View>
                    </View>

                </View>
            </View>

            <Text style={[styles.text, { color: theme.text }]}>Pham Quang Duy</Text>


            <View >
                <TouchableOpacity style={styles.optionRow} onPress={() => navigation.navigate('Profile')}>
                    <Ionicons name="person" size={20} color={theme.icon} style={styles.icon} />
                    <Text style={[styles.optionText, { color: theme.text }]}> Profile</Text>
                </TouchableOpacity>

                <TouchableOpacity style={styles.optionRow} onPress={() => navigation.navigate('Setting')} >
                    <Ionicons name="settings" size={20} color={theme.icon} style={styles.icon} />
                    <Text style={[styles.optionText, { color: theme.text }]}>Settings</Text>
                </TouchableOpacity>

                <TouchableOpacity style={styles.optionRow}>
                    <Entypo name="log-out" size={20} color={theme.icon} style={styles.icon} />
                    <Text style={[styles.optionText, { color: theme.text }]}>Logout</Text>
                </TouchableOpacity>
            </View>


        </View >
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    text: {
        marginLeft: 120,
        fontSize: 24,
        marginBottom: 20,
    },
    banner: {
        marginTop: 90,
        width: 420,
        height: 200,
    },
    header: {
        marginTop: -40,
        alignItems: "center",
    },
    avatarContainer: {
        alignItems: "center",
    },
    avatarCircle: {
        width: 80,
        height: 80,
        borderRadius: 40,
        backgroundColor: "#d0e3fb",
        alignItems: "center",
        justifyContent: "center",
        position: "relative",// phan tu cha 
    },
    avatarText: {
        fontSize: 32,
        color: "#007bff",
        fontWeight: "bold",
    },
    cameraIcon: {
        position: "absolute", // phan tu con => thoat khoi layout
        bottom: 0,
        right: 4,
        backgroundColor: "#007bff",
        borderRadius: 12,
        padding: 4,
    },
    optionRow: {
        flexDirection: "row",// cac pha tu con duoc xep theo chieu ngang 
        alignItems: "center",// can giua theo chieu doc
        paddingVertical: 15, // padding tren + duoi
        borderBottomColor: "#eee", // dong phan cach giua cac dong
        borderBottomWidth: 1,
    },
    icon: {
        marginRight: 7,
        marginLeft: 10
    },
    optionText: {
        marginLeft: 5,
        fontSize: 16,
        fontWeight: 'bold'
    },
});

export default Home;

