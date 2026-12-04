package com.jecrc.DBSecurityDemo.service;

import com.jecrc.DBSecurityDemo.dto.UserRegisterRequestDto;
import com.jecrc.DBSecurityDemo.dto.UserRegisterResponseDto;
import com.jecrc.DBSecurityDemo.entity.Role;
import com.jecrc.DBSecurityDemo.entity.User;
import com.jecrc.DBSecurityDemo.repository.RoleRepository;
import com.jecrc.DBSecurityDemo.repository.UserRepository;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
public class AuthService {

    private UserRepository userRepository;
    private RoleRepository roleRepository;
//    private PasswordEncoder passwordEncoder = new BCryptPasswordEncoder();
    private PasswordEncoder passwordEncoder;
    //Autowiring
//    public AuthService(UserRepository userRepository,
//                       PasswordEncoder passwordEncoder)
    public AuthService(UserRepository userRepository,
                       RoleRepository roleRepository,
                       PasswordEncoder passwordEncoder
                       )
    {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
        this.roleRepository = roleRepository;
    }
    public UserRegisterResponseDto register(UserRegisterRequestDto
                                                    registerRequestDto)
    {
        User user = new User();
        user.setUsername(registerRequestDto.getUsername());

        String encodedPassword = passwordEncoder.encode(registerRequestDto
                .getPassword());
        user.setPassword(encodedPassword);
        user.setEnabled(true);
        //
        Role role = roleRepository.findByName("ROLE_USER")
                .orElseThrow(() ->
                        new RuntimeException("ROLES_USER not found in database"));
        user.getRoles().add(role);
        //
        userRepository.save(user);
        UserRegisterResponseDto responseDto =
                new UserRegisterResponseDto();
        responseDto.setUsername(user.getUsername());
        responseDto.setMessage("User Saved Successfully");
        return responseDto;
    }
}
