// controllers/leadController.js
import { Lead } from '../models/Lead.js';
import { successResponse, errorResponse } from '../utils/apiResponse.js';

const buildPagination = (total, page, limit) => {
  const pages = Math.ceil(total / limit) || 1;
  return { total, page, limit, pages, hasNext: page < pages, hasPrev: page > 1 };
};

export const getLeads = async (req, res, next) => {
  try {
    const { page = 1, limit = 20, sortBy = 'createdAt', sortOrder = 'desc', status, source, search, dateFrom, dateTo } = req.query;
    const filter = { owner: req.user._id };
    if (status) filter.status = status;
    if (source) filter.source = source;
    if (search) {
      const regex = new RegExp(search, 'i');
      filter.$or = [{ name: regex }, { email: regex }, { company: regex }];
    }
    if (dateFrom || dateTo) {
      filter.createdAt = {};
      if (dateFrom) filter.createdAt.$gte = new Date(dateFrom);
      if (dateTo) filter.createdAt.$lte = new Date(dateTo);
    }
    const total = await Lead.countDocuments(filter);
    const leads = await Lead.find(filter)
      .skip((page - 1) * limit)
      .limit(Number(limit))
      .sort({ [sortBy]: sortOrder === 'asc' ? 1 : -1 })
      .select('-__v');
    const pagination = buildPagination(total, Number(page), Number(limit));
    return successResponse(res, { leads, pagination }, 'Leads fetched successfully');
  } catch (err) { next(err); }
};

export const createLead = async (req, res, next) => {
  try {
    const leadData = { ...req.body, owner: req.user._id };
    const lead = await Lead.create(leadData);
    return successResponse(res, lead, 'Lead created successfully', 201);
  } catch (err) { next(err); }
};

export const getLeadById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const lead = await Lead.findOne({ _id: id, owner: req.user._id }).select('-__v');
    if (!lead) return errorResponse(res, 'Lead not found', 404);
    return successResponse(res, lead, 'Lead fetched successfully');
  } catch (err) { next(err); }
};

export const updateLead = async (req, res, next) => {
  try {
    const { id } = req.params;
    const lead = await Lead.findOne({ _id: id, owner: req.user._id });
    if (!lead) return errorResponse(res, 'Lead not found or unauthorized', 404);
    const { owner, ...updates } = req.body;
    const updatedLead = await Lead.findByIdAndUpdate(id, updates, { new: true, runValidators: true }).select('-__v');
    return successResponse(res, updatedLead, 'Lead updated successfully');
  } catch (err) { next(err); }
};

export const deleteLead = async (req, res, next) => {
  try {
    const { id } = req.params;
    const lead = await Lead.findOne({ _id: id, owner: req.user._id });
    if (!lead) return errorResponse(res, 'Lead not found or unauthorized', 404);
    await Lead.deleteOne({ _id: id });
    return successResponse(res, null, 'Lead deleted successfully');
  } catch (err) { next(err); }
};

export const updateLeadStatus = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { status } = req.body;
    const lead = await Lead.findOneAndUpdate({ _id: id, owner: req.user._id }, { status }, { new: true, runValidators: true }).select('-__v');
    if (!lead) return errorResponse(res, 'Lead not found or unauthorized', 404);
    return successResponse(res, lead, 'Lead status updated successfully');
  } catch (err) { next(err); }
};

export const getLeadStats = async (req, res, next) => {
  try {
    const ownerId = req.user._id;
    const now = new Date();
    const startOfCurrentMonth = new Date(now.getFullYear(), now.getMonth(), 1);
    const startOfLastMonth = new Date(now.getFullYear(), now.getMonth() - 1, 1);
    const endOfLastMonth = new Date(startOfCurrentMonth - 1);

    const stats = await Lead.aggregate([
      { $match: { owner: ownerId } },
      {
        $facet: {
          totalLeads: [{ $count: 'count' }],
          statusBreakdown: [{ $group: { _id: '$status', count: { $sum: 1 } } }, { $project: { status: '$_id', count: 1, _id: 0 } }],
          sourceBreakdown: [{ $group: { _id: '$source', count: { $sum: 1 } } }, { $project: { source: '$_id', count: 1, _id: 0 } }],
          thisMonthLeads: [{ $match: { createdAt: { $gte: startOfCurrentMonth } } }, { $count: 'count' }],
          lastMonthLeads: [{ $match: { createdAt: { $gte: startOfLastMonth, $lte: endOfLastMonth } } }, { $count: 'count' }],
        },
      },
      {
        $project: {
          totalLeads: { $arrayElemAt: ['$totalLeads.count', 0] },
          statusBreakdown: '$statusBreakdown',
          sourceBreakdown: '$sourceBreakdown',
          thisMonthLeads: { $arrayElemAt: ['$thisMonthLeads.count', 0] },
          lastMonthLeads: { $arrayElemAt: ['$lastMonthLeads.count', 0] },
        },
      },
      {
        $addFields: {
          conversionRate: { $cond: [{ $eq: ['$totalLeads', 0] }, 0, { $round: [{ $multiply: [{ $divide: ['$thisMonthLeads', '$totalLeads'] }, 100] }, 1] }] },
          growthRate: { $cond: [{ $eq: ['$lastMonthLeads', 0] }, 0, { $round: [{ $multiply: [{ $divide: [{ $subtract: ['$thisMonthLeads', '$lastMonthLeads'] }, '$lastMonthLeads'] }, 100] }, 1] }] },
        },
      },
    ]);

    const result = stats[0] || {};
    result.totalLeads = result.totalLeads || 0;
    result.thisMonthLeads = result.thisMonthLeads || 0;
    result.lastMonthLeads = result.lastMonthLeads || 0;
    result.conversionRate = result.conversionRate || 0;
    result.growthRate = result.growthRate || 0;
    result.statusBreakdown = result.statusBreakdown || [];
    result.sourceBreakdown = result.sourceBreakdown || [];

    return successResponse(res, result, 'Lead statistics fetched successfully');
  } catch (err) { next(err); }
};

export const getMonthlyStats = async (req, res, next) => {
  try {
    const ownerId = req.user._id;
    const now = new Date();
    const sixMonthsAgo = new Date(now.getFullYear(), now.getMonth() - 5, 1);

    const raw = await Lead.aggregate([
      { $match: { owner: ownerId, createdAt: { $gte: sixMonthsAgo } } },
      {
        $group: {
          _id: { year: { $year: '$createdAt' }, month: { $month: '$createdAt' } },
          total: { $sum: 1 },
          won: { $sum: { $cond: [{ $eq: ['$status', 'Won'] }, 1, 0] } },
          lost: { $sum: { $cond: [{ $eq: ['$status', 'Lost'] }, 1, 0] } },
        },
      },
      {
        $project: {
          month: { $dateToString: { format: '%b %Y', date: { $dateFromParts: { year: '$_id.year', month: '$_id.month', day: 1 } } } },
          total: 1, won: 1, lost: 1,
          conversionRate: { $cond: [{ $eq: ['$total', 0] }, 0, { $round: [{ $multiply: [{ $divide: ['$won', '$total'] }, 100] }, 1] }] },
        },
      },
      { $sort: { '_id.year': 1, '_id.month': 1 } },
    ]);

    const map = {};
    raw.forEach((m) => { map[m.month] = m; });

    const result = [];
    for (let i = 5; i >= 0; i--) {
      const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
      const monthKey = d.toLocaleString('en-US', { month: 'short', year: 'numeric' });
      result.push(map[monthKey] || { month: monthKey, total: 0, won: 0, lost: 0, conversionRate: 0 });
    }
    return successResponse(res, result, 'Monthly lead statistics fetched successfully');
  } catch (err) { next(err); }
};

export const searchLeads = async (req, res, next) => {
  try {
    const { q = '', limit = 5 } = req.query;
    const regex = new RegExp(q, 'i');
    const leads = await Lead.find({ owner: req.user._id, $or: [{ name: regex }, { company: regex }, { email: regex }] })
      .limit(Number(limit))
      .select('_id name company email status');
    return successResponse(res, leads, 'Lead search results');
  } catch (err) { next(err); }
};