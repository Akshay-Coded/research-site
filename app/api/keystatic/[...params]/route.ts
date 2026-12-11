import { makeRouteHandler } from "@keystatic/next/route-handler";
import { editorEnabled } from "@/lib/editor";
import config from "../../../../keystatic.config";

// Built only when the editor is on: in GitHub mode Keystatic throws at
// creation if its keys are missing, which would break the build.
const handler = editorEnabled ? makeRouteHandler({ config }) : null;
const off = () => new Response("Not found", { status: 404 });

export const GET = handler?.GET ?? off;
export const POST = handler?.POST ?? off;
