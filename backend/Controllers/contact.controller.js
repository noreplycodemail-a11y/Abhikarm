import Contact from '../Models/ContactModel.js';
import { success, error } from '../Utils/apiResponse.js';

const EMAIL_REGEX =
  /^[a-zA-Z0-9]+([._%+-]?[a-zA-Z0-9]+)*@[a-zA-Z0-9]+([.-]?[a-zA-Z0-9]+)*\.[a-zA-Z]{2,10}$/;

const ALLOWED_DISCIPLINES = [
  'Architecture',
  'Interior',
  'Vastu',
  'Urban Planning',
  'Landscaping',
  'Other',
];

const validateContactPayload = (body) => {
  const errors = {};
  const data = body || {};

  const name = typeof data.name === 'string' ? data.name.trim() : '';
  const phone = typeof data.phone === 'string' ? data.phone.trim() : '';
  const email = typeof data.email === 'string' ? data.email.trim() : '';
  const location = typeof data.location === 'string' ? data.location.trim() : '';
  const discipline =
    typeof data.discipline === 'string' ? data.discipline.trim() : 'Architecture';
  const otherDiscipline =
    typeof data.otherDiscipline === 'string' ? data.otherDiscipline.trim() : '';
  const area = typeof data.area === 'string' ? data.area.trim() : '';
  const brief = typeof data.brief === 'string' ? data.brief.trim() : '';

  if (!name) {
    errors.name = 'Please enter your name.';
  } else if (name.length < 2 || !/^[a-zA-Z\s]+$/.test(name)) {
    errors.name = 'Name must contain at least 2 letters (no numbers or symbols).';
  } else if (name.length > 60) {
    errors.name = 'Name cannot exceed 60 characters.';
  }

  if (!phone) {
    errors.phone = 'Please enter your 10-digit mobile number.';
  } else if (!/^[6-9]\d{9}$/.test(phone)) {
    errors.phone = 'Enter a valid 10-digit number starting with 6, 7, 8, or 9.';
  }

  if (!email) {
    errors.email = 'Please enter your email address.';
  } else if (!EMAIL_REGEX.test(email)) {
    errors.email = 'Enter a valid email address (e.g. name@example.com).';
  } else if (email.length > 80) {
    errors.email = 'Email cannot exceed 80 characters.';
  }

  if (location && !/[a-zA-Z]{2,}/.test(location)) {
    errors.location = 'Please enter a valid city or site location.';
  } else if (location.length > 80) {
    errors.location = 'Location cannot exceed 80 characters.';
  }

  if (!ALLOWED_DISCIPLINES.includes(discipline)) {
    errors.discipline = 'Invalid discipline selected.';
  }

  if (discipline === 'Other') {
    if (!otherDiscipline) {
      errors.otherDiscipline = 'Please specify your custom discipline or scope.';
    } else if (!/[a-zA-Z]{2,}/.test(otherDiscipline)) {
      errors.otherDiscipline = 'Please enter a valid discipline or scope name.';
    } else if (otherDiscipline.length > 60) {
      errors.otherDiscipline = 'Other discipline cannot exceed 60 characters.';
    }
  }

  if (area && !/[a-zA-Z0-9]/.test(area)) {
    errors.area = 'Please enter a valid plot size or approximate area.';
  } else if (area.length > 40) {
    errors.area = 'Area cannot exceed 40 characters.';
  }

  if (brief && !/[a-zA-Z]{3,}/.test(brief)) {
    errors.brief = 'Please describe your project requirements in words.';
  } else if (brief.length > 500) {
    errors.brief = 'Brief cannot exceed 500 characters.';
  }

  const cleaned = {
    name,
    phone,
    email,
    location,
    discipline,
    otherDiscipline: discipline === 'Other' ? otherDiscipline : '',
    area,
    brief,
  };

  return { errors, cleaned };
};

/**
 * POST /api/contacts
 */
const createContact = async (req, res) => {
  try {
    const { errors, cleaned } = validateContactPayload(req.body);

    if (Object.keys(errors).length > 0) {
      return error(res, 'Validation failed.', 422, errors);
    }

    const contact = await Contact.create(cleaned);
    return success(res, contact, 'Inquiry received successfully.', 201);
  } catch (err) {
    if (err.name === 'ValidationError') {
      const errors = {};
      Object.keys(err.errors).forEach((key) => {
        errors[key] = err.errors[key].message;
      });
      return error(res, 'Validation failed.', 422, errors);
    }
    console.error('createContact error:', err);
    return error(res, 'Unable to submit inquiry. Please try again.', 500);
  }
};

/**
 * GET /api/contacts
 */
const getContacts = async (req, res) => {
  try {
    const {
      page = 1,
      limit = 10,
      search = '',
      status,
      discipline,
      sortBy = 'createdAt',
      sortOrder = 'desc',
      from,
      to,
    } = req.query;

    const parsedPage = Math.max(parseInt(page, 10) || 1, 1);
    const parsedLimit = Math.min(Math.max(parseInt(limit, 10) || 10, 1), 100);
    const skip = (parsedPage - 1) * parsedLimit;

    const filter = {};

    if (status) filter.status = status;
    if (discipline) filter.discipline = discipline;

    if (from || to) {
      const dateFilter = {};
      if (from) {
        const fromDate = new Date(from);
        if (!Number.isNaN(fromDate.getTime())) dateFilter.$gte = fromDate;
      }
      if (to) {
        const toDate = new Date(to);
        if (!Number.isNaN(toDate.getTime())) dateFilter.$lte = toDate;
      }
      if (Object.keys(dateFilter).length > 0) {
        filter.createdAt = dateFilter;
      }
    }

    if (search && search.trim()) {
      const escaped = search.trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      const regex = new RegExp(escaped, 'i');
      filter.$or = [
        { name: regex },
        { email: regex },
        { phone: regex },
        { location: regex },
        { brief: regex },
      ];
    }

    const allowedSortFields = ['createdAt', 'name', 'status', 'discipline'];
    const safeSortBy = allowedSortFields.includes(sortBy) ? sortBy : 'createdAt';
    const safeSortOrder = sortOrder === 'asc' ? 1 : -1;

    const [items, total] = await Promise.all([
      Contact.find(filter)
        .sort({ [safeSortBy]: safeSortOrder })
        .skip(skip)
        .limit(parsedLimit)
        .lean(),
      Contact.countDocuments(filter),
    ]);

    const totalPages = Math.ceil(total / parsedLimit) || 1;

    return success(res, {
      items,
      pagination: {
        total,
        page: parsedPage,
        limit: parsedLimit,
        totalPages,
        hasNextPage: parsedPage < totalPages,
        hasPrevPage: parsedPage > 1,
      },
      filters: {
        search: search.trim(),
        status: status || null,
        discipline: discipline || null,
        from: from || null,
        to: to || null,
        sortBy: safeSortBy,
        sortOrder: safeSortOrder === 1 ? 'asc' : 'desc',
      },
    });
  } catch (err) {
    console.error('getContacts error:', err);
    return error(res, 'Unable to fetch inquiries.', 500);
  }
};

/**
 * GET /api/contacts/:id
 */
const getContactById = async (req, res) => {
  try {
    const contact = await Contact.findById(req.params.id).lean();
    if (!contact) {
      return error(res, 'Inquiry not found.', 404);
    }
    return success(res, contact);
  } catch (err) {
    if (err.name === 'CastError') {
      return error(res, 'Invalid inquiry ID.', 400);
    }
    console.error('getContactById error:', err);
    return error(res, 'Unable to fetch inquiry.', 500);
  }
};

/**
 * PATCH /api/contacts/:id/status
 */
const updateContactStatus = async (req, res) => {
  try {
    const { status } = req.body || {};
    const allowed = ['new', 'contacted', 'closed'];
    if (!allowed.includes(status)) {
      return error(res, 'Invalid status value.', 400);
    }

    const contact = await Contact.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true, runValidators: true }
    ).lean();

    if (!contact) {
      return error(res, 'Inquiry not found.', 404);
    }
    return success(res, contact, 'Status updated.');
  } catch (err) {
    if (err.name === 'CastError') {
      return error(res, 'Invalid inquiry ID.', 400);
    }
    console.error('updateContactStatus error:', err);
    return error(res, 'Unable to update status.', 500);
  }
};

/**
 * DELETE /api/contacts/:id
 */
const deleteContact = async (req, res) => {
  try {
    const contact = await Contact.findByIdAndDelete(req.params.id).lean();
    if (!contact) {
      return error(res, 'Inquiry not found.', 404);
    }
    return success(res, { id: req.params.id }, 'Inquiry deleted.');
  } catch (err) {
    if (err.name === 'CastError') {
      return error(res, 'Invalid inquiry ID.', 400);
    }
    console.error('deleteContact error:', err);
    return error(res, 'Unable to delete inquiry.', 500);
  }
};

export {
  createContact,
  getContacts,
  getContactById,
  updateContactStatus,
  deleteContact,
};