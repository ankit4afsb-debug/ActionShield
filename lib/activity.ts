import { mkdir, readFile, rename, writeFile } from "node:fs/promises";
import { join } from "node:path";
import type { ActivityRecord } from "@/lib/types";

const activityPath = join(process.cwd(), "data", "activity.json");

export async function getActivity(): Promise<ActivityRecord[]> {
  try {
    const contents = await readFile(activityPath, "utf8");
    return JSON.parse(contents) as ActivityRecord[];
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") return [];
    throw error;
  }
}

export async function addActivity(record: ActivityRecord): Promise<ActivityRecord[]> {
  await mkdir(join(process.cwd(), "data"), { recursive: true });
  const records = [record, ...(await getActivity())].slice(0, 100);
  const temporaryPath = `${activityPath}.${record.id}.tmp`;
  await writeFile(temporaryPath, JSON.stringify(records, null, 2), "utf8");
  await rename(temporaryPath, activityPath);
  return records;
}
