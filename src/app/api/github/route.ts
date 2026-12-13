import { getSiteProfile } from "@/lib/data";
import { fetchGitHubData } from "@/lib/github";
import { NextResponse } from "next/server";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const queryUsername = searchParams.get("username");
  const profile = queryUsername ? null : await getSiteProfile();
  const username =
    queryUsername ||
    profile?.githubUsername ||
    process.env.GITHUB_USERNAME ||
    "mdfarhan475";

  const data = await fetchGitHubData(username);
  return NextResponse.json(data);
}
