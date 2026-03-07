"use client";

import { SendHorizontal } from "lucide-react";
import { useTranslations } from "next-intl";
import { useState } from "react";

type FormValues = {
  fullName: string;
  email: string;
  phone: string;
  ageGroup: string;
  city: string;
  message: string;
};

const initialValues: FormValues = {
  fullName: "",
  email: "",
  phone: "",
  ageGroup: "",
  city: "",
  message: "",
};

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function RegistrationForm() {
  const t = useTranslations("registration");
  const [values, setValues] = useState<FormValues>(initialValues);
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState("");

  const onChange = (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = event.target;
    setValues((prev) => ({ ...prev, [name]: value }));
  };

  const validate = () => {
    if (!values.fullName.trim() || !values.email.trim() || !values.ageGroup.trim()) {
      return t("errors.required");
    }

    if (!emailPattern.test(values.email)) {
      return t("errors.email");
    }

    return null;
  };

  const onSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const validationError = validate();
    if (validationError) {
      setStatus("error");
      setFeedback(validationError);
      return;
    }

    setStatus("loading");
    setFeedback("");

    try {
      const response = await fetch("/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });

      const result = (await response.json()) as { message?: string };

      if (!response.ok) {
        throw new Error(result.message || t("errors.server"));
      }

      setStatus("success");
      setFeedback(t("messages.success"));
      setValues(initialValues);
    } catch (error) {
      setStatus("error");
      setFeedback(error instanceof Error ? error.message : t("errors.server"));
    }
  };

  return (
    <section id="register" className="px-6 pb-14 pt-14 sm:px-10 lg:px-16">
      <div data-reveal className="mx-auto max-w-5xl">
        <div className="glass-card rounded-[2rem] p-6 shadow-[0_30px_90px_rgba(0,0,0,0.14)] sm:p-10">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#e4002b]">
            {t("eyebrow")}
          </p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">{t("title")}</h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-zinc-700 dark:text-zinc-300 sm:text-base">
            {t("subtitle")}
          </p>

          <form onSubmit={onSubmit} className="mt-7 grid gap-4 md:grid-cols-2">
            <label className="block text-sm font-medium">
              {t("fields.fullName")}
              <input
                type="text"
                name="fullName"
                value={values.fullName}
                onChange={onChange}
                placeholder={t("placeholders.fullName")}
                className="mt-2 w-full rounded-2xl border border-black/15 bg-white/80 px-4 py-3 text-sm outline-none ring-[#e4002b] transition focus:ring-2 dark:border-white/15 dark:bg-black/20"
              />
            </label>
            <label className="block text-sm font-medium">
              {t("fields.email")}
              <input
                type="email"
                name="email"
                value={values.email}
                onChange={onChange}
                placeholder={t("placeholders.email")}
                className="mt-2 w-full rounded-2xl border border-black/15 bg-white/80 px-4 py-3 text-sm outline-none ring-[#e4002b] transition focus:ring-2 dark:border-white/15 dark:bg-black/20"
              />
            </label>
            <label className="block text-sm font-medium">
              {t("fields.phone")}
              <input
                type="tel"
                name="phone"
                value={values.phone}
                onChange={onChange}
                placeholder={t("placeholders.phone")}
                className="mt-2 w-full rounded-2xl border border-black/15 bg-white/80 px-4 py-3 text-sm outline-none ring-[#e4002b] transition focus:ring-2 dark:border-white/15 dark:bg-black/20"
              />
            </label>
            <label className="block text-sm font-medium">
              {t("fields.ageGroup")}
              <select
                name="ageGroup"
                value={values.ageGroup}
                onChange={onChange}
                className="mt-2 w-full rounded-2xl border border-black/15 bg-white/80 px-4 py-3 text-sm outline-none ring-[#e4002b] transition focus:ring-2 dark:border-white/15 dark:bg-black/20"
              >
                <option value="">{t("placeholders.ageGroup")}</option>
                <option value="13-17">{t("ageGroups.teen")}</option>
                <option value="18-22">{t("ageGroups.youngAdult")}</option>
                <option value="23-30">{t("ageGroups.earlyCareer")}</option>
                <option value="31+">{t("ageGroups.professional")}</option>
              </select>
            </label>
            <label className="block text-sm font-medium md:col-span-2">
              {t("fields.city")}
              <input
                type="text"
                name="city"
                value={values.city}
                onChange={onChange}
                placeholder={t("placeholders.city")}
                className="mt-2 w-full rounded-2xl border border-black/15 bg-white/80 px-4 py-3 text-sm outline-none ring-[#e4002b] transition focus:ring-2 dark:border-white/15 dark:bg-black/20"
              />
            </label>
            <label className="block text-sm font-medium md:col-span-2">
              {t("fields.message")}
              <textarea
                name="message"
                value={values.message}
                onChange={onChange}
                rows={4}
                placeholder={t("placeholders.message")}
                className="mt-2 w-full rounded-2xl border border-black/15 bg-white/80 px-4 py-3 text-sm outline-none ring-[#e4002b] transition focus:ring-2 dark:border-white/15 dark:bg-black/20"
              />
            </label>
            <div className="md:col-span-2">
              <p className="text-xs text-zinc-600 dark:text-zinc-400">{t("disclaimer")}</p>
            </div>
            <div className="md:col-span-2">
              <button
                type="submit"
                disabled={status === "loading"}
                className="inline-flex items-center gap-2 rounded-full bg-black px-6 py-3 text-sm font-semibold text-white transition hover:scale-[1.02] disabled:cursor-not-allowed disabled:opacity-60 dark:bg-white dark:text-black"
              >
                <SendHorizontal className="h-4 w-4" />
                {status === "loading" ? t("submitLoading") : t("submit")}
              </button>
            </div>
            {feedback && (
              <div
                className={`md:col-span-2 text-sm ${
                  status === "success" ? "text-emerald-600 dark:text-emerald-400" : "text-red-600 dark:text-red-400"
                }`}
              >
                {feedback}
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
