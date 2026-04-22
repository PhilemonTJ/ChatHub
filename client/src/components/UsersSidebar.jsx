import { useState } from "react";
import { toast } from "react-toastify";

function StatusDot({ status }) {
  const color =
    status === "online"
      ? "bg-emerald-500"
      : status === "afk"
        ? "bg-amber-400"
        : "bg-gray-300";
  const label =
    status === "online" ? "Online" : status === "afk" ? "AFK" : "Offline";
  return (
    <span
      title={label}
      className={`inline-block h-2 w-2 shrink-0 rounded-full ${color}`}
      aria-label={label}
    />
  );
}

function GlobeIcon() {
  return (
    <svg className="w-3.5 h-3.5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064" />
    </svg>
  );
}

function SearchIcon() {
  return (
    <svg className="w-3.5 h-3.5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
    </svg>
  );
}

function PlusIcon() {
  return (
    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
    </svg>
  );
}

function CogIcon() {
  return (
    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>
  );
}

const AVATAR_COLORS = [
  "bg-blue-500",
  "bg-violet-500",
  "bg-emerald-500",
  "bg-rose-500",
  "bg-amber-500",
  "bg-cyan-500",
];

function getAvatarBg(name) {
  let hash = 0;
  for (let i = 0; i < (name || "").length; i++) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash);
  }
  return AVATAR_COLORS[Math.abs(hash) % AVATAR_COLORS.length];
}

export default function UsersSidebar({
  users,
  currentUserId,
  loadError,
  onAddFriend,
  onBanUser,
  onMessageUser,
}) {
  const [search, setSearch] = useState("");

  const sorted = [...users].sort((a, b) => {
    const rank = (s) => (s === "online" ? 0 : s === "afk" ? 1 : 2);
    const d = rank(a.status) - rank(b.status);
    if (d !== 0) return d;
    return (a.username ?? "").localeCompare(b.username ?? "");
  });

  const filtered = sorted.filter(
    (u) => !search || u.username?.toLowerCase().includes(search.toLowerCase()),
  );

  const onlineCount = sorted.filter((u) => u.status === "online").length;
  const afkCount = sorted.filter((u) => u.status === "afk").length;

  return (
    <aside className="w-72 shrink-0 bg-white border-l border-gray-200 flex flex-col h-full">
      {/* Header */}
      <div className="px-4 pt-4 pb-3 border-b border-gray-100 shrink-0">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-semibold text-gray-900">Room Info</h2>
        </div>

        <div className="flex items-center gap-1.5 mt-2">
          <GlobeIcon />
          <span className="text-xs text-gray-500">Public Room</span>
        </div>

        {loadError && (
          <div className="mt-2 rounded-lg bg-amber-50 border border-amber-100 px-3 py-2">
            <p className="text-[11px] text-amber-700 leading-snug">{loadError}</p>
          </div>
        )}
      </div>

      {/* Members section */}
      <div className="px-4 py-3 border-b border-gray-100 shrink-0">
        <div className="flex items-center justify-between mb-2.5">
          <h3 className="text-xs font-semibold text-gray-700">
            Members ({users.length})
          </h3>
          <div className="flex items-center gap-2.5 text-[10px] text-gray-400">
            <span className="flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 inline-block" />
              {onlineCount} online
            </span>
            {afkCount > 0 && (
              <span className="flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-400 inline-block" />
                {afkCount} afk
              </span>
            )}
          </div>
        </div>

        {/* Search */}
        <div className="relative">
          <div className="absolute left-2.5 top-1/2 -translate-y-1/2">
            <SearchIcon />
          </div>
          <input
            className="w-full bg-gray-100 rounded-lg pl-8 pr-3 py-1.5 text-xs placeholder-gray-400 text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:bg-white transition"
            placeholder="Search members..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      {/* User list */}
      <ul className="flex-1 overflow-y-auto p-3 space-y-0.5">
        {filtered.length === 0 && !loadError ? (
          <li className="py-8 text-center text-xs text-gray-400">No members found</li>
        ) : null}

        {filtered.map((u) => {
          const avatarBg = u.id === currentUserId ? "bg-blue-600" : getAvatarBg(u.username);
          return (
            <li key={u.id}>
              <div
                className={`rounded-xl px-3 py-2.5 transition ${
                  u.id === currentUserId ? "bg-blue-50" : "hover:bg-gray-50"
                }`}
              >
                {/* Avatar + name row */}
                <div className="flex items-center gap-2.5">
                  <div className="relative shrink-0">
                    <div
                      className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-semibold text-white ${avatarBg}`}
                    >
                      {(u.username || "?")[0].toUpperCase()}
                    </div>
                    {/* Status badge on avatar */}
                    <span
                      className={`absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full border-2 border-white ${
                        u.status === "online"
                          ? "bg-emerald-500"
                          : u.status === "afk"
                            ? "bg-amber-400"
                            : "bg-gray-300"
                      }`}
                    />
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-1.5">
                      <span className="text-sm font-medium text-gray-800 truncate">
                        {u.username}
                      </span>
                      {u.id === currentUserId && (
                        <span className="text-[10px] text-blue-500 font-normal shrink-0">
                          (you)
                        </span>
                      )}
                    </div>
                    <div className="text-[10px] text-gray-400 capitalize flex items-center gap-1 mt-0.5">
                      <StatusDot status={u.status} />
                      {u.status}
                    </div>
                  </div>
                </div>

                {/* Action buttons */}
                {u.id !== currentUserId && (
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    <button
                      type="button"
                      className="rounded-lg bg-blue-600 hover:bg-blue-500 px-2.5 py-1 text-[11px] text-white font-medium transition disabled:opacity-40"
                      disabled={u.isBlocked}
                      onClick={() => {
                        onMessageUser(u.id);
                        toast.info(`Opening chat with ${u.username}`);
                      }}
                    >
                      Message
                    </button>
                    <button
                      type="button"
                      className="rounded-lg bg-gray-100 hover:bg-gray-200 px-2.5 py-1 text-[11px] text-gray-700 font-medium transition disabled:opacity-40"
                      disabled={
                        u.isBlocked ||
                        u.isFriend ||
                        u.hasPendingRequestToThem ||
                        u.hasPendingRequestFromThem
                      }
                      onClick={() => onAddFriend(u.username, "")}
                    >
                      {u.isFriend
                        ? "Friend ✓"
                        : u.hasPendingRequestToThem
                          ? "Requested"
                          : u.hasPendingRequestFromThem
                            ? "Reply?"
                            : "Add Friend"}
                    </button>
                    <button
                      type="button"
                      className="rounded-lg bg-red-50 hover:bg-red-100 px-2.5 py-1 text-[11px] text-red-600 font-medium transition disabled:opacity-40"
                      disabled={u.isBlocked}
                      onClick={() => {
                        onBanUser(u.id);
                        toast.error(`${u.username} has been blocked`);
                      }}
                    >
                      {u.isBlocked ? "Blocked" : "Ban"}
                    </button>
                  </div>
                )}
              </div>
            </li>
          );
        })}
      </ul>

      {/* Bottom action buttons */}
      <div className="px-4 py-3 border-t border-gray-100 space-y-2 shrink-0">
        <button className="w-full flex items-center justify-center gap-2 border border-gray-200 hover:bg-gray-50 text-sm text-gray-700 font-medium py-2 rounded-xl transition">
          <PlusIcon />
          Invite User
        </button>
        <button className="w-full flex items-center justify-center gap-2 border border-gray-200 hover:bg-gray-50 text-sm text-gray-700 font-medium py-2 rounded-xl transition">
          <CogIcon />
          Manage Room
        </button>
      </div>
    </aside>
  );
}
