import { getSession } from "@/lib/session";
import { redirect } from "next/navigation";
import { ShieldCheck, User, Mail, LogOut, Briefcase } from "lucide-react";
import Link from "next/link";

export default async function DashboardPage() {
  const session = await getSession();

  if (!session) {
    redirect("/sso");
  }

  return (
    <main className="min-h-screen bg-zinc-50 dark:bg-black p-4 md:p-8 lg:p-12 relative overflow-hidden">
      {/* Ambient background styling */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-emerald-500/10 blur-[100px] rounded-full pointer-events-none mix-blend-screen" />

      <div className="max-w-4xl mx-auto mt-12 relative z-10 animate-in fade-in slide-in-from-bottom-8 duration-500">
        <header className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 bg-emerald-500/10 rounded-lg">
                <ShieldCheck className="w-6 h-6 text-emerald-500" />
              </div>
              <h1 className="text-3xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
                Secure Dashboard
              </h1>
            </div>
            <p className="text-zinc-500 ml-1">
              Successfully authenticated via DEMY Identity API
            </p>
          </div>

          <form action="/api/auth/logout" method="POST">
            <button
              type="submit"
              className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-300 font-medium hover:bg-zinc-50 dark:hover:bg-zinc-800 transition-all shadow-sm group"
            >
              <LogOut className="w-4 h-4 group-hover:text-red-500 transition-colors" />
              <span>Sign Out</span>
            </button>
          </form>
        </header>

        <section className="bg-white dark:bg-zinc-900/50 backdrop-blur-xl border border-zinc-200 dark:border-zinc-800/50 rounded-3xl p-8 shadow-xl shadow-zinc-200/20 dark:shadow-none">
          <h2 className="text-lg font-medium text-zinc-900 dark:text-zinc-100 mb-6 flex items-center gap-2">
            <User className="w-5 h-5 text-zinc-400" />
            Session Profile
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-4 rounded-2xl bg-zinc-50 dark:bg-black/50 border border-zinc-200/80 dark:border-zinc-800/80">
              <div className="flex items-center gap-3 mb-1 text-zinc-500 text-sm">
                <Mail className="w-4 h-4" />
                Email Address
              </div>
              <div className="font-medium text-zinc-900 dark:text-zinc-100 truncate pl-7">
                {session.email || "No email provided"}
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-zinc-50 dark:bg-black/50 border border-zinc-200/80 dark:border-zinc-800/80">
              <div className="flex items-center gap-3 mb-1 text-zinc-500 text-sm">
                <Briefcase className="w-4 h-4" />
                Permissions Role
              </div>
              <div className="font-medium text-zinc-900 dark:text-zinc-100 pl-7 flex items-center gap-2">
                <span className="inline-flex items-center px-2 py-1 rounded-md bg-blue-500/10 text-blue-600 dark:text-blue-400 text-xs uppercase tracking-wider font-semibold">
                  {session.role || "MEMBER"}
                </span>
              </div>
            </div>
          </div>

          <div className="mt-8 pt-8 border-t border-zinc-200 dark:border-zinc-800/80">
            <h3 className="text-sm font-medium text-zinc-400 uppercase tracking-wider mb-4">
              Raw Session Data
            </h3>
            <pre className="bg-zinc-950 text-zinc-300 p-4 rounded-xl text-sm overflow-x-auto border border-zinc-800 font-mono">
              {JSON.stringify(session, null, 2)}
            </pre>
          </div>
        </section>
      </div>
    </main>
  );
}
