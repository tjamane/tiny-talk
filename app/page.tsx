import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import Link from "next/link"
import Image from "next/image"
import { Heart, Users, BookOpen, Star } from "lucide-react"

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <Navigation />

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-background to-accent/20 py-20 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="animate-fade-in">
              <h1 className="text-4xl lg:text-6xl font-bold text-foreground mb-6 leading-tight">
                A Safe Space for <span className="text-primary">Every Mind</span> to{" "}
                <span className="text-secondary">Flourish</span>
              </h1>
              <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
                Professional therapy services for individuals, couples, families, children, youth, and adults. We help
                people of all ages navigate anxiety, stress, depression, relationship challenges, and life transitions
                in a warm, supportive environment.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button
                  asChild
                  size="lg"
                  className="bg-primary hover:bg-primary/90 text-primary-foreground text-lg px-8 py-3"
                >
                  <Link href="/book">Coming Soon</Link>
                </Button>
                <Button asChild variant="outline" size="lg" className="text-lg px-8 py-3 bg-transparent">
                  <Link href="/about">Meet Jonna</Link>
                </Button>
              </div>
            </div>
            <div className="animate-slide-up">
              <div className="relative">
                <Image
                  src="/peaceful-child-therapy-room.png"
                  alt="Comfortable therapy room"
                  width={600}
                  height={500}
                  className="rounded-2xl shadow-2xl"
                />
                <div className="absolute -bottom-6 -left-6 bg-secondary text-secondary-foreground p-4 rounded-xl shadow-lg">
                  <div className="flex items-center space-x-2">
                    <Heart className="h-6 w-6" />
                    <span className="font-semibold">Trusted by 200+ families</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Highlight */}
      <section className="py-20 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">How We Help People Thrive</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Everyone deserves to feel heard, understood, and supported. Our comprehensive approach addresses the
              unique challenges facing individuals, couples, and families at every stage of life.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: Heart,
                title: "Anxiety & Stress",
                description:
                  "Helping individuals develop healthy coping strategies for overwhelming feelings and life situations.",
              },
              {
                icon: Users,
                title: "Relationships",
                description:
                  "Building stronger connections and communication skills for couples, families, and social relationships.",
              },
              {
                icon: BookOpen,
                title: "Life Transitions",
                description: "Supporting individuals through major life changes, career shifts, and personal growth.",
              },
              {
                icon: Star,
                title: "Self-Esteem",
                description:
                  "Nurturing a positive self-image and building resilience for life's challenges at any age.",
              },
            ].map((service, index) => (
              <Card
                key={index}
                className="animate-slide-up hover:shadow-lg transition-shadow duration-300"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <CardContent className="p-6 text-center">
                  <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                    <service.icon className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold text-foreground mb-3">{service.title}</h3>
                  <p className="text-muted-foreground">{service.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* About Preview */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="animate-slide-up">
              <Image
                src="/jonna-professional-photo.jpg"
                alt="Jonna - Licensed Therapist"
                width={500}
                height={400}
                className="rounded-2xl shadow-xl"
              />
            </div>
            <div className="animate-fade-in">
              <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-6">Meet Jonna, Your Trusted Partner</h2>
              <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                With over 10 years of experience in comprehensive therapy services, Jonna creates a safe, non-judgmental
                space where individuals, couples, and families can explore their feelings, develop coping skills, and
                build stronger relationships.
              </p>
              <div className="space-y-4 mb-8">
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-primary rounded-full"></div>
                  <span className="text-foreground">Licensed Clinical Social Worker (LCSW)</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-secondary rounded-full"></div>
                  <span className="text-foreground">Individual, Couple, Family & Group Therapy</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-primary rounded-full"></div>
                  <span className="text-foreground">Trauma-Informed Care Certified</span>
                </div>
              </div>
              <Button asChild variant="outline" size="lg" className="text-lg px-8 py-3 bg-transparent">
                <Link href="/about">Learn More About Jonna</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Waitlist CTA */}
      <section className="py-20 bg-gradient-to-r from-primary/10 to-secondary/10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="animate-fade-in">
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-6">
              Secure Your Spot - Join Our Exclusive Waitlist!
            </h2>
            <p className="text-xl text-muted-foreground mb-8">
              Be among the first to experience our comprehensive therapy services. Early members receive priority
              booking, exclusive resources, and special launch benefits.
            </p>
            <div className="bg-background/80 backdrop-blur rounded-2xl p-8 shadow-xl max-w-md mx-auto">
              <div className="mb-6">
                <div className="bg-primary/10 rounded-xl p-4 mb-4">
                  <h3 className="font-semibold text-foreground mb-2">🎯 Exclusive Early Access Benefits</h3>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>• Priority appointment scheduling</li>
                    <li>• Complimentary initial consultation</li>
                    <li>• Exclusive therapy resources</li>
                  </ul>
                </div>
              </div>
              <Button
                asChild
                size="lg"
                className="w-full bg-secondary hover:bg-secondary/90 text-secondary-foreground text-lg py-3"
              >
                <Link href="/waitlist">Get Your Spot Now</Link>
              </Button>
              <p className="text-sm text-muted-foreground mt-4">Limited time exclusive access!</p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
