import React, { useState } from 'react';
import { 
  Video, Users, FileText, LayoutDashboard, PlusCircle, CheckCircle, 
  Clock, ArrowRight, UploadCloud, ShieldCheck, DollarSign, 
  ExternalLink, Sparkles, AlertCircle, Compass, Play, Check, RefreshCw
} from 'lucide-react';

// Vetted Mock Creators
const INITIAL_CREATORS = [
  {
    id: 1,
    name: 'Sarah Jenkins',
    demographics: 'Female, 26, USA',
    industry: 'Health & Wellness, Skincare',
    matchScore: 98,
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200',
    sampleTitle: 'Wellness Matcha Unboxing',
    views: '42K',
    videoType: 'UGC Organic Review'
  },
  {
    id: 2,
    name: 'Marcus Chen',
    demographics: 'Male, 29, Canada',
    industry: 'SaaS, Productivity, Finance',
    matchScore: 95,
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200',
    sampleTitle: 'Taskify App Walkthrough',
    views: '128K',
    videoType: 'Dynamic App Demo'
  },
  {
    id: 3,
    name: 'Alisha Patel',
    demographics: 'Female, 23, UK',
    industry: 'Fashion, Lifestyle, D2C',
    matchScore: 91,
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200',
    sampleTitle: 'Summer Fit & Lookbook',
    views: '75K',
    videoType: 'ASMR Hook Styling'
  },
  {
    id: 4,
    name: 'David Rossi',
    demographics: 'Male, 31, Italy',
    industry: 'Food & Beverage, Cooking, Travel',
    matchScore: 88,
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200',
    sampleTitle: 'Gourmet Olive Oil Storytelling',
    views: '19K',
    videoType: 'Director-Led Cinematic'
  }
];

const INITIAL_CAMPAIGNS = [
  {
    id: 'c1',
    title: 'SmartSaaS UGC Hooks',
    industry: 'SaaS & Productivity',
    credits: 50,
    status: 'editing', // briefing, scripting, shooting, editing, complete
    quality: 'Standard',
    creator: 'Marcus Chen',
    briefDetails: 'Create 3 separate high-impact 15-second visual hook variants detailing task collaboration tools.',
    script: 'Hook: "If you are still managing team projects over messy chat logs, stop." Body: Show screen recording of drag-and-drop board. CTA: "Get 30 days free now."',
    videoUrl: '#'
  },
  {
    id: 'c2',
    title: 'Fintech Trust Testimonial',
    industry: 'Finance / BFSI',
    credits: 120,
    status: 'shooting',
    quality: 'Professional Studio',
    creator: 'Sarah Jenkins',
    briefDetails: 'Genuine user-facing testimonial explaining how simple portfolio reallocation boosted their quarterly yield.',
    script: 'Hook: "I used to think investing was only for math geniuses." Body: Talk about micro-investing tools with beautiful overlays. CTA: "Download App in Store."',
    videoUrl: '#'
  },
  {
    id: 'c3',
    title: 'D2C Clean Skincare Review',
    industry: 'Health & Wellness',
    credits: 30,
    status: 'briefing',
    quality: 'DIY / Basic',
    creator: 'Pending Match',
    briefDetails: 'Show raw bathroom counter aesthetic, talk about natural aloe cooling effects on sensitive skin.',
    script: 'Awaiting Script Approval',
    videoUrl: '#'
  }
];

function App() {
  const [view, setView] = useState('landing'); // 'landing', 'brand', 'creator'
  const [activeBrandTab, setActiveBrandTab] = useState('dashboard'); // 'dashboard', 'new-brief', 'matchmaker', 'pipeline'
  const [activeCreatorTab, setActiveCreatorTab] = useState('jobs'); // 'jobs', 'workspace'
  
  // State
  const [campaigns, setCampaigns] = useState(INITIAL_CAMPAIGNS);
  const [credits, setCredits] = useState(380);
  const [newBrief, setNewBrief] = useState({
    title: '',
    industry: 'SaaS',
    quality: 'Standard',
    briefDetails: '',
    targetAudience: '',
    creatorsRequired: '1'
  });

  const [creatorWorkspaceCampaign, setCreatorWorkspaceCampaign] = useState(INITIAL_CAMPAIGNS[0]);
  const [submittedScript, setSubmittedScript] = useState(INITIAL_CAMPAIGNS[0].script);
  const [mockVideoUrl, setMockVideoUrl] = useState('');

  // ROI Estimator State
  const [roiVideos, setRoiVideos] = useState(10);

  // Brief creation handler
  const handleCreateBrief = (e) => {
    e.preventDefault();
    if (!newBrief.title || !newBrief.briefDetails) {
      alert('Please fill out all main fields');
      return;
    }

    const cost = newBrief.quality === 'DIY / Basic' ? 30 : newBrief.quality === 'Standard' ? 50 : 120;
    
    if (credits < cost) {
      alert('Insufficient credits! Please top up.');
      return;
    }

    const campaign = {
      id: 'c_' + Date.now(),
      title: newBrief.title,
      industry: newBrief.industry,
      credits: cost,
      status: 'briefing',
      quality: newBrief.quality,
      creator: 'Pending Match',
      briefDetails: newBrief.briefDetails,
      script: 'Drafting in progress...'
    };

    setCampaigns([campaign, ...campaigns]);
    setCredits(prev => prev - cost);
    setActiveBrandTab('matchmaker');
    
    // Clear brief form
    setNewBrief({
      title: '',
      industry: 'SaaS',
      quality: 'Standard',
      briefDetails: '',
      targetAudience: '',
      creatorsRequired: '1'
    });
  };

  const matchCreatorToCampaign = (campaignId, creatorName) => {
    setCampaigns(prev => prev.map(c => {
      if (c.id === campaignId) {
        return { ...c, creator: creatorName, status: 'scripting' };
      }
      return c;
    }));
    setActiveBrandTab('pipeline');
  };

  const handleCreatorSubmitScript = () => {
    setCampaigns(prev => prev.map(c => {
      if (c.id === creatorWorkspaceCampaign.id) {
        return { ...c, script: submittedScript, status: 'shooting' };
      }
      return c;
    }));
    alert('Script successfully submitted for brand approval!');
  };

  const handleCreatorUploadVideo = () => {
    setCampaigns(prev => prev.map(c => {
      if (c.id === creatorWorkspaceCampaign.id) {
        return { ...c, status: 'editing' };
      }
      return c;
    }));
    alert('Raw footage uploaded successfully! Passionbits editing team has been dispatched.');
  };

  return (
    <div className="app-container">
      {/* Dynamic Role Navigation Sidebar */}
      <aside className="sidebar">
        <div style={{ padding: '24px', borderBottom: '1px solid var(--border-color)', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <div style={{ background: 'var(--primary-glow)', width: '36px', height: '36px', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContents: 'center', color: '#fff', fontWeight: 'bold', fontSize: '20px', paddingLeft: '9px' }}>P</div>
          <span style={{ fontFamily: 'var(--font-heading)', fontWeight: 800, fontSize: '20px', tracking: '-0.03em' }}>
            passion<span style={{ color: 'var(--accent-purple)' }}>bits</span>
          </span>
        </div>

        <nav style={{ padding: '16px', display: 'flex', flexDirection: 'column', gap: '8px', flexGrow: 1 }}>
          <button 
            className={`btn-secondary ${view === 'landing' ? 'active' : ''}`}
            onClick={() => setView('landing')}
            style={{ width: '100%', justifyContent: 'flex-start', border: view === 'landing' ? '1px solid rgba(139, 92, 246, 0.4)' : '1px solid transparent', background: view === 'landing' ? 'rgba(139, 92, 246, 0.1)' : 'transparent' }}
          >
            <Compass size={18} /> Public Website
          </button>
          
          <div style={{ margin: '16px 0 8px 12px', fontSize: '11px', textTransform: 'uppercase', color: 'var(--text-muted)', fontWeight: 600, letterSpacing: '0.05em' }}>Workspaces</div>
          
          <button 
            className={`btn-secondary ${view === 'brand' ? 'active' : ''}`}
            onClick={() => setView('brand')}
            style={{ width: '100%', justifyContent: 'flex-start', border: view === 'brand' ? '1px solid rgba(139, 92, 246, 0.4)' : '1px solid transparent', background: view === 'brand' ? 'rgba(139, 92, 246, 0.1)' : 'transparent' }}
          >
            <ShieldCheck size={18} /> Brand Portal
          </button>
          <button 
            className={`btn-secondary ${view === 'creator' ? 'active' : ''}`}
            onClick={() => {
              setView('creator');
              // Set initial active work campaign if available
              if (campaigns.length > 0) {
                setCreatorWorkspaceCampaign(campaigns[0]);
                setSubmittedScript(campaigns[0].script);
              }
            }}
            style={{ width: '100%', justifyContent: 'flex-start', border: view === 'creator' ? '1px solid rgba(139, 92, 246, 0.4)' : '1px solid transparent', background: view === 'creator' ? 'rgba(139, 92, 246, 0.1)' : 'transparent' }}
          >
            <Video size={18} /> Creator Hub
          </button>
        </nav>
        
        <div style={{ padding: '20px', borderTop: '1px solid var(--border-color)', fontSize: '12px', color: 'var(--text-muted)', textAlign: 'center' }}>
          Passionbits Demo v1.0.0
        </div>
      </aside>

      {/* Main Container Area */}
      <main className="main-content">
        {/* TOP STATUS BAR */}
        <header className="header">
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <span style={{ fontSize: '14px', background: 'rgba(255,255,255,0.05)', padding: '6px 12px', borderRadius: '20px', border: '1px solid var(--border-color)', color: 'var(--text-secondary)' }}>
              Current Mode: <strong style={{ color: 'var(--text-primary)' }}>{view === 'landing' ? 'Public Platform Info' : view === 'brand' ? 'Brand Administrator' : 'UGC Content Creator'}</strong>
            </span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
            {view === 'brand' && (
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', background: 'rgba(139, 92, 246, 0.1)', padding: '6px 14px', borderRadius: '10px', border: '1px solid rgba(139, 92, 246, 0.3)' }}>
                <DollarSign size={16} className="gradient-text" />
                <span style={{ fontSize: '14px', fontWeight: 600 }}>{credits} Wallet Credits</span>
              </div>
            )}
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'var(--accent-emerald)', boxShadow: '0 0 10px rgba(16, 185, 129, 0.8)' }}></div>
              <span style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>Vetted Network Live</span>
            </div>
          </div>
        </header>

        {/* -------------------- 1. LANDING PAGE VIEW -------------------- */}
        {view === 'landing' && (
          <div className="content-body animate-fade-in" style={{ maxWidth: '1200px', margin: '0 auto' }}>
            {/* HERO */}
            <section style={{ textAlign: 'center', padding: '60px 0', position: 'relative' }}>
              <div style={{ position: 'absolute', top: '-10%', left: '50%', transform: 'translateX(-50%)', width: '300px', height: '300px', background: 'radial-gradient(circle, rgba(139,92,246,0.15) 0%, rgba(0,0,0,0) 70%)', filter: 'blur(30px)', pointerEvents: 'none' }}></div>
              
              <span className="badge badge-purple" style={{ marginBottom: '20px', gap: '6px' }}>
                <Sparkles size={12} /> Video Marketing Automation
              </span>
              <h1 style={{ fontSize: '56px', fontWeight: 800, lineHeight: 1.15, marginBottom: '24px', letterSpacing: '-0.03em' }}>
                Outsource Your Video Production <br />
                <span className="gradient-text">To Vetted UGC Creators</span>
              </h1>
              <p style={{ fontSize: '18px', color: 'var(--text-secondary)', maxWidth: '700px', margin: '0 auto 36px', lineHeight: 1.6 }}>
                Get custom scripts, expert video editing, and raw performance-optimized content without the headaches of managing production workflows. Over 6,000+ creators matching all demographics.
              </p>
              
              <div style={{ display: 'flex', justifyContent: 'center', gap: '16px' }}>
                <button className="btn-primary" onClick={() => setView('brand')}>
                  Build Brand Campaign <ArrowRight size={16} />
                </button>
                <button className="btn-secondary" onClick={() => setView('creator')}>
                  Join as Creator
                </button>
              </div>
            </section>

            {/* THREE COLUMN VALUE PROP */}
            <section style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px', margin: '60px 0' }}>
              <div className="glass-panel" style={{ padding: '32px' }}>
                <div style={{ background: 'rgba(59, 130, 246, 0.1)', width: '48px', height: '48px', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--accent-blue)', marginBottom: '20px' }}>
                  <Users size={24} />
                </div>
                <h3 style={{ fontSize: '20px', marginBottom: '12px' }}>6,000+ Vetted Talents</h3>
                <p style={{ color: 'var(--text-secondary)', lineHeight: 1.5, fontSize: '15px' }}>
                  Demographics matching every niche. Instantly matched using our automated matching matrix.
                </p>
              </div>

              <div className="glass-panel" style={{ padding: '32px' }}>
                <div style={{ background: 'rgba(139, 92, 246, 0.1)', width: '48px', height: '48px', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--accent-purple)', marginBottom: '20px' }}>
                  <FileText size={24} />
                </div>
                <h3 style={{ fontSize: '20px', marginBottom: '12px' }}>SME Script Writing</h3>
                <p style={{ color: 'var(--text-secondary)', lineHeight: 1.5, fontSize: '15px' }}>
                  Industry compliant script templates tailored by professional copywriters for SaaS, BFSI, and Wellness.
                </p>
              </div>

              <div className="glass-panel" style={{ padding: '32px' }}>
                <div style={{ background: 'rgba(16, 185, 129, 0.1)', width: '48px', height: '48px', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--accent-emerald)', marginBottom: '20px' }}>
                  <Video size={24} />
                </div>
                <h3 style={{ fontSize: '20px', marginBottom: '12px' }}>Post-Production Done</h3>
                <p style={{ color: 'var(--text-secondary)', lineHeight: 1.5, fontSize: '15px' }}>
                  We don't just send raw footage. Professional sound, dynamic subtitles, hooks, and resizing are all handled.
                </p>
              </div>
            </section>

            {/* INTERACTIVE ROI ESTIMATOR */}
            <section className="glass-panel" style={{ padding: '40px', background: 'radial-gradient(circle at top right, rgba(139, 92, 246, 0.08) 0%, rgba(20, 22, 37, 0.6) 100%)', marginBottom: '60px' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '40px', alignItems: 'center' }}>
                <div>
                  <span className="badge badge-blue" style={{ marginBottom: '12px' }}>Calculator</span>
                  <h3 style={{ fontSize: '28px', marginBottom: '16px' }}>Calculate Creative Yield</h3>
                  <p style={{ color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: '24px' }}>
                    Unlike traditional agencies that cost thousands per project, Passionbits leverages standard credit saving plans to lower asset acquisition costs.
                  </p>
                  
                  <div style={{ marginBottom: '12px' }}>
                    <label className="form-label">How many videos do you need monthly?</label>
                    <input 
                      type="range" 
                      min="3" 
                      max="50" 
                      value={roiVideos} 
                      onChange={(e) => setRoiVideos(parseInt(e.target.value))}
                      style={{ width: '100%', accentColor: 'var(--accent-purple)' }} 
                    />
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', color: 'var(--text-muted)', marginTop: '8px' }}>
                      <span>3 Videos</span>
                      <span style={{ color: 'var(--accent-purple)', fontWeight: 600 }}>{roiVideos} Videos</span>
                      <span>50 Videos</span>
                    </div>
                  </div>
                </div>

                <div style={{ background: 'rgba(0,0,0,0.2)', padding: '32px', borderRadius: '16px', border: '1px solid var(--border-color)', textAlign: 'center' }}>
                  <div style={{ fontSize: '14px', color: 'var(--text-secondary)', marginBottom: '8px' }}>Passionbits Estimated Cost</div>
                  <div style={{ fontSize: '42px', fontWeight: 800, color: 'var(--accent-emerald)', marginBottom: '16px' }}>
                    ${(roiVideos * 180).toLocaleString()}
                  </div>
                  <hr style={{ border: 'none', height: '1px', background: 'var(--border-color)', margin: '16px 0' }} />
                  <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>
                    Traditional Agency Cost: <span style={{ textDecoration: 'line-through' }}>${(roiVideos * 600).toLocaleString()}</span>
                  </div>
                  <div style={{ fontSize: '14px', color: 'var(--text-secondary)', marginTop: '8px', fontWeight: 500 }}>
                    Approx. Savings: <span style={{ color: 'var(--accent-pink)' }}>${((roiVideos * 600) - (roiVideos * 180)).toLocaleString()}</span>
                  </div>
                </div>
              </div>
            </section>
          </div>
        )}

        {/* -------------------- 2. BRAND PORTAL VIEW -------------------- */}
        {view === 'brand' && (
          <div className="content-body animate-fade-in">
            {/* Tab Select Header */}
            <div style={{ display: 'flex', gap: '12px', borderBottom: '1px solid var(--border-color)', marginBottom: '32px', paddingBottom: '16px' }}>
              <button 
                className={`btn-secondary ${activeBrandTab === 'dashboard' ? 'active' : ''}`}
                onClick={() => setActiveBrandTab('dashboard')}
                style={{ background: activeBrandTab === 'dashboard' ? 'rgba(255,255,255,0.05)' : 'transparent', border: 'none' }}
              >
                <LayoutDashboard size={16} /> Workspace Overview
              </button>
              <button 
                className={`btn-secondary ${activeBrandTab === 'new-brief' ? 'active' : ''}`}
                onClick={() => setActiveBrandTab('new-brief')}
                style={{ background: activeBrandTab === 'new-brief' ? 'rgba(255,255,255,0.05)' : 'transparent', border: 'none' }}
              >
                <PlusCircle size={16} /> Create Video Brief
              </button>
              <button 
                className={`btn-secondary ${activeBrandTab === 'matchmaker' ? 'active' : ''}`}
                onClick={() => setActiveBrandTab('matchmaker')}
                style={{ background: activeBrandTab === 'matchmaker' ? 'rgba(255,255,255,0.05)' : 'transparent', border: 'none' }}
              >
                <Users size={16} /> Creator Arena
              </button>
              <button 
                className={`btn-secondary ${activeBrandTab === 'pipeline' ? 'active' : ''}`}
                onClick={() => setActiveBrandTab('pipeline')}
                style={{ background: activeBrandTab === 'pipeline' ? 'rgba(255,255,255,0.05)' : 'transparent', border: 'none' }}
              >
                <Clock size={16} /> Production Pipeline
              </button>
            </div>

            {/* TAB: DASHBOARD */}
            {activeBrandTab === 'dashboard' && (
              <div>
                {/* Stats cards */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '20px', marginBottom: '32px' }}>
                  <div className="glass-panel" style={{ padding: '24px' }}>
                    <div style={{ color: 'var(--text-muted)', fontSize: '13px', textTransform: 'uppercase', marginBottom: '8px' }}>Active Projects</div>
                    <div style={{ fontSize: '32px', fontWeight: 700 }}>{campaigns.filter(c => c.status !== 'complete').length} Campaigns</div>
                  </div>
                  <div className="glass-panel" style={{ padding: '24px' }}>
                    <div style={{ color: 'var(--text-muted)', fontSize: '13px', textTransform: 'uppercase', marginBottom: '8px' }}>Completed Videos</div>
                    <div style={{ fontSize: '32px', fontWeight: 700 }}>12 Delivery Assets</div>
                  </div>
                  <div className="glass-panel" style={{ padding: '24px' }}>
                    <div style={{ color: 'var(--text-muted)', fontSize: '13px', textTransform: 'uppercase', marginBottom: '8px' }}>Credit Plan Tier</div>
                    <div style={{ fontSize: '24px', fontWeight: 700, color: 'var(--accent-purple)' }}>Power Saver</div>
                  </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '32px' }}>
                  <div className="glass-panel" style={{ padding: '24px' }}>
                    <h3 style={{ fontSize: '20px', marginBottom: '20px' }}>Active Creative Pipelines</h3>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                      {campaigns.map(c => (
                        <div key={c.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px', background: 'rgba(255,255,255,0.02)', borderRadius: '12px', border: '1px solid var(--border-color)' }}>
                          <div>
                            <h4 style={{ fontSize: '16px', marginBottom: '4px' }}>{c.title}</h4>
                            <span style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>Quality: {c.quality} | Assigned: {c.creator}</span>
                          </div>
                          <div>
                            <span className={`badge ${
                              c.status === 'briefing' ? 'badge-blue' :
                              c.status === 'scripting' ? 'badge-amber' :
                              c.status === 'shooting' ? 'badge-purple' :
                              c.status === 'editing' ? 'badge-blue' : 'badge-emerald'
                            }`}>
                              {c.status.toUpperCase()}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="glass-panel" style={{ padding: '24px' }}>
                    <h3 style={{ fontSize: '20px', marginBottom: '20px' }}>Matching Intelligence</h3>
                    <p style={{ fontSize: '14px', color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: '20px' }}>
                      Our matchmaker assesses demographics, past yield, and voice styling matrices to select ideal UGC creators.
                    </p>
                    <button className="btn-primary" style={{ width: '100%' }} onClick={() => setActiveBrandTab('matchmaker')}>
                      Browse Top Vetted Talents <ArrowRight size={16} />
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* TAB: NEW BRIEF */}
            {activeBrandTab === 'new-brief' && (
              <div className="glass-panel" style={{ padding: '32px', maxWidth: '800px', margin: '0 auto' }}>
                <h3 style={{ fontSize: '24px', marginBottom: '8px' }}>Start a New Video Campaign</h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '14px', marginBottom: '24px' }}>
                  Define your parameters and let our scriptwriters and matching algorithms build the perfect video.
                </p>

                <form onSubmit={handleCreateBrief} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
                    <div>
                      <label className="form-label">Project Campaign Name</label>
                      <input 
                        type="text" 
                        placeholder="e.g. SmartSaaS Visual Testimonial" 
                        className="form-input" 
                        value={newBrief.title} 
                        onChange={(e) => setNewBrief({ ...newBrief, title: e.target.value })} 
                      />
                    </div>
                    <div>
                      <label className="form-label">Target Industry Niche</label>
                      <select 
                        className="form-select"
                        value={newBrief.industry}
                        onChange={(e) => setNewBrief({ ...newBrief, industry: e.target.value })}
                      >
                        <option value="SaaS">SaaS & Software</option>
                        <option value="Health & Wellness">Health & Wellness</option>
                        <option value="BFSI / Fintech">BFSI & Fintech</option>
                        <option value="Fashion / D2C">Fashion & D2C</option>
                      </select>
                    </div>
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
                    <div>
                      <label className="form-label">Quality Production Tier</label>
                      <select 
                        className="form-select"
                        value={newBrief.quality}
                        onChange={(e) => setNewBrief({ ...newBrief, quality: e.target.value })}
                      >
                        <option value="DIY / Basic">DIY / Basic (30 Credits)</option>
                        <option value="Standard">Standard Production (50 Credits)</option>
                        <option value="Professional Studio">Professional Studio (120 Credits)</option>
                      </select>
                    </div>
                    <div>
                      <label className="form-label">Target Audience Demographic</label>
                      <input 
                        type="text" 
                        placeholder="e.g. Gen Z Professionals, 22-30" 
                        className="form-input" 
                        value={newBrief.targetAudience}
                        onChange={(e) => setNewBrief({ ...newBrief, targetAudience: e.target.value })}
                      />
                    </div>
                  </div>

                  <div>
                    <label className="form-label">Detailed Project Guidelines & Key Hooks</label>
                    <textarea 
                      rows="4" 
                      placeholder="Detail the product key benefits, physical assets to show, or key messaging guidelines..." 
                      className="form-input"
                      value={newBrief.briefDetails}
                      onChange={(e) => setNewBrief({ ...newBrief, briefDetails: e.target.value })}
                    ></textarea>
                  </div>

                  <button type="submit" className="btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
                    Deduct Credits & Deploy Campaign Brief
                  </button>
                </form>
              </div>
            )}

            {/* TAB: MATCHMAKER ARENA */}
            {activeBrandTab === 'matchmaker' && (
              <div>
                <h3 style={{ fontSize: '24px', marginBottom: '8px' }}>Creator Matchmaker Arena</h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '14px', marginBottom: '24px' }}>
                  Review highly matching creators curated by our system for your pending campaigns.
                </p>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '24px' }}>
                  {INITIAL_CREATORS.map(creator => {
                    // Check if there is an active pending campaign that matches
                    const matchingCampaign = campaigns.find(c => c.creator === 'Pending Match');
                    
                    return (
                      <div key={creator.id} className="glass-panel" style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                          <img src={creator.avatar} alt={creator.name} style={{ width: '64px', height: '64px', borderRadius: '50%', objectFit: 'cover' }} />
                          <div>
                            <h4 style={{ fontSize: '18px' }}>{creator.name}</h4>
                            <span style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>{creator.demographics}</span>
                          </div>
                          <span className="badge badge-purple" style={{ marginLeft: 'auto' }}>{creator.matchScore}% Match</span>
                        </div>

                        <div>
                          <div style={{ fontSize: '13px', color: 'var(--text-muted)', marginBottom: '4px' }}>Specialties:</div>
                          <div style={{ fontSize: '14px', color: 'var(--text-primary)' }}>{creator.industry}</div>
                        </div>

                        <div style={{ background: 'rgba(0,0,0,0.15)', padding: '12px', borderRadius: '8px', border: '1px solid var(--border-color)' }}>
                          <div style={{ display: 'flex', justifyContents: 'space-between', alignItems: 'center', marginBottom: '4px' }}>
                            <span style={{ fontSize: '11px', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Sample Reel Portfolio</span>
                            <span style={{ fontSize: '11px', color: 'var(--accent-purple)' }}>{creator.views} Views</span>
                          </div>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px', fontWeight: 500 }}>
                            <Play size={12} /> {creator.sampleTitle}
                          </div>
                        </div>

                        {matchingCampaign ? (
                          <button 
                            className="btn-primary" 
                            style={{ width: '100%', justifyContent: 'center', marginTop: 'auto' }}
                            onClick={() => matchCreatorToCampaign(matchingCampaign.id, creator.name)}
                          >
                            Approve & Match to: "{matchingCampaign.title}"
                          </button>
                        ) : (
                          <div style={{ textAlign: 'center', fontSize: '13px', color: 'var(--text-muted)', marginTop: 'auto', padding: '10px 0' }}>
                            No active pending briefs
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* TAB: PRODUCTION PIPELINE */}
            {activeBrandTab === 'pipeline' && (
              <div>
                <h3 style={{ fontSize: '24px', marginBottom: '8px' }}>Workflow Pipeline</h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '14px', marginBottom: '24px' }}>
                  Track development milestones of each active video content asset.
                </p>

                {/* Pipeline Board */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: '16px', overflowX: 'auto' }}>
                  
                  {/* Column 1: BRIEFING */}
                  <div className="glass-panel" style={{ padding: '16px', background: 'rgba(255,255,255,0.01)' }}>
                    <div style={{ display: 'flex', justifyContents: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                      <h4 style={{ fontSize: '14px', textTransform: 'uppercase' }}>1. Briefing</h4>
                      <span className="badge badge-blue">{campaigns.filter(c => c.status === 'briefing').length}</span>
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                      {campaigns.filter(c => c.status === 'briefing').map(c => (
                        <div key={c.id} style={{ background: 'var(--bg-card)', padding: '12px', borderRadius: '10px', border: '1px solid var(--border-color)' }}>
                          <h5 style={{ fontSize: '14px', marginBottom: '4px' }}>{c.title}</h5>
                          <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>Assigned: {c.creator}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Column 2: SCRIPTING */}
                  <div className="glass-panel" style={{ padding: '16px', background: 'rgba(255,255,255,0.01)' }}>
                    <div style={{ display: 'flex', justifyContents: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                      <h4 style={{ fontSize: '14px', textTransform: 'uppercase' }}>2. Scripting</h4>
                      <span className="badge badge-amber">{campaigns.filter(c => c.status === 'scripting').length}</span>
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                      {campaigns.filter(c => c.status === 'scripting').map(c => (
                        <div key={c.id} style={{ background: 'var(--bg-card)', padding: '12px', borderRadius: '10px', border: '1px solid var(--border-color)' }}>
                          <h5 style={{ fontSize: '14px', marginBottom: '4px' }}>{c.title}</h5>
                          <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>Assigned: {c.creator}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Column 3: FILMING */}
                  <div className="glass-panel" style={{ padding: '16px', background: 'rgba(255,255,255,0.01)' }}>
                    <div style={{ display: 'flex', justifyContents: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                      <h4 style={{ fontSize: '14px', textTransform: 'uppercase' }}>3. Filming</h4>
                      <span className="badge badge-purple">{campaigns.filter(c => c.status === 'shooting').length}</span>
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                      {campaigns.filter(c => c.status === 'shooting').map(c => (
                        <div key={c.id} style={{ background: 'var(--bg-card)', padding: '12px', borderRadius: '10px', border: '1px solid var(--border-color)' }}>
                          <h5 style={{ fontSize: '14px', marginBottom: '4px' }}>{c.title}</h5>
                          <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>Assigned: {c.creator}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Column 4: POST EDITING */}
                  <div className="glass-panel" style={{ padding: '16px', background: 'rgba(255,255,255,0.01)' }}>
                    <div style={{ display: 'flex', justifyContents: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                      <h4 style={{ fontSize: '14px', textTransform: 'uppercase' }}>4. Editing</h4>
                      <span className="badge badge-blue">{campaigns.filter(c => c.status === 'editing').length}</span>
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                      {campaigns.filter(c => c.status === 'editing').map(c => (
                        <div key={c.id} style={{ background: 'var(--bg-card)', padding: '12px', borderRadius: '10px', border: '1px solid var(--border-color)' }}>
                          <h5 style={{ fontSize: '14px', marginBottom: '4px' }}>{c.title}</h5>
                          <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>Assigned: {c.creator}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Column 5: COMPLETE */}
                  <div className="glass-panel" style={{ padding: '16px', background: 'rgba(255,255,255,0.01)' }}>
                    <div style={{ display: 'flex', justifyContents: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                      <h4 style={{ fontSize: '14px', textTransform: 'uppercase' }}>5. Complete</h4>
                      <span className="badge badge-emerald">{campaigns.filter(c => c.status === 'complete').length}</span>
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                      {campaigns.filter(c => c.status === 'complete').map(c => (
                        <div key={c.id} style={{ background: 'var(--bg-card)', padding: '12px', borderRadius: '10px', border: '1px solid var(--border-color)' }}>
                          <h5 style={{ fontSize: '14px', marginBottom: '4px' }}>{c.title}</h5>
                          <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>Assigned: {c.creator}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                </div>
              </div>
            )}
          </div>
        )}

        {/* -------------------- 3. CREATOR HUB VIEW -------------------- */}
        {view === 'creator' && (
          <div className="content-body animate-fade-in">
            {/* Header select */}
            <div style={{ display: 'flex', gap: '12px', borderBottom: '1px solid var(--border-color)', marginBottom: '32px', paddingBottom: '16px' }}>
              <button 
                className={`btn-secondary ${activeCreatorTab === 'jobs' ? 'active' : ''}`}
                onClick={() => setActiveCreatorTab('jobs')}
                style={{ background: activeCreatorTab === 'jobs' ? 'rgba(255,255,255,0.05)' : 'transparent', border: 'none' }}
              >
                <Compass size={16} /> Discover Campaigns
              </button>
              <button 
                className={`btn-secondary ${activeCreatorTab === 'workspace' ? 'active' : ''}`}
                onClick={() => setActiveCreatorTab('workspace')}
                style={{ background: activeCreatorTab === 'workspace' ? 'rgba(255,255,255,0.05)' : 'transparent', border: 'none' }}
              >
                <Video size={16} /> Production Workspace
              </button>
            </div>

            {/* TAB: DISCOVER JOBS */}
            {activeCreatorTab === 'jobs' && (
              <div>
                <h3 style={{ fontSize: '24px', marginBottom: '8px' }}>Active Open Brief Opportunities</h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '14px', marginBottom: '24px' }}>
                  Claim available video project orders and collaborate with top brands.
                </p>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                  {campaigns.filter(c => c.creator === 'Pending Match' || c.status === 'briefing').map(c => (
                    <div key={c.id} className="glass-panel" style={{ padding: '24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <div style={{ maxWidth: '70%' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '8px' }}>
                          <h4 style={{ fontSize: '18px' }}>{c.title}</h4>
                          <span className="badge badge-purple">{c.quality}</span>
                        </div>
                        <p style={{ color: 'var(--text-secondary)', fontSize: '14px', lineHeight: 1.5, marginBottom: '12px' }}>
                          {c.briefDetails}
                        </p>
                        <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>Industry Niche: {c.industry}</span>
                      </div>

                      <div style={{ textAlign: 'right', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                        <div style={{ fontSize: '18px', fontWeight: 700, color: 'var(--accent-emerald)' }}>
                          {c.credits} Credits Reward
                        </div>
                        <button 
                          className="btn-primary"
                          onClick={() => {
                            setCreatorWorkspaceCampaign(c);
                            setSubmittedScript(c.script === 'Awaiting Script Approval' || c.script === 'Drafting in progress...' ? 'Hook: [Add your scroll-stopping hook here]\nBody: [Introduce product solution]\nCTA: [End with link in bio]' : c.script);
                            setActiveCreatorTab('workspace');
                          }}
                        >
                          Open Creator Workspace
                        </button>
                      </div>
                    </div>
                  ))}

                  {campaigns.filter(c => c.creator === 'Pending Match' || c.status === 'briefing').length === 0 && (
                    <div className="glass-panel" style={{ padding: '40px', textAlign: 'center', color: 'var(--text-muted)' }}>
                      <AlertCircle size={32} style={{ margin: '0 auto 16px', color: 'var(--accent-purple)' }} />
                      <h3>No active open briefs remaining</h3>
                      <p style={{ fontSize: '14px', marginTop: '4px' }}>Toggle to the Brand Portal to create a brief!</p>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* TAB: CREATOR WORKSPACE */}
            {activeCreatorTab === 'workspace' && (
              <div>
                {creatorWorkspaceCampaign ? (
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '32px' }}>
                    
                    {/* LEFT PANEL: Script & Workflow */}
                    <div className="glass-panel" style={{ padding: '24px' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
                        <span className="badge badge-purple">{creatorWorkspaceCampaign.quality}</span>
                        <h3 style={{ fontSize: '20px' }}>{creatorWorkspaceCampaign.title}</h3>
                      </div>
                      
                      <div style={{ marginBottom: '24px' }}>
                        <div style={{ fontSize: '12px', color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: '6px' }}>Campaign Goal Brief</div>
                        <p style={{ background: 'rgba(0,0,0,0.2)', padding: '12px', borderRadius: '8px', border: '1px solid var(--border-color)', fontSize: '14px', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                          {creatorWorkspaceCampaign.briefDetails}
                        </p>
                      </div>

                      {/* Collaborate script form */}
                      <div style={{ marginBottom: '24px' }}>
                        <label className="form-label">Script Collaborator Canvas</label>
                        <textarea 
                          rows="6" 
                          className="form-input" 
                          style={{ fontFamily: 'var(--font-sans)', fontSize: '14px', lineHeight: 1.5 }}
                          value={submittedScript}
                          onChange={(e) => setSubmittedScript(e.target.value)}
                        ></textarea>
                      </div>

                      <button className="btn-primary" style={{ width: '100%', justifyContent: 'center' }} onClick={handleCreatorSubmitScript}>
                        Submit Collaborative Script for Brand Review
                      </button>
                    </div>

                    {/* RIGHT PANEL: Footage upload & delivery */}
                    <div className="glass-panel" style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
                      <h3 style={{ fontSize: '20px' }}>Studio Footage Delivery</h3>
                      
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                        <div style={{ display: 'flex', justifyContents: 'space-between', fontSize: '13px' }}>
                          <span>Pipeline Milestones</span>
                          <span style={{ color: 'var(--accent-purple)' }}>Current Stage: {creatorWorkspaceCampaign.status.toUpperCase()}</span>
                        </div>
                        <div style={{ height: '8px', background: 'rgba(255,255,255,0.05)', borderRadius: '4px', overflow: 'hidden' }}>
                          <div style={{ 
                            height: '100%', 
                            background: 'var(--primary-glow)', 
                            width: 
                              creatorWorkspaceCampaign.status === 'briefing' ? '20%' :
                              creatorWorkspaceCampaign.status === 'scripting' ? '40%' :
                              creatorWorkspaceCampaign.status === 'shooting' ? '60%' :
                              creatorWorkspaceCampaign.status === 'editing' ? '80%' : '100%'
                          }}></div>
                        </div>
                      </div>

                      {/* Mock upload window */}
                      <div style={{ 
                        border: '2px dashed var(--border-color)', 
                        borderRadius: '16px', 
                        padding: '40px', 
                        textAlign: 'center', 
                        cursor: 'pointer',
                        background: 'rgba(255,255,255,0.01)',
                        transition: 'var(--transition-smooth)'
                      }}
                      className="interactive-card"
                      onClick={handleCreatorUploadVideo}
                      >
                        <UploadCloud size={40} style={{ margin: '0 auto 16px', color: 'var(--text-muted)' }} />
                        <h4 style={{ fontSize: '16px', marginBottom: '8px' }}>Upload Raw Footage Clip</h4>
                        <p style={{ fontSize: '12px', color: 'var(--text-secondary)', maxWidth: '280px', margin: '0 auto' }}>
                          Select up to 4K resolution raw footage file directly from your camera rollup.
                        </p>
                      </div>

                      <div className="glass-panel" style={{ padding: '16px', border: '1px solid rgba(16, 185, 129, 0.2)', background: 'rgba(16, 185, 129, 0.05)' }}>
                        <div style={{ display: 'flex', gap: '10px' }}>
                          <CheckCircle size={18} style={{ color: 'var(--accent-emerald)', flexShrink: 0 }} />
                          <div>
                            <h5 style={{ fontSize: '14px', color: 'var(--accent-emerald)', marginBottom: '4px' }}>Escrow Guarantee Secured</h5>
                            <p style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>
                              Once raw footage is accepted, platform editing is dispatched and your payout is instantly released.
                            </p>
                          </div>
                        </div>
                      </div>

                    </div>
                  </div>
                ) : (
                  <div className="glass-panel" style={{ padding: '40px', textAlign: 'center', color: 'var(--text-muted)' }}>
                    <AlertCircle size={32} style={{ margin: '0 auto 16px', color: 'var(--accent-purple)' }} />
                    <h3>No campaign selected in workspace</h3>
                    <p style={{ fontSize: '14px', marginTop: '4px' }}>Select an open brief from the job board first!</p>
                  </div>
                )}
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
}

export default App;
