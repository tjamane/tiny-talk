"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { CalendarIcon, Clock, CheckCircle, AlertCircle } from "lucide-react"
import { format } from "date-fns"
import { cn } from "@/lib/utils"

export default function BookPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    sessionType: "",
    date: undefined as Date | undefined,
    time: "",
    concerns: "",
    previousTherapy: "",
    emergencyContact: "",
  })

  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle")

  const timeSlots = ["9:00 AM", "10:00 AM", "11:00 AM", "1:00 PM", "2:00 PM", "3:00 PM", "4:00 PM", "5:00 PM"]

  const sessionTypes = [
    { value: "individual", label: "Individual Therapy (45-50 min)" },
    { value: "family", label: "Family Therapy (60 min)" },
    { value: "group", label: "Group Therapy (60 min)" },
    { value: "consultation", label: "Initial Consultation (15 min - Free)" },
  ]

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      // Using Formspree for form submission
      const response = await fetch("https://formspree.io/f/your-form-id", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          sessionType: formData.sessionType,
          preferredDate: formData.date ? format(formData.date, "PPP") : "",
          preferredTime: formData.time,
          concerns: formData.concerns,
          previousTherapy: formData.previousTherapy,
          emergencyContact: formData.emergencyContact,
          subject: "New Therapy Session Booking Request",
        }),
      })

      if (response.ok) {
        setSubmitStatus("success")
        // Reset form
        setFormData({
          name: "",
          email: "",
          phone: "",
          sessionType: "",
          date: undefined,
          time: "",
          concerns: "",
          previousTherapy: "",
          emergencyContact: "",
        })
      } else {
        setSubmitStatus("error")
      }
    } catch (error) {
      setSubmitStatus("error")
    } finally {
      setIsSubmitting(false)
    }
  }

  const updateFormData = (field: string, value: any) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  if (submitStatus === "success") {
    return (
      <div className="min-h-screen">
        <Navigation />
        <section className="py-20">
          <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <div className="animate-fade-in">
              <div className="bg-green-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle className="h-10 w-10 text-green-600" />
              </div>
              <h1 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">Booking Request Submitted!</h1>
              <p className="text-lg text-muted-foreground mb-8">
                Thank you for your booking request. Jonna will review your information and contact you within 24 hours
                to confirm your appointment and discuss next steps.
              </p>
              <div className="bg-muted/50 rounded-lg p-6 mb-8">
                <h3 className="font-semibold text-foreground mb-2">What happens next?</h3>
                <ul className="text-left text-muted-foreground space-y-2">
                  <li>• You'll receive a confirmation email shortly</li>
                  <li>• Jonna will call you within 24 hours</li>
                  <li>• We'll confirm your appointment time</li>
                  <li>• You'll receive intake forms to complete</li>
                </ul>
              </div>
              <Button
                onClick={() => setSubmitStatus("idle")}
                variant="outline"
                size="lg"
                className="text-lg px-8 py-3 bg-transparent mr-4"
              >
                Book Another Session
              </Button>
              <Button
                asChild
                size="lg"
                className="bg-primary hover:bg-primary/90 text-primary-foreground text-lg px-8 py-3"
              >
                <a href="/">Return Home</a>
              </Button>
            </div>
          </div>
        </section>
        <Footer />
      </div>
    )
  }

  return (
    <div className="min-h-screen">
      <Navigation />

      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-background to-accent/20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="animate-fade-in">
            <h1 className="text-4xl lg:text-5xl font-bold text-foreground mb-6 leading-tight">
              Book Your <span className="text-primary">Therapy Session</span>
            </h1>
            <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto leading-relaxed">
              Take the first step towards positive change. Schedule your appointment with Jonna and begin your journey
              to better mental health.
            </p>
          </div>
        </div>
      </section>

      {/* Booking Form */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Form */}
            <div className="lg:col-span-2">
              <Card className="animate-slide-up">
                <CardHeader>
                  <CardTitle className="text-2xl font-semibold text-foreground">Session Booking Form</CardTitle>
                  <p className="text-muted-foreground">
                    Please fill out the form below and we'll contact you within 24 hours to confirm your appointment.
                  </p>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Personal Information */}
                    <div className="space-y-4">
                      <h3 className="text-lg font-semibold text-foreground">Personal Information</h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <Label htmlFor="name">Full Name *</Label>
                          <Input
                            id="name"
                            type="text"
                            value={formData.name}
                            onChange={(e) => updateFormData("name", e.target.value)}
                            required
                            className="mt-1"
                            placeholder="Enter your full name"
                          />
                        </div>
                        <div>
                          <Label htmlFor="email">Email Address *</Label>
                          <Input
                            id="email"
                            type="email"
                            value={formData.email}
                            onChange={(e) => updateFormData("email", e.target.value)}
                            required
                            className="mt-1"
                            placeholder="your.email@example.com"
                          />
                        </div>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <Label htmlFor="phone">Phone Number *</Label>
                          <Input
                            id="phone"
                            type="tel"
                            value={formData.phone}
                            onChange={(e) => updateFormData("phone", e.target.value)}
                            required
                            className="mt-1"
                            placeholder="(555) 123-4567"
                          />
                        </div>
                        <div>
                          <Label htmlFor="emergency">Emergency Contact</Label>
                          <Input
                            id="emergency"
                            type="text"
                            value={formData.emergencyContact}
                            onChange={(e) => updateFormData("emergencyContact", e.target.value)}
                            className="mt-1"
                            placeholder="Name and phone number"
                          />
                        </div>
                      </div>
                    </div>

                    {/* Session Details */}
                    <div className="space-y-4">
                      <h3 className="text-lg font-semibold text-foreground">Session Details</h3>
                      <div>
                        <Label htmlFor="sessionType">Session Type *</Label>
                        <Select
                          value={formData.sessionType}
                          onValueChange={(value) => updateFormData("sessionType", value)}
                        >
                          <SelectTrigger className="mt-1">
                            <SelectValue placeholder="Select session type" />
                          </SelectTrigger>
                          <SelectContent>
                            {sessionTypes.map((type) => (
                              <SelectItem key={type.value} value={type.value}>
                                {type.label}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <Label>Preferred Date *</Label>
                          <Popover>
                            <PopoverTrigger asChild>
                              <Button
                                variant="outline"
                                className={cn(
                                  "w-full mt-1 justify-start text-left font-normal",
                                  !formData.date && "text-muted-foreground",
                                )}
                              >
                                <CalendarIcon className="mr-2 h-4 w-4" />
                                {formData.date ? format(formData.date, "PPP") : "Pick a date"}
                              </Button>
                            </PopoverTrigger>
                            <PopoverContent className="w-auto p-0">
                              <Calendar
                                mode="single"
                                selected={formData.date}
                                onSelect={(date) => updateFormData("date", date)}
                                disabled={(date) => date < new Date() || date.getDay() === 0 || date.getDay() === 6}
                                initialFocus
                              />
                            </PopoverContent>
                          </Popover>
                        </div>
                        <div>
                          <Label htmlFor="time">Preferred Time *</Label>
                          <Select value={formData.time} onValueChange={(value) => updateFormData("time", value)}>
                            <SelectTrigger className="mt-1">
                              <SelectValue placeholder="Select time" />
                            </SelectTrigger>
                            <SelectContent>
                              {timeSlots.map((time) => (
                                <SelectItem key={time} value={time}>
                                  {time}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>
                      </div>
                    </div>

                    {/* Additional Information */}
                    <div className="space-y-4">
                      <h3 className="text-lg font-semibold text-foreground">Additional Information</h3>
                      <div>
                        <Label htmlFor="concerns">Primary Concerns or Goals</Label>
                        <Textarea
                          id="concerns"
                          value={formData.concerns}
                          onChange={(e) => updateFormData("concerns", e.target.value)}
                          className="mt-1"
                          rows={4}
                          placeholder="Please describe what you'd like to work on in therapy..."
                        />
                      </div>
                      <div>
                        <Label htmlFor="previousTherapy">Previous Therapy Experience</Label>
                        <Textarea
                          id="previousTherapy"
                          value={formData.previousTherapy}
                          onChange={(e) => updateFormData("previousTherapy", e.target.value)}
                          className="mt-1"
                          rows={3}
                          placeholder="Have you or your child been in therapy before? If so, please share briefly about that experience..."
                        />
                      </div>
                    </div>

                    {submitStatus === "error" && (
                      <div className="bg-red-50 border border-red-200 rounded-lg p-4 flex items-center space-x-3">
                        <AlertCircle className="h-5 w-5 text-red-600 flex-shrink-0" />
                        <p className="text-red-700">
                          There was an error submitting your booking request. Please try again or call us directly.
                        </p>
                      </div>
                    )}

                    <Button
                      type="submit"
                      disabled={isSubmitting}
                      size="lg"
                      className="w-full bg-primary hover:bg-primary/90 text-primary-foreground text-lg py-3"
                    >
                      {isSubmitting ? "Submitting..." : "Submit Booking Request"}
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Contact Info */}
              <Card className="animate-slide-up" style={{ animationDelay: "0.1s" }}>
                <CardHeader>
                  <CardTitle className="text-xl font-semibold text-foreground">Contact Information</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <div className="bg-primary/10 p-2 rounded-full">
                      <Clock className="h-4 w-4 text-primary" />
                    </div>
                    <div>
                      <p className="font-medium text-foreground">Office Hours</p>
                      <p className="text-sm text-muted-foreground">Mon-Fri: 9AM-6PM</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="bg-secondary/10 p-2 rounded-full">
                      <CalendarIcon className="h-4 w-4 text-secondary" />
                    </div>
                    <div>
                      <p className="font-medium text-foreground">Response Time</p>
                      <p className="text-sm text-muted-foreground">Within 24 hours</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* What to Expect */}
              <Card className="animate-slide-up" style={{ animationDelay: "0.2s" }}>
                <CardHeader>
                  <CardTitle className="text-xl font-semibold text-foreground">What to Expect</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3 text-sm text-muted-foreground">
                    <li className="flex items-start space-x-2">
                      <CheckCircle className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                      <span>Confirmation call within 24 hours</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <CheckCircle className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                      <span>Intake forms sent via secure email</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <CheckCircle className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                      <span>Insurance verification assistance</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <CheckCircle className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                      <span>Comfortable, welcoming environment</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>

              {/* Emergency Notice */}
              <Card className="animate-slide-up border-orange-200 bg-orange-50" style={{ animationDelay: "0.3s" }}>
                <CardContent className="p-4">
                  <div className="flex items-start space-x-3">
                    <AlertCircle className="h-5 w-5 text-orange-600 mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="font-medium text-orange-800 mb-1">Crisis Support</p>
                      <p className="text-sm text-orange-700">
                        If you're experiencing a mental health emergency, please call 988 (Suicide & Crisis Lifeline) or
                        go to your nearest emergency room.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
