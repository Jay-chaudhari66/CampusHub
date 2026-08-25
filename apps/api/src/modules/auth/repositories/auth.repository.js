import User from "../../users/models/user.model.js";

class AuthRepository {
  async findUserByEmailWithPassword(email) {
    return User.findOne({ email }).select("+password");
  }
}

export default new AuthRepository();
