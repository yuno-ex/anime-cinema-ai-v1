
import React, { useState } from 'react';

export default function App() {
  const [lang, setLang] = useState('ta');
  const [tab, setTab] = useState('dashboard');
  const [prompt, setPrompt] = useState('');
  const [style, setStyle] = useState('Anime');
  const [imageUrl, setImageUrl] = useState('');
  const [story, setStory] = useState('');
  const [videoPrompt, setVideoPrompt] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [lastImageTime, setLastImageTime] = useState(0);

  const ta = lang === 'ta';

  const styles = [
    'Anime',
    'Cinematic',
    'Fantasy',
    '3D Animation',
    'Cyberpunk',
    'Watercolor'
  ];

  const menu = [
    ['dashboard', '🏠', ta ? 'முகப்பு' : 'Dashboard'],
    ['story', '✍️', ta ? 'AI கதை உருவாக்கி' : 'AI Story Generator'],
    ['character', '🧑', ta ? 'கதாபாத்திரம்' : 'Character Creator'],
    ['image', '🎨', ta ? 'AI Image Studio' : 'AI Image Studio'],
    ['video', '🎬', ta ? 'Video Studio' : 'Video Studio'],
    ['storyboard', '🎞️', 'Storyboard']
  ];

  const generateImage = () => {
    if (!prompt.trim()) {
      setMessage(ta ? 'முதலில் Prompt எழுதுங்கள்!' : 'Please enter a prompt!');
      return;
    }

    const remaining = 45000 - (Date.now() - lastImageTime);

    if (remaining > 0) {
      setMessage(
        ta
          ? `மீண்டும் உருவாக்க ${Math.ceil(remaining / 1000)} வினாடிகள் காத்திருக்கவும்.`
          : `Please wait ${Math.ceil(remaining / 1000)} seconds.`
      );
      return;
    }

    setLoading(true);
    setMessage(ta ? 'AI படம் உருவாக்கப்படுகிறது...' : 'Generating AI image...');

    const fullPrompt =
      prompt + ', ' + style +
      ' style, beautiful composition, detailed artwork, high quality';

    const url =
      'https://image.pollinations.ai/prompt/' +
      encodeURIComponent(fullPrompt) +
      '?width=768&height=768&seed=' +
      Math.floor(Math.random() * 1000000);

    const img = new Image();

    img.onload = () => {
      setImageUrl(url);
      setLastImageTime(Date.now());
      setLoading(false);
      setMessage(ta ? 'படம் வெற்றிகரமாக உருவாக்கப்பட்டது!' : 'Image generated successfully!');
    };

    img.onerror = () => {
      setLoading(false);
      setMessage(
        ta
          ? 'படம் உருவாக்க முடியவில்லை. சிறிது நேரம் கழித்து முயற்சிக்கவும்.'
          : 'Image generation failed. Please try again later.'
      );
    };

    img.src = url;
  };

  const generateStory = () => {
    if (!prompt.trim()) {
      setMessage(ta ? 'கதை தலைப்பை எழுதுங்கள்!' : 'Enter a story topic!');
      return;
    }

    const result = ta
      ? `🌟 ANIME கதை\n\nதலைப்பு: ${prompt}\n\nகாட்சி 1: ஒரு அழகான உலகத்தில் நமது கதாநாயகன் அறிமுகமாகிறார்.\n\nகாட்சி 2: எதிர்பாராத ஒரு மர்மம் அவரது வாழ்க்கையை மாற்றுகிறது.\n\nகாட்சி 3: புதிய நண்பர்களுடன் இணைந்து சவால்களை எதிர்கொள்கிறார்.\n\nகாட்சி 4: துணிச்சலுடனும் நம்பிக்கையுடனும் தனது இலக்கை அடைகிறார்.\n\nமுடிவு: ஒரு புதிய பயணம் தொடங்குகிறது!`
      : `ANIME STORY\n\nTitle: ${prompt}\n\nScene 1: Our hero is introduced in a beautiful world.\n\nScene 2: An unexpected mystery changes everything.\n\nScene 3: The hero faces challenges with new friends.\n\nScene 4: Courage and determination lead to success.\n\nEnding: A new adventure begins!`;

    setStory(result);
    setMessage(ta ? 'கதை தயாராகிவிட்டது!' : 'Story is ready!');
  };

  const generateVideoPrompt = () => {
    if (!prompt.trim()) {
      setMessage(ta ? 'முதலில் கதை அல்லது காட்சியை எழுதுங்கள்!' : 'Enter a scene description!');
      return;
    }

    const result =
      prompt +
      '. ' + style +
      ' animation, smooth cinematic camera movement, ' +
      'beautiful lighting, detailed background, ' +
      'consistent characters, professional animation, ' +
      'high quality video, 16:9 aspect ratio.';

    setVideoPrompt(result);
    setMessage(ta ? 'Video Prompt தயாராகிவிட்டது!' : 'Video prompt is ready!');
  };

  const copyText = async (text:string) => {
    try {
      await navigator.clipboard.writeText(text);
      setMessage(ta ? 'Copy செய்யப்பட்டது!' : 'Copied successfully!');
    } catch {
      setMessage(ta ? 'Copy செய்ய முடியவில்லை.' : 'Copy failed.');
    }
  };

  const downloadImage = () => {
    if (!imageUrl) return;

    const link = document.createElement('a');
    link.href = imageUrl;
    link.download = 'anime-cinema-image.jpg';
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.click();
  };

  const card = {
    background: '#191a34',
    padding: '22px',
    borderRadius: '18px',
    marginBottom: '20px',
    border: '1px solid #282943'
  };

  const button = {
    background: '#7655ef',
    color: 'white',
    border: 0,
    padding: '14px',
    borderRadius: '11px',
    fontSize: '16px',
    fontWeight: 'bold',
    width: '100%',
    cursor: 'pointer',
    marginTop: '12px'
  };

  const field = {
    width: '100%',
    padding: '14px',
    borderRadius: '11px',
    background: '#090b18',
    color: 'white',
    border: '1px solid #484862',
    fontSize: '16px',
    boxSizing: 'border-box' as const
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: '#090b18',
      color: 'white',
      fontFamily: 'Arial, sans-serif',
      padding: '20px',
      boxSizing: 'border-box'
    }}>

      <header style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: '12px',
        marginBottom: '25px'
      }}>
        <h1 style={{ color: '#a58aff', fontSize: '23px' }}>
          ✨ ANIME CINEMA AI
        </h1>

        <button
          onClick={() => setLang(ta ? 'en' : 'ta')}
          style={{
            background: '#252641',
            color: 'white',
            border: 0,
            borderRadius: '10px',
            padding: '12px'
          }}
        >
          🌐 {ta ? 'English' : 'தமிழ்'}
        </button>
      </header>

      <section style={{
        ...card,
        background: 'linear-gradient(135deg,#342064,#171a35)',
        padding: '28px'
      }}>
        <h1 style={{ fontSize: '30px', color: '#ffffff' }}>
          {ta
            ? 'உங்கள் Anime Studio-விற்கு வரவேற்கிறோம்!'
            : 'Welcome to Your Anime Studio!'}
        </h1>

        <p style={{ fontSize: '17px', lineHeight: 1.7 }}>
          {ta
            ? 'உங்கள் கற்பனைக் கதைகளை AI படங்களாகவும் சினிமா காட்சிகளாகவும் உருவாக்குங்கள்.'
            : 'Transform your imagination into AI artwork and cinematic stories.'}
        </p>
      </section>

      <nav style={{
        display: 'flex',
        flexWrap: 'wrap',
        gap: '10px',
        marginBottom: '25px'
      }}>
        {menu.map(item => (
          <button
            key={item[0]}
            onClick={() => {
              setTab(item[0]);
              setMessage('');
            }}
            style={{
              padding: '13px',
              borderRadius: '11px',
              border: 0,
              color: 'white',
              background: tab === item[0] ? '#7655ef' : '#20213a',
              fontWeight: 'bold',
              fontSize: '14px'
            }}
          >
            {item[1]} {item[2]}
          </button>
        ))}
      </nav>

      {tab === 'dashboard' && (
        <section style={card}>
          <h2>🎬 ANIME CINEMA AI</h2>

          <p>
            {ta
              ? 'உங்கள் முழுமையான Anime Creation Studio.'
              : 'Your complete Anime Creation Studio.'}
          </p>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit,minmax(135px,1fr))',
            gap: '12px',
            marginTop: '25px'
          }}>
            {menu.slice(1).map(item => (
              <button
                key={item[0]}
                onClick={() => setTab(item[0])}
                style={{
                  background: '#292340',
                  color: 'white',
                  border: '1px solid #39304f',
                  borderRadius: '14px',
                  padding: '25px 10px',
                  fontSize: '16px',
                  fontWeight: 'bold'
                }}
              >
                <div style={{ fontSize: '30px' }}>{item[1]}</div>
                {item[2]}
              </button>
            ))}
          </div>
        </section>
      )}

      {(tab === 'image' || tab === 'video' ||
        tab === 'story' || tab === 'character' ||
        tab === 'storyboard') && (

        <section style={card}>

          <h2>
            {tab === 'image' && '🎨 AI Image Studio'}
            {tab === 'video' && '🎬 AI Video Studio'}
            {tab === 'story' && '✍️ AI Story Generator'}
            {tab === 'character' && '🧑 Character Creator'}
            {tab === 'storyboard' && '🎞️ Storyboard Studio'}
          </h2>

          <p>
            {ta
              ? 'உங்கள் கற்பனையை இங்கே எழுதுங்கள்...'
              : 'Describe your imagination here...'}
          </p>

          <textarea
            value={prompt}
            onChange={e => setPrompt(e.target.value)}
            placeholder={
              'A beautiful anime character in a magical Japanese city...'
            }
            style={{
              ...field,
              height: '140px',
              resize: 'vertical'
            }}
          />

          <p>🎨 {ta ? 'Visual Style தேர்வு' : 'Choose Visual Style'}</p>

          <select
            value={style}
            onChange={e => setStyle(e.target.value)}
            style={{
              ...field,
              background: '#f1f1f1',
              color: '#111'
            }}
          >
            {styles.map(s => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>

          {tab === 'image' && (
            <>
              <button
                onClick={generateImage}
                disabled={loading}
                style={{
                  ...button,
                  opacity: loading ? 0.6 : 1
                }}
              >
                {loading ? '⏳ Generating...' : '✨ Generate AI Image'}
              </button>

              {imageUrl && (
                <div style={{ marginTop: '25px' }}>
                  <h3>🎨 AI Generated Image</h3>

                  <img
                    src={imageUrl}
                    alt="AI Anime Artwork"
                    style={{
                      width: '100%',
                      borderRadius: '15px'
                    }}
                  />

                  <button onClick={downloadImage} style={button}>
                    📥 Download Image
                  </button>
                </div>
              )}
            </>
          )}

          {tab === 'video' && (
            <>
              <button
                onClick={generateVideoPrompt}
                style={button}
              >
                🎬 Generate Video Prompt
              </button>

              {videoPrompt && (
                <div style={{ marginTop: '20px' }}>
                  <h3>🎥 Your Video Prompt</h3>

                  <textarea
                    readOnly
                    value={videoPrompt}
                    style={{ ...field, height: '160px' }}
                  />

                  <button
                    onClick={() => copyText(videoPrompt)}
                    style={button}
                  >
                    📋 Copy Video Prompt
                  </button>
                </div>
              )}

              <div style={{
                background: '#292340',
                padding: '15px',
                borderRadius: '12px',
                marginTop: '20px'
              }}>
                <h3>🚧 Video Generation</h3>
                <p>
                  {ta
                    ? 'உண்மையான MP4 Video Generation API அடுத்த கட்டத்தில் இணைக்கப்படும். இப்போது Video Prompt உருவாக்கலாம்.'
                    : 'Actual MP4 video generation API will be connected in the next phase. You can create video prompts now.'}
                </p>
              </div>
            </>
          )}

          {(tab === 'story' || tab === 'character' ||
            tab === 'storyboard') && (
            <>
              <button
                onClick={generateStory}
                style={button}
              >
                ✨ {ta ? 'உருவாக்கு' : 'Generate'}
              </button>

              {story && (
                <div style={{ marginTop: '20px' }}>
                  <h3>📖 Generated Content</h3>

                  <textarea
                    readOnly
                    value={story}
                    style={{ ...field, height: '240px' }}
                  />

                  <button
                    onClick={() => copyText(story)}
                    style={button}
                  >
                    📋 Copy Content
                  </button>
                </div>
              )}
            </>
          )}

          {message && (
            <p style={{
              background: '#282443',
              padding: '12px',
              borderRadius: '10px',
              color: '#c5b6ff',
              marginTop: '18px'
            }}>
              {message}
            </p>
          )}

        </section>
      )}

      <footer style={{
        textAlign: 'center',
        padding: '25px',
        color: '#8889a5'
      }}>
        <p>✨ ANIME CINEMA AI STUDIO</p>
        <p>Powered by AI Technology</p>
        <p>© 2026 Anime Cinema AI</p>
      </footer>

    </div>
  );
}
