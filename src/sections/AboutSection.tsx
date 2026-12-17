import { ArrowUpRight, Plus } from 'lucide-react';
import { orbitTools } from '../components/ui/ToolLogos';
import { personalInfo } from '../data/personal';

const toolGroups = [
  { name: 'Development', tools: ['Node.js', 'Visual Studio Code', 'Google Antigravity', 'OpenAI Codex'], extra: ['React', 'TypeScript', 'JavaScript', 'Express.js', 'Tauri', 'Electron', 'Rust', 'Android', 'Jetpack Compose'] },
  { name: 'Design', tools: ['Adobe Photoshop', 'Canva'], extra: [] },
  { name: 'Database', tools: ['MongoDB'], extra: [] },
  { name: 'Creative Tools', tools: ['DaVinci Resolve', 'FL Studio'], extra: ['ESP32', 'C', 'Python'] },
  { name: 'Security', tools: [], extra: ['Linux', 'Nmap', 'Wireshark', 'Burp Suite'] },
];

export function AboutSection() {
  return (
    <section id="about" className="studio-section about-section" aria-labelledby="about-title">
      <div className="section-container">
        <div className="about-editorial">
          <div>
            <span className="studio-mono studio-index">03 / ABOUT</span>
            <h2 className="studio-display" id="about-title">Curious by nature.<br /><em>Creative by choice.</em></h2>
            <div className="about-copy">{personalInfo.about.paragraphs.slice(0, 2).map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</div>
            <p className="about-note">I’m drawn to projects where the way something works and the way it feels are both part of the problem.</p>
            {personalInfo.links.resume && <a className="studio-outline studio-mono" href={personalInfo.links.resume} target="_blank" rel="noopener noreferrer">View résumé <ArrowUpRight size={14} /></a>}
          </div>
          {personalInfo.portrait.available && (
            <figure className="about-portrait">
              <img src={personalInfo.portrait.src} alt={personalInfo.portrait.alt} width={680} height={997} loading="lazy" decoding="async" />
              <figcaption className="studio-mono">Ankan Paul / Kolkata</figcaption>
            </figure>
          )}
        </div>
        <div className="tool-index">
          <h3>The tools I reach for<span>.</span></h3>
          <div>
            {toolGroups.map(({ name, tools, extra }, index) => (
              <details key={name} open={index === 0}>
                <summary><span>{name}</span><Plus size={17} aria-hidden="true" /></summary>
                <ul>
                  {tools.map((name) => {
                    const tool = orbitTools.find((item) => item.name === name);
                    return tool && <li key={tool.id}><a href={tool.href} target="_blank" rel="noopener noreferrer">
                      <img src={`/images/tools/${tool.icon}`} alt="" width={17} height={17} loading="lazy" />{tool.name} <ArrowUpRight size={12} />
                    </a></li>;
                  })}
                  {extra.map((item) => <li key={item}>{item}</li>)}
                </ul>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
