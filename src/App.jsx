import ProfileCard from "./components/ProfileCard"
import { useEffect, useState } from "react"

function App() {
  const [githubData, setGithubData] = useState(null);
  const username = "Rachanonnn";

  useEffect(() => {
    fetch(`https://api.github.com/users/${username}`)
      .then(response => response.json())
      .then(data => setGithubData(data))
      .catch(error => console.error('Error fetching GitHub data:', error));
  }, []);

  return (
    <div style={{ maxWidth: '600px', margin: '0 auto', padding: '16px' }}>
      <h1>My Team Portfolio</h1>

      {githubData ? (
        <ProfileCard
          name={githubData.name || githubData.login}
          role="Student @ CEDT"
          bio={githubData.bio || "No bio available."}
        />
      ) : (
        <p style={{ color: '#666' }}>Loading data from Github...</p>
      )}

    </div>
  )
}

export default App
