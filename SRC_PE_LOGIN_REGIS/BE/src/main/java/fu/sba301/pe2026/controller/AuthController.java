package fu.sba301.pe2026.controller;

import fu.sba301.pe2026.dto.security.AuthRequest;
import fu.sba301.pe2026.dto.security.AuthResponse;
import fu.sba301.pe2026.dto.security.SignupRequest;
import fu.sba301.pe2026.dto.security.SignupResponse;
import fu.sba301.pe2026.service.AuthService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/auth")
@RequiredArgsConstructor
@Tag(name = "Authentication", description = "Auth APIs – signin and signup")
public class AuthController {

    private final AuthService authService;

    @PostMapping("/signin")
    @Operation(summary = "Authenticate user and get JWT token")
    public ResponseEntity<?> signin(@Valid @RequestBody AuthRequest request) {
        try {
            return ResponseEntity.ok(authService.signin(request));
        } catch (org.springframework.security.core.AuthenticationException e) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body("Invalid email or password");
        }
    }

    @PostMapping("/signup")
    @Operation(summary = "Register a new user")
    public ResponseEntity<SignupResponse> signup(@Valid @RequestBody SignupRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED).body(authService.signup(request));
    }
}
