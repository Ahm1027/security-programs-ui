import { useState } from "react";
import { ProgramsHeader } from "./components/ProgramsHeader";
import { SubscriptionDetails } from "./components/SubscriptionDetails";
import { ProgramsTable } from "./components/ProgramsTable";
import { CreateProgramDialog } from "./components/CreateProgramDialog";
import { Program } from "./lib/types";
import { ToastContainer } from "react-toastify";

export function App() {
  const [programs, setPrograms] = useState<Program[]>([
    {
      program_name: "Web AI Pentest - B2 team",
      start_date: new Date("2023-11-02"),
      website: "trustline.sa",
      twitter_handle: "",
      asset_to_test: "Web",
      asset_id: "trustline.sa",
      asset_desc: "Complete Form",
      bounty_elibible: "Eligible",
    },
    {
      program_name: "Web AI Pentest - B2 team",
      start_date: new Date("2023-11-02"),
      website: "trustline.sa",
      twitter_handle: "",
      asset_to_test: "Web",
      asset_id: "trustline.sa",
      asset_desc: "Under Review",
      bounty_elibible: "Ineligible",
    },
    {
      program_name: "Web AI Pentest - B2 team",
      start_date: new Date("2023-11-02"),
      website: "trustline.sa",
      twitter_handle: "",
      asset_to_test: "Web",
      asset_id: "trustline.sa",
      asset_desc: "5 open Findings",
      bounty_elibible: "Eligible",
    },
    {
      program_name: "Web AI Pentest - B2 team",
      start_date: new Date("2023-11-02"),
      website: "trustline.sa",
      twitter_handle: "",
      asset_to_test: "Web",
      asset_id: "trustline.sa",
      asset_desc: "74 Resolved Reports",
      bounty_elibible: "Ineligible",
    },
    {
      program_name: "Web AI Pentest - B2 team",
      start_date: new Date("2023-11-02"),
      website: "trustline.sa",
      twitter_handle: "",
      asset_to_test: "Web",
      asset_id: "trustline.sa",
      asset_desc: "71 Resolved Reports",
      bounty_elibible: "Eligible",
    },
  ]);
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);
  const handleCreateProgram = (program: Program) => {
    setPrograms([...programs, program]);
    setIsCreateDialogOpen(false);
  };
  return (
    <div className="min-h-screen w-full bg-gray-100 p-6">
      <ToastContainer />
      <div className="mx-auto max-w-7xl space-y-6">
        <ProgramsHeader />
        <SubscriptionDetails
          onCreateProgram={() => setIsCreateDialogOpen(true)}
        />
        <ProgramsTable programs={programs} />
        <CreateProgramDialog
          open={isCreateDialogOpen}
          onOpenChange={setIsCreateDialogOpen}
          onSubmit={handleCreateProgram}
        />
      </div>
    </div>
  );
}
