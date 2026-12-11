import { makeRouteHandler } from "@keystatic/next/route-handler";
import { editorEnabled } from "@/lib/editor";
import config from "../../../../keystatic.config";

const handler = makeRouteHandler({ config });
const off = () => new Response("Not found", { status: 404 });

export const GET = editorEnabled ? handler.GET : off;
export const POST = editorEnabled ? handler.POST : off;
