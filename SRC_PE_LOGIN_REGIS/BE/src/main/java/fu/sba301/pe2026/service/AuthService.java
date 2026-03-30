package fu.sba301.pe2026.service;

import fu.sba301.pe2026.dto.security.AuthRequest;
import fu.sba301.pe2026.dto.security.AuthResponse;
import fu.sba301.pe2026.dto.security.SignupRequest;
import fu.sba301.pe2026.dto.security.SignupResponse;

public interface AuthService {
    AuthResponse signin(AuthRequest request);
    SignupResponse signup(SignupRequest request);
}
