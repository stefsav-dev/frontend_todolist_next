export type Priority = 'LOW' | 'MEDIUM' | 'HIGH';

export interface Todo {
    id: number;
    title: String;
    description?: string;
    completed: boolean;
    dueDate?: string;
    priority: Priority;
    createdAt: string;
    updatedAt: string;
}

export interface TodoFormData{
    title: string;
    description?: string;
    completed: boolean;
    dueDate?: string;
    priority: Priority;
}

export interface TodoResponse{
    id: number;
    title: string;
    description?: string;
    completed: boolean;
    dueDate?: string;
    priority: Priority;
    createAt: string;
    updateAt: string;
}