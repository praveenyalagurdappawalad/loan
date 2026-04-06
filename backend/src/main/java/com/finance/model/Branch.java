package com.finance.model;

import jakarta.persistence.*;

@Entity
public class Branch {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String name;
    private String address;
    private String phone;
    private String email;
    private String hours;

    public Branch() {}
    public Branch(String name, String address, String phone, String email, String hours) {
        this.name = name; this.address = address; this.phone = phone;
        this.email = email; this.hours = hours;
    }

    public Long getId() { return id; }
    public String getName() { return name; }
    public String getAddress() { return address; }
    public String getPhone() { return phone; }
    public String getEmail() { return email; }
    public String getHours() { return hours; }
}
