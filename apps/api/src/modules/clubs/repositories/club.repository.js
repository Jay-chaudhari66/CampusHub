import Club from "../models/club.model.js";

class ClubRepository {
  async create(clubData) {
    return Club.create(clubData);
  }

  async findById(id) {
    return Club.findById(id)
      .populate(
        "facultyCoordinator",
        "fullName email role avatar",
      )
      .populate(
        "members",
        "fullName email role avatar",
      )
      .populate(
        "createdBy",
        "fullName email role avatar",
      );
  }

  async findAll(filter = {}) {
    return Club.find(filter)
      .populate(
        "facultyCoordinator",
        "fullName email role avatar",
      )
      .populate(
        "createdBy",
        "fullName email role avatar",
      )
      .sort({
        name: 1,
      });
  }

  async updateById(id, updateData) {
    return Club.findByIdAndUpdate(
      id,
      updateData,
      {
        new: true,
        runValidators: true,
      },
    )
      .populate(
        "facultyCoordinator",
        "fullName email role avatar",
      )
      .populate(
        "members",
        "fullName email role avatar",
      )
      .populate(
        "createdBy",
        "fullName email role avatar",
      );
  }

  async deleteById(id) {
    return Club.findByIdAndDelete(id);
  }

  async addMember(clubId, userId) {
    return Club.findByIdAndUpdate(
      clubId,
      {
        $addToSet: {
          members: userId,
        },
      },
      {
        new: true,
      },
    )
      .populate(
        "members",
        "fullName email role avatar",
      );
  }

  async removeMember(clubId, userId) {
    return Club.findByIdAndUpdate(
      clubId,
      {
        $pull: {
          members: userId,
        },
      },
      {
        new: true,
      },
    )
      .populate(
        "members",
        "fullName email role avatar",
      );
  }

  async isMember(clubId, userId) {
    const club = await Club.findOne({
      _id: clubId,
      members: userId,
    }).select("_id");

    return Boolean(club);
  }

  async findByMember(userId) {
    return Club.find({
      members: userId,
      status: "active",
    })
      .populate(
        "facultyCoordinator",
        "fullName email role avatar",
      )
      .populate(
        "createdBy",
        "fullName email role avatar",
      )
      .sort({
        name: 1,
      });
  }
}

export default new ClubRepository();