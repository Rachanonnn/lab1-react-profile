import ProfileCard from "./components/ProfileCard"

function App() {
  return (
    <div style={{ maxWidth: '600px', margin: '0 auto', padding: '16px' }}>
      <h1>My Team Portfolio</h1>

      <ProfileCard
        name="Rachanon Sanprasit"
        role="Student @ CEDT"
        bio="Passionate about creating backend systems and exploring new technologies."
      />

      <ProfileCard
        name="Jane Doe"
        role="Frontend Developer"
        bio="Loves crafting beautiful and user-friendly web interfaces."
      />

    </div>
  )
}

export default App
