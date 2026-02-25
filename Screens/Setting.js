import { View, Text, StyleSheet, Switch } from 'react-native';
import { useTheme } from '../Components/ThemeContext';

export default function Setting() {
    const { theme, isDark, toggleTheme } = useTheme();

    return (
        <View style={[styles.container, { backgroundColor: theme.background }]}>
            <Text style={[styles.label, { color: theme.text }]}> {isDark ? 'Dark Mode' : 'Light Mode'}</Text>
            <Switch value={isDark} onValueChange={toggleTheme} />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
    },
    label: {
        fontSize: 18,
        marginBottom: 10,
    },
});