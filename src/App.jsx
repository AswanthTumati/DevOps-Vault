import { useEffect, useMemo, useState } from "react";
import {
  Bookmark, BookOpen, ChevronDown, ChevronRight, Clipboard, ClipboardCheck,
  Code2, Command, Download, ExternalLink, FileText, Github, Heart, Home, Menu, Moon, Search,
  Sun, Tag, Terminal, X, Zap,
} from "lucide-react";
import { Link, NavLink, Route, Routes, useLocation, useNavigate, useParams } from "react-router-dom";
import { allSessions, concepts, getConcept, getRelatedSessions, getSession, searchableText } from "./data/content";
import { useApp } from "./state/AppContext";

const sectionList = [
  ["topics", "Topics Covered"], ["theory", "Theory Notes"], ["architecture", "Architecture Overview"],
  ["setup", "Setup Steps"], ["commands", "Commands Used"], ["screenshots", "Screenshots"],
  ["exercise", "Hands-on Exercise"], ["scenario", "Real-Time Scenario"], ["errors", "Common Errors"],
  ["troubleshooting", "Troubleshooting"], ["interview", "Interview Questions"],
  ["revision", "Revision Notes"], ["references", "References"], ["related", "Related Sessions"],
];

function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setSidebarOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [location.pathname]);

  return (
    <div className={`app-shell ${sidebarCollapsed ? "sidebar-collapsed" : ""}`}>
      <Header onMenu={() => setSidebarOpen(true)} />
      <Sidebar
        open={sidebarOpen}
        collapsed={sidebarCollapsed}
        onClose={() => setSidebarOpen(false)}
        onCollapse={() => setSidebarCollapsed((value) => !value)}
      />
      {sidebarOpen && <button className="sidebar-scrim" onClick={() => setSidebarOpen(false)} aria-label="Close navigation" />}
      <main className="main-content">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/concept/:conceptSlug" element={<ConceptPage />} />
          <Route path="/concept/:conceptSlug/:sessionSlug" element={<SessionPage />} />
          <Route path="/search" element={<SearchPage />} />
          <Route path="/bookmarks" element={<BookmarksPage />} />
          <Route path="/favorites" element={<FavoritesPage />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
    </div>
  );
}

function Header({ onMenu }) {
  const { theme, setTheme, quickMode, setQuickMode } = useApp();
  const [query, setQuery] = useState("");
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    setQuery(location.pathname === "/search" ? params.get("q") || "" : "");
  }, [location]);

  const submit = (event) => {
    event.preventDefault();
    if (query.trim()) navigate(`/search?q=${encodeURIComponent(query.trim())}`);
  };

  return (
    <header className="topbar">
      <div className="topbar-brand">
        <button className="icon-btn mobile-menu" onClick={onMenu} aria-label="Open navigation"><Menu size={20} /></button>
        <Link to="/" className="brand"><span className="brand-mark"><Terminal size={20} /></span><span>DevOps Vault</span></Link>
      </div>
      <form className="global-search" onSubmit={submit}>
        <Search size={18} />
        <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search docs, commands, errors..." aria-label="Global search" />
        <kbd>Enter</kbd>
      </form>
      <div className="topbar-actions">
        <button className={`quick-toggle ${quickMode ? "active" : ""}`} onClick={() => setQuickMode(!quickMode)} title="Show only setup, commands, and troubleshooting">
          <Zap size={17} /><span>Quick ref</span>
        </button>
        <button className="icon-btn" onClick={() => setTheme(theme === "dark" ? "light" : "dark")} aria-label="Toggle theme">
          {theme === "dark" ? <Sun size={19} /> : <Moon size={19} />}
        </button>
        <a className="icon-btn hide-mobile" href="https://github.com/" target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={19} /></a>
      </div>
    </header>
  );
}

function Sidebar({ open, collapsed, onClose, onCollapse }) {
  const [expanded, setExpanded] = useState(() => Object.fromEntries(concepts.map((concept) => [concept.slug, false])));
  const location = useLocation();

  useEffect(() => {
    const match = location.pathname.match(/^\/concept\/([^/]+)/);
    if (match) setExpanded((current) => ({ ...current, [match[1]]: true }));
  }, [location.pathname]);

  return (
    <aside className={`sidebar ${open ? "open" : ""}`}>
      <div className="sidebar-heading">
        {!collapsed && <span>KNOWLEDGE BASE</span>}
        <button className="icon-btn desktop-collapse" onClick={onCollapse} aria-label="Collapse sidebar">
          {collapsed ? <ChevronRight size={17} /> : <ChevronDown className="rotate-90" size={17} />}
        </button>
        <button className="icon-btn mobile-close" onClick={onClose} aria-label="Close navigation"><X size={18} /></button>
      </div>
      <nav className="primary-nav">
        <NavLink to="/" end><Home size={18} /><span>Home</span></NavLink>
        <NavLink to="/bookmarks"><Bookmark size={18} /><span>Bookmarks</span></NavLink>
        <NavLink to="/favorites"><Heart size={18} /><span>Favorite commands</span></NavLink>
      </nav>
      <div className="sidebar-divider" />
      <nav className="concept-nav">
        {concepts.map((concept) => (
          <div className="nav-concept" key={concept.slug}>
            <div className="nav-concept-row">
              <NavLink to={`/concept/${concept.slug}`} title={concept.name}>
                <span className="concept-dot" style={{ "--concept-color": concept.color }}>{concept.icon}</span>
                <span>{concept.name}</span>
              </NavLink>
              {!collapsed && (
                <button onClick={() => setExpanded((current) => ({ ...current, [concept.slug]: !current[concept.slug] }))} aria-label={`Toggle ${concept.name} sessions`}>
                  {expanded[concept.slug] ? <ChevronDown size={15} /> : <ChevronRight size={15} />}
                </button>
              )}
            </div>
            {!collapsed && expanded[concept.slug] && (
              <div className="session-nav">
                {concept.sessions.map((session) => (
                  <NavLink key={session.slug} to={`/concept/${concept.slug}/${session.slug}`}>
                    <span>{String(session.number).padStart(2, "0")}</span>{session.title}
                  </NavLink>
                ))}
              </div>
            )}
          </div>
        ))}
      </nav>
    </aside>
  );
}

function HomePage() {
  const [tag, setTag] = useState("All");
  const tags = ["All", ...concepts.map((concept) => concept.name)];
  const shown = tag === "All" ? concepts : concepts.filter((concept) => concept.name === tag);

  return (
    <div className="page-container">
      <section className="hero">
        <div className="eyebrow"><span className="status-dot" />PERSONAL ENGINEERING WIKI</div>
        <h1>Your DevOps knowledge,<br /><span>one command away.</span></h1>
        <p>A focused reference library for concepts, lab notes, setup guides, troubleshooting, and the commands you reach for every day.</p>
        <div className="hero-actions">
          <Link className="primary-button" to="/concept/docker"><BookOpen size={18} />Browse documentation</Link>
          <Link className="secondary-button" to="/favorites"><Command size={18} />Command reference</Link>
        </div>
      </section>
      <section className="home-section">
        <div className="section-heading">
          <div><p className="overline">EXPLORE BY TECHNOLOGY</p><h2>Documentation library</h2></div>
          <div className="tag-filter">
            <Tag size={16} />
            <select value={tag} onChange={(event) => setTag(event.target.value)} aria-label="Filter by tag">
              {tags.map((item) => <option key={item}>{item}</option>)}
            </select>
          </div>
        </div>
        <div className="concept-grid">
          {shown.map((concept) => <ConceptCard key={concept.slug} concept={concept} />)}
        </div>
      </section>
      <section className="quick-links">
        <Link to="/bookmarks"><Bookmark size={20} /><div><strong>Saved knowledge</strong><span>Return to bookmarked notes and sessions</span></div><ChevronRight size={18} /></Link>
        <Link to="/favorites"><Code2 size={20} /><div><strong>Favorite commands</strong><span>Your essential CLI reference in one place</span></div><ChevronRight size={18} /></Link>
        <Link to="/search?q=troubleshooting"><Zap size={20} /><div><strong>Troubleshooting index</strong><span>Find fixes across every technology</span></div><ChevronRight size={18} /></Link>
      </section>
    </div>
  );
}

function ConceptCard({ concept }) {
  return (
    <Link to={`/concept/${concept.slug}`} className="concept-card" style={{ "--concept-color": concept.color }}>
      <div className="card-top"><span className="large-concept-icon">{concept.icon}</span><ChevronRight size={19} /></div>
      <h3>{concept.name}</h3>
      <p>{concept.description}</p>
      <div className="card-meta"><FileText size={15} />{concept.sessions.length} sessions</div>
    </Link>
  );
}

function ConceptPage() {
  const { conceptSlug } = useParams();
  const concept = getConcept(conceptSlug);
  const [filter, setFilter] = useState("");
  if (!concept) return <NotFound />;
  const sessions = concept.sessions.filter((session) => `${session.title} ${session.summary} ${session.tags.join(" ")}`.toLowerCase().includes(filter.toLowerCase()));

  return (
    <div className="page-container narrow-page">
      <Breadcrumbs items={[["Home", "/"], [concept.name]]} />
      <section className="concept-header" style={{ "--concept-color": concept.color }}>
        <span className="large-concept-icon">{concept.icon}</span>
        <div><p className="overline">CONCEPT DOCUMENTATION</p><h1>{concept.name}</h1><p>{concept.description}</p></div>
      </section>
      <div className="list-toolbar">
        <div><h2>Sessions</h2><p>Reference notes organized in training order.</p></div>
        <label className="inline-search"><Search size={17} /><input value={filter} onChange={(event) => setFilter(event.target.value)} placeholder="Filter sessions..." /></label>
      </div>
      <div className="session-list">
        {sessions.map((session) => (
          <Link key={session.slug} to={`/concept/${concept.slug}/${session.slug}`} className="session-list-item">
            <span className="session-number">{String(session.number).padStart(2, "0")}</span>
            <div><h3>{session.title}</h3><p>{session.summary}</p><div className="mini-tags">{session.tags.map((item) => <span key={item}>{item}</span>)}</div></div>
            <ChevronRight size={20} />
          </Link>
        ))}
        {!sessions.length && <EmptyState icon={Search} title="No matching sessions" text="Try another title, summary, or tag." />}
      </div>
    </div>
  );
}

function SessionPage() {
  const { conceptSlug, sessionSlug } = useParams();
  const session = getSession(conceptSlug, sessionSlug);
  const { bookmarks, toggleBookmark, quickMode } = useApp();
  const [commandQuery, setCommandQuery] = useState("");
  if (!session) return <NotFound />;
  const hasOrderedContent = Boolean(session.orderedContent);
  const isBookmarked = bookmarks.some((item) => item.id === `session:${conceptSlug}/${sessionSlug}`);
  const visibleSections = hasOrderedContent
    ? [
        ...session.orderedContent.map((section) => [section.id, section.title]),
        ["errors", "Common Errors"],
        ...(!quickMode ? [["interview", "Interview Questions"], ["revision", "Revision Notes"], ["references", "References"]] : []),
        ["related", "Related Sessions"],
      ]
    : quickMode
      ? sectionList.filter(([id]) => ["setup", "commands", "errors", "troubleshooting", "related"].includes(id))
      : sectionList;

  const bookmarkSession = () => toggleBookmark({
    id: `session:${conceptSlug}/${sessionSlug}`,
    type: "session",
    title: session.title,
    subtitle: session.conceptName,
    path: `/concept/${conceptSlug}/${sessionSlug}`,
  });

  return (
    <div className="session-layout">
      <article className="session-article">
        <Breadcrumbs items={[["Home", "/"], [session.conceptName, `/concept/${conceptSlug}`], [session.title]]} />
        {quickMode && <div className="quick-banner"><Zap size={17} />Quick reference mode is on. Long-form theory is hidden.</div>}
        <header className="session-header" style={{ "--concept-color": session.color }}>
          <div className="session-kicker">{session.conceptName} / SESSION {String(session.number).padStart(2, "0")}</div>
          <div className="title-row">
            <h1>{session.title}</h1>
            <button className={`bookmark-button ${isBookmarked ? "saved" : ""}`} onClick={bookmarkSession}>
              <Bookmark size={18} fill={isBookmarked ? "currentColor" : "none"} />{isBookmarked ? "Saved" : "Save"}
            </button>
          </div>
          <p>{session.summary}</p>
          <div className="session-meta"><span>{formatDate(session.date)}</span>{session.tags.map((tag) => <Link key={tag} to={`/search?q=${encodeURIComponent(tag)}`}>#{tag}</Link>)}</div>
        </header>

        {hasOrderedContent ? (
          <OrderedSessionContent session={session} />
        ) : (
          <>
            {!quickMode && <DocSection id="topics" title="Topics Covered"><ul className="check-list">{session.topics.map((topic) => <li key={topic}>{topic}</li>)}</ul></DocSection>}
            {!quickMode && <DocSection id="theory" title="Theory Notes">{session.theory.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}<NoteBookmark session={session} label="Theory notes" /></DocSection>}
            {!quickMode && <DocSection id="architecture" title="Architecture Overview"><ArchitectureDiagram session={session} /><p>{session.architecture}</p></DocSection>}
            <DocSection id="setup" title="Setup Steps"><SetupSteps steps={session.setupSteps} /></DocSection>
            <DocSection id="commands" title="Commands Used">
              <label className="command-search"><Search size={16} /><input value={commandQuery} onChange={(event) => setCommandQuery(event.target.value)} placeholder="Search within commands..." /></label>
              <CommandList session={session} query={commandQuery} />
            </DocSection>
            {!quickMode && <DocSection id="screenshots" title="Screenshots"><ScreenshotGallery screenshots={session.screenshots} color={session.color} /></DocSection>}
            {!quickMode && <DocSection id="exercise" title="Hands-on Exercise"><Callout icon={Terminal}>{session.exercise}</Callout></DocSection>}
            {!quickMode && <DocSection id="scenario" title="Real-Time Scenario"><p>{session.scenario}</p></DocSection>}
          </>
        )}
        <DocSection id="errors" title="Common Errors"><ErrorList errors={session.errors} /></DocSection>
        {!hasOrderedContent && <DocSection id="troubleshooting" title="Troubleshooting"><TroubleshootingFlow /></DocSection>}
        {!quickMode && <DocSection id="interview" title="Interview Questions"><AccordionList items={session.interview} /></DocSection>}
        {!quickMode && <DocSection id="revision" title="Revision Notes"><ul className="revision-list">{session.revision.map((note) => <li key={note}>{note}</li>)}</ul><NoteBookmark session={session} label="Revision notes" /></DocSection>}
        {!quickMode && <DocSection id="references" title="References"><div className="reference-list">{session.references.map((reference) => <a key={reference.url} href={reference.url} target="_blank" rel="noreferrer">{reference.label}<ExternalLink size={15} /></a>)}</div></DocSection>}
        <DocSection id="related" title="Related Sessions"><RelatedPanel session={session} /></DocSection>
        <SessionPager session={session} />
      </article>
      <TableOfContents sections={visibleSections} />
    </div>
  );
}

function OrderedSessionContent({ session }) {
  return session.orderedContent.map((section) => (
    <DocSection id={section.id} title={section.title} key={section.id}>
      <div className="concept-definition">
        <span>Definition</span>
        <p>{section.definition}</p>
        {section.note && <small>{section.note}</small>}
      </div>
      <div className="ordered-groups">
        {section.groups.map((group, index) => {
          const commands = group.commandIds.map((id) => session.commands.find((command) => command.id === id)).filter(Boolean);
          const files = group.files.map((title) => session.screenshots.find((shot) => shot.title === title)).filter(Boolean);
          return (
            <section className="ordered-group" key={group.title}>
              <div className="ordered-group-heading">
                <span>{String(index + 1).padStart(2, "0")}</span>
                <div><h3>{group.title}</h3><p>{group.description}</p></div>
              </div>
              {commands.length > 0 && <div className="command-list">{commands.map((command) => <CommandCard key={command.id} command={command} session={session} />)}</div>}
              {group.runCommands?.map((command) => <CodeBlock key={command} code={command} />)}
              {files.length > 0 && <ManifestGallery files={files} />}
            </section>
          );
        })}
      </div>
    </DocSection>
  ));
}

function DocSection({ id, title, children }) {
  return <section className="doc-section" id={id}><h2><a href={`#${id}`}>#</a>{title}</h2>{children}</section>;
}

function SetupSteps({ steps }) {
  return <div className="setup-steps">{steps.map((step, index) => (
    <div className="setup-step" key={step.title}>
      <div className="step-marker"><span>{index + 1}</span>{index < steps.length - 1 && <i />}</div>
      <div className="step-content"><p className="overline">STEP {index + 1}</p><h3>{step.title}</h3><p>{step.description}</p><CodeBlock code={step.command} /><div className="step-note"><strong>Note:</strong> {step.notes}</div></div>
    </div>
  ))}</div>;
}

function CommandList({ session, query = "" }) {
  const filtered = session.commands.filter((command) => Object.values(command).join(" ").toLowerCase().includes(query.toLowerCase()));
  return <div className="command-list">{filtered.map((command) => <CommandCard key={command.id} command={command} session={session} />)}{!filtered.length && <p className="muted">No commands match this search.</p>}</div>;
}

function CommandCard({ command, session, standalone = false }) {
  const { favoriteCommands, toggleFavoriteCommand, bookmarks, toggleBookmark } = useApp();
  const favorite = favoriteCommands.some((item) => item.id === command.id);
  const bookmarkId = `command:${command.id}`;
  const saved = bookmarks.some((item) => item.id === bookmarkId);
  const payload = { ...command, conceptName: session.conceptName, sessionTitle: session.title, path: `/concept/${session.conceptSlug}/${session.slug}#commands` };
  return (
    <div className={`command-card ${standalone ? "standalone" : ""}`}>
      <div className="command-card-head">
        <div><span className="terminal-prompt">$</span><code>{command.command}</code></div>
        <div className="command-actions">
          <button className={favorite ? "active" : ""} onClick={() => toggleFavoriteCommand(payload)} title="Favorite command"><Heart size={17} fill={favorite ? "currentColor" : "none"} /></button>
          <button className={saved ? "active" : ""} onClick={() => toggleBookmark({ id: bookmarkId, type: "command", title: command.command, subtitle: `${session.conceptName} / ${session.title}`, path: payload.path })} title="Bookmark command"><Bookmark size={17} fill={saved ? "currentColor" : "none"} /></button>
        </div>
      </div>
      <CodeBlock code={command.example} />
      <div className="command-details"><p><strong>Purpose</strong>{command.purpose}</p><p><strong>Notes</strong>{command.notes}</p></div>
    </div>
  );
}

function CodeBlock({ code }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    if (await copyText(code)) {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1500);
    }
  };
  return <div className="code-block"><pre><code>{code}</code></pre><button onClick={copy}>{copied ? <ClipboardCheck size={16} /> : <Clipboard size={16} />}{copied ? "Copied" : "Copy"}</button></div>;
}

function ScreenshotGallery({ screenshots, color }) {
  const [active, setActive] = useState(null);
  return (
    <>
      <div className="screenshot-grid">{screenshots.map((shot, index) => (
        <button key={shot.title} className="screenshot-card" onClick={() => setActive(index)}>
          <MockScreenshot shot={shot} color={color} /><div><strong>{shot.title}</strong><span>{shot.caption}</span></div>
        </button>
      ))}</div>
      {active !== null && <div className="lightbox" role="dialog" aria-modal="true" onClick={() => setActive(null)}>
        <button className="lightbox-close" onClick={() => setActive(null)} aria-label="Close preview"><X /></button>
        <div className="lightbox-content" onClick={(event) => event.stopPropagation()}><MockScreenshot shot={screenshots[active]} color={color} /><h3>{screenshots[active].title}</h3><p>{screenshots[active].caption}</p></div>
      </div>}
    </>
  );
}

function ManifestGallery({ files }) {
  const [active, setActive] = useState(null);
  return (
    <>
      <div className="manifest-gallery">
        {files.map((file, index) => <ManifestFileCard key={file.title} file={file} onPreview={() => setActive(index)} />)}
      </div>
      {active !== null && <div className="lightbox" role="dialog" aria-modal="true" onClick={() => setActive(null)}>
        <button className="lightbox-close" onClick={() => setActive(null)} aria-label="Close preview"><X /></button>
        <div className="lightbox-content" onClick={(event) => event.stopPropagation()}>
          <MockScreenshot shot={files[active]} />
          <div className="lightbox-file-footer">
            <div><h3>{files[active].title}</h3><p>{files[active].caption}</p></div>
            <FileActions file={files[active]} />
          </div>
        </div>
      </div>}
    </>
  );
}

function ManifestFileCard({ file, onPreview }) {
  return <article className="manifest-file-card">
    <button className="manifest-preview" onClick={onPreview} aria-label={`Preview ${file.title}`}><MockScreenshot shot={file} /></button>
    <div className="manifest-file-footer">
      <div><strong>{file.title}</strong><span>{file.caption}</span></div>
      <FileActions file={file} />
    </div>
  </article>;
}

function FileActions({ file }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    if (await copyText(file.code)) {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1500);
    }
  };
  const download = () => {
    const blob = new Blob([file.code], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = file.title;
    anchor.click();
    URL.revokeObjectURL(url);
  };
  return <div className="file-actions">
    <button onClick={copy}>{copied ? <ClipboardCheck size={15} /> : <Clipboard size={15} />}{copied ? "Copied" : "Copy"}</button>
    <button onClick={download}><Download size={15} />Download</button>
  </div>;
}

async function copyText(text) {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Fall back for browsers that block the asynchronous clipboard API.
  }

  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.setAttribute("readonly", "");
  textarea.style.position = "fixed";
  textarea.style.opacity = "0";
  document.body.appendChild(textarea);
  textarea.select();
  const copied = document.execCommand("copy");
  textarea.remove();
  return copied;
}

function MockScreenshot({ shot, color }) {
  if (shot.type === "manifest") {
    return <div className="manifest-screen">
      <div className="manifest-titlebar"><span>{shot.title}</span><small>{shot.language}</small></div>
      <pre><code>{shot.code}</code></pre>
    </div>;
  }
  return <div className={`mock-screen ${shot.type}`} style={{ "--shot-color": color }}>
    <div className="mock-bar"><i /><i /><i /></div>
    {shot.type === "terminal" ? <div className="mock-terminal"><span>$ verify --status</span><span className="success">SUCCESS: service is healthy</span><span>3 checks passed in 0.42s</span><b>_</b></div> :
      <div className="mock-diagram"><span>CLIENT</span><i /><span>CONTROL</span><i /><span>RUNTIME</span></div>}
  </div>;
}

function ArchitectureDiagram({ session }) {
  return <div className="architecture-diagram" style={{ "--concept-color": session.color }}>
    <div><span>01</span>Client / CLI</div><ChevronRight /><div><span>02</span>{session.conceptName} Control</div><ChevronRight /><div><span>03</span>Runtime / Target</div>
  </div>;
}

function ErrorList({ errors }) {
  return <div className="error-list">{errors.map((error) => <details key={error.title}><summary>{error.title}<ChevronDown size={17} /></summary><div><p><strong>Likely cause:</strong> {error.cause}</p><p><strong>Resolution:</strong> {error.solution}</p></div></details>)}</div>;
}

function TroubleshootingFlow() {
  return <div className="troubleshooting-flow">{["Confirm scope", "Check recent changes", "Inspect status and events", "Read service logs", "Verify dependencies", "Test the fix"].map((step, index) => <div key={step}><span>{index + 1}</span>{step}</div>)}</div>;
}

function AccordionList({ items }) {
  return <div className="accordion-list">{items.map((item, index) => <details key={item.question} open={index === 0}><summary><span>Q{index + 1}</span>{item.question}<ChevronDown size={17} /></summary><p>{item.answer}</p></details>)}</div>;
}

function Callout({ icon: Icon, children }) {
  return <div className="callout"><Icon size={20} /><p>{children}</p></div>;
}

function NoteBookmark({ session, label }) {
  const { bookmarks, toggleBookmark } = useApp();
  const id = `note:${session.conceptSlug}/${session.slug}/${label.toLowerCase().replaceAll(" ", "-")}`;
  const saved = bookmarks.some((item) => item.id === id);
  return <button className={`note-bookmark ${saved ? "saved" : ""}`} onClick={() => toggleBookmark({ id, type: "note", title: label, subtitle: `${session.conceptName} / ${session.title}`, path: `/concept/${session.conceptSlug}/${session.slug}#${label.startsWith("Theory") ? "theory" : "revision"}` })}><Bookmark size={15} fill={saved ? "currentColor" : "none"} />{saved ? "Note saved" : "Bookmark this note"}</button>;
}

function RelatedPanel({ session }) {
  const related = getRelatedSessions(session);
  return <div className="related-panel">{related.map((item) => <Link key={`${item.conceptSlug}/${item.slug}`} to={`/concept/${item.conceptSlug}/${item.slug}`}><span className="concept-dot" style={{ "--concept-color": item.color }}>{item.conceptName[0]}</span><div><small>{item.conceptName}</small><strong>{item.title}</strong><span>{item.summary}</span></div><ChevronRight size={18} /></Link>)}</div>;
}

function TableOfContents({ sections }) {
  const [active, setActive] = useState(sections[0]?.[0]);
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
      if (visible[0]) setActive(visible[0].target.id);
    }, { rootMargin: "-90px 0px -65% 0px" });
    sections.forEach(([id]) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });
    return () => observer.disconnect();
  }, [sections]);
  return <aside className="toc"><p>ON THIS PAGE</p>{sections.map(([id, label]) => <a className={active === id ? "active" : ""} key={id} href={`#${id}`}>{label}</a>)}</aside>;
}

function SessionPager({ session }) {
  const concept = getConcept(session.conceptSlug);
  const index = concept.sessions.findIndex((item) => item.slug === session.slug);
  const previous = concept.sessions[index - 1];
  const next = concept.sessions[index + 1];
  return <nav className="session-pager">
    {previous ? <Link to={`/concept/${concept.slug}/${previous.slug}`}><span>PREVIOUS</span><strong>← {previous.title}</strong></Link> : <i />}
    {next ? <Link to={`/concept/${concept.slug}/${next.slug}`}><span>NEXT</span><strong>{next.title} →</strong></Link> : <i />}
  </nav>;
}

function SearchPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const query = new URLSearchParams(location.search).get("q") || "";
  const [input, setInput] = useState(query);
  const [tag, setTag] = useState("All");
  useEffect(() => setInput(query), [query]);
  const results = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    if (!normalized) return [];
    return allSessions.filter((session) => searchableText(session).includes(normalized) && (tag === "All" || session.tags.includes(tag) || session.conceptName === tag));
  }, [query, tag]);
  const tags = ["All", ...new Set(allSessions.flatMap((session) => [session.conceptName, ...session.tags]))];
  const submit = (event) => { event.preventDefault(); navigate(`/search?q=${encodeURIComponent(input.trim())}`); };

  return <div className="page-container narrow-page">
    <Breadcrumbs items={[["Home", "/"], ["Search"]]} />
    <div className="page-title"><p className="overline">GLOBAL INDEX</p><h1>Search the knowledge base</h1><p>Search notes, commands, setup steps, errors, interview questions, and tags.</p></div>
    <form className="search-page-form" onSubmit={submit}><Search /><input autoFocus value={input} onChange={(event) => setInput(event.target.value)} placeholder="Try: webhook, docker ps, state lock..." /><button>Search</button></form>
    {query && <div className="search-result-heading"><div><strong>{results.length}</strong> results for “{query}”</div><select value={tag} onChange={(event) => setTag(event.target.value)}>{tags.map((item) => <option key={item}>{item}</option>)}</select></div>}
    <div className="search-results">{results.map((session) => <SearchResult key={`${session.conceptSlug}/${session.slug}`} session={session} query={query} />)}</div>
    {query && !results.length && <EmptyState icon={Search} title="No results found" text="Try a broader command, topic, error, or technology name." />}
  </div>;
}

function SearchResult({ session, query }) {
  const context = findContext(session, query);
  return <Link className="search-result" to={`/concept/${session.conceptSlug}/${session.slug}`}><div className="result-icon" style={{ "--concept-color": session.color }}>{session.conceptName[0]}</div><div><div className="result-meta">{session.conceptName}<span>/</span>Session {session.number}</div><h3>{session.title}</h3><p>{context}</p><div className="mini-tags">{session.tags.map((tag) => <span key={tag}>{tag}</span>)}</div></div><ChevronRight /></Link>;
}

function findContext(session, query) {
  const entries = [
    session.summary, ...session.theory, ...session.setupSteps.flatMap((item) => [item.title, item.description, item.command]),
    ...session.commands.flatMap((item) => [item.command, item.purpose, item.notes]),
    ...session.errors.flatMap((item) => [item.title, item.cause, item.solution]),
    ...session.interview.flatMap((item) => [item.question, item.answer]),
  ];
  return entries.find((entry) => entry.toLowerCase().includes(query.toLowerCase())) || session.summary;
}

function BookmarksPage() {
  const { bookmarks, toggleBookmark } = useApp();
  return <CollectionPage eyebrow="PERSISTENT LIBRARY" title="Bookmarks" description="Saved sessions, notes, and commands available across visits." emptyTitle="Nothing bookmarked yet" emptyText="Save a session, note, or command and it will appear here.">
    <div className="bookmark-list">{bookmarks.map((item) => <div className="bookmark-item" key={item.id}><Link to={item.path}><span className={`type-badge ${item.type}`}>{item.type}</span><div><h3>{item.title}</h3><p>{item.subtitle}</p></div></Link><button onClick={() => toggleBookmark(item)} aria-label="Remove bookmark"><X size={17} /></button></div>)}</div>
    {!bookmarks.length && <EmptyState icon={Bookmark} title="Nothing bookmarked yet" text="Save a session, note, or command and it will appear here." />}
  </CollectionPage>;
}

function FavoritesPage() {
  const { favoriteCommands } = useApp();
  return <CollectionPage eyebrow="CLI REFERENCE" title="Favorite Commands" description="A focused collection of commands worth keeping close.">
    <div className="favorite-list">{favoriteCommands.map((command) => {
      const session = getSessionFromPath(command.path);
      return session && <CommandCard key={command.id} command={command} session={session} standalone />;
    })}</div>
    {!favoriteCommands.length && <EmptyState icon={Heart} title="No favorite commands yet" text="Use the heart button on any command to build your quick reference." />}
  </CollectionPage>;
}

function getSessionFromPath(path = "") {
  const match = path.match(/^\/concept\/([^/]+)\/([^/#]+)/);
  return match ? getSession(match[1], match[2]) : null;
}

function CollectionPage({ eyebrow, title, description, children }) {
  return <div className="page-container narrow-page"><Breadcrumbs items={[["Home", "/"], [title]]} /><div className="page-title"><p className="overline">{eyebrow}</p><h1>{title}</h1><p>{description}</p></div>{children}</div>;
}

function Breadcrumbs({ items }) {
  return <nav className="breadcrumbs" aria-label="Breadcrumb">{items.map(([label, path], index) => <span key={label}>{index > 0 && <ChevronRight size={14} />}{path ? <Link to={path}>{label}</Link> : <span>{label}</span>}</span>)}</nav>;
}

function EmptyState({ icon: Icon, title, text }) {
  return <div className="empty-state"><Icon size={30} /><h3>{title}</h3><p>{text}</p></div>;
}

function NotFound() {
  return <div className="not-found"><span>404</span><h1>Documentation not found</h1><p>The page may have moved or the link is incomplete.</p><Link className="primary-button" to="/">Return home</Link></div>;
}

function formatDate(date) {
  return new Intl.DateTimeFormat("en", { year: "numeric", month: "long", day: "numeric" }).format(new Date(`${date}T00:00:00`));
}

export default App;
