package com.jecrc.Filters.filter;

import jakarta.servlet.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.stereotype.Component;

import java.io.IOException;

@Component
public class LoggingFilter implements Filter {

    @Override
    public void doFilter(ServletRequest servletRequest,
                         ServletResponse servletResponse,
                         FilterChain filterChain) throws IOException, ServletException {
        System.out.println("Entering in Filter package");
        filterChain.doFilter(servletRequest, servletResponse);
        System.out.println("Exiting from Filter package");

        //Request Log
        HttpServletRequest httpRequest =
                (HttpServletRequest) servletRequest;
        HttpServletResponse httpResponse =
                (HttpServletResponse) servletResponse;
        System.out.println("Incoming Request: "
                           + httpRequest.getMethod()
                           + httpRequest.getRequestURI());

        //Response Log
        System.out.println("Response Status: " + httpResponse.getStatus());
    }
}
