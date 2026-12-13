import bcrypt from "bcryptjs";
import { calculateReadingTime } from "@/lib/utils";
import type { LibSQLDatabase } from "drizzle-orm/libsql";
import * as schema from "./schema";
import { count } from "drizzle-orm";

export async function seedDatabaseIfEmpty(
  db: LibSQLDatabase<typeof schema>,
  force = false
): Promise<boolean> {
  const [{ value: userCount }] = await db
    .select({ value: count() })
    .from(schema.users);

  if (userCount > 0 && !force) {
    return false;
  }

  const now = new Date().toISOString();
  const adminEmail = process.env.ADMIN_EMAIL || "mdfarhanshariarnirzon@gmail.com";
  const adminPassword = process.env.ADMIN_PASSWORD || "Admin@12345";
  const adminName = process.env.ADMIN_NAME || "Md Farhan Shariar Nirzon";
  const githubUsername = process.env.GITHUB_USERNAME || "mdfarhan475";

  if (force) {
    await db.delete(schema.messages);
    await db.delete(schema.timelineEntries);
    await db.delete(schema.skills);
    await db.delete(schema.posts);
    await db.delete(schema.projects);
    await db.delete(schema.siteProfile);
    await db.delete(schema.siteAnalytics);
    await db.delete(schema.users);
  }

  const passwordHash = await bcrypt.hash(adminPassword, 10);

  await db.insert(schema.users).values({
    email: adminEmail,
    name: adminName,
    passwordHash,
    role: "admin",
    createdAt: now,
  });


  await db.insert(schema.siteProfile).values({
    fullName: adminName,
    headline:
      "B.Sc. CSE student at Uttara University building Android apps with Kotlin and growing brands with digital marketing.",
    typingRoles: JSON.stringify([
      "Android Developer (Kotlin)",
      "CSE Student at Uttara University",
      "Firebase & Room Enthusiast",
      "Digital Marketing Learner",
    ]),
    bio: "I am a motivated Computer Science and Engineering student at Uttara University, Dhaka. I have hands-on experience building Android apps in Kotlin with Fragments, Room Database and Firebase Authentication, and I have trained in SEO, content and social media marketing. I love turning ideas into clean, usable products and I am always learning.",
    location: "Uttara, Dhaka, Bangladesh",
    email: adminEmail,
    githubUsername,
    linkedinUrl: "",
    twitterUrl: "",
    websiteUrl: "",
    resumeSummary:
      "Aspiring and motivated B.Sc. in Computer Science and Engineering student at Uttara University with hands-on experience in Android app development using Kotlin and digital marketing strategies. Eager to apply technical skills, creativity and problem-solving abilities to contribute effectively to a progressive organization, while continuously learning and growing in a professional environment.",
    availableForWork: true,
    updatedAt: now,
  });

  await db.insert(schema.siteAnalytics).values({
    key: "total_page_views",
    count: 0,
    updatedAt: now,
  });

  await db.insert(schema.projects).values([
    {
      slug: "android-kotlin-app-projects",
      title: "Android App Projects with Kotlin",
      summary:
        "Multiple Android applications built with Kotlin, Fragments, RecyclerView, Room Database and Firebase Authentication.",
      description:
        "A collection of Android apps developed during my 6-month App Development in Kotlin training at Creative IT Institute (2024). The focus was clean architecture, responsive Material UI, offline-first storage and secure user accounts.",
      architectureNotes: `### App Architecture
- **UI layer**: Activities hosting Fragments, with RecyclerView lists and Material Components for a consistent, responsive interface.
- **Local data**: Room Database (entities, DAOs and a database class) stores data on the device so the app keeps working offline.
- **Authentication**: Firebase Authentication handles account registration, login and session state.
- **Structure**: Code is separated into UI, data and helper layers to keep screens small and easy to maintain.`,
      challengesFaced: `### Challenges & Learnings
1. **Offline persistence**: Learned to design Room entities and queries so data survives restarts and stays consistent with the UI.
2. **Fragment lifecycle**: Managing navigation and state between Fragments without losing user input.
3. **Secure sign-in flow**: Validating input and handling Firebase Authentication errors with clear messages for users.`,
      tags: JSON.stringify([
        "Kotlin",
        "Android",
        "Room",
        "Firebase",
        "Material UI",
      ]),
      liveUrl: "",
      githubUrl: `https://github.com/${githubUsername}`,
      coverImage: "/images/project-1.svg",
      featured: true,
      published: true,
      views: 0,
      sortOrder: 1,
      createdAt: "2024-10-01T10:00:00.000Z",
      updatedAt: now,
    },
    {
      slug: "digital-marketing-campaigns",
      title: "Digital Marketing & SEO Campaigns",
      summary:
        "Simulated campaigns covering keyword research, on-page SEO, Google Analytics reporting and Facebook Ads Manager scheduling.",
      description:
        "Practical campaign work from my 6-month Digital Marketing course at Future IT Institute (2023). I planned and ran simulated campaigns end to end, from research to analysis.",
      architectureNotes: `### Campaign Workflow
- **Research**: Keyword research to find search terms worth targeting.
- **On-page SEO**: Optimized titles, meta descriptions and keyword placement on sample blog posts.
- **Outreach**: Designed and scheduled posts with Facebook Ads Manager to simulate targeted audiences.
- **Reporting**: Prepared reports in Google Analytics and used the results to refine the strategy.`,
      challengesFaced: `### Challenges & Learnings
1. **Choosing keywords**: Balancing search volume against competition.
2. **Reading analytics**: Turning raw traffic numbers into clear next steps.`,
      tags: JSON.stringify(["SEO", "SEM", "Google Analytics", "Facebook Ads"]),
      liveUrl: "",
      githubUrl: "",
      coverImage: "/images/project-4.svg",
      featured: true,
      published: true,
      views: 0,
      sortOrder: 2,
      createdAt: "2023-12-01T10:00:00.000Z",
      updatedAt: now,
    },
    {
      slug: "personal-portfolio-platform",
      title: "Personal Portfolio Platform (This Website)",
      summary:
        "Database-backed portfolio with admin dashboard, Markdown blog, JWT login, analytics and GitHub integration.",
      description:
        "The website you are viewing, built as a university project. Every project, article, skill and timeline entry is stored in a database and managed from a secure admin dashboard.",
      architectureNotes: `### System Architecture
- **Frontend**: Next.js App Router, React and Tailwind CSS with a light/dark theme that follows the OS preference.
- **Backend**: Next.js route handlers with Drizzle ORM on SQLite (Turso LibSQL in production).
- **Auth**: Passwords hashed with bcrypt, sessions in HttpOnly JWT cookies.
- **Content**: Markdown posts with syntax-highlighted code, reading time and view counters.`,
      challengesFaced: `### Challenges & Learnings
1. **Zero horizontal overflow** across mobile and desktop layouts.
2. **Protecting admin routes** both in pages and in every API endpoint.
3. **Flash-free theming** by applying the theme before first paint.`,
      tags: JSON.stringify(["Next.js", "TypeScript", "SQLite", "Tailwind CSS"]),
      liveUrl: "",
      githubUrl: `https://github.com/${githubUsername}`,
      coverImage: "/images/project-3.svg",
      featured: true,
      published: true,
      views: 0,
      sortOrder: 3,
      createdAt: "2026-12-01T10:00:00.000Z",
      updatedAt: now,
    },
  ]);

  const blogPostsInput = [
    {
      slug: "getting-started-with-room-database-in-kotlin",
      title: "Getting Started with Room Database in Kotlin",
      excerpt:
        "A beginner-friendly walkthrough of entities, DAOs and the database class for offline storage in Android apps.",
      tags: ["Kotlin", "Android", "Room"],
      coverImage: "/images/project-1.svg",
      createdAt: "2026-12-05T09:00:00.000Z",
      content: `## Why Room?

Room is Android's persistence library on top of SQLite. It checks your queries at compile time and removes most of the boilerplate, so your app can keep working **offline**.

Room has three main parts:

1. **Entity**: a table in the database.
2. **DAO**: the functions used to read and write data.
3. **Database**: the class that ties everything together.

### 1. Entity

\`\`\`kotlin
@Entity(tableName = "notes")
data class Note(
    @PrimaryKey(autoGenerate = true) val id: Int = 0,
    val title: String,
    val body: String
)
\`\`\`

### 2. DAO

\`\`\`kotlin
@Dao
interface NoteDao {
    @Insert
    suspend fun insert(note: Note)

    @Query("SELECT * FROM notes ORDER BY id DESC")
    fun getAll(): kotlinx.coroutines.flow.Flow<List<Note>>

    @Delete
    suspend fun delete(note: Note)
}
\`\`\`

### 3. Database

\`\`\`kotlin
@Database(entities = [Note::class], version = 1)
abstract class AppDatabase : RoomDatabase() {
    abstract fun noteDao(): NoteDao
}
\`\`\`

> **Tip**: Always call database functions off the main thread. Suspend functions and Flow make this easy.`,
    },
    {
      slug: "firebase-authentication-basics-for-android",
      title: "Firebase Authentication Basics for Android",
      excerpt:
        "How to add email and password registration and login to a Kotlin app using Firebase Authentication.",
      tags: ["Firebase", "Kotlin", "Security"],
      coverImage: "/images/project-3.svg",
      createdAt: "2026-12-08T09:00:00.000Z",
      content: `## The idea

Firebase Authentication lets you add secure sign-in without building your own server or storing passwords yourself.

### Register a user

\`\`\`kotlin
val auth = FirebaseAuth.getInstance()

auth.createUserWithEmailAndPassword(email, password)
    .addOnCompleteListener { task ->
        if (task.isSuccessful) {
            // account created and signed in
        } else {
            // show task.exception?.message
        }
    }
\`\`\`

### Sign in

\`\`\`kotlin
auth.signInWithEmailAndPassword(email, password)
    .addOnCompleteListener { task ->
        if (task.isSuccessful) {
            // open the home screen
        }
    }
\`\`\`

### Good habits

- Validate email format and password length before calling Firebase.
- Show clear error messages to the user.
- Never log passwords.`,
    },
    {
      slug: "seo-basics-for-beginners",
      title: "SEO Basics for Beginners",
      excerpt:
        "Simple on-page SEO steps I learned in digital marketing: keywords, titles, meta descriptions and analytics.",
      tags: ["SEO", "Marketing", "Analytics"],
      coverImage: "/images/project-4.svg",
      createdAt: "2026-12-10T09:00:00.000Z",
      content: `## What is SEO?

Search Engine Optimization helps people find your content on Google. Here are the basics I practiced during my digital marketing course.

### On-page checklist

| Item | What to do |
| :--- | :--- |
| Keyword | Pick one main phrase people really search for |
| Title | Include the keyword, keep it under about 60 characters |
| Meta description | Summarize the page in about 155 characters |
| Headings | Use one H1 and clear H2 sections |

### Measure the result

Use **Google Analytics** to see which pages get visitors, then improve the pages that underperform. SEO is a loop: research, publish, measure, refine.`,
    },
  ];

  await db.insert(schema.posts).values(
    blogPostsInput.map((post) => ({
      slug: post.slug,
      title: post.title,
      excerpt: post.excerpt,
      content: post.content,
      tags: JSON.stringify(post.tags),
      coverImage: post.coverImage,
      readingTimeMinutes: calculateReadingTime(post.content),
      published: true,
      views: 0,
      createdAt: post.createdAt,
      updatedAt: now,
    }))
  );

  const skillSeed: Array<[string, string, number, string]> = [
    ["Kotlin Programming", "Mobile Development", 80, "1+ yr"],
    ["Android Development", "Mobile Development", 78, "1+ yr"],
    ["Fragments & RecyclerView", "Mobile Development", 75, "1+ yr"],
    ["Room Database", "Mobile Development", 72, "1+ yr"],
    ["Firebase Authentication", "Backend & Tools", 74, "1+ yr"],
    ["REST APIs", "Backend & Tools", 65, "1 yr"],
    ["Git & GitHub", "Backend & Tools", 75, "2+ yrs"],
    ["Android Studio", "Backend & Tools", 82, "1+ yr"],
    ["SEO & SEM", "Digital Marketing", 78, "1+ yr"],
    ["Social Media & Content Marketing", "Digital Marketing", 76, "1+ yr"],
    ["Google Analytics", "Digital Marketing", 72, "1+ yr"],
    ["Facebook Ads Manager", "Digital Marketing", 70, "1+ yr"],
    ["Microsoft Office", "General", 85, "3+ yrs"],
    ["UI/UX Design Principles", "General", 70, "1+ yr"],
    ["Bengali (Native)", "Languages", 100, "Native"],
    ["English", "Languages", 75, "Working"],
  ];

  await db.insert(schema.skills).values(
    skillSeed.map(([name, category, proficiency, yearsExperience], idx) => ({
      name,
      category,
      proficiency,
      yearsExperience,
      sortOrder: idx + 1,
      createdAt: now,
    }))
  );

  await db.insert(schema.timelineEntries).values([
    {
      type: "education",
      title: "B.Sc. in Computer Science and Engineering",
      organization: "Uttara University",
      location: "Dhaka, Bangladesh",
      startDate: "2024",
      endDate: "Present",
      current: true,
      summary:
        "Currently pursuing a Bachelor of Science in Computer Science and Engineering.",
      highlights: JSON.stringify([
        "Studying programming, data structures, databases and software engineering.",
        "Applying coursework in personal Android and web projects.",
      ]),
      tags: JSON.stringify(["CSE", "Programming", "Databases"]),
      sortOrder: 1,
      createdAt: now,
    },
    {
      type: "experience",
      title: "App Development in Kotlin (6-Month Training)",
      organization: "Creative IT Institute",
      location: "Bangladesh",
      startDate: "2024",
      endDate: "2024",
      current: false,
      summary:
        "Built multiple Android applications using Kotlin with a focus on clean architecture and performance.",
      highlights: JSON.stringify([
        "Implemented responsive UI/UX with Fragments, RecyclerView and Material Components.",
        "Integrated Room Database for offline data storage.",
        "Integrated Firebase Authentication for secure registration and login.",
      ]),
      tags: JSON.stringify(["Kotlin", "Android", "Room", "Firebase"]),
      sortOrder: 2,
      createdAt: now,
    },
    {
      type: "education",
      title: "Diploma in Engineering (Computer Technology)",
      organization: "Chapainawabganj Polytechnic Institute",
      location: "Chapainawabganj, Bangladesh",
      startDate: "2019",
      endDate: "2024",
      current: false,
      summary: "Completed a Diploma in Engineering with CGPA 2.85 out of 4.00.",
      highlights: JSON.stringify([
        "Major: Computer Technology.",
        "Built the technical foundation for programming and computer systems.",
      ]),
      tags: JSON.stringify(["Computer Technology", "Engineering"]),
      sortOrder: 3,
      createdAt: now,
    },
    {
      type: "experience",
      title: "Digital Marketing (6-Month Training)",
      organization: "Future IT Institute",
      location: "Bangladesh",
      startDate: "2023",
      endDate: "2023",
      current: false,
      summary:
        "Planned and executed simulated digital marketing campaigns for hands-on experience.",
      highlights: JSON.stringify([
        "Conducted keyword research and optimized web content.",
        "Prepared reports with Google Analytics and refined SEO strategy from the results.",
        "Scheduled posts with Facebook Ads Manager to simulate targeted outreach.",
      ]),
      tags: JSON.stringify(["SEO", "SEM", "Google Analytics", "Facebook Ads"]),
      sortOrder: 4,
      createdAt: now,
    },
    {
      type: "education",
      title: "Secondary School Certificate (SSC), Science",
      organization: "Police Line Academy, Joypurhat",
      location: "Joypurhat, Bangladesh",
      startDate: "2019",
      endDate: "2019",
      current: false,
      summary: "Completed SSC in the Science group with GPA 3.89 out of 5.00.",
      highlights: JSON.stringify([
        "Group: Science.",
        "Active in community awareness programs and school events.",
      ]),
      tags: JSON.stringify(["Science"]),
      sortOrder: 5,
      createdAt: now,
    },
  ]);

  await db.insert(schema.messages).values([
    {
      name: "Portfolio System",
      email: adminEmail,
      subject: "Welcome to your admin inbox",
      body: "Messages sent from the contact form on your public site will appear here. You can mark them read or delete them.",
      isRead: false,
      createdAt: now,
    },
  ]);

  return true;
}
