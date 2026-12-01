import { useMemo, useState } from 'react'
import { AudioLines, Blocks, Disc3, Folder, Headphones, Library, Mic2, Music2, Plus, Radio, SlidersHorizontal, Upload, WandSparkles, Play, Pause, Menu } from 'lucide-react'

type Workspace = 'Create Music' | 'Sample Lab' | 'Remix Studio' | 'Vocal Studio' | 'Mix & Master' | 'My Library'
const workspaces: {name: Workspace; icon: typeof Music2; desc: string}[] = [
  {name:'Create Music', icon:WandSparkles, desc:'Shape a new song from an idea, lyric, or musical direction.'},
  {name:'Sample Lab', icon:AudioLines, desc:'Bring in audio, audition sections, and prepare samples.'},
  {name:'Remix Studio', icon:Disc3, desc:'Organize reference tracks and plan alternate arrangements.'},
  {name:'Vocal Studio', icon:Mic2, desc:'Prepare vocal takes, harmonies, and stem workflows.'},
  {name:'Mix & Master', icon:SlidersHorizontal, desc:'Build a mix session and prepare your final sound.'},
  {name:'My Library', icon:Library, desc:'Keep your songs, samples, drafts, and exports together.'}
]
export default function App() {
  const [active, setActive] = useState<Workspace>('Create Music')
  const [file, setFile] = useState<File | null>(null)
  const [playing, setPlaying] = useState(false)
  const [audioUrl, setAudioUrl] = useState('')
  const [prompt, setPrompt] = useState('')
  const [genre, setGenre] = useState('Soul / Blues')
  const [mood, setMood] = useState('Reflective')
  const [notice, setNotice] = useState('Your private studio is ready to set up.')
  const [projects, setProjects] = useState<string[]>([])
  const selected = useMemo(() => workspaces.find(w => w.name === active)!, [active])
  function chooseFile(f?: File) {
    if (!f) return
    setFile(f); setAudioUrl(URL.createObjectURL(f)); setNotice(`${f.name} is loaded for local preview.`)
  }
  function saveProject() {
    const name = prompt.trim() || `${active} draft ${projects.length + 1}`
    setProjects(p => [name, ...p]); setNotice(`Saved "${name}" in this browser session.`)
  }
  return <div className="app-shell">
    <aside className="sidebar">
      <div className="brand"><div className="brand-mark"><AudioLines size={21}/></div><div><b>INDEPENDENT</b><span>MUSIC LAB</span></div></div>
      <div className="side-label">YOUR STUDIO</div>
      <nav>{workspaces.map(w => { const Icon=w.icon; return <button key={w.name} className={active===w.name?'nav-item active':'nav-item'} onClick={()=>setActive(w.name)}><Icon size={18}/><span>{w.name}</span>{active===w.name && <i/>}</button> })}</nav>
      <div className="sidebar-bottom"><div className="private-tag"><span/> PRIVATE WORKSPACE</div><p>Your projects stay in this browser until connected to private storage.</p></div>
    </aside>
    <main className="main">
      <header className="topbar"><div className="crumb"><span>STUDIO</span><b>/</b>{active.toUpperCase()}</div><div className="top-actions"><span className="status"><i/> LOCAL STARTER</span><button className="icon-button" title="Menu"><Menu size={18}/></button></div></header>
      <section className="content">
        <div className="welcome"><div><div className="eyebrow">YOUR CREATIVE WORKSPACE</div><h1>{active}</h1><p>{selected.desc}</p></div><button className="save-button" onClick={saveProject}><Plus size={17}/> Save draft</button></div>
        {active==='Create Music' && <div className="create-grid">
          <section className="panel generator">
            <div className="panel-heading"><div><span className="eyebrow">START WITH AN IDEA</span><h2>Song direction</h2></div><WandSparkles size={20}/></div>
            <label>Describe the song</label><textarea value={prompt} onChange={e=>setPrompt(e.target.value)} placeholder="A soulful, raw vocal performance about finding hope after a difficult season..." />
            <div className="two-fields"><div><label>Genre / influence</label><select value={genre} onChange={e=>setGenre(e.target.value)}>{['Soul / Blues','Hip-Hop','R&B','Gospel','Electronic','Rock','Jazz','Acoustic'].map(x=><option>{x}</option>)}</select></div><div><label>Mood</label><select value={mood} onChange={e=>setMood(e.target.value)}>{['Reflective','Hopeful','Dark','Uplifting','Intimate','Energetic'].map(x=><option>{x}</option>)}</select></div></div>
            <div className="two-fields"><div><label>Output</label><div className="choice-row"><button className="choice active">Full song</button><button className="choice">Instrumental</button></div></div><div><label>Vocal direction</label><div className="choice-row"><button className="choice active">With vocals</button><button className="choice">No vocals</button></div></div></div>
            <button className="primary wide" onClick={()=>setNotice('Generation is not connected yet. This starter is ready for a verified music model backend.') }><WandSparkles size={17}/> Prepare generation <span>ENGINE NOT CONNECTED</span></button>
            <p className="fine-print">No song is generated yet. A compatible AI model and compute service must be connected first.</p>
          </section>
          <section className="right-stack">
            <div className="panel upload-panel"><div className="panel-heading"><div><span className="eyebrow">REFERENCE AUDIO</span><h2>Bring in a track</h2></div><Upload size={19}/></div><label className="dropzone"><input type="file" accept="audio/*" onChange={e=>chooseFile(e.target.files?.[0])}/><div className="upload-icon"><Upload size={21}/></div><b>{file ? file.name : 'Choose an audio file'}</b><span>WAV, MP3, M4A and other browser-supported audio</span><em>Browse files</em></label>{file && <div className="file-line"><span>{file.name}</span><button onClick={()=>{setFile(null);setAudioUrl('')}}>Remove</button></div>}</div>
            <div className="panel quick-panel"><span className="eyebrow">WORKFLOW</span><h2>From idea to finished track</h2><div className="workflow"><div><b>01</b><span>Develop the idea</span></div><div><b>02</b><span>Arrange & record</span></div><div><b>03</b><span>Mix, master & export</span></div></div></div>
          </section>
        </div>}
        {active==='Sample Lab' && <div className="panel"><div className="panel-heading"><div><span className="eyebrow">AUDIO WORKBENCH</span><h2>Sample preparation</h2></div><AudioLines/></div><label className="dropzone large"><input type="file" accept="audio/*" onChange={e=>chooseFile(e.target.files?.[0])}/><Upload size={24}/><b>{file?file.name:'Drop in a sample or browse files'}</b><span>Load an audio file to preview it here.</span><em>Choose audio</em></label>{file && <><div className="wave-placeholder">{Array.from({length:90},(_,i)=><i key={i} style={{height:`${12+((i*37)%58)}%`}}/>)}</div><div className="trim-row"><div><label>In point</label><input type="range" min="0" max="100" defaultValue="0"/></div><div><label>Out point</label><input type="range" min="0" max="100" defaultValue="100"/></div></div></>}</div>}
        {active==='Remix Studio' && <div className="panel empty-state"><Disc3 size={35}/><h2>Remix workspace</h2><p>Load a reference track in the Create Music or Sample Lab workspace. Remix generation will become available after a compatible model backend is connected.</p><button className="primary" onClick={()=>setActive('Sample Lab')}>Open Sample Lab</button></div>}
        {active==='Vocal Studio' && <div className="panel empty-state"><Mic2 size={35}/><h2>Vocal workspace</h2><p>Organize vocal recordings here. Stem separation, vocal transformations, and harmony generation require audio-processing services that are not connected yet.</p><button className="primary" onClick={()=>setActive('Sample Lab')}>Load audio</button></div>}
        {active==='Mix & Master' && <div className="panel empty-state"><SlidersHorizontal size={35}/><h2>Mix session</h2><p>Your future multitrack workspace for levels, panning, effects, mix revisions, and mastering exports.</p><div className="track-list"><div>01 <span>Drums / rhythm</span><i/></div><div>02 <span>Bass</span><i/></div><div>03 <span>Music</span><i/></div><div>04 <span>Vocals</span><i/></div></div></div>}
        {active==='My Library' && <div className="panel"><div className="panel-heading"><div><span className="eyebrow">YOUR WORK</span><h2>Project library</h2></div><Folder/></div>{projects.length===0?<div className="empty-library"><Library size={30}/><b>No saved drafts yet</b><span>Use “Save draft” to add a project to this temporary session library.</span></div>:projects.map((p,i)=><div className="project-row" key={i}><Music2 size={18}/><span>{p}</span><small>Browser session</small></div>)}</div>}
        <div className="notice"><span/> {notice}</div>
      </section>
      <footer className="player"><button className="play-button" onClick={()=>{if(audioUrl){const a=document.getElementById('audio-preview') as HTMLAudioElement|null;if(a){playing?a.pause():a.play();setPlaying(!playing)}}else setNotice('Load an audio file to preview playback.')}}>{playing?<Pause size={17}/>:<Play size={17}/>}</button><div className="now-playing"><b>{file?.name || 'Nothing loaded yet'}</b><span>{file?'LOCAL AUDIO PREVIEW':'Your studio player'}</span></div><div className="player-wave">{Array.from({length:42},(_,i)=><i key={i} style={{height:`${8+((i*19)%26)}px`}}/>)}</div><Headphones size={18}/><audio id="audio-preview" src={audioUrl} onEnded={()=>setPlaying(false)} /></footer>
    </main>
  </div>
}
