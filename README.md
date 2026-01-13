# 🎯 LeetCode Habit Tracker

A beautiful web application to track your LeetCode progress, maintain coding streaks, and build consistent coding habits with achievements and habit strength scoring.

![LeetCode Habit Tracker](./public/og-image.png)

## ✨ Features

- **📅 Visual Calendar** - See your daily progress at a glance
- **🔥 Streak Tracking** - Maintain and visualize your coding streaks
- **🍪 Cookie Bank System** - Save extra problems for days you miss
- **🏆 Achievements** - Unlock 17 different achievement types
- **💪 Habit Strength Score** - Multi-factor analysis of your coding habit
- **📊 Progress Analytics** - Track consistency, recovery rate, and momentum
- **🎨 Beautiful UI** - Modern, responsive design with smooth animations

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ and npm
- A public LeetCode profile

### Installation

1. Clone the repository:
```bash
git clone https://github.com/yourusername/leettrack.git
cd leettrack
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

5. Enter your LeetCode username in settings and start tracking!

## 📦 Tech Stack

- **Framework**: [Next.js 15](https://nextjs.org/)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Animations**: Canvas Confetti
- **Analytics**: Vercel Analytics
- **Date Handling**: date-fns

## 🏗️ Project Structure

```
leettrack/
├── app/                    # Next.js app router
│   ├── api/               # API routes (LeetCode proxy)
│   ├── privacy/           # Privacy policy page
│   ├── terms/             # Terms of service page
│   └── layout.tsx         # Root layout
├── components/            # React components
│   ├── Calendar.tsx       # Main calendar component
│   ├── CookieJar.tsx      # Cookie bank visualization
│   ├── HabitStrength.tsx  # Habit strength panel
│   ├── AchievementsGallery.tsx  # Achievement gallery
│   └── ...
├── lib/                   # Core logic
│   ├── storage.ts         # localStorage management
│   ├── submissionProcessor.ts  # Data processing
│   ├── habitStrengthCalculator.ts  # Habit scoring
│   ├── achievementDetector.ts  # Achievement detection
│   └── achievementDefinitions.ts  # Achievement metadata
├── hooks/                 # Custom React hooks
└── public/                # Static assets
```

## 🎯 How It Works

1. **Enter Username**: Provide your public LeetCode username
2. **Set Daily Goal**: Choose how many problems you want to solve daily (1-10)
3. **Track Progress**: The app fetches your submission history and visualizes it
4. **Build Streaks**: Complete your goal daily to maintain streaks
5. **Earn Achievements**: Unlock achievements for milestones
6. **Bank Cookies**: Extra problems go to your "cookie bank"
7. **Use Bank**: Missed days automatically use cookies to maintain streaks
8. **Monitor Habit**: Track your habit strength score and get insights

## 📊 Habit Strength Score

Your habit strength is calculated using 5 factors:

- **Daily Consistency** (35%) - % of completed days
- **Bounce Back** (20%) - How quickly you recover after missing
- **Safety Net** (20%) - Your cookie buffer building tendency
- **Streak Power** (15%) - Current streak vs. your best
- **Momentum** (10%) - Recent trend (last 7 vs. previous 7 days)

## 🏆 Achievements

17 achievements across 5 categories:

- **🔥 Streaks**: 7, 30, 100, 365-day milestones
- **💪 Habit Levels**: Strong (41+), Rock Solid (61+), Legendary (81+)
- **🍪 Cookies**: 50, 100, 500 saved
- **✨ Consistency**: 30, 90 days perfect
- **🎯 Problems**: 100, 500, 1000 solved

## 🔒 Privacy

- **All data stored locally** in your browser's localStorage
- **No backend database** - your data never leaves your device
- **Public API only** - uses LeetCode's public GraphQL API
- **No tracking cookies** - only essential localStorage for functionality

See our [Privacy Policy](/privacy) for details.

## 🚀 Deployment

### Deploy to Vercel (Recommended)

1. Push your code to GitHub
2. Visit [vercel.com](https://vercel.com)
3. Click "Import Project"
4. Select your GitHub repository
5. Click "Deploy"

That's it! Vercel will automatically build and deploy your app.

### Deploy to Other Platforms

- **Netlify**: Connect your GitHub repo
- **Cloudflare Pages**: Similar to Vercel
- **Self-hosted**: Run `npm run build` then `npm start`

## 🛠️ Development

### Build for Production

```bash
npm run build
```

### Run Production Build Locally

```bash
npm start
```

### Type Checking

```bash
npm run type-check
# or
npx tsc --noEmit
```

### Linting

```bash
npm run lint
```

## 📝 Environment Variables

No environment variables required for basic functionality!

Optional (for custom deployment):
```bash
NEXT_PUBLIC_APP_URL=https://your-domain.com
```

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🙏 Acknowledgments

- LeetCode for providing the public GraphQL API
- The Next.js team for an amazing framework
- All contributors and users of this project

## ⚠️ Disclaimer

This application is not affiliated with, endorsed by, or sponsored by LeetCode. LeetCode is a registered trademark of LeetCode LLC.

## 📧 Contact

- GitHub Issues: [Report a bug](https://github.com/yourusername/leettrack/issues)
- Email: contact@leettrack.com (if applicable)

---

**Built with ❤️ for the LeetCode community**

Happy Coding! 🚀
