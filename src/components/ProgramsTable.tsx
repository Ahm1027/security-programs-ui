import { Program } from "../lib/types";
import { formatDate } from "../lib/utils";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "./ui/table";
import { Banknote, MoreVertical } from "lucide-react";
interface ProgramsTableProps {
  programs: Program[];
}
export function ProgramsTable({ programs }: ProgramsTableProps) {
  return (
    <div className="bg-white rounded-lg shadow-sm p-6">
      <h2 className="text-base font-medium mb-6">All programs</h2>
      <div className="overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-[250px]">Program</TableHead>
              <TableHead>Start Date</TableHead>
              <TableHead>Asset Identifier</TableHead>
              <TableHead>Description</TableHead>
              <TableHead>Bounty Eligibility</TableHead>
              <TableHead className="w-[50px]"></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {programs.map((program, index) => (
              <TableRow key={index}>
                <TableCell className="font-medium text-purple-600">
                  {program.program_name}
                </TableCell>
                <TableCell>{formatDate(program.start_date)}</TableCell>
                <TableCell className="font-medium text-purple-600">
                  {program.asset_id}
                </TableCell>
                <TableCell>{program.asset_desc}</TableCell>
                <TableCell>
                  <div className="flex items-center">
                    <Banknote
                      className="inline-block"
                      size={18}
                      color={
                        program.bounty_elibible === "Eligible"
                          ? "#1CC190"
                          : "#E81A1A"
                      }
                    />&nbsp;
                    {program.bounty_elibible}
                  </div>
                </TableCell>
                <TableCell>
                  <button className="p-1 rounded-full hover:bg-gray-100">
                    <MoreVertical className="h-4 w-4" />
                  </button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
