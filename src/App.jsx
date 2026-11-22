import React, { useState } from 'react';
import WelcomeScreen from './components/welcomeScreen';
import MainScreen from './components/MainScreen';
import GameplayScreen from './components/GameplayScreen';
import Gallery from './components/gallery';
import Profile from './components/profile';
import Decryption from './components/decryption';
import Mission from './components/mission';

function App() {
  const [currentScreen, setCurrentScreen] = useState('welcome');

  const handleScreenChange = (screen) => {
    setCurrentScreen(screen);
  };

  return (
    <div>
      {currentScreen === 'welcome' && (
        <WelcomeScreen onAccess={() => handleScreenChange('main')} />
      )}
      {currentScreen === 'main' && (
        <MainScreen 
          onExit={() => handleScreenChange('gameplay')} 
          onNavigate={handleScreenChange}
        />
      )}
      {currentScreen === 'gameplay' && (
        <GameplayScreen onExit={() => handleScreenChange('main')} />
      )}
      {currentScreen === 'gallery' && (
        <Gallery onNavigate={handleScreenChange} />
      )}
      {currentScreen === 'profile' && (
        <Profile onNavigate={handleScreenChange} />
      )}
      {currentScreen === 'decryption' && (
        <Decryption onNavigate={handleScreenChange} />
      )}
      {currentScreen === 'mission' && (
        <Mission onNavigate={handleScreenChange} />
      )}
    </div>
  );
}

export default App;
