export type EdgeType = "default" | "success" | "error" | "condition";

export interface WorkflowEdge {
  id: string;

  source: string;

  target: string;

  sourceHandle?: string;

  targetHandle?: string;

  type: EdgeType;
}
