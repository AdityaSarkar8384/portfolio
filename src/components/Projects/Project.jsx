import React from 'react'
import Card from '../Card/Card';
import "./Project.css"
import va from "../../assets/va.png"
import fw from "../../assets/fw.png"
import tti from "../../assets/tti.png"
import ise from "../../assets/ise.png"
import cb from "../../assets/cb.png"
function Project() {
  return (
    <div id="projects">
        <h1 id="para">2+ YEARS EXPERIENCED IN PROJECTS</h1>
        <div className="slider">
            <Card title="VIRTUAL ASSISTANT" image={va}/>
            <Card title="MODERN FITNESS WEBSITE" image={fw}/>
            <Card title="AI CHATBOT" image={cb}/>
            <Card title="SEARCH ENGINE" image={ise}/>
            <Card title="IMAGE GENERATOR" image={tti}/>
        </div>
    </div>
  )
}

export default Project;
