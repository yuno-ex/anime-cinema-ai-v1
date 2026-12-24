
import React, { useState } from 'react';

export default function App() {
  const [lang, setLang] = useState('ta');
  const [tab, setTab] = useState('dashboard');
  const [prompt, setPrompt] = useState('');
  const [style, setStyle] = useState('Anime');
  const [result, setResult] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [loading, setLoading] = useState(false);

  const ta = lang === 'ta';

  const words = {
    title: ta ? 'ANIME CINEMA AI' : 'ANIME CINEMA AI',
    subtitle: ta ? 'உங்கள் சொந்த Anime திரைப்பட Studio' : 'Your Personal Anime Movie Studio',
    dashboard: ta ? 'முகப்பு' : 'Dashboard',
    story: ta ? 'AI கதை உருவாக்கி' : 'AI Story Generator',
    character: ta ? 'கதாபாத்திரம்' : 'Character Creator',
    image: ta ? 'AI Image Studio' : 'AI Image Studio',
    video: ta ? 'Video Studio' : 'Video Studio',
    storyboard: ta ? 'Storyboard' : 'Storyboard',
    enter: ta ? 'உங்கள் கதையை இங்கே எழுதுங்கள்...' : 'Describe your story here...',
    style: ta ? 'Visual Style தேர்வு' : 'Choose Visual Style',
    generate: ta ? '✨ உருவாக்கு' : '✨ Generate',
    copy: ta ? '📋 Copy செய்யுங்கள்' : '📋 Copy Prompt',
    ready: ta ? 'உங்கள் Prompt தயார்!' : 'Your Prompt is Ready!',
    empty: ta ? 'முதலில் கதையை எழுதுங்கள்!' : 'Please enter your story!',
    welcome: ta ? 'உங்கள் Anime Studio-விற்கு வரவேற்கிறோம்!' : 'Welcome to Anime Studio!',
    project: ta ? 'உங்கள் திரைப்படத்தை உருவாக்கத் தொடங்குங்கள்.' : 'Start creating your own movie.'
  };

  const menu = [
    ['dashboard', '🏠', words.dashboard],
    ['story', '✍️', words.story],
    ['character', '🧑', words.character],
    ['image', '🎨', words.image],
    ['video', '🎬', words.video],
    ['storyboard', '🎞️', words.storyboard]
  ];

  const generate = () => {
    if (!prompt.trim()) {
      setResult(words.empty);
      setImageUrl('');
      return;
    }

    if (tab === 'image') {
      setLoading(true);
      setImageUrl(
        'https://image.pollinations.ai/prompt/' +
        encodeURIComponent(
          style + ' anime cinematic artwork, ' + prompt
        ) +
        '?width=1024&height=1024&nologo=true'
      );
      setResult('');
      setLoading(false);
      return;
    }

    const heading = {
      story: 'ANIME STORY',
      character: 'CHARACTER DESIGN',
      video: 'CINEMATIC VIDEO PROMPT',
      storyboard: 'ANIME STORYBOARD'
    }[tab] || 'ANIME PROJECT';

    const output = `
ANIME CINEMA AI STUDIO

PROJECT: ${heading}
STYLE: ${style}

STORY DESCRIPTION:
${prompt}

CHARACTER DESIGN:
Create unique anime characters.
Detailed face, expressive eyes,
consistent costume and appearance.

SCENE 1 - INTRODUCTION:
Wide cinematic establishing shot.

SCENE 2 - CHARACTER:
Introduce the main character.

SCENE 3 - DEVELOPMENT:
Emotional cinematic storytelling.

SCENE 4 - CLIMAX:
Dramatic action and camera movement.

SCENE 5 - ENDING:
Beautiful cinematic final scene.

VISUAL QUALITY:
High detail, professional lighting,
beautiful composition, anime aesthetics,
smooth animation, cinematic atmosphere.

VIDEO SETTINGS:
Aspect Ratio: 16:9
Style: ${style}
Resolution Target: 4K
`;

    setImageUrl('');
    setResult(output);
  };

  const copyResult = async () => {
    try {
      await navigator.clipboard.writeText(result);
      alert(ta ? 'Copy செய்யப்பட்டது!' : 'Copied successfully!');
    } catch {
      alert(ta ? 'Text-ஐ தேர்வு செய்து Copy செய்யுங்கள்.' : 'Select and copy the text.');
    }
  };

  const buttonStyle = {
    padding: '13px 18px',
    background: '#7655ef',
    color: 'white',
    border: 0,
    borderRadius: 9,
    cursor: 'pointer',
    fontWeight: 'bold' as const
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: '#090b18',
      color: 'white',
      fontFamily: 'Arial, sans-serif',
      padding: 18,
      boxSizing: 'border-box'
    }}>

      <header style={{
        maxWidth: 1100,
        margin: 'auto',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: 12
      }}>
        <h1 style={{color:'#a78bfa'}}>
          ✨ {words.title}
        </h1>

        <button
          style={buttonStyle}
          onClick={() => setLang(ta ? 'en' : 'ta')}
        >
          {ta ? 'English' : 'தமிழ்'}
        </button>
      </header>

      <main style={{
        maxWidth: 1100,
        margin: '25px auto'
      }}>

        <section style={{
          background: 'linear-gradient(120deg,#24164e,#171a30)',
          padding: 25,
          borderRadius: 18,
          marginBottom: 25
        }}>
          <h1>{words.welcome}</h1>
          <p style={{color:'#c9c4e5'}}>{words.subtitle}</p>
          <p>{words.project}</p>
        </section>

        <nav style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: 9,
          marginBottom: 25
        }}>
          {menu.map(([id, icon, label]) => (
            <button
              key={id}
              onClick={() => {
                setTab(id);
                setResult('');
                setImageUrl('');
              }}
              style={{
                ...buttonStyle,
                background: tab === id ? '#7655ef' : '#20233b'
              }}
            >
              {icon} {label}
            </button>
          ))}
        </nav>

        {tab === 'dashboard' ? (
          <section style={{
            background:'#171a30',
            padding:25,
            borderRadius:16
          }}>
            <h2>🎬 {words.title}</h2>
            <p>{words.project}</p>
            <div style={{
              display:'grid',
              gridTemplateColumns:'repeat(auto-fit,minmax(145px,1fr))',
              gap:12,
              marginTop:25
            }}>
              {menu.slice(1).map(([id, icon, label]) => (
                <button
                  key={id}
                  onClick={() => setTab(id)}
                  style={{
                    ...buttonStyle,
                    background:'#25213f',
                    minHeight:100
                  }}
                >
                  <div style={{fontSize:26}}>{icon}</div>
                  {label}
                </button>
              ))}
            </div>
          </section>
        ) : (
          <section style={{
            background:'#171a30',
            padding:22,
            borderRadius:16
          }}>
            <h2>
              {menu.find(item => item[0] === tab)?.[1]}{' '}
              {menu.find(item => item[0] === tab)?.[2]}
            </h2>

            <label>{words.enter}</label>

            <textarea
              value={prompt}
              onChange={e => setPrompt(e.target.value)}
              placeholder={words.enter}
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

            <p>{words.style}</p>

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
                ...buttonStyle,
                width:'100%',
                marginTop:22,
                fontSize:16
              }}
            >
              {words.generate}
            </button>

            {loading && <p>Generating...</p>}

            {imageUrl && (
              <div style={{marginTop:25}}>
                <h3>🎨 AI Generated Image</h3>
                <img
                  src={imageUrl}
                  alt="Anime artwork"
                  onError={() => setResult(
                    'Image service unavailable. Please try again.'
                  )}
                  style={{
                    width:'100%',
                    maxWidth:650,
                    borderRadius:12
                  }}
                />
                <p>
                  <a
                    href={imageUrl}
                    target="_blank"
                    rel="noreferrer"
                    style={{color:'#b9a5ff'}}
                  >
                    Open Image
                  </a>
                </p>
              </div>
            )}

            {result && (
              <div style={{marginTop:25}}>
                <h3>{words.ready}</h3>
                <pre style={{
                  whiteSpace:'pre-wrap',
                  overflowWrap:'anywhere',
                  background:'#090b18',
                  padding:16,
                  borderRadius:10,
                  lineHeight:1.7
                }}>
                  {result}
                </pre>

                <button
                  onClick={copyResult}
                  style={{
                    ...buttonStyle,
                    width:'100%',
                    background:'#13866c'
                  }}
                >
                  {words.copy}
                </button>
              </div>
            )}
          </section>
        )}

        <footer style={{
          textAlign:'center',
          color:'#777',
          marginTop:35
        }}>
          ✨ ANIME CINEMA AI STUDIO
          <p>Made for Anime Creators</p>
        </footer>
      </main>
    </div>
  );
}
