import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { User, Award, Mic, Video, Globe, ExternalLink } from "lucide-react";
import { ClickableImage } from "./ClickableImage";
import myPicture from "@/assets/my_picture.jpg";
import studentLeader from "@/assets/studentleader.jpeg";
import storySlam1 from "@/assets/GCSP_StorySlam.jpeg";
import storySlam2 from "@/assets/GCSP_StorySlam2.jpeg";
import gcspHeadshot2026 from "@/assets/gcsp_headshot_2026.jpg.asset.json";
import gcspGoudaNight2026 from "@/assets/gcsp_gouda_night_2026.jpg.asset.json";
import gcspTabling2026 from "@/assets/gcsp_tabling_2026.jpg.asset.json";
import gcspEventPresenting2026 from "@/assets/gcsp_event_presenting_2026.jpg.asset.json";
import gcspRomePoster from "@/assets/gcsp_rome_poster.png.asset.json";
import gcspRomePosterFull from "@/assets/gcsp_rome_poster_full.png.asset.json";
import gcspRomeSession from "@/assets/gcsp_rome_session.png.asset.json";
import gcspRomeGroup from "@/assets/gcsp_rome_group.png.asset.json";

export function AboutSection() {
  return (
    <section id="about" className="min-h-screen py-12 px-6 scroll-mt-4">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center gap-3 mb-8">
          <div className="p-3 rounded-lg bg-accent">
            <User className="h-6 w-6 text-accent-foreground" />
          </div>
          <h2 className="text-3xl font-bold text-[hsl(var(--heading-primary))]">About Me</h2>
        </div>
        
        <Card className="p-8 mb-6">
          <div className="flex flex-col md:flex-row gap-8 items-start">
            <div className="flex-shrink-0">
              <ClickableImage 
                src={myPicture} 
                alt="Kenisha Kaushal - Fulton Ambassador" 
                className="w-48 h-48 rounded-lg object-cover shadow-lg"
              />
            </div>
            
            <div className="flex-1 space-y-6">
              <div>
                <h3 className="text-xl font-semibold mb-3 text-[hsl(var(--heading-primary))]">Introduction</h3>
                <div className="space-y-2 text-foreground">
                  <p><strong>Name:</strong> Kenisha Kaushal</p>
                  <p><strong>University:</strong> Arizona State University</p>
                  <p><strong>Major:</strong> Computer Science (Software Engineering)</p>
                  <p><strong>Grand Challenge Theme:</strong> Joy of Living</p>
                  <p><strong>Submission Date:</strong> Spring 2027</p>
                </div>
              </div>
              
              <div>
                <h3 className="text-xl font-semibold mb-3 text-[hsl(var(--heading-primary))]">About This Portfolio</h3>
                <div className="space-y-4 text-foreground leading-relaxed">
                  <p>
                    When I first joined Arizona State University as a Computer Science major, I knew I wanted to do more than just learn how to code — I wanted to understand how technology could make people's lives more meaningful. The Grand Challenges Scholars Program (GCSP) became the space where that question evolved into a lifelong pursuit. The National Academy of Engineering's Grand Challenges call on students to use innovation, collaboration, and empathy to solve the world's most pressing problems. Within that vision, I chose to explore the theme "Joy of Living" — a challenge that asks us to use technology not just for efficiency or power, but for human flourishing.
                  </p>
                  <p>
                    This portfolio captures my four-year journey through the GCSP framework — a process of learning to see engineering as both a technical and human-centered discipline. Across each of the five competencies — Multidisciplinary, Entrepreneurship, Multicultural Awareness, Service Learning, and Talent — I've engaged in experiences that taught me how to design for joy, connection, and ethical impact. Guided by the theme "Joy of Living," my GCSP journey reflects how I've used technology to create meaningful human experiences through innovation and empathy.
                  </p>
                  <p><strong>Competency Highlights:</strong></p>
                  <ul className="space-y-2 ml-4">
                    <li className="text-foreground leading-relaxed flex gap-2">
                      <span className="text-[hsl(var(--primary))] mt-1">•</span>
                      <span><strong>Talent Competency:</strong> Completed Honors Research (HON 492 & 493) under Dr. Mina Johnson, exploring how extended reality (XR) and artificial intelligence (AI) can foster more human-centered design.</span>
                    </li>
                    <li className="text-foreground leading-relaxed flex gap-2">
                      <span className="text-[hsl(var(--primary))] mt-1">•</span>
                      <span><strong>Multidisciplinary Competency:</strong> Fulfilled through FSE 150: Grand Challenges for Engineering and STS 330: Information Technology and Artificial Intelligence, connecting technical problem-solving with ethical and societal impact.</span>
                    </li>
                    <li className="text-foreground leading-relaxed flex gap-2">
                      <span className="text-[hsl(var(--primary))] mt-1">•</span>
                      <span><strong>Entrepreneurship Competency:</strong> Achieved through Venture Devils, where I developed Kavvy, a startup connecting writers with publishers and transforming creative ideas into viable ventures.</span>
                    </li>
                    <li className="text-foreground leading-relaxed flex gap-2">
                      <span className="text-[hsl(var(--primary))] mt-1">•</span>
                      <span><strong>Service Learning Competency:</strong> Contributed through Engineering Projects in Community Service (EPICS) and over 40 hours as a Fulton Ambassador, mentoring first-year students and supporting engineering outreach.</span>
                    </li>
                    <li className="text-foreground leading-relaxed flex gap-2">
                      <span className="text-[hsl(var(--primary))] mt-1">•</span>
                      <span><strong>Multicultural Competency:</strong> To be completed through the DAAD Research Internship and EPICS Abroad experience.</span>
                    </li>
                  </ul>
                  <p>
                    Ultimately, this portfolio is more than a collection of experiences — it is the story of how I learned to use code, creativity, and compassion to bring the Joy of Living to life, one thoughtful design at a time.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Card>

        <div className="bg-gradient-to-br from-[hsl(var(--primary)/0.05)] to-[hsl(var(--accent)/0.05)] rounded-lg p-8 mb-6">
          <div className="flex items-center gap-3 mb-6">
            <Award className="h-6 w-6 text-[hsl(var(--primary))]" />
            <h3 className="text-2xl font-bold text-[hsl(var(--heading-primary))]">
              My GCSP Journey Highlights
            </h3>
          </div>
          
          <div className="space-y-6">
            {/* Student Leader Card */}
            <Card className="border-2 border-[hsl(var(--primary)/0.2)] hover:border-[hsl(var(--primary)/0.4)] transition-all duration-300 hover:shadow-lg">
              <CardHeader>
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-lg bg-[hsl(var(--primary)/0.1)]">
                    <Award className="h-6 w-6 text-[hsl(var(--primary))]" />
                  </div>
                  <div className="flex-1">
                    <CardTitle className="text-2xl mb-2">
                      Student Leader – Grand Challenges Scholars Program
                    </CardTitle>
                    <CardDescription className="text-base">
                      Spring 2025
                    </CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-foreground leading-relaxed">
                  As a Student Leader for ASU's GCSP chapter, I mentored over 100 multidisciplinary scholars 
                  while coordinating events, newsletters, and social media to foster community engagement. 
                  Key contributions included:
                </p>
                
                <ul className="space-y-2 ml-4">
                  <li className="text-foreground leading-relaxed flex gap-2">
                    <span className="text-[hsl(var(--primary))] mt-1">•</span>
                    <span>Mentoring and supporting scholars in their academic and research pursuits.</span>
                  </li>
                  <li className="text-foreground leading-relaxed flex gap-2">
                    <span className="text-[hsl(var(--primary))] mt-1">•</span>
                    <span>Organizing signature events such as "Design and Pitch a Research Poster" and "Spill the Story!" 
                    to build skills in research communication and storytelling.</span>
                  </li>
                  <li className="text-foreground leading-relaxed flex gap-2">
                    <span className="text-[hsl(var(--primary))] mt-1">•</span>
                    <span>Cultivating an inclusive and connected GCSP community through consistent engagement, 
                    outreach, and event leadership.</span>
                  </li>
                </ul>

                <p className="text-foreground leading-relaxed">
                  This role strengthened my leadership, creativity, and communication skills while allowing me to 
                  contribute meaningfully to a community dedicated to addressing global challenges. Most rewarding 
                  was the mutual inspiration—guiding others while learning from their passion and ingenuity.
                </p>

                <div className="mt-6">
                  <ClickableImage 
                    src={studentLeader} 
                    alt="GCSP Student Leader Journey Infographic" 
                    className="w-full rounded-lg shadow-lg"
                  />
                </div>
              </CardContent>
            </Card>

            {/* Student Leader Card - Fall 2026 */}
            <Card className="border-2 border-[hsl(var(--primary)/0.2)] hover:border-[hsl(var(--primary)/0.4)] transition-all duration-300 hover:shadow-lg">
              <CardHeader>
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-lg bg-[hsl(var(--primary)/0.1)]">
                    <Award className="h-6 w-6 text-[hsl(var(--primary))]" />
                  </div>
                  <div className="flex-1">
                    <CardTitle className="text-2xl mb-2">
                      Student Leader – Grand Challenges Scholars Program
                    </CardTitle>
                    <CardDescription className="text-base">
                      Fall 2026
                    </CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-foreground leading-relaxed">
                  After first serving as a GCSP Student Leader in Spring 2025 and returning to the role in
                  Fall 2026, I had the opportunity not only to give back to the GCSP community at Arizona
                  State University, but also to reflect on my own growth throughout my undergraduate journey.
                </p>

                <p className="text-foreground leading-relaxed">
                  Looking back at the sophomore who first stepped into this position and comparing that
                  experience to who I am today as a senior, I recognize how much I have grown, both personally
                  and professionally. Returning to this role gave me a new perspective on leadership, community
                  engagement, and the importance of creating meaningful experiences for other students. It was
                  a reminder of how much can change in just a few semesters and how rewarding it is to
                  contribute to a community that has also played a role in my own development.
                </p>

                <p className="text-foreground leading-relaxed">
                  Throughout the semester, I had the opportunity to participate in and contribute to several
                  GCSP events, engage with prospective students during a tabling event, and connect with
                  members of the broader ASU community who were interested in learning more about the program.
                  I also had the opportunity to take a professional headshot at one of our GCSP events. Being a
                  GCSP Student Leader for a second time has allowed me to experience this position from two
                  different stages of my college journey. More than just a leadership role, it has been an
                  opportunity to give back to a community that has been part of my growth at ASU, while helping
                  create that same sense of community and belonging for others.
                </p>

                <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
                  <ClickableImage
                    src={gcspHeadshot2026.url}
                    alt="Professional headshot taken at a GCSP event"
                    className="w-full h-72 object-cover object-top rounded-lg shadow-lg"
                  />
                  <ClickableImage
                    src={gcspTabling2026.url}
                    alt="Kenisha tabling for the Grand Challenges Scholars Program"
                    className="w-full h-72 object-cover object-top rounded-lg shadow-lg"
                  />
                  <ClickableImage
                    src={gcspGoudaNight2026.url}
                    alt="Kenisha at A Gouda Night of Research, a GCSP event"
                    className="w-full h-72 object-cover object-top rounded-lg shadow-lg"
                  />
                  <ClickableImage
                    src={gcspEventPresenting2026.url}
                    alt="Kenisha presenting to students at a GCSP event"
                    className="w-full h-72 object-cover object-top rounded-lg shadow-lg"
                  />
                </div>
              </CardContent>
            </Card>

            {/* StorySlam Card */}
            <Card className="border-2 border-[hsl(var(--accent)/0.2)] hover:border-[hsl(var(--accent)/0.4)] transition-all duration-300 hover:shadow-lg">
              <CardHeader>
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-lg bg-[hsl(var(--accent)/0.1)]">
                    <Mic className="h-6 w-6 text-[hsl(var(--accent))]" />
                  </div>
                  <div className="flex-1">
                     <CardTitle className="text-2xl mb-2">
                      GCSP StorySlam
                    </CardTitle>
                    <CardDescription className="text-base">
                      February 1, 2025
                    </CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-foreground leading-relaxed">
                  I had the privilege of participating in the GCSP StorySlam, a platform for students to share 
                  personal stories, experiences, and insights. This event celebrated diverse voices, emphasizing 
                  empathy, authenticity, and the power of narrative.
                </p>
                
                <ul className="space-y-2 ml-4">
                  <li className="text-foreground leading-relaxed flex gap-2">
                    <span className="text-[hsl(var(--accent))] mt-1">•</span>
                    <span>Shared my own story, connecting personal experiences with broader GCSP themes.</span>
                  </li>
                  <li className="text-foreground leading-relaxed flex gap-2">
                    <span className="text-[hsl(var(--accent))] mt-1">•</span>
                    <span>Engaged with fellow storytellers to foster understanding and inspire dialogue within 
                    the GCSP community.</span>
                  </li>
                  <li className="text-foreground leading-relaxed flex gap-2">
                    <span className="text-[hsl(var(--accent))] mt-1">•</span>
                    <span>Highlighted the role of storytelling as a tool for learning, reflection, and 
                    community building.</span>
                  </li>
                </ul>

                <p className="text-foreground leading-relaxed">
                  This experience reinforced my belief in the joy of learning through sharing and reflection, 
                  demonstrating how storytelling can inspire curiosity, empathy, and growth in both the storyteller 
                  and the audience.
                </p>

                <div className="mt-6 space-y-4">
                  <a 
                    href="https://youtu.be/GQPQLSi8gs0?si=4RJ2FHHgLPsOOalb" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors"
                  >
                    <Video className="h-5 w-5" />
                    <span>Watch StorySlam Performance</span>
                  </a>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <ClickableImage 
                      src={storySlam1} 
                      alt="GCSP StorySlam participants group photo" 
                      className="w-full rounded-lg shadow-lg object-cover"
                    />
                    <ClickableImage 
                      src={storySlam2} 
                      alt="GCSP StorySlam event presentation" 
                      className="w-full rounded-lg shadow-lg object-cover"
                    />
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* GCSP Annual Conference Card */}
            <Card className="border-2 border-[hsl(var(--primary)/0.2)] hover:border-[hsl(var(--primary)/0.4)] transition-all duration-300 hover:shadow-lg">
              <CardHeader>
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-lg bg-[hsl(var(--primary)/0.1)]">
                    <Globe className="h-6 w-6 text-[hsl(var(--primary))]" />
                  </div>
                  <div className="flex-1">
                    <CardTitle className="text-2xl mb-2">
                      GCSP Annual Conference
                    </CardTitle>
                    <CardDescription className="text-base">
                      Rome, Italy · February 13–16, 2026
                    </CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-foreground leading-relaxed">
                  From February 13–16, 2026, I had the privilege of representing Arizona State University at
                  the Grand Challenges Scholars Program (GCSP) Annual Conference at Sapienza Università di Roma
                  in Rome, Italy. The experience brought together students, faculty, and academic leaders from
                  different universities and backgrounds, creating an opportunity to exchange ideas, learn from
                  diverse perspectives, and reflect on the role of engineering in addressing some of the
                  world's most pressing challenges.
                </p>

                <p className="text-foreground leading-relaxed">
                  The phrase <em>"All roads lead to Rome"</em> became a meaningful reflection of my experience
                  throughout the conference. Beyond its connection to the city itself, it represented how
                  individual academic and professional journeys are connected to something much larger: our
                  universities, mentors, families, and, ultimately, the communities we aim to serve.
                </p>

                <p className="text-foreground leading-relaxed">
                  One of my biggest takeaways came from <strong>Yannis Yortsos' session</strong>, which
                  emphasized the growing importance of artificial intelligence and machine learning across
                  engineering disciplines. Regardless of specialization, engineers increasingly need to
                  understand the foundations of AI, including machine learning, neural networks, and
                  reinforcement learning. As a Computer Science student, this reinforced the importance of
                  looking beyond technical implementation and understanding the broader implications of the
                  technologies we build.
                </p>

                <p className="text-foreground leading-relaxed">
                  Building on my involvement with the <strong>ASU Mesh Labs Ethical AI Guild</strong>, I was
                  particularly interested in conversations surrounding AI ethics, accountability, and long-term
                  societal impact. The discussions reinforced an important principle: technological innovation
                  must be accompanied by responsibility, transparency, and consideration of its consequences.
                </p>

                <p className="text-foreground leading-relaxed">
                  Another idea that particularly resonated with me was the shift from human-centered design
                  toward <strong>equity-focused, community-centered design</strong>. This perspective challenged
                  me to think beyond designing solutions for individual users and instead consider how
                  technology and engineering can intentionally prioritize underserved communities, promote
                  accessibility, and advance fairness and inclusion.
                </p>

                <p className="text-foreground leading-relaxed">
                  The conference also provided opportunities to learn from and connect with individuals whose
                  academic journeys and perspectives broadened my understanding of interdisciplinary
                  collaboration. I particularly appreciated my conversations with{" "}
                  <strong>Bindiganavale Ramakrishna</strong> about his academic journey and the opportunity to
                  learn from <strong>Andrea Micangeli</strong> and his vision for the program.
                </p>

                <p className="text-foreground leading-relaxed">
                  Beyond the conference sessions, exploring Rome sparked early ideas for potential projects at
                  the intersection of technology, culture, and accessibility. Although these ideas were still in
                  their early stages, the experience encouraged me to think about how technology can connect
                  disciplines and address challenges that extend beyond traditional engineering boundaries.
                </p>

                <p className="text-foreground leading-relaxed">
                  I am incredibly grateful to the <strong>Grand Challenges Scholars Program at Arizona State
                  University</strong>, Professor <strong>Amy Trowbridge</strong>, Professor{" "}
                  <strong>Haolin Zhu</strong>, my mentors, faculty, and my parents for making this opportunity
                  possible. Representing ASU on an international platform was a meaningful milestone in my
                  academic journey.
                </p>

                <p className="text-foreground leading-relaxed">
                  Ultimately, this experience reinforced the value of interdisciplinary thinking, ethical
                  innovation, and designing with communities in mind. It reminded me that the impact of
                  engineering is not defined solely by what we build, but also by who we build it for and the
                  challenges we choose to address.
                </p>

                <div className="mt-6 space-y-4">
                  <a
                    href="https://lnkd.in/gJbtF6X8"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors"
                  >
                    <ExternalLink className="h-5 w-5" />
                    <span>View Conference Research Poster</span>
                  </a>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <ClickableImage
                      src={gcspRomePoster.url}
                      alt="Kenisha beside her conference poster, Code & Creativity: Engineering Technology for the Joy of Living"
                      className="w-full aspect-[3/4] object-cover object-top rounded-lg shadow-lg"
                    />
                    <ClickableImage
                      src={gcspRomePosterFull.url}
                      alt="Kenisha standing next to her GCSP Annual Conference poster board in Rome"
                      className="w-full aspect-[3/4] object-cover object-top rounded-lg shadow-lg"
                    />
                    <ClickableImage
                      src={gcspRomeSession.url}
                      alt="Session slide: AI and the Grand Challenges Scholars Program — Embracing the Singularity, GCSP Annual Meeting 2026, Roma, Italy"
                      className="w-full aspect-[3/4] object-cover object-top rounded-lg shadow-lg"
                    />
                    <ClickableImage
                      src={gcspRomeGroup.url}
                      alt="Group of GCSP scholars taking a selfie above the rooftops of Rome"
                      className="w-full aspect-[3/4] object-cover object-center rounded-lg shadow-lg"
                    />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        <Card className="p-8 mb-6">
          <h3 className="text-xl font-semibold mb-4 text-[hsl(var(--heading-primary))]">
            Becoming a Grand Challenges Scholar
          </h3>
          <div className="space-y-4 text-foreground leading-relaxed">
            <p>
              [Provide an overview and reflection on your overall GCSP experience. Discuss how your coursework and 
              experiences helped you achieve GCSP goals in each of the five competency areas.]
            </p>
            <p>
              [Describe the connectivity across your experiences in the five competencies addressing your chosen 
              Grand Challenges theme. Include specific examples and evidence from your portfolio.]
            </p>
            <p>
              [Explain how the experience helped you as an engineer and prepared you for your future career plans. 
              Share your overall opinion of your GCSP experience.]
            </p>
          </div>
        </Card>
      </div>
    </section>
  );
}
