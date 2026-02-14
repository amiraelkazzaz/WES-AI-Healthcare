import React, { useState, useEffect } from 'react';
import ChatWidget from './components/ChatWidget';

function App() {
    const [year, setYear] = useState(new Date().getFullYear());

    useEffect(() => {
        setYear(new Date().getFullYear());
    }, []);

    return (
        <div className="page">
            <header>
                <div className="logo">
                    <div className="logo-mark"></div>
                    <div className="logo-text">
                        <span className="logo-text-main">WES AI</span>
                        <span className="logo-text-sub">Smart Patient Platform</span>
                    </div>
                </div>
                <div className="tagline">
                    <span className="tagline-dot"></span>
                    DIGITAL FRONT DOOR FOR CARE
                </div>
            </header>

            <main>
                <section>
                    <h1 className="hero-heading">
                        Transforming patient access with<br /><span>intelligent AI orchestration</span>
                    </h1>
                    <p className="hero-subtitle">
                        The WES AI Smart Patient Engagement Platform acts as your hospital’s
                        digital front door — answering patient queries, guiding symptoms,
                        recommending the right specialist and tests, and booking
                        appointments in real time.
                    </p>

                    <div className="hero-cta-row">
                        <button className="btn-primary">Request executive demo</button>
                        <button className="btn-secondary">
                            <span className="btn-secondary-dot"></span>
                            See patient journey in 60s
                        </button>
                    </div>

                    <div className="hero-micro-kpis">
                        <span className="hero-micro-kpis-badge">
                            <strong>24/7</strong> AI‑powered patient access
                        </span>
                        <span>
                            <strong>30–50%</strong> fewer manual calls
                        </span>
                        <span>
                            <strong>↑</strong> physician utilization &amp; throughput
                        </span>
                    </div>

                    <div className="divider"></div>

                    <h2 className="section-heading">Built for CIOs, CMIOs and hospital boards</h2>
                    <p className="section-subtitle">
                        Modernize patient engagement without adding headcount. WES AI
                        automates access, protects clinical governance, and surfaces the
                        analytics leaders need to steer digital transformation.
                    </p>
                </section>

                <aside className="panel" aria-label="Platform snapshot">
                    <div className="panel-inner">
                        <div className="panel-header">
                            <div>
                                <div className="panel-label">Live snapshot</div>
                                <div style={{ fontSize: '13px', color: 'var(--text-main)' }}>
                                    AI assistant handling today’s patient demand
                                </div>
                            </div>
                            <div className="pill">
                                <span className="pill-dot"></span>
                                AI routing online
                            </div>
                        </div>

                        <div className="panel-grid">
                            <div className="panel-card">
                                <h3>AI‑Driven Patient Interaction</h3>
                                <p>
                                    Omnichannel conversational assistant across web, mobile and
                                    messaging — guiding symptom discussions with structured,
                                    protocol‑aligned follow‑ups.
                                </p>
                                <div className="chip-row">
                                    <span className="chip">Symptom intake</span>
                                    <span className="chip">24/7 triage</span>
                                    <span className="chip">Safe escalations</span>
                                </div>
                                <div className="mini-metric">
                                    <strong>72%</strong> of inbound questions fully resolved
                                    without human agent.
                                </div>
                            </div>

                            <div className="panel-card">
                                <h3>Smart Clinical Routing</h3>
                                <p>
                                    Aligns with hospital‑approved clinical protocols to recommend
                                    the right specialty, physician and visit type at first
                                    contact.
                                </p>
                                <div className="chip-row">
                                    <span className="chip-positive">Right‑doctor‑first‑time</span>
                                    <span className="chip">Red‑flag detection</span>
                                </div>
                                <div className="mini-metric">
                                    <strong>+18%</strong> improvement in physician utilization
                                    through better routing.
                                </div>
                            </div>
                        </div>

                        <div className="panel-grid" style={{ marginTop: '10px' }}>
                            <div className="panel-card">
                                <h3>Pre‑Visit Preparation</h3>
                                <p>
                                    Suggests relevant labs, imaging and screening based on
                                    symptoms and pathways — helping patients arrive prepared and
                                    reducing repeat visits.
                                </p>
                                <div className="chip-row">
                                    <span className="chip">Diagnostic bundles</span>
                                    <span className="chip">Configurable per site</span>
                                </div>
                            </div>

                            <div className="panel-card">
                                <h3>Automated Scheduling</h3>
                                <p>
                                    Real‑time appointment booking with your HIS/EMR, plus
                                    reminders that cut no‑shows and protect clinical capacity.
                                </p>
                                <div className="chip-row">
                                    <span className="chip">Live slots</span>
                                    <span className="chip">Reminders</span>
                                    <span className="chip">Reschedule links</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </aside>
            </main>

            <section>
                <div className="divider"></div>
                <h2 className="section-heading">Strategic value & ROI</h2>
                <p className="section-subtitle">
                    WES AI is designed as an enterprise platform — connecting patient
                    experience, clinical operations and board‑level analytics into a
                    single, secure layer.
                </p>

                <div className="feature-grid">
                    <article className="feature-card">
                        <div className="feature-tag">
                            <span className="feature-tag-bullet"></span>
                            For CIOs &amp; digital leaders
                        </div>
                        <h3>Enterprise‑grade architecture</h3>
                        <p>
                            API‑first platform with light HIS/EMR integration from day one.
                            Deploy in weeks, then deepen interoperability as your roadmap
                            evolves.
                        </p>
                    </article>

                    <article className="feature-card">
                        <div className="feature-tag">
                            <span className="feature-tag-bullet"></span>
                            For CMIOs &amp; governance
                        </div>
                        <h3>Clinical protocols in control</h3>
                        <p>
                            Symptom flows, routing rules and test suggestions are configured,
                            approved and versioned by your clinical leadership — not by the
                            model.
                        </p>
                    </article>

                    <article className="feature-card">
                        <div className="feature-tag">
                            <span className="feature-tag-bullet"></span>
                            For operations &amp; access
                        </div>
                        <h3>Lean, always‑on front door</h3>
                        <p>
                            Reduce pressure on call centers and front desks while extending
                            access hours for patients through automated digital channels.
                        </p>
                    </article>
                </div>

                <div className="roi-strip">
                    <div className="roi-pill">
                        <strong>Lower operational costs</strong> through AI‑driven self‑service
                        and automated routing.
                    </div>
                    <div className="roi-pill">
                        <strong>Higher physician utilization</strong> via right‑doctor‑first‑time
                        journeys.
                    </div>
                    <div className="roi-pill">
                        <strong>Improved throughput</strong> as patients arrive with the right
                        diagnostics already ordered.
                    </div>
                    <div className="roi-pill">
                        <strong>Stronger patient satisfaction</strong> through fast, guided and
                        personalized experiences.
                    </div>
                </div>
            </section>

            <footer>
                <span>© <span id="year">{year}</span> WES AI Smart Patient Platform</span>
                <span>Designed for secure, data‑driven hospital transformation.</span>
            </footer>
            <ChatWidget />
        </div>
    );
}

export default App;
