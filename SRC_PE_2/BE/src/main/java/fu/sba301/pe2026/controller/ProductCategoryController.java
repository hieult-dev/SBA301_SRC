package fu.sba301.pe2026.controller;

import fu.sba301.pe2026.dto.ProductCategoryResponse;
import fu.sba301.pe2026.service.ProductCategoryService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/categories")
@RequiredArgsConstructor
@Tag(name = "Product Category", description = "Product Category API")
public class ProductCategoryController {
    
    private final ProductCategoryService ProductCategoryService;

    @GetMapping
    @Operation(summary = "Get all Product categories")
    public ResponseEntity<List<ProductCategoryResponse>> getAllCategories() {
        return ResponseEntity.ok(ProductCategoryService.getAllCategories());
    }
}

