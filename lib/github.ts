import type { GitHubData } from '@/types'

export async function fetchGitHubStats(token: string): Promise<GitHubData> {
  const headers = {
    Authorization: `Bearer ${token}`,
    Accept: 'application/vnd.github.v3+json',
    'X-GitHub-Api-Version': '2022-11-28',
  }

  const userRes = await fetch('https://api.github.com/user', { headers })
  if (!userRes.ok) throw new Error(`GitHub user fetch failed: ${userRes.status}`)
  const user = await userRes.json()

  const reposRes = await fetch(
    `https://api.github.com/user/repos?per_page=100&type=owner&sort=updated`,
    { headers }
  )
  const repos: any[] = reposRes.ok ? await reposRes.json() : []

  const totalStars = repos.reduce((sum, repo) => sum + (repo.stargazers_count || 0), 0)

  const languageCounts: Record<string, number> = {}
  for (const repo of repos) {
    if (repo.language) {
      languageCounts[repo.language] = (languageCounts[repo.language] || 0) + 1
    }
  }
  const topLanguage =
    Object.entries(languageCounts).sort((a, b) => b[1] - a[1])[0]?.[0] || 'JavaScript'

  const ninetyDaysAgo = new Date(Date.now() - 90 * 24 * 60 * 60 * 1000)
    .toISOString()
    .split('T')[0]

  const [commitsRes, prsRes] = await Promise.all([
    fetch(
      `https://api.github.com/search/commits?q=author:${user.login}+committer-date:>=${ninetyDaysAgo}`,
      { headers: { ...headers, Accept: 'application/vnd.github.cloak-preview+json' } }
    ),
    fetch(
      `https://api.github.com/search/issues?q=author:${user.login}+type:pr+is:merged+merged:>=${ninetyDaysAgo}`,
      { headers }
    ),
  ])

  const commitsData = commitsRes.ok ? await commitsRes.json() : { total_count: 0 }
  const prsData = prsRes.ok ? await prsRes.json() : { total_count: 0 }

  const createdAt = new Date(user.created_at)
  const accountAgeYears = Math.max(
    1,
    Math.floor((Date.now() - createdAt.getTime()) / (365.25 * 24 * 60 * 60 * 1000))
  )

  return {
    username: user.login,
    bio: user.bio || null,
    topLanguage,
    commitCount: commitsData.total_count || 0,
    publicRepos: user.public_repos || 0,
    totalStars,
    followers: user.followers || 0,
    mergedPRs: prsData.total_count || 0,
    accountAgeYears,
    avatarUrl: user.avatar_url || '',
  }
}
