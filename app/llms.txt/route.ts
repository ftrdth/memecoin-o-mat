import { llmsTextResponse, llmsTxt } from "@/lib/llms";

export const dynamic = "force-static";
export const revalidate = false;

export const GET = () => llmsTextResponse(llmsTxt());
