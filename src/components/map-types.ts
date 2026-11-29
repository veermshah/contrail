import type { StyleProp, ViewStyle } from 'react-native';

import type { LivePosition } from '@/lib/types';

export type MapRoute = {
  id: string;
  from: { latitude: number; longitude: number; code?: string };
  to: { latitude: number; longitude: number; code?: string };
  highlight?: boolean;
};

export type MapPlane = Pick<LivePosition, 'lat' | 'lon' | 'trackDeg'> & { id: string; label?: string };

export type FlightMapProps = {
  routes: MapRoute[];
  planes?: MapPlane[];
  center?: { latitude: number; longitude: number; radiusDeg: number };
  style?: StyleProp<ViewStyle>;
  /** Space covered by overlaid UI; content is fitted below/above it. */
  inset?: { top?: number; bottom?: number };
  onPlanePress?: (id: string) => void;
  /** Full 3D satellite globe (iOS flyover) instead of the flat map. */
  globe?: boolean;
};
