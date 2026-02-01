package com.dantruong.checkingemailapp;

import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/email-checking/application")
@CrossOrigin("*")
public class AppController {

    private final AppService appService;
    public AppController(AppService appService) {
        this.appService = appService;
    }

    @GetMapping("/checking-email")
    public String checkEmail(@RequestParam String email) {
        return appService.checkEmail(email);
    }
}