import UsersDao from "./dao";
import FollowsDao from "../Follows/dao";
import ReviewsDao from "../Reviews/dao";
import ShelvesDao from "../Shelves/dao";

export default function UserRoutes(app) {
  const dao = UsersDao();
  const followsDao = FollowsDao();
  const reviewsDao = ReviewsDao();
  const shelvesDao = ShelvesDao();

  // Sends 401 or 403 and returns false unless an admin is logged in.
  const requireAdmin = (req, res) => {
    const currentUser = req.session["currentUser"];
    if (!currentUser) {
      res.sendStatus(401);
      return false;
    }
    if (currentUser.role !== "ADMIN") {
      res.status(403).json({ message: "Admins only" });
      return false;
    }
    return true;
  };

  const signup = async (req, res) => {
    if (req.body.role === "ADMIN") {
      res.status(400).json({ message: "You can't sign up as an admin" });
      return;
    }
    const existing = await dao.findUserByUsername(req.body.username);
    if (existing) {
      res.status(400).json({ message: "Username taken" });
      return;
    }
    const currentUser = await dao.createUser(req.body);
    req.session["currentUser"] = currentUser;
    res.json(currentUser);
  };

  const signin = async (req, res) => {
    const { username, password } = req.body;
    const currentUser = await dao.findUserByCredentials(username, password);
    if (!currentUser) {
      res.status(401).json({ message: "Unable to login" });
      return;
    }
    req.session["currentUser"] = currentUser;
    res.json(currentUser);
  };

  const signout = async (req, res) => {
    req.session.destroy();
    res.sendStatus(200);
  };

  const profile = async (req, res) => {
    const currentUser = req.session["currentUser"];
    if (!currentUser) {
      res.sendStatus(401);
      return;
    }
    res.json(currentUser);
  };

  const findAllUsers = async (req, res) => {
    if (!requireAdmin(req, res)) return;
    const { role, name } = req.query;
    if (role) {
      const users = await dao.findUsersByRole(role);
      res.json(users);
      return;
    }
    if (name) {
      const users = await dao.findUsersByPartialName(name);
      res.json(users);
      return;
    }
    const users = await dao.findAllUsers();
    res.json(users);
  };

  const findUserById = async (req, res) => {
    const user = await dao.findUserById(req.params.userId);
    // email and phone are private. only the user themself or an admin sees them
    // clearing them here only changes what's sent. nothing is saved.
    const currentUser = req.session["currentUser"];
    const canSeePrivate =
      currentUser && (currentUser._id === req.params.userId || currentUser.role === "ADMIN");
    if (user && !canSeePrivate) {
      user.email = undefined;
      user.phone = undefined;
    }
    res.json(user);
  };

  const createUser = async (req, res) => {
    if (!requireAdmin(req, res)) return;
    const user = await dao.createUser(req.body);
    res.json(user);
  };

  const updateUser = async (req, res) => {
    const { userId } = req.params;
    const currentUser = req.session["currentUser"];
    if (!currentUser) {
      res.sendStatus(401);
      return;
    }
    const isAdmin = currentUser.role === "ADMIN";
    if (currentUser._id !== userId && !isAdmin) {
      res.status(403).json({ message: "You can only edit your own profile" });
      return;
    }
    const { role: newRole, ...userUpdates } = req.body;
    const existing = await dao.findUserById(userId);
    if (!existing) {
      res.sendStatus(404);
      return;
    }
    // Only an admin can change someone's role.
    if (newRole && newRole !== existing.role) {
      if (!isAdmin) {
        res.status(403).json({ message: "Only admins can change roles" });
        return;
      }
      await dao.updateUserRole(userId, newRole);
    }
    await dao.updateUser(userId, { ...userUpdates, role: newRole ?? existing.role });
    const updatedUser = await dao.findUserById(userId);
    if (currentUser._id === userId) {
      req.session["currentUser"] = updatedUser;
    }
    res.json(updatedUser);
  };

  const deleteUser = async (req, res) => {
    if (!requireAdmin(req, res)) return;
    if (req.session["currentUser"]._id === req.params.userId) {
      res.status(400).json({ message: "You can't delete yourself" });
      return;
    }
    const { userId } = req.params;
    // Also remove what belongs to them, so nothing points to a missing user.
    await reviewsDao.deleteReviewsForUser(userId);
    await shelvesDao.deleteShelvesForUser(userId);
    await followsDao.deleteFollowsForUser(userId);
    const status = await dao.deleteUser(userId);
    res.json(status);
  };

  const findFollowing = async (req, res) => {
    let { uid } = req.params;
    if (uid === "current") {
      const currentUser = req.session["currentUser"];
      if (!currentUser) {
        res.sendStatus(401);
        return;
      }
      uid = currentUser._id;
    }
    const users = await followsDao.findFollowing(uid);
    res.json(users);
  };

  const findFollowers = async (req, res) => {
    let { uid } = req.params;
    if (uid === "current") {
      const currentUser = req.session["currentUser"];
      if (!currentUser) {
        res.sendStatus(401);
        return;
      }
      uid = currentUser._id;
    }
    const users = await followsDao.findFollowers(uid);
    res.json(users);
  };

  const followUser = async (req, res) => {
    let { uid, followeeId } = req.params;
    if (uid === "current") {
      uid = req.session["currentUser"]._id;
    }
    if (uid === followeeId) {
      res.status(400).json({ message: "You can't follow yourself" });
      return;
    }
    const status = await followsDao.followUser(uid, followeeId);
    res.send(status);
  };

  const unfollowUser = async (req, res) => {
    let { uid, followeeId } = req.params;
    if (uid === "current") {
      uid = req.session["currentUser"]._id;
    }
    const status = await followsDao.unfollowUser(uid, followeeId);
    res.send(status);
  };

  app.post("/api/users/signup", signup);
  app.post("/api/users/signin", signin);
  app.post("/api/users/signout", signout);
  app.get("/api/users/profile", profile);
  app.get("/api/users", findAllUsers);
  app.post("/api/users", createUser);
  app.get("/api/users/:userId", findUserById);
  app.put("/api/users/:userId", updateUser);
  app.delete("/api/users/:userId", deleteUser);
  app.get("/api/users/:uid/following", findFollowing);
  app.get("/api/users/:uid/followers", findFollowers);
  app.post("/api/users/:uid/following/:followeeId", followUser);
  app.delete("/api/users/:uid/following/:followeeId", unfollowUser);
}
