import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Plus, FlaskConical } from "lucide-react";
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
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { insertExamSchema, type Exam, type InsertExam, type Patient, type User } from "@shared/schema";
import { useToast } from "@/hooks/use-toast";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { Badge } from "@/components/ui/badge";
import { format } from "date-fns";
import { fr } from "date-fns/locale";

export default function Exams() {
  const [dialogOpen, setDialogOpen] = useState(false);
  const { toast } = useToast();
  const currentUser = JSON.parse(localStorage.getItem("currentUser") || "{}");

  const { data: exams = [], isLoading } = useQuery<Exam[]>({
    queryKey: ["/api/exams"],
  });

  const { data: patients = [] } = useQuery<Patient[]>({
    queryKey: ["/api/patients"],
  });

  const { data: medecins = [] } = useQuery<User[]>({
    queryKey: ["/api/users/medecins"],
  });

  const form = useForm<InsertExam>({
    resolver: zodResolver(insertExamSchema),
    defaultValues: {
      patientId: "",
      medecinId: currentUser.id || "",
      typeExamen: "",
      resultats: "",
      statut: "En attente",
    },
  });

  const createMutation = useMutation({
    mutationFn: async (data: InsertExam) => {
      return await apiRequest("POST", "/api/exams", data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/exams"] });
      toast({ title: "Examen créé avec succès" });
      setDialogOpen(false);
      form.reset({ medecinId: currentUser.id || "", statut: "En attente" });
    },
    onError: () => {
      toast({
        title: "Erreur",
        description: "Impossible de créer l'examen",
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: InsertExam) => {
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
          <h1 className="text-3xl font-semibold">Examens</h1>
          <p className="text-muted-foreground mt-1">Gérer les examens médicaux et résultats</p>
        </div>
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger asChild>
            <Button data-testid="button-add-exam">
              <Plus className="h-4 w-4 mr-2" />
              Nouvel examen
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Nouvel examen</DialogTitle>
              <DialogDescription>
                Enregistrer un nouvel examen médical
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
                            <SelectTrigger data-testid="select-patient-exam">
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
                            <SelectTrigger data-testid="select-medecin-exam">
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
                  <FormField
                    control={form.control}
                    name="typeExamen"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Type d'examen *</FormLabel>
                        <FormControl>
                          <Input
                            placeholder="Ex: Prise de sang, IRM, Scanner..."
                            data-testid="input-type-examen"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="statut"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Statut</FormLabel>
                        <Select onValueChange={field.onChange} value={field.value}>
                          <FormControl>
                            <SelectTrigger data-testid="select-statut-exam">
                              <SelectValue />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="En attente">En attente</SelectItem>
                            <SelectItem value="Terminé">Terminé</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
                <FormField
                  control={form.control}
                  name="resultats"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Résultats</FormLabel>
                      <FormControl>
                        <Textarea
                          placeholder="Résultats de l'examen"
                          className="min-h-[120px]"
                          data-testid="textarea-resultats"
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
                    data-testid="button-submit-exam"
                  >
                    Enregistrer
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setDialogOpen(false)}
                    data-testid="button-cancel-exam"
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
          <CardTitle>Liste des examens</CardTitle>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <div className="text-center py-8 text-muted-foreground">Chargement...</div>
          ) : exams.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">
              Aucun examen enregistré
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Patient</TableHead>
                  <TableHead>Type d'examen</TableHead>
                  <TableHead>Médecin</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead>Statut</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {exams.map((exam) => (
                  <TableRow key={exam.id} className="hover-elevate" data-testid={`row-exam-${exam.id}`}>
                    <TableCell className="font-medium">
                      {getPatientName(exam.patientId)}
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <FlaskConical className="h-4 w-4 text-chart-4" />
                        {exam.typeExamen}
                      </div>
                    </TableCell>
                    <TableCell>Dr. {getMedecinName(exam.medecinId)}</TableCell>
                    <TableCell>
                      {format(new Date(exam.dateExamen), "dd MMM yyyy", { locale: fr })}
                    </TableCell>
                    <TableCell>
                      <Badge variant={exam.statut === "Terminé" ? "secondary" : "default"}>
                        {exam.statut}
                      </Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
