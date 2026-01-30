const User = require("../models/User");
const Student = require("../models/Student");
const Teacher = require("../models/Teacher");
const Parent = require("../models/Parent");
const Class = require("../models/Class");
const Subject = require("../models/Subject");
const Announcement = require("../models/Announcement");

const getDashboard = async (req, res) => {
  try {
    const totalStudents = await Student.countDocuments();
    const totalTeachers = await Teacher.countDocuments();
    const totalParents = await Parent.countDocuments();

    res.json({
      totalStudents,
      totalTeachers,
      totalParents,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getAllStudents = async (req, res) => {
  try {
    const students = await Student.find()
      .populate("userId", "name email")
      .populate("class", "name section");
    res.json(students);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getAllTeachers = async (req, res) => {
  try {
    const teachers = await Teacher.find()
      .populate("userId", "name email")
      .populate("assignedClasses", "name section")
      .populate("assignedSubjects", "name code");
    res.json(teachers);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getAllParents = async (req, res) => {
  try {
    const parents = await Parent.find()
      .populate("userId", "name email")
      .populate({
        path: "children",
        populate: {
          path: "userId",
          select: "name email",
        },
      });
    res.json(parents);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// --- Class Management ---
const addClass = async (req, res) => {
  try {
    const { name, section } = req.body;
    const newClass = await Class.create({ name, section });
    res.status(201).json(newClass);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getClasses = async (req, res) => {
  try {
    const classes = await Class.find();
    res.json(classes);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const deleteClass = async (req, res) => {
  try {
    await Class.findByIdAndDelete(req.params.id);
    res.json({ message: "Class deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// --- Subject Management ---
const addSubject = async (req, res) => {
  try {
    const { name, code, className } = req.body;
    
    // Find all class sections with the given grade name (e.g., "10")
    // We assume the frontend sends 'className' like "10"
    // And we match it against the 'name' field in Class model
    const classes = await Class.find({ name: className });
    
    if (!classes || classes.length === 0) {
      return res.status(404).json({ message: "No classes found with that name" });
    }

    const classIds = classes.map(c => c._id);

    const newSubject = await Subject.create({ 
      name, 
      code, 
      classes: classIds 
    });
    
    res.status(201).json(newSubject);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getSubjects = async (req, res) => {
  try {
    const subjects = await Subject.find().populate("classes", "name section");
    res.json(subjects);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const deleteSubject = async (req, res) => {
  try {
    await Subject.findByIdAndDelete(req.params.id);
    res.json({ message: "Subject deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// --- Announcement Management ---
const addAnnouncement = async (req, res) => {
  try {
    const { title, content, audience } = req.body;
    const newAnnouncement = await Announcement.create({
      title,
      content,
      audience,
    });
    res.status(201).json(newAnnouncement);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getAnnouncements = async (req, res) => {
  try {
    const announcements = await Announcement.find().sort({ date: -1 });
    res.json(announcements);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const deleteAnnouncement = async (req, res) => {
  try {
    await Announcement.findByIdAndDelete(req.params.id);
    res.json({ message: "Announcement deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const deleteStudent = async (req, res) => {
  try {
    const student = await Student.findById(req.params.id);
    if (!student) {
      return res.status(404).json({ message: "Student not found" });
    }
    
    // Delete the associated User account
    await User.findByIdAndDelete(student.userId);
    // Delete the Student record
    await Student.findByIdAndDelete(req.params.id);
    
    res.json({ message: "Student deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const deleteTeacher = async (req, res) => {
  try {
    const teacher = await Teacher.findById(req.params.id);
    if (!teacher) {
      return res.status(404).json({ message: "Teacher not found" });
    }
    
    // Delete the associated User account
    await User.findByIdAndDelete(teacher.userId);
    // Delete the Teacher record
    await Teacher.findByIdAndDelete(req.params.id);
    
    res.json({ message: "Teacher deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const deleteParent = async (req, res) => {
  try {
    const parent = await Parent.findById(req.params.id);
    if (!parent) {
      return res.status(404).json({ message: "Parent not found" });
    }
    
    // Delete the associated User account
    await User.findByIdAndDelete(parent.userId);
    // Delete the Parent record
    await Parent.findByIdAndDelete(req.params.id);
    
    res.json({ message: "Parent deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const updateStudent = async (req, res) => {
  try {
    console.log("Update Student Request Body:", req.body);
    const { name, email, password, additionalData } = req.body;
    const student = await Student.findById(req.params.id);
    
    if (!student) {
      console.log("Student not found for ID:", req.params.id);
      return res.status(404).json({ message: "Student not found" });
    }

    console.log("Found Student:", student);

    // Update User details
    const user = await User.findById(student.userId);
    if (user) {
      console.log("Found User:", user);
      user.name = name || user.name;
      user.email = email || user.email;
      if (password) {
        user.password = password;
      }
      await user.save();
      console.log("User updated successfully");
    } else {
        console.log("Associated User not found for Student");
    }

    // Update Student details
    if (additionalData) {
      // Handle class update carefully
       if (additionalData.class) {
           student.class = additionalData.class;
       }
       if (additionalData.rollNumber) {
           student.rollNumber = additionalData.rollNumber;
       }
    }
    await student.save();
    console.log("Student updated successfully");

    res.json(student);
  } catch (error) {
    console.error("Update Student Error:", error);
    if (error.code === 11000) {
        return res.status(400).json({ message: "Email already exists" });
    }
    res.status(500).json({ message: error.message });
  }
};

const updateTeacher = async (req, res) => {
  try {
    console.log("Update Teacher Request Body:", req.body);
    const { name, email, password, additionalData } = req.body;
    const teacher = await Teacher.findById(req.params.id);
    
    if (!teacher) {
        console.log("Teacher not found for ID:", req.params.id);
      return res.status(404).json({ message: "Teacher not found" });
    }

    // Update User details
    const user = await User.findById(teacher.userId);
    if (user) {
      user.name = name || user.name;
      user.email = email || user.email;
      if (password) {
        user.password = password;
      }
      await user.save();
    }

    // Update Teacher details
    if (additionalData) {
      teacher.department = additionalData.department || teacher.department;
      teacher.employeeId = additionalData.employeeId || teacher.employeeId;
      teacher.assignedClasses = additionalData.assignedClasses || teacher.assignedClasses;
      teacher.assignedSubjects = additionalData.assignedSubjects || teacher.assignedSubjects;
    }
    await teacher.save();
    console.log("Teacher updated successfully");

    res.json(teacher);
  } catch (error) {
    console.error("Update Teacher Error:", error);
    if (error.code === 11000) {
        return res.status(400).json({ message: "Email already exists" });
    }
    res.status(500).json({ message: error.message });
  }
};

const updateParent = async (req, res) => {
  try {
    console.log("Update Parent Request Body:", req.body);
    const { name, email, password, additionalData } = req.body;
    const parent = await Parent.findById(req.params.id);
    
    if (!parent) {
      return res.status(404).json({ message: "Parent not found" });
    }

    // Update User details
    const user = await User.findById(parent.userId);
    if (user) {
      user.name = name || user.name;
      user.email = email || user.email;
      if (password) {
        user.password = password;
      }
      await user.save();
    }

    // Update Parent details
    if (additionalData) {
      parent.phone = additionalData.phone || parent.phone;
      parent.children = additionalData.children || parent.children;
    }
    await parent.save();
    console.log("Parent updated successfully");

    res.json(parent);
  } catch (error) {
    console.error("Update Parent Error:", error);
    if (error.code === 11000) {
        return res.status(400).json({ message: "Email already exists" });
    }
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getDashboard,
  getAllStudents,
  getAllTeachers,
  getAllParents,
  addClass,
  getClasses,
  deleteClass,
  addSubject,
  getSubjects,
  deleteSubject,
  addAnnouncement,
  getAnnouncements,
  deleteAnnouncement,
  deleteStudent,
  deleteTeacher,
  deleteParent,
  updateStudent,
  updateTeacher,
  updateParent,
};
