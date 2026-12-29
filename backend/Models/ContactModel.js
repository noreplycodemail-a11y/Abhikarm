import mongoose from 'mongoose';

const contactSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Name is required'],
      trim: true,
      minlength: [2, 'Name must be at least 2 characters'],
      maxlength: [60, 'Name cannot exceed 60 characters'],
      match: [/^[a-zA-Z\s]+$/, 'Name can contain only letters and spaces'],
    },
    phone: {
      type: String,
      required: [true, 'Phone number is required'],
      trim: true,
      match: [/^[6-9]\d{9}$/, 'Phone must be a valid 10-digit Indian mobile number'],
    },
    email: {
      type: String,
      required: [true, 'Email is required'],
      trim: true,
      lowercase: true,
      maxlength: [80, 'Email cannot exceed 80 characters'],
      match: [
        /^[a-zA-Z0-9]+([._%+-]?[a-zA-Z0-9]+)*@[a-zA-Z0-9]+([.-]?[a-zA-Z0-9]+)*\.[a-zA-Z]{2,10}$/,
        'Please provide a valid email address',
      ],
    },
    location: {
      type: String,
      trim: true,
      maxlength: [80, 'Location cannot exceed 80 characters'],
      default: '',
    },
    discipline: {
      type: String,
      required: true,
      enum: ['Architecture', 'Interior', 'Vastu', 'Urban Planning', 'Landscaping', 'Other'],
      default: 'Architecture',
    },
    otherDiscipline: {
      type: String,
      trim: true,
      maxlength: [60, 'Other discipline cannot exceed 60 characters'],
      default: '',
    },
    area: {
      type: String,
      trim: true,
      maxlength: [40, 'Area cannot exceed 40 characters'],
      default: '',
    },
    brief: {
      type: String,
      trim: true,
      maxlength: [500, 'Brief cannot exceed 500 characters'],
      default: '',
    },
    status: {
      type: String,
      enum: ['new', 'contacted', 'closed'],
      default: 'new',
    },
  },
  {
    timestamps: true,
  }
);

// Indexes for filtering/sorting/pagination
contactSchema.index({ createdAt: -1 });
contactSchema.index({ status: 1 });
contactSchema.index({ discipline: 1 });
contactSchema.index({ email: 1 });

const Contact = mongoose.model('Contact', contactSchema);

export default Contact;