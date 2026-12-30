import { create } from 'zustand';

/** Which geometry the plant view draws. */
export type RenderMode = 'standard' | 'master' | 'master-lod1' | 'components' | 'components-lod1' | 'lod2' | 'clay' | 'xray';
export type SeasonId = 'standard' | 'monsoon' | 'alpine-snow' | 'drawdown' | 'mossy' | 'weathered';
export type WeatherId = 'clear' | 'wind' | 'river' | 'monsoon' | 'thunder' | 'night';
export type LayerId =
  | 'environment'
  | 'props'
  | 'hardware'
  | 'auxiliary'
  | 'piping'
  | 'sensors'
  | 'tooling'
  | 'siteContext'
  | 'protection'
  | 'signage'
  | 'markers'
  | 'effects';

export interface SceneSettings {
  renderMode: RenderMode;
  texturedMaterials: boolean;
  materialDetail: 'standard' | 'high';
  environment: string;
  backdrop: string | null;
  season: SeasonId;
  weather: WeatherId;
  nightLights: boolean;
  matcap: string | null;
  colorGrade: string | null;
  surfaceShader: string | null;
  postEffect: string | null;
  shaderPreset: string | null;
  diagnostic: string | null;
  plantState: string | null;
  /** Swap closed shells for opened-up GLBs while the section cut is on. */
  cutawayModels: boolean;
  layers: Record<LayerId, boolean>;
}

interface QualityState {
  /** Frame time has been judged for this visit. */
  qualityChecked: boolean;
  /** Textures were turned off because the device was slow. */
  qualityReduced: boolean;
}

interface SceneState extends SceneSettings, QualityState {
  patch: (partial: Partial<SceneSettings & QualityState>) => void;
  toggleLayer: (id: LayerId) => void;
  resetScene: () => void;
}

export const DEFAULT_SCENE: SceneSettings = {
  renderMode: 'standard',
  texturedMaterials: true,
  materialDetail: 'standard',
  environment: 'env/denryu-dark-studio-lab.hdr',
  backdrop: null,
  season: 'standard',
  weather: 'clear',
  nightLights: false,
  matcap: null,
  colorGrade: null,
  surfaceShader: null,
  postEffect: null,
  shaderPreset: null,
  diagnostic: null,
  plantState: null,
  cutawayModels: false,
  layers: {
    environment: true,
    props: false,
    hardware: false,
    auxiliary: false,
    piping: false,
    sensors: false,
    tooling: false,
    siteContext: false,
    protection: false,
    signage: true,
    markers: false,
    effects: false,
  },
};

export const useSceneStore = create<SceneState>((set) => ({
  ...DEFAULT_SCENE,
  qualityChecked: false,
  qualityReduced: false,
  patch: (partial) => set(partial),
  toggleLayer: (id) => set((s) => ({ layers: { ...s.layers, [id]: !s.layers[id] } })),
  resetScene: () => set((s) => ({ ...DEFAULT_SCENE, texturedMaterials: !s.qualityReduced, layers: { ...DEFAULT_SCENE.layers } })),
}));
