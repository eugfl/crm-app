import { Link, useLocation } from "react-router-dom"
import { Users, UserRound, FileText, LogOut } from "lucide-react"
import { cn } from "@/lib/utils"
import { authService } from "@/services/authService"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { motion } from "framer-motion"

const navItems = [
  { to: "/clients", label: "Clientes", icon: Users },
  { to: "/report", label: "Relatório", icon: FileText },
]

export function Sidebar() {
  const { pathname } = useLocation()

  return (
    <aside className="flex flex-col w-60 min-h-screen bg-card border-r border-border px-3 py-6">
      {/* Logo */}
      <div className="px-3 mb-8">
        <div className="flex items-center gap-2">
          <div className="h-8 w-8 rounded-md bg-primary flex items-center justify-center">
            <UserRound className="h-4 w-4 text-primary-foreground" />
          </div>
          <span className="font-semibold text-foreground text-lg">CRM</span>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex flex-col gap-1 flex-1">
        {navItems.map(({ to, label, icon: Icon }) => {
          const isActive = pathname.startsWith(to)
          return (
            <Link
              key={to}
              to={to}
              className={cn(
                "flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium transition-colors relative",
                isActive ? "text-foreground" : "text-muted-foreground hover:text-foreground hover:bg-accent/30"
              )}
            >
              {isActive && (
                <motion.div
                  layoutId="active-nav"
                  className="absolute inset-0 bg-accent rounded-md -z-10"
                  transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                />
              )}
              <Icon className={cn("h-4 w-4 shrink-0 transition-transform duration-200", isActive && "scale-110")} />
              {label}
            </Link>
          )
        })}
      </nav>

      <Separator className="my-4" />

      {/* Logout */}
      <Button
        variant="ghost"
        className="w-full justify-start gap-3 px-3 text-muted-foreground hover:text-foreground"
        onClick={authService.logout}
      >
        <LogOut className="h-4 w-4 shrink-0" />
        Sair
      </Button>
    </aside>
  )
}