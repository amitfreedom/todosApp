import { View, TouchableOpacity, Text, StyleSheet, ScrollView } from 'react-native';

export default function FilterTabs({ current, onChange, tabs = ['ALL', 'ACTIVE', 'COMPLETED'] }) {
    return (
        <View style={styles.container}>
            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                {tabs.map(tab => (
                    <TouchableOpacity
                        key={tab}
                        onPress={() => onChange(tab)}
                        style={[styles.tab, current === tab && styles.activeTab]}
                    >
                        <Text style={[styles.tabText, current === tab && styles.activeText]}>
                            {tab}
                        </Text>
                    </TouchableOpacity>
                ))}
            </ScrollView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        marginBottom: 20,
    },
    tab: {
        paddingHorizontal: 16,
        paddingVertical: 8,
        borderRadius: 20,
        marginRight: 10,
        backgroundColor: '#EDF2F7',
    },
    activeTab: {
        backgroundColor: '#4C51BF',
    },
    tabText: {
        fontSize: 14,
        color: '#4A5568',
        fontWeight: '600'
    },
    activeText: {
        color: '#FFF',
    }
});