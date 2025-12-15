'use client';

import Head from 'next/head';
import { useEffect, useRef } from 'react';
import styles from '../styles/Home.module.css';

const resume = {
  name: 'Alejandro De La Mora',
  role: 'AI Solutions Architect',
  contact: {
    phone: '+1 437 243 3693',
    email: 'alex@seshwithfriends.org',
    linkedin: 'https://www.linkedin.com/in/amorac/',
    website: 'http://www.eloruga.com',
    github: 'https://github.com/Oruga420',
  },
  summary:
    'AI Solutions Architect with over a decade of experience in software delivery, automation, and full-stack development. Specializes in building scalable Agentic AI workflows, RAG systems, and secure GenAI architectures for regulated environments. Proven track record of saving organizations over $1M and 20,000+ man-hours through AI automation. Expert in Python, Next.js, GCP, and AWS, with a strong focus on governance, compliance, and driving AI adoption from prototype to production.',
  expertise: [
    'Agentic Workflows',
    'RAG & LangChain',
    'GenAI Governance',
    'Python',
    'Next.js',
    'Google Cloud Platform',
    'AWS',
    'CI/CD Pipelines',
    'Salesforce',
    'QA Engineering',
  ],
  experience: [
    {
      title: 'AI Solutions Architect',
      company: 'Assent',
      location: 'Canada',
      dates: 'Feb 2025 – Present',
      bullets: [
        'Architected and deployed GenAI solutions within a regulated compliance platform, bringing AI into production safely and auditably.',
        'Designed and built scalable Agentic workflows and custom MCP servers, resulting in over 20,000 man-hours saved annually.',
        'Increased internal AI adoption from 47% to 97% by creating tools that directly addressed operational inefficiencies.',
        'Achieved over $1 million in cost savings through automation and productivity enhancements.',
        'Established governance frameworks for LLM usage, ensuring data security and regulatory compliance.',
      ],
    },
    {
      title: 'AI Solutions Architect',
      company: 'Sesh (AI Solutions)',
      location: 'Toronto, Ontario',
      dates: 'Nov 2021 – Present',
      bullets: [
        'Designed the architecture for over 120 GenAI applications and 90+ chatbots across 30+ different clients.',
        'Specialized in “AI that ships,” moving beyond demos to production-grade workflows using Python, Vercel, and cloud infrastructure.',
        'Delivered AI training and webinars for communities like Latinas in Tech and Somos Latinos in Tech Ottawa.',
        'Leads a community of 100+ members, providing tutorials and open office hours to foster AI literacy.',
      ],
    },
    {
      title: 'Salesforce Consultant',
      company: 'Online Business Systems',
      location: 'Toronto, Ontario',
      dates: 'Jun 2024 – Nov 2024',
      bullets: [
        'Led the implementation of Salesforce Agentforce and Marketing Cloud Account Engagement for enterprise clients.',
        'Configured AI assistants and defined safe data access protocols to ensure agents fit seamlessly into existing workflows.',
        'Developed reusable patterns for AI implementations to improve maintainability and speed to market.',
      ],
    },
    {
      title: 'Salesforce Manager',
      company: 'Globalization Partners',
      location: 'Ontario, Canada',
      dates: 'Nov 2018 – Nov 2023',
      bullets: [
        'Managed a Salesforce environment for 1,000+ users, overseeing architecture, security, and integrations.',
        'Launched early GenAI initiatives, including the internal “GIA” chatbot and AI-assisted development workflows using LLMs.',
        'Bridged the gap between platform ownership and software delivery, applying best practices in data modeling and automation.',
      ],
    },
    {
      title: 'Project Manager',
      company: 'Amstar DMC',
      location: 'Mexico',
      dates: 'May 2016 – Nov 2018',
      bullets: [
        'Managed budgets up to $700,000 USD and led teams of 18+ developers and QA engineers.',
        'Oversaw complex integrations across Java, PHP, and Salesforce ecosystems, ensuring alignment with business goals.',
      ],
    },
    {
      title: 'QA/PMP',
      company: 'HCL Technologies',
      location: 'Mexico',
      dates: 'Aug 2013 – May 2016',
      bullets: [
        'Led offshore QA teams, implementing rigorous testing frameworks (Functional, Automation, Performance) pivotal for reliable software delivery.',
      ],
    },
  ],
  education: [
    {
      degree: 'Ingenieria en Sistemas (Systems Engineering)',
      school: 'Universidad Marista de MAcrida',
      dates: '2004 – 2007',
    },
  ],
};

export default function Home() {
  const canvasRef = useRef(null);
  const pageRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl = canvas.getContext('webgl');
    if (!gl) return;

    const vertexSource = `
      attribute vec2 position;
      void main() {
        gl_Position = vec4(position, 0.0, 1.0);
      }
    `;

    const fragmentSource = `
      precision mediump float;
      uniform float u_time;
      uniform vec2 u_resolution;

      vec3 palette(float t) {
        vec3 a = vec3(0.1, 0.2, 0.55);
        vec3 b = vec3(0.1, 0.4, 0.6);
        vec3 c = vec3(0.25, 0.6, 0.9);
        vec3 d = vec3(0.2, 0.9, 0.8);
        return a + b * cos(6.28318 * (c * t + d));
      }

      void main() {
        vec2 st = gl_FragCoord.xy / u_resolution.xy;
        st -= 0.5;
        st.x *= u_resolution.x / u_resolution.y;
        float r = length(st) * 2.0;
        float angle = atan(st.y, st.x);
        float wave = sin(angle * 3.0 + u_time * 0.6) * 0.1;
        float glow = smoothstep(0.8, 0.2, r + wave);
        vec3 color = palette(r + u_time * 0.1) * glow;
        color = mix(color, vec3(0.9, 0.97, 1.0), 0.3);
        gl_FragColor = vec4(color, 0.8);
      }
    `;

    const createShader = (type, source) => {
      const shader = gl.createShader(type);
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
        console.error(gl.getShaderInfoLog(shader));
        gl.deleteShader(shader);
        return null;
      }
      return shader;
    };

    const vertexShader = createShader(gl.VERTEX_SHADER, vertexSource);
    const fragmentShader = createShader(gl.FRAGMENT_SHADER, fragmentSource);
    if (!vertexShader || !fragmentShader) return;

    const program = gl.createProgram();
    gl.attachShader(program, vertexShader);
    gl.attachShader(program, fragmentShader);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      console.error(gl.getProgramInfoLog(program));
      return;
    }

    const positionBuffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, positionBuffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);

    const positionLocation = gl.getAttribLocation(program, 'position');
    const timeLocation = gl.getUniformLocation(program, 'u_time');
    const resolutionLocation = gl.getUniformLocation(program, 'u_resolution');

    gl.useProgram(program);
    gl.enableVertexAttribArray(positionLocation);
    gl.vertexAttribPointer(positionLocation, 2, gl.FLOAT, false, 0, 0);

    let animationFrame;

    const resize = () => {
      const { clientWidth, clientHeight } = canvas.parentElement;
      const ratio = window.devicePixelRatio || 1;
      canvas.width = clientWidth * ratio;
      canvas.height = clientHeight * ratio;
      gl.viewport(0, 0, canvas.width, canvas.height);
    };

    const render = (time) => {
      gl.uniform1f(timeLocation, time * 0.001);
      gl.uniform2f(resolutionLocation, canvas.width, canvas.height);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      animationFrame = requestAnimationFrame(render);
    };

    resize();
    animationFrame = requestAnimationFrame(render);
    window.addEventListener('resize', resize);

    return () => {
      cancelAnimationFrame(animationFrame);
      window.removeEventListener('resize', resize);
      gl.deleteBuffer(positionBuffer);
      gl.deleteProgram(program);
      gl.deleteShader(vertexShader);
      gl.deleteShader(fragmentShader);
    };
  }, []);

  const handleDownloadPdf = async () => {
    if (!pageRef.current) return;
    const [{ jsPDF }, html2canvas] = await Promise.all([import('jspdf'), import('html2canvas')]);

    const renderPdf = async (scale, quality) => {
      const canvas = await html2canvas.default(pageRef.current, {
        scale,
        useCORS: true,
        backgroundColor: '#f8fbff',
        windowWidth: pageRef.current.scrollWidth,
      });
      const imgData = canvas.toDataURL('image/jpeg', quality);
      const pdf = new jsPDF('p', 'pt', [canvas.width, canvas.height]);
      pdf.addImage(imgData, 'JPEG', 0, 0, canvas.width, canvas.height, '', 'FAST');
      return pdf;
    };

    let pdf = await renderPdf(1.4, 0.82);
    const blob = pdf.output('blob');
    if (blob.size > 2 * 1024 * 1024) {
      pdf = await renderPdf(1.0, 0.78);
    }
    pdf.save('alejandro-de-la-mora-resume.pdf');
  };

  return (
    <>
      <Head>
        <title>Alejandro De La Mora | AI Solutions Architect</title>
        <meta
          name="description"
          content="AI Solutions Architect specializing in Agentic workflows, RAG, and secure GenAI delivery."
        />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>
      <main className={styles.shell}>
        <div className={styles.page} ref={pageRef}>
          <section className={styles.hero}>
            <canvas ref={canvasRef} className={styles.webgl} aria-hidden />
            <div className={styles.headerText}>
              <p className={styles.role}>Role</p>
              <h1 className={styles.name}>{resume.name}</h1>
              <p className={styles.title}>{resume.role}</p>
              <p className={styles.summary}>{resume.summary}</p>
              <button className={styles.pdfButton} onClick={handleDownloadPdf}>
                Download PDF
              </button>
            </div>
            <aside className={styles.contactCard}>
              <p className={styles.contactLabel}>Contact</p>
              <div className={styles.contactItem}>
                <span>Phone</span>
                <a href={`tel:${resume.contact.phone}`}>{resume.contact.phone}</a>
              </div>
              <div className={styles.contactItem}>
                <span>Email</span>
                <a href={`mailto:${resume.contact.email}`}>{resume.contact.email}</a>
              </div>
              <div className={styles.contactItem}>
                <span>LinkedIn</span>
                <a href={resume.contact.linkedin} target="_blank" rel="noreferrer">
                  linkedin.com/in/amorac
                </a>
              </div>
              <div className={styles.contactItem}>
                <span>Website</span>
                <a href={resume.contact.website} target="_blank" rel="noreferrer">
                  eloruga.com
                </a>
              </div>
              <div className={styles.contactItem}>
                <span>GitHub</span>
                <a href={resume.contact.github} target="_blank" rel="noreferrer">
                  github.com/Oruga420
                </a>
              </div>
            </aside>
          </section>

          <section className={styles.expertise}>
            <h2>Areas of Expertise</h2>
            <div className={styles.tags}>
              {resume.expertise.map((item) => (
                <span key={item} className={styles.tag}>
                  {item}
                </span>
              ))}
            </div>
          </section>

          <section className={styles.experience}>
            <h2>Work Experience</h2>
            <div className={styles.timeline}>
              {resume.experience.map((role) => (
                <article key={`${role.company}-${role.title}`} className={styles.card}>
                  <header className={styles.cardHeader}>
                    <div>
                      <p className={styles.cardTitle}>{role.title}</p>
                      <p className={styles.cardCompany}>{role.company}</p>
                      <p className={styles.cardMeta}>
                        {role.location} | {role.dates}
                      </p>
                    </div>
                    <div className={styles.bubble}>{role.title.split(' ')[0]}</div>
                  </header>
                  <ul className={styles.bullets}>
                    {role.bullets.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </section>

          <section className={styles.education}>
            <h2>Education</h2>
            {resume.education.map((edu) => (
              <div key={edu.degree} className={styles.eduItem}>
                <p className={styles.cardTitle}>{edu.degree}</p>
                <p className={styles.cardCompany}>{edu.school}</p>
                <p className={styles.cardMeta}>{edu.dates}</p>
              </div>
            ))}
          </section>
        </div>
      </main>
    </>
  );
}
