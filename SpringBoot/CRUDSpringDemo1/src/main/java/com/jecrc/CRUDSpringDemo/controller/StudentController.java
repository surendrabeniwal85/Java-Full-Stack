package com.jecrc.CRUDSpringDemo.controller;
import com.jecrc.CRUDSpringDemo.dto.UpdateStudentRequestDto;
import com.jecrc.CRUDSpringDemo.dto.UpdateStudentResponseDto;
import com.jecrc.CRUDSpringDemo.dto.createStudentResponseDto;
import com.jecrc.CRUDSpringDemo.dto.createStudentRequestDto;
import com.jecrc.CRUDSpringDemo.entity.Student;
import com.jecrc.CRUDSpringDemo.service.StudentService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/students")
public class StudentController {

    private StudentService studentService;
    public StudentController(StudentService studentService)
    {
        this.studentService = studentService;
    }

    @PostMapping("/create")
//    public String createStudent(@RequestBody Student student)
//    public Student createStudent(@RequestBody Student student)
    public ResponseEntity<createStudentResponseDto> createStudent(@RequestBody createStudentRequestDto createStudentRequestDto)
    {
//        System.out.println(student.getId());
//        System.out.println(student.getEmail());
//        System.out.println("Inside Student Controller");
//        System.out.println("Exit from Student Controller");
//        Student createStudent =  studentService.createStudent(student);
        createStudentResponseDto response = studentService.createStudent(createStudentRequestDto);
//        return "Student Created";
//        return createStudent;
//        return ResponseEntity.ok(createStudent);
//        return ResponseEntity.status(201).body(createStudent);
        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(response);
    }

    //    @GetMapping("get/1")
    @GetMapping("get/{id}")
    public ResponseEntity<Student> getStudent(@PathVariable long id) {
        Student studentResp = studentService.getStudent(id);

        if (studentResp == null) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).build();
        }
        return ResponseEntity.ok(studentResp);
    }
    //GetAll
    @GetMapping("getAll")
    public ResponseEntity<List<Student>> getAllStudent()
    {
        List<Student> studentList = studentService.getAllStudent();
        if (studentList == null) {
//            return ResponseEntity.status(HttpStatus.NOT_FOUND).build();
            return ResponseEntity.notFound().build();
        }
        return ResponseEntity.ok(studentList);
    }

    //Old Update Student
//    @PutMapping("/update/{id}")
//    public ResponseEntity<Student> updateStudent(@PathVariable long id,
//                                                 @RequestBody Student studentReq)
//    {
//        Student studentResp = studentService.updateStudent(id, studentReq);
//        if (studentResp == null) {
//            return ResponseEntity.status(HttpStatus.NOT_FOUND).build();
//        }
//        return ResponseEntity.ok(studentResp);
//    }
    //New Change
    @PutMapping("/update/{id}")
    public ResponseEntity<createStudentResponseDto> updateStudent(@RequestParam Long id,
                                                                  @RequestBody UpdateStudentResponseDto studentReq)
    {
//        Student studentResp = studentService.updateStudent(id, studentReq);
        createStudentResponseDto studentResp = studentService.updateStudent(id, studentReq);

        if (studentResp == null) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).build();
        }
        return ResponseEntity.ok(studentResp);
    }

    //Delete Student
    @DeleteMapping("delete/{id}")
    public ResponseEntity<String> deleteStudent(@PathVariable Long id)
    {
        Boolean isDelete = studentService.deleteStudent(id);
        if(!isDelete)
        {
            return ResponseEntity.notFound().build();
        }
        return ResponseEntity.ok("Record Deleted");
    }
    //Delete Soft Student
    @PatchMapping("/delete-soft/{id}")
    public ResponseEntity<String> deleteStudentSoftly(@PathVariable Long id)
    {
        Boolean isDeleted = studentService.deleteStudentSoftly(id);

        if(!isDeleted)
        {
            return ResponseEntity.notFound().build();
        }
        return ResponseEntity.ok("Record Deleted");
    }
}
