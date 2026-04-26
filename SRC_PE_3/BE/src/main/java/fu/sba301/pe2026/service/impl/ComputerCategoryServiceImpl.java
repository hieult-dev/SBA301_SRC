package fu.sba301.pe2026.service.impl;

import fu.sba301.pe2026.dto.ComputerCategoryResponse;
import fu.sba301.pe2026.entity.ComputerCategory;
import fu.sba301.pe2026.repository.ComputerCategoryRepository;
import fu.sba301.pe2026.service.ComputerCategoryService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class ComputerCategoryServiceImpl implements ComputerCategoryService {
    private final ComputerCategoryRepository categoryRepository;

    @Override
    public List<ComputerCategoryResponse> getAllCategories() {
        List<ComputerCategory> categories = categoryRepository.findAll();
        return categories.stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    private ComputerCategoryResponse mapToResponse(ComputerCategory category) {
        return new ComputerCategoryResponse(
                category.getId(),
                category.getCategoryName(),
                category.getDescription()
        );
    }
}
