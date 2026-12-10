import { NextResponse } from "next/server";
import { siteProfile } from "@/data/portfolio";

interface GitHubRepo {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  stargazers_count: number;
  language: string | null;
  fork: boolean;
  updated_at: string;
}

export async function GET() {
  const username = siteProfile.githubUsername;
  const headers: HeadersInit = {
    Accept: "application/vnd.github+json",
    "User-Agent": "vinay-portfolio",
  };

  if (process.env.GITHUB_TOKEN) {
    headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  }

  try {
    const [userRes, reposRes] = await Promise.all([
      fetch(`https://api.github.com/users/${username}`, {
        headers,
        next: { revalidate: 3600 },
      }),
      fetch(
        `https://api.github.com/users/${username}/repos?sort=updated&per_page=12`,
        {
          headers,
          next: { revalidate: 3600 },
        }
      ),
    ]);

    if (!userRes.ok || !reposRes.ok) {
      return NextResponse.json(
        {
          ok: false,
          user: {
            public_repos: null,
            followers: null,
          },
          repos: [],
        },
        { status: 200 }
      );
    }

    const user = (await userRes.json()) as {
      public_repos?: number;
      followers?: number;
    };
    const repos = (await reposRes.json()) as GitHubRepo[];

    const topRepos = repos
      .filter((repo) => !repo.fork)
      .slice(0, 4)
      .map((repo) => ({
        id: repo.id,
        name: repo.name,
        description: repo.description,
        html_url: repo.html_url,
        stargazers_count: repo.stargazers_count,
        language: repo.language,
      }));

    return NextResponse.json(
      {
        ok: true,
        user: {
          public_repos: user.public_repos ?? 0,
          followers: user.followers ?? 0,
        },
        repos: topRepos,
      },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      {
        ok: false,
        user: { public_repos: null, followers: null },
        repos: [],
      },
      { status: 200 }
    );
  }
}
