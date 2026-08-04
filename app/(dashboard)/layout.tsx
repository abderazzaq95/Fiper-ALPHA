import { DemoBanner } from "@/components/common/demo-banner";
import { AppSidebar } from "@/components/layout/app-sidebar";
import { DashboardHeader } from "@/components/layout/dashboard-header";
import { MobileNavigation } from "@/components/layout/mobile-navigation";
import { SidebarProvider } from "@/hooks/use-sidebar";
import { getDictionary } from "@/lib/i18n/get-dictionary";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { locale, dict } = await getDictionary();

  return (
    <SidebarProvider>
      <DemoBanner dict={dict} />
      <div className="dash-shell">
        <AppSidebar dict={dict} />
        <div className="dash-shell-main">
          <DashboardHeader dict={dict} locale={locale} />
          {children}
        </div>
      </div>
      <MobileNavigation dict={dict} />
    </SidebarProvider>
  );
}
