"use client";
import React, { useState, useEffect } from "react";
import { FaDesktop, FaTimes } from "react-icons/fa";
import Image from "next/image";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";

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
          }),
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
      <div className="relative min-h-[90vh] sm:min-h-[85vh] flex items-center justify-center w-full">

        {/* LOGO */}
        <div className="absolute top-6 left-0 right-0 z-30 flex justify-center">
          <Image
            src="/Leeds-Private-Hospital-Logo-Copper-2.svg"
            alt="Leeds Hospital Logo"
            width={120}
            height={120}
            className="object-contain drop-shadow-xl scale-125 lg:scale-150"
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
          <source src="/face-video-main.mp4" type="video/mp4" />
        </video>

        {/* OVERLAY */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/40" />

        {/* ---------------- CONTENT ---------------- */}
        <div className="relative z-20 flex flex-col sm:flex-row items-center justify-between w-full px-6 sm:px-10 text-white">

          {/* LEFT TEXT */}
          <div className="flex flex-col justify-center w-full sm:w-1/2 -mt-20 sm:mt-0">

            <div className="flex items-center gap-3 mb-5">
              <h4 className="text-[#C29150] uppercase tracking-[0.25em] text-sm sm:text-base">
                FACELIFT
              </h4>
              <div className="w-[60px] sm:w-[80px] h-[2px] bg-[#C29150]" />
            </div>

            <h1 className="font-dmserif text-[34px] sm:text-[56px] leading-tight mb-6">
              Facelift Surgery at <br className="hidden sm:block" /> Leeds Private Hospital
            </h1>

            <p className="text-[15px] sm:text-[17px] text-white/90 mb-8 max-w-md">
              Welcome to Leeds Private Hospital, where we specialise in advanced facelift and neck lift surgeries.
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
                rows={3}
                placeholder="Message / Treatment Interest"
                value={form.message}
                onChange={(e) => updateField("message", e.target.value)}
                className="form-input"
              />

              <button type="submit" className="submit-btn">
                {loading ? <span className="spinner" /> : "BOOK NOW"}
              </button>

              {status && (
                <p className="text-center text-sm mt-2">{status}</p>
              )}
            </form>
          </div>

        </div>
      </div>

      {/* ---------------- MOBILE FORM ---------------- */}
      <div className="sm:hidden relative -mt-[280px] z-[30] bg-white w-[90%] mx-auto rounded-2xl shadow-2xl px-5 py-6 flex flex-col gap-3">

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
            rows={3}
            placeholder="Message / Treatment Interest"
            value={form.message}
            onChange={(e) => updateField("message", e.target.value)}
            className="form-input"
          />

          <button type="submit" className="submit-btn">
            {loading ? <span className="spinner" /> : "BOOK NOW"}
          </button>

          {status && (
            <p className="text-center text-sm">{status}</p>
          )}
        </form>
      </div>

      {/* ---------- BOTTOM DRAWER (DATE / TIME) ---------- */}
      {drawerOpen && (

        <div
          className="fixed inset-0 z-[999] flex justify-center items-end bg-black/50 backdrop-blur-sm transition-all duration-300"
          onClick={closeDrawer}
          role="dialog"
          aria-modal="true"
        >

          <div
            className={`${
              drawerMode === "date"
                ? "w-full sm:w-[520px] p-6"
                : "w-[240px] p-4"
            } bg-white rounded-t-[32px] shadow-[0_-8px_30px_rgba(0,0,0,0.35)] max-h-[75vh] overflow-auto animate-slideUp border-t-[6px] border-[#C29150]`}
            onClick={(e) => e.stopPropagation()}
          >

            {/* Header */}
            <h3 className="text-2xl font-semibold text-[#0D1B2A] tracking-wide mb-4 text-center">
              {drawerMode === "date" ? "Select Date" : "Select Time"}
            </h3>

            {/* Body */}
            <div className="pt-2 flex justify-center">

              {/* DATE DRAWER */}
              {drawerMode === "date" && (
                <DatePicker
                  inline
                  selected={form.date}
                  onChange={(d) => {
                    updateField("date", d);
                    closeDrawer();
                  }}
                  minDate={new Date()}
                  calendarClassName="rounded-2xl shadow-xl border border-gray-200 p-10 w-full"
                  dayClassName={() =>
                    "rounded-full hover:bg-[#C29150]/20 transition cursor-pointer"
                  }
                />
              )}

              {/* TIME DRAWER */}
              {drawerMode === "time" && (
                <DatePicker
                  inline
                  selected={form.time || new Date()}
                  onChange={(t) => {
                    updateField("time", t);
                    closeDrawer();
                  }}
                  showTimeSelect
                  showTimeSelectOnly
                  timeIntervals={15}
                  dateFormat="h:mm aa"
                  calendarClassName="rounded-xl shadow-lg border border-gray-200 p-4"
                  timeClassName={() =>
                    "rounded-lg px-3 py-2 hover:bg-[#C29150]/20 cursor-pointer transition"
                  }
                />
              )}

            </div>

          </div>
        </div>
      )}

    </section>
  );
};

export default Page;
