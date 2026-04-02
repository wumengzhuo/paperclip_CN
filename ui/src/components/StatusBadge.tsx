import { cn } from "../lib/utils";
import { statusBadge, statusBadgeDefault } from "../lib/status-colors";

function statusLabel(status: string): string {
  const map: Record<string, string> = {
    backlog: "待排期",
    todo: "待办",
    in_progress: "进行中",
    in_review: "评审中",
    blocked: "阻塞",
    done: "已完成",
    cancelled: "已取消",
    active: "激活",
    running: "运行中",
    paused: "已暂停",
    idle: "空闲",
    archived: "已归档",
    planned: "计划中",
    achieved: "已达成",
    completed: "已完成",
    failed: "失败",
    timed_out: "超时",
    succeeded: "成功",
    error: "错误",
    terminated: "已终止",
    pending: "待处理",
    pending_approval: "待审批",
    revision_requested: "需修订",
    approved: "已通过",
    rejected: "已拒绝",
  };
  return map[status] ?? status.replaceAll("_", " ");
}

export function StatusBadge({ status }: { status: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium whitespace-nowrap shrink-0",
        statusBadge[status] ?? statusBadgeDefault
      )}
    >
      {statusLabel(status)}
    </span>
  );
}
