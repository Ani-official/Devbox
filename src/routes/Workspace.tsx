import { Outlet } from "react-router-dom";
import WorkspaceNav from "../components/WorkspaceNav";

export default function Workspace() {
  return (
    <div className="lg:grid lg:grid-cols-[12.5rem_minmax(0,1fr)] lg:gap-10">
      <WorkspaceNav />
      <div className="min-w-0">
        <Outlet />
      </div>
    </div>
  );
}
