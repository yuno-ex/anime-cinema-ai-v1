
import React, { useState } from 'react';

export default function App() {
  const [prompt, setPrompt] = useState('');
  const [style, setStyle] = useState('Anime');
  const [message, setMessage] = useState('');

  return (
    <div style={{
      minHeight: '100vh',
      background: '#090b18',
      color: 'white',
      fontFamily: 'Arial',
      padding: '25px'
    }}>
      <h1 style={{color:'#9b7cff'}}>
        ✨ ANIME CINEMA AI
      </h1>
      <p>AI Video Creation Studio</p>

      <div style={{
        background:'#171a30',
        padding:'20px',
        borderRadius:'15px',
        maxWidth:'700px',
        margin:'auto'
      }}>
        <h2>Create Your AI Video</h2>

        <p>Describe your story</p>
        <textarea
          value={prompt}
          onChange={e=>setPrompt(e.target.value)}
          placeholder="Describe your anime or cinematic video..."
          style={{
            width:'100%',
            height:'120px',
            padding:'12px',
            borderRadius:'10px',
            background:'#090b18',
            color:'white',
            boxSizing:'border-box'
          }}
        />

        <p>Choose Video Style</p>
        <select
          value={style}
          onChange={e=>setStyle(e.target.value)}
          style={{padding:'12px',width:'100%'}}
        >
          <option>Anime</option>
          <option>Cinematic</option>
          <option>3D Animation</option>
          <option>Fantasy</option>
        </select>

        <button
          onClick={() => setMessage(
            prompt.trim()
            ? 'Your '+style+' video prompt is ready!'
            : 'Please enter a video prompt.'
          )}
          style={{
            marginTop:'20px',
            padding:'14px',
            width:'100%',
            border:0,
            borderRadius:'10px',
            background:'#7655ef',
            color:'white',
            fontWeight:'bold'
          }}
        >
          ✨ Create Video Prompt
        </button>

        <p>{message}</p>
      </div>
    </div>
  );
}
