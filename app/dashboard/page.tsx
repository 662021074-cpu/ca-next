import { getServerSession } from "next-auth";
import { authOptions } from "@/app/lib/auth";
import { redirect } from "next/navigation";

export default async function DashboardPage() {
  const session = await getServerSession(authOptions);

  if (!session) {
    redirect("/login?callbackUrl=/dashboard");
  }

  const user = session.user as any;

  return (
    <div className="min-h-screen bg-[#f1f5f9] p-8 pt-20 flex flex-col items-center">
      <div className="w-full max-w-5xl">
        
        {/* หัวข้อ Dashboard ตามรูปภาพ */}
        <h1 className="text-[48px] font-bold text-[#334155] mb-6 ml-4">
          Dashboard
        </h1>

        {/* การ์ดสีขาวขอบมนจัดเต็ม */}
        <div className="bg-white/90 backdrop-blur-md shadow-sm border border-slate-200 rounded-[3rem] p-16">
          <div className="space-y-6 text-left">
            <h2 className="text-2xl font-semibold text-slate-800 mb-8">
              Welcome back!
            </h2>
            
            <div className="space-y-4 text-lg">
              <p className="text-slate-700 font-medium">
                Logged in as: <span className="text-slate-500 font-normal ml-2">{user.name || "Demo Student"}</span>
              </p>
              
              <p className="text-slate-700 font-medium">
                User id: <span className="text-slate-500 font-normal ml-2">{user.id || "u_demo_001"}</span>
              </p>
              
              <p className="text-slate-700 font-medium">
                Role: <span className="text-slate-500 font-normal ml-2 lowercase">{user.role || "user"}</span>
              </p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}