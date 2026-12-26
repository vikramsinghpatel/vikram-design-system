import { Separator, type SeparatorProps } from "./Separator";
export type DividerProps = SeparatorProps;
/** Semantic alias for a separator. */
export function Divider(props: DividerProps) {
 return <Separator {...props} />;
}
