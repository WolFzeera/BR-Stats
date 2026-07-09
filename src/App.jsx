import React, { useState, useEffect, useRef } from 'react';
import { 
  Users, Baby, Skull, DollarSign, Smartphone, Trees, Flame, Heart,
  Info, Zap, CreditCard, Briefcase, Trash2, Coffee, Scale, Car,
  HeartHandshake, Scissors, TrendingDown, Landmark, MessageCircle, 
  Beef, Beer, Pill, Crosshair, AlertTriangle,
  PlaneTakeoff, UserCheck, UserPlus, ShoppingCart, Droplets, Leaf, Activity,
  Wallet, Tractor, DownloadCloud
} from 'lucide-react';
import { dataRates, BASE_DATE_2026_MS } from './dataRates';

// Animated Counter Component
function AnimatedCounter({ value, unit = '', isCurrency = false }) {
  const displayValueRef = useRef(value);
  const [renderValue, setRenderValue] = useState(value);

  useEffect(() => {
    if (Math.abs(value - displayValueRef.current) > value * 0.1 || displayValueRef.current === 0) {
      displayValueRef.current = value;
      setRenderValue(value);
      return;
    }

    let animationFrameId;
    const startValue = displayValueRef.current;
    const distance = value - startValue;
    const duration = 150; 
    let startTime;

    const animate = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      
      const current = startValue + distance * progress;
      displayValueRef.current = current;
      setRenderValue(current);

      if (progress < 1) {
        animationFrameId = requestAnimationFrame(animate);
      }
    };

    animationFrameId = requestAnimationFrame(animate);

    return () => cancelAnimationFrame(animationFrameId);
  }, [value]);

  const formatted = Math.floor(renderValue).toLocaleString('pt-BR');
  
  // Helper for magnitude
  const getMagnitudeText = (v) => {
    if (v >= 2e12) return 'Trilhões';
    if (v >= 1e12) return 'Trilhão';
    if (v >= 2e9) return 'Bilhões';
    if (v >= 1e9) return 'Bilhão';
    if (v >= 2e6) return 'Milhões';
    if (v >= 1e6) return 'Milhão';
    if (v >= 1000) return 'Mil';
    return '';
  };

  const magnitude = getMagnitudeText(renderValue);
  
  const magnitudeSpan = magnitude ? (
    <span className="magnitude-label">{magnitude}</span>
  ) : null;

  const unitSpan = unit ? (
    <span className="magnitude-label">{unit.trim()}</span>
  ) : null;

  if (isCurrency) {
    return <>{formatted}{magnitudeSpan}</>;
  }
  return <>{formatted}{magnitudeSpan}{unitSpan}</>;
}

// Start of today helper
const getStartOfTodaySaoPaulo = (timestamp) => {
  const date = new Date(timestamp);
  const formatter = new Intl.DateTimeFormat('en-US', {
    timeZone: 'America/Sao_Paulo', year: 'numeric', month: '2-digit', day: '2-digit'
  });
  const parts = formatter.formatToParts(date);
  const month = parts.find(p => p.type === 'month').value;
  const day = parts.find(p => p.type === 'day').value;
  const year = parts.find(p => p.type === 'year').value;
  return new Date(`${year}-${month}-${day}T00:00:00-03:00`).getTime();
};

export default function App() {
  const [timeOffset, setTimeOffset] = useState(0);
  const [syncStatus, setSyncStatus] = useState('syncing');
  const [currentTimestamp, setCurrentTimestamp] = useState(Date.now());

  useEffect(() => {
    let isMounted = true;
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 4000); 

    fetch('https://worldtimeapi.org/api/timezone/America/Sao_Paulo', { signal: controller.signal })
      .then(res => {
        clearTimeout(timeoutId);
        if (!res.ok) throw new Error('Falha API');
        return res.json();
      })
      .then(data => {
        if (!isMounted) return;
        const serverTimeMs = new Date(data.datetime).getTime();
        setTimeOffset(serverTimeMs - Date.now());
        setSyncStatus('connected');
      })
      .catch(() => {
        if (!isMounted) return;
        setSyncStatus('fallback');
      });

    return () => { isMounted = false; controller.abort(); clearTimeout(timeoutId); };
  }, []);

  useEffect(() => {
    const interval = setInterval(() => setCurrentTimestamp(Date.now() + timeOffset), 30);
    return () => clearInterval(interval);
  }, [timeOffset]);

  const elapsedMs = Math.max(0, currentTimestamp - BASE_DATE_2026_MS);
  const elapsedMsToday = Math.max(0, currentTimestamp - getStartOfTodaySaoPaulo(currentTimestamp));

  const formattedDateTime = new Date(currentTimestamp).toLocaleString('pt-BR', {
    timeZone: 'America/Sao_Paulo', hour12: false, dateStyle: 'long', timeStyle: 'medium'
  });

  return (
    <div className="app-container">
      {/* Header */}
      <header className="header">
        <div className="brand">
          <h1 className="brand-title">
            BR-Stats
            <span className="live-indicator">
              <span className="live-dot"></span>LIVE
            </span>
          </h1>
        </div>
        <div className="header-meta">
          <div>DATA / HORA (UTC-3):</div>
          <div className="header-time">{formattedDateTime}</div>
        </div>
      </header>

      {/* 1. DEMOGRAFIA */}
      <section className="section">
        <h2 className="section-title"><Users size={20} /> Demografia</h2>
        <div className="section-grid">
          <div className="card">
            <div className="card-header"><span className="card-title">{dataRates.population.label}</span><Users className="card-icon" size={18} /></div>
            <div className="card-body"><div className="counter-value"><AnimatedCounter value={dataRates.population.base + elapsedMs * dataRates.population.ratePerMs} /></div><div className="card-subtext"><span className="subtext-label">Crescimento contínuo</span></div></div>
          </div>
          <div className="card">
            <div className="card-header"><span className="card-title">{dataRates.births.label}</span><Baby className="card-icon" size={18} /></div>
            <div className="card-body"><div className="counter-value"><AnimatedCounter value={elapsedMs * dataRates.births.ratePerMs} /></div><div className="card-subtext"><span className="subtext-label">Hoje:</span><span className="subtext-value">+<AnimatedCounter value={elapsedMsToday * dataRates.births.ratePerMs} /></span></div></div>
          </div>
          <div className="card">
            <div className="card-header"><span className="card-title">{dataRates.deaths.label}</span><Skull className="card-icon" size={18} /></div>
            <div className="card-body"><div className="counter-value" style={{color: 'var(--text-primary)'}}><AnimatedCounter value={elapsedMs * dataRates.deaths.ratePerMs} /></div><div className="card-subtext"><span className="subtext-label">Hoje:</span><span className="subtext-value">+<AnimatedCounter value={elapsedMsToday * dataRates.deaths.ratePerMs} /></span></div></div>
          </div>
          <div className="card">
            <div className="card-header"><span className="card-title">{dataRates.marriages.label}</span><HeartHandshake className="card-icon" size={18} /></div>
            <div className="card-body"><div className="counter-value"><AnimatedCounter value={elapsedMs * dataRates.marriages.ratePerMs} /></div><div className="card-subtext"><span className="subtext-label">Hoje:</span><span className="subtext-value">+<AnimatedCounter value={elapsedMsToday * dataRates.marriages.ratePerMs} /></span></div></div>
          </div>
          <div className="card">
            <div className="card-header"><span className="card-title">{dataRates.divorces.label}</span><Scissors className="card-icon" size={18} /></div>
            <div className="card-body"><div className="counter-value" style={{color: 'var(--text-primary)'}}><AnimatedCounter value={elapsedMs * dataRates.divorces.ratePerMs} /></div><div className="card-subtext"><span className="subtext-label">Hoje:</span><span className="subtext-value">+<AnimatedCounter value={elapsedMsToday * dataRates.divorces.ratePerMs} /></span></div></div>
          </div>
          <div className="card">
            <div className="card-header"><span className="card-title">{dataRates.comingOfAge.label}</span><UserPlus className="card-icon" size={18} /></div>
            <div className="card-body"><div className="counter-value"><AnimatedCounter value={elapsedMs * dataRates.comingOfAge.ratePerMs} /></div><div className="card-subtext"><span className="subtext-label">Hoje:</span><span className="subtext-value">+<AnimatedCounter value={elapsedMsToday * dataRates.comingOfAge.ratePerMs} /></span></div></div>
          </div>
          <div className="card">
            <div className="card-header"><span className="card-title">{dataRates.retirements.label}</span><UserCheck className="card-icon" size={18} /></div>
            <div className="card-body"><div className="counter-value"><AnimatedCounter value={elapsedMs * dataRates.retirements.ratePerMs} /></div><div className="card-subtext"><span className="subtext-label">Hoje:</span><span className="subtext-value">+<AnimatedCounter value={elapsedMsToday * dataRates.retirements.ratePerMs} /></span></div></div>
          </div>
          <div className="card">
            <div className="card-header"><span className="card-title">{dataRates.emigration.label}</span><PlaneTakeoff className="card-icon" size={18} /></div>
            <div className="card-body"><div className="counter-value" style={{color: 'var(--text-primary)'}}><AnimatedCounter value={elapsedMs * dataRates.emigration.ratePerMs} /></div><div className="card-subtext"><span className="subtext-label">Hoje:</span><span className="subtext-value">+<AnimatedCounter value={elapsedMsToday * dataRates.emigration.ratePerMs} /></span></div></div>
          </div>
        </div>
      </section>

      {/* 2. ECONOMIA & CONSUMO DIGITAL */}
      <section className="section">
        <h2 className="section-title"><DollarSign size={20} /> Economia & Mundo Digital</h2>
        <div className="section-grid">
          <div className="card">
            <div className="card-header"><span className="card-title">{dataRates.taxes.label}</span><DollarSign className="card-icon" size={18} /></div>
            <div className="card-body"><div className="counter-value currency"><AnimatedCounter value={elapsedMs * dataRates.taxes.ratePerMs} isCurrency /></div><div className="card-subtext"><span className="subtext-label">Hoje:</span><span className="subtext-value" style={{color: 'var(--accent)'}}>R$ <AnimatedCounter value={elapsedMsToday * dataRates.taxes.ratePerMs} isCurrency /></span></div></div>
          </div>
          <div className="card">
            <div className="card-header"><span className="card-title">{dataRates.publicDebt.label}</span><TrendingDown className="card-icon" size={18} /></div>
            <div className="card-body"><div className="counter-value currency" style={{color: 'var(--accent-red)'}}><AnimatedCounter value={elapsedMs * dataRates.publicDebt.ratePerMs} isCurrency /></div><div className="card-subtext"><span className="subtext-label">Hoje:</span><span className="subtext-value" style={{color: 'var(--accent-red)'}}>+ R$ <AnimatedCounter value={elapsedMsToday * dataRates.publicDebt.ratePerMs} isCurrency /></span></div></div>
          </div>
          <div className="card">
            <div className="card-header"><span className="card-title">{dataRates.publicSpending.label}</span><Landmark className="card-icon" size={18} /></div>
            <div className="card-body"><div className="counter-value currency" style={{color: 'var(--accent-blue)'}}><AnimatedCounter value={elapsedMs * dataRates.publicSpending.ratePerMs} isCurrency /></div><div className="card-subtext"><span className="subtext-label">Hoje:</span><span className="subtext-value" style={{color: 'var(--accent-blue)'}}>+ R$ <AnimatedCounter value={elapsedMsToday * dataRates.publicSpending.ratePerMs} isCurrency /></span></div></div>
          </div>
          <div className="card">
            <div className="card-header"><span className="card-title">{dataRates.pixVolume.label}</span><Zap className="card-icon" size={18} /></div>
            <div className="card-body"><div className="counter-value currency" style={{color: 'var(--accent-blue)'}}><AnimatedCounter value={elapsedMs * dataRates.pixVolume.ratePerMs} isCurrency /></div><div className="card-subtext"><span className="subtext-label">Hoje:</span><span className="subtext-value" style={{color: 'var(--accent-blue)'}}>R$ <AnimatedCounter value={elapsedMsToday * dataRates.pixVolume.ratePerMs} isCurrency /></span></div></div>
          </div>
          <div className="card">
            <div className="card-header"><span className="card-title">{dataRates.pixTransactions.label}</span><CreditCard className="card-icon" size={18} /></div>
            <div className="card-body"><div className="counter-value" style={{color: 'var(--accent-blue)'}}><AnimatedCounter value={elapsedMs * dataRates.pixTransactions.ratePerMs} /></div><div className="card-subtext"><span className="subtext-label">Hoje:</span><span className="subtext-value">+<AnimatedCounter value={elapsedMsToday * dataRates.pixTransactions.ratePerMs} /></span></div></div>
          </div>
          <div className="card">
            <div className="card-header"><span className="card-title">{dataRates.ecommerceOrders.label}</span><ShoppingCart className="card-icon" size={18} /></div>
            <div className="card-body"><div className="counter-value"><AnimatedCounter value={elapsedMs * dataRates.ecommerceOrders.ratePerMs} /></div><div className="card-subtext"><span className="subtext-label">Hoje:</span><span className="subtext-value">+<AnimatedCounter value={elapsedMsToday * dataRates.ecommerceOrders.ratePerMs} /></span></div></div>
          </div>
          <div className="card">
            <div className="card-header"><span className="card-title">{dataRates.creditCardVolume.label}</span><Wallet className="card-icon" size={18} /></div>
            <div className="card-body"><div className="counter-value currency" style={{color: 'var(--accent)'}}><AnimatedCounter value={elapsedMs * dataRates.creditCardVolume.ratePerMs} isCurrency /></div><div className="card-subtext"><span className="subtext-label">Hoje:</span><span className="subtext-value" style={{color: 'var(--accent)'}}>R$ <AnimatedCounter value={elapsedMsToday * dataRates.creditCardVolume.ratePerMs} isCurrency /></span></div></div>
          </div>
          <div className="card">
            <div className="card-header"><span className="card-title">{dataRates.agroExports.label}</span><Tractor className="card-icon" size={18} /></div>
            <div className="card-body"><div className="counter-value currency" style={{color: 'var(--text-primary)'}}><AnimatedCounter value={elapsedMs * dataRates.agroExports.ratePerMs} isCurrency /></div><div className="card-subtext"><span className="subtext-label">Hoje:</span><span className="subtext-value" style={{color: 'var(--text-primary)'}}>R$ <AnimatedCounter value={elapsedMsToday * dataRates.agroExports.ratePerMs} isCurrency /></span></div></div>
          </div>
          <div className="card">
            <div className="card-header"><span className="card-title">{dataRates.appDownloads.label}</span><DownloadCloud className="card-icon" size={18} /></div>
            <div className="card-body"><div className="counter-value" style={{color: 'var(--accent-blue)'}}><AnimatedCounter value={elapsedMs * dataRates.appDownloads.ratePerMs} /></div><div className="card-subtext"><span className="subtext-label">Hoje:</span><span className="subtext-value" style={{color: 'var(--accent-blue)'}}>+<AnimatedCounter value={elapsedMsToday * dataRates.appDownloads.ratePerMs} /></span></div></div>
          </div>
          <div className="card">
            <div className="card-header"><span className="card-title">{dataRates.whatsapp.label}</span><MessageCircle className="card-icon" size={18} /></div>
            <div className="card-body"><div className="counter-value"><AnimatedCounter value={elapsedMsToday * dataRates.whatsapp.ratePerMs} /></div><div className="card-subtext"><span className="subtext-label">Hoje (Total BR)</span></div></div>
          </div>
          <div className="card">
            <div className="card-header"><span className="card-title">{dataRates.smartphones.label}</span><Smartphone className="card-icon" size={18} /></div>
            <div className="card-body"><div className="counter-value"><AnimatedCounter value={elapsedMs * dataRates.smartphones.ratePerMs} /></div><div className="card-subtext"><span className="subtext-label">Aparelhos no ano</span></div></div>
          </div>
          <div className="card">
            <div className="card-header"><span className="card-title">{dataRates.cnpjOpened.label}</span><Briefcase className="card-icon" size={18} /></div>
            <div className="card-body"><div className="counter-value"><AnimatedCounter value={elapsedMs * dataRates.cnpjOpened.ratePerMs} /></div><div className="card-subtext"><span className="subtext-label">Hoje:</span><span className="subtext-value">+<AnimatedCounter value={elapsedMsToday * dataRates.cnpjOpened.ratePerMs} /></span></div></div>
          </div>
        </div>
      </section>

      {/* 3. ENVIRONMENT, HEALTH & HABITS */}
      <section className="section">
        <h2 className="section-title"><Trees size={20} /> Meio Ambiente, Saúde & Hábitos</h2>
        <div className="section-grid">
          <div className="card">
            <div className="card-header"><span className="card-title">{dataRates.waterConsumed.label}</span><Droplets className="card-icon" size={18} /></div>
            <div className="card-body"><div className="counter-value" style={{color: 'var(--accent-blue)'}}><AnimatedCounter value={elapsedMs * dataRates.waterConsumed.ratePerMs} unit=" L" /></div><div className="card-subtext"><span className="subtext-label">Hoje:</span><span className="subtext-value">+<AnimatedCounter value={elapsedMsToday * dataRates.waterConsumed.ratePerMs} unit=" L" /></span></div></div>
          </div>
          <div className="card">
            <div className="card-header"><span className="card-title">{dataRates.electricity.label}</span><Zap className="card-icon" size={18} /></div>
            <div className="card-body"><div className="counter-value" style={{color: 'var(--text-primary)'}}><AnimatedCounter value={elapsedMs * dataRates.electricity.ratePerMs} unit=" MWh" /></div><div className="card-subtext"><span className="subtext-label">Hoje:</span><span className="subtext-value">+<AnimatedCounter value={elapsedMsToday * dataRates.electricity.ratePerMs} unit=" MWh" /></span></div></div>
          </div>
          <div className="card">
            <div className="card-header"><span className="card-title">{dataRates.deforestation.label}</span><Trees className="card-icon" size={18} /></div>
            <div className="card-body"><div className="counter-value" style={{color: 'var(--accent-red)'}}><AnimatedCounter value={elapsedMs * dataRates.deforestation.ratePerMs} unit=" m²" /></div><div className="card-subtext"><span className="subtext-label">Hoje:</span><span className="subtext-value">+<AnimatedCounter value={elapsedMsToday * dataRates.deforestation.ratePerMs} unit=" m²" /></span></div></div>
          </div>
          <div className="card">
            <div className="card-header"><span className="card-title">{dataRates.treesPlanted.label}</span><Leaf className="card-icon" size={18} /></div>
            <div className="card-body"><div className="counter-value" style={{color: 'var(--accent)'}}><AnimatedCounter value={elapsedMs * dataRates.treesPlanted.ratePerMs} /></div><div className="card-subtext"><span className="subtext-label">Hoje:</span><span className="subtext-value">+<AnimatedCounter value={elapsedMsToday * dataRates.treesPlanted.ratePerMs} /></span></div></div>
          </div>
          <div className="card">
            <div className="card-header"><span className="card-title">{dataRates.wasteProduced.label}</span><Trash2 className="card-icon" size={18} /></div>
            <div className="card-body"><div className="counter-value" style={{color: 'var(--text-primary)'}}><AnimatedCounter value={elapsedMs * dataRates.wasteProduced.ratePerMs} unit=" kg" /></div><div className="card-subtext"><span className="subtext-label">Hoje:</span><span className="subtext-value">+<AnimatedCounter value={elapsedMsToday * dataRates.wasteProduced.ratePerMs} unit=" kg" /></span></div></div>
          </div>
          <div className="card">
            <div className="card-header"><span className="card-title">{dataRates.beef.label}</span><Beef className="card-icon" size={18} /></div>
            <div className="card-body"><div className="counter-value" style={{color: 'var(--accent)'}}><AnimatedCounter value={elapsedMs * dataRates.beef.ratePerMs} unit=" kg" /></div><div className="card-subtext"><span className="subtext-label">Hoje:</span><span className="subtext-value">+<AnimatedCounter value={elapsedMsToday * dataRates.beef.ratePerMs} unit=" kg" /></span></div></div>
          </div>
          <div className="card">
            <div className="card-header"><span className="card-title">{dataRates.beer.label}</span><Beer className="card-icon" size={18} /></div>
            <div className="card-body"><div className="counter-value" style={{color: 'var(--accent)'}}><AnimatedCounter value={elapsedMs * dataRates.beer.ratePerMs} unit=" L" /></div><div className="card-subtext"><span className="subtext-label">Hoje:</span><span className="subtext-value">+<AnimatedCounter value={elapsedMsToday * dataRates.beer.ratePerMs} unit=" L" /></span></div></div>
          </div>
          <div className="card">
            <div className="card-header"><span className="card-title">{dataRates.coffeeVolume.label}</span><Coffee className="card-icon" size={18} /></div>
            <div className="card-body"><div className="counter-value" style={{color: 'var(--accent)'}}><AnimatedCounter value={elapsedMs * dataRates.coffeeVolume.ratePerMs} unit=" L" /></div><div className="card-subtext"><span className="subtext-label">Hoje:</span><span className="subtext-value">+<AnimatedCounter value={elapsedMsToday * dataRates.coffeeVolume.ratePerMs} unit=" L" /></span></div></div>
          </div>
          <div className="card">
            <div className="card-header"><span className="card-title">{dataRates.cigarettes.label}</span><Flame className="card-icon" size={18} /></div>
            <div className="card-body"><div className="counter-value" style={{color: 'var(--text-primary)'}}><AnimatedCounter value={elapsedMsToday * dataRates.cigarettes.ratePerMs} /></div><div className="card-subtext"><span className="subtext-label">Hoje (Total BR)</span></div></div>
          </div>
          <div className="card">
            <div className="card-header"><span className="card-title">{dataRates.bloodDonations.label}</span><Activity className="card-icon" size={18} /></div>
            <div className="card-body"><div className="counter-value" style={{color: 'var(--accent-red)'}}><AnimatedCounter value={elapsedMs * dataRates.bloodDonations.ratePerMs} /></div><div className="card-subtext"><span className="subtext-label">Hoje:</span><span className="subtext-value">+<AnimatedCounter value={elapsedMsToday * dataRates.bloodDonations.ratePerMs} /></span></div></div>
          </div>
          <div className="card">
            <div className="card-header"><span className="card-title">{dataRates.medicines.label}</span><Pill className="card-icon" size={18} /></div>
            <div className="card-body"><div className="counter-value"><AnimatedCounter value={elapsedMs * dataRates.medicines.ratePerMs} /></div><div className="card-subtext"><span className="subtext-label">Hoje:</span><span className="subtext-value">+<AnimatedCounter value={elapsedMsToday * dataRates.medicines.ratePerMs} /></span></div></div>
          </div>
          <div className="card">
            <div className="card-header"><span className="card-title">{dataRates.suicides.label}</span><Heart className="card-icon" size={18} /></div>
            <div className="card-body"><div className="counter-value sensitive"><AnimatedCounter value={elapsedMs * dataRates.suicides.ratePerMs} /></div><div className="card-subtext"><span className="subtext-label">Hoje:</span><span className="subtext-value"><AnimatedCounter value={elapsedMsToday * dataRates.suicides.ratePerMs} /></span></div><div className="sensitive-warning">Apoio emocional: ligue <strong>CVV 188</strong> ou acesse <strong>cvv.org.br</strong>. Você não está sozinho.</div></div>
          </div>
        </div>
      </section>

      {/* 4. JUSTICE & SECURITY */}
      <section className="section">
        <h2 className="section-title"><Scale size={20} /> Justiça & Segurança</h2>
        <div className="section-grid">
          <div className="card">
            <div className="card-header"><span className="card-title">{dataRates.legalCases.label}</span><Scale className="card-icon" size={18} /></div>
            <div className="card-body"><div className="counter-value"><AnimatedCounter value={elapsedMs * dataRates.legalCases.ratePerMs} /></div><div className="card-subtext"><span className="subtext-label">Hoje:</span><span className="subtext-value">+<AnimatedCounter value={elapsedMsToday * dataRates.legalCases.ratePerMs} /></span></div></div>
          </div>
          <div className="card">
            <div className="card-header"><span className="card-title">{dataRates.accidents.label}</span><AlertTriangle className="card-icon" size={18} /></div>
            <div className="card-body"><div className="counter-value" style={{color: 'var(--text-primary)'}}><AnimatedCounter value={elapsedMs * dataRates.accidents.ratePerMs} /></div><div className="card-subtext"><span className="subtext-label">Hoje:</span><span className="subtext-value">+<AnimatedCounter value={elapsedMsToday * dataRates.accidents.ratePerMs} /></span></div></div>
          </div>
          <div className="card">
            <div className="card-header"><span className="card-title">{dataRates.vehicleThefts.label}</span><Car className="card-icon" size={18} /></div>
            <div className="card-body"><div className="counter-value" style={{color: 'var(--accent-red)'}}><AnimatedCounter value={elapsedMs * dataRates.vehicleThefts.ratePerMs} /></div><div className="card-subtext"><span className="subtext-label">Hoje:</span><span className="subtext-value">+<AnimatedCounter value={elapsedMsToday * dataRates.vehicleThefts.ratePerMs} /></span></div></div>
          </div>
          <div className="card">
            <div className="card-header"><span className="card-title">{dataRates.homicides.label}</span><Crosshair className="card-icon" size={18} /></div>
            <div className="card-body"><div className="counter-value" style={{color: 'var(--accent-red)'}}><AnimatedCounter value={elapsedMs * dataRates.homicides.ratePerMs} /></div><div className="card-subtext"><span className="subtext-label">Hoje:</span><span className="subtext-value">+<AnimatedCounter value={elapsedMsToday * dataRates.homicides.ratePerMs} /></span></div></div>
          </div>
        </div>
      </section>

      {/* Footer / Transparência */}
      <footer className="footer">
        <div className="footer-top">
          <div className="sources-container" style={{ width: '100%' }}>
            <h4 className="sources-title">Transparência & Fontes de Dados (Projeções)</h4>
            <ul className="sources-list" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '0.75rem', marginTop: '1rem' }}>
              <li><span className="bullet">■</span> <span><strong>IBGE / Registro Civil:</strong> População, Nascimentos, Divórcios e Casamentos</span></li>
              <li><span className="bullet">■</span> <span><strong>IBPT / Tesouro / Receita:</strong> Impostos, Dívida, Emigração e Gastos Federais</span></li>
              <li><span className="bullet">■</span> <span><strong>BCB (Banco Central):</strong> Transações e Volumes PIX</span></li>
              <li><span className="bullet">■</span> <span><strong>INPE / EPE / SNIS / IBA:</strong> Desmatamento, Água, Energia e Árvores</span></li>
              <li><span className="bullet">■</span> <span><strong>ABRELPE / ABIC / CONAB:</strong> Resíduos Sólidos, Café, Cerveja e Carne Bovina</span></li>
              <li><span className="bullet">■</span> <span><strong>INSS:</strong> Aposentadorias e Benefícios</span></li>
              <li><span className="bullet">■</span> <span><strong>CNJ:</strong> Processos Judiciais</span></li>
              <li><span className="bullet">■</span> <span><strong>FBSP / PRF:</strong> Roubos, Furtos, Acidentes e Homicídios</span></li>
              <li><span className="bullet">■</span> <span><strong>Min. Saúde / Sindusfarma / INCA:</strong> Suicídios, Medicamentos, Doações e Mortalidade</span></li>
              <li><span className="bullet">■</span> <span><strong>ABComm / Min. Economia / IDC:</strong> E-commerce, CNPJs e Smartphones</span></li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <div>&copy; {new Date().getFullYear()} BR-Stats. Painel Matemático Determinístico de Dados Livres.</div>
          <div className="footer-bottom-links">
            <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}><Info size={12} /> Projeção Linear Tempo Real</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
