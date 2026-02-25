import { createStackNavigator } from '@react-navigation/stack';
import { StyleSheet, Text, View } from 'react-native';
import { ThemeProvider, useTheme } from './Components/ThemeContext';
import { NavigationContainer } from '@react-navigation/native';
import Home from './Screens/Home';
import Profile from './Screens/Profile';
import EditProfileScreen from './Screens/EditProfile';
import Setting from './Screens/Setting';

import { getDatabase, ref, set } from "firebase/database";

// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAwamXyHFT_y0Gp4tmT5nztXouO4wf1ujQ",
  authDomain: "fir-1-76e9b-mma301.firebaseapp.com",
  databaseURL: "https://fir-1-76e9b-mma301-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "fir-1-76e9b-mma301",
  storageBucket: "fir-1-76e9b-mma301.firebasestorage.app",
  messagingSenderId: "566448558889",
  appId: "1:566448558889:web:6aa7ee501e536a906e1d38",
  measurementId: "G-0GLNFQMZ0Q"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

function sendData() {
  const db = getDatabase();
  set(ref(db, "Location: "), { nameVaribale: "Value sending : " });
}


const Stack = createStackNavigator();

const AppWrapper = () => (
  <ThemeProvider>
    <App />
  </ThemeProvider>
);


const App = () => {
  const { theme } = useTheme();
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerStyle: { backgroundColor: theme.card } }}>
        <Stack.Screen name="Home" component={Home} options={{ headerShown: false }} />
        <Stack.Screen name="Profile" component={Profile} />
        <Stack.Screen name="EditProfile" component={EditProfileScreen} />
        <Stack.Screen name="Setting" component={Setting} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

export default AppWrapper;
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
