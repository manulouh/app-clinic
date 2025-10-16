import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Plus, Pill, AlertTriangle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { insertMedicationSchema, type Medication, type InsertMedication } from "@shared/schema";
import { useToast } from "@/hooks/use-toast";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { Progress } from "@/components/ui/progress";

export default function Medications() {
  const [dialogOpen, setDialogOpen] = useState(false);
  const { toast } = useToast();

  const { data: medications = [], isLoading } = useQuery<Medication[]>({
    queryKey: ["/api/medications"],
  });

  const form = useForm<InsertMedication>({
    resolver: zodResolver(insertMedicationSchema),
    defaultValues: {
      nom: "",
      description: "",
      stock: 0,
      seuilAlerte: 10,
      prix: "",
    },
  });

  const createMutation = useMutation({
    mutationFn: async (data: InsertMedication) => {
      return await apiRequest("POST", "/api/medications", data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/medications"] });
      toast({ title: "Médicament ajouté avec succès" });
      setDialogOpen(false);
      form.reset();
    },
    onError: () => {
      toast({
        title: "Erreur",
        description: "Impossible d'ajouter le médicament",
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: InsertMedication) => {
    createMutation.mutate(data);
  };

  const getStockStatus = (med: Medication) => {
    if (med.stock <= med.seuilAlerte) {
      return { status: "Critique", color: "text-destructive", bgColor: "bg-destructive/10" };
    } else if (med.stock <= med.seuilAlerte * 2) {
      return { status: "Faible", color: "text-chart-3", bgColor: "bg-chart-3/10" };
    }
    return { status: "Normal", color: "text-chart-2", bgColor: "bg-chart-2/10" };
  };

  const getStockPercentage = (med: Medication) => {
    const max = med.seuilAlerte * 3;
    return Math.min((med.stock / max) * 100, 100);
  };

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-semibold">Médicaments</h1>
          <p className="text-muted-foreground mt-1">Gérer l'inventaire des médicaments</p>
        </div>
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger asChild>
            <Button data-testid="button-add-medication">
              <Plus className="h-4 w-4 mr-2" />
              Nouveau médicament
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Nouveau médicament</DialogTitle>
              <DialogDescription>
                Ajouter un nouveau médicament à l'inventaire
              </DialogDescription>
            </DialogHeader>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                <FormField
                  control={form.control}
                  name="nom"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Nom du médicament *</FormLabel>
                      <FormControl>
                        <Input placeholder="Ex: Paracétamol 500mg" data-testid="input-nom-medication" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="description"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Description</FormLabel>
                      <FormControl>
                        <Textarea
                          placeholder="Description et indications"
                          data-testid="textarea-description"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <FormField
                    control={form.control}
                    name="stock"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Stock initial *</FormLabel>
                        <FormControl>
                          <Input
                            type="number"
                            placeholder="0"
                            data-testid="input-stock"
                            {...field}
                            onChange={(e) => field.onChange(parseInt(e.target.value) || 0)}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="seuilAlerte"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Seuil d'alerte *</FormLabel>
                        <FormControl>
                          <Input
                            type="number"
                            placeholder="10"
                            data-testid="input-seuil-alerte"
                            {...field}
                            onChange={(e) => field.onChange(parseInt(e.target.value) || 10)}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="prix"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Prix unitaire</FormLabel>
                        <FormControl>
                          <Input placeholder="0.00 €" data-testid="input-prix" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
                <div className="flex gap-2 pt-4">
                  <Button
                    type="submit"
                    disabled={createMutation.isPending}
                    data-testid="button-submit-medication"
                  >
                    Ajouter
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setDialogOpen(false)}
                    data-testid="button-cancel-medication"
                  >
                    Annuler
                  </Button>
                </div>
              </form>
            </Form>
          </DialogContent>
        </Dialog>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Inventaire des médicaments</CardTitle>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <div className="text-center py-8 text-muted-foreground">Chargement...</div>
          ) : medications.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">
              Aucun médicament dans l'inventaire
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Médicament</TableHead>
                  <TableHead>Stock</TableHead>
                  <TableHead>Seuil d'alerte</TableHead>
                  <TableHead>Prix</TableHead>
                  <TableHead>Statut</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {medications.map((med) => {
                  const status = getStockStatus(med);
                  return (
                    <TableRow key={med.id} className="hover-elevate" data-testid={`row-medication-${med.id}`}>
                      <TableCell>
                        <div className="flex items-center gap-3">
                          <div className="p-2 bg-primary/10 rounded-lg">
                            <Pill className="h-4 w-4 text-primary" />
                          </div>
                          <div>
                            <p className="font-medium">{med.nom}</p>
                            {med.description && (
                              <p className="text-sm text-muted-foreground line-clamp-1">
                                {med.description}
                              </p>
                            )}
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="space-y-1">
                          <p className="font-mono font-semibold">{med.stock} unités</p>
                          <Progress value={getStockPercentage(med)} className="h-1.5" />
                        </div>
                      </TableCell>
                      <TableCell className="font-mono">{med.seuilAlerte}</TableCell>
                      <TableCell className="font-mono">{med.prix || "-"}</TableCell>
                      <TableCell>
                        <div className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full ${status.bgColor}`}>
                          {med.stock <= med.seuilAlerte && (
                            <AlertTriangle className="h-3.5 w-3.5" />
                          )}
                          <span className={`text-xs font-medium ${status.color}`}>
                            {status.status}
                          </span>
                        </div>
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
