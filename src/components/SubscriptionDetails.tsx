import { CircleDollarSign } from "lucide-react";
import { Button } from "./ui/button";
interface SubscriptionDetailsProps {
  onCreateProgram: () => void;
}
export function SubscriptionDetails({
  onCreateProgram,
}: SubscriptionDetailsProps) {
  return (
    <div className="bg-white rounded-lg shadow-sm p-6">
      <h2 className="text-base font-medium mb-6">Subscription Details</h2>
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-gray-50 rounded-lg p-4">
        <div className="flex items-center gap-3">
          <CircleDollarSign size={22} color={"#03BA84"} />
          <div>
            <p className="text-sm font-medium">Subscription 01</p>
            <p className="text-xs text-gray-500">Ends Aug 23, 2023</p>
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 w-full sm:w-auto">
          <div className="border-l border-black pl-2">
            <p className="text-xs text-[#03BA84]">Available</p>
            <p className="text-sm font-medium text-[#03BA84]">8,000 SAR</p>
          </div>
          <div className="border-l border-black pl-2">
            <p className="text-xs text-gray-500">Consumed</p>
            <p className="text-sm font-medium text-gray-600">400 SAR</p>
          </div>
          <div className="border-l border-black pl-2">
            <p className="text-xs text-gray-500">Total Balance</p>
            <p className="text-sm font-medium">1,200 SAR</p>
          </div>
        </div>
        <Button
          className="bg-[#EFEFFD] hover:bg-purple-700 text-[#7B1AFF] ml-auto"
          onClick={onCreateProgram}
        >
          Create Program
        </Button>
      </div>
    </div>
  );
}
