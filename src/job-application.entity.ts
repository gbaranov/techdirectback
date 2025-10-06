import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn } from 'typeorm';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

@Entity('job_applications')
export class JobApplication {
  @ApiProperty({
    description: 'Unique identifier for the job application',
    example: 1
  })
  @PrimaryGeneratedColumn()
  id: number;

  @ApiProperty({
    description: 'First name of the applicant',
    example: 'John'
  })
  @Column()
  firstName: string;

  @ApiProperty({
    description: 'Last name of the applicant',
    example: 'Doe'
  })
  @Column()
  lastName: string;

  @ApiProperty({
    description: 'Email address of the applicant',
    example: 'john.doe@example.com'
  })
  @Column()
  email: string;

  @ApiPropertyOptional({
    description: 'Phone number of the applicant',
    example: '+1234567890'
  })
  @Column({ nullable: true })
  phone: string;

  @ApiProperty({
    description: 'Position the applicant is applying for',
    example: 'Software Engineer'
  })
  @Column()
  position: string;

  @ApiPropertyOptional({
    description: 'Cover letter from the applicant',
    example: 'I am excited to apply for this position...'
  })
  @Column({ type: 'text', nullable: true })
  coverLetter: string;

  @ApiPropertyOptional({
    description: 'URL to the applicant\'s resume',
    example: 'https://example.com/resume.pdf'
  })
  @Column({ nullable: true })
  resumeUrl: string;

  @ApiPropertyOptional({
    description: 'LinkedIn profile URL',
    example: 'https://linkedin.com/in/johndoe'
  })
  @Column({ nullable: true })
  linkedinUrl: string;

  @ApiPropertyOptional({
    description: 'Portfolio website URL',
    example: 'https://johndoe.dev'
  })
  @Column({ nullable: true })
  portfolioUrl: string;

  @ApiProperty({
    description: 'Current status of the application',
    example: 'pending',
    enum: ['pending', 'reviewed', 'accepted', 'rejected']
  })
  @Column({ default: 'pending' })
  status: 'pending' | 'reviewed' | 'accepted' | 'rejected';

  @ApiPropertyOptional({
    description: 'Internal notes about the application',
    example: 'Strong candidate, scheduling interview'
  })
  @Column({ type: 'text', nullable: true })
  notes: string;

  @ApiProperty({
    description: 'Date when the application was submitted',
    example: '2025-10-06T03:39:16.000Z'
  })
  @CreateDateColumn()
  createdAt: Date;
}
