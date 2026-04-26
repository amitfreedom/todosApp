import { useEffect, useState } from "react";
import { loadTodos, saveTodos } from "../utils/storage";


export default function useTodos() {
    const [todos, setTodos] = useState([]);
    const [filter, setFilter] = useState('ALL');
    const [categoryFilter, setCategoryFilter] = useState('ALL');

    useEffect(() => {
        (async () => {
            const data = await loadTodos();
            setTodos(data);
        })
    }, []);

    useEffect(() => {
        saveTodos(todos);
    }, [todos]);

    const addTodo = (text, category = 'Other') => {
        if (!text.trim()) return;
        setTodos([{ id: Date.now().toString(), text, category, completed: false }, ...todos]);
    }

    const deleteTodo = (id) => {
        setTodos(todos.filter(todo => todo.id !== id));
    }

    const toggleTodo = (id) => {
        setTodos(todos.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
    };

    const editTodo = (id, newText, newCategory) => {
        setTodos(todos.map(t => t.id === id ? { ...t, text: newText, category: newCategory } : t));
    };

    const filteredTodos = todos.filter(t => {
        let statusMatch = true;
        if (filter === 'COMPLETED') statusMatch = t.completed;
        if (filter === 'ACTIVE') statusMatch = !t.completed;

        let categoryMatch = true;
        if (categoryFilter !== 'ALL') categoryMatch = t.category === categoryFilter;

        return statusMatch && categoryMatch;
    });

    return {
        todos: filteredTodos,
        addTodo,
        deleteTodo,
        toggleTodo,
        editTodo,
        setFilter,
        filter,
        categoryFilter,
        setCategoryFilter
    }
}