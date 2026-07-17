"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";

export async function toggleBlueprintStar(id: string, isStarred: boolean) {
  try {
    await prisma.blueprint.update({
      where: { id },
      data: { isStarred: !isStarred },
    });
    revalidatePath("/history");
    return { success: true };
  } catch (error) {
    console.error("Failed to toggle star:", error);
    return { success: false, error: "Failed to toggle star" };
  }
}
