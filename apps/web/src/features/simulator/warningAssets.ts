import type { WarningCode } from '@/types/domain';

export const WARNING_ASSETS: Record<WarningCode, { icon: string; card: string; tone: string }> = {
  FLOW_CONSTRAINED_BY_GATE_OR_HEAD: { icon: 'flow-constrained', card: 'flow-constrained', tone: 'alarms/alm-priority-low-advisory' },
  LOW_HEAD_OPERATING_LIMIT: { icon: 'low-head', card: 'low-head-limit', tone: 'scada-alarms/alarm-03-low-head-advisory' },
  HIGH_HEAD_STRUCTURAL_LIMIT: { icon: 'high-head', card: 'high-head-limit', tone: 'alarms/alm-priority-high-critical' },
  DEEP_PART_LOAD_CAVITATION_RISK: { icon: 'cavitation-risk', card: 'cavitation-risk', tone: 'scada-alarms/alarm-05-cavitation-warning-beep' },
  INSUFFICIENT_GENERATION_FOR_LOAD: { icon: 'load-deficit', card: 'load-deficit', tone: 'scada-alarms/alarm-06-load-deficit-alert' },
  POWER_CEILING_CLAMPED: { icon: 'power-clamped', card: 'power-clamped', tone: 'sfx/sfx-power-ceiling-limiter' },
  ZERO_FLOW_MOTORING_RISK: { icon: 'motoring-risk', card: 'motoring-risk', tone: 'scada-alarms/alarm-10-reverse-power-motoring' },
  STARTUP_UNSYNCHRONIZED: { icon: 'startup-unsync', card: 'startup-unsync', tone: 'scada-alarms/alarm-01-sync-ready-chime' },
};
