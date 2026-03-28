import React from "react";
import {
  Card,
  CardBody,
  Typography,
  Chip,
  Progress,
} from "@material-tailwind/react";
import {
  ShieldExclamationIcon,
  ExclamationTriangleIcon,
  CheckCircleIcon,
} from "@heroicons/react/24/solid";

const recentTransactions = [
  { id: "TXN-9281", amount: "$12,400.00", date: "28 Mar 2026", location: "New York, USA", status: "Normal" },
  { id: "TXN-9282", amount: "$48,200.00", date: "27 Mar 2026", location: "Lagos, Nigeria", status: "Suspicious" },
  { id: "TXN-9283", amount: "$320.50", date: "27 Mar 2026", location: "New York, USA", status: "Normal" },
  { id: "TXN-9284", amount: "$89,750.00", date: "26 Mar 2026", location: "Moscow, Russia", status: "Suspicious" },
  { id: "TXN-9285", amount: "$1,250.00", date: "26 Mar 2026", location: "New York, USA", status: "Normal" },
  { id: "TXN-9286", amount: "$34,600.00", date: "25 Mar 2026", location: "Shenzhen, China", status: "Suspicious" },
];

const riskScore = 85;
const riskLevel = riskScore >= 75 ? "High" : riskScore >= 40 ? "Medium" : "Low";
const riskColor = { Low: "green", Medium: "orange", High: "red" };

export function Profile() {
  return (
    <>
      <div className="relative mt-8 h-52 w-full overflow-hidden rounded-xl bg-gradient-to-br from-blue-300 via-blue-200 to-blue-100">
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <Typography variant="h3" color="blue-gray">
              User Risk Profile
            </Typography>
            <Typography variant="small" color="blue-gray" className="mt-1 opacity-70">
              Comprehensive risk assessment for USR-7392
            </Typography>
          </div>
        </div>
      </div>
      <Card className="mx-3 -mt-12 mb-6 lg:mx-4 border border-blue-gray-100">
        <CardBody className="p-6">
          {/* Header row: title + risk badges */}
          <div className="mb-8 flex items-center justify-between flex-wrap gap-6">
            <Typography variant="h5" color="blue-gray">
              User Risk Overview
            </Typography>
            <div className="flex items-center gap-6">
              {/* Numeric risk score */}
              <div className="text-center">
                <Typography variant="small" className="font-semibold text-blue-gray-500 uppercase text-xs">
                  Risk Score
                </Typography>
                <div className="mt-1 flex items-center gap-2">
                  <Typography variant="h4" className="text-red-600 font-bold">
                    {riskScore}%
                  </Typography>
                  <Chip
                    variant="gradient"
                    color={riskColor[riskLevel]}
                    value={riskLevel}
                    size="sm"
                    icon={
                      riskLevel === "High" ? (
                        <ShieldExclamationIcon className="h-4 w-4" />
                      ) : riskLevel === "Medium" ? (
                        <ExclamationTriangleIcon className="h-4 w-4" />
                      ) : (
                        <CheckCircleIcon className="h-4 w-4" />
                      )
                    }
                  />
                </div>
              </div>
              <div className="text-center">
                <Typography variant="small" className="font-semibold text-blue-gray-500 uppercase text-xs">
                  Fraud Flag
                </Typography>
                <Chip
                  variant="gradient"
                  color="red"
                  value="Flagged"
                  size="sm"
                  className="mt-1"
                  icon={<ExclamationTriangleIcon className="h-4 w-4" />}
                />
              </div>
            </div>
          </div>

          {/* Risk score progress bar */}
          <div className="mb-10 px-4">
            <div className="flex items-center justify-between mb-1">
              <Typography variant="small" className="text-blue-gray-500 text-xs font-semibold">
                Overall Risk
              </Typography>
              <Typography variant="small" className="text-blue-gray-500 text-xs">
                {riskScore}/100
              </Typography>
            </div>
            <Progress
              value={riskScore}
              size="md"
              color={riskColor[riskLevel]}
              className="bg-blue-gray-50"
            />
          </div>

          <div className="mb-10 grid gap-8 px-4 lg:grid-cols-3">
            <Card className="border border-blue-gray-100 shadow-sm">
              <CardBody>
                <Typography variant="h6" color="blue-gray" className="mb-4">
                  Account Summary
                </Typography>
                <div className="flex flex-col gap-3">
                  {[
                    { label: "User ID", value: "USR-7392" },
                    { label: "Region", value: "North America" },
                    { label: "Total Transactions", value: "847" },
                    { label: "Flagged Transactions", value: "12", highlight: true },
                    { label: "Account Age", value: "2 years, 3 months" },
                  ].map(({ label, value, highlight }) => (
                    <div key={label} className="flex justify-between">
                      <Typography variant="small" className="text-blue-gray-500">{label}</Typography>
                      <Typography variant="small" className={`font-semibold ${highlight ? "text-red-500" : ""}`}>
                        {value}
                      </Typography>
                    </div>
                  ))}
                  <div className="flex justify-between items-center">
                    <Typography variant="small" className="text-blue-gray-500">Risk Level</Typography>
                    <Chip
                      variant="gradient"
                      color="red"
                      value="High"
                      className="py-0.5 px-2 text-[11px] font-medium"
                    />
                  </div>
                </div>
              </CardBody>
            </Card>

            <div className="lg:col-span-2">
              <Typography variant="h6" color="blue-gray" className="mb-4">
                Risk Indicators
              </Typography>
              <div className="grid gap-4 md:grid-cols-3">
                {[
                  {
                    icon: ShieldExclamationIcon,
                    title: "Velocity Breach",
                    detail: "12 txns in 2 min window",
                    color: "red",
                    bg: "bg-red-50",
                    border: "border-red-200",
                  },
                  {
                    icon: ExclamationTriangleIcon,
                    title: "Geo Anomaly",
                    detail: "3 countries in 24 hrs",
                    color: "orange",
                    bg: "bg-orange-50",
                    border: "border-orange-200",
                  },
                  {
                    icon: ShieldExclamationIcon,
                    title: "Amount Spike",
                    detail: "340% above avg spend",
                    color: "red",
                    bg: "bg-red-50",
                    border: "border-red-200",
                  },
                ].map(({ icon: Icon, title, detail, color, bg, border }) => (
                  <Card key={title} className={`${border} ${bg} shadow-sm`}>
                    <CardBody className="p-4 text-center">
                      <Icon className={`mx-auto h-8 w-8 text-${color}-500 mb-2`} />
                      <Typography variant="small" className={`font-bold text-${color}-700`}>
                        {title}
                      </Typography>
                      <Typography variant="small" className={`text-${color}-600 text-xs`}>
                        {detail}
                      </Typography>
                    </CardBody>
                  </Card>
                ))}
              </div>
            </div>
          </div>

          <div className="px-4 pb-4">
            <Typography variant="h6" color="blue-gray" className="mb-4">
              Recent Transactions
            </Typography>
            <Card className="overflow-hidden border border-blue-gray-100 shadow-sm">
              <CardBody className="overflow-x-scroll px-0 pt-0 pb-2">
                <table className="w-full min-w-[640px] table-auto">
                  <thead>
                    <tr>
                      {["Transaction ID", "Amount", "Date", "Location", "Status"].map(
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
                    {recentTransactions.map(
                      ({ id, amount, date, location, status }, key) => {
                        const isSuspicious = status === "Suspicious";
                        const rowClass = `py-3 px-5 ${
                          key === recentTransactions.length - 1
                            ? ""
                            : "border-b border-blue-gray-50"
                        } ${isSuspicious ? "bg-red-50" : ""}`;

                        return (
                          <tr key={id} className="transition-colors hover:bg-blue-gray-50/50">
                            <td className={rowClass}>
                              <Typography variant="small" className="font-semibold text-blue-gray-600">
                                {id}
                              </Typography>
                            </td>
                            <td className={rowClass}>
                              <Typography
                                variant="small"
                                className={`font-semibold ${
                                  isSuspicious ? "text-red-600" : "text-blue-gray-600"
                                }`}
                              >
                                {amount}
                              </Typography>
                            </td>
                            <td className={rowClass}>
                              <Typography variant="small" className="text-blue-gray-600">
                                {date}
                              </Typography>
                            </td>
                            <td className={rowClass}>
                              <Typography variant="small" className="text-blue-gray-600">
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
                    )}
                  </tbody>
                </table>
              </CardBody>
            </Card>
          </div>
        </CardBody>
      </Card>
    </>
  );
}

export default Profile;
