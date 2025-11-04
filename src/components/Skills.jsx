import React from 'react'


const SKILLS = ['HTML','CSS','JavaScript','React.js','Node.js','Express.js','MongoDB','Python','DevOps','Docker',]


function Skills(){
return (
<section id="skills" className="section" style={{paddingTop:60}}>
<div className="overlay">
<h2>Skills</h2>
<div className="skills-grid">
{SKILLS.map(s=> <div key={s} className="skill-pill">{s}</div>)}
</div>
</div>
</section>
)
}


export default Skills