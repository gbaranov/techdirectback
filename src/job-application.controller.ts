import { Controller, Get, Post, Body, Param, Patch, Delete, ValidationPipe } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiParam, ApiBody } from '@nestjs/swagger';
import { JobApplicationService } from './job-application.service';
import { CreateJobApplicationDto } from './create-job-application.dto';
import { JobApplication } from './job-application.entity';

@ApiTags('job-applications')
@Controller('job-applications')
export class JobApplicationController {
  constructor(private readonly jobApplicationService: JobApplicationService) {}

  @Post()
  @ApiOperation({ summary: 'Submit a new job application' })
  @ApiResponse({
    status: 201,
    description: 'Job application successfully submitted',
    type: JobApplication,
  })
  @ApiResponse({
    status: 400,
    description: 'Bad request - validation failed',
  })
  async create(@Body(ValidationPipe) createJobApplicationDto: CreateJobApplicationDto): Promise<JobApplication> {
    return await this.jobApplicationService.create(createJobApplicationDto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all job applications' })
  @ApiResponse({
    status: 200,
    description: 'List of all job applications',
    type: [JobApplication],
  })
  async findAll(): Promise<JobApplication[]> {
    return await this.jobApplicationService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a specific job application by ID' })
  @ApiParam({ name: 'id', description: 'Job application ID', example: 1 })
  @ApiResponse({
    status: 200,
    description: 'Job application found',
    type: JobApplication,
  })
  @ApiResponse({
    status: 404,
    description: 'Job application not found',
  })
  async findOne(@Param('id') id: string): Promise<JobApplication> {
    return await this.jobApplicationService.findOne(+id);
  }

  @Patch(':id/status')
  @ApiOperation({ summary: 'Update job application status' })
  @ApiParam({ name: 'id', description: 'Job application ID', example: 1 })
  @ApiBody({
    description: 'Status update data',
    schema: {
      type: 'object',
      properties: {
        status: {
          type: 'string',
          enum: ['pending', 'reviewed', 'accepted', 'rejected'],
          example: 'reviewed',
        },
        notes: {
          type: 'string',
          example: 'Strong candidate, scheduling interview',
        },
      },
      required: ['status'],
    },
  })
  @ApiResponse({
    status: 200,
    description: 'Job application status updated successfully',
    type: JobApplication,
  })
  @ApiResponse({
    status: 404,
    description: 'Job application not found',
  })
  async updateStatus(
    @Param('id') id: string,
    @Body('status') status: 'pending' | 'reviewed' | 'accepted' | 'rejected',
    @Body('notes') notes?: string,
  ): Promise<JobApplication> {
    return await this.jobApplicationService.updateStatus(+id, status, notes);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a job application' })
  @ApiParam({ name: 'id', description: 'Job application ID', example: 1 })
  @ApiResponse({
    status: 200,
    description: 'Job application deleted successfully',
    schema: {
      type: 'object',
      properties: {
        message: {
          type: 'string',
          example: 'Job application deleted successfully',
        },
      },
    },
  })
  @ApiResponse({
    status: 404,
    description: 'Job application not found',
  })
  async remove(@Param('id') id: string): Promise<{ message: string }> {
    await this.jobApplicationService.delete(+id);
    return { message: 'Job application deleted successfully' };
  }
}
