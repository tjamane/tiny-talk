"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { CheckCircle, AlertCircle, Star, Users, Gift, Clock } from "lucide-react"

export default function WaitlistPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
  })

  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle")

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      // Using Formspree for form submission
      const response = await fetch("https://formspree.io/f/your-waitlist-form-id", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          subject: "New Waitlist Signup - Tiny Talks Therapy",
          message: `New waitlist signup from ${formData.name} (${formData.email})`,
        }),
      })

      if (response.ok) {
        setSubmitStatus("success")
        // Reset form
        setFormData({
          name: "",
          email: "",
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

  const updateFormData = (field: string, value: string) => {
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
              <h1 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">Welcome to the Waitlist!</h1>
              <p className="text-lg text-muted-foreground mb-8">
                You're now among the first families to join Tiny Talks Therapy. We'll keep you updated on our launch
                progress and send you exclusive resources.
              </p>
              <div className="bg-gradient-to-r from-primary/10 to-secondary/10 rounded-2xl p-8 mb-8">
                <h3 className="font-semibold text-foreground mb-4">What's Next?</h3>
                <ul className="text-left text-muted-foreground space-y-3 max-w-md mx-auto">
                  <li className="flex items-start space-x-3">
                    <CheckCircle className="h-5 w-5 text-green-600 mt-0.5 flex-shrink-0" />
                    <span>You'll receive a welcome email with exclusive resources</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <CheckCircle className="h-5 w-5 text-green-600 mt-0.5 flex-shrink-0" />
                    <span>Get priority booking when we officially launch</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <CheckCircle className="h-5 w-5 text-green-600 mt-0.5 flex-shrink-0" />
                    <span>Receive updates on our progress and launch date</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <CheckCircle className="h-5 w-5 text-green-600 mt-0.5 flex-shrink-0" />
                    <span>Access to special launch promotions</span>
                  </li>
                </ul>
              </div>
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
      <section className="py-20 bg-gradient-to-br from-background via-primary/5 to-secondary/10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="animate-fade-in">
            <div className="inline-flex items-center bg-secondary/20 text-secondary-foreground px-4 py-2 rounded-full text-sm font-medium mb-6">
              <Star className="h-4 w-4 mr-2" />
              Exclusive Early Access Available
            </div>
            <h1 className="text-4xl lg:text-6xl font-bold text-foreground mb-6 leading-tight">
              <span className="text-primary">Secure Your Spot</span> - Join Our{" "}
              <span className="text-secondary">Exclusive</span> Waitlist
            </h1>
            <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto leading-relaxed">
              Be among the first families to experience our specialized therapy services. Early members receive priority
              booking, exclusive resources, and special launch benefits.
            </p>
            <div className="flex items-center justify-center space-x-6 text-sm text-muted-foreground mb-8">
              <div className="flex items-center space-x-2">
                <Users className="h-4 w-4 text-primary" />
                <span>Priority Access</span>
              </div>
              <div className="flex items-center space-x-2">
                <Gift className="h-4 w-4 text-secondary" />
                <span>Exclusive Resources</span>
              </div>
              <div className="flex items-center space-x-2">
                <Clock className="h-4 w-4 text-primary" />
                <span>Early Bird Benefits</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Waitlist Form */}
      <section className="py-20">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <Card className="animate-slide-up shadow-2xl border-0 bg-gradient-to-br from-background to-accent/10">
            <CardHeader className="text-center pb-8">
              <CardTitle className="text-2xl font-semibold text-foreground mb-4">Get Your Exclusive Spot</CardTitle>

              <div className="bg-gradient-to-r from-primary/10 to-secondary/10 rounded-2xl p-6 mb-6">
                <h3 className="text-lg font-semibold text-foreground mb-3">Why Join Our Waitlist?</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="h-4 w-4 text-primary flex-shrink-0" />
                    <span className="text-muted-foreground">Priority booking access</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="h-4 w-4 text-secondary flex-shrink-0" />
                    <span className="text-muted-foreground">Exclusive launch benefits</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="h-4 w-4 text-primary flex-shrink-0" />
                    <span className="text-muted-foreground">Free wellness resources</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="h-4 w-4 text-secondary flex-shrink-0" />
                    <span className="text-muted-foreground">Special member pricing</span>
                  </div>
                </div>
              </div>
            </CardHeader>

            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <Label htmlFor="name" className="text-base font-medium">
                    Full Name *
                  </Label>
                  <Input
                    id="name"
                    type="text"
                    value={formData.name}
                    onChange={(e) => updateFormData("name", e.target.value)}
                    required
                    className="mt-2 h-12 text-base"
                    placeholder="Enter your full name"
                  />
                </div>

                <div>
                  <Label htmlFor="email" className="text-base font-medium">
                    Email Address *
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => updateFormData("email", e.target.value)}
                    required
                    className="mt-2 h-12 text-base"
                    placeholder="your.email@example.com"
                  />
                </div>

                {submitStatus === "error" && (
                  <div className="bg-red-50 border border-red-200 rounded-lg p-4 flex items-center space-x-3">
                    <AlertCircle className="h-5 w-5 text-red-600 flex-shrink-0" />
                    <p className="text-red-700">
                      There was an error joining the waitlist. Please try again or contact us directly.
                    </p>
                  </div>
                )}

                <Button
                  type="submit"
                  disabled={isSubmitting}
                  size="lg"
                  className="w-full bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90 text-white text-lg py-4 h-14 font-semibold"
                >
                  {isSubmitting ? "Securing Your Spot..." : "Claim Your Exclusive Spot - Free!"}
                </Button>

                <p className="text-xs text-center text-muted-foreground">
                  By joining, you agree to receive updates about Tiny Talks Therapy. You can unsubscribe at any time.
                </p>
              </form>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">Exclusive Waitlist Benefits</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              As one of our early members, you'll receive special perks and priority access.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: Users,
                title: "Priority Booking",
                description: "Get first access to appointment slots when we officially launch.",
                color: "primary",
              },
              {
                icon: Gift,
                title: "Launch Discount",
                description: "Exclusive 20% off your first month of therapy sessions.",
                color: "secondary",
              },
              {
                icon: Star,
                title: "Free Resources",
                description: "Access to our exclusive parent guide and child wellness toolkit.",
                color: "primary",
              },
              {
                icon: Clock,
                title: "Early Updates",
                description: "Be the first to know about our launch date and new services.",
                color: "secondary",
              },
            ].map((benefit, index) => (
              <Card
                key={index}
                className="animate-slide-up hover:shadow-lg transition-all duration-300 text-center"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <CardContent className="p-6">
                  <div
                    className={`bg-${benefit.color}/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4`}
                  >
                    <benefit.icon className={`h-8 w-8 text-${benefit.color}`} />
                  </div>
                  <h3 className="text-xl font-semibold text-foreground mb-3">{benefit.title}</h3>
                  <p className="text-muted-foreground">{benefit.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Urgency Section */}
      <section className="py-20 bg-gradient-to-r from-primary/10 to-secondary/10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="animate-fade-in">
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-6">Why Join Now?</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
              <div className="bg-background/80 backdrop-blur rounded-xl p-6 shadow-lg">
                <div className="text-3xl font-bold text-primary mb-2">✓</div>
                <div className="text-sm text-muted-foreground">Limited exclusive access</div>
              </div>
              <div className="bg-background/80 backdrop-blur rounded-xl p-6 shadow-lg">
                <div className="text-3xl font-bold text-secondary mb-2">20%</div>
                <div className="text-sm text-muted-foreground">Launch discount for early members</div>
              </div>
              <div className="bg-background/80 backdrop-blur rounded-xl p-6 shadow-lg">
                <div className="text-3xl font-bold text-primary mb-2">24h</div>
                <div className="text-sm text-muted-foreground">Priority booking window</div>
              </div>
            </div>
            <p className="text-lg text-muted-foreground mb-8">
              Join our exclusive waitlist now to secure your priority access and special member benefits. These
              exclusive perks are only available to our early community members.
            </p>
            <Button
              asChild
              size="lg"
              className="bg-secondary hover:bg-secondary/90 text-secondary-foreground text-lg px-8 py-3"
            >
              <a href="#waitlist-form">Secure Your Spot Today!</a>
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
