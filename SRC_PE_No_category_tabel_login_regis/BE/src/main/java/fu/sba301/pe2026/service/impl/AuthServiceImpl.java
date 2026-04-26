package fu.sba301.pe2026.service.impl;

import fu.sba301.pe2026.dto.security.AuthRequest;
import fu.sba301.pe2026.dto.security.AuthResponse;
import fu.sba301.pe2026.dto.security.SignupRequest;
import fu.sba301.pe2026.dto.security.SignupResponse;
import fu.sba301.pe2026.entity.Users;
import fu.sba301.pe2026.repository.UsersRepository;
import fu.sba301.pe2026.security.JwtUtil;
import fu.sba301.pe2026.service.AuthService;
import lombok.RequiredArgsConstructor;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class AuthServiceImpl implements AuthService {

    private final UsersRepository usersRepository;
    private final PasswordEncoder passwordEncoder;
    private final AuthenticationManager authenticationManager;
    private final JwtUtil jwtUtil;

    @Override
    public AuthResponse signin(AuthRequest request) {
        authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(request.getEmail(), request.getPassword())
        );
        String token = jwtUtil.generateToken(request.getEmail());
        return AuthResponse.builder()
                .token(token)
                .expireIn(jwtUtil.getExpiration())
                .build();
    }

    @Override
    public SignupResponse signup(SignupRequest request) {
        if (usersRepository.findByEmail(request.getEmail()).isPresent()) {
            throw new RuntimeException("Email already registered: " + request.getEmail());
        }
        Users user = Users.builder()
                .email(request.getEmail())
                .password(passwordEncoder.encode(request.getPassword()))
                .role(request.getRole())
                .build();
        Users saved = usersRepository.save(user);
        return SignupResponse.builder()
                .userId(saved.getId())
                .email(saved.getEmail())
                .role(saved.getRole())
                .build();
    }
}
