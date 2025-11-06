package com.example.demo.adminService;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.demo.adminModel.adminModel;
import com.example.demo.adminRepository.AdminRepository;

@Service
public class AdminService {

    @Autowired
    private AdminRepository adminRepository;

    // Register new admin
    public adminModel registerAdmin(adminModel admin) {
        // Optional: prevent duplicate email
        if (adminRepository.findByAdminEmail(admin.getAdminEmail()) != null) {
            throw new RuntimeException("Email already exists!");
        }
        return adminRepository.save(admin);
    }

    // ✅ Validate login credentials (used by controller)
    public adminModel validateAdmin(String email, String password) {
        adminModel existing = adminRepository.findByAdminEmail(email);
        if (existing != null && existing.getAdminPassword().equals(password)) {
            return existing;
        }
        return null;
    }
}
