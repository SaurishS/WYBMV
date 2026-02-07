import { useState, useEffect } from 'react';
import SakuraRain from './components/SakuraRain';
import { motion, AnimatePresence } from 'framer-motion';
import './App.css';

function App() {
  // State Initialization with LocalStorage check
  const [step, setStep] = useState(() => {
    const isCompleted = localStorage.getItem('valentines_completed');
    return isCompleted ? 'dashboard' : 'welcome';
  });

  const [answers, setAnswers] = useState(() => {
    const saved = localStorage.getItem('valentines_answers');
    return saved ? JSON.parse(saved) : {};
  });

  const [promiseText, setPromiseText] = useState('');
  const [numberGuess, setNumberGuess] = useState('');
  const [proposalNoCount, setProposalNoCount] = useState(0);
  const [extraYesButtons, setExtraYesButtons] = useState([]);
  const [selectedDay, setSelectedDay] = useState(null); // For dashboard modals

  // Persist answers whenever they change
  useEffect(() => {
    localStorage.setItem('valentines_answers', JSON.stringify(answers));
  }, [answers]);

  // Images
  const cryingImg = "/assets/Crying%20Saurish%20Transparent.webp";
  const confusedImg = "/assets/Confused%20Saurish%20Transparent.webp";
  const happyImg = "/assets/Happy%20Saurish%20Transparent.webp";
  const mischievousImg = "/assets/Mischievous%20Saurish%20Transparent.webp";
  const nervousImg = "/assets/Nervous%20Saurish%20Transparent.webp";
  const shyImg = "/assets/Shy%20Saurish%20Transparent.webp";
  const lovingImg = "/assets/Loving%20Saurish%20Transparent.webp";
  const angryImg = "/assets/Angry%20Saurish%20Transparent.webp";
  const annoyedImg = "/assets/Annoyed%20Saurish%20Transparent.webp";

  // --- Date Logic for Unlocking ---
  // Returns true if today is on or after the unlock date
  const isUnlocked = (day) => {
    const today = new Date();
    // Use current year, Month is 0-indexed (1 is Feb)
    const unlockDate = new Date(today.getFullYear(), 1, day);

    // Reset hours to compare just dates roughly
    today.setHours(0, 0, 0, 0);
    unlockDate.setHours(0, 0, 0, 0);

    return today >= unlockDate;
  };

  // For testing/demo purposes, we can override:
  // const isUnlocked = (day) => true; // Uncomment to unlock all for testing

  const daysConfig = [
    { date: 7, title: "Rose Day", key: 'Favorite Flower', emoji: '🌹' },
    { date: 8, title: "Propose Day", key: 'Proposal Vibe', emoji: '💍' },
    { date: 9, title: "Chocolate Day", key: 'Favorite Chocolate', emoji: '🍫' },
    { date: 10, title: "Teddy Day", key: 'Favorite Teddy', emoji: '🧸' },
    { date: 11, title: "Promise Day", key: 'Promise', emoji: '🤝' },
    { date: 12, title: "Hug Day", key: 'Favorite Hug', emoji: '🫂' },
    { date: 13, title: "Kiss Day", key: 'Favorite Kiss', emoji: '💋' },
    { date: 14, title: "Valentine's Day", key: 'Valentine', emoji: '❤️' }
  ];

  // --- Handlers ---

  const recordAnswer = (question, answer) => {
    setAnswers(prev => ({ ...prev, [question]: answer }));
  };

  const handleStartAnswer = (answer) => {
    if (answer === 'YES') setStep('question1');
    else setStep('result-bad-start');
  };

  const handleQ1Answer = (answer) => {
    recordAnswer('Favorite Flower', answer);
    if (answer === 'Blue Rose') setStep('result-good-q1');
    else setStep('result-bad-q1');
  };

  const handleQ2Answer = (answerCode, answerText) => {
    recordAnswer('Proposal Vibe', answerText);
    setStep(`result-q2-${answerCode}`);
  };

  const handleQ3Answer = (answerCode, answerText) => {
    recordAnswer('Favorite Chocolate', answerText);
    setStep(`result-q3-${answerCode}`);
  };

  const handleQ4Answer = (answerCode, answerText) => {
    recordAnswer('Favorite Teddy', answerText);
    setStep(`result-q4-${answerCode}`);
  };

  const handlePromiseSubmit = () => {
    recordAnswer('Promise', promiseText);
    setStep('result-q5');
  };

  const handleQ6Answer = (answerCode, answerText) => {
    recordAnswer('Favorite Hug', answerText);
    setStep(`result-q6-${answerCode}`);
  };

  const handleQ7Answer = (answerCode, answerText) => {
    recordAnswer('Favorite Kiss', answerText);
    setStep(`result-q7-${answerCode}`);
  };

  // Number Game Logic
  const handleNumberGuessSubmit = () => {
    recordAnswer('Secret Number', numberGuess);
    setStep('number-game-reveal');
  };

  // Proposal Logic
  const handleProposalNoClick = () => {
    setProposalNoCount(prev => prev + 1);
    const randomX = Math.random() * 80; // 0-80%
    const randomY = Math.random() * 80; // 0-80%
    const randomScale = 0.5 + Math.random(); // 0.5 - 1.5 scale

    setExtraYesButtons(prev => [...prev, { top: `${randomY}%`, left: `${randomX}%`, scale: randomScale, id: Date.now() }]);
  };

  const handleProposalYesClick = () => {
    localStorage.setItem('valentines_completed', 'true');
    setStep('proposal-accepted');
  };

  // Download Logic
  const handleDownload = () => {
    const content = `
❤️ My Valentine's Form ❤️
-------------------------
1. Favorite Flower: ${answers['Favorite Flower'] || '-'}
2. Proposal Vibe: ${answers['Proposal Vibe'] || '-'}
3. Favorite Chocolate: ${answers['Favorite Chocolate'] || '-'}
4. Favorite Teddy: ${answers['Favorite Teddy'] || '-'}
5. Promise Wanted: ${answers['Promise'] || '-'}
6. Favorite Hug: ${answers['Favorite Hug'] || '-'}
7. Favorite Kiss: ${answers['Favorite Kiss'] || '-'}
8. Secret Number: ${answers['Secret Number'] || '7 (The Magic Number)'}

Result: SHE SAID YES! 💍
    `.trim();

    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'Valentines_Answers.txt';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Reset Game Helper (hidden or dev use)
  const resetGame = () => {
    if (confirm("Are you sure you want to reset all progress?")) {
      localStorage.clear();
      window.location.reload();
    }
  };

  // Navigation Helpers
  const goBackStart = () => setStep('welcome');
  const goNextQ2 = () => setStep('question2');
  const goNextQ3 = () => setStep('question3');
  const goNextQ4 = () => setStep('question4');
  const goRetryQ4 = () => setStep('question4');
  const goGuiltTrip = () => setStep('result-q4-guilt');
  const goNextQ5 = () => setStep('question5');
  const goNextQ6 = () => setStep('question6');
  const goNextQ7 = () => setStep('question7');

  // Transition to Number Game
  const startNumberGame = () => setStep('number-game-start');
  const goNumberGameGuess = () => setStep('number-game-guess');
  const goNumberGameInput = () => setStep('number-game-input');

  // Transition to Proposal
  const startProposalFlow = () => setStep('proposal-start');
  const goProposalMain = () => setStep('proposal-main');
  const goProposalBad = () => setStep('proposal-bad');


  return (
    <>
      <SakuraRain />
      <AnimatePresence mode='wait'>

        {/* --- DASHBOARD (COMPLETED STATE) --- */}
        {step === 'dashboard' && (
          <motion.div key="dashboard" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="card"
            style={{ maxWidth: '1000px', padding: '2em' }}
          >
            <h1>Welcome Back My Love ❤️</h1>
            <p>Since you're already my Valentine, here are your surprises for the week!</p>

            <div className="dashboard-grid" style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
              gap: '20px',
              width: '100%',
              marginTop: '30px'
            }}>
              {daysConfig.map((day) => {
                const unlocked = isUnlocked(day.date);
                return (
                  <motion.div
                    key={day.date}
                    whileHover={unlocked ? { scale: 1.05 } : {}}
                    onClick={() => {
                      if (unlocked) setSelectedDay(day);
                    }}
                    style={{
                      background: unlocked ? '#fff0f5' : '#e0e0e0',
                      border: `2px solid ${unlocked ? '#ff91c2' : '#999'}`,
                      borderRadius: '15px',
                      padding: '20px',
                      cursor: unlocked ? 'pointer' : 'not-allowed',
                      opacity: unlocked ? 1 : 0.7,
                      position: 'relative'
                    }}
                  >
                    <div style={{ fontSize: '2em' }}>{day.emoji}</div>
                    <h3>{day.title}</h3>
                    <p style={{ fontSize: '0.8em', color: '#666' }}>Feb {day.date}</p>
                    {!unlocked && <div style={{ fontSize: '1.5em', marginTop: '10px' }}>🔒</div>}
                  </motion.div>
                )
              })}
            </div>

            <div style={{ marginTop: '40px', fontSize: '0.8em', color: '#999' }}>
              <p onClick={resetGame} style={{ cursor: 'pointer', textDecoration: 'underline' }}>Reset Game (Dev)</p>
            </div>
          </motion.div>
        )}

        {/* --- SURPRISE REVEAL MODAL --- */}
        {selectedDay && (
          <motion.div
            key="modal"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }}
            style={{
              position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
              background: 'rgba(0,0,0,0.5)', zIndex: 100, display: 'flex', alignItems: 'center', justifyContent: 'center'
            }}
            onClick={() => setSelectedDay(null)}
          >
            <motion.div
              initial={{ scale: 0.8 }} animate={{ scale: 1 }}
              style={{ background: 'white', padding: '30px', borderRadius: '20px', maxWidth: '400px', width: '90%', textAlign: 'center' }}
              onClick={(e) => e.stopPropagation()}
            >
              <h1>{selectedDay.title} {selectedDay.emoji}</h1>
              <img src={happyImg} style={{ maxHeight: '150px' }} alt="Happy" />

              {selectedDay.date !== 14 ? (
                <>
                  <h3>You chose:</h3>
                  <h2 style={{ color: '#d65db1' }}>{answers[selectedDay.key] || "Nothing selected"}</h2>
                  {selectedDay.key === 'Favorite Flower' && <p>I'll make sure to get you these! 🌸</p>}
                  {selectedDay.key === 'Proposal Vibe' && <p>It's going to be magical ✨</p>}
                  {selectedDay.key === 'Favorite Chocolate' && <p>Sweets for my sweet 🍬</p>}
                  {selectedDay.key === 'Favorite Teddy' && <p>Cuddles incoming! 🧸</p>}
                  {selectedDay.key === 'Promise' && <p>And I intend to keep it 🤞</p>}
                  {selectedDay.key === 'Favorite Hug' && <p>Can't wait to hold you 🫂</p>}
                  {selectedDay.key === 'Favorite Kiss' && <p>Get ready 😘</p>}
                </>
              ) : (
                <>
                  <h2>You said YES!</h2>
                  <p>You made me the happiest person alive! ❤️</p>
                  <img src={lovingImg} style={{ maxHeight: '150px' }} alt="Loving" />
                </>
              )}

              <button onClick={() => setSelectedDay(null)} style={{ marginTop: '20px' }}>Close</button>
            </motion.div>
          </motion.div>
        )}

        {/* --- WELCOME --- */}
        {step === 'welcome' && (
          <motion.div key="welcome" initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.8 }} className="card">
            <h1>Let's play a game <span style={{ whiteSpace: 'nowrap' }}>cookie ❤️</span></h1>
            <h2>I'll ask questions and you'll answer</h2>
            <p style={{ fontSize: '1.5em', margin: '20px 0' }}>Ready?</p>
            <div className="options-container">
              <button onClick={() => handleStartAnswer('YES')}>YES</button>
              <button onClick={() => handleStartAnswer('NO')}>NO</button>
            </div>
          </motion.div>
        )}

        {step === 'result-bad-start' && (
          <motion.div key="bad-start" initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -50 }} className="card">
            <img src={cryingImg} className="centered-img" alt="Crying" />
            <h2>Please? 🥺</h2>
            <button onClick={goBackStart}>Return Back</button>
          </motion.div>
        )}

        {/* --- Q1: FLOWER --- */}
        {step === 'question1' && (
          <motion.div key="q1" initial={{ opacity: 0, x: 100 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -100 }} className="card">
            <h2>What's your favorite flower? 🌸</h2>
            <div className="options-container">
              {['Tulip', 'Lily', 'Blue Rose', 'Orchid'].map(opt => (
                <button key={opt} onClick={() => handleQ1Answer(opt)}>{opt}</button>
              ))}
            </div>
          </motion.div>
        )}

        {step === 'result-bad-q1' && (
          <motion.div key="bad-q1" initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.8 }} className="card">
            <img src={confusedImg} className="centered-img" alt="Confused" />
            <h2>Well alright.. 🤨</h2>
            <button onClick={goNextQ2}>Next Question ➡️</button>
          </motion.div>
        )}

        {step === 'result-good-q1' && (
          <motion.div key="good-q1" initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.8 }} className="card">
            <img src={happyImg} className="centered-img" alt="Happy" />
            <h2>I already knew that! 😏</h2>
            <p style={{ fontSize: '1.2em' }}>Why do you think that option was even there huh?</p>
            <button onClick={goNextQ2}>Next Question ➡️</button>
          </motion.div>
        )}

        {/* --- Q2: PROPOSAL VIBE --- */}
        {step === 'question2' && (
          <motion.div key="question2" initial={{ opacity: 0, x: 100 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -100 }} className="card">
            <h2>What type of vibe do you prefer for a proposal? 💍</h2>
            <div className="options-container">
              <button onClick={() => handleQ2Answer('intimate', 'Intimate')}>Intimate (Just Us)</button>
              <button onClick={() => handleQ2Answer('family', 'With Family')}>With Family/Friends</button>
              <button onClick={() => handleQ2Answer('public', 'Public')}>Public (Iconic Place)</button>
              <button onClick={() => handleQ2Answer('quiet', 'Quiet Nature')}>Quiet (Nature)</button>
            </div>
          </motion.div>
        )}

        {step === 'result-q2-intimate' && (
          <motion.div key="q2-intimate" initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.8 }} className="card">
            <img src={mischievousImg} className="centered-img" alt="Mischievous" />
            <h2>You already know what is going to happen after proposal 😉</h2>
            <button onClick={goNextQ3}>Next Question ➡️</button>
          </motion.div>
        )}
        {step === 'result-q2-family' && (
          <motion.div key="q2-family" initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.8 }} className="card">
            <img src={nervousImg} className="centered-img" alt="Nervous" />
            <h2>I'm gonna be so nervous of getting judged by your and my family 😅</h2>
            <button onClick={goNextQ3}>Next Question ➡️</button>
          </motion.div>
        )}
        {step === 'result-q2-public' && (
          <motion.div key="q2-public" initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.8 }} className="card">
            <img src={shyImg} className="centered-img" alt="Shy" />
            <h2>I'm going to be shy but still I'd do it 🙈</h2>
            <button onClick={goNextQ3}>Next Question ➡️</button>
          </motion.div>
        )}
        {step === 'result-q2-quiet' && (
          <motion.div key="q2-quiet" initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.8 }} className="card">
            <img src={lovingImg} className="centered-img" alt="Loving" />
            <h2>Best preference indeed, its gonna be the best ✨</h2>
            <button onClick={goNextQ3}>Next Question ➡️</button>
          </motion.div>
        )}

        {/* --- Q3: CHOCOLATE --- */}
        {step === 'question3' && (
          <motion.div key="question3" initial={{ opacity: 0, x: 100 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -100 }} className="card">
            <h2>What's your favorite chocolate? 🍫</h2>
            <div className="options-container">
              <button onClick={() => handleQ3Answer('silk', 'Silk')}>Silk</button>
              <button onClick={() => handleQ3Answer('kitkat', 'Kitkat')}>Kitkat</button>
              <button onClick={() => handleQ3Answer('kinderjoy', 'Kinderjoy')}>Kinderjoy</button>
              <button onClick={() => handleQ3Answer('dark', 'Dark Chocolate')}>Dark Chocolate</button>
            </div>
          </motion.div>
        )}

        {step === 'result-q3-silk' && (
          <motion.div key="q3-silk" initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.8 }} className="card">
            <img src={happyImg} className="centered-img" alt="Happy" />
            <h2>Overated chocolate but still tastes good</h2>
            <p style={{ fontSize: '0.8em', fontStyle: 'italic', marginTop: '0' }}>(especially when I'll lick it from your lips)</p>
            <button onClick={goNextQ4}>Next Question ➡️</button>
          </motion.div>
        )}
        {step === 'result-q3-kitkat' && (
          <motion.div key="q3-kitkat" initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.8 }} className="card">
            <img src={happyImg} className="centered-img" alt="Happy" />
            <h2>Nice and crunchy, a forever chocolate like our love 🍫</h2>
            <button onClick={goNextQ4}>Next Question ➡️</button>
          </motion.div>
        )}
        {step === 'result-q3-kinderjoy' && (
          <motion.div key="q3-kinderjoy" initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.8 }} className="card">
            <img src={shyImg} className="centered-img" alt="Shy" />
            <h2>My choti baby, my kiddo 🐣</h2>
            <p style={{ fontSize: '0.8em', fontStyle: 'italic', marginTop: '0' }}>(don't worry daddy will get you as many kinderjoy as you'd like)</p>
            <button onClick={goNextQ4}>Next Question ➡️</button>
          </motion.div>
        )}
        {step === 'result-q3-dark' && (
          <motion.div key="q3-dark" initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.8 }} className="card">
            <img src={lovingImg} className="centered-img" alt="Loving" />
            <h2>The best choice, healthy and bitter like a relationship should be ❤️</h2>
            <button onClick={goNextQ4}>Next Question ➡️</button>
          </motion.div>
        )}

        {/* --- Q4: TEDDY --- */}
        {step === 'question4' && (
          <motion.div key="question4" initial={{ opacity: 0, x: 100 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -100 }} className="card">
            <h2>Who's your favorite teddy/doll? 🧸</h2>
            <div className="options-container">
              <button onClick={() => handleQ4Answer('teddy', 'Teddy Bear')}>Teddy Bear</button>
              <button onClick={() => handleQ4Answer('bf', 'Your BF')}>Your BF</button>
              <button onClick={() => handleQ4Answer('anabella', 'Anabella')}>Anabella</button>
              <button onClick={() => handleQ4Answer('panda', 'Panda')}>Panda</button>
            </div>
          </motion.div>
        )}

        {step === 'result-q4-bf' && (
          <motion.div key="q4-bf" initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.8 }} className="card">
            <img src={lovingImg} className="centered-img" alt="Loving" />
            <h2>I love you so much my baby ❤️</h2>
            <p style={{ fontSize: '0.8em', fontStyle: 'italic', marginTop: '0' }}>(I'd become your playtoy whenever you'd wish so)</p>
            <button onClick={goNextQ5}>Next Question ➡️</button>
          </motion.div>
        )}
        {step === 'result-q4-teddy' && (
          <motion.div key="q4-teddy" initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.8 }} className="card">
            <img src={angryImg} className="centered-img" alt="Angry" />
            <h2>Wrong answer 😤</h2>
            <div className="options-container" style={{ marginTop: '20px' }}>
              <button onClick={goRetryQ4}>Retry</button>
              <button onClick={goGuiltTrip}>Continue</button>
            </div>
          </motion.div>
        )}
        {step === 'result-q4-anabella' && (
          <motion.div key="q4-anabella" initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.8 }} className="card">
            <img src={nervousImg} className="centered-img" alt="Nervous" />
            <h2>I don't know why'd you ever choose that? 😰</h2>
            <div className="options-container" style={{ marginTop: '20px' }}>
              <button onClick={goRetryQ4}>Retry</button>
              <button onClick={goGuiltTrip}>Continue</button>
            </div>
          </motion.div>
        )}
        {step === 'result-q4-panda' && (
          <motion.div key="q4-panda" initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.8 }} className="card">
            <img src={angryImg} className="centered-img" alt="Angry" />
            <h2>Really baby? 🐼</h2>
            <div className="options-container" style={{ marginTop: '20px' }}>
              <button onClick={goRetryQ4}>Retry</button>
              <button onClick={goGuiltTrip}>Continue</button>
            </div>
          </motion.div>
        )}
        {step === 'result-q4-guilt' && (
          <motion.div key="q4-guilt" initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.8 }} className="card">
            <img src={cryingImg} className="centered-img" alt="Crying" />
            <h2>You don't love me anymore I know that now 😭</h2>
            <button onClick={goRetryQ4} style={{ marginTop: '20px' }}>Retry</button>
          </motion.div>
        )}

        {/* --- Q5: PROMISE --- */}
        {step === 'question5' && (
          <motion.div key="question5" initial={{ opacity: 0, x: 100 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -100 }} className="card">
            <h2>What promise would you like me to make? 🤙</h2>
            <input
              type="text"
              value={promiseText}
              onChange={(e) => setPromiseText(e.target.value)}
              placeholder="Type your promise here..."
            />
            <button onClick={handlePromiseSubmit}>This one</button>
          </motion.div>
        )}

        {step === 'result-q5' && (
          <motion.div key="result-q5" initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.8 }} className="card">
            <img src={happyImg} className="centered-img" alt="Happy" />
            <h2>ok honey, I'll make sure to make that promise to you! 🤞</h2>
            <button onClick={goNextQ6}>Next Question ➡️</button>
          </motion.div>
        )}

        {/* --- Q6: HUGS --- */}
        {step === 'question6' && (
          <motion.div key="question6" initial={{ opacity: 0, x: 100 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -100 }} className="card">
            <h2>What's your most favorite hug? 🫂</h2>
            <div className="options-container">
              <button onClick={() => handleQ6Answer('bear', 'Bear Hug')}>Deep Long Bear Hug</button>
              <button onClick={() => handleQ6Answer('back', 'Back Hug')}>Back Hug</button>
              <button onClick={() => handleQ6Answer('cuddle', 'Cuddling')}>Cuddling Hug</button>
              <button onClick={() => handleQ6Answer('eye', 'Eye Contact Hug')}>Eye Contact Hug</button>
            </div>
          </motion.div>
        )}

        {step === 'result-q6-bear' && (
          <motion.div key="q6-bear" initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.8 }} className="card">
            <img src={shyImg} className="centered-img" alt="Shy" />
            <h2>That reminds me of the day I sneaked into your home 🤫</h2>
            <button onClick={goNextQ7}>Next Question ➡️</button>
          </motion.div>
        )}
        {step === 'result-q6-back' && (
          <motion.div key="q6-back" initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.8 }} className="card">
            <img src={mischievousImg} className="centered-img" alt="Mischievous" />
            <h2>You can't hug me like that, only I can 😉</h2>
            <button onClick={goNextQ7}>Next Question ➡️</button>
          </motion.div>
        )}
        {step === 'result-q6-cuddle' && (
          <motion.div key="q6-cuddle" initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.8 }} className="card">
            <img src={lovingImg} className="centered-img" alt="Loving" />
            <h2>My personal favorite as well, it's the best stress relief 😌</h2>
            <button onClick={goNextQ7}>Next Question ➡️</button>
          </motion.div>
        )}
        {step === 'result-q6-eye' && (
          <motion.div key="q6-eye" initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.8 }} className="card">
            <img src={happyImg} className="centered-img" alt="Happy" />
            <h2>Can never go wrong with this one, and dancing to slow music in background 💃</h2>
            <button onClick={goNextQ7}>Next Question ➡️</button>
          </motion.div>
        )}

        {/* --- Q7: KISSES --- */}
        {step === 'question7' && (
          <motion.div key="question7" initial={{ opacity: 0, x: 100 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -100 }} className="card">
            <h2>What's your favorite kind of kiss? 💋</h2>
            <div className="options-container">
              <button onClick={() => handleQ7Answer('french', 'French Kiss')}>French Kiss</button>
              <button onClick={() => handleQ7Answer('prolonged', 'Prolonged Kiss')}>Prolonged Kiss</button>
              <button onClick={() => handleQ7Answer('hershey', 'Hersheys Kisses')}>Hershey's Kisses</button>
              <button onClick={() => handleQ7Answer('neck', 'Neck Kiss')}>Neck Kiss</button>
            </div>
          </motion.div>
        )}

        {step === 'result-q7-hershey' && (
          <motion.div key="q7-hershey" initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.8 }} className="card">
            <img src={annoyedImg} className="centered-img" alt="Annoyed" />
            <h2>ok from now you'd only get those kisses 😒</h2>
            <button onClick={startNumberGame}>Next ➡️</button>
          </motion.div>
        )}
        {step === 'result-q7-french' && (
          <motion.div key="q7-french" initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.8 }} className="card">
            <img src={shyImg} className="centered-img" alt="Shy" />
            <h2>Oh yeah baby this is the hottest 🔥</h2>
            <p style={{ fontSize: '0.8em', fontStyle: 'italic', marginTop: '0' }}>(just us pouring all our love into each other with that tongue as well)</p>
            <button onClick={startNumberGame}>Next ➡️</button>
          </motion.div>
        )}
        {step === 'result-q7-prolonged' && (
          <motion.div key="q7-prolonged" initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.8 }} className="card">
            <img src={shyImg} className="centered-img" alt="Shy" />
            <h2>Yeah I'm never letting you stop once you make me horny doing that 🥵</h2>
            <button onClick={startNumberGame}>Next ➡️</button>
          </motion.div>
        )}
        {step === 'result-q7-neck' && (
          <motion.div key="q7-neck" initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.8 }} className="card">
            <img src={shyImg} className="centered-img" alt="Shy" />
            <h2>Well why only stop at the neck? 😏</h2>
            <p style={{ fontSize: '0.8em', fontStyle: 'italic', marginTop: '0' }}>(We both have plenty of body space to discover and give hickies at)</p>
            <button onClick={startNumberGame}>Next ➡️</button>
          </motion.div>
        )}


        {/* --- NUMBER GAME --- */}
        {step === 'number-game-start' && (
          <motion.div key="ng-start" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }} className="card">
            <h1>Now think of a number from 1 to 10 and then I'll guess it 🔢</h1>
            <button onClick={goNumberGameGuess}>Done thinking?</button>
          </motion.div>
        )}

        {step === 'number-game-guess' && (
          <motion.div key="ng-guess" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }} className="card">
            <img src={happyImg} className="centered-img" alt="Happy" />
            <h1 style={{ fontSize: '4em', margin: '10px 0' }}>7</h1>
            <h2>This is the number which you were thinking about right?</h2>
            <div className="options-container">
              <button onClick={() => startProposalFlow()}>YES</button>
              <button onClick={goNumberGameInput}>NO</button>
            </div>
          </motion.div>
        )}

        {step === 'number-game-input' && (
          <motion.div key="ng-input" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }} className="card">
            <img src={confusedImg} className="centered-img" alt="Confused" />
            <h2>Oh.. then what was your number? 🤔</h2>
            <input
              type="text"
              value={numberGuess}
              onChange={(e) => setNumberGuess(e.target.value)}
              placeholder="Enter number..."
            />
            <button onClick={handleNumberGuessSubmit}>This was</button>
          </motion.div>
        )}

        {step === 'number-game-reveal' && (
          <motion.div key="ng-reveal" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }} className="card">
            <img src={mischievousImg} className="centered-img" alt="Mischievous" />
            <h2>What if I tell you I was joking last time and I already know your number? 😈</h2>
            <div className="options-container">
              <button onClick={() => setStep('number-game-lying')}>You're Lying</button>
              <button onClick={() => setStep('number-game-known')}>Yes I know baby you do</button>
            </div>
          </motion.div>
        )}

        {step === 'number-game-lying' && (
          <motion.div key="ng-lying" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }} className="card">
            <img src={annoyedImg} className="centered-img" alt="Annoyed" />
            <h1 style={{ fontSize: '3em' }}>{numberGuess}</h1>
            <h2>This is your number right? See I knew it, you won't even trust me 😒</h2>
            <button onClick={startProposalFlow}>Next ➡️</button>
          </motion.div>
        )}

        {step === 'number-game-known' && (
          <motion.div key="ng-known" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }} className="card">
            <img src={happyImg} className="centered-img" alt="Happy" />
            <h2>Then I guess you wouldn't even mind if I don't show you the answer 😉</h2>
            <button onClick={startProposalFlow}>Next ➡️</button>
          </motion.div>
        )}


        {/* --- PROPOSAL --- */}
        {step === 'proposal-start' && (
          <motion.div key="prop-start" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }} className="card">
            <img src={nervousImg} className="centered-img" alt="Nervous" />
            <h2>Now there's some really serious and important stuff I want to ask you...</h2>
            <p style={{ fontSize: '1em' }}>(please don't judge me for it)</p>
            <h3>Are you ready to answer it?</h3>
            <div className="options-container">
              <button onClick={goProposalMain}>YES</button>
              <button onClick={goProposalBad}>NO</button>
            </div>
          </motion.div>
        )}

        {step === 'proposal-bad' && (
          <motion.div key="prop-bad" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }} className="card">
            <img src={cryingImg} className="centered-img" alt="Crying" />
            <h2>Just say you don't love me anymore 😭</h2>
            <button onClick={goProposalMain} style={{ marginTop: '20px' }}>Just kidding, I'm ready!</button>
          </motion.div>
        )}

        {step === 'proposal-main' && (
          <motion.div key="prop-main" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }} className="card">
            <img src={lovingImg} className="centered-img" alt="Loving" />
            <h1>Will you be my Valentine cookie? 💍❤️</h1>

            <div style={{ position: 'relative', width: '100%', height: '200px' }}>
              {/* Main Yes Button */}
              <button
                onClick={handleProposalYesClick}
                style={{
                  position: 'absolute',
                  top: '50%',
                  left: '30%',
                  transform: 'translate(-50%, -50%)',
                  zIndex: 10,
                  width: 'auto', // Override mobile 100% width
                  padding: '10px 30px'
                }}
              >
                YES
              </button>

              {/* The "No" Button */}
              <button
                onClick={handleProposalNoClick}
                style={{
                  position: 'absolute',
                  top: '50%',
                  left: '70%',
                  transform: 'translate(-50%, -50%)',
                  zIndex: 10,
                  width: 'auto', // Override mobile 100% width
                  padding: '10px 30px'
                }}
              >
                NO
              </button>

              {/* Extra Yes Buttons */}
              {extraYesButtons.map((btn) => (
                <motion.button
                  key={btn.id}
                  initial={{ scale: 0 }}
                  animate={{ scale: btn.scale }}
                  onClick={handleProposalYesClick}
                  style={{
                    position: 'absolute',
                    top: btn.top,
                    left: btn.left,
                    zIndex: 11,
                    backgroundColor: '#ff4d88', // Distinct color
                    color: 'white',
                    width: 'auto', // Override mobile 100% width
                    padding: '10px 20px',
                    whiteSpace: 'nowrap'
                  }}
                >
                  YES
                </motion.button>
              ))}
            </div>

            {proposalNoCount > 10 && (
              <p style={{ color: 'red', fontWeight: 'bold' }}>Just say yes already 😭</p>
            )}

          </motion.div>
        )}

        {step === 'proposal-accepted' && (
          <motion.div key="prop-accepted" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }} className="card">
            <img src={shyImg} className="centered-img" alt="Shy" />
            <h1>Thanks for being my valentine honey 💖</h1>
            <p style={{ fontSize: '1em' }}>(but you're stuck with me forever now 😈)</p>
            <button onClick={() => setStep('final-step')}>Next ➡️</button>
          </motion.div>
        )}


        {/* --- DOWNLOAD / DASHBOARD LINK --- */}
        {step === 'final-step' && (
          <motion.div key="final" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }} className="card">
            <h1>Share this with your bubu ❤️</h1>
            <p>(It's really important)</p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', width: '100%', maxWidth: '300px' }}>
              <button onClick={handleDownload} style={{ background: '#4CAF50', color: 'white', borderColor: '#45a049', width: '100%' }}>
                Download Answers 📄
              </button>
              <button onClick={() => setStep('dashboard')} style={{ background: '#ff91c2', color: 'white', borderColor: '#ff69b4', width: '100%' }}>
                Go to Your Surprises 🎁
              </button>
            </div>
          </motion.div>
        )}

      </AnimatePresence>
    </>
  );
}

export default App;
