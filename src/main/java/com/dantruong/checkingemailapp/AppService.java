package com.dantruong.checkingemailapp;

import org.springframework.stereotype.Service;

@Service
public class AppService {
    public String checkEmail(String email){
        String patern = "^[\\w!#$%&'*+/=?`{|}~^-]+(?:\\.[\\w!#$%&'*+/=?`{|}~^-]+)*@(?:[a-zA-Z0-9-]+\\.)+[a-zA-Z]{2,6}$";
        if (email.matches(patern)){
            return "Email Chính xác";
        }
        return "Email Của Bạn Đang Bị Sai Định Dạng";

    }
}
