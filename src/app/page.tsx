import DashboardHero from "@/components/dashboard/DashboardHero";
import DashboardAbout from "@/components/dashboard/DashboardAbout";
import DashboardProjects from "@/components/dashboard/DashboardProjects";
import DashboardSkills from "@/components/dashboard/DashboardSkills";
import DashboardTimeline from "@/components/dashboard/DashboardTimeline";
import DashboardCertifications from "@/components/dashboard/DashboardCertifications";
import DashboardEducation from "@/components/dashboard/DashboardEducation";
import DashboardContact from "@/components/dashboard/DashboardContact";

export default function Home() {
  return (
    <div className="flex flex-col w-full animate-fade-in pb-20">
      <DashboardHero />
      <DashboardAbout />
      <DashboardEducation />
      <DashboardSkills />
      <DashboardTimeline />
      <DashboardProjects />
      <DashboardCertifications />
      <DashboardContact />
    </div>
  );
}
