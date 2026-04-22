import { useState } from "react";
import { getPublicOrigin } from "../config";
import { isProbablyImage } from "../utils/attachmentPreview";
import { formatMessageTime } from "../utils/messageTime";

function readBySomeoneElse(msg) {
  const reads = msg.reads ?? [];
  return reads.some((r) => r.userId !== msg.senderId);
}

const AVATAR_COLORS = [
  "from-blue-500 to-blue-600",
  "from-violet-500 to-purple-600",
  "from-emerald-500 to-teal-600",
  "from-rose-500 to-pink-600",
  "from-amber-500 to-orange-600",
  "from-cyan-500 to-sky-600",
];

function getAvatarColor(name) {
  let hash = 0;
  for (let i = 0; i < (name || "").length; i++) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash);
  }
  return AVATAR_COLORS[Math.abs(hash) % AVATAR_COLORS.length];
}

function Avatar({ name, mine }) {
  const initials = (name || "?")[0].toUpperCase();
  const gradient = mine ? "from-blue-600 to-blue-700" : getAvatarColor(name);
  return (
    <div
      className={`w-9 h-9 rounded-full flex items-center justify-center text-xs font-semibold text-white shrink-0 bg-linear-to-br ${gradient} shadow-sm`}
    >
      {initials}
    </div>
  );
}

export default function Message({
  msg,
  currentUserId,
  onEdit,
  onDelete,
  roomOwnerId,
  roomFrozen,
}) {
  const label = msg.sender?.username || msg.senderName || "Deleted user";
  const mine = Boolean(currentUserId && msg.senderId === currentUserId);
  const canDelete =
    !roomFrozen && (mine || (currentUserId && roomOwnerId === currentUserId));
  const canEdit = !roomFrozen && mine && !msg.deletedAt;

  const fileHref = msg.fileUrl
    ? msg.fileUrl.startsWith("http")
      ? msg.fileUrl
      : `${getPublicOrigin()}${msg.fileUrl}`
    : null;

  const showImage = fileHref && isProbablyImage(msg.fileName, msg.fileUrl || "");
  const [imgBroken, setImgBroken] = useState(false);

  const readOthers = readBySomeoneElse(msg);
  const timeStr = formatMessageTime(msg.createdAt);
  const wasEdited = Boolean(msg.editedAt && !msg.deletedAt);
  const displayName = mine ? "You" : label;

  return (
    <div className="flex gap-3 px-2 py-1 rounded-xl hover:bg-gray-100/70 group transition-colors">
      <Avatar name={displayName} mine={mine} />

      <div className="flex-1 min-w-0 py-0.5">
        {/* Name + timestamp row */}
        <div className="flex items-baseline gap-2 mb-1">
          <span
            className={`text-sm font-semibold leading-none ${
              mine ? "text-blue-600" : "text-gray-900"
            }`}
          >
            {displayName}
          </span>
          <time className="text-[11px] text-gray-400 leading-none">{timeStr}</time>
          {wasEdited && (
            <span className="text-[10px] text-gray-400 italic">(edited)</span>
          )}
          {mine && (
            <span
              className="text-[11px] text-gray-400 ml-auto leading-none"
              title={readOthers ? "Read" : "Delivered"}
            >
              {readOthers ? (
                <span className="text-blue-500">✓✓</span>
              ) : (
                <span>✓</span>
              )}
            </span>
          )}
        </div>

        {/* Message content */}
        {msg.deletedAt ? (
          <p className="text-sm italic text-gray-400 py-0.5">
            <span className="mr-1 opacity-60">🚫</span>
            This message was deleted
          </p>
        ) : msg.content ? (
          <p className="text-sm text-gray-800 whitespace-pre-wrap wrap-break-word leading-relaxed">
            {msg.content}
          </p>
        ) : null}

        {/* File/image attachment */}
        {fileHref && !msg.deletedAt ? (
          <div className="mt-2">
            {showImage && !imgBroken ? (
              <a
                href={fileHref}
                target="_blank"
                rel="noreferrer"
                title="Open full size"
              >
                <img
                  src={fileHref}
                  alt={msg.fileName || "Image"}
                  className="max-h-64 max-w-xs rounded-xl border border-gray-200 object-contain shadow-sm hover:shadow-md transition-shadow"
                  loading="lazy"
                  onError={() => setImgBroken(true)}
                />
              </a>
            ) : null}
            {(!showImage || imgBroken) && (
              <a
                href={fileHref}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-3 bg-white border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-700 hover:bg-gray-50 hover:border-gray-300 shadow-sm transition-all"
              >
                <div className="w-8 h-8 rounded-lg bg-red-50 flex items-center justify-center shrink-0">
                  <span className="text-red-500 text-base leading-none">📄</span>
                </div>
                <div className="min-w-0">
                  <p className="font-medium text-xs text-gray-800 truncate max-w-52">
                    {msg.fileName || "Attachment"}
                  </p>
                  <p className="text-[10px] text-gray-400 mt-0.5">Click to download</p>
                </div>
                <svg
                  className="w-4 h-4 text-gray-400 shrink-0"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                </svg>
              </a>
            )}
          </div>
        ) : null}

        {/* Edit / Delete actions — visible on hover */}
        {(canEdit || canDelete) && !msg.deletedAt ? (
          <div className="mt-1.5 hidden group-hover:flex items-center gap-3 text-xs">
            {canEdit ? (
              <button
                type="button"
                className="text-gray-400 hover:text-blue-600 transition font-medium"
                onClick={() => onEdit?.(msg.id, msg.content)}
              >
                Edit
              </button>
            ) : null}
            {canDelete ? (
              <button
                type="button"
                className="text-gray-400 hover:text-red-500 transition font-medium"
                onClick={() => onDelete?.(msg.id)}
              >
                Delete
              </button>
            ) : null}
          </div>
        ) : null}
      </div>
    </div>
  );
}
