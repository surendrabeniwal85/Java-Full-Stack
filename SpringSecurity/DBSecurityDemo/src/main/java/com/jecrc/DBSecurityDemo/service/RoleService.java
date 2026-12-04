package com.jecrc.DBSecurityDemo.service;

import com.jecrc.DBSecurityDemo.entity.Role;
import com.jecrc.DBSecurityDemo.repository.RoleRepository;
import org.springframework.stereotype.Service;

@Service
public class RoleService {
    private RoleRepository roleRepository;

    public RoleService(RoleRepository roleRepository)
    {
        this.roleRepository = roleRepository;
    }
    public void addRole(Role role)
    {
        roleRepository.save(role);
    }

}
