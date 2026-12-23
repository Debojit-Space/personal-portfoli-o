import resume from "@/content/resume/Debojit Kangsa Banik Resume Dec 2026.pdf";

const ExperienceSection = () => (
<section id="experience"><div className="wrap"><h2>Experience</h2>
<ol className="jobs">

<li><p className="yr">2026</p>
<div><h3>Mphasis</h3><small>Delivery Module Lead</small></div>
<ul>
<li>Led a team of three engineers and built multiple AI chat agents on the Sierra platform for a leading global bank’s customer app, supporting multiple customer journeys such as viewing transaction history.</li>
<li>Managed the work and coordinated with the product manager, engineering manager and other engineers to build each agent.</li>
<li>Identified the APIs each journey needed and integrated the agents into the bank’s app.</li>
<li>Designed prompts, instructions, guardrails and handoffs between agents, and tested the agents with evals and rubrics.</li>
<li>Researched and built conversational AI solutions with the RASA CALM framework.</li>
<li>Worked mostly in TypeScript, with the Sierra SDK and MCP, using Copilot to write code.</li></ul></li>

<li><p className="yr">2019–2025</p>
<div><h3>Khoros</h3><small>Senior Software Engineer</small></div>
<ul>
<li>Led a team of three engineers to design and build Label Tagging Microcode, which tags social media content in real time using predefined rules.</li>
<li>Designed Autoblock Keywords, a real-time rule engine that filters offensive content, and led its implementation.</li>
<li>Worked with product managers to design the Analytics V2 REST endpoints behind the analytics apps, and led their development.</li>
<li>Fixed a race condition that was more than 3 years old and behind 10+ customer tickets, making the platform more stable.</li>
<li>Built Twitter Themes, which clusters social conversations using unsupervised machine learning.</li>
<li>Worked with Java, Scala, Ruby on Rails, React, Kafka, Elasticsearch and AWS.</li></ul></li>

<li><p className="yr">2017–2019</p>
<div><h3>SAP Labs</h3><small>Developer Associate</small></div>
<ul>
<li>Built REST and OData services for enterprise applications.</li>
<li>Built the responsive web apps that use those services, as part of full-stack work.</li>
<li>Worked with Java, SAP HANA and SAPUI5.</li></ul></li>

<li><p className="yr">2013–2017</p>
<div><h3>NIT Silchar</h3><small>BTech, Computer Science &amp; Engineering</small></div>
<ul>
<li>Graduated with a CGPA of 8.13.</li></ul></li>
</ol>

<dl className="kit">
<div><dt>Languages</dt><dd>Java, TypeScript, JavaScript, Scala, Python, Ruby</dd></div>
<div><dt>Backend</dt><dd>Spring Boot, GraphQL, Kafka, Kubernetes, AWS</dd></div>
<div><dt>Data</dt><dd>PostgreSQL, MySQL, Cassandra, Redis, Elasticsearch</dd></div>
<div><dt>AI</dt><dd>Sierra, RASA CALM, MCP, RAG, LlamaIndex, LangChain, LangGraph, Hugging Face</dd></div></dl>

<a className="btn" href={resume} target="_blank" rel="noopener">Open my resume (PDF)</a></div></section>
);

export default ExperienceSection;
