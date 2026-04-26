package fu.sba301.pe2026.controller;

import fu.sba301.pe2026.dto.ComputerCategoryResponse;
import fu.sba301.pe2026.service.ComputerCategoryService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/computer-categories")
@RequiredArgsConstructor
public class ComputerCategoryController {
    
    private final ComputerCategoryService categoryService;

    @GetMapping
    public ResponseEntity<List<ComputerCategoryResponse>> getAllCategories() {
        return ResponseEntity.ok(categoryService.getAllCategories());
    }
}
