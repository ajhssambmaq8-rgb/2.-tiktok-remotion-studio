import React from 'react';
import { AbsoluteFill, Sequence, useCurrentFrame, useVideoConfig, spring, Audio, staticFile } from 'remotion';

const OPP = [
  ['Nutrition', 'التغذية', 'Malnutrition', 'سوء التغذية'],
  ['Fatness', 'السمنة', 'Slimness', 'النحافة'],
  ['Increasing', 'ازدياد', 'Decreasing', 'نقصان'],
  ['Health', 'الصحة', 'Illness', 'المرض'],
];

const MEAN = [
  ['nutriment', 'food (غذاء)'],
  ['nyctalopia', 'night blindness (العمى الليلي)'],
  ['perfect', 'good (جيد)'],
  ['against', 'anti (ضد)'],
  ['starvation', 'lack of food (المجاعة)'],
  ['provide', 'supply (يزوّد)'],
];

const Door: React.FC<{ d: string[] }> = ({ d }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame: f, fps });
  return (
    <AbsoluteFill style={{ background: '#0F172A', padding: 60, fontFamily: 'sans-serif', justifyContent: 'space-around', alignItems: 'center', flexDirection: 'row' }}>
      <Audio src={staticFile('whoosh.wav')} volume={0.7} />
      <div style={{ transform: `scale(${s})`, background: '#064E3B', border: '3px solid #10B981', borderRadius: 30, padding: 50, width: '42%', textAlign: 'center' }}>
        <div style={{ fontSize: 60, fontWeight: 'bold', color: '#FFF' }}>{d[0]}</div>
        <div style={{ fontSize: 44, color: '#34D399', marginTop: 15 }}>{d[1]}</div>
      </div>
      <div style={{ fontSize: 70, color: '#38BDF8' }}>↔</div>
      <div style={{ transform: `scale(${s})`, background: '#7F1D1D', border: '3px solid #EF4444', borderRadius: 30, padding: 50, width: '42%', textAlign: 'center' }}>
        <div style={{ fontSize: 60, fontWeight: 'bold', color: '#FFF' }}>{d[2]}</div>
        <div style={{ fontSize: 44, color: '#F87171', marginTop: 15 }}>{d[3]}</div>
      </div>
    </AbsoluteFill>
  );
};

const MeanBox: React.FC = () => (
  <AbsoluteFill style={{ background: '#090D16', padding: 60, fontFamily: 'sans-serif', justifyContent: 'center', gap: 20 }}>
    <Audio src={staticFile('ding.wav')} volume={0.8} />
    <div style={{ fontSize: 48, color: '#FACC15', textAlign: 'center', fontWeight: 'bold', marginBottom: 20 }}>Word Meanings · المعاني (1.4)</div>
    {MEAN.map((m) => (
      <div key={m[0]} style={{ background: '#1E293B', padding: '20px 40px', borderRadius: 20, display: 'flex', justifyContent: 'space-between', fontSize: 38, color: '#FFF' }}>
        <b>{m[0]}</b>
        <span style={{ color: '#38BDF8' }}>{m[1]}</span>
      </div>
    ))}
  </AbsoluteFill>
);

const AnsBox: React.FC = () => (
  <AbsoluteFill style={{ background: '#0F172A', padding: 70, fontFamily: 'sans-serif', justifyContent: 'center', gap: 40 }}>
    <Audio src={staticFile('ding.wav')} volume={0.9} />
    <div style={{ background: '#064E3B', padding: 40, borderRadius: 25, color: '#FFF', fontSize: 42 }}>
      <div style={{ color: '#34D399', marginBottom: 15 }}>Exercise 1.3 Answers:</div>
      1. illness · 2. health · 3. Nutrition · 4. increasing
    </div>
    <div style={{ background: '#1E3A8A', padding: 40, borderRadius: 25, color: '#FFF', fontSize: 42 }}>
      <div style={{ color: '#38BDF8', marginBottom: 15 }}>Exercise 1.5 Answers:</div>
      1. good · 2. nyctalopia · 3. supplies · 4. starvation · 5. against
    </div>
  </AbsoluteFill>
);

export const Scene4Opposites: React.FC = () => (
  <AbsoluteFill style={{ background: '#000' }}>
    {OPP.map((d, i) => <Sequence key={d[0]} from={i * 90} durationInFrames={90}><Door d={d} /></Sequence>)}
    <Sequence from={360} durationInFrames={240}><MeanBox /></Sequence>
    <Sequence from={600} durationInFrames={210}><AnsBox /></Sequence>
  </AbsoluteFill>
);
