package com.example.ejemploSpringBoot;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;


@RestController
public class HelloContraoller{

    @GetMapping("/nombre")
    public String nombre() {
        return "Isaac Leonardo LF";
    }
}

