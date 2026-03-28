import React from "react";
import {
  Card,
  CardHeader,
  CardBody,
  Typography,
  Chip,
  Input,
  Select,
  Option,
} from "@material-tailwind/react";
import { MagnifyingGlassIcon } from "@heroicons/react/24/outline";
import { transactionsTableData } from "@/data";

export function Tables() {
  const [searchQuery, setSearchQuery] = React.useState("");
  const [statusFilter, setStatusFilter] = React.useState("All");

  const filteredTransactions = transactionsTableData.filter((txn) => {
    const matchesSearch =
      txn.userId.toLowerCase().includes(searchQuery.toLowerCase()) ||
      txn.location.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus =
      statusFilter === "All" || txn.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="mt-12 mb-8 flex flex-col gap-12">
      <Card>
        <CardHeader
          floated={false}
          shadow={false}
          color="transparent"
          className="m-0 rounded-none border-b border-blue-gray-50 p-6"
        >
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <Typography variant="h6" color="blue-gray">
                Transaction Table
              </Typography>
              <Typography
                variant="small"
                className="mt-1 font-normal text-blue-gray-500"
              >
                {filteredTransactions.length} of {transactionsTableData.length} transactions
              </Typography>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <div className="w-full sm:w-56">
                <Input
                  label="Search by User ID or Location"
                  icon={<MagnifyingGlassIcon className="h-5 w-5" />}
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
              <div className="w-full sm:w-40">
                <Select
                  label="Status"
                  value={statusFilter}
                  onChange={(val) => setStatusFilter(val)}
                >
                  <Option value="All">All</Option>
                  <Option value="Normal">Normal</Option>
                  <Option value="Suspicious">Suspicious</Option>
                </Select>
              </div>
            </div>
          </div>
        </CardHeader>
        <CardBody className="overflow-x-scroll px-0 pt-0 pb-2">
          <table className="w-full min-w-[640px] table-auto">
            <thead>
              <tr>
                {["User ID", "Transaction Amount", "Location", "Status"].map(
                  (header) => (
                    <th
                      key={header}
                      className="border-b border-blue-gray-50 py-3 px-5 text-left"
                    >
                      <Typography
                        variant="small"
                        className="text-[11px] font-bold uppercase text-blue-gray-400"
                      >
                        {header}
                      </Typography>
                    </th>
                  )
                )}
              </tr>
            </thead>
            <tbody>
              {filteredTransactions.length === 0 ? (
                <tr>
                  <td colSpan={4} className="py-8 text-center">
                    <Typography variant="small" className="text-blue-gray-400">
                      No transactions match your filters.
                    </Typography>
                  </td>
                </tr>
              ) : (
                filteredTransactions.map(
                  ({ userId, amount, location, status }, key) => {
                    const isSuspicious = status === "Suspicious";
                    const rowClass = `py-3 px-5 ${
                      key === filteredTransactions.length - 1
                        ? ""
                        : "border-b border-blue-gray-50"
                    } ${isSuspicious ? "bg-red-50" : ""}`;

                    return (
                      <tr key={userId} className="transition-colors hover:bg-blue-gray-50/50">
                        <td className={rowClass}>
                          <Typography
                            variant="small"
                            color="blue-gray"
                            className="font-semibold"
                          >
                            {userId}
                          </Typography>
                        </td>
                        <td className={rowClass}>
                          <Typography
                            variant="small"
                            className={`font-semibold ${
                              isSuspicious
                                ? "text-red-600"
                                : "text-blue-gray-600"
                            }`}
                          >
                            {amount}
                          </Typography>
                        </td>
                        <td className={rowClass}>
                          <Typography className="text-xs font-semibold text-blue-gray-600">
                            {location}
                          </Typography>
                        </td>
                        <td className={rowClass}>
                          <Chip
                            variant="gradient"
                            color={isSuspicious ? "red" : "green"}
                            value={status}
                            className="py-0.5 px-2 text-[11px] font-medium w-fit"
                          />
                        </td>
                      </tr>
                    );
                  }
                )
              )}
            </tbody>
          </table>
        </CardBody>
      </Card>
    </div>
  );
}

export default Tables;
