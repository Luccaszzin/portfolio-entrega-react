import { useEffect, useState } from "react";
import Card from "@/components/Card";
import { getGithubProfile, type GithubProfile } from "@/services/api";
export default function GithubProfileCard() {
  const [profile, setProfile] = useState<GithubProfile | null>(null);
  const [error, setError] = useState(false);
  useEffect(() => {
    let active = true;
    getGithubProfile().then((data) => { if (active) setProfile(data); }).catch(() => { if (active) setError(true); });
    return () => { active = false; };
  }, []);
  return <Card><h2 className="mb-2 text-lg font-semibold">GitHub</h2>
    {error ? <p>Não foi possível carregar os dados agora.</p> : !profile ? <p>Carregando perfil...</p> :
      <p><a className="underline" href={profile.html_url} target="_blank" rel="noreferrer">@{profile.login}</a> · {profile.public_repos} repositórios públicos</p>}
  </Card>;
}
