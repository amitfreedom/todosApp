import { FlatList, SafeAreaView, StatusBar, StyleSheet, Text, View } from 'react-native'
import React from 'react'

import useTodos from '../hooks/useTodos';
import TodoInput from '../components/TodoInput';
import CategoryDropdown from '../components/CategoryDropdown';
import FilterTabs from '../components/FilterTabs';
import TodoItem from '../components/TodoItem';

const STATUS_TABS = ['ALL', 'ACTIVE', 'COMPLETED'];
const CATEGORY_TABS = ['ALL', 'Work', 'Personal', 'Shopping', 'Other'];

export default function HomeScreen() {
    const {
        todos,
        addTodo,
        deleteTodo,
        toggleTodo,
        editTodo,
        setFilter,
        filter,
        categoryFilter,
        setCategoryFilter
    } = useTodos();
    return (
        <SafeAreaView style={styles.safeArea}>
            <StatusBar barStyle="dark-content" backgroundColor="#fff" />
            <View style={styles.container}>
                <View style={styles.header}>
                    <Text style={styles.headerTitle}>My Tasks</Text>
                    <Text style={styles.headerSubtitle}>
                        {todos?.length} {todos?.length === 1 ? 'task' : 'tasks'} for today
                    </Text>
                </View>
                <TodoInput onAdd={addTodo} />

                <View style={styles.filterRow}>
                    <View style={styles.statusSection}>
                        <Text style={styles.sectionTitle}>Status</Text>
                        <FilterTabs current={filter} onChange={setFilter} tabs={STATUS_TABS} />
                    </View>
                    <View style={styles.categorySection}>
                        <Text style={styles.sectionTitleRight}>Filter task</Text>
                        <CategoryDropdown
                            selected={categoryFilter}
                            onSelect={setCategoryFilter}
                            options={CATEGORY_TABS}
                            title="Filter task"
                        />
                    </View>
                </View>

                <FlatList
                    data={todos}
                    keyExtractor={item => item.id}
                    showsVerticalScrollIndicator={false}
                    contentContainerStyle={styles.listContainer}
                    renderItem={({ item }) => (
                        <TodoItem
                            item={item}
                            onDelete={deleteTodo}
                            onToggle={toggleTodo}
                            onEdit={editTodo}
                        />
                    )}
                    ListEmptyComponent={() => (
                        <View style={styles.emptyContainer}>
                            <Text style={styles.emptyText}>No tasks found in this category.</Text>
                            <Text style={styles.emptySubtext}>Add a new task to get started!</Text>
                        </View>
                    )}
                />


            </View>

        </SafeAreaView>
    )
}

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: '#fff',
    },
    container: {
        flex: 1,
        paddingHorizontal: 20,
        paddingTop: 20,
    },
    header: {
        marginBottom: 24,
    },
    headerTitle: {
        fontSize: 32,
        fontWeight: 'bold',
        color: '#2D3748',
        marginBottom: 4,
    },
    headerSubtitle: {
        fontSize: 16,
        color: '#718096',
        fontWeight: '500',
    },
    filterRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        marginBottom: 10,
    },
    statusSection: {
        flex: 1,
        marginRight: 12,
    },
    categorySection: {
        width: 140,
        alignItems: 'flex-end',
    },
    listContainer: {
        paddingBottom: 40,
    },
    emptyContainer: {
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 60,
    },
    emptyText: {
        fontSize: 18,
        color: '#4A5568',
        fontWeight: 'bold',
        marginBottom: 8,
    },
    emptySubtext: {
        fontSize: 14,
        color: '#A0AEC0',
    }
})