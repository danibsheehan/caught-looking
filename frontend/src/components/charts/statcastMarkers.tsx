import {
  STATCAST_SCATTER_DOT_R,
  STATCAST_SCATTER_FILL_OPACITY,
  statcastSprayDiamondPath,
} from '../../utils/statcastMarkerGeometry';

type ScatterShapeProps = {
  cx?: number;
  cy?: number;
  /** Recharts 3.11+ may pass a non-string fill (`RechartsFill`); only strings are applied. */
  fill?: unknown;
  stroke?: string;
  strokeWidth?: number;
};

/** Recharts `<Scatter shape={...} />` — away (top) uses circles, home (bottom) diamonds. */
export function StatcastScatterShapeDiamond(props: ScatterShapeProps) {
  const { cx = 0, cy = 0 } = props;
  const fill = typeof props.fill === 'string' ? props.fill : undefined;
  const r = STATCAST_SCATTER_DOT_R;
  const sw = props.strokeWidth ?? 1;
  return (
    <path
      d={statcastSprayDiamondPath(cx, cy, r)}
      fill={fill}
      fillOpacity={STATCAST_SCATTER_FILL_OPACITY}
      stroke={props.stroke ?? 'var(--border)'}
      strokeWidth={sw}
    />
  );
}

export function StatcastScatterShapeCircle(props: ScatterShapeProps) {
  const { cx = 0, cy = 0 } = props;
  const fill = typeof props.fill === 'string' ? props.fill : undefined;
  const r = STATCAST_SCATTER_DOT_R;
  const sw = props.strokeWidth ?? 1;
  return (
    <circle
      cx={cx}
      cy={cy}
      r={r}
      fill={fill}
      fillOpacity={STATCAST_SCATTER_FILL_OPACITY}
      stroke={props.stroke ?? 'var(--border)'}
      strokeWidth={sw}
    />
  );
}
