import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { JobApplication } from './job-application.entity';
import { CreateJobApplicationDto } from './create-job-application.dto';

@Injectable()
export class JobApplicationService {
  constructor(
    @InjectRepository(JobApplication)
    private jobApplicationRepository: Repository<JobApplication>,
  ) {}

  async create(createJobApplicationDto: CreateJobApplicationDto): Promise<JobApplication> {
    const jobApplication = this.jobApplicationRepository.create(createJobApplicationDto);
    return await this.jobApplicationRepository.save(jobApplication);
  }

  async findAll(): Promise<JobApplication[]> {
    return await this.jobApplicationRepository.find({
      order: { createdAt: 'DESC' },
    });
  }

  async findOne(id: number): Promise<JobApplication> {
    return await this.jobApplicationRepository.findOne({ where: { id } });
  }

  async updateStatus(id: number, status: 'pending' | 'reviewed' | 'accepted' | 'rejected', notes?: string): Promise<JobApplication> {
    await this.jobApplicationRepository.update(id, { status, notes });
    return await this.findOne(id);
  }

  async delete(id: number): Promise<void> {
    await this.jobApplicationRepository.delete(id);
  }
}
