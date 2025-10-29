'use client'

import { useState } from 'react'
import { FileText, Download, TrendingUp, TrendingDown, DollarSign, Calendar, AlertTriangle } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { mockPayroll } from '@/lib/mock-data'
import { formatCurrency } from '@/lib/utils'

export default function PayrollPanel() {
  const [selectedPayroll, setSelectedPayroll] = useState(mockPayroll[0])

  const handleDownloadPayslip = () => {
    alert('Payslip PDF download started!')
  }

  const payroll = selectedPayroll
  const components = payroll.components

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Payroll Management</h2>
          <p className="text-gray-500">Automated payroll with attendance integration</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">
            <Calendar className="h-4 w-4 mr-2" />
            October 2025
          </Button>
          <Button onClick={handleDownloadPayslip}>
            <Download className="h-4 w-4 mr-2" />
            Download Payslip
          </Button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card className="bg-gradient-to-br from-blue-500 to-blue-600 text-white border-0">
          <CardHeader className="pb-2">
            <CardDescription className="text-blue-100">Gross Pay</CardDescription>
            <CardTitle className="text-2xl">{formatCurrency(payroll.grossPay)}</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2 text-sm text-blue-100">
              <TrendingUp className="h-4 w-4" />
              <span>Before deductions</span>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-red-500 to-red-600 text-white border-0">
          <CardHeader className="pb-2">
            <CardDescription className="text-red-100">Total Deductions</CardDescription>
            <CardTitle className="text-2xl">{formatCurrency(payroll.totalDeductions)}</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2 text-sm text-red-100">
              <TrendingDown className="h-4 w-4" />
              <span>Tax, PF & Insurance</span>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-green-500 to-green-600 text-white border-0">
          <CardHeader className="pb-2">
            <CardDescription className="text-green-100">Net Pay</CardDescription>
            <CardTitle className="text-2xl">{formatCurrency(payroll.netPay)}</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2 text-sm text-green-100">
              <DollarSign className="h-4 w-4" />
              <span>Take home amount</span>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Detailed Breakdown */}
      <div className="grid gap-6 md:grid-cols-2">
        {/* Earnings */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-green-600">
              <TrendingUp className="h-5 w-5" />
              Earnings
            </CardTitle>
            <CardDescription>Salary components and allowances</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex items-center justify-between p-3 rounded-lg bg-green-50">
              <span className="text-sm font-medium">Basic Salary</span>
              <span className="text-sm font-bold text-green-600">{formatCurrency(components.basic)}</span>
            </div>

            <div className="flex items-center justify-between p-3 rounded-lg bg-gray-50">
              <span className="text-sm font-medium">House Rent Allowance (HRA)</span>
              <span className="text-sm font-bold">{formatCurrency(components.hra)}</span>
            </div>

            <div className="flex items-center justify-between p-3 rounded-lg bg-gray-50">
              <span className="text-sm font-medium">Transport Allowance</span>
              <span className="text-sm font-bold">{formatCurrency(components.transport)}</span>
            </div>

            <div className="flex items-center justify-between p-3 rounded-lg bg-gray-50">
              <span className="text-sm font-medium">Medical Allowance</span>
              <span className="text-sm font-bold">{formatCurrency(components.medical)}</span>
            </div>

            <div className="flex items-center justify-between p-3 rounded-lg bg-gray-50">
              <span className="text-sm font-medium">Special Allowance</span>
              <span className="text-sm font-bold">{formatCurrency(components.special)}</span>
            </div>

            <div className="flex items-center justify-between p-3 rounded-lg bg-purple-50 border border-purple-200">
              <div>
                <span className="text-sm font-medium">Overtime Pay</span>
                <p className="text-xs text-gray-600">45 hours this month</p>
              </div>
              <span className="text-sm font-bold text-purple-600">{formatCurrency(components.overtime)}</span>
            </div>

            <div className="border-t pt-3 mt-3">
              <div className="flex items-center justify-between">
                <span className="font-semibold">Total Earnings</span>
                <span className="text-lg font-bold text-green-600">{formatCurrency(payroll.grossPay)}</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Deductions */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-red-600">
              <TrendingDown className="h-5 w-5" />
              Deductions
            </CardTitle>
            <CardDescription>Taxes and statutory deductions</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex items-center justify-between p-3 rounded-lg bg-red-50">
              <div>
                <span className="text-sm font-medium">Income Tax (TDS)</span>
                <p className="text-xs text-gray-600">As per tax slab</p>
              </div>
              <span className="text-sm font-bold text-red-600">-{formatCurrency(components.deductions.tax)}</span>
            </div>

            <div className="flex items-center justify-between p-3 rounded-lg bg-gray-50">
              <div>
                <span className="text-sm font-medium">Provident Fund (PF)</span>
                <p className="text-xs text-gray-600">12% of basic</p>
              </div>
              <span className="text-sm font-bold">-{formatCurrency(components.deductions.pf)}</span>
            </div>

            <div className="flex items-center justify-between p-3 rounded-lg bg-gray-50">
              <div>
                <span className="text-sm font-medium">Health Insurance</span>
                <p className="text-xs text-gray-600">Monthly premium</p>
              </div>
              <span className="text-sm font-bold">-{formatCurrency(components.deductions.insurance)}</span>
            </div>

            <div className="border-t pt-3 mt-3">
              <div className="flex items-center justify-between">
                <span className="font-semibold">Total Deductions</span>
                <span className="text-lg font-bold text-red-600">-{formatCurrency(payroll.totalDeductions)}</span>
              </div>
            </div>

            <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-4 rounded-lg border-2 border-green-200 mt-6">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-gray-600">Net Payable Amount</span>
                <Badge variant="success">
                  {payroll.status.toUpperCase()}
                </Badge>
              </div>
              <div className="text-2xl font-bold text-green-600">
                {formatCurrency(payroll.netPay)}
              </div>
              <p className="text-xs text-gray-600 mt-2">
                Generated on {new Date(payroll.generatedDate).toLocaleDateString()}
              </p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* AI Anomaly Detection */}
      <Card className="border-2 border-orange-200 bg-gradient-to-r from-orange-50 to-white">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-orange-600">
            <AlertTriangle className="h-5 w-5" />
            AI Anomaly Detection
          </CardTitle>
          <CardDescription>Automated verification of payroll calculations</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-start gap-3 p-3 rounded-lg bg-green-50 border border-green-200">
            <div className="bg-green-100 text-green-600 p-2 rounded-full">
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <div className="flex-1">
              <p className="text-sm font-semibold text-green-900">No Anomalies Detected</p>
              <p className="text-sm text-green-700 mt-1">
                All calculations verified. Attendance records match. No duplicate or suspicious entries found.
              </p>
              <div className="flex gap-2 mt-2">
                <Badge variant="success" className="text-xs">Attendance Verified</Badge>
                <Badge variant="success" className="text-xs">Calculations Valid</Badge>
                <Badge variant="success" className="text-xs">No Duplicates</Badge>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Payroll History */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FileText className="h-5 w-5" />
            Payroll History
          </CardTitle>
          <CardDescription>Past 6 months salary statements</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            {['September 2025', 'August 2025', 'July 2025', 'June 2025', 'May 2025'].map((month, idx) => (
              <div key={month} className="flex items-center justify-between p-3 rounded-lg bg-gray-50 hover:bg-gray-100 transition-colors cursor-pointer">
                <div className="flex items-center gap-3">
                  <div className="bg-blue-100 text-blue-600 p-2 rounded">
                    <FileText className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-sm font-medium">{month}</p>
                    <p className="text-xs text-gray-600">Employee ID: {payroll.employeeId}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="text-right">
                    <p className="text-sm font-bold">{formatCurrency(payroll.netPay - (idx * 500))}</p>
                    <Badge variant="success" className="text-xs">Paid</Badge>
                  </div>
                  <Button variant="ghost" size="sm">
                    <Download className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
