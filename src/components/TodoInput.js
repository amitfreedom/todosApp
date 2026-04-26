import { View, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import { useState } from 'react';
import { Ionicons } from '@expo/vector-icons';
import CategoryDropdown from './CategoryDropdown';

const CATEGORIES = ['Work', 'Personal', 'Shopping', 'Other'];

export default function TodoInput({ onAdd }) {
    const [text, setText] = useState('');
    const [category, setCategory] = useState('Personal');

    const handleAdd = () => {
        if (text.trim()) {
            onAdd(text, category);
            setText('');
        }
    };

    return (
        <View style={styles.container}>
            <View style={styles.headerRow}>
                <CategoryDropdown
                    selected={category}
                    onSelect={setCategory}
                    options={CATEGORIES}
                />
            </View>

            <View style={styles.inputContainer}>
                <TextInput
                    value={text}
                    onChangeText={setText}
                    placeholder="What needs to be done?"
                    placeholderTextColor="#A0AEC0"
                    style={styles.input}
                    onSubmitEditing={handleAdd}
                />
                <TouchableOpacity
                    style={[styles.button, !text.trim() && styles.buttonDisabled]}
                    onPress={handleAdd}
                    disabled={!text.trim()}
                >
                    <Ionicons name="add" size={24} color="#FFF" />
                </TouchableOpacity>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        marginBottom: 20,
    },
    headerRow: {
        marginBottom: 12,
        flexDirection: 'row',
        alignItems: 'center',
    },
    inputContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#FFF',
        borderRadius: 16,
        paddingHorizontal: 8,
        paddingVertical: 6,
        shadowColor: '#4C51BF',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 12,
        elevation: 5,
    },
    input: {
        flex: 1,
        paddingHorizontal: 12,
        paddingVertical: 12,
        fontSize: 16,
        color: '#2D3748',
    },
    button: {
        backgroundColor: '#4C51BF',
        width: 44,
        height: 44,
        borderRadius: 12,
        justifyContent: 'center',
        alignItems: 'center',
    },
    buttonDisabled: {
        backgroundColor: '#A0AEC0',
    }
});