const mongoose = require("mongoose");

const EducationSchema = new mongoose.Schema({
  degree: { type: String, required: true },
  institution: { type: String, required: true },
  year: Number,
  cgpa: Number
}, { _id: false });

const WorkExperienceSchema = new mongoose.Schema({
  company: String,
  designation: String,
  years: Number,
  currentlyWorking: Boolean
}, { _id: false });

const ProjectSchema = new mongoose.Schema({
  id: Number,
  name: String,
  completed: Boolean,
  budget: Number,
  technologies: [String]
}, { _id: false });

const DeviceSchema = new mongoose.Schema({
  type: String,
  brand: String,
  model: String,
  isPrimary: Boolean
}, { _id: false });

const BankAccountSchema = new mongoose.Schema({
  bank: String,
  accountType: String,
  balance: Number,
  currency: String
}, { _id: false });

const LoginHistorySchema = new mongoose.Schema({
  device: String,
  location: String,
  success: Boolean,
  timestamp: Date
}, { _id: false });

const UserSchema = new mongoose.Schema(
  {
    userId:  {type : mongoose.Schema.Types.ObjectId, ref: 'UserAuth'},

    username: {
      type: String,
      required: true,
      unique: true,
      trim: true
    },

    displayName: String,

    // email: {
    //   type: String,
    //   required: true,
    //   unique: true,
    //   lowercase: true
    // },

    phone: String,

    age: Number,
    height: Number,
    weight: Number,
    salary: Number,

    isActive: {
      type: Boolean,
      default: true
    },

    isVerified: {
      type: Boolean,
      default: false
    },

    // isPremium: {
    //   type: Boolean,
    //   default: false
    // },

    bio: String,
    website: String,

    birthDate: Number,

    profileImage: {
      type: String,
      default: null
    },

    // middleName: {
    //   type: String,
    //   default: null
    // },

    // roles: [String],

    skills: [String],

    // favoriteNumbers: [Number],

    // notifications: {
    //   email: Boolean,
    //   sms: Boolean,
    //   push: Boolean,
    //   marketing: Boolean
    // },

    address: {
      street: String,
      city: String,
      state: String,
      country: String,
      zipCode: String,

      // coordinates: {
      //   latitude: Number,
      //   longitude: Number
      // }
    },

    // socialLinks: {
    //   github: String,
    //   linkedin: String,
    //   twitter: String
    // },

    education: [EducationSchema],

    workExperience: [WorkExperienceSchema],

    // projects: [ProjectSchema],

    preferences: {
      theme: {
        type: String,
        enum: ["light", "dark"],
        default: "light"
      },

      language: String,
      currency: String,
      timezone: String,
      fontSize: Number
    },

    createdAt: {type:Number, required:true},

    updatedAt:{type:Number, required:true},


    // devices: [DeviceSchema],

    // bankAccounts: [BankAccountSchema],
        
    // tags: [String], 

    // metadata: {
    //   lastLoginIp: String,
    //   loginCount: {
    //     type: Number,
    //     default: 0
    //   },
    //   failedAttempts: {
    //     type: Number,
    //     default: 0
    //   },
    //   lastSeen: Date
    // },

    // loginHistory: [LoginHistorySchema],

    // flags: {
    //   deleted: {
    //     type: Boolean,
    //     default: false
    //   },
    //   blocked: {
    //     type: Boolean,
    //     default: false
    //   },
    //   twoFactorEnabled: {
    //     type: Boolean,
    //     default: false
    //   }
    // }
  },    
  {
    // timestamps: true,
    
    versionKey: false
  }
);

module.exports = mongoose.model("User", UserSchema);