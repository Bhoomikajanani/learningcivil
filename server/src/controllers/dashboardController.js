import { Enrollment } from '../models/Enrollment.js';
import { asyncHandler } from '../middleware/asyncHandler.js';

export const getDashboardOverview = asyncHandler(async (req, res) => {
  const enrollments = await Enrollment.find({ user: req.user._id }).populate('course');

  const totalEnrolled = enrollments.length;
  const completedCount = enrollments.filter((item) => item.status === 'completed').length;
  const averageProgress =
    totalEnrolled > 0
      ? Math.round(enrollments.reduce((acc, curr) => acc + (curr.progress || 0), 0) / totalEnrolled)
      : 0;

  res.status(200).json({
    success: true,
    data: {
      user: req.user,
      stats: {
        totalEnrolled,
        completedCount,
        averageProgress
      },
      enrollments
    }
  });
});

