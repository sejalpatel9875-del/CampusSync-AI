import React from "react";
import { NavLink } from "react-router-dom";
import { useSelector } from "react-redux";
import {
  LayoutDashboard,
  QrCode,
  BookOpen,
  CreditCard,
  Bot,
  Bell,
  Users,
  ShieldCheck,
  Building,
  GraduationCap,
  Bus,
  Home,
  Briefcase,
  ShoppingBag,
  Award,
  HelpCircle,
} from "lucide-react";

export const Sidebar = () => {
  const { user } = useSelector((state) => state.auth);

  const getNavLinks = () => {
    const role = user?.role || "student";

    const commonLinks = [
      { to: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
      { to: "/attendance", label: "Attendance Engine", icon: QrCode },
      { to: "/academics", label: "Academics & Work", icon: BookOpen },
      { to: "/ai-assistant", label: "Campus AI Suite", icon: Bot },
      { to: "/notices", label: "Notice Board", icon: Bell },
    ];

    if (role === "student" || role === "parent") {
      commonLinks.push({ to: "/fees", label: "Fees & Payment", icon: CreditCard });
      commonLinks.push({ to: "/placement", label: "Placement Drive", icon: Briefcase });
      commonLinks.push({ to: "/marketplace", label: "Peer Marketplace", icon: ShoppingBag });
      commonLinks.push({ to: "/certificates", label: "Certificates & Resumes", icon: Award });
    }

    if (role === "teacher" || role === "hod") {
      commonLinks.push({ to: "/students", label: "Student Directory", icon: GraduationCap });
    }

    if (role === "super_admin" || role === "principal") {
      commonLinks.push({ to: "/users-management", label: "User & Role RBAC", icon: Users });
      commonLinks.push({ to: "/departments", label: "Departments", icon: Building });
      commonLinks.push({ to: "/system-audit", label: "Security & Audits", icon: ShieldCheck });
    }

    if (role === "hostel_warden" || role === "student") {
      commonLinks.push({ to: "/hostel", label: "Hostel Allotment", icon: Home });
    }

    if (role === "transport_manager" || role === "student") {
      commonLinks.push({ to: "/transport", label: "Transport Routes", icon: Bus });
    }

    commonLinks.push({ to: "/helpdesk", label: "Help Desk Support", icon: HelpCircle });

    return commonLinks;
  };

  const navItems = getNavLinks();

  return (
    <aside className="w-64 glass-card border-r border-slate-800/80 min-h-[calc(100vh-65px)] p-4 flex flex-col justify-between">
      <div className="space-y-1.5">
        <div className="px-3 py-2 text-[10px] font-bold text-slate-500 uppercase tracking-wider">
          Enterprise Modules
        </div>
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `flex items-center space-x-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                  isActive
                    ? "bg-gradient-to-r from-cyan-500/20 to-indigo-500/20 text-cyan-300 border border-cyan-500/30 shadow-md shadow-cyan-500/10"
                    : "text-slate-400 hover:text-slate-200 hover:bg-slate-800/50"
                }`
              }
            >
              <Icon className="w-4 h-4 text-cyan-400" />
              <span>{item.label}</span>
            </NavLink>
          );
        })}
      </div>

      {/* Role Context Card */}
      <div className="p-3.5 rounded-xl bg-slate-900/90 border border-slate-800 text-xs">
        <div className="text-slate-400 text-[11px]">Logged in as</div>
        <div className="font-bold text-white capitalize">{user?.role?.replace("_", " ")}</div>
        <div className="text-[10px] text-cyan-400 mt-1 font-mono">{user?.custom_user_id}</div>
      </div>
    </aside>
  );
};
