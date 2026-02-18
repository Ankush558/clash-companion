import React, { useState } from 'react';
import { Swords, Trophy, Target, Map, TrendingUp, Users, Shield, Zap, Clock, Coins } from 'lucide-react';

export default function App() {
  const [hoveredTool, setHoveredTool] = useState(null);

  const tools = [
    {
      id: 'upgrade',
      icon: TrendingUp,
      title: 'Upgrade Tracker',
      description: 'Track your base progress and optimize upgrade sequences',
      color: '#FFD700',
    },
    {
      id: 'army',
      icon: Swords,
      title: 'Army Builder',
      description: 'Design perfect army compositions with real-time stats',
      color: '#FF6B35',
    },
    {
      id: 'strategy',
      icon: Target,
      title: 'Strategy Compare',
      description: 'Rush vs Max vs Optimize - find your perfect path',
      color: '#4ECDC4',
    },
    {
      id: 'layouts',
      icon: Map,
      title: 'Base Layouts',
      description: 'Browse and share proven base designs with links',
      color: '#95E1D3',
    },
    {
      id: 'stats',
      icon: Trophy,
      title: 'Player Stats',
      description: 'Deep analytics for your clash performance',
      color: '#F38181',
    },
    {
      id: 'clan',
      icon: Users,
      title: 'Clan Management',
      description: 'Coordinate wars, track donations, manage rosters',
      color: '#AA96DA',
    }
  ];

  const styles = {
    container: {
      minHeight: '100vh',
      background: 'linear-gradient(to bottom right, #1c1917, #78350f, #1c1917)',
      color: '#fef3c7',
      overflow: 'hidden',
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    },
    header: {
      borderBottom: '1px solid rgba(180, 83, 9, 0.3)',
      backdropFilter: 'blur(8px)',
      padding: '1rem',
    },
    headerInner: {
      maxWidth: '1280px',
      margin: '0 auto',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
    },
    logo: {
      display: 'flex',
      alignItems: 'center',
      gap: '0.75rem',
    },
    title: {
      fontSize: '1.875rem',
      fontWeight: '900',
      background: 'linear-gradient(to right, #fef08a, #fde047, #fef08a)',
      WebkitBackgroundClip: 'text',
      WebkitTextFillColor: 'transparent',
      fontFamily: '"Fredoka One", cursive',
      textShadow: '2px 2px 4px rgba(0,0,0,0.5)',
    },
    subtitle: {
      fontSize: '0.75rem',
      color: '#f59e0b',
      letterSpacing: '0.1em',
      fontWeight: '600',
    },
    nav: {
      display: 'flex',
      gap: '1.5rem',
    },
    navButton: {
      color: '#fcd34d',
      fontWeight: '700',
      fontSize: '0.875rem',
      background: 'none',
      border: 'none',
      cursor: 'pointer',
      transition: 'all 0.3s',
    },
    hero: {
      padding: '5rem 1rem',
      textAlign: 'center',
      position: 'relative',
    },
    heroInner: {
      maxWidth: '896px',
      margin: '0 auto',
      position: 'relative',
      zIndex: 10,
    },
    badge: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: '0.5rem',
      padding: '0.5rem 1rem',
      borderRadius: '9999px',
      background: 'rgba(120, 53, 15, 0.6)',
      border: '1px solid rgba(180, 83, 9, 0.5)',
      marginBottom: '2rem',
    },
    heroTitle: {
      fontSize: '4rem',
      fontWeight: '500',
      marginBottom: '1.5rem',
      lineHeight: '1.1',
      fontFamily: '"Fredoka One", cursive',
      textShadow: '4px 4px 8px rgba(0,0,0,0.7)',
    },
    heroGradient1: {
      background: 'linear-gradient(to right, #fef08a, #fde047, #fef08a)',
      WebkitBackgroundClip: 'text',
      WebkitTextFillColor: 'transparent',
    },
    heroGradient2: {
      background: 'linear-gradient(to right, #fdba74, #fbbf24, #fdba74)',
      WebkitBackgroundClip: 'text',
      WebkitTextFillColor: 'transparent',
    },
    heroDescription: {
      fontSize: '1.25rem',
      color: 'rgba(254, 243, 199, 0.8)',
      marginBottom: '3rem',
      maxWidth: '672px',
      margin: '0 auto 3rem',
      fontWeight: '500',
    },
    ctaContainer: {
      display: 'flex',
      gap: '1rem',
      justifyContent: 'center',
      flexWrap: 'wrap',
    },
    primaryButton: {
      padding: '1rem 2rem',
      background: 'linear-gradient(to right, #f59e0b, #ea580c)',
      borderRadius: '0.5rem',
      fontWeight: '900',
      fontSize: '1.125rem',
      color: '#1c1917',
      border: 'none',
      cursor: 'pointer',
      transition: 'all 0.3s',
      display: 'flex',
      alignItems: 'center',
      gap: '0.5rem',
    },
    secondaryButton: {
      padding: '1rem 2rem',
      border: '2px solid rgba(245, 158, 11, 0.5)',
      borderRadius: '0.5rem',
      fontWeight: '700',
      fontSize: '1.125rem',
      color: '#fcd34d',
      background: 'transparent',
      cursor: 'pointer',
      transition: 'all 0.3s',
    },
    statsSection: {
      padding: '2rem 1rem 4rem',
    },
    statsGrid: {
      maxWidth: '1152px',
      margin: '0 auto',
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
      gap: '1rem',
    },
    statCard: {
      background: 'linear-gradient(to bottom right, rgba(41, 37, 36, 0.5), rgba(120, 53, 15, 0.3))',
      backdropFilter: 'blur(4px)',
      border: '1px solid rgba(180, 83, 9, 0.3)',
      borderRadius: '0.75rem',
      padding: '1.5rem',
      textAlign: 'center',
      transition: 'all 0.3s',
    },
    toolsSection: {
      padding: '0 1rem 5rem',
    },
    toolsInner: {
      maxWidth: '1280px',
      margin: '0 auto',
    },
    sectionTitle: {
      textAlign: 'center',
      marginBottom: '3rem',
    },
    sectionHeading: {
      fontSize: '2.25rem',
      fontWeight: '900',
      marginBottom: '1rem',
      background: 'linear-gradient(to right, #fef08a, #fde047)',
      WebkitBackgroundClip: 'text',
      WebkitTextFillColor: 'transparent',
      fontFamily: '"Fredoka One", cursive',
    },
    toolsGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
      gap: '1.5rem',
    },
    toolCard: {
      background: 'linear-gradient(to bottom right, rgba(41, 37, 36, 0.8), rgba(120, 53, 15, 0.5))',
      backdropFilter: 'blur(4px)',
      borderRadius: '1rem',
      padding: '1.5rem',
      border: '2px solid rgba(180, 83, 9, 0.3)',
      transition: 'all 0.5s',
      cursor: 'pointer',
      position: 'relative',
      overflow: 'hidden',
    },
    iconContainer: {
      marginBottom: '1rem',
      display: 'inline-flex',
      padding: '1rem',
      borderRadius: '1rem',
      background: 'linear-gradient(to bottom right, rgba(28, 25, 23, 0.8), rgba(120, 53, 15, 0.8))',
      border: '1px solid rgba(180, 83, 9, 0.3)',
      transition: 'all 0.3s',
    },
    toolTitle: {
      fontSize: '1.5rem',
      fontWeight: '500',
      marginBottom: '0.5rem',
      color: '#fef3c7',
      fontFamily: '"Fredoka One", cursive',
    },
    toolDescription: {
      color: 'rgba(252, 211, 77, 0.7)',
      fontSize: '0.875rem',
      marginBottom: '1rem',
      lineHeight: '1.5',
    },
    launchButton: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: '0.5rem',
      fontSize: '0.875rem',
      fontWeight: '700',
      color: '#fbbf24',
      background: 'none',
      border: 'none',
      cursor: 'pointer',
      transition: 'all 0.3s',
    },
    footer: {
      borderTop: '1px solid rgba(180, 83, 9, 0.3)',
      backdropFilter: 'blur(4px)',
      padding: '2rem 1rem',
    },
    footerInner: {
      maxWidth: '1280px',
      margin: '0 auto',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      flexWrap: 'wrap',
      gap: '1rem',
    },
    footerLinks: {
      display: 'flex',
      gap: '1.5rem',
    },
    footerLink: {
      fontSize: '0.875rem',
      color: '#fbbf24',
      fontWeight: '600',
      textDecoration: 'none',
      transition: 'all 0.3s',
    },
  };

  return (
    <div style={styles.container}>
      {/* Header */}
      <header style={styles.header}>
        <div style={styles.headerInner}>
          <div style={styles.logo}>
            <Shield size={40} color="#fbbf24" />
            <div>
              <h1 style={styles.title}>CLASH COMPANION</h1>
              <p style={styles.subtitle}>YOUR STRATEGIC ADVANTAGE</p>
            </div>
          </div>
          <nav style={styles.nav}>
            {['TOOLS', 'GUIDES', 'ABOUT'].map(item => (
              <button key={item} style={styles.navButton}>
                {item}
              </button>
            ))}
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section style={styles.hero}>
        <div style={styles.heroInner}>
          <div style={styles.badge}>
            <Zap size={16} color="#fbbf24" />
            <span style={{ fontSize: '0.875rem', fontWeight: '700', color: '#fcd34d' }}>
              MASTER YOUR STRATEGY
            </span>
          </div>

          <h2 style={styles.heroTitle}>
            <div style={styles.heroGradient1}>Dominate Clash</div>
            <div style={styles.heroGradient2}>With Data</div>
          </h2>

          <p style={styles.heroDescription}>
            Advanced calculators, strategy analyzers, and planning tools built by clashers, for clashers.
            <br />
            <strong style={{ color: '#fbbf24' }}>Beyond what Clash Ninja offers.</strong>
          </p>

          <div style={styles.ctaContainer}>
            <button style={styles.primaryButton}>
              <Shield size={20} />
              START PLANNING
            </button>
            <button style={styles.secondaryButton}>
              EXPLORE TOOLS →
            </button>
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <section style={styles.statsSection}>
        <div style={styles.statsGrid}>
          {[
            { icon: Users, label: 'Active Users', value: '10K+' },
            { icon: Clock, label: 'Time Saved', value: '50K hrs' },
            { icon: Target, label: 'Strategies', value: '1M+' },
            { icon: Trophy, label: 'Calculations', value: '500K' }
          ].map((stat) => {
            const Icon = stat.icon;
            return (
              <div key={stat.label} style={styles.statCard}>
                <Icon size={32} color="#fbbf24" style={{ margin: '0 auto 0.5rem' }} />
                <div style={{ fontSize: '1.875rem', fontWeight: '900', color: '#fcd34d', marginBottom: '0.25rem' }}>
                  {stat.value}
                </div>
                <div style={{ fontSize: '0.875rem', color: '#f59e0b', fontWeight: '600' }}>
                  {stat.label}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Tools Grid */}
      <section style={styles.toolsSection}>
        <div style={styles.toolsInner}>
          <div style={styles.sectionTitle}>
            <h3 style={styles.sectionHeading}>CHOOSE YOUR TOOL</h3>
            <p style={{ color: 'rgba(251, 191, 36, 0.8)', fontSize: '1.125rem' }}>
              Everything you need to optimize your clash journey
            </p>
          </div>

          <div style={styles.toolsGrid}>
            {tools.map((tool) => {
              const Icon = tool.icon;
              const isHovered = hoveredTool === tool.id;
              
              return (
                <div
                  key={tool.id}
                  onMouseEnter={() => setHoveredTool(tool.id)}
                  onMouseLeave={() => setHoveredTool(null)}
                  style={{
                    ...styles.toolCard,
                    transform: isHovered ? 'translateY(-8px) scale(1.02)' : 'translateY(0) scale(1)',
                    borderColor: isHovered ? 'rgba(251, 191, 36, 0.6)' : 'rgba(180, 83, 9, 0.3)',
                    boxShadow: isHovered ? `0 20px 60px -10px ${tool.color}40` : 'none',
                  }}>
                  
                  <div style={{
                    ...styles.iconContainer,
                    transform: isHovered ? 'scale(1.1)' : 'scale(1)',
                    boxShadow: `0 0 20px ${tool.color}40`,
                  }}>
                    <Icon size={32} color={isHovered ? tool.color : '#FCD34D'} />
                  </div>

                  <h4 style={styles.toolTitle}>{tool.title}</h4>
                  <p style={styles.toolDescription}>{tool.description}</p>

                  <button style={styles.launchButton}
                    onClick={() => window.location.href = '/upgrade-calculator'}>
                    <span>LAUNCH TOOL</span>
                    <span style={{ transform: isHovered ? 'translateX(4px)' : 'translateX(0)', transition: 'all 0.3s' }}>
                      →
                    </span>
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer style={styles.footer}>
        <div style={styles.footerInner}>
          <div style={{ fontSize: '0.875rem', color: '#f59e0b' }}>
            <strong>CLASH COMPANION</strong> © 2026 • Built for the community
          </div>
          <div style={styles.footerLinks}>
            <a href="#" style={styles.footerLink}>Privacy</a>
            <a href="#" style={styles.footerLink}>Terms</a>
            <a href="#" style={styles.footerLink}>Contact</a>
          </div>
        </div>
      </footer>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Fredoka+One&display=swap');
        
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }
        
        body {
          margin: 0;
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', sans-serif;
        }
      `}</style>
    </div>
  );
}