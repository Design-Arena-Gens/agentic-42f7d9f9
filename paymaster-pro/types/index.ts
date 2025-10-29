export type UserRole = 'admin' | 'hr' | 'faculty' | 'student' | 'security' | 'parent'

export interface User {
  id: string
  name: string
  email: string
  role: UserRole
  department?: string
  employeeId?: string
  studentId?: string
  avatar?: string
}

export interface SmartLock {
  id: string
  name: string
  location: string
  status: 'online' | 'offline' | 'locked' | 'unlocked'
  lastAccessed?: Date
  accessMethod?: 'face' | 'nfc' | 'otp' | 'passkey'
  riskScore?: number
}

export interface LockEvent {
  id: string
  lockId: string
  lockName: string
  userId: string
  userName: string
  method: 'face' | 'nfc' | 'otp' | 'passkey'
  result: 'success' | 'denied'
  timestamp: Date
  riskScore: number
}

export interface Session {
  id: string
  courseName: string
  courseCode: string
  facultyId: string
  facultyName: string
  room: string
  startTime: Date
  endTime: Date
  otp?: string
  otpExpiry?: Date
  mode: 'otp' | 'qr'
  studentsPresent: number
  totalStudents: number
}

export interface Attendance {
  id: string
  sessionId: string
  studentId: string
  studentName: string
  method: 'otp' | 'qr' | 'face'
  timestamp: Date
  faceScore?: number
  geofenceOk: boolean
  status: 'present' | 'late' | 'absent'
}

export interface EmployeeAttendance {
  id: string
  userId: string
  userName: string
  date: Date
  checkIn?: Date
  checkOut?: Date
  shiftStart: Date
  shiftEnd: Date
  otMinutes: number
  status: 'present' | 'absent' | 'late' | 'half-day'
  leaveType?: string
}

export interface PayrollComponent {
  basic: number
  hra: number
  transport: number
  medical: number
  special: number
  overtime: number
  deductions: {
    tax: number
    pf: number
    insurance: number
  }
}

export interface Payroll {
  id: string
  userId: string
  userName: string
  employeeId: string
  month: string
  year: number
  components: PayrollComponent
  grossPay: number
  totalDeductions: number
  netPay: number
  status: 'draft' | 'processed' | 'paid'
  generatedDate: Date
}

export interface ChatMessage {
  id: string
  role: 'user' | 'assistant'
  content: string
  timestamp: Date
}

export interface Notification {
  id: string
  type: 'attendance' | 'payroll' | 'access' | 'alert'
  title: string
  message: string
  timestamp: Date
  read: boolean
  priority: 'low' | 'medium' | 'high'
}

export interface AnalyticsData {
  attendanceRate: number
  avgCheckInTime: string
  lateArrivals: number
  overtimeHours: number
  accessAttempts: number
  securityIncidents: number
}
