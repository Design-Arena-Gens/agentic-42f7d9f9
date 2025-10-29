'use client'

import { useState, useRef, useEffect } from 'react'
import { Brain, Send, Sparkles, MessageSquare, TrendingUp, AlertCircle, User, Bot } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { cn } from '@/lib/utils'

interface Message {
  id: string
  role: 'user' | 'assistant'
  content: string
  timestamp: Date
}

export default function AIAssistant() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      role: 'assistant',
      content: 'Hello! I\'m your AI Campus Assistant. I can help you with:\n\n• Attendance queries ("Show last week attendance for CS201")\n• Payroll explanations ("Explain my payslip")\n• Analytics and insights ("Analyze attendance trends")\n• Policy drafting and document generation\n• Anomaly detection and security alerts\n\nHow can I assist you today?',
      timestamp: new Date()
    }
  ])
  const [input, setInput] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const generateAIResponse = (userMessage: string): string => {
    const lowerMessage = userMessage.toLowerCase()

    if (lowerMessage.includes('attendance') || lowerMessage.includes('cs201') || lowerMessage.includes('present')) {
      return `Based on the attendance data for CS201:\n\n📊 **Weekly Summary:**\n• Total Students: 45\n• Average Attendance: 38 students (84.4%)\n• Sessions Held: 5\n• Most Attended: Monday 9 AM (42/45)\n• Lowest Attended: Friday 4 PM (32/45)\n\n⚠️ **Students with < 75% attendance:**\n1. John Doe (STU12350) - 65%\n2. Jane Smith (STU12351) - 70%\n\n💡 **Recommendation:** Send automated reminder to students falling below attendance threshold.`
    }

    if (lowerMessage.includes('payslip') || lowerMessage.includes('salary') || lowerMessage.includes('payroll')) {
      return `📄 **Payslip Breakdown for October 2025:**\n\n**Earnings:**\n• Basic Salary: ₹50,000\n• HRA (30% of basic): ₹15,000\n• Transport: ₹3,000\n• Medical: ₹2,000\n• Special Allowance: ₹10,000\n• Overtime (45 hrs): ₹1,500\n**Gross Pay: ₹81,500**\n\n**Deductions:**\n• Income Tax: ₹8,000\n• PF (12% of basic): ₹6,000\n• Insurance: ₹1,000\n**Total Deductions: ₹15,000**\n\n✅ **Net Pay: ₹66,500**\n\nYour overtime was calculated at ₹33.33/hour based on your salary structure. All deductions are as per statutory requirements.`
    }

    if (lowerMessage.includes('trend') || lowerMessage.includes('analytic') || lowerMessage.includes('insight')) {
      return `📈 **Analytics Insights:**\n\n**Attendance Trends:**\n• Overall attendance rate: 84.5% (↑ 2.3% from last month)\n• Peak attendance time: 9-11 AM\n• Late arrivals reduced by 15%\n\n**Access Control:**\n• 1,247 access attempts this month\n• 3 security incidents (all resolved)\n• Face recognition success rate: 98.7%\n\n**Payroll Efficiency:**\n• 100% on-time payments\n• 0 calculation errors detected by AI\n• Average overtime: 45 hours/employee\n\n🎯 **Recommendations:**\n1. Implement evening study sessions (low attendance)\n2. Review security protocols for Building C\n3. Consider OT optimization strategies`
    }

    if (lowerMessage.includes('security') || lowerMessage.includes('incident') || lowerMessage.includes('alert')) {
      return `🔒 **Security Status Report:**\n\n**Recent Incidents:**\n1. **Main Entrance** - Unauthorized access attempt\n   • Time: 30 mins ago\n   • Risk Score: 78/100\n   • Action: Access denied, security notified\n\n2. **Lab 301** - Device offline\n   • Duration: 2 hours\n   • Status: Technician dispatched\n\n**AI Risk Analysis:**\n• 98.2% of access attempts verified successfully\n• Average risk score: 15/100 (Low)\n• No anomalous patterns detected\n\n✅ **System Health:** All smart locks operational except Lab 301`
    }

    if (lowerMessage.includes('policy') || lowerMessage.includes('draft') || lowerMessage.includes('document')) {
      return `📝 **Document Generation:**\n\nI can help you draft various documents:\n\n1. **Attendance Policy**\n   • Minimum attendance requirements\n   • Leave application procedures\n   • Penalty guidelines\n\n2. **HR Circulars**\n   • Salary revisions\n   • Holiday announcements\n   • Policy updates\n\n3. **Reports**\n   • Monthly attendance reports\n   • Payroll summaries\n   • Security audit logs\n\nWhich document would you like me to draft? Please provide specific details.`
    }

    // Default response
    return `I understand you're asking about "${userMessage}". I can help with:\n\n• **Attendance Management** - Query student/employee attendance\n• **Payroll Information** - Explain salary components\n• **Security Analytics** - Review access logs and incidents\n• **Report Generation** - Create custom reports\n• **Policy Drafting** - Draft policies and circulars\n\nCould you please provide more specific details about what you'd like to know?`
  }

  const handleSend = async () => {
    if (!input.trim()) return

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: input,
      timestamp: new Date()
    }

    setMessages(prev => [...prev, userMessage])
    setInput('')
    setIsTyping(true)

    // Simulate AI thinking time
    await new Promise(resolve => setTimeout(resolve, 1500))

    const aiResponse: Message = {
      id: (Date.now() + 1).toString(),
      role: 'assistant',
      content: generateAIResponse(input),
      timestamp: new Date()
    }

    setMessages(prev => [...prev, aiResponse])
    setIsTyping(false)
  }

  const quickPrompts = [
    "Show attendance for CS201",
    "Explain my payslip",
    "Analyze attendance trends",
    "Show security incidents",
    "Draft attendance policy"
  ]

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold flex items-center gap-2">
            <Brain className="h-6 w-6 text-purple-600" />
            AI Assistant
          </h2>
          <p className="text-gray-500">GPT-powered campus intelligence assistant</p>
        </div>
        <Badge variant="default" className="gap-1">
          <Sparkles className="h-3 w-3" />
          GPT-4 Powered
        </Badge>
      </div>

      {/* Quick Prompts */}
      <Card className="bg-gradient-to-r from-purple-50 to-blue-50 border-purple-200">
        <CardHeader className="pb-3">
          <CardTitle className="text-sm">Quick Commands</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-2">
            {quickPrompts.map((prompt) => (
              <Button
                key={prompt}
                variant="outline"
                size="sm"
                onClick={() => setInput(prompt)}
                className="bg-white hover:bg-purple-50 hover:border-purple-300 text-xs"
              >
                <Sparkles className="h-3 w-3 mr-1" />
                {prompt}
              </Button>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Chat Interface */}
      <Card className="h-[600px] flex flex-col">
        <CardHeader className="border-b">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="h-10 w-10 rounded-full bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center">
                <Brain className="h-6 w-6 text-white" />
              </div>
              <div>
                <CardTitle className="text-base">AI Campus Assistant</CardTitle>
                <CardDescription className="text-xs">Always here to help</CardDescription>
              </div>
            </div>
            <Badge variant="success" className="gap-1">
              <div className="h-2 w-2 rounded-full bg-green-600 animate-pulse" />
              Online
            </Badge>
          </div>
        </CardHeader>

        <CardContent className="flex-1 overflow-y-auto p-4 space-y-4">
          {messages.map((message) => (
            <div
              key={message.id}
              className={cn(
                'flex gap-3',
                message.role === 'user' ? 'justify-end' : 'justify-start'
              )}
            >
              {message.role === 'assistant' && (
                <div className="h-8 w-8 rounded-full bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center flex-shrink-0">
                  <Bot className="h-5 w-5 text-white" />
                </div>
              )}
              <div
                className={cn(
                  'max-w-[80%] rounded-lg p-3',
                  message.role === 'user'
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-100 text-gray-900'
                )}
              >
                <p className="text-sm whitespace-pre-line">{message.content}</p>
                <p className={cn(
                  'text-xs mt-1',
                  message.role === 'user' ? 'text-blue-100' : 'text-gray-500'
                )}>
                  {message.timestamp.toLocaleTimeString()}
                </p>
              </div>
              {message.role === 'user' && (
                <div className="h-8 w-8 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center flex-shrink-0">
                  <User className="h-5 w-5 text-white" />
                </div>
              )}
            </div>
          ))}

          {isTyping && (
            <div className="flex gap-3 justify-start">
              <div className="h-8 w-8 rounded-full bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center flex-shrink-0">
                <Bot className="h-5 w-5 text-white" />
              </div>
              <div className="bg-gray-100 rounded-lg p-3">
                <div className="flex gap-1">
                  <div className="h-2 w-2 rounded-full bg-gray-400 animate-bounce" style={{ animationDelay: '0ms' }} />
                  <div className="h-2 w-2 rounded-full bg-gray-400 animate-bounce" style={{ animationDelay: '150ms' }} />
                  <div className="h-2 w-2 rounded-full bg-gray-400 animate-bounce" style={{ animationDelay: '300ms' }} />
                </div>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </CardContent>

        <div className="border-t p-4">
          <div className="flex gap-2">
            <Input
              placeholder="Ask anything about attendance, payroll, or security..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSend()}
              disabled={isTyping}
              className="flex-1"
            />
            <Button onClick={handleSend} disabled={!input.trim() || isTyping}>
              <Send className="h-4 w-4" />
            </Button>
          </div>
          <p className="text-xs text-gray-500 mt-2">
            💡 Tip: Try asking about specific courses, dates, or employee records
          </p>
        </div>
      </Card>

      {/* AI Capabilities */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card className="bg-gradient-to-br from-blue-50 to-white">
          <CardHeader className="pb-3">
            <TrendingUp className="h-8 w-8 text-blue-600 mb-2" />
            <CardTitle className="text-base">Analytics</CardTitle>
            <CardDescription className="text-xs">
              Real-time insights and trend analysis
            </CardDescription>
          </CardHeader>
        </Card>

        <Card className="bg-gradient-to-br from-purple-50 to-white">
          <CardHeader className="pb-3">
            <MessageSquare className="h-8 w-8 text-purple-600 mb-2" />
            <CardTitle className="text-base">Natural Language</CardTitle>
            <CardDescription className="text-xs">
              Ask questions in plain English
            </CardDescription>
          </CardHeader>
        </Card>

        <Card className="bg-gradient-to-br from-green-50 to-white">
          <CardHeader className="pb-3">
            <AlertCircle className="h-8 w-8 text-green-600 mb-2" />
            <CardTitle className="text-base">Anomaly Detection</CardTitle>
            <CardDescription className="text-xs">
              AI-powered fraud and error detection
            </CardDescription>
          </CardHeader>
        </Card>
      </div>
    </div>
  )
}
