"use client";

import DashboardHeader from "@/components/layout/header/dashboard-header";
import { HiOutlineUserCircle, HiOutlineShieldCheck } from "react-icons/hi2";
import { useDemoCustomer } from "@/context/DemoCustomerContext";
import Link from "next/link";

export default function DashboardOverview() {
  const { member } = useDemoCustomer();

  const stats = [
    {
      name: "Member Name",
      value: member?.fullName || "CKCL Member",
      icon: HiOutlineUserCircle,
      color: "text-primary",
      bg: "bg-primary/10",
    },
    {
      name: "Membership Status",
      value: member?.membershipStatus || "Active",
      icon: HiOutlineShieldCheck,
      color: "text-primary",
      bg: "bg-primary/10",
    },
  ];

  return (
    <>
      <DashboardHeader
        title="Dashboard"
        subtitle={`Welcome back, ${member?.fullName?.split(" ")[0] || "Member"}.`}
      />

      <div className="mx-auto max-w-7xl space-y-6 p-4 sm:space-y-8 sm:p-5 md:p-8">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 md:gap-6">
          {stats.map((stat) => (
            <div
              key={stat.name}
              className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm transition-all hover:shadow-md sm:p-5 md:p-6"
            >
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-500">{stat.name}</p>
                  <p className="mt-1 break-words text-xl font-bold text-slate-900 sm:text-2xl">
                    {stat.value}
                  </p>
                </div>
                <div className={`${stat.bg} ${stat.color} rounded-lg p-2.5`}>
                  <stat.icon size={20} />
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6 md:p-8">
          <h2 className="text-base font-bold text-slate-900">Your Account</h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600">
            Manage your profile details and keep your member information up to
            date.
          </p>
          <Link
            href="/dashboard/profile"
            className="btn-primary mt-5 inline-flex rounded-lg px-5 py-2.5 text-xs font-bold uppercase tracking-widest"
          >
            Edit Profile
          </Link>
        </div>
      </div>
    </>
  );
}
