"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useParams, useRouter } from "next/navigation";
import { useSelector } from "react-redux";
import { RootState } from "@/src/redux/store";
import api from "@/src/api";
import PageLoader from "@/src/components/PageLoader";

type CompanyForm = {
  name: string;
  contact_person: string;
  phone: string;
  address: string;
  company_type: string;
};

const EMPTY: CompanyForm = { name: "", contact_person: "", phone: "", address: "", company_type: "other" };

const FIELDS: { key: Exclude<keyof CompanyForm, "company_type">; label: string; required?: boolean; type?: string }[] = [
  { key: "name", label: "Company name", required: true },
  { key: "contact_person", label: "Contact person" },
  { key: "phone", label: "Phone", type: "tel" },
  { key: "address", label: "Address" },
];

const COMPANY_TYPES = [
  { value: "bike", label: "Bike" },
  { value: "solar", label: "Solar" },
  { value: "pos", label: "POS" },
  { value: "electronics", label: "Electronics" },
  { value: "other", label: "Other" },
];

const inputClass =
  "w-full rounded-xl bg-gray-100 px-4 py-3 outline-none focus:ring-2 focus:ring-green-400 dark:bg-gray-800";

function errorText(err: any): string {
  const data = err?.response?.data;
  if (data && typeof data === "object") {
    return Object.entries(data)
      .map(([k, v]) => `${k}: ${Array.isArray(v) ? v.join(", ") : v}`)
      .join(" · ");
  }
  return err?.message || "Something went wrong";
}

export default function UpdateCompany() {
  const id = useParams().id as string;
  const router = useRouter();
  const { token } = useSelector((state: RootState) => state.user);

  const [form, setForm] = useState<CompanyForm>(EMPTY);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!token) return;
    api
      .get(`v1/awol/companies/${id}/`, { headers: { Authorization: `Bearer ${token}` } })
      .then((res) => {
        // Only keep editable fields (the detail response also includes id/products).
        const d = res.data;
        setForm({
          name: d.name ?? "",
          contact_person: d.contact_person ?? "",
          phone: d.phone ?? "",
          address: d.address ?? "",
          company_type: d.company_type ?? "other",
        });
      })
      .catch((err) => setError(errorText(err)))
      .finally(() => setLoading(false));
  }, [id, token]);

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setError(null);
    try {
      await api.put(`v1/awol/companies/${id}/`, form, {
        headers: { Authorization: `Bearer ${token}` },
      });
      router.push(`/companies/single/${id}`);
    } catch (err) {
      setError(errorText(err));
      setSaving(false);
    }
  }

  if (loading) return <PageLoader />;

  return (
    <motion.form
      onSubmit={submit}
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      className="mx-auto max-w-2xl space-y-5 rounded-3xl bg-white p-6 shadow-xl dark:bg-gray-900"
    >
      <h1 className="text-3xl font-bold text-green-600">Update Company</h1>

      {error && (
        <div className="rounded-xl border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-700 dark:border-red-900 dark:bg-red-950/40 dark:text-red-300">
          {error}
        </div>
      )}

      {FIELDS.map((f) => (
        <label key={f.key} className="block space-y-1">
          <span className="text-sm font-medium text-gray-700 dark:text-gray-300">{f.label}</span>
          <input
            name={f.key}
            type={f.type ?? "text"}
            required={f.required}
            value={form[f.key]}
            onChange={handleChange}
            className={inputClass}
          />
        </label>
      ))}

      <label className="block space-y-1">
        <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Company type</span>
        <select name="company_type" value={form.company_type} onChange={handleChange} className={inputClass}>
          {COMPANY_TYPES.map((t) => (
            <option key={t.value} value={t.value}>{t.label}</option>
          ))}
        </select>
      </label>

      <div className="flex gap-3">
        <button
          type="button"
          onClick={() => router.back()}
          className="flex-1 rounded-xl border border-gray-300 py-3 dark:border-gray-700"
        >
          Cancel
        </button>
        <button
          type="submit"
          disabled={saving}
          className="flex-1 rounded-xl bg-gradient-to-r from-green-500 to-emerald-600 py-3 text-white shadow-lg transition hover:scale-[1.02] disabled:opacity-60 disabled:hover:scale-100"
        >
          {saving ? "Saving…" : "Update Company"}
        </button>
      </div>
    </motion.form>
  );
}
