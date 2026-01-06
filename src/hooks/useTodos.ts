import { todoService } from "@/services/todoServices";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import { useToast } from '@/hooks/use-toast';
import { title } from "process";
import { TodoFormData } from "@/types/todo";

export const useTodos = () => {
    const queryClient = useQueryClient();
    const {toast} = useToast();

    const useGetTodos = () => {
        return useQuery({
            queryKey: ['todos'],
            queryFn: todoService.getAll
        });
    };

    const useGetTodo = (id: number) => {
        return useQuery({
            queryKey: ['todo',id],
            queryFn: () => todoService.getById(id),
            enabled: !!id,
        });
    };

    const useCreateTodo = () => {
        return useMutation({
            mutationFn: todoService.create,
            onSuccess: () => {
                queryClient.invalidateQueries({ queryKey: ['todos'] });
                toast({
                    title: 'Success',
                    desciption: 'Todo created successfully'
                });
            },
            onError: (error: any) => {
                toast({
                    title: 'Error',
                    description: error.response?.data?.message || 'Failed to create todo',
                    variant: 'destructive',
                });
            },
        });
    };

    const useUpdateTodo = () => {
        return useMutation({
                mutationFn: ({ id, data }: { id: number; data: Partial<TodoFormData> }) =>
                    todoService.udpate(id, data),
                onSuccess: (_, Variables) => {
                    queryClient.invalidateQueries({ queryKey: ['todos']});
                    queryClient.invalidateQueries({ queryKey: ['todo', Variables.id]});
                    toast({
                        title: 'Success',
                        description: 'Todo updated successfully',
                    });
                },
                onError: (error: any) => {
                    toast({
                        title: 'Error',
                        description: error.response?.data?.message || 'Failed to update todo',
                        variant: 'desctructive'
                    });
                },
        });
    };

    const useDeleteTodo = () => {
        return useMutation({
            mutationFn: todoService.delete,
            onSuccess: () => {
                queryClient.invalidateQueries({ queryKey: ['todos']});
                toast({
                    title: 'Success',
                    description: 'Todo deleted successfully',
                });
            },
            onError: (error: any) => {
                toast({
                    title: 'Error',
                    description: error.response?.data?.message || 'Failed to delete todo',
                    variant: 'destructive',
                });
            },
        });
    };


    const useToggleComplete = () => {
        return useMutation({
            mutationFn: todoService.toggleComplete,
            onSuccess: () => {
                queryClient.invalidateQueries({ queryKey: ['todos']});
                toast({
                    title: 'Success',
                    description: 'Todo status updated',
                });
            },
            onError: (error: any) => {
                toast({
                    title: 'Error',
                    description: error.response?.data?.message || 'Failed to update status',
                    variant: 'destructive',
                });
            },
        });
    };


    const useSearchTodos = (keyword: string) => {
        return useQuery({
            queryKey: ['todos', 'search', keyword],
            queryFn: () => todoService.search(keyword),
            enabled: !!keyword && keyword.length > 0,
        });
    };


    const useCompletedTodos = () => {
        return useQuery({
            queryKey: ['todos', 'completed'],
            queryFn: todoService.getCompleted
        });
    };


    const usePendingTodos = () => {
        return useQuery({
            queryKey: ['todos', 'pending'],
            queryFn: todoService.getPending,
        });
    };


    return {
        useGetTodos,
        useGetTodo,
        useCreateTodo,
        useUpdateTodo,
        useDeleteTodo,
        useToggleComplete,
        useSearchTodos,
        useCompletedTodos,
        usePendingTodos
    }
}