import { View, Text, TouchableOpacity, Modal, StyleSheet, FlatList } from 'react-native';
import { useState } from 'react';
import { Ionicons } from '@expo/vector-icons';

export default function CategoryDropdown({ selected, onSelect, options, title = "Select Category" }) {
    const [visible, setVisible] = useState(false);

    return (
        <View>
            <TouchableOpacity style={styles.dropdownButton} onPress={() => setVisible(true)}>
                <Text style={styles.dropdownButtonText}>{selected}</Text>
                <Ionicons name="chevron-down" size={16} color="#718096" />
            </TouchableOpacity>

            <Modal visible={visible} transparent animationType="fade">
                <TouchableOpacity style={styles.modalOverlay} activeOpacity={1} onPress={() => setVisible(false)}>
                    <TouchableOpacity activeOpacity={1} style={styles.dropdownContent}>
                        <View style={styles.dragIndicator} />
                        <Text style={styles.modalTitle}>{title}</Text>

                        <FlatList
                            data={options}
                            keyExtractor={item => item}
                            renderItem={({ item }) => (
                                <TouchableOpacity
                                    style={[styles.optionBtn, selected === item && styles.optionBtnActive]}
                                    onPress={() => {
                                        onSelect(item);
                                        setVisible(false);
                                    }}
                                >
                                    <Text style={[styles.optionText, selected === item && styles.optionTextActive]}>
                                        {item}
                                    </Text>
                                    {selected === item && <Ionicons name="checkmark-circle" size={20} color="#4C51BF" />}
                                </TouchableOpacity>
                            )}
                        />
                    </TouchableOpacity>
                </TouchableOpacity>
            </Modal>
        </View>
    );
}

const styles = StyleSheet.create({
    dropdownButton: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#EDF2F7',
        paddingHorizontal: 12,
        paddingVertical: 8,
        borderRadius: 8,
        alignSelf: 'flex-start',
    },
    dropdownButtonText: {
        color: '#4A5568',
        fontSize: 14,
        fontWeight: '600',
        marginRight: 6,
    },
    modalOverlay: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.4)',
        justifyContent: 'flex-end',
    },
    dropdownContent: {
        backgroundColor: '#FFF',
        borderTopLeftRadius: 24,
        borderTopRightRadius: 24,
        paddingHorizontal: 20,
        paddingBottom: 40,
        paddingTop: 12,
        maxHeight: '50%',
    },
    dragIndicator: {
        width: 40,
        height: 4,
        backgroundColor: '#CBD5E0',
        borderRadius: 2,
        alignSelf: 'center',
        marginBottom: 16,
    },
    modalTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#2D3748',
        marginBottom: 16,
        textAlign: 'center',
    },
    optionBtn: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: 14,
        paddingHorizontal: 16,
        borderRadius: 12,
        marginBottom: 8,
    },
    optionBtnActive: {
        backgroundColor: '#EBF4FF',
    },
    optionText: {
        fontSize: 16,
        color: '#4A5568',
        fontWeight: '500',
    },
    optionTextActive: {
        color: '#4C51BF',
        fontWeight: 'bold',
    }
});
