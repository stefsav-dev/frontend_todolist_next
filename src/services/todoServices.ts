import { api } from '@/lib/api';
import { Todo, TodoFormData } from "@/types/todo";

export const todoService = {
    getAll: async (): Promise<Todo[]> => {
        const response = await api.get("/todos");
        return response.data;
    },

    getById: async(id: number): Promise<Todo> => {
        const response = await api.get(`/todos/${id}`);
        return response.data;
    },

    create: async (data: TodoFormData): Promise<Todo> => {
    const response = await api.post('/todos', data);
    return response.data;
    },

    udpate: async(id: number, data: Partial<TodoFormData>): Promise<Todo> => {
        const response = await api.put(`/todos/${id}`, data);
        return response.data;
    },

    delete: async (id: number): Promise<void> => {
        await api.delete(`/todos/${id}`);
    },

    toggleComplete: async(id: number): Promise<Todo> => {
        const response = await api.patch(`/todos/${id}/toggle`);
        return response.data;
    },

    getCompleted: async(): Promise<Todo[]> => {
        const response = await api.get("/todos/complete");
        return response.data;
    },

    getPending: async(): Promise<Todo[]> => {
        const response = await api.get("/todos/pending");
        return response.data;
    },

    search: async (keyword: string): Promise<Todo[]> => {
        const response = await api.get("/todos/search", {
            params: {keyword},
        });
        return response.data;
    }

}