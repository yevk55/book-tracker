import model from "./model";

export default function FollowsDao() {
  async function findFollowing(userId) {
    const follows = await model
      .find({ follower: userId })
      .populate("followee", "-email -phone");
    return follows.map((follow) => follow.followee);
  }
  async function findFollowers(userId) {
    const follows = await model
      .find({ followee: userId })
      .populate("follower", "-email -phone");
    return follows.map((follow) => follow.follower);
  }
  function followUser(followerId, followeeId) {
    return model.create({
      follower: followerId,
      followee: followeeId,
      dateFollowed: new Date(),
      _id: `${followerId}-${followeeId}`,
    });
  }
  function unfollowUser(followerId, followeeId) {
    return model.deleteOne({ follower: followerId, followee: followeeId });
  }
  // Removes every follow to or from this user.
  function deleteFollowsForUser(userId) {
    return model.deleteMany({ $or: [{ follower: userId }, { followee: userId }] });
  }
  return { findFollowing, findFollowers, followUser, unfollowUser, deleteFollowsForUser };
}
