import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { insertRankSchema, type InsertRank } from "@shared/schema";
import { useCreateRank } from "@/hooks/use-ranks";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Loader2, Plus } from "lucide-react";
import { z } from "zod";

// Helper schema to handle the string[] perks as a comma-separated string in the form
const formSchema = insertRankSchema.extend({
  perks: z.string(), // Input as string, transform to array before submit
});

type FormValues = z.infer<typeof formSchema>;

export function CreateRankForm() {
  const createRank = useCreateRank();
  
  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      price: 0,
      perks: "",
      kitName: "",
      vaults: 0,
      description: "",
    },
  });

  function onSubmit(values: FormValues) {
    const perksArray = values.perks.split(',').map(p => p.trim()).filter(p => p.length > 0);
    
    createRank.mutate({
      ...values,
      perks: perksArray,
    }, {
      onSuccess: () => {
        form.reset();
      }
    });
  }

  return (
    <div className="p-6 bg-card/50 rounded-xl border border-border">
      <h3 className="text-xl font-bold font-display mb-6">Create New Rank</h3>
      
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Rank Name</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g. Legend" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            
            <FormField
              control={form.control}
              name="price"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Price (INR)</FormLabel>
                  <FormControl>
                    <Input 
                      type="number" 
                      {...field} 
                      onChange={e => field.onChange(Number(e.target.value))}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <FormField
              control={form.control}
              name="vaults"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Vaults Count</FormLabel>
                  <FormControl>
                    <Input 
                      type="number" 
                      {...field} 
                      onChange={e => field.onChange(Number(e.target.value))}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="kitName"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Kit Name</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g. legend_kit" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>

          <FormField
            control={form.control}
            name="perks"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Perks (comma separated)</FormLabel>
                <FormControl>
                  <Textarea 
                    placeholder="/fly, /feed, No fall damage..." 
                    className="min-h-[100px]"
                    {...field} 
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <Button 
            type="submit" 
            className="w-full bg-emerald-600 hover:bg-emerald-700 text-white"
            disabled={createRank.isPending}
          >
            {createRank.isPending ? (
              <><Loader2 className="w-4 h-4 mr-2 animate-spin" /> Creating...</>
            ) : (
              <><Plus className="w-4 h-4 mr-2" /> Create Rank</>
            )}
          </Button>
        </form>
      </Form>
    </div>
  );
}
