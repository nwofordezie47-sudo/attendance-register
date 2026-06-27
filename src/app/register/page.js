"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

const WarningIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-3.5 h-3.5 shrink-0 inline">
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z" />
  </svg>
);

export default function Register() {
  const router = useRouter();
  const [mounted, setMounted] = useState(false);

  const [name, setName] = useState("");
  const [classSelection, setClassSelection] = useState("");
  const [customClass, setCustomClass] = useState("");
  const [time, setTime] = useState("");
  const [errors, setErrors] = useState({});

  useEffect(() => {
    setMounted(true);

    const now = new Date();
    const hours = String(now.getHours()).padStart(2, "0");
    const minutes = String(now.getMinutes()).padStart(2, "0");
    setTime(`${hours}:${minutes}`);
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();

    const newErrors = {};

    if (!name.trim()) {
      newErrors.name = "Full Name is required";
    }

    if (!classSelection) {
      newErrors.classSelection = "Please select a class";
    } else if (classSelection === "Other" && !customClass.trim()) {
      newErrors.customClass = "Please specify your custom class";
    }

    if (!time) {
      newErrors.time = "Time clocked in is required";
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    const className = classSelection === "Other" ? customClass.trim() : classSelection;

    const now = new Date();
    const formattedDate = now.toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });

    let uniqueId;
    if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
      uniqueId = crypto.randomUUID();
    } else {
      uniqueId = Date.now().toString(36) + Math.random().toString(36).substring(2, 9);
    }

    const newRecord = {
      id: uniqueId,
      name: name.trim(),
      className,
      time,
      date: formattedDate,
    };

    try {
      const existingData = localStorage.getItem("attendance_records");
      let recordsList = [];

      if (existingData) {
        const parsed = JSON.parse(existingData);
        if (Array.isArray(parsed)) {
          recordsList = parsed;
        }
      }

      recordsList.unshift(newRecord);
      localStorage.setItem("attendance_records", JSON.stringify(recordsList));

      router.push("/");
    } catch (err) {
      console.error("Failed to save record:", err);
      alert("Error saving record to local storage.");
    }
  };

  if (!mounted) {
    return (
      <div className="flex-1 flex items-center justify-center min-h-screen bg-[#101f35]">
        <div className="text-[#cbdde9]/60 text-lg animate-pulse">Loading form...</div>
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col items-center justify-center p-4 md:p-8 relative min-h-screen bg-[#101f35] bg-[radial-gradient(circle_at_top,_var(--tw-gradient-stops))] from-[#2872a1]/15 via-[#101f35] to-[#101f35]">

      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 md:w-96 md:h-96 bg-[#2872a1]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-60 h-60 bg-[#cbdde9]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="w-full max-w-md bg-[#182c47]/50 backdrop-blur-xl border border-[#2872a1]/30 rounded-2xl shadow-2xl p-6 md:p-8 relative z-10">
        <div className="mb-8 text-center">
          <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight text-white">
            Mark <span className="text-[#cbdde9] border-b-2 border-[#2872a1]">Attendance</span>
          </h1>
          <p className="text-sm text-[#cbdde9]/70 mt-3">
            Enter your details below to log your clock-in time.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">

          <div className="space-y-2">
            <label htmlFor="name" className="block text-xs font-bold text-[#cbdde9] uppercase tracking-wider">
              Full Name
            </label>
            <input
              type="text"
              id="name"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                if (errors.name) setErrors({ ...errors, name: "" });
              }}
              placeholder="e.g. John Doe"
              className={`w-full bg-[#0d1a2d]/80 border ${errors.name ? "border-red-500/80 focus:ring-red-500/20" : "border-[#2872a1]/40 focus:border-[#2872a1] focus:ring-[#2872a1]/20"
                } rounded-xl px-4 py-3 text-white placeholder-[#cbdde9]/40 focus:outline-none focus:ring-2 transition-all duration-200`}
              autoFocus
            />
            {errors.name && (
              <p className="text-red-400 text-xs mt-1.5 flex items-center gap-1.5 font-medium animate-fadeIn">
                <WarningIcon /> {errors.name}
              </p>
            )}
          </div>

          <div className="space-y-2">
            <label htmlFor="className" className="block text-xs font-bold text-[#cbdde9] uppercase tracking-wider">
              Class / Department
            </label>
            <select
              id="className"
              value={classSelection}
              onChange={(e) => {
                setClassSelection(e.target.value);
                if (errors.classSelection) setErrors({ ...errors, classSelection: "" });
              }}
              className={`w-full bg-[#0d1a2d]/80 border ${errors.classSelection ? "border-red-500/80 focus:ring-red-500/20" : "border-[#2872a1]/40 focus:border-[#2872a1] focus:ring-[#2872a1]/20"
                } rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 transition-all duration-200 appearance-none cursor-pointer`}
              style={{
                backgroundImage: `url("data:image/svg+xml;charset=UTF-8,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23cbdde9' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3e%3cpolyline points='6 9 12 15 18 9'%3e%3c/polyline%3e%3c/svg%3e")`,
                backgroundRepeat: 'no-repeat',
                backgroundPosition: 'right 1rem center',
                backgroundSize: '1.25em'
              }}
            >
              <option value="" disabled className="text-[#cbdde9]/40 bg-[#101f35]">-- Choose your class --</option>
              <option value="Grade 10" className="bg-[#101f35]">Grade 10</option>
              <option value="Grade 11" className="bg-[#101f35]">Grade 11</option>
              <option value="Grade 12" className="bg-[#101f35]">Grade 12</option>
              <option value="Level 4" className="bg-[#101f35]">Level 4</option>
              <option value="Dev-A" className="bg-[#101f35]">Dev-A</option>
              <option value="Dev-B" className="bg-[#101f35]">Dev-B</option>
              <option value="Other" className="bg-[#101f35]">Other (Type Custom...)</option>
            </select>
            {errors.classSelection && (
              <p className="text-red-400 text-xs mt-1.5 flex items-center gap-1.5 font-medium animate-fadeIn">
                <WarningIcon /> {errors.classSelection}
              </p>
            )}
          </div>

          {classSelection === "Other" && (
            <div className="space-y-2 pt-1 transition-all duration-300 ease-out animate-[fadeIn_0.3s_ease-out]">
              <label htmlFor="customClass" className="block text-xs font-bold text-[#cbdde9] uppercase tracking-wider">
                Specify Custom Class
              </label>
              <input
                type="text"
                id="customClass"
                value={customClass}
                onChange={(e) => {
                  setCustomClass(e.target.value);
                  if (errors.customClass) setErrors({ ...errors, customClass: "" });
                }}
                placeholder="e.g. Science Lab B"
                className={`w-full bg-[#0d1a2d]/80 border ${errors.customClass ? "border-red-500/80 focus:ring-red-500/20" : "border-[#2872a1]/40 focus:border-[#2872a1] focus:ring-[#2872a1]/20"
                  } rounded-xl px-4 py-3 text-white placeholder-[#cbdde9]/40 focus:outline-none focus:ring-2 transition-all duration-200`}
              />
              {errors.customClass && (
                <p className="text-red-400 text-xs mt-1.5 flex items-center gap-1.5 font-medium animate-fadeIn">
                  <WarningIcon /> {errors.customClass}
                </p>
              )}
            </div>
          )}

          <div className="space-y-2">
            <label htmlFor="time" className="block text-xs font-bold text-[#cbdde9] uppercase tracking-wider">
              Time Clocked In
            </label>
            <input
              type="time"
              id="time"
              value={time}
              onChange={(e) => {
                setTime(e.target.value);
                if (errors.time) setErrors({ ...errors, time: "" });
              }}
              className={`w-full bg-[#0d1a2d]/80 border ${errors.time ? "border-red-500/80 focus:ring-red-500/20" : "border-[#2872a1]/40 focus:border-[#2872a1] focus:ring-[#2872a1]/20"
                } rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 transition-all duration-200`}
            />
            {errors.time && (
              <p className="text-red-400 text-xs mt-1.5 flex items-center gap-1.5 font-medium animate-fadeIn">
                <WarningIcon /> {errors.time}
              </p>
            )}
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-3 pt-4">
            <Link
              href="/"
              className="order-2 sm:order-1 flex-1 flex items-center justify-center bg-[#182c47]/80 hover:bg-[#203a5d]/80 text-[#cbdde9] hover:text-white rounded-xl py-3 text-sm font-medium transition-all duration-200 border border-[#2872a1]/30 cursor-pointer"
            >
              Cancel
            </Link>
            <button
              type="submit"
              className="order-1 sm:order-2 flex-1 bg-[#2872a1] hover:bg-[#3685b8] text-white rounded-xl py-3 text-sm font-semibold transition-all duration-300 shadow-[0_0_20px_rgba(40,114,161,0.2)] hover:shadow-[0_0_25px_rgba(40,114,161,0.35)] active:scale-[0.98] cursor-pointer"
            >
              Submit Attendance
            </button>
          </div>

        </form>
      </div>

      {/* Styled fade animation styling */}
      <style jsx global>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(-8px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeIn {
          animation: fadeIn 0.3s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
      `}</style>

    </div>
  );
}
