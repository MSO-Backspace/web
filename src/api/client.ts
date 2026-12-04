import createClient from "openapi-fetch";
import type { components, paths } from "./schema";

export type ApplicationInput = components["schemas"]["ApplicationIn"];
export type ApplicationOut = components["schemas"]["ApplicationOut"];

export type FieldError = { field: string; message: string };
export type Problem = {
  title?: string;
  status?: number;
  detail?: string;
  errors?: FieldError[];
};

const baseUrl = import.meta.env.VITE_API_URL ?? "";
export const api = createClient<paths>({ baseUrl });

export type SubmitResult =
  | { ok: true; application: ApplicationOut }
  | { ok: false; status: number; problem: Problem | null };

export async function submitApplication(input: ApplicationInput): Promise<SubmitResult> {
  const { data, error, response } = await api.POST("/api/applications", { body: input });
  if (data) return { ok: true, application: data };
  return {
    ok: false,
    status: response.status,
    problem: (error as Problem | undefined) ?? null,
  };
}
