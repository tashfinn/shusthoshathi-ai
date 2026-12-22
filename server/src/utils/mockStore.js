// In-memory fallback repository when MongoDB connection is not configured or offline.
// Ensures 100% operational functionality for demo, evaluation, and offline development.

import bcrypt from 'bcryptjs';

class MockStore {
  constructor() {
    this.users = [];
    this.families = [];
    this.familyMembers = [];
    this.medicines = [];
    this.medicineReminders = [];
    this.appointments = [];
    this.emergencyContacts = [];
    this.chatConversations = [];
    // Seeding hashes the demo password asynchronously; requests must wait for it
    // (on a serverless cold start the first login can otherwise arrive before the demo user exists).
    this.ready = this.initDefaultDemoData();
  }

  async initDefaultDemoData() {
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash('DemoUser123!', salt);

    const demoUserId = 'demo-user-101';
    const demoFamilyId = 'demo-family-101';

    // Demo User
    const demoUser = {
      _id: demoUserId,
      name: 'Miftahul Islam Tashfin',
      email: 'demo@shusthoshathi.ai',
      password: hashedPassword,
      phone: '+8801712345678',
      role: 'user',
      preferredLanguage: 'bn',
      familyId: demoFamilyId,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    this.users.push(demoUser);

    // Demo Family
    this.families.push({
      _id: demoFamilyId,
      name: 'Islam Family Health Group',
      primaryUserId: demoUserId,
      members: ['member-1', 'member-2', 'member-3'],
      inviteCode: 'SHUSTHO-789',
      createdAt: new Date(),
      updatedAt: new Date(),
    });

    // Demo Family Members
    this.familyMembers.push(
      {
        _id: 'member-1',
        familyId: demoFamilyId,
        userId: demoUserId,
        name: 'Miftahul Islam Tashfin (Self)',
        relationship: 'Self',
        age: 23,
        gender: 'male',
        bloodGroup: 'B+',
        allergies: ['Dust', 'Pollen'],
        chronicConditions: [],
        emergencyNotes: 'No major chronic conditions. Seasonal allergic rhinitis.',
        isPrimary: true,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        _id: 'member-2',
        familyId: demoFamilyId,
        userId: demoUserId,
        name: 'Rafiqul Islam',
        relationship: 'Father',
        age: 62,
        gender: 'male',
        bloodGroup: 'O+',
        allergies: ['Penicillin'],
        chronicConditions: ['Type 2 Diabetes', 'Hypertension'],
        emergencyNotes: 'Monitor fasting blood sugar daily. Takes Metformin and Losartan.',
        isPrimary: false,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        _id: 'member-3',
        familyId: demoFamilyId,
        userId: demoUserId,
        name: 'Nasima Begum',
        relationship: 'Mother',
        age: 56,
        gender: 'female',
        bloodGroup: 'A+',
        allergies: [],
        chronicConditions: ['Osteoarthritis'],
        emergencyNotes: 'Requires calcium supplement and periodic knee joint therapy.',
        isPrimary: false,
        createdAt: new Date(),
        updatedAt: new Date(),
      }
    );

    // Demo Medicines
    this.medicines.push(
      {
        _id: 'med-1',
        userId: demoUserId,
        familyMemberId: 'member-2',
        name: 'Metformin 500mg',
        genericName: 'Metformin Hydrochloride',
        dosage: '1 tablet (500mg)',
        frequency: 'Twice daily (1-0-1)',
        timing: 'after_meal',
        reminderTimes: ['08:30', '20:30'],
        startDate: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000),
        status: 'active',
        instructions: 'Take after breakfast and dinner with water.',
        prescribingDoctor: 'Dr. A. K. Azad (Endocrinologist)',
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        _id: 'med-2',
        userId: demoUserId,
        familyMemberId: 'member-2',
        name: 'Losartan Potassium 50mg',
        genericName: 'Losartan Potassium',
        dosage: '1 tablet (50mg)',
        frequency: 'Once daily (0-0-1)',
        timing: 'after_meal',
        reminderTimes: ['21:00'],
        startDate: new Date(Date.now() - 60 * 24 * 60 * 60 * 1000),
        status: 'active',
        instructions: 'Take every night after dinner.',
        prescribingDoctor: 'Dr. Mahbubul Alam (Cardiologist)',
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        _id: 'med-3',
        userId: demoUserId,
        familyMemberId: 'member-1',
        name: 'Fexo 120mg',
        genericName: 'Fexofenadine HCl',
        dosage: '1 tablet (120mg)',
        frequency: 'Once daily as needed',
        timing: 'after_meal',
        reminderTimes: ['22:00'],
        startDate: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
        status: 'active',
        instructions: 'Take when allergy symptoms appear.',
        prescribingDoctor: 'Dr. Samina Khan (General Physician)',
        createdAt: new Date(),
        updatedAt: new Date(),
      }
    );

    // Demo Appointments
    this.appointments.push(
      {
        _id: 'app-1',
        userId: demoUserId,
        familyMemberId: 'member-2',
        doctorName: 'Prof. Dr. Mahbubul Alam',
        specialization: 'Cardiologist',
        hospitalOrClinic: 'Popular Diagnostic Centre, Dhanmondi, Dhaka',
        contactNumber: '+8809613787801',
        appointmentDate: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000),
        appointmentTime: '18:30',
        status: 'scheduled',
        reasonForVisit: 'Quarterly blood pressure checkup and ECG review',
        preparationNotes: 'Bring previous prescription and latest lipid profile reports.',
        consultationFee: 1500,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        _id: 'app-2',
        userId: demoUserId,
        familyMemberId: 'member-3',
        doctorName: 'Dr. Shahana Akhter',
        specialization: 'Orthopedics & Joint Specialist',
        hospitalOrClinic: 'Square Hospital, Panthapath, Dhaka',
        contactNumber: '+8801713377775',
        appointmentDate: new Date(Date.now() + 8 * 24 * 60 * 60 * 1000),
        appointmentTime: '16:00',
        status: 'scheduled',
        reasonForVisit: 'Knee joint pain consultation and physiotherapy advice',
        preparationNotes: 'Carry latest bilateral knee X-ray film.',
        consultationFee: 2000,
        createdAt: new Date(),
        updatedAt: new Date(),
      }
    );

    // Demo Emergency Contacts
    this.emergencyContacts.push(
      {
        _id: 'ec-1',
        userId: demoUserId,
        name: 'National Emergency Service (999)',
        relationship: 'Government Hotline',
        phoneNumber: '999',
        hospitalOrService: 'Police, Fire Service & Ambulance',
        address: 'Nationwide 24/7 Toll-Free',
        isPriority: true,
        isNationalService: true,
        createdAt: new Date(),
      },
      {
        _id: 'ec-2',
        userId: demoUserId,
        name: 'Shastho Batayon (16263)',
        relationship: 'National Health Helpline',
        phoneNumber: '16263',
        hospitalOrService: 'Ministry of Health and Family Welfare (DGHS)',
        address: 'Toll-free 24/7 Telemedicine & Doctor Advice',
        isPriority: true,
        isNationalService: true,
        createdAt: new Date(),
      },
      {
        _id: 'ec-3',
        userId: demoUserId,
        name: 'Dr. Samina Khan (Family Physician)',
        relationship: 'Family Doctor',
        phoneNumber: '+8801819988776',
        hospitalOrService: 'Al-Manar Hospital, Lalmatia',
        address: 'Block-D, Lalmatia, Dhaka',
        isPriority: true,
        isNationalService: false,
        createdAt: new Date(),
      }
    );
  }
}

export const mockStore = new MockStore();

