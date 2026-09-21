import Event from "../models/event.model.js";

class EventRepository {
  async create(eventData) {
    return Event.create(eventData);
  }

  async findById(id) {
    return Event.findById(id).populate(
      "organizer",
      "fullName email role avatar",
    );
  }

  async findAll(filter = {}) {
    return Event.find(filter)
      .populate(
        "organizer",
        "fullName email role avatar",
      )
      .sort({
        createdAt: -1,
      });
  }

  async updateById(id, updateData) {
    return Event.findByIdAndUpdate(
      id,
      updateData,
      {
        new: true,
        runValidators: true,
      },
    ).populate(
      "organizer",
      "fullName email role avatar",
    );
  }

  async deleteById(id) {
    return Event.findByIdAndDelete(id);
  }
}

export default new EventRepository();