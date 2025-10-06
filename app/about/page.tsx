import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Target, DollarSign, Lightbulb, Users, GraduationCap } from "lucide-react"

export default function AboutPage() {
  return (
    <div className="flex flex-col">
      {/* Mission Section */}
      <section className="bg-gradient-to-b from-primary/5 to-background py-20 md:py-32">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl font-bold tracking-tight mb-6 md:text-5xl lg:text-6xl">Our Mission</h1>
            <p className="text-xl text-muted-foreground leading-relaxed md:text-2xl">
              Bridging the gap between university learning and real-world skills.
            </p>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold tracking-tight mb-4 md:text-4xl">The Challenge We Address</h2>
            <p className="text-lg text-muted-foreground">Understanding the skills gap in today's workforce</p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 max-w-4xl mx-auto">
            <Card className="border-2">
              <CardContent className="p-8 text-center">
                <div className="text-5xl font-bold text-primary mb-4 md:text-6xl">44%</div>
                <p className="text-lg font-medium mb-2">of workers need reskilling</p>
                <p className="text-sm text-muted-foreground">World Economic Forum 2023</p>
              </CardContent>
            </Card>

            <Card className="border-2">
              <CardContent className="p-8 text-center">
                <div className="text-5xl font-bold text-primary mb-4 md:text-6xl">8.4M</div>
                <p className="text-lg font-medium mb-2">Indonesian students</p>
                <p className="text-sm text-muted-foreground">Badan Pusat Statistik 2024</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Platform Values */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold tracking-tight mb-4 md:text-4xl">Our Platform Values</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              The principles that guide everything we do
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-3 max-w-5xl mx-auto">
            <Card>
              <CardHeader>
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 mb-4">
                  <Target className="h-6 w-6 text-primary" />
                </div>
                <CardTitle className="text-2xl">Relevant</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed">
                  Our courses are designed based on real industry demands, ensuring you learn skills that employers
                  actually need and value in today's job market.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 mb-4">
                  <Lightbulb className="h-6 w-6 text-primary" />
                </div>
                <CardTitle className="text-2xl">Practical</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed">
                  Every course includes hands-on projects and real-world applications. Learn by doing, not just
                  watching, and build a portfolio that showcases your abilities.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 mb-4">
                  <DollarSign className="h-6 w-6 text-primary" />
                </div>
                <CardTitle className="text-2xl">Affordable</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed">
                  High-quality education shouldn't break the bank. We offer competitive pricing designed specifically
                  for students, making professional development accessible to all.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Partnership Vision */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold tracking-tight mb-4 md:text-4xl">Partnership Vision</h2>
              <p className="text-lg text-muted-foreground">
                Building a collaborative ecosystem for education and industry
              </p>
            </div>

            <div className="grid gap-8 md:grid-cols-2">
              <Card className="border-2">
                <CardHeader>
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 mb-4">
                    <GraduationCap className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle className="text-xl">University Collaboration</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground leading-relaxed">
                    We partner with universities across Indonesia to complement academic curricula with practical,
                    industry-focused micro-courses. Together, we prepare students for successful careers by bridging
                    theoretical knowledge with hands-on experience.
                  </p>
                </CardContent>
              </Card>

              <Card className="border-2">
                <CardHeader>
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 mb-4">
                    <Users className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle className="text-xl">Mentor Network</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground leading-relaxed">
                    Our mentors are industry professionals from leading companies who share their real-world expertise.
                    We continuously expand our network to bring diverse perspectives and cutting-edge knowledge to our
                    students.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <Card className="bg-gradient-to-r from-primary to-accent text-primary-foreground border-0">
            <CardContent className="p-12 text-center">
              <h2 className="text-3xl font-bold mb-4 md:text-4xl">Start your micro-learning journey today!</h2>
              <p className="text-lg mb-8 opacity-90 max-w-2xl mx-auto">
                Join thousands of Indonesian students building real-world skills through practical, project-based
                learning
              </p>
              <Link href="/courses">
                <Button size="lg" variant="secondary" className="w-full sm:w-auto">
                  Browse Courses
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  )
}
