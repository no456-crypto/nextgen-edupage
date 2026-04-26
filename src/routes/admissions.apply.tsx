import { createFileRoute } from "@tanstack/react-router";
import { SimplePage } from "@/components/site/SimplePage";
import { useState } from "react";
import { z } from "zod";
import { Loader2, CheckCircle2 } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";

const schema = z.object({
  student_name: z.string().trim().min(2, "Name is required").max(100),
  date_of_birth: z.string().min(1, "DOB required"),
  class_applying: z.string().min(1, "Required"),
  parent_name: z.string().trim().min(2, "Required").max(100),
  parent_email: z.string().trim().email("Valid email required").max(200),
  parent_phone: z.string().trim().min(7, "Phone required").max(20),
  address: z.string().trim().max(500).optional().or(z.literal("")),
  previous_school: z.string().trim().max(200).optional().or(z.literal("")),
  notes: z.string().trim().max(1000).optional().or(z.literal("")),
});

export const Route = createFileRoute("/admissions/apply")({
  head: () => ({ meta: [{ title: "Apply Online — Saint Mary's Admissions" }, { name: "description", content: "Submit your child's online admission application for the 2025–26 session." }] }),
  component: ApplyPage,
});

function ApplyPage() {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErrors({});
    const fd = new FormData(e.currentTarget);
    const raw = Object.fromEntries(fd.entries());
    const parsed = schema.safeParse(raw);
    if (!parsed.success) {
      const errs: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        errs[issue.path[0] as string] = issue.message;
      }
      setErrors(errs);
      return;
    }
    setLoading(true);
    // Offline-friendly: open user's email client with prefilled application
    const d = parsed.data;
    const body = `Student Name: ${d.student_name}%0D%0ADate of Birth: ${d.date_of_birth}%0D%0AClass Applying: ${d.class_applying}%0D%0APrevious School: ${d.previous_school || "-"}%0D%0AParent Name: ${d.parent_name}%0D%0AParent Email: ${d.parent_email}%0D%0AParent Phone: ${d.parent_phone}%0D%0AAddress: ${d.address || "-"}%0D%0ANotes: ${d.notes || "-"}`;
    window.location.href = `mailto:admissions@saintmarys.edu?subject=Admission Application - ${d.student_name}&body=${body}`;
    setLoading(false);
    setSuccess(true);
    (e.target as HTMLFormElement).reset();
  }

  return (
    <SimplePage eyebrow="Admissions" title="Apply Online · 2025–26" description="Complete the form below to begin your application. Our admissions team will reach out within 2 working days." breadcrumbs={[{ label: "Home", to: "/" }, { label: "Admissions" }, { label: "Apply" }]}>
      {success ? (
        <div className="rounded-2xl border border-primary/30 bg-primary-soft p-10 text-center">
          <CheckCircle2 className="h-12 w-12 text-primary mx-auto mb-4" />
          <h2 className="font-display text-2xl mb-2">Application received</h2>
          <p className="text-muted-foreground max-w-md mx-auto">Thank you. Our admissions office will contact you on the email and phone number provided within two working days.</p>
          <button onClick={() => setSuccess(false)} className="mt-6 inline-flex items-center rounded-full bg-primary text-primary-foreground px-5 py-2.5 text-sm">Submit another</button>
        </div>
      ) : (
        <form onSubmit={onSubmit} className="grid lg:grid-cols-2 gap-x-6 gap-y-5 max-w-4xl">
          <Field label="Student's full name" name="student_name" error={errors.student_name} required />
          <Field label="Date of birth" name="date_of_birth" type="date" error={errors.date_of_birth} required />
          <Field label="Class applying for" name="class_applying" type="select" required error={errors.class_applying}
            options={["Pre‑Nursery", "Nursery", "LKG", "UKG", "Class I", "Class II", "Class III", "Class IV", "Class V", "Class VI", "Class VII", "Class VIII", "Class IX", "Class X", "Class XI"]} />
          <Field label="Previous school (if any)" name="previous_school" error={errors.previous_school} />
          <Field label="Parent / Guardian name" name="parent_name" error={errors.parent_name} required />
          <Field label="Parent email" name="parent_email" type="email" error={errors.parent_email} required />
          <Field label="Parent phone" name="parent_phone" type="tel" error={errors.parent_phone} required />
          <Field label="Residential address" name="address" error={errors.address} />
          <div className="lg:col-span-2">
            <Field label="Anything else we should know?" name="notes" type="textarea" error={errors.notes} />
          </div>
          {errors._ && <div className="lg:col-span-2 text-sm text-destructive">{errors._}</div>}
          <div className="lg:col-span-2 flex items-center gap-4 pt-2">
            <button disabled={loading} className="inline-flex items-center gap-2 rounded-full bg-primary text-primary-foreground px-7 py-3.5 text-sm font-medium hover:bg-primary/90 disabled:opacity-60">
              {loading && <Loader2 className="h-4 w-4 animate-spin" />}
              Submit application
            </button>
            <span className="text-xs text-muted-foreground">By submitting you agree to our admissions terms.</span>
          </div>
        </form>
      )}
    </SimplePage>
  );
}

function Field({ label, name, type = "text", required, error, options }: { label: string; name: string; type?: string; required?: boolean; error?: string; options?: string[] }) {
  const cls = "w-full rounded-xl border border-input bg-card px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary transition";
  return (
    <label className="block">
      <span className="text-sm font-medium block mb-1.5">{label}{required && <span className="text-destructive ml-0.5">*</span>}</span>
      {type === "textarea" ? (
        <textarea name={name} rows={4} className={cls} />
      ) : type === "select" ? (
        <select name={name} className={cls} defaultValue=""><option value="" disabled>Select…</option>{options?.map(o => <option key={o} value={o}>{o}</option>)}</select>
      ) : (
        <input name={name} type={type} className={cls} />
      )}
      {error && <span className="text-xs text-destructive mt-1 block">{error}</span>}
    </label>
  );
}
