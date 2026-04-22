import Message from "./Message";
import MessageInput from "./MessageInput";
import ChatLoader from "./ChatLoader";

function MembersIcon() {
  return (
    <svg className="w-[18px] h-[18px]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>
  );
}

function InfoIcon() {
  return (
    <svg className="w-[18px] h-[18px]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  );
}

function MoreIcon() {
  return (
    <svg className="w-[18px] h-[18px]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h.01M12 12h.01M19 12h.01M6 12a1 1 0 11-2 0 1 1 0 012 0zm7 0a1 1 0 11-2 0 1 1 0 012 0zm7 0a1 1 0 11-2 0 1 1 0 012 0z" />
    </svg>
  );
}

function ChatIcon() {
  return (
    <svg className="w-8 h-8 text-blue-400" fill="currentColor" viewBox="0 0 24 24">
      <path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2z" />
    </svg>
  );
}

export default function ChatWindow({
  room,
  messages,
  onSend,
  loading,
  typingText,
  currentUserId,
  onEditMessage,
  onDeleteMessage,
}) {
  const typingLine = typingText?.trim();

  return (
    <div className="flex flex-col flex-1 bg-gray-50 min-w-0 min-h-0">
      {/* Header */}
      <div className="px-5 py-3 border-b border-gray-200 bg-white shrink-0 flex items-center gap-3 shadow-sm">
        {room ? (
          <>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2">
                <h1 className="font-semibold text-gray-900 text-[15px] flex items-center gap-1">
                  {!room.isDirect && (
                    <span className="text-gray-400 font-normal mr-0.5">#</span>
                  )}
                  {room.displayName}
                </h1>
                <button
                  className="text-gray-300 hover:text-yellow-400 transition text-sm leading-none"
                  title="Bookmark"
                >
                  ☆
                </button>
                {room.isFrozen && (
                  <span className="rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-semibold text-amber-700 border border-amber-200">
                    Read only
                  </span>
                )}
              </div>
              <p className="text-xs text-gray-400 mt-0.5 truncate">
                {room.isDirect ? "Direct message" : (room.description || "No description")}
              </p>
            </div>

            <div className="flex items-center gap-0.5 text-gray-400 shrink-0">
              <button
                className="p-1.5 rounded-lg hover:bg-gray-100 hover:text-gray-600 transition"
                title="Members"
              >
                <MembersIcon />
              </button>
              <button
                className="p-1.5 rounded-lg hover:bg-gray-100 hover:text-gray-600 transition"
                title="Room info"
              >
                <InfoIcon />
              </button>
              <button
                className="p-1.5 rounded-lg hover:bg-gray-100 hover:text-gray-600 transition"
                title="More options"
              >
                <MoreIcon />
              </button>
            </div>
          </>
        ) : (
          <span className="text-sm text-gray-400">Select or create a room to start chatting</span>
        )}
      </div>

      {/* Messages area */}
      <div className="flex-1 min-h-0 overflow-y-auto px-3 py-4">
        {loading ? (
          <ChatLoader />
        ) : (
          <>
            {messages.map((m) => (
              <Message
                key={m.id}
                msg={m}
                currentUserId={currentUserId}
                onEdit={onEditMessage}
                onDelete={onDeleteMessage}
                roomOwnerId={room?.ownerId}
                roomFrozen={room?.isFrozen}
              />
            ))}

            {messages.length === 0 && room ? (
              <div className="flex flex-col items-center justify-center h-full text-center py-20">
                <div className="w-12 h-12 rounded-2xl bg-gray-100 flex items-center justify-center mb-3">
                  <svg className="w-6 h-6 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
                  </svg>
                </div>
                <p className="text-sm font-semibold text-gray-600">No messages yet</p>
                <p className="text-xs text-gray-400 mt-1">Be the first to say hello!</p>
              </div>
            ) : null}

            {!room ? (
              <div className="flex flex-col items-center justify-center h-full text-center py-20">
                <div className="w-16 h-16 rounded-2xl bg-blue-50 flex items-center justify-center mb-4 shadow-sm">
                  <ChatIcon />
                </div>
                <p className="text-base font-semibold text-gray-700">Welcome to ChatHub</p>
                <p className="text-sm text-gray-400 mt-1.5 max-w-xs leading-relaxed">
                  Select a room from the sidebar or create a new one to start chatting
                </p>
              </div>
            ) : null}
          </>
        )}
      </div>

      {typingLine && !loading ? (
        <div className="px-5 pb-1.5 text-xs italic text-gray-400 shrink-0">
          {typingLine}...
        </div>
      ) : null}

      <MessageInput
        disabled={!room || room.isFrozen}
        roomId={room?.id || ""}
        onSend={onSend}
        readOnlyReason={room?.isFrozen ? "This conversation is read only." : ""}
      />
    </div>
  );
}
