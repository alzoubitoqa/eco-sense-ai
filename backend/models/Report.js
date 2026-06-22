import mongoose from "mongoose";

const reportSchema = new mongoose.Schema(
  {
    issue: {
      type: String,
      required: [true, "Issue is required"],
      trim: true,
      maxlength: 150,
    },

    location: {
      type: String,
      required: [true, "Location is required"],
      trim: true,
      maxlength: 250,
    },

    description: {
      type: String,
      required: [true, "Description is required"],
      trim: true,
      maxlength: 2000,
    },

    image: {
      type: String,
      default: null,
    },

    status: {
      type: String,
      enum: ["Pending", "Under Review", "Resolved"],
      default: "Pending",
    },

    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },

    userName: {
      type: String,
      required: true,
      trim: true,
    },
  },
  {
    timestamps: true,
  }
);

reportSchema.set("toJSON", {
  virtuals: true,
  transform: function (doc, ret) {
    ret.id = ret._id.toString();

    if (ret.userId) {
      ret.userId = ret.userId.toString();
    }

    delete ret._id;
    delete ret.__v;

    return ret;
  },
});

const Report = mongoose.model("Report", reportSchema);

export default Report;