package com.example.demo.adminController;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.example.demo.adminModel.adminModel;
import com.example.demo.adminRepository.AdminRepository;
import com.example.demo.adminService.AdminService;

@RestController
@RequestMapping("/api/v1")
@CrossOrigin(origins = "http://localhost:4200")
public class adminController {

    @Autowired
    private AdminService adminService;

    @Autowired
    private AdminRepository adminRepository;

    // ✅ Register API
    @PostMapping("/register")
    public ResponseEntity<?> registerAdmin(@RequestBody adminModel admin) {
        try {
            adminModel savedAdmin = adminService.registerAdmin(admin);
            return ResponseEntity.ok(savedAdmin);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(e.getMessage());
        }
    }

    // ✅ Login API
    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody adminModel admin) {
        adminModel validAdmin = adminService.validateAdmin(admin.getAdminEmail(), admin.getAdminPassword());
        if (validAdmin != null) {
            return ResponseEntity.ok(validAdmin);
        } else {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body("Invalid credentials");
        }
    }

    // ✅ Fetch all admins (optional)
    @GetMapping("/admin")
    public List<adminModel> getAllAdmins() {
        return adminRepository.findAll();
    }
}
