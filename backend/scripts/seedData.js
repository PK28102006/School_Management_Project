require('dotenv').config();
const mongoose = require('mongoose');
const User = require('../models/User');
const Student = require('../models/Student');
const Teacher = require('../models/Teacher');
const Parent = require('../models/Parent');
const Attendance = require('../models/Attendance');
const Assignment = require('../models/Assignment');
const Admin = require('../models/Admin');

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/school_management');
    console.log('HorizonSchool Db is connected');
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
};

const seedData = async () => {
  try {
    await connectDB();
    
    await User.deleteMany({});
    await Student.deleteMany({});
    await Teacher.deleteMany({});
    await Parent.deleteMany({});
    await Attendance.deleteMany({});
    await Assignment.deleteMany({});
    await Admin.deleteMany({});

    // Create users
    const studentUser = await User.create({
      name: 'John Doe',
      email: 'student@test.com',
      password: 'password123',
      role: 'student'
    });

    const teacherUser = await User.create({
      name: 'Jane Smith',
      email: 'teacher@test.com',
      password: 'password123',
      role: 'teacher'
    });

    const parentUser = await User.create({
      name: 'Robert Johnson',
      email: 'parent@test.com',
      password: 'password123',
      role: 'parent'
    });

    const adminUser = await User.create({
      name: 'Admin User',
      email: 'admin@school.com',
      password: 'admin123',
      role: 'admin'
    });

    // Create additional students for class
    const student2User = await User.create({
      name: 'Alice Brown',
      email: 'alice@test.com',
      password: 'password123',
      role: 'student'
    });

    const student3User = await User.create({
      name: 'Bob Wilson',
      email: 'bob@test.com',
      password: 'password123',
      role: 'student'
    });

    await Admin.create({
      userId: adminUser._id,
      name: adminUser.name,
      email: adminUser.email
    });

    const verifyUsers = await User.find({});
    console.log(`VERIFICATION: Found ${verifyUsers.length} users in DB immediately after creation.`);


    console.log('Sample data created!');
    console.log('Student: student@test.com / password123');
    console.log('Teacher: teacher@test.com / password123');
    console.log('Parent: parent@test.com / password123');
    console.log('Admin: admin@school.com / admin123');
    
    process.exit(0);
  } catch (error) {
    console.error('Error:', error);
    process.exit(1);
  }
};

seedData();