import { useState } from 'react'

function App() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <div className="min-h-screen bg-white text-gray-900">
      <Nav menuOpen={menuOpen} setMenuOpen={setMenuOpen} />
      <Hero />
      <About />
      <Projects />
      <Contact />
      <Footer />
    </div>
  )
}

function Nav({ menuOpen, setMenuOpen }: { menuOpen: boolean; setMenuOpen: (v: boolean) => void }) {
  const links = ['About', 'Projects', 'Contact']
  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur border-b border-gray-100">
      <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
        <a href="#" className="text-lg font-bold tracking-tight">
          Hogan<span className="text-indigo-500">.dong</span>
        </a>
        <nav className="hidden md:flex gap-8 text-sm font-medium text-gray-600">
          {links.map(l => (
            <a key={l} href={`#${l.toLowerCase()}`} className="hover:text-indigo-600 transition-colors">
              {l}
            </a>
          ))}
        </nav>
        <button className="md:hidden text-gray-600" onClick={() => setMenuOpen(!menuOpen)}>
          <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 6h16M4 12h16M4 18h16"/></svg>
        </button>
      </div>
      {menuOpen && (
        <div className="md:hidden border-t border-gray-100 bg-white px-6 py-4 flex flex-col gap-3 text-sm font-medium text-gray-600">
          {links.map(l => (
            <a key={l} href={`#${l.toLowerCase()}`} onClick={() => setMenuOpen(false)} className="hover:text-indigo-600">
              {l}
            </a>
          ))}
        </div>
      )}
    </header>
  )
}

function Hero() {
  const tags = ['Python', 'Java', 'C++', 'TypeScript', 'React', 'FastAPI', 'PyTorch', 'OpenAI', 'Rust', 'SQL']
  return (
    <section className="max-w-5xl mx-auto px-6 pt-24 pb-20 text-center">
      <img
        src="https://avatars.githubusercontent.com/u/224991727?v=4"
        alt="Hogan Dong"
        className="w-28 h-28 rounded-full mx-auto border-2 border-indigo-100 shadow-lg mb-6"
      />
      <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-3">
        Haozheng (<span className="text-gradient">Hogan</span>) Dong
      </h1>
      <p className="text-lg text-gray-500 mb-2">CS @ CityUHK (Dongguan) · Class of 2027</p>
      <p className="text-base text-gray-400 mb-8">I build AI agents, full-stack apps, and explore systems</p>
      <div className="flex flex-wrap justify-center gap-2 max-w-xl mx-auto">
        {tags.map(t => (
          <span key={t} className="px-3 py-1 text-xs font-medium bg-gray-50 border border-gray-100 rounded-full text-gray-600 hover:border-indigo-200 hover:text-indigo-600 transition-colors cursor-default">
            {t}
          </span>
        ))}
      </div>
    </section>
  )
}

function About() {
  const items = [
    {
      title: 'Education',
      content: [
        'BSc Computer Science @ City University of Hong Kong (Dongguan)',
        'Expected 2027 | CGPA: 3.31/4.3',
        'Relevant: Data Structures, Algorithms, ML, Database Systems, OS',
      ],
    },
    {
      title: 'Research',
      content: [
        'Reproduced BatteryML & BatteryLife — ML models for battery SOH prediction',
        'Worked with time-series architectures: LSTM, Transformer, Autoformer, PatchTST',
        'Processed multi-dataset battery aging data across 10+ battery types',
      ],
    },
    {
      title: 'Internship',
      content: [
        'AI Interview Chatbot — CityU-DG IT Office',
        'Built LLM-powered interview practice platform for students',
        'Full-stack: Python backend + React frontend + prompt engineering',
      ],
    },
    {
      title: 'Awards & Leadership',
      content: [
        'CCPC Jiangxi Provincial Invitational — Bronze Medal',
        'Challenge Cup Greater Bay Area — 3rd Prize (Provincial)',
        'Tencent Cloud Practitioner Certified',
        'President, Henan Alumni Association | VP, Table Tennis Club | VP, Cycling Club',
      ],
    },
  ]
  return (
    <section id="about" className="max-w-5xl mx-auto px-6 py-20 border-t border-gray-100">
      <h2 className="text-3xl font-bold text-center mb-12">About</h2>
      <div className="grid md:grid-cols-2 gap-6">
        {items.map(item => (
          <div key={item.title} className="bg-gray-50 rounded-xl p-6 border border-gray-100 hover:border-indigo-100 transition-colors">
              <h3 className="font-semibold text-indigo-600 mb-3 text-sm uppercase tracking-wide">{item.title}</h3>
            <ul className="text-sm text-gray-600 space-y-1.5">
              {item.content.map((c, i) => <li key={i} className="leading-relaxed">{c}</li>)}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}

function Projects() {
  const projects = [
    {
      title: 'RAG Research Agent',
      desc: 'LLM-powered paper retrieval & QA agent with vector search. Upload PDFs, ask questions, get cited answers.',
      tags: ['Python', 'ChromaDB', 'React', 'OpenAI'],
      status: 'active',
    },
    {
      title: 'MCP Server Toolkit',
      desc: 'Model Context Protocol server bridging AI agents to filesystem, Git, and database tool access.',
      tags: ['Python', 'JSON-RPC', 'FastAPI'],
      status: 'active',
    },
    {
      title: 'Multi-Agent Playground',
      desc: 'Collaborative AI agent simulation — PM writes specs, Dev generates code, Reviewer audits.',
      tags: ['React', 'TypeScript', 'LLM APIs'],
      status: 'active',
    },
    {
      title: 'SkVM Explorer',
      desc: 'Annotated fork of SJTU-IPADS SkVM with study guide and architecture notes for systems learners.',
      tags: ['Rust', 'Systems', 'VM'],
      status: 'wip',
    },
  ]
  return (
    <section id="projects" className="max-w-5xl mx-auto px-6 py-20 border-t border-gray-100">
      <h2 className="text-3xl font-bold text-center mb-12">Projects</h2>
      <div className="grid md:grid-cols-2 gap-6">
        {projects.map(p => (
          <div key={p.title} className="bg-white border border-gray-100 rounded-xl p-6 hover:shadow-md hover:border-indigo-100 transition-all">
            <div className="flex items-center gap-2 mb-2">
              <h3 className="font-semibold text-gray-900">{p.title}</h3>
              {p.status === 'active' ? (
                <span className="text-xs px-2 py-0.5 bg-green-50 text-green-600 rounded-full border border-green-200">Active</span>
              ) : (
                <span className="text-xs px-2 py-0.5 bg-amber-50 text-amber-600 rounded-full border border-amber-200">WIP</span>
              )}
            </div>
            <p className="text-sm text-gray-500 mb-4">{p.desc}</p>
            <div className="flex flex-wrap gap-1.5">
              {p.tags.map(t => (
                <span key={t} className="text-[11px] px-2 py-0.5 bg-gray-50 text-gray-500 rounded">{t}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

function Contact() {
  return (
    <section id="contact" className="max-w-5xl mx-auto px-6 py-20 border-t border-gray-100 text-center">
      <h2 className="text-3xl font-bold mb-6">Contact</h2>
      <p className="text-gray-500 mb-8 max-w-md mx-auto">
        Looking for a 2026 internship. Interested in AI agents, MCP, and systems work. Say hi.
      </p>
      <div className="flex justify-center gap-6 flex-wrap">
        <a href="mailto:hogan.d.486@gmail.com" className="flex items-center gap-2 px-5 py-3 bg-gray-50 border border-gray-100 rounded-xl text-sm font-medium text-gray-700 hover:border-indigo-200 hover:text-indigo-600 transition-colors">
          <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="2" y="4" width="14" height="11" rx="2"/><path d="M2 6l7 5 7-5"/></svg>
          hogan.d.486@gmail.com
        </a>
        <a href="https://github.com/HoganDong486" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-5 py-3 bg-gray-50 border border-gray-100 rounded-xl text-sm font-medium text-gray-700 hover:border-indigo-200 hover:text-indigo-600 transition-colors">
          <svg width="18" height="18" fill="currentColor"><path fillRule="evenodd" d="M9 0C4.03 0 0 4.03 0 9c0 3.97 2.58 7.34 6.15 8.53.45.08.62-.2.62-.43 0-.21-.01-.78-.01-1.53-2.5.54-3.03-1.2-3.03-1.2-.41-1.04-1-1.32-1-1.32-.82-.56.06-.55.06-.55.9.06 1.38.93 1.38.93.8 1.38 2.1.98 2.62.75.08-.58.31-.98.57-1.2-2-.23-4.1-1-4.1-4.45 0-.98.35-1.78.93-2.41-.1-.23-.4-1.14.08-2.38 0 0 .75-.24 2.46.92A8.56 8.56 0 019 4.35c.76 0 1.52.1 2.24.3 1.7-1.16 2.45-.92 2.45-.92.49 1.24.18 2.15.09 2.38.58.63.92 1.43.92 2.41 0 3.46-2.1 4.22-4.1 4.44.32.28.6.82.6 1.66 0 1.2-.01 2.17-.01 2.47 0 .24.16.52.62.43A9 9 0 009 0z"/></svg>
          GitHub
        </a>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="border-t border-gray-100 py-8 text-center text-xs text-gray-400">
      &copy; {new Date().getFullYear()} Haozheng (Hogan) Dong. Built with React + Tailwind CSS.
    </footer>
  )
}

export default App
