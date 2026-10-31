// src/components/ProjectJs.jsx
import React from 'react';
import ProjectCard from './ProjectCard';
import '../styles/projects.css';

const projects = [
  {
    title: 'Robert V. Finley Legacy Project – Paul AI',
    technologies: ['Python', 'FastAPI', 'PostgreSQL', 'Qdrant', 'OpenAI'],
    details: [
      'Developed backend components of an AI-powered knowledge assistant using FastAPI, PostgreSQL for application data, and Qdrant for vector storage.',
      'Contributed to document ingestion workflows involving source extraction, content normalization, document versioning, text chunking, and embedding generation using OpenAI’s text-embedding-3-small.',
      'Implemented components of a Retrieval-Augmented Generation (RAG) pipeline combining dense vector retrieval from Qdrant with PostgreSQL full-text search for hybrid retrieval.',
      'Worked on Reciprocal Rank Fusion (RRF) to combine retrieval results and evidence evaluation logic to assess retrieved context before response generation.',
      'Contributed to session-based conversation handling and WordPress chatbot integration using an iframe.',
    ],
  },
  {
    title: 'The Ark – Social Media Application',
    technologies: ['React Native', 'Backend Development'],
    details: [
      'Resolved React Native application issues and contributed to an administrative panel UI revamp.',
      'Implemented backend post view-count tracking and category-based organization across posts, polls, reels, and other content types.',
      'Supported backend enhancements for the application’s email template revamp.',
    ],
  },
  {
    title: 'Ark Bifrost Portal – AWS Cloud Access Management',
    technologies: ['Go', 'AWS'],
    details: [
      'Contributed to an internal cloud access management platform developed using Go and AWS for permission-based access to cloud resources.',
      'Implemented inbound rules management functionality within the platform’s cloud access control capabilities.',
    ],
  },
  {
    title: 'Advanced Native Missions',
    technologies: ['Node.js', 'Express.js', 'PostgreSQL', 'Stripe', 'Salesforce'],
    details: [
      'Developed backend application functionality using Node.js, Express.js, and PostgreSQL.',
      'Contributed to payment refund processing through Stripe, Salesforce integration, and user login / authentication logic.',
    ],
  },
];

const collegeProjects = [
  {
    title: 'Crowd-Fund-Chain',
    image: 'https://github.com/Karthik-02/crowdfundchain/assets/81423983/b1cf6255-7c9e-4929-b481-329ba2752629',
    technologies: ['React', 'ViteJS', 'TailwindCSS', 'Thirdweb.js', 'Metamask', 'Sepolia Ethereum'],
    repository: 'https://github.com/Karthik-02/crowdfundchain',
  },
  {
    title: 'Plagiarism Detector',
    image: 'https://github.com/Karthik-02/plagiarism-detection/assets/81423983/68ab81eb-da46-4180-b25e-5cd88a609da9',
    technologies: ['NLP', 'Web Scraping', 'Data Visualization'],
    repository: 'https://github.com/Karthik-02/plagiarism-detection',
  },
  {
    title: 'Immersive Spatial Simulator',
    image: 'https://cdn2.unrealengine.com/hlod-water-support-in-unreal-engine-5-1-1920x1080-e402b5c30a87.jpg',
    technologies: ['Arduino IDE', 'Unreal Engine'],
    repository: 'https://github.com/Karthik-02',
  },
  {
    title: 'RASA Math Bot',
    image: 'https://user-images.githubusercontent.com/81423983/221856242-c5c7bfa9-ec2e-4f24-b645-b8f2c9dc4445.png',
    technologies: ['RASA', 'ngrok', 'Twilio', 'WhatsApp Bot'],
    repository: 'https://github.com/Karthik-02/rasa_math_bot',
  },
  {
    title: 'Indian House Rent Estimator',
    image: 'https://user-images.githubusercontent.com/81423983/213903728-55cd2099-8d14-4ec4-af2f-9bce73130f32.JPG',
    technologies: ['Django', 'LSTM Neural Network'],
    repository: 'https://github.com/Karthik-02/rent_project',
  },
  {
    title: 'NIFTY-50 Stock Predictor',
    image: 'https://user-images.githubusercontent.com/81423983/209104923-30f85182-7412-41fd-a2c8-dc55f22e3fca.png',
    technologies: ['Flask', 'ARIMA'],
    repository: 'https://github.com/Karthik-02/nifty-50-MLproject',
  },
];

const ProjectJs = () => (
  <div className="projects-container">
    <div className="projects-section">
      <div className="projects-header">
        <h2>Projects</h2>
        <p>// {projects.length} projects</p>
      </div>
      <div className="projects-wrapper">
        {projects.map((project, i) => (
          <ProjectCard key={i} project={project} />
        ))}
      </div>
    </div>

    <div className="projects-section">
      <div className="projects-header">
        <h2>College Projects</h2>
        <p>// {collegeProjects.length} repositories · click a card to explore</p>
      </div>
      <div className="projects-wrapper">
        {collegeProjects.map((project, i) => (
          <ProjectCard key={i} project={project} />
        ))}
      </div>
    </div>
  </div>
);

export default ProjectJs;
