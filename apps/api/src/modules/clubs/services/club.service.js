import clubRepository from "../repositories/club.repository.js";
import userRepository from "../../users/repositories/user.repository.js";
import ApiError from "../../../common/errors/ApiError.js";

class ClubService {
  async createClub(clubData, userId) {
    const user =
      await userRepository.findById(userId);

    if (!user) {
      throw new ApiError(
        404,
        "User not found",
      );
    }

    return clubRepository.create({
      ...clubData,
      createdBy: userId,
    });
  }

  async getAllClubs() {
    return clubRepository.findAll({
      status: "active",
    });
  }

  async getClubById(id) {
    const club =
      await clubRepository.findById(id);

    if (!club) {
      throw new ApiError(
        404,
        "Club not found",
      );
    }

    return club;
  }

  async updateClub(id, updateData) {
    const club =
      await clubRepository.findById(id);

    if (!club) {
      throw new ApiError(
        404,
        "Club not found",
      );
    }

    const allowedUpdates = {
      name: updateData.name,
      description:
        updateData.description,
      category: updateData.category,
      logo: updateData.logo,
      facultyCoordinator:
        updateData.facultyCoordinator,
      status: updateData.status,
    };

    Object.keys(
      allowedUpdates,
    ).forEach((key) => {
      if (
        allowedUpdates[key] ===
        undefined
      ) {
        delete allowedUpdates[key];
      }
    });

    return clubRepository.updateById(
      id,
      allowedUpdates,
    );
  }

  async deleteClub(id) {
    const club =
      await clubRepository.findById(id);

    if (!club) {
      throw new ApiError(
        404,
        "Club not found",
      );
    }

    return clubRepository.deleteById(id);
  }

  async joinClub(clubId, userId) {
    const club =
      await clubRepository.findById(
        clubId,
      );

    if (!club) {
      throw new ApiError(
        404,
        "Club not found",
      );
    }

    if (club.status !== "active") {
      throw new ApiError(
        400,
        "This club is not active",
      );
    }

    const isMember =
      await clubRepository.isMember(
        clubId,
        userId,
      );

    if (isMember) {
      throw new ApiError(
        400,
        "You are already a member of this club",
      );
    }

    return clubRepository.addMember(
      clubId,
      userId,
    );
  }

  async leaveClub(clubId, userId) {
    const club =
      await clubRepository.findById(
        clubId,
      );

    if (!club) {
      throw new ApiError(
        404,
        "Club not found",
      );
    }

    const isMember =
      await clubRepository.isMember(
        clubId,
        userId,
      );

    if (!isMember) {
      throw new ApiError(
        400,
        "You are not a member of this club",
      );
    }

    return clubRepository.removeMember(
      clubId,
      userId,
    );
  }

  async getMyClubs(userId) {
    const user =
      await userRepository.findById(userId);

    if (!user) {
      throw new ApiError(
        404,
        "User not found",
      );
    }

    return clubRepository.findByMember(
      userId,
    );
  }
}

export default new ClubService();