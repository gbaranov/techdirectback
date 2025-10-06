# Tech Direct Backend

A simple NestJS backend API for receiving and managing job applications for Tech Direct.

## Features

- 📝 Submit job applications with validation
- 📊 View all job applications
- 🔍 Get individual job application details
- ✏️ Update application status (pending, reviewed, accepted, rejected)
- 🗑️ Delete job applications
- 🛡️ Input validation and CORS support
- 💾 SQLite database for easy setup

## API Endpoints

### Job Applications

- `POST /api/job-applications` - Submit a new job application
- `GET /api/job-applications` - Get all job applications
- `GET /api/job-applications/:id` - Get a specific job application
- `PATCH /api/job-applications/:id/status` - Update application status
- `DELETE /api/job-applications/:id` - Delete a job application

## Installation

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start the development server:**
   ```bash
   npm run start:dev
   ```

3. **The API will be available at:**
   ```
   http://localhost:3000/api
   ```

## Usage

### Submit a Job Application

```bash
curl -X POST http://localhost:3000/api/job-applications \
  -H "Content-Type: application/json" \
  -d '{
    "firstName": "John",
    "lastName": "Doe",
    "email": "john.doe@example.com",
    "phone": "+1234567890",
    "position": "Software Engineer",
    "coverLetter": "I am excited to apply for this position...",
    "linkedinUrl": "https://linkedin.com/in/johndoe",
    "portfolioUrl": "https://johndoe.dev"
  }'
```

### Get All Applications

```bash
curl http://localhost:3000/api/job-applications
```

### Update Application Status

```bash
curl -X PATCH http://localhost:3000/api/job-applications/1/status \
  -H "Content-Type: application/json" \
  -d '{
    "status": "reviewed",
    "notes": "Strong candidate, scheduling interview"
  }'
```

## Database

The application uses SQLite for simplicity. The database file (`techdirect.db`) will be created automatically when you first run the application.

### Database Schema

The `job_applications` table includes:
- `id` - Primary key
- `firstName` - Applicant's first name
- `lastName` - Applicant's last name
- `email` - Email address (required)
- `phone` - Phone number (optional)
- `position` - Position applied for
- `coverLetter` - Cover letter text (optional)
- `resumeUrl` - URL to resume (optional)
- `linkedinUrl` - LinkedIn profile URL (optional)
- `portfolioUrl` - Portfolio website URL (optional)
- `status` - Application status (pending, reviewed, accepted, rejected)
- `notes` - Internal notes (optional)
- `createdAt` - Timestamp when application was submitted

## Validation

The API includes comprehensive input validation:
- Required fields: firstName, lastName, email, position
- Email format validation
- URL validation for optional URL fields
- Maximum length limits for text fields

## Development

### Available Scripts

- `npm run start` - Start the application
- `npm run start:dev` - Start in development mode with hot reload
- `npm run start:debug` - Start in debug mode
- `npm run build` - Build the application
- `npm run test` - Run tests
- `npm run lint` - Run ESLint

### Project Structure

```
src/
├── app.module.ts              # Main application module
├── main.ts                    # Application entry point
├── database.config.ts         # Database configuration
├── job-application.entity.ts  # Job application database entity
├── create-job-application.dto.ts # Validation DTO
├── job-application.service.ts # Business logic
├── job-application.controller.ts # API endpoints
└── job-application.module.ts  # Feature module
```

## Production Deployment

For production deployment:

1. Set `NODE_ENV=production`
2. Update database configuration to use a production database (PostgreSQL, MySQL, etc.)
3. Set `synchronize: false` in database config
4. Run database migrations
5. Configure proper CORS origins
6. Set up environment variables for sensitive data

## License

Private - Tech Direct
