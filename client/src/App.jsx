import { useState } from 'react';
import ModeSelect   from './components/ModeSelect';
import HomeScreen   from './components/HomeScreen';
import GameArena    from './components/GameArena';
import DSHomeScreen from './components/DSHomeScreen';
import DSGameArena  from './components/DSGameArena';

export default function App() {
  const [screen, setScreen]             = useState('mode');
  const [selectedAlgo, setSelectedAlgo] = useState('bubble');
  const [selectedDS,   setSelectedDS]   = useState('sll');

  if (screen === 'sorting-game') {
    return (
      <GameArena
        initialAlgo={selectedAlgo}
        onHome={() => setScreen('sorting-home')}
      />
    );
  }

  if (screen === 'ds-game') {
    return (
      <DSGameArena
        initialDS={selectedDS}
        onHome={() => setScreen('ds-home')}
      />
    );
  }

  if (screen === 'sorting-home') {
    return (
      <HomeScreen
        onSelect={(algo) => { setSelectedAlgo(algo); setScreen('sorting-game'); }}
        onBack={() => setScreen('mode')}
      />
    );
  }

  if (screen === 'ds-home') {
    return (
      <DSHomeScreen
        onSelect={(ds) => { setSelectedDS(ds); setScreen('ds-game'); }}
        onBack={() => setScreen('mode')}
      />
    );
  }

  return (
    <ModeSelect
      onSelect={(mode) => {
        if (mode === 'sorting') setScreen('sorting-home');
        else if (mode === 'ds') setScreen('ds-home');
      }}
    />
  );
}
