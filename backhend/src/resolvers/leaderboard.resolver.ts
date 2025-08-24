import Territory from '../adapters/mongo/models/Territory';
import User from '../adapters/mongo/models/User';

export default {
  Query: {
    leaderboard: async (_: any, { seasonId }: any) => {
      const match: any = { ownerUserId: { $ne: null } };
      if (seasonId) match.seasonId = seasonId;

      const agg = await Territory.aggregate([
        { $match: match },
        { $group: { _id: '$ownerUserId', tilesOwned: { $sum: 1 } } },
        { $sort: { tilesOwned: -1 } },
        { $limit: 50 },
      ]);

      const users = await User.find({ _id: { $in: agg.map(a => a._id) } }).lean();
      const map = new Map(users.map(u => [String(u._id), u]));

      return agg.map(a => {
        const u = map.get(String(a._id));
        return u
          ? { id: String(u._id), email: u.email, displayName: u.displayName, color: u.color, tilesOwned: a.tilesOwned }
          : { id: String(a._id), email: '', displayName: 'Unknown', color: '#999999', tilesOwned: a.tilesOwned };
      });
    },
  },
};
