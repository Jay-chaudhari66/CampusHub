import userRepository from "../repositories/user.repository.js";
import ApiError from "../../../common/errors/ApiError.js";

class UserService {
  async createUser(userData) {
    // Check if email already exists
    const emailExists = await userRepository.existsByEmail(
      userData.email,
    );

    if (emailExists) {
      throw new ApiError(409, "Email already exists");
    }

    // Create user
    const user = await userRepository.create(userData);

    return user;
  }

  async getUserById(id) {
    const user = await userRepository.findById(id);

    if (!user) {
      throw new ApiError(404, "User not found");
    }

    return user;
  }

  async getUserByEmail(email) {
    const user = await userRepository.findByEmail(email);

    return user;
  }

  async getAllUsers() {
    return userRepository.findAll();
  }

  async updateUser(id, updateData) {
    const allowedUpdates = {
      fullName: updateData.fullName,
      avatar: updateData.avatar,
    };

    const user = await userRepository.updateById(
      id,
      allowedUpdates,
    );

    if (!user) {
      throw new ApiError(404, "User not found");
    }

    return user;
  }

  async deleteUser(id) {
    const user = await userRepository.deleteById(id);

    if (!user) {
      throw new ApiError(404, "User not found");
    }

    return user;
  }
}

export default new UserService();