import { useState } from 'react'
import { useRef, useCallback } from 'react'
import { toPng } from 'html-to-image'
import './App.css'

function App() {
  const defaultColor = '#ffffff'
  const [currentTool, setCurrentTool] = useState('brush')
  const tools = ['fill', 'brush', 'eraser']
  const [color, setColor] = useState('#ffffff')
  const pickColor = (e)=>{
    setColor(e.target.value);
  }
  const toggleFill = ()=>{
    setCurrentTool('fill');
  }
  const toggleBrush = ()=>{
    setCurrentTool('brush');
  }
    const toggleEraser = ()=>{
    setCurrentTool('eraser');
  }
  const clearCanvas = ()=>{
    document.querySelectorAll('.pixel').forEach(element=>{
      element.style.backgroundColor = '#ffffff';
    })
  }

  const changePixelColor = (e)=>{
    if (currentTool === 'fill') {
      document.querySelectorAll('.pixel').forEach(element => {
        element.style.backgroundColor = color;
      });
    }
    else if (currentTool === 'brush') {
      e.target.style.backgroundColor = color;
    }
    else {
      e.target.style.backgroundColor = '#ffffff';
    }
  }

  const canvas = useRef(null);

  const handleExport = useCallback(()=>{
    if(canvas.current === null){
      return
    }
    toPng(canvas.current, { cacheBust: true,pixelRatio: 2 })
      .then((dataUrl) => {
        const link = document.createElement('a')
        link.download = 'my-pixel-art.png'
        link.href = dataUrl
        link.click()
      })
      .catch((err) => {
        console.log(err)
      })
  }, [canvas])

  return (
    <div className='window'>
      <img src="halftone.jpg" alt=""  id='overlay'/>
      <div className='container'>
        <img src="Pixel-Artboard.gif" alt="Pixel Artboard" id='PixelArtboardTitle' />
        <h1>Pixel Artboard</h1>
        <div className='toolbar' style={{display:'flex', gap:'10px', alignItems:'center'}}>
          <input type="color" name="" id="colorPicker" defaultValue={defaultColor} onChange={pickColor} />
          <button onClick={toggleFill} id='fill' className={currentTool === 'fill'? 'selected' : ''}>
            <svg xmlns="http://www.w3.org/2000/svg" style={{width:'32px', height: '32 px'}}  viewBox="0 0 16 16">
              <path d="M6.192 2.78c-.458-.677-.927-1.248-1.35-1.643a3 3 0 0 0-.71-.515c-.217-.104-.56-.205-.882-.02-.367.213-.427.63-.43.896-.003.304.064.664.173 1.044.196.687.556 1.528 1.035 2.402L.752 8.22c-.277.277-.269.656-.218.918.055.283.187.593.36.903.348.627.92 1.361 1.626 2.068.707.707 1.441 1.278 2.068 1.626.31.173.62.305.903.36.262.05.64.059.918-.218l5.615-5.615c.118.257.092.512.05.939-.03.292-.068.665-.073 1.176v.123h.003a1 1 0 0 0 1.993 0H14v-.057a1 1 0 0 0-.004-.117c-.055-1.25-.7-2.738-1.86-3.494a4 4 0 0 0-.211-.434c-.349-.626-.92-1.36-1.627-2.067S8.857 3.052 8.23 2.704c-.31-.172-.62-.304-.903-.36-.262-.05-.64-.058-.918.219zM4.16 1.867c.381.356.844.922 1.311 1.632l-.704.705c-.382-.727-.66-1.402-.813-1.938a3.3 3.3 0 0 1-.131-.673q.137.09.337.274m.394 3.965c.54.852 1.107 1.567 1.607 2.033a.5.5 0 1 0 .682-.732c-.453-.422-1.017-1.136-1.564-2.027l1.088-1.088q.081.181.183.365c.349.627.92 1.361 1.627 2.068.706.707 1.44 1.278 2.068 1.626q.183.103.365.183l-4.861 4.862-.068-.01c-.137-.027-.342-.104-.608-.252-.524-.292-1.186-.8-1.846-1.46s-1.168-1.32-1.46-1.846c-.147-.265-.225-.47-.251-.607l-.01-.068zm2.87-1.935a2.4 2.4 0 0 1-.241-.561c.135.033.324.11.562.241.524.292 1.186.8 1.846 1.46.45.45.83.901 1.118 1.31a3.5 3.5 0 0 0-1.066.091 11 11 0 0 1-.76-.694c-.66-.66-1.167-1.322-1.458-1.847z"/>
            </svg>          
          </button>
          <button onClick={toggleBrush} id='brush' className={currentTool === 'brush'? 'selected' : ''}>
              <svg xmlns="http://www.w3.org/2000/svg" style={{width:'32px', height: '32 px'}}viewBox="0 0 16 16">
                <path d="M15.825.12a.5.5 0 0 1 .132.584c-1.53 3.43-4.743 8.17-7.095 10.64a6.1 6.1 0 0 1-2.373 1.534c-.018.227-.06.538-.16.868-.201.659-.667 1.479-1.708 1.74a8.1 8.1 0 0 1-3.078.132 4 4 0 0 1-.562-.135 1.4 1.4 0 0 1-.466-.247.7.7 0 0 1-.204-.288.62.62 0 0 1 .004-.443c.095-.245.316-.38.461-.452.394-.197.625-.453.867-.826.095-.144.184-.297.287-.472l.117-.198c.151-.255.326-.54.546-.848.528-.739 1.201-.925 1.746-.896q.19.012.348.048c.062-.172.142-.38.238-.608.261-.619.658-1.419 1.187-2.069 2.176-2.67 6.18-6.206 9.117-8.104a.5.5 0 0 1 .596.04M4.705 11.912a1.2 1.2 0 0 0-.419-.1c-.246-.013-.573.05-.879.479-.197.275-.355.532-.5.777l-.105.177c-.106.181-.213.362-.32.528a3.4 3.4 0 0 1-.76.861c.69.112 1.736.111 2.657-.12.559-.139.843-.569.993-1.06a3 3 0 0 0 .126-.75zm1.44.026c.12-.04.277-.1.458-.183a5.1 5.1 0 0 0 1.535-1.1c1.9-1.996 4.412-5.57 6.052-8.631-2.59 1.927-5.566 4.66-7.302 6.792-.442.543-.795 1.243-1.042 1.826-.121.288-.214.54-.275.72v.001l.575.575zm-4.973 3.04.007-.005zm3.582-3.043.002.001h-.002z"/>
              </svg>
          </button>
          <button onClick={toggleEraser} id='eraser' className={currentTool === 'eraser'? 'selected' : ''}>
            <svg xmlns="http://www.w3.org/2000/svg" style={{width:'32px', height: '32 px'}} viewBox="0 0 16 16">
              <path d="M8.086 2.207a2 2 0 0 1 2.828 0l3.879 3.879a2 2 0 0 1 0 2.828l-5.5 5.5A2 2 0 0 1 7.879 15H5.12a2 2 0 0 1-1.414-.586l-2.5-2.5a2 2 0 0 1 0-2.828zm.66 11.34L3.453 8.254 1.914 9.793a1 1 0 0 0 0 1.414l2.5 2.5a1 1 0 0 0 .707.293H7.88a1 1 0 0 0 .707-.293z"/>
            </svg>          
          </button>
          <button onClick={clearCanvas}>
            Clear Canvas
          </button>
          <button onClick={handleExport}>
            Download Pixel Art
          </button>
        </div>
        <div className='canvas' ref={canvas}>
          {
            Array(256).fill().map((_, index) => (
              <div className='pixel' key={index} onMouseDown={changePixelColor}></div>
            ))
          }
        </div>
        <img src="scribbles.jpg" alt=""  id='overlay2'/>
      </div>


    </div>
  )
}

export default App
