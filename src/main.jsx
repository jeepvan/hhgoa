import React, { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import QRCode from 'qrcode';
import { toPng } from 'html-to-image';
import logo from '../hackerhousegoa_logo.png';
import heroLogo from '../Hacker house.png';
import goaMark from '../goa.png';
import frontTemplate from '../id_card_template.png';
import backTemplate from '../newback.png';
import './style.css';
import approvalBadge from '../goa_approval.png';
import studioMark from '../247PM.png';
import qrStatic from '../qr_static.png';

const initial = { name: '', stack: '', username: '', photo: null };

const qrOptions = { errorCorrectionLevel: 'H', margin: 0, width: 720, color: { dark: '#04150b', light: '#0000' } };

function QR() {
  return <div className="qr-wrap"><img className="qr" src={qrStatic} alt="Scan to connect on X" /></div>;
}

function Card({ side, data, nodeRef }) {
  const front = side === 'front';
  return <div className={'card-stage ' + side} ref={nodeRef}>
    <img className="card-template" src={front ? frontTemplate : backTemplate} alt="" />
    <article className="card-content">
      {front ? <>
        <div className="portrait">{data.photo ? <img src={data.photo} alt="" /> : <>ADD<br />PORTRAIT</>}</div>
        <p className={'person-name' + (data.name ? '' : ' ghost')}>{data.name || 'YOUR NAME'}</p>
        <p className={'stack' + (data.stack ? '' : ' ghost')}>{data.stack || 'YOUR STACK'}</p>
        <p className={'tag' + (data.username ? '' : ' ghost')}>@{data.username || 'hackerhousegoa'}</p>
        <img className="badge" src={approvalBadge} alt="Goa approved" />
        <p className="hashtag">#FrameInGoa</p>
      </> : <><QR username={data.username} /><p className="scan">SCAN TO CONNECT<br />ON X</p></>}
    </article>
  </div>;
}

function App() {
  const [data, setData] = useState(initial); const [side, setSide] = useState('front'); const exportRef = useRef(null); const comboRef = useRef(null); const credentialsRef = useRef(null);
  const set = key => e => setData(d => ({ ...d, [key]: e.target.value }));
  const upload = e => { const f = e.target.files?.[0]; if (f) setData(d => ({ ...d, photo: URL.createObjectURL(f) })); };
  const download = async () => {
  try {
    const link = document.createElement('a');
    link.download = 'hacker-house-goa-id.png';
    link.href = await toPng(comboRef.current, { pixelRatio: 2 });
    link.click();
  } catch (err) {
    console.error(err);
    alert('Export failed — check the console.');
  }
};
  const share = async () => {
  const text = `I'm ${data.name || 'joining'} Hacker House Goa! #HackerHouseGoa`;
  const intent = () => window.open(`https://x.com/intent/post?text=${encodeURIComponent(text)}`, '_blank', 'noopener,noreferrer');
  try {
    const dataUrl = await toPng(combotRef.current, { pixelRatio: 2});
    const blob = await (await fetch(dataUrl)).blob();
    const file = new File([blob], 'hacker-house-goa-id.png', { type: 'image/png' });
    const mobile = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
    if (mobile && navigator.canShare?.({ files: [file] })) { await navigator.share({ files: [file], text }); return; }
    try {
      await navigator.clipboard.write([new ClipboardItem({ 'image/png': blob })]);
      alert('Your ID is copied — paste it into the post with Ctrl+V.');
    } catch {
      const a = document.createElement('a'); a.download = file.name; a.href = dataUrl; a.click();
      alert('Your ID downloaded — attach it to the post.');
    }
    intent();
  } catch (e) { if (e?.name !== 'AbortError') intent(); }
};
  return <main>
    <section className="hero">
      <a className="share-top" onClick={share}>Share on X ↗</a>
      <img className="studio-mark" src={studioMark} alt="2:47PM Studio" />
      <div className="hero-grain" />
      <div className="hero-content"><p className="eyebrow">GOA, INDIA · 28—31 OCT 2026</p><div className="hero-lockup"><img src={heroLogo} className="hero-logo" alt="Hacker House" /><img src={goaMark} className="hero-goa-mark" alt="Goa" /></div><p className="hero-caption">YOUR PASS TO THE HOUSE</p></div>
      <button className="scroll-cue" onClick={() => credentialsRef.current?.scrollIntoView({ behavior: 'smooth' })}>SCROLL TO CREATE <span>↓</span></button>
    </section>
    <section className="credentials" ref={credentialsRef}>
      <div className="creator-grid">
        <div className="details-column"><header className="credentials-heading"><p className="eyebrow">PARTICIPANT CREDENTIALS</p><h1>MAKE YOUR<br /><em>HOUSE ID</em></h1><p>Your X profile becomes your pass to connect at Hacker House Goa.</p></header>
        <div className="form-box"><div className="participant">01 / YOUR DETAILS</div><label className="upload">{data.photo ? <img src={data.photo} alt="Your portrait" /> : <>↥<br /><small>ADD PORTRAIT</small></>}<input type="file" accept="image/*" onChange={upload} /></label><div className="fields"><label>NAME<input value={data.name} onChange={set('name')} placeholder="YOUR NAME" /></label><label>STACK<input value={data.stack} onChange={set('stack')} placeholder="NEXT.JS, SOLIDITY..." /></label><label>X USERNAME<input value={data.username} onChange={set('username')} placeholder="username" /></label></div></div></div>
        <div className="id-preview"><div className="preview-card"><Card side={side} data={data} nodeRef={exportRef} /></div><div className="export-clip" aria-hidden="true"><div className="export-stage" ref={comboRef}><div className="export-back"><Card side="back" data={data} /></div><div className="export-front"><Card side="front" data={data} /></div></div></div><div className="tabs"><button className={side === 'front' ? 'on' : ''} onClick={() => setSide('front')}>FRONT</button><button className={side === 'back' ? 'on' : ''} onClick={() => setSide('back')}>BACK</button></div><div className="actions"><button onClick={download}>DOWNLOAD ID</button><button className="outline" onClick={share}>SEND ON X</button></div></div>        
      </div>
    </section>
  </main>;
}
createRoot(document.getElementById('root')).render(<App />);
