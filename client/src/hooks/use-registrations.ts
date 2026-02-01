import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api, type InsertBusRegistration, type InsertContactMessage } from "@shared/routes";
import { useToast } from "@/hooks/use-toast";

export function useBusRegistrations() {
  return useQuery({
    queryKey: [api.busRegistrations.list.path],
    queryFn: async () => {
      const res = await fetch(api.busRegistrations.list.path);
      if (!res.ok) throw new Error("Failed to fetch registrations");
      return api.busRegistrations.list.responses[200].parse(await res.json());
    },
  });
}

export function useCreateBusRegistration() {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  return useMutation({
    mutationFn: async (data: InsertBusRegistration) => {
      const res = await fetch(api.busRegistrations.create.path, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!res.ok) {
        const error = await res.json();
        throw new Error(error.message || "Failed to register bus");
      }
      return api.busRegistrations.create.responses[201].parse(await res.json());
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [api.busRegistrations.list.path] });
      toast({
        title: "Registration Submitted",
        description: "Your application has been received. We will contact you shortly.",
      });
    },
    onError: (error: Error) => {
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive",
      });
    },
  });
}

export function useContact() {
  const { toast } = useToast();

  return useMutation({
    mutationFn: async (data: InsertContactMessage) => {
      const res = await fetch(api.contact.create.path, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!res.ok) {
        const error = await res.json();
        throw new Error(error.message || "Failed to send message");
      }
      return api.contact.create.responses[201].parse(await res.json());
    },
    onSuccess: () => {
      toast({
        title: "Message Sent",
        description: "Thank you for contacting us. Our team will respond soon.",
      });
    },
    onError: (error: Error) => {
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive",
      });
    },
  });
}
