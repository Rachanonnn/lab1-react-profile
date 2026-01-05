import { useState } from 'react'

function ProfileCard({ name, role, bio }) {
    const [like, setLike] = useState(0);

    return (
        <div style={{ border: '1px solid #ccc', padding: '16px', borderRadius: '8px', marginBottom: '16px' }}>
            <h2>{name}</h2>
            <p><strong>Role:</strong> {role}</p>
            <p>{bio}</p>

            <button onClick={() => setLike(like + 1)}>Like ({like})</button>
        </div>
    )
}

export default ProfileCard