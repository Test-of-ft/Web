import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api, buildUrl } from "@shared/routes";
import { type InsertRank } from "@shared/schema";
import { useToast } from "@/hooks/use-toast";

export function useRanks() {
  return useQuery({
    queryKey: [api.ranks.list.path],
    queryFn: async () => {
      const res = await fetch(api.ranks.list.path);
      if (!res.ok) throw new Error("Failed to fetch ranks");
      return api.ranks.list.responses[200].parse(await res.json());
    },
  });
}

export function useRank(id: number) {
  return useQuery({
    queryKey: [api.ranks.get.path, id],
    queryFn: async () => {
      const url = buildUrl(api.ranks.get.path, { id });
      const res = await fetch(url);
      if (res.status === 404) return null;
      if (!res.ok) throw new Error("Failed to fetch rank");
      return api.ranks.get.responses[200].parse(await res.json());
    },
    enabled: !!id && !isNaN(id),
  });
}

export function useCreateRank() {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  return useMutation({
    mutationFn: async (data: InsertRank) => {
      const res = await fetch(api.ranks.create.path, {
        method: api.ranks.create.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
        credentials: "include",
      });
      
      if (!res.ok) {
        if (res.status === 401) throw new Error("Unauthorized");
        const error = await res.json();
        throw new Error(error.message || "Failed to create rank");
      }
      return api.ranks.create.responses[201].parse(await res.json());
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [api.ranks.list.path] });
      toast({
        title: "Rank Created",
        description: "The new rank has been added successfully.",
      });
    },
    onError: (error) => {
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive",
      });
    },
  });
}

export function useDeleteRank() {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  return useMutation({
    mutationFn: async (id: number) => {
      const url = buildUrl(api.ranks.delete.path, { id });
      const res = await fetch(url, { 
        method: api.ranks.delete.method,
        credentials: "include" 
      });

      if (!res.ok) {
        if (res.status === 401) throw new Error("Unauthorized");
        throw new Error("Failed to delete rank");
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [api.ranks.list.path] });
      toast({
        title: "Rank Deleted",
        description: "The rank has been removed.",
      });
    },
    onError: (error) => {
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive",
      });
    },
  });
}
