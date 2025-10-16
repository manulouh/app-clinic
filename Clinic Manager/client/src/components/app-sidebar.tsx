import { Home, Users, Calendar, FileText, FlaskConical, Pill, LogOut } from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarHeader,
} from "@/components/ui/sidebar";
import { useLocation } from "wouter";
import { Stethoscope } from "lucide-react";
import { Button } from "@/components/ui/button";

const menuItems = [
  {
    title: "Tableau de bord",
    url: "/",
    icon: Home,
    testId: "link-dashboard",
  },
  {
    title: "Patients",
    url: "/patients",
    icon: Users,
    testId: "link-patients",
  },
  {
    title: "Rendez-vous",
    url: "/appointments",
    icon: Calendar,
    testId: "link-appointments",
  },
  {
    title: "Consultations",
    url: "/consultations",
    icon: FileText,
    testId: "link-consultations",
  },
  {
    title: "Examens",
    url: "/exams",
    icon: FlaskConical,
    testId: "link-exams",
  },
  {
    title: "Médicaments",
    url: "/medications",
    icon: Pill,
    testId: "link-medications",
  },
];

export function AppSidebar() {
  const [location, setLocation] = useLocation();
  const userStr = localStorage.getItem("currentUser");
  const currentUser = userStr && userStr !== "undefined" ? JSON.parse(userStr) : {};

  const handleLogout = () => {
    localStorage.removeItem("currentUser");
    setLocation("/login");
  };

  return (
    <Sidebar>
      <SidebarHeader className="p-4">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-primary rounded-lg">
            <Stethoscope className="h-5 w-5 text-primary-foreground" />
          </div>
          <div>
            <p className="font-semibold text-base">ClinicManager</p>
            <p className="text-xs text-muted-foreground">Gestion médicale</p>
          </div>
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Navigation</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {menuItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton
                    asChild
                    isActive={location === item.url}
                    data-testid={item.testId}
                  >
                    <a href={item.url}>
                      <item.icon className="h-4 w-4" />
                      <span>{item.title}</span>
                    </a>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarGroup className="mt-auto">
          <SidebarGroupContent>
            <div className="p-4 space-y-3">
              <div className="p-3 bg-sidebar-accent rounded-lg">
                <p className="text-sm font-medium">{currentUser.nom}</p>
                <p className="text-xs text-muted-foreground">{currentUser.role}</p>
                <p className="text-xs text-muted-foreground mt-1">{currentUser.email}</p>
              </div>
              <Button
                variant="outline"
                className="w-full"
                onClick={handleLogout}
                data-testid="button-logout"
              >
                <LogOut className="h-4 w-4 mr-2" />
                Déconnexion
              </Button>
            </div>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
}
