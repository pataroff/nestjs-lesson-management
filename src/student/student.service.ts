import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { StudentEntity } from './student.entity';
import { MongoRepository } from 'typeorm';
import { CreateStudentInput } from './create-student.input';
import { v4 as uuid } from 'uuid';

@Injectable()
export class StudentService {
  constructor(
    @InjectRepository(StudentEntity)
    private studentRepository: MongoRepository<StudentEntity>,
  ) {}

  async getStudents(): Promise<StudentEntity[]> {
    return await this.studentRepository.find();
  }

  async getStudent(id: string): Promise<StudentEntity | null> {
    return await this.studentRepository.findOne({ where: { id } });
  }

  async createStudent(
    createStudentInput: CreateStudentInput,
  ): Promise<StudentEntity> {
    const { firstName, lastName } = createStudentInput;
    const student = this.studentRepository.create({
      id: uuid(),
      firstName,
      lastName,
    });

    return await this.studentRepository.save(student);
  }

  async getManyStudents(studentIds: string[]): Promise<StudentEntity[]> {
    return await this.studentRepository.find({
      where: {
        id: { $in: studentIds },
      },
    });
  }
}
