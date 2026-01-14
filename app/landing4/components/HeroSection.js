"use client";
import React, { useState, useEffect } from "react";
import { FaDesktop, FaTimes } from "react-icons/fa";
import Image from "next/image";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
import { DateCalendar } from "@mui/x-date-pickers/DateCalendar";
import { usePathname } from "next/navigation";

const Page = () => {
  // ---------- FORM STATE ----------
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    date: null,
    time: null,
    message: "",
  });
const META_TAG = "Forehead reduction-forehead lowering-Leads private hospital";

  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState("");

  // ---------- DRAWER STATE ----------
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [drawerMode, setDrawerMode] = useState("date"); // "date" or "time"

  // ---------- SCROLL LOCK WHEN DRAWER OPENS ----------
  useEffect(() => {
    if (drawerOpen) {
      document.body.style.overflow = "hidden"; // disable scrolling behind
    } else {
      document.body.style.overflow = "auto"; // enable scrolling again
    }
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [drawerOpen]);

  // ---------- FIELD UPDATE ----------
  const updateField = (field, value) => {
    setForm({ ...form, [field]: value });
  };

  // ---------- FORM VALIDATION ----------
  const isValidEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  const isValidPhone = (phone) => /^[0-9]{10}$/.test(phone);

  // ---------- SUBMIT ----------
  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("");

    // VALIDATION
    if (!isValidEmail(form.email)) {
      setStatus("Please enter a valid email address.");
      return;
    }

    if (!isValidPhone(form.phone)) {
      setStatus("Phone number must be exactly 10 digits.");
      return;
    }

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if (!form.date) {
      setStatus("Please select a date.");
      return;
    }

    if (form.date < today) {
      setStatus("Date cannot be in the past.");
      return;
    }

    if (!form.time) {
      setStatus("Please select a time.");
      return;
    }

    // SEND EMAIL
    setLoading(true);

    try {
      const res = await fetch("/api/mail/routes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          date: form.date.toDateString(),
          time: form.time.toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
            hour12: true,
          }),
            metaTag: META_TAG, 
        }),
      });

      const data = await res.json();
      setLoading(false);

      if (data.success) {
        setStatus("Message sent successfully!");
        setForm({
          name: "",
          email: "",
          phone: "",
          date: null,
          time: null,
          message: "",
        });
      } else {
        setStatus("Failed to send. Please try again.");
      }
    } catch (err) {
      setLoading(false);
      setStatus("Failed to send. Please try again.");
      console.error(err);
    }
  };

  // ---------- DRAWER HELPERS ----------
  const openDrawer = (mode) => {
    setDrawerMode(mode);
    setDrawerOpen(true);
  };

  const closeDrawer = () => {
    setDrawerOpen(false);
  };

  // ---------- RENDER ----------
  return (
    <section className="relative w-full overflow-visible">
      {/* ---------------- HERO VIDEO ---------------- */}
      <div className="relative min-h-[90vh] sm:min-h-[85vh] flex items-center justify-center max-w-[1500cdpx] w-full mx-auto">
        {/* LOGO */}
        <div className="absolute top-10 left-0 right-0 z-30 flex justify-center">
          <Image
            src="/Leeds-Private-Hospital-Logo-Copper-2.svg"
            alt="Leeds Hospital Logo"
            width={120}
            height={120}
            className="object-contain drop-shadow-xl scale-170 lg:scale-190"
          />
        </div>

        {/* VIDEO BG */}
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute left-0 w-full h-full object-cover"
        >
          <source src="/forehead-1.mp4" type="video/mp4" />
        </video>

        {/* OVERLAY */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/40" />

        {/* ---------------- CONTENT ---------------- */}
        <div className="relative z-20 flex flex-col sm:flex-row items-center justify-between w-full max-w-[1450px] mx-auto px-6 sm:px-10 text-white">

          {/* LEFT TEXT */}
          <div className="flex flex-col justify-center w-full sm:w-1/2 -mt-10 sm:mt-0">
            <div className="flex items-center gap-3 mb-5">
              <h4 className="text-[#C29150] uppercase tracking-[0.25em] text-sm sm:text-base">
                Plastic Surgery
              </h4>
              <div className="w-[60px] sm:w-[80px] h-[2px] bg-[#C29150]" />
            </div>

            <h1 className="font-dmserif text-[34px] sm:text-[56px] leading-tight mb-9">
              Forehead Reduction <br className="hidden sm:block" /> 
              
            </h1>

            <p className="text-[15px] sm:text-[17px] text-white/90 mb-8 max-w-md mt-5">
             
Having a high hairline can be a genetic characteristic, and those who are affected may feel it causes an imbalance to their overall appearance. A forehead reduction (also known as hairline advancement or forehead lowering) can help to shorten the forehead and create a more rounded hairline.
            </p>

            <div className="flex items-center gap-3 mb-8">
              <FaDesktop className="text-[#C29150] text-xl" />
              <span className="text-white text-[16px]">
                Virtual and in-person consultations
              </span>
            </div>
          </div>

          {/* ---------------- DESKTOP FORM ---------------- */}
          <div className="hidden sm:flex justify-end w-full sm:w-[40%]">
            <form
              onSubmit={handleSubmit}
              className="bg-white/95 text-[#0D1B2A] backdrop-blur-md p-6 w-[340px] rounded-xl shadow-2xl flex flex-col gap-3"
            >
              {/* Title */}
              <h3 className="text-[#C29150] font-semibold text-[18px] uppercase text-center mb-2">
                Book Consultation
              </h3>

              {/* Inputs */}
              <input
                placeholder="Full Name"
                value={form.name}
                onChange={(e) => updateField("name", e.target.value)}
                className="form-input"
              />

              <input
                placeholder="Email"
                value={form.email}
                onChange={(e) => updateField("email", e.target.value)}
                className="form-input"
                type="email"
              />

              <input
                placeholder="Phone Number"
                value={form.phone}
                onChange={(e) => updateField("phone", e.target.value)}
                className="form-input"
                type="tel"
              />

              <label className="label">Select Date</label>
              <button
                type="button"
                onClick={() => openDrawer("date")}
                className="form-input text-left"
              >
                {form.date ? form.date.toDateString() : "Choose a date"}
              </button>

              <label className="label">Select Time</label>
              <button
                type="button"
                onClick={() => openDrawer("time")}
                className="form-input text-left"
              >
                {form.time
                  ? form.time.toLocaleTimeString([], {
                      hour: "2-digit",
                      minute: "2-digit",
                    })
                  : "Choose a time"}
              </button>

              <textarea
                id="message-box"
                rows={3}
                placeholder="Message / Treatment Interest"
                value={form.message}
                onChange={(e) => updateField("message", e.target.value)}
                className="form-input"
              />

              <button type="submit" className="submit-btn">
                {loading ? <span className="spinner" /> : "BOOK NOW"}
              </button>

              {status && <p className="text-center text-sm mt-2">{status}</p>}
            </form>
          </div>
        </div>
      </div>

      {/* ---------------- MOBILE FORM ---------------- */}
      <div className="sm:hidden relative -mt-[180px] z-[30] bg-white w-[90%] mx-auto rounded-2xl shadow-2xl px-5 py-6 flex flex-col gap-3">
        <h3 className="text-[#C29150] font-semibold text-[18px] uppercase text-center">
          Book Consultation
        </h3>

        <form onSubmit={handleSubmit} className="flex flex-col gap-3">
          <input
            placeholder="Full Name"
            value={form.name}
            onChange={(e) => updateField("name", e.target.value)}
            className="form-input"
          />

          <input
            placeholder="Email"
            value={form.email}
            onChange={(e) => updateField("email", e.target.value)}
            className="form-input"
            type="email"
          />

          <input
            placeholder="Phone Number"
            value={form.phone}
            onChange={(e) => updateField("phone", e.target.value)}
            className="form-input"
            type="tel"
          />

          <label className="label">Select Date</label>
          <button
            type="button"
            onClick={() => openDrawer("date")}
            className="form-input text-left"
          >
            {form.date ? form.date.toDateString() : "Choose a date"}
          </button>

          <label className="label">Select Time</label>
          <button
            type="button"
            onClick={() => openDrawer("time")}
            className="form-input text-left"
          >
            {form.time
              ? form.time.toLocaleTimeString([], {
                  hour: "2-digit",
                  minute: "2-digit",
                })
              : "Choose a time"}
          </button>

          <textarea
            id="message-box"
            rows={3}
            placeholder="Message / Treatment Interest"
            value={form.message}
            onChange={(e) => updateField("message", e.target.value)}
            className="form-input"
          />

          <button type="submit" className="submit-btn">
            {loading ? <span className="spinner" /> : "BOOK NOW"}
          </button>

          {status && <p className="text-center text-sm">{status}</p>}
        </form>
      </div>

      {/* ---------- BOTTOM DRAWER (DATE / TIME) ---------- */}
      {drawerOpen && (
        <div
          className="fixed inset-0 z-[999] flex justify-center items-end bg-black/50 backdrop-blur-sm transition-all duration-300"
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              closeDrawer(); // only close when clicking OUTSIDE the drawer
            }
          }}
          role="dialog"
          aria-modal="true"
        >
          <div
            className={`${
              drawerMode === "date"
                ? "w-full sm:w-[520px] p-6"
                : "w-[400px] p-4"
            } bg-white rounded-t-[32px] shadow-[0_-8px_30px_rgba(0,0,0,0.35)] max-h-[75vh] overflow-auto animate-slideUp border-t-[6px] border-[#C29150]`}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <h3 className="text-2xl font-semibold text-[#0D1B2A] tracking-wide mb-4 text-center">
              {drawerMode === "date" ? "Select Date" : "Select Time"}
            </h3>

            {/* Body */}
            <div className="pt-2 flex justify-center">
              {/* ---------------- DATE DRAWER ---------------- */}
              {drawerMode === "date" && (
                <div className="w-full">
                  <LocalizationProvider dateAdapter={AdapterDateFns}>
                    <DateCalendar
                      value={form.date}
                      onChange={(newValue) => {
                        updateField("date", newValue);

                        // 👉 Switch to TIME drawer (and keep drawer open)
                        setTimeout(() => {
                          setDrawerMode("time");
                          setDrawerOpen(true);
                        }, 150);
                      }}
                      minDate={new Date()}
                      slotProps={{
                        day: {
                          sx: {
                            borderRadius: "12px",
                            "&:hover": {
                              backgroundColor: "rgba(194,145,80,0.15)",
                            },
                          },
                        },
                        calendar: {
                          sx: {
                            padding: 0,
                            margin: 0,
                            border: "none",
                          },
                        },
                        root: {
                          sx: {
                            padding: 0,
                            border: "none",
                            boxShadow: "none",
                          },
                        },
                      }}
                      sx={{
                        width: "100%",
                        padding: 0,
                        border: "none",
                        boxShadow: "none",
                        "& .MuiPickersCalendarHeader-root": { padding: 0 },
                        "& .MuiDayCalendar-monthContainer": { padding: 0 },
                        "& .MuiDayCalendar-weekContainer": { margin: 0 },
                      }}
                    />
                  </LocalizationProvider>
                </div>
              )}

              {/* ---------------- TIME DRAWER (GOOGLE GRID STYLE) ---------------- */}
              {drawerMode === "time" && (
                <div className="w-full px-4">
                  <div className="grid grid-cols-2 gap-4">
                    {[
                      "10:00 AM",
                      "10:15 AM",
                      "10:30 AM",
                      "10:45 AM",
                      "11:00 AM",
                      "11:15 AM",
                      "11:30 AM",
                      "11:45 AM",
                      "12:00 PM",
                      "12:15 PM",
                      "12:30 PM",
                      "12:45 PM",
                      "1:00 PM",
                      "1:15 PM",
                      "1:30 PM",
                      "1:45 PM",
                    ].map((timeString, index) => (
                      <button
                        key={index}
                        className="
            border border-gray-300 rounded-xl py-3 text-center
            text-[#0D1B2A] text-[15px] font-medium
            hover:bg-[#C29150]/10 hover:border-[#C29150]
            transition-all duration-200
          "
                        onClick={() => {
                          // Convert time string to Date object
                          const [time, modifier] = timeString.split(" ");
                          let [hours, minutes] = time.split(":");

                          hours = parseInt(hours);
                          minutes = parseInt(minutes);

                          if (modifier === "PM" && hours !== 12) hours += 12;
                          if (modifier === "AM" && hours === 12) hours = 0;

                          const selectedTime = new Date();
                          selectedTime.setHours(hours, minutes, 0);

                          // Update time value
                          updateField("time", selectedTime);

                          // Close drawer
                          closeDrawer();

                          // Auto-focus message textarea after drawer animation
                          setTimeout(() => {
                            const textarea =
                              document.getElementById("message-box");
                            if (textarea) textarea.focus();
                          }, 300);
                        }}
                      >
                        {timeString}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Page;