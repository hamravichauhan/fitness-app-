import Territory from '../adapters/mongo/models/Territory';

export async function upsertCells(userId: string, seasonId: string | null, cells: string[]) {
  if (!cells.length) return;
  const ops = cells.map(h3 => ({
    updateOne: {
      filter: { h3, seasonId: seasonId ?? null },
      update: { $set: { ownerUserId: userId, claimedAt: new Date(), seasonId: seasonId ?? null } },
      upsert: true,
    },
  }));
  await Territory.bulkWrite(ops, { ordered: false });
}
