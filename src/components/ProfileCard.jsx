import { useState } from 'react'

function ProfileCard({ name, role, bio }) {
    const [like, setLike] = useState(0);
    const [skills, setSkills] = useState(["React", "Git"]);
    const [newSkill, setNewSkill] = useState('');

    function addSkill() {
        if (!newSkill) return;
        if (!skills.includes(newSkill)) setSkills([...skills, newSkill]);
        setNewSkill('');
    }

    return (
        <div className="card">
            <h2>{name}</h2>
            <p><strong>Role:</strong> {role}</p>
            <p className="muted">{bio}</p>

            <div className="skills">
                <h3>Skills:</h3>
                <ul>
                    {skills.map((skill, index) => (
                        <li key={index}>{skill}</li>
                    ))}
                </ul>
            </div>

            <div className="actions">
                <button className="btn secondary" onClick={() => setLike(like + 1)}>Like ({like})</button>
                <input value={newSkill} onChange={e => setNewSkill(e.target.value)} className="text-input" type="text" placeholder="Add a skill..." />
                <button className="btn" onClick={addSkill}>Add Skill</button>
            </div>
        </div>
    )
}

export default ProfileCard