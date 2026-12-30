import { assetUrl } from '@/assets/registry';

/** Symbol tile (H, Q, P_e ...) cropped from the variable plate. */
export function VariableSymbol({ name }: { name: string }) {
  return <img src={assetUrl(`icons/variables/var-${name}.svg`)} alt="" className="h-5 w-6 shrink-0 rounded-sm object-cover object-left" />;
}
