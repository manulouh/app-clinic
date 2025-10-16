import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Users, Calendar, FileText, AlertTriangle } from "lucide-react";
import type { Patient, Appointment, Consultation, Medication } from "@shared/schema";

export default function Dashboard() {
  const { data: patients = [] } = useQuery<Patient[]>({
    queryKey: ["/api/patients"],
  });

  const { data: appointments = [] } = useQuery<Appointment[]>({
    queryKey: ["/api/appointments"],
  });

  const { data: consultations = [] } = useQuery<Consultation[]>({
    queryKey: ["/api/consultations"],
  });

  const { data: medications = [] } = useQuery<Medication[]>({
    queryKey: ["/api/medications"],
  });

  const lowStockMeds = medications.filter((m) => m.stock <= m.seuilAlerte);

  const stats = [
    {
      title: "Patients",
      value: patients.length,
      icon: Users,
      color: "text-chart-2",
      bgColor: "bg-chart-2/10",
      testId: "stat-patients",
    },
    {
      title: "Consultations",
      value: consultations.length,
      icon: FileText,
      color: "text-chart-1",
      bgColor: "bg-chart-1/10",
      testId: "stat-consultations",
    },
    {
      title: "Rendez-vous",
      value: appointments.length,
      icon: Calendar,
      color: "text-chart-4",
      bgColor: "bg-chart-4/10",
      testId: "stat-appointments",
    },
    {
      title: "Médicaments en rupture",
      value: lowStockMeds.length,
      icon: AlertTriangle,
      color: "text-destructive",
      bgColor: "bg-destructive/10",
      testId: "stat-low-stock",
    },
  ];

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6">
      <div>
        <h1 className="text-3xl font-semibold text-foreground">Tableau de bord</h1>
        <p className="text-muted-foreground mt-1">
          Aperçu de l'activité de la clinique
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat) => (
          <Card key={stat.title} className="hover-elevate" data-testid={stat.testId}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                {stat.title}
              </CardTitle>
              <div className={`p-2 rounded-lg ${stat.bgColor}`}>
                <stat.icon className={`h-5 w-5 ${stat.color}`} />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-semibold">{stat.value}</div>
            </CardContent>
          </Card>
        ))}
      </div>

      {lowStockMeds.length > 0 && (
        <Card className="border-destructive/50 bg-destructive/5">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-destructive">
              <AlertTriangle className="h-5 w-5" />
              Alertes de stock
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {lowStockMeds.slice(0, 5).map((med) => (
                <div
                  key={med.id}
                  className="flex items-center justify-between p-3 bg-background rounded-md"
                >
                  <div>
                    <p className="font-medium">{med.nom}</p>
                    <p className="text-sm text-muted-foreground">
                      Stock actuel: {med.stock} unités
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-muted-foreground">Seuil d'alerte</p>
                    <p className="font-medium text-destructive">{med.seuilAlerte}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
