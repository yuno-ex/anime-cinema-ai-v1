
import React, { useState } from 'react';

export default function App() {
  const [lang, setLang] = useState('ta');
  const [tab, setTab] = useState('story');
  const [prompt, setPrompt] = useState('');
  const [style, setStyle] = useState('Anime');
  const [result, setResult] = useState('');

  const ta = lang === 'ta';

  const generate = () => {
    if (!prompt.trim()) {
      setResult(ta ? 'முதலில் கதையை எழுதுங்கள்!' :
        'Please enter your story!');
      return;
    }

    const output = `
ANIME CINEMA AI - PRODUCTION PROMPT

STYLE: ${style}
PROJECT: ${prompt}

VISUAL STYLE:
High quality anime cinematic visuals,
detailed characters, expressive emotions,
professional lighting, beautiful backgrounds.

STORY:
${prompt}

SCENE 1:
Establishing cinematic wide shot.

SCENE 2:
Main character introduction.

SCENE 3:
Emotional story development.

SCENE 4:
Dramatic cinematic climax.

SCENE 5:
Beautiful ending shot.

QUALITY:
4K, cinematic composition, detailed anime art.
`;

    setResult(output);
  };

  const copyPrompt = async () => {
    if (!result) return;
    try {
      await navigator.clipboard.writeText(result);
      alert(ta ? 'Prompt Copy செய்யப்பட்டது!' :
        'Prompt copied!');
    } catch {
      alert('Please select and copy the prompt manually.');
    }
  };

  const tabs = [
    ['story', ta ? 'கதை உருவாக்கம்' : 'Story Generator'],
    ['character', ta ? 'கதாபாத்திரம்' : 'Character Creator'],
    ['scene', ta ? 'Scene உருவாக்கம்' : 'Scene Generator'],
    ['video', ta ? 'Video Studio' : 'Video Studio']
  ];

  return (
    <div style={{
      minHeight: '100vh',
      background: '#090b18',
      color: 'white',
      fontFamily: 'Arial',
      padding: '20px',
      boxSizing: 'border-box'
    }}>
      <header style={{
        maxWidth: 900,
        margin: 'auto',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap'
      }}>
        <h1 style={{color:'#a78bfa'}}>
          ✨ ANIME CINEMA AI
        </h1>
        <button onClick={() =>
          setLang(ta ? 'en' : 'ta')
        }>
          {ta ? 'English' : 'தமிழ்'}
        </button>
      </header>

      <main style={{
        maxWidth: 900,
        margin: '25px auto'
      }}>
        <h2>
          {ta ? 'உங்கள் Anime Studio-விற்கு வரவேற்கிறோம்'
            : 'Welcome to Your Anime Studio'}
        </h2>

        <p style={{color:'#aaa'}}>
          {ta ? 'உங்கள் சொந்த Anime திரைப்படத்தை உருவாக்குங்கள்'
            : 'Create your own anime movie'}
        </p>

        <nav style={{
          display:'flex',
          flexWrap:'wrap',
          gap:8,
          margin:'25px 0'
        }}>
          {tabs.map(([id, label]) => (
            <button
              key={id}
              onClick={() => {
                setTab(id);
                setResult('');
              }}
              style={{
                padding:'12px',
                borderRadius:8,
                border:0,
                background:tab === id ? '#7655ef' : '#20233b',
                color:'white'
              }}
            >
              {label}
            </button>
          ))}
        </nav>

        <section style={{
          background:'#171a30',
          padding:22,
          borderRadius:16
        }}>
          <h2>
            {tabs.find(t => t[0] === tab)?.[1]}
          </h2>

          <label>
            {ta ? 'உங்கள் கதை / விளக்கம்' : 'Your Story / Description'}
          </label>

          <textarea
            value={prompt}
            onChange={e => setPrompt(e.target.value)}
            placeholder={ta
              ? 'உங்கள் Anime கதையை இங்கே எழுதுங்கள்...'
              : 'Describe your anime story...'}
            style={{
              display:'block',
              width:'100%',
              height:150,
              marginTop:12,
              padding:14,
              boxSizing:'border-box',
              background:'#090b18',
              color:'white',
              border:'1px solid #555',
              borderRadius:10,
              fontSize:16
            }}
          />

          <p>{ta ? 'Visual Style தேர்வு' : 'Choose Visual Style'}</p>

          <select
            value={style}
            onChange={e => setStyle(e.target.value)}
            style={{
              width:'100%',
              padding:14,
              borderRadius:8,
              fontSize:16
            }}
          >
            <option>Anime</option>
            <option>Cinematic</option>
            <option>3D Animation</option>
            <option>Fantasy</option>
            <option>Action</option>
            <option>Romance</option>
            <option>Horror</option>
          </select>

          <button
            onClick={generate}
            style={{
              width:'100%',
              padding:16,
              marginTop:20,
              background:'#7655ef',
              color:'white',
              border:0,
              borderRadius:10,
              fontSize:16,
              fontWeight:'bold'
            }}
          >
            ✨ {ta ? 'உருவாக்கு' : 'Generate'}
          </button>

          {result && (
            <div style={{marginTop:25}}>
              <h3>
                {ta ? 'உங்கள் Prompt தயார்!' : 'Your Prompt is Ready!'}
              </h3>
              <pre style={{
                whiteSpace:'pre-wrap',
                overflowWrap:'anywhere',
                background:'#090b18',
                padding:15,
                borderRadius:10,
                lineHeight:1.6
              }}>
                {result}
              </pre>
              <button
                onClick={copyPrompt}
                style={{
                  width:'100%',
                  padding:14,
                  background:'#16a085',
                  color:'white',
                  border:0,
                  borderRadius:8
                }}
              >
                📋 {ta ? 'Copy Prompt' : 'Copy Prompt'}
              </button>
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
