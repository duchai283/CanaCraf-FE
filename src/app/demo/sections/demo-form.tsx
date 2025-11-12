"use client";

import { useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter, useSearchParams } from "next/navigation";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Card } from "@/components/ui/card";
import { toast } from "@/components/ui/sonner";
import { readUTMs } from "@/lib/utm";
import { postJSON } from "@/lib/fetch";
import Link from "next/link";

const toolOptions = [
  "Smart Menu Display",
  "Employee Management & Training",
  "Compliance Assistant (LCB Chatbot)",
  "PhoneBot Automation",
  "Chatbot Assistant",
  "Vendor Management Hub",
  "Loyalty & Rewards Manager",
  "Inventory Control System",
  "Floor Plan & Case Layout Designer",
  "Security & Automation AI",
  "Compliance Calendar",
  "Website + CRM Integration",
  "Social Media Management",
  "Sample & Product Feedback Tracker",
  "Business Intelligence Dashboard",
] as const;

const formSchema = z.object({
  fullName: z.string().min(1, "Full Name is required"),
  email: z.string().email("Enter a valid email address"),
  phone: z.string().min(7, "Phone number should be at least 7 characters"),
  website: z
    .string()
    .trim()
    .optional()
    .refine((value) => !value || z.string().url().safeParse(value).success, {
      message: "Enter a valid URL",
    }),
  companyName: z.string().min(1, "Company Name is required"),
  companySize: z.enum(["1-10", "11-50", "51-200", "200+"]),
  bestTimeToReach: z.enum(["Morning", "Afternoon", "Evening"]),
  tools: z.array(z.enum(toolOptions)).optional(),
  additionalInfo: z.string().optional(),
});

export type DemoFormValues = z.infer<typeof formSchema>;

export function DemoForm() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const utmParams = useMemo(() => {
    if (!searchParams) return {};
    return readUTMs(searchParams);
  }, [searchParams]);

  const form = useForm<DemoFormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      fullName: "",
      email: "",
      phone: "",
      website: "",
      companyName: "",
      tools: [],
      additionalInfo: "",
    } as Partial<DemoFormValues>,
  });

  async function onSubmit(values: DemoFormValues) {
    const baseUrl = process.env.NEXT_PUBLIC_API_BASE_URL;

    if (!baseUrl) {
      toast.error("API base URL is not configured.");
      return;
    }

    const payload = {
      fullName: values.fullName,
      email: values.email,
      phone: values.phone,
      website: values.website || undefined,
      companyName: values.companyName,
      companySize: values.companySize,
      bestTimeToReach: values.bestTimeToReach,
      tools: values.tools ?? [],
      additionalInfo: values.additionalInfo ?? "",
      ...utmParams,
    };

    try {
      setIsSubmitting(true);
      await postJSON(`${baseUrl}/api/leads`, payload);
      toast.success("Thanks! We'll be in touch.");
      router.push("/?submitted=1");
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "Something went wrong";
      toast.error(message);
    } finally {
      setIsSubmitting(false);
    }
  }

  const { register, handleSubmit, formState, setValue, watch } = form;
  const selectedTools = watch("tools") ?? [];

  function toggleTool(tool: (typeof toolOptions)[number]) {
    const exists = selectedTools.includes(tool);
    const updated = exists
      ? selectedTools.filter((item) => item !== tool)
      : [...selectedTools, tool];
    setValue("tools", updated, { shouldDirty: true });
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="mt-10 space-y-12"
      noValidate
      aria-label="Demo request form"
    >
      <section aria-labelledby="contact-information">
        <h2
          id="contact-information"
          className="text-xl font-semibold text-slate-900"
        >
          Contact Information
        </h2>
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          <div className="space-y-2">
            <label
              htmlFor="fullName"
              className="text-sm font-medium text-slate-700"
            >
              Full Name*
            </label>
            <Input
              id="fullName"
              autoComplete="name"
              {...register("fullName")}
              aria-invalid={!!formState.errors.fullName}
            />
            {formState.errors.fullName ? (
              <p className="text-sm text-rose-500">
                {formState.errors.fullName.message}
              </p>
            ) : null}
          </div>
          <div className="space-y-2">
            <label
              htmlFor="email"
              className="text-sm font-medium text-slate-700"
            >
              Email Address*
            </label>
            <Input
              id="email"
              type="email"
              autoComplete="email"
              {...register("email")}
              aria-invalid={!!formState.errors.email}
            />
            {formState.errors.email ? (
              <p className="text-sm text-rose-500">
                {formState.errors.email.message}
              </p>
            ) : null}
          </div>
          <div className="space-y-2">
            <label
              htmlFor="phone"
              className="text-sm font-medium text-slate-700"
            >
              Phone Number*
            </label>
            <Input
              id="phone"
              autoComplete="tel"
              {...register("phone")}
              aria-invalid={!!formState.errors.phone}
            />
            {formState.errors.phone ? (
              <p className="text-sm text-rose-500">
                {formState.errors.phone.message}
              </p>
            ) : null}
          </div>
          <div className="space-y-2">
            <label
              htmlFor="website"
              className="text-sm font-medium text-slate-700"
            >
              Website (Optional)
            </label>
            <Input
              id="website"
              autoComplete="url"
              placeholder="https://example.com"
              {...register("website")}
            />
            {formState.errors.website ? (
              <p className="text-sm text-rose-500">
                {formState.errors.website.message}
              </p>
            ) : null}
          </div>
        </div>
      </section>

      <section aria-labelledby="company-information">
        <h2
          id="company-information"
          className="text-xl font-semibold text-slate-900"
        >
          Company Information
        </h2>
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          <div className="space-y-2">
            <label
              htmlFor="companyName"
              className="text-sm font-medium text-slate-700"
            >
              Company Name*
            </label>
            <Input
              id="companyName"
              {...register("companyName")}
              aria-invalid={!!formState.errors.companyName}
            />
            {formState.errors.companyName ? (
              <p className="text-sm text-rose-500">
                {formState.errors.companyName.message}
              </p>
            ) : null}
          </div>
          <div className="space-y-2">
            <label
              className="text-sm font-medium text-slate-700"
              htmlFor="companySize"
            >
              Company Size*
            </label>
            <Select
              value={watch("companySize") ?? undefined}
              onValueChange={(value) =>
                setValue(
                  "companySize",
                  value as DemoFormValues["companySize"],
                  {
                    shouldDirty: true,
                    shouldTouch: true,
                    shouldValidate: true,
                  }
                )
              }
            >
              <SelectTrigger
                id="companySize"
                aria-invalid={!!formState.errors.companySize}
              >
                <SelectValue placeholder="Select company size" />
              </SelectTrigger>
              <SelectContent>
                {(["1-10", "11-50", "51-200", "200+"] as const).map((size) => (
                  <SelectItem key={size} value={size}>
                    {size}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {formState.errors.companySize ? (
              <p className="text-sm text-rose-500">
                {formState.errors.companySize.message}
              </p>
            ) : null}
          </div>
          <div className="space-y-2">
            <label
              className="text-sm font-medium text-slate-700"
              htmlFor="bestTimeToReach"
            >
              Best Time to Reach You*
            </label>
            <Select
              value={watch("bestTimeToReach") ?? undefined}
              onValueChange={(value) =>
                setValue(
                  "bestTimeToReach",
                  value as DemoFormValues["bestTimeToReach"],
                  {
                    shouldDirty: true,
                    shouldTouch: true,
                    shouldValidate: true,
                  }
                )
              }
            >
              <SelectTrigger
                id="bestTimeToReach"
                aria-invalid={!!formState.errors.bestTimeToReach}
              >
                <SelectValue placeholder="Select time preference" />
              </SelectTrigger>
              <SelectContent>
                {(["Morning", "Afternoon", "Evening"] as const).map((time) => (
                  <SelectItem key={time} value={time}>
                    {time}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {formState.errors.bestTimeToReach ? (
              <p className="text-sm text-rose-500">
                {formState.errors.bestTimeToReach.message}
              </p>
            ) : null}
          </div>
          <div className="space-y-2 md:col-span-2">
            <label className="text-sm font-medium text-slate-700">
              Which tools interest you? (Optional)
            </label>
            <Card className="grid gap-4 rounded-2xl border border-emerald-100 bg-white p-4 md:grid-cols-2">
              {toolOptions.map((tool) => {
                const checked = selectedTools.includes(tool);
                return (
                  <label
                    key={tool}
                    className="flex items-start gap-3 rounded-xl border border-transparent p-3 transition-colors hover:border-emerald-200 hover:bg-emerald-50"
                  >
                    <Checkbox
                      checked={checked}
                      onCheckedChange={() => toggleTool(tool)}
                      aria-label={tool}
                      className="mt-0.5"
                    />
                    <span className="text-sm text-slate-700">{tool}</span>
                  </label>
                );
              })}
            </Card>
          </div>
          <div className="space-y-2 md:col-span-2">
            <label
              htmlFor="additionalInfo"
              className="text-sm font-medium text-slate-700"
            >
              Additional Information (Optional)
            </label>
            <Textarea
              id="additionalInfo"
              rows={4}
              placeholder="Tell us more about your needs..."
              {...register("additionalInfo")}
            />
          </div>
        </div>
      </section>

      <div className="flex flex-col-reverse gap-4 sm:flex-row sm:justify-between">
        <Button asChild variant="ghost" className="sm:w-auto">
          <Link href="/">Back to Home</Link>
        </Button>
        <Button
          type="submit"
          size="lg"
          disabled={isSubmitting}
          className="sm:w-auto"
        >
          {isSubmitting ? "Submitting..." : "Submit Demo Request"}
        </Button>
      </div>
    </form>
  );
}
