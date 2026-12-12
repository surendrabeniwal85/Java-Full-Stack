package com.jecrc.DBSecurityDemo.controller;

import com.jecrc.DBSecurityDemo.dto.UserRegisterRequestDto;
import com.jecrc.DBSecurityDemo.dto.UserRegisterResponseDto;
import com.jecrc.DBSecurityDemo.service.AuthService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.web.csrf.CsrfToken;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/users")
public class UserController {

    private AuthService authService;

    public UserController(AuthService authService)
    {
        this.authService = authService;
    }

    private PasswordEncoder passwordEncoder = new BCryptPasswordEncoder();
//    @GetMapping("/hello")
//    public String sayHello()
//    {
//        System.out.println(passwordEncoder.encode(
//                "rahul123"));
//        System.out.println(passwordEncoder.encode(
//                "rahul123"));
//        System.out.println(passwordEncoder.matches("rahul123",
//                "$2a$10$qHnAqrWyC3tDSQOuyo8ynex.dmSNgooe9jIzzP4FR6J/sNb8gqinu"));
//        return "Hello";
//    }
    @GetMapping("/hello")
    public String sayHello(Authentication authentication)
    {
        return "Hello, You are Logged in as: " + authentication.getName();
    }
    //RegisterDto
    @PostMapping("/register")
    public ResponseEntity<UserRegisterResponseDto> register(
            @RequestBody UserRegisterRequestDto registerRequestDto)
    {
        //authService.register(registerRequestDto);
        UserRegisterResponseDto userRegisterResponseDto =
                authService.register(registerRequestDto);
        return ResponseEntity.ok(userRegisterResponseDto);
    }
//    @GetMapping("/token")
//    public CsrfToken getToken(CsrfToken csrfToken)
//    {
//        return csrfToken;
//    }
}
