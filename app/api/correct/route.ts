import { getCorrectRow } from "@/utils/getCorrectRow";

export async function GET() {
  return Response.json(await getCorrectRow());
}
