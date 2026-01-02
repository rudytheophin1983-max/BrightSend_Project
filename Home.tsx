/**
 * Customer Avatar Showcase - Data Journalism Aesthetic
 * 
 * Design Philosophy: Editorial sophistication meets interactive data visualization
 * Color Palette: Warm cream background (#f5f1e8), deep charcoal text (#1a1a1a), 
 *                currency-inspired accents (Nigerian green, Jamaican gold, Ethiopian burgundy)
 * Typography: Playfair Display (headings), Work Sans (body), JetBrains Mono (data)
 * Layout: Magazine-style asymmetric grid with sidebar navigation
 */

import { useState, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { ScrollArea } from "@/components/ui/scroll-area";
import { 
  User, 
  Heart, 
  TrendingUp, 
  DollarSign, 
  Target, 
  Brain,
  Home as HomeIcon,
  Briefcase,
  ShoppingBag,
  MessageCircle
} from "lucide-react";

export default function Home() {
  const [activeSection, setActiveSection] = useState("overview");
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = (window.scrollY / totalHeight) * 100;
      setScrollProgress(progress);

      // Update active section based on scroll position
      const sections = ["overview", "demographics", "lifestyle", "psychology", "behavior", "goals"];
      const sectionElements = sections.map(id => document.getElementById(id));
      
      for (let i = sectionElements.length - 1; i >= 0; i--) {
        const element = sectionElements[i];
        if (element && element.getBoundingClientRect().top <= 150) {
          setActiveSection(sections[i]);
          break;
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Progress Bar */}
      <div className="fixed top-0 left-0 w-full h-1 bg-muted z-50">
        <div 
          className="h-full bg-primary transition-all duration-300"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      {/* Sidebar Navigation */}
      <aside className="hidden lg:block fixed left-0 top-0 h-screen w-64 border-r border-border bg-card/50 backdrop-blur-sm z-40">
        <div className="p-6 h-full flex flex-col">
          <div className="mb-8">
            <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-2">
              Customer Avatar
            </h2>
            <h1 className="text-2xl font-display font-bold text-foreground">
              Problem Aware Stage
            </h1>
          </div>

          <ScrollArea className="flex-1">
            <nav className="space-y-1">
              {[
                { id: "overview", label: "Overview", icon: User },
                { id: "demographics", label: "Demographics", icon: HomeIcon },
                { id: "lifestyle", label: "Lifestyle & Interests", icon: Heart },
                { id: "psychology", label: "Psychology", icon: Brain },
                { id: "behavior", label: "Purchasing Behavior", icon: ShoppingBag },
                { id: "goals", label: "Goals & Desires", icon: Target },
              ].map(({ id, label, icon: Icon }) => (
                <button
                  key={id}
                  onClick={() => scrollToSection(id)}
                  className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-md text-left transition-colors ${
                    activeSection === id
                      ? "bg-primary/10 text-primary font-medium"
                      : "text-muted-foreground hover:bg-muted hover:text-foreground"
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span className="text-sm">{label}</span>
                </button>
              ))}
            </nav>
          </ScrollArea>

          <div className="mt-6 pt-6 border-t border-border">
            <p className="text-xs text-muted-foreground">
              Based on research into US diaspora communities sending remittances to Haiti, Jamaica, Nigeria, Colombia, Dominican Republic, Ethiopia, Congo, Kenya, and Somalia.
            </p>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="lg:ml-64">
        {/* Hero Section */}
        <section className="relative h-[60vh] min-h-[500px] flex items-center justify-center overflow-hidden">
          <div 
            className="absolute inset-0 bg-cover bg-center"
            style={{ 
              backgroundImage: "url('/images/hero-background.png')",
              filter: "brightness(0.7)"
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/20 via-background/40 to-background" />
          
          <div className="relative z-10 container text-center">
            <Badge className="mb-4 bg-primary/20 text-primary border-primary/30">
              Stage of Market Awareness
            </Badge>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-display font-bold text-foreground mb-4">
              Problem Aware
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Understanding the customer who knows the pain of high remittance fees but hasn't yet discovered a better solution
            </p>
          </div>
        </section>

        {/* Overview Section */}
        <section id="overview" className="py-16 md:py-24">
          <div className="container">
            <div className="grid lg:grid-cols-2 gap-12 items-start">
              <div>
                <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">
                  Meet David Adebayo
                </h2>
                <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                  David represents a segment of the market that is acutely aware of the problem they face but is not yet aware that a better solution exists. He has experienced the pain points of sending money internationally and is frustrated with the current options, but he has not yet started actively searching for an alternative.
                </p>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  He believes the high fees and poor service are just a necessary evil he has to endure. Every month, he watches hundreds of dollars disappear into transaction fees, feeling powerless to change his situation.
                </p>

                <div className="mt-8 p-6 bg-muted/50 rounded-lg border-l-4 border-primary">
                  <p className="text-lg italic text-foreground/80">
                    "The fees are just too high. It's daylight robbery. But what choice do I have? My family needs this money."
                  </p>
                  <p className="text-sm text-muted-foreground mt-2">— David's recurring frustration</p>
                </div>
              </div>

              <div className="relative">
                <img 
                  src="/images/avatar-portrait.png" 
                  alt="David Adebayo - Senior Software Engineer"
                  className="w-full rounded-lg shadow-2xl"
                />
                <div className="absolute -bottom-6 -right-6 bg-card p-6 rounded-lg shadow-xl border border-border max-w-xs">
                  <div className="flex items-center gap-3 mb-3">
                    <DollarSign className="w-5 h-5 text-primary" />
                    <span className="font-mono text-2xl font-bold text-primary">$51B</span>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Lost to remittance fees globally in 2023—nearly as much as US foreign aid
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Demographics Section */}
        <section id="demographics" className="py-16 md:py-24 bg-muted/30">
          <div className="container">
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-12">
              Who Is David?
            </h2>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              <Card>
                <CardContent className="pt-6">
                  <div className="flex items-center gap-3 mb-4">
                    <User className="w-6 h-6 text-primary" />
                    <h3 className="text-xl font-display font-semibold">Basic Profile</h3>
                  </div>
                  <dl className="space-y-3">
                    <div>
                      <dt className="text-sm text-muted-foreground">Name</dt>
                      <dd className="text-base font-medium">David Adebayo</dd>
                    </div>
                    <div>
                      <dt className="text-sm text-muted-foreground">Age</dt>
                      <dd className="text-base font-medium">38 years old</dd>
                    </div>
                    <div>
                      <dt className="text-sm text-muted-foreground">Gender</dt>
                      <dd className="text-base font-medium">Male</dd>
                    </div>
                  </dl>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="pt-6">
                  <div className="flex items-center gap-3 mb-4">
                    <Briefcase className="w-6 h-6 text-primary" />
                    <h3 className="text-xl font-display font-semibold">Professional</h3>
                  </div>
                  <dl className="space-y-3">
                    <div>
                      <dt className="text-sm text-muted-foreground">Job Title</dt>
                      <dd className="text-base font-medium">Senior Software Engineer</dd>
                    </div>
                    <div>
                      <dt className="text-sm text-muted-foreground">Company</dt>
                      <dd className="text-base font-medium">Mid-sized tech company, Austin TX</dd>
                    </div>
                    <div>
                      <dt className="text-sm text-muted-foreground">Income</dt>
                      <dd className="text-base font-medium font-mono">$145,000/year</dd>
                    </div>
                  </dl>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="pt-6">
                  <div className="flex items-center gap-3 mb-4">
                    <HomeIcon className="w-6 h-6 text-primary" />
                    <h3 className="text-xl font-display font-semibold">Family</h3>
                  </div>
                  <dl className="space-y-3">
                    <div>
                      <dt className="text-sm text-muted-foreground">Marital Status</dt>
                      <dd className="text-base font-medium">Married</dd>
                    </div>
                    <div>
                      <dt className="text-sm text-muted-foreground">Children</dt>
                      <dd className="text-base font-medium">Two (ages 5 and 8)</dd>
                    </div>
                    <div>
                      <dt className="text-sm text-muted-foreground">Education</dt>
                      <dd className="text-base font-medium">Master's in Computer Science</dd>
                    </div>
                  </dl>
                </CardContent>
              </Card>
            </div>

            <div className="mt-12 p-8 bg-card rounded-lg border border-border">
              <h3 className="text-2xl font-display font-bold mb-4">Background Story</h3>
              <p className="text-base text-muted-foreground leading-relaxed">
                David immigrated to the United States from Lagos, Nigeria, fifteen years ago for his university education. He is now a naturalized U.S. citizen and the primary breadwinner for his immediate family in the US. He is also a significant financial contributor to his extended family back in Nigeria, including his aging parents and younger siblings. He embodies the story of a successful first-generation immigrant who has worked tirelessly to build a better life for himself and his family, both near and far. He is tech-savvy, financially responsible, and deeply connected to his Nigerian roots.
              </p>
            </div>
          </div>
        </section>

        {/* Lifestyle Section */}
        <section id="lifestyle" className="py-16 md:py-24">
          <div className="container">
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-12">
              Lifestyle & Interests
            </h2>

            <div className="grid lg:grid-cols-2 gap-12">
              <div>
                <h3 className="text-2xl font-display font-semibold mb-6">What David Does & Likes</h3>
                
                <div className="space-y-8">
                  <div>
                    <h4 className="text-lg font-semibold mb-3 flex items-center gap-2">
                      <ShoppingBag className="w-5 h-5 text-primary" />
                      Top 3 Brands He Wears
                    </h4>
                    <ul className="space-y-2">
                      <li className="flex items-start gap-3">
                        <span className="text-primary font-mono">01</span>
                        <span><strong>Banana Republic</strong> — For work. Values quality and professionalism.</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <span className="text-primary font-mono">02</span>
                        <span><strong>Nike</strong> — For casual and athletic wear.</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <span className="text-primary font-mono">03</span>
                        <span><strong>Custom Nigerian Agbada</strong> — For special events, connecting to his heritage.</span>
                      </li>
                    </ul>
                  </div>

                  <Separator />

                  <div>
                    <h4 className="text-lg font-semibold mb-3 flex items-center gap-2">
                      <Heart className="w-5 h-5 text-primary" />
                      Hobbies
                    </h4>
                    <ul className="space-y-3">
                      <li>
                        <strong>Playing Soccer</strong> — Plays in a local recreational league with other professionals, many of whom are also immigrants. It's a way to stay active, de-stress, and connect with his community.
                      </li>
                      <li>
                        <strong>Coding Side Projects</strong> — As a passionate engineer, he enjoys tinkering with new technologies and building small applications in his free time.
                      </li>
                    </ul>
                  </div>

                  <Separator />

                  <div>
                    <h4 className="text-lg font-semibold mb-3">Top 5 Favorite Movies</h4>
                    <div className="flex flex-wrap gap-2">
                      {["The Godfather", "Inception", "Black Panther", "The Big Short", "Coming to America"].map(movie => (
                        <Badge key={movie} variant="secondary">{movie}</Badge>
                      ))}
                    </div>
                    <p className="text-sm text-muted-foreground mt-2">
                      Appreciates complex narratives, films that celebrate his heritage, and stories about ambition and systemic challenges.
                    </p>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-2xl font-display font-semibold mb-6">Media & Influences</h3>
                
                <div className="space-y-8">
                  <div>
                    <h4 className="text-lg font-semibold mb-3">Top 5 Favorite Books</h4>
                    <ul className="space-y-2 text-sm">
                      <li className="flex items-start gap-2">
                        <span className="text-primary">•</span>
                        <span><em>Things Fall Apart</em> by Chinua Achebe</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-primary">•</span>
                        <span><em>Sapiens: A Brief History of Humankind</em> by Yuval Noah Harari</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-primary">•</span>
                        <span><em>The Hard Thing About Hard Things</em> by Ben Horowitz</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-primary">•</span>
                        <span><em>Americanah</em> by Chimamanda Ngozi Adichie</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-primary">•</span>
                        <span><em>The Lean Startup</em> by Eric Ries</span>
                      </li>
                    </ul>
                    <p className="text-sm text-muted-foreground mt-2">
                      His reading reflects a blend of cultural pride, intellectual curiosity, and professional development.
                    </p>
                  </div>

                  <Separator />

                  <div>
                    <h4 className="text-lg font-semibold mb-3">Top 5 Visited Websites</h4>
                    <div className="flex flex-wrap gap-2">
                      {["TechCrunch", "Hacker News", "The Guardian (Nigeria)", "ESPN", "His Bank's Website"].map(site => (
                        <Badge key={site} variant="outline">{site}</Badge>
                      ))}
                    </div>
                    <p className="text-sm text-muted-foreground mt-2">
                      Stays informed about technology trends, news from his home country, and manages his finances meticulously.
                    </p>
                  </div>

                  <Separator />

                  <div>
                    <h4 className="text-lg font-semibold mb-3">Social Media Influencers</h4>
                    <ul className="space-y-2 text-sm">
                      <li>• Marques Brownlee (MKBHD) — Tech reviews</li>
                      <li>• @TheFinanceBar — Financial education</li>
                      <li>• Nigerian news commentators</li>
                      <li>• Successful diaspora figures sharing stories of navigating life in the US</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Psychology Section */}
        <section id="psychology" className="py-16 md:py-24 bg-muted/30">
          <div className="container">
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-12">
              Why Is David Who He Is?
            </h2>

            <div className="grid lg:grid-cols-2 gap-12 mb-12">
              <Card>
                <CardContent className="pt-6">
                  <h3 className="text-2xl font-display font-semibold mb-6">Main Personality Traits</h3>
                  <div className="flex flex-wrap gap-2">
                    {["Analytical", "Responsible", "Loyal", "Ambitious", "Slightly Cynical"].map(trait => (
                      <Badge key={trait} variant="secondary" className="text-sm">{trait}</Badge>
                    ))}
                  </div>
                  <p className="text-sm text-muted-foreground mt-4">
                    He is a problem-solver by nature, which makes his inability to solve this particular problem all the more frustrating.
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="pt-6">
                  <h3 className="text-2xl font-display font-semibold mb-6">5 Major Values</h3>
                  <ol className="space-y-3">
                    <li className="flex items-start gap-3">
                      <span className="text-primary font-mono font-bold">1</span>
                      <div>
                        <strong>Family</strong> — His primary motivation. The well-being and success of his family in the US and Nigeria are paramount.
                      </div>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-primary font-mono font-bold">2</span>
                      <div>
                        <strong>Responsibility</strong> — He feels a profound sense of duty to provide for his loved ones.
                      </div>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-primary font-mono font-bold">3</span>
                      <div>
                        <strong>Integrity</strong> — He believes in honesty and transparency, which is why hidden fees anger him.
                      </div>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-primary font-mono font-bold">4</span>
                      <div>
                        <strong>Hard Work</strong> — Success is earned through dedication and effort.
                      </div>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-primary font-mono font-bold">5</span>
                      <div>
                        <strong>Community</strong> — Values his connection to the Nigerian diaspora.
                      </div>
                    </li>
                  </ol>
                </CardContent>
              </Card>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              <div className="p-6 bg-green-50 dark:bg-green-950/20 rounded-lg border-l-4 border-green-600">
                <h3 className="text-xl font-display font-semibold mb-4 text-green-900 dark:text-green-100">
                  2 Major Life Victories
                </h3>
                <ul className="space-y-3">
                  <li className="flex items-start gap-2">
                    <TrendingUp className="w-5 h-5 text-green-600 mt-0.5" />
                    <span><strong>Completing his Master's degree and securing a high-paying tech job</strong> — This was the culmination of years of hard work and sacrifice, proving the American dream was attainable.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <TrendingUp className="w-5 h-5 text-green-600 mt-0.5" />
                    <span><strong>Buying a home for his family in a good school district</strong> — This represented stability and a secure future for his children in America.</span>
                  </li>
                </ul>
              </div>

              <div className="p-6 bg-red-50 dark:bg-red-950/20 rounded-lg border-l-4 border-red-600">
                <h3 className="text-xl font-display font-semibold mb-4 text-red-900 dark:text-red-100">
                  2 Major Life Failures
                </h3>
                <ul className="space-y-3">
                  <li className="flex items-start gap-2">
                    <MessageCircle className="w-5 h-5 text-red-600 mt-0.5" />
                    <span><strong>Missing his father's 70th birthday in Nigeria</strong> — A critical project at work and the high cost of last-minute travel made it impossible. He still feels guilty about it.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <MessageCircle className="w-5 h-5 text-red-600 mt-0.5" />
                    <span><strong>A failed startup idea in his late 20s</strong> — While it was a valuable learning experience, it also made him more risk-averse in his financial decisions.</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Deep Psychology Section */}
        <section className="py-16 md:py-24">
          <div className="container">
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-12">
              Smart Market Questions
            </h2>

            <div className="space-y-8">
              <Card className="border-l-4 border-l-primary">
                <CardContent className="pt-6">
                  <h3 className="text-xl font-display font-semibold mb-3">
                    What keeps him awake at night?
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    He worries about his parents' health in Nigeria. He thinks, "What if there's an emergency? Will I be able to send them enough money quickly? What if the transfer gets delayed or blocked for some reason? The last time I sent money for my dad's medication, the exchange rate was terrible, and the fees were almost 10% of what I sent. It felt like I was being robbed." He also worries about the financial future of his children and whether he's saving enough for their college education while also supporting his family abroad.
                  </p>
                </CardContent>
              </Card>

              <Card className="border-l-4 border-l-destructive">
                <CardContent className="pt-6">
                  <h3 className="text-xl font-display font-semibold mb-3">
                    What is he secretly afraid of?
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    He is secretly afraid of failing his family. He fears that despite all his success, he won't be able to provide the security and opportunities he wants for both his family in the US and his family in Nigeria. He's afraid of a major financial crisis or a health emergency that could wipe out his savings and leave him unable to help.
                  </p>
                </CardContent>
              </Card>

              <Card className="border-l-4 border-l-amber-600">
                <CardContent className="pt-6">
                  <h3 className="text-xl font-display font-semibold mb-3">
                    What is he angry about, and who is he angry at?
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    He is angry at the remittance companies like Western Union and the big banks. He feels they are exploitative, taking advantage of hardworking immigrants who are just trying to support their families. He's angry at the lack of transparency, the hidden fees, the poor exchange rates, and the terrible customer service. He feels like they see him as just a transaction, not a person.
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="pt-6">
                  <h3 className="text-xl font-display font-semibold mb-4">
                    Top 3 Daily Frustrations
                  </h3>
                  <ol className="space-y-3">
                    <li className="flex items-start gap-3">
                      <span className="text-primary font-mono font-bold">1</span>
                      <span>Seeing a significant chunk of his hard-earned money disappear into fees every time he sends money home.</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-primary font-mono font-bold">2</span>
                      <span>The anxiety and uncertainty of the transfer process—will it arrive on time? Will there be any issues?</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-primary font-mono font-bold">3</span>
                      <span>The feeling of being powerless and having no better options. He feels stuck with the current system.</span>
                    </li>
                  </ol>
                </CardContent>
              </Card>

              <div className="p-8 bg-gradient-to-br from-primary/10 to-accent/10 rounded-lg border border-primary/20">
                <h3 className="text-2xl font-display font-semibold mb-3">
                  Biggest Secret Desire
                </h3>
                <p className="text-lg leading-relaxed">
                  To reach a point of financial freedom where he no longer has to worry about the cost of sending money home. He dreams of being able to support his family in Nigeria effortlessly, without the stress and frustration he currently experiences.
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <Card>
                  <CardContent className="pt-6">
                    <h3 className="text-xl font-display font-semibold mb-3">
                      Decision-Making Bias
                    </h3>
                    <p className="text-muted-foreground leading-relaxed">
                      He is data-driven and analytical. He researches everything thoroughly, from the best schools for his kids to the latest tech gadgets. However, when it comes to remittances, he feels like he's making a decision with incomplete and misleading information. He is biased towards solutions that are transparent and offer clear, upfront pricing.
                    </p>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="pt-6">
                    <h3 className="text-xl font-display font-semibold mb-3">
                      Common Language
                    </h3>
                    <div className="flex flex-wrap gap-2 mb-3">
                      {["Naira", "Remittance", "Exchange rate", "Transfer fees", "Oga", "Wahala"].map(word => (
                        <Badge key={word} variant="outline" className="font-mono">{word}</Badge>
                      ))}
                    </div>
                    <p className="text-sm text-muted-foreground">
                      Uses a mix of financial terminology and Nigerian expressions in his daily conversations.
                    </p>
                  </CardContent>
                </Card>
              </div>

              <Card className="bg-destructive/5 border-destructive/20">
                <CardContent className="pt-6">
                  <h3 className="text-xl font-display font-semibold mb-4">
                    Top 3 Complaints About Existing Solutions
                  </h3>
                  <div className="space-y-4">
                    <div className="p-4 bg-background rounded-md border-l-4 border-destructive">
                      <p className="font-semibold">"The fees are just too high. It's daylight robbery."</p>
                    </div>
                    <div className="p-4 bg-background rounded-md border-l-4 border-destructive">
                      <p className="font-semibold">"The exchange rate they give you is a joke. It's never the real market rate."</p>
                    </div>
                    <div className="p-4 bg-background rounded-md border-l-4 border-destructive">
                      <p className="font-semibold">"The process is so slow and stressful. You never know if the money will get there on time."</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Emotional Landscape */}
        <section className="py-16 md:py-24 bg-muted/30">
          <div className="container">
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-12">
              Emotional Landscape
            </h2>

            <div className="grid lg:grid-cols-2 gap-12">
              <div>
                <h3 className="text-2xl font-display font-semibold mb-6 text-destructive">
                  Top 3 Dominant Negative Emotions
                </h3>
                <div className="space-y-4">
                  <div className="p-6 bg-red-50 dark:bg-red-950/20 rounded-lg">
                    <h4 className="font-semibold text-lg mb-2">Anger</h4>
                    <p className="text-muted-foreground">
                      At the injustice of the high fees and the feeling of being exploited.
                    </p>
                  </div>
                  <div className="p-6 bg-orange-50 dark:bg-orange-950/20 rounded-lg">
                    <h4 className="font-semibold text-lg mb-2">Anxiety</h4>
                    <p className="text-muted-foreground">
                      About the well-being of his family and the reliability of the transfer process.
                    </p>
                  </div>
                  <div className="p-6 bg-amber-50 dark:bg-amber-950/20 rounded-lg">
                    <h4 className="font-semibold text-lg mb-2">Frustration</h4>
                    <p className="text-muted-foreground">
                      At the lack of better options and the feeling of being trapped in a broken system.
                    </p>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-2xl font-display font-semibold mb-6 text-green-700 dark:text-green-400">
                  Top 3 Positive Emotions From Solving This Problem
                </h3>
                <div className="space-y-4">
                  <div className="p-6 bg-green-50 dark:bg-green-950/20 rounded-lg">
                    <h4 className="font-semibold text-lg mb-2">Peace of Mind</h4>
                    <p className="text-muted-foreground">
                      Knowing that his family will receive the full amount of money he sends, without any deductions or delays.
                    </p>
                  </div>
                  <div className="p-6 bg-emerald-50 dark:bg-emerald-950/20 rounded-lg">
                    <h4 className="font-semibold text-lg mb-2">Empowerment</h4>
                    <p className="text-muted-foreground">
                      Feeling in control of his finances and being able to support his family effectively.
                    </p>
                  </div>
                  <div className="p-6 bg-teal-50 dark:bg-teal-950/20 rounded-lg">
                    <h4 className="font-semibold text-lg mb-2">Happiness</h4>
                    <p className="text-muted-foreground">
                      The joy of being able to provide for his loved ones without the stress and anger that currently accompanies the process.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-12 grid md:grid-cols-3 gap-6">
              <Card>
                <CardContent className="pt-6">
                  <h3 className="text-xl font-display font-semibold mb-4">
                    Beliefs About The World
                  </h3>
                  <ul className="space-y-2 text-sm">
                    <li className="flex items-start gap-2">
                      <span className="text-primary">•</span>
                      <span>"You have to work hard for everything you get in life."</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary">•</span>
                      <span>"Family is the most important thing."</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary">•</span>
                      <span>"Big corporations will always try to take advantage of the little guy."</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>

              <Card className="md:col-span-2">
                <CardContent className="pt-6">
                  <h3 className="text-xl font-display font-semibold mb-4">
                    Biggest Lifestyle Desire
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    To have more time and financial resources to travel back to Nigeria with his wife and children, so they can connect with their heritage and spend quality time with their extended family. He wants his children to understand where they come from and maintain strong bonds with their grandparents, aunts, uncles, and cousins.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Purchasing Behavior */}
        <section id="behavior" className="py-16 md:py-24">
          <div className="container">
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-12">
              Purchasing Habits & Behavior
            </h2>

            <div className="grid lg:grid-cols-2 gap-8 mb-12">
              <Card>
                <CardContent className="pt-6">
                  <h3 className="text-2xl font-display font-semibold mb-6">
                    Top 3 Decision Triggers
                  </h3>
                  <ol className="space-y-4">
                    <li className="flex items-start gap-3">
                      <span className="text-primary font-mono font-bold text-xl">1</span>
                      <div>
                        <strong className="block mb-1">A call from home</strong>
                        <span className="text-muted-foreground text-sm">
                          An unexpected expense or a family emergency is the most common trigger for sending money.
                        </span>
                      </div>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-primary font-mono font-bold text-xl">2</span>
                      <div>
                        <strong className="block mb-1">A bad experience with current provider</strong>
                        <span className="text-muted-foreground text-sm">
                          A particularly high fee, a delayed transfer, or rude customer service will push him to complain to friends.
                        </span>
                      </div>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-primary font-mono font-bold text-xl">3</span>
                      <div>
                        <strong className="block mb-1">A conversation with a trusted friend</strong>
                        <span className="text-muted-foreground text-sm">
                          If a trusted friend in his community were to mention a better way to send money, he would be very open to hearing about it.
                        </span>
                      </div>
                    </li>
                  </ol>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="pt-6">
                  <h3 className="text-2xl font-display font-semibold mb-6">
                    Financial Considerations
                  </h3>
                  <div className="space-y-6">
                    <div>
                      <h4 className="font-semibold mb-2">Prior Purchases For This Pain</h4>
                      <p className="text-muted-foreground text-sm mb-2">
                        He has used Western Union, MoneyGram, and his bank's wire transfer service. He has found them all to be expensive and frustrating in their own ways.
                      </p>
                      <div className="flex flex-wrap gap-2">
                        <Badge variant="outline">Western Union</Badge>
                        <Badge variant="outline">MoneyGram</Badge>
                        <Badge variant="outline">Bank Wire Transfer</Badge>
                      </div>
                    </div>

                    <Separator />

                    <div>
                      <h4 className="font-semibold mb-2">Price Tolerance</h4>
                      <p className="text-muted-foreground text-sm">
                        He is willing to pay a small, fair fee for a reliable and transparent service. He would be very receptive to a low, flat-fee structure or a percentage-based fee that is significantly lower than what he is currently paying. He is more focused on the <strong>total cost</strong> (fee + exchange rate margin) than just the upfront fee.
                      </p>
                    </div>

                    <Separator />

                    <div>
                      <h4 className="font-semibold mb-2">Time Horizon</h4>
                      <p className="text-muted-foreground text-sm">
                        He needs a solution that is <strong>fast and reliable</strong>. He is not willing to wait days for a transfer to go through, especially in an emergency. He expects a modern, digital solution to be near-instantaneous.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            <div 
              className="relative h-96 rounded-lg overflow-hidden"
              style={{
                backgroundImage: "url('/images/remittance-visual.png')",
                backgroundSize: "cover",
                backgroundPosition: "center"
              }}
            >
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/70 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-8">
                <div className="max-w-2xl">
                  <h3 className="text-3xl font-display font-bold mb-3">
                    The Hidden Cost of Remittances
                  </h3>
                  <p className="text-lg text-muted-foreground">
                    In 2023, migrants globally lost <span className="font-mono font-bold text-primary">$51 billion</span> to transaction fees—nearly as much as the entire US foreign aid budget of <span className="font-mono font-bold">$66 billion</span>. For David and millions like him, these aren't just statistics. They represent money that could have paid for his father's medication, his sister's school fees, or his family's emergency fund.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Goals & Desires */}
        <section id="goals" className="py-16 md:py-24 bg-muted/30">
          <div className="container">
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-12">
              Primary Wants & Goals
            </h2>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
              <Card>
                <CardContent className="pt-6">
                  <div className="flex items-center gap-3 mb-4">
                    <TrendingUp className="w-6 h-6 text-primary" />
                    <h3 className="text-xl font-display font-semibold">Wants to Gain</h3>
                  </div>
                  <ul className="space-y-2 text-sm">
                    <li>• More control over his money</li>
                    <li>• More transparency in the transfer process</li>
                    <li>• More peace of mind</li>
                  </ul>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="pt-6">
                  <div className="flex items-center gap-3 mb-4">
                    <Target className="w-6 h-6 text-primary" />
                    <h3 className="text-xl font-display font-semibold">Wants to Be</h3>
                  </div>
                  <p className="text-sm">
                    A reliable and effective provider for his family, both near and far.
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="pt-6">
                  <div className="flex items-center gap-3 mb-4">
                    <Heart className="w-6 h-6 text-primary" />
                    <h3 className="text-xl font-display font-semibold">Wants to Do</h3>
                  </div>
                  <p className="text-sm">
                    Support his family without feeling like he is being taken advantage of.
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="pt-6">
                  <div className="flex items-center gap-3 mb-4">
                    <DollarSign className="w-6 h-6 text-primary" />
                    <h3 className="text-xl font-display font-semibold">Wants to Save</h3>
                  </div>
                  <ul className="space-y-2 text-sm">
                    <li>• Money on fees</li>
                    <li>• Time on the transfer process</li>
                  </ul>
                </CardContent>
              </Card>

              <Card className="md:col-span-2">
                <CardContent className="pt-6">
                  <div className="flex items-center gap-3 mb-4">
                    <MessageCircle className="w-6 h-6 text-primary" />
                    <h3 className="text-xl font-display font-semibold">Wants to Avoid</h3>
                  </div>
                  <p className="text-sm">
                    The stress, anxiety, and anger that he currently associates with sending money home. He wants the process to be seamless and worry-free.
                  </p>
                </CardContent>
              </Card>
            </div>

            <div 
              className="relative h-96 rounded-lg overflow-hidden"
              style={{
                backgroundImage: "url('/images/family-connection.png')",
                backgroundSize: "cover",
                backgroundPosition: "center"
              }}
            >
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-transparent" />
            </div>
          </div>
        </section>

        {/* Empathy Map */}
        <section className="py-16 md:py-24">
          <div className="container">
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-4">
              Empathy Map
            </h2>
            <p className="text-lg text-muted-foreground mb-12 max-w-3xl">
              Understanding David's complete sensory and emotional experience helps us design solutions that truly resonate with his needs.
            </p>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              <Card>
                <CardContent className="pt-6">
                  <h3 className="text-xl font-display font-semibold mb-4">👁️ Seeing</h3>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li>• High fees advertised on websites</li>
                    <li>• Long lines at physical transfer locations</li>
                    <li>• News articles about the high cost of remittances</li>
                    <li>• His parents' aging faces on video calls</li>
                  </ul>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="pt-6">
                  <h3 className="text-xl font-display font-semibold mb-4">💭 Thinking</h3>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li>• "There has to be a better way to do this"</li>
                    <li>• "Why am I losing so much money?"</li>
                    <li>• "Are my parents okay?"</li>
                    <li>• "Am I doing enough for them?"</li>
                  </ul>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="pt-6">
                  <h3 className="text-xl font-display font-semibold mb-4">👂 Hearing</h3>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li>• His wife's concerns about their budget</li>
                    <li>• His friends' complaints about the same remittance problems</li>
                    <li>• His parents' gratitude mixed with unspoken pressure</li>
                  </ul>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="pt-6">
                  <h3 className="text-xl font-display font-semibold mb-4">❤️ Feeling</h3>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li>• Angry at exploitative companies</li>
                    <li>• Frustrated by lack of options</li>
                    <li>• Anxious about family emergencies</li>
                    <li>• Guilty about not doing more</li>
                    <li>• Responsible for everyone's well-being</li>
                  </ul>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="pt-6">
                  <h3 className="text-xl font-display font-semibold mb-4">💬 Saying</h3>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li>• "The fees are ridiculous!"</li>
                    <li>• "I wish there was a cheaper way to send money"</li>
                    <li>• "I hate dealing with these companies"</li>
                  </ul>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="pt-6">
                  <h3 className="text-xl font-display font-semibold mb-4">🏃 Doing</h3>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li>• Sending money every month despite high costs</li>
                    <li>• Complaining to friends and family about fees</li>
                    <li>• Researching ways to save money in other areas</li>
                    <li>• Checking exchange rates obsessively</li>
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Key Insights Summary */}
        <section className="py-16 md:py-24 bg-primary/5">
          <div className="container">
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">
                Key Insights for Product Development
              </h2>
              <p className="text-lg text-muted-foreground mb-12">
                Understanding David's problem-aware stage means recognizing that he knows he's being hurt by high fees, but he doesn't yet know that better solutions exist. Your marketing should focus on:
              </p>

              <div className="grid md:grid-cols-2 gap-6 text-left">
                <Card>
                  <CardContent className="pt-6">
                    <h3 className="text-xl font-display font-semibold mb-3">
                      Agitate the Problem
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      Show him exactly how much money he's losing. Make the pain visible and quantifiable. Use his language: "daylight robbery," "hidden fees," "terrible exchange rates."
                    </p>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="pt-6">
                    <h3 className="text-xl font-display font-semibold mb-3">
                      Introduce the Solution
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      Present your app as the answer he didn't know existed. Emphasize transparency, competitive rates, and speed. Show him the math: how much he'll save per transfer.
                    </p>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="pt-6">
                    <h3 className="text-xl font-display font-semibold mb-3">
                      Build Trust Quickly
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      He's cynical about financial institutions. Use social proof from his community, transparent pricing, and security guarantees. Show him he's not alone in this frustration.
                    </p>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="pt-6">
                    <h3 className="text-xl font-display font-semibold mb-3">
                      Make It Easy
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      He's tech-savvy but time-poor. The onboarding must be seamless. Show him he can start sending money in minutes, not hours or days.
                    </p>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="py-12 border-t border-border">
          <div className="container">
            <div className="text-center text-sm text-muted-foreground">
              <p className="mb-2">
                This customer avatar is based on research into US diaspora communities and remittance market data from the World Bank, Migration Policy Institute, and industry reports.
              </p>
              <p>
                Created for money transfer application targeting customers in Haiti, Jamaica, Nigeria, Colombia, Dominican Republic, Ethiopia, Congo, Kenya, and Somalia.
              </p>
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
}
