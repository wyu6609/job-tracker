package com.jobtracker.service;

import com.jobtracker.model.Todo;
import org.springframework.stereotype.Service;
import java.time.LocalDate;
import java.util.*;
import java.util.stream.Collectors;

@Service
public class TodoService {
    private final Map<String, Todo> todos = new HashMap<>();

    public Todo createTodo(Todo todo) {
        String id = UUID.randomUUID().toString();
        todo.setId(id);
        todo.setCreatedAt(LocalDate.now());
        if (todo.getPriority() == null || todo.getPriority().isEmpty()) {
            todo.setPriority("Medium");
        }
        todos.put(id, todo);
        return todo;
    }

    public List<Todo> getAllTodos() {
        return todos.values().stream()
                .sorted(Comparator.comparing(Todo::getCreatedAt).reversed())
                .collect(Collectors.toList());
    }

    public Todo getTodoById(String id) {
        return todos.get(id);
    }

    public Todo updateTodo(String id, Todo updatedTodo) {
        if (!todos.containsKey(id)) {
            return null;
        }
        updatedTodo.setId(id);
        updatedTodo.setCreatedAt(todos.get(id).getCreatedAt());
        todos.put(id, updatedTodo);
        return updatedTodo;
    }

    public Todo toggleTodo(String id) {
        Todo todo = todos.get(id);
        if (todo != null) {
            todo.setCompleted(!todo.isCompleted());
            todos.put(id, todo);
        }
        return todo;
    }

    public boolean deleteTodo(String id) {
        return todos.remove(id) != null;
    }

    public void clearAll() {
        todos.clear();
    }
}

