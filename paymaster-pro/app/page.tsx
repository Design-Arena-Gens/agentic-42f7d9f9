'use client'

import { useState } from 'react'
import { Shield, Lock, Users, Brain, FileText, BarChart3, Bell, Clock, CheckCircle2, AlertTriangle } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { mockUser, mockSmartLocks, mockLockEvents, mockSessions, mockEmployeeAttendance, mockPayroll, mockNotifications, mockAnalytics } from '@/lib/mock-data'
import { cn, formatCurrency } from '@/lib/utils'
import SmartLockPanel from '@/components/smart-lock-panel'
import AttendancePanel from '@/components/attendance-panel'
import PayrollPanel from '@/components/payroll-panel'
import AIAssistant from '@/components/ai-assistant'

export default function Home() {
  const [activeTab, setActiveTab] = useState('overview')
  const user = mockUser

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Header */}
      <header className="border-b bg-white/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="bg-gradient-to-br from-blue-600 to-purple-600 p-2 rounded-lg">
                <Shield className="h-6 w-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  PayMaster Pro
                </h1>
                <p className="text-xs text-gray-500">Smart Campus Suite</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="relative">
                <Bell className="h-5 w-5 text-gray-600 cursor-pointer" />
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-4 w-4 flex items-center justify-center">
                  {mockNotifications.filter(n => !n.read).length}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <div className="h-8 w-8 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center text-white font-semibold text-sm">
                  {user.name.split(' ').map(n => n[0]).join('')}
                </div>
                <div className="hidden md:block">
                  <p className="text-sm font-medium">{user.name}</p>
                  <p className="text-xs text-gray-500 capitalize">{user.role}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="bg-white/80 backdrop-blur-sm p-1">
            <TabsTrigger value="overview" className="gap-2">
              <BarChart3 className="h-4 w-4" />
              Overview
            </TabsTrigger>
            <TabsTrigger value="smart-locks" className="gap-2">
              <Lock className="h-4 w-4" />
              Smart Locks
            </TabsTrigger>
            <TabsTrigger value="attendance" className="gap-2">
              <Users className="h-4 w-4" />
              Attendance
            </TabsTrigger>
            <TabsTrigger value="payroll" className="gap-2">
              <FileText className="h-4 w-4" />
              Payroll
            </TabsTrigger>
            <TabsTrigger value="ai-assistant" className="gap-2">
              <Brain className="h-4 w-4" />
              AI Assistant
            </TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            {/* Quick Stats */}
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              <Card className="bg-gradient-to-br from-blue-500 to-blue-600 text-white border-0">
                <CardHeader className="pb-2">
                  <CardDescription className="text-blue-100">Attendance Rate</CardDescription>
                  <CardTitle className="text-3xl">{mockAnalytics.attendanceRate}%</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center gap-2 text-sm text-blue-100">
                    <CheckCircle2 className="h-4 w-4" />
                    <span>This month</span>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-purple-500 to-purple-600 text-white border-0">
                <CardHeader className="pb-2">
                  <CardDescription className="text-purple-100">Access Attempts</CardDescription>
                  <CardTitle className="text-3xl">{mockAnalytics.accessAttempts}</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center gap-2 text-sm text-purple-100">
                    <Lock className="h-4 w-4" />
                    <span>Last 30 days</span>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-green-500 to-green-600 text-white border-0">
                <CardHeader className="pb-2">
                  <CardDescription className="text-green-100">Overtime Hours</CardDescription>
                  <CardTitle className="text-3xl">{mockAnalytics.overtimeHours}h</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center gap-2 text-sm text-green-100">
                    <Clock className="h-4 w-4" />
                    <span>This month</span>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-orange-500 to-orange-600 text-white border-0">
                <CardHeader className="pb-2">
                  <CardDescription className="text-orange-100">Security Incidents</CardDescription>
                  <CardTitle className="text-3xl">{mockAnalytics.securityIncidents}</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center gap-2 text-sm text-orange-100">
                    <AlertTriangle className="h-4 w-4" />
                    <span>Requires attention</span>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Recent Activity */}
            <div className="grid gap-6 md:grid-cols-2">
              {/* Recent Lock Events */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Lock className="h-5 w-5" />
                    Recent Access Events
                  </CardTitle>
                  <CardDescription>Latest smart lock activities</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {mockLockEvents.slice(0, 4).map((event) => (
                    <div key={event.id} className="flex items-start gap-3 p-3 rounded-lg bg-gray-50">
                      <div className={cn(
                        'h-10 w-10 rounded-full flex items-center justify-center',
                        event.result === 'success' ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'
                      )}>
                        <Lock className="h-5 w-5" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium">{event.lockName}</p>
                        <p className="text-xs text-gray-600">{event.userName}</p>
                        <div className="flex items-center gap-2 mt-1">
                          <Badge variant={event.result === 'success' ? 'success' : 'destructive'} className="text-xs">
                            {event.result}
                          </Badge>
                          <Badge variant="secondary" className="text-xs">{event.method}</Badge>
                          <span className="text-xs text-gray-500">
                            {new Date(event.timestamp).toLocaleTimeString()}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>

              {/* Active Sessions */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Users className="h-5 w-5" />
                    Active Sessions
                  </CardTitle>
                  <CardDescription>Current classroom attendance</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {mockSessions.filter(s => new Date(s.endTime) > new Date()).map((session) => (
                    <div key={session.id} className="p-4 rounded-lg bg-gradient-to-br from-blue-50 to-purple-50 border border-blue-100">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <p className="font-semibold">{session.courseName}</p>
                          <p className="text-sm text-gray-600">{session.courseCode} • {session.room}</p>
                        </div>
                        <Badge variant={session.mode === 'otp' ? 'default' : 'secondary'}>
                          {session.mode.toUpperCase()}
                        </Badge>
                      </div>
                      <div className="flex items-center justify-between mt-3">
                        <div className="text-sm">
                          <span className="font-semibold text-green-600">{session.studentsPresent}</span>
                          <span className="text-gray-500">/{session.totalStudents} present</span>
                        </div>
                        {session.otp && (
                          <div className="bg-white px-3 py-1 rounded font-mono font-bold text-lg">
                            {session.otp}
                          </div>
                        )}
                      </div>
                      <div className="mt-2 bg-gray-200 rounded-full h-2">
                        <div
                          className="bg-gradient-to-r from-blue-500 to-purple-500 h-2 rounded-full transition-all"
                          style={{ width: `${(session.studentsPresent / session.totalStudents) * 100}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>

            {/* Notifications */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Bell className="h-5 w-5" />
                  Recent Notifications
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {mockNotifications.slice(0, 5).map((notif) => (
                  <div key={notif.id} className={cn(
                    'flex items-start gap-3 p-3 rounded-lg transition-colors',
                    notif.read ? 'bg-gray-50' : 'bg-blue-50 border border-blue-200'
                  )}>
                    <div className={cn(
                      'h-8 w-8 rounded-full flex items-center justify-center',
                      notif.priority === 'high' ? 'bg-red-100 text-red-600' :
                      notif.priority === 'medium' ? 'bg-yellow-100 text-yellow-600' :
                      'bg-gray-100 text-gray-600'
                    )}>
                      <Bell className="h-4 w-4" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-start justify-between">
                        <p className="text-sm font-medium">{notif.title}</p>
                        <span className="text-xs text-gray-500">
                          {new Date(notif.timestamp).toLocaleTimeString()}
                        </span>
                      </div>
                      <p className="text-sm text-gray-600 mt-1">{notif.message}</p>
                      <Badge variant={notif.type === 'access' ? 'destructive' : 'secondary'} className="mt-2 text-xs">
                        {notif.type}
                      </Badge>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="smart-locks">
            <SmartLockPanel />
          </TabsContent>

          <TabsContent value="attendance">
            <AttendancePanel />
          </TabsContent>

          <TabsContent value="payroll">
            <PayrollPanel />
          </TabsContent>

          <TabsContent value="ai-assistant">
            <AIAssistant />
          </TabsContent>
        </Tabs>
      </main>

      {/* Footer */}
      <footer className="border-t bg-white/80 backdrop-blur-sm mt-12">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm text-gray-600">
              © 2025 PayMaster Pro. Smart Campus Access & AI Attendance System.
            </p>
            <div className="flex items-center gap-4 text-sm text-gray-600">
              <span>Powered by AI & IoT</span>
              <span>•</span>
              <span>Built for Innovation</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
