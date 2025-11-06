package com.example.demo.adminRepository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.example.demo.adminModel.adminModel;
import java.util.List;


@Repository
public interface AdminRepository extends JpaRepository<adminModel, Long> {
    adminModel findByAdminEmail(String adminEmail);
    adminModel findByAdminPassword(String adminPassword);
}
