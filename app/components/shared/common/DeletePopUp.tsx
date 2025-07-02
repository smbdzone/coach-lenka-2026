"use client";

import { useState } from "react";
import Button from "./Button";

type DeletePopUpProps = {
  showPopup: boolean;
  setShowPopup: (show: boolean) => void;
  setIsDeleteYes: (isYes: boolean) => void; // Optional prop for handling delete confirmation
  clientLength: number; // Optional prop to display the number of clients
  whichType?: string; // Optional prop to differentiate between types of deletions
};

export default function DeletePopUp({
  showPopup,
  setShowPopup,
  setIsDeleteYes,
  clientLength,
  whichType = "client", // Default to "client" if not provided
}: DeletePopUpProps) {
  const handleDelete = () => {
    // Your delete logic here

    setShowPopup(false);
    setIsDeleteYes(true); // Set delete confirmation to true
  };

  return (
    <div className="min-h-screen bg-[#191919] border-white flex items-center justify-center">
      <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
        <div className="bg-[#191919] border-white border px-8 py-4 rounded-lg shadow-md w-[270px] space-y-4">
          <h2 className="text-lg font-semibold text-center">Are you sure?</h2>
          <p className="text-sm text-white">
            Are you sure you want to delete these ({clientLength}) {whichType}s?
          </p>
          <div className="flex justify-center gap-2">
            <Button
              type="button"
              onClick={handleDelete}
              className="px-4 py-2 w-[85px] rounded  bg-[rgba(255,0,4,0.2)] border border-[rgba(255,0,4,1)] text-[rgba(255,0,4,1)]  text-sm"
            >
              Yes
            </Button>
            <Button
              type="button"
              onClick={() => setShowPopup(false)}
              className="px-4 py-2 rounded w-[85px]  bg-[rgba(142,142,142,0.2)] border border-[rgba(142,142,142,1)] text-[rgba(142,142,142,1)]  text-sm"
            >
              No
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
