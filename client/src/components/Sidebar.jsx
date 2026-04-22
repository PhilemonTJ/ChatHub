import { useMemo, useState } from "react";
import { toast } from "react-toastify";

function ChevronDown({ open }) {
  return (
    <svg
      className={`w-3 h-3 transition-transform duration-200 ${open ? "" : "-rotate-90"}`}
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={2.5}
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
    </svg>
  );
}

function PlusIcon({ size = 4 }) {
  return (
    <svg className={`w-${size} h-${size}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
    </svg>
  );
}

function MessageCircleIcon() {
  return (
    <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
    </svg>
  );
}

function XIcon() {
  return (
    <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
    </svg>
  );
}

function LockIcon() {
  return (
    <svg className="w-3 h-3 text-gray-500 shrink-0" fill="currentColor" viewBox="0 0 24 24">
      <path d="M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zm-6 9c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm3.1-9H8.9V6c0-1.71 1.39-3.1 3.1-3.1 1.71 0 3.1 1.39 3.1 3.1v2z" />
    </svg>
  );
}

function DotsIcon() {
  return (
    <svg className="w-4 h-4 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h.01M12 12h.01M19 12h.01" />
    </svg>
  );
}

export default function Sidebar({
  rooms,
  onJoinRoom,
  onCreateRoom,
  onJoinById,
  currentUser,
  contacts,
  onSignOut,
  onChangePassword,
  onDeleteAccount,
  onOpenDirectMessage,
  onRespondToRequest,
  onRemoveFriend,
  banner,
  activeRoomId,
}) {
  const [newName, setNewName] = useState("");
  const [joinId, setJoinId] = useState("");
  const [showCreate, setShowCreate] = useState(false);
  const [showJoin, setShowJoin] = useState(false);
  const [publicExpanded, setPublicExpanded] = useState(true);
  const [privateExpanded, setPrivateExpanded] = useState(true);
  const [contactsExpanded, setContactsExpanded] = useState(true);
  const [requestsExpanded, setRequestsExpanded] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [showUserMenu, setShowUserMenu] = useState(false);

  const grouped = useMemo(
    () => ({
      groupRooms: rooms.filter((r) => !r.isDirect),
      directRooms: rooms.filter((r) => r.isDirect),
    }),
    [rooms],
  );

  const filteredGroupRooms = grouped.groupRooms.filter(
    (r) => !searchTerm || r.displayName?.toLowerCase().includes(searchTerm.toLowerCase()),
  );
  const filteredDirectRooms = grouped.directRooms.filter(
    (r) => !searchTerm || r.displayName?.toLowerCase().includes(searchTerm.toLowerCase()),
  );
  const filteredFriends =
    contacts.friends?.filter(
      (f) => !searchTerm || f.username?.toLowerCase().includes(searchTerm.toLowerCase()),
    ) || [];

  return (
    <div className="w-64 bg-[#1a1d27] text-white flex flex-col shrink-0 h-full select-none">
      {/* Logo */}
      <div className="px-4 py-4 flex items-center gap-2.5 shrink-0 border-b border-white/5">
        <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center shrink-0 shadow-sm">
          <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 24 24">
            <path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm-2 12H6v-2h12v2zm0-3H6V9h12v2zm0-3H6V6h12v2z" />
          </svg>
        </div>
        <span className="font-bold text-[15px] tracking-tight text-white">ChatHub</span>
      </div>

      {/* Search */}
      <div className="px-3 pt-3 pb-2 shrink-0">
        <div className="relative">
          <svg
            className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-gray-500"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <input
            className="w-full bg-white/5 border border-white/8 rounded-lg pl-8 pr-3 py-2 text-xs placeholder-gray-500 text-gray-300 focus:outline-none focus:border-blue-500/40 focus:bg-white/8 transition"
            placeholder="Search rooms or contacts..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      {banner ? (
        <div className="mx-3 mb-2 rounded-lg bg-emerald-500/15 border border-emerald-500/20 px-3 py-2 text-xs text-emerald-300 shrink-0">
          {banner}
        </div>
      ) : null}

      {/* Scrollable content */}
      <div className="flex-1 min-h-0 overflow-y-auto px-2 pb-2">
        {/* Rooms header */}
        <div className="flex items-center justify-between px-2 pt-2 pb-1">
          <span className="text-[10px] font-semibold uppercase tracking-widest text-gray-500">Rooms</span>
          <button
            className="w-5 h-5 rounded bg-white/10 hover:bg-white/20 flex items-center justify-center text-gray-400 hover:text-white transition"
            onClick={() => setShowCreate(!showCreate)}
            title="Create room"
          >
            <PlusIcon size={3} />
          </button>
        </div>

        {/* Create room form */}
        {showCreate && (
          <div className="px-2 pb-2">
            <div className="flex gap-1">
              <input
                className="flex-1 bg-white/5 border border-white/10 rounded-lg px-2.5 py-1.5 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-blue-500/40"
                placeholder="Room name"
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    onCreateRoom(newName);
                    setNewName("");
                    setShowCreate(false);
                  }
                }}
              />
              <button
                className="bg-blue-600 hover:bg-blue-500 px-2.5 py-1.5 rounded-lg text-xs font-medium transition"
                onClick={() => {
                  onCreateRoom(newName);
                  setNewName("");
                  setShowCreate(false);
                }}
              >
                Add
              </button>
            </div>
          </div>
        )}

        {/* Public Rooms */}
        <button
          className="w-full flex items-center gap-1.5 px-2 py-1 text-gray-500 hover:text-gray-300 transition rounded"
          onClick={() => setPublicExpanded(!publicExpanded)}
        >
          <ChevronDown open={publicExpanded} />
          <span className="text-[10px] font-semibold uppercase tracking-wider">Public Rooms</span>
        </button>

        {publicExpanded && (
          <div className="space-y-0.5 mb-1">
            {filteredGroupRooms.map((room) => (
              <button
                key={room.id}
                onClick={() => {
                  onJoinRoom(room.id);
                  toast.info(`Joining ${room.displayName}`);
                }}
                className={`w-full flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm transition ${
                  activeRoomId === room.id
                    ? "bg-white/15 text-white"
                    : "text-gray-400 hover:bg-white/8 hover:text-gray-200"
                }`}
              >
                <span className="text-gray-500 font-medium text-base leading-none">#</span>
                <span className="flex-1 text-left truncate">{room.displayName}</span>
              </button>
            ))}
            {filteredGroupRooms.length === 0 && (
              <p className="px-3 py-1 text-xs text-gray-600">No public rooms</p>
            )}
          </div>
        )}

        {/* Private Rooms */}
        <button
          className="w-full flex items-center gap-1.5 px-2 py-1 mt-1 text-gray-500 hover:text-gray-300 transition rounded"
          onClick={() => setPrivateExpanded(!privateExpanded)}
        >
          <ChevronDown open={privateExpanded} />
          <span className="text-[10px] font-semibold uppercase tracking-wider">Private Rooms</span>
        </button>

        {privateExpanded && (
          <div className="space-y-0.5 mb-1">
            {filteredDirectRooms.map((room) => (
              <button
                key={room.id}
                onClick={() => {
                  onJoinRoom(room.id);
                  toast.info(`Opening ${room.displayName}`);
                }}
                className={`w-full flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm transition ${
                  activeRoomId === room.id
                    ? "bg-white/15 text-white"
                    : "text-gray-400 hover:bg-white/8 hover:text-gray-200"
                }`}
              >
                <LockIcon />
                <span className="flex-1 text-left truncate">{room.displayName}</span>
                {room.isFrozen && (
                  <span className="text-[9px] text-amber-400/80 shrink-0">R/O</span>
                )}
              </button>
            ))}
            {filteredDirectRooms.length === 0 && (
              <p className="px-3 py-1 text-xs text-gray-600">
                Start one from Contacts or Members.
              </p>
            )}

            {/* Join by ID toggle */}
            <div className="px-2 pt-1">
              <button
                className="text-[10px] text-gray-600 hover:text-gray-400 flex items-center gap-1 transition"
                onClick={() => setShowJoin(!showJoin)}
              >
                <ChevronDown open={showJoin} />
                <span>Join by room ID</span>
              </button>
              {showJoin && (
                <div className="mt-1.5 flex gap-1">
                  <input
                    className="flex-1 bg-white/5 border border-white/10 rounded-lg px-2.5 py-1.5 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-blue-500/40"
                    placeholder="Room UUID"
                    value={joinId}
                    onChange={(e) => setJoinId(e.target.value)}
                  />
                  <button
                    className="bg-emerald-700 hover:bg-emerald-600 px-2.5 rounded-lg text-xs font-medium transition"
                    onClick={() => {
                      onJoinById(joinId);
                      setJoinId("");
                      setShowJoin(false);
                    }}
                  >
                    Join
                  </button>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Contacts */}
        <div className="border-t border-white/5 mt-2 pt-2">
          <div className="flex items-center justify-between px-2 py-1">
            <button
              className="flex items-center gap-1.5 text-gray-500 hover:text-gray-300 transition"
              onClick={() => setContactsExpanded(!contactsExpanded)}
            >
              <ChevronDown open={contactsExpanded} />
              <span className="text-[10px] font-semibold uppercase tracking-wider">Contacts</span>
            </button>
          </div>

          {contactsExpanded && (
            <>
              {/* Incoming friend requests */}
              {contacts.incomingRequests?.length > 0 && (
                <div className="mb-2">
                  <button
                    className="w-full flex items-center gap-1.5 px-3 py-1 text-gray-600 hover:text-gray-400 text-[10px] font-medium uppercase tracking-wider transition"
                    onClick={() => setRequestsExpanded(!requestsExpanded)}
                  >
                    <ChevronDown open={requestsExpanded} />
                    Requests ({contacts.incomingRequests.length})
                  </button>
                  {requestsExpanded &&
                    contacts.incomingRequests.map((req) => (
                      <div
                        key={req.id}
                        className="mx-2 mb-1 rounded-xl bg-white/5 border border-white/8 px-3 py-2.5"
                      >
                        <p className="text-xs font-semibold text-white">{req.user.username}</p>
                        {req.message && (
                          <p className="text-[10px] text-gray-500 mt-0.5 truncate">{req.message}</p>
                        )}
                        <div className="mt-2 flex gap-1.5">
                          <button
                            className="rounded-lg bg-emerald-600 hover:bg-emerald-500 px-3 py-1 text-[11px] text-white font-medium transition"
                            onClick={() => {
                              onRespondToRequest(req.id, "accept");
                              toast.success("Friend request accepted");
                            }}
                          >
                            Accept
                          </button>
                          <button
                            className="rounded-lg bg-white/10 hover:bg-white/15 px-3 py-1 text-[11px] text-gray-300 transition"
                            onClick={() => onRespondToRequest(req.id, "decline")}
                          >
                            Decline
                          </button>
                        </div>
                      </div>
                    ))}
                </div>
              )}

              {/* Friends list */}
              <div className="space-y-0.5">
                {filteredFriends.length === 0 && (
                  <p className="px-3 py-1 text-xs text-gray-600">No contacts yet.</p>
                )}
                {filteredFriends.map((friend) => (
                  <div
                    key={friend.id}
                    className="flex items-center gap-2 px-3 py-1.5 rounded-lg hover:bg-white/8 group transition cursor-default"
                  >
                    <div className="w-7 h-7 rounded-full bg-linear-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-[11px] font-semibold text-white shrink-0">
                      {friend.username[0].toUpperCase()}
                    </div>
                    <span className="flex-1 truncate text-sm text-gray-300">{friend.username}</span>
                    <div className="hidden group-hover:flex items-center gap-0.5 shrink-0">
                      <button
                        className="w-6 h-6 rounded-md hover:bg-white/15 flex items-center justify-center text-gray-400 hover:text-blue-400 transition"
                        title="Message"
                        onClick={() => onOpenDirectMessage(friend.id)}
                      >
                        <MessageCircleIcon />
                      </button>
                      <button
                        className="w-6 h-6 rounded-md hover:bg-white/15 flex items-center justify-center text-gray-400 hover:text-red-400 transition"
                        title="Remove"
                        onClick={() => onRemoveFriend(friend.id)}
                      >
                        <XIcon />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      </div>

      {/* Bottom: Create Room + User profile */}
      <div className="shrink-0 border-t border-white/8 p-3">
        <button
          className="w-full bg-blue-600 hover:bg-blue-500 active:bg-blue-700 text-white text-sm font-medium py-2 rounded-xl flex items-center justify-center gap-1.5 transition mb-3 shadow-sm"
          onClick={() => setShowCreate(!showCreate)}
        >
          <PlusIcon />
          Create Room
        </button>

        {/* User profile */}
        <div className="relative">
          <button
            className="w-full flex items-center gap-2.5 rounded-xl px-2.5 py-2 hover:bg-white/8 transition text-left"
            onClick={() => setShowUserMenu(!showUserMenu)}
          >
            <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center text-sm font-semibold shrink-0 text-white shadow-sm">
              {(currentUser?.username || "?")[0].toUpperCase()}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-white truncate leading-tight">
                {currentUser?.username || "Loading..."}
              </p>
              <p className="text-[10px] text-gray-500 truncate leading-tight">
                {currentUser?.email || " "}
              </p>
            </div>
            <DotsIcon />
          </button>

          {showUserMenu && (
            <div className="absolute bottom-full left-0 right-0 mb-1 bg-[#252936] border border-white/10 rounded-xl shadow-2xl overflow-hidden z-20">
              <button
                className="w-full text-left px-4 py-2.5 text-sm text-gray-300 hover:bg-white/8 transition"
                onClick={() => {
                  onChangePassword();
                  setShowUserMenu(false);
                }}
              >
                Change password
              </button>
              <button
                className="w-full text-left px-4 py-2.5 text-sm text-gray-300 hover:bg-white/8 transition"
                onClick={() => {
                  onSignOut();
                  setShowUserMenu(false);
                }}
              >
                Sign out
              </button>
              <div className="border-t border-white/8" />
              <button
                className="w-full text-left px-4 py-2.5 text-sm text-red-400 hover:bg-red-900/15 transition"
                onClick={() => {
                  onDeleteAccount();
                  setShowUserMenu(false);
                }}
              >
                Delete account
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
