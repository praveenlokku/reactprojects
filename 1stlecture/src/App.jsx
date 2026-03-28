import React from 'react'
import Cards  from './componenets/cards'

const App = () => {

  const users = [
    {
      "name": "Wade Warren",
      "availability": "Available",
      "pay": "$20/hr",
      "profilepicture": "https://randomuser.me/api/portraits/men/1.jpg",
      "role": "UI/UX Designer",
      "tag": "Epic Coders",
      "skills": ["UI", "UX", "Photoshop", "Figma"],
      "about": "Wade is a 32 year old UI/UX designer with an impressive portfolio and 8+ years of experience."
    },
    {
      "name": "Maria Lopez",
      "availability": "Busy",
      "pay": "$35/hr",
      "profilepicture": "https://randomuser.me/api/portraits/women/2.jpg",
      "role": "Mobile Developer",
      "tag": "Freelancer",
      "skills": ["Android", "iOS", "Flutter", "React Native"],
      "about": "Maria is an Android and iOS developer who worked at Apple for 6 years."
    },
    {
      "name": "James Carter",
      "availability": "Available",
      "pay": "$25/hr",
      "profilepicture": "https://randomuser.me/api/portraits/men/3.jpg",
      "role": "Frontend Developer",
      "tag": "Startup Guru",
      "skills": ["HTML", "CSS", "JavaScript", "React"],
      "about": "James is a frontend expert specializing in modern React applications and UI performance."
    },
    {
      "name": "Sophia Nguyen",
      "availability": "Available",
      "pay": "$30/hr",
      "profilepicture": "https://randomuser.me/api/portraits/women/4.jpg",
      "role": "Full Stack Developer",
      "tag": "Tech Enthusiast",
      "skills": ["Node.js", "React", "MongoDB", "Express"],
      "about": "Sophia builds scalable web apps and has worked with multiple startups across Asia."
    },
    {
      "name": "Liam Johnson",
      "availability": "Busy",
      "pay": "$40/hr",
      "profilepicture": "https://randomuser.me/api/portraits/men/5.jpg",
      "role": "Backend Developer",
      "tag": "Code Ninja",
      "skills": ["PHP", "Laravel", "MySQL", "API Development"],
      "about": "Liam is a backend specialist with strong expertise in building secure APIs."
    },
    {
      "name": "Emma Wilson",
      "availability": "Available",
      "pay": "$22/hr",
      "profilepicture": "https://randomuser.me/api/portraits/women/6.jpg",
      "role": "Graphic & UI Designer",
      "tag": "Creative Minds",
      "skills": ["Photoshop", "Illustrator", "UI", "Branding"],
      "about": "Emma blends creativity with usability to design engaging digital experiences."
    },
    {
      "name": "Noah Smith",
      "availability": "Available",
      "pay": "$28/hr",
      "profilepicture": "https://randomuser.me/api/portraits/men/7.jpg",
      "role": "DevOps Engineer",
      "tag": "Cloud Experts",
      "skills": ["AWS", "Docker", "Kubernetes", "CI/CD"],
      "about": "Noah ensures smooth deployment pipelines and scalable cloud infrastructure."
    },
    {
      "name": "Olivia Brown",
      "availability": "Busy",
      "pay": "$26/hr",
      "profilepicture": "https://randomuser.me/api/portraits/women/8.jpg",
      "role": "Mobile UI Designer",
      "tag": "App Wizards",
      "skills": ["UI", "Figma", "Prototyping", "UX Research"],
      "about": "Olivia specializes in mobile-first design and user-centered interfaces."
    },
    {
      "name": "Ethan Davis",
      "availability": "Available",
      "pay": "$18/hr",
      "profilepicture": "https://randomuser.me/api/portraits/men/9.jpg",
      "role": "Junior Web Developer",
      "tag": "Learner",
      "skills": ["HTML", "CSS", "JavaScript", "Bootstrap"],
      "about": "Ethan is a passionate junior developer eager to build responsive web apps."
    },
    {
      "name": "Ava Martinez",
      "availability": "Available",
      "pay": "$32/hr",
      "profilepicture": "https://randomuser.me/api/portraits/women/10.jpg",
      "role": "Software Engineer",
      "tag": "Problem Solver",
      "skills": ["Java", "Spring Boot", "Microservices", "SQL"],
      "about": "Ava designs robust backend systems and has experience in enterprise software."
    }
  ]

  return (
    <>
    <div className="parent">
      {users.map(function (elem, idx){
        return <Cards key={idx} name={elem.name} availability={elem.availability} pay={elem.pay} profilepicture={elem.profilepicture} role={elem.role} tag={elem.tag} skills={elem.skills} about={elem.about} />
      })}
    </div>
    </>
  )
}

export default App