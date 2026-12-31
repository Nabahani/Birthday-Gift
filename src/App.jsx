
import { useState, useRef } from 'react'
import './App.css'
import Envelope from './components/Envelope/Envelope'
import FallingLeaves from './components/FallingLeaves/FallingLeaves';
import Container2 from './components/Container2/Container2';
import Letter from './components/Letter/Letter';
import Memories from './components/Memories/Memories';
import Cake from './components/Cake/Cake';
import Prayers from './components/Prayers/Prayers';
import Ending from './components/Ending/Ending';
import music from './assets/piano.mp3'

function App() {

  const [currentScene, setCurrentScene] = useState(0);
  const [isOpen, setIsOpen] = useState(false);

  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const openGift = async () => {
    if (!isOpen) {
      setIsOpen(true);
    }

    try {
      await audioRef.current.play();
      setIsPlaying(true);
    } catch (error) {
      console.log('Music could not play:', error);
    }
  }

  const toggleMusic = async () => {
    if (!audioRef.current) return;

    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      try {
        await audioRef.current.play();
        setIsPlaying(true);
      } catch (error) {
        console.log('Music could not play:', error);
      }
    }
  }

  return (
    <div className='body-section'>
      <audio src={music} ref={audioRef} loop preload='auto'></audio>

      <div>
        <div className="particles">
          {
            Array.from({ length: 65 }).map((_, index) => (
              <span
                key={index}
                style={{
                  left: `${Math.random() * 100}%`,
                  top: `${Math.random() * 100}%`,
                  animationDelay: `-${Math.random() * 20}s`,
                  animationDuration: `${8 + Math.random() * 12}s`,
                  "--move-x": `${Math.random() * 300 - 150}px`,
                  "--move-y": `${Math.random() * 300 - 150}px`
                }}
              />
            ))
          }
        </div>

        {
          currentScene === 0 &&
          <div className="container">
            <Envelope isOpen={isOpen} openGift={openGift} setCurrentScene={setCurrentScene} />
          </div>
        }

        {
          currentScene === 1 &&
          <div>
            <FallingLeaves />
            <Container2
              setCurrentScene={setCurrentScene}
              isPlaying={isPlaying}
              toggleMusic={toggleMusic}
            />
          </div>
        }

        {
          currentScene === 2 &&
          <div>
            <FallingLeaves />
            <Letter
              setCurrentScene={setCurrentScene}
              isPlaying={isPlaying}
              toggleMusic={toggleMusic}
            />
          </div>
        }

        {
          currentScene === 3 &&
          <div>
            <FallingLeaves />
            <Memories
              setCurrentScene={setCurrentScene}
              isPlaying={isPlaying}
              toggleMusic={toggleMusic}
            />
          </div>
        }

        {
          currentScene === 4 &&
          <div>
            <FallingLeaves />
            <Cake
              setCurrentScene={setCurrentScene}
              isPlaying={isPlaying}
              toggleMusic={toggleMusic}
            />
          </div>
        }

        {
          currentScene === 5 &&
          <div>
            <FallingLeaves />
            <Prayers
              setCurrentScene={setCurrentScene}
              isPlaying={isPlaying}
              toggleMusic={toggleMusic}
            />
          </div>
        }

        {
          currentScene === 6 &&
          <Ending
            setCurrentScene={setCurrentScene}
            setIsOpen={setIsOpen}
            isPlaying={isPlaying}
            toggleMusic={toggleMusic}
          />
        }

      </div>
    </div>
  )
}

export default App;
