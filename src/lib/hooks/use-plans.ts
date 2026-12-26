"use client";

import { useQuery } from "@tanstack/react-query";

async function fetchJson<T>(url: string): Promise<T> {
  const res = await fetch(url);
  const data = await res.json();
  if (!res.ok) throw new Error(data.error?.message || "Request failed");
  return data.data;
}

export interface GPUPlanData {
  id: string;
  e2ePlanId: string;
  gpuName: string;
  gpuShortName: string;
  vram: string;
  vcpus: number;
  ram: string;
  storage: string;
  infiniband: string | null;
  wollnutPricePerHour: number;
  wollnutPricePerMinute: number;
  available: boolean;
  availableCount: string | null;
  category: string;
  tier: string;
  currency: string;
}

export interface TemplateData {
  id: string;
  name: string;
  slug: string;
  description: string;
  category: string;
  icon: string | null;
  tags: string[];
  includedPackages: string[];
  recommendedGpu: string | null;
  minVram: string | null;
  featured: boolean;
}

export function usePlans() {
  return useQuery({
    queryKey: ["plans"],
    queryFn: () => fetchJson<GPUPlanData[]>("/api/v1/plans"),
    staleTime: 5 * 60_000,
  });
}

export function useTemplates(category?: string) {
  const url = category
    ? `/api/v1/templates?category=${encodeURIComponent(category)}`
    : "/api/v1/templates";

  return useQuery({
    queryKey: ["templates", category ?? "all"],
    queryFn: () => fetchJson<TemplateData[]>(url),
    staleTime: 5 * 60_000,
  });
}

export function useTemplate(slug: string) {
  return useQuery({
    queryKey: ["template", slug],
    queryFn: () =>
      fetchJson<TemplateData & { e2eImageId: string }>(
        `/api/v1/templates/${slug}`
      ),
    staleTime: 5 * 60_000,
    enabled: !!slug,
  });
}

export interface ModelData {
  id: string;
  name: string;
  slug: string;
  provider: string;
  category: string;
  description: string;
  parameters: string | null;
  contextLength: string | null;
  vramRequired: string;
  recommendedGpu: string;
  templateSlug: string | null;
  huggingFaceId: string | null;
  licenseType: string | null;
  featured: boolean;
}

export function useModels(category?: string) {
  const url = category
    ? `/api/v1/models?category=${encodeURIComponent(category)}`
    : "/api/v1/models";

  return useQuery({
    queryKey: ["models", category ?? "all"],
    queryFn: () => fetchJson<ModelData[]>(url),
    staleTime: 5 * 60_000,
  });
}

export function useModel(slug: string) {
  return useQuery({
    queryKey: ["model", slug],
    queryFn: () => fetchJson<ModelData>(`/api/v1/models/${slug}`),
    staleTime: 5 * 60_000,
    enabled: !!slug,
  });
}
