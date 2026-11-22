import React, { useState } from 'react';
import Menu from './ui/Menu';
import CyberpunkBackground from './ui/CyberpunkBackground';
import CyberButton2 from './ui/CyberButton2';
import MisionButton from './ui/misionButton';
import './styles/mission.css';
import { useIsMobile } from '../hooks/useIsMobile';
import missionContent from '../content/missions.json';

// All mission copy lives in src/content/missions.json
const { labels, missions } = missionContent;
const missionById = Object.fromEntries(missions.map((m) => [m.id, m]));
const missionIds = missions.map((m) => m.id);

// A reward is either a single line or a list rendered as bullet points
const formatReward = (reward) =>
  Array.isArray(reward) ? `\n${reward.map((item) => `• ${item}`).join('\n')}` : ` ${reward}`;

function MissionDescription({ mission }) {
  return (
    <p className="mission-description">
      <strong>{labels.type}:</strong> {mission.type}{'\n'}
      <strong>{labels.difficulty}:</strong> {mission.difficulty}{'\n\n'}
      <strong>{labels.description}:</strong>{'\n'}{mission.description}{'\n\n'}
      <strong>{labels.reward}:</strong>{formatReward(mission.reward)}
    </p>
  );
}

function Map({ onNavigate }) {
  const [selectedMission, setSelectedMission] = useState(missionIds[0]);
  const [isAccordionOpen, setIsAccordionOpen] = useState(false);

  const isMobile = useIsMobile();

  return (
    <div className="map-container">
      <Menu onNavigate={onNavigate} bottomLeftContent={
        isMobile ? (
          <CyberButton2 variant="secondary" onClick={() => onNavigate('main')}>
            BACK TO MENU
          </CyberButton2>
        ) : null
      } />
      <CyberpunkBackground />
      <div className="mission-layout">
        {isMobile ? (
          <div className="accordion">
            <div className="accordion-header-row">
              <MisionButton
                title={missionById[selectedMission].title}
                onClick={() => setIsAccordionOpen(!isAccordionOpen)}
                isSelected={true}
                className="selected-mission-button"
              />
              {/* Botón de acordeón sin icono */}
              <button className="accordion-toggle" onClick={() => setIsAccordionOpen(!isAccordionOpen)}></button>
            </div>
            <div className="accordion-content" style={{ display: isAccordionOpen ? 'block' : 'none' }}>
              <div className="mission-buttons">
                {missionIds
                  .filter((missionNum) => missionNum !== selectedMission)
                  .map((missionNum) => (
                    <MisionButton
                      key={missionNum}
                      title={missionById[missionNum].title}
                      onClick={() => {
                        setSelectedMission(missionNum);
                        setIsAccordionOpen(false);
                      }}
                      isSelected={false}
                    />
                  ))}
              </div>
            </div>
          </div>
        ) : (
          <div className="mission-buttons">
            {missionIds.map((missionNum) => (
              <MisionButton
                key={missionNum}
                title={missionById[missionNum].title}
                onClick={() => setSelectedMission(missionNum)}
                isSelected={selectedMission === missionNum}
              />
            ))}
          </div>
        )}
        <div className="mission-content">
          <h2 className="mission-title">{missionById[selectedMission].title}</h2>
          <div className="mission-divider"></div>
          <MissionDescription mission={missionById[selectedMission]} />
        </div>
      </div>
      {!isMobile && (
        <div className="bottom-left-container">
          <CyberButton2 variant="secondary" onClick={() => onNavigate('main')}>
            BACK TO MENU
          </CyberButton2>
        </div>
      )}
    </div>
  );
}

export default Map;
