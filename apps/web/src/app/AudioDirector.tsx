import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { COMPONENT_MAP } from '@/services/dataLoader';
import { playSfx, setLoop } from '@/services/audio';
import { useAnatomyStore } from '@/stores/anatomyStore';
import { useJourneyStore } from '@/stores/journeyStore';
import { usePrefsStore } from '@/stores/prefsStore';
import { useSceneStore, type WeatherId } from '@/stores/sceneStore';
import { useSimulatorStore } from '@/stores/simulatorStore';

const MUSIC: Record<string, string> = {
  '/': 'bgm-02-overview-epic-drone-loop',
  '/anatomy': 'bgm-03-anatomy-focus-minimal-loop',
  '/journey': 'bgm-04-journey-water-pulse-loop',
  '/simulator': 'bgm-05-simulator-lab-tech-loop',
  '/insights': 'bgm-06-insights-analytical-pad-loop',
  '/library': 'bgm-07-library-study-warm-loop',
  '/resources': 'bgm-01-museum-kiosk-calm-loop',
};

const SUBSYSTEM_AMBIENCE: Record<string, string> = {
  'sub-reservoir-dam': 'ambient-reservoir-water',
  'sub-water-conveyance': 'ambient-penstock-flow',
  'sub-turbine': 'ambient-francis-turbine',
  'sub-generator': 'ambient-generator-50hz-hum',
  'sub-electrical-transmission': 'ambient-transformer-hum',
  'sub-discharge': 'ambient-tailrace-river',
};

const COMPONENT_AMBIENCE: Record<string, string> = {
  'comp-spillway': 'ambient-spillway-cascade',
  'comp-switchyard': 'ambient-switchyard-corona',
  'comp-transmission-line': 'ambient-switchyard-corona',
  'comp-electrical-grid': 'ambient-switchyard-corona',
};

export const WEATHER_AUDIO: Record<WeatherId, string> = {
  clear: 'wx-powerhouse-room-tone',
  wind: 'wx-alpine-wind-calm',
  river: 'wx-valley-river-birds',
  monsoon: 'wx-monsoon-heavy-rain',
  thunder: 'wx-distant-thunder-dam',
  night: 'wx-night-crickets-switchyard',
};

const ambienceFor = (componentId: string | null | undefined): string => {
  const comp = componentId ? COMPONENT_MAP[componentId as keyof typeof COMPONENT_MAP] : undefined;
  if (!comp) return 'ambient-powerhouse-hall-idle';
  return COMPONENT_AMBIENCE[comp.id] ?? SUBSYSTEM_AMBIENCE[comp.subsystemId];
};

/** Chooses music, ambience and weather from what is on screen. Renders nothing. */
export function AudioDirector() {
  const { pathname } = useLocation();
  const { audioEnabled, musicEnabled } = usePrefsStore();
  const selected = useAnatomyStore((s) => s.selectedComponentId);
  const journeyComponent = useJourneyStore((s) => s.currentStageId);
  const journeyDone = useJourneyStore((s) => s.playbackStatus === 'completed');
  const condition = useSimulatorStore((s) => s.input.operatingCondition);
  const weather = useSceneStore((s) => s.weather);

  const music = (() => {
    if (pathname === '/journey' && journeyDone) return 'bgm-12-credits-outro-calm-loop';
    if (pathname === '/simulator' && condition === 'startup') return 'bgm-10-startup-rising-chord-loop';
    if (pathname === '/simulator' && condition === 'high_load') return 'bgm-11-synchronization-harmonic-loop';
    if (weather === 'monsoon' || weather === 'thunder') return 'bgm-09-monsoon-tension-loop';
    if (weather === 'night') return 'bgm-08-night-dam-ambient-loop';
    return MUSIC[pathname] ?? MUSIC['/'];
  })();

  const ambience = (() => {
    if (pathname === '/anatomy') return ambienceFor(selected);
    if (pathname === '/journey') return JOURNEY_AMBIENCE[journeyComponent] ?? 'ambient-powerhouse-hall-idle';
    if (pathname === '/simulator') return 'ambient-control-room-hvac';
    if (pathname === '/') return 'ambient-powerhouse-hall-idle';
    return null;
  })();

  useEffect(() => {
    setLoop('music', audioEnabled && musicEnabled ? `audio/soundscapes/${music}.ogg` : null);
  }, [audioEnabled, musicEnabled, music]);

  useEffect(() => {
    setLoop('ambient', audioEnabled && ambience ? `audio/ambient/${ambience}.ogg` : null);
  }, [audioEnabled, ambience]);

  const firstPath = useRef(pathname);
  useEffect(() => {
    if (firstPath.current === pathname) return;
    firstPath.current = pathname;
    playSfx('audio/sfx/sfx-ui-tab-switch.ogg', 0.6);
  }, [pathname]);

  const has3d = ['/', '/anatomy', '/journey', '/simulator'].includes(pathname);
  useEffect(() => {
    setLoop('weather', audioEnabled && has3d ? `audio/weather/${WEATHER_AUDIO[weather]}.ogg` : null);
  }, [audioEnabled, has3d, weather]);

  return null;
}

const JOURNEY_AMBIENCE: Record<string, string> = {
  'stage-01-water-storage': 'ambient-reservoir-water',
  'stage-02-water-intake': 'ambient-reservoir-water',
  'stage-03-water-conveyance': 'ambient-penstock-flow',
  'stage-04-turbine-conversion': 'ambient-francis-turbine',
  'stage-05-mechanical-transmission': 'ambient-powerhouse-hall-idle',
  'stage-06-electrical-generation': 'ambient-generator-50hz-hum',
  'stage-07-voltage-transformation': 'ambient-transformer-hum',
  'stage-08-power-transmission': 'ambient-switchyard-corona',
  'stage-09-water-discharge': 'ambient-tailrace-river',
};
