package com.jecrc.CRUDSpringDemo.service;

import com.jecrc.CRUDSpringDemo.dto.UpdateStudentResponseDto;
import com.jecrc.CRUDSpringDemo.dto.createStudentRequestDto;
import com.jecrc.CRUDSpringDemo.dto.createStudentResponseDto;
import com.jecrc.CRUDSpringDemo.entity.Student;
import com.jecrc.CRUDSpringDemo.repository.StudentRepository;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Service
// @Component
public class StudentService {

    //1.Listen to an endpoint
    //2.Business Logic
    //3.Finally Interact with database
    //4.Response to Client
    private StudentRepository studentRepository;

    public StudentService(StudentRepository studentRepository)
    {
        this.studentRepository = studentRepository;
    }

    //Change 1
    public createStudentResponseDto createStudent(createStudentRequestDto studentReqDto)
    {
//        studentReq.setDeleted(false);
        Student student = mapToEntity(studentReqDto);
        student.setCreatedAt(LocalDateTime.now());
        student.setUpdatedAt(LocalDateTime.now());

        Student studentResp = studentRepository.save(student);
        return mapToDto(studentResp);
    }

    public Student getStudent(long id)
    {
        // return studentRepository.getOne(id);
        Optional<Student> studentResp = studentRepository.findByIdAndDeletedFalse(id);
        if(studentResp.isPresent()) {
            return studentResp.get();
        }
        return null;
    }

    //GetAll
    public List<Student> getAllStudent()
    {
        List<Student> studentList = studentRepository.findAllByDeletedFalse();
        return studentList;
    }

    //Update Student
//    public Student updateStudent(Long id, Student studentReq)
    public createStudentResponseDto updateStudent(Long id, UpdateStudentResponseDto studentReq) {
        Optional<Student> existingStudent = studentRepository.findByIdAndDeletedFalse(id);

        if (existingStudent.isEmpty()) {
            return null;
        }

        Student studentTosave = existingStudent.get();

        studentTosave.setName(studentReq.getName());
//        studentTosave.setEmail(studentReq.getEmail());
        studentTosave.setAge(studentReq.getAge());
        studentTosave.setRollNo(studentReq.getRollNo());
        studentTosave.setSubject(studentReq.getSubject());
        studentTosave.setUpdatedAt(LocalDateTime.now());

        Student savedStudent = studentRepository.save(studentTosave);

        return mapToUpdateDto(savedStudent);
    }

    public Boolean deleteStudent(long id)
    {
        Optional<Student> existingStudent = studentRepository.findByIdAndDeletedFalse(id);

        if(existingStudent.isEmpty()) return false;

        Student student = existingStudent.get();
        student.setDeleted(true);
        studentRepository.save(student);
        return true;
    }

    /* Soft Delete */
    public Boolean deleteStudentSoftly(Long id){

        Optional<Student> existingStudent = studentRepository.findByIdAndDeletedFalse(id);

        if(existingStudent.isEmpty()){
            return false;
        }

        Student student = existingStudent.get();
        student.setDeleted(true);
        studentRepository.save(student);
        return true;
    }
    //Change 2
    private Student mapToEntity(createStudentRequestDto studentReqDto)
    {
        Student student = new Student();
        student.setName(studentReqDto.getName());
        student.setAge(studentReqDto.getAge());
        student.setEmail(studentReqDto.getEmail());
        student.setRollNo(studentReqDto.getRollNo());
        student.setSubject(studentReqDto.getSubject());

        student.setDeleted(false);

        return student;
    }
    //Change 3
    private createStudentResponseDto mapToDto(Student student)
    {
        createStudentResponseDto responseDto = new createStudentResponseDto();
        responseDto.setId(student.getId());
        responseDto.setName(student.getName());
        responseDto.setAge(student.getAge());
        responseDto.setEmail(student.getEmail());
        responseDto.setRollNo(student.getRollNo());
        responseDto.setSubject(student.getSubject());
        responseDto.setCreatedAt(student.getCreatedAt());
        responseDto.setUpdatedAt(student.getUpdatedAt());
        responseDto.setMessage("Student Saved Successfully");
        return responseDto;
    }
    private createStudentResponseDto mapToUpdateDto(Student student)
    {
        createStudentResponseDto responseDto = new createStudentResponseDto();
        responseDto.setId(student.getId());
        responseDto.setName(student.getName());
        responseDto.setAge(student.getAge());
        responseDto.setEmail(student.getEmail());
        responseDto.setRollNo(student.getRollNo());
        responseDto.setSubject(student.getSubject());
        responseDto.setMessage("Student saved Successfully");
        return responseDto;
    }
}