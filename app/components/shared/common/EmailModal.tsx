"use client";
import React, { useState } from "react";
import { X } from "lucide-react";
import Button from "./Button";

interface EmailModalProps {
  show: boolean;
  onClose: () => void;
  onSend: (subject: string, body: string) => void;
  defaultSubject: string;
  defaultBody: string;
}

const EmailModal: React.FC<EmailModalProps> = ({
  show,
  onClose,
  onSend,
  defaultSubject,
  defaultBody,
}) => {
  const [subject, setSubject] = useState(defaultSubject);
  const [body, setBody] = useState(defaultBody);
  const [isSending, setIsSending] = useState(false);

  if (!show) return null;

  return (
    <div className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center">
      <div className="bg-[#1e1e1e] text-white rounded-lg w-full max-w-lg p-6 shadow-xl">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-semibold">Edit & Send Email</h2>
          <button onClick={onClose}>
            <X className="w-5 h-5 text-gray-400 hover:text-white" />
          </button>
        </div>

        <div className="flex flex-col gap-3">
          <input
            type="text"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            placeholder="Email Subject"
            className="bg-[#2b2b2b] text-white rounded px-3 py-2 outline-none border border-gray-700"
          />
          <textarea
            rows={8}
            value={body}
            onChange={(e) => setBody(e.target.value)}
            placeholder="Write your message here..."
            className="bg-[#2b2b2b] text-white rounded px-3 py-2 outline-none border border-gray-700 resize-none"
          />
        </div>

        <div className="flex justify-end gap-3 mt-6">
          <Button
            onClick={onClose}
            className="bg-gray-700 hover:bg-gray-600 text-sm px-4 py-2 rounded"
          >
            Cancel
          </Button>

          <Button
            onClick={async () => {
              setIsSending(true);
              await onSend(subject, body);
              setIsSending(false);
            }}
            disabled={isSending}
            className={`bg-[#f15c36] hover:bg-[#ff6f4e] text-sm px-4 py-2 rounded ${
              isSending ? "opacity-50 cursor-not-allowed" : ""
            }`}
          >
            {isSending ? "Sending..." : "Send Email"}
          </Button>
        </div>
      </div>
    </div>
  );
};

export default EmailModal;
