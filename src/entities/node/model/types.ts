export interface Point {
  x: number;
  y: number;
}

export interface NodeSize {
  width: number;
  height: number;
}

export type NodeType =
  | "start"
  | "end"
  | "task"
  | "condition"
  | "api"
  | "delay"
  | "merge";

export interface WorkflowNode<T = unknown> {
  id: string;
  type: NodeType;
  position: Point;
  size: NodeSize;
  data: T;
}
