import React from "react";
import {
  Typography,
  Alert,
  Card,
  CardBody,
} from "@material-tailwind/react";
import {
  ExclamationTriangleIcon,
  ShieldExclamationIcon,
  CheckCircleIcon,
  ExclamationCircleIcon,
} from "@heroicons/react/24/solid";

const alertGroups = [
  {
    label: "Critical",
    color: "red",
    icon: ShieldExclamationIcon,
    alerts: [
      {
        key: "alert1",
        message:
          "High-value transaction — $48,200 from User #7392 in Lagos, Nigeria. Immediate review required.",
      },
      {
        key: "alert2",
        message:
          "Multiple login failures — 14 failed logins for #USR-6284 from 3 IPs in 5 minutes.",
      },
    ],
  },
  {
    label: "Warning",
    color: "orange",
    icon: ExclamationCircleIcon,
    alerts: [
      {
        key: "alert3",
        message:
          "Unusual spending — User #USR-8156 transaction velocity exceeds threshold by 340%.",
      },
      {
        key: "alert4",
        message:
          "Geo anomaly — #USR-5039 logged in from São Paulo 2 hrs after a Tokyo session.",
      },
    ],
  },
  {
    label: "Resolved",
    color: "green",
    icon: CheckCircleIcon,
    alerts: [
      {
        key: "alert5",
        message:
          "Case #FC-2841 resolved — False positive. Account #USR-9461 cleared.",
      },
    ],
  },
];

export function Notifications() {
  const [dismissed, setDismissed] = React.useState({});

  const dismiss = (key) =>
    setDismissed((prev) => ({ ...prev, [key]: true }));

  return (
    <div className="mx-auto my-12 flex max-w-screen-lg flex-col gap-8">
      <div>
        <Typography variant="h5" color="blue-gray">
          Fraud Alerts
        </Typography>
        <Typography
          variant="small"
          className="mt-1 font-normal text-blue-gray-500"
        >
          Real-time fraud detection notifications grouped by severity
        </Typography>
      </div>

      {alertGroups.map(({ label, color, icon: GroupIcon, alerts }) => {
        const visibleAlerts = alerts.filter((a) => !dismissed[a.key]);
        if (visibleAlerts.length === 0) return null;

        return (
          <Card key={label} className="border border-blue-gray-100">
            <CardBody className="p-5">
              <div className="mb-4 flex items-center gap-2">
                <GroupIcon
                  className={`h-5 w-5 ${
                    color === "red"
                      ? "text-red-500"
                      : color === "orange"
                      ? "text-orange-500"
                      : "text-green-500"
                  }`}
                />
                <Typography variant="h6" color="blue-gray">
                  {label}
                </Typography>
                <Typography
                  variant="small"
                  className="ml-1 text-blue-gray-400"
                >
                  ({visibleAlerts.length})
                </Typography>
              </div>
              <div className="flex flex-col gap-3">
                {visibleAlerts.map(({ key, message }) => (
                  <Alert
                    key={key}
                    open
                    color={color}
                    icon={<GroupIcon className="h-5 w-5" />}
                    onClose={() => dismiss(key)}
                    className="text-sm"
                  >
                    {message}
                  </Alert>
                ))}
              </div>
            </CardBody>
          </Card>
        );
      })}
    </div>
  );
}

export default Notifications;
