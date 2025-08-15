import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import Link from "next/link"
import Image from "next/image"
import { GraduationCap, Award, Heart, Users, BookOpen, Star, CheckCircle } from "lucide-react"

export default function AboutPage() {
  return (
    <div className="min-h-screen">
      <Navigation />

      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-background to-accent/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="animate-fade-in">
              <h1 className="text-4xl lg:text-5xl font-bold text-foreground mb-6 leading-tight">
                Meet <span className="text-primary">Jonna</span>
              </h1>
              <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
                A compassionate therapist dedicated to helping children and teens discover their inner strength and
                build resilience for life's challenges.
              </p>
              <Button
                asChild
                size="lg"
                className="bg-primary hover:bg-primary/90 text-primary-foreground text-lg px-8 py-3"
              >
                <Link href="/book">Schedule with Jonna</Link>
              </Button>
            </div>
            <div className="animate-slide-up">
              <div className="relative">
                <Image
                  src="/jonna-professional-photo.jpg"
                  alt="Jonna - Licensed Clinical Social Worker"
                  width={500}
                  height={600}
                  className="rounded-2xl shadow-2xl"
                />
                <div className="absolute -bottom-6 -right-6 bg-secondary text-secondary-foreground p-4 rounded-xl shadow-lg">
                  <div className="text-center">
                    <div className="text-2xl font-bold">10+</div>
                    <div className="text-sm">Years Experience</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Biography Section */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="animate-fade-in">
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-8 text-center">My Story</h2>
            <div className="prose prose-lg max-w-none text-muted-foreground">
              <p className="mb-6 text-lg leading-relaxed">
                Hi, I'm Jonna! I became a therapist because I believe every child deserves to feel heard, understood,
                and empowered. My journey into child and adolescent therapy began over a decade ago when I realized the
                profound impact that early intervention and support can have on a young person's life trajectory.
              </p>
              <p className="mb-6 text-lg leading-relaxed">
                Growing up, I witnessed firsthand how mental health challenges can affect not just the individual, but
                entire families. This experience ignited my passion for creating safe spaces where children and teens
                can explore their emotions, develop healthy coping strategies, and build the confidence they need to
                thrive.
              </p>
              <p className="mb-6 text-lg leading-relaxed">
                What I love most about working with young people is their incredible resilience and capacity for growth.
                Every day, I'm inspired by their courage to face challenges and their ability to find hope even in
                difficult circumstances. My role is to walk alongside them on their journey, providing the tools and
                support they need to navigate life's ups and downs.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Qualifications & Experience */}
      <section className="py-20 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">Qualifications & Experience</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Committed to excellence in child and adolescent mental health care through continuous learning and
              evidence-based practices.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Education & Certifications */}
            <Card className="animate-slide-up">
              <CardContent className="p-8">
                <div className="flex items-center mb-6">
                  <GraduationCap className="h-8 w-8 text-primary mr-3" />
                  <h3 className="text-2xl font-semibold text-foreground">Education & Certifications</h3>
                </div>
                <ul className="space-y-4">
                  <li className="flex items-start space-x-3">
                    <CheckCircle className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                    <div>
                      <div className="font-semibold text-foreground">Master of Social Work (MSW)</div>
                      <div className="text-muted-foreground">University of Social Work, 2013</div>
                    </div>
                  </li>
                  <li className="flex items-start space-x-3">
                    <CheckCircle className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                    <div>
                      <div className="font-semibold text-foreground">Licensed Clinical Social Worker (LCSW)</div>
                      <div className="text-muted-foreground">State Licensed since 2015</div>
                    </div>
                  </li>
                  <li className="flex items-start space-x-3">
                    <CheckCircle className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                    <div>
                      <div className="font-semibold text-foreground">Trauma-Informed Care Certification</div>
                      <div className="text-muted-foreground">National Child Traumatic Stress Network</div>
                    </div>
                  </li>
                  <li className="flex items-start space-x-3">
                    <CheckCircle className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                    <div>
                      <div className="font-semibold text-foreground">Cognitive Behavioral Therapy (CBT)</div>
                      <div className="text-muted-foreground">Specialized training for children & teens</div>
                    </div>
                  </li>
                </ul>
              </CardContent>
            </Card>

            {/* Professional Experience */}
            <Card className="animate-slide-up" style={{ animationDelay: "0.1s" }}>
              <CardContent className="p-8">
                <div className="flex items-center mb-6">
                  <Award className="h-8 w-8 text-secondary mr-3" />
                  <h3 className="text-2xl font-semibold text-foreground">Professional Experience</h3>
                </div>
                <ul className="space-y-4">
                  <li className="flex items-start space-x-3">
                    <CheckCircle className="h-5 w-5 text-secondary mt-1 flex-shrink-0" />
                    <div>
                      <div className="font-semibold text-foreground">10+ Years in Private Practice</div>
                      <div className="text-muted-foreground">Specializing in child & adolescent therapy</div>
                    </div>
                  </li>
                  <li className="flex items-start space-x-3">
                    <CheckCircle className="h-5 w-5 text-secondary mt-1 flex-shrink-0" />
                    <div>
                      <div className="font-semibold text-foreground">500+ Young Lives Impacted</div>
                      <div className="text-muted-foreground">Ages 6-18 across diverse backgrounds</div>
                    </div>
                  </li>
                  <li className="flex items-start space-x-3">
                    <CheckCircle className="h-5 w-5 text-secondary mt-1 flex-shrink-0" />
                    <div>
                      <div className="font-semibold text-foreground">School District Consultant</div>
                      <div className="text-muted-foreground">Mental health support in educational settings</div>
                    </div>
                  </li>
                  <li className="flex items-start space-x-3">
                    <CheckCircle className="h-5 w-5 text-secondary mt-1 flex-shrink-0" />
                    <div>
                      <div className="font-semibold text-foreground">Community Workshop Leader</div>
                      <div className="text-muted-foreground">Parent education and family support programs</div>
                    </div>
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Approach & Specializations */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">My Therapeutic Approach</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Every child is unique, and so is my approach to helping them heal and grow.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: Heart,
                title: "Compassionate Care",
                description:
                  "Creating a warm, non-judgmental environment where children feel safe to express themselves.",
              },
              {
                icon: Users,
                title: "Family-Centered",
                description: "Involving families in the healing process and strengthening relationships at home.",
              },
              {
                icon: BookOpen,
                title: "Evidence-Based",
                description: "Using proven therapeutic techniques like CBT, play therapy, and mindfulness practices.",
              },
              {
                icon: Star,
                title: "Strengths-Focused",
                description: "Building on each child's unique strengths and natural resilience to promote growth.",
              },
            ].map((approach, index) => (
              <Card
                key={index}
                className="animate-slide-up hover:shadow-lg transition-shadow duration-300"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <CardContent className="p-6 text-center">
                  <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                    <approach.icon className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold text-foreground mb-3">{approach.title}</h3>
                  <p className="text-muted-foreground">{approach.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Personal Touch */}
      <section className="py-20 bg-gradient-to-r from-primary/10 to-secondary/10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="animate-fade-in">
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-6">Beyond the Office</h2>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              When I'm not in session, you'll find me hiking local trails, reading the latest research in child
              psychology, or spending time with my own family. I believe in practicing what I preach - maintaining
              balance, staying curious, and finding joy in everyday moments. These experiences keep me grounded and
              remind me of the importance of the work we do together.
            </p>
            <div className="bg-background/80 backdrop-blur rounded-2xl p-8 shadow-xl max-w-2xl mx-auto">
              <h3 className="text-2xl font-semibold text-foreground mb-4">Ready to Begin Your Journey?</h3>
              <p className="text-muted-foreground mb-6">
                I'd love to meet you and your family. Let's work together to help your child thrive.
              </p>
              <Button
                asChild
                size="lg"
                className="bg-secondary hover:bg-secondary/90 text-secondary-foreground text-lg px-8 py-3"
              >
                <Link href="/book">Schedule Your First Session</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
