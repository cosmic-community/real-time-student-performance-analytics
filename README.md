![Student Performance Analytics](https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=1200&h=300&fit=crop&auto=format)

# 🎓 Real-Time Student Performance Analytics

A comprehensive educational analytics platform that provides real-time statistical insights into student performance. As teachers enter test scores, the system automatically calculates mean, standard deviation, z-scores, and percentile ranks, helping faculty quickly identify students performing above or below the class average.

## ✨ Features

- **Real-Time Statistical Analysis**: Automatic calculation of class mean and standard deviation as grades are entered
- **Z-Score Calculation**: Individual z-scores for each student showing their position relative to the class average
- **Percentile Rank Display**: Real-time percentile rankings based on normal distribution assumptions
- **Performance Color Coding**: Visual indicators (green/yellow/red) for quick identification of performance levels
- **Student Management**: Full CRUD operations for student records with comprehensive grade tracking
- **Multiple Assessment Support**: Track performance across different tests and assignments
- **Analytics Dashboard**: Visual representation of class performance distribution with key metrics
- **Responsive Design**: Optimized for both desktop and tablet use in classroom environments

## Clone this Project

## Clone this Project

Want to create your own version of this project with all the content and structure? Clone this Cosmic bucket and code repository to get started instantly:

[![Clone this Project](https://img.shields.io/badge/Clone%20this%20Project-29abe2?style=for-the-badge&logo=cosmic&logoColor=white)](https://app.cosmicjs.com/projects/new?clone_bucket=692eb785f4a841e6d2612d53&clone_repository=692ec910f4a841e6d2612e0e)

## Prompts

This application was built using the following prompts to generate the content structure and code:

### Content Model Prompt

> • As teachers enter marks for a test, the backend continuously updates mean and standard
deviation, assuming marks follow an approximate normal distribution.
The app shows each student's z-score and real-time percentile rank, helping faculty quickly
see who is far below or above the class average.

### Code Generation Prompt

> • As teachers enter marks for a test, the backend continuously updates mean and standard
deviation, assuming marks follow an approximate normal distribution.
The app shows each student's z-score and real-time percentile rank, helping faculty quickly
see who is far below or above the class average.

The app has been tailored to work with your existing Cosmic content structure and includes all the features requested above.

## 🛠️ Technologies

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **CMS**: Cosmic
- **Package Manager**: Bun
- **Statistical Calculations**: Custom algorithms for normal distribution analysis

## 🚀 Getting Started

### Prerequisites

- Bun installed on your machine
- A Cosmic account with bucket credentials
- Node.js 18+ (for compatibility)

### Installation

1. **Clone the repository**
```bash
git clone <your-repo-url>
cd student-performance-analytics
```

2. **Install dependencies**
```bash
bun install
```

3. **Set up environment variables**

Create a `.env.local` file in the root directory:

```env
COSMIC_BUCKET_SLUG=your-bucket-slug
COSMIC_READ_KEY=your-read-key
COSMIC_WRITE_KEY=your-write-key
```

4. **Run the development server**
```bash
bun run dev
```

5. **Open your browser**

Navigate to [http://localhost:3000](http://localhost:3000)

## 📚 Cosmic SDK Examples

### Fetching Students with Performance Data

```typescript
import { cosmic } from '@/lib/cosmic'

// Get all students with their test scores
const { objects: students } = await cosmic.objects
  .find({ type: 'students' })
  .props(['id', 'title', 'slug', 'metadata'])
  .depth(1)

// Calculate statistics for a specific test
const testScores = students
  .map(s => s.metadata.test_score)
  .filter(score => score !== undefined)

const mean = testScores.reduce((a, b) => a + b, 0) / testScores.length
const variance = testScores.reduce((sum, score) => 
  sum + Math.pow(score - mean, 2), 0) / testScores.length
const stdDev = Math.sqrt(variance)
```

### Updating Student Scores

```typescript
// Update a student's test score
await cosmic.objects.updateOne(studentId, {
  metadata: {
    test_score: newScore
  }
})
```

### Adding New Students

```typescript
// Add a new student with initial test score
await cosmic.objects.insertOne({
  type: 'students',
  title: studentName,
  metadata: {
    student_id: 'STU-' + Date.now(),
    test_score: initialScore,
    enrollment_date: new Date().toISOString()
  }
})
```

## 🎓 Cosmic CMS Integration

This application uses Cosmic to manage:

- **Student Records**: Student information and enrollment data
- **Test Scores**: Individual test scores for statistical analysis
- **Performance Metrics**: Calculated z-scores and percentile ranks
- **Class Statistics**: Mean, standard deviation, and distribution data

### Content Model Structure

**Students Object Type**:
- `title`: Student name (text)
- `metadata.student_id`: Unique identifier (text)
- `metadata.test_score`: Test score value (number)
- `metadata.enrollment_date`: Date of enrollment (date)

The application automatically calculates:
- Mean (average) of all test scores
- Standard deviation
- Individual z-scores: `(student_score - mean) / std_dev`
- Percentile ranks based on normal distribution

## 🌐 Deployment

### Vercel (Recommended for Next.js)

1. Push your code to GitHub
2. Import your repository in Vercel
3. Add environment variables in Vercel dashboard:
   - `COSMIC_BUCKET_SLUG`
   - `COSMIC_READ_KEY`
   - `COSMIC_WRITE_KEY`
4. Deploy!

### Environment Variables for Production

Make sure to set these in your hosting platform:

- `COSMIC_BUCKET_SLUG`: Your Cosmic bucket slug
- `COSMIC_READ_KEY`: Your Cosmic read key
- `COSMIC_WRITE_KEY`: Your Cosmic write key (for grade updates)

## 📊 Statistical Methods

The application uses the following statistical formulas:

**Mean (Average)**:
```
μ = (Σ scores) / n
```

**Standard Deviation**:
```
σ = √[(Σ(x - μ)²) / n]
```

**Z-Score**:
```
z = (x - μ) / σ
```

**Percentile Rank** (assuming normal distribution):
```
percentile = Φ(z) × 100
where Φ is the cumulative distribution function
```

## 🎯 Performance Indicators

- **Green** (Above Average): z-score > 0.5 (≈69th percentile or higher)
- **Yellow** (Average): -0.5 ≤ z-score ≤ 0.5 (≈31st to 69th percentile)
- **Red** (Below Average): z-score < -0.5 (≈31st percentile or lower)

## 📝 License

This project is open source and available under the MIT License.

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

## 💬 Support

For support with Cosmic CMS, visit the [Cosmic documentation](https://www.cosmicjs.com/docs).

<!-- README_END -->