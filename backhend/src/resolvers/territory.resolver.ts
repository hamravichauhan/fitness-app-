import Territory from '../adapters/mongo/models/Territory';
import User from '../adapters/mongo/models/User';
import { listCellsForBBox, type BBox } from '../services/h3.service';
import { upsertCells } from '../services/claim.service';

export default {
  Query: {
    viewportTerritories: async (
      _: unknown,
      { bbox, res }: { bbox: BBox; res: number }
    ) => {
      const cells = listCellsForBBox(bbox, res);
      if (!cells.length) return { cells: [] };

      const rows = await Territory.find({ h3: { $in: cells } }).lean();

      return {
        cells: rows.map((r) => ({
          h3: r.h3,
          owner: r.ownerUserId ? { id: r.ownerUserId } : null,
          claimedAt: r.claimedAt ? new Date(r.claimedAt).toISOString() : null,
          seasonId: r.seasonId ?? null,
        })),
      };
    },
  },

  Mutation: {
    claimTerritory: async (
      _: unknown,
      {
        activityId, // currently unused, but kept for schema compatibility
        seasonId,
        cells,
      }: { activityId: string; seasonId?: string | null; cells: string[] },
      { user }: any
    ) => {
      if (!user) throw new Error('Unauthorized');
      if (!Array.isArray(cells) || cells.length === 0) {
        throw new Error('cells must be a non-empty array');
      }

      await upsertCells(user.id, seasonId ?? null, cells);
      return true;
    },
  },

  Territory: {
    owner: async (parent: any) => {
      const id = parent?.owner?.id;
      if (!id) return null;

      const u = await User.findById(id).lean();
      if (!u) return null;

      // Keeping tilesOwned lightweight for now; compute here if you want:
      // const tilesOwned = await Territory.countDocuments({ ownerUserId: String(u._id) });

      return {
        id: String(u._id),
        email: u.email,
        displayName: u.displayName,
        color: u.color,
        tilesOwned: 0, // set to real count if desired
      };
    },
  },
};
