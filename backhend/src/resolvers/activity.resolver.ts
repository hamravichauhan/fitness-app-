import Activity from '../adapters/mongo/models/Activity';

export default {
  Mutation: {
    startActivity: async (_: any, { type }: { type: 'RUN'|'WALK'|'RIDE' }, { user }: any) => {
      console.log('[startActivity] user=', user?.id, 'type=', type);
      if (!user) throw new Error('Unauthorized');

      const act = await Activity.create({ userId: user.id, type, startTs: new Date() });
      return {
        id: act._id.toString(),
        type: act.type,
        startTs: act.startTs.toISOString(),
        endTs: act.endTs, // can be null
        distanceM: act.distanceM,
        durationS: act.durationS,
        private: act.private,
        geojson: act.geojson,
      };
    },

    endActivity: async (_: any, { activityId, geojson, distanceM, durationS }: any, { user }: any) => {
      if (!user) throw new Error('Unauthorized');

      const act = await Activity.findOneAndUpdate(
        { _id: activityId, userId: user.id },
        { endTs: new Date(), geojson, distanceM, durationS },
        { new: true }
      );
      if (!act) throw new Error('Activity not found');

      return {
        id: act._id.toString(),
        type: act.type,
        startTs: act.startTs.toISOString(),
        endTs: act.endTs?.toISOString(),
        distanceM: act.distanceM,
        durationS: act.durationS,
        private: act.private,
        geojson: act.geojson,
      };
    },
  },
};
