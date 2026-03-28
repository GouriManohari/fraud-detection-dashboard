import {
  BanknotesIcon,
  ExclamationTriangleIcon,
  UsersIcon,
  ShieldExclamationIcon,
} from "@heroicons/react/24/solid";

export const statisticsCardsData = [
  {
    color: "blue",
    icon: BanknotesIcon,
    title: "Total Transactions",
    value: "1.2M",
    footer: {
      color: "text-green-500",
      value: "+12%",
      label: "from last week",
    },
    updated: "Last updated 1 hour ago",
  },
  {
    color: "green",
    icon: UsersIcon,
    title: "Active Users",
    value: "84,350",
    footer: {
      color: "text-green-500",
      value: "+8%",
      label: "from last month",
    },
    updated: "Last updated 30 min ago",
  },
  {
    color: "orange",
    icon: ExclamationTriangleIcon,
    title: "Flagged Accounts",
    value: "1,247",
    footer: {
      color: "text-orange-500",
      value: "+14%",
      label: "from yesterday",
    },
    updated: "Last updated 15 min ago",
  },
  {
    color: "red",
    icon: ShieldExclamationIcon,
    title: "Fraud Cases",
    value: "342",
    footer: {
      color: "text-red-500",
      value: "+7%",
      label: "from yesterday",
    },
    updated: "Last updated 5 min ago",
  },
];

export default statisticsCardsData;
