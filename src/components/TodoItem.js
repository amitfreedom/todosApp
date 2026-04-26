import { View, Text, TouchableOpacity, StyleSheet, TextInput, Animated } from 'react-native';
import { useState, useRef, useEffect } from 'react';
import { Ionicons } from '@expo/vector-icons';

export default function TodoItem({ item, onDelete, onToggle, onEdit }) {
    const [editing, setEditing] = useState(false);
    const [text, setText] = useState(item.text);

    // Smooth entry animation
    const fadeAnim = useRef(new Animated.Value(0)).current;
    const translateY = useRef(new Animated.Value(20)).current;

    useEffect(() => {
        Animated.parallel([
            Animated.timing(fadeAnim, {
                toValue: 1,
                duration: 300,
                useNativeDriver: true,
            }),
            Animated.timing(translateY, {
                toValue: 0,
                duration: 300,
                useNativeDriver: true,
            })
        ]).start();
    }, []);

    const handleSave = () => {
        if (text.trim()) {
            onEdit(item.id, text, item.category);
            setEditing(false);
        }
    };

    const getCategoryColor = (category) => {
        switch (category) {
            case 'Work': return '#E53E3E'; // Red
            case 'Personal': return '#38A169'; // Green
            case 'Shopping': return '#D69E2E'; // Yellow
            default: return '#3182CE'; // Blue
        }
    };

    const formatDate = (timestamp) => {
        const date = new Date(parseInt(timestamp));
        if (isNaN(date.getTime())) return '';
        return date.toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
    };

    return (
        <Animated.View style={[styles.container, { opacity: fadeAnim, transform: [{ translateY }] }]}>
            <TouchableOpacity
                style={[styles.checkbox, item.completed && styles.checkboxCompleted]}
                onPress={() => onToggle(item.id)}
            >
                {item.completed && <Ionicons name="checkmark" size={16} color="#FFF" />}
            </TouchableOpacity>

            <View style={styles.contentContainer}>
                {editing ? (
                    <TextInput
                        value={text}
                        onChangeText={setText}
                        style={styles.input}
                        onSubmitEditing={handleSave}
                        autoFocus
                    />
                ) : (
                    <View>
                        <Text style={[styles.text, item.completed && styles.completedText]}>
                            {item.text}
                        </Text>
                        <View style={styles.metaRow}>
                            <View style={styles.categoryTag}>
                                <View style={[styles.categoryDot,
                                { backgroundColor: getCategoryColor(item.category) }]} />
                                <Text style={styles.categoryText}>{item.category || 'Other'}</Text>
                            </View>
                            {formatDate(item.id) ? (
                                <Text style={styles.dateText}> • {formatDate(item.id)}</Text>
                            ) : null}
                        </View>
                    </View>
                )}
            </View>

            <View style={styles.actions}>
                <TouchableOpacity
                    style={styles.actionBtn}
                    onPress={() => {
                        if (editing) handleSave();
                        else setEditing(true);
                    }}
                >
                    <Ionicons name={editing ? "save-outline" : "pencil-outline"}
                        size={20} color="#718096" />
                </TouchableOpacity>

                <TouchableOpacity style={styles.actionBtn} onPress={() => onDelete(item.id)}>
                    <Ionicons name="trash-outline" size={20} color="#E53E3E" />
                </TouchableOpacity>
            </View>
        </Animated.View>
    );
}

const styles = StyleSheet.create({
    container: {
        backgroundColor: '#FFF',
        marginHorizontal: 2,
        marginTop: 2,
        padding: 16,
        borderRadius: 16,
        marginBottom: 12,
        flexDirection: 'row',
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 8,
        elevation: 2,
    },
    checkbox: {
        width: 24,
        height: 24,
        borderRadius: 12,
        borderWidth: 2,
        borderColor: '#CBD5E0',
        marginRight: 12,
        justifyContent: 'center',
        alignItems: 'center',
    },
    checkboxCompleted: {
        backgroundColor: '#4C51BF',
        borderColor: '#4C51BF',
    },
    contentContainer: {
        flex: 1,
        justifyContent: 'center',
    },
    text: {
        fontSize: 16,
        color: '#2D3748',
        fontWeight: '500',
        marginBottom: 4,
    },
    completedText: {
        textDecorationLine: 'line-through',
        color: '#A0AEC0'
    },
    metaRow: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    dateText: {
        fontSize: 12,
        color: '#A0AEC0',
        fontWeight: '500',
    },
    categoryTag: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    categoryDot: {
        width: 8,
        height: 8,
        borderRadius: 4,
        marginRight: 6,
    },
    categoryText: {
        fontSize: 12,
        color: '#718096',
        fontWeight: '500',
    },
    actions: {
        flexDirection: 'row',
        gap: 8,
        marginLeft: 12,
    },
    actionBtn: {
        padding: 6,
        backgroundColor: '#F7FAFC',
        borderRadius: 8,
    },
    input: {
        fontSize: 16,
        color: '#2D3748',
        borderBottomWidth: 1,
        borderBottomColor: '#4C51BF',
        paddingVertical: 4,
    }
});