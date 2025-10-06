import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

const mentors = [
  {
    id: 1,
    name: "Sarah Johnson",
    title: "Senior UX Designer at Google",
    expertise: ["UI/UX Design", "Product Design", "Design Systems"],
    avatar: "professional woman designer",
    bio: "10+ years of experience in UX design, worked with Fortune 500 companies to create user-centered digital experiences.",
  },
  {
    id: 2,
    name: "Michael Chen",
    title: "Full-Stack Developer at Meta",
    expertise: ["Web Development", "React", "Node.js"],
    avatar: "professional asian man developer",
    bio: "Lead developer with expertise in modern web technologies and scalable architectures for high-traffic applications.",
  },
  {
    id: 3,
    name: "Amanda Lee",
    title: "Digital Marketing Manager at Shopify",
    expertise: ["Digital Marketing", "SEO", "Content Strategy"],
    avatar: "professional woman marketing expert",
    bio: "Marketing strategist helping brands grow their online presence through data-driven campaigns and content.",
  },
  {
    id: 4,
    name: "David Kumar",
    title: "Mobile App Developer at Gojek",
    expertise: ["Mobile Development", "React Native", "Flutter"],
    avatar: "professional indian man developer",
    bio: "Mobile development expert with apps used by millions of users across Southeast Asia.",
  },
  {
    id: 5,
    name: "Lisa Wang",
    title: "Data Scientist at Tokopedia",
    expertise: ["Data Science", "Python", "Machine Learning"],
    avatar: "professional asian woman data scientist",
    bio: "Data scientist specializing in machine learning and analytics for e-commerce optimization.",
  },
  {
    id: 6,
    name: "Ryan Martinez",
    title: "Content Creator at YouTube",
    expertise: ["Video Editing", "Content Creation", "Storytelling"],
    avatar: "professional man video creator",
    bio: "Content creator with 2M+ subscribers, teaching video production and storytelling techniques.",
  },
  {
    id: 7,
    name: "Alex Thompson",
    title: "Senior Frontend Engineer at Vercel",
    expertise: ["React", "Next.js", "TypeScript"],
    avatar: "professional man frontend developer",
    bio: "Frontend expert building high-performance web applications with modern JavaScript frameworks.",
  },
  {
    id: 8,
    name: "Emma Wilson",
    title: "Graphic Designer at Adobe",
    expertise: ["Graphic Design", "Branding", "Illustration"],
    avatar: "professional woman graphic designer",
    bio: "Award-winning designer creating visual identities for global brands and startups.",
  },
  {
    id: 9,
    name: "James Park",
    title: "Product Manager at Grab",
    expertise: ["Product Management", "Strategy", "Agile"],
    avatar: "professional asian man product manager",
    bio: "Product leader with experience launching successful tech products across multiple markets.",
  },
]

export default function MentorsPage() {
  return (
    <div className="flex flex-col">
      <section className="bg-gradient-to-b from-primary/5 to-background py-12 md:py-16">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl font-bold tracking-tight md:text-5xl">Meet Our Mentors.</h1>
        </div>
      </section>

      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {mentors.map((mentor) => (
              <Card key={mentor.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                <CardHeader className="text-center pb-4">
                  <div className="flex justify-center mb-4">
                    <Avatar className="h-24 w-24 border-4 border-primary/10">
                      <AvatarImage src={`/.jpg?height=96&width=96&query=${mentor.avatar}`} alt={mentor.name} />
                      <AvatarFallback className="text-2xl">{mentor.name[0]}</AvatarFallback>
                    </Avatar>
                  </div>
                  <CardTitle className="text-xl">{mentor.name}</CardTitle>
                  <CardDescription className="text-base">{mentor.title}</CardDescription>
                </CardHeader>

                <CardContent className="space-y-4">
                  <div className="flex flex-wrap gap-2 justify-center">
                    {mentor.expertise.map((skill, index) => (
                      <Badge key={index} variant="secondary">
                        {skill}
                      </Badge>
                    ))}
                  </div>

                  <p className="text-sm text-muted-foreground text-center leading-relaxed">{mentor.bio}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-4 md:text-4xl">Want to share your expertise?</h2>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              Join our community of industry professionals and help shape the next generation of talent.
            </p>
            <Link href="/signup">
              <Button size="lg" className="text-lg px-8 py-6">
                Apply as Mentor
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
