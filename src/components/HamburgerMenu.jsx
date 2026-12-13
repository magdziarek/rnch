import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toDateKey } from "../dates.js";

export default function HamburgerMenu({ date = new Date() }) {
  const navigate = useNavigate();
  const items = [
    { label: "Download report" },
    {
      label: "Calendar",
      onSelect: () => navigate(`/calendar?date=${toDateKey(date)}`),
    },
    { label: "Configure task", onSelect: () => navigate("/projects/new") },
    { label: "Log out" },
  ];
  const [open, setOpen] = useState(false);
  const root = useRef(null);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e) => {
      if (!root.current?.contains(e.target)) setOpen(false);
    };
    const onKeyDown = (e) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <div className="menu" ref={root}>
      <button
        type="button"
        className="menu-toggle"
        aria-label="Menu"
        aria-expanded={open}
        aria-haspopup="menu"
        onClick={() => setOpen((o) => !o)}
      >
        <span />
        <span />
        <span />
      </button>

      {open && (
        <ul className="menu-list" role="menu">
          {items.map(({ label, onSelect }) => (
            <li key={label} role="none">
              <button
                type="button"
                role="menuitem"
                className="menu-item"
                onClick={() => {
                  setOpen(false);
                  onSelect?.();
                }}
              >
                {label}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
