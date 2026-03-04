const Teacher = require("../models/Teacher");
const Student = require("../models/Student");
const Attendance = require("../models/Attendance");
const Assignment = require("../models/Assignment");
const Class = require("../models/Class");
const Subject = require("../models/Subject");
const Announcement = require("../models/Announcement");
// const { sendMessage } = require('../config/queue');

const getDashboard = async (req, res) => {
  try {
    const teacher = await Teacher.findOne({ userId: req.user._id })
      .populate("userId")
      .populate("assignedClasses", "name section")
      .populate("assignedSubjects", "name code");

    if (!teacher) {
      return res.json({
        teacher: req.user?.name || "Teacher",
        totalStudents: 0,
        assignedClasses: 0,
        pendingEvaluations: 0,
        averageAttendance: 0,
      });
    }

    // Get unique classes
    const assignedClasses = teacher.assignedClasses?.length || 0;

    // Get total students across all assigned classes - using ObjectId
    const classIds = teacher.assignedClasses?.map((c) => c._id) || [];
    const totalStudents = await Student.countDocuments({
      class: { $in: classIds },
    });

    // Get pending assignments count
    const assignments = await Assignment.find({ teacherId: teacher._id });
    const pendingEvaluations = assignments.length;

    // Calculate average attendance
    const students = await Student.find({ class: { $in: classIds } });
    let totalAttendancePercentage = 0;

    for (const student of students) {
      const attendanceRecords = await Attendance.find({
        studentId: student._id,
      });
      const totalClasses = attendanceRecords.length;
      const presentClasses = attendanceRecords.filter(
        (r) => r.status === "present"
      ).length;
      const attendance =
        totalClasses > 0 ? (presentClasses / totalClasses) * 100 : 0;
      totalAttendancePercentage += attendance;
    }

    const averageAttendance =
      students.length > 0
        ? Math.round(totalAttendancePercentage / students.length)
        : 0;

    res.json({
      teacher: teacher.userId?.name || "Teacher",
      totalStudents,
      assignedClasses,
      pendingEvaluations,
      averageAttendance,
    });
  } catch (error) {
    console.error("Teacher dashboard error:", error);
    res.json({
      teacher: req.user?.name || "Teacher",
      totalStudents: 0,
      assignedClasses: 0,
      pendingEvaluations: 0,
      averageAttendance: 0,
    });
  }
};

const getStudentsForAttendance = async (req, res) => {
  try {
    const { classId } = req.params;
    const students = await Student.find({ class: classId }).populate(
      "userId",
      "name"
    );
    res.json(students);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const markAttendance = async (req, res) => {
  try {
    const { date, classId, subject, attendanceData } = req.body;
    
    console.log("Teacher Controller: markAttendance body:", req.body);

    // Delete existing attendance for this date, class, and subject
    await Attendance.deleteMany({ date: new Date(date), classId, subject });

    // Create new attendance records
    const attendanceRecords = attendanceData.map((record) => ({
      studentId: record.studentId,
      date: new Date(date),
      status: record.status,
      classId,
      subject,
    }));

    await Attendance.insertMany(attendanceRecords);

    res.json({ message: "Attendance marked successfully" });
  } catch (error) {
    console.error("Error marking attendance:", error);
    res.status(500).json({ message: error.message });
  }
};

const createAssignment = async (req, res) => {
  try {
    const teacher = await Teacher.findOne({ userId: req.user._id });
    const assignmentData = { ...req.body, teacherId: teacher._id };

    const assignment = await Assignment.create(assignmentData);

    res.json({ message: "Assignment created successfully", assignment });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getAssignments = async (req, res) => {
  try {
    const teacher = await Teacher.findOne({ userId: req.user._id });
    if (!teacher) {
      return res.json([]);
    }
    const assignments = await Assignment.find({ teacherId: teacher._id }).sort({
      createdAt: -1,
    });
    res.json(assignments);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getAssignedClasses = async (req, res) => {
  try {
    const teacher = await Teacher.findOne({ userId: req.user._id })
      .populate("assignedClasses", "name section")
      .populate("assignedSubjects", "name code");

    if (!teacher) {
      return res.json({ classes: [], subjects: [] });
    }

    let classes = teacher.assignedClasses || [];
    let subjects = teacher.assignedSubjects || [];

    // If no classes assigned, fetch all classes
    if (classes.length === 0) {
      classes = await Class.find({});
    }

    // If no subjects assigned, fetch all subjects
    if (subjects.length === 0) {
      subjects = await Subject.find({});
    }

    res.json({
      classes,
      subjects,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getMessages = async (req, res) => {
  try {
    // Get announcements for 'all' or 'teachers'
    const announcements = await Announcement.find({
      audience: { $in: ["all", "teachers"] },
    }).sort({ date: -1 });

    // Get current teacher to check read status
    const teacher = await Teacher.findOne({ userId: req.user._id });
    const readIds = teacher?.readAnnouncements?.map(id => id.toString()) || [];

    // Transform announcements into message format
    const messages = announcements.map((announcement) => ({
      _id: announcement._id,
      title: announcement.title,
      from: "School Administration",
      date: announcement.date,
      content: announcement.content,
      isUnread: !readIds.includes(announcement._id.toString()),
      isImportant: announcement.title.toLowerCase().includes('urgent') || announcement.content.toLowerCase().includes('urgent')
    }));

    res.json(messages);
  } catch (error) {
    console.error("Error fetching messages:", error);
    res.status(500).json({ message: error.message });
  }
};

const markMessageAsRead = async (req, res) => {
  try {
    const { id } = req.body;
    
    await Teacher.findOneAndUpdate(
      { userId: req.user._id },
      { $addToSet: { readAnnouncements: id } }
    );
    
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getDashboard,
  getStudentsForAttendance,
  markAttendance,
  createAssignment,
  getAssignments,
  getAssignedClasses,
  getMessages,
  markMessageAsRead
};
