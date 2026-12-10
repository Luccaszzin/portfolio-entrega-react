export type GithubProfile = { login: string; public_repos: number; html_url: string };
export async function getGithubProfile(): Promise<GithubProfile> {
  const response = await fetch("https://api.github.com/users/Luccaszzin");
  if (!response.ok) throw new Error("Não foi possível carregar os dados do GitHub.");
  return response.json();
}
