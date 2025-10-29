'use client'

import { useState } from 'react'
import { Lock, Unlock, Wifi, WifiOff, AlertCircle, CheckCircle2, Fingerprint, CreditCard, Key, Shield } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { mockSmartLocks, mockLockEvents } from '@/lib/mock-data'
import { cn } from '@/lib/utils'

export default function SmartLockPanel() {
  const [selectedLock, setSelectedLock] = useState<string | null>(null)
  const [unlocking, setUnlocking] = useState(false)

  const handleUnlock = async (lockId: string, method: string) => {
    setUnlocking(true)
    // Simulate unlock process
    await new Promise(resolve => setTimeout(resolve, 1500))
    setUnlocking(false)
    alert(`Lock unlocked successfully using ${method}!`)
  }

  const locks = mockSmartLocks
  const selectedLockData = locks.find(l => l.id === selectedLock)

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Smart Lock Management</h2>
          <p className="text-gray-500">Monitor and control IoT-enabled smart locks</p>
        </div>
        <div className="flex gap-2">
          <Badge variant="success" className="gap-1">
            <Wifi className="h-3 w-3" />
            {locks.filter(l => l.status !== 'offline').length} Online
          </Badge>
          <Badge variant="destructive" className="gap-1">
            <WifiOff className="h-3 w-3" />
            {locks.filter(l => l.status === 'offline').length} Offline
          </Badge>
        </div>
      </div>

      {/* Lock Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {locks.map((lock) => (
          <Card key={lock.id} className={cn(
            'transition-all hover:shadow-lg',
            lock.status === 'offline' && 'opacity-60'
          )}>
            <CardHeader className="pb-3">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-2">
                  <div className={cn(
                    'p-2 rounded-lg',
                    lock.status === 'locked' ? 'bg-red-100 text-red-600' :
                    lock.status === 'unlocked' ? 'bg-green-100 text-green-600' :
                    'bg-gray-100 text-gray-600'
                  )}>
                    {lock.status === 'unlocked' ? <Unlock className="h-5 w-5" /> : <Lock className="h-5 w-5" />}
                  </div>
                  <div>
                    <CardTitle className="text-lg">{lock.name}</CardTitle>
                    <CardDescription className="text-xs">{lock.location}</CardDescription>
                  </div>
                </div>
                <Badge variant={
                  lock.status === 'locked' ? 'destructive' :
                  lock.status === 'unlocked' ? 'success' :
                  'secondary'
                } className="text-xs">
                  {lock.status}
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              {lock.lastAccessed && (
                <div className="text-xs text-gray-600">
                  Last access: {new Date(lock.lastAccessed).toLocaleString()}
                </div>
              )}

              {lock.riskScore !== undefined && (
                <div className="flex items-center gap-2">
                  <div className="flex-1">
                    <div className="flex justify-between text-xs mb-1">
                      <span className="text-gray-600">Risk Score</span>
                      <span className={cn(
                        'font-semibold',
                        lock.riskScore < 30 ? 'text-green-600' :
                        lock.riskScore < 60 ? 'text-yellow-600' :
                        'text-red-600'
                      )}>
                        {lock.riskScore}/100
                      </span>
                    </div>
                    <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                      <div
                        className={cn(
                          'h-full transition-all',
                          lock.riskScore < 30 ? 'bg-green-500' :
                          lock.riskScore < 60 ? 'bg-yellow-500' :
                          'bg-red-500'
                        )}
                        style={{ width: `${lock.riskScore}%` }}
                      />
                    </div>
                  </div>
                </div>
              )}

              {lock.accessMethod && (
                <div className="flex items-center gap-1 text-xs text-gray-600">
                  <CheckCircle2 className="h-3 w-3 text-green-600" />
                  Last used: {lock.accessMethod}
                </div>
              )}

              <Dialog>
                <DialogTrigger asChild>
                  <Button
                    className="w-full"
                    variant={lock.status === 'offline' ? 'secondary' : 'default'}
                    disabled={lock.status === 'offline' || unlocking}
                    onClick={() => setSelectedLock(lock.id)}
                  >
                    <Lock className="h-4 w-4 mr-2" />
                    {lock.status === 'offline' ? 'Offline' : 'Unlock Options'}
                  </Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-md">
                  <DialogHeader>
                    <DialogTitle>Unlock {selectedLockData?.name}</DialogTitle>
                  </DialogHeader>
                  <div className="space-y-3">
                    <p className="text-sm text-gray-600">Choose authentication method:</p>

                    <Button
                      className="w-full justify-start gap-3"
                      variant="outline"
                      size="lg"
                      onClick={() => handleUnlock(lock.id, 'Face Recognition')}
                      disabled={unlocking}
                    >
                      <div className="bg-blue-100 text-blue-600 p-2 rounded">
                        <Fingerprint className="h-5 w-5" />
                      </div>
                      <div className="text-left">
                        <p className="font-semibold">Face Recognition</p>
                        <p className="text-xs text-gray-500">AI-powered liveness detection</p>
                      </div>
                    </Button>

                    <Button
                      className="w-full justify-start gap-3"
                      variant="outline"
                      size="lg"
                      onClick={() => handleUnlock(lock.id, 'NFC')}
                      disabled={unlocking}
                    >
                      <div className="bg-purple-100 text-purple-600 p-2 rounded">
                        <CreditCard className="h-5 w-5" />
                      </div>
                      <div className="text-left">
                        <p className="font-semibold">NFC Card</p>
                        <p className="text-xs text-gray-500">Tap your ID card</p>
                      </div>
                    </Button>

                    <Button
                      className="w-full justify-start gap-3"
                      variant="outline"
                      size="lg"
                      onClick={() => handleUnlock(lock.id, 'OTP')}
                      disabled={unlocking}
                    >
                      <div className="bg-green-100 text-green-600 p-2 rounded">
                        <Key className="h-5 w-5" />
                      </div>
                      <div className="text-left">
                        <p className="font-semibold">OTP Code</p>
                        <p className="text-xs text-gray-500">One-time password</p>
                      </div>
                    </Button>

                    <Button
                      className="w-full justify-start gap-3"
                      variant="outline"
                      size="lg"
                      onClick={() => handleUnlock(lock.id, 'Passkey')}
                      disabled={unlocking}
                    >
                      <div className="bg-orange-100 text-orange-600 p-2 rounded">
                        <Shield className="h-5 w-5" />
                      </div>
                      <div className="text-left">
                        <p className="font-semibold">Passkey</p>
                        <p className="text-xs text-gray-500">WebAuthn/FIDO2</p>
                      </div>
                    </Button>

                    {unlocking && (
                      <div className="flex items-center gap-2 p-3 bg-blue-50 rounded-lg">
                        <div className="animate-spin rounded-full h-4 w-4 border-2 border-blue-600 border-t-transparent" />
                        <span className="text-sm text-blue-600">Verifying...</span>
                      </div>
                    )}
                  </div>
                </DialogContent>
              </Dialog>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Recent Events */}
      <Card>
        <CardHeader>
          <CardTitle>Access Log</CardTitle>
          <CardDescription>Recent smart lock access attempts</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {mockLockEvents.map((event) => (
              <div key={event.id} className="flex items-center justify-between p-3 rounded-lg bg-gray-50">
                <div className="flex items-center gap-3">
                  <div className={cn(
                    'p-2 rounded-full',
                    event.result === 'success' ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'
                  )}>
                    {event.result === 'success' ? <CheckCircle2 className="h-4 w-4" /> : <AlertCircle className="h-4 w-4" />}
                  </div>
                  <div>
                    <p className="text-sm font-medium">{event.lockName}</p>
                    <p className="text-xs text-gray-600">{event.userName}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="text-right">
                    <div className="flex gap-1">
                      <Badge variant={event.result === 'success' ? 'success' : 'destructive'} className="text-xs">
                        {event.result}
                      </Badge>
                      <Badge variant="secondary" className="text-xs">{event.method}</Badge>
                    </div>
                    <p className="text-xs text-gray-500 mt-1">
                      {new Date(event.timestamp).toLocaleString()}
                    </p>
                  </div>
                  <div className={cn(
                    'text-xs font-semibold px-2 py-1 rounded',
                    event.riskScore < 30 ? 'bg-green-100 text-green-600' :
                    event.riskScore < 60 ? 'bg-yellow-100 text-yellow-600' :
                    'bg-red-100 text-red-600'
                  )}>
                    Risk: {event.riskScore}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
