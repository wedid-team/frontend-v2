import type { UserId } from "@/src/types/session";

export type StageKind =
  | "budget-and-family-meeting"
  | "venue-contract"
  | "studio-dress-makeup-contract"
  | "photo-and-honeymoon"
  | "invitations"
  | "final-check";

export type RoadmapStage = {
  stage: StageKind;
  status: "pending" | "in-progress" | "completed";
  recommendedWindow: {
    startsDaysBeforeWedding: number;
    endsDaysBeforeWedding: number;
  } | null;
};

export type TaskId = string;

export type TaskAssignment =
  | { kind: "member"; userId: UserId }
  | { kind: "both" };

export type RoadmapTask = {
  id: TaskId;
  stage: StageKind;
  title: string;
  assignment: TaskAssignment;
  completed: boolean;
  createdAt: string | null;
};
