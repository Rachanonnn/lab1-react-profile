import ProfileCard from "./components/ProfileCard"
import { useEffect, useState } from "react"

function App() {
  const [githubData, setGithubData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem('theme') || 'light'
    } catch {
      return 'light'
    }
  })
  const username = "Rachanonnn";

  useEffect(() => {
    setLoading(true);
    setError(null);
    setGithubData(null);

    fetch(`https://api.github.com/users/${username}`)
      .then(response => {
        if (!response.ok) {
          if (response.status === 404) throw new Error('User not found');
          throw new Error('Error fetching GitHub data');
        }
        return response.json();
      })
      .then(data => setGithubData(data))
      .catch(err => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    localStorage.setItem('theme', theme)
  }, [theme])

  return (
    <div className="container">
      <div className="header">
        <h1 className="title">My Team Portfolio</h1>
        <button className="theme-toggle" onClick={() => setTheme(prev => prev === 'dark' ? 'light' : 'dark')}>{theme === 'dark' ? 'Light' : 'Dark'}</button>
      </div>

      {loading ? (
        <div className="card skeleton">
          <div className="line big" style={{width:'60%'}} />
          <div className="line" style={{width:'40%'}} />
          <div className="line" style={{width:'80%'}} />
          <div className="line" style={{width:'50%'}} />
        </div>
      ) : error ? (
        <p style={{ color: '#b00' }}>{error === 'User not found' ? 'User not found' : error}</p>
      ) : githubData ? (
        <ProfileCard
          name={githubData.name || githubData.login}
          role="Student @ CEDT"
          bio={githubData.bio || "No bio available."}
        />
      ) : null}

    </div>
  )
}

export default App
