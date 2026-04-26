package fu.sba301.pe2026.controller;

import fu.sba301.pe2026.dto.ComputerRequest;
import fu.sba301.pe2026.dto.ComputerResponse;
import fu.sba301.pe2026.dto.PageResponse;
import fu.sba301.pe2026.service.ComputerService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/computers")
@RequiredArgsConstructor
public class ComputerController {

    private final ComputerService computerService;

    @GetMapping("/search")
    public ResponseEntity<PageResponse<ComputerResponse>> searchComputers(
            @RequestParam(name = "name", required = false) String keyword,
            @RequestParam(name = "category", required = false) String categoryParam,
            @RequestParam(defaultValue = "1") int page,
            @RequestParam(defaultValue = "10") int size,
            @RequestParam(defaultValue = "computerId") String sortField,
            @RequestParam(defaultValue = "asc") String sortDir) {
        return ResponseEntity
                .ok(computerService.searchComputers(keyword, categoryParam, page, size, sortField, sortDir));
    }

    @GetMapping("/{id}")
    public ResponseEntity<ComputerResponse> getComputerById(@PathVariable Long id) {
        return ResponseEntity.ok(computerService.getComputerById(id));
    }

    @PostMapping
    public ResponseEntity<ComputerResponse> createComputer(@RequestBody ComputerRequest request) {
        return new ResponseEntity<>(computerService.createComputer(request), HttpStatus.CREATED);
    }

    @PutMapping("/{id}")
    public ResponseEntity<ComputerResponse> updateComputer(@PathVariable Long id,
            @RequestBody ComputerRequest request) {
        return ResponseEntity.ok(computerService.updateComputer(id, request));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteComputer(@PathVariable Long id) {
        computerService.deleteComputer(id);
        return ResponseEntity.noContent().build();
    }
}
