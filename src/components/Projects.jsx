import React from 'react'
import ProjectPreview from './ProjectPreview'

const PROJECTS = [
  {id:1,title:'TechTrafficSolutions',desc:'A digital services platform offering Website Development, SEO, Meta Ads, Email-Marketing, Ecommerce Account Management and automation tools.',demo:'https://www.techtrafficsolutions.com/'},
  {id:2,title:'EpoxyFurnish Website',desc:'A full-featured MERN stack e-commerce website with an admin dashboard, CRUD operations, and integrated online payments.',demo:'https://www.epoxyfurnish.com/'},
  {id:3,title:'FlipSwitch – Flag Management SaaS',desc:'A Next.js and Prisma-based SaaS for managing feature flags with real-time updates and user roles.',demo:'https://github.com/Arpitmenaria/flipswitch-mvp'},
  {id:4,title:'AI Chatbot',desc:'An AI-powered conversational chatbot built using the MERN stack and Cohere API for natural language understanding.',demo:'https://github.com/Arpitmenaria/ai-chatbot'},
  {id:5,title:'CreatorAI – Caption & Hashtag Generator',desc:'A Cohere API–powered web app that generates engaging captions and hashtags for creators in seconds.',demo:'https://github.com/Arpitmenaria/creatorai'},
  {id:6,title:'Vishwanath Builders',desc:'A real-estate company website showcasing projects, services, and contact options in a modern, mobile-friendly design.',demo:'https://www.vishwanathbuilders.com/'},
  {id:7,title:'Brado Jewellery',desc:'A React-based jewellery brand website highlighting premium collections with elegant design and responsive layout.',demo:'https://bradojewellery.com/'},
]

function Projects(){
  return (
    <section id="projects" className="section" style={{flexDirection:'column',paddingTop:100}}>
      <div style={{width:'100%'}}>
        <div style={{textAlign:'center',marginTop:10}}>
          <h2>Projects</h2>
          <p>Click "View Demo" to open a live demo (or Code).</p>
        </div>

        <div className="projects-grid">
          {PROJECTS.map(p => (
            <div className="project-card" key={p.id}>
              <ProjectPreview />
              <div className="meta">
                <div style={{flex:1}}>
                  <h3>{p.title}</h3>
                  <p>{p.desc}</p>
                </div>
              </div>
              <div className="card-actions">
                <a href={p.demo} target="_blank" rel="noreferrer">
                  <button className="btn">View Demo</button>
                </a>
                <a href={`/projects/${p.id}`}>
                  {/* <button className="btn">Details</button> */}
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Projects
