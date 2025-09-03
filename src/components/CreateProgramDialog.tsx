import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Calendar } from "./ui/calendar";
import { format } from "date-fns";
import {
  CalendarIcon,
  Trash2,
  X,
  Smartphone,
  Globe,
  Banknote,
} from "lucide-react";
import { Program, Asset } from "../lib/types";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "./ui/dialog";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "./ui/form";
import { Input } from "./ui/input";
import { Button } from "./ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import { Popover, PopoverContent, PopoverTrigger } from "./ui/popover";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "./ui/table";
import { toast } from "react-toastify";
interface CreateProgramDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSubmit: (program: Program) => void;
}
const formSchema = z.object({
  program_name: z.string().min(1, {
    message: "Program name is required",
  }),
  start_date: z.date({
    required_error: "Start date is required",
  }),
  website: z
    .string()
    .url({
      message: "Please enter a valid URL",
    })
    .optional()
    .or(z.literal("")),
  twitter_handle: z.string().optional(),
  asset_to_test: z.enum(["Mobile App", "Web"], {
    required_error: "Please select an asset type",
  }),
  asset_id: z.string().min(1, {
    message: "Asset identifier is required",
  }),
  asset_desc: z.string().min(1, {
    message: "Description is required",
  }),
  bounty_elibible: z.enum(["Eligible", "Ineligible"], {
    required_error: "Please select bounty eligibility",
  }),
});
const defaultAssetValues = {
  asset_to_test: undefined,
  asset_id: "",
  asset_desc: "",
  bounty_elibible: undefined,
};
export function CreateProgramDialog({
  open,
  onOpenChange,
  onSubmit,
}: CreateProgramDialogProps) {
  const [assets, setAssets] = useState<Asset[]>([]);
  const [showDatePicker, setShowDatePicker] = useState(false);
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      program_name: "",
      website: "",
      twitter_handle: "",
      ...defaultAssetValues,
    },
  });
  const renderAssetTypeIcon = (type: "Mobile App" | "Web") => {
    return type === "Mobile App" ? (
      <Smartphone className="h-5 w-5 text-gray-500" />
    ) : (
      <Globe className="h-5 w-5 text-gray-500" />
    );
  };
  const handleAddAsset = () => {
    const assetType = form.getValues("asset_to_test");
    const assetId = form.getValues("asset_id");
    const assetDesc = form.getValues("asset_desc");
    const bountyEligible = form.getValues("bounty_elibible");
    if (assetType && assetId && assetDesc && bountyEligible) {
      const newAsset: Asset = {
        type: assetType,
        identifier: assetId,
        description: assetDesc,
        bounty: bountyEligible,
      };
      if (
        assets.some((asset) => {
          return asset.identifier === assetId;
        })
      ) {
        toast.warning("Asset with this identifier already exists.");
        return;
      }
      setAssets([...assets, newAsset]);
      form.reset(
        {
          ...form.getValues(),
          ...defaultAssetValues,
        },
        {
          keepValues: true,
          keepDirty: false,
          keepErrors: false,
        }
      );
    }
  };
  const handleRemoveAsset = (index: number) => {
    const updatedAssets = [...assets];
    updatedAssets.splice(index, 1);
    setAssets(updatedAssets);
  };
  const handleFormSubmit = (values: z.infer<typeof formSchema>) => {
    const program: Program = {
      program_name: values.program_name,
      start_date: values.start_date,
      website: values.website || "",
      twitter_handle: values.twitter_handle || "",
      asset_to_test: values.asset_to_test,
      asset_id: values.asset_id,
      asset_desc: values.asset_desc,
      bounty_elibible: values.bounty_elibible,
    };
    onSubmit(program);
    form.reset();
    setAssets([]);
  };
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[600px]">
        <DialogHeader>
          <DialogTitle>Create Program</DialogTitle>
        </DialogHeader>
        <Form {...form}>
          <form
            onSubmit={form.handleSubmit(handleFormSubmit)}
            className="space-y-6"
          >
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <FormField
                control={form.control}
                name="program_name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Program Name *</FormLabel>
                    <FormControl>
                      <Input placeholder="Enter program name" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="start_date"
                render={({ field }) => (
                  <FormItem className="flex flex-col">
                    <FormLabel>Start Date *</FormLabel>
                    <Popover
                      open={showDatePicker}
                      onOpenChange={setShowDatePicker}
                    >
                      <PopoverTrigger asChild>
                        <FormControl>
                          <Button
                            variant="outline"
                            className={`w-full pl-3 text-left font-normal ${
                              !field.value ? "text-muted-foreground" : ""
                            }`}
                          >
                            {field.value
                              ? format(field.value, "dd/MM/yyyy")
                              : "Select date"}
                            <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                          </Button>
                        </FormControl>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-0" align="start">
                        <div className="p-3 border-b">
                          <div className="flex items-center justify-between">
                            <h4 className="font-medium">Finalize start date</h4>
                            <Button
                              size="sm"
                              variant="ghost"
                              className="h-6 w-6 p-0 rounded-full"
                              onClick={() => setShowDatePicker(false)}
                            >
                              <X className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>
                        <div className="p-1">
                          <Calendar
                            mode="single"
                            selected={field.value}
                            onSelect={(date: Date) => {
                              field.onChange(date);
                              setShowDatePicker(false);
                            }}
                            initialFocus
                            className="rounded-md border-0"
                          />
                        </div>
                        <div className="p-3 border-t flex justify-between">
                          <Button
                            variant="outline"
                            onClick={() => setShowDatePicker(false)}
                          >
                            Cancel
                          </Button>
                          <Button onClick={() => setShowDatePicker(false)}>
                            Select
                          </Button>
                        </div>
                      </PopoverContent>
                    </Popover>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <FormField
                control={form.control}
                name="website"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Website</FormLabel>
                    <FormControl>
                      <Input placeholder="Enter Your Website" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="twitter_handle"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Twitter / X</FormLabel>
                    <FormControl>
                      <Input placeholder="Enter @Username" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
            <FormField
              control={form.control}
              name="asset_to_test"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Asset You Want to Test</FormLabel>
                  <Select onValueChange={field.onChange} value={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Please select" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="Mobile App">
                        <div className="flex items-center gap-2">
                          <Smartphone className="h-5 w-5 text-gray-500" />
                          Mobile App
                        </div>
                      </SelectItem>
                      <SelectItem value="Web">
                        <div className="flex items-center gap-2">
                          <Globe className="h-5 w-5 text-gray-500" />
                          Web
                        </div>
                      </SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="asset_id"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Asset Identifier</FormLabel>
                  <FormControl>
                    <Input
                      placeholder="Write your asset identifier"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="asset_desc"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Description</FormLabel>
                  <FormControl>
                    <Input placeholder="Description" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <div className="flex items-end gap-3">
              <div className="flex-1">
                <FormField
                  control={form.control}
                  name="bounty_elibible"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Bounty Eligibility</FormLabel>
                      <Select
                        onValueChange={field.onChange}
                        value={field.value}
                      >
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Please Select" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="Eligible">Eligible</SelectItem>
                          <SelectItem value="Ineligible">Ineligible</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
              <Button
                type="button"
                onClick={handleAddAsset}
                className="bg-purple-600 hover:bg-purple-700"
              >
                Add
              </Button>
            </div>
            {assets.length > 0 && (
              <div className="border rounded-md overflow-hidden">
                <div className="max-h-[200px] overflow-y-auto">
                  <Table>
                    <TableHeader className="bg-gray-50">
                      <TableRow>
                        <TableHead className="w-[50px] border-r">
                          Type
                        </TableHead>
                        <TableHead className="border-r">
                          Asset Identifier
                        </TableHead>
                        <TableHead className="border-r">Description</TableHead>
                        <TableHead className="border-r">Bounty</TableHead>
                        <TableHead className="w-[50px]"></TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {assets.map((asset, index) => (
                        <TableRow key={index}>
                          <TableCell>
                            <div className="flex items-center justify-center">
                              {renderAssetTypeIcon(asset.type)}
                            </div>
                          </TableCell>
                          <TableCell className="text-purple-600">
                            {asset.identifier}
                          </TableCell>
                          <TableCell>{asset.description}</TableCell>
                          <TableCell>
                            <Banknote
                              className="inline-block"
                              size={18}
                              color={
                                asset.bounty === "Eligible"
                                  ? "#1CC190"
                                  : "#E81A1A"
                              }
                            />
                            &nbsp;
                            {asset.bounty}
                          </TableCell>
                          <TableCell>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => handleRemoveAsset(index)}
                              className="h-8 w-8 p-0"
                            >
                              <Trash2 className="h-4 w-4 text-red-500" />
                            </Button>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </div>
            )}
            <DialogFooter className="gap-2 sm:gap-0">
              <Button
                type="button"
                variant="outline"
                onClick={() => onOpenChange(false)}
                className="flex-1 sm:flex-none"
              >
                Cancel
              </Button>
              <Button
                type="submit"
                className="bg-purple-600 hover:bg-purple-700 flex-1 sm:flex-none"
              >
                Submit
              </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
