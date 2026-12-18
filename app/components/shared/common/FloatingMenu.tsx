"use client";

import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

type FloatingMenuProps = {
  /** The element the menu is attached to (e.g. the button that opened it). */
  anchor: HTMLElement | null;
  open: boolean;
  onClose: () => void;
  /** Menu width in px (the menu is right-aligned to the anchor). */
  width?: number;
  className?: string;
  children: React.ReactNode;
};

const GAP = 4; // px between anchor and menu
const MARGIN = 8; // px kept from the viewport edges

/**
 * A dropdown rendered in a portal on document.body with fixed positioning, so
 * it floats above everything and is never clipped by a scrolling/overflow
 * container (e.g. a table wrapper). Opens below the anchor and flips above it
 * when there isn't room below. Follows the anchor on scroll/resize and closes
 * on outside click or Escape.
 */
export default function FloatingMenu({
  anchor,
  open,
  onClose,
  width = 140,
  className = "",
  children,
}: FloatingMenuProps) {
  const menuRef = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState<{ top: number; left: number } | null>(null);

  const reposition = useCallback(() => {
    if (!anchor || !menuRef.current) return;
    const rect = anchor.getBoundingClientRect();
    const menuHeight = menuRef.current.offsetHeight;
    const vw = window.innerWidth;
    const vh = window.innerHeight;

    // Below the anchor by default; flip above if it would overflow the bottom
    let top = rect.bottom + GAP;
    if (top + menuHeight > vh - MARGIN && rect.top - GAP - menuHeight >= MARGIN) {
      top = rect.top - GAP - menuHeight;
    }
    // Right-align to the anchor, kept inside the viewport
    let left = rect.right - width;
    left = Math.min(Math.max(left, MARGIN), vw - width - MARGIN);

    setPos({ top, left });
  }, [anchor, width]);

  // Measure and place before paint so the menu never flashes in the wrong spot
  useLayoutEffect(() => {
    if (open) reposition();
    else setPos(null);
  }, [open, reposition, children]);

  useEffect(() => {
    if (!open) return;
    const onScrollOrResize = () => reposition();
    const onPointerDown = (e: MouseEvent) => {
      const target = e.target as Node;
      if (menuRef.current?.contains(target) || anchor?.contains(target)) return;
      onClose();
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("scroll", onScrollOrResize, true); // capture: any scroll container
    window.addEventListener("resize", onScrollOrResize);
    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("scroll", onScrollOrResize, true);
      window.removeEventListener("resize", onScrollOrResize);
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open, reposition, onClose, anchor]);

  if (!open || !anchor || typeof document === "undefined") return null;

  return createPortal(
    <div
      ref={menuRef}
      role="menu"
      style={{
        position: "fixed",
        top: pos?.top ?? 0,
        left: pos?.left ?? 0,
        width,
        visibility: pos ? "visible" : "hidden", // hidden until measured
      }}
      className={`z-[1000] ${className}`}
    >
      {children}
    </div>,
    document.body
  );
}
