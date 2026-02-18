import React, { useState } from 'react';
import { ArrowLeft, Castle, Target, Coins, Zap, Flame, Clock, TrendingUp, Search, ChevronDown } from 'lucide-react';

export default function UpgradeCalculator() {
  const [selectedTH, setSelectedTH] = useState(14);
  const [selectedStrategy, setSelectedStrategy] = useState('optimize');
  const [selectedCategory, setSelectedCategory] = useState('all');

  // Sample building data
  const buildings = [
    {
      id: 1,
      name: 'Cannon',
      category: 'defense',
      currentLevel: 18,
      maxLevel: 19,
      goldCost: 7500000,
      upgradeDays: 7,
      upgradeHours: 12,
      statBefore: 'DPS: 285',
      statAfter: 'DPS: 300',
      priority: { rush: 15, optimize: 8, max: 5 },
    },
    {
      id: 2,
      name: 'Army Camp',
      category: 'army',
      currentLevel: 10,
      maxLevel: 11,
      elixirCost: 14000000,
      upgradeDays: 12,
      upgradeHours: 0,
      statBefore: 'Capacity: 300',
      statAfter: 'Capacity: 320',
      priority: { rush: 2, optimize: 2, max: 2 },
    },
    {
      id: 3,
      name: 'Barbarian King',
      category: 'hero',
      currentLevel: 64,
      maxLevel: 65,
      darkElixirCost: 280000,
      upgradeDays: 6,
      upgradeHours: 12,
      statBefore: 'DPS: 405',
      statAfter: 'DPS: 410',
      priority: { rush: 3, optimize: 3, max: 3 },
    },
  ];

  const filteredBuildings = buildings.filter(b => 
    selectedCategory === 'all' || b.category === selectedCategory
  ).sort((a, b) => a.priority[selectedStrategy] - b.priority[selectedStrategy]);

  const totals = filteredBuildings.reduce((acc, b) => ({
    gold: acc.gold + (b.goldCost || 0),
    elixir: acc.elixir + (b.elixirCost || 0),
    darkElixir: acc.darkElixir + (b.darkElixirCost || 0),
    days: acc.days + b.upgradeDays,
    hours: acc.hours + b.upgradeHours
  }), { gold: 0, elixir: 0, darkElixir: 0, days: 0, hours: 0 });

  const formatNumber = (num) => {
    if (num >= 1000000) return `${(num / 1000000).toFixed(1)}M`;
    if (num >= 1000) return `${(num / 1000).toFixed(0)}K`;
    return num.toString();
  };

  const styles = {
    container: {
      minHeight: '100vh',
      background: 'linear-gradient(to bottom right, #020617, #064e3b, #0f172a)',
      color: '#d1fae5',
    },
    header: {
      borderBottom: '1px solid rgba(16, 185, 129, 0.3)',
      backdropFilter: 'blur(12px)',
      background: 'rgba(15, 23, 42, 0.8)',
      padding: '1rem',
    },
    headerInner: {
      maxWidth: '1280px',
      margin: '0 auto',
      display: 'flex',
      alignItems: 'center',
      gap: '1rem',
    },
    backButton: {
      padding: '0.5rem',
      background: 'none',
      border: 'none',
      cursor: 'pointer',
      color: '#10b981',
      transition: 'all 0.3s',
      borderRadius: '0.5rem',
    },
    title: {
      fontSize: '1.5rem',
      fontWeight: '900',
      background: 'linear-gradient(to right, #6ee7b7, #5eead4, #22d3ee)',
      WebkitBackgroundClip: 'text',
      WebkitTextFillColor: 'transparent',
      fontFamily: '"Orbitron", sans-serif',
      letterSpacing: '0.05em',
    },
    subtitle: {
      fontSize: '0.75rem',
      color: '#10b981',
      letterSpacing: '0.2em',
      fontWeight: '700',
    },
    mainContent: {
      maxWidth: '1280px',
      margin: '0 auto',
      padding: '2rem 1rem',
      display: 'grid',
      gridTemplateColumns: '1fr 2fr',
      gap: '1.5rem',
    },
    sidebar: {
      display: 'flex',
      flexDirection: 'column',
      gap: '1.5rem',
    },
    card: {
      background: 'linear-gradient(to bottom right, rgba(30, 41, 59, 0.9), rgba(6, 78, 59, 0.6))',
      backdropFilter: 'blur(12px)',
      borderRadius: '1rem',
      padding: '1.5rem',
      border: '1px solid rgba(16, 185, 129, 0.3)',
      boxShadow: '0 10px 40px rgba(6, 78, 59, 0.2)',
    },
    cardTitle: {
      fontSize: '1.125rem',
      fontWeight: '900',
      color: '#d1fae5',
      marginBottom: '1rem',
      fontFamily: '"Orbitron", sans-serif',
      display: 'flex',
      alignItems: 'center',
      gap: '0.5rem',
    },
    thGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(4, 1fr)',
      gap: '0.5rem',
      marginBottom: '1rem',
    },
    thButton: {
      padding: '0.75rem 0.5rem',
      borderRadius: '0.5rem',
      fontWeight: '700',
      fontSize: '0.875rem',
      cursor: 'pointer',
      transition: 'all 0.3s',
      border: '1px solid rgba(16, 185, 129, 0.3)',
    },
    thButtonSelected: {
      background: 'linear-gradient(to bottom right, #10b981, #14b8a6)',
      color: '#0f172a',
      transform: 'scale(1.1)',
      boxShadow: '0 4px 16px rgba(16, 185, 129, 0.5)',
      border: '1px solid rgba(16, 185, 129, 0.5)',
    },
    thButtonUnselected: {
      background: 'rgba(15, 23, 42, 0.8)',
      color: '#10b981',
    },
    strategyButton: {
      width: '100%',
      padding: '1rem',
      borderRadius: '0.75rem',
      textAlign: 'left',
      cursor: 'pointer',
      transition: 'all 0.3s',
      border: '1px solid rgba(16, 185, 129, 0.3)',
      marginBottom: '0.75rem',
    },
    resourceCard: {
      padding: '0.75rem',
      borderRadius: '0.5rem',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginBottom: '0.75rem',
      transition: 'all 0.3s',
    },
    buildingCard: {
      background: 'linear-gradient(to bottom right, rgba(30, 41, 59, 0.9), rgba(6, 78, 59, 0.6))',
      backdropFilter: 'blur(12px)',
      borderRadius: '0.75rem',
      padding: '1.25rem',
      border: '1px solid rgba(16, 185, 129, 0.3)',
      marginBottom: '1rem',
      cursor: 'pointer',
      transition: 'all 0.3s',
    },
    categoryPill: {
      padding: '0.5rem 1rem',
      borderRadius: '0.5rem',
      fontWeight: '700',
      fontSize: '0.875rem',
      cursor: 'pointer',
      transition: 'all 0.3s',
      border: '1px solid rgba(16, 185, 129, 0.3)',
      marginRight: '0.5rem',
      marginBottom: '0.5rem',
      display: 'inline-block',
    },
  };

  return (
    <div style={styles.container}>
      {/* Header */}
      <header style={styles.header}>
        <div style={styles.headerInner}>
          <button 
            style={styles.backButton}
            onClick={() => window.history.back()}
            onMouseEnter={(e) => e.target.style.background = 'rgba(16, 185, 129, 0.1)'}
            onMouseLeave={(e) => e.target.style.background = 'none'}>
            <ArrowLeft size={20} />
          </button>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <TrendingUp size={32} color="#10b981" />
            <div>
              <h1 style={styles.title}>UPGRADE CALCULATOR</h1>
              <p style={styles.subtitle}>BUILDER ANALYTICS</p>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div style={styles.mainContent}>
        {/* Sidebar */}
        <div style={styles.sidebar}>
          {/* Town Hall Selector */}
          <div style={styles.card}>
            <h3 style={styles.cardTitle}>
              <Castle size={20} />
              TOWN HALL LEVEL
            </h3>
            <div style={styles.thGrid}>
              {[...Array(18)].map((_, i) => {
                const th = i + 1;
                const isSelected = selectedTH === th;
                return (
                  <button
                    key={th}
                    onClick={() => setSelectedTH(th)}
                    style={{
                      ...styles.thButton,
                      ...(isSelected ? styles.thButtonSelected : styles.thButtonUnselected)
                    }}>
                    {th}
                  </button>
                );
              })}
            </div>
            <div style={{ 
              padding: '0.75rem', 
              background: 'rgba(15, 23, 42, 0.8)', 
              borderRadius: '0.5rem',
              border: '1px solid rgba(16, 185, 129, 0.4)',
              marginTop: '1rem'
            }}>
              <div style={{ fontSize: '0.875rem', display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: '#10b981', fontWeight: '600' }}>Active Level:</span>
                <span style={{ color: '#6ee7b7', fontWeight: '900' }}>TH {selectedTH}</span>
              </div>
            </div>
          </div>

          {/* Strategy Selector */}
          <div style={styles.card}>
            <h3 style={styles.cardTitle}>
              <Target size={20} />
              BUILD STRATEGY
            </h3>
            {[
              { id: 'rush', name: 'RUSH', desc: 'Fastest to next TH', color: 'linear-gradient(to right, #ea580c, #dc2626)' },
              { id: 'optimize', name: 'OPTIMIZE', desc: 'Balanced approach', color: 'linear-gradient(to right, #14b8a6, #06b6d4)' },
              { id: 'max', name: 'MAX OUT', desc: 'Complete everything', color: 'linear-gradient(to right, #9333ea, #7c3aed)' },
            ].map(strategy => {
              const isSelected = selectedStrategy === strategy.id;
              return (
                <button
                  key={strategy.id}
                  onClick={() => setSelectedStrategy(strategy.id)}
                  style={{
                    ...styles.strategyButton,
                    background: isSelected ? strategy.color : 'rgba(15, 23, 42, 0.8)',
                    transform: isSelected ? 'scale(1.05)' : 'scale(1)',
                    boxShadow: isSelected ? '0 4px 16px rgba(16, 185, 129, 0.3)' : 'none',
                    color: isSelected ? '#ffffff' : '#10b981',
                  }}>
                  <div style={{ fontSize: '1.125rem', fontWeight: '900', marginBottom: '0.25rem', fontFamily: '"Orbitron", sans-serif',color: isSelected ? '#ffffff' : '#10b981' }}>
                    {strategy.name}
                  </div>
                  <div style={{ fontSize: '0.875rem', opacity: 0.9,color: isSelected ? '#ffffff' : '#6ee7b7' }}>{strategy.desc}</div>
                </button>
              );
            })}
          </div>

          {/* Resource Totals */}
          <div style={styles.card}>
            <h3 style={styles.cardTitle}>
              <Coins size={20} />
              RESOURCE ANALYSIS
            </h3>
            <div style={{
              ...styles.resourceCard,
              background: 'linear-gradient(to right, rgba(234, 179, 8, 0.1), transparent)',
              border: '1px solid rgba(234, 179, 8, 0.2)',
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <div style={{ 
                  width: '40px', 
                  height: '40px', 
                  borderRadius: '0.5rem',
                  background: 'linear-gradient(to bottom right, rgba(234, 179, 8, 0.2), rgba(234, 179, 8, 0.1))',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  border: '1px solid rgba(234, 179, 8, 0.3)'
                }}>
                  <Coins size={20} color="#facc15" />
                </div>
                <span style={{ fontSize: '0.875rem', fontWeight: '700', color: '#fef08a' }}>GOLD</span>
              </div>
              <span style={{ fontSize: '1.25rem', fontWeight: '900', color: '#fde047' }}>{formatNumber(totals.gold)}</span>
            </div>

            <div style={{
              ...styles.resourceCard,
              background: 'linear-gradient(to right, rgba(236, 72, 153, 0.1), transparent)',
              border: '1px solid rgba(236, 72, 153, 0.2)',
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <div style={{ 
                  width: '40px', 
                  height: '40px', 
                  borderRadius: '0.5rem',
                  background: 'linear-gradient(to bottom right, rgba(236, 72, 153, 0.2), rgba(236, 72, 153, 0.1))',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  border: '1px solid rgba(236, 72, 153, 0.3)'
                }}>
                  <Zap size={20} color="#f9a8d4" />
                </div>
                <span style={{ fontSize: '0.875rem', fontWeight: '700', color: '#fbcfe8' }}>ELIXIR</span>
              </div>
              <span style={{ fontSize: '1.25rem', fontWeight: '900', color: '#f9a8d4' }}>{formatNumber(totals.elixir)}</span>
            </div>

            <div style={{
              ...styles.resourceCard,
              background: 'linear-gradient(to right, rgba(168, 85, 247, 0.1), transparent)',
              border: '1px solid rgba(168, 85, 247, 0.2)',
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <div style={{ 
                  width: '40px', 
                  height: '40px', 
                  borderRadius: '0.5rem',
                  background: 'linear-gradient(to bottom right, rgba(168, 85, 247, 0.2), rgba(168, 85, 247, 0.1))',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  border: '1px solid rgba(168, 85, 247, 0.3)'
                }}>
                  <Flame size={20} color="#c084fc" />
                </div>
                <span style={{ fontSize: '0.875rem', fontWeight: '700', color: '#e9d5ff' }}>DARK ELIXIR</span>
              </div>
              <span style={{ fontSize: '1.25rem', fontWeight: '900', color: '#c084fc' }}>{formatNumber(totals.darkElixir)}</span>
            </div>

            <div style={{
              ...styles.resourceCard,
              background: 'linear-gradient(to right, rgba(6, 182, 212, 0.1), transparent)',
              border: '1px solid rgba(6, 182, 212, 0.2)',
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <div style={{ 
                  width: '40px', 
                  height: '40px', 
                  borderRadius: '0.5rem',
                  background: 'linear-gradient(to bottom right, rgba(6, 182, 212, 0.2), rgba(6, 182, 212, 0.1))',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  border: '1px solid rgba(6, 182, 212, 0.3)'
                }}>
                  <Clock size={20} color="#67e8f9" />
                </div>
                <span style={{ fontSize: '0.875rem', fontWeight: '700', color: '#a5f3fc' }}>BUILD TIME</span>
              </div>
              <span style={{ fontSize: '1.25rem', fontWeight: '900', color: '#67e8f9' }}>
                {totals.days}d {totals.hours}h
              </span>
            </div>
          </div>
        </div>

        {/* Main Area */}
        <div>
          {/* Filters */}
          <div style={styles.card}>
            <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
              {[
                { id: 'all', name: 'ALL BUILDINGS' },
                { id: 'army', name: 'ARMY' },
                { id: 'defense', name: 'DEFENSE' },
                { id: 'hero', name: 'HEROES' },
              ].map(cat => {
                const isSelected = selectedCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    onClick={() => setSelectedCategory(cat.id)}
                    style={{
                      ...styles.categoryPill,
                      background: isSelected 
                        ? 'linear-gradient(to right, #10b981, #14b8a6)' 
                        : 'rgba(15, 23, 42, 0.8)',
                      color: isSelected ? '#0f172a' : '#10b981',
                      transform: isSelected ? 'scale(1.05)' : 'scale(1)',
                      boxShadow: isSelected ? '0 4px 16px rgba(16, 185, 129, 0.4)' : 'none',
                    }}>
                    {cat.name}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Buildings List */}
          <div style={{ marginTop: '1.5rem' }}>
            {filteredBuildings.map((building) => {
              const priorityRank = building.priority[selectedStrategy];
              const isHighPriority = priorityRank <= 3;
              
              return (
                <div
                  key={building.id}
                  style={styles.buildingCard}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = 'rgba(16, 185, 129, 0.6)';
                    e.currentTarget.style.transform = 'scale(1.01)';
                    e.currentTarget.style.boxShadow = '0 8px 32px rgba(6, 78, 59, 0.3)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = 'rgba(16, 185, 129, 0.3)';
                    e.currentTarget.style.transform = 'scale(1)';
                    e.currentTarget.style.boxShadow = 'none';
                  }}>
                  
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
                    <div style={{ flex: 1 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.5rem', flexWrap: 'wrap' }}>
                        {isHighPriority && (
                          <div style={{ 
                            padding: '0.25rem 0.75rem', 
                            background: 'linear-gradient(to right, #10b981, #14b8a6)',
                            borderRadius: '9999px',
                            fontSize: '0.75rem',
                            fontWeight: '900',
                            color: '#0f172a',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0.25rem',
                            boxShadow: '0 2px 8px rgba(16, 185, 129, 0.3)'
                          }}>
                            <Zap size={12} />
                            PRIORITY #{priorityRank}
                          </div>
                        )}
                        <h4 style={{ 
                          fontSize: '1.25rem', 
                          fontWeight: '900', 
                          color: '#d1fae5',
                          fontFamily: '"Orbitron", sans-serif'
                        }}>
                          {building.name.toUpperCase()}
                        </h4>
                        <span style={{ 
                          padding: '0.25rem 0.5rem', 
                          background: 'rgba(15, 23, 42, 0.8)', 
                          border: '1px solid rgba(16, 185, 129, 0.4)',
                          borderRadius: '0.25rem',
                          fontSize: '0.75rem',
                          fontWeight: '700',
                          color: '#10b981'
                        }}>
                          LV {building.currentLevel} → {building.maxLevel}
                        </span>
                      </div>

                      <div style={{ 
                        display: 'flex', 
                        gap: '1rem', 
                        fontSize: '0.875rem',
                        flexWrap: 'wrap',
                        marginTop: '0.75rem'
                      }}>
                        <div style={{ 
                          padding: '0.5rem 0.75rem', 
                          background: 'rgba(15, 23, 42, 0.6)', 
                          borderRadius: '0.5rem',
                          border: '1px solid rgba(6, 78, 59, 0.3)'
                        }}>
                          <span style={{ color: '#059669', fontWeight: '600' }}>Current: </span>
                          <span style={{ color: '#6ee7b7' }}>{building.statBefore}</span>
                        </div>
                        <div style={{ color: '#059669' }}>→</div>
                        <div style={{ 
                          padding: '0.5rem 0.75rem', 
                          background: 'linear-gradient(to right, rgba(20, 184, 166, 0.2), rgba(6, 182, 212, 0.2))',
                          borderRadius: '0.5rem',
                          border: '1px solid rgba(20, 184, 166, 0.4)'
                        }}>
                          <span style={{ color: '#14b8a6', fontWeight: '600' }}>Upgraded: </span>
                          <span style={{ color: '#5eead4', fontWeight: '700' }}>{building.statAfter}</span>
                        </div>
                      </div>
                    </div>

                    <div style={{ textAlign: 'right' }}>
                      {building.goldCost > 0 && (
                        <div style={{ 
                          display: 'flex', 
                          alignItems: 'center', 
                          gap: '0.5rem',
                          justifyContent: 'flex-end',
                          padding: '0.25rem 0.75rem',
                          background: 'linear-gradient(to left, rgba(234, 179, 8, 0.1), transparent)',
                          borderRadius: '0.5rem',
                          borderRight: '2px solid rgba(234, 179, 8, 0.4)',
                          marginBottom: '0.5rem'
                        }}>
                          <span style={{ fontSize: '0.875rem', fontWeight: '900', color: '#fde047' }}>
                            {formatNumber(building.goldCost)}
                          </span>
                          <Coins size={16} color="#facc15" />
                        </div>
                      )}
                      {building.elixirCost > 0 && (
                        <div style={{ 
                          display: 'flex', 
                          alignItems: 'center', 
                          gap: '0.5rem',
                          justifyContent: 'flex-end',
                          padding: '0.25rem 0.75rem',
                          background: 'linear-gradient(to left, rgba(236, 72, 153, 0.1), transparent)',
                          borderRadius: '0.5rem',
                          borderRight: '2px solid rgba(236, 72, 153, 0.4)',
                          marginBottom: '0.5rem'
                        }}>
                          <span style={{ fontSize: '0.875rem', fontWeight: '900', color: '#f9a8d4' }}>
                            {formatNumber(building.elixirCost)}
                          </span>
                          <Zap size={16} color="#f9a8d4" />
                        </div>
                      )}
                      {building.darkElixirCost > 0 && (
                        <div style={{ 
                          display: 'flex', 
                          alignItems: 'center', 
                          gap: '0.5rem',
                          justifyContent: 'flex-end',
                          padding: '0.25rem 0.75rem',
                          background: 'linear-gradient(to left, rgba(168, 85, 247, 0.1), transparent)',
                          borderRadius: '0.5rem',
                          borderRight: '2px solid rgba(168, 85, 247, 0.4)',
                          marginBottom: '0.5rem'
                        }}>
                          <span style={{ fontSize: '0.875rem', fontWeight: '900', color: '#c084fc' }}>
                            {formatNumber(building.darkElixirCost)}
                          </span>
                          <Flame size={16} color="#c084fc" />
                        </div>
                      )}
                      <div style={{ 
                        display: 'flex', 
                        alignItems: 'center', 
                        gap: '0.5rem',
                        justifyContent: 'flex-end',
                        padding: '0.25rem 0.75rem',
                        background: 'linear-gradient(to left, rgba(6, 182, 212, 0.1), transparent)',
                        borderRadius: '0.5rem',
                        borderRight: '2px solid rgba(6, 182, 212, 0.4)',
                        marginTop: '0.5rem',
                        paddingTop: '0.5rem',
                        borderTop: '1px solid rgba(16, 185, 129, 0.3)'
                      }}>
                        <span style={{ fontSize: '0.875rem', fontWeight: '900', color: '#67e8f9' }}>
                          {building.upgradeDays}d {building.upgradeHours}h
                        </span>
                        <Clock size={16} color="#67e8f9" />
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@400;700;900&display=swap');
      `}</style>
    </div>
  );
}