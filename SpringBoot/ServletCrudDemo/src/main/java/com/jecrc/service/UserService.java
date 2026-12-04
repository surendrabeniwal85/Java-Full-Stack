package com.jecrc.service;

import com.jecrc.model.User;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

public class UserService {
    //#1
    private Map<Integer, User> userDB;
    //#2
    public UserService() {
        userDB = new HashMap<>();
    }
    //#3
    public User createUser(User userReq) {
        userDB.put(userReq.getId(), userReq);
        return userReq;
    }

    public List<User> getAllUsers() {

        List<User> usersResp = new ArrayList<>();

        for(User user : userDB.values())  {
            usersResp.add(user);
        }

        return usersResp;
    }

    public User getUserById(Integer id) {
        return userDB.getOrDefault(id, null);
    }


}