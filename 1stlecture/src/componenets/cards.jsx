import React from 'react'

export const cards = (props) => {
  return (
    <div className='card'>
        <div className="top">
            <p>{props.availability}</p>
            <p>{props.pay}</p>
        </div>
        <div className="center">
            <img src={props.profilepicture}alt="spiderman image" />
            <h4>{props.name}</h4>
            <p>{props.tag}</p>
            <h3>{props.role}</h3>
            <div className="skills">
                {props.skills.map((skill, idx) => (
                  <span key={idx}>{skill}</span>
                ))}
            </div>
            <p>{props.about}</p>
        </div>
        <div className="bottom">
            <button>VIew Profile</button>
        </div>
        
    </div>
  )
}

export default cards;