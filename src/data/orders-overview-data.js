import {
  ExclamationTriangleIcon,
  ShieldCheckIcon,
  ShieldExclamationIcon,
  EyeIcon,
  LockClosedIcon,
  FlagIcon,
} from "@heroicons/react/24/solid";

export const ordersOverviewData = [
  {
    icon: ExclamationTriangleIcon,
    color: "text-red-500",
    title: "High-value transaction flagged — $48,200",
    description: "28 Mar 3:45 PM",
  },
  {
    icon: ShieldExclamationIcon,
    color: "text-red-500",
    title: "Multiple failed login attempts — User #7821",
    description: "28 Mar 1:20 PM",
  },
  {
    icon: EyeIcon,
    color: "text-orange-500",
    title: "Unusual location detected — Lagos, Nigeria",
    description: "27 Mar 11:30 PM",
  },
  {
    icon: LockClosedIcon,
    color: "text-green-500",
    title: "Account #4395 verified and cleared",
    description: "27 Mar 9:15 PM",
  },
  {
    icon: FlagIcon,
    color: "text-red-500",
    title: "Velocity rule triggered — 12 txns in 2 min",
    description: "27 Mar 6:40 PM",
  },
  {
    icon: ShieldCheckIcon,
    color: "text-green-500",
    title: "Fraud case #9241 resolved — false positive",
    description: "26 Mar 4:10 PM",
  },
];

export default ordersOverviewData;
