package fu.sba301.pe2026.controller;

import fu.sba301.pe2026.dto.PageResponse;
import fu.sba301.pe2026.dto.ProductRequest;
import fu.sba301.pe2026.dto.ProductResponse;
import fu.sba301.pe2026.service.ProductService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.Parameter;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/Product")
@RequiredArgsConstructor
@Tag(name = "Product", description = "Product Management API")
public class ProductController {
    
    private final ProductService ProductService;

    @PostMapping
    @Operation(summary = "Create new Product")
    public ResponseEntity<ProductResponse> createProduct(@RequestBody ProductRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED).body(ProductService.createProduct(request));
    }

    @GetMapping
    @Operation(summary = "Get all Product with pagination")
    public ResponseEntity<PageResponse<ProductResponse>> getAllProduct(
            @Parameter(description = "Page number (0-based)") @RequestParam(defaultValue = "0") int page,
            @Parameter(description = "Page size") @RequestParam(defaultValue = "10") int size,
            @Parameter(description = "Sort by field") @RequestParam(defaultValue = "productName") String sortBy,
            @Parameter(description = "Sort direction (asc/desc)") @RequestParam(defaultValue = "asc") String direction) {
        
        Sort.Direction sortDirection = direction.equalsIgnoreCase("desc") ? Sort.Direction.DESC : Sort.Direction.ASC;
        Pageable pageable = PageRequest.of(page, size, Sort.by(sortDirection, sortBy));
        
        return ResponseEntity.ok(ProductService.searchProduct(null, null, pageable));
    }

    @GetMapping("/{id}")
    @Operation(summary = "Get Product by ID")
    public ResponseEntity<ProductResponse> getProductById(@PathVariable Long id) {
        return ProductService.getProductById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @GetMapping("/search")
    @Operation(summary = "Search Product by name and/or category with pagination")
    public ResponseEntity<PageResponse<ProductResponse>> searchProduct(
            @Parameter(description = "Product name to search") @RequestParam(required = false) String name,
            @Parameter(description = "Category name to search") @RequestParam(required = false) String category,
            @Parameter(description = "Page number (0-based)") @RequestParam(defaultValue = "0") int page,
            @Parameter(description = "Page size") @RequestParam(defaultValue = "10") int size,
            @Parameter(description = "Sort by field") @RequestParam(defaultValue = "productName") String sortBy,
            @Parameter(description = "Sort direction (asc/desc)") @RequestParam(defaultValue = "asc") String direction) {
        
        Sort.Direction sortDirection = direction.equalsIgnoreCase("desc") ? Sort.Direction.DESC : Sort.Direction.ASC;
        Pageable pageable = PageRequest.of(page, size, Sort.by(sortDirection, sortBy));
        
        return ResponseEntity.ok(ProductService.searchProduct(name, category, pageable));
    }

    @PutMapping("/{id}")
    @Operation(summary = "Update Product by ID")
    public ResponseEntity<ProductResponse> updateProduct(@PathVariable Long id, @RequestBody ProductRequest request) {
        return ResponseEntity.ok(ProductService.updateProduct(id, request));
    }

    @DeleteMapping("/{id}")
    @Operation(summary = "Delete Product by ID")
    public ResponseEntity<Void> deleteProduct(@PathVariable Long id) {
        ProductService.deleteProduct(id);
        return ResponseEntity.noContent().build();
    }
}

