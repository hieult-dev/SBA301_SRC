package fu.sba301.pe2026.service;

import fu.sba301.pe2026.dto.ProductCategoryResponse;

import java.util.List;

public interface ProductCategoryService {
    List<ProductCategoryResponse> getAllCategories();
}

