import {
  Activity,
  Bot,
  Building2,
  CheckSquare,
  Compass,
  Database,
  GraduationCap,
  ShieldCheck,
  Users,
} from 'lucide-react';

export default function ProjectPreview({ type }) {
  if (type === 'carebridge') {
    return (
      <div className="relative flex h-44 w-full flex-col justify-between overflow-hidden border-b border-[#ded6c8] bg-gradient-to-br from-[#132a20] via-[#1b4332] to-[#0f1f18] p-5 text-[#f7f3ec] dark:border-[#2a332d]">
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#f7f3ec]/10 px-2.5 py-1 font-mono text-[10px] font-medium tracking-wider text-[#d8e6de] uppercase backdrop-blur-xs">
            <Activity className="h-3 w-3 text-[#74c69d]" />
            Multi-Agent Flow
          </span>
          <span className="font-mono text-[10px] text-[#e0a672]">FastAPI · AI</span>
        </div>

        <div className="grid grid-cols-3 items-center gap-2">
          <div className="rounded-lg border border-[#f7f3ec]/15 bg-[#f7f3ec]/7 p-2.5 backdrop-blur-xs">
            <Bot className="mb-1.5 h-4 w-4 text-[#95d5b2]" />
            <p className="text-[10px] font-semibold text-[#f7f3ec]">Discovery</p>
            <p className="text-[9px] text-[#c7d7cd]">Hospital match</p>
          </div>
          <div className="rounded-lg border border-[#e0a672]/40 bg-[#b4532a]/20 p-2.5 backdrop-blur-xs">
            <ShieldCheck className="mb-1.5 h-4 w-4 text-[#f0c097]" />
            <p className="text-[10px] font-semibold text-[#f7f3ec]">Verification</p>
            <p className="text-[9px] text-[#f3dfc9]">Resource check</p>
          </div>
          <div className="rounded-lg border border-[#f7f3ec]/15 bg-[#f7f3ec]/7 p-2.5 backdrop-blur-xs">
            <Building2 className="mb-1.5 h-4 w-4 text-[#b7e4c7]" />
            <p className="text-[10px] font-semibold text-[#f7f3ec]">Referral</p>
            <p className="text-[9px] text-[#c7d7cd]">Confirmed TX</p>
          </div>
        </div>
      </div>
    );
  }

  if (type === 'tripnest') {
    return (
      <div className="relative flex h-44 w-full flex-col justify-between overflow-hidden border-b border-[#ded6c8] bg-gradient-to-br from-[#23322f] via-[#1c2926] to-[#342a22] p-5 text-[#f7f3ec] dark:border-[#2a332d]">
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#f7f3ec]/10 px-2.5 py-1 font-mono text-[10px] font-medium tracking-wider text-[#e9decb] uppercase backdrop-blur-xs">
            <Compass className="h-3 w-3 text-[#e0a672]" />
            GraphQL Platform
          </span>
          <span className="font-mono text-[10px] text-[#95d5b2]">TS · MongoDB</span>
        </div>

        <div className="grid grid-cols-5 gap-2">
          <div className="col-span-3 rounded-lg border border-[#f7f3ec]/15 bg-[#f7f3ec]/8 p-3 backdrop-blur-xs">
            <div className="mb-2 flex items-center justify-between">
              <span className="text-[10px] font-semibold text-[#f7f3ec]">Tour Packages</span>
              <span className="rounded bg-[#e0a672]/25 px-1.5 py-0.5 font-mono text-[8px] text-[#f4d4b4]">
                QUERY
              </span>
            </div>
            <div className="space-y-1.5">
              <div className="h-2 w-full rounded-full bg-[#f7f3ec]/22" />
              <div className="h-2 w-3/4 rounded-full bg-[#f7f3ec]/16" />
              <div className="h-2 w-1/2 rounded-full bg-[#74c69d]/45" />
            </div>
          </div>
          <div className="col-span-2 flex flex-col justify-between rounded-lg border border-[#f7f3ec]/15 bg-[#f7f3ec]/6 p-3">
            <Database className="h-4 w-4 text-[#e0a672]" />
            <div>
              <p className="text-[10px] font-semibold text-[#f7f3ec]">Admin Console</p>
              <p className="text-[9px] text-[#d5ccbe]">Users · Bookings</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (type === 'takechance') {
    return (
      <div className="relative flex h-44 w-full flex-col justify-between overflow-hidden border-b border-[#ded6c8] bg-gradient-to-br from-[#3b261c] via-[#2b1d17] to-[#1d2821] p-5 text-[#f7f3ec] dark:border-[#2a332d]">
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#f7f3ec]/10 px-2.5 py-1 font-mono text-[10px] font-medium tracking-wider text-[#f3dfc9] uppercase backdrop-blur-xs">
            <GraduationCap className="h-3 w-3 text-[#e0a672]" />
            RBAC Portal
          </span>
          <span className="font-mono text-[10px] text-[#b7d3c2]">PostgreSQL</span>
        </div>

        <div className="space-y-2">
          <div className="grid grid-cols-3 gap-2">
            {['Student', 'College Admin', 'System Admin'].map((role, i) => (
              <div
                key={role}
                className={`rounded-lg border p-2 text-center ${
                  i === 0
                    ? 'border-[#e0a672]/45 bg-[#b4532a]/25'
                    : 'border-[#f7f3ec]/15 bg-[#f7f3ec]/6'
                }`}
              >
                <Users className="mx-auto mb-1 h-3.5 w-3.5 text-[#f0c097]" />
                <p className="truncate text-[9px] font-semibold text-[#f7f3ec]">{role}</p>
              </div>
            ))}
          </div>
          <div className="flex items-center justify-between rounded-lg border border-[#f7f3ec]/12 bg-[#f7f3ec]/6 px-3 py-1.5">
            <span className="text-[10px] text-[#e7dccb]">Verified Scholarships &amp; Guides</span>
            <span className="font-mono text-[9px] text-[#95d5b2]">3 Roles</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative flex h-44 w-full flex-col justify-between overflow-hidden border-b border-[#ded6c8] bg-gradient-to-br from-[#282622] via-[#1f2621] to-[#162920] p-5 text-[#f7f3ec] dark:border-[#2a332d]">
      <div className="flex items-center justify-between">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#f7f3ec]/10 px-2.5 py-1 font-mono text-[10px] font-medium tracking-wider text-[#e5ddd0] uppercase backdrop-blur-xs">
          <CheckSquare className="h-3 w-3 text-[#74c69d]" />
          Monthly Planner
        </span>
        <span className="font-mono text-[10px] text-[#e0a672]">MERN Stack</span>
      </div>

      <div className="rounded-lg border border-[#f7f3ec]/14 bg-[#f7f3ec]/7 p-3">
        <div className="mb-2 flex items-center justify-between border-b border-[#f7f3ec]/12 pb-1.5">
          <span className="font-mono text-[10px] font-medium text-[#e9decb]">DEC 2025</span>
          <span className="font-mono text-[9px] text-[#95d5b2]">Day-wise Checklist</span>
        </div>
        <div className="space-y-1.5">
          {[true, true, false].map((done, i) => (
            <div key={i} className="flex items-center gap-2">
              <span
                className={`h-2.5 w-2.5 rounded-xs border ${
                  done ? 'border-[#74c69d] bg-[#74c69d]/85' : 'border-[#f7f3ec]/35'
                }`}
              />
              <div className={`h-1.5 rounded-full ${done ? 'w-3/5 bg-[#f7f3ec]/35' : 'w-4/5 bg-[#f7f3ec]/22'}`} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
