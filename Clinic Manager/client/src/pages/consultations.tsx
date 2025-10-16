import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Plus, FileText } from "lucide-react";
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { insertConsultationSchema, type Consultation, type InsertConsultation, type Patient, type User } from "@shared/schema";
import { useToast } from "@/hooks/use-toast";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { format } from "date-fns";
import { fr } from "date-fns/locale";

export default function Consultations() {
  const [dialogOpen, setDialogOpen] = useState(false);
  const { toast } = useToast();
  const currentUser = JSON.parse(localStorage.getItem("currentUser") || "{}");

  const { data: consultations = [], isLoading } = useQuery<Consultation[]>({
    queryKey: ["/api/consultations"],
  });

  const { data: patients = [] } = useQuery<Patient[]>({
    queryKey: ["/api/patients"],
  });

  const { data: medecins = [] } = useQuery<User[]>({
    queryKey: ["/api/users/medecins"],
  });

  const form = useForm<InsertConsultation>({
    resolver: zodResolver(insertConsultationSchema),
    defaultValues: {
      patientId: "",
      medecinId: currentUser.id || "",
      diagnostic: "",
      notes: "",
      prescription: "",
    },
  });

  const createMutation = useMutation({
    mutationFn: async (data: InsertConsultation) => {
      return await apiRequest("POST", "/api/consultations", data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/consultations"] });
      toast({ title: "Consultation enregistrée avec succès" });
      setDialogOpen(false);
      form.reset({ medecinId: currentUser.id || "" });
    },
    onError: () => {
      toast({
        title: "Erreur",
        description: "Impossible d'enregistrer la consultation",
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: InsertConsultation) => {
    createMutation.mutate(data);
  };

  const getPatientName = (patientId: string) => {
    const patient = patients.find((p) => p.id === patientId);
    return patient ? `${patient.prenom} ${patient.nom}` : "Inconnu";
  };

  const getMedecinName = (medecinId: string) => {
    const medecin = medecins.find((m) => m.id === medecinId);
    return medecin ? medecin.nom : "Inconnu";
  };

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-semibold">Consultations</h1>
          <p className="text-muted-foreground mt-1">Historique des consultations médicales</p>
        </div>
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger asChild>
            <Button data-testid="button-add-consultation">
              <Plus className="h-4 w-4 mr-2" />
              Nouvelle consultation
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Nouvelle consultation</DialogTitle>
              <DialogDescription>
                Enregistrer une nouvelle consultation médicale
              </DialogDescription>
            </DialogHeader>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <FormField
                    control={form.control}
                    name="patientId"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Patient *</FormLabel>
                        <Select onValueChange={field.onChange} value={field.value}>
                          <FormControl>
                            <SelectTrigger data-testid="select-patient-consultation">
                              <SelectValue placeholder="Sélectionner un patient" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            {patients.map((patient) => (
                              <SelectItem key={patient.id} value={patient.id}>
                                {patient.prenom} {patient.nom}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="medecinId"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Médecin *</FormLabel>
                        <Select onValueChange={field.onChange} value={field.value}>
                          <FormControl>
                            <SelectTrigger data-testid="select-medecin-consultation">
                              <SelectValue placeholder="Sélectionner un médecin" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            {medecins.map((medecin) => (
                              <SelectItem key={medecin.id} value={medecin.id}>
                                Dr. {medecin.nom}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
                <FormField
                  control={form.control}
                  name="diagnostic"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Diagnostic</FormLabel>
                      <FormControl>
                        <Textarea
                          placeholder="Diagnostic médical"
                          className="min-h-[80px]"
                          data-testid="textarea-diagnostic"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="notes"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Notes de consultation</FormLabel>
                      <FormControl>
                        <Textarea
                          placeholder="Notes et observations"
                          className="min-h-[100px]"
                          data-testid="textarea-notes-consultation"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="prescription"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Prescription</FormLabel>
                      <FormControl>
                        <Textarea
                          placeholder="Ordonnance et traitements prescrits"
                          className="min-h-[100px]"
                          data-testid="textarea-prescription"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <div className="flex gap-2 pt-4">
                  <Button
                    type="submit"
                    disabled={createMutation.isPending}
                    data-testid="button-submit-consultation"
                  >
                    Enregistrer
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setDialogOpen(false)}
                    data-testid="button-cancel-consultation"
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
          <CardTitle>Historique des consultations</CardTitle>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <div className="text-center py-8 text-muted-foreground">Chargement...</div>
          ) : consultations.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">
              Aucune consultation enregistrée
            </div>
          ) : (
            <div className="space-y-4">
              {consultations.map((consultation) => (
                <Card key={consultation.id} className="hover-elevate" data-testid={`card-consultation-${consultation.id}`}>
                  <CardContent className="p-4">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex items-start gap-3">
                        <div className="p-2 bg-primary/10 rounded-lg">
                          <FileText className="h-5 w-5 text-primary" />
                        </div>
                        <div>
                          <p className="font-semibold text-lg">
                            {getPatientName(consultation.patientId)}
                          </p>
                          <p className="text-sm text-muted-foreground">
                            Dr. {getMedecinName(consultation.medecinId)}
                          </p>
                        </div>
                      </div>
                      <p className="text-sm text-muted-foreground">
                        {format(new Date(consultation.dateConsultation), "dd MMMM yyyy", { locale: fr })}
                      </p>
                    </div>
                    {consultation.diagnostic && (
                      <div className="mb-2">
                        <p className="text-sm font-medium text-muted-foreground">Diagnostic</p>
                        <p className="text-sm mt-1">{consultation.diagnostic}</p>
                      </div>
                    )}
                    {consultation.notes && (
                      <div className="mb-2">
                        <p className="text-sm font-medium text-muted-foreground">Notes</p>
                        <p className="text-sm mt-1">{consultation.notes}</p>
                      </div>
                    )}
                    {consultation.prescription && (
                      <div>
                        <p className="text-sm font-medium text-muted-foreground">Prescription</p>
                        <p className="text-sm mt-1 font-mono">{consultation.prescription}</p>
                      </div>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
