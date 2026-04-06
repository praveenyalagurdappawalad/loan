package com.finance.model;

import jakarta.persistence.*;

@Entity
public class Employee {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String name;
    private String role;
    private String phone;
    private String email;

    @ManyToOne
    @JoinColumn(name = "branch_id")
    private Branch branch;

    public Employee() {}
    public Employee(String name, String role, String phone, String email, Branch branch) {
        this.name = name; this.role = role; this.phone = phone;
        this.email = email; this.branch = branch;
    }

    public Long getId() { return id; }
    public String getName() { return name; }
    public String getRole() { return role; }
    public String getPhone() { return phone; }
    public String getEmail() { return email; }
    public Branch getBranch() { return branch; }
}
