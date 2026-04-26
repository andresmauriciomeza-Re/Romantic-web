import { useEffect, useRef, useState } from "react";

function App() {
  const [screen, setScreen] = useState(1);
  const [hearts, setHearts] = useState(false);
  const [chapter, setChapter] = useState(1);
  const [toast, setToast] = useState("");
  const [showToast, setShowToast] = useState(false);
  const [isAmbientPlaying, setIsAmbientPlaying] = useState(false);
  const toastTimerRef = useRef(null);
  const ambientAudioRef = useRef(null);

  const triggerToast = (message) => {
    setToast(message);
    setShowToast(true);
    if (toastTimerRef.current) {
      clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = setTimeout(() => {
      setShowToast(false);
    }, 2600);
  };

  useEffect(() => {
    const ambientAudio = ambientAudioRef.current;
    return () => {
      if (toastTimerRef.current) {
        clearTimeout(toastTimerRef.current);
      }
      if (ambientAudio) {
        ambientAudio.pause();
      }
    };
  }, []);

  const toggleAmbientMusic = async () => {
    if (!ambientAudioRef.current) return;
    if (isAmbientPlaying) {
      ambientAudioRef.current.pause();
      setIsAmbientPlaying(false);
      return;
    }
    try {
      await ambientAudioRef.current.play();
      setIsAmbientPlaying(true);
    } catch {
      triggerToast("Toca nuevamente para reproducir la música 🎵");
    }
  };

  return (
    <>
      {screen === 1 && (
        <div className="screen-shell container">
          <div className="stars"></div>
          <div className="stars2"></div>
          <h1>Tengo algo importante que mostrarte... ✨</h1>
          <p>He preparado algo especial solo para ti 💌</p>
          <button onClick={() => setScreen(2)}>Descúbrelo ❤️</button>
        </div>
      )}

      {screen === 2 && (
        <div className="screen-shell story-screen">
          <h1>Nuestra Historia 📖</h1>

          {chapter === 1 && (
            <>
              <p className="typing-text">mi mundo eres tu… ❤️</p>

              <img
                src="/tefany1.jpeg"
                alt="capitulo 1"
                className="chapter-img"
              />

              <button onClick={() => setChapter(2)}>Siguiente ❤️</button>
            </>
          )}

          {chapter === 2 && (
            <>
              <p className="typing-text">
                Entre tantas personas… encontré a alguien especial 💖
              </p>

              <div className="mini-game">
                <p>Encuentra el corazón correcto ❤️</p>

                <button>🤍</button>

                <button
                  onClick={() =>
                    triggerToast("¡Así encontré a la persona correcta! 💖")
                  }
                >
                  ❤️
                </button>

                <button>🤍</button>
              </div>

              <button onClick={() => setChapter(3)}>Siguiente 🌙</button>
            </>
          )}

          {chapter === 3 && (
            <>
              <p className="typing-text">
                Sueño con seguir creando recuerdos contigo… 🌷✨
              </p>

              <video controls className="chapter-video">
                <source src="/hola.mp4" type="video/mp4" />
              </video>

              <button onClick={() => setScreen(3)}>Ir a recuerdos 📸</button>
            </>
          )}
        </div>
      )}

      {screen === 3 && (
        <div className="screen-shell gallery-screen">
          <div className="tulips-left">
            {[...Array(8)].map((_, i) => (
              <span key={i} className="tulip">
                🌷
              </span>
            ))}
          </div>

          <div className="tulips-right">
            {[...Array(8)].map((_, i) => (
              <span key={i} className="tulip">
                🌷
              </span>
            ))}
          </div>
          <h1>Nuestros Recuerdos 📸🎥</h1>

          <div className="gallery">
            <div className="photo">
              <img src="/tefany7.jpeg" alt="Primer recuerdo juntos" />
              <span>La primera vez que te vi ❤️</span>
            </div>

            <div className="photo">
              <img src="/tefany8.jpeg" alt="Tu sonrisa especial" />
              <span>Tu sonrisa que me enamora ✨</span>
            </div>

            <div className="photo">
              <img src="/tefany9.jpeg" alt="Momento inolvidable en pareja" />
              <span>Un momento inolvidable 💌</span>
            </div>

            <div className="photo">
              <img src="/tefany10.jpeg" alt="Nuestro lugar favorito juntos" />
              <span>Mi lugar favorito es contigo 🌍</span>
            </div>

            <div className="photo">
              <img src="/tefany11.jpeg" alt="Tu mirada enamorando" />
              <span>Tu mirada… 😍</span>
            </div>

            <div className="photo">
              <img src="/tefany12.jpeg" alt="Recuerdo divertido juntos" />
              <span>Nuestra locura 😂</span>
            </div>

            <div className="photo">
              <img
                src="/tefany13.jpeg"
                alt="Recuerdo favorito de nuestra historia"
              />
              <span>Mi recuerdo favorito ❤️</span>
            </div>

            <div className="photo">
              <video controls>
                <source src="/tefany2.mp4" type="video/mp4" />
              </video>
              <span>Escuchando tu voz 🎶</span>
            </div>

            <div className="photo">
              <video controls>
                <source src="/tefany3.mp4" type="video/mp4" />
              </video>
              <span>Momentos que repetiría ✨</span>
            </div>

            <div className="photo">
              <video controls>
                <source src="/tefany4.mp4" type="video/mp4" />
              </video>
              <span>Tú siendo tú 😘</span>
            </div>

            <div className="photo">
              <video controls>
                <source src="/tefany5.mp4" type="video/mp4" />
              </video>
              <span>Nuestro pequeño mundo 🌎</span>
            </div>

            <div className="photo">
              <video controls>
                <source src="/tefany6.mp4" type="video/mp4" />
              </video>
              <span>Siempre tú ❤️</span>
            </div>
          </div>

          <button onClick={() => setScreen(4)}>Abrir Carta 💌</button>
        </div>
      )}

      {screen === 4 && (
        <div className="screen-shell letter-screen">
          <h1>Una carta para ti 💌</h1>

          <div className="envelope">
            <div className="letter">
              <p>
                Desde que llegaste a mi vida, todo se ha sentido más bonito. Tu
                sonrisa ilumina mis días y tu forma de ser hace que mi corazón
                lata más fuerte. ❤️✨
              </p>
            </div>
          </div>

          <button onClick={() => setScreen(5)}>Escucha esto 🎵</button>
        </div>
      )}

      {screen === 5 && (
        <div className="screen-shell music-screen">
          <h1>Nuestra canción 🎶</h1>
          <p>Esta canción me hace pensar en ti ❤️</p>

          <audio controls>
            <source src="/estefany14.mp3" type="audio/mpeg" />
          </audio>

          <button onClick={() => setScreen(6)}>Final ❤️</button>
        </div>
      )}
      {screen === 6 && (
        <div className="screen-shell final-screen">
          <h1>Antes de terminar... ❤️</h1>
          <p>¿Me permites seguir creando recuerdos contigo? ✨</p>

          {hearts && (
            <div className="hearts-container">
              {[...Array(20)].map((_, i) => (
                <span key={i} className="heart">
                  ❤️
                </span>
              ))}
            </div>
          )}

          <div
            className="restart-photo"
            onClick={() => {
              setScreen(1);
              setChapter(1);
              setHearts(false);
            }}
          >
            <img src="/Ella.jpeg" alt="volver al inicio" />
            <p>Tócame para revivir nuestra historia 💖</p>
          </div>

          <div className="buttons">
            <button
              className="yes-btn"
              onClick={() => {
                setHearts(true);
                triggerToast("Sabía que dirías que sí ❤️🥹");
              }}
            >
              Sí 💖
            </button>

            <button
              className="no-btn"
              onMouseOver={(e) => {
                e.target.style.position = "absolute";
                e.target.style.top = Math.random() * 80 + "%";
                e.target.style.left = Math.random() * 80 + "%";
              }}
            >
              No 😅
            </button>
          </div>
        </div>
      )}
      <audio ref={ambientAudioRef} loop preload="none">
        <source src="/song.mp3" type="audio/mpeg" />
      </audio>
      <button
        className={`ambient-toggle ${isAmbientPlaying ? "active" : ""}`}
        onClick={toggleAmbientMusic}
        aria-label={
          isAmbientPlaying
            ? "Pausar música ambiente"
            : "Reproducir música ambiente"
        }
      >
        {isAmbientPlaying ? "⏸️ Pausar música" : "🎵 Música ambiente"}
      </button>
      {showToast && <div className="romantic-toast">{toast}</div>}
    </>
  );
}

export default App;
