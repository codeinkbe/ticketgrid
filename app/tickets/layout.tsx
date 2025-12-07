import { ProjectsTopNavBar } from "@/components/ProjectsTopNavBar";
import { ProjectsSideBar } from "@/components/ProjectsSideBar";

export default function ProjectsLayout({ children }: { children: React.ReactNode }) {
    return (
        <div className="h-screen">
            {/* <ProjectsTopNavBar /> */}
            <div className="flex h-full">
                <ProjectsSideBar />
                <main className="flex-1 p-6">{children}</main>
            </div>
        </div>
    );
}