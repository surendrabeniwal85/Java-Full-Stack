package com.jecrc.SpringSecurityDemo.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.security.web.csrf.CsrfToken;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("api/students")
public class StudentController {

    @GetMapping
    public ResponseEntity<String> getStudents()
    {
        return ResponseEntity.ok(
                "Student retrieved Successfully");
    }
    @PostMapping
    public ResponseEntity<String> createStudents()
    {
        return ResponseEntity.ok(
                "Student created Successfully");
    }
    @DeleteMapping
    public ResponseEntity<String> deleteStudents()
    {
        return ResponseEntity.ok(
                "Student deleted Successfully");
    }
    @PutMapping
    public ResponseEntity<String> updateStudents()
    {
        return ResponseEntity.ok(
                "Student updated Successfully");
    }
    @GetMapping("/csrf")
    public CsrfToken getToken(CsrfToken csrfToken)
    {
        return csrfToken;
    }
}
