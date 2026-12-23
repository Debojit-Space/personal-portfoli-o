import { Link } from "react-router-dom";
import screener from "@/assets/screener.jpg";
import promptcraft from "@/assets/promptcraft.jpg";
import chat from "@/assets/chat.jpg";

const ProjectsSection = ({ heading: Heading = "h2" }: { heading?: "h1" | "h2" }) => (
<section id="projects"><div className="wrap"><Heading>Three AI projects you can try</Heading>

<article className="lead"><div>
<h3>Screener Query Assistant</h3>

<div className="ask">
<p><span>You type</span>companies with mcap greater than 2,000</p>
<p><span>It writes</span><b>Market Capitalization &gt; 2,000</b></p></div>

<p>Turns plain questions into working Screener queries, so you can filter stocks without learning the syntax. It searches about 350 Screener ratios and their definitions to find the right ones.</p>

<p className="made">Built with n8n, OpenAI, Pinecone, LlamaIndex and Lovable</p>

<div className="links"><a href="https://screener-spark.lovable.app/">Try the assistant</a><a href="https://github.com/Debojit-Space/screener-spark">View code</a><Link to="/tech-blogs/building-a-financial-screener-query">How I built it</Link></div></div>

<div className="shot"><img src={screener} width={720} height={450} loading="lazy" alt="Screener Query Assistant chat window" /></div></article>

<div className="pair">

<article>
<div className="shot"><img src={promptcraft} width={1200} height={750} loading="lazy" alt="Prompt Craft game asking for a prompt that makes the AI answer Paris" /></div>
<h3>Prompt Craft</h3>
<p>A 20-question game that teaches prompting. You get a target answer, such as “Paris”, and have to make the AI say it without using the word yourself.</p>
<p className="made">Built with Cloudflare, OpenAI and Vite</p>
<div className="links"><a href="https://promptcraft-1th.pages.dev/">Play the game</a><a href="https://github.com/Debojit-Space/PromptCraft">View code</a></div></article>

<article>
<div className="shot"><img src={chat} width={820} height={512} loading="lazy" alt="Debojit's Chat Assistant window" /></div>
<h3>Personal Assistance Chatbot</h3>
<p>Answers questions about me and my work, using the content of this website as its source.</p>
<p className="made">Built with Cloudflare Workers AI, Llama and RAG</p>
<div className="links"><a href="https://chat.debojitbanik.com">Ask it something</a><a href="https://github.com/Debojit-Space/PortfolioChatApp">View code</a></div></article>
</div></div></section>
);

export default ProjectsSection;
