"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

const SparklesIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-3.5 h-3.5 text-[#cbdde9]/90 shrink-0 inline-block">
    <path fillRule="evenodd" d="M9 4.5a.75.75 0 0 1 .721.544l.84 2.858a.75.75 0 0 0 .546.546l2.858.84a.75.75 0 0 1 0 1.442l-2.858.84a.75.75 0 0 0-.546.546l-.84 2.858a.75.75 0 0 1-1.442 0l-.84-2.858a.75.75 0 0 0-.546-.546l-2.858-.84a.75.75 0 0 1 0-1.442l2.858-.84a.75.75 0 0 0 .546-.546l.84-2.858A.75.75 0 0 1 9 4.5zM18.75 16.5a.75.75 0 0 0-1.442 0l-.213.722a.75.75 0 0 1-.546.546l-.722.213a.75.75 0 0 0 0 1.442l.722.213a.75.75 0 0 1 .546.546l.213.722a.75.75 0 0 0 1.442 0l.213-.722a.75.75 0 0 1 .546-.546l.722-.213a.75.75 0 0 0 0-1.442l-.722-.213a.75.75 0 0 1-.546-.546l-.213-.722z" clipRule="evenodd" />
  </svg>
);

export default function Home() {
  const [mounted, setMounted] = useState(false);
  const [records, setRecords] = useState([]);
  const [isCorrupted, setIsCorrupted] = useState(false);
  const [rawCorruptedData, setRawCorruptedData] = useState("");

  const [showClearConfirm, setShowClearConfirm] = useState(false);
  const [recordToDelete, setRecordToDelete] = useState(null);

  useEffect(() => {
    setMounted(true);
    loadRecords();
  }, []);

  const loadRecords = () => {
    try {
      const data = localStorage.getItem("attendance_records");
      if (data) {
        const parsed = JSON.parse(data);
        if (Array.isArray(parsed)) {
          setRecords(parsed);
          setIsCorrupted(false);
        } else {
          throw new Error("Local storage structure is not an array");
        }
      } else {
        setRecords([]);
      }
    } catch (err) {
      console.error("Failed to parse attendance records:", err);
      setIsCorrupted(true);
      setRawCorruptedData(localStorage.getItem("attendance_records") || "");
      setRecords([]);
    }
  };

  const handleDeleteRecord = (id) => {
    try {
      const updated = records.filter((rec) => rec.id !== id);
      localStorage.setItem("attendance_records", JSON.stringify(updated));
      setRecords(updated);
      setRecordToDelete(null);
    } catch (err) {
      console.error("Failed to delete record:", err);
    }
  };

  const handleClearAll = () => {
    try {
      localStorage.setItem("attendance_records", JSON.stringify([]));
      setRecords([]);
      setShowClearConfirm(false);
    } catch (err) {
      console.error("Failed to clear records:", err);
    }
  };

  const handleRecoverAndReset = () => {
    try {
      if (rawCorruptedData) {
        localStorage.setItem("attendance_records_backup", rawCorruptedData);
      }
      localStorage.setItem("attendance_records", JSON.stringify([]));
      setRecords([]);
      setIsCorrupted(false);
      setRawCorruptedData("");
      alert("A backup of the raw corrupted data has been saved to your local storage under 'attendance_records_backup', and the main register has been reset.");
    } catch (err) {
      console.error("Failed to reset storage:", err);
    }
  };

  if (!mounted) {
    return (
      <div className="flex-1 flex items-center justify-center min-h-screen bg-[#101f35]">
        <div className="text-[#cbdde9]/60 text-lg animate-pulse">Loading register...</div>
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col min-h-screen bg-[#101f35] bg-[radial-gradient(circle_at_top,_var(--tw-gradient-stops))] from-[#2872a1]/15 via-[#101f35] to-[#101f35] pb-20 relative">

      <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#2872a1]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-10 right-1/4 w-80 h-80 bg-[#cbdde9]/5 rounded-full blur-3xl pointer-events-none" />

      <main className="max-w-5xl w-full mx-auto px-4 md:px-8 pt-12 md:pt-20 z-10">

        <section className="text-center mb-16 md:mb-20 space-y-6 max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#182c47]/80 border border-[#2872a1]/40 text-xs font-bold text-[#cbdde9] tracking-wide uppercase animate-[fadeIn_0.5s_ease-out]">
            <SparklesIcon /> <span>Digital Attendance System</span>
          </div>

          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-white leading-tight">
            MY
            <span className="bg-gradient-to-r from-white via-[#cbdde9] to-[#2872a1] bg-clip-text text-transparent">Attendance</span>
          </h1>

          <p className="text-lg text-[#cbdde9]/85 leading-relaxed">
            A clean, premium, and lightning-fast portal to track daily attendance logs, clock-in timings, and digital registers.
          </p>

          <div className="pt-4 flex justify-center">
            <Link
              href="/register"
              className="px-8 py-4 bg-[#2872a1] hover:bg-[#3685b8] text-white font-bold rounded-2xl shadow-[0_0_30px_rgba(40,114,161,0.25)] hover:shadow-[0_0_35px_rgba(40,114,161,0.45)] transition-all duration-300 hover:scale-[1.03] active:scale-[0.98] inline-flex items-center gap-2 cursor-pointer"
            >
              <span>Mark Attendance</span>
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-5 h-5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
              </svg>
            </Link>
          </div>
        </section>

        {/* 2. ERROR BOUNDARY/CORRUPTION ALERTS */}
        {isCorrupted && (
          <section className="mb-8 p-6 bg-red-950/30 backdrop-blur-md border border-red-500/20 rounded-2xl flex flex-col md:flex-row md:items-center justify-between gap-6 animate-fadeIn">
            <div className="space-y-2">
              <h3 className="text-red-400 font-bold text-lg flex items-center gap-2">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6 shrink-0">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z" />
                </svg>
                Corrupted Data Detected
              </h3>
              <p className="text-sm text-[#cbdde9]/90 leading-relaxed">
                The browser's local attendance storage has became corrupted or holds invalid data. Click below to safely backup the raw state and reset your register so you can log attendance again.
              </p>
            </div>
            <button
              onClick={handleRecoverAndReset}
              className="px-5 py-3 bg-red-650 hover:bg-red-500 text-white text-xs font-bold rounded-xl transition-all shadow-[0_0_15px_rgba(220,38,38,0.25)] whitespace-nowrap active:scale-[0.98] cursor-pointer"
            >
              Backup & Reset Register
            </button>
          </section>
        )}

        <section className="space-y-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <h2 className="text-xl md:text-2xl font-bold text-white tracking-tight flex items-center gap-2">
                <span>Clock-in Records</span>
                <span className="text-xs bg-[#182c47]/80 text-[#cbdde9]/80 px-2.5 py-1 rounded-full font-bold border border-[#2872a1]/20">
                  {records.length} total
                </span>
              </h2>
              <p className="text-sm text-[#cbdde9]/70">
                View all users that have clocked in.
              </p>
            </div>

            {records.length > 0 && (
              <button
                onClick={() => setShowClearConfirm(true)}
                className="text-xs font-bold text-red-400 hover:text-red-300 hover:bg-red-950/20 px-4 py-2 border border-red-500/20 hover:border-red-500/40 rounded-xl transition-all cursor-pointer"
              >
                Clear Registry
              </button>
            )}
          </div>

          <div className="bg-[#182c47]/40 backdrop-blur-xl border border-[#2872a1]/30 rounded-2xl shadow-xl overflow-hidden">

            {records.length === 0 ? (
              <div className="p-12 md:p-16 text-center flex flex-col items-center justify-center space-y-4">
                <div className="w-16 h-16 bg-[#101f35] rounded-2xl flex items-center justify-center border border-[#2872a1]/30 text-[#cbdde9]/60">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5m-9-6h.008v.008H12v-.008zM12 15h.008v.008H12V15zm0 2.25h.008v.008H12v-.008zM9.75 15h.008v.008H9.75V15zm0 2.25h.008v.008H9.75v-.008zM7.5 15h.008v.008H7.5V15zm0 2.25h.008v.008H7.5v-.008zm6.75-4.5h.008v.008h-.008v-.008zm0 2.25h.008v.008h-.008V15zm0 2.25h.008v.008h-.008v-.008zm2.25-4.5h.008v.008H16.5v-.008zm0 2.25h.008v.008H16.5V15z" />
                  </svg>
                </div>
                <div className="space-y-1">
                  <h3 className="text-lg font-bold text-white">No attendance records yet</h3>
                  <p className="text-sm text-[#cbdde9]/60 max-w-sm mx-auto">
                    Be the first to clock in today! Click the button above to log your name, class, and time.
                  </p>
                </div>
              </div>

            ) : (

              <div className="overflow-x-auto w-full">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-[#2872a1]/20 bg-[#0d1a2d]/60">
                      <th className="py-4 px-6 text-xs font-bold text-[#cbdde9] uppercase tracking-wider">Full Name</th>
                      <th className="py-4 px-6 text-xs font-bold text-[#cbdde9] uppercase tracking-wider">Class</th>
                      <th className="py-4 px-6 text-xs font-bold text-[#cbdde9] uppercase tracking-wider">Time Clocked In</th>
                      <th className="py-4 px-6 text-xs font-bold text-[#cbdde9] uppercase tracking-wider">Date</th>
                      <th className="py-4 px-6 text-xs font-bold text-[#cbdde9] uppercase tracking-wider text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#2872a1]/10">
                    {records.map((record) => (
                      <tr
                        key={record.id}
                        className="hover:bg-[#1d3556]/40 transition-colors group"
                      >
                        <td className="py-4.5 px-6 text-sm font-semibold text-white">{record.name}</td>
                        <td className="py-4.5 px-6 text-sm">
                          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold bg-[#2872a1]/25 border border-[#2872a1]/40 text-[#cbdde9]">
                            {record.className}
                          </span>
                        </td>
                        <td className="py-4.5 px-6 text-sm text-[#cbdde9]/90 font-mono font-bold">{record.time}</td>
                        <td className="py-4.5 px-6 text-sm text-[#cbdde9]/70">{record.date}</td>
                        <td className="py-4.5 px-6 text-sm text-right">

                          {/* Row Trash Action */}
                          <button
                            onClick={() => setRecordToDelete(record)}
                            className="p-2 text-[#cbdde9]/60 hover:text-red-400 rounded-lg hover:bg-[#1c3558] transition-all cursor-pointer opacity-100 md:opacity-0 md:group-hover:opacity-100 focus:opacity-100"
                            title="Delete record"
                          >
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 inline">
                              <path strokeLinecap="round" strokeLinejoin="round" d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0" />
                            </svg>
                          </button>

                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

          </div>
        </section>

      </main>

      {/* 4. MODALS & DIALOGS */}

      {/* Clear All Confirmation Modal */}
      {showClearConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0c1625]/85 backdrop-blur-sm animate-fadeIn">
          <div className="w-full max-w-sm bg-[#182c47] border border-[#2872a1]/40 rounded-2xl p-6 shadow-2xl space-y-6">
            <div className="text-center space-y-2">
              <div className="w-12 h-12 bg-red-950/30 rounded-full border border-red-500/30 text-red-400 flex items-center justify-center mx-auto mb-2">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z" />
                </svg>
              </div>
              <h3 className="text-lg font-bold text-white">Clear All Records?</h3>
              <p className="text-sm text-[#cbdde9]/80 leading-relaxed">
                This will permanently delete all <span className="font-bold text-white">{records.length}</span> clock-in logs. This action cannot be undone.
              </p>
            </div>
            <div className="flex gap-3">
              <button
                onClick={() => setShowClearConfirm(false)}
                className="flex-1 bg-[#203a5d] hover:bg-[#2c4e7d] text-[#cbdde9] rounded-xl py-3 text-sm font-medium transition-all border border-[#2872a1]/30 cursor-pointer"
              >
                Cancel
              </button>
              <button
                onClick={handleClearAll}
                className="flex-1 bg-red-650 hover:bg-red-500 text-white rounded-xl py-3 text-sm font-semibold transition-all shadow-[0_0_15px_rgba(220,38,38,0.3)] cursor-pointer"
              >
                Yes, Clear All
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Single Record Deletion Modal */}
      {recordToDelete && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0c1625]/85 backdrop-blur-sm animate-fadeIn">
          <div className="w-full max-w-sm bg-[#182c47] border border-[#2872a1]/40 rounded-2xl p-6 shadow-2xl space-y-6">
            <div className="text-center space-y-2">
              <div className="w-12 h-12 bg-red-950/30 rounded-full border border-red-500/30 text-red-400 flex items-center justify-center mx-auto mb-2">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0" />
                </svg>
              </div>
              <h3 className="text-lg font-bold text-white">Delete Record?</h3>
              <p className="text-sm text-[#cbdde9]/80 leading-relaxed">
                Are you sure you want to delete the attendance log for <span className="font-bold text-white">{recordToDelete.name}</span> ({recordToDelete.className})?
              </p>
            </div>
            <div className="flex gap-3">
              <button
                onClick={() => setRecordToDelete(null)}
                className="flex-1 bg-[#203a5d] hover:bg-[#2c4e7d] text-[#cbdde9] rounded-xl py-3 text-sm font-medium transition-all border border-[#2872a1]/30 cursor-pointer"
              >
                Cancel
              </button>
              <button
                onClick={() => handleDeleteRecord(recordToDelete.id)}
                className="flex-1 bg-red-650 hover:bg-red-500 text-white rounded-xl py-3 text-sm font-semibold transition-all shadow-[0_0_15px_rgba(220,38,38,0.3)] cursor-pointer"
              >
                Delete Log
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Styled fade animation styling */}
      <style jsx global>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: scale(0.95); }
          to { opacity: 1; transform: scale(1); }
        }
        .animate-fadeIn {
          animation: fadeIn 0.2s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
      `}</style>

    </div>
  );
}
