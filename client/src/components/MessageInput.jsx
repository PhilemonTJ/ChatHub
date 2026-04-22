import { useState, useRef, useEffect } from "react";
import { socket } from "../sockets/socket";
import api from "../api/axios";

const TYPING_STOP_MS = 2000;

function EmojiIcon() {
  return (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  );
}

function PaperclipIcon() {
  return (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M15.172 7l-6.586 6.586a2 2 0 102.828 2.828l6.414-6.586a4 4 0 00-5.656-5.656l-6.415 6.585a6 6 0 108.486 8.486L20.5 13" />
    </svg>
  );
}

function SendIcon() {
  return (
    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
    </svg>
  );
}

export default function MessageInput({
  onSend,
  disabled,
  roomId,
  readOnlyReason = "",
}) {
  const [text, setText] = useState("");
  const [uploadBusy, setUploadBusy] = useState(false);
  const [preview, setPreview] = useState(null);
  const stopTimerRef = useRef(null);
  const fileInputRef = useRef(null);
  const previewObjectUrlRef = useRef(null);

  const clearStopTimer = () => {
    if (stopTimerRef.current) {
      clearTimeout(stopTimerRef.current);
      stopTimerRef.current = null;
    }
  };

  const scheduleStopTyping = () => {
    clearStopTimer();
    if (!roomId) return;
    stopTimerRef.current = setTimeout(() => {
      socket.emit("stop_typing", roomId);
      stopTimerRef.current = null;
    }, TYPING_STOP_MS);
  };

  useEffect(() => {
    return () => {
      clearStopTimer();
      if (roomId) socket.emit("stop_typing", roomId);
    };
  }, [roomId]);

  useEffect(() => {
    return () => {
      if (previewObjectUrlRef.current) {
        URL.revokeObjectURL(previewObjectUrlRef.current);
        previewObjectUrlRef.current = null;
      }
    };
  }, []);

  const uploadFile = async (file) => {
    if (!roomId || !file || disabled) return;
    clearStopTimer();
    if (roomId) socket.emit("stop_typing", roomId);

    const objectUrl = URL.createObjectURL(file);
    previewObjectUrlRef.current = objectUrl;
    const isImage = file.type.startsWith("image/");
    setPreview({ objectUrl, name: file.name, isImage });

    const fd = new FormData();
    fd.append("file", file);
    fd.append("roomId", roomId);
    fd.append("content", text.trim());

    setUploadBusy(true);
    try {
      await api.post("upload", fd);
      setText("");
    } catch (e) {
      window.alert(e.response?.data?.error || e.message || "Upload failed");
    } finally {
      setUploadBusy(false);
      URL.revokeObjectURL(objectUrl);
      previewObjectUrlRef.current = null;
      setPreview(null);
    }
  };

  const send = () => {
    clearStopTimer();
    if (roomId) socket.emit("stop_typing", roomId);
    if (disabled || !text.trim()) return;
    onSend(text);
    setText("");
  };

  const onChange = (e) => {
    const v = e.target.value;
    setText(v);
    if (disabled || !roomId) return;
    if (v.length > 0) {
      socket.emit("typing", roomId);
      scheduleStopTyping();
    } else {
      clearStopTimer();
      socket.emit("stop_typing", roomId);
    }
  };

  const onPaste = (e) => {
    const files = e.clipboardData?.files;
    if (!files?.length || disabled || !roomId || uploadBusy) return;
    const file = files[0];
    if (!file) return;
    e.preventDefault();
    uploadFile(file);
  };

  const onPickFile = (e) => {
    const f = e.target.files?.[0];
    e.target.value = "";
    if (f) uploadFile(f);
  };

  const canSend = !disabled && !uploadBusy && text.trim().length > 0;

  return (
    <div className="border-t border-gray-200 bg-white shrink-0">
      {/* File preview bar */}
      {preview ? (
        <div className="flex items-center gap-3 border-b border-gray-100 bg-gray-50 px-4 py-2.5">
          {preview.isImage ? (
            <img
              src={preview.objectUrl}
              alt=""
              className="max-h-20 max-w-40 shrink-0 rounded-lg border border-gray-200 object-contain bg-white"
            />
          ) : (
            <div className="flex items-center gap-2.5 bg-white border border-gray-200 rounded-xl px-3 py-2 shadow-sm">
              <div className="w-7 h-7 rounded-lg bg-red-50 flex items-center justify-center shrink-0">
                <span className="text-red-500 text-sm leading-none">📄</span>
              </div>
              <span className="text-xs text-gray-600 max-w-36 truncate font-medium">
                {preview.name}
              </span>
            </div>
          )}
          <div className="flex-1 min-w-0">
            <p className="text-xs font-medium text-gray-700 truncate">{preview.name}</p>
            {uploadBusy && (
              <p className="text-xs text-gray-400 mt-0.5 flex items-center gap-1">
                <span className="inline-block w-3 h-3 rounded-full border border-gray-300 border-t-blue-500 animate-spin" />
                Uploading...
              </p>
            )}
          </div>
        </div>
      ) : null}

      {/* Input row */}
      <div className="flex items-end gap-2 px-4 py-3">
        <input
          ref={fileInputRef}
          type="file"
          className="hidden"
          accept="*/*"
          onChange={onPickFile}
        />

        {/* Emoji */}
        <button
          type="button"
          title="Add emoji"
          disabled={disabled || uploadBusy}
          className="shrink-0 text-gray-400 hover:text-gray-600 p-1.5 rounded-lg hover:bg-gray-100 transition disabled:opacity-40"
        >
          <EmojiIcon />
        </button>

        {/* Attach file */}
        <button
          type="button"
          title="Attach file"
          disabled={disabled || uploadBusy}
          className="shrink-0 text-gray-400 hover:text-gray-600 p-1.5 rounded-lg hover:bg-gray-100 transition disabled:opacity-40"
          onClick={() => fileInputRef.current?.click()}
        >
          <PaperclipIcon />
        </button>

        {/* Text area */}
        <textarea
          className="flex-1 min-h-[42px] max-h-32 bg-gray-100 border-0 rounded-xl px-4 py-2.5 text-sm text-gray-800 placeholder-gray-400 resize-none focus:outline-none focus:ring-2 focus:ring-blue-500/25 focus:bg-white transition disabled:opacity-50 leading-relaxed"
          value={text}
          disabled={disabled || uploadBusy}
          onChange={onChange}
          onPaste={onPaste}
          placeholder={
            disabled
              ? readOnlyReason || "Select a room first"
              : "Type your message..."
          }
          rows={1}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault();
              send();
            }
          }}
          onBlur={() => {
            clearStopTimer();
            if (roomId) socket.emit("stop_typing", roomId);
          }}
        />

        {/* Send button */}
        <button
          type="button"
          className="shrink-0 bg-blue-600 hover:bg-blue-500 active:bg-blue-700 text-white px-4 h-[42px] rounded-xl text-sm font-medium transition disabled:opacity-40 disabled:cursor-not-allowed flex items-center gap-1.5"
          disabled={!canSend}
          onClick={send}
        >
          {uploadBusy ? (
            <span className="inline-block w-4 h-4 rounded-full border-2 border-white/30 border-t-white animate-spin" />
          ) : (
            <>
              <SendIcon />
              <span>Send</span>
            </>
          )}
        </button>
      </div>

      <p className="px-4 pb-2.5 text-[10px] text-gray-400">
        Shift+Enter for new line · Max 20 MB per file · Paste images from clipboard
      </p>
    </div>
  );
}
