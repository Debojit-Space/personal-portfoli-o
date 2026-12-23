import resume from "@/content/resume/Resume Sept25.pdf";

const ExperienceSection = () => (
<section id="experience"><div className="wrap"><h2>Experience</h2>
<ol className="jobs">

<li><p className="yr">2019–2025</p>
<div><h3>Khoros</h3><small>Senior Software Engineer</small></div>
<ul>
<li>Led three engineers to build real-time tagging of social media content.</li>
<li>Designed and led Autoblock Keywords, a rule engine that filters offensive content as it arrives.</li>
<li>Fixed a race condition that had been open for 3+ years and was behind 10+ customer tickets.</li></ul></li>

<li><p className="yr">2017–2019</p>
<div><h3>SAP Labs</h3><small>Developer Associate</small></div>
<ul>
<li>Built REST and OData services for enterprise applications, and the web apps that use them.</li></ul></li>

<li><p className="yr">2013–2017</p>
<div><h3>NIT Silchar</h3><small>BTech, Computer Science &amp; Engineering</small></div>
<ul>
<li>Graduated with a CGPA of 8.13.</li></ul></li>
</ol>

<dl className="kit">
<div><dt>Languages</dt><dd>Java, Scala, Python, Ruby, JavaScript</dd></div>
<div><dt>Backend</dt><dd>Spring Boot, GraphQL, Kafka, Kubernetes, AWS</dd></div>
<div><dt>Data</dt><dd>PostgreSQL, MySQL, Cassandra, Redis, Elasticsearch</dd></div>
<div><dt>AI</dt><dd>RAG, LlamaIndex, LangChain, LangGraph, Hugging Face</dd></div></dl>

<a className="btn" href={resume} target="_blank" rel="noopener">Open my resume (PDF)</a></div></section>
);

export default ExperienceSection;
