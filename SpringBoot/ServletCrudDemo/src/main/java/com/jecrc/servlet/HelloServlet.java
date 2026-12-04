package com.jecrc.servlet;

import javax.servlet.annotation.WebServlet;
import javax.servlet.http.HttpServlet;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

import java.io.IOException;

@WebServlet("/hello")
public class HelloServlet extends HttpServlet {

    public HelloServlet() {
        System.out.println("HelloServlet Constructor called");
    }

    @Override
    public void init() {
        System.out.println("init() method called");
    }

    @Override
    public void doGet(HttpServletRequest request,
                      HttpServletResponse response) throws IOException {

        response.setStatus(200);
        response.setContentType("text/plain");
        response.getWriter().write("Hello");
    }

    @Override
    public void destroy() {
        System.out.println("Destroy method called");
    }
}