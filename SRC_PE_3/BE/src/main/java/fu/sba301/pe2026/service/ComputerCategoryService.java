package fu.sba301.pe2026.service;

import fu.sba301.pe2026.dto.ComputerCategoryResponse;
import java.util.List;

public interface ComputerCategoryService {
    List<ComputerCategoryResponse> getAllCategories();
}
