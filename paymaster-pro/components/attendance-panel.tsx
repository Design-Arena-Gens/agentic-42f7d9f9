'use client'

import { useState, useEffect } from 'react'
import { Users, Clock, CheckCircle2, XCircle, QrCode, Hash, Calendar } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { mockSessions, mockAttendance, mockEmployeeAttendance } from '@/lib/mock-data'
import { cn, generateOTP } from '@/lib/utils'

export default function AttendancePanel() {
  const [otpCode, setOtpCode] = useState('')
  const [otpExpiry, setOtpExpiry] = useState(30)
  const [verifying, setVerifying] = useState(false)
  const [view, setView] = useState<'student' | 'employee'>('student')

  useEffect(() => {
    if (otpExpiry > 0) {
      const timer = setTimeout(() => setOtpExpiry(otpExpiry - 1), 1000)
      return () => clearTimeout(timer)
    } else if (otpExpiry === 0) {
      setOtpCode('')
    }
  }, [otpExpiry])

  const handleGenerateOTP = () => {
    setOtpCode(generateOTP())
    setOtpExpiry(30)
  }

  const handleVerifyAttendance = async (otp: string) => {
    setVerifying(true)
    await new Promise(resolve => setTimeout(resolve, 1000))
    setVerifying(false)
    alert('Attendance marked successfully!')
  }

  const activeSessions = mockSessions.filter(s => new Date(s.endTime) > new Date())
  const pastSessions = mockSessions.filter(s => new Date(s.endTime) <= new Date())

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Attendance Management</h2>
          <p className="text-gray-500">AI-powered attendance with OTP & geofence verification</p>
        </div>
        <div className="flex gap-2">
          <Button
            variant={view === 'student' ? 'default' : 'outline'}
            onClick={() => setView('student')}
          >
            Student Sessions
          </Button>
          <Button
            variant={view === 'employee' ? 'default' : 'outline'}
            onClick={() => setView('employee')}
          >
            Employee Attendance
          </Button>
        </div>
      </div>

      {view === 'student' ? (
        <>
          {/* Active Sessions */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold flex items-center gap-2">
              <Clock className="h-5 w-5" />
              Active Sessions ({activeSessions.length})
            </h3>

            <div className="grid gap-4 md:grid-cols-2">
              {activeSessions.map((session) => (
                <Card key={session.id} className="border-2 border-blue-200 bg-gradient-to-br from-blue-50 to-white">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div>
                        <CardTitle className="text-lg">{session.courseName}</CardTitle>
                        <CardDescription>{session.courseCode} • {session.room}</CardDescription>
                      </div>
                      <Badge variant={session.mode === 'otp' ? 'default' : 'secondary'}>
                        {session.mode.toUpperCase()}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-600">Faculty:</span>
                      <span className="font-medium">{session.facultyName}</span>
                    </div>

                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-600">Time:</span>
                      <span className="font-medium">
                        {new Date(session.startTime).toLocaleTimeString()} - {new Date(session.endTime).toLocaleTimeString()}
                      </span>
                    </div>

                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600">Attendance</span>
                        <span className="font-semibold">
                          <span className="text-green-600">{session.studentsPresent}</span>
                          <span className="text-gray-400">/{session.totalStudents}</span>
                        </span>
                      </div>
                      <div className="bg-gray-200 rounded-full h-2">
                        <div
                          className="bg-gradient-to-r from-green-500 to-emerald-500 h-2 rounded-full transition-all"
                          style={{ width: `${(session.studentsPresent / session.totalStudents) * 100}%` }}
                        />
                      </div>
                    </div>

                    {session.mode === 'otp' && (
                      <div className="bg-white rounded-lg p-4 border-2 border-dashed border-blue-300">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-sm font-medium text-gray-600">Active OTP</span>
                          {session.otpExpiry && (
                            <Badge variant="warning" className="text-xs">
                              Expires in {Math.ceil((new Date(session.otpExpiry).getTime() - Date.now()) / 1000)}s
                            </Badge>
                          )}
                        </div>
                        <div className="text-center">
                          <p className="text-3xl font-bold font-mono tracking-wider text-blue-600">
                            {session.otp || '------'}
                          </p>
                        </div>
                        <Button className="w-full mt-3" size="sm" onClick={handleGenerateOTP}>
                          <Hash className="h-4 w-4 mr-2" />
                          Regenerate OTP
                        </Button>
                      </div>
                    )}

                    <div className="flex gap-2">
                      <Dialog>
                        <DialogTrigger asChild>
                          <Button className="flex-1" variant="outline">
                            <Users className="h-4 w-4 mr-2" />
                            View Attendees
                          </Button>
                        </DialogTrigger>
                        <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
                          <DialogHeader>
                            <DialogTitle>Attendees - {session.courseName}</DialogTitle>
                          </DialogHeader>
                          <div className="space-y-2">
                            {mockAttendance.filter(a => a.sessionId === session.id).map((attendance) => (
                              <div key={attendance.id} className="flex items-center justify-between p-3 rounded-lg bg-gray-50">
                                <div className="flex items-center gap-3">
                                  <div className={cn(
                                    'h-8 w-8 rounded-full flex items-center justify-center',
                                    attendance.status === 'present' ? 'bg-green-100 text-green-600' :
                                    attendance.status === 'late' ? 'bg-yellow-100 text-yellow-600' :
                                    'bg-red-100 text-red-600'
                                  )}>
                                    {attendance.status === 'present' ? '✓' : '!'}
                                  </div>
                                  <div>
                                    <p className="text-sm font-medium">{attendance.studentName}</p>
                                    <p className="text-xs text-gray-600">{attendance.studentId}</p>
                                  </div>
                                </div>
                                <div className="text-right">
                                  <Badge variant={attendance.status === 'present' ? 'success' : 'warning'} className="text-xs">
                                    {attendance.status}
                                  </Badge>
                                  <p className="text-xs text-gray-500 mt-1">
                                    {new Date(attendance.timestamp).toLocaleTimeString()}
                                  </p>
                                </div>
                              </div>
                            ))}
                          </div>
                        </DialogContent>
                      </Dialog>
                      <Button className="flex-1">
                        <QrCode className="h-4 w-4 mr-2" />
                        Show QR
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Student Verification Demo */}
          <Card className="bg-gradient-to-br from-purple-50 to-white border-2 border-purple-200">
            <CardHeader>
              <CardTitle>Student: Mark Attendance</CardTitle>
              <CardDescription>Enter the OTP displayed by your faculty</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">Enter OTP</label>
                <Input
                  type="text"
                  placeholder="000000"
                  maxLength={6}
                  className="text-center text-2xl font-mono tracking-wider"
                  disabled={verifying}
                />
              </div>

              <div className="flex items-start gap-2 p-3 bg-blue-50 rounded-lg">
                <CheckCircle2 className="h-5 w-5 text-blue-600 mt-0.5" />
                <div className="text-sm text-blue-900">
                  <p className="font-semibold">Geofence & Liveness Check Active</p>
                  <p className="text-xs text-blue-700 mt-1">
                    Make sure you're in the classroom and ready for facial verification
                  </p>
                </div>
              </div>

              <Button
                className="w-full"
                size="lg"
                onClick={() => handleVerifyAttendance('123456')}
                disabled={verifying}
              >
                {verifying ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent mr-2" />
                    Verifying...
                  </>
                ) : (
                  <>
                    <CheckCircle2 className="h-4 w-4 mr-2" />
                    Mark Present
                  </>
                )}
              </Button>
            </CardContent>
          </Card>

          {/* Past Sessions */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calendar className="h-5 w-5" />
                Past Sessions
              </CardTitle>
              <CardDescription>Historical attendance records</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {pastSessions.map((session) => (
                  <div key={session.id} className="flex items-center justify-between p-3 rounded-lg bg-gray-50">
                    <div>
                      <p className="text-sm font-medium">{session.courseName}</p>
                      <p className="text-xs text-gray-600">{session.courseCode} • {new Date(session.startTime).toLocaleDateString()}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-semibold">
                        {session.studentsPresent}/{session.totalStudents}
                      </p>
                      <p className="text-xs text-gray-500">
                        {Math.round((session.studentsPresent / session.totalStudents) * 100)}% present
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </>
      ) : (
        // Employee Attendance View
        <div className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Today's Attendance</CardTitle>
              <CardDescription>{new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {mockEmployeeAttendance.map((attendance) => (
                  <div key={attendance.id} className="flex items-center justify-between p-4 rounded-lg bg-gradient-to-r from-blue-50 to-purple-50 border border-blue-100">
                    <div className="flex items-center gap-3">
                      <div className={cn(
                        'p-2 rounded-full',
                        attendance.status === 'present' ? 'bg-green-100 text-green-600' :
                        attendance.status === 'late' ? 'bg-yellow-100 text-yellow-600' :
                        'bg-red-100 text-red-600'
                      )}>
                        <Clock className="h-5 w-5" />
                      </div>
                      <div>
                        <p className="font-medium">{attendance.userName}</p>
                        <p className="text-sm text-gray-600">{attendance.userId}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="flex gap-2 mb-1">
                        {attendance.checkIn && (
                          <Badge variant="success" className="text-xs">
                            In: {new Date(attendance.checkIn).toLocaleTimeString()}
                          </Badge>
                        )}
                        {attendance.checkOut && (
                          <Badge variant="secondary" className="text-xs">
                            Out: {new Date(attendance.checkOut).toLocaleTimeString()}
                          </Badge>
                        )}
                      </div>
                      {attendance.otMinutes > 0 && (
                        <p className="text-xs text-purple-600 font-semibold">
                          +{attendance.otMinutes} min OT
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <div className="grid gap-4 md:grid-cols-3">
            <Card className="bg-gradient-to-br from-green-50 to-white">
              <CardHeader className="pb-3">
                <CardDescription>Present Today</CardDescription>
                <CardTitle className="text-3xl">
                  {mockEmployeeAttendance.filter(a => a.status === 'present' || a.status === 'late').length}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <CheckCircle2 className="h-6 w-6 text-green-600" />
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-yellow-50 to-white">
              <CardHeader className="pb-3">
                <CardDescription>Late Arrivals</CardDescription>
                <CardTitle className="text-3xl">
                  {mockEmployeeAttendance.filter(a => a.status === 'late').length}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <Clock className="h-6 w-6 text-yellow-600" />
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-purple-50 to-white">
              <CardHeader className="pb-3">
                <CardDescription>Total OT (Today)</CardDescription>
                <CardTitle className="text-3xl">
                  {mockEmployeeAttendance.reduce((sum, a) => sum + a.otMinutes, 0)} min
                </CardTitle>
              </CardHeader>
              <CardContent>
                <Clock className="h-6 w-6 text-purple-600" />
              </CardContent>
            </Card>
          </div>
        </div>
      )}
    </div>
  )
}
