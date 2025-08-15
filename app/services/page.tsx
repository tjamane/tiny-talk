import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import Link from "next/link"
import { Heart, Brain, Users, Clock, UserCheck, Home, Lightbulb, User, Users2 } from "lucide-react"

export default function ServicesPage() {
  const mainServices = [
    {
      icon: User,
      title: "Individual Counselling",
      description:
        "One-on-one therapy sessions tailored to your unique needs, providing a safe space to explore thoughts, feelings, and personal growth.",
      techniques: ["Cognitive Behavioral Therapy", "Mindfulness-Based Therapy", "Solution-Focused Therapy"],
      ages: "Children, Youth & Adults",
    },
    {
      icon: Heart,
      title: "Couple Counselling",
      description:
        "Supporting couples in strengthening their relationship, improving communication, and working through challenges together.",
      techniques: ["Emotionally Focused Therapy", "Communication Skills", "Conflict Resolution"],
      ages: "Adults",
    },
    {
      icon: Home,
      title: "Family Counselling",
      description:
        "Working with families to improve relationships, resolve conflicts, and create healthier family dynamics.",
      techniques: ["Family Systems Therapy", "Structural Family Therapy", "Narrative Therapy"],
      ages: "All Family Members",
    },
    {
      icon: Users,
      title: "Group Therapy",
      description:
        "Therapeutic groups that provide peer support and shared learning experiences in a safe environment.",
      techniques: ["Process Groups", "Skills-Based Groups", "Support Groups"],
      ages: "Various Age Groups",
    },
    {
      icon: Users2,
      title: "Children & Youth Groups",
      description:
        "Specialized group programs designed specifically for young people to develop social skills and emotional resilience.",
      techniques: ["Social Skills Training", "Emotional Regulation", "Peer Support"],
      ages: "Ages 6-18",
    },
    {
      icon: Brain,
      title: "Mental Health Support",
      description:
        "Comprehensive support for various mental health concerns including anxiety, depression, trauma, and life transitions.",
      techniques: ["Trauma-Informed Care", "EMDR", "Acceptance & Commitment Therapy"],
      ages: "All Ages",
    },
  ]

  const commonIssues = [
    "Anxiety & Stress",
    "Depression & Mood",
    "Relationship Issues",
    "Family Conflicts",
    "Grief & Loss",
    "Trauma & PTSD",
    "Life Transitions",
    "Self-Esteem",
    "Communication Problems",
    "Parenting Challenges",
    "Work-Life Balance",
    "Anger Management",
    "Addiction Support",
    "Identity & Self-Discovery",
    "Academic/Career Stress",
    "Social Skills",
  ]

  const sessionTypes = [
    {
      icon: UserCheck,
      title: "Individual Sessions",
      description: "Personalized one-on-one therapy tailored to your specific needs and goals.",
      duration: "50 minutes",
      frequency: "Weekly or bi-weekly",
    },
    {
      icon: Heart,
      title: "Couple Sessions",
      description: "Relationship counselling to strengthen bonds and improve communication.",
      duration: "60 minutes",
      frequency: "Weekly or bi-weekly",
    },
    {
      icon: Home,
      title: "Family Sessions",
      description: "Family therapy to improve dynamics and resolve conflicts together.",
      duration: "60-75 minutes",
      frequency: "Weekly or monthly",
    },
    {
      icon: Users,
      title: "Group Sessions",
      description: "Therapeutic groups for shared experiences and peer support.",
      duration: "75-90 minutes",
      frequency: "Weekly",
    },
  ]

  return (
    <div className="min-h-screen">
      <Navigation />

      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-background to-accent/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center animate-fade-in">
            <h1 className="text-4xl lg:text-5xl font-bold text-foreground mb-6 leading-tight">
              Comprehensive <span className="text-primary">Counselling Services</span>
            </h1>
            <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto leading-relaxed">
              Professional therapy services for all ages and life stages. We provide individual, couple, family, and
              group counselling in a warm, supportive environment designed to promote healing and growth.
            </p>
            <Button
              asChild
              size="lg"
              className="bg-primary hover:bg-primary/90 text-primary-foreground text-lg px-8 py-3"
            >
              <Link href="/book">Schedule a Consultation</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Main Services */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">Our Counselling Services</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Evidence-based therapeutic approaches designed to support you through life's challenges and promote
              lasting positive change.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {mainServices.map((service, index) => (
              <Card
                key={index}
                className="animate-slide-up hover:shadow-lg transition-all duration-300 h-full"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <CardHeader>
                  <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mb-4">
                    <service.icon className="h-8 w-8 text-primary" />
                  </div>
                  <CardTitle className="text-xl font-semibold text-foreground">{service.title}</CardTitle>
                </CardHeader>
                <CardContent className="flex-1 flex flex-col">
                  <p className="text-muted-foreground mb-4 flex-1">{service.description}</p>

                  <div className="space-y-3">
                    <div>
                      <h4 className="font-medium text-foreground mb-2">Approaches Used:</h4>
                      <div className="flex flex-wrap gap-2">
                        {service.techniques.map((technique, idx) => (
                          <Badge key={idx} variant="secondary" className="text-xs">
                            {technique}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                      <Clock className="h-4 w-4" />
                      <span>{service.ages}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Common Issues */}
      <section className="py-20 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">Issues We Address</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Every person's journey is unique. We provide support for a wide range of life challenges and mental health
              concerns.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 animate-slide-up">
            {commonIssues.map((issue, index) => (
              <Card
                key={index}
                className="hover:shadow-md transition-shadow duration-300"
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                <CardContent className="p-4 text-center">
                  <div className="bg-secondary/10 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3">
                    <Lightbulb className="h-6 w-6 text-secondary" />
                  </div>
                  <h3 className="font-medium text-foreground text-sm">{issue}</h3>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Session Types */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">Session Options</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Flexible therapy formats to meet your specific needs and preferences.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {sessionTypes.map((type, index) => (
              <Card
                key={index}
                className="animate-slide-up hover:shadow-lg transition-shadow duration-300"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <CardContent className="p-6 text-center">
                  <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                    <type.icon className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="text-lg font-semibold text-foreground mb-3">{type.title}</h3>
                  <p className="text-muted-foreground mb-4 text-sm">{type.description}</p>

                  <div className="space-y-2 text-xs">
                    <div className="flex justify-between items-center">
                      <span className="text-muted-foreground">Duration:</span>
                      <span className="font-medium text-foreground">{type.duration}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-muted-foreground">Frequency:</span>
                      <span className="font-medium text-foreground">{type.frequency}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Process Overview */}
      <section className="py-20 bg-gradient-to-r from-primary/10 to-secondary/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">How It Works</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              A simple, supportive process designed to make therapy accessible and comfortable for everyone.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              {
                step: "1",
                title: "Initial Consultation",
                description: "Free 15-minute phone consultation to discuss your needs and answer any questions.",
              },
              {
                step: "2",
                title: "Assessment Session",
                description:
                  "Comprehensive evaluation to understand your strengths, challenges, and therapeutic goals.",
              },
              {
                step: "3",
                title: "Treatment Planning",
                description: "Collaborative development of a personalized treatment plan with clear objectives.",
              },
              {
                step: "4",
                title: "Ongoing Support",
                description: "Regular sessions with progress monitoring and plan adjustments as needed.",
              },
            ].map((step, index) => (
              <div key={index} className="text-center animate-slide-up" style={{ animationDelay: `${index * 0.1}s` }}>
                <div className="bg-primary text-primary-foreground w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold">
                  {step.step}
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-3">{step.title}</h3>
                <p className="text-muted-foreground">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="animate-fade-in">
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-6">Ready to Begin Your Journey?</h2>
            <p className="text-xl text-muted-foreground mb-8">
              Take the first step towards positive change. Schedule a consultation today to discuss how we can support
              you.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                asChild
                size="lg"
                className="bg-primary hover:bg-primary/90 text-primary-foreground text-lg px-8 py-3"
              >
                <Link href="/book">Book a Session</Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="text-lg px-8 py-3 bg-transparent">
                <Link href="/contact">Ask a Question</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
